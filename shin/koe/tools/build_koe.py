"""四国めたんの声の解説（単元のポップ解説と、動く説明のナレーション）を作る。
使い方: python3 koe/tools/build_koe.py [--no-audio] [--kana 出力ファイル]
 - daihon/*.txt（台本）を読み、koe/kaisetsu.js と koe/audio/*.mp3 を作る
 - 音声は VOICEVOX エンジン(127.0.0.1:50021)の四国めたん ノーマル(id=2)。読む文が同じなら作り直さない
台本の書き方
  @a1          単元ID（@x_ で始まるものは、動く説明 anim.js のナレーション。1場面＝1ステップ）
  I / N        単元のアイコン / 動く説明の題名
  3            「まず、この3つ」（3行）
  M 語|意味|補足   暗記ワード（ポップで出る説明にもなる）
  S せりふ      ここから新しい場面。{表示:よみ} で読みを指定できる
  B 板書        *強調* は黄色。続けて書くと改行
  F t6_fig1-1  図（img/ のファイル名から _answer.png を除いたもの）。HRZU は HR図
  A dansou 1   動く説明の 1 番目のステップを出す
  T 語;語       ポップで出す重要語句（暗記ワードにある語）
  Q 問い|正解|ほか|ほか|ヒント
  C            次の場面から板書を消す
"""
import queue, sys, os, re, json, glob, hashlib, subprocess, tempfile, urllib.request, urllib.parse
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); KOE = os.path.dirname(HERE)
# エンジンを複数立てると速い（例 KOE_PORTS=50021,50022,50023）
PORTS = os.environ.get('KOE_PORTS', '50021').split(','); API = 'http://127.0.0.1:' + PORTS[0]; SPK = 2

# 読みまちがえやすい語（エンジンのユーザー辞書に登録する）
READ = json.load(open(os.path.join(HERE, 'yomi.json'), encoding='utf-8'))

def yomi(uid, s):
    t = re.sub(r'\{([^{}:]+):([^{}]+)\}', r'\2', s)
    return t.replace('×', 'かける').replace('→', '、')

def show(uid, s):
    return re.sub(r'\{([^{}:]+):([^{}]+)\}', r'\1', s)

META = {}
def parse():
    units = {}; cur = None; clr = False
    for f in sorted(glob.glob(os.path.join(HERE, 'daihon', '*.txt'))):
        for n, line in enumerate(open(f, encoding='utf-8'), 1):
            line = line.rstrip('\n')
            if not line.strip(): continue
            if line[0] == '@': uid = line[1:].strip(); cur = units.setdefault(uid, []); clr = False; continue
            k, _, v = line.partition(' ')
            if k == 'C': clr = True; continue
            if k in ('I', 'N', '3', 'M'): META.setdefault(uid, []).append((k, v)); continue
            if k == 'S':
                cur.append({'say': show(uid, v), '_y': v})
                if clr: cur[-1]['clr'] = 1; clr = False
                continue
            s = cur[-1]
            if k in ('B', 'B2'):
                h = re.sub(r'\*([^*]+)\*', r'<span class="y">\1</span>', v)
                s['b'] = s['b'] + '<br>' + h if 'b' in s else h
            elif k == 'F': s['f'] = v.strip()
            elif k == 'A': a = v.split(); s['a'] = [a[0], int(a[1]) - 1]
            elif k == 'T': s['t'] = [x.split('|') for x in v.split(';')]
            elif k == 'Q':
                a = v.split('|'); assert len(a) == 5, (f, n, a)
                s['q'] = {'ask': a[0], 'opts': a[1:4], 'hint': a[4]}
            else: raise SystemExit('%s:%d わからない行 %s' % (f, n, line))
    return units

def check(units):
    """図・重要語句・動く説明の書きもれを調べる"""
    root = os.path.dirname(os.path.dirname(KOE)); bad = []
    imgs = {re.sub(r'(_answer|_number)?\.(png|jpg)$', '', f) for f in os.listdir(os.path.join(root, 'img'))}
    for uid, st in units.items():
        keys = {v.split('|')[0] for k, v in META.get(uid, []) if k == 'M'}
        if uid[:2] != 'x_' and not any('q' in s for s in st): bad.append(uid + ' 問いがない')
        for s in st:
            for t in s.get('t', []):
                if t[0] not in keys: bad.append('%s 暗記ワードにない語 %s' % (uid, t[0]))
            if 'f' in s and s['f'] != 'HRZU' and s['f'] not in imgs: bad.append(uid + ' 図がない ' + s['f'])
            if 'a' in s and not (0 <= s['a'][1] < len(units.get('x_' + s['a'][0], []))): bad.append(uid + ' 動く説明がない ' + str(s['a']))
            if s.get('b', '').count('*'): bad.append(uid + ' * の数が合わない ' + s['b'])
    return bad

def post(path, data=None, api=None):
    r = urllib.request.Request((api or API) + path, data=data, headers={'Content-Type': 'application/json'}, method='POST')
    return urllib.request.urlopen(r).read()

def dictionary():
    have = {v['surface']: (k, v) for k, v in json.loads(urllib.request.urlopen(API + '/user_dict').read()).items()}
    for w, y in READ.items():
        fw = ''.join(chr(ord(c) + 0xFEE0) if '!' <= c <= '~' else c for c in w)
        if fw in have and have[fw][1]['pronunciation'] == y: continue
        q = urllib.parse.urlencode({'surface': w, 'pronunciation': y, 'accent_type': 0, 'priority': 9})
        if fw in have:
            urllib.request.urlopen(urllib.request.Request(API + '/user_dict_word/%s?%s' % (have[fw][0], q), method='PUT')).read()
        else: post('/user_dict_word?' + q)

def query(text): return json.loads(post('/audio_query?speaker=%d&text=%s' % (SPK, urllib.parse.quote(text))))

FREE = queue.Queue()
for _p in PORTS: FREE.put(_p)

def synth(job):
    fn, text = job
    q = query(text); q['speedScale'] = 1.03; q['prePhonemeLength'] = 0.05; q['postPhonemeLength'] = 0.15
    port = FREE.get()
    api = 'http://127.0.0.1:' + port
    try: wav = post('/synthesis?speaker=%d' % SPK, json.dumps(q).encode(), api=api)
    finally: FREE.put(port)
    with tempfile.NamedTemporaryFile(suffix='.wav') as f:
        f.write(wav); f.flush()
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f.name, '-ac', '1', '-ar', '24000', '-b:a', '40k', os.path.join(KOE, 'audio', fn)], check=True)

def main():
    units = parse(); bad = check(units)
    if bad: raise SystemExit('\n'.join(bad))
    texts = {}
    for uid, st in units.items():
        for i, s in enumerate(st): texts['%s_%d.mp3' % (uid, i)] = yomi(uid, s.pop('_y'))
    if '--kana' in sys.argv:
        dictionary()
        with ThreadPoolExecutor(4) as ex: ks = list(ex.map(lambda t: query(t)['kana'], texts.values()))
        open(sys.argv[sys.argv.index('--kana') + 1], 'w', encoding='utf-8').write(
            '\n'.join('%s\t%s\n\t%s' % (f, t, re.sub(r"['/_]", '', k)) for (f, t), k in zip(texts.items(), ks)))
        return
    if '--no-audio' not in sys.argv:
        dictionary(); ad = os.path.join(KOE, 'audio'); os.makedirs(ad, exist_ok=True)
        mfp = os.path.join(ad, 'manifest.json'); old = json.load(open(mfp, encoding='utf-8')) if os.path.exists(mfp) else {}
        # 読みの直し（辞書）も変化として見つけるため、文と辞書の該当語を合わせて比べる
        sig = {f: t + ''.join('|%s=%s' % (w, y) for w, y in READ.items() if w in t) for f, t in texts.items()}
        jobs = [(f, t) for f, t in texts.items() if old.get(f) != sig[f] or not os.path.exists(os.path.join(ad, f))]
        print('作る音声', len(jobs), '/', len(texts), flush=True)
        with ThreadPoolExecutor(len(PORTS) + 1) as ex:
            for n, _ in enumerate(ex.map(synth, jobs), 1):
                old[jobs[n - 1][0]] = sig[jobs[n - 1][0]]
                if n % 10 == 0: json.dump(old, open(mfp, 'w', encoding='utf-8'), ensure_ascii=False, indent=0); print(n, flush=True)
        for f in os.listdir(ad):
            if f.endswith('.mp3') and f not in texts: os.unlink(os.path.join(ad, f))
        json.dump(sig, open(mfp, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    # 音声を作り直したときに、端末に残った古い音声を使わせないための印
    for uid, st in units.items():
        for i, s in enumerate(st): s['v'] = hashlib.md5(texts['%s_%d.mp3' % (uid, i)].encode()).hexdigest()[:6]
    body = ',\n'.join('%s:%s' % (u, json.dumps(st, ensure_ascii=False, separators=(',', ':'))) for u, st in units.items())
    open(os.path.join(KOE, 'kaisetsu.js'), 'w', encoding='utf-8').write('/* build_koe.py が台本から作るファイル（直すときは koe/tools/daihon/） */\nwindow.KAISETSU={\n%s\n};\n' % body)
    print('単元', len(units), '場面', sum(map(len, units.values())))

if __name__ == '__main__': main()
