document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#lookup');
  const search = form.elements.q, year = form.elements.year;
  const topics = [...form.querySelectorAll('[data-topic]')];
  const sports = Boolean(document.querySelector('#reports.match-log'));
  const lookup=window.hfutAlumniSearch;
  const box=document.querySelector('#matching-services');
  const choices=box?.querySelector('nav');
  const entries = [...document.querySelectorAll(sports?'.score-list li':'.results article')].map(el=>({
    el, path:el.querySelector("a").getAttribute("href").split("?")[0]
  }));
  const count = document.querySelector('#results-count');
  const empty = document.querySelector('#no-results');
  const pager = document.querySelector('.paginator');
  const prev = document.querySelector('#prev'), next = document.querySelector('#next');
  const limit = sports?Math.max(1,entries.length):6;
  const clear=document.querySelector('#clear-filters');
  const offline=location.protocol==='file:';
  // 离线打开不能改写查询串，改用锚点保存同一套筛选项。
  const readQuery=()=>new URLSearchParams(offline&&location.hash.startsWith('#filters=')?location.hash.slice(1):location.search);
  let topic='', page=1;
  function restore() {
    const query=readQuery();
    search.value = (query.get('q') || '').slice(0,70);
    year.value = [...year.options].some(o=>o.value===query.get('year')) ? query.get('year') : '';
    topic = topics.find(el=>el.dataset.topic===query.get('topic'))?.dataset.topic || '';
    page = Math.max(1,parseInt(query.get('page'),10)||1);
    render();
  }
  function render() {
    const {guides,selected,q,articles}=lookup.lookup(search.value);
    const matches = entries.filter(({el,path}) =>
      (!year.value || el.dataset.year === year.value) && (!topic || topic === el.dataset.group) && selected.has(path));
    const pages = Math.ceil(matches.length/limit);
    page = Math.min(page, pages||1);
    const visible = new Set(matches.slice((page-1)*limit,page*limit));
    let slot=0;
    for (const item of entries) {
      item.el.hidden=!visible.has(item);
      if(!sports)item.el.classList.toggle('opening', !item.el.hidden && slot++<2);
    }
    if(!sports) document.querySelector('.activity-hint').hidden=!!(q||topic||year.value);
    clear.hidden=!(q||topic||year.value);
    topics.forEach(el=>el.setAttribute('aria-pressed',String(topic===el.dataset.topic)));
    if(sports){
      count.textContent=matches.length+' 篇报道';
      empty.hidden=!!matches.length;
    }else{
      document.querySelector('.specials').hidden=!!(q||year.value||topic!=='exchange');
      // 动态区只陈列三类。关键词命中赛事时给出赛事总览的检索结果链接。
      const competition=q&&!topic ? articles.filter(a=>a[1]==='文体活动'&&(!year.value||a[2].startsWith(year.value))).length : 0;
      const routes=guides.slice();
      if(competition){
        const filter=new URLSearchParams({q:search.value.trim()});
        if(year.value)filter.set('year',year.value);
        const link={title:'查看相关赛事报道（'+competition+' 篇）',url:'sports.html?'+filter+'#reports'};
        const at=routes.findIndex(v=>v.url==='sports.html');
        if(at===-1)routes.push(link);else routes[at]=link;
      }
      choices.replaceChildren(...routes.map(v=>lookup.serviceLink('',v)));
      box.hidden=!routes.length;
      empty.hidden=!!matches.length || !!routes.length;
      count.textContent=(guides.length?guides.length+' 项服务'+(matches.length?' · ':''):'')+
        (matches.length||!guides.length?matches.length+' 篇报道':'');
      if(competition&&!matches.length)count.textContent=competition+' 篇赛事报道';
      const hint=document.querySelector('#service-help');
      hint.hidden=!!matches.length||!routes.length||!!competition;
      hint.textContent=year.value||topic?'当前筛选下没有报道。服务入口不受年份和分类限制。':'可直接选择上方服务，或清除关键词浏览全部报道。';
      pager.hidden=pages<=1;
      prev.disabled=page===1;
      next.disabled=page>=pages;
      pager.querySelector('span').textContent=page+' / '+(pages||1);
    }
    const url = new URL(location.href);
    const params=offline?new URLSearchParams():url.searchParams;
    for(const [key,value] of Object.entries({topic,q:search.value.trim(),year:year.value,page:page>1?String(page):''})) {
      if(value) params.set(key,value);
      else params.delete(key);
    }
    if(sports&&!offline && (topic||q||year.value||url.hash==='#reports'))url.hash='reports';
    if(offline) {
      url.hash='filters=1'+(params.size?'&'+params:'');
      for(const {el} of visible) {
        const link=el.querySelector('a');
        const dest=new URL(link.href);
        dest.search=params.size?'from='+(sports?'sports':'archive')+'&'+params:'';
        link.href=dest.href;
      }
    }
    if(url.href!==location.href && /^(?:file|https?):$/.test(url.protocol)) {
      try { history.replaceState(history.state,'',url); } catch { /* 受限浏览器仍可在当前页筛选 */ }
    }
  }
  function turn(step) {
    page+=step; render();
    const first=document.querySelector('.results article:not([hidden]) a');
    first?.focus({preventScroll:true});
    form.scrollIntoView({block:'start'});
  }
  topics.forEach(btn=>btn.addEventListener('click',()=>{
    page=1;topic=btn.dataset.topic;render();
  }));
  search.addEventListener('input',()=>{ page=1;render(); });
  year.addEventListener('change',()=>{ page=1;render(); });
  form.addEventListener('submit',e=>{e.preventDefault();page=1;render();});
  function resetAll(){
    form.reset();topic='';page=1;render();search.focus();
  }
  document.querySelector('#reset-search').addEventListener('click',resetAll);
  clear.addEventListener('click',resetAll);
  prev?.addEventListener('click',()=>turn(-1));
  next?.addEventListener('click',()=>turn(1));
  window.addEventListener('pageshow',e=>{if(e.persisted)restore();});
  const focusSearch=location.hash==='#lookup';
  form.hidden=false;
  restore();
  if(focusSearch)search.focus();
  if(sports&&offline&&location.hash.startsWith('#filters=')&&readQuery().size>1)document.getElementById('reports').scrollIntoView();
});
