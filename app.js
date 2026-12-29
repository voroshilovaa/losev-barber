/* ==========================================================================
   АНДРЕЙ ЛОСЕВ — Fast GPU-First Site, Stories Portfolio, Cached Darts & DIKIDI
   ========================================================================== */

(() => {
  'use strict';

  const DIKIDI_COMPANY_ID = '2016736';
  const DIKIDI_MASTER_ID = '4328197';
  const DIKIDI_MULTI_URL = `https://dikidi.net/ru/record/${DIKIDI_COMPANY_ID}?p=2.pi-po-ssm&o=7&source=direct_link`;
  const buildSingleServiceUrl = (dikidiId) =>
    `https://dikidi.net/ru/record/${DIKIDI_COMPANY_ID}?p=4.pi-po-sm-ss-sd&o=1&m=${DIKIDI_MASTER_ID}&s=${dikidiId}&rl=0_0&source=direct_link`;
  const buildMultiServiceUrl = (services) => {
    const ids = services.map((s) => s.dikidiId).filter(Boolean);
    if (ids.length === 0) return DIKIDI_MULTI_URL;
    if (ids.length === 1) return buildSingleServiceUrl(ids[0]);
    const sParam = ids.join('.');
    const smParam = ids.map((id) => `${id}_${DIKIDI_MASTER_ID}`).join('.');
    return `https://dikidi.net/ru/record/${DIKIDI_COMPANY_ID}?p=4.pi-po-ssm-smm-sdm&o=7&s=${sParam}&sm=${smParam}&mt=successively&source=direct_link`;
  };

  const COOKIE_KEY = 'losev_barber_cookie_v3';
  const DART_BEST_KEY = 'losev_dart_best_v1';
  const PHOTOS_STORAGE_KEY = 'losev_portfolio_photos_v1';
  const OWNER_KEY = 'losev-panel-8492k';

  /* ---------- 7 Longest Real Client Reviews from Andrey's Dikidi Profile ---------- */
  const REVIEWS = [
    {
      author: 'Яна',
      service: 'Детская стрижка',
      text: 'Подстригал ребёнка, очень понравился мастер, спросил пожелания, сразу понял, что нужно, подстриг очень стильно. При этом стрижка заняла не больше 20 минут. Теперь будем подстригаться у Андрея. Рекомендую.'
    },
    {
      author: 'Юлия',
      service: 'Детская стрижка',
      text: 'Отличный мастер! И сын, и муж ходят только к нему. Были у многих мастеров в городе, остались с Андреем) Переехали вместе с ним. Однозначно рекомендую всем знакомым мужчинам!'
    },
    {
      author: 'Данил',
      service: 'Мужская стрижка',
      text: 'Отношение барбера отличное, цена приятная, стрижки модные, виски вкусный. Атмосфера в салоне уютная, мастер приветливый.'
    },
    {
      author: 'Mad_Hunter 555',
      service: 'Мужская стрижка',
      text: 'Грамотный барбер, знает свою работу, всегда уважительно к клиентам, услугу отбивает за свою цену 100%, рекомендую 👍'
    },
    {
      author: 'Никита',
      service: 'Мужская стрижка',
      text: 'Очень хороший мастер! Смело идите и доверяйте! Не прогадаете! Адекватных тебе клиентов, Андрей, и побольше!)'
    },
    {
      author: 'DarkCanda',
      service: 'Мужская стрижка',
      text: 'Я считаю, что данный человек творит чудо на голове, его руки достойны похвалы в полном объёме.'
    },
    {
      author: 'Денис',
      service: 'Мужская стрижка',
      text: 'Отличный мастер! Не первый год и сам, и сына у него подстригаю! Всё на высшем уровне!'
    }
  ];

  const DEFAULT_PHOTOS = Array.isArray(window.PORTFOLIO_PHOTOS) && window.PORTFOLIO_PHOTOS.length
    ? window.PORTFOLIO_PHOTOS.slice()
    : [
        'https://f2.dikidi.net/c24/v23660/6jukl5uvkb.jpg?size=b',
        'https://f2.dikidi.net/c24/v23660/1ifcuul2r9.jpg?size=b',
        'https://f2.dikidi.net/c24/v23660/2qvnl0aju1.jpg?size=b',
        'https://f2.dikidi.net/c24/v23660/1iqblrcfpo.jpg?size=b',
        'https://f2.dikidi.net/c24/v23660/56rskhruko.jpg?size=b',
        'https://f2.dikidi.net/c24/v23660/4lvp98442s.jpg?size=b',
        'https://f2.dikidi.net/c24/v23660/6794goivab.jpg?size=b',
        'https://f2.dikidi.net/c24/v23660/ajr7sj7h8r.jpg?size=b',
        'https://f2.dikidi.net/c24/v23660/5e09qg6r6j.jpg?size=b',
        'https://f2.dikidi.net/c24/v23660/140g7i1kei.jpg?size=b'
      ];

  function loadPortfolioPhotos() {
    try {
      const saved = JSON.parse(localStorage.getItem(PHOTOS_STORAGE_KEY) || 'null');
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch (_) {}
    return DEFAULT_PHOTOS.slice();
  }

  let PORTFOLIO = loadPortfolioPhotos();

  const SERVICE_GROUPS = [
    {
      title: 'Стрижки',
      items: [
        { id: 'mens-cut', dikidiId: '21720980', name: 'Мужская стрижка', price: 1100, mins: 60, desc: 'Стрижка машинкой и ножницами, мытьё головы до и после, укладка и рекомендации по уходу.' },
        { id: 'scissors-cut', dikidiId: '21722349', name: 'Стрижка ножницами', price: 1300, mins: 60, desc: 'Выполняется ножницами — для средних и удлинённых форм.' },
        { id: 'fade-zero', dikidiId: '23296527', name: 'Подравнивание / переход с нуля', price: 600, mins: 30, desc: 'Освежение фейда и чётких контуров.' },
        { id: 'clipper-cut', dikidiId: '21722497', name: 'Стрижка машинкой', price: 800, mins: 30, desc: 'Стрижка машинкой двумя насадками.' },
        { id: 'kids-cut', dikidiId: '21722130', name: 'Детская стрижка (3–12 лет)', price: 1000, mins: 60, desc: 'Выполняется по тем же стандартам, что и мужская стрижка.' }
      ]
    },
    {
      title: 'Борода и бритьё',
      items: [
        { id: 'beard', dikidiId: '21722260', name: 'Моделирование бороды', price: 1000, mins: 30, desc: 'Распаривание горячим полотенцем, коррекция длины машинками, чёткое выравнивание контуров и лосьон.' },
        { id: 'dry-shave', dikidiId: '21722559', name: 'Сухое бритьё', price: 800, mins: 30, desc: 'Бритьё головы, щёк, подбородка или шеи профессиональной электробритвой.' },
        { id: 'beard-tint', dikidiId: '22283598', name: 'Тонировка бороды', price: 1000, mins: 15, desc: 'Естественное выравнивание цвета и плотности бороды.' },
        { id: 'grey-camo', dikidiId: '22283615', name: 'Камуфляж седины', price: 1000, mins: 15, desc: 'Деликатное затемнение седины без резкого перехода.' }
      ]
    },
    {
      title: 'SPA-уход и коррекция',
      items: [
        { id: 'wax', dikidiId: '21722411', name: 'Коррекция воском', price: 300, mins: 15, desc: 'Удаление нежелательных волос в зонах носа, ушей и лица.' },
        { id: 'peeling', dikidiId: '23259902', name: 'Пилинг лица', price: 500, mins: 15, desc: 'Очищение кожи и освежающий эффект.' },
        { id: 'black-mask', dikidiId: '24014479', name: 'Чёрная маска', price: 1100, mins: 40, desc: 'Глубокое очищение пор и матовая кожа.' },
        { id: 'gold-mask', dikidiId: '24014454', name: 'Золотая маска', price: 1200, mins: 40, desc: 'Питательный SPA-уход для лица.' }
      ]
    }
  ];

  const ALL_SERVICES = SERVICE_GROUPS.flatMap((g) => g.items);

  const state = {
    selectedIds: new Set(['mens-cut']),
    dikidiLoaded: false,
    displayedPrice: 1100,
    pfIndex: 0,
    pfGridMode: false,
    pfOpen: false
  };

  const fmtRub = (n) => `${n.toLocaleString('ru-RU')} ₽`;
  function fmtDuration(m) {
    if (m <= 0) return '0 мин';
    const h = Math.floor(m / 60);
    const rem = m % 60;
    if (h > 0 && rem > 0) return `${h} ч ${rem} мин`;
    return h > 0 ? `${h} ч` : `${rem} мин`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-shown'), 2200);
  }

  /* ---------- 1. Lightweight Desktop-Only Ambient Canvas (ZERO Mobile Overhead) ---------- */
  function init3DTunnelCanvas() {
    if (window.innerWidth <= 860 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.getElementById('tunnel-3d-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let rafId = null;

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const stars = Array.from({ length: 28 }, () => ({
      x: (Math.random() - 0.5) * 2.1,
      y: (Math.random() - 0.5) * 2.1,
      z: Math.random(),
      tone: Math.random() > 0.6 ? 'orange' : Math.random() > 0.5 ? 'teal' : 'white'
    }));

    let lastTs = performance.now();

    function frame(now) {
      if (document.hidden || window.innerWidth <= 860) {
        rafId = null;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.004, (now - lastTs) / 1000));
      lastTs = now;

      ctx.clearRect(0, 0, w, h);
      const dz = dt * 0.048;
      const cx = w * 0.5;
      const cy = h * 0.48;
      const maxDim = Math.max(w, h);

      for (const st of stars) {
        st.z -= dz;
        if (st.z <= 0.06) {
          st.z = 1;
          st.x = (Math.random() - 0.5) * 2.1;
          st.y = (Math.random() - 0.5) * 2.1;
          continue;
        }
        const k = 0.36 / st.z;
        const sx = cx + st.x * maxDim * 0.46 * k;
        const sy = cy + st.y * maxDim * 0.46 * k;
        if (sx < -10 || sx > w + 10 || sy < -10 || sy > h + 10) continue;

        const r = Math.max(0.8, (1 - st.z) * 2.1);
        const alpha = (1 - st.z) * 0.32;
        const rgb = st.tone === 'orange' ? '255, 107, 53' : st.tone === 'teal' ? '45, 212, 191' : '248, 247, 244';
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(frame);
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !rafId && window.innerWidth > 860) {
        lastTs = performance.now();
        rafId = requestAnimationFrame(frame);
      }
    });

    rafId = requestAnimationFrame(frame);
  }

  /* ---------- 2. Zero-Thrash Passive Scroll, Chapter Rail & Desktop Cursor ---------- */
  function initScrollAndMotion() {
    const progress = document.getElementById('scroll-progress');
    const hero = document.getElementById('hero-section');
    const railDots = Array.from(document.querySelectorAll('#chapter-rail .rail-dot'));
    const trackSections = ['hero-section', 'builder', 'works', 'darts', 'reviews', 'contacts']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    let scrollTicking = false;
    function onScrollFrame() {
      scrollTicking = false;
      const sy = window.scrollY;
      const vh = window.innerHeight;
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      if (progress) {
        progress.style.transform = `scaleX(${Math.min(1, sy / max).toFixed(4)})`;
      }

      if (hero && window.innerWidth > 860) {
        const hp = Math.min(1, Math.max(0, sy / (vh * 0.95)));
        if (hp > 0.002 && hp < 1) {
          hero.style.transform = `scale(${(1 - hp * 0.06).toFixed(4)})`;
          hero.style.opacity = (1 - hp * 0.55).toFixed(3);
        } else if (hp <= 0.002) {
          hero.style.transform = '';
          hero.style.opacity = '';
        }
      } else if (hero) {
        hero.style.transform = '';
        hero.style.opacity = '';
      }

      if (railDots.length && window.innerWidth > 1180) {
        let activeId = trackSections[0]?.id;
        for (const sec of trackSections) {
          if (sec.getBoundingClientRect().top <= vh * 0.42) activeId = sec.id;
        }
        railDots.forEach((dot) => dot.classList.toggle('is-active', dot.dataset.section === activeId));
      }
    }

    window.addEventListener('scroll', () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(onScrollFrame);
      }
    }, { passive: true });
    onScrollFrame();

    // Desktop-only subtle cursor aura & magnetic hover
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const cursorAura = document.getElementById('cursor-aura');
      window.addEventListener('mousemove', (e) => {
        if (!cursorAura || window.innerWidth <= 860) return;
        cursorAura.classList.add('is-visible');
        cursorAura.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        const overInteractive = e.target?.closest?.('a, button, #pf-vault, .service-tile, #dartboard-canvas');
        cursorAura.classList.toggle('is-hover', Boolean(overInteractive));
      }, { passive: true });
      document.addEventListener('mouseleave', () => cursorAura?.classList.remove('is-visible'));

      document.querySelectorAll('.magnetic').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
          const r = btn.getBoundingClientRect();
          btn.style.transform = `translate3d(${((e.clientX - (r.left + r.width / 2)) * 0.12).toFixed(1)}px, ${((e.clientY - (r.top + r.height / 2)) * 0.12).toFixed(1)}px, 0)`;
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
      });
    }

    // Fast one-shot reveal observer
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-inview');
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('.reveal-up').forEach((el) => obs.observe(el));

    // Mobile hamburger menu
    const burger = document.getElementById('burger-btn');
    const menu = document.getElementById('mobile-menu');
    burger?.addEventListener('click', () => { menu.hidden = !menu.hidden; });
    menu?.querySelectorAll('a, button').forEach((el) => el.addEventListener('click', () => { menu.hidden = true; }));
  }

  /* ---------- 3. Live DIKIDI Booking Modal (Single-Embed + Multi Direct Launch) ---------- */
  let loaderFallbackTimer = null;
  const withBackUrl = (url) => `${url}&backurl=${encodeURIComponent(window.location.href)}`;
  const withWebsiteMode = (url) => `${url}&mode=website`;

  function openBookingModal(directService = null) {
    const modal = document.getElementById('booking-modal');
    const iframe = document.getElementById('dikidi-iframe');
    const frameWrap = document.getElementById('booking-frame-wrap');
    const loader = document.getElementById('booking-loader');
    const directPanel = document.getElementById('booking-direct-panel');
    const directItems = document.getElementById('booking-direct-items');
    const directTime = document.getElementById('booking-direct-time');
    const directPrice = document.getElementById('booking-direct-price');
    const directGo = document.getElementById('booking-direct-go');
    const extLink = document.getElementById('booking-ext-link');
    const pickedEl = document.getElementById('booking-picked-summary');

    const chosen = directService ? [directService] : ALL_SERVICES.filter((s) => state.selectedIds.has(s.id));
    let targetUrl = DIKIDI_MULTI_URL;
    const useEmbeddedIframe = chosen.length === 1 && Boolean(chosen[0].dikidiId);

    if (useEmbeddedIframe) {
      targetUrl = buildSingleServiceUrl(chosen[0].dikidiId);
      if (pickedEl) pickedEl.textContent = `${chosen[0].name} (${fmtRub(chosen[0].price)}) — сразу выбор даты и времени`;
      if (directPanel) directPanel.hidden = true;
      if (frameWrap) frameWrap.hidden = false;
      if (loader) loader.classList.remove('is-hidden');
    } else {
      targetUrl = chosen.length > 1 ? buildMultiServiceUrl(chosen) : DIKIDI_MULTI_URL;
      const totalRub = chosen.reduce((a, s) => a + s.price, 0);
      const totalMins = chosen.reduce((a, s) => a + s.mins, 0);

      if (pickedEl) {
        pickedEl.textContent = chosen.length > 1
          ? `Выбрано ${chosen.length} услуги · ${fmtRub(totalRub)} · ${fmtDuration(totalMins)}`
          : 'Выберите нужные услуги, дату и время в Dikidi';
      }
      if (frameWrap) frameWrap.hidden = true;
      if (iframe) iframe.src = 'about:blank';
      if (directPanel) directPanel.hidden = false;

      if (directItems) {
        directItems.innerHTML = chosen.length > 0
          ? chosen.map((s) => `<div class="bd-row"><strong>${s.name}</strong><span>${fmtDuration(s.mins)} · ${fmtRub(s.price)}</span></div>`).join('')
          : '<div class="bd-row"><strong>Услуги не выбраны</strong><span>Отметите нужные на странице Dikidi</span></div>';
      }
      if (directTime) directTime.textContent = chosen.length > 0 ? fmtDuration(totalMins) : 'по услугам';
      if (directPrice) directPrice.textContent = chosen.length > 0 ? fmtRub(totalRub) : 'от 300 ₽';
      if (directGo) directGo.href = withBackUrl(targetUrl);
    }

    if (extLink) extLink.href = withBackUrl(targetUrl);

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');

    if (useEmbeddedIframe && iframe) {
      clearTimeout(loaderFallbackTimer);
      iframe.onload = () => {
        if (iframe.src !== 'about:blank') loader?.classList.add('is-hidden');
      };
      loaderFallbackTimer = setTimeout(() => loader?.classList.add('is-hidden'), 4500);
      requestAnimationFrame(() => {
        iframe.src = withWebsiteMode(targetUrl);
        state.dikidiLoaded = true;
      });
    }
  }

  function closeBookingModal() {
    const modal = document.getElementById('booking-modal');
    const iframe = document.getElementById('dikidi-iframe');
    const loader = document.getElementById('booking-loader');
    clearTimeout(loaderFallbackTimer);
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (loader) loader.classList.remove('is-hidden');
    if (iframe) {
      iframe.onload = null;
      iframe.src = 'about:blank';
      state.dikidiLoaded = false;
    }
  }

  /* ---------- 4. Glass Vault + Full-Screen Stories & Grid Portfolio Modal (Lazy-Loaded!) ---------- */
  function initPortfolioGallery() {
    const vault = document.getElementById('pf-vault');
    const countBadge = document.getElementById('pf-count-badge');
    const fanNum = document.getElementById('pf-fan-num');

    const modal = document.getElementById('portfolio-modal');
    const barsEl = document.getElementById('pf-story-bars');
    const counterEl = document.getElementById('pf-modal-counter');
    const modeToggle = document.getElementById('pf-mode-toggle');
    const stageEl = document.getElementById('pf-viewer-stage');
    const imgEl = document.getElementById('pf-active-img');
    const imgLoader = document.getElementById('pf-img-loader');
    const gridEl = document.getElementById('pf-overview-grid');
    const prevBtn = document.getElementById('pf-prev-btn');
    const nextBtn = document.getElementById('pf-next-btn');
    const bookBtn = document.getElementById('pf-modal-book-btn');
    const manageBtn = document.getElementById('book-manage-btn');

    if (!vault || !modal) return;

    function syncCounts() {
      const n = PORTFOLIO.length;
      if (countBadge) countBadge.textContent = String(n);
      if (fanNum) fanNum.textContent = `${n} ФОТО`;
    }

    function renderBars() {
      if (!barsEl) return;
      barsEl.innerHTML = PORTFOLIO.map((_, i) => `
        <button class="pf-bar-btn ${i < state.pfIndex ? 'is-passed' : ''} ${i === state.pfIndex ? 'is-active' : ''}" data-pf-jump="${i}" type="button" aria-label="Фото ${i + 1}"></button>
      `).join('');
      barsEl.querySelectorAll('[data-pf-jump]').forEach((b) => {
        b.addEventListener('click', () => {
          state.pfGridMode = false;
          renderViewMode();
          showSlide(Number(b.dataset.pfJump));
        });
      });
    }

    function renderGrid() {
      if (!gridEl) return;
      gridEl.innerHTML = `<div class="pf-grid-inner">${PORTFOLIO.map((src, i) => `
        <button class="pf-thumb-btn ${i === state.pfIndex ? 'is-active' : ''}" data-pf-pick="${i}" type="button" aria-label="Открыть фото ${i + 1}">
          <img src="${src}" alt="Работа ${i + 1}" loading="lazy" referrerpolicy="no-referrer" />
          <span class="mono pf-thumb-num">${String(i + 1).padStart(2, '0')}</span>
        </button>
      `).join('')}</div>`;
      gridEl.querySelectorAll('[data-pf-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.pfGridMode = false;
          renderViewMode();
          showSlide(Number(btn.dataset.pfPick));
        });
      });
    }

    function showSlide(nextIdx) {
      if (!PORTFOLIO.length) return;
      state.pfIndex = (nextIdx + PORTFOLIO.length) % PORTFOLIO.length;
      const src = PORTFOLIO[state.pfIndex];
      if (counterEl) {
        counterEl.textContent = `${String(state.pfIndex + 1).padStart(2, '0')} / ${String(PORTFOLIO.length).padStart(2, '0')}`;
      }
      renderBars();

      if (imgEl) {
        if (imgEl.getAttribute('src') !== src) {
          imgEl.classList.add('is-loading');
          if (imgLoader) imgLoader.hidden = false;
          imgEl.onload = () => {
            imgEl.classList.remove('is-loading');
            if (imgLoader) imgLoader.hidden = true;
          };
          imgEl.onerror = () => {
            imgEl.classList.remove('is-loading');
            if (imgLoader) imgLoader.hidden = true;
          };
          imgEl.src = src;
        }
        imgEl.alt = `Пример стрижки ${state.pfIndex + 1}`;
      }

      // Preload next image smoothly in background
      const preload = new Image();
      preload.referrerPolicy = 'no-referrer';
      preload.src = PORTFOLIO[(state.pfIndex + 1) % PORTFOLIO.length];
    }

    function renderViewMode() {
      if (state.pfGridMode) {
        if (stageEl) stageEl.hidden = true;
        if (gridEl) {
          gridEl.hidden = false;
          renderGrid();
        }
        if (modeToggle) modeToggle.textContent = 'По одному';
      } else {
        if (gridEl) gridEl.hidden = true;
        if (stageEl) stageEl.hidden = false;
        if (modeToggle) modeToggle.textContent = 'Все фото';
      }
    }

    function openPortfolio(startIdx = 0) {
      state.pfOpen = true;
      state.pfGridMode = false;
      renderViewMode();
      showSlide(startIdx);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
    }

    function closePortfolio() {
      if (!state.pfOpen) return;
      state.pfOpen = false;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
    }

    vault.addEventListener('click', () => openPortfolio(0));
    vault.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPortfolio(0);
      }
    });

    document.querySelectorAll('[data-close-portfolio]').forEach((el) => el.addEventListener('click', closePortfolio));
    prevBtn?.addEventListener('click', () => showSlide(state.pfIndex - 1));
    nextBtn?.addEventListener('click', () => showSlide(state.pfIndex + 1));

    modeToggle?.addEventListener('click', () => {
      state.pfGridMode = !state.pfGridMode;
      renderViewMode();
    });

    bookBtn?.addEventListener('click', () => {
      closePortfolio();
      openBookingModal();
    });

    // Touch / pointer swipe inside Story stage
    let swipeX = 0;
    let swiping = false;
    stageEl?.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      swipeX = e.clientX;
      swiping = true;
    });
    stageEl?.addEventListener('pointerup', (e) => {
      if (!swiping) return;
      swiping = false;
      const dx = e.clientX - swipeX;
      if (Math.abs(dx) > 40) {
        showSlide(dx < 0 ? state.pfIndex + 1 : state.pfIndex - 1);
      }
    });

    window.addEventListener('keydown', (e) => {
      if (!state.pfOpen) return;
      if (e.key === 'Escape') closePortfolio();
      else if (e.key === 'ArrowRight' && !state.pfGridMode) showSlide(state.pfIndex + 1);
      else if (e.key === 'ArrowLeft' && !state.pfGridMode) showSlide(state.pfIndex - 1);
    });

    /* ---------- Owner-Only Photo Manager (Hidden Unless #losev-panel-8492k) ---------- */
    const mgrModal = document.getElementById('photo-manager-modal');
    const mgrGrid = document.getElementById('photo-mgr-grid');
    const fileInput = document.getElementById('photo-file-input');
    const urlInput = document.getElementById('photo-url-input');
    const urlAddBtn = document.getElementById('photo-url-add');
    const exportBtn = document.getElementById('photo-export-btn');
    const resetPhotosBtn = document.getElementById('photo-reset-btn');

    function syncOwnerMode() {
      const hashKey = window.location.hash.replace(/^#/, '');
      const queryKey = new URLSearchParams(window.location.search).get('key');
      const isOwner = hashKey === OWNER_KEY || queryKey === OWNER_KEY;
      if (manageBtn) manageBtn.hidden = !isOwner;
    }
    syncOwnerMode();
    window.addEventListener('hashchange', syncOwnerMode);

    function persistPhotos() {
      try { localStorage.setItem(PHOTOS_STORAGE_KEY, JSON.stringify(PORTFOLIO)); } catch (_) {}
      syncCounts();
      if (state.pfOpen) {
        if (state.pfIndex >= PORTFOLIO.length) state.pfIndex = PORTFOLIO.length - 1;
        showSlide(state.pfIndex);
        if (state.pfGridMode) renderGrid();
      }
      renderPhotoManagerGrid();
    }

    function renderPhotoManagerGrid() {
      if (!mgrGrid) return;
      mgrGrid.innerHTML = PORTFOLIO.map((src, i) => `
        <div class="photo-mgr-item">
          <img src="${src}" alt="Фото ${i + 1}" referrerpolicy="no-referrer" />
          <span class="mono photo-mgr-num">${String(i + 1).padStart(2, '0')}</span>
          <button class="photo-mgr-rm" data-rm-photo="${i}" type="button" aria-label="Удалить фото">✕</button>
        </div>
      `).join('');

      mgrGrid.querySelectorAll('[data-rm-photo]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (PORTFOLIO.length <= 2) {
            showToast('В портфолио должно оставаться минимум 2 фото');
            return;
          }
          PORTFOLIO.splice(Number(btn.dataset.rmPhoto), 1);
          persistPhotos();
          showToast('Фото удалено');
        });
      });
    }

    function openPhotoManager() {
      if (!mgrModal) return;
      renderPhotoManagerGrid();
      mgrModal.classList.add('is-open');
      mgrModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
    }

    function closePhotoManager() {
      if (!mgrModal) return;
      mgrModal.classList.remove('is-open');
      mgrModal.setAttribute('aria-hidden', 'true');
      if (!state.pfOpen) document.body.classList.remove('no-scroll');
    }

    function compressImageToDataUrl(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = reject;
        reader.onload = () => {
          const img = new Image();
          img.onerror = reject;
          img.onload = () => {
            const maxDim = 960;
            const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
            const c = document.createElement('canvas');
            c.width = Math.round(img.width * scale);
            c.height = Math.round(img.height * scale);
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            resolve(c.toDataURL('image/jpeg', 0.84));
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }

    manageBtn?.addEventListener('click', openPhotoManager);
    document.querySelectorAll('[data-close-photos]').forEach((el) => el.addEventListener('click', closePhotoManager));

    fileInput?.addEventListener('change', async () => {
      const files = Array.from(fileInput.files || []);
      if (!files.length) return;
      for (const f of files) {
        try {
          const dataUrl = await compressImageToDataUrl(f);
          PORTFOLIO.push(dataUrl);
        } catch (_) {}
      }
      fileInput.value = '';
      persistPhotos();
      showToast(`Добавлено фото: ${files.length}`);
    });

    urlAddBtn?.addEventListener('click', () => {
      const val = urlInput?.value.trim();
      if (!val || !/^https?:\/\//i.test(val)) {
        showToast('Вставьте корректную ссылку https://...');
        return;
      }
      PORTFOLIO.push(val);
      urlInput.value = '';
      persistPhotos();
      showToast('Фото добавлено');
    });

    exportBtn?.addEventListener('click', () => {
      const content = `/* Список фото портфолио (Андрей Лосев) */\nwindow.PORTFOLIO_PHOTOS = ${JSON.stringify(PORTFOLIO, null, 2)};\n`;
      const blob = new Blob([content], { type: 'application/javascript;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'portfolio.js';
      a.click();
      URL.revokeObjectURL(a.href);
      showToast('Файл portfolio.js скачан');
    });

    resetPhotosBtn?.addEventListener('click', () => {
      localStorage.removeItem(PHOTOS_STORAGE_KEY);
      PORTFOLIO = DEFAULT_PHOTOS.slice();
      persistPhotos();
      showToast('Возвращены исходные фото');
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closePhotoManager();
    });

    syncCounts();
  }

  /* ---------- 5. Visit Builder (Fast Zero-Lag Rendering) ---------- */
  function renderServices() {
    const container = document.getElementById('services-container');
    if (!container) return;

    container.innerHTML = SERVICE_GROUPS.map((g) => `
      <div class="service-group">
        <div class="mono service-group-title">${g.title}</div>
        <div class="service-list">
          ${g.items.map((s) => `
            <button class="service-tile ${state.selectedIds.has(s.id) ? 'is-selected' : ''}" data-service-id="${s.id}" type="button">
              <div class="service-tile-top">
                <span class="service-tile-name">${s.name}</span>
                <span class="service-check">✓</span>
              </div>
              <p class="service-tile-desc">${s.desc}</p>
              <div class="service-tile-foot">
                <span class="service-price">${fmtRub(s.price)}</span>
                <span class="mono service-dur">${fmtDuration(s.mins)}</span>
              </div>
            </button>
          `).join('')}
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.service-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        const id = tile.dataset.serviceId;
        if (state.selectedIds.has(id)) state.selectedIds.delete(id);
        else state.selectedIds.add(id);
        tile.classList.toggle('is-selected', state.selectedIds.has(id));
        renderSummary();
      });
    });
  }

  let priceAnimId = null;
  function animatePrice(el, target) {
    if (!el) return;
    cancelAnimationFrame(priceAnimId);
    const startVal = state.displayedPrice;
    if (startVal === target) {
      el.textContent = fmtRub(target);
      return;
    }
    const t0 = performance.now();
    const dur = 220;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - k, 3);
      el.textContent = fmtRub(Math.round(startVal + (target - startVal) * ease));
      if (k < 1) {
        priceAnimId = requestAnimationFrame(step);
      } else {
        state.displayedPrice = target;
        el.textContent = fmtRub(target);
      }
    };
    priceAnimId = requestAnimationFrame(step);
  }

  function renderSummary() {
    const listEl = document.getElementById('selected-list');
    const timeEl = document.getElementById('summary-time');
    const priceEl = document.getElementById('summary-price');
    const chosen = ALL_SERVICES.filter((s) => state.selectedIds.has(s.id));

    const totalPrice = chosen.reduce((a, s) => a + s.price, 0);
    timeEl.textContent = fmtDuration(chosen.reduce((a, s) => a + s.mins, 0));
    animatePrice(priceEl, totalPrice);

    if (chosen.length === 0) {
      listEl.innerHTML = '<div style="font-size:13px;color:var(--ink-light-muted)">Отметьте нужные услуги, чтобы рассчитать время и стоимость.</div>';
      return;
    }

    listEl.innerHTML = chosen.map((s) => `
      <div class="sel-item">
        <div><strong>${s.name}</strong><small>${fmtDuration(s.mins)} · ${fmtRub(s.price)}</small></div>
        <button class="sel-rm" data-rm-srv="${s.id}" type="button" aria-label="Убрать">✕</button>
      </div>
    `).join('');

    listEl.querySelectorAll('[data-rm-srv]').forEach((b) => {
      b.addEventListener('click', () => {
        state.selectedIds.delete(b.dataset.rmSrv);
        renderServices();
        renderSummary();
      });
    });
  }

  /* ---------- 6. Offscreen-Cached & Visibility-Paused Tournament Darts (20× Faster!) ---------- */
  function initSkillDarts() {
    const canvas = document.getElementById('dartboard-canvas');
    const scoreEl = document.getElementById('dart-score');
    const pipsEl = document.getElementById('dart-pips');
    const bestEl = document.getElementById('dart-best');
    const msgEl = document.getElementById('dart-msg');
    const throwBtn = document.getElementById('dart-throw-btn');
    const resetBtn = document.getElementById('dart-reset-btn');
    const soundBtn = document.getElementById('dart-sound-btn');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const W = 400;
    const H = 400;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = W / 2;
    const cy = H / 2;
    const R = 156;
    const SECTORS = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];

    // Pre-render static tournament dartboard ONCE onto an offscreen canvas!
    const boardCache = document.createElement('canvas');
    boardCache.width = W * dpr;
    boardCache.height = H * dpr;
    const bctx = boardCache.getContext('2d');
    bctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rimGrad = bctx.createRadialGradient(cx, cy, R, cx, cy, R + 34);
    rimGrad.addColorStop(0, '#0a0c12');
    rimGrad.addColorStop(0.85, '#151924');
    rimGrad.addColorStop(1, '#262c3d');
    bctx.beginPath();
    bctx.arc(cx, cy, R + 32, 0, Math.PI * 2);
    bctx.fillStyle = rimGrad;
    bctx.fill();

    for (let i = 0; i < 20; i++) {
      const a0 = ((i * 18 - 99) * Math.PI) / 180;
      const a1 = a0 + (18 * Math.PI) / 180;
      const even = i % 2 === 0;

      bctx.beginPath();
      bctx.moveTo(cx, cy);
      bctx.arc(cx, cy, R, a0, a1);
      bctx.closePath();
      bctx.fillStyle = even ? '#13161f' : '#efeae0';
      bctx.fill();

      bctx.beginPath();
      bctx.arc(cx, cy, R, a0, a1);
      bctx.arc(cx, cy, R * 0.89, a1, a0, true);
      bctx.closePath();
      bctx.fillStyle = even ? '#cf3c2b' : '#1f9e89';
      bctx.fill();

      bctx.beginPath();
      bctx.arc(cx, cy, R * 0.63, a0, a1);
      bctx.arc(cx, cy, R * 0.54, a1, a0, true);
      bctx.closePath();
      bctx.fillStyle = even ? '#cf3c2b' : '#1f9e89';
      bctx.fill();

      bctx.strokeStyle = 'rgba(220, 226, 236, 0.45)';
      bctx.lineWidth = 0.9;
      bctx.beginPath();
      bctx.moveTo(cx + Math.cos(a0) * 24, cy + Math.sin(a0) * 24);
      bctx.lineTo(cx + Math.cos(a0) * R, cy + Math.sin(a0) * R);
      bctx.stroke();

      const mid = (a0 + a1) / 2;
      bctx.fillStyle = 'rgba(248, 247, 244, 0.92)';
      bctx.font = '600 12px "IBM Plex Mono", monospace';
      bctx.textAlign = 'center';
      bctx.textBaseline = 'middle';
      bctx.fillText(String(SECTORS[i]), cx + Math.cos(mid) * (R + 17), cy + Math.sin(mid) * (R + 17));
    }

    bctx.strokeStyle = 'rgba(232, 237, 246, 0.52)';
    bctx.lineWidth = 1;
    [R, R * 0.89, R * 0.63, R * 0.54, 24, 11].forEach((rad) => {
      bctx.beginPath();
      bctx.arc(cx, cy, rad, 0, Math.PI * 2);
      bctx.stroke();
    });

    bctx.beginPath();
    bctx.arc(cx, cy, 24, 0, Math.PI * 2);
    bctx.fillStyle = '#1f9e89';
    bctx.fill();

    bctx.beginPath();
    bctx.arc(cx, cy, 11, 0, Math.PI * 2);
    bctx.fillStyle = '#cf3c2b';
    bctx.fill();

    const sheen = bctx.createRadialGradient(cx - 50, cy - 60, 12, cx, cy, R + 20);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
    sheen.addColorStop(1, 'rgba(0, 0, 0, 0.14)');
    bctx.fillStyle = sheen;
    bctx.beginPath();
    bctx.arc(cx, cy, R, 0, Math.PI * 2);
    bctx.fill();

    let soundOn = true;
    let audioCtx = null;
    function playHitSound(pts) {
      if (!soundOn) return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!audioCtx) audioCtx = new AC();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const now = audioCtx.currentTime;

        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(165, now);
        osc.frequency.exponentialRampToValueAtTime(48, now + 0.085);
        gain.gain.setValueAtTime(0.32, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.1);

        if (pts >= 40) {
          const chime = audioCtx.createOscillator();
          const cGain = audioCtx.createGain();
          chime.type = 'sine';
          chime.frequency.setValueAtTime(pts === 50 ? 880 : 660, now + 0.03);
          chime.frequency.exponentialRampToValueAtTime(pts === 50 ? 1320 : 990, now + 0.24);
          cGain.gain.setValueAtTime(0.14, now + 0.03);
          cGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
          chime.connect(cGain);
          cGain.connect(audioCtx.destination);
          chime.start(now + 0.03);
          chime.stop(now + 0.3);
        }
      } catch (_) {}
    }

    soundBtn?.addEventListener('click', () => {
      soundOn = !soundOn;
      soundBtn.textContent = soundOn ? 'ЗВУК: ВКЛ' : 'ЗВУК: ВЫКЛ';
      soundBtn.setAttribute('aria-pressed', String(soundOn));
    });

    let roundScore = 0;
    let dartsLeft = 3;
    let bestScore = Number(localStorage.getItem(DART_BEST_KEY) || 0);
    if (bestEl) bestEl.textContent = String(bestScore);

    let phase = 0;
    let aimX = cx;
    let aimY = cy;
    let shake = 0;
    const stuckDarts = [];
    const popups = [];
    const ripples = [];
    const hitSparks = [];
    let flyingDart = null;

    let isVisible = false;
    let rafId = null;

    function updatePips() {
      if (!pipsEl) return;
      pipsEl.setAttribute('aria-label', `Осталось дротиков: ${dartsLeft}`);
      pipsEl.querySelectorAll('.dart-pip').forEach((pip, i) => {
        pip.classList.toggle('is-ready', i < dartsLeft);
      });
    }

    function scorePoint(x, y) {
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.hypot(dx, dy);

      if (dist > R) return { pts: 0, label: 'МИМО', detail: 'Мимо мишени.' };
      if (dist <= 11) return { pts: 50, label: 'ЯБЛОЧКО +50', detail: 'Точно в яблочко: +50 очков.' };
      if (dist <= 24) return { pts: 25, label: 'ЦЕНТР +25', detail: 'В центр: +25 очков.' };

      let deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90 + 9;
      if (deg < 0) deg += 360;
      const idx = Math.floor((deg % 360) / 18);
      const base = SECTORS[idx] || 20;

      if (dist >= R * 0.54 && dist <= R * 0.63) return { pts: base * 3, label: `T${base} · +${base * 3}`, detail: `Утроение ${base}: +${base * 3} очков.` };
      if (dist >= R * 0.89 && dist <= R) return { pts: base * 2, label: `D${base} · +${base * 2}`, detail: `Удвоение ${base}: +${base * 2} очков.` };
      return { pts: base, label: `+${base}`, detail: `Сектор ${base}: +${base} очков.` };
    }

    function launchDart() {
      if (flyingDart) return;
      if (dartsLeft <= 0) { resetRound(); return; }
      const sway = 3.5 + (3 - dartsLeft) * 1.2;
      const tx = aimX + (Math.random() - 0.5) * sway * 2;
      const ty = aimY + (Math.random() - 0.5) * sway * 2;
      dartsLeft -= 1;
      updatePips();
      flyingDart = { startX: cx + (tx - cx) * 0.32, startY: H + 28, targetX: tx, targetY: ty, t: 0 };
      startLoop();
    }

    function resetRound() {
      roundScore = 0;
      dartsLeft = 3;
      stuckDarts.length = 0;
      popups.length = 0;
      ripples.length = 0;
      hitSparks.length = 0;
      flyingDart = null;
      scoreEl.textContent = '0';
      updatePips();
      msgEl.textContent = 'Новый раунд. Поймайте прицел и нажмите «Бросить дротик».';
      if (throwBtn) throwBtn.querySelector('span').textContent = 'Бросить дротик';
      startLoop();
    }

    function drawProDart(x, y, scale, angle) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.rotate(angle);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
      ctx.beginPath();
      ctx.ellipse(8, 12, 4.5, 16, 0.34, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#050608';
      ctx.beginPath();
      ctx.arc(0, 0, 2.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#d4d8e2';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -13);
      ctx.stroke();

      ctx.strokeStyle = '#d0d5e0';
      ctx.lineWidth = 4.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.lineTo(0, -33);
      ctx.stroke();

      ctx.strokeStyle = '#ff6b35';
      ctx.lineWidth = 1.4;
      [-18, -22, -26].forEach((ry) => {
        ctx.beginPath();
        ctx.moveTo(-2.5, ry);
        ctx.lineTo(2.5, ry);
        ctx.stroke();
      });

      ctx.fillStyle = '#ff6b35';
      ctx.beginPath();
      ctx.moveTo(0, -30);
      ctx.lineTo(-10, -47);
      ctx.lineTo(-2, -41);
      ctx.lineTo(0, -49);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#d94d1e';
      ctx.beginPath();
      ctx.moveTo(0, -30);
      ctx.lineTo(10, -47);
      ctx.lineTo(2, -41);
      ctx.lineTo(0, -49);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    let lastDartTs = performance.now();

    function drawBoard(now) {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.008, (now - lastDartTs) / 1000));
      lastDartTs = now;
      const stepScale = dt * 60;

      ctx.save();
      ctx.clearRect(0, 0, W, H);
      if (shake > 0.2) {
        ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
        shake *= 0.8;
      }

      // Single GPU-cached blit of the tournament board
      ctx.drawImage(boardCache, 0, 0, W, H);

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.2 * stepScale;
        rp.life -= 0.045 * stepScale;
        if (rp.life <= 0) { ripples.splice(i, 1); continue; }
        ctx.strokeStyle = `rgba(255, 107, 53, ${rp.life})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let i = hitSparks.length - 1; i >= 0; i--) {
        const sp = hitSparks[i];
        sp.x += sp.vx * stepScale;
        sp.y += sp.vy * stepScale;
        sp.life -= 0.05 * stepScale;
        if (sp.life <= 0) { hitSparks.splice(i, 1); continue; }
        ctx.fillStyle = `rgba(255, 155, 95, ${sp.life})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const d of stuckDarts) drawProDart(d.x, d.y, 0.72, d.angle);

      if (dartsLeft > 0 && !flyingDart) {
        const speedMult = 1 + (3 - dartsLeft) * 0.45;
        phase += 0.042 * speedMult * stepScale;
        const rWave = Math.sin(phase * 1.25 + Math.sin(phase * 0.5) * 0.35) * (R * 0.84);
        const sweepAngle = phase * 0.62;
        aimX = cx + Math.cos(sweepAngle) * rWave;
        aimY = cy + Math.sin(sweepAngle) * rWave;

        ctx.save();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(aimX, aimY, 12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(aimX - 20, aimY);
        ctx.lineTo(aimX - 6, aimY);
        ctx.moveTo(aimX + 6, aimY);
        ctx.lineTo(aimX + 20, aimY);
        ctx.moveTo(aimX, aimY - 20);
        ctx.lineTo(aimX, aimY - 6);
        ctx.moveTo(aimX, aimY + 6);
        ctx.lineTo(aimX, aimY + 20);
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(aimX, aimY, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        const readyX = cx + (aimX - cx) * 0.24;
        const readyAngle = (aimX - cx) * 0.0014;
        drawProDart(readyX, H - 10, 1.32, readyAngle);
      }

      if (flyingDart) {
        flyingDart.t += 0.095 * stepScale;
        const t = Math.min(1, flyingDart.t);
        const ease = 1 - Math.pow(1 - t, 3);
        const curX = flyingDart.startX + (flyingDart.targetX - flyingDart.startX) * ease;
        const curY = flyingDart.startY + (flyingDart.targetY - flyingDart.startY) * ease + Math.sin(t * Math.PI) * -52;
        drawProDart(curX, curY, 1.8 - ease * 1.08, (flyingDart.targetX - cx) * 0.0018);

        if (t >= 1) {
          const hit = scorePoint(flyingDart.targetX, flyingDart.targetY);
          stuckDarts.push({ x: flyingDart.targetX, y: flyingDart.targetY, angle: (Math.random() - 0.5) * 0.28 });
          ripples.push({ x: flyingDart.targetX, y: flyingDart.targetY, r: 4, life: 0.9 });
          for (let k = 0; k < 8; k++) {
            const a = (Math.PI * 2 * k) / 8 + Math.random() * 0.4;
            const spd = 1.5 + Math.random() * 2.4;
            hitSparks.push({ x: flyingDart.targetX, y: flyingDart.targetY, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, life: 1 });
          }
          popups.push({ x: flyingDart.targetX, y: flyingDart.targetY - 14, text: hit.label, life: 1 });
          shake = hit.pts >= 40 ? 8 : 3.5;
          playHitSound(hit.pts);

          roundScore += hit.pts;
          scoreEl.textContent = String(roundScore);

          if (roundScore > bestScore) {
            bestScore = roundScore;
            localStorage.setItem(DART_BEST_KEY, String(bestScore));
            if (bestEl) bestEl.textContent = String(bestScore);
          }

          if (dartsLeft === 0) {
            msgEl.textContent = `${hit.detail} Итог раунда: ${roundScore} очков.`;
            if (throwBtn) throwBtn.querySelector('span').textContent = 'Сыграть ещё';
          } else {
            msgEl.textContent = `${hit.detail} Прицел стал быстрее.`;
          }
          flyingDart = null;
        }
      }

      for (let i = popups.length - 1; i >= 0; i--) {
        const pop = popups[i];
        pop.y -= 0.75 * stepScale;
        pop.life -= 0.022 * stepScale;
        if (pop.life <= 0) { popups.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = pop.life;
        ctx.font = '800 15px "Unbounded", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#0c0e14';
        ctx.fillText(pop.text, pop.x + 1.5, pop.y + 1.5);
        ctx.fillStyle = '#ff8254';
        ctx.fillText(pop.text, pop.x, pop.y);
        ctx.restore();
      }

      ctx.restore();
      rafId = requestAnimationFrame(drawBoard);
    }

    function startLoop() {
      if (!rafId && isVisible && !document.hidden) {
        lastDartTs = performance.now();
        rafId = requestAnimationFrame(drawBoard);
      }
    }

    // Draw initial frame once so board is immediately visible even before scrolling
    ctx.drawImage(boardCache, 0, 0, W, H);

    // Pause animation loop completely whenever #darts is off-screen!
    const dartObs = new IntersectionObserver((entries) => {
      isVisible = entries.some((e) => e.isIntersecting);
      if (isVisible) startLoop();
    }, { threshold: 0.05 });
    dartObs.observe(canvas);

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && isVisible) startLoop();
    });

    canvas.addEventListener('click', launchDart);
    throwBtn?.addEventListener('click', launchDart);
    resetBtn?.addEventListener('click', resetRound);
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && !state.pfOpen && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
        const r = canvas.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) { e.preventDefault(); launchDart(); }
      }
    });

    updatePips();
  }

  /* ---------- 7. Auto-Rotating & Swipeable 7 Reviews Carousel ---------- */
  function initReviewsCarousel() {
    const wrap = document.getElementById('reviews-carousel');
    const track = document.getElementById('rc-track');
    const dotsEl = document.getElementById('rc-dots');
    const counterEl = document.getElementById('rc-counter');
    if (!wrap || !track || !dotsEl) return;

    let idx = 0;
    let timer = null;
    let paused = false;

    track.innerHTML = REVIEWS.map((r) => `
      <article class="rc-slide">
        <div class="rc-stars">★★★★★</div>
        <p class="rc-quote">«${r.text}»</p>
        <div class="rc-meta mono">
          <strong>${r.author}</strong>
          <span class="rc-service">${r.service} · DIKIDI</span>
        </div>
      </article>
    `).join('');

    function renderDots() {
      dotsEl.innerHTML = REVIEWS.map(
        (_, i) => `<button class="rc-dot ${i === idx ? 'is-active' : ''}" data-rc-dot="${i}" type="button" aria-label="Отзыв ${i + 1}"></button>`
      ).join('');
      dotsEl.querySelectorAll('.rc-dot').forEach((btn) => {
        btn.addEventListener('click', () => goTo(Number(btn.dataset.rcDot)));
      });
    }

    function goTo(nextIdx) {
      idx = (nextIdx + REVIEWS.length) % REVIEWS.length;
      track.style.transform = `translate3d(-${idx * 100}%, 0, 0)`;
      if (counterEl) {
        counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(REVIEWS.length).padStart(2, '0')}`;
      }
      renderDots();
      restartTimer();
    }

    function restartTimer() {
      clearInterval(timer);
      if (paused) return;
      timer = setInterval(() => goTo(idx + 1), 4500);
    }

    document.getElementById('rc-prev')?.addEventListener('click', () => goTo(idx - 1));
    document.getElementById('rc-next')?.addEventListener('click', () => goTo(idx + 1));

    // Touch swipe on reviews
    let sx = 0;
    let sw = false;
    wrap.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      sx = e.clientX;
      sw = true;
    });
    wrap.addEventListener('pointerup', (e) => {
      if (!sw) return;
      sw = false;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 42) goTo(dx < 0 ? idx + 1 : idx - 1);
    });

    wrap.addEventListener('mouseenter', () => {
      paused = true;
      wrap.classList.add('is-paused');
      clearInterval(timer);
    });
    wrap.addEventListener('mouseleave', () => {
      paused = false;
      wrap.classList.remove('is-paused');
      restartTimer();
    });

    goTo(0);
  }

  /* ---------- 8. Legal & Cookie Preferences ---------- */
  const LEGAL_HTML = {
    privacy: `
      <h3>Политика обработки персональных данных</h3>
      <p>Настоящая Политика составлена в соответствии с Федеральным законом РФ от 27.07.2006 № 152-ФЗ «О персональных данных».</p>
      <h4>1. Оператор персональных данных</h4>
      <p><strong>Лосев Андрей</strong>, г. Урай, Мкр 2А, д. 42/2, Офис 2, Telegram: @andrei_losev.</p>
      <h4>2. Онлайн-запись и файлы Cookie</h4>
      <ul>
        <li>Сайт не собирает персональные данные через собственные формы; технические cookie используются для работы интерфейса и рекорда игры в дартс.</li>
        <li>Онлайн-запись осуществляется на стороне платформы DIKIDI в соответствии с её политикой обработки ПДн.</li>
      </ul>
      <h4>3. Обратная связь</h4>
      <p>По любым вопросам обработки данных можно обратиться в Telegram @andrei_losev.</p>
    `
  };

  function openLegal(type) {
    document.getElementById('legal-body').innerHTML = LEGAL_HTML[type] || LEGAL_HTML.privacy;
    const m = document.getElementById('legal-modal');
    m.classList.add('is-open');
    m.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeLegal() {
    const m = document.getElementById('legal-modal');
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  function initEvents() {
    document.querySelectorAll('[data-open-booking]').forEach((b) => b.addEventListener('click', () => openBookingModal()));
    document.querySelectorAll('[data-close-booking]').forEach((el) => el.addEventListener('click', closeBookingModal));

    const presets = {
      combo: ['mens-cut', 'beard'],
      full: ['mens-cut', 'beard', 'wax'],
      spa: ['mens-cut', 'black-mask'],
      scissors: ['scissors-cut']
    };
    document.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedIds = new Set(presets[btn.dataset.preset] || []);
        renderServices();
        renderSummary();
        showToast('Услуги выбраны');
      });
    });
    document.getElementById('clear-builder-btn')?.addEventListener('click', () => {
      state.selectedIds.clear();
      renderServices();
      renderSummary();
    });

    document.querySelectorAll('[data-open-legal]').forEach((el) => el.addEventListener('click', () => openLegal(el.dataset.openLegal)));
    document.querySelectorAll('[data-close-legal]').forEach((el) => el.addEventListener('click', closeLegal));

    const bar = document.getElementById('cookie-bar');
    const prefs = document.getElementById('cookie-prefs');
    const analytics = document.getElementById('cookie-analytics');
    if (!localStorage.getItem(COOKIE_KEY) && bar) bar.hidden = false;

    const saveCookie = (allow) => {
      localStorage.setItem(COOKIE_KEY, JSON.stringify({ essential: true, analytics: allow, ts: Date.now() }));
      bar.hidden = true;
      prefs.hidden = true;
      showToast(allow ? 'Cookie приняты' : 'Только необходимые Cookie');
    };
    document.getElementById('cookie-accept')?.addEventListener('click', () => saveCookie(true));
    document.getElementById('cookie-essential')?.addEventListener('click', () => saveCookie(false));
    document.getElementById('cookie-customize')?.addEventListener('click', () => { prefs.hidden = !prefs.hidden; });
    document.getElementById('cookie-save')?.addEventListener('click', () => saveCookie(Boolean(analytics?.checked)));
    document.getElementById('open-cookie-prefs')?.addEventListener('click', () => { bar.hidden = false; prefs.hidden = false; });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeBookingModal(); closeLegal(); }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    init3DTunnelCanvas();
    initScrollAndMotion();
    initPortfolioGallery();
    renderServices();
    renderSummary();
    initSkillDarts();
    initReviewsCarousel();
    initEvents();
  });
})();
