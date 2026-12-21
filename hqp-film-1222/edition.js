(()=>{
function init(){
const m=document.querySelector('main'),w=m.matches('.homepage-page'),a=document.body.matches('.brand-app'),p=!w&&!a;
const S=[...m.querySelectorAll(':scope>section')],hero=S[0],red=matchMedia('(prefers-reduced-motion:reduce)');
if(m.classList.contains('ed')||S.length!==(p?16:a?15:12))return;
m.classList.add('ed',w?'we':a?'ap':'po')
const go=e=>e.scrollIntoView({behavior:red.matches?'instant':'smooth',block:'start'});
function node(cls,content,tag='div'){let n=document.createElement(tag);n.className=cls;n.innerHTML=content;return n}
const registry=new Map()
function compact(selectors,label,at){
const parts=[...hero.querySelectorAll(selectors)],pos=hero.querySelector(at);if(!parts.length||!pos)return;
const b=node('more',label,'button');b.type='button';pos.after(b)
function set(on){parts.forEach(x=>x.classList.toggle('ed-off',!on));b.setAttribute('aria-expanded',on);b.textContent=on?'説明を閉じる':label}
b.onclick=()=>set(b.getAttribute('aria-expanded')!=='true');set(false)
}
if(p){
 hero.querySelector('.eyebrow').textContent='北九州・福岡・久留米・熊本'
 for(let n of m.querySelectorAll('[data-counter="100"]')){n.removeAttribute('data-counter');n.parentElement.innerHTML='<strong>1,000枚</strong><span>最低配布枚数</span>'}
 hero.querySelector('.hero-copy').before(node('terse','分譲限定は1枚5円、賃貸を含むと7円。<br>通常配布・税込、1,000枚から。','p'))
 compact('.hero-proof-row,.hero-points,.hero-visual,.hero-copy,.micro-note','対象地域と配布の仕組み','.hero-actions')
}else if(a){
 compact('.trial-panel,.hero-proof-grid,.visual-shell,.hero-lead','利用条件と画面イメージ','.hero-actions')
}else{
 compact('.homepage-hero-composition,.homepage-hero-bottom','自主制作のデザインを見る','.homepage-actions')
}
const seen=new Set()
function chapter(before,num,label,title,lead,groups,insert='',scenic=false){
const wrap=node('chapter'+(scenic?' scenic':''),'<div class="lineup"><div><small>'+num+'　／　'+label+'</small><h2>'+title+'</h2><p>'+lead+'</p></div><div class="ed-side">'+insert+'</div></div>')
S[before].before(wrap);const side=wrap.querySelector('.ed-side')
if(groups.length){
const rows=node('rows','');side.append(rows)
for(const [name,...ids] of groups){
 const b=node('rowlink',name,'button');b.type='button';rows.append(b)
 const sections=ids.map(i=>S[i]);sections.forEach((s,k)=>{seen.add(ids[k]);s.id||='ed-panel-'+ids[k];s.classList.add('exp')})
 function set(on){for(let s of sections)s.classList.toggle('ed-off',!on);b.setAttribute('aria-expanded',on);if(on)requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')))}
 b.setAttribute('aria-controls',sections.map(s=>s.id).join(' '));b.onclick=()=>{let on=b.getAttribute('aria-expanded')!=='true';set(on);if(on)go(sections[0])}
 const end=node('return-ed',name+'を閉じる　−','button');end.type='button';sections.at(-1).append(end);end.onclick=()=>{set(false);b.focus({preventScroll:true});go(wrap)}
 sections.forEach(s=>registry.set(s,()=>set(true)));set(false)
}}
return wrap
}
function options(parent,list){
let bar=node('picks',''),ans=node('answer','','p');ans.setAttribute('aria-live','polite')
parent.append(bar,ans)
list.forEach(([name,copy],i)=>{const b=node('',name,'button');bar.append(b);b.onclick=()=>{for(let t of bar.children)t.setAttribute('aria-pressed',t===b);ans.innerHTML=copy};if(!i)b.click()})
}
function slides(parent,items,follow=false){
const seq=node('seq',''),nav=node('stage','<span></span><button aria-label="前へ">←</button><button aria-label="次へ">→</button>');parent.append(seq,nav)
items.forEach(([h,t],i)=>seq.append(node('','<small>0'+(i+1)+' / 0'+items.length+'</small><strong>'+h+'</strong><p>'+t+'</p>')))
let cur=0,manual=false
const buttons=nav.querySelectorAll('button')
function update(){cur=Math.max(0,Math.min(items.length-1,Math.round(seq.scrollLeft/(seq.children[0].offsetWidth+12))));nav.firstChild.textContent=(cur+1)+' / '+items.length;buttons[0].disabled=!cur;buttons[1].disabled=cur===items.length-1}
function jump(i){seq.scrollTo({left:(seq.children[0].offsetWidth+12)*i,behavior:red.matches?'instant':'smooth'})}
buttons.forEach((el,i)=>el.onclick=()=>{manual=true;jump(cur+(i?1:-1))});seq.onscroll=update;seq.onpointerdown=()=>manual=true;update()
if(follow&&!red.matches){let last=0;addEventListener('scroll',()=>{if(manual)return;const y=seq.getBoundingClientRect().top,k=Math.max(0,Math.min(items.length-1,Math.floor((.8-y/innerHeight)*items.length/.65)));if(last!==k){last=k;jump(k)}},{passive:true})}
}
if(p){
const r=chapter(1,'01','配布報告','一棟ごとに、<br>何枚届いたか。','日報で枚数を、タイムラインマップで入力地点を確認できます。',[['配布前の設計',1],['配布後の確認方法',2],['自社アプリの画面',3]],'<div class="doc sheet"></div>',true)
const deck=r.querySelector('.sheet')
const sheets=[
'<small>01　日報</small><strong>棟名と枚数を照らす</strong><p>棟名　　　　枚数　　　投函入力時刻<br>Ａ棟　　　　32枚　　　13:15<br>Ｂ棟　　　　48枚　　　13:32</p><p class="stamp">時刻はアプリに入力した時点のものです。</p>',
'<small>02　タイムラインマップ</small><button type="button" class="mapzoom" aria-haspopup="dialog"><img src="/app-screen-posting-map.png" width="1206" height="2452" alt="HQPアプリの投函マップ。赤いピンが投函入力地点です。"><span>画面を拡大する ↗</span></button><p class="stamp">配達員が投函を入力した時点の位置を表示します。</p>']
const zoom=node('hqp-enlarge','<button type="button" autofocus>閉じる ×</button><img src="/app-screen-posting-map.png" alt="HQPアプリの投函マップ">','dialog')
zoom.setAttribute('aria-label','タイムラインマップ')
document.body.append(zoom)
zoom.onclick=e=>{if(e.target===zoom||e.target.closest('button'))zoom.close()}
deck.addEventListener('click',e=>{if(e.target.closest('.mapzoom'))zoom.showModal()})
let i=0,start;function flip(){deck.innerHTML=sheets[i];const b=node('rowlink',i?'日報に戻る':'地図に切り替える','button');b.style.setProperty('font-size','14px');deck.append(b);b.onclick=()=>{i=1-i;flip();deck.lastChild.focus({preventScroll:true})}}
flip();deck.ontouchstart=e=>start=e.touches[0].clientX;deck.ontouchend=e=>{if(Math.abs(e.changedTouches[0].clientX-start)>45){i=1-i;flip()}}
const calc=chapter(4,'02','配布料金','届けたい住まいを<br>選んで概算。','通常配布は1,000枚から。戸建ては対象外です。',[['マンションの個別指定',4],['複数条件で料金を計算',5],['目的別の配布例',6],['配布エリア一覧',7]])
const form=node('doc','<label>対象と枚数<select style="display:block;width:100%;padding:12px;color:white;background:#122537;margin:10px 0"><option value="5">分譲マンション限定</option><option value="7">賃貸を含む集合住宅</option></select></label><label>配布枚数<input type="number" inputmode="numeric" min="1000" step="1" value="1000" style="background:#122537;color:white;padding:12px;width:100%;margin:8px 0"></label><strong aria-live="polite"></strong><small>税込・通常配布の目安</small>')
calc.querySelector('.lineup>div').append(form);form.oninput=()=>{let v=+form.querySelector('input').value;form.querySelector('strong').textContent=Number.isSafeInteger(v*7)&&Number.isInteger(v)&&v>=1000?(v*form.querySelector('select').value).toLocaleString()+' 円':'1,000以上の整数を入力'};form.oninput()
chapter(8,'03','ご依頼の流れ','配る前に、<br>決めること。','地域、部数、時期。決まっていることからご相談ください。',[['配布管理の考え方',8],['相談から報告まで',9]],'',true)
chapter(10,'04','自社の取り組み','配る人のために、<br>アプリをつくる。','配布の現場で使う地図と、報告に使う日報。HQPが自社で運営するアプリでご覧いただけます。',[['活動レポート',10],['代表・内堀瑚白について',11],['HP制作の専用ページ',12]],'<a class="rowlink" href="/hqp-app.html#screens">アプリの実際の画面を見る</a>')
chapter(13,'05','ご相談の前に','よくあるご質問','対応地域や配布条件を確認できます。',[['配布についての質問',13],['チラシからHPへの導線',14]])
}else if(a){
chapter(1,'01','自社開発・運営','一棟の入力から、<br>日報まで。','地図で建物を選び、投函枚数を入力。報告する人は、その記録を日報から確認できます。',[['実際の画面を操作する',1],['配布管理の課題',2],['地図とルートの機能',3]],'<p class="stamp">機能を選ぶか、左右にスワイプして比較できます。</p>',true)
const flow=chapter(4,'02','現場の流れ','今日の仕事を、<br>順にたどる。','配布前の準備から、報告を受け取るまで。',[['入力した情報の流れ',4],['業種ごとの使い方',5],['操作の全6ステップ',6]])
slides(flow.querySelector('.lineup>div'),[['配布前','対象の建物を選び、ルートを作成。'],['配布中','建物ごとに投函枚数を入力。'],['配布後','日報とタイムラインを確認。']],true)
let plans=chapter(7,'03','プラン選び','誰と使いますか。','新規利用の受付は現在休止中です。',[['無料で使える機能',7],['会社で使える機能',8],['権限の違い',9],['プランを比較',10]])
options(plans.querySelector('.lineup>div'),[['ひとり','LIGHT　管理者1人での運用'],['少人数','STARTER　最大5人を想定'],['複数チーム','STANDARD　最大20人を想定<br>PRO　最大100人を想定']])
chapter(11,'04','機能とサポート','使う前の確認。','気になる機能を選んで詳細を確認できます。',[['すべての機能',11],['よくある質問',12],['無料体験と更新条件',13]])
}else{
chapter(1,'01','自主制作　／　架空の宿「水葉」','泊まる前の、<br>静けさまで。','写真の中の余白に言葉を置きました。スマホと横長の画面で、景色の切り取り方を比べられます。',[['画面サイズを切り替えて見る',1]],'<a href="#design-demo" class="ed-demo"><img src="/brand/upgrade/suiha-estate.webp" alt="水葉のデザインデモを見る" style="width:100%;aspect-ratio:1.85;object-fit:cover"></a><p class="stamp">生成素材を使った自主制作です。受託実績には含みません。</p>',true)
chapter(2,'02','制作実績　／　自社サイト','自分たちが、<br>使い続けるもの。','ここで紹介する2件は、HQPが運営する自社サービスのページです。',[],'<div class="work"><a href="/"><img src="/upgrade-assets/posting-wide.webp" alt="">ポスティング ↗<p>配布対象を選んで、その場で概算。</p></a><a href="/hqp-app.html"><img src="/upgrade-assets/app-wide.webp" alt="">HQPアプリ ↗<p>実際の画面をめくって使い方を確認。</p></a></div>')
const plan=chapter(2,'03','制作内容','どんなページを<br>作りたいですか。','訪れた人が次にしたいことから、掲載順を決めます。',[['素材提出と確認の専用ページ',2],['制作に含まれる内容',3],['掲載できる項目',4],['こんな方に向いています',5]])
options(plan.querySelector('.lineup>div'),[['お店','メニューと料金から予約先へ。'],['教室','対象学年と時間から体験申込みへ。'],['事業紹介','対応範囲を見て相談窓口へ。']])
const flow=chapter(6,'04','制作の流れ','初稿を見て、<br>一緒に整える。','素材の提出や修正内容の確認は、お客様専用ページで進めます。',[['全7工程の詳細',6]],'',true)
slides(flow.querySelector('.lineup>div'),[['ご相談','ページの目的と掲載内容を伺います。'],['専用ページ','確認用のページをご案内します。'],['素材提出','前金のお支払いと写真・ロゴの提出。'],['制作','構成とデザインを決め、スマホ表示を調整。'],['初稿確認','試作を操作しながら修正点を確認。'],['最終確認','承認後に残金をお支払い。'],['公開','入金確認後、公開設定を行います。']],true)
chapter(7,'05','通常制作費　／　税込','88,000円','前金44,000円、最終承認後に44,000円。初稿後の無料修正は5回まで。公開後の管理条件もご確認ください。',[['料金の内訳',7],['公開後の維持費・管理費',8],['修正と管理の条件',9],['よくある質問',10]])
}
function reveal(hash,scroll){if(!hash)return;const t=document.getElementById(hash.slice(1));if(!t)return;const open=registry.get(t.closest('section.exp'));if(open){open();if(scroll)requestAnimationFrame(()=>go(t))}}
document.addEventListener('click',e=>{const h=e.target.closest('a[href]')?.getAttribute('href');if(h?.startsWith('#'))reveal(h,false)},true)
addEventListener('hashchange',()=>reveal(location.hash,true));reveal(location.hash,true)
}
function ready(){if(document.documentElement.hasAttribute('data-hqp-opening')){const mo=new MutationObserver(()=>{if(!document.documentElement.hasAttribute('data-hqp-opening')){mo.disconnect();init()}});mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-hqp-opening']})}else init()}
if(document.readyState==='complete')ready();else addEventListener('load',ready)
})();
