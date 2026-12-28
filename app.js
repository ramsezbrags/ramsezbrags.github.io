/* Pure Vanilla JS — Zero innerHTML, Accessible Drawer, Theme Toggle, Scroll-Spy */
(function () {
  'use strict';

  var CASES = {
    mugama: {
      kind: '01 · Institutional Platform',
      title: 'MUGAMA Digital Ecosystem',
      problem: 'A growing Jakarta junior high school needed one dependable digital backbone covering public admissions, daily e-learning, internal administration, and secure school-wide exams while protecting student and guardian personal data under Indonesia\'s PDP Law (UU No. 27/2022).',
      arch: [
        'Official portal (smpmuh35jkt.sch.id) served behind Hostinger CDN with Wordfence firewall, Cloudflare WAF protection, and Grade A+ security headers.',
        'MUGAMA-Exam CBT with dedicated Android APK and Windows Desktop clients designed for controlled exam sessions.',
        'PHP/MySQL E-Modul portal for centralized curriculum delivery and SIM MUGAMA internal administration enforcing role-based access control (RBAC).',
        'Converted legacy raster uploads to WebP to sharply reduce transfer weight and protect Core Web Vitals on mobile connections.'
      ],
      outcomes: [
        '505k Google Search Console impressions and 28.7k organic clicks reported for the school portal.',
        'CBT engine stress-tested at 195+ concurrent users via k6 with 0% error rate.',
        'Image optimization reduced payload weight by 95.8% across WebP assets.',
        'Independent Level 5 AI Agent-Native verification score of 92/100.'
      ],
      stack: ['Hostinger CDN', 'Wordfence', 'Cloudflare WAF', 'PHP', 'MySQL', 'RBAC', 'WebP', 'k6'],
      link: 'https://smpmuh35jkt.sch.id/',
      linkLabel: 'Visit smpmuh35jkt.sch.id'
    },
    jilidsatu: {
      kind: '02 · EdTech & Privacy Architecture',
      title: 'JilidSatu.id',
      problem: 'Qur\'anic learning operations relied on scattered chats and manual records without strict role separation between learners, instructors, and leadership. Families also needed a clean public reference library with transparent privacy disclosures.',
      arch: [
        'Four strictly separated portals (Student, Teacher, Owner, Partner) enforcing backend role authorization rather than hiding buttons in the UI.',
        'Custom REST API endpoints paired with client-side media compression to keep uploads fast and bandwidth low.',
        'Dedicated public Privacy Policy and Terms pages aligned with transparent registration data collection.',
        'Public knowledge hub with 114-surah Al-Qur\'an pages featuring interactive Tajwid highlighting, 40 daily prayers, 2027 Islamic calendar, and regional prayer schedules.'
      ],
      outcomes: [
        'PageSpeed benchmarks of 94 / 94 (mobile and desktop).',
        'AI Readiness audit score of 100 / 100.',
        '114-surah index, 40 daily prayers, 2027 calendar, and 514-city prayer schedule architecture.'
      ],
      stack: ['4-Portal RBAC', 'Custom REST API', 'Vanilla JS', 'PHP / MariaDB', 'Privacy Notice', 'Technical SEO'],
      link: 'https://jilidsatu.id/',
      linkLabel: 'Visit jilidsatu.id'
    },
    glints: {
      kind: '03 · Open-Source Engineering',
      title: 'Glints-Hunter-Auto-Apply',
      problem: 'Heavy headless-browser automation tools consume excessive memory, risk accidental actions, and often scatter credentials across external services. This extended desktop client focuses on transparent, auditable API interaction with safe defaults.',
      arch: [
        'Built with Electron, TypeScript, and Node.js, communicating directly with REST and GraphQL endpoints over lightweight HTTP instead of Puppeteer or Playwright.',
        'Simulation mode (dry-run) enabled by default so no real submission occurs until the user explicitly opts in after reviewing filters.',
        'Local-only storage for settings, OAuth tokens, and application history (portable folder next to the .exe or %APPDATA%).',
        'HTTP 429 Retry-After cooldown handling, daily caps, and SHA256-verified portable Windows .exe and NSIS installer releases. Upstream core credited to ReverserID/Glints-Bot-Apply.'
      ],
      outcomes: [
        'Cross-platform packaging targets (Windows portable .exe, NSIS setup, Linux AppImage/deb/rpm).',
        'Zero external backend required — credentials stay strictly on the user\'s machine.',
        'Clean TypeScript architecture separating API client, filters, rate-limit scheduler, and Electron UI.'
      ],
      stack: ['TypeScript', 'Electron', 'Node.js', 'REST API', 'GraphQL', 'Rate-Limiting', 'Local-Only Storage'],
      link: 'https://github.com/ramsezbrags/Glints-Hunter-Auto-Apply',
      linkLabel: 'View GitHub Repository'
    }
  };

  /* Theme toggle */
  var themeBtn = document.getElementById('themeToggle');
  function syncThemeAria() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (themeBtn) themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }
  syncThemeAria();
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('mm_theme', next); } catch (e) {}
      syncThemeAria();
    });
  }

  /* Mobile menu toggle */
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

  /* Accessible Case Study Drawer */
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
    }, 240);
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
    if (e.key === 'Escape' && drawer && !drawer.hidden) {
      closeDrawer();
    }
  });

  /* Scroll-spy active nav indicator */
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
