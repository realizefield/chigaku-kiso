/* 目次の小さな絵 thumb/<記号>.jpg を、動くポップ解説の1場面から作る：node gamba/tools/thumb.js   （場面は下の P。書いていない単元は最後の場面） */
const fs=require('fs'),path=require('path');const {chromium}=require(process.env.PW||'/opt/node22/lib/node_modules/playwright');
const P={T1:4,T2:2,T3:2,T4:1,T5:2,S1:1,S2:4,S3:2,K1:0,K2:1,K3:4,K4:4,U1:0,U2:0,U3:4,C1:2,C2:2,C3:2,C4:2,C5:3,P1:3,P2:1,P3:1,P4:2,P5:3,P6:3,N1:3,N2:5,N3:0,N4:0,N5:3,A1:4,A2:5,O1:2,O2:3,O3:3,O4:1,O5:3,W1:2,W2:1,W3:3};
const L=['T5','S2','K3','U2','C5','P2','N4','A2','O3','W2'];
(async()=>{const R=path.join(__dirname,'..'),V=R+'/vxp',b=await chromium.launch(),p=await b.newPage();await p.setContent('<html><head></head><body></body></html>');
 for(const f of ['../shin/anim.js','vxp/engine.js','vxp/parts.js',...[...Array(10)].flatMap((_,i)=>{const u='u'+String(i+1).padStart(2,0);return[`vxp/les-${u}.js`,`vxp/${u}/t.js`];})])await p.addScriptTag({content:fs.readFileSync(R+'/'+f,'utf8')});
 const r=await p.evaluate(P=>{const o={};for(const u in VXP.TM)for(const c in P){const d=VXP.TM[u][c];if(!d)continue;const les=VXP.L[c][0],tm=VXP.times(d),s=Math.min(P[c],d.D.length-1),cv=document.createElement('canvas');cv.width=480;cv.height=300;VXP.frame(cv.getContext('2d'),les,tm,s,d.D[s]*.97);o[c]=cv.toDataURL('image/jpeg',.8);}return o;},P);
 for(const c in r)fs.writeFileSync(`${R}/thumb/${c}.jpg`,Buffer.from(r[c].split(',')[1],'base64'));L.forEach((c,i)=>fs.copyFileSync(`${R}/thumb/${c}.jpg`,`${R}/thumb/L${i+1}.jpg`));console.log(Object.keys(r).length);await b.close();})();
