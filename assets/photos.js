const pictures = [...document.querySelectorAll('a.full-photo')];
if (pictures.length && typeof HTMLDialogElement !== 'undefined') {
  const viewer = document.createElement('dialog');
  viewer.className = 'photo-viewer';
  viewer.setAttribute('aria-label', '报道图片');
  viewer.innerHTML = `<div class="photo-tools">
    <span></span><a target="_blank" rel="noopener">查看原图</a>
    <a download>下载原图</a><button type="button">关闭</button></div>
    <img alt=""><div class="photo-nav">
    <button aria-label="上一张">‹</button><p aria-live="polite"></p>
    <button aria-label="下一张">›</button></div>`;
  document.body.append(viewer);
  const [close, previous, next] = viewer.querySelectorAll('button');
  const image = viewer.querySelector('img');
  let current;
  function show(index) {
    current = (index + pictures.length) % pictures.length;
    const link = pictures[current];
    const thumb = link.querySelector('img');
    image.alt = thumb.alt;
    image.src = link.href;
    viewer.querySelector('span').textContent = (current + 1) + ' / ' + pictures.length;
    viewer.querySelector('p').textContent = thumb.alt;
    viewer.querySelectorAll('a').forEach(a => a.href = link.href);
  }
  pictures.forEach((a, i) => a.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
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
