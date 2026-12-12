(function () {
  const DEFAULT_VAULT = '001';
  const STORAGE_KEYS = {
    session: 'fs_session_v1',
    creators: 'fs_vault_creators_v1',
    admitted: 'fs_vault_admitted_v1',
    presence: 'fs_vault_presence_v1',
    bellCalls: 'fs_bell_calls_v1',
    credentials: 'fs_vault_credentials_v1',
    deviceAccounts: 'fs_device_accounts_v1',
    plannerPrefix: 'fs_planner_state_v1_',
    shopping: 'fs_shopping_items_v1',
    notes: 'fs_vault_notes_v1',
    roomBgPrefix: 'fs_room_bg_v1_'
  };

  const ASSETS = {
    wastelandGate: 'assets/krypta_wasteland.jpg',
    hallPlace: 'assets/krypta_srodek_2.jpg',
    hallPlaceFallbacks: ['assets/krypta_srodek_1.jpg', 'assets/krypta_srodek.jpg'],
    centerBadge: 'assets/logo_vault_tec_3.svg',
    defaultAvatar: 'assets/avatar_1.jpg',
    whoAvatar: 'assets/who.jpg',
    buildTile: 'assets/budowa.jpg',
    enterTile: 'assets/wejscie.jpg',
    intercomTile: 'assets/domofon.jpg',
    createAvatarTile: 'assets/stworz_avatara.jpg',
    planerTile: 'assets/planer.jpg',
    gotowanieTile: 'assets/gotowanie_2.jpg',
    gotowanieFallbacks: ['assets/gotuje.jpg', 'assets/gotuje.JPG'],
    zakupyTile: 'assets/zakupy.jpg',
    uwagiTile: 'assets/uwagi.jpg',
    thermomixTile: 'assets/thermomix.jpg',
    leaveTile: 'assets/wyjscie.jpg',
    leaveFallbacks: ['assets/wyjscie_2.jpg', 'assets/wyjscie_z_krypty.jpg'],
    deadStreet: 'assets/dead_street.jpg',
    deadStreetFallbacks: ['assets/slepa_ulica.jpg', 'assets/nieczynne_1.jpg']
  };

  const AVATAR_PRESETS = [
    'assets/avatar_1.jpg', 'assets/avatar_2.jpg', 'assets/avatar_3.jpg', 'assets/avatar_4.jpg',
    'assets/avatar_5.jpg', 'assets/avatar_6.jpg', 'assets/avatar_7.jpg', 'assets/avatar_8.jpg',
    'assets/avatar_9.jpg', 'assets/avatar_10.jpg', 'assets/avatar_11.jpg', 'assets/avatar_12.jpg',
    'assets/avatar_13.jpg', 'assets/avatar_14.jpg', 'assets/avatar_15.jpg', 'assets/avatar_16.jpg',
    'assets/who.jpg'
  ];

  const GIF_AVATARS = [
    'assets/instytut_gif_1.gif',
    'assets/instytut_gif_2.gif',
    'assets/instytut_gif_3.gif',
    'assets/instytut_gif_4.gif',
    'assets/instytut_gif_5.gif'
  ];

  const CONSTRUCTION_IMAGES = [
    'assets/nieczynne_1.jpg',
    'assets/nieczynne_2.jpg',
    'assets/nieczynne_3.jpg'
  ];

  let constructionIdx = 0;

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  function normalizeVault(rawVal, fallback) {
    const clean = String(rawVal || '').replace(/\D/g, '').trim();
    if (!clean) return fallback || DEFAULT_VAULT;
    return clean.padStart(3, '0');
  }

  function smartImgError(imgEl) {
    if (!imgEl) return;
    let fallbacks = [];
    try {
      const raw = imgEl.getAttribute('data-fallbacks');
      if (raw) fallbacks = JSON.parse(raw);
    } catch (e) {}
    const idx = parseInt(imgEl.getAttribute('data-fb-idx') || '0', 10);
    if (Array.isArray(fallbacks) && idx < fallbacks.length) {
      imgEl.setAttribute('data-fb-idx', String(idx + 1));
      imgEl.src = fallbacks[idx];
      return;
    }
    imgEl.style.display = 'none';
  }

  function getGridCols() {
    const w = window.innerWidth || document.documentElement.clientWidth || 1024;
    if (w <= 540) return 2;
    if (w <= 860) return 3;
    return 4;
  }

  function renderTileItem(opts) {
    const kind = opts.kind || 'primary';
    const variant = opts.variant || '';
    const label = opts.label || '';
    const img = opts.img || '';
    const fallbacks = Array.isArray(opts.fallbacks) ? opts.fallbacks : [];
    const selected = Boolean(opts.selected);

    const cls = [
      'fs-tile',
      kind === 'secondary' ? 'fs-tile--secondary' : 'fs-tile--primary',
      variant ? ('fs-tile--' + variant) : '',
      selected ? 'is-selected' : ''
    ].filter(Boolean).join(' ');

    const fbAttr = fallbacks.length ? (" data-fallbacks='" + JSON.stringify(fallbacks) + "'") : '';
    const imgHtml = img
      ? ('<img class="fs-tile__media" src="' + img + '" alt="" aria-hidden="true"' + fbAttr + ' onerror="window.VaultCore.smartImgError(this)" />')
      : '';

    return (
      '<button type="button" class="' + cls + '">' +
        imgHtml +
        '<span class="fs-tile__label"><span class="fs-tile__label-text">' + label + '</span></span>' +
      '</button>'
    );
  }

  function fillWithDeadStreets(tiles, currentCount, cols) {
    const out = tiles.slice();
    const total = Math.max(cols, Math.ceil(currentCount / cols) * cols);
    while (out.length < total) {
      out.push(renderTileItem({
        kind: 'primary',
        variant: 'dead',
        label: 'ŚLEPA ULICA',
        img: ASSETS.deadStreet,
        fallbacks: ASSETS.deadStreetFallbacks
      }));
    }
    return out;
  }

  function buildGridWithExitAtEnd(mainTiles, exitTile, cols) {
    const list = mainTiles.slice();
    const rowLen = Math.max(1, cols || 4);
    const mod = (list.length + 1) % rowLen;
    const fillerCount = mod === 0 ? 0 : (rowLen - mod);
    for (let i = 0; i < fillerCount; i++) {
      list.push(renderTileItem({
        kind: 'primary',
        variant: 'dead',
        label: 'ŚLEPA ULICA',
        img: ASSETS.deadStreet,
        fallbacks: ASSETS.deadStreetFallbacks
      }));
    }
    if (exitTile) list.push(exitTile);
    return list;
  }

  function rememberDeviceAccount(acc) {
    if (!acc || !acc.login) return;
    const list = readJson(STORAGE_KEYS.deviceAccounts, []);
    const arr = Array.isArray(list) ? list.slice() : [];
    const vKey = normalizeVault(acc.vault, DEFAULT_VAULT);
    const idx = arr.findIndex(function (x) {
      return x && String(x.login).toLowerCase() === String(acc.login).toLowerCase() && normalizeVault(x.vault, DEFAULT_VAULT) === vKey;
    });
    const entry = {
      login: acc.login,
      avatarSrc: acc.avatarSrc || ASSETS.defaultAvatar,
      vault: vKey,
      isCreator: Boolean(acc.isCreator)
    };
    if (idx >= 0) arr[idx] = entry;
    else arr.unshift(entry);
    writeJson(STORAGE_KEYS.deviceAccounts, arr.slice(0, 12));
  }

  function getKnownVaults() {
    const set = new Set([DEFAULT_VAULT]);
    const creators = readJson(STORAGE_KEYS.creators, {});
    const admitted = readJson(STORAGE_KEYS.admitted, {});
    Object.keys(creators || {}).forEach(function (k) { if (k) set.add(normalizeVault(k, DEFAULT_VAULT)); });
    Object.keys(admitted || {}).forEach(function (k) { if (k) set.add(normalizeVault(k, DEFAULT_VAULT)); });
    return Array.from(set);
  }

  function isVaultOccupied(rawVault) {
    const vKey = normalizeVault(rawVault, DEFAULT_VAULT);
    const creators = readJson(STORAGE_KEYS.creators, {});
    const admitted = readJson(STORAGE_KEYS.admitted, {});
    return Boolean(creators[vKey] || (Array.isArray(admitted[vKey]) && admitted[vKey].length > 0));
  }

  function getNextAvailableVaultNumber(startNum) {
    let n = Math.max(1, parseInt(startNum || 1, 10) || 1);
    while (n < 999) {
      const candidate = String(n).padStart(3, '0');
      if (!isVaultOccupied(candidate)) return candidate;
      n++;
    }
    return DEFAULT_VAULT;
  }

  function resetVaultAndWastelandData(targetVault) {
    if (!targetVault) {
      Object.keys(STORAGE_KEYS).forEach(function (k) {
        const keyName = STORAGE_KEYS[k];
        if (typeof keyName === 'string' && !keyName.endsWith('_')) {
          try { localStorage.removeItem(keyName); } catch (e) {}
        }
      });
      try {
        Object.keys(localStorage).forEach(function (lsKey) {
          if (lsKey.indexOf(STORAGE_KEYS.plannerPrefix) === 0 || lsKey.indexOf(STORAGE_KEYS.roomBgPrefix) === 0) {
            localStorage.removeItem(lsKey);
          }
        });
      } catch (e) {}
      return;
    }

    const vKey = normalizeVault(targetVault, DEFAULT_VAULT);
    [STORAGE_KEYS.creators, STORAGE_KEYS.admitted, STORAGE_KEYS.presence, STORAGE_KEYS.bellCalls, STORAGE_KEYS.credentials].forEach(function (mapKey) {
      const map = readJson(mapKey, {});
      if (map && typeof map === 'object') {
        delete map[vKey];
        writeJson(mapKey, map);
      }
    });
    try { localStorage.removeItem(STORAGE_KEYS.plannerPrefix + vKey); } catch (e) {}
  }

  function removePresence(vKey, userName) {
    if (!vKey || !userName) return;
    const map = readJson(STORAGE_KEYS.presence, {});
    const list = Array.isArray(map[vKey]) ? map[vKey] : [];
    map[vKey] = list.filter(function (p) {
      return !(p && p.login && String(p.login).toLowerCase() === String(userName).toLowerCase());
    });
    writeJson(STORAGE_KEYS.presence, map);
  }

  function startIdleLogout(timeoutMs, getContextFn) {
    let timer = null;
    const reset = function () {
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        const ctx = typeof getContextFn === 'function' ? getContextFn() : {};
        if (ctx && ctx.vaultKey && ctx.userName) {
          removePresence(ctx.vaultKey, ctx.userName);
        }
        const sess = readJson(STORAGE_KEYS.session, {}) || {};
        sess.inVault = false;
        sess.exitReason = 'idle_10m';
        writeJson(STORAGE_KEYS.session, sess);
        window.location.href = 'index.html';
      }, timeoutMs || 600000);
    };
    ['click', 'keydown', 'mousemove', 'touchstart'].forEach(function (evName) {
      window.addEventListener(evName, reset, { passive: true });
    });
    reset();
    return reset;
  }

  function renderAvatarPicker(containerId, currentSrc, globalCallbackName, opts) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const includeGifs = Boolean(opts && opts.includeGifs);
    const list = includeGifs ? AVATAR_PRESETS.concat(GIF_AVATARS) : AVATAR_PRESETS;
    el.innerHTML = '';

    list.forEach(function (src) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'avatar-choice' + (src === currentSrc ? ' is-selected' : '');
      btn.addEventListener('click', function () {
        if (typeof window[globalCallbackName] === 'function') {
          window[globalCallbackName](src);
        }
      });

      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      img.addEventListener('error', function () { this.style.display = 'none'; });

      btn.appendChild(img);
      el.appendChild(btn);
    });
  }

  function readImageFileAsAvatar(file, maxSize, callback) {
    if (!file || typeof callback !== 'function') return;
    const isGif = file.type === 'image/gif' || /\.gif$/i.test(file.name || '');
    const reader = new FileReader();
    reader.onload = function (ev) {
      const dataUrl = ev && ev.target && ev.target.result;
      if (!dataUrl) return;
      if (isGif) {
        callback(dataUrl);
        return;
      }
      const img = new Image();
      img.onload = function () {
        const size = maxSize || 240;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, size, size);
        try {
          callback(canvas.toDataURL('image/jpeg', 0.85));
        } catch (e) {
          callback(dataUrl);
        }
      };
      img.onerror = function () { callback(dataUrl); };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  }

  function getWastelandHeaderBgSrc(customSrc) {
    if (customSrc) return customSrc;
    const hr = new Date().getHours();
    if (hr >= 20 || hr < 6) return 'assets/wasteland_pano_night_2.jpg';
    return 'assets/wasteland_pano_day.jpg';
  }

  function getVaultHeaderBgSrc(customSrc) {
    return customSrc || 'assets/krypta_srodek_2.jpg';
  }

  function getPlanerRoomBgSrc(customSrc) {
    return customSrc || 'assets/planer.jpg';
  }

  function applyHeaderBg(headerEl, src) {
    if (!headerEl || !src) return;
    headerEl.style.setProperty('--header-bg-url', "url('" + src + "')");
  }

  function pickNextConstructionImage() {
    const img = CONSTRUCTION_IMAGES[constructionIdx % CONSTRUCTION_IMAGES.length];
    constructionIdx++;
    return img;
  }

  window.VaultCore = {
    keys: STORAGE_KEYS,
    defaultVault: DEFAULT_VAULT,
    assets: ASSETS,
    avatarPresets: AVATAR_PRESETS,
    gifAvatars: GIF_AVATARS,
    readJson: readJson,
    writeJson: writeJson,
    normalizeVault: normalizeVault,
    smartImgError: smartImgError,
    getGridCols: getGridCols,
    renderTileItem: renderTileItem,
    fillWithDeadStreets: fillWithDeadStreets,
    buildGridWithExitAtEnd: buildGridWithExitAtEnd,
    rememberDeviceAccount: rememberDeviceAccount,
    getKnownVaults: getKnownVaults,
    isVaultOccupied: isVaultOccupied,
    getNextAvailableVaultNumber: getNextAvailableVaultNumber,
    resetVaultAndWastelandData: resetVaultAndWastelandData,
    removePresence: removePresence,
    startIdleLogout: startIdleLogout,
    renderAvatarPicker: renderAvatarPicker,
    readImageFileAsAvatar: readImageFileAsAvatar,
    getWastelandHeaderBgSrc: getWastelandHeaderBgSrc,
    getVaultHeaderBgSrc: getVaultHeaderBgSrc,
    getPlanerRoomBgSrc: getPlanerRoomBgSrc,
    applyHeaderBg: applyHeaderBg,
    pickNextConstructionImage: pickNextConstructionImage
  };
})();
