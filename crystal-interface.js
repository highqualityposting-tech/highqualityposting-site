/* Event-driven crystal reflection. No scroll loop, observers or navigation interception. */
(() => {
 if(window.hqpCrystal)return;window.hqpCrystal=true;
 const selector='.btn,.homepage-button,.primary-button,.price-cta,.nav-app-button,.nav-contact-button,.menu-button,.hqp-mobile-nav a,.experience-tabs button,.experience-controls button,.studio-tabs [role=tab],.showcase-switch button,.report-controls button,.faq-item summary';
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let frame=0,current=null,sample=null,pressed=null,releaseTimer=0;
 function control(event){const node=event.target instanceof Element?event.target.closest(selector):null;return node?.closest('.hqp-brand')&&!node.matches(':disabled')?node:null}
 function reset(node){if(!node)return;['--crystal-rx','--crystal-ry','--crystal-x','--crystal-y'].forEach(key=>node.style.removeProperty(key))}
 function light(node,x,y,tilt){const r=node.getBoundingClientRect(),u=Math.max(0,Math.min(1,(x-r.left)/r.width)),v=Math.max(0,Math.min(1,(y-r.top)/r.height));node.style.setProperty('--crystal-x',u*100+'%');node.style.setProperty('--crystal-y',v*100+'%');if(tilt){node.style.setProperty('--crystal-rx',(0.5-v)*3+'deg');node.style.setProperty('--crystal-ry',(u-.5)*4+'deg')}}
 document.addEventListener('pointermove',e=>{if(reduce.matches||e.pointerType!=='mouse')return;const node=control(e);if(current!==node){reset(current);current=node}if(!node)return;sample={node,x:e.clientX,y:e.clientY};if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(sample?.node.isConnected)light(sample.node,sample.x,sample.y,true)})},{passive:true});
 document.addEventListener('pointerout',e=>{if(current&&!current.contains(e.relatedTarget)){cancelAnimationFrame(frame);frame=0;sample=null;reset(current);current=null}},{passive:true});
 document.addEventListener('pointerdown',e=>{const node=control(e);if(!node||reduce.matches)return;clearTimeout(releaseTimer);pressed?.removeAttribute('data-crystal-pressed');pressed=node;light(node,e.clientX,e.clientY,false);node.setAttribute('data-crystal-pressed','')},{passive:true});
 function release(){const node=pressed;pressed=null;releaseTimer=setTimeout(()=>{node?.removeAttribute('data-crystal-pressed');reset(node)},160)}
 document.addEventListener('pointerup',release,{passive:true});document.addEventListener('pointercancel',release,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;reset(current);current=null;release()}});
 reduce.addEventListener('change',()=>{reset(current);release()});
})();
