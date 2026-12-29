# GAMBA 地学基礎（江原予備校）

高校「地学基礎」のWeb教材です。高校の授業・高認・公務員試験の対策に使えます。

公開ページ: https://realizefield.github.io/chigaku-kiso/

音声解説版（生物基礎と同じ画面・高認メニューの入口）: https://realizefield.github.io/chigaku-kiso/nagare/
- `nagare/units/uNN.js` … 各講の説明・用語・4択。`nagare/bangou/uNN.js` … 番号のある図・練習・ミニテスト・実戦問題（下の各講のページからそのまま移したもの。文と順番は変えない）
- `node nagare/build.js` … `nagare/index.html` を作り直す（用語・画像・選択肢の点検つき）
- `node nagare/tools/gen-audio.js` … 変わった文だけ音声を作り直す（VOICEVOX が必要）。そのあと build.js をもう一度
- 図は `img/`、動く図と声は `shin/anim.js`・`shin/koe/audio/x_*.mp3` を使っているので、消さない

地学GAMBA版（GAMBA物理と同じ見た目・四国めたんの動くポップ解説・さわれる図）: https://realizefield.github.io/chigaku-kiso/gamba/
- `gamba/u01.html`〜`u10.html` … 下の各講のページから `python3 -I gamba/tools/build.py` で作る（①②③の図・練習・ミニテスト・実戦問題は、もとのページの文をそのまま使う。直すときは、もとのページを直してから作り直す。要 beautifulsoup4）
- `python3 -I gamba/tools/check.py` … 問題が、もとのページと同じかを確かめる
- `gamba/vxp/les-uNN.js` … 動くポップ解説の字幕と絵。文を直したら `node gamba/vxp/tools/build.js uNN`（VOICEVOX が必要。変わった文だけ声を作り直す）→ build.py
- `gamba/sims.js` … さわれる図（前からある図は `nagare/sims/` を使っているので、消さない）。`node gamba/tools/thumb.js` … 目次の絵
- 音声：VOICEVOX 四国めたん。`gamba/vxp/katex/` は KaTeX（MIT ライセンス）

暗記マスター版（四国めたんの声・動く説明）: https://realizefield.github.io/chigaku-kiso/shin/
- `python3 shin/tools_make_data.py` … 下の各講のHTMLと台本から `shin/data.js` を作り直す
- `python3 shin/koe/tools/build_koe.py` … 台本（shin/koe/tools/daihon）から声を作り直す（VOICEVOX が必要）
- 音声：VOICEVOX 四国めたん

- 第1講 太陽系の誕生としくみ（taiyoukei1.html）
- 第2講 太陽のすがたと活動（taiyou1.html）
- 第3講 恒星の明るさ・色と一生（ginga1.html）HR図はインタラクティブ
- 第4講 宇宙の誕生と銀河（uchu1.html）
- 第5講 地球の構造（chikyu1.html）
- 第6講 地球の活動と地震（jishin1.html）
- 第7講 地質年代（chishitsu1.html）
