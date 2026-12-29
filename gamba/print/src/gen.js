/* 地学GAMBA のプリントを作る。Playwright（Chromium）が必要。
   node gen.js [単元の記号…]   例： NODE_PATH=$(npm root -g) node gen.js T1 T2 … 試しに作る（../試し.pdf。公開しない）
   記号なしで動かすと、41単元の  T1.pdf（表テキスト・裏確認テスト）、T1-text.pdf（テキストだけ）、T1-test.pdf（確認テストだけ）と、all.pdf を作り直す。
   内容は l1.js（太陽系・太陽）l2.js（恒星・宇宙・地球）l3.js（地震・地質年代）l4.js（大気・海・天気）、短く書く部品は h.js、図は figs.js。
   写真のような図は、もとの講義ページの ../../../img/*_answer.png を、上の題と余白を切って使う（crop.py）。 */
const fs=require("fs"),path=require("path"),{chromium}=require("playwright");
const F=require("./figs.js"),L=[...require("./l1.js"),...require("./l2.js"),...require("./l3.js"),...require("./l4.js")];
const OUT=path.join(__dirname,".."),only=process.argv.slice(2),IMG=process.env.FIGS||"/tmp/chigaku-figs";
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const T=s=>esc(s).replace(/\{([^:{}]+):([^{}]+)\}/g,"<ruby>$1<rt>$2</rt></ruby>").replace(/→/g,"→<wbr>").replace(/｜/g,"<wbr>").replace(/は(?=たら|しご|かる|かれ|がれ|んぶん)/g,"は\u2060").replace(/\[\[(.+?)\]\]/g,'<b class="k">$1</b>');
const N="①②③④",FW=n=>String(n).replace(/\d/g,c=>String.fromCharCode(c.charCodeAt(0)+0xfee0));
const LEN=s=>[...s].reduce((a,c)=>a+(/[ -~]/.test(c)?.6:1),0);
// 空欄の幅は、問題ごとに同じにする（長さで答えがわからないように）
const wid=ss=>Math.max(3.1,Math.min(12,Math.max(0,...ss.flatMap(ANS).map(LEN))*1.12+1.3)).toFixed(1);
const BL=(s,w)=>T(s).replace(/((?:^|[　 ])(?:[A-Dア-エ] |[＝=] )?)⟦(.+?)⟧([^\s→⟦、。（<]{0,3})|⟦(.+?)⟧([^\s→⟦、。（<]{0,3})/g,(m,h="",a,r="",a2,r2="")=>`${/^[　 ]/.test(h)?h[0]:""}<span class="nb">${h.trimStart()}<span class="bl" style="width:${w}em"></span>${r}${r2}</span>`);
const ANS=s=>[...s.matchAll(/⟦(.+?)⟧/g)].map(m=>m[1]);
const plain=s=>String(s).replace(/\[\[|\]\]/g,"").replace(/\{([^:{}]+):[^{}]+\}/g,"$1").replace(/⟦.+?⟧/g,"□□□");
const pic=(b)=>(b.fig?F[[].concat(b.fig)[0]](...[].concat(b.fig).slice(1)):"")+(b.img?`<img src="file://${IMG}/${b.img}.jpg">`:"");
const table=(t,f=T)=>`<table>${t.filter(r=>r[0]!==null).map((r,i)=>`<tr>${r.map((c,j)=>i===0&&r.length>1&&t[0][0]!==null?`<th class="${LEN(plain(c))<=8?"nw":""}">${f(c)}</th>`:`<td class="${j===0?"z ":""}${LEN(plain(c))<=(j?5:10)?"nw":""}">${f(c)}</td>`).join("")}</tr>`).join("")}</table>`;
function front(l){const h=l.body.flatMap(b=>{const x=[`<h3>${T(b.h)}</h3>`+(b.p||[]).map(p=>`<p>${T(p)}</p>`).join("")];
    if(b.fig||b.img){const f=`<div class="fig">${pic(b)}</div>`;b.p?x.push(f):x[0]+=f}if(b.tb){const t=table(b.tb);b.p||b.fig||b.img?x.push(t):x[0]+=t}if(b.pt)x[x.length-1]+=`<div class="pt">${T(b.pt)}</div>`;
    return x.map((y,i)=>`<div class="b ${i?"sub":"sec"}">${y}</div>`)});
  h.push(`<div class="b try"><i>いっしょに解いてみよう</i><p class="tq">${T(l.try.q)}</p>${l.try.s.map((s,i)=>`<p class="st"><b>${i+1}</b>${T(s)}</p>`).join("")}<p class="ta"><b>答え</b>${T(l.try.a)}</p></div>`);
  h.push(`<div class="b sum"><i>ここだけは覚えよう</i>${l.sum.map(s=>`<p>・${T(s)}</p>`).join("")}</div>`);
  h.push(`<div class="b past"><i>試験では</i><p>${T(l.past)}</p></div>`);return h}
// 正解の位置：10問の中でかたよらないように決める
const POS=[2,0,3,1,3,1,2,0,1,2,0,3,0,3,1,2],place=(l,i)=>{let n=0;for(const x of L)for(const[j,q]of x.qs.entries()){if(x===l&&j===i)return POS[n%16];if(q.c)n++}};
const STEP=["ステップ1　ことばを確かめよう","ステップ2　しくみを考えよう","ステップ3　読み取ろう・計算しよう"];
function back(l){const h=[],a=[];let k=0;
  l.qs.forEach((q,i)=>{if(i===0||i===3||i===6)h.push(`<div class="b band">${STEP[[0,3,6].indexOf(i)]}</div>`);
    let b=`<p class="qq">${T(q.q)}</p>`,an=[];
    if(q.sub){const it=q.sub.split(/　+(?=[ア-オ] )/);b+=`<p class="sb${it.some(x=>LEN(x)>13)?" ln":""}">${it.length>1?it.map(x=>`<span>${T(x)}</span>`).join(""):T(q.sub)}</p>`};if(q.bank)b+=`<p class="bk"><i>語群</i>${[...q.bank].sort((x,y)=>[...x].reverse().join("").localeCompare([...y].reverse().join(""),"ja")).map(x=>LEN(x)<=12?`<span class="nb">${T(x)}</span>`:T(x)).join("　／　")}</p>`;
    if(q.fig)b+=`<div class="fig">${pic(q)}</div>`;if(q.t){b+=table(q.t,c=>BL(c,wid(q.t.flat())));const v=q.t.flatMap(r=>r.flatMap(c=>ANS(c)));if(v.length)an.push(v.join("、"))}
    if(q.ox){b+=q.ox.map(([s],j)=>`<div class="ox"><b>(${j+1})</b><span>${T(s)}</span><u></u></div>`).join("");an=q.ox.map(([,v],j)=>`(${j+1})${v?"○":"×"}`)}
    if(q.w){b+=`<div class="ws">${q.w.map(s=>{const m=s.match(/^([^⟦]+)…\s*(⟦[^⟧]+⟧)$/)||s.match(/^([^⟦]*（[^）]+・[^）]+）[^⟦]*?) ?→ (⟦[^⟧]+⟧)$/);return m?`<div class="w fx"><span>${T(m[1])}</span>${BL(m[2],wid(q.w))}</div>`:`<div class="w">${BL(s,wid(q.w))}</div>`}).join("")}</div>`;an.push(...q.w.map(s=>ANS(s).join("、")).filter(Boolean))}
    if(q.c){const at=place(l,i,k++),r=q.c.slice(1);r.splice(at,0,q.c[0]);b+=`<div class="op${q.c.every(c=>LEN(c)<=9)?" two":""}">${r.map((c,j)=>`<div><b>${N[j]}</b><span>${T(c)}</span></div>`).join("")}</div>`;an=[N[at]];q._at=at}
    h.push(`<div class="b q"><b class="n">${i+1}</b>${b}</div>`);
    a.push(`<p class="a"><b>${i+1}　${esc(an.join(q.ox?" ":"／"))}</b>　${T(q.e)}</p>`)});
  return[h,a]}
const CSS=fs.readFileSync(__dirname+"/print.css","utf8");
function layout(pages){const res=[];for(const g of pages){let ok=false,f,fh;
  outer:for(const[hh,lo]of g.hs)for(f=g.max;f>=lo;f-=.1)for(fh of g.fhs){const p=document.createElement("div");p.className="pg "+g.cls;p.style.setProperty("--f",f+"pt");p.style.setProperty("--k",fh);p.style.setProperty("--h",hh+"mm");
    p.innerHTML=g.top+(g.hero||"")+`<div class="cols"><div class="c"></div><div class="c"></div></div>`+(g.ans?`<div class="ansb"><i>答えと解説</i><div class="in2">${g.ans.join("")}</div></div>`:"")+g.foot;document.body.append(p);
    const cs=[...p.querySelectorAll(".c")],H=cs[0].clientHeight;let i=0;ok=true;
    const used=c=>c.lastElementChild?c.lastElementChild.getBoundingClientRect().bottom-c.getBoundingClientRect().top:0;
    // 2段の高さがいちばんそろう分け目をさがす
    cs[0].innerHTML=g.b.join("");const bs=[...cs[0].children],tops=bs.map(e=>e.getBoundingClientRect().top),bot=bs[bs.length-1].getBoundingClientRect().bottom;let best=null;
    for(let n=1;n<bs.length;n++){if(bs[n-1].matches(".band"))continue;const m=Math.max(tops[n]-tops[0],bot-tops[n]),z=m+(m>H-2?1e4:0)+(bs[n].matches('.sub')?200:0);if(!best||z<best[2])best=[n,m,z]}
    if(best[1]>H-2){ok=false;p.remove();continue}
    bs.slice(best[0]).forEach(e=>cs[1].append(e));
    if(cs.some(c=>used(c)>H+.5||c.scrollWidth>c.clientWidth+1||[...c.querySelectorAll("table")].some(t=>t.getBoundingClientRect().right>c.getBoundingClientRect().right+.2))){ok=false;p.remove();continue}
    for(const c of cs){const e=[...c.children],gap=e.filter((x,j)=>j&&!e[j-1].matches(".band")&&!x.matches(".sub")),free=H-used(c)-1;const add=Math.min(free/Math.max(1,gap.length),g.gap);gap.forEach(x=>x.style.marginTop=`calc(${add}px + .55em)`)}
    const free=cs.map(c=>Math.round((H-used(c))/3.78));res.push(`${g.id} ${f.toFixed(1)}pt 図${fh} 大${hh} 余り ${free.join("/")}mm`+(free.some(x=>x<-.3)?" ×はみ出し":""));break outer}
  if(!ok)res.push("×おさまらない "+g.id)}return res}
const top=(l,kd,nm)=>`<header><b>江原予備校</b><span>高認 地学基礎</span><span class="sp"></span>${nm?`<span class="nm">名前<u></u>日付<u class="s"></u>得点<u class="s"></u>／8</span>`:""}<span class="kd">${kd}</span></header><div class="ti"><span class="no">${l.no}</span><h1>${T(l.title)}</h1><span class="su">${T(l.sub)}</span></div>${nm?"":`<p class="lead">${T(l.lead)}</p>`}`;
const foot=(a,b)=>`<footer><span>江原予備校　〜 わかる・できる・自信がつく 〜</span><span>${a}</span><span>${b}</span></footer>`;
// 大きな図：単元の最初の img を、紙のはば いっぱいに置く（列の中に入れると、図の文字が小さくなって読めないため）
for(const l of L){const b=l.body.filter(b=>b.img);if(b.length>1)throw new Error(l.no+" img は1単元に1つまで");if(b.length){l.hero=`<img src="file://${IMG}/${b[0].img}.jpg">`;delete b[0].img}
  else if(["K4","O1","O2","P4","W3"].includes(l.no)){const c=l.body.find(b=>b.fig);l.hero=pic(c);l.hs=l.no==="O1"?[[42,9]]:l.no==="P4"?[[64,9]]:[[84,11.2],[78,11],[72,10.6],[64,9]];delete c.fig}}
module.exports={L,back,F};
if(require.main===module)(async()=>{const b=await chromium.launch(),ls=L.filter(l=>!only.length||only.includes(l.no));
  const gs=ls.flatMap(l=>{const[h,a]=back(l);return[
    {id:l.no+"表",cls:"f",max:12.6,hs:l.hs||(l.hero?[[96,11.2],[88,11.2],[80,11],[72,11],[64,10.6],[56,10],[50,9]]:[[0,9]]),hero:l.hero&&`<div class="hero">${l.hero}</div>`,fhs:[1.35,1.25,1.12,1,.93],gap:24,b:front(l),top:top(l,"テキスト"),foot:foot("裏は確認テストです。",`${l.no}　表`)},
    {id:l.no+"裏",cls:"k",max:11.8,hs:[[0,8]],fhs:[1.1,1,.92],gap:26,b:h,ans:a,top:top(l,"確認テスト",1),foot:foot("答えは、紙をさかさにすると読めます。",`${l.no}　裏`)}]});
  const p=await b.newPage(),f=path.join(require("os").tmpdir(),"chig.html");
  fs.writeFileSync(f,`<!DOCTYPE html><html lang="ja"><meta charset="utf-8"><title>高認 地学基礎 テキストと確認テスト（江原予備校）</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@500;700;900&display=block"><style>${CSS}</style><body><div id="pre" style="visibility:hidden;position:absolute">${gs.map(g=>g.top+(g.hero||"")+g.b.join("")+(g.ans||[]).join("")+g.foot).join("")}</div></body></html>`);
  await p.goto("file://"+f,{waitUntil:"networkidle"});
  await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));document.getElementById("pre").remove()});
  console.log((await p.evaluate(layout,gs)).join("\n"));
  const pdf=(n,pageRanges)=>p.pdf({path:path.join(OUT,n),preferCSSPageSize:true,printBackground:true,...(pageRanges?{pageRanges}:{})});
  if(only.length)await pdf("試し.pdf");
  else{await pdf("all.pdf");for(const[i,l]of ls.entries()){const a=i*2+1;await pdf(l.no+".pdf",`${a}-${a+1}`);await pdf(l.no+"-text.pdf",`${a}`);await pdf(l.no+"-test.pdf",`${a+1}`)}}
  await b.close()})().catch(e=>{console.error(e);process.exit(1)});
