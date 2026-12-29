# 地学プリント（A4 1枚＝1単元。表テキスト・裏確認テスト8問と答え）
- 文と問題：l1.js（第1〜3講）l2.js（第4〜5講）l3.js（第6〜7講）l4.js（第8〜10講）。図：figs.js。
- `python3 -I crop.py /tmp/chigaku-figs`（本文の図を切り出す）→ `NODE_PATH=$(npm root -g) node gen.js`（PDFを全部作る。おさまらない単元は × と出る）→ `python3 -I ../../tools/build.py`（ボタンの番号を更新）
- `node dump.js`：問題と答えの一覧。記法は h.js の説明を見る。
