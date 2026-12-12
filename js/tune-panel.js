(function () {
  const STATE_KEY = 'fs_tune_state_v14';
  const SHARED_STYLE_KEY = 'wasteland_shared_style_v1';

  const PRESETS = {
    vault_navy_gold: {
      '--bg': '#111C33', '--panel-bg': '#182747', '--text': '#F4EFE6', '--muted': '#B8C4DC',
      '--accent': '#F5C636', '--accent-ink': '#111C33', '--border': 'rgba(245, 198, 54, 0.78)',
      '--tile-bg': '#1A2B4C', '--tile-border': 'rgba(245, 198, 54, 0.85)',
      '--tile-label-bg': 'rgba(12, 22, 42, 0.92)', '--tile-label-color': '#28F078'
    },
    vault_navy_green: {
      '--bg': '#0E2240', '--panel-bg': '#143059', '--text': '#E8FFF2', '--muted': '#A6D4BC',
      '--accent': '#28F078', '--accent-ink': '#062010', '--border': 'rgba(40, 240, 120, 0.72)',
      '--tile-bg': '#132D54', '--tile-border': 'rgba(40, 240, 120, 0.78)',
      '--tile-label-bg': 'rgba(4, 26, 14, 0.92)', '--tile-label-color': '#28F078'
    },
    wasteland_gold: {
      '--bg': '#141820', '--panel-bg': '#1E2430', '--text': '#F5EFE6', '--muted': '#C2C7D1',
      '--accent': '#F5C636', '--accent-ink': '#141820', '--border': 'rgba(245, 198, 54, 0.75)',
      '--tile-bg': '#222938', '--tile-border': 'rgba(245, 198, 54, 0.8)',
      '--tile-label-bg': 'rgba(15, 18, 24, 0.92)', '--tile-label-color': '#F5C636'
    },
    bordeaux_night: {
      '--bg': '#230911', '--panel-bg': '#34101B', '--text': '#FDECEF', '--muted': '#E3B8C3',
      '--accent': '#F5C636', '--accent-ink': '#230911', '--border': 'rgba(245, 198, 54, 0.72)',
      '--tile-bg': '#3B121F', '--tile-border': 'rgba(245, 198, 54, 0.78)',
      '--tile-label-bg': 'rgba(24, 6, 12, 0.92)', '--tile-label-color': '#F5C636'
    },
    spruce_crt: {
      '--bg': '#0C2419', '--panel-bg': '#133526', '--text': '#E7F9EE', '--muted': '#A5D1B8',
      '--accent': '#28F078', '--accent-ink': '#081A12', '--border': 'rgba(40, 240, 120, 0.7)',
      '--tile-bg': '#153B2A', '--tile-border': 'rgba(40, 240, 120, 0.76)',
      '--tile-label-bg': 'rgba(6, 24, 16, 0.92)', '--tile-label-color': '#28F078'
    }
  };

  function getDefaultState() {
    return {
      stylePreset: 'vault_navy_gold',
      vp: 'auto',
      layoutBreakpoint: 760,
      showMainFrame: true,
      spillBgToPanel: false,
      levelBorderColor: '',
      levelBorderWidth: 1.5,
      levelShadowStrength: 1,
      syncBgWithMain: false,
      pageBgColor: '',
      pageBgDataUrl: '',
      pageBgScale: 280,
      pageBgOpacity: 0.35,
      panelBgDataUrl: '',
      panelBgRepeat: 'repeat',
      panelBgScale: 240,
      panelBgOpacity: 0.28,
      panelBgColor: '',
      upperTitleText: 'WASTELAND',
      placePresetBg: 'auto',
      headerBgDataUrl: '',
      headerBgScale: 0,
      headerBgOpacity: 0.62,
      headerShadowStrength: 1,
      bandGap: 10,
      frameGap: 14,
      ssize: 112,
      bandRatio: 0.65,
      titleOffset: 0,
      bandFont: "var(--font-display, 'Chakra Petch', sans-serif)",
      bandFontSize: 34,
      tileLabelPos: 'bottom',
      tileMediaTop: 0,
      tileMediaBottom: 0,
      tilePad: 8,
      tileFont: '__header_band_font__',
      tileFontScale: 1,
      tileGap: 14,
      tileBorderColor: '',
      tileColor: '',
      tileBarBg: 'auto',
      tileShadowColor: 'rgba(14, 34, 64, 0.92)',
      tileShadowStrength: 1,
      tileAlignAnchor: 'default',
      tilePosY: 0,
      subTileColor: '',
      subTileBarBg: 'auto',
      fxDimOthers: false,
      fxSound: false
    };
  }

  let st = Object.assign(getDefaultState(), (function () {
    try { return JSON.parse(localStorage.getItem(STATE_KEY) || 'null') || {}; } catch (e) { return {}; }
  })());

  function saveState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(st));
      localStorage.setItem(SHARED_STYLE_KEY, JSON.stringify({
        stylePreset: st.stylePreset,
        levelBorderColor: st.levelBorderColor,
        levelBorderWidth: st.levelBorderWidth,
        levelShadowStrength: st.levelShadowStrength
      }));
    } catch (e) {}
  }

  function applyState() {
    const root = document.documentElement;
    const presetVars = PRESETS[st.stylePreset] || PRESETS.vault_navy_gold;
    Object.keys(presetVars).forEach(function (k) {
      root.style.setProperty(k, presetVars[k]);
    });

    const pageBg = st.pageBgColor || presetVars['--bg'];
    root.style.setProperty('--page-bg-color', pageBg);
    root.style.setProperty('--panel-bg', st.panelBgColor || presetVars['--panel-bg']);
    root.style.setProperty('--level-border-color', st.levelBorderColor || presetVars['--border']);
    root.style.setProperty('--level-border-width', st.levelBorderWidth + 'px');
    root.style.setProperty('--level-shadow-strength', String(st.levelShadowStrength));
    root.style.setProperty('--header-bg-opacity', String(st.headerBgOpacity));
    root.style.setProperty('--header-shadow-strength', String(st.headerShadowStrength));
    root.style.setProperty('--band-gap', st.bandGap + 'px');
    root.style.setProperty('--frame-gap', st.frameGap + 'px');
    root.style.setProperty('--s-size', st.ssize + 'px');
    root.style.setProperty('--band-ratio', String(st.bandRatio));
    root.style.setProperty('--title-offset', st.titleOffset + 'px');
    root.style.setProperty('--band-font', st.bandFont);
    root.style.setProperty('--band-font-size', st.bandFontSize + 'px');
    root.style.setProperty('--tile-pad', st.tilePad + 'px');
    root.style.setProperty('--tile-media-top', st.tileMediaTop + 'px');
    root.style.setProperty('--tile-media-bottom', st.tileMediaBottom + 'px');
    root.style.setProperty('--tile-gap', st.tileGap + 'px');
    root.style.setProperty('--tile-font-scale', String(st.tileFontScale));
    root.style.setProperty('--tile-font', st.tileFont === '__header_band_font__' ? st.bandFont : st.tileFont);
    if (st.tileBorderColor) root.style.setProperty('--tile-border', st.tileBorderColor);
    if (st.tileColor) root.style.setProperty('--tile-label-color', st.tileColor);
    if (st.subTileColor) root.style.setProperty('--subtile-label-color', st.subTileColor);

    const shell = document.querySelector('.shell-card');
    if (shell) shell.classList.toggle('is-frameless', !st.showMainFrame);

    const tilesGrid = document.getElementById('entryMainTilesGrid');
    if (tilesGrid) tilesGrid.classList.toggle('is-fx-dimming', Boolean(st.fxDimOthers));

    const headerEl = document.querySelector('.hero-header');
    if (st.headerBgDataUrl) {
      window.__fsHasCustomHeaderBg = true;
      if (headerEl) headerEl.style.setProperty('--header-bg-url', "url('" + st.headerBgDataUrl + "')");
    } else {
      window.__fsHasCustomHeaderBg = false;
      if (typeof window.syncWastelandPanorama === 'function') window.syncWastelandPanorama();
    }

    const titleEl = document.getElementById('heroTitleDisplay');
    if (titleEl && st.upperTitleText) titleEl.textContent = String(st.upperTitleText).toUpperCase();

    saveState();
  }

  function syncInputsFromState() {
    const setVal = function (id, val) {
      const el = document.getElementById(id);
      if (el) el.value = val;
    };
    const setChk = function (id, val) {
      const el = document.getElementById(id);
      if (el) el.checked = Boolean(val);
    };
    const setTxt = function (id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setVal('ctrlStylePreset', st.stylePreset);
    setVal('ctrlLayoutBreakpoint', st.layoutBreakpoint);
    setTxt('valLayoutBreakpoint', String(st.layoutBreakpoint));
    setChk('ctrlShowMainFrame', st.showMainFrame);
    setChk('ctrlSpillBgToPanel', st.spillBgToPanel);
    setVal('ctrlLevelBorderColor', st.levelBorderColor);
    setVal('ctrlLevelBorderWidth', st.levelBorderWidth);
    setTxt('valLevelBorderWidth', String(st.levelBorderWidth));
    setVal('ctrlLevelShadowStrength', st.levelShadowStrength);
    setTxt('valLevelShadowStrength', Number(st.levelShadowStrength).toFixed(2));
    setVal('ctrlUpperTitleText', st.upperTitleText);
    setVal('ctrlPlacePresetBg', st.placePresetBg);
    setVal('ctrlHeaderBgOpacity', st.headerBgOpacity);
    setTxt('valHeaderBgOpacity', Number(st.headerBgOpacity).toFixed(2));
    setVal('ctrlHeaderShadowStrength', st.headerShadowStrength);
    setTxt('valHeaderShadowStrength', Number(st.headerShadowStrength).toFixed(2));
    setVal('ctrlBandGap', st.bandGap);
    setTxt('valBandGap', String(st.bandGap));
    setVal('ctrlFrameGap', st.frameGap);
    setTxt('valFrameGap', String(st.frameGap));
    setVal('ctrlSsize', st.ssize);
    setTxt('valSsize', String(st.ssize));
    setVal('ctrlBandRatio', st.bandRatio);
    setTxt('valBandRatio', Number(st.bandRatio).toFixed(2));
    setVal('ctrlTitleOffset', st.titleOffset);
    setTxt('valTitleOffset', String(st.titleOffset));
    setVal('ctrlBandFont', st.bandFont);
    setVal('ctrlBandFontSize', st.bandFontSize);
    setTxt('valBandFontSize', String(st.bandFontSize));
    setVal('ctrlTileLabelPos', st.tileLabelPos);
    setVal('ctrlTileMediaTop', st.tileMediaTop);
    setTxt('valTileMediaTop', String(st.tileMediaTop));
    setVal('ctrlTileMediaBottom', st.tileMediaBottom);
    setTxt('valTileMediaBottom', String(st.tileMediaBottom));
    setVal('ctrlTilePad', st.tilePad);
    setTxt('valTilePad', String(st.tilePad));
    setVal('ctrlTileFont', st.tileFont);
    setVal('ctrlTileFontScale', st.tileFontScale);
    setTxt('valTileFontScale', Number(st.tileFontScale).toFixed(2));
    setVal('ctrlTileGap', st.tileGap);
    setTxt('valTileGap', String(st.tileGap));
    setVal('ctrlTileBorderColor', st.tileBorderColor);
    setVal('ctrlTileColor', st.tileColor);
    setVal('ctrlTileBarBg', st.tileBarBg);
    setVal('ctrlTileShadowColor', st.tileShadowColor);
    setVal('ctrlTileShadowStrength', st.tileShadowStrength);
    setTxt('valTileShadowStrength', Number(st.tileShadowStrength).toFixed(2));
    setVal('ctrlTileAlignAnchor', st.tileAlignAnchor);
    setVal('ctrlTilePosY', st.tilePosY);
    setTxt('valTilePosY', String(st.tilePosY));
    setVal('ctrlSubTileColor', st.subTileColor);
    setVal('ctrlSubTileBarBg', st.subTileBarBg);
    setChk('ctrlFxDimOthers', st.fxDimOthers);
    setChk('ctrlFxSound', st.fxSound);
  }

  function bindControls() {
    const drawer = document.getElementById('tuneDrawer');
    const closeBtn = document.getElementById('closeTunePanelBtn');
    const toggleBtn = document.getElementById('toggleTunePanelBtn');
    if (closeBtn && drawer) closeBtn.addEventListener('click', function () { drawer.classList.add('hidden'); });
    if (toggleBtn && drawer) {
      toggleBtn.addEventListener('click', function () {
        if (typeof window.openCleanupPanel === 'function') {
          drawer.classList.toggle('hidden');
        }
      });
    }

    const bind = function (id, prop, isFloat, isBool) {
      const el = document.getElementById(id);
      if (!el) return;
      const evName = (el.type === 'checkbox' || el.tagName === 'SELECT') ? 'change' : 'input';
      el.addEventListener(evName, function () {
        if (isBool) st[prop] = Boolean(el.checked);
        else if (isFloat) st[prop] = parseFloat(el.value);
        else if (el.type === 'range') st[prop] = parseInt(el.value, 10);
        else st[prop] = el.value;
        syncInputsFromState();
        applyState();
      });
    };

    bind('ctrlStylePreset', 'stylePreset', false, false);
    bind('ctrlLayoutBreakpoint', 'layoutBreakpoint', false, false);
    bind('ctrlShowMainFrame', 'showMainFrame', false, true);
    bind('ctrlSpillBgToPanel', 'spillBgToPanel', false, true);
    bind('ctrlLevelBorderColor', 'levelBorderColor', false, false);
    bind('ctrlLevelBorderWidth', 'levelBorderWidth', true, false);
    bind('ctrlLevelShadowStrength', 'levelShadowStrength', true, false);
    bind('ctrlPageBgColor', 'pageBgColor', false, false);
    bind('ctrlPanelBgColor', 'panelBgColor', false, false);
    bind('ctrlUpperTitleText', 'upperTitleText', false, false);
    bind('ctrlPlacePresetBg', 'placePresetBg', false, false);
    bind('ctrlHeaderBgOpacity', 'headerBgOpacity', true, false);
    bind('ctrlHeaderShadowStrength', 'headerShadowStrength', true, false);
    bind('ctrlBandGap', 'bandGap', false, false);
    bind('ctrlFrameGap', 'frameGap', false, false);
    bind('ctrlSsize', 'ssize', false, false);
    bind('ctrlBandRatio', 'bandRatio', true, false);
    bind('ctrlTitleOffset', 'titleOffset', false, false);
    bind('ctrlBandFont', 'bandFont', false, false);
    bind('ctrlBandFontSize', 'bandFontSize', false, false);
    bind('ctrlTileLabelPos', 'tileLabelPos', false, false);
    bind('ctrlTileMediaTop', 'tileMediaTop', false, false);
    bind('ctrlTileMediaBottom', 'tileMediaBottom', false, false);
    bind('ctrlTilePad', 'tilePad', false, false);
    bind('ctrlTileFont', 'tileFont', false, false);
    bind('ctrlTileFontScale', 'tileFontScale', true, false);
    bind('ctrlTileGap', 'tileGap', false, false);
    bind('ctrlTileBorderColor', 'tileBorderColor', false, false);
    bind('ctrlTileColor', 'tileColor', false, false);
    bind('ctrlTileBarBg', 'tileBarBg', false, false);
    bind('ctrlTileShadowColor', 'tileShadowColor', false, false);
    bind('ctrlTileShadowStrength', 'tileShadowStrength', true, false);
    bind('ctrlTileAlignAnchor', 'tileAlignAnchor', false, false);
    bind('ctrlTilePosY', 'tilePosY', false, false);
    bind('ctrlSubTileColor', 'subTileColor', false, false);
    bind('ctrlSubTileBarBg', 'subTileBarBg', false, false);
    bind('ctrlFxDimOthers', 'fxDimOthers', false, true);
    bind('ctrlFxSound', 'fxSound', false, true);

    const resetBtn = document.getElementById('resetTuneBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        st = getDefaultState();
        syncInputsFromState();
        applyState();
      });
    }

    const copyBtn = document.getElementById('copyTuneCssBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const cssText = ':root {
  --level-border-width: ' + st.levelBorderWidth + 'px;
  --band-font-size: ' + st.bandFontSize + 'px;
  --tile-gap: ' + st.tileGap + 'px;
}';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(cssText).catch(function () {});
        }
        const badge = document.getElementById('copyFeedbackBadge');
        if (badge) {
          badge.classList.remove('hidden');
          setTimeout(function () { badge.classList.add('hidden'); }, 1800);
        }
      });
    }

    const exportBtn = document.getElementById('exportTuneJsonBtn');
    if (exportBtn) {
      exportBtn.addEventListener('click', function () {
        const blob = new Blob([JSON.stringify(st, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'wasteland-style-preset.json';
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    const importInp = document.getElementById('importTuneJsonInput');
    if (importInp) {
      importInp.addEventListener('change', function (ev) {
        const f = ev && ev.target && ev.target.files && ev.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = function (e) {
          try {
            const parsed = JSON.parse(e.target.result);
            st = Object.assign(getDefaultState(), parsed || {});
            syncInputsFromState();
            applyState();
          } catch (err) {}
        };
        r.readAsText(f);
      });
    }
  }

  syncInputsFromState();
  bindControls();
  applyState();
})();
