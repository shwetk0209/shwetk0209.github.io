(()=>{
 const root=document.documentElement;
 function read(){try{return localStorage.getItem('sk-theme')==='light'?'light':'dark'}catch{return 'dark'}}
 function apply(theme){
  root.dataset.theme=theme;
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.content=theme==='light'?'#fbf8f2':'#0c1015';
  const button=document.getElementById('appearance');
  if(button){
   button.title='Switch to '+(theme==='dark'?'light':'dark')+' mode';
   button.setAttribute('aria-label',button.title);
  }
 }
 apply(read());
 document.addEventListener('DOMContentLoaded',()=>{
  apply(read());
  document.getElementById('appearance').onclick=()=>{
   const next=root.dataset.theme==='light'?'dark':'light';
   apply(next);
   try{localStorage.setItem('sk-theme',next)}catch{}
  };
 });
 window.addEventListener('pageshow',()=>apply(read()));
 window.addEventListener('storage',()=>apply(read()));
})();
