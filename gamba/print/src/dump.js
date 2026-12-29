// 問題と答えを一覧にする（読みなおし・照合用）： node dump.js > 一覧.json
const L=["l1","l2","l3","l4"].flatMap(f=>require("./"+f+".js")),P=s=>String(s).replace(/\[\[|\]\]|｜/g,"").replace(/\{([^:{}]+):[^{}]+\}/g,"$1");
console.log(JSON.stringify(L.flatMap(l=>l.qs.map((q,i)=>({id:l.no+"-"+(i+1),q:P(q.q),items:(q.ox?q.ox.map(o=>P(o[0])+(o[1]?" ○":" ×")):q.c||q.w||[]).map(P),sub:q.sub||"",e:P(q.e)})))));
