const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const toFa = (value: number) => document.documentElement.lang === 'en' ? String(value) : String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);

function init(root: HTMLElement) {
  const list = document.querySelector<HTMLElement>(root.dataset.filter ?? '');
  const count = root.dataset.count ? document.querySelector<HTMLElement>(root.dataset.count) : null;
  if (!list) return;

  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-filter-btn]')];
  const items = [...list.querySelectorAll<HTMLElement>('[data-tags]')];

  const apply = (key: string) => {
    let shown = 0;
    for (const item of items) {
      const tags = (item.dataset.tags ?? '').split(/\s+/);
      const visible = key === 'all' || tags.includes(key);
      item.style.display = visible ? '' : 'none';
      if (visible) {
        item.classList.add('filter-in');
      } else {
        item.classList.remove('filter-in');
      }
      if (visible) shown++;
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filterBtn === key));
    }
    if (count) count.textContent = toFa(shown);
  };

  root.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-filter-btn]');
    if (button?.dataset.filterBtn) apply(button.dataset.filterBtn);
  });

  apply('all');
}

for (const root of document.querySelectorAll<HTMLElement>('[data-filter]')) init(root);
