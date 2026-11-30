const STORAGE_KEYS = {
  vaultId: 'bd58_vault_id',
  userName: 'bd58_user_name',
  sbUrl: 'bd58_sb_url',
  sbKey: 'bd58_sb_key'
};

function setWastelandStatus(message) {
  const el = document.getElementById('wastelandStatus');
  if (el) el.textContent = message || '';
}

function getSupabaseCredentials() {
  const cfg = window.SUPABASE_CONFIG || {};
  const savedUrl = localStorage.getItem(STORAGE_KEYS.sbUrl);
  const savedKey = localStorage.getItem(STORAGE_KEYS.sbKey);

  const rawUrl = (savedUrl || cfg.url || '').trim();
  const rawKey = (savedKey || cfg.publishableKey || cfg.anonKey || '').trim();

  const hasValidUrl = rawUrl.startsWith('https://') && !rawUrl.includes('WKLEJ_TUTAJ');
  const hasValidKey = rawKey.length > 10 && !rawKey.includes('WKLEJ_TUTAJ');

  return {
    url: hasValidUrl ? rawUrl : '',
    key: hasValidKey ? rawKey : ''
  };
}

function toggleConfigBox(show) {
  const box = document.getElementById('supabaseConfigBox');
  if (!box) return;
  box.classList.toggle('hidden', !show);
  if (show) box.open = true;
}

async function initApp() {
  const { url, key } = getSupabaseCredentials();

  if (!url || !key || !window.supabase) {
    toggleConfigBox(true);
    setWastelandStatus('Brak poprawnego adresu URL Supabase w js/config.js. Uzupełnij go i odśwież stronę.');
    return;
  }

  toggleConfigBox(false);

  try {
    window.AppState.db = window.supabase.createClient(url, key);
    await loadVaultsList();
  } catch (err) {
    toggleConfigBox(true);
    setWastelandStatus('Błąd połączenia z bazą: ' + (err.message || err));
  }
}

async function loadVaultsList() {
  const select = document.getElementById('vaultSelect');
  const knockSelect = document.getElementById('knockVaultSelect');
  if (!window.AppState.db || !select) return;

  setWastelandStatus('Ładowanie listy Krypt...');

  const { data, error } = await window.AppState.db
    .from('vaults')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    setWastelandStatus('Nie udało się pobrać listy Krypt: ' + error.message);
    return;
  }

  window.AppState.vaults = data || [];
  select.innerHTML = '';
  if (knockSelect) knockSelect.innerHTML = '';

  if (window.AppState.vaults.length === 0) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = 'Brak Krypt w bazie';
    select.appendChild(opt);
    setWastelandStatus('W bazie nie ma jeszcze żadnej Krypty.');
    return;
  }

  window.AppState.vaults.forEach((vault) => {
    const label = vault.name || vault.title || `Krypta #${vault.id}`;
    const opt1 = document.createElement('option');
    opt1.value = vault.id;
    opt1.textContent = label;
    select.appendChild(opt1);

    if (knockSelect) {
      const opt2 = document.createElement('option');
      opt2.value = vault.id;
      opt2.textContent = label;
      knockSelect.appendChild(opt2);
    }
  });

  const savedVaultId = localStorage.getItem(STORAGE_KEYS.vaultId);
  const savedUserName = localStorage.getItem(STORAGE_KEYS.userName);
  const nameInput = document.getElementById('memberNameInput');

  if (savedVaultId && window.AppState.vaults.some((v) => String(v.id) === String(savedVaultId))) {
    select.value = savedVaultId;
  }
  if (savedUserName && nameInput) {
    nameInput.value = savedUserName;
  }

  setWastelandStatus(`Wykryto Krypt: ${window.AppState.vaults.length}.`);
}

function enterVault(vault, userName) {
  window.AppState.currentVault = vault;
  window.AppState.currentUser = { name: userName, login: window.generateLogin(userName) };

  localStorage.setItem(STORAGE_KEYS.vaultId, String(vault.id));
  localStorage.setItem(STORAGE_KEYS.userName, userName);

  document.getElementById('viewWastelands')?.classList.add('hidden');
  document.getElementById('viewVault')?.classList.remove('hidden');

  const titleEl = document.getElementById('activeVaultTitle');
  const userEl = document.getElementById('activeUserInfo');
  const initialsEl = document.getElementById('currentUserInitials');

  if (titleEl) titleEl.textContent = vault.name || vault.title || `Krypta #${vault.id}`;
  if (userEl) userEl.textContent = `${userName} (${window.AppState.currentUser.login})`;
  if (initialsEl) initialsEl.textContent = userName.trim().slice(0, 2).toUpperCase() || '?';

  if (typeof window.openView === 'function') {
    window.openView('viewHub');
  }
}

function handleEnterVault() {
  const select = document.getElementById('vaultSelect');
  const nameInput = document.getElementById('memberNameInput');
  const vaultId = select ? select.value : '';
  const userName = nameInput ? nameInput.value.trim() : '';

  if (!vaultId) {
    setWastelandStatus('Wybierz Kryptę z listy.');
    return;
  }
  if (!userName) {
    setWastelandStatus('Wpisz swoje imię lub login.');
    return;
  }

  const vault = window.AppState.vaults.find((v) => String(v.id) === String(vaultId));
  if (!vault) {
    setWastelandStatus('Nie znaleziono wybranej Krypty.');
    return;
  }

  enterVault(vault, userName);
}

function handleLogout() {
  window.AppState.currentVault = null;
  window.AppState.currentUser = null;
  window.AppState.items = [];

  document.getElementById('viewVault')?.classList.add('hidden');
  document.getElementById('viewWastelands')?.classList.remove('hidden');
  setWastelandStatus('Opuściłeś Kryptę.');
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('enterVaultBtn')?.addEventListener('click', handleEnterVault);
  document.getElementById('logoutVaultBtn')?.addEventListener('click', handleLogout);
  initApp();
});
