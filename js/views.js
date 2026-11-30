const VAULT_VIEW_IDS = [
  'viewHub',
  'viewPlan',
  'viewRecipe',
  'viewShopping',
  'viewThermomix',
  'viewMembers'
];

function updateVaultHubSummary() {
  const overviewEl = document.getElementById('vaultOverviewText');
  const vault = window.AppState?.currentVault;
  const user = window.AppState?.currentUser;

  if (!overviewEl) return;

  if (!vault || !user) {
    overviewEl.textContent = 'Stan Krypty i mieszkańcy...';
    return;
  }

  const vaultName = vault.name || vault.title || `Krypta #${vault.id}`;
  overviewEl.textContent = `Zalogowany jako ${user.name} w: ${vaultName}. Wybierz dział z paska powyżej, aby przejść do modułu.`;
}

function openView(viewId) {
  const targetId = VAULT_VIEW_IDS.includes(viewId) ? viewId : 'viewHub';

  VAULT_VIEW_IDS.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.toggle('hidden', id !== targetId);
    }
  });

  if (window.AppState) {
    window.AppState.activeView = targetId;
  }

  const backBtn = document.getElementById('backToHubBtn');
  if (backBtn) {
    backBtn.classList.toggle('hidden', targetId === 'viewHub');
  }

  document.querySelectorAll('[data-view-btn]').forEach((btn) => {
    btn.classList.toggle('nav-btn-active', btn.getAttribute('data-view-btn') === targetId);
  });

  if (targetId === 'viewHub') {
    updateVaultHubSummary();
  }
}

window.openView = openView;
window.VaultViews = {
  open: openView,
  refreshHub: updateVaultHubSummary
};
