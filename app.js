/* Constructivist Tech-Punk Portfolio — Pure Vanilla JS (Safe DOM APIs only) */
(function () {
  'use strict';

  var CASES = {
    mugama: {
      kind: '01 // INSTITUTIONAL PLATFORM',
      title: 'MUGAMA Digital Ecosystem',
      problem: 'A growing Jakarta junior high school needed one dependable digital backbone covering public admissions, daily e-learning, internal administration, and secure school-wide exams while protecting student and guardian personal data under Indonesia\'s PDP Law (UU No. 27/2022).',
      arch: [
        'Official portal (smpmuh35jkt.sch.id) served behind Hostinger CDN & Wordfence WAF with Grade A+ security headers.',
        'MUGAMA-Exam CBT with dedicated Android APK and Windows Desktop clients designed for controlled exam sessions.',
        'PHP/MySQL E-Modul portal for centralized curriculum delivery and SIM MUGAMA internal administration enforcing role-based access control (RBAC).',
        'Converted legacy raster uploads to WebP to sharply reduce transfer weight and protect mobile performance.'
      ],
      outcomes: [
        '505K Google Search Console impressions and 28.7K organic clicks reported for the school portal.',
        'CBT engine stress-tested at 195+ concurrent users via k6 with 0% error rate.',
        'Image optimization reduced payload weight by 95.8% across WebP assets.',
        'Independent Level 5 AI Agent-Native verification score of 92/100.'
      ],
      stack: ['Hostinger CDN & Wordfence WAF', 'PHP', 'MySQL', 'RBAC', 'WebP', 'k6 Load Test'],
      link: 'https://smpmuh35jkt.sch.id/',
      linkLabel: 'VISIT SMPMUH35JKT.SCH.ID ↗'
    },
    jilidsatu: {
      kind: '02 // EDTECH & PRIVACY ARCHITECTURE',
      title: 'JilidSatu.id (MPA Ahlul Wafa)',
      problem: 'Qur\'anic learning operations relied on scattered chats and manual records without strict role separation between learners, instructors, and leadership. Families also needed a fast public reference library with transparent privacy disclosures.',
      arch: [
        'Four strictly separated portals (Student, Teacher, Owner, Partner) with role-isolated session namespaces enforcing backend authorization.',
        'Custom REST API endpoints paired with client-side media compression to keep uploads fast and bandwidth low.',
        'Zero-DB-bloat static reference suite with 114-surah interactive Tajwid Al-Qur\'an, 40 daily prayers, 2027 Islamic calendar, and 514-city prayer schedules.',
        'Dedicated public Privacy Policy & Terms pages aligned with UU PDP No. 27/2022.'
      ],
      outcomes: [
        'PageSpeed benchmarks of 94 / 94 (mobile and desktop).',
        'AI Readiness audit score of 100 / 100.',
        '114-surah interactive Tajwid index, 40 daily prayers, 2027 calendar, and 514-city prayer schedules.'
      ],
      stack: ['4-Portal RBAC', 'Custom REST API', 'Tajwid Engine', 'UU PDP Notice', 'Technical SEO'],
      link: 'https://jilidsatu.id/',
      linkLabel: 'VISIT JILIDSATU.ID ↗'
    },
    glints: {
      kind: '03 // OPEN-SOURCE ENGINEERING',
      title: 'Glints-Hunter-Auto-Apply',
      problem: 'Heavy headless-browser automation tools consume excessive memory, risk accidental actions, and scatter credentials across external services. This extended desktop client focuses on transparent, auditable API interaction with safe defaults.',
      arch: [
        'Built with Electron, TypeScript, and Node.js, communicating directly with REST and GraphQL endpoints over lightweight HTTP instead of Puppeteer or Playwright.',
        'Simulation mode (dry-run) enabled by default so no real submission occurs until the user explicitly opts in after reviewing filters.',
        'Local-only storage for settings, OAuth tokens, and application history (portable folder next to the .exe or %APPDATA%).',
        'HTTP 429 Retry-After cooldown handling, daily caps, and SHA256-verified releases. Upstream core credited to ReverserID/Glints-Bot-Apply.'
      ],
      outcomes: [
        'Cross-platform packaging targets (Windows portable .exe, NSIS setup, Linux AppImage/deb/rpm).',
        'Zero external backend required — credentials stay strictly on the user\'s machine.',
        'Clean TypeScript separation across API client, filters, rate-limit scheduler, and Electron UI.'
      ],
      stack: ['Electron 45', 'TypeScript', 'Node.js', 'REST / GraphQL', 'Rate-Limiting', 'Local-Only Storage'],
      link: 'https://github.com/ramsezbrags/Glints-Hunter-Auto-Apply',
      linkLabel: 'VIEW GITHUB REPOSITORY ↗'
    }
  };

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Theme Toggle (Light: Constructivist Zine / Dark: Horror-Punk Terminal) */
  var themeBtn = document.getElementById('themeToggle');
  function syncThemeAria() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (themeBtn) themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }
  syncThemeAria();
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('mm_theme', next); } catch (e) {}
      syncThemeAria();
    });
  }

  /* 2. Mobile Menu Toggle */
  var menuBtn = document.getElementById('menuToggle');
  var mobileNav = document.getElementById('mobileNav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      var open = mobileNav.hidden;
      mobileNav.hidden = !open;
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileNav.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 3. Scroll-Driven Sticky Stacked Cards Motion (60fps GPU transform) */
  var stackCards = Array.prototype.slice.call(document.querySelectorAll('.stack-card'));
  if (stackCards.length > 1 && !reduceMotion) {
    var ticking = false;
    function updateStack() {
      ticking = false;
      for (var i = 0; i < stackCards.length - 1; i++) {
        var card = stackCards[i];
        var next = stackCards[i + 1];
        var nextTop = next.getBoundingClientRect().top;
        var triggerStart = window.innerHeight * 0.92;
        var triggerEnd = 136;
        var progress = Math.max(0, Math.min(1, (triggerStart - nextTop) / (triggerStart - triggerEnd)));
        var scale = 1 - progress * 0.036;
        var tilt = (i % 2 === 0 ? -1 : 1) * progress * 0.65;
        card.style.transform = progress > 0.01
          ? 'scale(' + scale.toFixed(4) + ') rotate(' + tilt.toFixed(3) + 'deg)'
          : '';
      }
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateStack);
      }
    }, { passive: true });
    updateStack();
  }

  /* 4. Animated 4-KPI Count-Up */
  var kpiVals = document.querySelectorAll('.kpi-val[data-count]');
  if (kpiVals.length && !reduceMotion && 'IntersectionObserver' in window) {
    var kpiObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        kpiObs.unobserve(el);
        var target = parseInt(el.getAttribute('data-count'), 10);
        var suffix = el.getAttribute('data-suffix') || '';
        var start = performance.now();
        var dur = 680;
        function step(now) {
          var t = Math.min(1, (now - start) / dur);
          var eased = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.round(eased * target) + suffix;
          if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    kpiVals.forEach(function (el) { kpiObs.observe(el); });
  }

  /* 5. Accessible Case Study Drawer */
  var drawer = document.getElementById('caseDrawer');
  var backdrop = document.getElementById('drawerBackdrop');
  var closeTop = document.getElementById('drawerClose');
  var closeBottom = document.getElementById('drawerCloseBtn');
  var lastTrigger = null;

  function fillList(id, items) {
    var ul = document.getElementById(id);
    if (!ul) return;
    while (ul.firstChild) ul.removeChild(ul.firstChild);
    items.forEach(function (txt) {
      var li = document.createElement('li');
      li.textContent = txt;
      ul.appendChild(li);
    });
  }

  function openDrawer(key, trigger) {
    var data = CASES[key];
    if (!data || !drawer || !backdrop) return;
    lastTrigger = trigger || null;
    document.getElementById('drawerKind').textContent = data.kind;
    document.getElementById('drawerTitle').textContent = data.title;
    document.getElementById('drawerProblem').textContent = data.problem;
    fillList('drawerArch', data.arch);
    fillList('drawerOutcomes', data.outcomes);
    fillList('drawerStack', data.stack);
    var lnk = document.getElementById('drawerLink');
    lnk.href = data.link;
    lnk.textContent = data.linkLabel;

    backdrop.hidden = false;
    drawer.hidden = false;
    document.body.classList.add('drawer-open');
    requestAnimationFrame(function () {
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
      closeTop.focus();
    });
  }

  function closeDrawer() {
    if (!drawer || drawer.hidden) return;
    backdrop.classList.remove('is-open');
    drawer.classList.remove('is-open');
    document.body.classList.remove('drawer-open');
    setTimeout(function () {
      backdrop.hidden = true;
      drawer.hidden = true;
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }, reduceMotion ? 0 : 220);
  }

  document.querySelectorAll('[data-case]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openDrawer(btn.getAttribute('data-case'), btn);
    });
  });
  if (closeTop) closeTop.addEventListener('click', closeDrawer);
  if (closeBottom) closeBottom.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && !drawer.hidden) closeDrawer();
  });

  /* 6. Scroll-Spy Active Nav */
  if ('IntersectionObserver' in window) {
    var navLinks = document.querySelectorAll('.site-nav a[href^="#"]');
    var map = {};
    navLinks.forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      var sec = document.getElementById(id);
      if (sec) map[id] = { link: a, el: sec };
    });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && map[entry.target.id]) {
          navLinks.forEach(function (l) { l.classList.remove('is-active'); });
          map[entry.target.id].link.classList.add('is-active');
        }
      });
    }, { rootMargin: '-28% 0px -60% 0px', threshold: 0 });
    Object.keys(map).forEach(function (k) { obs.observe(map[k].el); });
  }
})();
