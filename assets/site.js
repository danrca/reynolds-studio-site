// Footer year and the screenshot viewer, shared by every page.
document.querySelectorAll('.yr').forEach(el => { el.textContent = new Date().getFullYear(); });

const lb = document.getElementById('lb');
if (lb) {
  const lbimg = document.getElementById('lbimg');
  document.querySelectorAll('.gallery button').forEach(b => b.addEventListener('click', () => {
    lbimg.src = b.dataset.full;
    lbimg.alt = b.querySelector('img').alt;
    if (lb.showModal) lb.showModal(); else window.open(b.dataset.full);
  }));
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
}
