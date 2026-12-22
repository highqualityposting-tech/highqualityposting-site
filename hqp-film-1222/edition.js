(()=>{
'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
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
  selectable(proof,examples,0,item=>{const img=proof.querySelector('img');img.src=item[1];img.alt=item[2];proof.querySelector('.proof-explain').textContent=item[3];proof.querySelector('.image-zoom').onclick=()=>expandImage(item[1],item[2])});
  details(proof.querySelector('.related-links'),[['配布前の設計',1],['報告資料の詳細',2],['HQPアプリの運用',3]]);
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
  const stage=insert(1,'app-console','<div class="app-console-head"><h2>配布の仕事を、画面で追う。</h2><p>操作を選ぶと、対応するHQPアプリの画面が表示されます。</p></div><div class="console-shell"><div class="console-rail" data-select aria-label="業務工程"></div><figure class="console-visual"><button type="button" class="image-zoom" aria-label="アプリ画面を拡大"><img alt=""></button><figcaption>HQPアプリの画面例 · タップで拡大</figcaption></figure><div class="console-description" aria-live="polite"><span class="console-count"></span><h3></h3><p></p><div class="console-next"><button type="button">前へ</button><button type="button">次へ</button></div></div></div><div class="related-links app-next-links"></div>');
  const steps=[
   ['建物を探す','app-screen-overall-mapping.png','地図から対象の建物を探す','分譲・賃貸などを地図で確認。検索や条件フィルターで配布対象を絞り込めます。'],
   ['ルートを作る','app-screen-favorite-route.png','配布対象をルートにまとめる','対象建物を選び、配布ルートを保存。繰り返し利用するルートも管理できます。'],
   ['案件別に整理','app-screen-favorite-route.png','クライアント別に整理する','案件ごとのルートをフォルダーにまとめ、管理しやすくします。'],
   ['担当者へ共有','app-screen-admin.png','担当者にルートを共有する','スタッフ、スポットに案件単位で共有。権限に応じた操作ができます。'],
   ['現場で入力','app-screen-delivery-map.png','建物ごとに投函枚数を入力','入力時の時刻・位置を記録し、配布の進捗も確認できます。'],
   ['結果を報告','app-screen-daily-report-detail.png','入力した記録を報告へ','日報・タイムラインを確認し、PDF・Excel・共有URLで外部へ報告できます。']
  ];
  selectable(stage,steps,0,(item,i)=>{const img=stage.querySelector('img');img.src=item[1];img.alt=item[2];stage.querySelector('.console-count').textContent='工程 '+(i+1)+' / 6';stage.querySelector('.console-description h3').textContent=item[2];stage.querySelector('.console-description p').textContent=item[3];const [prev,next]=stage.querySelectorAll('.console-next button');prev.disabled=i===0;next.disabled=i===5;prev.onclick=()=>stage.querySelectorAll('[data-select] button')[i-1]?.click();next.onclick=()=>stage.querySelectorAll('[data-select] button')[i+1]?.click();stage.querySelector('.image-zoom').onclick=()=>expandImage(item[1],item[2])});
  details(stage.querySelector('.related-links'),[['全アプリ画面を見る',1],['配布管理の課題',2],['地図・ルートの基本機能',3]]);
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
  const price=insert(7,'studio-price','<div><h2>ホームページ制作費</h2><strong class="studio-price-number">88,000<span>円（税込）</span></strong><p>前金44,000円、最終承認後に44,000円。初稿3案と、方向性確定までの無制限のすり合わせを含みます。</p><p>方向性確定後の通常修正は'+m.dataset.includedRevisions+'回まで無料です。</p><a class="homepage-button homepage-button-primary" href="#apply">制作について相談する</a></div><div class="related-links"></div>');
  details(price.querySelector('.related-links'),[['料金の内訳',7],['公開後の維持費・管理費',8],['修正と管理の条件',9],['よくある質問',10]]);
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
