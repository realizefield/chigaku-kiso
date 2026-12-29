// 短く書くための部品。U＝1単元、B＝テキストの小見出し、W＝書きこみ、X＝○×、C＝4択（先頭が正解。並びは自動で変わる）
const B=(h,p,o={})=>({h,p:[].concat(p),...o});
const Y=(q,s,a)=>({q,s,a});
const W=(q,w,e,o={})=>({q,w,e,...o});
const X=(ox,e,q="正しい文には○、まちがっている文には×をつけましょう。")=>({q,ox,e});
const C=(q,c,e,o={})=>({q,c,e,...o});
const U=(no,title,sub,lead,body,t,sum,past,qs)=>({no,title,sub,lead,body,try:t,sum,past,qs});
module.exports={B,Y,W,X,C,U};
