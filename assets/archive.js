(() => {
  const form = document.querySelector('#lookup');
  const search = form.elements.q, year = form.elements.year;
  const topics = [...form.querySelectorAll('[data-topic]')];
  const special = [...document.querySelectorAll('[data-family]')];
  const normalize = s => s.toLowerCase().replace(/\s+/g,'');
  const entries = [...document.querySelectorAll('.results article')].map(el=>({
    el, text:normalize(el.textContent + el.dataset.year)
  }));
  const count = document.querySelector('#results-count');
  const empty = document.querySelector('#no-results');
  const pager = document.querySelector('.paginator');
  const prev = document.querySelector('#prev'), next = document.querySelector('#next');
  const limit = 6;
  let topic='', page=1;
  function restore() {
    const query = new URLSearchParams(location.search);
    search.value = (query.get('q') || '').slice(0,70);
    year.value = [...year.options].some(o=>o.value===query.get('year')) ? query.get('year') : '';
    topic = topics.find(el=>el.dataset.topic===query.get('topic'))?.dataset.topic || '';
    page = Math.max(1,parseInt(query.get('page'),10)||1);
    render();
  }
  function render() {
    const q = normalize(search.value);
    const matches = entries.filter(({el,text}) =>
      (!year.value || el.dataset.year === year.value) && (!topic || topic === el.dataset.group) && (!q || text.includes(q)));
    const pages = Math.ceil(matches.length/limit);
    page = Math.min(page, pages||1);
    const visible = new Set(matches.slice((page-1)*limit,page*limit));
    for (const item of entries) item.el.hidden=!visible.has(item);
    topics.forEach(el=>el.setAttribute('aria-pressed',String(topic===el.dataset.topic)));
    special.forEach(el=>{
      const related=el.dataset.family==='sports'?'文体赛事足球队自贸港联赛战绩羽毛球':'公益行动助学走访';
      el.hidden=Boolean(year.value || (topic && el.dataset.family!==topic) || (q && !related.includes(q)));
    });
    document.querySelector('.specials').hidden=special.every(el=>el.hidden);
    empty.hidden=matches.length!==0;
    count.textContent=matches.length+' 篇报道';
    pager.hidden=pages<=1;
    prev.disabled=page===1;
    next.disabled=page>=pages;
    pager.querySelector('span').textContent=page+' / '+(pages||1);
    const url = new URL(location.href);
    for(const [key,value] of Object.entries({topic,q:search.value.trim(),year:year.value,page:page>1?String(page):''})) {
      if(value) url.searchParams.set(key,value);
      else url.searchParams.delete(key);
    }
    // 只替换当前列表地址，返回键不会逐字回放用户输入。
    if(url.href!==location.href && /^https?:$/.test(url.protocol)) {
      try { history.replaceState(history.state,'',url); } catch { /* 受限内嵌浏览器仍可筛选 */ }
    }
  }
  function turn(step) {
    page+=step; render();
    const first=document.querySelector('.results article:not([hidden]) a');
    first?.focus({preventScroll:true});
    document.querySelector('.news-page').scrollIntoView({block:'start'});
  }
  topics.forEach(btn=>btn.addEventListener('click',()=>{
    page=1;topic=btn.dataset.topic;render();
  }));
  search.addEventListener('input',()=>{ page=1;render(); });
  year.addEventListener('change',()=>{ page=1;render(); });
  form.addEventListener('submit',e=>{e.preventDefault();page=1;render();});
  document.querySelector('#reset-search').addEventListener('click',()=>{
    form.reset();topic='';page=1;render();search.focus();
  });
  prev.addEventListener('click',()=>turn(-1));
  next.addEventListener('click',()=>turn(1));
  window.addEventListener('pageshow',e=>{if(e.persisted)restore();});
  form.hidden=false;
  restore();
  if(location.hash==='#lookup')search.focus();
})();
