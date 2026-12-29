/* 第2講 太陽 S1–S3 */
(function(){var A=VXP.add,P=VXP.P,PI=Math.PI;
A('S1',{t:'太陽は、なぜ光る？　どれくらい大きい？',sc:[
 '太陽の中心は、|約1600万ケルビン。|とても高温です。',
 '水素の原子核、4個が、|くっついて、|ヘリウムの原子核、1個に変わります。|核融合反応です。',
 'このとき出る、|大きなエネルギーが、|太陽の、光と熱の、もとです。',
 '光は、約500秒、|つまり、約8分で、|地球に届きます。|この距離が、1天文単位。約1億5000万kmです。',
 '太陽の直径は、|地球の、約109倍。|ならべると、|地球は、こんなに小さいのです。'],
draw:function(g){P.space(g);var s=g.s,i,a,k;
 if(s===0){P.sun(g,240,155,96);g.k(0,1)&&g.alpha(g.k(0,1),function(){g.circ(240,155,26+2*Math.sin(g.T*5),{f:'#fff',c:'#ff7a22',w:3});});P.w(g,240,34,'中心 約1600万K',{k:g.k(0,1),z:22,c:'#ffe27a'});P.w(g,240,278,'表面 約6000K',{k:g.k(0,2),z:18});}
 if(s===1||s===2){P.bg(g,'#7a1f0c','#c4481a');var m=s===2?1:g.k(1,1,1.6),d=g.lerp(92,13,m),He=s===2?1:g.k(1,2,.6);
  g.circ(240,150,120+4*Math.sin(g.T*3),{f:'rgba(255,190,80,.16)',c:0});
  if(s===2||He>0)for(i=0;i<14;i++){a=i*PI/7;var u=(g.T*.55+i*.37)%1;g.arr(240+Math.cos(a)*(48+80*u),150+Math.sin(a)*(48+80*u),Math.cos(a)*24,Math.sin(a)*24,'#fff3a0',s===2?1-u*.6:He*(1-u),'',{w:4});}
  for(i=0;i<4;i++){a=PI/4+i*PI/2+(1-m)*g.T*.3;g.ball(240+d*Math.cos(a),150+d*Math.sin(a),15,{f:i<2||!He?'#ff9c8a':'#c9d2dd'});}
  P.w(g,100,40,'水素の原子核 4個',{z:18,k:s===1?g.k(1,0):1});P.w(g,366,268,'ヘリウムの原子核 1個',{z:18,k:He,c:'#ffe27a'});
  if(s===1)P.tag(g,360,40,'核融合反応',g.k(1,3),g.C.P,20);else P.tag(g,360,40,'光と熱の もと！',g.k(2,2),g.C.P,20);}
 if(s===3){P.sun(g,40,140,44);P.earth(g,436,140,13,g.T*.5);P.w(g,436,168,'地球',{z:15});u=(g.t*.33)%1;g.line(90,140,420,140,{c:'rgba(255,240,160,.35)',w:2,dash:1});for(i=0;i<5;i++){var x=90+330*((u+i*.2)%1);g.circ(x,140,4,{f:'#fff3a0',c:0});}
  P.w(g,250,108,'光で 約500秒（約8分）',{k:g.k(3,1),z:21,c:'#ffe27a'});g.dim(84,200,436,200,'',g.k(3,3),{c:'#fff'});P.tag(g,256,232,'1天文単位＝約1億5000万km',g.k(3,3),'#1F6FB2',19);}
 if(s===4){k=g.k(4,1,1);P.sun(g,240,470,300);var n=Math.floor(g.clamp(g.since(4,1)/2)*109);P.w(g,240,40,'直径は 地球の 約'+(g.since(4,1)>0?Math.max(1,n):1)+'倍',{z:24,c:'#ffe27a'});P.w(g,240,240,'太陽',{c:'#7a3b00',z:26});P.earth(g,240,110,2.8,0);g.circ(240,110,12,{c:'#8fd0ff',w:2,dash:1});g.pop(330,96,'地球',g.k(4,3),{tx:254,ty:109});}
}});
A('S2',{t:'太陽の表面と、外側の大気',sc:[
 '光って見える、太陽の表面を、|光球といいます。|約6000ケルビンです。',
 '黒い点は、黒点。|約4500ケルビンと、|まわりより、温度が低いので、|黒く見えます。',
 '強い磁場が、|中から上がってくる熱を、|さまたげているからです。',
 '光球の外の、赤い、うすい層が、彩層。|炎のように吹き上がるガスは、|プロミネンスです。',
 'いちばん外側が、コロナ。|うすいのに、|100万ケルビン以上もあります。',
 '黒点の近くで起こる、|大爆発が、|フレアです。'],
draw:function(g){var s=g.s,i,a,k,c=g.c,cx=240,cy=165,R=84;
 if(s===2){P.bg(g,'#ffb437','#e2571b');k=1;for(i=0;i<7;i++){var x=40+i*66,mid=i===3,u=(g.T*.5+i*.13)%1;if(!mid)g.arr(x,270-u*110,0,-46,'#fff3c0',1,'',{w:6,h:15});else g.arr(x,292-u*46,0,-36,'#fff3c0',g.k(2,1),'',{w:6,h:15});}
  g.rect(0,0,480,86,{f:'#ffe27a',c:0});c.fillStyle='#5a2508';c.beginPath();c.ellipse(238,86,48,17,0,0,7);c.fill();for(i=0;i<5;i++){g.at(238,86,0,function(){c.strokeStyle='rgba(31,111,178,.9)';c.lineWidth=2.6;c.globalAlpha=g.k(2,0);[-1,1].forEach(function(q){c.beginPath();c.moveTo((i-2)*12,90);c.quadraticCurveTo((i-2)*12,-20,(i-2)*12+q*(10+i*4),-78);c.stroke();});});}
  g.line(180,186,298,186,{c:g.C.P,w:6,k:g.k(2,2)});g.txt(66,36,'黒点の断面',{z:17});g.pop(372,40,'強い磁場',g.k(2,0),{c:g.C.B,tx:262,ty:50});g.pop(384,238,'熱が 上がれない\n→ 温度が低い',g.k(2,2),{tx:296,ty:188});return;}
 P.space(g);
 if(s>=4){k=s===4?g.k(4,0,1.4):1;for(i=0;i<28;i++){a=i*PI/14;var L=60+34*Math.sin(i*2.3)+6*Math.sin(g.T*1.4+i);g.alpha(k*.34,function(){g.poly([[cx+R*Math.cos(a-.1),cy+R*Math.sin(a-.1)],[cx+(R+L)*Math.cos(a),cy+(R+L)*Math.sin(a)],[cx+R*Math.cos(a+.1),cy+R*Math.sin(a+.1)]],{f:'#eaf3ff',c:0});});}}
 if(s>=3)g.circ(cx,cy,R+5,{c:'#ff5470',w:7,al:1,k:1});
 P.sun(g,cx,cy,R);P.clip(g,cx,cy,R,function(){for(i=0;i<150;i++){a=P.r(i)*6.28;var r=R*Math.sqrt(P.r(i+200));g.circ(cx+r*Math.cos(a),cy+r*Math.sin(a),4+1.4*Math.sin(g.T*2+i),{c:'rgba(214,120,20,.28)',w:1});}});
 if(s>=1)[[-24,-14,11],[-4,-6,6],[36,28,8]].forEach(function(q){var k=s===1?g.k(1,0):1;c.save();c.globalAlpha=k;c.beginPath();c.ellipse(cx+q[0],cy+q[1],q[2]*1.6,q[2]*1.15,0,0,7);c.fillStyle='#c26a16';c.fill();c.beginPath();c.ellipse(cx+q[0],cy+q[1],q[2],q[2]*.7,0,0,7);c.fillStyle='#3a1604';c.fill();c.restore();});
 if(s===0){P.tag(g,240,34,'光球＝太陽の表面',g.k(0,1),g.C.O,19);P.w(g,240,278,'約6000K',{k:g.k(0,2),z:23,c:'#ffe27a'});}
 if(s===1){g.pop(90,70,'黒点',g.k(1,0),{tx:204,ty:146,z:19});P.w(g,240,278,'約4500K（光球より 低温）',{k:g.k(1,1),z:21,c:'#ffe27a'});}
 if(s===3){g.pop(90,70,'彩層（赤い層）',g.k(3,0),{tx:176,ty:104,z:18});k=g.k(3,1,1);if(k>0){for(i=0;i<3;i++){c.save();c.beginPath();c.arc(cx+R*Math.cos(-.35),cy+R*Math.sin(-.35),(26+i*6+3*Math.sin(g.T*2+i))*k,-2.1,1.3);c.strokeStyle=['#ff3b2e','#ff7a45','#ff5470'][i];c.lineWidth=6;c.lineCap='round';c.stroke();c.restore();}g.pop(398,60,'プロミネンス',g.k(3,2),{tx:346,ty:112,z:18});}}
 if(s===4){P.tag(g,240,24,'コロナ',g.k(4,0),'#1F6FB2',20);P.w(g,240,284,'100万K以上！',{k:g.k(4,2),z:23,c:'#ffe27a'});}
 if(s===5){k=g.k(5,1,.3);if(k>0){var q=.7+.3*Math.sin(g.T*9);P.star(g,cx-24,cy-14,34*q*k,'#fff8c8');for(i=0;i<12;i++){a=i*PI/6;u=(g.t*1.1+i*.3)%1;g.circ(cx-24+Math.cos(a)*u*120,cy-14+Math.sin(a)*u*120,3.4*(1-u)+1,{f:'#fff3a0',c:0});}}g.pop(96,54,'フレア（大爆発）',g.k(5,2),{tx:196,ty:136,z:19});}
}});
A('S2',{t:'黒点が動く ＝ 太陽は自転している',sc:[
 '黒点を、毎日、観察すると、|東から西へ、|動いていきます。',
 '太陽が、|自転しているからです。|地球から見ると、|約27日で、1周します。',
 'しかも、|赤道の近くは速く、|極に近いほど、おそい。|緯度で、周期が、ちがうのです。',
 '固い球なら、|こうは、なりません。|太陽が、|ガスでできている、証拠です。'],
draw:function(g){P.space(g);var s=g.s,cx=240,cy=152,R=104,i;P.sun(g,cx,cy,R);
 if(s<2){P.w(g,96,152,'東',{z:20});P.w(g,384,152,'西',{z:20});}
 var spot=function(lat,ph,z){var y=cy-R*Math.sin(lat),r=R*Math.cos(lat),x=cx+r*Math.sin(ph),q=Math.cos(ph);if(q<=0)return;g.c.save();g.c.beginPath();g.c.ellipse(x,y,z*Math.max(.25,q),z*.8,0,0,7);g.c.fillStyle='#3a1604';g.c.fill();g.c.strokeStyle='#c26a16';g.c.lineWidth=3;g.c.stroke();g.c.restore();};
 if(s<2){var T=g.T,ph=-1.2+((T*.5)%3.1);spot(.3,ph,11);spot(.22,ph-.24,6);var d=Math.max(0,Math.round((ph+1.2)/(2*PI)*27));if(s===0){g.arr(180,274,120,0,'#ffe27a',g.k(0,1));P.w(g,240,28,(d+1)+'日目',{z:22,c:'#ffe27a'});}else{g.line(cx,20,cx,48,{c:'#fff',w:3});g.line(cx,256,cx,284,{c:'#fff',w:3});P.tag(g,120,34,'太陽の自転',g.k(1,1),g.C.O,19);P.w(g,372,270,'約27日で 1周',{k:g.k(1,3),z:22,c:'#ffe27a'});}}
 else{[0,.5,-.5,.95,-.95].forEach(function(l,i){var y=cy-R*Math.sin(l),r=R*Math.cos(l);g.line(cx-r,y,cx+r,y,{c:'rgba(120,50,0,.35)',w:1.4});var v=.62-.24*Math.abs(l);spot(l,-1.4+((g.T*v+i*.2)%2.9),8);});
  if(s===2){g.arr(362,152,64,0,'#ffe27a',g.k(2,1),'',{w:5});P.w(g,410,128,'速い',{k:g.k(2,1),c:'#ffe27a',z:18});g.arr(330,66,28,0,'#8fd0ff',g.k(2,2),'',{w:5});P.w(g,392,66,'おそい',{k:g.k(2,2),c:'#8fd0ff',z:18});P.tag(g,240,24,'緯度で 周期がちがう',g.k(2,3),g.C.P,18);}
  else P.tag(g,240,276,'太陽は ガスの球',g.k(3,3),g.C.P,22);}
}});
A('S3',{t:'太陽風・オーロラ・フレアの影響',sc:[
 '太陽からは、|電気をおびた粒子が、|いつも、吹き出しています。|太陽風です。',
 '地球は、磁場に、|おおわれています。|これが盾になって、|太陽風を、防いでいます。',
 '一部の粒が、|北極や、南極の近くに入り、|酸素や窒素と、ぶつかって、光ります。|オーロラです。',
 '大きなフレアが起きると、|X線や紫外線が、[電離層=>でんりそう]を乱し、|通信が、できなくなります。|デリンジャー現象です。',
 '粒子が、|地球の地磁気を、乱すのは、|[磁気嵐=>じきあらし]。|方位磁針が、くるうことも、あります。'],
draw:function(g){var s=g.s,i,u,a,c=g.c;
 if(s===2){P.bg(g,'#07122c','#1b3a4e');for(i=0;i<50;i++)g.circ(P.r(i)*480,P.r(i+200)*200,1,{f:'rgba(255,255,255,.7)',c:0});var k=g.k(2,2,1.4);for(var j=0;j<3;j++)for(i=0;i<60;i++){var x=i*8.4,y=96+j*26+20*Math.sin(x/62+g.T*.7+j*1.5),h=60+18*Math.sin(x/21+g.T*2+j);var q=c.createLinearGradient(0,y-h,0,y);q.addColorStop(0,'rgba(190,80,220,0)');q.addColorStop(.4,'rgba(120,130,230,'+.2*k+')');q.addColorStop(1,'rgba(70,240,150,'+.42*k+')');c.fillStyle=q;c.fillRect(x,y-h,8,h);}
  for(i=0;i<22;i++){u=(g.t*.7+P.r(i))%1;g.circ(P.r(i+30)*480-u*30,u*110,2,{f:'rgba(255,240,150,'+(1-u)+')',c:0});}
  g.poly([[0,250],[90,226],[200,246],[330,222],[480,248],[480,300],[0,300]],{f:'#0d1c28',c:0});P.emo(g,'🏠',110,222,34);P.tag(g,240,274,'オーロラ',g.k(2,3),'#2A9D4B',22);P.w(g,110,28,'O・N とぶつかって光る',{k:g.k(2,2),z:16,a:'m'});return;}
 P.space(g);P.sun(g,-6,150,66);var ex=350,ey=150,sh=s>=1,burst=s>=3;
 if(sh){var kk=s===1?g.k(1,0,1):1,w=s===4?6*Math.sin(g.T*9)*g.k(4,1):0;g.alpha(kk*.9,function(){c.strokeStyle='#7fc7ff';c.lineWidth=1.8;for(i=1;i<=4;i++){[1,-1].forEach(function(d){c.beginPath();c.moveTo(ex,ey-d*18);c.bezierCurveTo(ex-20-i*18+w,ey-d*(24+i*20),ex-24-i*17-w,ey-d*4,ex-20-i*16,ey);c.stroke();c.beginPath();c.moveTo(ex,ey-d*18);c.bezierCurveTo(ex+20+i*14,ey-d*(24+i*22)+w,ex+70+i*22,ey-d*20,ex+40+i*34,ey-d*3);c.stroke();});}});}
 for(i=0;i<(burst?90:46);i++){u=(g.T*(burst?.6:.32)*(.8+.4*P.r(i))+P.r(i+90))%1;var y0=150+(P.r(i+40)-.5)*260,x=60+u*430,y=150+(y0-150)*(.35+.65*u);if(sh&&x>240){var d=(x-240)/150,sd=y>=150?1:-1;y=150+sd*Math.max(Math.abs(y-150),g.clamp(d*2.4)*(92+40*P.r(i+7)));}g.circ(x,y,burst?2.8:2.2,{f:burst?'#ffb35c':'#ffe27a',c:0});}
 P.earth(g,ex,ey,18,g.T*.6);
 if(s===0){P.tag(g,250,36,'太陽風',g.k(0,3),g.C.O,22);P.w(g,250,268,'電気をおびた 粒子の流れ',{k:g.k(0,1),z:19,c:'#ffe27a'});}
 if(s===1){g.pop(210,40,'地球の磁場 ＝ 盾',g.k(1,2),{c:g.C.B,tx:282,ty:118,z:19});}
 if(s===3){P.star(g,56,128,20+5*Math.sin(g.T*8),'#fff8c8');for(i=0;i<3;i++){u=(g.t*.7+i/3)%1;var wv=[];for(j=0;j<26;j++)wv.push([70+u*230+j*2.4,110+i*34+6*Math.sin(j*.9)]);if(u<.97)g.poly(wv,{close:false,c:'#ff8fd0',w:2.6});}g.circ(ex,ey,30,{c:'#9affc0',w:3,dash:1});g.pop(396,62,'電離層が乱れる',g.k(3,1),{tx:360,ty:122,z:16});P.tag(g,220,276,'デリンジャー現象＝通信ができない',g.k(3,3),g.C.P,18);P.emo(g,'📵',444,230,32,g.k(3,2));}
 if(s===4){P.tag(g,220,30,'磁気嵐＝地磁気が乱れる',g.k(4,2),g.C.P,19);g.alpha(g.k(4,3),function(){g.circ(130,242,34,{f:'#fff',w:3});g.at(130,242,Math.sin(g.T*7)*1.1+Math.sin(g.T*3.1),function(){g.poly([[0,-26],[6,0],[-6,0]],{f:'#d9322b',c:0});g.poly([[0,26],[6,0],[-6,0]],{f:'#8a94a3',c:0});});});}
}});
})();
