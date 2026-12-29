#!/usr/bin/env python3
"""もとの講義ページ（../taiyoukei1.html など）から、地学GAMBA のページ u01.html〜u10.html と index.html、kyu.css を作る。
使い方：python3 -I gamba/tools/build.py   （要 beautifulsoup4）
・①②③の番号の図、練習、ミニテスト、実戦問題は、もとのページの HTML をそのまま使う（ここには書かない）。直すときは、もとのページを直してから、これを動かす。
・ひとこと（ポイント）と、さわれる図の割り当ては、下の LEC に書く。動くポップ解説は vxp/les-uNN.js。"""
import re, os, html, hashlib, copy
from bs4 import BeautifulSoup
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); S = os.path.dirname(R)
rd = lambda p: open(p, encoding='utf-8').read()
def wr(p, t): open(p, 'w', encoding='utf-8').write(t)
def ver(p): return p + '?v=' + hashlib.md5(open(os.path.join(R, p), 'rb').read()).hexdigest()[:8]
A, B, C = '宇宙の構成', '地球の構造と活動', '大気と海洋'
# (もとのファイル, 分野, 題, めやすの説明, [(記号, ひとこと, [さわれる図], 目次の説明)])
LEC = [
 ('taiyoukei1', A, '太陽系', [
  ('T1', '太陽系は、約46億年前に、ガスとチリの雲から生まれました。', ['u01_tanjou'], '星間雲・原始太陽・微惑星'),
  ('T2', '生まれたばかりの地球は、マグマの海。冷えて雨がふり、海ができました。', [], '原始大気・マグマオーシャン'),
  ('T3', '水・金・地・火の4つは、小さくて重い、岩石の惑星です。', [], '水星・金星・地球・火星'),
  ('T4', '木・土・天・海の4つは、大きくて軽い、ガスの惑星です。', ['u01_wake'], '木星・土星・天王星・海王星'),
  ('T5', '小惑星は、火星と木星の間。彗星の尾は、太陽と反対の向きです。', [], '小惑星・彗星・流星')]),
 ('taiyou1', A, '太陽', [
  ('S1', '太陽は、水素がヘリウムに変わる「核融合反応」で、かがやいています。', [], '核融合・天文単位'),
  ('S2', '黒点が黒いのは、まわりより温度が低いからです。', ['u02_ondo', 'u02_kokuten'], '光球・黒点・コロナ・自転'),
  ('S3', '太陽から飛んでくる粒子が、オーロラや、通信のトラブルを起こします。', [], '太陽風・オーロラ・フレア')]),
 ('ginga1', A, '恒星の明るさと一生', [
  ('K1', '等級は、数字が小さいほど明るい。5等級ちがうと、ちょうど100倍です。', ['u03_toukyu'], '見かけの等級・絶対等級'),
  ('K2', '赤い星は低温、青白い星は高温。色で、表面の温度がわかります。', [], '色と温度・スペクトル'),
  ('K3', '星の一生は、重さで決まります。太陽くらいの星は、最後に白色矮星になります。', [], '主系列星・赤色巨星・超新星'),
  ('K4', 'HR図は、横が温度、縦が明るさ。星の一生を、地図のように読めます。', ['u03_hr'], 'HR図の読み方')]),
 ('uchu1', A, '宇宙の誕生と銀河', [
  ('U1', '宇宙は、約138億年前のビッグバンで始まりました。', ['u04_rekishi'], 'ビッグバン・宇宙の晴れ上がり'),
  ('U2', '太陽系は、銀河系の中心から、約2万8千光年はなれた所にあります。', [], 'バルジ・円盤部・ハロー'),
  ('U3', '遠い銀河ほど、速く遠ざかっています。宇宙は、ふくらんでいます。', ['u04_fusen'], '銀河団・泡構造・膨張')]),
 ('chikyu1', B, '地球の構造', [
  ('C1', '地球は、赤道の方向に、ほんの少しだけふくらんだ球です。', ['u05_era'], 'エラトステネス・地球楕円体'),
  ('C2', '重力は、引力と遠心力を合わせた力。極で最大、赤道で最小です。', [], '引力・遠心力・重力'),
  ('C3', 'P波は速い縦波で、液体も通る。S波はおそい横波で、液体を通れません。', [], 'P波・S波・走時曲線'),
  ('C4', '軽い地殻が、重いマントルに浮いています。高い山ほど、根が深くなります。', ['u05_iso'], 'アイソスタシー'),
  ('C5', '外側から、地殻・マントル・外核・内核。液体なのは、外核だけです。', [], 'シャドーゾーン・プレート')]),
 ('jishin1', B, '地球の活動と地震', [
  ('P1', 'マントルの対流が、地球の表面をおおうプレートを、動かしています。', [], '4枚のプレート・対流'),
  ('P2', 'プレートの境界は、はなれる・近づく・すれちがうの3種類です。', ['u06_hotspot'], '海嶺・海溝・ホットスポット'),
  ('P3', '引っぱると正断層、押すと逆断層。日本の海溝型地震は、逆断層型です。', [], '断層・海溝型地震・津波'),
  ('P4', '震度は、その場所のゆれ。マグニチュードは、地震そのものの大きさです。', ['u06_mag'], '震度・マグニチュード'),
  ('P5', 'P波とS波が届く時間の差から、震源までのきょりがわかります。', ['u06_oomori'], '大森公式・三点法'),
  ('P6', '最初のゆれが、上なら押し波、下なら引き波です。', [], '初動・押しと引き')]),
 ('chishitsu1', B, '地質年代', [
  ('N1', '示相化石は「環境」、示準化石は「時代」を教えてくれます。', ['u07_nenpyou'], '地質時代・化石'),
  ('N2', 'シアノバクテリアが、光合成で、地球に酸素をふやしました。', [], '冥王代・太古代・原生代'),
  ('N3', '古生代に、オゾン層ができて、生物が陸に上がりました。', [], '三葉虫・陸上植物・両生類'),
  ('N4', '中生代は、恐竜とアンモナイトの時代。隕石の衝突で終わりました。', [], '恐竜・始祖鳥・大量絶滅'),
  ('N5', '新生代は、哺乳類の時代。人類の特ちょうは、直立二足歩行です。', ['u07_kaseki'], '哺乳類・人類の進化')]),
 ('taiki1', C, '大気の構造', [
  ('A1', '空気は、窒素が約8割、酸素が約2割。気圧は、上にある空気の重さです。', [], '大気の組成・気圧'),
  ('A2', '下から、対流圏・成層圏・中間圏・熱圏。気温は、ジグザグに変わります。', ['u08_noboru'], '4つの層・オゾン層')]),
 ('kaiyou1', C, '海洋の運動', [
  ('O1', '海水1kgには、約35gの塩類が、とけています。', [], '塩分・塩化ナトリウム'),
  ('O2', '海は、上から、表層混合層・水温躍層・深層の3つに分かれます。', ['u09_suion'], '3つの層と水温'),
  ('O3', '風が、海流をつくります。北太平洋では、大きな時計回りの流れになります。', [], '黒潮・親潮・亜熱帯環流'),
  ('O4', '冷たくて塩からい海水が沈み、1000年以上かけて、世界の海をめぐります。', [], '深層循環・エルニーニョ'),
  ('O5', '大気と海は、赤道のあまった熱を、極のほうへ、はこんでいます。', [], '水の割合・熱の輸送')]),
 ('kishou1', C, '日本の天気', [
  ('W1', '寒冷前線は、せまい範囲に激しい雨。温暖前線は、広い範囲におだやかな雨です。', [], '温帯低気圧・前線'),
  ('W2', '台風のエネルギーは、水蒸気が雲になるときの熱。進む向きの右側が危険です。', [], '台風・危険半円'),
  ('W3', '日本の四季は、4つの大きな高気圧が、入れかわることで生まれます。', ['u10_kidan'], '気団・西高東低・梅雨')]),
]
esc = html.escape
def pbtn(code):
    """印刷できるPDF（print/src/gen.js で作る）を開くボタン"""
    q = lambda f, t: f'<a href="{ver(f"print/{code}{f}.pdf")}" target="_blank" rel="noopener">{t}</a>'
    return '<div class="pr">' + q('-text', '📄 テキスト') + q('-test', '✏️ 確認テスト') + q('', '🖨️ 両面で印刷') + '</div>'

def prefix_css(css, pre='.kyu'):
    """もとの CSS の前に .kyu を付けて、新しいページのほかの部分に効かないようにする。"""
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S); out = []; i = 0
    GLOB = re.compile(r'^\.(pass-|btn|confetti|fail-toast|example-)')
    SKIP = re.compile(r'^(\*|body|\.topnav.*|\.wrap|\.hero.*|\.unit|\.unit-title.*|\.pagenav.*|\.ranking.*|\.next-actions.*|\.progress.*|\.edit-banner|\.audio-btn.*|body\.edit.*|:root|html)$')
    def sel(s):
        r = []
        for x in s.split(','):
            x = x.strip()
            if not x or SKIP.match(x): continue
            if x.startswith('body.'): b, _, rest = x.partition(' '); r.append(f'{b} {pre} {rest}' if rest else x)
            elif GLOB.match(x): r.append(x)
            else: r.append(f'{pre} {x}')
        return ','.join(r)
    def block(t):
        o = []
        for m in re.finditer(r'([^{}]+)\{([^{}]*)\}', t):
            s = sel(m.group(1).strip())
            if s: o.append(s + '{' + re.sub(r'\s+', ' ', m.group(2)).strip() + '}')
        return o
    while i < len(css):
        m = re.compile(r'@(media|keyframes)[^{]*\{').search(css, i)
        out += block(css[i:m.start()] if m else css[i:])
        if not m: break
        d, j = 1, m.end()
        while d: d += {'{': 1, '}': -1}.get(css[j], 0); j += 1
        inner = css[m.end():j - 1]
        if m.group(1) == 'media':
            b = block(inner)
            if b: out.append(m.group(0).strip() + ''.join(b) + '}')
        else: out.append(re.sub(r'\s+', ' ', css[m.start():j]))
        i = j
    seen, res = set(), []
    for r in out:
        if r not in seen: seen.add(r); res.append(r)
    return res
def size(p):
    b = open(p, 'rb').read()
    if b[:4] == b'\x89PNG': return int.from_bytes(b[16:20], 'big'), int.from_bytes(b[20:24], 'big')
    if b[:2] == b'\xff\xd8':
        i = 2
        while i < len(b):
            m, L = b[i + 1], int.from_bytes(b[i + 2:i + 4], 'big')
            if 0xC0 <= m <= 0xCF and m not in (0xC4, 0xC8, 0xCC): return int.from_bytes(b[i + 7:i + 9], 'big'), int.from_bytes(b[i + 5:i + 7], 'big')
            i += 2 + L
    print('大きさが読めない画像:', p)
def fix_img(n):
    """画像は ../img/ にあるものを使う"""
    for im in n.select('img'):
        for a in ('src', 'data-num', 'data-ans'):
            if im.get(a, '').startswith('img/'): im[a] = '../' + im[a]
        im['loading'] = 'lazy'
        z = size(f"{R}/{im['src'].split('?')[0]}")   # 大きさを書いておくと、あとから図が出てもページがずれない
        if z: im['width'], im['height'] = z
def kyu(*ns): return '<div class="kyu">' + ''.join(map(str, ns)) + '</div>'
OVER = '''<div class="example-modal" id="example-modal" onclick="if(event.target===this)this.classList.remove('show')"><div class="example-content" id="example-content"></div></div>
<div class="pass-overlay" id="pass-overlay"><div class="pass-dialog"><div class="pass-emoji">🎉</div><h2>合 格!</h2><p>すべて正解!よくできました!</p><div class="pass-time" id="pass-time-display">0:00.0</div><div class="pass-actions"><button class="btn outline" onclick="document.getElementById('pass-overlay').classList.remove('show')">閉じる</button></div></div></div>
<div class="fail-toast" id="fail-toast"></div><div class="confetti" id="confetti"></div>'''
def head(t, extra=''): return f'<!DOCTYPE html>\n<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>{t}</title>\n<link rel="stylesheet" href="{ver("kyu.css")}"><link rel="stylesheet" href="{ver("style.css")}">{extra}</head>\n'
def main():
    rules, pages = [], []
    for f, *_ in LEC:
        s = BeautifulSoup(rd(f'{S}/{f}.html'), 'html.parser')
        for st in s.find_all('style'): rules += prefix_css(st.get_text())
    base = prefix_css(rd(f'{S}/app.css')); seen, u = set(), []
    for r in base + rules:
        if r not in seen: seen.add(r); u.append(r)
    wr(f'{R}/kyu.css', '/* tools/build.py が、もとの app.css と各ページの style から作るファイル（.kyu の中だけに効く） */\n' + '\n'.join(u) + '\n')
    n = len(LEC)
    for li, (f, field, title, us) in enumerate(LEC, 1):
        U = f'u{li:02}'; s = BeautifulSoup(rd(f'{S}/{f}.html'), 'html.parser'); secs, toc = [], []
        lead = re.sub(r'赤い\s*【重要】\s*マークは.*$', '', s.select_one('.hero .sub').get_text(' ', strip=True)).strip()
        units = [x for x in s.select('.unit') if x.get('id') != 'jissen']; assert len(units) == len(us), f
        for x, (code, key, sims, td) in zip(units, us):
            fix_img(x); t = x.select_one('.unit-title'); t.select_one('.num').extract(); name = t.get_text(' ', strip=True)
            ch = x.select_one('.stage.challenge'); pt = ch.select_one('.point-box').extract(); figs = [q.extract() for q in ch.select('.fig-ill')]
            lis = ''.join(f'<li>{q.decode_contents()}</li>' for q in pt.select('li'))
            h = f'<section class="ch" id="{code}">\n<h2>{code}　{esc(name)}</h2>\n{pbtn(code)}\n<div class="key">{esc(key)}</div>\n<div class="method"><b class="ml">★ 覚えよう!</b><ul>{lis}</ul></div>\n'
            for k in sims: h += f'<div class="wd sim" data-sim="{k}"></div>\n'
            if figs: h += '<h3 class="fg">図でたしかめよう</h3>\n<p class="hint">①②③に入る言葉を考えてから、ボタンで答えを見ましょう。</p>\n' + kyu(*figs) + '\n'
            h += '<details class="yomu"><summary>📖 くわしい説明を読む（穴うめチャレンジもできます）</summary>' + kyu(ch) + '</details>\n'
            rest = [q for q in x.find_all(recursive=False) if q.name != 'script' and not {'ranking', 'hr-app', 'minitest-block', 'renshu', 'unit-title', 'stage'} & set(q.get('class', []))]
            if rest and sims != ['u03_hr']: raise SystemExit(f'{code} に、置き場所の決まっていない部分があります: {rest}')
            if rest: print(code, 'HR図の案内文は、さわれる図の説明に置きかえ:', [q.get_text(strip=True)[:60] for q in rest])
            ren = x.select(':scope > .renshu')
            if ren: h += '<h3 class="pr">練習</h3>\n' + kyu(*ren) + '\n'
            h += '<h3 class="ck">ミニテスト</h3>\n' + kyu(x.select_one('.minitest-block')) + '\n</section>\n'
            secs.append(h)
            toc.append(f'<a class="tc" href="#{code}"><span class="ti"><img src="{ver(f"thumb/{code}.jpg")}" alt="" loading="lazy" width="240" height="150"></span><b class="tt">{code}　{esc(name)}</b><span class="td">{esc(td)}</span></a>')
        j = s.select_one('#jissen'); fix_img(j); jt = j.select_one('.jissen-head').extract().get_text(strip=True).replace('🎓', '').strip()
        secs.append(f'<section class="ch" id="jissen">\n<h2>{esc(jt)}</h2>\n<div class="lead">ここまでの力だめしです。むずかしいと感じたら、上の単元にもどって、めたんの説明をもう一度見てみましょう。</div>\n' + kyu(j.decode_contents()) + '\n</section>\n')
        nav = '<a href="index.html">🏠 目次</a>' + ''.join(f'<a href="#{c[0]}"><b>{c[0]}</b></a>' for c in us) + '<a href="#jissen">実戦</a>'
        nx = [f'<a href="u{li-1:02}.html">← 第{li-1}講 {LEC[li-2][2]}</a>' if li > 1 else '<span></span>', f'<a href="u{li+1:02}.html">第{li+1}講 {LEC[li][2]} →</a>' if li < n else '<a href="index.html">目次にもどる</a>']
        allsim = [k for c in us for k in c[2]]
        js = ['../app.js?v=' + hashlib.md5(open(f'{S}/app.js', 'rb').read()).hexdigest()[:8]]
        if allsim: js += [ver('sims.js')] + ['../nagare/sims/' + q for q in (['c_uchu.js'] if li < 5 else ['d_chikyu.js']) + (['e_hr.js'] if li == 3 else [])]
        js += [ver('page.js'), '../shin/anim.js', ver('vxp/engine.js'), ver('vxp/parts.js'), ver(f'vxp/les-{U}.js'), ver(f'vxp/{U}/t.js')]
        kat = f'<link rel="stylesheet" href="{ver("vxp/katex/katex.min.css")}">' if 'katex' in rd(f'{R}/vxp/{U}/t.js') else ''
        wr(f'{R}/{U}.html', head(f'第{li}講 {title}｜地学GAMBA｜江原予備校', kat) + f'''<body data-page="{f}">
<header><div class="sub">地学GAMBA ／ {field}</div><h1>第{li}講　{title}</h1><p>{esc(lead)}</p></header>
<nav id="nav">{nav}<div id="prog"></div></nav>
<main>
<section class="ch" id="toc"><h2>この講で学ぶこと</h2>
<div class="lead">① 黄色いわくの<b>ひとこと</b>を読む　② <b>▶ 動くポップ解説</b>で、めたんの説明を見る　③ 図の番号、練習、ミニテストに挑戦する。<br>1日1単元でも、だいじょうぶです。自分のペースで進めましょう。</div>
<div class="toc">{''.join(toc)}</div></section>
{''.join(secs)}<div class="pn">{nx[0]}{nx[1]}</div>
</main>
<footer>© 江原予備校　GAMBAシステム　／　地学GAMBA 第{li}講 {title}<br>音声：VOICEVOX:四国めたん</footer>
{OVER}
''' + ''.join(f'<script src="{q}"></script>' for q in js) + '\n</body></html>\n')
        pages.append((li, field, title, us, lead))
    g = ''
    for fd, col in ((A, 'fa'), (B, 'fb1'), (C, 'fc')):
        g += f'<section class="ch {col}"><h2>{fd}</h2><div class="toc big">' + ''.join(f'<a class="tc" href="u{li:02}.html"><span class="ti"><img src="{ver(f"thumb/L{li}.jpg")}" alt="" width="240" height="150"></span><b class="tt">第{li}講　{t}</b><span class="td">{"・".join(q[3].split("・")[0] for q in us)}</span><span class="pg" data-u="{esc(LEC[li-1][0])}" data-n="{len(us)}"></span></a>' for li, x, t, us, ld in pages if x == fd) + '</div></section>\n'
    wr(f'{R}/index.html', head('地学GAMBA｜江原予備校') + f'''<body>
<header><div class="sub">江原予備校 GAMBAシステム</div><h1>地学GAMBA　地学基礎</h1><p>宇宙・地球・天気のしくみを、四国めたんの声と動く絵で学びます。全10講・41単元です。はじめてでも、ひさしぶりの勉強でも、だいじょうぶ。気になる所から始めましょう。</p></header>
<main>
{g}<section class="ch" id="print"><h2>🖨️ 印刷できるテキストと確認テスト</h2><div class="lead">全41単元、1単元がA4の紙1枚です。表がテキスト、裏が確認テスト8問と答えです。各単元のページのボタンから、1枚ずつ開くこともできます。</div><div class="pr"><a href="{ver('print/all.pdf')}" target="_blank" rel="noopener">🖨️ 全41単元をまとめて開く（82ページ）</a></div></section>
<section class="ch"><h2>ほかの教材</h2><div class="lead"><a href="../shin/index.html">暗記マスター</a>（くり返して覚える）　／　<a href="../nagare/index.html">音声で学ぶ版</a>　／　<a href="../index.html">もとの講義ページ</a></div></section>
</main>
<footer>© 江原予備校　GAMBAシステム<br>音声：VOICEVOX:四国めたん</footer>
<script src="{ver('page.js')}"></script>
</body></html>
''')
main()
