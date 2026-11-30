const VAULT_ICONS = {
  exitVault: `
    <svg viewBox="0 0 32 32" class="exit-door-icon" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M13 3h6v2.2a7.8 7.8 0 0 1 2.4 1l1.6-1.6 4.2 4.2-1.6 1.6a7.8 7.8 0 0 1 1 2.4H29v6h-2.2a7.8 7.8 0 0 1-1 2.4l1.6 1.6-4.2 4.2-1.6-1.6a7.8 7.8 0 0 1-2.4 1V29h-6v-2.2a7.8 7.8 0 0 1-2.4-1l-1.6 1.6-4.2-4.2 1.6-1.6a7.8 7.8 0 0 1-1-2.4H3v-6h2.2a7.8 7.8 0 0 1 1-2.4L4.6 8.8 8.8 4.6l1.6 1.6a7.8 7.8 0 0 1 2.6-1V3Z" fill="#3a4b54" stroke="#182230" stroke-width="1.6" stroke-linejoin="round" />
      <circle cx="16" cy="16" r="7.5" fill="#fff2b2" stroke="#182230" stroke-width="1.5" />
      <path d="M11.5 9.5 16 11v10l-4.5 1.5V9.5Z" fill="#e09f3e" stroke="#182230" stroke-width="1.5" stroke-linejoin="round" />
      <path d="M15.5 16h7.5M20.2 13.2 23 16l-2.8 2.8" stroke="#c85a53" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `
};

function getVaultIcon(name) {
  return VAULT_ICONS[name] || '';
}

function renderVaultIcons() {
  document.querySelectorAll('[data-icon]').forEach((el) => {
    const iconName = el.getAttribute('data-icon');
    if (iconName) {
      el.innerHTML = getVaultIcon(iconName);
    }
  });
}

window.VaultIcons = {
  get: getVaultIcon,
  renderAll: renderVaultIcons
};
