/* 第1講 太陽系の誕生としくみ T1–T5 */
(function(){var A=VXP.add,P=VXP.P,PI=Math.PI;
var ORD=['mer','ven','ear','mar','jup','sat','ura','nep'],RR=[46,62,80,98,132,164,192,218],SZ=[3.6,5.2,5.8,4.6,13,10.5,8,7.6];
A('T1',{t:'太陽系は、どうやってできた？',sc:[
 '宇宙に、|ガスとチリの雲が、ただよっていました。|[星間雲=>せいかんうん]です。',
 '雲は、|回りながら、自分の重力で、ちぢんでいきます。|そして、平たい円盤になりました。',
 '円盤の、まんなかに、|生まれたばかりの太陽、|原始太陽が、できました。',
 'まわりのチリは、|集まって、直径10キロほどの、[微惑星=>びわくせい]になります。|それが、ぶつかって、くっついて、いきます。',
 '大きくなって、原始惑星。|そして、今の惑星に、なりました。|約46億年前の、できごとです。'],
draw:function(g){P.space(g);var cx=240,cy=150,s=g.s,f=s<1?0:s>1?1:g.ease(g.t/4),d=s<3?1:1-g.k(3,1,2.5),b=s<3?0:g.k(3,1,2.5)*(s<4?1:1-g.k(4,0,2)),i,a,r;
 for(i=0;i<190;i++){a=P.r(i)*6.28+g.T*(.12+.35*f)*(1.3-P.r(i+300)*.7);r=g.lerp(30+P.r(i+300)*225,34+P.r(i+300)*180,f);g.circ(cx+r*Math.cos(a),cy+r*g.lerp(.72,.36,f)*Math.sin(a)+(P.r(i+77)-.5)*g.lerp(50,7,f),1.2+P.r(i+500)*g.lerp(5,2.2,f),{f:P.r(i)>.5?'rgba(170,185,255,'+.42*d+')':'rgba(230,190,160,'+.5*d+')',c:0});}
 if(b>0)for(i=0;i<34;i++){var m=g.since(3,2),j=i%2&&m>0?g.clamp(m/4):0;a=i*2.4+g.T*.45+j*.25;r=44+i*5.2;if(j<1)g.circ(cx+r*Math.cos(a),cy+r*.36*Math.sin(a),(i%2?3.2:3.2+g.clamp(m/4)*2.4),{f:i<15?'#d9a878':'#b7cbe6',c:'#553',w:.8,al:b});}
 if(s>=2)P.sun(g,cx,cy,8+15*g.k(2,1,1.5));
 if(s>=4){var k=g.k(4,1,1.2);RR.forEach(function(r,i){g.alpha(k*.35,function(){g.c.beginPath();g.c.ellipse(cx,cy,r,r*.36,0,0,7);g.c.strokeStyle='#fff';g.c.lineWidth=1;g.c.stroke();});a=i*2.2+g.T*(1.1-i*.11);P.pl(g,ORD[i],cx+r*Math.cos(a),cy+r*.36*Math.sin(a),SZ[i],k);});}
 if(s===0)P.tag(g,240,34,'星間雲（ガスとチリ）',g.k(0,2),'#6b5fc7');
 if(s===1)P.tag(g,240,34,'ちぢんで、平たい円盤に',g.k(1,2),'#6b5fc7');
 if(s===2)P.tag(g,240,34,'原始太陽',g.k(2,2),g.C.O);
 if(s===3)P.tag(g,240,34,'微惑星（直径 約10km）',g.k(3,1),'#b0713a');
 if(s===4){P.tag(g,240,34,'原始惑星 → 惑星',g.k(4,0),g.C.P);P.w(g,240,276,'約46億年前',{z:22,c:'#ffe27a',k:g.k(4,2)});}
}});
A('T1',{t:'地球型惑星と木星型惑星、何がちがう？',sc:[
 '太陽に近い所は、|とても高温です。|水やガスは、吹き飛ばされて、|岩石と金属が、残りました。',
 'こうして、できたのが、地球型惑星。|水星、金星、地球、火星の、4つです。',
 '太陽から遠い所は、|低温です。|氷も集まって、大きくなり、|まわりのガスを、たくさん引きつけました。',
 'これが、木星型惑星。|木星、土星、天王星、海王星の、4つです。',
 'くらべると、|地球型は、小さくて、密度が大きい。|木星型は、大きくて、密度が小さい。|ここが、よく出ます。'],
draw:function(g){var s=g.s,i,k;if(s===4){P.bg(g,'#f3f7ff');P.panel(g,18,24,214,252,'地球型惑星',g.k(4,1),'#c2571a','#fff8f0');P.panel(g,248,24,214,252,'木星型惑星',g.k(4,2),'#1F6FB2','#f0f7ff');
  k=g.k(4,1);['mer','ven','ear','mar'].forEach(function(n,i){P.pl(g,n,52+i*49,88,[7,12,13,9][i],k);});g.txt(125,140,'小さい',{k:k,z:20});g.txt(125,176,'密度が 大きい',{k:k,z:20,c:g.C.P});g.txt(125,212,'岩石・金属',{k:k,z:18});
  k=g.k(4,2);P.pl(g,'jup',296,88,27,k);P.pl(g,'sat',368,88,17,k);P.pl(g,'ura',419,76,9,k);P.pl(g,'nep',440,100,9,k);g.txt(355,140,'大きい',{k:k,z:20});g.txt(355,176,'密度が 小さい',{k:k,z:20,c:g.C.P});g.txt(355,212,'水素・ヘリウムのガス',{k:k,z:18});
  g.pop(240,254,'大きさと密度が 逆！',g.k(4,3));return;}
 P.space(g);P.sun(g,-20,150,64);var q=g.c.createLinearGradient(40,0,250,0);q.addColorStop(0,'rgba(255,110,40,.42)');q.addColorStop(1,'rgba(255,110,40,0)');g.rect(0,0,250,300,{f:q,c:0});
 if(s>=2){q=g.c.createLinearGradient(230,0,480,0);q.addColorStop(0,'rgba(90,160,255,0)');q.addColorStop(1,'rgba(90,160,255,'+.32*g.k(2,0)+')');g.rect(230,0,250,300,{f:q,c:0});}
 g.line(232,40,232,280,{c:'rgba(255,255,255,.45)',dash:1});
 P.tag(g,130,28,'高温',s?1:g.k(0,1),'#d9482b');if(s>=2)P.tag(g,360,28,'低温',s>2?1:g.k(2,1),'#2f6fd0');
 var X=[70,110,152,198],bl=g.k(0,2,2.6);
 for(i=0;i<46;i++){var x0=60+P.r(i)*165,y=60+P.r(i+90)*200;if(i%2){if(s===0||bl<1)g.circ(x0+bl*(230+80*P.r(i)),y,2.6,{f:'rgba(140,200,255,'+(1-bl*.55)+')',c:0});}else if(s===0)g.circ(g.lerp(x0,X[i%4],g.k(0,3,1.6)*.8),g.lerp(y,160,g.k(0,3,1.6)*.8),3,{f:'#c9895a',c:0});}
 if(s===0){g.arr(80,262,110,0,'#8fd0ff',g.k(0,2));P.w(g,200,262,'水・ガス',{k:g.k(0,2),c:'#8fd0ff',a:'l',z:16});P.w(g,130,236,'岩石・金属が残る',{k:g.k(0,3),c:'#ffc59a',z:17});}
 if(s>=1)['mer','ven','ear','mar'].forEach(function(n,i){k=s>1?1:g.k(1,1,.4+i*.45);P.pl(g,n,X[i],150,[7,12,13,9][i],k);P.w(g,X[i],180+(i%2)*18,P.PL[n][0],{k:k,z:14});});
 if(s===1)P.tag(g,130,236,'地球型惑星',g.k(1,0),'#c2571a');
 var XX=[282,350,406,450],ZZ=[27,18,11,11];
 if(s>=2){k=s>2?1:g.k(2,2,2.4);if(s===2){for(i=0;i<60;i++){var a=P.r(i)*6.28,r=(20+70*P.r(i+44))*(1-((g.t*.35+P.r(i+9))%1)),t=i%4;g.circ(XX[t]+r*Math.cos(a),150+r*Math.sin(a),1.8,{f:i%3?'rgba(170,205,255,.75)':'#fff',c:0});}P.w(g,360,250,'氷とガスを引きつける',{k:g.k(2,3),c:'#bfe0ff',z:17});}
  ['jup','sat','ura','nep'].forEach(function(n,i){P.pl(g,n,XX[i],150,ZZ[i]*k,1);if(s===3)P.w(g,XX[i]+(i===3?-4:0),194+(i%2)*18,P.PL[n][0],{k:g.k(3,1,.4+i*.45),z:14});});}
 if(s===3)P.tag(g,360,250,'木星型惑星',g.k(3,0),'#1F6FB2');
}});
A('T2',{t:'地球が、今の姿になるまで',sc:[
 '約46億年前。|微惑星が、つぎつぎに、ぶつかって、|原始地球が、できました。',
 '微惑星から出た、水蒸気や、二酸化炭素が、|原始大気になって、地球を、おおいます。',
 '熱が、にげられません。|地面は、とけて、|マグマの海になりました。|マグマオーシャンです。',
 '衝突が、へると、|冷えて、地面が固まります。|水蒸気は、雨になって、ふりました。',
 '約40億年前、|原始海洋、海の、できあがりです。|二酸化炭素が、海にとけて、|空も、晴れていきました。'],
draw:function(g){P.space(g);var s=g.s,cx=240,cy=158,R=s?92:g.lerp(58,92,g.clamp(g.T/8)),i,hot=s<2?.35:s===2?g.lerp(.35,1,g.k(2,1,1.6)):s===3?1-g.k(3,1,3):0,atm=s<1?0:s===1?g.k(1,1,1.6):s<4?1:1-.65*g.k(4,2,2),sea=s<4?0:g.k(4,1,2);
 if(atm>0){for(i=3;i>0;i--)g.circ(cx,cy,R+i*13,{f:'rgba(215,200,180,'+.2*atm+')',c:0});}
 P.clip(g,cx,cy,R,function(c){c.fillStyle='#8a6a52';c.fillRect(0,0,480,300);c.globalAlpha=hot;c.fillStyle='#e8481c';c.fillRect(0,0,480,300);for(i=0;i<16;i++){c.fillStyle=i%2?'#ffb52e':'#ff7a22';c.beginPath();c.ellipse(cx+(P.r(i)-.5)*2*R,cy+(P.r(i+30)-.5)*2*R+4*Math.sin(g.T*1.5+i),16+14*P.r(i+8),6,P.r(i)*3,0,7);c.fill();}c.globalAlpha=1;
  if(sea>0){c.globalAlpha=sea;c.fillStyle='#3f8fe0';c.fillRect(0,0,480,300);c.fillStyle='#8a6a52';[[-40,-30,30,18],[36,20,34,16],[-20,56,20,10]].forEach(function(q){c.beginPath();c.ellipse(cx+q[0],cy+q[1],q[2],q[3],.3,0,7);c.fill();});c.globalAlpha=1;}});P.shade(g,cx,cy,R);
 var hits=s<3?1:0;if(hits)for(i=0;i<5;i++){var u=(g.T*.42+i*.2)%1,a=i*1.35+.5+Math.floor(g.T*.42+i*.2)*.9,r=g.lerp(260,R,Math.min(1,u/.8));if(u<.8)g.circ(cx+r*Math.cos(a),cy+r*Math.sin(a),6,{f:'#b58c6a',c:'#543',w:1});else g.circ(cx+R*Math.cos(a),cy+R*Math.sin(a),(u-.8)*80,{f:'rgba(255,220,90,'+(1-(u-.8)*5)+')',c:0});}
 if(s===0){P.w(g,60,30,'約46億年前',{c:'#ffe27a',z:17,a:'l'});P.tag(g,240,34,'原始地球',g.k(0,2),'#b0713a');}
 if(s===1){P.tag(g,240,28,'原始大気',g.k(1,1),'#8a7a66');for(i=0;i<5;i++)P.w(g,cx+Math.cos([-3.0,-2.55,-.6,-.15,.3][i])*(R+24),cy+Math.sin([-3.0,-2.55,-.6,-.15,.3][i])*(R+24),i%2?'CO_2':'H_2O',{k:g.k(1,1),z:14,c:'#fff'});}
 if(s===2){for(i=0;i<4;i++){var v=(g.t*.5+i*.25)%1,b=-2.5+i*.62,q=R+(v<.5?v*76:(1-v)*76);g.arr(cx+Math.cos(b)*q,cy+Math.sin(b)*q,Math.cos(b)*(v<.5?18:-18),Math.sin(b)*(v<.5?18:-18),'#ff8a5c',1,'',{w:4});}P.tag(g,240,28,'マグマオーシャン（マグマの海）',g.k(2,3),'#d9322b');}
 if(s===3){g.alpha(g.k(3,2),function(){for(i=0;i<5;i++)P.cloud(g,150+i*45,50+(i%2)*10,.8,'#d5dbe5');P.rain(g,140,340,66,130,16,'#9fd0ff');});P.tag(g,240,274,'冷えて固まる → 雨',g.k(3,1),'#1F6FB2');}
 if(s===4){P.w(g,60,30,'約40億年前',{c:'#ffe27a',z:17,a:'l',k:g.k(4,0)});P.tag(g,240,34,'原始海洋',g.k(4,1),'#1F6FB2');for(i=0;i<4;i++){var w=(g.t*.4+i*.25)%1;P.w(g,150+i*60,g.lerp(62,120,w),'CO_2',{k:g.k(4,2)*(1-w),z:15});}}
}});
A('T3',{t:'地球型惑星　4つのちがい',sc:[
 '水星は、|いちばん小さい惑星です。|大気がないので、|クレーターが、そのまま残っています。',
 '金星は、|二酸化炭素の、厚い大気に、つつまれています。|温室効果で、表面は、約460度。|自転の向きも、逆です。',
 '地球は、|水が、液体でいられる、|ハビタブルゾーンにあります。|密度は、惑星の中で、最大です。',
 '火星は、|半径が、地球の約半分。|鉄が、さびて、赤く見えます。|白い所は、氷とドライアイスの、[極冠=>きょっかん]です。'],
draw:function(g){P.space(g);var s=g.s,n=['mer','ven','ear','mar'],X=[70,180,300,410],Z=[14,29,30,17],c=g.C,i;
 n.forEach(function(q,i){if(i===s)return;g.alpha(.45,function(){P.pl(g,q,X[i],268,Z[i]*.55);});});
 var k=g.k(s,0,.7);P.sun(g,-34,130,46);
 P.pl(g,n[s],170,130,[42,64,66,46][s]*(.6+.4*k));P.tag(g,170,28,P.PL[n[s]][0],k,['#7d766b','#b98a26','#1F6FB2','#c04a28'][s],20);
 var T=[['いちばん小さい','大気なし','クレーターが残る'],['CO_2 の厚い大気','温室効果 約460℃','自転が逆向き'],['液体の水がある','ハビタブルゾーン','密度が最大'],['半径は地球の約 {1/2}','酸化した鉄で赤い','極冠（氷・ドライアイス）']][s];
 T.forEach(function(t,i){g.pop(366,72+i*58,t,g.k(s,i+1),{z:17});});
 if(s===1){for(i=0;i<3;i++){var u=(g.t*.5+i/3)%1,a=-.9+i*.5;g.arr(170+Math.cos(a)*(66+20*Math.sin(u*PI)),130+Math.sin(a)*(66+20*Math.sin(u*PI)),-Math.cos(a)*16,-Math.sin(a)*16,'#ff9a5c',g.k(1,2),'',{w:3});}g.alpha(g.k(1,3),function(){g.circ(170,130,80,{a:2.2,b:4.1,c:'#fff',w:3});g.arr(170+80*Math.cos(2.24),130+80*Math.sin(2.24),6,8,'#fff',1,'',{w:3});});}
 if(s===3)g.arr(228,84,-42,8,'#fff',g.k(3,3),'',{w:2.6});
}});
A('T4',{t:'木星型惑星　4つのちがい',sc:[
 '木星は、|太陽系で、最大の惑星です。|半径は、地球の、約11倍。|赤い、大きなうずは、[大赤斑=>だいせきはん]です。',
 '土星は、|大きなリングが、目じるし。|密度は、惑星の中で、最小です。|水に、うくほど軽いのです。',
 '天王星は、|自転軸が、ほぼ横だおしです。|大気のメタンで、青く見えます。',
 '海王星は、|太陽から、いちばん遠い惑星です。|これも、メタンで、青く見えます。'],
draw:function(g){P.space(g);var s=g.s,n=['jup','sat','ura','nep'],k=g.k(s,0,.7),r=[82,50,46,44][s]*(.6+.4*k),cx=150,cy=150;
 if(s===1&&g.k(1,3)>0){var q=g.k(1,3,1);g.alpha(q,function(){P.sea(g,0,300,176,124,'rgba(74,159,224,.85)');});cy=150+3*Math.sin(g.T*2)*q;}
 P.pl(g,n[s],cx,cy,r);
 if(s===1&&g.k(1,3)>0)g.alpha(g.k(1,3)*.6,function(){P.sea(g,0,300,176,124,'#4a9fe0');});
 P.tag(g,150,30,P.PL[n[s]][0],k,['#b0713a','#a8842c','#2f9aa3','#3b56c4'][s],20);
 if(s===0){P.earth(g,262,222,7.5,g.T);P.w(g,262,242,'地球',{z:13});g.arr(238,176,-56,6,'#fff',g.k(0,3),'',{w:2.6});}
 if(s===2){g.at(cx,cy,1.45,function(){g.line(0,-78,0,78,{c:'#ffe27a',w:3,k:g.k(2,1)});});P.w(g,250,176,'自転軸',{c:'#ffe27a',k:g.k(2,1),z:15});}
 if(s===3){P.sun(g,22,262,7);g.line(36,256,112,186,{c:'#ffe27a',dash:1,k:g.k(3,1,1.4)});}
 [['太陽系で最大','半径は 地球の約11倍','大赤斑'],['大きなリング','密度が 最小','水にうく 軽さ'],['自転軸が 横だおし','メタンで 青い'],['太陽から いちばん遠い','メタンで 青い']][s].forEach(function(t,i){g.pop(368,82+i*62,t,g.k(s,i+1),{z:17});});
}});
A('T5',{t:'小惑星・外縁天体・彗星・流れ星',sc:[
 '火星と、木星の間に、|小さな天体が、たくさん回っています。|[小惑星=>しょうわくせい]です。',
 '海王星より、外側を回るのが、|太陽系外縁天体。|冥王星も、この仲間です。',
 '[彗星=>すいせい]は、|氷と、チリの、かたまりです。|太陽に近づくと、|尾が、太陽と、反対の向きに、のびます。',
 '彗星が残した、チリの中を、地球が通ると、|たくさんの流れ星が見られます。|流星群です。',
 '大気の中で光って、消えるのが、流星。|地上まで、落ちてきたものが、[隕石=>いんせき]です。'],
draw:function(g){var s=g.s,i,a,k,c=g.c;if(s<3){P.space(g);var cx=s===2?170:240,cy=150,D=[['mar',46,5],['jup',100,12],['sat',132,9],['ura',156,7],['nep',178,7]];
  function orb(r,q){g.alpha(q||.3,function(){c.beginPath();c.ellipse(cx,cy,r,r*.62,0,0,7);c.strokeStyle='#fff';c.lineWidth=1;c.stroke();});}
  if(s<2){D.forEach(function(d,i){orb(d[1]);a=i*1.7+g.T*(.6-i*.09);P.pl(g,d[0],cx+d[1]*Math.cos(a),cy+d[1]*.62*Math.sin(a),d[2]);});P.sun(g,cx,cy,13);
   for(i=0;i<90;i++){a=i*2.4+g.T*.38;var r=64+P.r(i)*18;g.circ(cx+r*Math.cos(a),cy+r*.62*Math.sin(a),1.7,{f:'#e7c193',c:0,al:1});}
   if(s===0){k=g.k(0,1,1);g.alpha(k*.4,function(){c.beginPath();c.ellipse(cx,cy,73,45,0,0,7);c.strokeStyle='#ffd166';c.lineWidth=16;c.stroke();});P.tag(g,240,28,'小惑星＝火星と木星の間',g.k(0,2),'#b0713a');}
   if(s===1){for(i=0;i<70;i++){a=i*2.4+g.T*.1;r=196+P.r(i)*34;g.alpha(g.k(1,0,1),function(){g.circ(cx+r*Math.cos(a),cy+r*.62*Math.sin(a),2.2,{f:'#bcd6ff',c:0});});}P.tag(g,240,24,'太陽系外縁天体＝海王星の外側',g.k(1,1),'#3b56c4');a=.75;g.circ(cx+206*Math.cos(a),cy+206*.62*Math.sin(a),5.5,{f:'#e9d3b8',c:'#fff'});g.pop(422,264,'冥王星',g.k(1,2),{tx:cx+210*Math.cos(a),ty:cy+206*.62*Math.sin(a)+5});}
  }else{P.sun(g,cx,cy,22);var pt=[];for(i=0;i<=80;i++){a=i/80*2*PI;pt.push([cx+118+190*Math.cos(a),cy+92*Math.sin(a)]);}g.alpha(.3,function(){g.poly(pt,{c:'#fff',w:1});});
   a=PI+1.5-((g.t*.42)%3);var x=cx+118+190*Math.cos(a),y=cy+92*Math.sin(a),dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy),L=g.clamp(150-d*.55,14,120),ux=dx/d,uy=dy/d;
   var q=c.createLinearGradient(x,y,x+ux*L,y+uy*L);q.addColorStop(0,'rgba(190,225,255,.95)');q.addColorStop(1,'rgba(190,225,255,0)');g.poly([[x-uy*5,y+ux*5],[x+ux*L-uy*15,y+uy*L+ux*15],[x+ux*L+uy*15,y+uy*L-ux*15],[x+uy*5,y-ux*5]],{f:q,c:0});g.circ(x,y,6,{f:'#fff',c:'#9cc8ff',w:2});
   P.tag(g,250,28,'彗星＝氷とチリのかたまり',g.k(2,1),'#2f9aa3');P.w(g,250,278,'尾は いつも 太陽と反対向き',{k:g.k(2,3),c:'#ffe27a',z:19});}}
 else{P.bg(g,'#0b1230','#39518c');for(i=0;i<40;i++)g.circ(P.r(i)*480,P.r(i+200)*190,1,{f:'rgba(255,255,255,.7)',c:0});g.poly([[0,262],[110,238],[240,258],[380,236],[480,256],[480,300],[0,300]],{f:'#20304a',c:0});
  var met=function(x,y,l,o){var q=c.createLinearGradient(x,y,x+l,y-l*.6);q.addColorStop(0,'rgba(255,245,190,'+o+')');q.addColorStop(1,'rgba(255,245,190,0)');g.line(x,y,x+l,y-l*.6,{c:q,w:3});g.circ(x,y,2.6,{f:'rgba(255,255,255,'+o+')',c:0});};
  if(s===3){for(i=0;i<9;i++){var u=(g.T*.8+P.r(i)*3)%2.2;if(u<1)met(60+P.r(i)*400-90*u,50+P.r(i+5)*70+54*u,80,Math.sin(u*PI));}P.tag(g,240,28,'流星群＝彗星が残したチリ',g.k(3,2),'#6b5fc7');P.emo(g,'🧍',90,236,34);}
  else{u=(g.t%3.2)/1.6;if(u<1)met(190-90*u,60+54*u,90,Math.sin(u*PI));P.tag(g,120,34,'流星＝光って消える',g.k(4,1)||g.k(4,0),'#6b5fc7');k=g.k(4,1,1.4);if(k>0){x=g.lerp(470,366,k);y=g.lerp(60,232,k);if(k<1){met(x,y,70,1);}g.circ(x,y,9,{f:'#8a7466',c:'#fff',w:1.4});if(k>=1){c.save();c.beginPath();c.ellipse(366,242,40,9,0,0,7);c.fillStyle='#101a2c';c.fill();c.strokeStyle='#8fa3c4';c.lineWidth=2;c.stroke();c.restore();g.circ(366,238,9,{f:'#8a7466',c:'#fff',w:1.4});P.w(g,366,272,'クレーター',{z:15});}}P.tag(g,350,34,'隕石＝地上に落ちる',g.k(4,1),'#b0713a');}}
}});
})();
