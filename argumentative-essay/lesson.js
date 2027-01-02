'use strict';
const $=id=>document.getElementById(id);
const prefix='missnayyar-essay-v1:';
const storage={get(k){try{return localStorage.getItem(prefix+k)}catch{return null}},set(k,v){try{localStorage.setItem(prefix+k,v)}catch{}},remove(k){try{localStorage.removeItem(prefix+k)}catch{}}};
const countWords=s=>(s.match(/[\p{L}\p{N}\p{M}]+(?:[\u200c\u200d][\p{L}\p{N}\p{M}]+)*/gu)||[]).length;
const fields=[...document.querySelectorAll('[data-save]')];
for(const el of fields){const saved=storage.get(el.id);if(saved!==null){if(el.type==='checkbox')el.checked=saved==='true';else el.value=saved;}el.addEventListener('input',()=>{storage.set(el.id,el.type==='checkbox'?String(el.checked):el.value);updateLab()});}
function updateLab(){
 $('custom-wrap').hidden=$('topic').value!=='custom';
 const words=['p1','p2','p3'].reduce((n,id)=>n+countWords($(id).value),0);
 const [min,max]=$('level').value==='exam'?[300,400]:[220,280];
 $('wordcount').textContent=words+' الفاظ';
 $('wordhint').textContent=words<min?'ہدف '+min+'–'+max+' · '+(min-words)+' الفاظ مزید':words>max?'ہدف '+min+'–'+max+' · '+(words-max)+' الفاظ زیادہ':'لفظی ہدف کے اندر · اب معیار جانچئے';
}
updateLab();
const modelCount=countWords($('model-text').innerText);$('model-count').textContent='نمونے کی لفظی گنتی: '+modelCount+' (تقریباً)';
const completed=[...document.querySelectorAll('[data-complete]')];
function showProgress(){let n=0;for(const b of completed){const done=storage.get(b.dataset.complete)==='yes';b.setAttribute('aria-pressed',String(done));b.textContent=done?'✓ یونٹ مکمل — واپس نشان ہٹائیے':'یونٹ مکمل کیجئے';if(done)n++;}$('progress').value=n;$('progress-label').textContent=n+' / 4';}
completed.forEach(b=>b.addEventListener('click',()=>{storage.set(b.dataset.complete,storage.get(b.dataset.complete)==='yes'?'no':'yes');showProgress()}));showProgress();
$('build-argument').onclick=()=>{const result=$('argument-result');const values=['point','explain','impact','link'].map(id=>$(id).value.trim());result.hidden=false;result.textContent=values.every(Boolean)?values.join(' '):'پہلے چاروں خانے مکمل کیجئے۔ پھر ایک مربوط دلیل پڑھ کر اس کا ربط جانچئے۔'};
function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
$('download-draft').onclick=()=>{const topic=$('topic').value==='custom'?$('custom-topic').value:$('topic').selectedOptions[0].textContent;const text=['مضمونِ دلیل — مس نیر','عنوان: '+topic,'مؤقف: '+$('stance').value,'',$('p1').value,'',$('p2').value,'',$('p3').value,'','منصوبہ: '+$('plan').value].join('\n');download(new Blob(['\uFEFF',text],{type:'text/plain;charset=utf-8'}),'Mazmoon-e-Daleel-Draft.txt')};
$('clear-draft').onclick=()=>{if(!confirm('کیا آپ صرف تحریری ورک اسپیس کے خانے خالی کرنا چاہتے ہیں؟'))return;for(const el of $('workspace').querySelectorAll('[data-save]')){if(el.type==='checkbox')el.checked=false;else if(el.tagName==='SELECT')el.selectedIndex=0;else el.value='';storage.remove(el.id)}updateLab()};
const quiz=[
['بیان «گھر کا کام تخلیقی صلاحیت محدود کرتا ہے» میں دعویٰ کیا ہے؟',['گھر کا کام موجود ہے','گھر کا کام تخلیقی صلاحیت محدود کرتا ہے','طلبہ اسکول جاتے ہیں'],1,'دعویٰ وہ بات ہے جسے ثابت یا رد کیا جائے۔'],
['سمت کا انتخاب کس بنیاد پر ہونا چاہیے؟',['ذاتی پسند','دلائل کی تعداد صرف','مختلف، متعلقہ اور قابلِ وضاحت دلائل کی قوت'],2,'قوت اور تنوع کو تعداد پر ترجیح دیجئے۔'],
['مضمونِ دلیل کا آغاز کیسے کیجئے؟',['طویل عمومی تعارف سے','بیان یا اس کی واضح مخالف صورت سے','قاری سے سوالات کی قطار سے'],1,'براہِ راست منتخب سمت واضح ہوتی ہے۔'],
['Argumentative Writing میں بنیادی مقصد کیا ہے؟',['ایک مؤقف کو مدلل طور پر ثابت کرنا','دونوں پہلو بلا فیصلہ برابر بیان کرنا','صرف مثالوں کی فہرست دینا'],0,'دونوں طرف سوچنے کے بعد ایک سمت اختیار کی جاتی ہے۔'],
['نکتے کے بعد Explain کیا کرتا ہے؟',['عنوان دہراتا ہے','نئی بحث شروع کرتا ہے','کیوں اور کیسے واضح کرتا ہے'],2,'وضاحت نکتے کے پس پردہ سبب اور طریقہ سامنے لاتی ہے۔'],
['مثال یا اثر کا مقصد کیا ہے؟',['محض الفاظ بڑھانا','دلیل کو عملی اور قابلِ فہم بنانا','فرضی اعداد شامل کرنا'],1,'مثال یا اثر وضاحت کو ٹھوس بناتا ہے۔'],
['کس جملے میں حقیقی وضاحت ہے؟',['موبائل وقت ضائع کرتا ہے کیونکہ وقت ضائع ہوتا ہے۔','بار بار اطلاعات کام کا تسلسل توڑتی ہیں اور دوبارہ توجہ قائم کرنے میں وقت صرف ہوتا ہے۔','وقت بہت زیادہ ضائع ہوتا ہے۔'],1,'دوسرا جملہ وجہ اور نتیجہ دونوں واضح کرتا ہے۔'],
['معروضی طرز کا بہتر جملہ کون سا ہے؟',['میرے خیال میں یہ درست ہے۔','آپ دیکھ سکتے ہیں۔','اس مثال سے واضح ہوتا ہے کہ…'],2,'تیسرا جملہ شخصی ضمیر کے بجائے دلیل پر توجہ رکھتا ہے۔'],
['مخالف دلیل کہاں آتی ہے، مس نیر کے سانچے میں؟',['دوسرے پیراگراف کے آغاز میں','اختتام کے بعد','عنوان کے بغیر الگ'],0,'دوسرے پیراگراف میں مخالف مؤقف کے بعد مدلل رد۔'],
['مخالف مؤقف کیسے پیش کیجئے؟',['کمزور بنا کر','جس قدر ممکن ہو سخت طنز سے','منصفانہ انداز میں اس کا مضبوط پہلو'],2,'حقیقی مضبوط مخالف دلیل کا رد زیادہ مؤثر ہے۔'],
['ہنگامی رابطے کے لیے اسکول کے دفتر کا حوالہ کون سا طریقۂ رد ہے؟',['دلیل کو دہرانا','بہتر عملی متبادل دینا','مخالف کو غلط نام دینا'],1,'رابطے کی جائز ضرورت تسلیم کر کے متبادل پیش کیا گیا۔'],
['مدلل رد کے بعد کیا شامل کیجئے؟',['دو یا تین نئی حمایتی دلیلیں','پہلے پیراگراف کی تکرار','موضوع سے باہر ذاتی کہانی'],0,'نئے دلائل منتخب مؤقف کو مزید مضبوط کرتے ہیں۔'],
['تین پیراگراف کی تربیتی ساخت میں مجموعی کتنے الگ دلائل؟',['صرف دو','چھ یا سات','دس لازمی'],1,'اصل تدریسی PPT کا ہدف چھ یا سات مستقل دلائل ہے۔'],
['اختتام میں کیا نہیں ہونا چاہیے؟',['حاصلِ بحث','مؤقف','نئی دلیل'],2,'اختتام موجودہ دلائل کو سمیٹتا ہے۔'],
['جماعت ہشتم Foundation کا لفظی ہدف؟',['220–280','300–400','100–150'],0,'220–280 آغاز ہے؛ Cambridge 3247 کی امتحانی تحریر 300–400 الفاظ ہے۔'],
['اصل PPT کی تدریسی جانچ کے 25 نمبر کیسے تقسیم ہیں؟',['5+5+15','مواد 10، ساخت 5، زبان 10','تمام 25 زبان کے'],1,'تقاضائے سوال و مواد، ساخت اور زبان تین الگ پہلو ہیں۔']
];
quiz.forEach(([q,opts,correct,why],i)=>{const box=document.createElement('fieldset');box.className='question';const lg=document.createElement('legend');lg.textContent=(i+1)+'۔ '+q;box.append(lg);opts.forEach((opt,j)=>{const label=document.createElement('label'),input=document.createElement('input');input.type='radio';input.name='q'+i;input.value=j;label.append(input,document.createTextNode(opt));box.append(label)});const fb=document.createElement('p');fb.className='feedback';fb.id='fb'+i;fb.hidden=true;box.append(fb);$('questions').append(box)});
$('quiz-form').addEventListener('submit',e=>{e.preventDefault();let n=0,answered=0;quiz.forEach(([q,opts,correct,why],i)=>{const choice=document.querySelector('input[name="q'+i+'"]:checked');const ok=!!choice&&Number(choice.value)===correct;if(choice)answered++;if(ok)n++;const fb=$('fb'+i);fb.hidden=false;fb.classList.toggle('wrong',!ok);fb.textContent=(ok?'✓ درست۔ ':choice?'درست جواب: ':'ابھی جواب نہیں دیا۔ درست جواب: ')+(ok?'':opts[correct]+' — ')+why});$('quiz-result').hidden=false;$('quiz-result').textContent=n+' / '+quiz.length+' درست · '+answered+' جوابات دیے۔ غلط یا نامکمل سوالات کی وضاحت پڑھئے۔'});
$('quiz-form').addEventListener('reset',()=>{document.querySelectorAll('.feedback').forEach(el=>el.hidden=true);$('quiz-result').hidden=true});
$('print-sheet').onclick=()=>window.print();
$('ppt').onclick=async()=>{const button=$('ppt'),status=$('ppt-status');button.disabled=true;status.textContent='اصل PPT تیار ہو رہی ہے…';try{const parts=await Promise.all([1,2,3,4].map(async i=>{const r=await fetch('materials/part-0'+i+'.bin');if(!r.ok)throw Error('download failed');return r.arrayBuffer()}));const ppt=new Blob(parts,{type:'application/vnd.openxmlformats-officedocument.presentationml.presentation'});if(ppt.size!==1237147)throw Error('unexpected length');download(ppt,'Mazmoon-e-Daleel-Miss-Nayyar.pptx');status.textContent='اصل PPT ڈاؤن لوڈ کے لیے تیار ہے۔'}catch(e){status.textContent='PPT حاصل نہ ہو سکی۔ انٹرنیٹ دیکھ کر دوبارہ کوشش کیجئے۔'}finally{button.disabled=false}};
