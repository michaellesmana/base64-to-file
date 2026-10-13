/* Bundled locally in each project; navigation and branding come from Mikerni Studio. */
(() => {
  const content = {"id":{"nav":[{"key":"home","label":"Beranda","href":"/"},{"key":"who","label":"Tentang Kami","href":"/who-we-are"},{"key":"services","label":"Layanan","href":"/services"},{"key":"projects","label":"Portofolio","href":"/projects"},{"key":"templates","label":"Template Usaha","href":"/template-usaha","badge":"Baru","featured":true,"direct":true},{"key":"solutions","label":"Solusi","href":"/solutions"},{"key":"testimonials","label":"Testimoni","href":"/testimonials"},{"key":"blog","label":"Blog","href":"/blog"},{"key":"pricing","label":"Investasi","href":"/pricing"},{"key":"faq","label":"FAQ","href":"/faq"},{"key":"contact","label":"Kontak","href":"/contact"}],"common":{"homeAria":"Beranda Mikerni Studio","startProject":"Konsultasi Gratis","menu":"Menu","close":"Tutup","languageSwitcher":"Pilih bahasa"}},"en":{"nav":[{"key":"home","label":"Home","href":"/"},{"key":"who","label":"Who We Are","href":"/who-we-are"},{"key":"services","label":"Services","href":"/services"},{"key":"projects","label":"Portfolio","href":"/projects"},{"key":"templates","label":"Business Templates","href":"/template-usaha","badge":"New","featured":true,"direct":true},{"key":"solutions","label":"Solutions","href":"/solutions"},{"key":"testimonials","label":"Testimonials","href":"/testimonials"},{"key":"blog","label":"Insights","href":"/blog"},{"key":"pricing","label":"Investment","href":"/pricing"},{"key":"faq","label":"FAQ","href":"/faq"},{"key":"contact","label":"Contact","href":"/contact"}],"common":{"homeAria":"Mikerni Studio home","startProject":"Free Consultation","menu":"Menu","close":"Close","languageSwitcher":"Choose language"}}};
  const logo = 'data:image/webp;base64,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';
  const studioOrigin = 'https://www.mikernistudio.com';
  const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);

  class MikerniStudioHeader extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this.locale = 'en';
      this.previousOverflow = null;
      this.media = window.matchMedia('(max-width: 1400px)');
      this.onMediaChange = () => { if (!this.media.matches) this.closeMenu(); };
      this.onClick = event => {
        const button = event.target.closest('button');
        if (button?.dataset.action === 'open') this.openMenu();
        if (button?.dataset.action === 'close') this.closeMenu();
        if (button?.dataset.locale) {
          this.closeMenu(false);
          this.locale = button.dataset.locale;
          this.render();
          this.shadowRoot.querySelector(`[data-locale="${this.locale}"]`)?.focus();
        }
        if (event.target.closest('a')) this.closeMenu(false);
      };
    }

    connectedCallback() {
      this.locale = (this.getAttribute('lang') || document.documentElement.lang).startsWith('id') ? 'id' : 'en';
      this.render();
      this.shadowRoot.addEventListener('click', this.onClick);
      // Game shortcuts must not consume Space/Enter or arrow keys used in the header.
      this.stopKeyboard = event => {
        event.stopPropagation();
        const dialog = this.shadowRoot.querySelector('dialog');
        if (event.type !== 'keydown' || event.key !== 'Tab' || !dialog?.open) return;
        const controls = [...dialog.querySelectorAll('button, a[href]')];
        const first = controls[0];
        const last = controls[controls.length - 1];
        const active = this.shadowRoot.activeElement;
        // Wrap at the drawer boundaries instead of sending focus into browser chrome.
        if (event.shiftKey && active === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && active === last) { event.preventDefault(); first.focus(); }
      };
      this.shadowRoot.addEventListener('keydown', this.stopKeyboard);
      this.shadowRoot.addEventListener('keyup', this.stopKeyboard);
      this.media.addEventListener('change', this.onMediaChange);
    }

    disconnectedCallback() {
      this.closeMenu(false);
      this.media.removeEventListener('change', this.onMediaChange);
      this.shadowRoot.removeEventListener('click', this.onClick);
      this.shadowRoot.removeEventListener('keydown', this.stopKeyboard);
      this.shadowRoot.removeEventListener('keyup', this.stopKeyboard);
    }

    openMenu() {
      const dialog = this.shadowRoot.querySelector('dialog');
      if (dialog.open || !this.media.matches) return;
      this.previousOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      this.setAttribute('open', '');
      this.shadowRoot.querySelector('[data-action="open"]').setAttribute('aria-expanded', 'true');
      // A native dialog provides keyboard focus containment and makes the app inert.
      dialog.showModal();
      this.dispatchEvent(new CustomEvent('mikerni-menu-toggle', { detail: { open: true } }));
    }

    closeMenu(restoreFocus = true) {
      const dialog = this.shadowRoot.querySelector('dialog');
      if (dialog?.open) dialog.close();
      this.removeAttribute('open');
      if (this.previousOverflow !== null) {
        document.documentElement.style.overflow = this.previousOverflow;
        this.previousOverflow = null;
      }
      const button = this.shadowRoot.querySelector('[data-action="open"]');
      button?.setAttribute('aria-expanded', 'false');
      if (restoreFocus) button?.focus();
      this.dispatchEvent(new CustomEvent('mikerni-menu-toggle', { detail: { open: false } }));
    }

    render() {
      const { nav, common } = content[this.locale];
      const navigation = nav.map(item => `<a href="${studioOrigin}${item.href}" data-nav-key="${item.key}"${item.featured ? ' class="featured"' : ''}>
        <span>${escapeHtml(item.label)}</span>${item.badge ? `<b>${escapeHtml(item.badge)}</b>` : ''}</a>`).join('');
      const languages = `<div class="languages" role="group" aria-label="${escapeHtml(common.languageSwitcher)}">
        <button type="button" data-locale="id" aria-pressed="${this.locale === 'id'}" aria-label="Bahasa Indonesia">ID</button>
        <button type="button" data-locale="en" aria-pressed="${this.locale === 'en'}" aria-label="English">EN</button></div>`;
      const consultation = `<a class="consultation" href="${studioOrigin}/contact">${escapeHtml(common.startProject)}</a>`;
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; color: #fff7e6; font: 500 14px/1.4 ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }
          * { box-sizing: border-box; }
          a { color: inherit; text-decoration: none; }
          button { font: inherit; color: inherit; cursor: pointer; }
          a:focus-visible, button:focus-visible { outline: 2px solid #f5d58a; outline-offset: 4px; }
          .bar { display: flex; align-items: center; justify-content: space-between; gap: 16px;
            height: var(--mikerni-header-height, 66px); padding: 0 clamp(16px, 3vw, 48px);
            background: rgba(5, 4, 3, .96); border-bottom: 1px solid rgba(219, 174, 94, .25);
            box-shadow: 0 18px 44px rgba(0, 0, 0, .18); }
          .brand { display: inline-flex; flex-shrink: 0; gap: 10px; align-items: center; min-height: 44px; }
          .brand img { width: 36px; height: 36px; object-fit: contain; filter: drop-shadow(0 0 12px rgba(245, 213, 138, .22)); }
          .wordmark { font-size: 14px; font-weight: 900; line-height: .98; letter-spacing: -.3px; }
          .wordmark strong { color: #f5d58a; }
          nav { display: flex; align-items: center; gap: clamp(8px, .8vw, 14px); }
          nav a { display: inline-flex; align-items: center; gap: 6px; min-height: 40px;
            white-space: nowrap; font-size: 12px; font-weight: 750; transition: color 180ms ease; }
          nav a:hover { color: #f5d58a; }
          nav b { padding: 2px 5px; border-radius: 99px; color: #0b0703; background: #f5d58a; font-size: 9px; }
          .featured { padding: 0 10px; border: 1px solid rgba(219, 174, 94, .4); border-radius: 99px; background: rgba(219, 174, 94, .08); }
          .tools { display: flex; gap: 12px; align-items: center; }
          .languages { display: inline-flex; padding: 3px; border: 1px solid rgba(219, 174, 94, .2); border-radius: 99px; }
          .languages button { min-width: 30px; min-height: 32px; padding: 0 5px; border: 0; border-radius: 99px; background: transparent; font-size: 11px; font-weight: 800; }
          .languages [aria-pressed="true"] { color: #0b0703; background: #f5d58a; }
          .consultation { display: inline-flex; align-items: center; justify-content: center;
            min-height: 40px; padding: 0 16px; border-radius: 99px; color: #0b0703; white-space: nowrap;
            background: linear-gradient(135deg, #b9822d, #f5d58a 48%, #8c5b1f); font-size: 12px; font-weight: 900; }
          .menu { display: none; width: 44px; height: 42px; padding: 12px; border: 1px solid rgba(245, 213, 138, .58); border-radius: 99px; background: rgba(219, 174, 94, .1); }
          .menu span { display: block; height: 2px; margin: 3px 0; border-radius: 99px; background: #f5d58a; }
          dialog { position: fixed; inset: var(--mikerni-header-height, 66px) 0 0; width: 100%;
            height: calc(100dvh - var(--mikerni-header-height, 66px)); max-width: none; max-height: none;
            margin: 0; padding: 20px max(16px, env(safe-area-inset-right)) max(24px, env(safe-area-inset-bottom));
            border: 0; color: #fff7e6; background: radial-gradient(circle at 18% 0%, rgba(219, 174, 94, .15), transparent 40%), #080603;
            overflow-y: auto; overscroll-behavior: contain; }
          dialog::backdrop { background: rgba(0, 0, 0, .4); }
          .drawer-heading { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 20px; }
          .drawer-heading strong { color: #f5d58a; font-size: 18px; }
          .close { min-width: 44px; min-height: 44px; border: 1px solid rgba(219, 174, 94, .35); border-radius: 99px; background: transparent; font-size: 24px; }
          dialog nav { align-items: stretch; flex-direction: column; gap: 8px; }
          dialog nav a { justify-content: space-between; min-height: 46px; padding: 10px 14px; border: 1px solid rgba(219, 174, 94, .18); border-radius: 14px; background: rgba(255, 255, 255, .035); font-size: 14px; }
          dialog .consultation { margin-top: 20px; min-height: 46px; width: 100%; }
          @media (max-width: 1400px) { .desktop-nav, .tools > .consultation { display: none; } .tools { margin-left: auto; } .menu { display: block; } }
          @media (min-width: 1401px) { .bar { gap: 10px; padding-inline: clamp(12px, 2vw, 40px); } }
          @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
        </style>
        <header class="bar" lang="${this.locale}">
          <a class="brand" href="${studioOrigin}/" aria-label="${escapeHtml(common.homeAria)}">
            <img src="${logo}" width="36" height="36" alt="" /><span class="wordmark"><strong>Mikerni</strong><br />Studio</span>
          </a>
          <nav class="desktop-nav" aria-label="Mikerni Studio">${navigation}</nav>
          <div class="tools">${languages}${consultation}
            <button class="menu" type="button" data-action="open" aria-label="${escapeHtml(common.menu)} Mikerni Studio" aria-controls="mikerni-navigation" aria-expanded="false"><span></span><span></span><span></span></button>
          </div>
        </header>
        <dialog id="mikerni-navigation" aria-label="${escapeHtml(common.menu)} Mikerni Studio" lang="${this.locale}">
          <div class="drawer-heading"><strong>Mikerni Studio</strong><button class="close" type="button" data-action="close" aria-label="${escapeHtml(common.close)}">&times;</button></div>
          <nav aria-label="Mikerni Studio">${navigation}</nav>${consultation}
        </dialog>`;
      const dialog = this.shadowRoot.querySelector('dialog');
      dialog.addEventListener('cancel', event => { event.preventDefault(); this.closeMenu(); });
      dialog.addEventListener('close', () => { if (this.hasAttribute('open')) this.closeMenu(false); });
    }
  }

  if (!customElements.get('mikerni-studio-header')) customElements.define('mikerni-studio-header', MikerniStudioHeader);
})();
