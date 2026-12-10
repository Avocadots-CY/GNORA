// Keep the site's controls connected to Wix's existing Usercentrics manager.
(() => {
  const greek = document.documentElement.lang === 'el';
  const message = greek
    ? 'Οι ρυθμίσεις απορρήτου δεν είναι διαθέσιμες αυτή τη στιγμή. Δοκιμάστε ξανά ή επικοινωνήστε με τη ΓΝΩΡΑ.'
    : 'Privacy settings are temporarily unavailable. Please try again or contact GNORA.';
  function manager() {
    if (typeof window.UC_UI?.showSecondLayer === 'function') return window.UC_UI;
    if (typeof window.__ucCmp?.showSecondLayer === 'function') return window.__ucCmp;
    return null;
  }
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
