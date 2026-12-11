const $ = id => document.getElementById(id);
const envelope = $('envelope'), letter = $('letter'), hint = $('hint');
const again = $('again'), skip = $('skip');
const lines = [...letter.querySelectorAll('.line')];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let chars = [], timer = null, idx = 0;

// Uchib yuruvchi yuraklar
const icons = ['♥', '♡', '✿', '❀', '♥'];
for (let i = 0; i < 18; i++) {
  const s = document.createElement('span');
  s.textContent = icons[i % icons.length];
  s.style.left = Math.random() * 100 + '%';
  s.style.fontSize = 14 + Math.random() * 26 + 'px';
  s.style.animationDuration = 9 + Math.random() * 10 + 's';
  s.style.animationDelay = -Math.random() * 14 + 's';
  $('floaters').appendChild(s);
}

// Matnni harflarga bo'lish (so'zlar bo'linib ketmasligi uchun)
lines.forEach(el => {
  const text = el.textContent.trim();
  el.setAttribute('aria-label', text);
  el.textContent = '';
  text.split(' ').forEach((word, wi, arr) => {
    const w = document.createElement('span');
    w.className = 'w'; w.setAttribute('aria-hidden', 'true');
    [...word].forEach(c => {
      const s = document.createElement('span');
      s.className = 'ch'; s.textContent = c;
      w.appendChild(s); chars.push({ s, last: false });
    });
    el.appendChild(w);
    if (wi < arr.length - 1) el.appendChild(document.createTextNode(' '));
  });
  chars[chars.length - 1].last = true;
});

function finish() {
  clearTimeout(timer); timer = null;
  chars.forEach(c => { c.s.classList.add('on'); c.s.style.opacity = 1; });
  skip.hidden = true; again.hidden = false;
}

function write() {
  if (idx >= chars.length) { finish(); return; }
  const c = chars[idx++];
  c.s.classList.add('on');
  const r = c.s.getBoundingClientRect();
  if (r.bottom > innerHeight * .8) window.scrollBy({ top: r.bottom - innerHeight * .6, behavior: 'smooth' });
  const ch = c.s.textContent;
  const delay = c.last ? 700 : /[.!?]/.test(ch) ? 380 : /[,:]/.test(ch) ? 200 : 42 + Math.random() * 30;
  timer = setTimeout(write, delay);
}

function openLetter() {
  envelope.classList.add('open'); hint.hidden = true;
  setTimeout(() => {
    envelope.style.display = 'none';
    letter.classList.add('show');
    window.scrollTo({ top: 0 });
    if (reduce) { finish(); return; }
    skip.hidden = false;
    timer = setTimeout(write, 500);
  }, 700);
}

function reset() {
  clearTimeout(timer); idx = 0;
  chars.forEach(c => { c.s.classList.remove('on'); c.s.style.opacity = ''; });
  letter.classList.remove('show'); again.hidden = true; skip.hidden = true;
  hint.hidden = false; envelope.style.display = ''; envelope.classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

envelope.addEventListener('click', openLetter);
letter.addEventListener('click', () => { if (timer) { idx = chars.length; finish(); } });
again.addEventListener('click', reset);