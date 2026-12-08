const FS_KEYS = {
  session: 'fs_vault_session_v1',
  presence: 'fs_vault_presence_v1',
  admitted: 'fs_admitted_residents_v1',
  credentials: 'fs_vault_credentials_v1',
  creators: 'fs_vault_creators_v1',
  bellCalls: 'fs_vault_bell_calls_v1',
  plannerPrefix: 'fs_planer_store_v1_'
};

const FS_DEFAULT_VAULT = '058';

const FS_DEAD_STREETS = [
  'assets/slepa_uliczka_2.jpg',
  'assets/slepa_uliczka_3.jpg',
  'assets/slepa_uliczka.jpeg'
];

const FS_AVATAR_PRESETS = Array.from({ length: 16 }, function (_, i) {
  return 'assets/avatar_' + (i + 1) + '.jpg';
});

function fsReadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function fsWriteJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {}
}

function fsSmartImgError(imgEl) {
  if (!imgEl) return;
  let list = [];
  try {
    list = JSON.parse(imgEl.getAttribute('data-fallbacks') || '[]');
  } catch (e) {
    list = [];
  }
  const idx = parseInt(imgEl.getAttribute('data-fb-idx') || '0', 10);
  if (idx < list.length) {
    imgEl.setAttribute('data-fb-idx', String(idx + 1));
    imgEl.src = list[idx];
  } else {
    imgEl.style.display = 'none';
  }
}

function fsGetGridCols() {
  if (window.innerWidth <= 760) {
    return window.matchMedia('(orientation: landscape)').matches ? 4 : 2;
  }
  return 4;
}

function fsRemovePresence(vaultKey, userName) {
  const map = fsReadJson(FS_KEYS.presence, {});
  const list = Array.isArray(map[vaultKey]) ? map[vaultKey] : [];
  map[vaultKey] = list.filter(function (item) {
    return !item || !item.login || String(item.login).toLowerCase() !== String(userName).toLowerCase();
  });
  fsWriteJson(FS_KEYS.presence, map);
}

function fsStartIdleLogout(timeoutMs, getContextFn) {
  let timerId = null;
  const reset = function () {
    if (timerId) clearTimeout(timerId);
    timerId = setTimeout(function () {
      const ctx = typeof getContextFn === 'function' ? getContextFn() : {};
      const sess = fsReadJson(FS_KEYS.session, null) || {};
      const vKey = ctx.vaultKey || sess.vault || FS_DEFAULT_VAULT;
      const userName = ctx.userName || sess.login || 'michal';
      fsRemovePresence(vKey, userName);
      sess.vault = vKey;
      sess.login = userName;
      if (ctx.avatarSrc) sess.avatarSrc = ctx.avatarSrc;
      if (typeof ctx.isCreator === 'boolean') {
        sess.isCreator = ctx.isCreator;
        sess.role = ctx.isCreator ? 'admin' : 'member';
      }
      sess.inVault = false;
      sess.exitReason = 'idle_10m';
      fsWriteJson(FS_KEYS.session, sess);
      window.location.href = 'index.html';
    }, timeoutMs);
  };

  ['click', 'keydown', 'mousemove', 'touchstart', 'scroll'].forEach(function (evName) {
    window.addEventListener(evName, reset, { passive: true });
  });
  reset();
  return reset;
}

function fsRenderAvatarPicker(containerId, selectedSrc, onPickFnName) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  grid.innerHTML = FS_AVATAR_PRESETS.map(function (src) {
    const sel = src === selectedSrc ? 'is-selected' : '';
    return (
      '<button type="button" class="avatar-choice ' + sel + '" onclick="' + onPickFnName + '(\x27' + src + '\x27)">' +
        '<img src="' + src + '" alt="" onerror="this.style.display=\x27none\x27" />' +
      '</button>'
    );
  }).join('');
}

function fsReadImageFileAsAvatar(file, maxSize, onDone) {
  if (!file || typeof onDone !== 'function') return;
  const limit = maxSize || 240;
  const reader = new FileReader();
  reader.onload = function (loadEv) {
    const dataUrl = loadEv && loadEv.target && loadEv.target.result;
    if (typeof dataUrl !== 'string') return;
    const img = new Image();
    img.onload = function () {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = limit;
        canvas.height = limit;
        const ctx = canvas.getContext('2d');
        const side = Math.min(img.width, img.height);
        const sx = Math.max(0, Math.floor((img.width - side) / 2));
        const sy = Math.max(0, Math.floor((img.height - side) / 2));
        ctx.drawImage(img, sx, sy, side, side, 0, 0, limit, limit);
        onDone(canvas.toDataURL('image/jpeg', 0.82));
      } catch (e) {
        onDone(dataUrl);
      }
    };
    img.onerror = function () {
      onDone(dataUrl);
    };
    img.src = dataUrl;
  };
  reader.readAsDataURL(file);
}

window.VaultCore = {
  defaultVault: FS_DEFAULT_VAULT,
  keys: FS_KEYS,
  deadStreets: FS_DEAD_STREETS,
  avatarPresets: FS_AVATAR_PRESETS,
  readJson: fsReadJson,
  writeJson: fsWriteJson,
  smartImgError: fsSmartImgError,
  getGridCols: fsGetGridCols,
  removePresence: fsRemovePresence,
  startIdleLogout: fsStartIdleLogout,
  renderAvatarPicker: fsRenderAvatarPicker,
  readImageFileAsAvatar: fsReadImageFileAsAvatar
};
