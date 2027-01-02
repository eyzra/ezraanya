/* Public CMS data. Text is rendered safely; existing HTML remains a no-script fallback. */
(async () => {
  try {
    const response = await fetch('data/site-content.json', {cache:'no-cache'});
    if (!response.ok) return;
    const {reflections:p} = await response.json();
    if (!p || !p.title || !p.month) return;
    const values = {month:p.month,title:p.title,subtitle:p.subtitle,description:p.description,announcement:p.announcement,summary:'One theme, one conversation and a practical pathway forward. '+p.month+': '+p.title+' — '+p.subtitle+'.'};
    for (const el of document.querySelectorAll('[data-reflections]')) {
      const key = el.dataset.reflections;
      if (key==='heading') {
        const em=document.createElement('em'); em.textContent=p.subtitle+'.'; el.replaceChildren(document.createTextNode(p.title+' — '),em);
      } else if (key==='registrationLink') {
        if (typeof p.registrationUrl==='string' && /^https:\/\//i.test(p.registrationUrl)) {el.href=p.registrationUrl;el.textContent='Register now →';}
      } else if (key==='registrationCopy') {
        el.textContent = p.registrationUrl ? 'Register for the upcoming session.' : 'Follow the WhatsApp channel for registration updates.';
      } else if (Object.hasOwn(values,key)) el.textContent=values[key];
    }
  } catch { /* Keep the existing static content available if the data file cannot load. */ }
})();
