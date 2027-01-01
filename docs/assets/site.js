(() => {
  const mr = document.documentElement.lang === 'mr', $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const num = v => mr ? String(v).replace(/\d/g, d => '०१२३४५६७८९'[d]) : String(v);

  const menu = $('.menu'), nav = $('#nav');
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', nav.classList.toggle('open')));

  const board = $('.board');
  if (board) {
    const now = new Date();
    $('.chalk', board).textContent = JSON.parse(board.dataset.thoughts)[now.getDay()];
    $('[data-today]', board).textContent = new Intl.DateTimeFormat(mr ? 'mr-IN-u-nu-deva' : 'en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(now);
  }

  $$('.tiles button').forEach(b => b.addEventListener('click', () => {
    $$('.tiles button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $('.sum').innerHTML = Array.from({ length: 10 }, (_, i) => `<li>${num(b.dataset.n)} × ${num(i + 1)} = <b>${num(b.dataset.n * (i + 1))}</b></li>`).join('');
  }));

  const box = $('.box'), pics = $$('.pic');
  if (box && box.showModal) {
    let at = 0;
    const show = i => { at = (i + pics.length) % pics.length; $('img', box).src = pics[at].href; $('img', box).alt = $('p', box).textContent = pics[at].dataset.cap; };
    pics.forEach((p, i) => p.addEventListener('click', e => { e.preventDefault(); show(i); box.showModal(); }));
    $$('[data-go]', box).forEach(b => b.addEventListener('click', () => show(at + +b.dataset.go)));
    $('[data-close]', box).addEventListener('click', () => box.close());
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    box.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); });
  }

  const ask = $('.ask');
  if (ask) ask.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(ask), label = n => ask.elements[n].closest('label').firstChild.textContent;
    const text = `${ask.dataset.hello},\n` + ['name', 'cls', 'msg'].map(n => `${label(n)}: ${f.get(n)}`).join('\n');
    window.open(`https://wa.me/${ask.dataset.wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
})();
