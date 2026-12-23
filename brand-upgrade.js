(() => {
  'use strict';
  const host=location.hostname, local=['localhost','127.0.0.1'].includes(host);
  const production=['highqualityposting.jp','www.highqualityposting.jp','highqualityposting-site.vercel.app'].includes(host);
  const originalityReview=host==='highqualityposting-git-4d0830-highqualityposting-5571s-projects.vercel.app';
  const destinations={posting:production?'https://highqualityposting.jp/':location.origin+'/',app:production?'https://highqualityposting.jp/hqp-app.html':location.origin+'/hqp-app.html',studio:production?'https://hqp-onepage-production-system.vercel.app/homepage-production':local?'http://localhost:8014/homepage-production':originalityReview?'https://hqp-onepage-produc-git-7df2cb-highqualityposting-5571s-projects.vercel.app/homepage-production':'https://hqp-studio-brand-preview.vercel.app/homepage-production'};
  document.querySelectorAll('a[href]').forEach(a=>{
    // Keep fragment links on the current document, including www and campaign parameters.
    if (a.getAttribute('href')?.startsWith('#')) return;
    const u=new URL(a.href,location.href);let key=a.dataset.brandDestination||a.dataset.chapter;
    if(!key&&['highqualityposting.jp','www.highqualityposting.jp'].includes(u.hostname)){if(u.pathname==='/'||u.pathname==='/index.html')key='posting';if(u.pathname==='/hqp-app.html')key='app';}
    if(u.pathname==='/homepage-production'&&u.hostname.endsWith('.vercel.app'))key='studio';
    if(key&&destinations[key]){a.href=destinations[key]+u.hash;a.removeAttribute('target');}
  });
  const nav=document.querySelector('.hqp-mobile-nav');
  function keyboard(){const input=document.activeElement?.matches('input,textarea,select,[contenteditable=true]');nav?.classList.toggle('keyboard-open',!!input);}
  document.addEventListener('focusin',keyboard);document.addEventListener('focusout',()=>setTimeout(keyboard,0));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-experience]').forEach((deck,group)=>{
    const panels=[...deck.children];if(panels.length<2)return;
    const bar=document.createElement('div');bar.className='experience-tabs';bar.setAttribute('role','tablist');bar.setAttribute('aria-label',deck.dataset.experience);
    let current=0,start=null;
    const buttons=panels.map((panel,i)=>{const label=panel.dataset.label||panel.querySelector('h3')?.textContent||String(i+1);const b=document.createElement('button');b.type='button';b.id=`experience-${group}-tab-${i}`;b.setAttribute('role','tab');b.textContent=label;
      panel.classList.add('experience-panel');panel.id=`experience-${group}-panel-${i}`;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',b.id);panel.tabIndex=0;b.setAttribute('aria-controls',panel.id);b.addEventListener('click',()=>select(i));bar.append(b);return b;});
    function select(index,focus=false){current=(index+panels.length)%panels.length;panels.forEach((p,i)=>{p.hidden=i!==current;p.classList.toggle('experience-active',i===current)});buttons.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===current));b.tabIndex=i===current?0:-1});if(focus)buttons[current].focus();bar.scrollTo({left:buttons[current].offsetLeft-bar.offsetLeft-16,behavior:'instant'});}
    bar.addEventListener('keydown',e=>{const moves={ArrowRight:1,ArrowLeft:-1};if(e.key in moves){e.preventDefault();select(current+moves[e.key],true)}if(e.key==='Home'||e.key==='End'){e.preventDefault();select(e.key==='Home'?0:panels.length-1,true)}});
    deck.addEventListener('pointerdown',e=>{if(e.target.closest('a,button,input'))return;start={x:e.clientX,y:e.clientY};});deck.addEventListener('pointerup',e=>{if(!start)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)select(current+(dx<0?1:-1));});deck.addEventListener('pointercancel',()=>start=null);
    deck.before(bar);deck.classList.add('experience-ready');select(0);
    const controls=document.createElement('div');controls.className='experience-controls';controls.innerHTML='<button type="button" aria-label="前の画面">←</button><span>機能を選ぶ / 左右にスワイプ</span><button type="button" aria-label="次の画面">→</button>';controls.firstChild.addEventListener('click',()=>select(current-1));controls.lastChild.addEventListener('click',()=>select(current+1));deck.after(controls);
  });
  const inputs=['estimateCondo','estimateHousing','estimateSpecified'].map(id=>document.getElementById(id));
  if(inputs.every(Boolean)){const update=()=>{const nums=inputs.map(i=>{const n=Number(i.value);const valid=Number.isFinite(n)&&n>=0&&Number.isInteger(n)&&n<=100000000;i.setCustomValidity(valid?'':'0以上の整数で入力してください。');return valid?n:null});const out=document.getElementById('mixedEstimate');if(nums.includes(null)){out.textContent='枚数を確認してください';return;}const total=nums[0]*5+nums[1]*7+nums[2]*7;out.textContent=total.toLocaleString('ja-JP')+'円'+(nums[2]?'〜':'');document.getElementById('estimateBreakdown').textContent=`通常 ${nums[0].toLocaleString()}枚 × 5円 ＋ 集合住宅 ${nums[1].toLocaleString()}枚 × 7円 ＋ 個別指定 ${nums[2].toLocaleString()}枚 × 7円（基準）`;};inputs.forEach(i=>i.addEventListener('input',update));update();}
  // Follow scene progress only while a full-bleed visual is on screen.
  const hero=document.querySelector('.hero'),photo=hero?.querySelector('.upgrade-backdrop');let visible=false,raf=0;
  const draw=()=>{raf=0;if(!visible||reduced.matches||document.hidden||!photo)return;const r=hero.getBoundingClientRect();photo.style.transform=`translate3d(0,${Math.max(-40,Math.min(40,-r.top*.06))}px,0) scale(1.08)`;};
  if(photo){new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)draw()}).observe(hero);addEventListener('scroll',()=>{if(visible&&!raf)raf=requestAnimationFrame(draw)},{passive:true});}
})();
