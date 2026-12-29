/* 第4講 宇宙 U1–U3 */
(function(){var A=VXP.add,P=VXP.P,PI=Math.PI;
A('U1',{t:'ビッグバンから、宇宙の晴れ上がりまで',sc:[
 '約138億年前。|宇宙は、とても熱い、|小さな、火の玉から始まりました。|ビッグバンです。',
 'ふくらみながら、冷えて、|10万分の1秒後に、|陽子と、中性子が、できました。',
 '約3分後。|陽子と、中性子が、くっついて、|ヘリウムの原子核に、なりました。',
 'まだ、光は、|電子に、ぶつかって、|まっすぐ、進めません。|霧の中の、ようです。',
 '約38万年後。|原子核が、|電子をつかまえて、|原子が、できました。',
 '光が、まっすぐ、進めるように、なりました。|これが、|宇宙の晴れ上がりです。'],
draw:function(g){var s=g.s,i,a,r,k,c=g.c,t=g.t;
 if(s===0){P.bg(g,'#05060f');k=g.k(0,2,1.4);if(k>0){var R=8+330*k,q=c.createRadialGradient(240,150,0,240,150,R);q.addColorStop(0,'#fff');q.addColorStop(.25,'#ffe27a');q.addColorStop(.6,'rgba(255,110,30,.9)');q.addColorStop(1,'rgba(200,30,20,0)');g.circ(240,150,R,{f:q,c:0});P.txt;P.tag(g,240,150,'ビッグバン',g.k(0,3),g.C.P,30);}else P.star(g,240,150,4+1.4*Math.sin(t*9),'#ffe27a');g.txt(20,28,'約138億年前',{a:'l',z:19,c:'#a03a00'});return;}
 var h=s<3?['#7a1c0a','#c2451a']:s<5?['#8a4a12','#d98a2c']:['#0b1230','#18214a'];if(s===5){k=g.k(5,2,1.2);P.bg(g,'#d98a2c');g.alpha(k,function(){P.space(g);});}else P.bg(g,h[0],h[1]);
 var T=['','10万分の1秒後','約3分後','','約38万年後','約38万年後'][s];
 var pr=function(x,y){g.ball(x,y,11,{f:'#ff7d6b'});g.txt(x,y,'＋',{z:14,c:'#fff',st:0});},ne=function(x,y){g.ball(x,y,11,{f:'#9fb0c4'});};
 if(s===1){k=g.k(1,2,.8);for(i=0;i<14;i++){var x=40+((i*71+g.T*(14+i%5*7))%410),y=70+(i*47%180)+10*Math.sin(g.T*2+i);if(k>0)g.alpha(k,function(){i%2?ne(x,y):pr(x,y);});if(k<1)g.circ(x,y,3,{f:'#ffe27a',c:0});}P.w(g,130,282,'● 陽子（水素の原子核）',{z:16,k:k,c:'#ffc4ba'});P.w(g,370,282,'● 中性子',{z:16,k:k,c:'#dbe4ee'});}
 if(s===2){for(i=0;i<3;i++){var cx=110+i*130,cy=150+(i%2)*30,m=g.k(2,1,1.4);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q,j){var d=g.lerp(38,9,m),x=cx+q[0]*d,y=cy+q[1]*d;(j%3)?ne(x,y):pr(x,y);});g.circ(cx,cy,28,{c:'#ffe27a',w:3*g.k(2,2),dash:1});}P.tag(g,240,264,'ヘリウムの原子核',g.k(2,2),g.C.O,20);}
 if(s===3){for(i=0;i<9;i++){pr(60+i*46,90+(i*67%140));}for(i=0;i<34;i++){g.circ(20+((i*53+g.T*40)%450),50+(i*37%210)+8*Math.sin(g.T*5+i),4,{f:'#5aa7ff',c:'#fff',w:1});}
  var p=[[20,150]],v=[1,0];for(i=1;i<13;i++)p.push([20+i*17+22*Math.sin(i*2.7),150+58*Math.sin(i*4.1)]);g.ray(p,(t*.28)%1,{c:'#fff36b',w:3.4});P.w(g,400,28,'● 電子',{c:'#a9d2ff',z:16});P.w(g,240,280,'光は まっすぐ進めない',{z:21,k:g.k(3,2)});}
 if(s>=4){k=s===5?1:g.k(4,2,1.3);for(i=0;i<9;i++){var x=60+i*46,y=90+(i*67%140);if(s===5)y+=(y<150?-16:22);pr(x,y);a=g.T*4+i;r=g.lerp(50,20,k);g.circ(x,y,20,{c:'rgba(255,255,255,'+.6*k+')',w:1.2});g.circ(x+r*Math.cos(a),y+r*Math.sin(a),4,{f:'#5aa7ff',c:'#fff',w:1});}
  if(s===4){P.tag(g,240,276,'原子ができた（約3000K）',g.k(4,3),g.C.B,20);}else{for(i=0;i<3;i++){var u=(t*.5+i*.33)%1;g.ray([[10,138+i*14],[470,138+i*14]],g.clamp(g.since(5,0)*.7),{c:'#fff36b',w:3.4});}P.tag(g,240,280,'宇宙の晴れ上がり',g.k(5,2),g.C.P,23);}}
 if(T)P.w(g,240,28,T,{z:23,c:'#ffe27a'});
}});
A('U2',{t:'銀河系の形と、太陽系の場所',sc:[
 '太陽系がある、星の大集団が、|銀河系です。|約2000億個の恒星が、|うずをまいています。',
 '横から見ると、|まんなかが、ふくらんでいます。|ここが、バルジです。',
 '平たい部分が、|円盤部。|直径は、約10万光年です。',
 'まわりを、|球のように、つつむのが、ハロー。|直径、約15万光年です。',
 '太陽系は、|中心から、約2万8千光年の所。|円盤を、内側から見た姿が、|天の川です。',
 '若い星が集まる、散開星団は、|円盤部に。|古い星が集まる、球状星団は、|おもに、ハローにあります。'],
draw:function(g){P.space(g);var s=g.s,i,a,r,k,c=g.c,cx=240,cy=150;
 if(s===0){var rot=g.T*.18;c.save();c.translate(cx,cy);c.scale(1,.62);for(i=0;i<520;i++){r=12+190*Math.pow(P.r(i),.8);a=r*.028+(i%2)*PI+(P.r(i+600)-.5)*1.1-rot*3;g.circ(r*Math.cos(a),r*Math.sin(a),.9+P.r(i+900)*1.6,{f:i%5?'rgba(180,205,255,.85)':'rgba(255,200,215,.9)',c:0});}c.restore();P.star(g,cx,cy,22,'#fff0b8');P.w(g,240,28,'銀河系',{z:23,k:g.k(0,1),c:'#ffe27a'});P.w(g,240,278,'恒星 約2000億個',{z:21,k:g.k(0,2)});return;}
 k=s===3?g.k(3,1,1):s>3?1:0;if(k)g.circ(cx,cy,118,{f:'rgba(120,160,255,'+.14*k+')',c:'rgba(150,190,255,'+.7*k+')',w:2,dash:1});
 if(s>=3)for(i=0;i<16;i++){a=i*2.4;r=52+P.r(i+4)*58;var y=cy+r*Math.sin(a);if(Math.abs(y-cy)<26)y+=y<cy?-26:26;P.star(g,cx+r*Math.cos(a),y,s===5?4.6+g.k(5,2)*1.6:3.4,'#ffcf8a',k);}
 for(i=0;i<420;i++){var x=(P.r(i)-.5)*2;g.circ(cx+x*168,cy+(P.r(i+500)-.5)*(1-Math.abs(x)*.7)*22,1+P.r(i+90),{f:i%4?'rgba(180,205,255,.85)':'rgba(255,235,190,.9)',c:0});}
 var q=c.createRadialGradient(cx,cy,2,cx,cy,44);q.addColorStop(0,'#fff6d0');q.addColorStop(.6,'rgba(255,205,120,.85)');q.addColorStop(1,'rgba(255,180,80,0)');c.save();c.translate(cx,cy);c.scale(1,.7);g.at(0,0,0,function(){g.circ(0,0,44,{f:(function(){var z=c.createRadialGradient(0,0,2,0,0,44);z.addColorStop(0,'#fff6d0');z.addColorStop(.6,'rgba(255,205,120,.85)');z.addColorStop(1,'rgba(255,180,80,0)');return z;})(),c:0});});c.restore();
 if(s===1)g.pop(240,52,'バルジ',g.k(1,2),{tx:240,ty:124,z:21});
 if(s===2){g.pop(100,72,'円盤部',g.k(2,1),{tx:130,ty:142,z:21});g.dim(72,206,408,206,'',g.k(2,2),{c:'#fff'});P.w(g,240,230,'直径 約10万光年',{z:20,k:g.k(2,2),c:'#ffe27a'});}
 if(s===3){g.pop(400,46,'ハロー',g.k(3,1),{tx:326,ty:74,z:21});P.w(g,240,286,'直径 約15万光年',{z:19,k:g.k(3,2),c:'#ffe27a'});}
 if(s===4){k=g.k(4,0);g.circ(334,cy,6+1.5*Math.sin(g.T*5),{f:'#ff4d6d',c:'#fff',w:2});g.pop(396,72,'太陽系',k,{tx:336,ty:142,z:20});g.dim(240,196,334,196,'',g.k(4,1),{c:'#fff'});P.w(g,300,218,'約2万8千光年',{z:18,k:g.k(4,1),c:'#ffe27a'});P.w(g,240,284,'円盤を 内側から見ると「天の川」',{z:18,k:g.k(4,3)});}
 if(s===5){for(i=0;i<5;i++)for(var j=0;j<6;j++)P.star(g,100+i*70+(i>1?16:0)+(P.r(i*9+j)-.5)*14,cy+(P.r(i*9+j+50)-.5)*12,2.4,'#8fd0ff',g.k(5,0));g.pop(98,216,'散開星団\n若い・円盤部',g.k(5,1),{c:g.C.B,tx:112,ty:158,z:18});g.pop(392,40,'球状星団\n古い・ハロー',g.k(5,2),{c:'#b0713a',tx:300,ty:78,z:18});}
}});
A('U3',{t:'銀河の集まりと、ふくらむ宇宙',sc:[
 '銀河が、|数個から、数十個集まって、|銀河群。|銀河系は、局部銀河群に、います。',
 '数百個から、数千個なら、|銀河団。|それが、つながって、|超銀河団になります。',
 '宇宙全体を見ると、|銀河は、|泡の膜のように、ならんでいます。|泡構造です。',
 'ハッブルは、|遠い銀河ほど、|速く、遠ざかることを、|発見しました。',
 'ふくらむ、風船と、同じです。|宇宙全体が、|ふくらんでいる、|膨張している、証拠です。'],
draw:function(g){P.space(g);var s=g.s,i,a,r,k,c=g.c;
 var gal=function(x,y,z,i,k){g.alpha(k===undefined?1:k,function(){g.at(x,y,i*1.3,function(){var q=c.createRadialGradient(0,0,0,0,0,z);q.addColorStop(0,'#fff8dc');q.addColorStop(.3,'rgba(255,220,170,.9)');q.addColorStop(1,'rgba(130,160,255,0)');c.scale(1,.45);g.circ(0,0,z,{f:q,c:0});});});};
 if(s===0){for(i=0;i<14;i++){a=i*2.4;r=24+i*7.5;gal(240+r*1.35*Math.cos(a+g.T*.04),145+r*.9*Math.sin(a+g.T*.04),i<2?32:16,i,g.clamp(g.since(0,1)*2-i*.12+(i<2?1:0)));}g.circ(240,145,122,{c:'rgba(255,226,122,'+g.k(0,2)+')',w:2,dash:1});P.tag(g,240,28,'銀河群',g.k(0,2),'#6b5fc7',21);g.pop(98,254,'局部銀河群\n（銀河系・アンドロメダ銀河）',g.k(0,3),{z:16});}
 if(s===1){var Cc=[[110,110],[250,190],[380,95]];k=g.k(1,2,1);Cc.forEach(function(p,j){for(i=0;i<46;i++){a=P.r(i+j*50)*6.28;r=52*Math.sqrt(P.r(i+j*50+300));gal(p[0]+r*Math.cos(a),p[1]+r*Math.sin(a),9,i,j===1||s>1?1:k);}});g.alpha(k,function(){for(i=0;i<34;i++){var u=i/34,q=g.on_path(Cc,u*g.on_path(Cc,0)[3]);gal(q[0]+(P.r(i)-.5)*20,q[1]+(P.r(i+9)-.5)*20,8,i);}});P.tag(g,250,262,'銀河団（数百〜数千個）',g.k(1,1),'#6b5fc7',18);P.tag(g,240,26,'超銀河団＝銀河団のつながり',g.k(1,3),g.C.P,18);}
 if(s===2){var B=[[90,90,72],[220,70,62],[340,96,66],[440,60,50],[60,220,62],[180,196,66],[306,220,64],[424,196,60]];g.rect(0,0,480,300,{f:'rgba(5,8,24,.5)',c:0});B.forEach(function(b,j){for(i=0;i<64;i++){a=i*2*PI/64+P.r(i+j*70)*.1;r=b[2]+(P.r(i+j*70+20)-.5)*9;g.circ(b[0]+r*Math.cos(a),b[1]+r*Math.sin(a),1.4+P.r(i),{f:i%3?'#cfdcff':'#ffd9a8',c:0});}});P.tag(g,240,34,'泡構造（宇宙の大規模構造）',g.k(2,3),g.C.P,20);}
 if(s===3){var t=(g.t%5)/5;[[56,.18],[92,.4],[130,.62]].forEach(function(d,j){for(i=0;i<4;i++){a=i*PI/2+j*.6+.3;r=d[0]*(1+.55*t);var x=240+r*1.35*Math.cos(a),y=150+r*.85*Math.sin(a);gal(x,y,15,i+j);g.arr(x,y,Math.cos(a)*(8+d[0]*.38),Math.sin(a)*(8+d[0]*.38)*.8,'#ffe27a',g.k(3,1),'',{w:3});}});gal(240,150,30,1);P.w(g,240,176,'銀河系',{z:15});P.tag(g,240,26,'遠い銀河ほど 速く遠ざかる',g.k(3,2),g.C.P,20);P.w(g,60,284,'ハッブル（1929年）',{z:15,a:'l',k:g.k(3,0)});}
 if(s===4){var u=g.ease((g.t%6)/4.5),R=46+66*u,q=c.createRadialGradient(240-R*.3,150-R*.3,4,240,150,R);q.addColorStop(0,'#ffd6e6');q.addColorStop(1,'#e0588f');g.circ(240,150,R,{f:q,c:'#a61e4d',w:2});g.poly([[240,150+R],[233,160+R],[247,160+R]],{f:'#e0588f',c:'#a61e4d'});g.path([[240,160+R],[236,200+R],[244,290]],{c:'#fff',w:1.5});[[-.55,-.4],[.1,-.65],[.6,-.15],[-.1,.05],[-.6,.35],[.3,.5]].forEach(function(p,i){gal(240+p[0]*R,150+p[1]*R,17,i);});for(i=0;i<8;i++){a=i*PI/4;g.arr(240+Math.cos(a)*(R+12),150+Math.sin(a)*(R+12),Math.cos(a)*22,Math.sin(a)*22,'#ffe27a',g.k(4,1),'',{w:4});}P.tag(g,400,270,'宇宙は膨張している',g.k(4,3),g.C.P,19);}
}});
})();
