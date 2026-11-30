const STORAGE_KEYS = {
  vaultId: 'bd58_vault_id',
  userName: 'bd58_user_name',
  userAvatar: 'bd58_user_avatar',
  userPassword: 'bd58_user_password',
  sbUrl: 'bd58_sb_url',
  sbKey: 'bd58_sb_key'
};

let draftAvatarDataUrl = '';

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

function getVaultPasswordValue(vault) {
  if (!vault) return '';
  return String(vault.password ?? vault.passcode ?? vault.access_code ?? '').trim();
}

function renderPresentMembers(activeUser) {
  const bar = document.getElementById('presentMembersBar');
  if (!bar || !activeUser) return;

  const initials = activeUser.name.trim().slice(0, 2).toUpperCase() || '?';
  const avatarHtml = activeUser.avatarUrl
    ? `<img src="${activeUser.avatarUrl}" alt="${activeUser.name}" />`
    : `<span>${initials}</span>`;

  bar.innerHTML = `<span class="present-member-badge" title="${activeUser.name}">${avatarHtml}</span>`;
}

function applyUserToTopBar(user) {
  const userEl = document.getElementById('activeUserInfo');
  const initialsEl = document.getElementById('currentUserInitials');
  const avatarImg = document.getElementById('currentUserAvatar');

  if (userEl) {
    userEl.textContent = user.name;
  }
  if (initialsEl) {
    initialsEl.textContent = user.name.trim().slice(0, 2).toUpperCase() || '?';
  }
  if (avatarImg) {
    if (user.avatarUrl) {
      avatarImg.src = user.avatarUrl;
      avatarImg.classList.remove('hidden');
      if (initialsEl) initialsEl.classList.add('hidden');
    } else {
      avatarImg.removeAttribute('src');
      avatarImg.classList.add('hidden');
      if (initialsEl) initialsEl.classList.remove('hidden');
    }
  }

  renderPresentMembers(user);
}

function syncProfilePreview(avatarUrl, displayName) {
  const previewImg = document.getElementById('profilePreviewImg');
  const previewInitials = document.getElementById('profilePreviewInitials');
  const initials = (displayName || '').trim().slice(0, 2).toUpperCase() || '?';

  if (previewInitials) {
    previewInitials.textContent = initials;
  }
  if (previewImg) {
    if (avatarUrl) {
      previewImg.src = avatarUrl;
      previewImg.classList.remove('hidden');
      if (previewInitials) previewInitials.classList.add('hidden');
    } else {
      previewImg.removeAttribute('src');
      previewImg.classList.add('hidden');
      if (previewInitials) previewInitials.classList.remove('hidden');
    }
  }
}

async function initApp() {
  window.VaultIcons?.renderAll?.();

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
  const savedAvatar = localStorage.getItem(STORAGE_KEYS.userAvatar) || '';
  draftAvatarDataUrl = savedAvatar;

  window.AppState.currentVault = vault;
  window.AppState.currentUser = {
    name: userName,
    login: window.generateLogin(userName),
    avatarUrl: savedAvatar
  };

  localStorage.setItem(STORAGE_KEYS.vaultId, String(vault.id));
  localStorage.setItem(STORAGE_KEYS.userName, userName);

  document.getElementById('viewWastelands')?.classList.add('hidden');
  document.getElementById('viewVault')?.classList.remove('hidden');
  document.getElementById('logoutVaultBtn')?.classList.remove('hidden');
  document.getElementById('profileEditor')?.classList.add('hidden');

  const titleEl = document.getElementById('activeVaultTitle');
  const editNameInput = document.getElementById('editDisplayNameInput');
  const editFileInput = document.getElementById('editAvatarFileInput');
  const editPassInput = document.getElementById('editUserPasswordInput');

  if (titleEl) {
    titleEl.textContent = vault.name || vault.title || `Krypta #${vault.id}`;
  }
  if (editNameInput) editNameInput.value = userName;
  if (editFileInput) editFileInput.value = '';
  if (editPassInput) editPassInput.value = '';

  syncProfilePreview(savedAvatar, userName);
  applyUserToTopBar(window.AppState.currentUser);

  if (typeof window.openView === 'function') {
    window.openView('viewHub');
  }
}

function handleEnterVault() {
  const select = document.getElementById('vaultSelect');
  const nameInput = document.getElementById('memberNameInput');
  const passwordInput = document.getElementById('vaultPasswordInput');

  const vaultId = select ? select.value : '';
  const userName = nameInput ? nameInput.value.trim() : '';
  const enteredPassword = passwordInput ? passwordInput.value.trim() : '';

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

  const expectedPassword = getVaultPasswordValue(vault);
  if (expectedPassword && enteredPassword !== expectedPassword) {
    setWastelandStatus('Niepoprawne hasło do wybranej Krypty.');
    return;
  }

  enterVault(vault, userName);
}

function toggleProfileEditor(forceState) {
  const editor = document.getElementById('profileEditor');
  if (!editor) return;
  const shouldShow = typeof forceState === 'boolean' ? forceState : editor.classList.contains('hidden');
  editor.classList.toggle('hidden', !shouldShow);

  if (shouldShow && window.AppState.currentUser) {
    draftAvatarDataUrl = window.AppState.currentUser.avatarUrl || '';
    const nameInput = document.getElementById('editDisplayNameInput');
    if (nameInput) nameInput.value = window.AppState.currentUser.name;
    syncProfilePreview(draftAvatarDataUrl, window.AppState.currentUser.name);
  }
}

async function handleAvatarFileChange(event) {
  const file = event.target?.files?.[0];
  if (!file || !window.MediaHelper) return;

  try {
    const processed = await window.MediaHelper.prepareImageForStorage(file, {
      maxWidth: 256,
      maxHeight: 256,
      quality: 0.82,
      squareCrop: true
    });
    draftAvatarDataUrl = processed.dataUrl;
    const nameVal = document.getElementById('editDisplayNameInput')?.value || window.AppState.currentUser?.name || '';
    syncProfilePreview(draftAvatarDataUrl, nameVal);
  } catch (err) {
    setWastelandStatus(err.message || 'Nie udało się przetworzyć zdjęcia.');
  }
}

function handleClearAvatar() {
  draftAvatarDataUrl = '';
  const fileInput = document.getElementById('editAvatarFileInput');
  if (fileInput) fileInput.value = '';
  const nameVal = document.getElementById('editDisplayNameInput')?.value || window.AppState.currentUser?.name || '';
  syncProfilePreview('', nameVal);
}

function handleSaveProfile() {
  if (!window.AppState.currentUser) return;

  const nameInput = document.getElementById('editDisplayNameInput');
  const passInput = document.getElementById('editUserPasswordInput');

  const newName = nameInput ? nameInput.value.trim() : '';
  const newPass = passInput ? passInput.value.trim() : '';

  if (!newName) {
    setWastelandStatus('Nazwa mieszkańca nie może być pusta.');
    return;
  }

  window.AppState.currentUser = {
    ...window.AppState.currentUser,
    name: newName,
    login: window.generateLogin(newName),
    avatarUrl: draftAvatarDataUrl
  };

  localStorage.setItem(STORAGE_KEYS.userName, newName);
  localStorage.setItem(STORAGE_KEYS.userAvatar, draftAvatarDataUrl);
  if (newPass) {
    localStorage.setItem(STORAGE_KEYS.userPassword, newPass);
    if (passInput) passInput.value = '';
  }

  applyUserToTopBar(window.AppState.currentUser);
  toggleProfileEditor(false);
  setWastelandStatus('Zapisano profil.');
}

function handleLogout() {
  window.AppState.currentVault = null;
  window.AppState.currentUser = null;
  window.AppState.items = [];
  draftAvatarDataUrl = '';

  document.getElementById('profileEditor')?.classList.add('hidden');
  document.getElementById('logoutVaultBtn')?.classList.add('hidden');
  document.getElementById('viewVault')?.classList.add('hidden');
  document.getElementById('viewWastelands')?.classList.remove('hidden');
  setWastelandStatus('Opuściłeś Kryptę.');
}

function switchWastelandTab(tabName) {
  const panels = {
    enter: document.getElementById('wastelandPanelEnter'),
    knock: document.getElementById('wastelandPanelKnock'),
    create: document.getElementById('wastelandPanelCreate')
  };

  Object.entries(panels).forEach(([key, el]) => {
    if (el) el.classList.toggle('hidden', key !== tabName);
  });

  document.querySelectorAll('#wastelandTabs [data-tab]').forEach((btn) => {
    btn.classList.toggle('wasteland-tab-active', btn.dataset.tab === tabName);
  });

  setWastelandStatus('');
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('enterVaultBtn')?.addEventListener('click', handleEnterVault);
  document.getElementById('openProfileBtn')?.addEventListener('click', () => toggleProfileEditor());
  document.getElementById('closeProfileBtn')?.addEventListener('click', () => toggleProfileEditor(false));
  document.getElementById('editAvatarFileInput')?.addEventListener('change', handleAvatarFileChange);
  document.getElementById('clearAvatarBtn')?.addEventListener('click', handleClearAvatar);
  document.getElementById('saveProfileBtn')?.addEventListener('click', handleSaveProfile);
  document.getElementById('logoutVaultBtn')?.addEventListener('click', handleLogout);

  document.querySelectorAll('#wastelandTabs [data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchWastelandTab(btn.dataset.tab));
  });

  initApp();
});
