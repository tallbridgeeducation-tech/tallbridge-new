(() => {
  const languages = ['en', 'zh-CN', 'ar', 'es', 'de', 'fr'];
  const url = new URL(location.href);
  const storageKey = 'tall-bridge-language';
  const requested = url.searchParams.get('lang');
  let stored;
  try { stored = localStorage.getItem(storageKey); } catch {}
  const language = languages.includes(requested) ? requested : languages.includes(stored) ? stored : 'en';
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  if (languages.includes(requested)) {
    try { localStorage.setItem(storageKey, language); } catch {}
  }

  document.querySelectorAll('[data-language]').forEach((select) => {
    select.value = language;
    select.addEventListener('change', () => {
      try { localStorage.setItem(storageKey, select.value); } catch {}
      const next = new URL(location.href);
      next.searchParams.set('lang', select.value);
      location.assign(next);
    });
  });

  if (language === 'en') return;
  const attributes = ['aria-label', 'placeholder', 'alt', 'title'];
  const excluded = 'script, style, [data-language], .lizzy-user, [translate="no"]';

  fetch(`locales/${language}.json`).then((response) => {
    if (!response.ok) throw new Error('Translation unavailable');
    return response.json();
  }).then((dictionary) => {
    const originals = new WeakMap();
    const patterns = Object.entries(dictionary).filter(([key]) => key.includes('[[X]]')).map(([key, value]) => {
      const [start, end] = key.split('[[X]]');
      return { start, end, value };
    });
    const lookup = (value) => {
      const key = value.trim();
      if (!key) return value;
      let translation = Object.hasOwn(dictionary, key) ? dictionary[key] : undefined;
      if (!translation) {
        for (const { start, end, value: template } of patterns) {
          if (key.startsWith(start) && key.endsWith(end) && key.length > start.length + end.length) {
            const part = key.slice(start.length, key.length - end.length);
            translation = template.replace('[[X]]', part);
            break;
          }
        }
      }
      return translation ? value.replace(key, () => translation) : value;
    };
    function update(node, name, value, write) {
      const previous = originals.get(node);
      if (previous?.[name] === value) return;
      const translation = lookup(value);
      if (translation === value) return;
      originals.set(node, { ...previous, [name]: translation });
      write(translation);
    }
    function translate(root) {
      if (root.nodeType === Node.TEXT_NODE) {
        if (!root.parentElement?.closest(excluded)) update(root, 'text', root.data, (value) => { root.data = value; });
        return;
      }
      if (root.nodeType !== Node.ELEMENT_NODE || root.closest(excluded)) return;
      for (const attr of attributes) {
        const original = root.getAttribute(attr);
        if (original) update(root, attr, original, (value) => root.setAttribute(attr, value));
      }
      for (const child of root.childNodes) translate(child);
    }
    translate(document.body);
    translate(document.querySelector('title'));
    const observer = new MutationObserver((changes) => {
      for (const change of changes) {
        if (change.type === 'childList') {
          for (const node of change.addedNodes) translate(node);
        } else translate(change.target);
      }
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: attributes });
    observer.observe(document.querySelector('title'), { childList: true, characterData: true, subtree: true });
  }).catch(() => {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
    document.querySelectorAll('[data-language]').forEach((select) => { select.value = 'en'; });
  });
})();
