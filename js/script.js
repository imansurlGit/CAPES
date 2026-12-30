function go(){let k=location.hash.slice(1);
if(!document.getElementById('p-'+k))k='accueil';
document.querySelectorAll('.page').forEach(p=>p.classList.toggle('on',p.id==='p-'+k));
document.querySelectorAll('.menu a').forEach(a=>a.hash==='#'+k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo({top:0,behavior:'instant'})}
addEventListener('hashchange',go);go();
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-f]').forEach(x=>x.classList.toggle('actif',x===b));
document.querySelectorAll('#p-actualites .item').forEach(p=>p.classList.toggle('d-none',b.dataset.f!==''&&p.dataset.c!==b.dataset.f))});
addEventListener('hashchange',()=>{const m=document.getElementById('menu');m.classList.remove('show');
document.querySelector('.burger').setAttribute('aria-expanded','false')});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)new bootstrap.Carousel('#une',{interval:6000,ride:'carousel'});else new bootstrap.Carousel('#une',{interval:false});
