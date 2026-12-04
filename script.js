
var d=document.documentElement,K='lang';
function set(l){d.dataset.lang=l;d.lang=l=='pt'?'pt-BR':'en';try{localStorage.setItem(K,l)}catch(e){}}
var s;try{s=localStorage.getItem(K)}catch(e){}
set(s||((navigator.language||'').indexOf('pt')==0?'pt':'en'));
document.getElementById('toggle').onclick=function(){set(d.dataset.lang=='pt'?'en':'pt')};
