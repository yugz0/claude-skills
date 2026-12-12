// Style readings of a page, to pass as is to the browser's javascript_tool.
// Returns an object: typography, colours, radii, shadows, transitions, animations,
// section geometry, :root variables, loaded fonts, breakpoints, keyframes.
(() => {
  const bump = (map, key) => map.set(key, (map.get(key) || 0) + 1);
  const top = (map, n = 25) =>
    [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([value, count]) => ({ value, count }));

  const typo = new Map(), textColors = new Map(), backgrounds = new Map();
  const radii = new Map(), shadows = new Map(), transitions = new Map(), animations = new Map();

  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const cs = getComputedStyle(el);
    const hasOwnText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (hasOwnText) {
      bump(typo, [cs.fontFamily.split(',')[0].trim(), cs.fontSize, cs.fontWeight, cs.lineHeight, cs.letterSpacing].join(' | '));
      bump(textColors, cs.color);
    }
    if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)') bump(backgrounds, cs.backgroundColor);
    if (cs.borderRadius !== '0px') bump(radii, cs.borderRadius);
    if (cs.boxShadow !== 'none') bump(shadows, cs.boxShadow);
    if (cs.transitionDuration !== '0s') {
      bump(transitions, [cs.transitionProperty, cs.transitionDuration, cs.transitionTimingFunction, cs.transitionDelay].join(' | '));
    }
    if (cs.animationName !== 'none') {
      bump(animations, [cs.animationName, cs.animationDuration, cs.animationTimingFunction, cs.animationIterationCount].join(' | '));
    }
  }

  // Sections: go down while there is a single child (wrapper), then list the blocks.
  // Go into the single wrapper, then into the child that holds most of the page
  // (common case: one giant div holding hero and sections), until a real list of blocks appears.
  const pageHeight = document.documentElement.scrollHeight;
  let root = document.querySelector('main') || document.body;
  for (let i = 0; i < 6; i++) {
    const kids = [...root.children].filter((c) => c.getBoundingClientRect().height > 0);
    if (kids.length === 1) { root = kids[0]; continue; }
    const biggest = kids.sort((a, b) => b.getBoundingClientRect().height - a.getBoundingClientRect().height)[0];
    if (kids.length < 6 && biggest && biggest.children.length > 1 && biggest.getBoundingClientRect().height > pageHeight * 0.6) { root = biggest; continue; }
    break;
  }
  const sections = [...root.children].slice(0, 40).map((el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const heading = el.querySelector('h1, h2, h3');
    return {
      tag: el.tagName.toLowerCase(),
      id: el.id || undefined,
      class: (el.className && el.className.toString().slice(0, 80)) || undefined,
      top: Math.round(r.top + window.scrollY),
      height: Math.round(r.height),
      width: Math.round(r.width),
      padding: cs.padding,
      margin: cs.margin,
      background: cs.backgroundColor,
      display: cs.display,
      gap: cs.gap,
      maxWidth: cs.maxWidth,
      heading: heading ? heading.textContent.trim().slice(0, 80) : undefined,
    };
  });

  // Style sheets: :root variables, breakpoints, keyframes (cross-origin sheets are counted).
  const cssVars = {}, breakpoints = new Set(), keyframes = new Set();
  let blockedSheets = 0;
  const walk = (rules) => {
    for (const rule of rules) {
      if (rule.type === CSSRule.STYLE_RULE && /^(:root|html|:host)$/.test(rule.selectorText)) {
        for (const name of rule.style) if (name.startsWith('--')) cssVars[name] = rule.style.getPropertyValue(name).trim();
      } else if (rule.type === CSSRule.MEDIA_RULE) {
        const found = rule.conditionText.match(/(min|max)-width:\s*[\d.]+(px|em|rem)/g);
        if (found) found.forEach((f) => breakpoints.add(f.replace(/\s+/g, '')));
        walk(rule.cssRules);
      } else if (rule.type === CSSRule.KEYFRAMES_RULE) {
        keyframes.add(rule.name);
      } else if (rule.cssRules) {
        walk(rule.cssRules);
      }
    }
  };
  for (const sheet of document.styleSheets) {
    try { walk(sheet.cssRules); } catch (e) { blockedSheets++; }
  }

  const fonts = [...document.fonts].map((f) => ({ family: f.family, weight: f.weight, style: f.style, status: f.status }));
  const cssVarNames = Object.keys(cssVars);

  return {
    // A width of 0 means the browser pane is hidden: every measurement is wrong, show it and run again.
    viewport: { width: window.innerWidth, height: window.innerHeight, pageHeight, warning: window.innerWidth === 0 ? 'VIEWPORT 0: browser pane hidden, measurements are invalid' : undefined },
    typography: top(typo, 30),
    textColors: top(textColors),
    backgrounds: top(backgrounds),
    radii: top(radii, 12),
    shadows: top(shadows, 12),
    transitions: top(transitions, 15),
    animations: top(animations, 15),
    sections,
    fonts,
    breakpoints: [...breakpoints].sort(),
    keyframes: [...keyframes],
    cssVariables: cssVarNames.length > 120 ? { note: cssVarNames.length + ' variables, first 120 shown', ...Object.fromEntries(cssVarNames.slice(0, 120).map((k) => [k, cssVars[k]])) } : cssVars,
    blockedSheets,
  };
})()
