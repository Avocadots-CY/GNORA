// Keep the site's controls connected to Wix's existing Usercentrics manager.
(() => {
  const greek = document.documentElement.lang === 'el';
  const message = greek
    ? 'Οι ρυθμίσεις απορρήτου δεν είναι διαθέσιμες αυτή τη στιγμή. Δοκιμάστε ξανά ή επικοινωνήστε με τη ΓΝΩΡΑ.'
    : 'Privacy settings are temporarily unavailable. Please try again or contact GNORA.';
  function manager() {
    if (typeof window.__ucCmp?.showSecondLayer === 'function') return window.__ucCmp;
    if (typeof window.UC_UI?.showSecondLayer === 'function') return window.UC_UI;
    return null;
  }
  // The permanent footer link reopens the same Wix CMP. Suppress only its
  // duplicate floating trigger so it cannot cover page copy or form controls.
  // Leave the native trigger intact if our footer link or CMP API is absent.
  const styledRoots = new WeakSet();
  function useFooterTrigger() {
    if (!document.querySelector('[data-cookie-open]') || !manager()) return;
    const root = document.getElementById('usercentrics-cmp-ui')?.shadowRoot;
    if (!root) return;
    const ensureStyle = () => {
      if (root.getElementById('gnora-footer-consent-trigger')) return;
      const style = document.createElement('style');
      style.id = 'gnora-footer-consent-trigger';
      style.textContent = '#uc-main-dialog.privacyButton{display:none!important}';
      root.append(style);
    };
    ensureStyle();
    if (!styledRoots.has(root)) {
      styledRoots.add(root);
      new MutationObserver(ensureStyle).observe(root, { childList: true });
    }
  }
  window.addEventListener('UC_UI_INITIALIZED', useFooterTrigger);
  let attempts = 0;
  const waitForTrigger = setInterval(() => {
    useFooterTrigger();
    if (++attempts >= 100 || document.getElementById('usercentrics-cmp-ui')?.shadowRoot?.getElementById('gnora-footer-consent-trigger')) clearInterval(waitForTrigger);
  }, 200);
  useFooterTrigger();
  document.querySelectorAll('[data-cookie-open]').forEach(button => {
    button.addEventListener('click', async () => {
      const notice = document.getElementById('consent-status');
      if (notice) notice.textContent = '';
      button.disabled = true;
      try {
        const deadline = Date.now() + 10000;
        while (!manager() && Date.now() < deadline) await new Promise(resolve => setTimeout(resolve, 200));
        const cmp = manager();
        if (!cmp) throw new Error('Consent manager unavailable');
        await cmp.showSecondLayer();
      } catch {
        if (notice) notice.textContent = message;
      } finally { button.disabled = false; }
    });
  });
})();
