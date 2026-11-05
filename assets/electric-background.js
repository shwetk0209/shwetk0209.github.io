(() => {
  'use strict';
  const canvas = document.getElementById('electric-background');
  const ctx = canvas?.getContext('2d', {alpha: true});
  if (!ctx) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = window.matchMedia('(pointer: coarse)');
  let w=0,h=0,dpr=1,grid=28,cols=0,rows=0;
  let mouse={x:-1000,y:-1000,active:false};
  let particles=[],waves=[],last=0,lastEmit=0,frame=0;
  const random=(a,b)=>Math.random()*(b-a)+a;
  const hash=(x,y)=>{let n=(x*374761393+y*668265263)|0;n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295};
  function resize(){
    dpr=Math.min(window.devicePixelRatio||1,1.5);
    w=innerWidth;h=innerHeight;
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    canvas.style.width=w+'px';canvas.style.height=h+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
    grid=w<620?22:26;cols=Math.ceil(w/grid);rows=Math.ceil(h/grid);
  }
  function background(){
    for(let row=0;row<rows;row++) for(let col=0;col<cols;col++){
      const n=hash(col,row);
      if(n<.28) continue;
      const a=(n-.28)*.058;
      ctx.fillStyle=`rgba(86,128,168,${a})`;
      const size=grid*(n>.94?.74:.54);
      ctx.fillRect(col*grid+(grid-size)/2,row*grid+(grid-size)/2,size,size);
    }
  }
  function trail(){
    if(!mouse.active||reduced.matches)return;
    const radius=150;
    const minC=Math.max(0,Math.floor((mouse.x-radius)/grid)),maxC=Math.min(cols,Math.ceil((mouse.x+radius)/grid));
    const minR=Math.max(0,Math.floor((mouse.y-radius)/grid)),maxR=Math.min(rows,Math.ceil((mouse.y+radius)/grid));
    for(let r=minR;r<maxR;r++)for(let c=minC;c<maxC;c++){
      const x=(c+.5)*grid,y=(r+.5)*grid;
      const dist=Math.hypot(x-mouse.x,y-mouse.y);
      if(dist>radius)continue;
      const opacity=Math.pow(1-dist/radius,1.65)*.27;
      ctx.fillStyle=`rgba(98,184,242,${opacity})`;
      ctx.fillRect(x-5.5,y-5.5,11,11);
    }
  }
  function emit(x,y,count=6){
    if(reduced.matches)return;
    waves.push({x,y,r:1,life:1}); if(waves.length>12)waves.shift();
    for(let i=0;i<count&&particles.length<180;i++){
      const angle=random(0,Math.PI*2),speed=random(1.8,6.8);
      particles.push({x,y,px:x,py:y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:1,decay:random(.012,.029),bend:random(-.05,.05)});
    }
  }
  function animation(t){
    frame=requestAnimationFrame(animation);
    if(document.hidden)return;
    if(t-last<24)return;last=t;
    ctx.clearRect(0,0,w,h);
    background();trail();
    if(reduced.matches)return;
    ctx.lineCap='round';ctx.lineJoin='round';
    for(const wave of waves){
      wave.r+=3.3;wave.life-=.034;
      ctx.beginPath();ctx.arc(wave.x,wave.y,wave.r,0,Math.PI*2);
      ctx.strokeStyle=`rgba(118,191,245,${wave.life*.26})`;
      ctx.lineWidth=1;ctx.stroke();
    }
    waves=waves.filter(q=>q.life>0);
    for(const p of particles){
      p.px=p.x;p.py=p.y;p.x+=p.vx;p.y+=p.vy;
      p.vx+=p.bend;p.vy-=p.bend*.35;p.life-=p.decay;
      ctx.beginPath();ctx.moveTo(p.px,p.py);ctx.lineTo(p.x,p.y);
      ctx.strokeStyle=`rgba(131,212,255,${p.life*.82})`;
      ctx.lineWidth=1.35;ctx.stroke();
      if(p.life>.34){ctx.fillStyle=`rgba(194,232,255,${p.life*.58})`;ctx.fillRect(p.x-1.25,p.y-1.25,2.5,2.5)}
    }
    particles=particles.filter(p=>p.life>0);
  }
  window.addEventListener('pointermove',e=>{
    if(coarse.matches)return;
    mouse={x:e.clientX,y:e.clientY,active:true};
    const now=performance.now();
    if(now-lastEmit>38){emit(e.clientX,e.clientY,5);lastEmit=now}
  },{passive:true});
  window.addEventListener('pointerdown',e=>{mouse={x:e.clientX,y:e.clientY,active:true};emit(e.clientX,e.clientY,22)},{passive:true});
  document.addEventListener('pointerleave',()=>mouse.active=false);
  window.addEventListener('blur',()=>mouse.active=false);
  window.addEventListener('resize',resize,{passive:true});
  resize();requestAnimationFrame(animation);
})();
