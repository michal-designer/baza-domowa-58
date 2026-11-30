const VAULT_ICONS = {
  exitVault: `
    <img src="assets/icons/exiticon.svg" alt="" class="exit-door-icon" aria-hidden="true" />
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
