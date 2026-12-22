# Panduan Membuat Website Ucapan Ulang Tahun Interaktif

Dokumen ini menjelaskan spesifikasi desain, struktur file, library JavaScript, dan contoh implementasi kode untuk membangun website ucapan ulang tahun interaktif bergaya **matcha & strawberry pink** (seperti pada video referensi) menggunakan **HTML, CSS, dan JavaScript**.

---

## 1. Gambaran Umum Fitur (Berdasarkan Video)

1. **Floating Music Player (Pojok Kiri Bawah)**
   - Menampilkan judul lagu, nama artis, visualizer bar sederhana, dan tombol Play/Pause.
   - Musik otomatis berjalan atau dimulai saat pengguna mengetuk amplop pertama kali (mengikuti kebijakan autoplay browser).

2. **Section 1: Pembuka (Amplop Interaktif)**
   - Latar belakang merah muda (`#e06d8e`).
   - Teks judul *"i have something for you."* dengan kombinasi font Serif dan Script.
   - Ilustrasi amplop hijau zaitun/matcha (`#72862d`) dengan segel lilin berbentuk hati (*wax seal*) dan bunga kecil.
   - Petunjuk panah melengkung *"tap the envelope to open"*.
   - Saat diklik, transisi halaman terbuka menuju bagian ucapan dengan efek tetesan krim (*dripping icing/paint divider* di bagian atas).

3. **Section 2: Ucapan Utama ("HAPPY BIRTHDAY")**
   - Latar belakang hijau matcha (`#72862d`) dengan hiasan lelehan pink di bagian atas.
   - Foto wajah dengan gaya *cutout sticker* (garis tepi putih), memakai topi ulang tahun, dan dikelilingi balon-balon.
   - Teks *"HAPPY BIRTHDAY"* yang besar dan surat ucapan panjang dengan font bergaya mesin ketik/kasual (`monospace`/`handwriting`).

4. **Section 3: Botol Pesan Interaktif ("Little notes, just for you")**
   - Transisi lelehan hijau matcha di bagian atas menuju latar belakang pink.
   - Botol kaca transparan berisi potongan kertas/ikon kecil (hati, musik, bintang, kado, pelangi).
   - Tombol **"Shake it!"** yang memanfaatkan simulasi fisika 2D agar catatan di dalam botol memantul dan teracak.
   - Setiap catatan bisa diklik untuk menampilkan pesan singkat (popup/modal).

---

## 2. Rekomendasi Palet Warna & Tipografi

| Elemen | Kode Warna | Keterangan |
|---|---|---|
| **Strawberry Pink** | `#e06d8e` | Background Section 1 & Section 3 |
| **Soft Pink / Icing** | `#f7b2c4` | Aksen lelehan atas, wax seal, tombol |
| **Matcha Green** | `#72862d` | Background Section 2 & amplop |
| **Dark Olive** | `#4c5b1c` | Bayangan amplop & teks kontras |
| **Cream White** | `#fffdf5` | Teks utama, kertas catatan |

**Google Fonts yang Disarankan:**
- `Playfair Display` (Judul serif)
- `Dancing Script` (Teks *"for you."*)
- `Fredoka` / `Nunito` (Teks *"HAPPY BIRTHDAY"*)
- `Courier Prime` atau `Space Mono` (Isi surat ucapan)

---

## 3. Library JavaScript yang Dibutuhkan

| Library | Fungsi Utama | CDN |
|---|---|---|
| **Matter.js** | Simulasi fisika 2D untuk catatan yang memantul di dalam botol saat tombol *Shake it!* diklik | `https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.19.0/matter.min.js` |
| **GSAP (GreenSock)** | Animasi pembukaan amplop, transisi antar section, dan efek melayang balon | `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js` |
| **Canvas Confetti** | Efek konfeti saat amplop dibuka | `https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js` |

---

## 4. Struktur Folder Proyek

```text
birthday-web/
├── index.html
├── style.css
├── script.js
└── assets/
    ├── audio/
    │   └── music.mp3          # Lagu latar
    └── images/
        ├── photo-sticker.png  # Foto wajah transparan + topi
        └── icons/             # Ikon SVG untuk di dalam botol
```

---

## 5. Contoh Implementasi Dasar

### A. `index.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Happy Birthday!</title>
  <link href="https://fonts.googleapis.com/css2?family=Courier+Prime&family=Dancing+Script:wght@600&family=Fredoka:wght@600&family=Playfair+Display:wght@500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css" />
</head>
<body>

  <!-- Floating Music Player -->
  <div class="music-player">
    <div class="music-info">
      <strong>Hannah Montana</strong>
      <span>rex orange county</span>
    </div>
    <button id="playPauseBtn" aria-label="Play or Pause">▶</button>
    <audio id="bgMusic" src="assets/audio/music.mp3" loop></audio>
  </div>

  <!-- Section 1: Amplop -->
  <section id="hero" class="section pink-bg">
    <div class="hero-text">
      <h1>i have something</h1>
      <p class="script-text">for you.</p>
    </div>
    <div id="envelope" class="envelope">
      <div class="envelope-flap"></div>
      <div class="wax-seal">❤</div>
    </div>
    <p class="hint">tap the envelope to open</p>
  </section>

  <!-- Konten Utama (Muncul setelah amplop dibuka) -->
  <main id="mainContent" class="hidden">
    <!-- Divider Lelehan Pink -->
    <div class="drip-divider pink-to-green"></div>

    <!-- Section 2: Ucapan Utama -->
    <section class="section green-bg letter-section">
      <div class="header-card">
        <img src="assets/images/photo-sticker.png" alt="Birthday Sticker" class="sticker-photo" />
        <h2 class="bday-title">HAPPY<br>BIRTHDAY</h2>
      </div>
      <article class="letter-body">
        <p>Dear you,</p>
        <p>
          Happy birthday! Hari ini aku mau bilang terima kasih karena kamu udah lahir ke dunia ini.
          Semoga di umur yang baru ini, kamu selalu sehat, bahagia, dan dikelilingi orang-orang yang tulus sayang sama kamu.
        </p>
        <p class="signature">With love,<br>someone who's glad you exist</p>
      </article>
    </section>

    <!-- Divider Lelehan Hijau -->
    <div class="drip-divider green-to-pink"></div>

    <!-- Section 3: Botol Pesan (Matter.js) -->
    <section class="section pink-bg notes-section">
      <h2>Little notes, just for you</h2>
      <p class="subtitle">give it a little shake, or tap them one by one.</p>

      <div class="jar-wrapper">
        <div class="jar-cap"></div>
        <canvas id="jarCanvas" width="260" height="360"></canvas>
      </div>

      <button id="shakeBtn" class="btn-shake">Shake it!</button>
    </section>
  </main>

  <!-- Modal Pesan -->
  <div id="noteModal" class="modal hidden">
    <div class="modal-card">
      <p id="noteText"></p>
      <button id="closeModalBtn">Tutup</button>
    </div>
  </div>

  <!-- Library CDN -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.19.0/matter.min.js"></script>
  <script src="script.js"></script>
</body>
</html>
```

### B. `style.css`

```css
:root {
  --pink: #e06d8e;
  --pink-soft: #f7b2c4;
  --green: #72862d;
  --green-dark: #4c5b1c;
  --cream: #fffdf5;
}

* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Courier Prime', monospace; color: var(--cream); overflow-x: hidden; }
.hidden { display: none !important; }

.section {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  text-align: center;
}

.pink-bg { background: var(--pink); }
.green-bg { background: var(--green); }

/* Hero & Amplop */
.hero-text h1 { font-family: 'Playfair Display', serif; font-size: 3rem; font-weight: 500; }
.script-text { font-family: 'Dancing Script', cursive; font-size: 2.2rem; margin-bottom: 40px; }

.envelope {
  position: relative;
  width: 280px;
  height: 180px;
  background: var(--green);
  border-radius: 6px;
  box-shadow: 0 20px 35px rgba(0, 0, 0, 0.2);
  transform: rotate(-6deg);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease;
}
.envelope:hover { transform: rotate(-2deg) scale(1.05); }
.wax-seal {
  width: 56px;
  height: 56px;
  background: var(--pink-soft);
  color: var(--cream);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}
.hint { margin-top: 28px; font-size: 0.9rem; opacity: 0.9; }

/* Divider Lelehan (gunakan SVG asli untuk hasil paling rapi) */
.drip-divider { width: 100%; height: 48px; }
.pink-to-green { background: linear-gradient(to bottom, var(--pink) 40%, var(--green) 40%); }
.green-to-pink { background: linear-gradient(to bottom, var(--green) 40%, var(--pink) 40%); }

/* Section 2: Surat */
.header-card { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 30px; margin-bottom: 36px; }
.sticker-photo { width: 190px; filter: drop-shadow(0 0 0 white) drop-shadow(0 8px 16px rgba(0,0,0,0.2)); }
.bday-title { font-family: 'Fredoka', sans-serif; font-size: 3.5rem; line-height: 1.05; letter-spacing: 2px; }
.letter-body { max-width: 640px; text-align: left; line-height: 1.85; font-size: 0.98rem; }
.signature { text-align: right; margin-top: 24px; font-style: italic; }

/* Section 3: Botol Pesan */
.jar-wrapper {
  position: relative;
  margin: 24px 0;
  border: 3px solid rgba(255, 255, 255, 0.65);
  border-radius: 40px 40px 28px 28px;
  background: rgba(255, 255, 255, 0.15);
  padding: 6px;
}
.jar-cap {
  width: 90px;
  height: 22px;
  background: var(--green);
  border-radius: 6px;
  margin: -20px auto 6px;
}
.btn-shake {
  background: var(--green);
  color: var(--cream);
  border: none;
  padding: 12px 28px;
  border-radius: 999px;
  font-family: inherit;
  font-weight: bold;
  cursor: pointer;
}

/* Music Player */
.music-player {
  position: fixed;
  bottom: 20px;
  left: 20px;
  z-index: 100;
  background: #2f3b16;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 999px;
  padding: 8px 14px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.78rem;
}
.music-info { display: flex; flex-direction: column; }
.music-player button {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background: var(--pink-soft);
  color: #2f3b16;
  cursor: pointer;
}

/* Modal */
.modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
}
.modal-card {
  background: var(--cream);
  color: var(--green-dark);
  padding: 28px;
  border-radius: 18px;
  max-width: 340px;
  text-align: center;
}
```

### C. `script.js`

```javascript
const bgMusic = document.getElementById('bgMusic');
const playPauseBtn = document.getElementById('playPauseBtn');
const envelope = document.getElementById('envelope');
const hero = document.getElementById('hero');
const mainContent = document.getElementById('mainContent');

// 1. Kontrol Musik
playPauseBtn.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play();
    playPauseBtn.textContent = '❚❚';
  } else {
    bgMusic.pause();
    playPauseBtn.textContent = '▶';
  }
});

// 2. Buka Amplop + Konfeti + Transisi GSAP
envelope.addEventListener('click', () => {
  bgMusic.play().catch(() => {});
  playPauseBtn.textContent = '❚❚';

  confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });

  gsap.to(hero, {
    opacity: 0,
    duration: 0.6,
    onComplete: () => {
      hero.classList.add('hidden');
      mainContent.classList.remove('hidden');
      gsap.from(mainContent, { opacity: 0, y: 20, duration: 0.8 });
      initPhysicsJar();
    }
  });
});

// 3. Simulasi Fisika Botol Pesan (Matter.js)
const messages = [
  'Jangan lupa istirahat hari ini!',
  'Terima kasih sudah selalu menjadi diri sendiri.',
  'Semoga tahun ini penuh kabar baik buat kamu.',
  'Kamu sudah melakukan yang terbaik, bangga ya!',
  'Semoga hari-harimu terasa lebih ringan.',
  'Keep going, okay?'
];

function initPhysicsJar() {
  const { Engine, Render, Runner, Bodies, Composite, Body } = Matter;
  const canvas = document.getElementById('jarCanvas');
  const engine = Engine.create();
  const render = Render.create({
    canvas,
    engine,
    options: { width: 260, height: 360, wireframes: false, background: 'transparent' }
  });

  // Dinding botol
  const walls = [
    Bodies.rectangle(130, 355, 260, 12, { isStatic: true, render: { visible: false } }),
    Bodies.rectangle(5, 180, 12, 360, { isStatic: true, render: { visible: false } }),
    Bodies.rectangle(255, 180, 12, 360, { isStatic: true, render: { visible: false } })
  ];

  // Potongan catatan
  const colors = ['#72862d', '#fffdf5', '#f7b2c4', '#4c5b1c'];
  const notes = messages.map((msg, i) => {
    return Bodies.rectangle(60 + (i % 3) * 60, 80 + i * 25, 42, 42, {
      chamfer: { radius: 8 },
      restitution: 0.55,
      render: { fillStyle: colors[i % colors.length] },
      label: msg
    });
  });

  Composite.add(engine.world, [...walls, ...notes]);
  Render.run(render);
  Runner.run(Runner.create(), engine);

  // Aksi Tombol Shake
  document.getElementById('shakeBtn').addEventListener('click', () => {
    notes.forEach(note => {
      Body.applyForce(note, note.position, {
        x: (Math.random() - 0.5) * 0.04,
        y: -0.05 - Math.random() * 0.03
      });
    });
  });

  // Klik catatan untuk membaca pesan
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const clicked = notes.find(n => Math.hypot(n.position.x - x, n.position.y - y) < 28);
    if (clicked) {
      document.getElementById('noteText').textContent = clicked.label;
      document.getElementById('noteModal').classList.remove('hidden');
    }
  });

  document.getElementById('closeModalBtn').addEventListener('click', () => {
    document.getElementById('noteModal').classList.add('hidden');
  });
}
```

---

## 6. Tips Pengembangan Selanjutnya
- **Efek Lelehan (Drip SVG):** Ganti `.drip-divider` dengan file SVG *wave/drip* agar bentuk tetesan krim di antara section terlihat organik persis seperti di video.
- **Ikon pada Catatan:** Gunakan properti `render.sprite.texture` di Matter.js untuk menempelkan ikon hati, bintang, dan musik di setiap kotak catatan di dalam botol.
- **Responsivitas Mobile:** Tambahkan `@media (max-width: 600px)` untuk mengecilkan ukuran font judul dan amplop di layar HP.