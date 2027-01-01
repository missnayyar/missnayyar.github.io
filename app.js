const cards = document.getElementById('cards'), count=document.getElementById('count'), empty=document.getElementById('empty'), search=document.getElementById('search');
let filter='all', selected=null;
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const educatorNote='یہ مواد ایک استاد کی حیثیت سے ساتھی اساتذہ اور طلبہ کی معاونت و رہنمائی کے لیے پیش کی جانے والی ایک کوشش ہے۔ اگر اساتذہ کرام کسی بھی پہلو میں بہتری یا اصلاح کی گنجائش محسوس کریں تو براہِ کرم ضرور آگاہ فرمائیں۔';
const educatorMarkup='<aside class="educator-note" lang="ur" dir="rtl" aria-label="تدریسی مواد کے بارے میں"><h3>ایک استاد کی جانب سے</h3><p>یہ مواد ایک استاد کی حیثیت سے ساتھی اساتذہ اور طلبہ کی معاونت و رہنمائی کے لیے پیش کی جانے والی ایک کوشش ہے۔ اگر اساتذہ کرام کسی بھی پہلو میں بہتری یا اصلاح کی گنجائش محسوس کریں تو براہِ کرم ضرور آگاہ فرمائیں۔</p><p class="educator-signature">مس نیر</p></aside>';
const resourceText=r=>r.title+'\n'+r.code+' • '+r.type+'\n\n'+r.sections.map(s=>s.heading+'\n'+(s.paragraph||'')+(s.items?'\n'+s.items.map((v,i)=>(i+1)+'. '+v).join('\n'):'')).join('\n\n')+'\n\nNayyar Sultana — Literature, Learning & Legacy\nOriginal starter practice material.\n\n'+educatorNote+'\n— مس نیر';
const searchTokens=s=>String(s).toLowerCase().normalize('NFKC').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(/\s+/u).filter(Boolean);
const matchesSearch=(query,haystack)=>{const terms=searchTokens(query), text=searchTokens(haystack).join(' ');return terms.every(t=>text.includes(t));};
const commonLessonTerms='cambridge caie o level olevel urdu 3247 literature notes summary explanation analysis literary devices themes symbolism fanni mahasin fikri mahasin peile peeil peei exam past paper practice questions answers worksheet mcq ppt powerpoint presentation teacher student miss nayyar nayyar sultana مس نیر فکر فن فنی محاسن فکری محاسن خلاصہ تشریح سوالات مشق';
const hopeTerms='امید کی خوشی umid umeed ummeed ummid ki khushi sir syed sir sayed sir sayyid ahmad ahmed khan سر سید احمد خان '+commonLessonTerms;
const coatTerms='اوور کوٹ اوورکوٹ overcoat over coat ghulam gulam abbas غلام عباس irony plot character short story symbolism افسانہ علامت نگاری '+commonLessonTerms;
function render(){
 const term=search.value.trim();
 const results=RESOURCES.filter(r=>(filter==='all'||r.category===filter)&&matchesSearch(term,[r.title,r.urdu,r.description,r.type,r.code,r.category].join(' ')));
 cards.innerHTML=results.map(r=>'<article class="resource"><div class="thumb theme-'+RESOURCES.indexOf(r)+'"><span class="thumb-meta">'+escapeHTML(r.category)+'</span><span class="thumb-urdu urdu" lang="ur" dir="rtl">'+escapeHTML(r.urdu)+'</span></div><div class="resource-info"><span class="badge">'+escapeHTML(r.code)+'</span><h3>'+escapeHTML(r.title)+'</h3><p>'+escapeHTML(r.description)+'</p><button data-id="'+r.id+'">Open resource</button></div></article>').join('');
 const featured=document.getElementById('featured-olevel');
 const lessonMatch=(filter==='all'||filter==='O Level')&&matchesSearch(term,hopeTerms);
 featured.hidden=!lessonMatch;
 const overcoat = document.getElementById('featured-overcoat');
 const overMatch=(filter==='all'||filter==='O Level')&&matchesSearch(term,coatTerms);
 if(overcoat)overcoat.hidden=!overMatch;
 const total=results.length+(lessonMatch?1:0)+(overMatch?1:0);
 count.textContent=total+' resource'+(total===1?'':'s');empty.hidden=total!==0;
}
function selectFilter(value){filter=value;document.querySelectorAll('#filters button').forEach(b=>{b.classList.toggle('active',b.dataset.filter===value);b.setAttribute('aria-pressed',String(b.dataset.filter===value))});render()}
document.querySelector('#filters').addEventListener('click',e=>{const b=e.target.closest('button');if(b)selectFilter(b.dataset.filter)});
search.addEventListener('input',render);
const dialog=document.getElementById('resource-dialog');
cards.addEventListener('click',e=>{const btn=e.target.closest('button[data-id]');if(!btn)return;const r=RESOURCES.find(x=>x.id===btn.dataset.id);if(!r)return;selected=r;document.getElementById('modal-tag').textContent=r.code+' · '+r.type;document.getElementById('modal-title').textContent=r.title;
document.getElementById('modal-body').innerHTML='<div class="resource-text '+(r.language==='ur'?'rtl':'')+'" lang="'+r.language+'" dir="'+(r.language==='ur'?'rtl':'ltr')+'">'+r.sections.map(s=>'<h3>'+escapeHTML(s.heading)+'</h3>'+(s.paragraph?'<p>'+escapeHTML(s.paragraph)+'</p>':'')+(s.items?'<ol>'+s.items.map(i=>'<li>'+escapeHTML(i)+'</li>').join('')+'</ol>':'')).join('')+'<details><summary>'+(r.language==='ur'?'رہنما نکات / کلید':'Teacher notes / suggested answers')+'</summary><p>'+escapeHTML(r.answer)+'</p></details>'+educatorMarkup+'</div>';dialog.showModal()});
document.getElementById('close').onclick=()=>dialog.close();
document.getElementById('print').onclick=()=>window.print();
document.getElementById('download').onclick=()=>{if(!selected)return;const url=URL.createObjectURL(new Blob(['\uFEFF'+resourceText(selected)],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=selected.id+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
document.getElementById('olevel-nav').addEventListener('click',()=>{search.value='';selectFilter('O Level')});
document.getElementById('training-filter').addEventListener('click',()=>{search.value='';selectFilter('Teachers')});
const menu=document.getElementById('menu'),nav=document.getElementById('navlinks');menu.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(isOpen))});nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
selectFilter('all');
