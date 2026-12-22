const form = document.querySelector('.filters');
if (form) {
  const search = form.elements.q;
  const initialQuery = new URLSearchParams(location.search).get('q');
  if (initialQuery && !search.value) search.value = initialQuery;
  const year = form.elements.year;
  const entries = [...document.querySelectorAll('.archive-entry')];
  const groups = [...document.querySelectorAll('.year-group')];
  const count = document.querySelector('#results-count');
  const empty = document.querySelector('#no-results');
  const initialYear = new URLSearchParams(location.search).get('year');
  if ([...year.options].some(o => o.value === initialYear)) year.value = initialYear;
  function filter() {
    const query = search.value.trim().toLocaleLowerCase().replace(/\s+/g,'');
    let visible = 0;
    for (const entry of entries) {
      const matches = (!year.value || entry.dataset.year === year.value)
        && (!query || (entry.dataset.year + ' ' + entry.textContent).toLocaleLowerCase().replace(/\s+/g,'').includes(query));
      entry.hidden = !matches;
      if (matches) visible++;
    }
    groups.forEach(group => { group.hidden = !group.querySelector('.archive-entry:not([hidden])'); });
    count.textContent = '共 ' + visible + ' 篇';
    empty.hidden = visible !== 0;
    const next = new URL(location.href);
    for (const field of [search,year]) {
      if (field.value.trim()) next.searchParams.set(field.name, field.value.trim());
      else next.searchParams.delete(field.name);
    }
    if (next.href !== location.href && /^https?:$/.test(next.protocol)) history.replaceState(null, '', next);

  }
  form.addEventListener('submit', e => { e.preventDefault(); filter(); });
  form.addEventListener('input', filter);
  form.addEventListener('change', filter);
  document.querySelector('#reset-search').addEventListener('click', () => {
    form.reset(); filter(); search.focus();
  });
  form.hidden = false;
  filter();
}
