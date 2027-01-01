// The original PPTX is stored in three binary parts to fit the GitHub upload limit.
// Their bytes are concatenated without modifying the original presentation.
(() => {
  const links = [...document.querySelectorAll('[data-ppt-download]')];
  let busy = false;
  for (const link of links) {
    link.addEventListener('click', async event => {
      event.preventDefault();
      if (busy) return;
      busy = true;
      const status = document.createElement('span');
      status.setAttribute('role', 'status');
      status.style.cssText = 'display:block;font-size:0.8em; margin-top:0.5rem';
      status.textContent = 'پاورپوائنٹ تیار ہو رہی ہے…';
      link.appendChild(status);
      links.forEach(a => a.setAttribute('aria-busy', 'true'));
      try {
        const parts = await Promise.all([1, 2, 3].map(async n => {
          const response = await fetch(`media/ppt-part-0${n}.bin`);
          if (!response.ok) throw new Error('Download failed');
          return response.arrayBuffer();
        }));
        const blob = new Blob(parts, {type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation'});
        if (blob.size !== 22939729) throw new Error('Incorrect file size');
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href=url; a.download='Umid-ki-Khushi-Nayyar-Sultana.pptx';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 60000);
        status.textContent = 'ڈاؤن لوڈ شروع ہو گیا ہے۔';
      } catch (error) {
        status.textContent = 'ڈاؤن لوڈ مکمل نہیں ہو سکا۔ دوبارہ کوشش کیجئے۔';
      } finally {
        busy=false; links.forEach(a => a.removeAttribute('aria-busy'));
        setTimeout(() => status.remove(), 8000);
      }
    });
  }
})();
