const bgMusic = document.getElementById('bgMusic');
const playPauseBtn = document.getElementById('playPauseBtn');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');
const musicPlayer = document.getElementById('musicPlayer');
const envelope = document.getElementById('envelope');
const hero = document.getElementById('hero');
const mainContent = document.getElementById('mainContent');
const shakeBtn = document.getElementById('shakeBtn');
const noteModal = document.getElementById('noteModal');
const noteText = document.getElementById('noteText');
const closeModalBtn = document.getElementById('closeModalBtn');
const backToEnvelopeBtn = document.getElementById('backToEnvelopeBtn');

const messages = [
  'Selamat Hari Ibu, Ma. Terima kasih untuk cinta yang selalu ada tanpa syarat.',
  'Makasih sudah jadi rumah paling hangat, tempat pulang paling nyaman, dan pelukan paling menenangkan.',
  'Semoga Mama selalu sehat, bahagia, dan dikelilingi hal-hal baik setiap hari.',
  'Kalau Mama capek, semoga Mama ingat kalau semua perjuangan Mama sangat berarti buat kami.',
  'Terima kasih untuk doa, sabar, dan kekuatan yang nggak pernah habis untuk keluarga.',
  'We love you so much, Mom. Today and always. 🌸',
  'Maaf kalau aku belum selalu bisa jadi yang terbaik, tapi sayangku ke Mama nggak pernah berkurang.',
  'Semoga setiap lelah Mama diganti dengan bahagia yang berlipat-lipat. Mama pantas dapat yang terbaik.'
];

let isOpened = false;
let jarInitialized = false;
let scrollFxInitialized = false;

function setPlayingUI(isPlaying) {
  playIcon.classList.toggle('hidden', isPlaying);
  pauseIcon.classList.toggle('hidden', !isPlaying);
  musicPlayer.classList.toggle('playing', isPlaying);
}

async function toggleMusic() {
  if (bgMusic.paused) {
    try {
      await bgMusic.play();
      setPlayingUI(true);
    } catch (err) {
      setPlayingUI(false);
    }
  } else {
    bgMusic.pause();
    setPlayingUI(false);
  }
}

async function playMusicOnOpen() {
  if (!bgMusic.paused) {
    setPlayingUI(true);
    return;
  }
  try {
    await bgMusic.play();
    setPlayingUI(true);
  } catch (err) {
    setPlayingUI(false);
  }
}

async function tryAutoplay() {
  try {
    await bgMusic.play();
    setPlayingUI(true);
  } catch (err) {
    // Browsers may block audible autoplay; start on first user interaction.
    setPlayingUI(false);
    const resume = async () => {
      if (bgMusic.paused) {
        try {
          await bgMusic.play();
          setPlayingUI(true);
        } catch (_) {
          return;
        }
      }
      document.removeEventListener('pointerdown', resume);
      document.removeEventListener('keydown', resume);
      document.removeEventListener('touchstart', resume);
    };
    document.addEventListener('pointerdown', resume);
    document.addEventListener('keydown', resume);
    document.addEventListener('touchstart', resume);
  }
}

playPauseBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  toggleMusic();
});

bgMusic.addEventListener('pause', () => setPlayingUI(false));
bgMusic.addEventListener('play', () => setPlayingUI(true));

window.addEventListener('load', tryAutoplay);

function fireConfetti() {
  if (typeof confetti !== 'function') return;

  const colors = ['#F7AFC2', '#FFD36E', '#FFF3A6', '#FFB7D5', '#CFE8A9', '#BFE3F2', '#F6C1D1', '#FFFFFF', '#F2C96E', '#FF9EC0'];
  const base = {
    spread: 95,
    ticks: 170,
    gravity: 0.85,
    colors,
    origin: { y: 0.72 },
    shapes: ['circle'],
    scalar: 1.1
  };

  confetti({ ...base, particleCount: 90, spread: 85 });
  confetti({ ...base, particleCount: 60, spread: 115, origin: { y: 0.64 }, scalar: 0.9 });
  confetti({ ...base, particleCount: 25, spread: 70, origin: { y: 0.68 }, scalar: 1.4, shapes: ['square'] });

  setTimeout(() => {
    confetti({ ...base, particleCount: 35, angle: 60, origin: { x: 0.2, y: 0.76 } });
    confetti({ ...base, particleCount: 35, angle: 120, origin: { x: 0.8, y: 0.76 } });
  }, 180);
}

function initScrollAnimations() {
  if (scrollFxInitialized || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  scrollFxInitialized = true;
  gsap.registerPlugin(ScrollTrigger);

  gsap.to('.bg-flower', {
    y: (i) => -18 - (i % 3) * 10,
    x: (i) => (i % 2 === 0 ? 10 : -10),
    ease: 'none',
    scrollTrigger: {
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1
    }
  });

  gsap.fromTo('.gallery-title, .gallery-subtitle',
    { opacity: 0, y: 24 },
    {
      opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', stagger: 0.12,
      scrollTrigger: { trigger: '#gallerySection', start: 'top 78%' }
    }
  );

  gsap.fromTo('.gallery-card',
    { opacity: 0, y: 50, scale: 0.96 },
    {
      opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power2.out', stagger: 0.16,
      scrollTrigger: { trigger: '.gallery-grid', start: 'top 80%' }
    }
  );

  gsap.to('.gallery-card.g1', {
    y: -28, ease: 'none',
    scrollTrigger: { trigger: '#gallerySection', start: 'top bottom', end: 'bottom top', scrub: 1 }
  });
  gsap.to('.gallery-card.g2', {
    y: -52, ease: 'none',
    scrollTrigger: { trigger: '#gallerySection', start: 'top bottom', end: 'bottom top', scrub: 1 }
  });
  gsap.to('.gallery-card.g3', {
    y: -20, ease: 'none',
    scrollTrigger: { trigger: '#gallerySection', start: 'top bottom', end: 'bottom top', scrub: 1 }
  });
}

function openEnvelope() {
  if (isOpened) return;
  isOpened = true;

  hero.classList.remove('returned');
  hero.classList.add('opening');
  playMusicOnOpen();
  fireConfetti();

  const reveal = () => {
    hero.classList.add('hidden');
    hero.style.opacity = '';
    mainContent.classList.remove('hidden');
    mainContent.style.opacity = '';

    if (typeof gsap !== 'undefined') {
      gsap.fromTo(
        '#letterSection .photo-wrap, #letterSection .title-wrap, #letterSection .letter-card',
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.14, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }

    initPhysicsJar();
    initScrollAnimations();
    const target = document.getElementById('letterSection');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (typeof gsap !== 'undefined') {
    gsap.timeline()
      .to(envelope, { y: -10, duration: 0.2, ease: 'power1.out' })
      .to(envelope, { y: 0, duration: 0.2, ease: 'power1.in' })
      .to(hero, { opacity: 0, duration: 0.55, delay: 0.35, ease: 'power1.inOut' })
      .add(reveal);
  } else {
    setTimeout(() => {
      hero.style.opacity = '0';
      setTimeout(reveal, 450);
    }, 550);
  }
}

function closeEnvelope() {
  if (!isOpened) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  hideNote();
  const finish = () => {
    mainContent.classList.add('hidden');
    mainContent.style.opacity = '';
    hero.classList.remove('hidden', 'opening');
    hero.classList.add('returned');
    hero.style.opacity = 0;
    envelope.style.transform = '';
    isOpened = false;

    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      scrollFxInitialized = false;
    }
    if (typeof gsap !== 'undefined') {
      gsap.set(['.header-card', '.letter-card', '.gallery-card', '.gallery-title', '.gallery-subtitle', '.bg-flower'], { clearProps: 'all' });
      gsap.to(hero, { opacity: 1, duration: 0.6, ease: 'power2.out', clearProps: 'opacity' });
      gsap.fromTo('.hero-text, #envelope, .hint', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out', clearProps: 'transform' });
    } else {
      hero.style.opacity = '1';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (typeof gsap !== 'undefined') {
    gsap.to(mainContent, { opacity: 0, duration: 0.45, ease: 'power1.inOut', onComplete: finish });
  } else {
    mainContent.style.opacity = '0';
    setTimeout(finish, 350);
  }
}

envelope.addEventListener('click', openEnvelope);
envelope.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openEnvelope();
  }
});

if (backToEnvelopeBtn) {
  backToEnvelopeBtn.addEventListener('click', closeEnvelope);
}

function showNote(message) {
  noteText.textContent = message;
  noteModal.classList.remove('hidden');
  if (typeof gsap !== 'undefined') {
    gsap.fromTo(noteModal, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power1.out' });
    gsap.fromTo('.modal-card', { y: 40, opacity: 0, scale: 0.98 }, { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' });
  }
}

function hideNote() {
  noteModal.classList.add('hidden');
}

closeModalBtn.addEventListener('click', hideNote);
noteModal.addEventListener('click', (e) => {
  if (e.target === noteModal) hideNote();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !noteModal.classList.contains('hidden')) hideNote();
});

function initPhysicsJar() {
  if (jarInitialized) return;
  const canvas = document.getElementById('jarCanvas');
  if (!canvas || typeof Matter === 'undefined') return;
  jarInitialized = true;

  const { Engine, Render, Runner, Bodies, Composite, Body, Events, Mouse, MouseConstraint } = Matter;

  const width = 280;
  const height = 360;
  const engine = Engine.create({ gravity: { x: 0, y: 1 } });
  const world = engine.world;

  const render = Render.create({
    canvas,
    engine,
    options: {
      width,
      height,
      wireframes: false,
      background: 'transparent',
      pixelRatio: 1
    }
  });

  const wallOpts = { isStatic: true, render: { visible: false }, friction: 0.2 };
  const floor = Bodies.rectangle(width / 2, height + 18, width + 40, 40, wallOpts);
  const leftWall = Bodies.rectangle(-18, height / 2, 40, height + 40, wallOpts);
  const rightWall = Bodies.rectangle(width + 18, height / 2, 40, height + 40, wallOpts);
  const ceiling = Bodies.rectangle(width / 2, -30, width + 40, 40, wallOpts);

  const palette = ['#FFFFFF', '#FDF4F5', '#F8E5E9', '#FBEFF2', '#F6E3E7', '#F3DADF'];
  const icons = ['✿', '❀', '♥', '✿', '❀', '♥'];
  const iconColors = ['#D8899A', '#E7C96A', '#C86D84', '#E7C96A', '#D8899A', '#D4B25A'];
  const noteBodies = messages.map((msg, i) => {
    const w = 52;
    const h = 44;
    const x = 55 + (i % 3) * 78 + (Math.random() * 18 - 9);
    const y = 50 + Math.floor(i / 3) * 58 + Math.random() * 20;
    return Bodies.rectangle(x, y, w, h, {
      chamfer: { radius: 8 },
      restitution: 0.55,
      friction: 0.25,
      frictionAir: 0.012,
      angle: (Math.random() - 0.5) * 0.8,
      label: msg,
      render: { fillStyle: palette[i % palette.length] },
      plugin: { icon: icons[i % icons.length], iconColor: iconColors[i % iconColors.length] }
    });
  });

  Composite.add(world, [floor, leftWall, rightWall, ceiling, ...noteBodies]);

  Events.on(render, 'afterRender', () => {
    const ctx = render.context;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    noteBodies.forEach((body) => {
      const { x, y } = body.position;
      const icon = body.plugin && body.plugin.icon ? body.plugin.icon : '♥';
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(body.angle);

      // subtle paper edge
      ctx.strokeStyle = 'rgba(200, 109, 132, 0.22)';
      ctx.lineWidth = 1;
      ctx.strokeRect(-22, -18, 44, 36);

      ctx.fillStyle = (body.plugin && body.plugin.iconColor) ? body.plugin.iconColor : 'rgba(200, 109, 132, 0.85)';
      ctx.font = '20px Georgia, serif';
      ctx.fillText(icon, 0, 1);
      ctx.restore();
    });

    ctx.restore();
  });

  const mouse = Mouse.create(canvas);
  const mouseConstraint = MouseConstraint.create(engine, {
    mouse,
    constraint: { stiffness: 0.12, render: { visible: false } }
  });
  Composite.add(world, mouseConstraint);
  render.mouse = mouse;

  // Prevent page scroll issues when interacting with canvas on touch devices.
  mouseConstraint.mouse.element.removeEventListener('mousewheel', mouseConstraint.mouse.mousewheel);
  mouseConstraint.mouse.element.removeEventListener('DOMMouseScroll', mouseConstraint.mouse.mousewheel);

  let dragStart = null;
  let dragged = false;

  Events.on(mouseConstraint, 'startdrag', (event) => {
    dragStart = { ...event.body.position };
    dragged = false;
  });

  Events.on(mouseConstraint, 'mousemove', () => {
    if (!mouseConstraint.body || !dragStart) return;
    const p = mouseConstraint.body.position;
    if (Math.hypot(p.x - dragStart.x, p.y - dragStart.y) > 8) {
      dragged = true;
    }
  });

  Events.on(mouseConstraint, 'enddrag', (event) => {
    const body = event.body;
    if (body && body.label && !dragged) {
      showNote(body.label);
    }
    dragStart = null;
    setTimeout(() => { dragged = false; }, 0);
  });

  Render.run(render);
  const runner = Runner.create();
  Runner.run(runner, engine);

  function shakeJar() {
    shakeBtn.classList.remove('shaking');
    // force reflow so animation can retrigger
    void shakeBtn.offsetWidth;
    shakeBtn.classList.add('shaking');

    noteBodies.forEach((body) => {
      const forceMagnitude = 0.025 + Math.random() * 0.02;
      Body.applyForce(body, body.position, {
        x: (Math.random() - 0.5) * forceMagnitude,
        y: -0.03 - Math.random() * 0.035
      });
      Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.35);
    });

    if (typeof gsap !== 'undefined') {
      gsap.fromTo('.jar-wrapper', { x: 0 }, { x: -6, duration: 0.05, repeat: 7, yoyo: true, ease: 'power1.inOut', onComplete: () => gsap.set('.jar-wrapper', { x: 0 }) });
    }

    const picked = messages[Math.floor(Math.random() * messages.length)];
    // wait for shake to settle, then reveal the note from bottom to top
    setTimeout(() => showNote(picked), 650);
  }

  shakeBtn.addEventListener('click', shakeJar);

  // Small entrance settle
  setTimeout(() => {
    noteBodies.forEach((body) => {
      Body.applyForce(body, body.position, {
        x: (Math.random() - 0.5) * 0.008,
        y: -0.01
      });
    });
  }, 250);
}

// Show a hint if the audio file is missing.
bgMusic.addEventListener('error', () => {
  const artist = document.querySelector('.music-artist');
  if (artist) artist.textContent = 'add an audio file to assets/audio';
});
