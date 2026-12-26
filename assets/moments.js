// 只有图片滑动。始终沿用同一个报道链接和同一组按钮，翻页不抢焦点。
(() => {
  const root = document.querySelector('.home-reel');
  if (!root) return;
  const strip = root.querySelector('.moments-strip');
  const frame = strip.parentElement;
  const link = root.querySelector('.lead-photo');
  const date = link.querySelector('time');
  const caption = link.querySelector('.moment-title');
  const compact = link.querySelector('.frame-mobile');
  const controls = root.querySelector('.moments-controls');
  const toggle = controls.querySelector('[data-toggle]');
  const count = controls.querySelector('.moments-count b');
  const status = root.querySelector('[role=status]');
  const images = [...strip.children];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const delay = 6000;
  let paused = reduce.matches, visible = true, hovering = false;
  let timer, motion, drag, blockClick = false;

  function schedule() {
    clearTimeout(timer);
    if (!paused && !document.hidden && visible && !hovering && !drag)
      timer = setTimeout(() => advance(1, false), delay);
  }

  function pause(value) {
    paused = value;
    root.toggleAttribute('data-paused', paused);
    toggle.title = paused ? '开始自动切换' : '暂停自动切换';
    toggle.setAttribute('aria-label', toggle.title);
    schedule();
  }

  function advance(step, manual, offset = 0) {
    motion?.cancel();
    if (manual) pause(true);
    // 重新排列原图，无复制，也无需在末张倒退整条滑轨。
    if (step > 0) strip.append(strip.firstElementChild);
    if (step < 0) strip.prepend(strip.lastElementChild);
    strip.style.removeProperty('transform');
    if (!reduce.matches && strip.animate) {
      motion = strip.animate([
        {transform: 'translate3d(calc(' + ((step - 1) * 100) + '% + ' + offset + 'px),0,0)'},
        {transform: 'translate3d(-100%,0,0)'}
      ], {duration: step === 0 ? 220 : manual ? 480 : 760, easing:'cubic-bezier(.22,.7,.22,1)'});
    }
    if (step) {
      const current = strip.children[1];
      hydrate(current);
      warmNeighbours();
      const position = images.indexOf(current) + 1;
      for (const img of images) img.setAttribute('aria-hidden', String(img !== current));
      link.href = current.dataset.href;
      date.dateTime = current.dataset.date;
      date.textContent = current.dataset.date.replaceAll('-', '.');
      caption.textContent = current.dataset.caption;
      count.textContent = String(position).padStart(2, '0');
      compact.textContent=count.textContent+' / '+String(images.length).padStart(2, '0');
      if (manual) status.textContent = '第' + position + '张，共' + images.length + '张，' + caption.textContent;
    }
    schedule();
  }

  function init() {
    const first=images[0];
    first.removeAttribute('aria-hidden');
    link.href=first.dataset.href;
    date.dateTime=first.dataset.date;
    date.textContent=first.dataset.date.replaceAll('-', '.');
    caption.textContent=first.dataset.caption;
    controls.querySelector('.moments-total').textContent=String(images.length).padStart(2,'0');
    compact.textContent='01 / '+String(images.length).padStart(2,'0');
    hydrate(first);
    if(images.length===1){compact.hidden=true;return;}
    strip.prepend(images[images.length - 1]);
    root.dataset.ready = '';
    controls.hidden = false;
    warmNeighbours();
    pause(reduce.matches);
    toggle.addEventListener('click', () => { hovering = false; pause(!paused); });
    for (const button of controls.querySelectorAll('[data-step]'))
      button.addEventListener('click', () => advance(Number(button.dataset.step), true));
    root.addEventListener('keydown', event => {
      if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      advance(event.key === 'ArrowRight' ? 1 : -1, true);
    });
    root.addEventListener('focusin', event => {
      if (event.target.matches(':focus-visible')) pause(true);
    });
    link.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') { hovering = true; schedule(); }
    });
    link.addEventListener('pointerleave', () => { hovering = false; schedule(); });
    document.addEventListener('visibilitychange', schedule);
    window.addEventListener('pageshow', schedule);
    reduce.addEventListener('change', () => { if (reduce.matches) { motion?.cancel(); pause(true); } });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio >= .25;
        schedule();
      }, {threshold: .25}).observe(frame);
    }

    // 纵向滚动和双指缩放交给浏览器，横向手势才接管指针。
    frame.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      blockClick = false;
      drag = {id:event.pointerId, x:event.clientX, y:event.clientY, dx:0, width:frame.clientWidth, start:event.timeStamp};
      clearTimeout(timer);
    });
    frame.addEventListener('pointermove', event => {
      if (drag?.id !== event.pointerId) return;
      const x = event.clientX - drag.x, y = event.clientY - drag.y;
      if (!blockClick) {
        if (Math.max(Math.abs(x), Math.abs(y)) < 8) return;
        if (Math.abs(x) <= Math.abs(y)) { drag = null; schedule(); return; }
        frame.setPointerCapture(event.pointerId);
        motion?.cancel();
        blockClick = true;
      }
      drag.dx = Math.min(drag.width, Math.max(-drag.width, x));
      if (!reduce.matches) strip.style.transform = 'translate3d(calc(-100% + ' + drag.dx + 'px),0,0)';
    });
    function release(event) {
      if (drag?.id !== event.pointerId) return;
      const {dx, width, start} = drag;
      drag = null;
      if (!blockClick) { schedule(); return; }
      const far = Math.abs(dx) >= Math.min(width * .16, 96);
      const flick = Math.abs(dx) > 25 && event.timeStamp - start < 300;
      advance(event.type === 'pointerup' && (far || flick) ? -Math.sign(dx) : 0, true, dx);
    }
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    link.addEventListener('click', event => {
      if (blockClick && event.detail !== 0) event.preventDefault();
      blockClick = false;
    });
  }

  // 首图可用就启用交互。其他照片先显示各自的轻量缩略图，不阻塞首图或按钮。
  // 新尺寸先在画面外解码。旋转手机或缩窄窗口时保留已解码的清晰图，
  // 不为缩小尺寸重新下载，也不会短暂切换至空图。
  const pending=new WeakSet();
  function hydrate(img) {
    if(!img?.dataset.srcset || pending.has(img))return;
    const desired=Math.ceil((frame.clientWidth || window.innerWidth)*(window.devicePixelRatio||1));
    const set=img.dataset.srcset.split(', ').map(row=>row.split(' '));
    const [url,w]=set.find(([,size])=>parseInt(size,10)>=desired)||set.at(-1);
    if((img.naturalWidth||0)>=parseInt(w,10) && img.complete)return;
    pending.add(img);
    const replacement=new Image();
    for(const attr of img.attributes){
      if(!['src','srcset','sizes','aria-hidden'].includes(attr.name))replacement.setAttribute(attr.name,attr.value);
    }
    const accept=()=>{
      if(!replacement.naturalWidth||img.parentElement!==strip)return;
      const i=images.indexOf(img);
      if(i<0)return;
      replacement.setAttribute('aria-hidden',String(img!==strip.children[1]));
      replacement.onload=null;
      replacement.onerror=null;
      images[i]=replacement;
      img.replaceWith(replacement);
      if(strip.children[1]===replacement)hydrate(replacement);
    };
    replacement.onerror=()=>{pending.delete(img)};
    replacement.onload=()=>{
      if(replacement.decode)replacement.decode().then(accept,accept);
      else accept();
    };
    replacement.src=url;
  }
  let resize;
  window.addEventListener('resize',()=>{
    clearTimeout(resize);
    resize=setTimeout(()=>{
      if(root.hasAttribute('data-ready')){
        hydrate(strip.children[1]);warmNeighbours();
      }
    },180);
  });
  let warmPending=false;
  function warmNeighbours() {
    if (warmPending || navigator.connection?.saveData) return;
    warmPending=true;
    const warm=()=>{
      warmPending=false;
      hydrate(strip.children[2]);
      hydrate(strip.children[0]);
    };
    if ('requestIdleCallback' in window) requestIdleCallback(warm,{timeout:1400});
    else setTimeout(warm,250);
  }
  // 某尺寸不可用，退回同一张图的缩略图，无法显示时保留原文链接及说明。
  function fallback(img) {
    if(img.hasAttribute('srcset')) {
      img.removeAttribute('srcset');
    } else if(img.dataset.srcset) {
      hydrate(img);
    } else {
      // 保留替代文字，不在网络异常时强制请求数 MB 的高清原图。
      img.setAttribute('data-unavailable','');
    }
  }
  for(const img of images) {
    img.addEventListener('error',()=>fallback(img));
    if(img.hasAttribute('src')&&img.complete&&!img.naturalWidth)fallback(img);
  }
  const primary=images[0];
  if(primary.complete)init();
  else {
    const begin=()=>{
      primary.removeEventListener('load',begin);
      primary.removeEventListener('error',begin);
      init();
    };
    primary.addEventListener('load',begin);
    primary.addEventListener('error',begin);
  }
})();
