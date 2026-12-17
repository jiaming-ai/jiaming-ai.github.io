/** Controls shared by the two static editions of the personal pages. */
(() => {
  const root = document.documentElement;
  const chinese = root.dataset.siteLang === 'zh';
  for (const link of document.querySelectorAll('[data-language]')) {
    link.addEventListener('click', () => {
      link.hash = location.hash;
      try { localStorage.setItem('lang', link.dataset.language); } catch {}
    });
  }

  const theme = document.getElementById('theme');
  function updateTheme() {
    const dark = root.dataset.theme === 'dark';
    theme.textContent = dark ?
        (chinese ? '浅色模式' : 'Light mode') :
        (chinese ? '深色模式' : 'Dark mode');
    document.querySelector('meta[name="theme-color"]').content =
        dark ? '#1d1b18' : '#fcfaf5';
  }
  theme.hidden = false;
  updateTheme();
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
    updateTheme();
  });

  const input = document.getElementById('blog-search');
  if (!input) return;
  const posts = Array.from(document.querySelectorAll('.blog-post-link'));
  const categories = document.querySelectorAll('[data-cat]');
  const empty = document.getElementById('blog-no-results');
  const filter = () => {
    const term = input.value.trim().toLowerCase();
    const category = document.querySelector('[data-cat][aria-pressed="true"]').dataset.cat;
    for (const post of posts) {
      const data = post.dataset;
      const words = [data.titleEn, data.titleZh, data.summaryEn, data.summaryZh,
        data.tags, post.textContent].join(' ').toLowerCase();
      post.hidden = !words.includes(term) ||
          (category !== 'all' && !data.tags.split(',').includes(category));
    }
    empty.hidden = posts.some(post => !post.hidden);
  };
  for (const button of categories) {
    button.addEventListener('click', () => {
      for (const item of categories) {
        item.setAttribute('aria-pressed', String(item === button));
      }
      filter();
    });
  }
  input.addEventListener('input', filter);
  filter();
})();
