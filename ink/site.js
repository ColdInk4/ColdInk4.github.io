(() => {
  const nav = document.querySelector('#nav');
  const menu = document.querySelector('#menu');
  const language = document.querySelector('#language');
  const theme = document.querySelector('#theme');
  const title = document.title;
  const mobile = matchMedia('(max-width: 690px)');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.querySelector('use').setAttribute('href', open ? '#close' : '#bars');
  };

  function save(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }

  function labels() {
    const zh = root.lang === 'zh';
    // Keep a shared language-specific URL in the same language across pages.
    if (requestedLang === 'zh' || requestedLang === 'en') {
      for (const link of document.querySelectorAll('a[href^="/"]:not([download])')) {
        const target = new URL(link.href);
        target.searchParams.set('lang', root.lang);
        link.setAttribute('href', target.pathname + target.search + target.hash);
      }
    }
    document.title = zh ? document.body.dataset.titleZh : title;
    language.setAttribute('aria-label', zh ? 'Switch to English' : '切换为中文');
    menu.setAttribute('aria-label', zh ? '菜单' : 'Menu');
    nav.setAttribute('aria-label', zh ? '导航' : 'Navigation');
    const dark = root.dataset.theme === 'dark';
    theme.setAttribute('aria-label', zh ?
      (dark ? '切换至浅色模式' : '切换至深色模式') :
      (dark ? 'Switch to light mode' : 'Switch to dark mode'));
  }

  language.addEventListener('click', () => {
    root.lang = root.lang === 'en' ? 'zh' : 'en';
    save('ink-lang', root.lang);
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', root.lang);
      history.replaceState(history.state, '', url);
    }
    labels();
  });
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    save('ink-theme', root.dataset.theme);
    labels();
  });

  menu.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    setMenu(open);
    if (open) nav.querySelector('a').focus({preventScroll:true});
  });
  nav.addEventListener('click', () => setMenu(false));
  mobile.addEventListener('change', () => setMenu(false));
  document.addEventListener('click', event => {
    if (!event.target.closest('.mast')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });

  labels();
})();
