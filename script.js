// Urutan halaman utama (untuk tombol back/next dan lingkaran angka)
const MAIN = ['p1', 'p2', 'p3', 'p4', 'p5'];
let current = 'p1';

const stage  = document.getElementById('stage');
const footer = document.getElementById('footer');
const backBtn = document.getElementById('backBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsBox = document.getElementById('dots');

// Buat tombol lingkaran 1-5
MAIN.forEach((id, i) => {
  const b = document.createElement('button');
  b.className = 'dot';
  b.textContent = i + 1;
  b.dataset.go = id;
  b.setAttribute('aria-label', 'Halaman ' + (i + 1));
  dotsBox.appendChild(b);
});

function go(id) {
  if (id === current) return;              // klik angka halaman yang sama: tetap di tempat
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');   // animasi fade-in dari CSS
  current = id;
  stage.scrollTop = 0;
  refreshFooter();
}

function refreshFooter() {
  const idx = MAIN.indexOf(current);
  footer.classList.toggle('hidden', idx === -1);  // footer disembunyikan di halaman deskripsi
  backBtn.classList.toggle('off', idx === 0);     // halaman 1 tidak punya BACK
  nextBtn.classList.toggle('off', idx === MAIN.length - 1); // halaman 5 tidak punya NEXT
  dotsBox.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('current', i === idx));
}

backBtn.addEventListener('click', () => go(MAIN[MAIN.indexOf(current) - 1]));
nextBtn.addEventListener('click', () => go(MAIN[MAIN.indexOf(current) + 1]));

// Semua tombol dengan atribut data-go (lingkaran angka, Lihat Detail, Close)
document.addEventListener('click', e => {
  const t = e.target.closest('[data-go]');
  if (t) go(t.dataset.go);
});

// Bonus: navigasi dengan tombol panah keyboard
document.addEventListener('keydown', e => {
  const idx = MAIN.indexOf(current);
  if (idx === -1) return;
  if (e.key === 'ArrowRight' && idx < MAIN.length - 1) go(MAIN[idx + 1]);
  if (e.key === 'ArrowLeft' && idx > 0) go(MAIN[idx - 1]);
});

refreshFooter();
