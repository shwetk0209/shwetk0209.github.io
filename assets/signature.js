(()=>{
 const stage=document.querySelector('.sk-stage');
 const board=stage.querySelector('.sk-board');
 const info=document.querySelector('.sk-info');
 const link=info.querySelector('a');
 const controls=board.querySelectorAll('button');
 function select(button){
  const {title,detail,url,link:label}=button.dataset;
  controls.forEach(control=>control.setAttribute('aria-pressed',String(control===button)));
  info.querySelector('strong').textContent=title;
  info.querySelector('p').textContent=detail;
  link.textContent=label+' ↗';
  link.href=url;
  link.target=url.startsWith('https:')?'_blank':'_self';
  link.rel='noopener noreferrer';
  link.hidden=false;
 }
 controls.forEach(button=>{
  button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')select(button)});
  button.addEventListener('focus',()=>select(button));
  button.addEventListener('click',e=>{
   select(button);
   if(e.pointerType==='mouse'||e.detail===0)link.click();
  });
 });
 const motion=matchMedia('(prefers-reduced-motion: no-preference) and (min-width:781px)');
 stage.addEventListener('pointermove',e=>{
  if(!motion.matches||e.pointerType!=='mouse')return;
  const r=stage.getBoundingClientRect();
  board.style.setProperty('--pitch',21-16*(e.clientY-r.top)/r.height+'deg');
  board.style.setProperty('--yaw',-22+24*(e.clientX-r.left)/r.width+'deg');
 });
 stage.addEventListener('pointerleave',()=>{
  board.style.removeProperty('--pitch');
  board.style.removeProperty('--yaw');
 });
 select(controls[0]);
})();
