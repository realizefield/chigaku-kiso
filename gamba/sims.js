/* 地学GAMBA のさわれる図。もとの ../nagare/sims/ にある図と同じ形（SIMS.名前 = {title, html, init}）で、足りないものを足す。 */
const SIMS = {};
const SV = {
  q: (el, s) => el.querySelector(s),
  qa: (el, s) => [...el.querySelectorAll(s)],
  msg: (el, t) => { const m = el.querySelector(".simmsg"); if (m) m.innerHTML = t; },
  ns: "http://www.w3.org/2000/svg",
  reduce: () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches
};
const slider = (el, draw) => { const r = SV.q(el, "input"), f = () => draw(+r.value); r.addEventListener("input", f); f(); };
/* 黒点と自転 */
SIMS.u02_kokuten = {
  title: "黒点を27日間、観察してみよう",
  html: `<svg viewBox="0 0 480 260" role="img" aria-label="太陽の表面を動く黒点"><rect width="480" height="260" rx="12" fill="#121833"/><g class="g"></g></svg><p class="howto">右へ動かすと、日にちが進みます</p><input type="range" min="0" max="27" value="0" aria-label="観察を始めてからの日数"><p class="bigv"></p><p class="simmsg"></p>`,
  init(el) { slider(el, d => {
    const a = -1.35 + d / 27 * 2 * Math.PI, x = 240 + 96 * Math.sin(a), f = Math.cos(a), v = f > .05;
    SV.q(el, ".g").innerHTML = `<circle cx="240" cy="130" r="112" fill="#ffb347" opacity=".25"/><circle cx="240" cy="130" r="100" fill="#ffd34d"/><path d="M140 130 A100 22 0 0 0 340 130" fill="none" stroke="#e0963a" stroke-dasharray="5 5"/>${v ? `<ellipse cx="${x}" cy="118" rx="${Math.max(2, 13 * f)}" ry="13" fill="#7a3d0a"/><ellipse cx="${x}" cy="118" rx="${Math.max(1, 7 * f)}" ry="7" fill="#1f0d00"/>` : ""}<text x="110" y="136" text-anchor="middle" font-size="20" fill="#fff">東</text><text x="370" y="136" text-anchor="middle" font-size="20" fill="#fff">西</text>`;
    SV.q(el, ".bigv").textContent = d + "日目";
    SV.msg(el, d === 27 ? "約27日で、もとの場所にもどりました。<b>太陽も自転している</b>からです。" : v ? "黒点は、<b>東から西へ</b>動いて見えます。ふちに近いほど、細く見えます。" : "いまは、太陽のうら側にいるので見えません。もう少し待ちましょう。");
  }); }
};
/* エラトステネス */
SIMS.u05_era = {
  title: "太陽の角度から、地球の大きさを計算しよう",
  html: `<svg viewBox="0 0 480 250" role="img" aria-label="2つの町と、太陽の光の角度"><g class="g"></g></svg><p class="howto">2つの町の、太陽の高さのちがい（度）</p><input type="range" min="4" max="12" step="0.1" value="9" aria-label="角度のちがい"><p class="bigv"></p><p class="simmsg"></p>`,
  init(el) { slider(el, d => {
    const cx = 60, cy = 226, R = 150, k = 3.2 * d * Math.PI / 180, p = (a, r) => [(cx + r * Math.cos(a)).toFixed(1), (cy - r * Math.sin(a)).toFixed(1)], a0 = .12, A = p(a0, R), B = p(a0 + k, R), A2 = p(a0, R + 26), B2 = p(a0 + k, R + 26), arc = p(a0, 46), arc2 = p(a0 + k, 46), u = [Math.cos(a0), -Math.sin(a0)];
    const ray = (q, i) => { const x = +q[0] - u[1] * i, y = +q[1] + u[0] * i; return `<path d="M${x + u[0] * 160} ${y + u[1] * 160} L${x + u[0] * 34} ${y + u[1] * 34}" stroke="#f0a020" stroke-width="3"/>`; };
    SV.q(el, ".g").innerHTML = `<path d="M${cx} ${cy} L${cx + R} ${cy} A${R} ${R} 0 0 0 ${cx} ${cy - R} Z" fill="#bfe0a8" stroke="#4c8a45" stroke-width="3"/>${ray(A, 0)}${ray(B, 0)}<path d="M${cx} ${cy} L${A} M${cx} ${cy} L${B}" stroke="#a0005a" stroke-width="2"/><path d="M${arc} A46 46 0 0 0 ${arc2}" fill="none" stroke="#a0005a" stroke-width="3"/><path d="M${A} L${A2} M${B} L${B2}" stroke="#6b3f16" stroke-width="6" stroke-linecap="round"/><text x="${+A[0] + 34}" y="${+A[1] + 26}" font-size="15" fill="currentColor">シエネ</text><text x="${+B[0] - 8}" y="${+B[1] - 34}" text-anchor="middle" font-size="15" fill="currentColor">アレキサンドリア</text><text x="${p(a0 + k / 2, 70)[0]}" y="${+p(a0 + k / 2, 70)[1] + 5}" text-anchor="middle" font-size="15" fill="#a0005a" stroke="#fff" stroke-width="3" paint-order="stroke">${d.toFixed(1)}°</text><text x="470" y="24" text-anchor="end" font-size="13" fill="#667">角度は大きくかいてあります</text>`;
    const L = Math.round(900 * 360 / d / 100) * 100;
    SV.q(el, ".bigv").textContent = `900 × 360 ÷ ${d.toFixed(1)} ＝ 約${L.toLocaleString()}km`;
    SV.msg(el, Math.abs(d - 7.2) < .05 ? "🎉 エラトステネスの答えです。本当の<b>約40000km</b>に、とても近いですね。" : "2つの町の距離は900kmです。エラトステネスがはかった<b>7.2度</b>に合わせてみましょう。");
  }); }
};
/* アイソスタシー（地殻 2.7、マントル 3.3） */
SIMS.u05_iso = {
  title: "山を高くすると、地殻の根はどうなる？",
  html: `<svg viewBox="0 0 480 290" role="img" aria-label="山の高さと、地殻の根の深さ"><g class="g"></g></svg><p class="howto">山の高さ（km）</p><input type="range" min="0" max="8" step="1" value="2" aria-label="山の高さ"><p class="bigv"></p><p class="simmsg"></p>`,
  init(el) { slider(el, h => {
    const z = 2.6, y0 = 84, B = 30, root = h * 2.7 / .6, X = (a, b, y1, y2, f) => `<rect x="${a}" y="${y1}" width="${b}" height="${y2 - y1}" fill="${f}" stroke="#7a5a36" stroke-width="1.5"/>`;
    SV.q(el, ".g").innerHTML = `<rect width="480" height="290" fill="#dff1fd"/><rect y="${y0}" width="480" height="${290 - y0}" fill="#e58a5a"/>${X(0, 180, y0, y0 + B * z, "#dcbf90")}${X(300, 180, y0, y0 + B * z, "#dcbf90")}${X(180, 120, y0 - h * z * 2, y0 + (B + root) * z, "#e8d2aa")}<rect width="180" x="0" y="${y0 - 5}" height="6" fill="#6fa55a"/><rect width="180" x="300" y="${y0 - 5}" height="6" fill="#6fa55a"/><text x="240" y="${y0 + 44}" text-anchor="middle" font-size="17" fill="#3a2a16">地殻</text><text x="20" y="276" font-size="16" fill="#fff">マントル</text>${h ? `<path d="M322 ${y0 + B * z} V${y0 + (B + root) * z}" stroke="#a0005a" stroke-width="4"/><text x="334" y="${y0 + (B + root / 2) * z + 6}" font-size="16" fill="#fff">根 約${Math.round(root)}km</text>` : ""}`;
    SV.q(el, ".bigv").textContent = h ? `山の高さ ${h}km → 根は 約${Math.round(root)}km` : "平らな土地";
    SV.msg(el, h ? "山が高いほど、下の根も深くなります。<b>軽い地殻が、重いマントルにうかんで、つり合っている</b>からです。" : "右へ動かして、山を高くしてみましょう。");
  }); }
};
/* ホットスポット */
SIMS.u06_hotspot = {
  title: "海山までの距離から、プレートの速さを求めよう",
  html: `<svg viewBox="0 0 480 210" role="img" aria-label="ホットスポットと、はなれていく火山"><g class="g"></g></svg><p class="howto">火山ができてからの時間（百万年）</p><input type="range" min="0" max="50" step="5" value="0" aria-label="火山ができてからの時間"><p class="bigv"></p><p class="simmsg"></p>`,
  init(el) { slider(el, m => {
    const x = 400 - m * 6.4, km = m * 80, vol = (a, on, t) => `<path d="M${a - 34} 100 L${a - 7} 58 h14 L${a + 34} 100 Z" fill="${on ? "#8a4a2a" : "#8a8f86"}"/>${on ? `<path d="M${a - 5} 58 q5 -26 10 0" fill="#ff6a3a"/>` : ""}<text x="${a}" y="46" text-anchor="middle" font-size="14" fill="currentColor">${t}</text>`;
    SV.q(el, ".g").innerHTML = `<rect y="76" width="480" height="24" fill="#6ab6ea"/><rect y="100" width="480" height="30" fill="#77808c"/><text x="14" y="121" font-size="15" fill="#fff">← プレート</text><rect y="130" width="480" height="80" fill="#f0b07a"/><path d="M386 210 L394 130 h12 L414 210 Z" fill="#e5533c"/><text x="376" y="196" text-anchor="end" font-size="15" fill="#8a1c0a">ホットスポット（動かない）</text>${m ? vol(400, 1, "新しい火山") : ""}${vol(x, !m, m ? "" : "火山が誕生")}${m > 5 ? `<path d="M${x} 152 H400" stroke="#1f3a68" stroke-width="3"/><path d="M${x} 145 v14 M400 145 v14" stroke="#1f3a68" stroke-width="3"/><text x="${(x + 400) / 2}" y="172" text-anchor="middle" font-size="16" fill="#1f3a68">${km}km</text>` : ""}`;
    SV.q(el, ".bigv").textContent = m ? `${m * 100}万年で ${km}km 移動` : "火山ができた！";
    SV.msg(el, m ? `${km}km ÷ ${m * 100}万年 ＝ <b>1年に約8cm</b>。つめがのびるのと同じくらい、ゆっくりです。` : "プレートを動かして、火山を運んでみましょう。");
  }); }
};
/* ボタンで仲間分け */
const sorter = (title, ask, bins, items, start) => ({
  title,
  html: `<p class="bigv"></p><div class="simctl">${bins.map((b, i) => `<button data-g="${i}">${b}</button>`).join("")}</div><p class="simmsg"></p><div class="sbins n${bins.length}">${bins.map(b => `<div>${b}<br><b></b></div>`).join("")}</div><div class="simctl"><button data-r="1">↻ はじめから</button></div>`,
  init(el) {
    const big = SV.q(el, ".bigv"), out = SV.qa(el, ".sbins b"); let i = 0, miss = 0;
    const show = () => { big.textContent = i < items.length ? items[i][0] + ask : miss ? "🎉 全部分けられました" : "🎉 1回で全部正解！"; };
    const reset = () => { i = miss = 0; out.forEach(b => b.innerHTML = ""); SV.msg(el, start); show(); };
    SV.qa(el, "[data-g]").forEach(b => b.addEventListener("click", () => {
      if (i >= items.length) return; const [n, g, t] = items[i];
      if (+b.dataset.g === g) { out[g].innerHTML += `<span>${n}</span>`; SV.msg(el, "⭕ " + t); i++; show(); }
      else { miss++; SV.msg(el, "おしい！ もう一度えらんでみましょう。<br>ヒント：" + t); }
    }));
    SV.q(el, "[data-r]").addEventListener("click", reset); reset();
  }
});
SIMS.u07_kaseki = sorter("化石を、3つの時代に分けよう", " は、いつ？", ["古生代", "中生代", "新生代"],
  [["三葉虫", 0, "かたい殻をもち、カンブリア紀から栄えた生物です。"], ["アンモナイト", 1, "恐竜と同じころに栄えた、うずまきの殻の生物です。"], ["ビカリア", 2, "新第三紀の、あたたかい海辺にいた巻き貝です。"], ["フズリナ", 0, "ペルム紀の終わりに、三葉虫といっしょに絶滅しました。"], ["始祖鳥", 1, "ジュラ紀に、恐竜のなかまから現れた鳥です。"], ["カヘイ石", 2, "古第三紀の、お金のような形の化石です。"], ["恐竜", 1, "約6600万年前に絶滅しました。"], ["デスモスチルス", 2, "新第三紀にいた、哺乳類です。"]],
  "ボタンをおして、時代をえらびましょう。まちがえても、ヒントが出ます。");
SIMS.u10_kidan = sorter("4つの気団の、性質を当てよう", " は、どんな空気？", ["冷たい・乾燥", "あたたかい・乾燥", "冷たい・湿っている", "あたたかい・湿っている"],
  [["シベリア気団", 0, "北の、大陸の上でできます。冬に強くなります。"], ["小笠原気団", 3, "南の、太平洋の上でできます。夏に日本をおおいます。"], ["オホーツク海気団", 2, "北の、海の上でできます。梅雨のころに強くなります。"], ["揚子江気団", 1, "南の、大陸の上でできます。春や秋に、移動性高気圧としてやってきます。"]],
  "考え方：<b>北は冷たい・南はあたたかい</b>。<b>陸は乾燥・海は湿っている</b>。");
/* 水温と深さ */
SIMS.u09_suion = {
  title: "海にもぐって、水温をはかろう",
  html: `<svg viewBox="0 0 480 280" role="img" aria-label="海の深さと水温のグラフ"><g class="g"></g></svg><div class="simctl"><button data-s="0">熱帯の海</button><button data-s="1">日本あたり（夏）</button><button data-s="2">極に近い海</button></div><p class="howto">もぐる深さ</p><input type="range" min="0" max="2000" step="50" value="0" aria-label="もぐる深さ"><p class="bigv"></p><p class="simmsg"></p>`,
  init(el) {
    const r = SV.q(el, "input"), S = [28, 22, 2]; let k = 0;
    /* 深さごとの水温の、おおよその形（表層混合層→水温躍層→深層） */
    const T = (d, s) => { const a = S[s], b = 1.6; if (s === 2) return 2 - .4 * Math.min(1, d / 1000); return d <= 100 ? a : b + (a - b) * Math.exp(-(d - 100) / 260) * (d < 1200 ? 1 : Math.max(0, 1 - (d - 1200) / 800)); };
    const X = t => 190 + t * 9, Y = d => 30 + d * .115;
    const draw = () => { const d = +r.value, t = T(d, k), L = s => { let p = ""; for (let q = 0; q <= 2000; q += 25) p += (q ? "L" : "M") + X(T(q, s)).toFixed(1) + " " + Y(q).toFixed(1); return p; };
      SV.q(el, ".g").innerHTML = `<rect x="0" y="${Y(0)}" width="480" height="${Y(100) - Y(0)}" fill="#8fd6f2"/><rect x="0" y="${Y(100)}" width="480" height="${Y(1000) - Y(100)}" fill="#4a93cf"/><rect x="0" y="${Y(1000)}" width="480" height="${Y(2000) - Y(1000)}" fill="#1b3f78"/><text x="12" y="${Y(100) - 2}" font-size="12" fill="#123">表層混合層</text><text x="12" y="${Y(520)}" font-size="16" fill="#fff">水温躍層</text><text x="12" y="${Y(1550)}" font-size="16" fill="#fff">深層</text>${[0, 10, 20, 30].map(q => `<text x="${X(q)}" y="20" text-anchor="middle" font-size="13" fill="currentColor">${q}℃</text><path d="M${X(q)} ${Y(0)} V${Y(2000)}" stroke="#fff" opacity=".25"/>`).join("")}${[0, 1, 2].map(s => `<path d="${L(s)}" fill="none" stroke="${s === k ? "#ffe27a" : "#fff"}" stroke-width="${s === k ? 5 : 2}" opacity="${s === k ? 1 : .4}"/>`).join("")}<path d="M0 ${Y(d)} H480" stroke="#ff4d6d" stroke-width="2"/><circle cx="${X(t)}" cy="${Y(d)}" r="8" fill="#ff4d6d" stroke="#fff" stroke-width="2"/>`;
      SV.q(el, ".bigv").textContent = `深さ ${d}m：約${Math.round(t)}℃`;
      SV.msg(el, k === 2 ? "極に近い海は、表面から冷たいので、<b>3つの層がはっきりしません</b>。" : d <= 100 ? "風と波でかきまぜられて、水温は<b>ほぼ同じ</b>です。" : d < 1000 ? "もぐるほど、水温が<b>急に下がります</b>。水温躍層です。" : "どこの海でも<b>0〜2℃くらい</b>。深層です。");
      SV.qa(el, "[data-s]").forEach((b, i) => b.classList.toggle("on", i === k)); };
    SV.qa(el, "[data-s]").forEach((b, i) => b.addEventListener("click", () => { k = i; draw(); })); r.addEventListener("input", draw); draw();
  }
};
