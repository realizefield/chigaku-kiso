/* 地学GAMBA の共通の動き：図の答えの切りかえ、さわれる図、進みぐあい */
function toggleFigAnswer(btn){
  var img=btn.parentNode.querySelector('img');
  var showAns=img.getAttribute('src')===img.dataset.num;
  img.src=showAns?img.dataset.ans:img.dataset.num;
  btn.textContent=showAns?'🔢 番号の図にもどす':'👀 ①②③…の答えを見る';
}
(function(){
  /* ミニテストを最後までといた単元を、この端末だけに覚えておく */
  var K='chigaku-gamba-done',D={};try{D=JSON.parse(localStorage.getItem(K)||'{}')||{};}catch(e){}
  document.querySelectorAll('.pg').forEach(function(e){var a=D[e.dataset.u]||[];if(a.length)e.textContent=(a.length>=+e.dataset.n?'✓ 全部できました（':'ミニテスト（')+a.length+'/'+e.dataset.n+'）';});
  if(typeof SIMS!=='undefined')document.querySelectorAll('[data-sim]').forEach(function(el){var s=SIMS[el.dataset.sim];el.innerHTML='<h5>'+s.title+'</h5>'+s.html;s.init(el);});
  var pg=document.body.dataset.page;if(!pg)return;
  var secs=[].slice.call(document.querySelectorAll('section.ch')).filter(function(s){return s.querySelector('.minitest-block');});
  function paint(){var a=D[pg]||[];secs.forEach(function(s){var l=document.querySelector('nav a[href="#'+s.id+'"]');if(l)l.classList.toggle('done',a.indexOf(s.id)>=0);});document.getElementById('prog').style.width=100*a.length/secs.length+'%';}
  document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('.minitest-block');if(!b)return;setTimeout(function(){
    var q=b.querySelectorAll('.minitest,.q4'),n=b.querySelectorAll('[data-answered="true"]').length,id=b.closest('section').id,a=D[pg]||(D[pg]=[]);
    if(q.length&&n===q.length&&a.indexOf(id)<0){a.push(id);try{localStorage.setItem(K,JSON.stringify(D));}catch(e){}paint();}},0);});
  paint();
})();
