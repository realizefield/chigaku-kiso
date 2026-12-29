#!/usr/bin/env python3
"""①②③の図・練習・ミニテスト・実戦問題・説明文が、もとのページと1字も変わっていないかを確かめる。使い方：python3 -I gamba/tools/check.py"""
import os, sys, copy
from bs4 import BeautifulSoup
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); S = os.path.dirname(R)
F = 'taiyoukei1 taiyou1 ginga1 uchu1 chikyu1 jishin1 chishitsu1 taiki1 kaiyou1 kishou1'.split()
def norm(n):
    n = BeautifulSoup(str(n), 'html.parser')
    for i in n.select('img'):
        for a in ('loading', 'width', 'height'): i.attrs.pop(a, None)
        for a in ('src', 'data-num', 'data-ans'):
            if a in i.attrs: i[a] = i[a].replace('../img/', 'img/')
    return ''.join(str(n).split())
bad = 0; tot = {}
for k, f in enumerate(F, 1):
    a = BeautifulSoup(open(f'{S}/{f}.html', encoding='utf-8').read(), 'html.parser'); b = BeautifulSoup(open(f'{R}/u{k:02}.html', encoding='utf-8').read(), 'html.parser')
    au = [u for u in a.select('.unit') if u.get('id') != 'jissen']; bu = [x for x in b.select('section.ch') if x.select_one('.minitest-block')]
    assert len(au) == len(bu)
    def cmp(name, x, y):
        global bad
        x, y = [norm(q) for q in x], [norm(q) for q in y]; tot[name] = tot.get(name, 0) + len(x)
        if x != y: bad += 1; print('ちがい', f, name, len(x), len(y))
    for x, y in zip(au, bu):
        cmp('番号の図', x.select('.fig-ill'), y.select('.fig-ill')); cmp('練習', x.select(':scope > .renshu'), y.select('.kyu > .renshu'))
        cmp('ミニテスト', x.select('.minitest,.q4'), y.select('.minitest,.q4')); cmp('覚えよう', x.select('.point-box li'), y.select('.method li'))
        r = copy.copy(x.select_one('.read-box')); r = BeautifulSoup(str(r), 'html.parser'); [q.extract() for q in r.select('.fig-ill')]
        cmp('説明', [r], y.select('.read-box'))
    x, y = BeautifulSoup(str(a.select_one('#jissen')), 'html.parser').div, b.select_one('#jissen .kyu'); x.select_one('.jissen-head').extract()
    cmp('実戦問題', [BeautifulSoup(x.decode_contents(), 'html.parser')], [BeautifulSoup(y.decode_contents(), 'html.parser')]); tot['実戦の4択'] = tot.get('実戦の4択', 0) + len(y.select('.q4'))
print(tot, 'ちがい', bad); sys.exit(bool(bad))
