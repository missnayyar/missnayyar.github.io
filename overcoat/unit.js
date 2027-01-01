(() => {
 const panels=[...document.querySelectorAll('[data-unit]')], ids=panels.slice(0,9).map(p=>p.dataset.unit), key='missnayyar-overcoat-v1';
 let saved={done:[],notes:{},active:ids[0]}, teacher=false;
 try {const v=JSON.parse(localStorage.getItem(key)||'null');if(v&&Array.isArray(v.done))saved={done:v.done.filter(x=>ids.includes(x)),notes:v.notes||{},active:panels.some(p=>p.dataset.unit===v.active)?v.active:ids[0]};}catch{}
 const persist=()=>{try{localStorage.setItem(key,JSON.stringify(saved))}catch{}};
 function refresh(){document.getElementById('progress').value=saved.done.length;document.getElementById('progress-label').textContent=saved.done.length+' / '+ids.length;document.querySelectorAll('[data-tick]').forEach(el=>el.textContent=saved.done.includes(el.dataset.tick)?'✓':'');document.querySelectorAll('[data-done]').forEach(el=>el.checked=saved.done.includes(el.dataset.done));}
 function show(id,scroll=false){if(!panels.some(p=>p.dataset.unit===id))return;panels.forEach(p=>p.hidden=p.dataset.unit!==id);document.querySelectorAll('[data-show]').forEach(b=>{if(b.classList.contains('lesson-nav')||b.closest('.sideactions')){b.classList.toggle('active',b.dataset.show===id);b.setAttribute('aria-current',b.dataset.show===id?'page':'false')}});saved.active=id;persist();if(scroll)document.getElementById('workspace').scrollIntoView({behavior:'smooth',block:'start'});}
 document.querySelectorAll('[data-show]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.show,true)));
 document.querySelectorAll('[data-note]').forEach(el=>{el.value=saved.notes[el.dataset.note]||'';el.addEventListener('input',()=>{saved.notes[el.dataset.note]=el.value;persist()});});
 document.querySelectorAll('[data-done]').forEach(el=>el.addEventListener('change',()=>{const id=el.dataset.done;saved.done=el.checked?[...new Set([...saved.done,id])]:saved.done.filter(x=>x!==id);persist();refresh()}));
 function mode(v){teacher=v;document.getElementById('student').setAttribute('aria-pressed',String(!v));document.getElementById('teacher').setAttribute('aria-pressed',String(v));document.querySelectorAll('[data-teacher]').forEach(el=>el.hidden=!v);}
 document.getElementById('student').onclick=()=>mode(false);document.getElementById('teacher').onclick=()=>mode(true);document.getElementById('print').onclick=()=>window.print();
 const form=document.getElementById('quiz-form');form.addEventListener('submit',e=>{e.preventDefault();let score=0;for(const field of form.querySelectorAll('fieldset')){const v=field.querySelector('input:checked');const correct=v&&Number(v.value)===Number(field.dataset.correct);if(correct)score++;const f=field.querySelector('.feedback');f.hidden=false;f.classList.toggle('wrong',!correct);f.textContent=(correct?'درست۔ ':'درست جواب: '+field.querySelectorAll('label')[Number(field.dataset.correct)].textContent.trim()+'۔ ')+field.dataset.why;}document.getElementById('quiz-result').textContent='آپ کے درست جوابات: '+score+' / 15';});
 form.addEventListener('reset',()=>{document.querySelectorAll('.feedback').forEach(f=>f.hidden=true);document.getElementById('quiz-result').textContent='';});
 mode(false);refresh();show(saved.active);
})();
