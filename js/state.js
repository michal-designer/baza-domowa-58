window.AppState = {
  db: null,
  vaults: [],
  currentVault: null,
  currentUser: null,
  items: []
};

window.generateLogin = function(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/ą/g, 'a').replace(/ć/g, 'c').replace(/ę/g, 'e')
    .replace(/ł/g, 'l').replace(/ń/g, 'n').replace(/ó/g, 'o')
    .replace(/ś/g, 's').replace(/ź/g, 'z').replace(/ż/g, 'z')
    .replace(/[^a-z0-9]/g, '');
};

window.openView = function(viewId) {
  const views = ['viewHub', 'viewPlan', 'viewRecipe', 'viewShopping', 'viewThermomix', 'viewMembers'];
  views.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('hidden', id !== viewId);
  });
  
  const backBtn = document.getElementById('backToHubBtn');
  if (backBtn) backBtn.classList.toggle('hidden', viewId === 'viewHub');
};
