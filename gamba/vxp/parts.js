/* 地学の絵の部品（engine.js の道具 g の上にのせる）。les-uNN.js から P.◯◯(g,…) で使う。
   P.an は、もとからある「動く説明」14本（../../shin/anim.js）の絵を、そのまま借りる。 */
(function(){
var V=window.VXP,C=V.C,P=V.P={},PI=Math.PI;
P.r=function(i){var x=Math.sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x);};
P.bg=function(g,a,b){var q=g.c.createLinearGradient(0,0,0,300);q.addColorStop(0,a);q.addColorStop(1,b||a);g.c.fillStyle=q;g.c.fillRect(0,0,480,300);};
P.space=function(g){P.bg(g,'#0b1230','#18214a');for(var i=0;i<60;i++)g.circ(P.r(i)*480,P.r(i+200)*300,.6+P.r(i+400)*1.1,{f:'rgba(255,255,255,'+(.35+.4*Math.abs(Math.sin(g.T*.8+i)))+')',c:0});};
P.w=function(g,x,y,s,o){g.txt(x,y,s,Object.assign({c:'#fff',st:0},o));};
P.emo=function(g,e,x,y,z,k,f){if(k===undefined)k=1;if(k<=0)return;var c=g.c;c.save();c.globalAlpha*=Math.min(1,k);c.translate(x,y);if(f)c.scale(-1,1);c.font=(z||30)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#000';c.fillText(e,0,0);c.restore();};
P.tag=function(g,x,y,s,k,col,z){if(k===undefined)k=1;if(k<=0)return;z=z||16;var w=g.tw(s,z)+22,h=z+12,c=g.c;x=g.clamp(x,w/2+4,476-w/2);g.alpha(k,function(){c.fillStyle=col||C.P;c.beginPath();var l=x-w/2,t=y-h/2,r=h/2;c.moveTo(l+r,t);c.arcTo(l+w,t,l+w,t+h,r);c.arcTo(l+w,t+h,l,t+h,r);c.arcTo(l,t+h,l,t,r);c.arcTo(l,t,l+w,t,r);c.fill();g.txt(x,y+1,s,{z:z,c:'#fff',st:0});});};
P.sun=function(g,x,y,r,k){if(k===undefined)k=1;if(k<=0)return;g.alpha(k,function(){var c=g.c,R=r*(1.7+.08*Math.sin(g.T*2)),q=c.createRadialGradient(x,y,r*.6,x,y,R);q.addColorStop(0,'rgba(255,190,60,.75)');q.addColorStop(1,'rgba(255,150,40,0)');g.circ(x,y,R,{f:q,c:0});q=c.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);q.addColorStop(0,'#fff6c0');q.addColorStop(.6,'#ffd23f');q.addColorStop(1,'#f59a1b');g.circ(x,y,r,{f:q,c:0});});};
P.star=function(g,x,y,r,col,k){if(k===undefined)k=1;if(k<=0||r<=0)return;g.alpha(k,function(){var c=g.c,q=c.createRadialGradient(x,y,0,x,y,r*2.4);q.addColorStop(0,col||'#fff');q.addColorStop(.35,col||'#fff');q.addColorStop(.45,'rgba(255,255,255,.22)');q.addColorStop(1,'rgba(255,255,255,0)');g.circ(x,y,r*2.4,{f:q,c:0});g.circ(x,y,r*.6,{f:'rgba(255,255,255,.75)',c:0});});};
function clip(g,x,y,r,fn){var c=g.c;c.save();c.beginPath();c.arc(x,y,r,0,2*PI);c.clip();fn(c);c.restore();}
P.clip=clip;
function shade(g,x,y,r){var q=g.c.createRadialGradient(x-r*.4,y-r*.4,r*.2,x,y,r*1.05);q.addColorStop(0,'rgba(255,255,255,.35)');q.addColorStop(.5,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(0,0,30,.38)');g.circ(x,y,r,{f:q,c:0});}
P.shade=shade;
/* 地球：rot＝自転の角度 */
P.earth=function(g,x,y,r,rot){rot=rot||0;clip(g,x,y,r,function(c){c.fillStyle='#3f8fe0';c.fillRect(x-r,y-r,2*r,2*r);c.fillStyle='#5cae5a';for(var i=0;i<7;i++){var u=((i/7+rot/(2*PI))%1+1)%1,px=x+Math.cos(u*PI*2)*r,z=Math.sin(u*PI*2);if(z<-.1)continue;c.beginPath();c.ellipse(px,y+(P.r(i+3)-.5)*r*1.3,r*(.16+.2*P.r(i))*Math.max(.25,z),r*(.16+.2*P.r(i+9)),P.r(i)*2,0,7);c.fill();}c.fillStyle='#f4faff';c.beginPath();c.ellipse(x,y-r*.97,r*.42,r*.14,0,0,7);c.ellipse(x,y+r*.97,r*.42,r*.14,0,0,7);c.fill();});shade(g,x,y,r);};
/* 惑星 */
P.PL={mer:['水星','#b9b2a8'],ven:['金星','#efca82'],ear:['地球','#3f8fe0'],mar:['火星','#d9603b'],jup:['木星','#dcb68c'],sat:['土星','#e8d199'],ura:['天王星','#9fe0e4'],nep:['海王星','#4a6fe0']};
P.pl=function(g,n,x,y,r,k){if(k===undefined)k=1;if(k<=0||r<=0)return;g.alpha(k,function(){var c=g.c,col=P.PL[n][1];
  function ring(a,b,rx,ry,t,cl,w){c.save();c.translate(x,y);c.rotate(t);c.beginPath();c.ellipse(0,0,rx,ry,0,a,b);c.strokeStyle=cl;c.lineWidth=w;c.stroke();c.restore();}
  if(n==='sat')ring(PI,2*PI,r*1.95,r*.5,-.25,'#cdb27a',r*.32);if(n==='ura')ring(PI,2*PI,r*1.55,r*.3,1.45,'rgba(220,240,245,.7)',1.6);
  if(n==='ear')P.earth(g,x,y,r,g.T*.5);else{clip(g,x,y,r,function(){c.fillStyle=col;c.fillRect(x-r,y-r,2*r,2*r);
    if(n==='jup'||n==='sat')[-.7,-.3,.12,.5].forEach(function(q,i){c.fillStyle=n==='jup'?(i%2?'#c08a5e':'#b87a50'):'#d8bd80';c.fillRect(x-r,y+q*r,2*r,r*.2);});
    if(n==='jup'){c.fillStyle='#c2452e';c.beginPath();c.ellipse(x+r*.3,y+r*.38,r*.27,r*.16,0,0,7);c.fill();}
    if(n==='mer'){c.fillStyle='#8f887d';for(var i=0;i<9;i++){c.beginPath();c.arc(x+(P.r(i)-.5)*1.7*r,y+(P.r(i+20)-.5)*1.7*r,r*(.08+.12*P.r(i+40)),0,7);c.fill();}}
    if(n==='ven'){c.fillStyle='rgba(255,245,215,.7)';for(i=0;i<4;i++){c.beginPath();c.ellipse(x+Math.sin(g.T*.6+i)*r*.2,y+(-.6+i*.4)*r,r*1.1,r*.11,-.12,0,7);c.fill();}}
    if(n==='mar'){c.fillStyle='#fff';c.beginPath();c.ellipse(x,y-r*.95,r*.4,r*.17,0,0,7);c.fill();c.fillStyle='#b0482a';c.beginPath();c.ellipse(x+r*.1,y+r*.2,r*.5,r*.13,.2,0,7);c.fill();}
    if(n==='nep'){c.fillStyle='#2c479f';c.beginPath();c.ellipse(x-r*.25,y+r*.1,r*.26,r*.13,0,0,7);c.fill();}});shade(g,x,y,r);}
  if(n==='sat')ring(0,PI,r*1.95,r*.5,-.25,'#e6cf95',r*.32);if(n==='ura')ring(0,PI,r*1.55,r*.3,1.45,'rgba(240,250,255,.9)',1.8);});};
P.cloud=function(g,x,y,s,col,k){g.alpha(k===undefined?1:k,function(){[[0,0,20],[-22,5,14],[22,5,16],[-9,-10,16],[11,-10,15]].forEach(function(q){g.circ(x+q[0]*s,y+q[1]*s,q[2]*s,{f:col||'#fff',c:0});});});};
P.rain=function(g,x1,x2,y1,y2,n,col,sp){for(var i=0;i<n;i++){var u=(g.T*(sp||1.4)+P.r(i))%1,x=x1+(x2-x1)*(i+.5)/n,y=y1+(y2-y1-10)*u;g.line(x,y,x-2.5,y+10,{c:col||'#3b82d6',w:2.2});}};
P.snow=function(g,x1,x2,y1,y2,n){for(var i=0;i<n;i++){var u=(g.T*.45+P.r(i))%1;g.circ(x1+(x2-x1)*P.r(i+50)+4*Math.sin(g.T*2+i),y1+(y2-y1)*u,2.6,{f:'#fff',c:'#a9c4de',w:1});}};
P.sea=function(g,x1,x2,y,h,col){var p=[[x1,y+h]];for(var x=x1;x<=x2;x+=6)p.push([x,y+2.2*Math.sin(x/14+g.T*2)]);p.push([x2,y+h]);g.poly(p,{f:col||'#4a9fe0',c:0});};
/* 表のような四角：見出しと中身 */
P.panel=function(g,x,y,w,h,s,k,col,f){if(k===undefined)k=1;if(k<=0)return;g.alpha(k,function(){g.rect(x,y,w,h,{f:f||'#fff',c:col,w:2.4});g.rect(x,y,w,28,{f:col,c:0});g.txt(x+w/2,y+15,s,{c:'#fff',st:0,z:16,free:1});});};
/* 渦（台風・銀河） */
P.swirl=function(g,x,y,R,rot,col,n,w,sq){var c=g.c;c.save();c.translate(x,y);c.scale(1,sq||1);c.rotate(rot);c.lineCap='round';c.strokeStyle=col;for(var a=0;a<(n||2);a++)for(var i=0;i<40;i++){var t=i/40,q=t*4.4+a*2*PI/(n||2),r=R*(.12+.88*t);c.globalAlpha=.9*(1-t*.75);c.lineWidth=(w||12)*(1-t*.55);c.beginPath();c.arc(0,0,r,q,q+.16);c.stroke();}c.restore();};
P.an=function(g,id,s,t){var c=g.c;if(!window.ANIM)return;c.save();c.translate(0,7);c.scale(.75,.75);c.beginPath();c.rect(0,0,640,380);c.clip();window.ANIM.draw[id](c,s,Math.max(.01,t));c.restore();};
/* 日本列島（ざっくり） x,y＝中心、s＝大きさ */
P.japan=function(g,x,y,s,col,o){o=o||{};var J=[[[34,-58],[48,-66],[62,-52],[54,-40],[40,-36],[32,-44]],[[36,-32],[42,-24],[36,-4],[34,10],[22,20],[6,24],[-10,28],[-26,34],[-38,38],[-36,30],[-20,24],[-4,18],[8,14],[12,4],[22,0],[28,-14]],[[-22,38],[-8,34],[-10,42],[-20,46]],[[-46,40],[-34,42],[-32,56],[-40,64],[-48,54]]];J.forEach(function(p){g.poly(p.map(function(q){return [x+q[0]*s,y+q[1]*s];}),{f:col||'#7dbb6e',c:o.c||'#4c7a45',w:1.4});});};
/* 高気圧・低気圧の印 */
P.hl=function(g,x,y,s,col,k,r){if(k===undefined)k=1;if(k<=0)return;r=r||22;g.alpha(k,function(){[1.75,1.35].forEach(function(q){g.circ(x,y,r*q,{c:col,w:1.6});});g.circ(x,y,r,{f:'rgba(255,255,255,.9)',c:col,w:2.6});g.txt(x,y+1,s,{c:col,z:r*.95,st:0});});};
/* 前線：ty＝cold warm stat */
P.front=function(g,p,ty,k){if(k===undefined)k=1;if(k<=0)return;var R='#d9322b',B='#1f5fd0',L=g.on_path(p,0)[3]*k;g.path(p,{c:ty==='warm'?R:ty==='cold'?B:'#7048c8',w:4,k:k});for(var u=16,i=0;u<L-6;u+=26,i++){var q=g.on_path(p,u),w=ty==='warm'||(ty==='stat'&&i%2);g.at(q[0],q[1],q[2],function(){if(w)g.circ(0,0,8,{f:R,c:0,a:PI,b:2*PI});else{var s=ty==='stat'?1:-1;g.poly([[-8,0],[8,0],[0,s*12]],{f:B,c:0});}});}};
})();
