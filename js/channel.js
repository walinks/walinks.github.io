/* ============================================
   WhatsApp Channel Widget
   Floating "Join Channel" button below header
   ============================================ */

const ChannelWidget = (() => {
  // 👇 Replace with your actual WhatsApp channel URL
  const CHANNEL_URL = 'https://whatsapp.com/channel/0029VbEhlM15kg6zv3zT670K';

  function injectStyles() {
    if (document.getElementById('wa-channel-widget-styles')) return;
    const style = document.createElement('style');
    style.id = 'wa-channel-widget-styles';
    style.textContent = `
      .wa-channel-widget {
        position: fixed;
        top: var(--channel-top, 88px);
        right: 18px;
        z-index: 1000;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 10px 16px 10px 12px;
        background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
        color: #fff;
        text-decoration: none;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        font-size: 13.5px;
        font-weight: 600;
        letter-spacing: 0.2px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.25);
        box-shadow: 0 6px 22px rgba(37, 211, 102, 0.35), 0 2px 8px rgba(0, 0, 0, 0.12);
        cursor: pointer;
        transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
                    box-shadow 0.3s ease,
                    padding 0.3s cubic-bezier(0.22, 1, 0.36, 1),
                    top 0.25s ease;
        animation: waChannelIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
        overflow: hidden;
        white-space: nowrap;
      }

      .wa-channel-widget:hover,
      .wa-channel-widget:focus-visible {
        transform: translateY(-2px);
        box-shadow: 0 10px 30px rgba(37, 211, 102, 0.55), 0 4px 12px rgba(0, 0, 0, 0.18);
        outline: none;
      }

      .wa-channel-widget__icon {
        position: relative;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .wa-channel-widget__icon::before {
        content: '';
        position: absolute;
        inset: -4px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        animation: waChannelPulse 2.2s ease-out infinite;
        pointer-events: none;
      }

      .wa-channel-widget__icon svg {
        width: 22px;
        height: 22px;
        position: relative;
        z-index: 1;
        transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
      }

      .wa-channel-widget:hover .wa-channel-widget__icon svg {
        transform: rotate(-10deg) scale(1.1);
      }

      .wa-channel-widget__text {
        position: relative;
        z-index: 1;
      }

      .wa-channel-widget__badge {
        position: absolute;
        top: -4px;
        right: -4px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #FF3B30;
        border: 2px solid #fff;
        z-index: 2;
      }

      @keyframes waChannelPulse {
        0%   { transform: scale(0.85); opacity: 0.75; }
        70%  { transform: scale(1.5);  opacity: 0; }
        100% { transform: scale(1.5);  opacity: 0; }
      }

      @keyframes waChannelIn {
        0%   { transform: translateY(-120%); opacity: 0; }
        100% { transform: translateY(0); opacity: 1; }
      }

      /* Hide while mobile menu is open */
      .nav-overlay.active ~ .wa-channel-widget {
        opacity: 0;
        pointer-events: none;
        visibility: hidden;
      }

      @media (max-width: 600px) {
        .wa-channel-widget {
          top: var(--channel-top, 72px);
          right: 12px;
          padding: 8px 12px 8px 8px;
          font-size: 12.5px;
          gap: 6px;
        }
        .wa-channel-widget__icon {
          width: 20px;
          height: 20px;
        }
        .wa-channel-widget__icon svg {
          width: 18px;
          height: 18px;
        }
      }

      @media (max-width: 420px) {
        .wa-channel-widget__text { display: none; }
        .wa-channel-widget { padding: 8px; }
      }
    `;
    document.head.appendChild(style);
  }

  function render() {
    return `
<a
  href="${CHANNEL_URL}"
  class="wa-channel-widget"
  id="wa-channel-widget"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Join our WhatsApp channel for fresh group links"
>
  <span class="wa-channel-widget__icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 11l18-5v12L3 14v-3z"/>
      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>
    </svg>
    <span class="wa-channel-widget__badge" aria-hidden="true"></span>
  </span>
  <span class="wa-channel-widget__text">Join Channel</span>
</a>`;
  }

  function positionBelowHeader() {
    const header = document.getElementById('site-header');
    const widget = document.getElementById('wa-channel-widget');
    if (!header || !widget) return;
    const h = header.getBoundingClientRect().height;
    const gap = window.innerWidth <= 600 ? 12 : 14;
    document.documentElement.style.setProperty('--channel-top', `${Math.round(h + gap)}px`);
  }

  function mount(selector = 'body') {
    if (document.getElementById('wa-channel-widget')) return;
    injectStyles();
    const root = document.querySelector(selector);
    if (!root) return;
    root.insertAdjacentHTML('beforeend', render());

    positionBelowHeader();
    window.addEventListener('resize', positionBelowHeader);
    window.addEventListener('scroll', positionBelowHeader, { passive: true });
  }

  return { mount };
})();

/* Auto-mount on DOM ready */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => ChannelWidget.mount());
} else {
  ChannelWidget.mount();
}
