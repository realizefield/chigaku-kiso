"""旧版（1つ上のフォルダの各講HTML）と台本から、新版のデータ data.js と kyu.css を作る。
使い方: python3 tools_make_data.py  （要 beautifulsoup4, lxml, tinycss2）
 - 説明文・図・練習問題・ミニテスト・実戦問題は、旧版のHTMLからそのまま取り出す
 - 4択クイズは「これだけは」(chigaku_koredakewa.html) と旧版ミニテストから作る
 - アイコン・まずこの3つ・暗記ワードは koe/tools/daihon/*.txt から取る
"""
import re, os, json, subprocess, sys
from bs4 import BeautifulSoup
import tinycss2
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(HERE, 'koe', 'tools'))
import build_koe

LEC = [  # 記号, ファイル, 短い名前, 名前, アイコン, 色
    ('a', 'taiyoukei1', '太陽系', '太陽系', '🪐', '#3f6fd8'), ('b', 'taiyou1', '太陽', '太陽', '☀️', '#e0702a'),
    ('c', 'ginga1', '恒星', '恒星の明るさと一生', '⭐', '#7a5bd6'), ('d', 'uchu1', '宇宙', '宇宙の誕生と銀河', '🌌', '#5a4fc8'),
    ('e', 'chikyu1', '地球の<wbr>構造', '地球の構造', '🌏', '#2f8f3a'), ('f', 'jishin1', '地震と<wbr>プレート', '地球の活動と地震', '🗾', '#d23b2e'),
    ('g', 'chishitsu1', '地質年代', '地質年代', '🦕', '#a0702a'), ('h', 'taiki1', '大気', '大気の構造', '🌬️', '#2a97c8'),
    ('i', 'kaiyou1', '海洋', '海洋の運動', '🌊', '#1f7fb0'), ('j', 'kishou1', '日本の<wbr>天気', '日本の天気', '⛅', '#16968a')]
ANIM = {'c4': [], 'e3': ['ps'], 'e5': ['naibu'], 'f1': ['mantle'], 'f2': ['kyoukai', 'hotspot'], 'f3': ['dansou', 'kaikou'],
        'f5': ['jishin'], 'i3': ['kairyu'], 'i4': ['shinsou', 'elnino'], 'i5': ['taiki'], 'j1': ['zensen'], 'j2': ['taifu']}

def fix_img(html): return re.sub(r'((?:src|data-num|data-ans)=")img/', r'\1../img/', html)
def inner(e): return e.decode_contents(formatter='html5').strip()

def cloze(li, words):
    """<b> と空欄の語を {{ }}（赤シートで隠れる語）にする"""
    t = inner(li)
    t = re.sub(r'<span class="juyo-tag">.*?</span>', '', t)
    t = re.sub(r'<span class="kw-blank"[^>]*>(.*?)</span>', r'{{\1}}', t)
    t = re.sub(r'<b>(.*?)</b>', r'{{\1}}', t)
    t = re.sub(r'\s+', ' ', t).replace(':', '：').strip()
    if '{{' not in t:
        n = 0
        for w in sorted(set(words), key=lambda w: (-len(w), w)):
            if n >= 3: break
            if len(w) < 2: continue
            parts = re.split(r'(\{\{.*?\}\}|<[^>]*>)', t)
            for i, p in enumerate(parts):
                if i % 2 == 0 and w in p: parts[i] = p.replace(w, '{{' + w + '}}', 1); n += 1; break
            t = ''.join(parts)
    return t

def main():
    build_koe.parse(); META = build_koe.META
    js = open(os.path.join(ROOT, 'chigaku_koredakewa.html'), encoding='utf-8').read()
    i = js.index('const UNITS ='); src = js[i:js.index('\n];', i) + 3]
    kore = json.loads(subprocess.run(['node', '-e', src + ';console.log(JSON.stringify(UNITS))'], capture_output=True, text=True, check=True).stdout)
    UNITS = []; QUIZ = []; SETSU = {}; MONDAI = {}; FIG = {}; CH = []; used = set(); warn = []; css = []; hrjs = ''
    app = open(os.path.join(ROOT, 'app.css'), encoding='utf-8').read(); css.append(app)
    for n, (k, f, s, name, ic, col) in enumerate(LEC):
        CH.append({'k': k, 's': s, 'n': name, 'icon': ic, 'color': col, 'no': n + 1})
        raw = open(os.path.join(ROOT, f + '.html'), encoding='utf-8').read()
        for x in re.findall(r'<style>(.*?)</style>', raw, re.S):
            if x not in css: css.append(x)
        S = BeautifulSoup(raw, 'lxml')
        for x in S.select('.fig-ph'): warn.append(f + ' 準備中の図 ' + x.get_text()[:30])
        for u in S.select('.unit'):
            if u['id'] == 'jissen':
                for h in u.select('.jissen-head'): h.decompose()
                MONDAI[k + 'J'] = fix_img(inner(u)); continue
            uid = k + u['id'][1:]; rb = u.select_one('.read-box'); meta = META[uid]
            title = u.select_one('.unit-title'); title.select_one('.num').decompose()
            words = [b['data-a'] for b in rb.select('.kw-blank')]
            pts = []
            for j in rb.select('.juyo'):
                for x in re.split(r'(?<=。)', cloze(j, words)):
                    x = x.strip().rstrip('。')
                    if not x: continue
                    if '{{' not in x: x = cloze(BeautifulSoup('<p>' + x + '</p>', 'lxml').p, words)
                    if '{{' in x: pts.append([3, x])
            have = ''.join(re.sub(r'[{}]|<[^>]*>', '', p[1]) for p in pts)
            for l in u.select('.point-box li'):
                if l.get_text().startswith('【重要】'): continue
                x = cloze(l, words)
                ws = re.findall(r'\{\{(.*?)\}\}', x)
                if not ws: warn.append(uid + ' 赤字なし ' + x); continue
                pts.append([2, x])
            figs = []
            for d in rb.select('.fig-ill,.fig-real'):
                im = d.select_one('img'); c = d.select_one('.caption')
                key = re.sub(r'(_number|_answer)?\.(png|jpg).*$', '', os.path.basename(im['src']))
                a = im.get('data-ans') or im['src']
                FIG[key] = {'a': '../' + a}
                if im.get('data-num'): FIG[key]['q'] = '../' + im['data-num']
                figs.append([key, c.get_text(' ', strip=True) if c else im.get('alt', '')])
            for x in rb.select('.fig-prompt'): x.decompose()
            for b in rb.select('.juyo b'):  # 【重要】の太字も赤シートで隠れるようにする
                if not b.select('.kw-blank'): b.name = 'span'; b['class'] = 'kw-blank'; b['data-a'] = ''
            for b in rb.select('.kw-blank'):
                b['class'] = 'cz'; del b['data-a']; b['tabindex'] = '0'; b['role'] = 'button'
            h = inner(rb)
            extra = u.select_one('.hr-app')
            if extra:
                sc = extra.find_next_sibling('script')
                hrjs = 'window.initHR=' + re.sub(r'\)\(\);\s*$', ';', sc.string.strip()).lstrip('(')
                assert '  go(0,false);\n};' in hrjs  # 別の単元へ移ったときに止められるようにする
                hrjs = hrjs.replace('  go(0,false);\n};', '  go(0,false);\n  window.hrStop=stop;\n};')
                h += '<h4>▶ 動くHR図 ― 星の一生をたどろう</h4>' + extra.decode(formatter='html5')
            SETSU[uid] = fix_img(h)
            MONDAI[uid] = fix_img('\n'.join(x.decode(formatter='html5') for x in u.select('.renshu,.minitest-block') if not x.find_parent(class_='renshu')))
            UNITS.append({'id': uid, 'name': title.get_text(strip=True), 'icon': [v for a, v in meta if a == 'I'][0], 'color': col,
                          'top3': [v for a, v in meta if a == '3'],
                          'mn': [dict(zip('kmd', v.split('|'))) for a, v in meta if a == 'M'], 'figs': figs, 'anim': ANIM.get(uid, []), 'p': pts})
            K = [x for x in kore if x['f'] == f + '.html'][0]
            seen = set()
            for q in K['qs']:
                if q['s'] != int(uid[1:]): continue
                t = q['q'].replace('【重要】', ''); seen.add(q['c'][0])
                QUIZ.append([uid, 3 if '【重要】' in q['q'] else 2, t, q['c'], q['e']])
            for q in u.select('.minitest-block .q4'):
                st = q.select_one('.q4-stem'); st = BeautifulSoup(str(st), 'lxml').select_one('.q4-stem'); st.select_one('.q4-num').decompose()
                ch = {b['data-v']: re.sub(r'^(?:[ア-エ][:：]|[①-④]\s*)', '', inner(b)) for b in q.select('.q4-c')}
                ok = ch.pop(q['data-correct'])
                e = re.sub(r'^正解は\s*<strong>[^<]*</strong>\s*。?', '', inner(q.select_one('.q4-exp'))).strip()
                e = '正解は「' + ok + '」です。' + e
                if ok in seen or q.select('img'): continue
                if re.search(r'(?:^|[^ァ-ヶー])[ア-エ](?:[はがの・、]|$)|[①-④]', re.sub('<[^>]*>', '', e)): warn.append(uid + ' 記号入り解説 ' + e)
                QUIZ.append([uid, 1, inner(st), [ok] + list(ch.values()), e])
    FIG['HRZU'] = {'a': 'hrzu.svg'}
    # 旧版の見た目：使っているクラスの規則だけを .kyu の中に閉じこめる
    blob = ''.join(SETSU.values()) + ''.join(MONDAI.values())
    cls = set(' '.join(re.findall(r'class="([^"]*)"', blob)).split()) | {'selected', 'correct', 'wrong', 'show', 'active'}
    out = []
    def walk(rules):
        r = []
        for x in rules:
            if x.type == 'qualified-rule':
                sel = []
                for q in tinycss2.serialize(x.prelude).split(','):
                    q = re.sub(r'/\*.*?\*/', '', q, flags=re.S).strip(); c = re.findall(r'\.([\w-]+)', q)
                    if not q or q.startswith(('body', '*', 'html', ':root')): continue
                    if c and set(c) <= cls or (not c and q.startswith('#hr')): sel.append('.kyu ' + q)
                if sel: r.append(','.join(sel) + '{' + tinycss2.serialize(x.content).strip() + '}')
            elif x.type == 'at-rule' and x.lower_at_keyword == 'media':
                b = walk(tinycss2.parse_rule_list(x.content, skip_whitespace=True, skip_comments=True))
                if b: r.append('@media' + tinycss2.serialize(x.prelude) + '{' + '\n'.join(b) + '}')
            elif x.type == 'at-rule' and x.lower_at_keyword == 'keyframes': r.append(x.serialize())
        return r
    for c in css: out += walk(tinycss2.parse_stylesheet(c, skip_whitespace=True, skip_comments=True))
    open(os.path.join(HERE, 'kyu.css'), 'w', encoding='utf-8').write('/* tools_make_data.py が旧版の見た目（番号付きの図・問題）を取り出したもの */\n' + '\n'.join(dict.fromkeys(out)) + '\n')
    d = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    rows = lambda o: '{\n' + ',\n'.join(json.dumps(k) + ':' + d(v) for k, v in o.items()) + '\n}'
    open(os.path.join(HERE, 'data.js'), 'w', encoding='utf-8').write(
        '/* tools_make_data.py が作るファイル（直すときは旧版のHTMLか台本を直して作り直す） */\nvar CHAPTERS=' + d(CH) + ';\nvar FIG=' + rows(FIG) +
        ';\nvar UNITS=[\n' + ',\n'.join(d(u) for u in UNITS) + '\n];\nvar QUIZ=[\n' + ',\n'.join(d(dict(zip(['u', 'i', 'q', 'o', 'e'], q))) for q in QUIZ) +
        '\n];\nQUIZ.forEach(function(q){q.a=0;});\nvar SETSU=' + rows(SETSU) + ';\nvar MONDAI=' + rows(MONDAI) + ';\n' + hrjs + '\n')
    print('単元', len(UNITS), 'ポイント', sum(len(u['p']) for u in UNITS), 'クイズ', len(QUIZ), '図', len(FIG), '問題', len(MONDAI), 'CSS', len(out))
    for w in warn: print('!', w)

if __name__ == '__main__': main()
