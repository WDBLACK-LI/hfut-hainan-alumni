const pictures = [...document.querySelectorAll('a.full-photo')];
if (pictures.length && typeof HTMLDialogElement !== 'undefined') {
  const viewer = document.createElement('dialog');
  viewer.className = 'photo-viewer';
  viewer.setAttribute('aria-label', '报道图片');
  viewer.innerHTML = `<div class="photo-tools">
    <span></span><a target="_blank" rel="noopener">查看原图</a>
    <a download>下载原图</a><button type="button">关闭</button></div>
    <div class="photo-nav">
    <button aria-label="上一张">‹</button><p aria-live="polite"></p>
    <button aria-label="下一张">›</button></div>`;
  document.body.append(viewer);
  const [close, previous, next] = viewer.querySelectorAll('button');
  const image = new Image();
  const nav = viewer.querySelector('.photo-nav');
  let current;
  function show(index) {
    current = (index + pictures.length) % pictures.length;
    const link = pictures[current];
    const thumb = link.querySelector('img');
    image.alt = thumb.alt;
    // 高分屏及放大查看使用与报道配图同源的高清照片，保留文章原链接。
    const source=link.dataset.hd || link.href;
    const size=link.dataset.originalSize;
    image.onerror=()=>{
      if(!size && image.getAttribute('src')!==link.href){
        image.onerror=null;image.src=link.href;
        viewer.querySelectorAll('a').forEach(a=>a.href=link.href);
      }
    };
    // 大文件先展示与正文同源的可读预览。只有主动查看或下载才请求原片。
    image.src = size?(thumb.currentSrc||thumb.src):source;
    viewer.querySelector('a').textContent=size?'查看原图 '+size:'查看原图';
    if (!image.isConnected) nav.before(image);
    viewer.querySelector('span').textContent = (current + 1) + ' / ' + pictures.length;
    viewer.querySelector('p').textContent = thumb.alt;
    viewer.querySelectorAll('a').forEach(a => a.href = source);
  }
  pictures.forEach((a, i) => a.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if(typeof viewer.showModal!=='function')return;
    event.preventDefault();
    show(i);
    viewer.showModal();
  }));
  previous.hidden = next.hidden = pictures.length === 1;
  previous.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  close.onclick = () => viewer.close();
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') previous.click();
    if (event.key === 'ArrowRight') next.click();
  });
}
