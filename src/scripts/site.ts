// Comportamiento del portafolio: switch Web/Juegos con transición de azulejos,
// copiar correo, galería en <dialog> y sección activa en la navegación.

type Mode = 'web' | 'games';
const root = document.documentElement;
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const currentMode = (): Mode => (root.dataset.mode === 'games' ? 'games' : 'web');

/* ───────────── Modo ───────────── */
function applyMode(mode: Mode) {
  if (mode === 'games') root.setAttribute('data-mode', 'games');
  else root.removeAttribute('data-mode');
  try { localStorage.setItem('inflvx-mode', mode); } catch {}
  const url = new URL(location.href);
  if (mode === 'games') url.searchParams.set('modo', 'juegos');
  else url.searchParams.delete('modo');
  history.replaceState(history.state, '', url);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', mode === 'games' ? '#0a1230' : '#eef3f9');
  syncSwitch();
  observeSections();
}

function syncSwitch() {
  const mode = currentMode();
  document.querySelectorAll<HTMLButtonElement>('[data-mode-btn]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.modeBtn === mode));
  });
}

/* Transición: una rejilla de azulejos cubre la pantalla en ola desde el switch,
   el mundo cambia bajo la cubierta y los azulejos se retiran como píxeles. */
let switching = false;
async function switchMode(to: Mode, origin?: HTMLElement) {
  if (switching || to === currentMode()) return;
  if (reduceMotion() || !('animate' in Element.prototype)) {
    applyMode(to);
    return;
  }
  switching = true;
  const size = window.innerWidth < 600 ? 56 : 80;
  const cols = Math.ceil(window.innerWidth / size);
  const rows = Math.ceil(window.innerHeight / size);
  const layer = document.createElement('div');
  layer.className = 'tiles';
  layer.dataset.to = to;
  layer.setAttribute('aria-hidden', 'true');
  layer.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
  layer.style.gridTemplateRows = `repeat(${rows}, 1fr)`;

  const r = origin?.getBoundingClientRect();
  const ox = r ? (r.left + r.width / 2) / size : cols;
  const oy = r ? (r.top + r.height / 2) / size : 0;
  const tiles: { el: HTMLElement; d: number }[] = [];
  let maxD = 0;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const el = document.createElement('div');
      el.className = 'tile';
      const d = Math.hypot(x + 0.5 - ox, y + 0.5 - oy);
      maxD = Math.max(maxD, d);
      tiles.push({ el, d });
      layer.appendChild(el);
    }
  }
  document.body.appendChild(layer);

  const spread = 520; // ms que tarda la ola en cruzar la pantalla
  const cover = tiles.map(({ el, d }) =>
    el.animate(
      [{ transform: 'scale(0)' }, { transform: 'scale(1.02)' }],
      { duration: 240, delay: (d / maxD) * spread, easing: 'steps(4, end)', fill: 'forwards' },
    ).finished,
  );
  await Promise.all(cover);

  applyMode(to);
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));

  const uncover = tiles.map(({ el, d }) =>
    el.animate(
      [{ transform: 'scale(1.02)' }, { transform: 'scale(0)' }],
      { duration: 240, delay: (d / maxD) * spread, easing: 'steps(4, end)', fill: 'forwards' },
    ).finished,
  );
  await Promise.all(uncover);
  layer.remove();
  switching = false;
}

document.querySelectorAll<HTMLButtonElement>('[data-mode-btn]').forEach((b) => {
  b.addEventListener('click', () => switchMode(b.dataset.modeBtn as Mode, b));
});
syncSwitch();

/* ───────────── Copiar correo ───────────── */
document.querySelectorAll<HTMLButtonElement>('[data-copy-email]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const email = btn.dataset.copyEmail ?? '';
    const label = btn.querySelector('[data-copy-label]');
    const status = btn.closest('.cell')?.querySelector('[data-copy-status]');
    let ok = false;
    try { await navigator.clipboard.writeText(email); ok = true; } catch {}
    if (!ok) {
      location.href = `mailto:${email}`;
      return;
    }
    if (label) {
      const prev = label.textContent;
      label.textContent = 'Copiado';
      btn.dataset.copied = 'true';
      setTimeout(() => { label.textContent = prev; delete btn.dataset.copied; }, 2200);
    }
    if (status) status.textContent = `Correo copiado: ${email}`;
  });
});

/* ───────────── Galería ───────────── */
type Img = { src: string; alt: string };
type GalleryItem = { title: string; description: string; tags: string[]; images: Img[]; web: string | null; repo: string | null; private: boolean };
const dialog = document.querySelector<HTMLDialogElement>('dialog.gallery');
const dataEl = document.getElementById('gallery-data');
if (dialog && dataEl) {
  const data = JSON.parse(dataEl.textContent || '{}') as Record<string, GalleryItem>;
  const $ = <T extends Element>(s: string) => dialog.querySelector<T>(s)!;
  const img = $<HTMLImageElement>('[data-g-img]');
  const count = $<HTMLElement>('[data-g-count]');
  const caption = $<HTMLElement>('[data-g-caption]');
  const thumbs = $<HTMLElement>('[data-g-thumbs]');
  const prev = $<HTMLButtonElement>('[data-g-prev]');
  const next = $<HTMLButtonElement>('[data-g-next]');
  let item: GalleryItem | null = null;
  let index = 0;
  let opener: HTMLElement | null = null;

  const show = (i: number) => {
    if (!item) return;
    index = (i + item.images.length) % item.images.length;
    const im = item.images[index];
    img.classList.remove('is-changing');
    void img.offsetWidth;
    img.classList.add('is-changing');
    img.src = im.src;
    img.alt = im.alt;
    caption.textContent = im.alt;
    count.textContent = item.images.length > 1 ? `${index + 1} / ${item.images.length}` : '1 pantalla';
    thumbs.querySelectorAll('button').forEach((b, n) => b.setAttribute('aria-current', String(n === index)));
  };

  const open = (id: string, from: HTMLElement) => {
    item = data[id];
    if (!item) return;
    opener = from;
    $<HTMLElement>('[data-g-title]').textContent = item.title;
    $<HTMLElement>('[data-g-desc]').textContent = item.description;
    const tags = $<HTMLElement>('[data-g-tags]');
    tags.replaceChildren(...item.tags.map((t) => Object.assign(document.createElement('li'), { className: 'chip', textContent: t })));
    const links = $<HTMLElement>('[data-g-links]');
    links.replaceChildren();
    const addLink = (href: string, text: string) => {
      const a = document.createElement('a');
      a.className = 'btn btn--small btn--ghost';
      a.href = href; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = text;
      links.appendChild(a);
    };
    if (item.web && /^https:\/\//.test(item.web)) addLink(item.web, 'Visitar el sitio');
    if (item.repo && /^https:\/\//.test(item.repo)) addLink(item.repo, 'Ver el código');
    if (item.private) links.appendChild(Object.assign(document.createElement('span'), { className: 'chip', textContent: 'Sistema interno de la clínica OHI: el código es privado' }));
    thumbs.replaceChildren(...item.images.map((im, n) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', `Pantalla ${n + 1}: ${im.alt}`);
      const t = document.createElement('img');
      t.src = im.src; t.alt = ''; t.loading = 'lazy';
      b.appendChild(t);
      b.addEventListener('click', () => show(n));
      return b;
    }));
    const many = item.images.length > 1;
    prev.hidden = !many; next.hidden = !many; thumbs.hidden = !many;
    show(0);
    dialog.showModal();
  };

  document.addEventListener('click', (e) => {
    const t = (e.target as Element).closest<HTMLElement>('[data-open-gallery]');
    if (t) open(t.dataset.openGallery!, t);
  });
  prev.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  $<HTMLButtonElement>('[data-g-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  dialog.addEventListener('close', () => { opener?.focus(); img.removeAttribute('src'); });
  // Deslizar con el dedo sobre la imagen para cambiar de pantalla.
  let startX = 0;
  const stage = $<HTMLElement>('[data-g-stage]');
  stage.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (item && item.images.length > 1 && Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
  });
}

/* ───────────── Sección activa ───────────── */
let sectionObserver: IntersectionObserver | null = null;
function observeSections() {
  sectionObserver?.disconnect();
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav]')].filter((a) => a.offsetParent !== null);
  const targets = links.map((a) => document.querySelector<HTMLElement>(a.hash)).filter(Boolean) as HTMLElement[];
  sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.setAttribute('aria-current', String(a.hash === `#${en.target.id}`)));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  targets.forEach((t) => sectionObserver!.observe(t));
}
observeSections();

/* Las anclas no llenan el historial: se reemplaza la URL en vez de apilarla. */
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!a || a.hash.length < 2) return;
  const target = document.querySelector(a.hash);
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
  const url = new URL(location.href);
  url.hash = a.hash;
  history.replaceState(history.state, '', url);
});

/* ───────────── Detalles ───────────── */
// La duración del puesto actual se recalcula en el navegador para no quedar desfasada entre despliegues.
document.querySelectorAll<HTMLElement>('[data-since]').forEach((el) => {
  const [y, m] = (el.dataset.since ?? '').split('-').map(Number);
  if (!y || !m) return;
  const now = new Date();
  const total = Math.max(1, (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m));
  const yy = Math.floor(total / 12), mm = total % 12;
  el.textContent = [yy ? (yy === 1 ? '1 año' : `${yy} años`) : '', mm ? (mm === 1 ? '1 mes' : `${mm} meses`) : ''].filter(Boolean).join(' y ');
});

console.log(
  '%c InflvxDev %c si puedes imaginarlo, puedes programarlo. Prueba el modo juegos: ?modo=juegos',
  'background:#1d3a78;color:#fff;font-weight:700;padding:2px 6px;border-radius:3px',
  'color:#1d3a78',
);

// La imagen que alterna en Secret-Milestones se puede pausar (también con teclado).
document.querySelectorAll<HTMLButtonElement>('[data-cycle-toggle]').forEach((b) => {
  b.addEventListener('click', () => {
    const box = b.closest('[data-cycle]');
    const paused = box?.classList.toggle('is-paused') ?? false;
    b.setAttribute('aria-pressed', String(paused));
    b.textContent = paused ? 'Reanudar' : 'Pausar';
  });
});
