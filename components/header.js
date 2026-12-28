/* ============================================
   Header Component
   ============================================ */

const Header = (() => { 
  const NAV_LINKS = [
    { label: 'Generator',       href: '/#generator' },
    { label: 'Features',        href: '/#features'  },
    { label: 'How It Works',    href: '/#how-it-works' },
    { label: 'Blog',            href: '/blog'  },
    { label: 'FAQ',             href: '/#faq'        },
    { label: 'Free Tools',      href: '/whatsapp-tools' },
    { label: 'WhatsApp Groups', href: '/whatsapp-groups' },
  ];

  function injectShareStyles() {
    if (document.getElementById('wa-share-widget-styles')) return;
    const style = document.createElement('style');
    style.id = 'wa-share-widget-styles';
    style.textContent = `
      .wa-share-widget {
        position: fixed;
        right: 0;
        top: 50%;
        transform: translateY(-50%);
        z-index: 999;
        display: flex;
        align-items: center;
        gap: 0;
        background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
        color: #ffffff;
        text-decoration: none;
        padding: 12px 14px 12px 12px;
        border-radius: 30px 0 0 30px;
        box-shadow: -4px 6px 20px rgba(37, 211, 102, 0.35), 0 2px 8px rgba(0, 0, 0, 0.12);
        cursor: pointer;
        border: 1px solid rgba(255, 255, 255, 0.25);
        border-right: none;
        transition: padding 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                    box-shadow 0.35s ease,
                    gap 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                    transform 0.3s ease;
        overflow: hidden;
        animation: waFloatIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }

      .wa-share-widget:hover,
      .wa-share-widget:focus-visible {
        gap: 10px;
        padding: 12px 18px 12px 14px;
        box-shadow: -6px 8px 28px rgba(37, 211, 102, 0.55), 0 4px 12px rgba(0, 0, 0, 0.18);
        outline: none;
      }

      .wa-share-widget__icon {
        position: relative;
        width: 28px;
        height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .wa-share-widget__icon::before {
        content: '';
        position: absolute;
        inset: -4px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.35);
        animation: waPulseRing 2.2s ease-out infinite;
        pointer-events: none;
      }

      .wa-share-widget__icon svg {
        width: 26px;
        height: 26px;
        position: relative;
        z-index: 1;
        transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
      }

      .wa-share-widget:hover .wa-share-widget__icon svg {
        transform: rotate(-12deg) scale(1.1);
      }

      .wa-share-widget__text {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        font-size: 14px;
        font-weight: 600;
        letter-spacing: 0.2px;
        white-space: nowrap;
        max-width: 0;
        opacity: 0;
        transform: translateX(10px);
        transition: max-width 0.4s cubic-bezier(0.22, 1, 0.36, 1),
                    opacity 0.3s ease,
                    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      }

      .wa-share-widget:hover .wa-share-widget__text,
      .wa-share-widget:focus-visible .wa-share-widget__text,
      .wa-share-widget.is-peeking .wa-share-widget__text {
        max-width: 150px;
        opacity: 1;
        transform: translateX(0);
      }

      .wa-share-widget.is-peeking {
        gap: 10px;
        padding: 12px 18px 12px 14px;
      }

      /* Floating New Year Card Widget right below WhatsApp Share */
      .ny-card-widget {
        position: fixed;
        right: 0;
        top: calc(50% + 62px);
        transform: translateY(-50%);
        z-index: 998;
        display: flex;
        align-items: center;
        gap: 0;
        background: linear-gradient(135deg, #F59E0B 0%, #D97706 55%, #0D1F17 100%);
        color: #ffffff;
        text-decoration: none;
        padding: 11px 14px 11px 12px;
        border-radius: 30px 0 0 30px;
        box-shadow: -4px 6px 20px rgba(245, 158, 11, 0.35), 0 2px 8px rgba(0, 0, 0, 0.14);
        cursor: pointer;
        border: 1px solid rgba(255, 255, 255, 0.3);
        border-right: none;
        transition: padding 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                    box-shadow 0.35s ease,
                    gap 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                    transform 0.3s ease;
        overflow: hidden;
        animation: nyFloatIn 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }

      .ny-card-widget:hover,
      .ny-card-widget:focus-visible {
        gap: 10px;
        padding: 11px 18px 11px 14px;
        box-shadow: -6px 8px 28px rgba(245, 158, 11, 0.55), 0 4px 12px rgba(0, 0, 0, 0.2);
        outline: none;
      }

      .ny-card-widget__icon {
        position: relative;
        width: 28px;
        height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .ny-card-widget__icon svg {
        width: 24px;
        height: 24px;
        position: relative;
        z-index: 1;
        transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      }

      .ny-card-widget:hover .ny-card-widget__icon svg {
        transform: rotate(15deg) scale(1.12);
      }

      .ny-card-widget__text {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        font-size: 13.5px;
        font-weight: 600;
        letter-spacing: 0.2px;
        white-space: nowrap;
        max-width: 0;
        opacity: 0;
        transform: translateX(10px);
        transition: max-width 0.4s cubic-bezier(0.22, 1, 0.36, 1),
                    opacity 0.3s ease,
                    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      }

      .ny-card-widget:hover .ny-card-widget__text,
      .ny-card-widget:focus-visible .ny-card-widget__text,
      .ny-card-widget.is-peeking .ny-card-widget__text {
        max-width: 150px;
        opacity: 1;
        transform: translateX(0);
      }

      .ny-card-widget.is-peeking {
        gap: 10px;
        padding: 11px 18px 11px 14px;
      }

      @keyframes waPulseRing {
        0%   { transform: scale(0.85); opacity: 0.75; }
        70%  { transform: scale(1.45); opacity: 0; }
        100% { transform: scale(1.45); opacity: 0; }
      }

      @keyframes waFloatIn {
        0%   { transform: translate(100%, -50%); opacity: 0; }
        100% { transform: translate(0, -50%); opacity: 1; }
      }

      @keyframes nyFloatIn {
        0%   { transform: translate(100%, -50%); opacity: 0; }
        100% { transform: translate(0, -50%); opacity: 1; }
      }

      @media (max-width: 600px) {
        .wa-share-widget {
          padding: 10px 10px 10px 10px;
        }
        .wa-share-widget__icon {
          width: 24px;
          height: 24px;
        }
        .wa-share-widget__icon svg {
          width: 22px;
          height: 22px;
        }
        .wa-share-widget__text {
          font-size: 13px;
        }

        .ny-card-widget {
          top: calc(50% + 54px);
          padding: 9px 10px 9px 10px;
        }
        .ny-card-widget__icon {
          width: 24px;
          height: 24px;
        }
        .ny-card-widget__icon svg {
          width: 20px;
          height: 20px;
        }
        .ny-card-widget__text {
          font-size: 12.5px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function render() {
    return `
<header class="site-header" id="site-header" role="banner">
  <div class="header-inner container">
    <a class="header-logo" href="/" aria-label="WhatsApp Link Generator Home">
      <span class="logo-icon" aria-hidden="true">
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="20" fill="white"/>
          <text 
            x="50%" 
            y="50%" 
            text-anchor="middle" 
            fill="#25D366" 
            font-size="16" 
            font-family="Arial, sans-serif" 
            font-weight="bold" 
            dy=".3em">
            WA
          </text>
        </svg>
      </span>
      <span class="logo-text">
        <span class="logo-name">WA Link</span>
        <span class="logo-tag">Generator</span>
      </span>
    </a>

    <nav class="header-nav" id="header-nav" aria-label="Main navigation">
      <ul class="nav-list">
        ${NAV_LINKS.map(l => `
          <li><a class="nav-link" href="${l.href}">${l.label}</a></li>
        `).join('')}
      </ul>
    </nav>

    <div class="header-actions">
      <a href="/#generator" class="btn btn--primary btn--sm header-cta">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
        Create Link
      </a>
      <button class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="header-nav">
        <span class="hamburger" aria-hidden="true">
          <span></span><span></span><span></span>
        </span>
      </button>
    </div>
  </div>
</header>
<div class="nav-overlay" id="nav-overlay"></div>

<!-- Floating Middle-Right WhatsApp Share Widget -->
<a
  href="#"
  class="wa-share-widget"
  id="wa-share-widget"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Share this page with friends on WhatsApp"
>
  <span class="wa-share-widget__icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.16C10.57 20.16 9.12 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.98 3.8 13.46 3.8 11.91C3.8 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.32 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.05 20.16ZM16.56 14C16.31 13.88 15.1 13.28 14.87 13.2C14.64 13.12 14.48 13.08 14.31 13.32C14.15 13.57 13.67 14.13 13.52 14.3C13.38 14.46 13.23 14.48 12.99 14.36C12.74 14.23 11.95 13.98 11.01 13.14C10.28 12.49 9.79 11.68 9.65 11.43C9.5 11.19 9.63 11.05 9.76 10.93C9.87 10.82 10.01 10.64 10.13 10.5C10.25 10.35 10.3 10.25 10.38 10.08C10.46 9.92 10.42 9.77 10.36 9.65C10.3 9.52 9.81 8.31 9.6 7.82C9.4 7.34 9.2 7.41 9.05 7.4C8.9 7.39 8.74 7.39 8.57 7.39C8.41 7.39 8.14 7.45 7.91 7.7C7.69 7.95 7.05 8.55 7.05 9.77C7.05 10.99 7.93 12.17 8.06 12.34C8.18 12.5 9.8 15 12.28 16.07C12.87 16.32 13.33 16.48 13.69 16.59C14.28 16.78 14.82 16.75 15.25 16.69C15.72 16.62 16.71 16.09 16.92 15.51C17.12 14.93 17.12 14.44 17.06 14.34C17 14.24 16.81 14.13 16.56 14Z"/>
    </svg>
  </span>
  <span class="wa-share-widget__text">Share with friends</span>
</a>

<!-- Floating Middle-Right New Year Card Button -->
<a
  href="/new-year.html"
  class="ny-card-widget"
  id="ny-card-widget"
  aria-label="Open interactive New Year wishing card"
>
  <span class="ny-card-widget__icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3l1.9 4.2L18 9.1l-4.1 1.9L12 15.2l-1.9-4.2L6 9.1l4.1-1.9L12 3z"/>
      <path d="M19 15l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9.9-2z"/>
      <path d="M5 16l.7 1.5L7.2 18l-1.5.7L5 20.2l-.7-1.5L2.8 18l1.5-.7L5 16z"/>
    </svg>
  </span>
  <span class="ny-card-widget__text">New Year Card</span>
</a>`;
  }

  function initShareWidget() {
    const shareBtn = document.getElementById('wa-share-widget');
    const nyBtn    = document.getElementById('ny-card-widget');
    if (!shareBtn) return;

    const updateShareUrl = () => {
      const shareText = `${document.title}\n${window.location.href}`;
      shareBtn.href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    };

    updateShareUrl();
    shareBtn.addEventListener('click', updateShareUrl);

    setTimeout(() => {
      shareBtn.classList.add('is-peeking');
      if (nyBtn) nyBtn.classList.add('is-peeking');
      setTimeout(() => {
        shareBtn.classList.remove('is-peeking');
        if (nyBtn) nyBtn.classList.remove('is-peeking');
      }, 2800);
    }, 1200);
  }

  function init() {
    const header   = document.getElementById('site-header');
    const toggle   = document.getElementById('nav-toggle');
    const nav      = document.getElementById('header-nav');
    const overlay  = document.getElementById('nav-overlay');
    if (!header || !toggle || !nav || !overlay) return;

    initShareWidget();

    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    function openMenu() {
      nav.classList.add('open');
      overlay.classList.add('active');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      toggle.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    function closeMenu() {
      nav.classList.remove('open');
      overlay.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      toggle.classList.remove('active');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', () => {
      nav.classList.contains('open') ? closeMenu() : openMenu();
    });
    overlay.addEventListener('click', closeMenu);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 900) closeMenu(); });

    nav.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', closeMenu));

    const links = Array.from(nav.querySelectorAll('.nav-link'));
    const path  = location.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
    const isHome = path === '/' || path === '';
    const hashOf = l => (l.getAttribute('href').split('#')[1] || '');
    const pathOf = l => (l.getAttribute('href').split('#')[0] || '/');

    if (!isHome) {
      links.forEach(l => {
        const p = pathOf(l);
        const active = p !== '/' && !l.getAttribute('href').includes('#') &&
          (path === p || (p === '/whatsapp-groups' && /whatsapp-groups$/.test(path)) ||
           (p === '/whatsapp-tools' && /^\/whatsapp-(tools|chat-button-generator|text-formatter|chat-viewer-stats)$/.test(path)));
        l.classList.toggle('active', active);
        if (active) l.setAttribute('aria-current', 'page');
      });
      return;
    }

    const sectionLinks = links.filter(l => hashOf(l));
    const sections = sectionLinks.map(l => document.getElementById(hashOf(l))).filter(Boolean);
    if (!('IntersectionObserver' in window) || !sections.length) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        sectionLinks.forEach(l => l.classList.toggle('active', hashOf(l) === e.target.id));
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(s => io.observe(s));
  }

  function mount(selector = '#header-root') {
    const root = document.querySelector(selector);
    if (!root) return;
    injectShareStyles();
    root.innerHTML = render();
    init();
  }

  return { mount };
})();
