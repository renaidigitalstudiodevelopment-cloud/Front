/* Pembersih HTML yang dipakai setiap kali markup tersimpan dimuat. */
window.renaiSafe = function (html) {
  const t = document.createElement('template');
  t.innerHTML = String(html == null ? '' : html);
  t.content.querySelectorAll('script,iframe,object,embed,base,meta,link,form,style,foreignObject,animate,set').forEach(n => n.remove());
  t.content.querySelectorAll('*').forEach(n => [...n.attributes].forEach(a => {
    const k = a.name.toLowerCase(), v = a.value.replace(/[\u0000-\u0020]+/g, '').toLowerCase();
    if (k.startsWith('on') || k === 'srcdoc' || k === 'formaction' || /^(javascript|vbscript|data:text\/html)/.test(v)) n.removeAttribute(a.name);
  }));
  return t.innerHTML;
};
