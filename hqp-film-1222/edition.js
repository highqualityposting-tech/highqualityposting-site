(()=>{
'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
/* HQP original experiences. All display state is local; no real records are submitted. */
function fieldJourney(hero,proof,el,expandImage){
 const stage=el('div','field-flight','<div class="field-flight-track"><div class="field-flight-stage" data-phase="0"><div class="flight-world" aria-hidden="true"><img src="/upgrade-assets/posting-wide.webp" alt="" width="1672" height="941" decoding="async"></div><div class="flight-floor" aria-hidden="true"></div><div class="flight-orbit" aria-hidden="true"></div><div class="flight-visual"><button type="button" class="flight-image-target" aria-label="画面例を拡大"><img class="flight-screen" alt="" width="1206" height="2474"></button></div><div class="flight-copy"><p class="flight-context">マンション配布の仕組み</p><h2>街から、<br>配布の記録へ。</h2><p class="flight-desc"></p></div><p class="flight-note">都市イメージ・アプリ画面例（実際の配布記録ではありません）</p><div class="flight-controls"><div class="flight-tabs" aria-label="配布工程を選択"></div><a href="#field-proof" class="flight-skip">報告の詳細・料金へ ↓</a></div></div></div></div>');
 proof.prepend(stage);proof.querySelector('.proof-spread').id='field-proof';
 const panel=stage.querySelector('.field-flight-stage'),track=stage.querySelector('.field-flight-track'),img=panel.querySelector('.flight-screen'),btn=panel.querySelector('.flight-image-target'),head=panel.querySelector('h2'),desc=panel.querySelector('.flight-desc');
 const scenes=[
 {label:'街を選ぶ',title:'街から、<br>配布の記録へ。',text:'北九州・福岡・熊本・久留米。集合住宅が広がる地域から、配布の目的と対象を決めます。',src:'',alt:''},
 {label:'対象を絞る',title:'一棟ずつ、<br>対象を確認。',text:'分譲マンションなど条件に合わせて配布対象を絞り、ルートを設計します。',src:'app-screen-overall-mapping.png',alt:'HQPアプリの全体マッピング画面'},
 {label:'投函を記録',title:'現場の入力が、<br>証拠になる。',text:'建物ごとの投函枚数・入力時刻・入力地点をアプリに記録します。',src:'app-screen-posting-map.png',alt:'投函タイムラインマップ'},
 {label:'報告を見る',title:'数字だけでなく、<br>建物名まで。',text:'日報や共有URLで、実際に記録された配布内容をご確認いただけます。',src:'app-screen-daily-report-detail.png',alt:'日報詳細画面'}
 ];
 let active=-1;
 const controls=scenes.map((v,i)=>{const b=el('button','flight-tab',v.label);b.type='button';panel.querySelector('.flight-tabs').append(b);b.onclick=()=>{select(i);if(!reduced.matches&&track.offsetHeight>panel.offsetHeight+10&&typeof window.scrollBy==='function'){const top=parseFloat(getComputedStyle(panel).top)||0;const r=track.getBoundingClientRect();const range=track.offsetHeight-panel.offsetHeight;window.scrollBy({top:r.top-top+range*i/(scenes.length-1),behavior:'smooth'})}};return b});
 function select(i){if(i===active)return;active=i;const scene=scenes[i];panel.dataset.phase=String(i);head.innerHTML=scene.title;desc.textContent=scene.text;btn.hidden=!scene.src;if(scene.src){img.src=scene.src;img.alt=scene.alt;btn.onclick=()=>expandImage(scene.src,scene.alt)}else{img.removeAttribute('src');img.alt=''}controls.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));}
 select(0);
 track._hqpFlight=function(lag=0){if(reduced.matches||track.offsetHeight<=panel.offsetHeight+10)return;const r=track.getBoundingClientRect(),range=track.offsetHeight-panel.offsetHeight;const top=parseFloat(getComputedStyle(panel).top)||0;const t=Math.max(0,Math.min(1,(top-r.top-lag)/Math.max(1,range)));const pos=t*(scenes.length-1),phase=Math.round(pos),progress=1-Math.min(1,Math.abs(pos-phase)*2),focus=progress*progress*(3-2*progress),small=window.innerWidth<768;panel.style.setProperty('--flight-z',String(1.06+t*.72));panel.style.setProperty('--flight-y',(-t*10)+'%');panel.style.setProperty('--orbit-y',(-t*140)+'px');panel.style.setProperty('--flight-title-z',(-(1-focus)*(small?170:280)).toFixed(1)+'px');panel.style.setProperty('--flight-device-z',(-(1-focus)*(small?260:430)).toFixed(1)+'px');panel.style.setProperty('--flight-focus',focus.toFixed(4));select(phase)};
}
function consoleDemo(root,el){
 root.classList.add('interactive-console');
 const description=root.querySelector('.console-description');
 const note=el('p','sim-notice','画面例は実際のアプリの画像です。操作体験は架空データを使用し、実際の記録・保存・送信は行いません。');
 const lab=el('div','sim-lab');description.querySelector('.console-next').before(lab,note);
 const names=['サンプル棟 A','サンプル棟 B','サンプル棟 C'];
 let chosen=new Set([0]),route=false,saved=false,shared=false,recorded=null,count='30';
 const rail=[...root.querySelectorAll('.console-rail button')];
 function render(){
  const i=Math.max(0,rail.findIndex(b=>b.getAttribute('aria-pressed')==='true'));
  const selected=[...chosen].sort().map(x=>names[x]);
  lab.replaceChildren();
  const label=el('p','sim-panel-label','サンプル操作');lab.append(label);
  function text(t,cls='sim-status'){const p=el('p',cls);p.textContent=t;lab.append(p);return p}
  function action(t,fn,disabled=false){const b=el('button','sim-action',t);b.type='button';b.disabled=disabled;b.onclick=()=>{fn();render()};lab.append(b);return b}
  function status(t){text(t).setAttribute('role','status')}
  if(i===0){
   text('配布対象を選択','sim-label');
   const list=el('div','sim-buildings');lab.append(list);
   names.forEach((n,j)=>{const b=el('button','sim-building',n);b.type='button';b.setAttribute('aria-pressed',String(chosen.has(j)));b.onclick=()=>{chosen.has(j)?chosen.delete(j):chosen.add(j);route=saved=shared=false;recorded=null;render()};list.append(b)});
   status(chosen.size+'棟を選択中');
  }else if(i===1){
   text(selected.length?selected.join(' → '):'先に配布対象を選択してください。','sim-route');
   action(route?'ルート作成済み':'ルートを作成する',()=>{route=true},!chosen.size||route);
  }else if(i===2){
   text(route?'サンプル案件 ／ '+selected.length+'棟のルート':'先にルートを作成してください。','sim-route');
   action(saved?'案件に保存済み':'案件に保存する',()=>{saved=true},!route||saved);
  }else if(i===3){
   text(saved?'サンプル担当者へ割り当て':'先にサンプル案件に保存してください。','sim-route');
   action(shared?'共有体験完了':'共有を試す',()=>{shared=true},!saved||shared);
  }else if(i===4){
   text(selected[0]||'配布先未選択','sim-label');
   const L=el('label','sim-label','投函枚数（例）');L.htmlFor='hqp-sim-count';lab.append(L);
   const input=el('input','sim-input');input.id='hqp-sim-count';input.type='number';input.min='0';input.max='999';input.step='1';input.inputMode='numeric';input.value=count;lab.append(input);
   const b=action(recorded!==null?'記録を更新する':'投函を記録する',()=>{recorded=Number(input.value)},!shared||!Number.isInteger(Number(count))||count===''||Number(count)<0||Number(count)>999);
   input.oninput=()=>{count=input.value;b.disabled=!shared||count===''||!Number.isInteger(Number(count))||Number(count)<0||Number(count)>999};
   if(recorded!==null)status(recorded+'枚を記録しました（体験）');
   if(!shared)status('先に共有の体験を完了してください。');
  }else{
   text('日報サンプル','sim-label');
   const table=el('div','sim-report');
   const label=el('span','');label.textContent=selected[0]||'対象未選択';
   const number=el('strong','');number.textContent=recorded===null?'未入力':recorded+' 枚';table.append(label,number);lab.append(table);
   status(recorded===null?'工程5で枚数を記録すると、ここに表示されます。':'操作した内容が報告へ反映されました。');
   action('体験を最初からやり直す',()=>{chosen=new Set([0]);route=saved=shared=false;recorded=null;count='30';rail[0].click()});
  }
 }
 rail.forEach(b=>b.addEventListener('click',render));
 render();
}
function studioGallery(show,craft,el){
 show.classList.add('immersive-gallery');const stage=show.querySelector('.studio-feature-image');const image=stage.querySelector(':scope>img');image.classList.add('gallery-image');
 const surround=el('div','gallery-surround','<span></span><span></span>');surround.setAttribute('aria-hidden','true');stage.prepend(surround);
 const picker=el('div','gallery-picker');picker.setAttribute('aria-label','水葉のイメージを選択');stage.append(picker);
 const items=[
 ['庭と建物','/brand/upgrade/suiha-estate.webp','架空の宿・水葉の庭と建物'],
 ['客室','/brand/upgrade/suiha-room.webp','架空の宿・水葉の客室'],
 ['食事','/brand/upgrade/suiha-dining.webp','架空の宿・水葉の料理']
 ];
 const buttons=items.map((item,i)=>{const b=el('button','gallery-pick',item[0]);b.type='button';picker.append(b);b.onclick=()=>{image.src=item[1];image.alt=item[2];buttons.forEach((n,j)=>n.setAttribute('aria-pressed',String(i===j)));stage.dataset.gallery=String(i)};return b});buttons[0].setAttribute('aria-pressed','true');
 const workspace=craft.querySelector('.craft-workspace');
 const bench=el('div','design-bench','<div class="bench-visual"><div class="bench-photo"><img src="/brand/upgrade/suiha-room.webp" alt="デザインデモに使う架空の客室写真" width="1672" height="941"></div><div class="bench-page" aria-label="素材を使ったホームページの構成例"><div class="bench-page-bar"><span>水葉</span><span>宿について　客室　お食事</span></div><img src="/brand/upgrade/suiha-room.webp" alt="架空の宿の客室"><div class="bench-page-copy"><strong>静けさを、ひと晩。</strong><span>自然の光と季節を感じる宿。</span><a href="/homepage-production/demo/suiha">デザインデモを見る ↗</a></div></div></div><div class="bench-menu"><h3>一枚の写真から、<br>伝わるWebサイトへ。</h3><p>同じ素材でも、構図と文字の設計で見え方が変わります。</p><div class="bench-switch" aria-label="制作イメージを切り替え"></div><p class="bench-caption" aria-live="polite"></p></div>');
 workspace.querySelector('.craft-progress').before(bench);
 const states=[['素材','お預かりした素材を確認します。'],['デザイン','写真・文字・余白を組み立てた画面イメージです。'],['スマホ','小さい画面では、写真と操作を再配置します。']];
 let bs=[];states.forEach((item,i)=>{const b=el('button','bench-button',item[0]);b.type='button';bench.querySelector('.bench-switch').append(b);b.onclick=()=>pick(i);bs.push(b)});
 function pick(i){bench.dataset.mode=String(i);bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));bench.querySelector('.bench-caption').textContent=states[i][1]}
 pick(1);
}
/* Independent optical subjects: project untransformed layout positions into
   the viewport. Real text/images remain in document flow. No scroll interception. */
function cameraSubjects(main,hero,request){
 const subjects=new Map(),visible=new Set();
 const planes='.operation-strip>div,.team-matrix>div,.studio-work-grid>a,.bench-photo,.bench-page';
 const blocked='button,input,select,textarea,summary,[contenteditable],.field-flight,.sim-lab,.console-next,.related-links,.hqp-depth-atmosphere';
 function subject(n,role,anchor=n){
  if(subjects.has(n)||!n||hero.contains(n)||n.closest('.field-flight'))return;
  n.dataset.hqpLens=role;subjects.set(n,{role,anchor});
 }
 main.querySelectorAll(planes).forEach(n=>subject(n,'plane'));
 main.querySelectorAll('h2,h3').forEach(n=>{
  if(n.closest(blocked)||n.closest(planes))return;
  subject(n,'title');
 });
 main.querySelectorAll('.original-module p,.exp .section-head p,.exp .homepage-section-head p,.application-notice p').forEach(n=>{
  if(n.closest(blocked)||n.closest(planes)||n.closest('.console-description,.bench-menu,.flight-copy,.rate-note,.original-disclosure')||n.querySelector('a,button,input')||n.textContent.trim().length>240)return;
  subject(n,'copy');
 });
 main.querySelectorAll('.rate-ledger strong,.studio-price-number,.craft-numbers strong,.city-list span').forEach(n=>subject(n,'number'));
 main.querySelectorAll('img').forEach(n=>{
  if(hero.contains(n)||n.closest('.field-flight,.hqp-depth-atmosphere')||n.closest(planes))return;
  if(n.classList.contains('gallery-image')){subject(n,'cover',n.closest('.studio-feature-image')||n);return}
  // The image itself moves, not its zoom button or gallery controls; keep screen aspect ratio.
  if(n.closest('figure,.original-module,.exp')&&!n.matches('.logo,.brand-logo,.qr-code')&&!n.closest('.qr-link,.brand-logo'))subject(n,'image');
 });
 // Each anchored image/heading gets its own approach curve, even in a long section.
 const observers=new Map();
 subjects.forEach((x,n)=>{if(!observers.has(x.anchor))observers.set(x.anchor,[]);observers.get(x.anchor).push(n)});
 const obs=new IntersectionObserver(entries=>{for(const e of entries){for(const n of observers.get(e.target)||[]){e.isIntersecting?visible.add(n):visible.delete(n)}}request()},{rootMargin:'250px 0px'});
 observers.forEach((_,n)=>obs.observe(n));
 main.classList.add('hqp-camera-enabled');
 const props=['--lens-z','--lens-y','--lens-pitch','--lens-yaw','--lens-cover','--lens-focus'];
 const unit=x=>Math.min(1,Math.max(0,x));
 const smooth=x=>{x=unit(x);return x*x*(3-2*x)};
 function layoutRect(n,anchor,role){
  if(role==='cover')return anchor.getBoundingClientRect();
  // offsetTop remains in layout coordinates when transform changes. Prevent
  // the previous frame's scale from biasing the next frame's optical distance.
  if(typeof n.offsetTop!=='number')return n.getBoundingClientRect();
  let y=0;for(let el=n;el;el=el.offsetParent)y+=el.offsetTop||0;
  for(let el=n.parentElement;el&&el!==document.body&&el!==document.documentElement;el=el.parentElement)y-=el.scrollTop||0;
  return {top:y-(window.scrollY||0),height:n.offsetHeight||n.getBoundingClientRect().height};
 }
 function clear(){subjects.forEach((_,n)=>props.forEach(k=>n.style.removeProperty(k)))}
 function update(v,small,lag=0){
  if(reduced.matches){clear();return}
  const rects=[];
  visible.forEach(n=>{const item=subjects.get(n);if(!n.isConnected||!n.getClientRects().length||n.closest('.ed-off'))return;const r=layoutRect(n,item.anchor,item.role);if(r.height>0)rects.push([n,item.role,r])});
  const ranges={title:small?205:340,copy:small?65:110,number:small?315:500,plane:small?350:555,image:small?360:570,cover:0};
  rects.forEach(([n,role,r])=>{
   const p=unit((v-r.top-lag)/(v+r.height));
   // Reach full-size in the center reading zone; recede only as the subject leaves.
   const enter=smooth((p-.015)/.455),exit=smooth((p-.69)/.31);
   const near=enter*(1-.83*exit),far=1-near;
   const max=role==='cover'?0:ranges[role];
   const direction=Math.cos(Math.PI*p);
   const y=direction*far*Math.min(r.height*.10,role==='copy'?9:small?19:34);
   const pitch=role==='plane'||role==='image'?-direction*far*(small?4:7):0;
   const yaw=role==='plane'||role==='image'?direction*far*(small?4:8):0;
   const cover=1.10+near*(small?.45:.58);
   const values={'--lens-z':(-max*far).toFixed(2)+'px','--lens-y':y.toFixed(2)+'px','--lens-pitch':pitch.toFixed(2)+'deg','--lens-yaw':yaw.toFixed(2)+'deg','--lens-cover':cover.toFixed(4),'--lens-focus':near.toFixed(4)};
   for(const [k,val] of Object.entries(values))n.style.setProperty(k,val);
  });
 }
 return {update,clear};
}
/* Native scroll choreography: regions are measured once per frame, never
   scroll-jacked. Decorative scenery is independent of links, text and forms. */
function depthMotion(main,hero){
 const flight=main.querySelector('.field-flight-track');
 const scopeList=[hero,...main.querySelectorAll(':scope>section:not(.hero):not(.homepage-hero)')];
 const extra=[...main.querySelectorAll('.proof-spread,.studio-feature-caption,.design-bench,.craft-workspace,.operation-strip,.team-matrix,.rate-ledger')];
 const targets=[...new Set([...scopeList,...extra])];
 const scenic=scopeList.filter(n=>n!==hero&&!n.matches('.posting-proof,.immersive-gallery'));
 const sceneModes={
  'posting-rates':'ledger','posting-local':'city','posting-about':'field','contact':'closing',
  'app-console':'console','app-operations':'workflow','app-team':'network','app-support':'support','app-apply':'closing',
  'studio-works':'exhibition','studio-craft':'workshop','studio-price':'glass','apply':'closing','homepage-apply-section':'closing'
 };
 function backdrop(n,mode){
  n.classList.add('hqp-depth-scope');n.dataset.hqpDepth=mode;
  const d=document.createElement('div');d.className='hqp-depth-atmosphere';d.setAttribute('aria-hidden','true');
  d.innerHTML='<i class="depth-far"></i><i class="depth-middle"></i><i class="depth-near"></i>';
  n.append(d);
 }
 scenic.forEach(n=>{const key=sceneModes[n.id]?n.id:Object.keys(sceneModes).find(key=>n.classList.contains(key));
   backdrop(n,sceneModes[key]||'detail')});
 // Follow the shorter subscenes rather than treating an entire long sticky region as one.
 for(const n of main.querySelectorAll('.proof-spread,.studio-feature-caption'))backdrop(n,n.matches('.proof-spread')?'record':'caption');
 main.classList.add('hqp-depth-enabled');
 let scheduled=false,previous=0,tracked=window.scrollY||0;
 const active=new Set();
 const observe=new IntersectionObserver(entries=>{entries.forEach(e=>e.isIntersecting?active.add(e.target):active.delete(e.target));request()},{rootMargin:'160px 0px'});
 targets.forEach(n=>observe.observe(n));
 const vars=['--scene-shift','--scene-scale','--scene-tilt','--scene-open','--scene-door','--depth-far-y','--depth-near-y','--depth-mid-y','--depth-scale','--depth-lift','--depth-yaw','--depth-pitch','--depth-angle','--depth-aperture','--depth-focus','--depth-energy'];
 const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
 function update(now){
  scheduled=false;
  const actual=window.scrollY||0,stamp=Number.isFinite(now)?now:previous+16.667;
  const dt=previous?Math.max(8,Math.min(48,stamp-previous)):16.667;previous=stamp;
  tracked+= (actual-tracked)*(1-Math.exp(-dt/78));
  if(Math.abs(actual-tracked)<.45)tracked=actual;
  const lag=Math.max(-140,Math.min(140,actual-tracked));
  if(reduced.matches){tracked=actual;targets.forEach(n=>vars.forEach(v=>n.style.removeProperty(v)));camera.clear();return}
  const v=window.innerHeight||800,small=window.innerWidth<768;
  const distance=small?86:158;
  // Read every active bounding box before changing CSS, avoiding sync layout thrash.
  const rects=[...active].filter(n=>n.getClientRects().length).map(n=>[n,n.getBoundingClientRect()]);
  rects.forEach(([n,r])=>{
   const p=clamp((v-r.top-lag)/(v+r.height),0,1);
   const t=p*2-1,focus=Math.sin(Math.PI*p);
   const opening=clamp((v-r.top)/(v*.86),0,1);
   const shift=t*(small?32:50);
   const values={
    '--scene-shift':shift+'px','--scene-scale':(1.05+opening*.19).toFixed(4),'--scene-tilt':(-t*(small?5:8)).toFixed(2)+'deg',
    '--scene-open':opening.toFixed(4),'--scene-door':(opening*92).toFixed(2)+'%',
    '--depth-far-y':(-t*distance*.62).toFixed(2)+'px','--depth-mid-y':(t*distance*.45).toFixed(2)+'px',
    '--depth-near-y':(t*distance*1.15).toFixed(2)+'px','--depth-scale':(1.09+focus*.42).toFixed(4),
    '--depth-lift':(t*(small?9:19)).toFixed(2)+'px','--depth-yaw':(-t*(small?4:9)).toFixed(2)+'deg',
    '--depth-pitch':(t*(small?3:7)).toFixed(2)+'deg','--depth-angle':(t*13).toFixed(2)+'deg',
    '--depth-aperture':((1-focus)*(small?6:12)).toFixed(2)+'%','--depth-focus':focus.toFixed(4),
    '--depth-energy':(.35+focus*.65).toFixed(4)
   };
   for(const [key,val] of Object.entries(values))n.style.setProperty(key,val);
  });
  camera.update(v,small,lag);
  if(flight&&active.has(flight.closest('.posting-proof')))flight._hqpFlight?.(lag);
  if(Math.abs(actual-tracked)>.45)request();
 }
 function request(){if(!scheduled){scheduled=true;requestAnimationFrame(update)}}
 const camera=cameraSubjects(main,hero,request);
 window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request,{passive:true});
 reduced.addEventListener?.('change',request);
 request();
}
/* Three original motion films, independent of the existing body atmosphere.
   Never wait for video playback to reveal the content. */
function noirArt(main,hero,mode){
 const root=document.documentElement,tag='hqp-noir';
 root.classList.add(tag);root.dataset.noirMode=mode;
 const video=document.createElement('video');
 video.className='noir-top-film';video.setAttribute('aria-hidden','true');
 video.setAttribute('muted','');video.muted=true;video.defaultMuted=true;
 video.setAttribute('playsinline','');video.playsInline=true;video.loop=true;video.preload='metadata';
 video.poster='/hqp-film-1222/noir/'+mode+'-top.webp';
 video.src='/hqp-film-1222/noir/'+mode+'-top.mp4';
 hero.prepend(video);
 // Real titles remain semantic and in the flow. Section rhythm varies deliberately.
 const compositions={
  post:['right','left','center','right','left','center'],
  app:['left','right','center','left','right','center'],
  web:['center','left','right','center','right','left']
 };
 let index=0;
 for(const n of main.querySelectorAll('section.exp .section-head h2,section.exp .homepage-section-head h2,section.exp>h2')){
  if(n.closest(hero.tagName+'.hero,.homepage-hero'))continue;
  n.dataset.noirComposition=compositions[mode][index++%6];
 }
 const scenes={
  post:{'.proof-spread>h2':'right','.posting-rates-head h2':'left','.posting-local h2':'right','.posting-about h2':'center', '#contact .section-head h2':'center'},
  app:{'.app-console-head h2':'left','.app-operations>h2':'right','.team-head h2':'center','.app-support>h2':'left','#app-apply .section-head h2':'right'},
  web:{'.studio-feature-caption h3':'right','.studio-works h2':'left','.craft-intro h2':'right','.craft-workspace>h3':'center','.studio-price h2':'left','#apply .homepage-section-head h2':'center'}
 };
 Object.entries(scenes[mode]).forEach(([selector,placement])=>main.querySelectorAll(selector).forEach(n=>n.dataset.noirComposition=placement));
 let inView=true,shown=false;
 function sync(){
  if(!hero.isConnected){video.pause();return}
  const opened=!root.hasAttribute('data-hqp-opening')&&!root.hasAttribute('data-first-curtain');
  if(opened&&!shown){shown=true;hero.classList.add('noir-title-ready')}
  if(opened&&inView&&!reduced.matches&&!document.hidden){
   if(video.paused)video.play().catch(()=>{});
  }else video.pause();
 }
 const gate=new MutationObserver(sync);gate.observe(root,{attributes:true,attributeFilter:['data-hqp-opening','data-first-curtain']});
 const observer=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;sync()},{rootMargin:'100px 0px'});
 observer.observe(hero);
 document.addEventListener('visibilitychange',sync);reduced.addEventListener?.('change',sync);
 video.addEventListener('playing',()=>hero.classList.add('noir-film-playing'));
 sync();
}

function init(){
 const m=document.querySelector('main');if(!m||m.classList.contains('ed'))return;
 const w=m.matches('.homepage-page'),a=document.body.matches('.brand-app'),p=!w&&!a;
 const S=[...m.querySelectorAll(':scope>section')],hero=S[0];
 if(S.length!==(p?16:a?15:12))return;
 m.classList.add('ed',w?'we':a?'ap':'po','hqp-editorial');
 const registry=new Map();
 const postReview='https://highqualityposting-git-4d0830-highqualityposting-5571s-projects.vercel.app';
 const studioReview='https://hqp-onepage-produc-git-7df2cb-highqualityposting-5571s-projects.vercel.app';
 const isReview=location.hostname===new URL(w?studioReview:postReview).hostname;
 const go=el=>el?.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});
 function el(tag,cls,html=''){const n=document.createElement(tag);n.className=cls;n.innerHTML=html;return n}
 function insert(before,cls,html){const n=el('section','original-module '+cls,html);S[before].before(n);return n}
 function revealPanel(s,on){s.classList.toggle('ed-off',!on);if(on)requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')))}
 function details(container,groups){
  for(const [name,...ids] of groups){
   const sections=ids.map(i=>S[i]);if(sections.some(x=>!x))continue;
   const b=el('button','original-disclosure',name);b.type='button';container.append(b);
   sections.forEach((s,i)=>{s.id||='ed-panel-'+ids[i];s.classList.add('exp')});
   const set=on=>{sections.forEach(s=>revealPanel(s,on));b.setAttribute('aria-expanded',String(on))};
   b.setAttribute('aria-controls',sections.map(s=>s.id).join(' '));
   b.addEventListener('click',()=>{const on=b.getAttribute('aria-expanded')!=='true';set(on);if(on)go(sections[0])});
   const back=el('button','return-ed','閉じて戻る');back.type='button';sections.at(-1).append(back);
   back.onclick=()=>{set(false);b.focus({preventScroll:true});go(b)};
   sections.forEach(s=>registry.set(s,()=>set(true)));set(false);
  }
 }
 function compact(selectors,label,at){
  const parts=[...hero.querySelectorAll(selectors)],pos=hero.querySelector(at);if(!parts.length||!pos)return;
  const b=el('button','more original-disclosure',label);b.type='button';pos.after(b);
  const set=on=>{parts.forEach(x=>x.classList.toggle('ed-off',!on));b.setAttribute('aria-expanded',String(on));b.textContent=on?'詳細を閉じる':label};
  b.onclick=()=>set(b.getAttribute('aria-expanded')!=='true');set(false);
 }
 function setHeading(markup){const h=hero.querySelector('h1');if(h)h.innerHTML=markup}
 function title(s,copy){const h=s.querySelector('h2');if(h)h.textContent=copy}
 function expandImage(src,alt){
  const dlg=el('dialog','hqp-enlarge','<button type="button" autofocus>閉じる ×</button><img alt="">');
  dlg.setAttribute('aria-label',alt);dlg.querySelector('img').src=src;dlg.querySelector('img').alt=alt;
  document.body.append(dlg);dlg.onclick=e=>{if(e.target===dlg||e.target.closest('button'))dlg.close()};dlg.addEventListener('close',()=>dlg.remove());dlg.showModal();
 }
 function selectable(root,items,initial,render){
  const bar=root.querySelector('[data-select]');const buttons=items.map((item,i)=>{
   const b=el('button','select-item',item[0]);b.type='button';bar.append(b);b.onclick=()=>pick(i);return b;
  });
  function pick(i){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));render(items[i],i)}
  pick(initial);
 }
 if(p){
  setHeading('<span class="headline-main">マンション専門の<br>ポスティング。</span><span class="headline-accent">投函した建物まで報告します。</span>');
  hero.querySelector('.eyebrow').textContent='北九州・福岡・熊本・久留米';
  for(const n of m.querySelectorAll('[data-counter="100"]')){n.removeAttribute('data-counter');n.parentElement.innerHTML='<strong>1,000枚</strong><span>最低配布枚数</span>'}
  hero.querySelector('.hero-copy').before(el('p','terse','分譲マンション限定 1枚5円（税込）。<br>配布後は日報と投函タイムラインで、実際の記録をご確認いただけます。'));
  compact('.hero-proof-row,.hero-points,.hero-visual,.hero-copy,.micro-note','配布対象・記録の詳細','.hero-actions');
  title(S[1],'マンション配布の設計と記録');title(S[2],'お渡しする報告資料');title(S[4],'マンションを一棟ずつ指定する');title(S[5],'配布単価と概算');title(S[6],'目的から配布エリアを決める');title(S[8],'現場で使うHQPアプリ');title(S[12],'お客様専用ページで進めるホームページ制作');title(S[14],'チラシのQRコードからホームページへ');
  const proof=insert(1,'posting-proof','<div class="proof-spread"><div class="proof-text"><h2>配布が終わったら、<br>建物名で確認できます。</h2><p>マンションごとの投函枚数と入力時刻。現場の記録を、お客様にも確認できる形で共有します。</p><div class="proof-switch" data-select aria-label="報告画面を選択"></div><div class="proof-explain" aria-live="polite"></div><div class="related-links"></div></div><figure class="proof-image"><button type="button" class="image-zoom" aria-label="報告画面を拡大"><img alt=""></button><figcaption>HQPアプリの画面例 · タップで拡大</figcaption></figure></div>');
  proof.querySelector('.proof-spread').prepend(proof.querySelector('h2'));
  const examples=[['日報','app-screen-daily-report-detail.png','日報詳細','棟名と投函枚数を一覧で確認。日報をPDF・Excel・共有URLでお渡しできます。'],['地図','app-screen-posting-map.png','投函タイムラインマップ','投函入力を行った地点を地図で確認。ピンはアプリに入力した時点の位置です。'],['時系列','app-screen-timeline-detail.png','投函タイムライン','勤務開始・終了と、建物ごとの投函入力履歴を時系列で確認できます。']];
  selectable(proof,examples,0,item=>{const img=proof.querySelector('.proof-image img');img.src=item[1];img.alt=item[2];proof.querySelector('.proof-explain').textContent=item[3];proof.querySelector('.image-zoom').onclick=()=>expandImage(item[1],item[2])});
  details(proof.querySelector('.related-links'),[['配布前の設計',1],['報告資料の詳細',2],['HQPアプリの運用',3]]);
  fieldJourney(hero,proof,el,expandImage);

  const fees=insert(4,'posting-rates','<div class="posting-rates-head"><h2>配布料金</h2><p>配布対象によって単価が変わります。通常配布は1,000枚から、戸建ては対象外です。</p></div><div class="rate-ledger"><div><span>分譲マンション限定</span><strong>5<small>円／枚</small></strong></div><div><span>賃貸を含む集合住宅</span><strong>7<small>円／枚</small></strong></div><div><span>個別指定マンション</span><strong>7<small>円〜／枚</small></strong></div></div><p class="rate-note">税込。個別指定は通常配布料金に＋2円〜、指定配布対象分のみ。物件数・所在地・配布条件に応じてお見積りします。</p><div class="rate-calculator"><div><label for="editorial-plan">配布対象</label><select id="editorial-plan"><option value="5" selected>分譲マンション限定</option><option value="7">賃貸を含む集合住宅</option><option value="specified">個別指定マンション</option></select></div><div><label for="editorial-count">枚数</label><input id="editorial-count" type="number" inputmode="numeric" min="1000" step="1" value="1000"></div><output aria-live="polite"></output></div><div class="related-links rates-more"></div>');
  const calculate=()=>{const count=Number(fees.querySelector('input').value),plan=fees.querySelector('select').value,value=count*(plan==='5'?5:7);fees.querySelector('output').textContent=Number.isSafeInteger(value)&&Number.isInteger(count)&&count>=1000?value.toLocaleString('ja-JP')+'円'+(plan==='specified'?'〜':'')+'（税込概算）':'1,000以上の整数を入力'};
  fees.addEventListener('input',calculate);calculate();
  details(fees.querySelector('.related-links'),[['マンション個別指定の条件',4],['複数プランをまとめて計算',5],['目的別の配布例',6],['配布対応エリア',7]]);
  const local=insert(8,'posting-local','<div><h2>どの街へ、<br>何枚届けるか。</h2><p>地域、部数、時期。決まっているところからご相談ください。</p><div class="city-list"><span>北九州</span><span>福岡</span><span>熊本</span><span>久留米</span></div></div><div class="related-links"></div>');
  details(local.querySelector('.related-links'),[['配布管理の考え方',8],['ご依頼から報告まで',9]]);
  const about=insert(10,'posting-about','<div><h2>配布会社が、自社の手で開発したアプリ。</h2><p>地図、投函記録、日報を実際の業務で使いながら開発・運営しています。</p><a class="btn btn-primary" href="/hqp-app.html#screens">HQPアプリの画面を見る</a></div><div class="related-links"></div>');
  details(about.querySelector('.related-links'),[['活動レポート',10],['代表紹介',11],['ホームページ制作の仕組み',12],['配布についてのご質問',13],['チラシからホームページへの導線',14]]);
 }else if(a){
  setHeading('<span class="line">投函記録が、</span><span class="line accent">そのまま日報になる。</span>');
  const spotlight=hero.querySelector('.app-mobile-lead');if(spotlight){spotlight.querySelector('figcaption').textContent='HQPアプリ 実際のマップ画面';hero.querySelector('.hero-grid').prepend(spotlight)}
  compact('.trial-panel,.hero-proof-grid,.visual-shell,.hero-lead','ご利用条件・アプリの概要','.hero-actions');
  title(S[1],'その他のアプリ画面');title(S[2],'配布管理で起こる課題');title(S[4],'配布前・配布中・配布後の機能');title(S[5],'利用する業種');title(S[6],'ルート作成から報告までの6工程');title(S[7],'無料機能');title(S[8],'有料機能');title(S[10],'チーム規模別のプラン');title(S[13],'無料体験・更新条件');
  const stage=insert(1,'app-console','<div class="app-console-head"><h2>画面を見ながら、配布管理を体験。</h2><p>6工程から選ぶと、実際のアプリ画面例とサンプル操作が切り替わります。<br>画面例を見ながら、操作の流れを試してください。</p></div><div class="console-shell"><div class="console-rail" data-select aria-label="業務工程"></div><figure class="console-visual"><figcaption><strong class="console-screen-label">実際のアプリ画面例</strong><span class="console-screen-name"></span></figcaption><button type="button" class="image-zoom" aria-label="アプリ画面を拡大"><img alt=""><span class="console-zoom-label">画面を拡大 ↗</span></button></figure><div class="console-description"><div class="console-step-context" aria-live="polite" aria-atomic="true"><span class="console-count"></span><h3></h3><p></p></div><div class="console-next"><button type="button">前へ</button><button type="button">次へ</button></div></div></div><div class="related-links app-next-links"></div>');
  const steps=[
   ['建物を探す','app-screen-overall-mapping.png','地図から対象の建物を探す','分譲・賃貸などを地図で確認。検索や条件フィルターで配布対象を絞り込めます。'],
   ['ルートを作る','app-screen-favorite-route.png','配布対象をルートにまとめる','対象建物を選び、配布ルートを保存。繰り返し利用するルートも管理できます。'],
   ['案件別に整理','app-screen-favorite-route.png','クライアント別に整理する','案件ごとのルートをフォルダーにまとめ、管理しやすくします。'],
   ['担当者へ共有','app-screen-admin.png','担当者にルートを共有する','スタッフ、スポットに案件単位で共有。権限に応じた操作ができます。'],
   ['現場で入力','app-screen-delivery-map.png','建物ごとに投函枚数を入力','入力時の時刻・位置を記録し、配布の進捗も確認できます。'],
   ['結果を報告','app-screen-daily-report-detail.png','入力した記録を報告へ','日報・タイムラインを確認し、PDF・Excel・共有URLで外部へ報告できます。']
  ];
  const screenNames=['全体マッピング','お気に入りルート','お気に入りルート（案件整理の例）','管理者ページ','投函入力','日報詳細'];
  const context=stage.querySelector('.console-step-context');
  const stepImage=stage.querySelector('.console-visual img');
  const imageButton=stage.querySelector('.console-visual .image-zoom');
  let currentStep=-1;
  selectable(stage,steps,0,(item,i)=>{
   const changed=currentStep!==-1&&currentStep!==i;currentStep=i;
   stage.dataset.consoleStep=String(i+1);
   stepImage.src=item[1];stepImage.alt=screenNames[i]+'のアプリ画面例';
   stage.querySelector('.console-screen-name').textContent=screenNames[i];
   context.querySelector('.console-count').textContent='工程 '+(i+1)+' / '+steps.length+'　'+item[0];
   context.querySelector('h3').textContent=item[2];context.querySelector('p').textContent=item[3];
   const [prev,next]=stage.querySelectorAll('.console-next button');
   prev.disabled=i===0;next.disabled=i===steps.length-1;
   prev.textContent=i===0?'前へ':'← '+steps[i-1][0];
   next.textContent=i===steps.length-1?'全工程を表示済み':steps[i+1][0]+' →';
   prev.setAttribute('aria-label',i===0?'前の工程はありません':'前の工程：'+steps[i-1][0]);
   next.setAttribute('aria-label',i===steps.length-1?'最後の工程です':'次の工程：'+steps[i+1][0]);
   imageButton.setAttribute('aria-label',screenNames[i]+'の画面例を拡大');
   imageButton.onclick=()=>expandImage(item[1],screenNames[i]+'のアプリ画面例');
   // On a phone, a step change brings the explanation, complete picture and sample controls back into view.
   // Merely tapping a sample control never moves the scroll position.
   if(changed&&matchMedia('(max-width: 767px)').matches)requestAnimationFrame(()=>{
    const r=context.getBoundingClientRect();
    const header=document.querySelector('.topbar');
    const top=header?header.getBoundingClientRect().bottom:72;
    if(r.top<top+6||r.top>window.innerHeight*.36)context.scrollIntoView({block:'start',behavior:reduced.matches?'auto':'smooth'});
   });
  });
  const stepTabs=[...stage.querySelectorAll('.console-rail button')];
  stepTabs.forEach((b,i)=>b.dataset.step=String(i+1));
  const [prevStep,nextStep]=stage.querySelectorAll('.console-next button');
  prevStep.onclick=()=>stepTabs[currentStep-1]?.click();
  nextStep.onclick=()=>stepTabs[currentStep+1]?.click();
  details(stage.querySelector('.related-links'),[['全アプリ画面を見る',1],['配布管理の課題',2],['地図・ルートの基本機能',3]]);
  consoleDemo(stage,el);

  const operations=insert(4,'app-operations','<h2>現場と管理者が見る、同じ記録。</h2><div class="operation-strip"><div><span>配布前</span><h3>ルートを決める</h3></div><div><span>配布中</span><h3>記録を残す</h3></div><div><span>配布後</span><h3>日報で共有</h3></div></div><div class="related-links"></div>');
  details(operations.querySelector('.related-links'),[['配布前・中・後の機能',4],['業種別の使い方',5],['6工程の詳細',6]]);
  const team=insert(7,'app-team','<div class="team-head"><h2>1人で使うか、会社で使うか。</h2><p>必要な権限と機能を、運用規模から比較してください。新規利用の受付は休止中です。</p></div><div class="team-matrix"><div><strong>1人</strong><span>LIGHT</span><p>個人・小規模運用</p></div><div><strong>5人</strong><span>STARTER</span><p>少人数チーム想定</p></div><div><strong>20人</strong><span>STANDARD</span><p>本格運用想定</p></div><div><strong>100人</strong><span>PRO</span><p>大規模運用想定</p></div></div><div class="related-links"></div>');
  details(team.querySelector('.related-links'),[['無料機能',7],['会社管理機能',8],['管理者・スタッフの権限',9],['プランの詳細',10]]);
  const support=insert(11,'app-support','<h2>利用前に確認すること</h2><div class="related-links"></div>');
  details(support.querySelector('.related-links'),[['機能一覧',11],['よくある質問',12],['無料体験と更新条件',13]]);
 }else{
  setHeading('<span class="phrase">HQPの</span><span class="phrase">ホームページ制作。</span>');
  const studioKicker=hero.querySelector('.homepage-eyebrow');if(studioKicker)studioKicker.classList.add('ed-off');
  compact('.homepage-hero-composition,.homepage-hero-bottom','デザインの完成イメージ','.homepage-actions');
  title(S[1],'水葉 — デザインデモ');title(S[2],'お客様専用ページ');title(S[3],'制作費に含む内容');title(S[4],'業種ごとの掲載内容');title(S[5],'制作に向いている方');title(S[6],'ご相談から公開までの7工程');
  const show=insert(1,'studio-feature','<div class="studio-feature-image"><img src="/brand/upgrade/suiha-estate.webp" alt="架空の宿・水葉の庭と建物"><div class="studio-feature-overlay"><span>自主制作　／　旅館のWebサイト</span><h2>水葉</h2><a class="homepage-button homepage-button-primary" href="/homepage-production/demo/suiha">サイトを体験する ↗</a></div></div><div class="studio-feature-caption"><div><h3>宿に着く前から、旅は始まる。</h3><p>写真の切り取り方、文字の間合い、画面を開く瞬間まで。架空の宿を題材に、サイト全体で空間の質感を伝えるデザインを制作しました。</p><small>自主制作のデザインデモです。受託実績ではありません。</small></div><div class="related-links"></div></div>');
  details(show.querySelector('.related-links'),[['PC・スマホの表示を切り替えて見る',1]]);
  const works=insert(2,'studio-works','<h2>自分たちが運営するWebサイト。</h2><div class="studio-work-grid"><a href="https://www.highqualityposting.jp/"><img src="https://www.highqualityposting.jp/upgrade-assets/posting-wide.webp" alt="HQPポスティングサイトのブランドビジュアル"><span>ポスティング事業 <b>↗</b></span></a><a href="https://www.highqualityposting.jp/hqp-app.html"><img src="https://www.highqualityposting.jp/upgrade-assets/app-wide.webp" alt="HQPアプリサイトのブランドビジュアル"><span>自社開発アプリ <b>↗</b></span></a></div>');
  const craft=insert(2,'studio-craft','<div class="craft-intro"><h2>最初のデザインで、<br>妥協しない。</h2><p>方向性が決まってから本制作へ進みます。最初のイメージ調整は通常修正の回数に含めません。</p></div><div class="craft-numbers"><div><strong>3<span>案</span></strong><p>初稿デザインをご提案</p></div><div><strong>無制限</strong><p>方向性確定までのすり合わせ</p></div></div><div class="craft-workspace"><h3>素材のやり取りも、制作の進み具合も、専用ページで。</h3><div class="craft-progress"><span>素材提出</span><span>初稿確認</span><span>修正</span><span>最終承認</span><span>公開</span></div><div class="related-links"></div></div>');
  details(craft.querySelector('.related-links'),[['お客様専用ページの仕組み',2],['制作費に含まれる内容',3],['業種別の掲載内容',4],['こんな方に向いています',5],['制作の7工程',6]]);
  studioGallery(show,craft,el);

  const price=insert(7,'studio-price','<div><h2>ホームページ制作費</h2><strong class="studio-price-number">88,000<span>円（税込）</span></strong><p>前金44,000円、最終承認後に44,000円。初稿3案と、方向性確定までの無制限のすり合わせを含みます。</p><p>方向性確定後の通常修正は'+m.dataset.includedRevisions+'回まで無料です。</p><a class="homepage-button homepage-button-primary" href="#apply">制作について相談する</a></div><div class="related-links"></div>');
  details(price.querySelector('.related-links'),[['料金の内訳',7],['公開後の維持費・管理費',8],['修正と管理の条件',9],['よくある質問',10]]);
 }
 if(typeof window.addEventListener==='function'&&typeof IntersectionObserver==='function'){
  if(typeof MutationObserver==='function')noirArt(m,hero,p?'post':a?'app':'web');
  depthMotion(m,hero);
 }
 if(isReview){
  for(const link of m.querySelectorAll('a[href]')){
   const url=new URL(link.getAttribute('href'),location.href);
   if(w&&['highqualityposting.jp','www.highqualityposting.jp'].includes(url.hostname)&&['/','/index.html','/hqp-app.html'].includes(url.pathname))link.href=postReview+(url.pathname==='/index.html'?'/':url.pathname)+url.hash;
  }
 }
 function hashOpen(hash,scroll){if(!hash)return;const id=hash.slice(1),t=document.getElementById(id);if(!t)return;const open=registry.get(t.closest('section.exp'));if(open){open();if(scroll)requestAnimationFrame(()=>go(t))}}
 document.addEventListener('click',e=>{const h=e.target.closest('a[href]')?.getAttribute('href');if(h?.startsWith('#'))hashOpen(h,false)},true);
 addEventListener('hashchange',()=>hashOpen(location.hash,true));hashOpen(location.hash,true);
}
function ready(){try{init()}catch(error){console.error('HQP editorial layout',error)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
