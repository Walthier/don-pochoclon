/**
 * Lógica principal de la landing de Don Pochoclón.
 * Renderiza el contenido desde ../data/lore.js, maneja accesibilidad por teclado,
 * menú móvil, modales del Archivo, IntersectionObserver y lectura solo-lectura del progreso del juego.
 */

import { LORE } from '../data/lore.js';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

const prefersReducedMotion = () =>
  Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

/**
 * Escapa texto para evitar inyección HTML accidental al editar data/lore.js.
 */
function esc(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Lectura SOLO LECTURA de la clave de progreso del juego (donPochoclon_save_v1).
 * Nunca modifica ni escribe en localStorage.
 */
function readGameHighestNight() {
  try {
    const raw = window.localStorage.getItem(LORE.brand.gameSaveStorageKey);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    const n = Number(parsed?.highestCompleted);
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.min(5, Math.floor(n)));
  } catch {
    return 0;
  }
}

/* ==========================================================================
   RENDERIZADO DESDE data/lore.js
   ========================================================================== */
function renderCombos() {
  const grid = document.getElementById('combos-grid');
  if (!grid) return;

  grid.innerHTML = LORE.combos
    .map(
      (c) => `
      <article class="combo-card">
        <div class="combo-media">
          <!-- TODO: Reemplazar ${esc(c.image)} por arte final WebP en ${esc(c.todoImage)} -->
          <img
            src="${esc(c.image)}"
            alt="${esc(c.alt)}"
            width="480"
            height="300"
            loading="lazy"
          >
          <span class="combo-tag">${esc(c.tag)}</span>
        </div>
        <div class="combo-body">
          <div class="combo-head">
            <h3 class="combo-name">${esc(c.name)}</h3>
            <span class="combo-price">${esc(c.price)}</span>
          </div>
          <p class="combo-desc">${esc(c.description)}</p>
        </div>
      </article>
    `
    )
    .join('');
}

function renderPlaces() {
  const list = document.getElementById('places-strip');
  if (!list) return;
  list.innerHTML = LORE.places.map((p) => `<li>${esc(p)}</li>`).join('');
}

function renderTimeline() {
  const list = document.getElementById('timeline-list');
  if (!list) return;

  list.innerHTML = LORE.timeline
    .map((item) => {
      const stickyHtml = item.hasBetoNote
        ? `
          <aside class="beto-sticky" aria-label="${esc(LORE.betoStickyNote.heading)}">
            <span class="beto-sticky-head">${esc(LORE.betoStickyNote.heading)}</span>
            <p>${esc(LORE.betoStickyNote.body)}</p>
            <span class="beto-sticky-sig">${esc(LORE.betoStickyNote.signature)}</span>
          </aside>
        `
        : '';

      const hiringHtml = item.isHiring
        ? `
          <div class="hiring-callout">
            <strong>Se busca personal nocturno</strong>
            <a href="#cinco-noches" class="hiring-link">Ver aviso →</a>
          </div>
        `
        : '';

      return `
        <li class="timeline-item ${item.eerie ? 'is-eerie' : ''}">
          <div class="timeline-meta">
            <span class="timeline-year">${esc(item.year)}</span>
            <span class="timeline-place">${esc(item.place)}</span>
          </div>
          <h3 class="timeline-title">${esc(item.title)}</h3>
          <p class="timeline-text">${esc(item.text)}</p>
          ${stickyHtml}
          ${hiringHtml}
        </li>
      `;
    })
    .join('');
}

function renderFamily() {
  const grid = document.getElementById('family-grid');
  if (grid) {
    grid.innerHTML = LORE.family
      .map(
        (m) => `
        <article class="mascot-card">
          <div class="mascot-media">
            <!-- TODO: Reemplazar ${esc(m.image)} por arte final WebP en ${esc(m.todoImage)} -->
            <img
              src="${esc(m.image)}"
              alt="${esc(m.alt)}"
              width="400"
              height="320"
              loading="lazy"
            >
          </div>
          <div class="mascot-body">
            <span class="mascot-role">${esc(m.role)}</span>
            <h3 class="mascot-name">${esc(m.name)}</h3>
            <p class="mascot-quote">${esc(m.quote)}</p>
          </div>
        </article>
      `
      )
      .join('');
  }

  const founderSlot = document.getElementById('founder-slot');
  if (founderSlot) {
    const f = LORE.founderMascot;
    founderSlot.innerHTML = `
      <article class="founder-card" id="founder-card" tabindex="0">
        <div class="founder-media">
          <!-- TODO: Reemplazar ${esc(f.image)} por arte final WebP en ${esc(f.todoImage)} -->
          <img
            src="${esc(f.image)}"
            alt="${esc(f.alt)}"
            width="400"
            height="320"
            loading="lazy"
          >
          <span class="founder-stamp">ARCHIVO INCOMPLETO</span>
        </div>
        <div class="founder-body">
          <span class="mascot-role">${esc(f.role)}</span>
          <h3 class="mascot-name">${esc(f.name)}</h3>
          <p class="mascot-quote">${esc(f.quote)}</p>
          <p class="founder-note">${esc(f.note)}</p>
        </div>
      </article>
    `;

    // Alternativa táctil para suavizar el desenfoque sin depender solo de hover
    const founderCard = document.getElementById('founder-card');
    if (founderCard) {
      founderCard.addEventListener('click', () => {
        founderCard.classList.toggle('is-focused');
      });
    }
  }

  const staffSlot = document.getElementById('staff-mentions');
  if (staffSlot) {
    staffSlot.innerHTML = LORE.staffMentions
      .map(
        (s) => `
        <article class="staff-card">
          <h3>${esc(s.name)}</h3>
          <span class="staff-role">${esc(s.role)}</span>
          <p>${esc(s.detail)}</p>
        </article>
      `
      )
      .join('');
  }
}

function buildDocsIndex() {
  const map = new Map();
  LORE.archiveDocs.forEach((doc) => map.set(doc.id, doc));
  LORE.unlockableDocs.forEach((doc) => map.set(doc.id, doc));
  return map;
}

function renderArchive(onOpenDoc) {
  const grid = document.getElementById('archive-grid');
  if (grid) {
    grid.innerHTML = LORE.archiveDocs
      .map(
        (doc) => `
        <button type="button" class="doc-card" data-doc-id="${esc(doc.id)}">
          <span class="doc-card-stamp">${esc(doc.stamp)} · ${esc(doc.kind)}</span>
          <h3 class="doc-card-title">${esc(doc.title)}</h3>
          <p class="doc-card-preview">${esc(doc.preview)}</p>
          <span class="doc-card-cta">Abrir documento →</span>
        </button>
      `
      )
      .join('');
  }

  // Extra opcional: expedientes desbloqueables (solo lectura de donPochoclon_save_v1)
  const extraWrap = document.getElementById('archive-extra-wrap');
  if (extraWrap && LORE.unlockableDocs.length > 0) {
    const highestNight = readGameHighestNight();
    extraWrap.hidden = false;

    const cardsHtml = LORE.unlockableDocs
      .map((doc) => {
        const unlocked = highestNight >= doc.requiredNight;
        if (unlocked) {
          return `
            <button type="button" class="doc-card" data-doc-id="${esc(doc.id)}">
              <span class="doc-card-stamp">${esc(doc.stamp)} · DESBLOQUEADO</span>
              <h3 class="doc-card-title">${esc(doc.title)}</h3>
              <p class="doc-card-preview">${esc(doc.preview)}</p>
              <span class="doc-card-cta">Abrir expediente →</span>
            </button>
          `;
        }
        return `
          <div class="doc-card doc-card-locked" role="group" aria-label="Expediente sellado: requiere Noche ${doc.requiredNight}">
            <span class="doc-card-stamp">EXPEDIENTE SELLADO · NOCHE ${doc.requiredNight}</span>
            <h3 class="doc-card-title">Documento reservado</h3>
            <p class="doc-card-preview">Se desbloquea automáticamente al superar la Noche ${doc.requiredNight} en Cinco noches en Don Pochoclón (mismo navegador).</p>
          </div>
        `;
      })
      .join('');

    extraWrap.innerHTML = `
      <h3 class="archive-extra-title">Expedientes del turno noche</h3>
      <p class="archive-extra-sub">${
        highestNight >= 3
          ? `Progreso detectado en el juego (hasta Noche ${highestNight} superada).`
          : 'Si jugás Cinco noches en Don Pochoclón en este navegador, acá se destraban papeles adicionales.'
      }</p>
      <div class="archive-grid">${cardsHtml}</div>
    `;
  }

  document.querySelectorAll('[data-doc-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      onOpenDoc(btn.getAttribute('data-doc-id'), btn);
    });
  });
}

function syncStaticLoreText() {
  const j = LORE.jobSection;
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };
  setText('job-eyebrow', j.eyebrow);
  setText('job-title', j.headline);
  setText('job-details', j.details);
  setText('job-safety', j.safetyNotice);
  setText('job-platform', j.platformNotice);
  setText('job-cta', j.ctaLabel);
  setText('job-disclaimer', j.disclaimer);
  setText('footer-whisper', LORE.subtleClues.footerWhisper);
  setText('end-scroll-line', LORE.subtleClues.endScrollLine);

  const jobCta = document.getElementById('job-cta');
  if (jobCta) jobCta.href = LORE.brand.gameUrl;
}

/* ==========================================================================
   TRAMPA DE FOCO ACCESIBLE (REUTILIZADA EN DRAWER Y MODAL)
   ========================================================================== */
function trapFocus(container, event) {
  if (event.key !== 'Tab') return;
  const focusables = [...container.querySelectorAll(FOCUSABLE_SELECTOR)].filter(
    (el) => el.offsetParent !== null
  );
  if (focusables.length === 0) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

/* ==========================================================================
   MENÚ HAMBURGUESA MÓVIL
   ========================================================================== */
function setupMobileDrawer() {
  const toggleBtn = document.getElementById('menu-toggle');
  const closeBtn = document.getElementById('drawer-close');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  if (!toggleBtn || !closeBtn || !drawer || !backdrop) return;

  let isOpen = false;

  const openDrawer = () => {
    isOpen = true;
    drawer.hidden = false;
    backdrop.hidden = false;
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('scroll-locked');
    closeBtn.focus();
  };

  const closeDrawer = (restoreFocus = true) => {
    if (!isOpen) return;
    isOpen = false;
    drawer.hidden = true;
    backdrop.hidden = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('scroll-locked');
    if (restoreFocus) toggleBtn.focus();
  };

  toggleBtn.addEventListener('click', () => {
    if (isOpen) closeDrawer(true);
    else openDrawer();
  });

  closeBtn.addEventListener('click', () => closeDrawer(true));
  backdrop.addEventListener('click', () => closeDrawer(true));

  drawer.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => closeDrawer(false));
  });

  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeDrawer(true);
    } else {
      trapFocus(drawer, e);
    }
  });

  window.addEventListener('resize', () => {
    if (isOpen && window.innerWidth >= 980) {
      closeDrawer(false);
    }
  });
}

/* ==========================================================================
   MODAL ACCESIBLE DEL ARCHIVO
   ========================================================================== */
function setupArchiveModal(docsMap) {
  const backdrop = document.getElementById('doc-modal-backdrop');
  const modal = document.getElementById('doc-modal');
  const closeBtn = document.getElementById('doc-modal-close');
  const scrollBox = document.getElementById('doc-modal-scroll');
  const stampEl = document.getElementById('doc-modal-stamp');
  const kindEl = document.getElementById('doc-modal-kind');
  const titleEl = document.getElementById('doc-modal-title');
  const metaEl = document.getElementById('doc-modal-meta');
  const bodyEl = document.getElementById('doc-modal-body');
  const sigEl = document.getElementById('doc-modal-signature');

  let isOpen = false;
  let openerEl = null;

  const openModal = (docId, triggerBtn) => {
    const doc = docsMap.get(docId);
    if (!doc || !backdrop || !modal) return;
    openerEl = triggerBtn || document.activeElement;

    stampEl.textContent = doc.stamp;
    kindEl.textContent = doc.kind;
    titleEl.textContent = doc.title;
    metaEl.textContent = doc.meta;
    bodyEl.innerHTML = doc.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');
    sigEl.textContent = doc.signature || '';

    backdrop.hidden = false;
    isOpen = true;
    document.body.classList.add('scroll-locked');
    if (scrollBox) scrollBox.scrollTop = 0;
    closeBtn.focus();
  };

  const closeModal = () => {
    if (!isOpen) return;
    isOpen = false;
    backdrop.hidden = true;
    document.body.classList.remove('scroll-locked');
    if (openerEl && typeof openerEl.focus === 'function') {
      openerEl.focus();
    }
    openerEl = null;
  };

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
    } else {
      trapFocus(modal, e);
    }
  });

  return openModal;
}

/* ==========================================================================
   ANIMACIONES AL SCROLL (IntersectionObserver) Y PISTAS TÁCTILES
   ========================================================================== */
function setupScrollReveal() {
  const targets = [...document.querySelectorAll('.timeline-item'), document.getElementById('end-scroll-line')].filter(
    Boolean
  );

  if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

function setupSubtleWhisper() {
  const whisper = document.getElementById('footer-whisper');
  if (!whisper) return;
  whisper.addEventListener('click', () => {
    const active = whisper.classList.toggle('is-revealed');
    whisper.setAttribute('aria-pressed', String(active));
  });
}

/* ==========================================================================
   INICIALIZACIÓN
   ========================================================================== */
function init() {
  syncStaticLoreText();
  renderCombos();
  renderPlaces();
  renderTimeline();
  renderFamily();

  const docsMap = buildDocsIndex();
  const openModal = setupArchiveModal(docsMap);
  renderArchive(openModal);

  setupMobileDrawer();
  setupScrollReveal();
  setupSubtleWhisper();
}

init();
