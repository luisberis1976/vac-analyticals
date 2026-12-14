(() => {
  const key = 'vac-analyticals-language';
  const switcher = document.querySelector('.site-language');
  const alternative = switcher?.querySelector('a[hreflang]');
  if (!alternative) return;

  const current = new URL(location.href);
  function alternativeURL() {
    const target = new URL(alternative.href);
    target.search = location.search;
    target.hash = location.hash;
    return target.href;
  }
  try {
    if (current.pathname.endsWith('/') && localStorage.getItem(key) === 'en') {
      location.replace(alternativeURL());
      return;
    }
  } catch {
    // The language links also work when browser storage is blocked.
  }

  function keepLocation() {
    alternative.href = alternativeURL();
  }
  keepLocation();
  window.addEventListener('hashchange', keepLocation);
  alternative.addEventListener('click', () => {
    keepLocation();
    try {
      localStorage.setItem(key, alternative.hreflang);
    } catch {
      // The href still opens the requested language.
    }
  });
})();
