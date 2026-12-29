/** Footer visitor count. Counts once per browser session, and only on the live site. */
(async () => {
  const box = document.querySelector('.visits');
  if (!box) return;
  const START = 1987;  // Carried over from the counter of the earlier homepage.
  const API = 'https://abacus.jasoncameron.dev';
  const KEY = 'jiaming-ai-github-io/visits';
  let counted = location.hostname !== 'jiaming.im';
  try { counted ||= sessionStorage.getItem('visit_counted') === '1'; } catch {}
  try {
    const response = await fetch(`${API}/${counted ? 'get' : 'hit'}/${KEY}`, {cache: 'no-store'});
    if (!response.ok) return;
    const value = Number((await response.json()).value);
    if (!Number.isFinite(value)) return;
    if (!counted) {
      try { sessionStorage.setItem('visit_counted', '1'); } catch {}
    }
    for (const node of box.querySelectorAll('b')) {
      node.textContent = (START + value).toLocaleString('en-US');
    }
    box.hidden = false;
  } catch {}  // The count stays hidden when the service cannot be reached.
})();
