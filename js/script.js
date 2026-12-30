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
document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('[data-g]').forEach(x=>x.classList.toggle('actif',x===b));
  document.querySelectorAll('.photo').forEach(p=>p.classList.toggle('d-none',b.dataset.g!==''&&p.dataset.cat!==b.dataset.g));
});
document.getElementById('vue').addEventListener('show.bs.modal',e=>{
  const img=e.relatedTarget.querySelector('img'),v=e.currentTarget;
  v.querySelector('.modal-content>img').src=img.src;
  v.querySelector('.modal-content>img').alt=img.alt;
  v.querySelector('.modal-title').textContent=e.relatedTarget.querySelector('span').innerText.replace('\n',', ');
});
