// HQP | 本文専用。冒頭・ヒーロー・操作部は既存のまま。
(()=>{
 const main=document.querySelector('main.homepage-page, .brand-app main, .brand-posting main, main[data-film]');
 if(!main || main.querySelector('.hqp-film'))return;
 const preview=main.hasAttribute('data-film'),mode=main.dataset.film||(main.matches('.homepage-page')?'web':document.body.matches('.brand-app')?'app':'post');
 const root=document.documentElement, hero=main.querySelector('.homepage-hero,.hero');
 const base=new URL('.',document.currentScript?.src||location.href);
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d',{alpha:false});
 if(!c)return;
 canvas.className='hqp-film';canvas.setAttribute('aria-hidden','true');
 const style=document.createElement('style');
 style.textContent=`
 main.hqp-has-film{isolation:isolate}
 main.hqp-has-film>.hqp-film{position:fixed!important;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:0;max-width:none}
 html:not([data-hqp-opening]) main.hqp-has-film.film-on>section:not(.hero):not(.homepage-hero){background:linear-gradient(105deg,rgba(7,7,8,.42),rgba(7,7,8,.11) 65%,rgba(7,7,8,.20))!important}
 html:not([data-hqp-opening]) main.hqp-has-film.film-on>section:is(#price,#pricing,#plans,#contact,#app-apply,.homepage-apply-section){background-color:rgba(7,7,8,.38)!important}
 html[data-hqp-opening] .hqp-film{display:none}
 @media print{.hqp-film{display:none}}
 `;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)'),forced=matchMedia('(forced-colors:active)');
 const pic=new Image();let w,h,frame=0,t=0,last=0,progress=0,seek=0,light=[],running=false;
 const clamp=x=>Math.max(0,Math.min(1,x)),s=Math.sin;
 function resize(){
  const scale=Math.min(1.25,devicePixelRatio,Math.sqrt(1300000/(innerWidth*innerHeight)));
  w=canvas.width=Math.round(innerWidth*scale);h=canvas.height=Math.round(innerHeight*scale);
  sync()
 }
 function glow(x,y,r,col,a){
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');
  c.globalAlpha=clamp(a);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
 }
 function render(){
  const z=reduce.matches?0:t, q=progress, v=2*Math.PI*q;
  const W=Math.max(w,h*pic.width/pic.height)*(1.14+.1*s(v+z*.105)),H=W*pic.height/pic.width;
  const x=(w-W)*(.52+.31*s(v*1.25+z*.093+(mode==='post'?1:0))),y=(h-H)*(.5+.42*s(v*1.6-z*.12));
  c.globalAlpha=1;c.drawImage(pic,x,y,W,H);
  // Preserve the scene's actual RGB colors. Rose is emitted by the localized
  // moving lights below, never applied as a monochrome filter to the film.
  c.save();c.translate(x,y);c.scale(W/1600,H/900);c.globalCompositeOperation='lighter';
  if(mode==='post'){
   for(const [i,j] of light)glow(i,j,4+3*s(i),i%3?'#ff4f9e':'#ffe0f1',.72*Math.pow(.5+.5*s(.8*z+i*34+j),4));
   glow(1170+230*s(z*.21+v),385,280,'#eb287d',.13);
   for(let k=0;k<9;k++)glow(800+740*s(k*29+z*.048),460+60*s(k+z*.1),230,'#be497e',.055)
  }else if(mode==='app'){
   const pins=[[217,408],[562,618],[867,396],[1170,529],[1370,290],[727,215]];
   for(let [k,[i,j]] of pins.entries()){
    const phase=(z*.23+k*.37+q*4)%1;
    c.save();c.translate(i,j);c.scale(1,.52);
    c.lineWidth=1.5;c.strokeStyle='#e37ba9';c.globalAlpha=(1-phase)*.7;
    c.beginPath();c.arc(0,0,7+phase*127,0,7);c.stroke();c.restore();
    glow(i,j,26,'#ed479b',.45+.32*s(phase*6));glow(i,j,6,'#fff1fa',1)
   }
   glow(800+600*s(z*.19+v),480+140*s(z*.12),400,'#b73578',.13)
  }else{
   const u=800+780*s(z*.22+v);
   glow(u,450+175*s(z*.4+v),290,'#e6509c',.35);
   c.translate(u,450);c.rotate(-.55);
   const beam=c.createLinearGradient(-175,0,175,0);beam.addColorStop(0,'transparent');beam.addColorStop(.55,'#ffd4ed');beam.addColorStop(1,'transparent');
   c.fillStyle=beam;c.globalAlpha=.13;c.fillRect(-175,-1600,350,3200);
  }
  c.restore();c.globalAlpha=1;c.fillStyle=preview?'#07070818':'#07070830';c.fillRect(0,0,w,h)
 }
 function tick(now){
  frame=0;if(!running)return;
  if(now-last>=39||reduce.matches){
   t+=Math.min(.08,(now-last)/1000);last=now;progress+=(seek-progress)*.12;render()
  }
  if(!reduce.matches)frame=requestAnimationFrame(tick)
 }
 function sync(){
  const amount=hero?clamp(1-hero.getBoundingClientRect().bottom/innerHeight):1;
  const active=amount>0&&!root.hasAttribute('data-hqp-opening')&&!forced.matches;
  main.classList.toggle('film-on',active);
  canvas.style.opacity=active?String(amount):'0';
  seek=reduce.matches?0:clamp(scrollY/Math.max(1,root.scrollHeight-innerHeight));
  running=active&&!document.hidden;
  if(!running){cancelAnimationFrame(frame);frame=0;return}
  if(!frame){progress=seek;render();if(!reduce.matches)frame=requestAnimationFrame(tick)}
 }
 function init(){
  if(mode==='post'){
   const small=document.createElement('canvas');small.width=400;small.height=225;
   const ctx=small.getContext('2d');ctx.drawImage(pic,0,0,400,225);
   try{const px=ctx.getImageData(0,0,400,225).data;
    for(let i=400*105;i<400*225;i++)if(px[4*i]>139&&px[4*i+1]>95&&i%3===0)light.push([i%400*4+2,Math.floor(i/400)*4+2])
   }catch{}
  }
  document.head.append(style);main.prepend(canvas);main.classList.add('hqp-has-film');
  const mo=new MutationObserver(sync);mo.observe(root,{attributes:true,attributeFilter:['data-hqp-opening']});
  addEventListener('resize',resize);addEventListener('scroll',sync,{passive:true});document.addEventListener('visibilitychange',sync);
  for(const m of [reduce,forced])m.addEventListener('change',sync);
  window.hqpFilmCleanup=()=>{running=false;cancelAnimationFrame(frame);mo.disconnect();removeEventListener('resize',resize);removeEventListener('scroll',sync);document.removeEventListener('visibilitychange',sync);for(const m of [reduce,forced])m.removeEventListener('change',sync);canvas.remove();style.remove();main.classList.remove('hqp-has-film','film-on')};
  resize()
 }
 function start(){
  if(disposed||root.hasAttribute('data-hqp-opening'))return;
  gate.disconnect();pic.onload=init;pic.src=window.hqpFilmImages?.[mode]||new URL(mode+'.webp',base).href
 }
 let disposed=false;window.hqpFilmCleanup=()=>{disposed=true;gate.disconnect();pic.onload=null};const gate=new MutationObserver(start);gate.observe(root,{attributes:true,attributeFilter:['data-hqp-opening']});start()
})();
