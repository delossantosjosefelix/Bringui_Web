/* ==========================================================================
   LÓGICA PRINCIPAL DE BRINGUI WEB (JavaScript puro y fácil de entender)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const DATA = window.BRINGUI_DATA;
  if (!DATA) return;

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  /* ------------------------------------------------------------------------
     1. BOTONES DE APP STORE & GOOGLE PLAY
     ------------------------------------------------------------------------ */
  function renderStoreBadges() {
    const containers = document.querySelectorAll('[data-store-badges]');
    containers.forEach((box) => {
      const variantClass =
        box.getAttribute('data-store-badges') === 'glass' ? ' store-btn--glass' : '';
      box.innerHTML = `
        <a
          href="${DATA.links.ios}"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="cta-app-store"
          aria-label="Descargar Bringui en App Store (iOS)"
          class="btn-tactile store-btn${variantClass}"
        >
          <svg width="22" height="26" viewBox="0 0 24 28" fill="currentColor" aria-hidden="true">
            <path d="M19.66 14.8c-.03-3.16 2.58-4.68 2.7-4.75-1.47-2.15-3.76-2.44-4.57-2.47-1.93-.2-3.79 1.15-4.77 1.15-.99 0-2.5-1.13-4.12-1.1-2.1.03-4.05 1.24-5.13 3.12-2.2 3.81-.56 9.45 1.57 12.54 1.05 1.51 2.29 3.21 3.92 3.15 1.58-.06 2.18-1.02 4.09-1.02 1.91 0 2.46 1.02 4.12.99 1.71-.03 2.78-1.53 3.82-3.05 1.21-1.76 1.71-3.47 1.74-3.56-.04-.02-3.34-1.28-3.37-5Zm-3.13-9.22c.86-1.05 1.44-2.5 1.28-3.95-1.24.05-2.75.83-3.64 1.87-.79.92-1.49 2.4-1.3 3.82 1.38.11 2.8-.7 3.66-1.74Z" />
          </svg>
          <span class="store-btn-text">
            <span class="store-btn-sub">Disponible en</span>
            <span class="store-btn-title">App Store</span>
          </span>
        </a>

        <a
          href="${DATA.links.android}"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="cta-google-play"
          aria-label="Descargar Bringui en Google Play (Android)"
          class="btn-tactile store-btn${variantClass}"
        >
          <svg width="22" height="24" viewBox="0 0 24 26" fill="none" aria-hidden="true">
            <path d="M1.2 1.3C.9 1.6.7 2.1.7 2.7v20.6c0 .6.2 1.1.5 1.4l.1.1 11.6-11.6v-.3L1.3 1.2l-.1.1Z" fill="#32BBFF" />
            <path d="m16.7 17-3.8-3.8v-.3l3.8-3.9.1.1 4.6 2.6c1.3.7 1.3 1.9 0 2.6l-4.6 2.6-.1.1Z" fill="#FFBC00" />
            <path d="M16.8 16.9 12.9 13 1.2 24.7c.4.4 1.1.5 1.9 0l13.7-7.8Z" fill="#FF3A44" />
            <path d="M16.8 9.1 3.1 1.3C2.3.8 1.6.9 1.2 1.3L12.9 13l3.9-3.9Z" fill="#00F076" />
          </svg>
          <span class="store-btn-text">
            <span class="store-btn-sub">Disponible en</span>
            <span class="store-btn-title">Google Play</span>
          </span>
        </a>
      `;
    });
  }

  /* ------------------------------------------------------------------------
     2. MENÚ MÓVIL + NAVBAR DINÁMICO AL SCROLL
     ------------------------------------------------------------------------ */
  let syncNavbarScroll = () => { };

  function initNavbarScroll() {
    const navbar = document.getElementById('main-navbar');
    if (!navbar) return;
    if (navbar.classList.contains('navbar--solid')) return;

    syncNavbarScroll = (scrollTop = window.scrollY) => {
      navbar.classList.toggle('is-scrolled', scrollTop > 36);
    };

    syncNavbarScroll(window.scrollY);
    window.addEventListener('scroll', () => syncNavbarScroll(window.scrollY), { passive: true });
  }

  function initMobileMenu() {
    const navbar = document.getElementById('main-navbar');
    const btn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    if (!btn || !drawer) return;

    function closeMenu() {
      drawer.classList.remove('is-open');
      if (navbar) navbar.classList.remove('is-menu-open');
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Abrir menú');
      btn.innerHTML = '<i data-lucide="menu" width="20" height="20" aria-hidden="true"></i>';
      refreshIcons();
    }

    btn.addEventListener('click', () => {
      const opening = !drawer.classList.contains('is-open');
      if (opening) {
        drawer.classList.add('is-open');
        if (navbar) navbar.classList.add('is-menu-open');
        btn.setAttribute('aria-expanded', 'true');
        btn.setAttribute('aria-label', 'Cerrar menú');
        btn.innerHTML = '<i data-lucide="x" width="20" height="20" aria-hidden="true"></i>';
        refreshIcons();
      } else {
        closeMenu();
      }
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. FUNCIONES DE LA APP (MANO + 4 PILARES CON CAMBIO SUAVE)
     ------------------------------------------------------------------------ */
  function initServicesSection() {
    const section = document.getElementById('servicios');
    const colLeft = document.getElementById('features-col-left');
    const colRight = document.getElementById('features-col-right');
    const screenTrack = document.getElementById('features-screen-track');
    if (!section || !colLeft || !colRight || !screenTrack) return;

    const services = DATA.services;
    const CYCLE_MS = 5000;
    const RING_CIRCUMFERENCE = 128.805;

    let activeIndex = 0;
    let resetTimer = null;
    let cycleStart = performance.now();
    let inView = !('IntersectionObserver' in window);
    let rafId = 0;
    let pausedAt = null;
    let activeBtn = null;
    let activeRingFg = null;

    function syncActiveRefs() {
      activeBtn = section.querySelector('[data-feature-index].is-active');
      activeRingFg = activeBtn ? activeBtn.querySelector('.feature-ring-fg') : null;
    }

    function setRingProgress(btn, progress, ringFg = null) {
      if (!btn) return;
      const clamped = Math.max(0, Math.min(1, progress));
      btn.style.setProperty('--progress', clamped.toFixed(3));
      const fg = ringFg || btn.querySelector('.feature-ring-fg');
      if (fg) {
        fg.style.strokeDashoffset = (RING_CIRCUMFERENCE * (1 - clamped)).toFixed(2);
      }
    }

    function buildFeatureItem(svc, idx) {
      const active = idx === activeIndex % services.length;
      return `
        <button
          type="button"
          data-feature-index="${idx}"
          data-testid="service-tab-${svc.id}"
          aria-pressed="${active}"
          class="btn-tactile feature-item ${active ? 'is-active' : ''}"
        >
          <div class="feature-head">
            <span class="feature-icon-wrap" aria-hidden="true">
              <svg class="feature-icon-ring" viewBox="0 0 44 44" width="44" height="44">
                <circle class="feature-ring-bg" cx="22" cy="22" r="20.5" />
                <circle class="feature-ring-fg" cx="22" cy="22" r="20.5" />
              </svg>
              <span class="feature-icon-badge">
                <i data-lucide="${svc.icon}" width="18" height="18"></i>
              </span>
            </span>
            <h3 class="feature-title">${svc.label}</h3>
          </div>
          <p class="feature-desc">${svc.description}</p>
        </button>
      `;
    }

    function renderColumns() {
      colLeft.innerHTML = services
        .slice(0, 2)
        .map((svc, i) => buildFeatureItem(svc, i))
        .join('');
      colRight.innerHTML = services
        .slice(2, 4)
        .map((svc, i) => buildFeatureItem(svc, i + 2))
        .join('');

      section.querySelectorAll('[data-feature-index]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-feature-index'));
          goToSlide(idx, true);
        });
      });

      refreshIcons();
    }

    function buildSlideHtml(svc) {
      if (svc.screenshotSrc) {
        return `
          <div class="features-screen-slide">
            <img
              src="${svc.screenshotSrc}"
              alt="Pantalla de ${svc.label} en la app Bringui"
              class="features-screen-img"
              loading="lazy"
              decoding="async"
            />
          </div>
        `;
      }
      return `
        <div class="features-screen-slide">
          <div class="screen-card">
            <div class="screen-card-top">
              <span class="screen-card-brand">
                <img src="assets/logo-camel-orange.png" alt="" width="16" height="16" loading="lazy" decoding="async" aria-hidden="true" />
                <span>${svc.label}</span>
              </span>
              <span class="screen-card-pill font-mono-data">${svc.eta}</span>
            </div>
            <div class="screen-card-photo">
              <img src="${svc.photoSrc}" alt="${svc.photoAlt}" loading="lazy" decoding="async" />
            </div>
            <div>
              <p class="screen-card-title">${svc.merchantTitle}</p>
              <p class="screen-card-sub">${svc.merchantMeta}</p>
            </div>
            <div class="screen-card-cta">
              <span>Pedir ahora</span>
              <span class="font-mono-data">${svc.priceLabel}</span>
            </div>
          </div>
        </div>
      `;
    }

    function renderSlides() {
      // Clonamos el primer slide al final para que el scroll hacia arriba sea infinito sin rebobinar
      const slides = [...services, services[0]];
      screenTrack.innerHTML = slides.map(buildSlideHtml).join('');
    }

    function updateActiveButtons() {
      const normalized = activeIndex % services.length;
      section.querySelectorAll('[data-feature-index]').forEach((btn) => {
        const idx = Number(btn.getAttribute('data-feature-index'));
        const isActive = idx === normalized;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
        if (!isActive) {
          setRingProgress(btn, 0);
        }
      });
      syncActiveRefs();
    }

    function applyTrackTransform(slideIndex, instant = false) {
      if (instant) {
        screenTrack.classList.add('is-instant');
      } else {
        screenTrack.classList.remove('is-instant');
      }
      screenTrack.style.transform = `translate3d(0, -${slideIndex * 100}%, 0)`;
      if (instant) {
        void screenTrack.offsetHeight;
        screenTrack.classList.remove('is-instant');
      }
    }

    function goToSlide(targetIdx, fromUser = false) {
      if (resetTimer) {
        window.clearTimeout(resetTimer);
        resetTimer = null;
      }

      if (fromUser) {
        activeIndex = targetIdx % services.length;
        applyTrackTransform(activeIndex, false);
        updateActiveButtons();
        cycleStart = performance.now();
        pausedAt = null;
        setRingProgress(activeBtn, 0, activeRingFg);
        return;
      }

      const nextIndex = activeIndex + 1;
      activeIndex = nextIndex;
      applyTrackTransform(nextIndex, false);
      updateActiveButtons();
      cycleStart = performance.now();

      if (nextIndex === services.length) {
        resetTimer = window.setTimeout(() => {
          activeIndex = 0;
          applyTrackTransform(0, true);
        }, 560);
      }
    }

    renderColumns();
    renderSlides();
    syncActiveRefs();
    applyTrackTransform(0, true);

    function tick(now) {
      if (!inView || document.hidden) {
        rafId = 0;
        return;
      }

      const elapsed = now - cycleStart;
      const progress = Math.max(0, Math.min(1, elapsed / CYCLE_MS));
      setRingProgress(activeBtn, progress, activeRingFg);

      if (elapsed >= CYCLE_MS) {
        goToSlide(activeIndex + 1, false);
      }

      rafId = window.requestAnimationFrame(tick);
    }

    function startLoop() {
      if (rafId || !inView || document.hidden) return;
      if (pausedAt !== null) {
        cycleStart += performance.now() - pausedAt;
        pausedAt = null;
      }
      rafId = window.requestAnimationFrame(tick);
    }

    function pauseLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (pausedAt === null) {
        pausedAt = performance.now();
      }
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            inView = entry.isIntersecting;
            if (inView) {
              startLoop();
            } else {
              pauseLoop();
            }
          });
        },
        { threshold: 0.08 }
      );
      io.observe(section);
    } else {
      startLoop();
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        pauseLoop();
      } else {
        startLoop();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. CÓMO FUNCIONA (TRES PASOS + MASCOTA)
     ------------------------------------------------------------------------ */
  function initHowItWorks() {
    const stepsEl = document.getElementById('steps-list');
    if (!stepsEl) return;

    stepsEl.innerHTML = DATA.steps
      .map(
        (step) => `
          <li class="step-row" data-testid="step-item-${step.id}">
            <span class="step-anchor" aria-hidden="true"></span>
            <span class="step-number">0${step.number}.</span>
            <div class="step-body">
              <h3 class="step-title">${step.title}</h3>
              <p class="step-desc">${step.description}</p>
            </div>
          </li>
        `
      )
      .join('');
  }

  function getRelativeCenter(el, container) {
    let x = el.offsetWidth / 2;
    let y = el.offsetHeight / 2;
    let node = el;
    while (node && node !== container) {
      x += node.offsetLeft;
      y += node.offsetTop;
      node = node.offsetParent;
    }
    return { x, y };
  }

  function setupStepsTrail() {
    const journey = document.getElementById('steps-journey');
    const svg = document.getElementById('steps-trail-svg');
    const basePath = document.getElementById('steps-trail-base');
    const activePath = document.getElementById('steps-trail-active');
    const maskPath = document.getElementById('steps-trail-mask-path');
    const stopsGroup = document.getElementById('steps-trail-stops');
    if (!journey || !svg || !basePath || !activePath || !maskPath || !stopsGroup) return;

    let trailTween = null;
    let rafId = 0;

    function buildAndAnimate() {
      const anchors = [...journey.querySelectorAll('.step-anchor')];
      if (anchors.length < 3) return;

      const width = journey.clientWidth || 1;
      const height = journey.clientHeight || 1;
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

      const maskEl = document.getElementById('steps-trail-mask');
      if (maskEl) {
        maskEl.setAttribute('x', '-40');
        maskEl.setAttribute('y', '-40');
        maskEl.setAttribute('width', String(width + 80));
        maskEl.setAttribute('height', String(height + 80));
      }

      const [p0, p1, p2] = anchors.map((anchor) => getRelativeCenter(anchor, journey));
      const dy1 = p1.y - p0.y;
      const dy2 = p2.y - p1.y;
      const isDesktop = window.innerWidth >= 1024;

      const d = isDesktop
        ? [
          `M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)}`,
          `C ${(p0.x - 4).toFixed(1)} ${(p0.y + dy1 * 0.58).toFixed(1)}, ${(p1.x - 2).toFixed(1)} ${(p1.y - dy1 * 0.48).toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`,
          `C ${(p1.x + 2).toFixed(1)} ${(p1.y + dy2 * 0.56).toFixed(1)}, ${(p2.x - 2).toFixed(1)} ${(p2.y - dy2 * 0.52).toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`,
        ].join(' ')
        : [
          `M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)}`,
          `C ${(p0.x - 8).toFixed(1)} ${(p0.y + dy1 * 0.45).toFixed(1)}, ${(p1.x + 8).toFixed(1)} ${(p1.y - dy1 * 0.45).toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`,
          `C ${(p1.x + 8).toFixed(1)} ${(p1.y + dy2 * 0.45).toFixed(1)}, ${(p2.x - 8).toFixed(1)} ${(p2.y - dy2 * 0.45).toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`,
        ].join(' ');

      basePath.setAttribute('d', d);
      activePath.setAttribute('d', d);
      maskPath.setAttribute('d', d);

      const svgNS = 'http://www.w3.org/2000/svg';
      stopsGroup.innerHTML = '';
      const stopEls = [p0, p1, p2].map((pt) => {
        const g = document.createElementNS(svgNS, 'g');
        g.setAttribute('class', 'steps-trail-stop');

        const ring = document.createElementNS(svgNS, 'circle');
        ring.setAttribute('class', 'steps-trail-stop-ring');
        ring.setAttribute('cx', pt.x.toFixed(1));
        ring.setAttribute('cy', pt.y.toFixed(1));
        ring.setAttribute('r', '9');

        const core = document.createElementNS(svgNS, 'circle');
        core.setAttribute('class', 'steps-trail-stop-core');
        core.setAttribute('cx', pt.x.toFixed(1));
        core.setAttribute('cy', pt.y.toFixed(1));
        core.setAttribute('r', '4.8');

        g.appendChild(ring);
        g.appendChild(core);
        stopsGroup.appendChild(g);
        return g;
      });

      const thresholds = [0.02, 0.48, 0.94];
      const updateStops = (progress) => {
        stopEls.forEach((g, idx) => {
          g.classList.toggle('is-reached', progress >= thresholds[idx]);
        });
      };

      if (trailTween) {
        if (trailTween.scrollTrigger) trailTween.scrollTrigger.kill();
        trailTween.kill();
        trailTween = null;
      }

      if (!window.gsap || !window.ScrollTrigger) {
        maskPath.style.strokeDasharray = 'none';
        maskPath.style.strokeDashoffset = '0';
        updateStops(1);
        return;
      }

      const totalLen = maskPath.getTotalLength();
      maskPath.style.strokeDasharray = String(totalLen);

      trailTween = window.gsap.fromTo(
        maskPath,
        { strokeDashoffset: totalLen },
        {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '#steps-journey',
            start: 'top 74%',
            end: 'bottom 68%',
            scrub: 0.55,
            onUpdate: (self) => updateStops(self.progress),
          },
        }
      );

      updateStops(trailTween.scrollTrigger ? trailTween.scrollTrigger.progress : 0);
    }

    buildAndAnimate();

    const scheduleRebuild = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        buildAndAnimate();
      });
    };

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(scheduleRebuild);
      ro.observe(journey);
    } else {
      window.addEventListener('resize', scheduleRebuild);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleRebuild).catch(() => { });
    }
  }

  /* ------------------------------------------------------------------------
     8. MAPA INTERACTIVO MINIMALISTA DE JARABACOA (MAPLIBRE GL + POSITRON)
     Carga diferida al acercarse a #mapa para no bloquear el arranque inicial.
     ------------------------------------------------------------------------ */
  let mapLibreLoaderPromise = null;

  function loadMapLibreAssets() {
    if (window.maplibregl) return Promise.resolve();
    if (mapLibreLoaderPromise) return mapLibreLoaderPromise;

    mapLibreLoaderPromise = new Promise((resolve, reject) => {
      const CSS_HREF = 'https://unpkg.com/maplibre-gl@5.3.0/dist/maplibre-gl.css';
      const JS_SRC = 'https://unpkg.com/maplibre-gl@5.3.0/dist/maplibre-gl.js';

      if (!document.querySelector(`link[href="${CSS_HREF}"]`)) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = CSS_HREF;
        document.head.appendChild(link);
      }

      const existingScript = document.querySelector(`script[src="${JS_SRC}"]`);
      if (existingScript) {
        existingScript.addEventListener('load', () => resolve(), { once: true });
        existingScript.addEventListener('error', reject, { once: true });
        return;
      }

      const script = document.createElement('script');
      script.src = JS_SRC;
      script.async = true;
      script.addEventListener('load', () => resolve(), { once: true });
      script.addEventListener('error', reject, { once: true });
      document.body.appendChild(script);
    });

    return mapLibreLoaderPromise;
  }

  function initJarabacoaInteractiveMap() {
    const panelEl = document.getElementById('coverage-map-panel');
    const canvasEl = document.getElementById('jarabacoa-interactive-map');
    if (!panelEl || !canvasEl) return;

    function hasWebGL() {
      try {
        const c = document.createElement('canvas');
        return !!(c.getContext('webgl2') || c.getContext('webgl'));
      } catch {
        return false;
      }
    }

    if (!hasWebGL()) return;

    let mounted = false;

    function mountMap() {
      if (mounted || !window.maplibregl) return;
      mounted = true;

      try {
        const JARABACOA_COORDS = [-70.6400, 19.1168];
        const map = new window.maplibregl.Map({
          container: canvasEl,
          style: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
          center: JARABACOA_COORDS,
          zoom: 13.8,
          minZoom: 11.5,
          maxZoom: 17,
          cooperativeGestures: true,
          attributionControl: false,
        });

        map.addControl(
          new window.maplibregl.NavigationControl({ showCompass: false }),
          'bottom-left'
        );

        const pinBtn = document.createElement('button');
        pinBtn.type = 'button';
        pinBtn.setAttribute('aria-label', 'Jarabacoa, cobertura Bringui');
        pinBtn.style.cssText =
          'width:18px;height:18px;border-radius:9999px;background:#ff7a1a;border:3px solid #ffffff;box-shadow:0 4px 14px rgba(17,18,20,0.28);cursor:pointer;';
        pinBtn.addEventListener('click', () => {
          map.flyTo({ center: JARABACOA_COORDS, zoom: 14.3, duration: 650 });
        });

        new window.maplibregl.Marker({ element: pinBtn })
          .setLngLat(JARABACOA_COORDS)
          .addTo(map);

        map.on('load', () => {
          canvasEl.classList.add('is-ready');
        });

        map.on('error', () => {
          canvasEl.classList.remove('is-ready');
        });

        if ('ResizeObserver' in window) {
          const ro = new ResizeObserver(() => map.resize());
          ro.observe(panelEl);
        }
      } catch {
        // Mantiene el plano vectorial de respaldo si WebGL o red no responden
      }
    }

    if (window.maplibregl) {
      mountMap();
      return;
    }

    const triggerLoad = () => {
      loadMapLibreAssets().then(mountMap).catch(() => { });
    };

    if ('IntersectionObserver' in window) {
      const targetEl = document.getElementById('mapa') || panelEl;
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            io.disconnect();
            triggerLoad();
          }
        },
        { rootMargin: '700px 0px' }
      );
      io.observe(targetEl);
    } else {
      triggerLoad();
    }
  }

  /* ------------------------------------------------------------------------
     9. NUESTRAS REDES (CARRUSEL 3D DE REELS DE INSTAGRAM)
     ------------------------------------------------------------------------ */
  function getInstagramEmbedUrl(url) {
    if (!url) return null;
    const match = String(url).match(/instagram\.com\/(?:reels?|p)\/([A-Za-z0-9_-]+)/i);
    if (!match) return null;
    const isReel = /\/reels?\//i.test(url);
    return `https://www.instagram.com/${isReel ? 'reel' : 'p'}/${match[1]}/embed/`;
  }

  function getCircularOffset(index, activeIndex, total) {
    let diff = (index - activeIndex + total) % total;
    if (diff > total / 2) diff -= total;
    if (total <= 4 && Math.abs(diff) >= 2) return 'hidden';
    if (diff < -2 || diff > 2) return 'hidden';
    return String(diff);
  }

  function initSocialReelsCarousel() {
    const carouselEl = document.getElementById('reels-carousel');
    const stageEl = document.getElementById('reels-stage');
    const dotsEl = document.getElementById('reels-dots');
    const prevBtn = document.getElementById('reels-prev');
    const nextBtn = document.getElementById('reels-next');
    const posts = Array.isArray(DATA.socialPosts) ? DATA.socialPosts : [];
    if (!carouselEl || !stageEl || !dotsEl || posts.length === 0) return;

    let activeIndex = 0;

    stageEl.innerHTML = posts
      .map((post, idx) => {
        const isPost = post.type === 'post';
        const actionHtml = isPost
          ? `
              <a
                href="${post.url}"
                target="_blank"
                rel="noreferrer"
                class="reel-open-link"
                aria-label="Ver publicación en Instagram"
              >
                <i data-lucide="arrow-up-right" width="16" height="16" aria-hidden="true"></i>
              </a>
            `
          : `
              <button
                type="button"
                class="reel-play-btn"
                data-reel-play="${idx}"
                aria-label="Reproducir publicación de Instagram ${idx + 1}"
              >
                <i data-lucide="play" width="22" height="22" aria-hidden="true"></i>
              </button>
            `;

        return `
          <article
            class="reel-slide"
            data-reel-index="${idx}"
            data-post-type="${isPost ? 'post' : 'video'}"
            data-offset="${getCircularOffset(idx, activeIndex, posts.length)}"
            data-testid="reel-slide-${idx}"
          >
            <div class="reel-poster-layer">
              <img
                src="${post.cover}"
                alt="${post.alt || 'Publicación de Bringui en Instagram'}"
                class="reel-cover-img"
                loading="lazy"
                decoding="async"
              />
              <div class="reel-scrim" aria-hidden="true"></div>
              <span class="reel-ig-badge" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="3" width="18" height="18" rx="5"></rect>
                  <circle cx="12" cy="12" r="4"></circle>
                  <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"></circle>
                </svg>
              </span>
              ${actionHtml}
            </div>

            <div class="reel-player-layer"></div>
          </article>
        `;
      })
      .join('');

    dotsEl.innerHTML = posts
      .map(
        (_, idx) => `
          <button
            type="button"
            role="tab"
            class="reels-dot ${idx === activeIndex ? 'is-active' : ''}"
            data-reel-dot="${idx}"
            aria-selected="${idx === activeIndex}"
            aria-label="Ver publicación ${idx + 1}"
          ></button>
        `
      )
      .join('');

    const slideEls = [...stageEl.querySelectorAll('.reel-slide')];
    const dotEls = [...dotsEl.querySelectorAll('.reels-dot')];

    function stopActivePlayer() {
      carouselEl.classList.remove('has-playing');
      slideEls.forEach((slide) => {
        if (!slide.classList.contains('is-playing')) return;
        slide.classList.remove('is-playing');
        const closeBtn = slide.querySelector(':scope > .reel-close-btn');
        if (closeBtn) closeBtn.remove();
        const layer = slide.querySelector('.reel-player-layer');
        if (layer) layer.innerHTML = '';
      });
    }

    function syncSlides() {
      const n = posts.length;
      slideEls.forEach((slide, idx) => {
        const offset = getCircularOffset(idx, activeIndex, n);
        slide.setAttribute('data-offset', offset);
        slide.setAttribute('aria-hidden', offset === '0' ? 'false' : 'true');
      });

      dotEls.forEach((dot, idx) => {
        const active = idx === activeIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
      });
    }

    function goToSlide(nextIdx) {
      const normalized = ((nextIdx % posts.length) + posts.length) % posts.length;
      if (normalized === activeIndex) return;
      stopActivePlayer();
      activeIndex = normalized;
      syncSlides();
    }

    function playSlide(idx) {
      const post = posts[idx];
      const slide = slideEls[idx];
      if (!post || !slide) return;

      const playerLayer = slide.querySelector('.reel-player-layer');
      if (!playerLayer) return;

      const embedUrl = getInstagramEmbedUrl(post.url);
      if (!post.videoSrc && !embedUrl) {
        if (post.url) window.open(post.url, '_blank', 'noopener,noreferrer');
        return;
      }

      stopActivePlayer();

      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'reel-close-btn';
      closeBtn.setAttribute('aria-label', 'Cerrar reproductor');
      closeBtn.innerHTML = '<i data-lucide="x" width="16" height="16" aria-hidden="true"></i>';
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        stopActivePlayer();
      });

      playerLayer.innerHTML = '';

      if (post.videoSrc) {
        const video = document.createElement('video');
        video.className = 'reel-embed-video';
        video.src = post.videoSrc;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        playerLayer.appendChild(video);
      } else {
        const iframe = document.createElement('iframe');
        iframe.className = 'reel-embed-frame';
        iframe.src = embedUrl;
        iframe.setAttribute('scrolling', 'no');
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        iframe.allow = 'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share';
        iframe.setAttribute('allowfullscreen', '');
        iframe.loading = 'eager';
        iframe.title = post.alt || 'Publicación de Instagram de Bringui';
        playerLayer.appendChild(iframe);
      }

      slide.appendChild(closeBtn);
      slide.classList.add('is-playing');
      carouselEl.classList.add('has-playing');
      refreshIcons();
    }

    stageEl.addEventListener('click', (e) => {
      if (e.target.closest('.reel-open-link')) return;

      const playBtn = e.target.closest('[data-reel-play]');
      if (playBtn) {
        e.stopPropagation();
        const idx = Number(playBtn.getAttribute('data-reel-play'));
        if (idx === activeIndex) {
          playSlide(idx);
        } else {
          goToSlide(idx);
        }
        return;
      }

      const slide = e.target.closest('.reel-slide');
      if (!slide) return;
      const idx = Number(slide.getAttribute('data-reel-index'));
      if (idx !== activeIndex) {
        goToSlide(idx);
      } else if (posts[idx]?.type === 'post' && posts[idx]?.url) {
        window.open(posts[idx].url, '_blank', 'noopener,noreferrer');
      }
    });

    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(activeIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(activeIndex + 1));

    dotsEl.addEventListener('click', (e) => {
      const dot = e.target.closest('[data-reel-dot]');
      if (!dot) return;
      goToSlide(Number(dot.getAttribute('data-reel-dot')));
    });

    carouselEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(activeIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToSlide(activeIndex + 1);
      }
    });

    // Soporte táctil y arrastre horizontal limpio en el carrusel 3D
    let pointerStartX = null;
    stageEl.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, iframe, video')) return;
      pointerStartX = e.clientX;
    });

    stageEl.addEventListener('pointerup', (e) => {
      if (pointerStartX === null) return;
      const dx = e.clientX - pointerStartX;
      pointerStartX = null;
      if (Math.abs(dx) < 42) return;
      goToSlide(dx < 0 ? activeIndex + 1 : activeIndex - 1);
    });

    stageEl.addEventListener('pointercancel', () => {
      pointerStartX = null;
    });

    syncSlides();
    refreshIcons();
  }

  /* ------------------------------------------------------------------------
     10. SCROLL SUAVE (LENIS) + ANIMACIONES GSAP SCROLLTRIGGER
     ------------------------------------------------------------------------ */
  function initSmoothScrollAndAnimations() {
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }

    if (window.Lenis) {
      const lenis = new window.Lenis({
        autoRaf: false,
        lerp: 0.085,
        anchors: true,
        respectReducedMotion: false,
      });

      lenis.on('scroll', (instance) => {
        document.documentElement.style.setProperty('--scroll-progress', String(instance.progress));
        syncNavbarScroll(instance.scroll);
        if (window.ScrollTrigger) window.ScrollTrigger.update();
      });

      if (window.gsap) {
        window.gsap.ticker.add((time) => {
          lenis.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (time) => {
          lenis.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }
    }

    if (!document.getElementById('inicio') || !window.gsap || !window.ScrollTrigger) return;

    const gsap = window.gsap;

    // Entrada limpia del Hero
    gsap.from('.hero-stagger', {
      y: 20,
      duration: 0.55,
      stagger: 0.07,
      ease: 'power3.out',
      clearProps: 'transform',
    });

    // Entrada + flotación sutil del teléfono del Hero
    gsap.from('#hero-phone-showcase', {
      y: 26,
      duration: 0.75,
      ease: 'power3.out',
      clearProps: 'transform',
    });

    gsap.fromTo(
      '.hero-phone-img',
      { y: 0 },
      {
        y: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: '#inicio',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      }
    );

    // Transición y profundidad entre "Tu día no viene por partes" y "Tres pasos. Ya."
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      gsap.fromTo(
        '.features-hand-rig',
        { y: 0 },
        {
          y: 28,
          ease: 'none',
          scrollTrigger: {
            trigger: '#servicios',
            start: 'center center',
            end: 'bottom top',
            scrub: 0.65,
          },
        }
      );

      gsap.fromTo(
        '.features-col--left, .features-col--right',
        { y: 0 },
        {
          y: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: '#servicios',
            start: 'center center',
            end: 'bottom top',
            scrub: 0.65,
          },
        }
      );
    });

    gsap.fromTo(
      '.how-sheet',
      { y: 24 },
      {
        y: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '#como-funciona',
          start: 'top 96%',
          end: 'top 42%',
          scrub: 0.6,
        },
      }
    );

    gsap.from('.how-mascot-col', {
      y: 26,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#como-funciona',
        start: 'top 80%',
        once: true,
      },
    });

    gsap.fromTo(
      '#how-mascot-stage',
      { y: 14 },
      {
        y: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: '#como-funciona',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.75,
        },
      }
    );

    gsap.from('.how-heading', {
      y: 20,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#como-funciona',
        start: 'top 80%',
        once: true,
      },
    });

    gsap.from('#steps-list .step-row', {
      y: 22,
      opacity: 0,
      duration: 0.58,
      stagger: 0.11,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#steps-list',
        start: 'top 84%',
        once: true,
      },
    });

    gsap.from('.coverage-copy', {
      y: 20,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#mapa',
        start: 'top 80%',
        once: true,
      },
    });

    gsap.from('.coverage-scooter-col', {
      y: 24,
      opacity: 0,
      duration: 0.72,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#mapa',
        start: 'top 78%',
        once: true,
      },
    });

    gsap.fromTo(
      '#coverage-scooter-stage',
      { y: 8 },
      {
        y: -4,
        ease: 'none',
        scrollTrigger: {
          trigger: '#mapa',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.75,
        },
      }
    );

    gsap.from('.socials-header', {
      y: 22,
      opacity: 0,
      duration: 0.62,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#redes',
        start: 'top 82%',
        once: true,
      },
    });

    gsap.from('#reels-carousel', {
      y: 28,
      opacity: 0,
      duration: 0.72,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#redes',
        start: 'top 76%',
        once: true,
      },
    });

    gsap.from('.business-content', {
      y: 22,
      opacity: 0,
      duration: 0.62,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#negocios',
        start: 'top 82%',
        once: true,
      },
    });

    gsap.from('.closing-download-box', {
      y: 22,
      opacity: 0,
      duration: 0.62,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#negocios',
        start: 'top 76%',
        once: true,
      },
    });

    gsap.from('.closing-hand-wrap', {
      y: 34,
      opacity: 0,
      duration: 0.78,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#negocios',
        start: 'top 78%',
        once: true,
      },
    });

    window.addEventListener('load', () => {
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
  }

  /* ------------------------------------------------------------------------
     11. ÍNDICE ACTIVO EN PÁGINAS LEGALES
     ------------------------------------------------------------------------ */
  function initLegalTocActive() {
    const tocLinks = [...document.querySelectorAll('.legal-toc a')];
    if (tocLinks.length === 0 || !('IntersectionObserver' in window)) return;

    const sections = tocLinks
      .map((link) => {
        const id = link.getAttribute('href')?.replace(/^#/, '');
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);

    if (sections.length === 0) return;

    const setActive = (id) => {
      tocLinks.forEach((link) => {
        const matches = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('is-active', matches);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-18% 0px -68% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     ARRANQUE DE LA PÁGINA
     ------------------------------------------------------------------------ */
  renderStoreBadges();
  initNavbarScroll();
  initMobileMenu();
  initServicesSection();
  initHowItWorks();
  initJarabacoaInteractiveMap();
  initSocialReelsCarousel();
  initSmoothScrollAndAnimations();
  setupStepsTrail();
  initLegalTocActive();
  refreshIcons();
});
