const FS_KEYS = {
  session: 'fs_vault_session_v1',
  presence: 'fs_vault_presence_v1',
  admitted: 'fs_admitted_residents_v1',
  credentials: 'fs_vault_credentials_v1',
  creators: 'fs_vault_creators_v1',
  bellCalls: 'fs_vault_bell_calls_v1',
  plannerPrefix: 'fs_planer_store_v1_',
  deviceAccounts: 'fs_device_accounts_v1',
  theme: 'fs_active_theme_v1',
  daylightOverride: 'fs_daylight_override_v1'
};

const FS_DEFAULT_VAULT = '001';

const FS_THEMES = {
  default: { id: 'default', label: 'Krypta (bazowy)', bodyClass: '' },
  bordeaux: { id: 'bordeaux', label: 'Bordo + Arial Narrow', bodyClass: 'theme-bordeaux' },
  christmas: { id: 'christmas', label: 'Świąteczny', bodyClass: 'theme-christmas' }
};

const FS_ASSETS = {
  logo: 'assets/logo_vault_tec_3.svg',
  hallPlace: 'assets/krypta_srodek_2.jpg',
  hallPlaceFallbacks: ['assets/krypta_srodek.jpg', 'assets/krypata_srodek.jpg'],
  centerBadge: 'assets/futurystyczne_centrum.png',
  wastelandPlace: 'assets/krypta_wasteland.jpg',
  wastelandDay: 'assets/wasteland_pano_day.jpg',
  wastelandNight: 'assets/wasteland_pano_night_2.jpg',
  whoAvatar: 'assets/who.jpg',
  defaultAvatar: 'assets/avatar_1.jpg',
  enterTile: 'assets/wchodze.jpg',
  buildTile: 'assets/budowa.jpg',
  intercomTile: 'assets/domofon.jpg',
  createAvatarTile: 'assets/tworzenie_avatara_1.jpg',
  leaveTile: 'assets/wychodze_2.jpg',
  leaveFallbacks: ['assets/wychodze_2.JPG', 'assets/wchodze.jpg'],
  planerTile: 'assets/planer.jpg',
  zakupyTile: 'assets/zakupy.jpg',
  uwagiTile: 'assets/uwagi.jpg',
  thermomixTile: 'assets/thermomix.jpg',
  gotowanieTile: 'assets/gotowanie_2.jpg',
  gotowanieFallbacks: ['assets/gotowanie_2.JPG', 'assets/gotuje.jpg', 'assets/gotuje.JPG']
};

const FS_DEAD_STREETS = [
  'assets/slepa_uliczka_2.jpg',
  'assets/slepa_uliczka_3.jpg',
  'assets/slepa_uliczka.jpeg'
];

const FS_UNDER_CONSTRUCTION = [
  'assets/nieczynne_1.jpg',
  'assets/nieczynne_2.jpg',
  'assets/nieczynne_3.jpg',
  'assets/nieczynne_4.jpg'
];

const FS_AVATAR_PRESETS = Array.from({ length: 16 }, function (_, i) {
  return 'assets/avatar_' + (i + 1) + '.jpg';
});

const FS_GIF_AVATARS = [
  'assets/animowana_sekwencja_kowbojki.gif',
  'assets/animowana_siatka_kobiety_z_kotem.gif',
  'assets/animowany_detektyw.gif',
  'assets/animowany_zolnierz.gif'
];

let fsLastConstructionIdx = -1;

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

function fsNormalizeVault(rawVault, fallback) {
  const fb = fallback || FS_DEFAULT_VAULT;
  if (!rawVault) return fb;
  const clean = String(rawVault).trim();
  return clean || fb;
}

function fsGetActiveTheme() {
  const saved = localStorage.getItem(FS_KEYS.theme) || 'default';
  return FS_THEMES[saved] ? saved : 'default';
}

function fsApplyTheme(themeId) {
  const key = FS_THEMES[themeId] ? themeId : 'default';
  try {
    localStorage.setItem(FS_KEYS.theme, key);
  } catch (e) {}
  if (document && document.body) {
    Object.keys(FS_THEMES).forEach(function (k) {
      const cls = FS_THEMES[k].bodyClass;
      if (cls) document.body.classList.remove(cls);
    });
    if (FS_THEMES[key].bodyClass) {
      document.body.classList.add(FS_THEMES[key].bodyClass);
    }
  }
  return key;
}

/* Wykrywanie pory dnia / jasności w Europie (z opcjonalnym podglądem auto/day/night) */
function fsIsEuropeDaylight() {
  const override = localStorage.getItem(FS_KEYS.daylightOverride) || 'auto';
  if (override === 'day') return true;
  if (override === 'night') return false;
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Warsaw',
      month: 'numeric',
      hour: 'numeric',
      hour12: false
    }).formatToParts(now);
    let month = now.getMonth() + 1;
    let hour = now.getHours();
    parts.forEach(function (p) {
      if (p.type === 'month') month = parseInt(p.value, 10);
      if (p.type === 'hour') hour = parseInt(p.value, 10);
    });
    const isSummerHalf = month >= 4 && month <= 9;
    const sunriseHour = isSummerHalf ? 5 : 7;
    const sunsetHour = isSummerHalf ? 20 : 16;
    return hour >= sunriseHour && hour < sunsetHour;
  } catch (e) {
    const h = new Date().getHours();
    return h >= 7 && h < 18;
  }
}

function fsGetWastelandBannerSrc(prefix) {
  const p = prefix || '';
  return p + (fsIsEuropeDaylight() ? FS_ASSETS.wastelandDay : FS_ASSETS.wastelandNight);
}

function fsPickNextConstructionImage() {
  const pool = FS_UNDER_CONSTRUCTION;
  if (!pool.length) return FS_DEAD_STREETS[0];
  let idx = Math.floor(Math.random() * pool.length);
  if (pool.length > 1 && idx === fsLastConstructionIdx) {
    idx = (idx + 1) % pool.length;
  }
  fsLastConstructionIdx = idx;
  return pool[idx];
}

function fsRememberDeviceAccount(accountObj) {
  if (!accountObj || !accountObj.login) return [];
  const list = fsReadJson(FS_KEYS.deviceAccounts, []);
  const cleanList = Array.isArray(list) ? list.slice() : [];
  const loginClean = String(accountObj.login).trim();
  const idx = cleanList.findIndex(function (item) {
    return item && String(item.login).toLowerCase() === loginClean.toLowerCase();
  });
  const entry = {
    login: loginClean,
    avatarSrc: accountObj.avatarSrc || FS_ASSETS.defaultAvatar,
    vault: accountObj.vault || FS_DEFAULT_VAULT,
    isCreator: Boolean(accountObj.isCreator),
    updatedAt: Date.now()
  };
  if (idx >= 0) cleanList[idx] = Object.assign({}, cleanList[idx], entry);
  else cleanList.unshift(entry);
  fsWriteJson(FS_KEYS.deviceAccounts, cleanList.slice(0, 12));
  return cleanList;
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

function fsRenderAvatarPicker(containerId, selectedSrc, onPickFnName, options) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  const opts = options || {};
  const includeGifs = opts.includeGifs !== false;
  const items = includeGifs
    ? FS_AVATAR_PRESETS.concat(FS_GIF_AVATARS)
    : FS_AVATAR_PRESETS.slice();

  grid.innerHTML = items.map(function (src) {
    const sel = src === selectedSrc ? 'is-selected' : '';
    return (
      '<button type="button" class="avatar-choice ' + sel + '" onclick="' + onPickFnName + '(\'' + src + '\')">' +
        '<img src="' + src + '" alt="" onerror="this.style.display=\'none\'" />' +
      '</button>'
    );
  }).join('');
}

function fsReadImageFileAsAvatar(file, maxSize, onDone) {
  if (!file || typeof onDone !== 'function') return;
  if (file.type === 'image/gif' || /\.gif$/i.test(file.name || '')) {
    const gifReader = new FileReader();
    gifReader.onload = function (ev) {
      if (ev && ev.target && typeof ev.target.result === 'string') {
        onDone(ev.target.result);
      }
    };
    gifReader.readAsDataURL(file);
    return;
  }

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

/* Wspólny renderer kafelków:
 * kind: 'primary' (opis na górze, żółty) | 'secondary' (opis na dole, zielony)
 * variant: 'default' | 'exit'
 */
function fsRenderTileItem(cfg) {
  const kind = cfg.kind === 'secondary' ? 'secondary' : 'primary';
  const variantClass = cfg.variant === 'exit' ? ' fs-tile--exit' : '';
  const selectedClass = cfg.selected ? ' is-selected' : '';
  const labelClass = kind === 'secondary' ? 'fs-tile-label--bottom' : 'fs-tile-label--top';
  const labelHtml = '<div class="' + labelClass + '">' + (cfg.label || '') + '</div>';
  const fbAttr = JSON.stringify(cfg.fallbacks || []).replace(/"/g, '&quot;');
  const mediaHtml =
    '<div class="fs-tile-media">' +
      '<img class="fs-tile-img" src="' + (cfg.img || '') + '" alt="' + (cfg.label || '') + '" data-fallbacks="' + fbAttr + '" onerror="window.VaultCore.smartImgError(this)" />' +
    '</div>';
  const inner = kind === 'secondary' ? (mediaHtml + labelHtml) : (labelHtml + mediaHtml);
  const onclickAttr = cfg.onclick ? ' onclick="' + cfg.onclick + '"' : '';
  return '<button type="button" class="fs-tile' + variantClass + selectedClass + '"' + onclickAttr + '>' + inner + '</button>';
}

function fsFillWithDeadStreets(itemsHtml, totalExistingCount, cols) {
  const safeCols = Math.max(1, cols || fsGetGridCols());
  const remainder = totalExistingCount % safeCols;
  const deadCount = remainder === 0 ? 0 : (safeCols - remainder);
  const out = itemsHtml.slice();
  for (let i = 0; i < deadCount; i++) {
    const src = FS_DEAD_STREETS[i % FS_DEAD_STREETS.length];
    out.push(
      '<div class="fs-dead-tile" aria-hidden="true">' +
        '<div class="fs-tile-media"><img class="fs-tile-img" src="' + src + '" alt="" onerror="this.style.display=\'none\'" /></div>' +
      '</div>'
    );
  }
  return out;
}

function fsBuildGridWithExitAtEnd(mainTilesHtml, exitTileHtml, cols) {
  const safeCols = Math.max(1, cols || fsGetGridCols());
  const list = Array.isArray(mainTilesHtml) ? mainTilesHtml.slice() : [];
  if (!exitTileHtml) {
    return fsFillWithDeadStreets(list, list.length, safeCols);
  }
  const combinedCount = list.length + 1;
  const remainder = combinedCount % safeCols;
  const deadCount = remainder === 0 ? 0 : (safeCols - remainder);
  const out = list.slice();
  for (let i = 0; i < deadCount; i++) {
    const src = FS_DEAD_STREETS[i % FS_DEAD_STREETS.length];
    out.push(
      '<div class="fs-dead-tile" aria-hidden="true">' +
        '<div class="fs-tile-media"><img class="fs-tile-img" src="' + src + '" alt="" onerror="this.style.display=\'none\'" /></div>' +
      '</div>'
    );
  }
  out.push(exitTileHtml);
  return out;
}

function fsApplyHeaderBg(headerEl, assetUrl) {
  if (!headerEl) return;
  const overlay = 'linear-gradient(180deg, rgba(14, 34, 64, 0.58) 0%, rgba(19, 47, 90, 0.48) 52%, rgba(14, 34, 64, 0.74) 100%)';
  if (assetUrl) {
    headerEl.style.backgroundImage = overlay + ", url('" + assetUrl + "')";
  } else {
    headerEl.style.backgroundImage = overlay;
  }
}

function fsGetVaultHeaderBgSrc(prefix) {
  const p = prefix || '';
  const isDay = fsIsEuropeDaylight();
  return isDay ? (p + 'assets/krypta_pano_day.jpg') : (p + 'assets/krypta_pano_night.jpeg');
}

function fsGetPlanerRoomBgSrc(prefix) {
  const p = prefix || '';
  const isDay = fsIsEuropeDaylight();
  return isDay ? (p + 'assets/planer_room_day.jpeg') : (p + 'assets/planer_room_night.jpeg');
}

function fsResetVaultAndWastelandData(vaultKey) {
  try {
    const cleanVault = vaultKey ? String(vaultKey).trim() : '';
    if (!cleanVault) {
      [
        FS_KEYS.session,
        FS_KEYS.presence,
        FS_KEYS.admitted,
        FS_KEYS.credentials,
        FS_KEYS.creators,
        FS_KEYS.bellCalls,
        FS_KEYS.deviceAccounts
      ].forEach(function (k) {
        localStorage.removeItem(k);
      });
      const toRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.indexOf(FS_KEYS.plannerPrefix) === 0) {
          toRemove.push(k);
        }
      }
      toRemove.forEach(function (k) {
        localStorage.removeItem(k);
      });
      return true;
    }

    [FS_KEYS.admitted, FS_KEYS.presence, FS_KEYS.credentials, FS_KEYS.creators, FS_KEYS.bellCalls].forEach(function (storageKey) {
      const map = fsReadJson(storageKey, null);
      if (map && typeof map === 'object' && Object.prototype.hasOwnProperty.call(map, cleanVault)) {
        delete map[cleanVault];
        fsWriteJson(storageKey, map);
      }
    });

    localStorage.removeItem(FS_KEYS.plannerPrefix + cleanVault);

    const accs = fsReadJson(FS_KEYS.deviceAccounts, []);
    if (Array.isArray(accs)) {
      const nextAccs = accs.filter(function (a) {
        return !(a && String(a.vault || FS_DEFAULT_VAULT) === cleanVault);
      });
      fsWriteJson(FS_KEYS.deviceAccounts, nextAccs);
    }

    const sess = fsReadJson(FS_KEYS.session, null);
    if (sess && String(sess.vault || FS_DEFAULT_VAULT) === cleanVault) {
      localStorage.removeItem(FS_KEYS.session);
    }
    return true;
  } catch (e) {
    return false;
  }
}

function fsGetKnownVaults() {
  const set = new Set([FS_DEFAULT_VAULT]);
  const sess = fsReadJson(FS_KEYS.session, null);
  if (sess && sess.vault) set.add(String(sess.vault).trim());
  [FS_KEYS.creators, FS_KEYS.admitted, FS_KEYS.presence, FS_KEYS.credentials, FS_KEYS.bellCalls].forEach(function (k) {
    const map = fsReadJson(k, {});
    if (map && typeof map === 'object') {
      Object.keys(map).forEach(function (v) {
        if (v) set.add(String(v).trim());
      });
    }
  });
  const accs = fsReadJson(FS_KEYS.deviceAccounts, []);
  if (Array.isArray(accs)) {
    accs.forEach(function (a) {
      if (a && a.vault) set.add(String(a.vault).trim());
    });
  }
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.indexOf(FS_KEYS.plannerPrefix) === 0) {
      const vk = key.slice(FS_KEYS.plannerPrefix.length);
      if (vk) set.add(vk);
    }
  }
  return Array.from(set).sort();
}

function fsGetLogoSrc(prefix) {
  const p = prefix || '';
  if (typeof window !== 'undefined' && window.innerWidth && window.innerWidth <= 640) {
    return p + 'assets/logo_vault_tec_4.svg';
  }
  return p + 'assets/logo_vault_tec_3.svg';
}

function fsSyncResponsiveLogos(prefix) {
  const p = prefix || '';
  const src = fsGetLogoSrc(p);
  document.querySelectorAll('img.gear-graphic').forEach(function (img) {
    if (img.getAttribute('src') !== src) {
      img.setAttribute('src', src);
    }
  });
}

function fsIsChristmasTheme() {
  return fsGetActiveTheme() === 'christmas';
}

function fsGetWastelandHeaderBgSrc(prefix) {
  const p = prefix || '';
  if (fsIsChristmasTheme()) return p + 'assets/wasteland_pano_christmas.jpeg';
  return fsGetWastelandBannerSrc(p);
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', function () {
    fsSyncResponsiveLogos('');
  });
  window.addEventListener('resize', function () {
    fsSyncResponsiveLogos('');
  });
}

const FS_NO_FRAME_KEY = 'fs_no_outer_frame_v1';
function fsSetNoOuterFrame(enabled) {
  try { localStorage.setItem(FS_NO_FRAME_KEY, enabled ? '1' : '0'); } catch (e) {}
  if (document && document.body) {
    document.body.classList.toggle('no-outer-frame', Boolean(enabled));
  }
}
function fsGetNoOuterFrame() {
  try { return localStorage.getItem(FS_NO_FRAME_KEY) === '1'; } catch (e) { return false; }
}
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', function () {
    fsSetNoOuterFrame(fsGetNoOuterFrame());
  });
}

function fsFormatVaultNumber(num) {
  const n = Math.max(1, parseInt(num, 10) || 1);
  return n < 100 ? String(n).padStart(3, '0') : String(n);
}

function fsIsVaultOccupied(vaultKey) {
  const vk = String(vaultKey || '').trim();
  if (!vk) return false;
  const creators = fsReadJson(FS_KEYS.creators, {});
  if (creators && typeof creators === 'object' && creators[vk]) return true;
  const admitted = fsReadJson(FS_KEYS.admitted, {});
  if (admitted && typeof admitted === 'object' && Array.isArray(admitted[vk]) && admitted[vk].length > 0) return true;
  const presence = fsReadJson(FS_KEYS.presence, {});
  if (presence && typeof presence === 'object' && Array.isArray(presence[vk]) && presence[vk].length > 0) return true;
  const creds = fsReadJson(FS_KEYS.credentials, {});
  if (creds && typeof creds === 'object' && creds[vk] && Object.keys(creds[vk]).length > 0) return true;
  return false;
}

function fsGetNextAvailableVaultNumber(startFrom) {
  let candidate = Math.max(1, parseInt(startFrom, 10) || 1);
  for (let i = 0; i < 999; i++) {
    const formatted = fsFormatVaultNumber(candidate);
    if (!fsIsVaultOccupied(formatted)) {
      return formatted;
    }
    candidate++;
  }
  return fsFormatVaultNumber(candidate);
}

function fsGetAvailableVaultSuggestions(count) {
  const maxItems = Math.max(1, parseInt(count, 10) || 5);
  const out = [];
  let candidate = 1;
  while (out.length < maxItems && candidate <= 999) {
    const formatted = fsFormatVaultNumber(candidate);
    if (!fsIsVaultOccupied(formatted)) {
      out.push(formatted);
    }
    candidate++;
  }
  return out;
}

fsApplyTheme(fsGetActiveTheme());

window.VaultCore = {
  defaultVault: FS_DEFAULT_VAULT,
  keys: FS_KEYS,
  themes: FS_THEMES,
  assets: FS_ASSETS,
  deadStreets: FS_DEAD_STREETS,
  underConstructionImages: FS_UNDER_CONSTRUCTION,
  avatarPresets: FS_AVATAR_PRESETS,
  gifAvatars: FS_GIF_AVATARS,
  readJson: fsReadJson,
  writeJson: fsWriteJson,
  normalizeVault: fsNormalizeVault,
  getActiveTheme: fsGetActiveTheme,
  applyTheme: fsApplyTheme,
  isEuropeDaylight: fsIsEuropeDaylight,
  getWastelandBannerSrc: fsGetWastelandBannerSrc,
  pickNextConstructionImage: fsPickNextConstructionImage,
  rememberDeviceAccount: fsRememberDeviceAccount,
  smartImgError: fsSmartImgError,
  getGridCols: fsGetGridCols,
  removePresence: fsRemovePresence,
  startIdleLogout: fsStartIdleLogout,
  renderAvatarPicker: fsRenderAvatarPicker,
  readImageFileAsAvatar: fsReadImageFileAsAvatar,
  renderTileItem: fsRenderTileItem,
  fillWithDeadStreets: fsFillWithDeadStreets,
  buildGridWithExitAtEnd: fsBuildGridWithExitAtEnd,
  applyHeaderBg: fsApplyHeaderBg,
  getVaultHeaderBgSrc: fsGetVaultHeaderBgSrc,
  getPlanerRoomBgSrc: fsGetPlanerRoomBgSrc,
  resetVaultAndWastelandData: fsResetVaultAndWastelandData,
  getKnownVaults: fsGetKnownVaults,
  formatVaultNumber: fsFormatVaultNumber,
  isVaultOccupied: fsIsVaultOccupied,
  getNextAvailableVaultNumber: fsGetNextAvailableVaultNumber,
  getAvailableVaultSuggestions: fsGetAvailableVaultSuggestions,
  getLogoSrc: fsGetLogoSrc,
  syncResponsiveLogos: fsSyncResponsiveLogos,
  getWastelandHeaderBgSrc: fsGetWastelandHeaderBgSrc,
  setNoOuterFrame: fsSetNoOuterFrame,
  getNoOuterFrame: fsGetNoOuterFrame
};
```[cite: 6]

<Steps>
  <Step subtitle="1 min" title="Podmień plik js/shared.js">
    Nadpisz istniejący plik `js/shared.js` powyższym pełnym kodem i upewnij się, że zapisujesz go w kodowaniu UTF-8.
    *Verification:* Plik `js/shared.js` ma nową zawartość, a przeglądarka przy twardym odświeżeniu (`Ctrl+F5`) pobiera go bez błędu `404` w zakładce **Sieć**.
  </Step>
  <Step subtitle="1 min" title="Sprawdź, czy na stronie pojawiły się kafelki">
    Po twardym odświeżeniu `index.html` powinny wyrenderować się kafelki główne (`BUDUJE KRYPTĘ`, `WCHODZĘ DO KRYPTY`, `DOMOFON DO KRYPTY`, `STWÓRZ AVATARA`) oraz przycisk `Ustaw geometrię / wygląd`[cite: 3].
    *Verification:* Zamiast samego niebieskiego tła widać główną kartę Krypty, kafelki i pasek opcji na stronie[cite: 3, 4].
  </Step>
</Steps>

<ElicitationsGroup message="Co sprawdzamy dalej?">
  <Elicitation label="Ekran nadal niebieski" query="Po podmienieniu shared.js nadal widzę tylko niebieski ekran tła. Co sprawdzić dalej?"/>
  <Elicitation label="Kafelki są, sprawdzam panel" query="Kafelki już widać. Sprawdźmy teraz działanie panelu strojenia i suwaków."/>
  <Elicitation label="Sprawdzimy planer.html" query="Przejdźmy do sprawdzenia planer.html z Pracoplanerem i Żarłoplanem."/>
</ElicitationsGroup>
