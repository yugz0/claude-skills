// Geometric landmarks of a page, to compare the original and the copy at the same viewport.
// Pass this snippet to javascript_tool in the original's tab, then in the copy's tab,
// and compare line by line (same order, same key). Positions are relative to the document.
(() => {
  const MAX = 90;
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return false;
    const cs = getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0';
  };
  const label = (el) => {
    const text = (el.innerText || el.getAttribute('aria-label') || el.alt || '').replace(/\s+/g, ' ').trim().slice(0, 32);
    return el.tagName.toLowerCase() + ':' + text;
  };
  const selector = 'header, nav, section, footer, h1, h2, h3, button, a[href], input, textarea, select, img, svg, video, canvas, form';
  const seen = new Set();
  const rows = [];
  for (const el of document.querySelectorAll(selector)) {
    if (!visible(el)) continue;
    const r = el.getBoundingClientRect();
    // Skips the noise of small elements inside buttons and links already listed.
    if (el.tagName === 'svg' && el.closest('button, a')) continue;
    const key = label(el) + '@' + Math.round(r.top + scrollY);
    if (seen.has(key)) continue;
    seen.add(key);
    const cs = getComputedStyle(el);
    rows.push([
      label(el),
      Math.round(r.left + scrollX),
      Math.round(r.top + scrollY),
      Math.round(r.width),
      Math.round(r.height),
      cs.fontSize,
      cs.color,
    ].join(' | '));
  }
  rows.sort((a, b) => Number(a.split(' | ')[2]) - Number(b.split(' | ')[2]));
  return {
    viewport: window.innerWidth + 'x' + window.innerHeight,
    pageHeight: document.documentElement.scrollHeight,
    columns: 'label | x | y | w | h | fontSize | color',
    total: rows.length,
    rows: rows.slice(0, MAX),
  };
})()
