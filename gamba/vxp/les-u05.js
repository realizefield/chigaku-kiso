/* 第5講 地球の構造 C1–C5 */
(function(){var A=VXP.add,P=VXP.P,PI=Math.PI;
A('C1',{t:'エラトステネスは、どうやって地球をはかった？',sc:[
 '夏至の日の、正午。|シエネの町では、|太陽が、真上に来ます。|棒の影は、できません。',
 '同じ時こく、北の、アレキサンドリアでは、|影ができました。|太陽が、|7.2度、かたむいていたのです。',
 'この7.2度は、|地球の中心で見た、|2つの町の、角度と同じです。',
 ['1周の、360度は、|7.2度の、50倍です。','$\\dfrac{360}{7.2}=50$'],
 ['2つの町の、きょりは、約900km。|50倍すると、|約45000kmです。|本当の、約40000kmに、近い答えでした。','$900\\times 50=45000\\ \\text{km}$']],
draw:function(g){P.bg(g,'#eaf5ff');var s=g.s,c=g.c,cx=96,cy=278,R=196,i,th=.36,a0=-.42,p=function(a,r){return [cx+r*Math.cos(a),cy+r*Math.sin(a)];};
 g.circ(cx,cy,R,{f:'#bfe0a8',c:'#4c8a45',w:3});g.circ(cx,cy,3.5,{f:g.C.K,c:0});
 var dx=Math.cos(a0),dy=Math.sin(a0),A0=p(a0,R),A1=p(a0-th,R);
 [A0,A1].forEach(function(q,j){for(var m=-1;m<=1;m++){var ox=-dy*m*13,oy=dx*m*13,k=j?g.k(1,0):1;if(s>0||!j)g.arr(q[0]+dx*150+ox,q[1]+dy*150+oy,-dx*96,-dy*96,'#f0a020',k,'',{w:3});}});
 P.sun(g,452,34,24);
 var st=function(a,k){var b=p(a,R),t=p(a,R+44);g.line(b[0],b[1],t[0],t[1],{w:5,c:'#7a4a1e',k:k});return t;};
 st(a0,1);if(s>=1){var t=st(a0-th,g.k(1,0)),b=p(a0-th,R),b2=p(a0-th-.085,R);g.line(b[0],b[1],b2[0],b2[1],{w:7,c:'#333',k:g.k(1,1)});g.line(t[0],t[1],b2[0],b2[1],{c:g.C.R,dash:1,k:g.k(1,2)});if(g.k(1,3)>0)g.pop(b[0]-66,b[1]-60,'7.2°',g.k(1,3),{tx:t[0]-3,ty:t[1]+14,z:19});}
 g.txt(A0[0]+20,A0[1]+22,'シエネ',{a:'l',z:17});if(s>=1)g.txt(A1[0]+24,A1[1]+2,'アレキサンドリア',{a:'l',z:17,k:g.k(1,0)});
 if(s===0)g.pop(400,236,'影が できない',g.k(0,3),{tx:A0[0]+8,ty:A0[1]+4,z:18});
 if(s>=2){var k=s>2?1:g.k(2,1);g.line(cx,cy,A0[0],A0[1],{c:g.C.P,w:2.4,k:k});g.line(cx,cy,A1[0],A1[1],{c:g.C.P,w:2.4,k:k});c.beginPath();c.arc(cx,cy,52,a0-th,a0);c.strokeStyle=g.C.P;c.lineWidth=3*k;c.stroke();var m=p(a0-th/2,84);g.txt(m[0],m[1],'7.2°',{c:g.C.P,z:19,k:k});}
 if(s===3){k=g.clamp(g.since(3,0)/3);c.beginPath();c.arc(cx,cy,30,-k*2*PI,0);c.strokeStyle=g.C.B;c.lineWidth=5;c.stroke();g.pop(384,214,'360° は 7.2° の 50倍',g.k(3,1),{z:18});}
 if(s===4){c.beginPath();c.arc(cx,cy,R,a0-th,a0);c.strokeStyle=g.C.O;c.lineWidth=7;c.stroke();m=p(a0-th/2,R-34);g.txt(m[0],m[1],'900km',{c:g.C.O,z:18});g.pop(384,212,'地球1周 約45000km',g.k(4,2),{z:19});g.txt(384,254,'実際は 約40000km',{z:16,k:g.k(4,3)});}
}});
A('C1',{t:'地球は、少しだけ、つぶれている',sc:[
 '地球は、|1日に、1回、|自転しています。',
 '回ると、|外向きの、遠心力が、はたらきます。|赤道で、いちばん大きくなります。',
 'だから、赤道の方向に、|少し、ふくらみます。|この形が、|地球楕円体です。',
 ['赤道半径は、約6378km。|極半径は、約6357km。|差は、約21kmです。','$6378-6357=21\\ \\text{km}$'],
 '偏平率は、約300分の1。|直径30cmの、ボールなら、|1ミリの差です。|ほとんど、球ですね。'],
draw:function(g){P.space(g);var s=g.s,i,c=g.c,k=s<2?0:s===2?g.k(2,0,1.5):1,rx=92+22*k,ry=92-10*k,cx=240,cy=150;if(s===4){rx=100;ry=99.7;}
 c.save();c.translate(cx,cy);c.scale(rx/92,ry/92);P.earth(g,0,0,92,g.T*1.2);c.restore();g.line(cx,cy-ry-24,cx,cy-ry,{c:'#ffe27a',w:3});g.line(cx,cy+ry,cx,cy+ry+24,{c:'#ffe27a',w:3});
 c.save();c.beginPath();c.ellipse(cx,cy,rx,ry*.2,0,0,PI);c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=2;c.setLineDash([5,4]);c.stroke();c.restore();
 if(s===0){c.save();c.beginPath();c.ellipse(cx,cy-ry-18,26,8,0,.3,2*PI-.6);c.strokeStyle='#ffe27a';c.lineWidth=3;c.stroke();c.restore();g.arr(cx+22,cy-ry-22,5,8,'#ffe27a',1,'',{w:3});P.w(g,390,60,'自転（1日に1回）',{k:g.k(0,2),z:19,c:'#ffe27a'});}
 if(s===1||s===2){[-.95,-.5,0,.5,.95].forEach(function(l){var x=rx*Math.cos(l),y=ry*Math.sin(l),L=58*Math.cos(l);g.arr(cx+x,cy+y,L,0,'#ff9c5c',s===1?g.k(1,1):1,'',{w:5});g.arr(cx-x,cy+y,-L,0,'#ff9c5c',s===1?g.k(1,1):1,'',{w:5});});if(s===1){P.w(g,416,60,'遠心力',{z:21,c:'#ffb98a',k:g.k(1,1)});P.tag(g,240,282,'赤道で 最大・極で 0',g.k(1,2),g.C.O,18);}else P.tag(g,240,282,'地球楕円体',g.k(2,3),g.C.P,21);}
 if(s===3){g.arr(cx,cy,rx,0,'#ffe27a',g.k(3,0),'',{w:4});P.w(g,424,150,'約6378km',{z:18,c:'#ffe27a',k:g.k(3,0)});g.arr(cx,cy,0,-ry,'#fff',g.k(3,1),'',{w:4});P.w(g,300,34,'約6357km',{z:18,k:g.k(3,1)});P.tag(g,240,282,'差は 約21km',g.k(3,2),g.C.P,20);g.txt(cx+54,cy+17,'赤道半径',{z:14});g.txt(cx-38,cy-46,'極半径',{z:14});}
 if(s===4){P.tag(g,240,24,'偏平率 約300分の1',g.k(4,0),g.C.P,20);P.w(g,240,284,'ほとんど 球！',{z:20,c:'#ffe27a',k:g.k(4,3)});}
}});
A('C2',{t:'重力は、どこで、いちばん大きい？',sc:[
 '地球には、|2つの力が、はたらいています。|まず、中心へ引っぱる、|万有引力。',
 'もう1つは、|自転による、遠心力。|じくから、外へ向かう力です。',
 'この2つを、|合わせた力が、|重力です。',
 '赤道では、|引力と、遠心力が、反対向き。|遠心力も、最大なので、|重力は、最小になります。',
 '極では、|遠心力が、ゼロ。|だから、重力は、|最大です。'],
draw:function(g){P.space(g);var s=g.s,cx=220,cy=152,R=112,l=.75;P.earth(g,cx,cy,R,g.T*.5);g.line(cx,cy-R-26,cx,cy+R+26,{c:'#ffe27a',w:2.4,dash:1});g.c.save();g.c.beginPath();g.c.ellipse(cx,cy,R,R*.18,0,0,PI);g.c.strokeStyle='#fff';g.c.lineWidth=1.6;g.c.stroke();g.c.restore();
 var man=function(a){g.at(cx+R*Math.cos(a),cy-R*Math.sin(a),PI/2-a,function(){g.man(0,0,30,{c:'#fff'});});};
 var F=function(a,k1,k2,k3){var x=cx+R*Math.cos(a),y=cy-R*Math.sin(a),e=46*Math.cos(a),gx=-84*Math.cos(a),gy=84*Math.sin(a);g.arr(x,y,gx,gy,'#ffd23f',k1,'',{w:5});g.arr(x,y,e,0,'#ff8a5c',k2,'',{w:5});if(k3>0){g.line(x+gx,y+gy,x+gx+e,y+gy,{c:'#fff',dash:1,w:1.5});g.arr(x,y,gx+e,gy,'#ff4fa3',k3,'',{w:7,h:16});}};
 if(s<3){F(l,s?1:g.k(0,2),s>1?1:s?g.k(1,1):0,s>1?g.k(2,1):0);P.w(g,410,52,'万有引力',{z:19,c:'#ffd23f',k:s?1:g.k(0,3)});if(s>=1)P.w(g,410,82,'遠心力',{z:19,c:'#ff8a5c',k:s>1?1:g.k(1,1)});if(s===2){P.w(g,410,112,'重力',{z:23,c:'#ff7fbd',k:g.k(2,2)});P.tag(g,400,270,'引力＋遠心力＝重力',g.k(2,2),g.C.P,17);}}
 else{if(s===3){man(0);F(0,g.k(3,1),g.k(3,1),0);P.w(g,406,152,'遠心力',{z:17,c:'#ff8a5c',k:g.k(3,1)});P.w(g,204,126,'引力',{z:17,c:'#ffd23f',k:g.k(3,1)});P.tag(g,400,232,'赤道：重力 最小',g.k(3,3),g.C.B,20);}else{man(PI/2);F(PI/2,g.k(4,0),0,g.k(4,2));P.w(g,330,24,'遠心力 0',{z:18,c:'#ff8a5c',k:g.k(4,1)});P.tag(g,400,62,'極：重力 最大',g.k(4,3),g.C.P,20);}}
}});
A('C3',{t:'P波とS波、ゆれ方のちがい',sc:[
 'P波です。|粒が、|進む向きと、同じ向きに、前後にゆれます。|縦波です。|速いので、先に着きます。',
 'S波です。|粒が、|進む向きと、直角にゆれます。|横波です。|おそいので、あとから着きます。',
 'とちゅうに、|液体があると、|P波は、通りぬけます。|でも、S波は、|液体を、通れません。'],
draw:function(g){P.an(g,'ps',g.s,g.t);}});
A('C3',{t:'地殻とマントルの境目を、どうやって見つけた？',sc:[
 '地震の波は、|地面の近くを、|まっすぐ進む、直接波と、',
 '下の、マントルを通ってくる、|屈折波に、わかれます。|マントルの中は、|速く進めます。',
 '近い所では、|直接波が、|先に着きます。',
 '遠い所では、|遠回りでも、速い道を通る、|屈折波が、|先に着きます。',
 'だから、グラフが、|とちゅうで、折れ曲がります。|走時曲線です。|境目は、[モホロビチッチ=>モホロビチッチ]不連続面といいます。'],
draw:function(g){P.bg(g,'#eaf5ff');var s=g.s,G=s===4,y0=60,m=150,ex=54,f=0,X=[120,190,260,330,400,456];
 if(G){var ax=70,ay=250;g.axes(ax,ay,370,205,'距離','時間');var q=[[ax,ay],[ax+170,ay-128]],w=[[ax+170,ay-128],[ax+350,ay-186]];g.line(ax,ay-73,ax+170,ay-128,{c:g.C.O,dash:1,w:1.6});g.path(q,{c:g.C.B,w:5,k:g.k(4,0,1.2)});g.path(w,{c:g.C.O,w:5,k:g.clamp(g.since(4,0)/1.2-1)});g.txt(ax+104,ay-46,'直接波',{c:g.C.B,z:17});g.txt(ax+300,ay-142,'屈折波',{c:g.C.O,z:17});g.pop(170,46,'ここで折れ曲がる',g.k(4,1),{tx:ax+168,ty:ay-136,z:17});P.tag(g,360,276,'走時曲線',g.k(4,2),g.C.P,18);return;}
 g.rect(0,y0,480,m-y0,{f:'#e3c79c',c:0});g.rect(0,m,480,150,{f:'#d98f5c',c:0});g.line(0,m,480,m,{c:'#8a3b12',w:3,dash:1});g.line(0,y0,480,y0,{c:'#5c8a4a',w:6});g.txt(14,y0+44,'地殻',{a:'l',z:17});g.txt(14,270,'マントル（速い）',{a:'l',z:17});g.txt(466,m+16,'モホロビチッチ不連続面',{a:'r',z:14,c:'#8a3b12'});
 P.star(g,ex,y0+8,8,'#ff4d3a');X.forEach(function(x){g.poly([[x-7,y0-3],[x+7,y0-3],[x,y0-17]],{f:'#445',c:0});});
 var T=s<1?g.since(0,2):s<2?g.t:s===2?g.since(2,0):g.since(3,0),t=(T%5.2)*(s>1?1:1),v1=70,v2=118,hd=30,near=X[1],far=X[5];
 var dir=function(x1){g.path([[ex,y0+8],[x1,y0+4]],{c:g.C.B,w:4,k:g.clamp(t*v1/(x1-ex))});},ref=function(x1){var d=m-y0,p=[[ex,y0+8],[ex+hd,m+3],[x1-hd,m+3],[x1,y0]],a=Math.hypot(hd,d),t1=a/v1,L=x1-ex-2*hd,t2=L/v2,k=t<t1?t/t1*a:t<t1+t2?a+(t-t1)*v2:a+L+(t-t1-t2)*v1;g.path(p,{c:g.C.O,w:4,k:g.clamp(k/(2*a+L))});return 2*t1+t2;};
 if(s===0){if(g.since(0,2)>0||g.k(0,1))dir(400);P.tag(g,250,110,'直接波',g.k(0,2),g.C.B,19);}
 if(s===1){dir(400);ref(400);P.tag(g,250,186,'屈折波',g.k(1,1),g.C.O,19);}
 if(s===2){dir(near);g.path([[ex,y0+8],[ex+hd,m+3],[near-hd,m+3],[near,y0]],{c:g.C.O,w:4,k:g.clamp(t/3.4)});g.pop(near+4,26,'直接波が 先！',g.k(2,2),{c:g.C.B,tx:near,ty:44,z:18});}
 if(s===3){dir(far);ref(far);g.pop(396,24,'屈折波が 先！',g.k(3,3),{c:'#b85c00',tx:far,ty:44,z:18});}
}});
A('C4',{t:'アイソスタシー　地殻は、マントルにういている',sc:[
 '水に、うく、氷。|大きい氷ほど、|水の下にも、|深く、しずんでいます。',
 '地球も、同じです。|軽い、地殻が、|重い、マントルの上に、|ういて、つり合っています。',
 'だから、|高い山の下ほど、|地殻は、|深くまで、根をおろしています。',
 '海の地殻は、|うすくて、浅いのです。|これが、|アイソスタシーです。',
 '上に、|厚い氷河が、のると、しずみます。|氷河が、とけると、|軽くなって、うき上がります。|スカンジナビア半島が、その例です。'],
draw:function(g){var s=g.s,i,c=g.c;if(s===0){P.bg(g,'#dff1fd');P.sea(g,0,480,110,190,'#7cc0ee');[[90,26,34],[220,56,62],[370,96,82]].forEach(function(q){var h=q[1],w=q[2],b=2*Math.sin(g.T*1.6+w),k=g.k(0,0);g.poly([[q[0]-w/2,112-h*.55+b],[q[0]+w*.1,104-h*.75+b],[q[0]+w/2,112-h*.5+b],[q[0]+w*.56,110+b+h*.6],[q[0]+w*.2,110+b+h*1.7],[q[0]-w*.4,110+b+h*1.3]],{f:'rgba(240,250,255,.9)',c:'#8fb9d6'});});g.arr(438,112,0,150,g.C.P,g.k(0,3,1),'',{w:5});g.txt(424,280,'深くしずむ',{c:g.C.P,z:18,k:g.k(0,3)});return;}
 P.bg(g,'#dff1fd');var M=162;P.sea(g,0,480,128,40,'#6cb8ea');g.rect(0,M,480,140,{f:'#e58a5a',c:0});g.txt(14,284,'マントル（重い 3.3）',{a:'l',z:17});
 var B=[[52,8,18],[122,24,48],[194,62,100],[268,34,66],[340,10,28],[404,-8,10],[454,-8,10]],ice=0,sink=0;if(s===4){ice=g.k(4,1,1.2)*(1-g.k(4,2,2));sink=(g.k(4,1,1.8)-g.k(4,2,3.4))*24;}
 B.forEach(function(q,i){var oc=i>4,w=i===5?56:i===6?54:70,top=130-q[1],bot=M+q[2],d=(s===4&&(i===2))?sink:0,wb=s===1?1.6*Math.sin(g.T*1.8+i):0;if(oc){top=146;bot=174;}g.rect(q[0]-w/2,top+d+wb,w,bot-top,{f:oc?'#8f9aa8':'#dcbf90',c:'#7a5a36',w:1.6});if(!oc)g.rect(q[0]-w/2,top+d+wb,w,7,{f:i===2?'#fff':'#7fb56a',c:0});if(i===2&&ice>0){var h=32*ice;g.rect(q[0]-w/2,top+d-h,w,h,{f:'#d5efff',c:'#7fb4d8',w:1.6});}});
 if(s===1){g.txt(194,156,'地殻',{z:19,k:g.k(1,1)});g.txt(194,178,'（軽い）',{z:15,k:g.k(1,1)});}
 if(s===2){g.pop(330,34,'高い山',g.k(2,1),{tx:226,ty:74,z:18});g.arr(194,170,0,86,g.C.P,g.k(2,3,1),'',{w:6});g.pop(338,266,'根が 深い',g.k(2,3),{tx:232,ty:252,z:18});}
 if(s===3){g.pop(410,88,'海の地殻は うすい',g.k(3,1),{tx:424,ty:144,z:16});P.tag(g,240,26,'アイソスタシー＝うきのつり合い',g.k(3,2),g.C.P,19);}
 if(s===4){if(g.since(4,1)>0&&g.since(4,2)<=0)g.arr(194,176,0,46,g.C.B,1,'',{w:7});if(g.since(4,2)>0)g.arr(194,240,0,-56,g.C.P,1,'',{w:7});g.txt(330,40,'氷河の重みで しずむ',{z:17,c:g.C.B,k:g.k(4,1)});g.txt(330,66,'とけると うき上がる',{z:17,c:g.C.P,k:g.k(4,3)});}
}});
A('C5',{t:'地震の波で、地球の中を見る',sc:[
 '地震の波は、|地球の中を、通っていきます。|深いほど、速くなるので、|曲がって進みます。',
 'S波は、|103度より遠くに、|届きません。|だから、[外核=>がいかく]は、液体と、わかりました。',
 'P波は、|外核で、大きく曲がります。|103度から、143度の間には、届きません。|シャドーゾーンです。',
 'でも、よく調べると、|影の中に、弱いP波が、|届いていました。|だから、[内核=>ないかく]は、固体と、わかりました。'],
draw:function(g){P.an(g,'naibu',g.s,g.t);}});
A('C5',{t:'地球の中を、上から順に見よう',sc:[
 'いちばん外が、|地殻。|りんごの、皮のように、うすい層です。',
 'その下が、マントル。|固体の、岩石です。|深さ、約2900kmまで、続きます。',
 '次が、外核。|鉄と、ニッケルが、とけた、|液体です。|約5100kmまで、あります。',
 'まんなかが、内核。|同じ、鉄とニッケルですが、|固体です。',
 'かたさで、分けると、|いちばん上の、かたい層が、|リソスフェア。これが、プレートです。',
 'その下の、|やわらかい層が、|アセノスフェア。|プレートは、この上を、動いています。'],
draw:function(g){var s=g.s,c=g.c,i;P.bg(g,'#0b1230','#18214a');
 if(s<4){var cx=40,cy=290,R=262,L=[[262,'#6f9a55'],[256,'#d9703c'],[143,'#ffb02e'],[52,'#fff0b0']],wed=function(r,f){c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,r,-PI/2,-.02);c.closePath();c.fillStyle=f;c.fill();};
  L.forEach(function(l,i){var on=i===s;g.alpha(on?1:.42,function(){wed(l[0],l[1]);});if(on){c.beginPath();c.arc(cx,cy,l[0],-PI/2,0);c.strokeStyle='#fff';c.lineWidth=3;c.stroke();}});
  if(s===2)for(i=0;i<8;i++){var a=-PI/2+.15+i*.17,r=98+22*Math.sin(g.T*1.4+i);g.circ(cx+r*Math.cos(a),cy+r*Math.sin(a),6,{f:'rgba(255,240,170,.8)',c:0});}
  var N=[['地殻','固体・うすい'],['マントル','固体（岩石）'],['外核','液体（鉄・ニッケル）'],['内核','固体（鉄・ニッケル）']],rr=[259,200,98,30][s],a=-.85;
  g.pop(376,62,N[s][0],g.k(s,s===0?1:0),{z:26,tx:cx+rr*Math.cos(a),ty:cy+rr*Math.sin(a)});P.w(g,376,112,N[s][1],{z:20,k:g.k(s,s===0?2:s===3?2:1),c:'#ffe27a'});
  if(s>=1)P.w(g,cx+143+44,286,'約2900km',{z:14,k:s>1?1:g.k(1,2)});if(s>=2)P.w(g,cx+52+40,286,'約5100km',{z:14,k:s>2?1:g.k(2,3),c:s===3?'#fff':'#5a2a00'});}
 else{g.rect(0,0,480,58,{f:'#cfe9fb',c:0});var sh=s===5?(g.T*9)%60:0,k=s===4?g.k(4,1):1;g.rect(0,58,480,34,{f:'#dcbf90',c:0});g.rect(0,92,480,62,{f:'#b98a5e',c:0});g.rect(0,154,480,146,{f:'#e8763f',c:0});g.line(0,154,480,154,{c:'#5a2a00',w:3});g.txt(20,75,'地殻',{a:'l',z:16});g.txt(20,124,'マントルのいちばん上',{a:'l',z:16});
  for(i=0;i<7;i++)P.emo(g,i%2?'🌳':'🏠',((i*80+(s===5?g.T*9:0))%540)-30,44,26);
  g.rect(3,58,474,95,{c:g.C.P,w:4*k,al:k});g.pop(350,106,'リソスフェア＝かたい\n（プレート・約100km）',k,{z:17});
  if(s===5){for(i=0;i<9;i++){var x=((i*60+g.T*12)%540)-30;c.save();c.beginPath();c.ellipse(x,212+14*Math.sin(i),22,9,0,0,7);c.strokeStyle='rgba(255,230,170,.75)';c.lineWidth=3;c.stroke();c.restore();}g.pop(240,256,'アセノスフェア＝やわらかい',g.k(5,2),{z:19,c:g.C.B});g.arr(60,176,96,0,'#fff',g.k(5,3),'',{w:7,h:16});}}
}});
})();
