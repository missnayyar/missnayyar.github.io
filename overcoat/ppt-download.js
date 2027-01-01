(() => {
 const buttons=[...document.querySelectorAll('.ppt-download')], statuses=[...document.querySelectorAll('.ppt-status')];
 let busy=false;const say=x=>statuses.forEach(el=>el.textContent=x);
 const parts=['ppt-part-00.bin','ppt-part-01.bin','ppt-part-02.bin'];
 async function download(){
  if(busy)return;busy=true;buttons.forEach(b=>b.disabled=true);say('اصل پاورپوائنٹ تیار ہو رہی ہے؛ براہِ کرم انتظار کیجئے…');
  try{const buffers=await Promise.all(parts.map(async p=>{const r=await fetch('media/'+p);if(!r.ok)throw Error('Download failed');return r.arrayBuffer()}));
   if(buffers.reduce((sum,b)=>sum+b.byteLength,0)!==19325206)throw Error('Unexpected file size');
   const blob=new Blob(buffers,{type:'application/vnd.openxmlformats-officedocument.presentationml.presentation'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='Overcoat_Illustrated_Interactive_Final.pptx';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);say('اصل PPT ڈاؤن لوڈ ہوگئی۔');
  }catch{say('ڈاؤن لوڈ مکمل نہیں ہوسکا۔ براہِ کرم دوبارہ کوشش کیجئے۔');}
  finally{busy=false;buttons.forEach(b=>b.disabled=false);}
 }
 buttons.forEach(b=>b.addEventListener('click',download));
})();
