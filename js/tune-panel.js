(function () {
  function initTunePanel() {
    const drawer = document.getElementById('tuneDrawer');
    const openBtn = document.getElementById('toggleTunePanelBtn');
    if (!drawer || !openBtn) return;

    const closeBtn = document.getElementById('closeTunePanelBtn');
    const resetBtn = document.getElementById('resetTuneBtn');
    const copyBtn = document.getElementById('copyTuneCssBtn');
    const exportJsonBtn = document.getElementById('exportTuneJsonBtn');
    const importJsonInput = document.getElementById('importTuneJsonInput');

    const TUNE_STORAGE_KEY = 'wasteland_shared_style_v1';
    const LEGACY_TUNE_KEY = 'fs_tune_state_v14';
    const feedbackBadge = document.getElementById('copyFeedbackBadge');
    const root = document.documentElement;

    const ctrlStylePreset = document.getElementById('ctrlStylePreset');
    const ctrlSpillBgToPanel = document.getElementById('ctrlSpillBgToPanel');
    const ctrlBreakpoint = document.getElementById('ctrlLayoutBreakpoint');
    const ctrlSyncBgWithMain = document.getElementById('ctrlSyncBgWithMain');
    const ctrlPageBgColor = document.getElementById('ctrlPageBgColor');
    const ctrlPageBgFile = document.getElementById('ctrlPageBgFile');
    const clearPageBgBtn = document.getElementById('clearPageBgBtn');
    const ctrlPageBgScale = document.getElementById('ctrlPageBgScale');
    const ctrlPageBgOpacity = document.getElementById('ctrlPageBgOpacity');
    const ctrlPanelBgFile = document.getElementById('ctrlPanelBgFile');
    const clearPanelBgBtn = document.getElementById('clearPanelBgBtn');
    const ctrlPanelBgRepeat = document.getElementById('ctrlPanelBgRepeat');
    const ctrlPanelBgScale = document.getElementById('ctrlPanelBgScale');
    const ctrlPanelBgOpacity = document.getElementById('ctrlPanelBgOpacity');
    const ctrlHeaderBgFile = document.getElementById('ctrlHeaderBgFile');
    const clearHeaderBgBtn = document.getElementById('clearHeaderBgBtn');
    const ctrlHeaderBgZoom = document.getElementById('ctrlHeaderBgZoom');
    const ctrlHeaderMotionType = document.getElementById('ctrlHeaderMotionType');
    const ctrlHeaderMotionSpeed = document.getElementById('ctrlHeaderMotionSpeed');
    const ctrlHeaderBgScale = document.getElementById('ctrlHeaderBgScale');
    const ctrlHeaderBgOpacity = document.getElementById('ctrlHeaderBgOpacity');
    const ctrlTileLabelPos = document.getElementById('ctrlTileLabelPos');
    const ctrlTileOverlayPosY = document.getElementById('ctrlTileOverlayPosY');
    const ctrlTileMediaTop = document.getElementById('ctrlTileMediaTop');
    const ctrlTileMediaBottom = document.getElementById('ctrlTileMediaBottom');
    const ctrlBandGap = document.getElementById('ctrlBandGap');
    const ctrlFrameGap = document.getElementById('ctrlFrameGap');
    const ctrlSsize = document.getElementById('ctrlSsize');
    const ctrlBandRatio = document.getElementById('ctrlBandRatio');
    const ctrlTitleOffset = document.getElementById('ctrlTitleOffset');
    const ctrlBandFont = document.getElementById('ctrlBandFont');
    const ctrlBandFontSize = document.getElementById('ctrlBandFontSize');
    const ctrlTilePad = document.getElementById('ctrlTilePad');
    const ctrlTileFont = document.getElementById('ctrlTileFont');
    const ctrlTileFontScale = document.getElementById('ctrlTileFontScale');
    const ctrlTileGap = document.getElementById('ctrlTileGap');
    const ctrlTileColor = document.getElementById('ctrlTileColor');
    const ctrlTileShadowColor = document.getElementById('ctrlTileShadowColor');
    const ctrlTileShadowStrength = document.getElementById('ctrlTileShadowStrength');
    const ctrlTilePosY = document.getElementById('ctrlTilePosY');
    const ctrlPanelBgColor = document.getElementById('ctrlPanelBgColor');
    const ctrlHeaderShadowStrength = document.getElementById('ctrlHeaderShadowStrength');
    const ctrlTileBorderColor = document.getElementById('ctrlTileBorderColor');
    const ctrlTileBarBg = document.getElementById('ctrlTileBarBg');
    const ctrlShowMainFrame = document.getElementById('ctrlShowMainFrame');
    const ctrlTileAlignAnchor = document.getElementById('ctrlTileAlignAnchor');
    const ctrlLevelBorderColor = document.getElementById('ctrlLevelBorderColor');
    const ctrlLevelBorderWidth = document.getElementById('ctrlLevelBorderWidth');
    const ctrlLevelShadowStrength = document.getElementById('ctrlLevelShadowStrength');
    const ctrlSubTileColor = document.getElementById('ctrlSubTileColor');
    const ctrlSubTileBarBg = document.getElementById('ctrlSubTileBarBg');
    const ctrlFxDimOthers = document.getElementById('ctrlFxDimOthers');
    const ctrlFxSound = document.getElementById('ctrlFxSound');

    if (ctrlTileFont && !Array.from(ctrlTileFont.options).some(function (opt) { return opt.value === '__header_band_font__'; })) {
      const syncOpt = document.createElement('option');
      syncOpt.value = '__header_band_font__';
      syncOpt.textContent = 'Jak w panelu górnym (czcionka pasa)';
      ctrlTileFont.insertBefore(syncOpt, ctrlTileFont.firstChild);
      ctrlTileFont.value = '__header_band_font__';
    }

    let vpMode = 'auto';
    let hasCustomHeaderBg = false;
    let customHeaderBgDataUrl = '';
    let customPageBgUrl = '';
    let customPanelBgUrl = '';

    function setText(id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    }

    function resolveIsMobileLayout(breakpointPx) {
      if (vpMode === 'mobile') return true;
      if (vpMode === 'desktop') return false;
      const effectiveWidth = document.body.classList.contains('preview-mobile')
        ? Math.min(window.innerWidth || 412, 412)
        : (window.innerWidth || 1024);
      return effectiveWidth <= breakpointPx;
    }

    function applyStylePreset(presetKey) {
      if (!presetKey || presetKey === 'custom') return;
      if (presetKey === 'vault_navy_gold') {
        if (ctrlPageBgColor) ctrlPageBgColor.value = '#0E2240';
        if (ctrlPanelBgColor) ctrlPanelBgColor.value = '#183A6D';
        if (ctrlLevelBorderColor) ctrlLevelBorderColor.value = '#F5C636';
        if (ctrlTileBorderColor) ctrlTileBorderColor.value = '#F5C636';
        if (ctrlTileColor) ctrlTileColor.value = '#F5C636';
        if (ctrlTileBarBg) ctrlTileBarBg.value = 'navy';
      } else if (presetKey === 'vault_navy_green') {
        if (ctrlPageBgColor) ctrlPageBgColor.value = '#0E2240';
        if (ctrlPanelBgColor) ctrlPanelBgColor.value = '#183A6D';
        if (ctrlLevelBorderColor) ctrlLevelBorderColor.value = '#28F078';
        if (ctrlTileBorderColor) ctrlTileBorderColor.value = '#28F078';
        if (ctrlTileColor) ctrlTileColor.value = '#28F078';
        if (ctrlTileBarBg) ctrlTileBarBg.value = 'vault_green';
      } else if (presetKey === 'wasteland_gold') {
        if (ctrlPageBgColor) ctrlPageBgColor.value = '#141820';
        if (ctrlPanelBgColor) ctrlPanelBgColor.value = '#141820';
        if (ctrlLevelBorderColor) ctrlLevelBorderColor.value = '#F5C636';
        if (ctrlTileBorderColor) ctrlTileBorderColor.value = '#F5C636';
        if (ctrlTileColor) ctrlTileColor.value = '#F5C636';
        if (ctrlTileBarBg) ctrlTileBarBg.value = 'dark_bar';
      } else if (presetKey === 'bordeaux_night') {
        if (ctrlPageBgColor) ctrlPageBgColor.value = '#230911';
        if (ctrlPanelBgColor) ctrlPanelBgColor.value = '#230911';
        if (ctrlLevelBorderColor) ctrlLevelBorderColor.value = '#F5C636';
        if (ctrlTileBorderColor) ctrlTileBorderColor.value = '#F5C636';
        if (ctrlTileColor) ctrlTileColor.value = '#F5C636';
        if (ctrlTileBarBg) ctrlTileBarBg.value = 'dark_bar';
      } else if (presetKey === 'spruce_crt') {
        if (ctrlPageBgColor) ctrlPageBgColor.value = '#0C2419';
        if (ctrlPanelBgColor) ctrlPanelBgColor.value = '#0C2419';
        if (ctrlLevelBorderColor) ctrlLevelBorderColor.value = '#28F078';
        if (ctrlTileBorderColor) ctrlTileBorderColor.value = '#28F078';
        if (ctrlTileColor) ctrlTileColor.value = '#28F078';
        if (ctrlTileBarBg) ctrlTileBarBg.value = 'vault_green';
      }
    }

    function playFxTone(type) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        const now = ctx.currentTime;
        if (type === 'intercom') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(660, now);
          osc.frequency.setValueAtTime(880, now + 0.14);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
          osc.start(now);
          osc.stop(now + 0.36);
        } else if (type === 'door') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(95, now);
          osc.frequency.linearRampToValueAtTime(52, now + 0.45);
          gain.gain.setValueAtTime(0.05, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
          osc.start(now);
          osc.stop(now + 0.5);
        } else {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(210, now);
          osc.frequency.exponentialRampToValueAtTime(120, now + 0.16);
          gain.gain.setValueAtTime(0.05, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
          osc.start(now);
          osc.stop(now + 0.19);
        }
      } catch (e) {}
    }

    function resolveBarBgCss(mode) {
      if (!mode || mode === 'auto') return '';
      if (mode === 'vault_green') return 'linear-gradient(180deg, #041A0E 0%, #09351D 100%)';
      if (mode === 'navy') return 'linear-gradient(180deg, #07162B 0%, #0D274D 100%)';
      if (mode === 'dark_bar') return 'rgba(5, 10, 18, 0.78)';
      if (mode === 'none') return 'transparent';
      return 'radial-gradient(circle at center, var(--crt-bg-center) 0%, var(--crt-bg-edge) 100%)';
    }

    function applyHeaderBgMode() {
      const headerEl = document.querySelector('.hero-header');
      if (!headerEl) return;
      const hZoom = ctrlHeaderBgZoom ? Number(ctrlHeaderBgZoom.value) : 1;
      const hMotionType = ctrlHeaderMotionType ? ctrlHeaderMotionType.value : 'pan_x';
      const hMotionSpeed = ctrlHeaderMotionSpeed ? Number(ctrlHeaderMotionSpeed.value) : 20;
      const hScale = ctrlHeaderBgScale ? Number(ctrlHeaderBgScale.value) : 0;
      const hOp = ctrlHeaderBgOpacity ? Number(ctrlHeaderBgOpacity.value) : 0.62;

      window.__fsHasCustomHeaderBg = hasCustomHeaderBg;
      if (!hasCustomHeaderBg && typeof window.syncWastelandPanorama === 'function') {
        window.syncWastelandPanorama();
      } else if (hasCustomHeaderBg && customHeaderBgDataUrl) {
        headerEl.style.setProperty('--header-bg-url', "url('" + customHeaderBgDataUrl + "')");
      }

      if (hScale > 0) {
        headerEl.style.setProperty('--header-bg-repeat', 'repeat');
        headerEl.style.setProperty('--header-bg-size', hScale + 'px ' + hScale + 'px');
      } else {
        headerEl.style.setProperty('--header-bg-repeat', 'no-repeat');
        headerEl.style.setProperty('--header-bg-size', 'cover');
      }
      headerEl.style.setProperty('--header-bg-zoom', String(hZoom));
      headerEl.style.setProperty('--header-bg-opacity', String(hOp));

      let animName = 'heroBandPan';
      if (hMotionType === 'pan_y') animName = 'heroBandVertical';
      else if (hMotionType === 'drift') animName = 'heroBandDrift';
      else if (hMotionType === 'static') animName = 'heroBandStatic';

      if (hMotionType === 'static' || hMotionSpeed <= 0) {
        headerEl.style.setProperty('--header-bg-anim', 'heroBandStatic 1s linear infinite');
      } else {
        headerEl.style.setProperty('--header-bg-anim', animName + ' ' + hMotionSpeed + 's ease-in-out infinite alternate');
      }
    }

    function applyPageAndPanelBg() {
      const syncWithMain = Boolean(ctrlSyncBgWithMain && ctrlSyncBgWithMain.checked);
      const pageColorVal = ctrlPageBgColor ? ctrlPageBgColor.value : '';
      const pageScaleVal = ctrlPageBgScale ? Number(ctrlPageBgScale.value) : 280;
      const pageOpacityVal = ctrlPageBgOpacity ? Number(ctrlPageBgOpacity.value) : 0.35;

      const panelBgRepeatVal = ctrlPanelBgRepeat ? ctrlPanelBgRepeat.value : 'repeat';
      const panelBgScaleVal = ctrlPanelBgScale ? Number(ctrlPanelBgScale.value) : 240;
      const panelBgOpacityVal = ctrlPanelBgOpacity ? Number(ctrlPanelBgOpacity.value) : 0.28;

      if (pageColorVal) {
        root.style.setProperty('--page-bg-color', pageColorVal);
        document.body.style.backgroundColor = pageColorVal;
      } else {
        root.style.removeProperty('--page-bg-color');
        document.body.style.backgroundColor = '';
      }

      if (customPanelBgUrl) {
        root.style.setProperty('--panel-bg-image', "url('" + customPanelBgUrl + "')");
      } else if (syncWithMain) {
        const effectivePanelUrl = window.__fsActivePanelMapSrc || 'assets/wasteland_pano_day.jpg';
        root.style.setProperty('--panel-bg-image', "url('" + effectivePanelUrl + "')");
      } else {
        root.style.setProperty('--panel-bg-image', 'none');
      }

      root.style.setProperty('--panel-bg-repeat', panelBgRepeatVal);
      if (panelBgRepeatVal === 'cover') {
        root.style.setProperty('--panel-bg-size', 'cover');
      } else if (panelBgRepeatVal === 'contain') {
        root.style.setProperty('--panel-bg-size', 'contain');
      } else {
        root.style.setProperty('--panel-bg-size', panelBgScaleVal + 'px ' + panelBgScaleVal + 'px');
      }
      root.style.setProperty('--panel-bg-opacity', String(panelBgOpacityVal));

      if (syncWithMain) {
        const effectivePanelUrl = customPanelBgUrl || window.__fsActivePanelMapSrc || 'assets/wasteland_pano_day.jpg';
        root.style.setProperty('--page-bg-image', "url('" + effectivePanelUrl + "')");
        root.style.setProperty('--page-bg-size', panelBgScaleVal + 'px ' + panelBgScaleVal + 'px');
        root.style.setProperty('--page-bg-opacity', String(panelBgOpacityVal));
        if (!customPanelBgUrl) {
          root.style.setProperty('--panel-bg-image', "url('" + effectivePanelUrl + "')");
        }
      } else if (customPageBgUrl) {
        root.style.setProperty('--page-bg-image', "url('" + customPageBgUrl + "')");
        root.style.setProperty('--page-bg-size', pageScaleVal + 'px ' + pageScaleVal + 'px');
        root.style.setProperty('--page-bg-opacity', String(pageOpacityVal));
      } else {
        root.style.setProperty('--page-bg-image', 'none');
        root.style.setProperty('--page-bg-size', pageScaleVal + 'px ' + pageScaleVal + 'px');
        root.style.setProperty('--page-bg-opacity', String(pageOpacityVal));
      }
    }

    function collectTuneState() {
      return {
        stylePreset: ctrlStylePreset ? ctrlStylePreset.value : 'vault_navy_gold',
        vpMode: vpMode,
        breakpoint: ctrlBreakpoint ? Number(ctrlBreakpoint.value) : 760,
        showMainFrame: Boolean(ctrlShowMainFrame ? ctrlShowMainFrame.checked : true),
        spillBgToPanel: Boolean(ctrlSpillBgToPanel && ctrlSpillBgToPanel.checked),
        syncBgWithMain: Boolean(ctrlSyncBgWithMain && ctrlSyncBgWithMain.checked),
        pageBgColor: ctrlPageBgColor ? ctrlPageBgColor.value : '',
        pageBgScale: ctrlPageBgScale ? Number(ctrlPageBgScale.value) : 280,
        pageBgOpacity: ctrlPageBgOpacity ? Number(ctrlPageBgOpacity.value) : 0.35,
        customPageBgUrl: customPageBgUrl && customPageBgUrl.length < 1500000 ? customPageBgUrl : '',
        panelBgRepeat: ctrlPanelBgRepeat ? ctrlPanelBgRepeat.value : 'repeat',
        panelBgScale: ctrlPanelBgScale ? Number(ctrlPanelBgScale.value) : 240,
        panelBgOpacity: ctrlPanelBgOpacity ? Number(ctrlPanelBgOpacity.value) : 0.28,
        panelBgColor: ctrlPanelBgColor ? ctrlPanelBgColor.value : '',
        customPanelBgUrl: customPanelBgUrl && customPanelBgUrl.length < 1500000 ? customPanelBgUrl : '',
        hasCustomHeaderBg: Boolean(hasCustomHeaderBg),
        customHeaderBgDataUrl: customHeaderBgDataUrl && customHeaderBgDataUrl.length < 1500000 ? customHeaderBgDataUrl : '',
        headerBgZoom: ctrlHeaderBgZoom ? Number(ctrlHeaderBgZoom.value) : 1,
        headerMotionType: ctrlHeaderMotionType ? ctrlHeaderMotionType.value : 'pan_x',
        headerMotionSpeed: ctrlHeaderMotionSpeed ? Number(ctrlHeaderMotionSpeed.value) : 20,
        headerBgScale: ctrlHeaderBgScale ? Number(ctrlHeaderBgScale.value) : 0,
        headerBgOpacity: ctrlHeaderBgOpacity ? Number(ctrlHeaderBgOpacity.value) : 0.62,
        headerShadowStrength: ctrlHeaderShadowStrength ? Number(ctrlHeaderShadowStrength.value) : 1.0,
        levelBorderColor: ctrlLevelBorderColor ? ctrlLevelBorderColor.value : '',
        levelBorderWidth: ctrlLevelBorderWidth ? Number(ctrlLevelBorderWidth.value) : 1.5,
        levelShadowStrength: ctrlLevelShadowStrength ? Number(ctrlLevelShadowStrength.value) : 1.0,
        tileLabelPos: ctrlTileLabelPos ? ctrlTileLabelPos.value : 'overlay',
        tileOverlayPosY: ctrlTileOverlayPosY ? Number(ctrlTileOverlayPosY.value) : 6,
        tileMediaTop: ctrlTileMediaTop ? Number(ctrlTileMediaTop.value) : 0,
        tileMediaBottom: ctrlTileMediaBottom ? Number(ctrlTileMediaBottom.value) : 0,
        tilePad: ctrlTilePad ? Number(ctrlTilePad.value) : 8,
        tileFont: ctrlTileFont ? ctrlTileFont.value : '__header_band_font__',
        tileFontScale: ctrlTileFontScale ? Number(ctrlTileFontScale.value) : 1,
        tileGap: ctrlTileGap ? Number(ctrlTileGap.value) : 14,
        tileBorderColor: ctrlTileBorderColor ? ctrlTileBorderColor.value : '',
        tileColor: ctrlTileColor ? ctrlTileColor.value : '',
        tileBarBg: ctrlTileBarBg ? ctrlTileBarBg.value : 'auto',
        tileShadowColor: ctrlTileShadowColor ? ctrlTileShadowColor.value : 'rgba(14, 34, 64, 0.92)',
        tileShadowStrength: ctrlTileShadowStrength ? Number(ctrlTileShadowStrength.value) : 1.0,
        tileAlignAnchor: ctrlTileAlignAnchor ? ctrlTileAlignAnchor.value : 'default',
        tilePosY: ctrlTilePosY ? Number(ctrlTilePosY.value) : 0,
        subTileColor: ctrlSubTileColor ? ctrlSubTileColor.value : '',
        subTileBarBg: ctrlSubTileBarBg ? ctrlSubTileBarBg.value : 'auto',
        fxDimOthers: Boolean(ctrlFxDimOthers && ctrlFxDimOthers.checked),
        fxSound: Boolean(ctrlFxSound && ctrlFxSound.checked),
        bandGap: ctrlBandGap ? Number(ctrlBandGap.value) : 10,
        frameGap: ctrlFrameGap ? Number(ctrlFrameGap.value) : 14,
        sSize: ctrlSsize ? Number(ctrlSsize.value) : 112,
        bandRatio: ctrlBandRatio ? Number(ctrlBandRatio.value) : 0.65,
        titleOffset: ctrlTitleOffset ? Number(ctrlTitleOffset.value) : 0,
        bandFont: ctrlBandFont ? ctrlBandFont.value : '',
        bandFontSize: ctrlBandFontSize ? Number(ctrlBandFontSize.value) : 34
      };
    }

    function applyTuneState(st) {
      if (!st || typeof st !== 'object') return;
      if (st.customPageBgUrl) customPageBgUrl = st.customPageBgUrl;
      if (st.customPanelBgUrl) customPanelBgUrl = st.customPanelBgUrl;
      if (st.hasCustomHeaderBg && st.customHeaderBgDataUrl) {
        hasCustomHeaderBg = true;
        customHeaderBgDataUrl = st.customHeaderBgDataUrl;
      }

      if (ctrlStylePreset && st.stylePreset !== undefined) ctrlStylePreset.value = st.stylePreset;
      if (st.vpMode) {
        vpMode = st.vpMode;
        drawer.querySelectorAll('[data-vp]').forEach(function (b) {
          b.classList.toggle('is-active', (b.dataset.vp || 'auto') === vpMode);
        });
        document.body.classList.toggle('preview-mobile', vpMode === 'mobile');
      }
      if (ctrlBreakpoint && st.breakpoint !== undefined) ctrlBreakpoint.value = String(st.breakpoint);
      if (ctrlShowMainFrame && st.showMainFrame !== undefined) ctrlShowMainFrame.checked = Boolean(st.showMainFrame);
      if (ctrlSpillBgToPanel && st.spillBgToPanel !== undefined) ctrlSpillBgToPanel.checked = Boolean(st.spillBgToPanel);
      if (ctrlSyncBgWithMain && st.syncBgWithMain !== undefined) ctrlSyncBgWithMain.checked = Boolean(st.syncBgWithMain);
      if (ctrlPageBgColor && st.pageBgColor !== undefined) ctrlPageBgColor.value = st.pageBgColor;
      if (ctrlPageBgScale && st.pageBgScale !== undefined) ctrlPageBgScale.value = String(st.pageBgScale);
      if (ctrlPageBgOpacity && st.pageBgOpacity !== undefined) ctrlPageBgOpacity.value = String(st.pageBgOpacity);
      if (ctrlPanelBgRepeat && st.panelBgRepeat !== undefined) ctrlPanelBgRepeat.value = st.panelBgRepeat;
      if (ctrlPanelBgScale && st.panelBgScale !== undefined) ctrlPanelBgScale.value = String(st.panelBgScale);
      if (ctrlPanelBgOpacity && st.panelBgOpacity !== undefined) ctrlPanelBgOpacity.value = String(st.panelBgOpacity);
      if (ctrlPanelBgColor && st.panelBgColor !== undefined) ctrlPanelBgColor.value = st.panelBgColor;
      if (ctrlHeaderBgZoom && st.headerBgZoom !== undefined) ctrlHeaderBgZoom.value = String(st.headerBgZoom);
      if (ctrlHeaderMotionType && st.headerMotionType !== undefined) ctrlHeaderMotionType.value = st.headerMotionType;
      if (ctrlHeaderMotionSpeed && st.headerMotionSpeed !== undefined) ctrlHeaderMotionSpeed.value = String(st.headerMotionSpeed);
      if (ctrlHeaderBgScale && st.headerBgScale !== undefined) ctrlHeaderBgScale.value = String(st.headerBgScale);
      if (ctrlHeaderBgOpacity && st.headerBgOpacity !== undefined) ctrlHeaderBgOpacity.value = String(st.headerBgOpacity);
      if (ctrlHeaderShadowStrength && st.headerShadowStrength !== undefined) ctrlHeaderShadowStrength.value = String(st.headerShadowStrength);
      if (ctrlLevelBorderColor && st.levelBorderColor !== undefined) ctrlLevelBorderColor.value = st.levelBorderColor;
      if (ctrlLevelBorderWidth && st.levelBorderWidth !== undefined) ctrlLevelBorderWidth.value = String(st.levelBorderWidth);
      if (ctrlLevelShadowStrength && st.levelShadowStrength !== undefined) ctrlLevelShadowStrength.value = String(st.levelShadowStrength);
      if (ctrlTileLabelPos && st.tileLabelPos !== undefined) ctrlTileLabelPos.value = st.tileLabelPos;
      if (ctrlTileOverlayPosY && st.tileOverlayPosY !== undefined) ctrlTileOverlayPosY.value = String(st.tileOverlayPosY);
      if (ctrlTileMediaTop && st.tileMediaTop !== undefined) ctrlTileMediaTop.value = String(st.tileMediaTop);
      if (ctrlTileMediaBottom && st.tileMediaBottom !== undefined) ctrlTileMediaBottom.value = String(st.tileMediaBottom);
      if (ctrlTilePad && st.tilePad !== undefined) ctrlTilePad.value = String(st.tilePad);
      if (ctrlTileFont && st.tileFont !== undefined) {
        if (Array.from(ctrlTileFont.options).some(function (o) { return o.value === st.tileFont; })) {
          ctrlTileFont.value = st.tileFont;
        }
      }
      if (ctrlTileFontScale && st.tileFontScale !== undefined) ctrlTileFontScale.value = String(st.tileFontScale);
      if (ctrlTileGap && st.tileGap !== undefined) ctrlTileGap.value = String(st.tileGap);
      if (ctrlTileBorderColor && st.tileBorderColor !== undefined) ctrlTileBorderColor.value = st.tileBorderColor;
      if (ctrlTileColor && st.tileColor !== undefined) ctrlTileColor.value = st.tileColor;
      if (ctrlTileBarBg && st.tileBarBg !== undefined) ctrlTileBarBg.value = st.tileBarBg;
      if (ctrlTileShadowColor && st.tileShadowColor !== undefined) ctrlTileShadowColor.value = st.tileShadowColor;
      if (ctrlTileShadowStrength && st.tileShadowStrength !== undefined) ctrlTileShadowStrength.value = String(st.tileShadowStrength);
      if (ctrlTileAlignAnchor && st.tileAlignAnchor !== undefined) ctrlTileAlignAnchor.value = st.tileAlignAnchor;
      if (ctrlTilePosY && st.tilePosY !== undefined) ctrlTilePosY.value = String(st.tilePosY);
      if (ctrlSubTileColor && st.subTileColor !== undefined) ctrlSubTileColor.value = st.subTileColor;
      if (ctrlSubTileBarBg && st.subTileBarBg !== undefined) ctrlSubTileBarBg.value = st.subTileBarBg;
      if (ctrlFxDimOthers && st.fxDimOthers !== undefined) ctrlFxDimOthers.checked = Boolean(st.fxDimOthers);
      if (ctrlFxSound && st.fxSound !== undefined) ctrlFxSound.checked = Boolean(st.fxSound);
      if (ctrlBandGap && st.bandGap !== undefined) ctrlBandGap.value = String(st.bandGap);
      if (ctrlFrameGap && st.frameGap !== undefined) ctrlFrameGap.value = String(st.frameGap);
      if (ctrlSsize && st.sSize !== undefined) ctrlSsize.value = String(st.sSize);
      if (ctrlBandRatio && st.bandRatio !== undefined) ctrlBandRatio.value = String(st.bandRatio);
      if (ctrlTitleOffset && st.titleOffset !== undefined) ctrlTitleOffset.value = String(st.titleOffset);
      if (ctrlBandFont && st.bandFont) ctrlBandFont.value = st.bandFont;
      if (ctrlBandFontSize && st.bandFontSize !== undefined) ctrlBandFontSize.value = String(st.bandFontSize);
    }

    function saveTuneState() {
      try {
        const serialized = JSON.stringify(collectTuneState());
        localStorage.setItem(TUNE_STORAGE_KEY, serialized);
        localStorage.setItem(LEGACY_TUNE_KEY, serialized);
      } catch (e) {
        try {
          const lightState = collectTuneState();
          lightState.customPageBgUrl = '';
          lightState.customPanelBgUrl = '';
          lightState.customHeaderBgDataUrl = '';
          localStorage.setItem(TUNE_STORAGE_KEY, JSON.stringify(lightState));
        } catch (err) {}
      }
    }

    function applyValues() {
      const bpVal = ctrlBreakpoint ? Number(ctrlBreakpoint.value) : 760;
      const mediaTopVal = ctrlTileMediaTop ? Number(ctrlTileMediaTop.value) : 0;
      const mediaBottomVal = ctrlTileMediaBottom ? Number(ctrlTileMediaBottom.value) : 0;
      const bandGapVal = ctrlBandGap ? Number(ctrlBandGap.value) : 10;
      const frameGapVal = ctrlFrameGap ? Number(ctrlFrameGap.value) : 14;
      const sSizeVal = ctrlSsize ? Number(ctrlSsize.value) : 112;
      const ratioVal = ctrlBandRatio ? Number(ctrlBandRatio.value) : 0.65;
      const offsetVal = ctrlTitleOffset ? Number(ctrlTitleOffset.value) : 0;
      const bandFontVal = ctrlBandFont ? ctrlBandFont.value : "var(--font-display, 'Chakra Petch', sans-serif)";
      const bandFontSizeVal = ctrlBandFontSize ? Number(ctrlBandFontSize.value) : 34;
      const tilePadVal = ctrlTilePad ? Number(ctrlTilePad.value) : 8;
      const rawTileFontVal = ctrlTileFont ? ctrlTileFont.value : '__header_band_font__';
      const fontVal = rawTileFontVal === '__header_band_font__' ? bandFontVal : (rawTileFontVal || 'inherit');
      const scaleVal = ctrlTileFontScale ? Number(ctrlTileFontScale.value) : 1;

      root.style.setProperty('--layout-breakpoint', bpVal + 'px');
      root.style.setProperty('--tune-tile-media-top', mediaTopVal + 'px');
      root.style.setProperty('--tune-tile-media-bottom', mediaBottomVal + 'px');
      root.style.setProperty('--tune-band-gap', bandGapVal + 'px');
      root.style.setProperty('--tune-frame-gap', frameGapVal + 'px');
      root.style.setProperty('--tune-s-size', sSizeVal + 'px');
      root.style.setProperty('--tune-band-ratio', String(ratioVal));
      root.style.setProperty('--tune-title-offset-y', offsetVal + 'px');
      root.style.setProperty('--tune-band-font', bandFontVal);
      root.style.setProperty('--tune-band-font-size', bandFontSizeVal + 'px');
      root.style.setProperty('--tune-tile-pad', tilePadVal + 'px');
      root.style.setProperty('--tune-tile-font', fontVal);
      root.style.setProperty('--tune-tile-scale', String(scaleVal));

      document.body.classList.toggle('layout-mobile', resolveIsMobileLayout(bpVal));

      applyPageAndPanelBg();
      applyHeaderBgMode();

      if (window.VaultCore && typeof window.VaultCore.syncResponsiveLogos === 'function') {
        window.VaultCore.syncResponsiveLogos('');
      }
      if (typeof window.renderEntryMainTiles === 'function') {
        window.renderEntryMainTiles();
      }

      const tileGapVal = ctrlTileGap ? Number(ctrlTileGap.value) : frameGapVal;
      const tileColorVal = ctrlTileColor ? ctrlTileColor.value : '';
      const tileShadowColorVal = ctrlTileShadowColor ? ctrlTileShadowColor.value : 'rgba(14, 34, 64, 0.92)';
      const tileShadowStrengthVal = ctrlTileShadowStrength ? Number(ctrlTileShadowStrength.value) : 1.0;
      const tilePosYVal = ctrlTilePosY ? Number(ctrlTilePosY.value) : 0;
      root.style.setProperty('--tune-tile-gap', tileGapVal + 'px');
      if (tileColorVal) root.style.setProperty('--tune-tile-color', tileColorVal);
      else root.style.removeProperty('--tune-tile-color');
      root.style.setProperty('--tune-tile-shadow-color', tileShadowColorVal);
      root.style.setProperty('--tune-tile-shadow-strength', String(tileShadowStrengthVal));
      const overlayPosYVal = ctrlTileOverlayPosY ? Number(ctrlTileOverlayPosY.value) : 6;
      root.style.setProperty('--tile-overlay-pos-y', overlayPosYVal + 'px');
      root.style.setProperty('--tune-tile-pos-y', tilePosYVal + 'px');

      const lvlBorderCol = ctrlLevelBorderColor ? ctrlLevelBorderColor.value : '';
      const lvlBorderW = ctrlLevelBorderWidth ? Number(ctrlLevelBorderWidth.value) : 1.5;
      const lvlShadowS = ctrlLevelShadowStrength ? Number(ctrlLevelShadowStrength.value) : 1.0;
      if (lvlBorderCol) root.style.setProperty('--level-border-color', lvlBorderCol);
      else root.style.removeProperty('--level-border-color');
      root.style.setProperty('--level-border-width', lvlBorderW + 'px');
      root.style.setProperty('--level-shadow-strength', String(lvlShadowS));

      const panelColorVal = ctrlPanelBgColor ? ctrlPanelBgColor.value : '';
      const headerShadowVal = ctrlHeaderShadowStrength ? Number(ctrlHeaderShadowStrength.value) : 1.0;
      const tileBorderVal = ctrlTileBorderColor ? ctrlTileBorderColor.value : '';
      const tileBarBgVal = resolveBarBgCss(ctrlTileBarBg ? ctrlTileBarBg.value : 'auto');
      if (panelColorVal) root.style.setProperty('--tune-panel-color', panelColorVal);
      else root.style.removeProperty('--tune-panel-color');
      root.style.setProperty('--tune-header-shadow-strength', String(headerShadowVal));
      if (tileBorderVal) root.style.setProperty('--tune-tile-border', tileBorderVal);
      else root.style.removeProperty('--tune-tile-border');
      if (tileBarBgVal) root.style.setProperty('--tune-tile-bar-bg', tileBarBgVal);
      else root.style.removeProperty('--tune-tile-bar-bg');

      const subColorVal = ctrlSubTileColor ? ctrlSubTileColor.value : '';
      const subBarBgVal = resolveBarBgCss(ctrlSubTileBarBg ? ctrlSubTileBarBg.value : 'auto');
      if (subColorVal) root.style.setProperty('--tune-subtile-color', subColorVal);
      else root.style.removeProperty('--tune-subtile-color');
      if (subBarBgVal) root.style.setProperty('--tune-subtile-bar-bg', subBarBgVal);
      else root.style.removeProperty('--tune-subtile-bar-bg');

      const showFrame = ctrlShowMainFrame ? Boolean(ctrlShowMainFrame.checked) : true;
      const spillBg = ctrlSpillBgToPanel ? Boolean(ctrlSpillBgToPanel.checked) : false;
      const fxDim = ctrlFxDimOthers ? Boolean(ctrlFxDimOthers.checked) : false;
      document.body.classList.toggle('frameless-main-panel', !showFrame);
      document.body.classList.toggle('spill-bg-to-panel', spillBg);
      document.body.classList.toggle('fx-dim-others', fxDim);

      const bgCol = ctrlPageBgColor ? ctrlPageBgColor.value : '';
      if (bgCol === '#F5C636' || bgCol === '#28F078') {
        root.style.setProperty('--tune-credit-color', 'rgba(14, 34, 64, 0.58)');
      } else if (bgCol === '#230911') {
        root.style.setProperty('--tune-credit-color', 'rgba(242, 196, 209, 0.42)');
      } else if (bgCol === '#0C2419') {
        root.style.setProperty('--tune-credit-color', 'rgba(201, 235, 215, 0.42)');
      } else if (bgCol === '#141820') {
        root.style.setProperty('--tune-credit-color', 'rgba(215, 224, 240, 0.42)');
      } else {
        root.style.setProperty('--tune-credit-color', 'rgba(200, 216, 248, 0.45)');
      }

      const anchorMode = ctrlTileAlignAnchor ? ctrlTileAlignAnchor.value : 'default';
      document.querySelectorAll('.fs-tile').forEach(function (t) {
        t.setAttribute('data-tile-anchor', anchorMode);
      });

      setText('valLayoutBreakpoint', String(bpVal));
      setText('valPageBgScale', String(ctrlPageBgScale ? ctrlPageBgScale.value : 280));
      setText('valPageBgOpacity', Number(ctrlPageBgOpacity ? ctrlPageBgOpacity.value : 0.35).toFixed(2));
      setText('valPanelBgScale', String(ctrlPanelBgScale ? ctrlPanelBgScale.value : 240));
      setText('valPanelBgOpacity', Number(ctrlPanelBgOpacity ? ctrlPanelBgOpacity.value : 0.28).toFixed(2));
      setText('valHeaderBgZoom', Number(ctrlHeaderBgZoom ? ctrlHeaderBgZoom.value : 1).toFixed(2));
      setText('valHeaderMotionSpeed', String(ctrlHeaderMotionSpeed ? ctrlHeaderMotionSpeed.value : 20));
      setText('valTileOverlayPosY', String(ctrlTileOverlayPosY ? ctrlTileOverlayPosY.value : 6));
      setText('valHeaderBgScale', String(ctrlHeaderBgScale ? ctrlHeaderBgScale.value : 0));
      setText('valHeaderBgOpacity', Number(ctrlHeaderBgOpacity ? ctrlHeaderBgOpacity.value : 0.62).toFixed(2));
      setText('valHeaderShadowStrength', headerShadowVal.toFixed(2));
      setText('valLevelBorderWidth', lvlBorderW.toFixed(1));
      setText('valLevelShadowStrength', lvlShadowS.toFixed(2));
      setText('valTileMediaTop', String(mediaTopVal));
      setText('valTileMediaBottom', String(mediaBottomVal));
      setText('valBandGap', String(bandGapVal));
      setText('valFrameGap', String(frameGapVal));
      setText('valSsize', String(sSizeVal));
      setText('valBandRatio', ratioVal.toFixed(2));
      setText('valTitleOffset', String(offsetVal));
      setText('valBandFontSize', String(bandFontSizeVal));
      setText('valTilePad', String(tilePadVal));
      setText('valTileFontScale', scaleVal.toFixed(2));
      setText('valTileGap', String(tileGapVal));
      setText('valTileShadowStrength', tileShadowStrengthVal.toFixed(2));
      setText('valTilePosY', String(tilePosYVal));

      saveTuneState();
    }

    if (ctrlStylePreset) {
      ctrlStylePreset.addEventListener('change', function () {
        applyStylePreset(ctrlStylePreset.value);
        applyValues();
      });
    }

    document.addEventListener('click', function (ev) {
      if (!ctrlFxSound || !ctrlFxSound.checked) return;
      const target = ev.target && ev.target.closest ? ev.target.closest('button, .fs-tile') : null;
      if (!target) return;
      const txt = (target.textContent || '').toUpperCase();
      if (txt.indexOf('DOMOFON') !== -1) playFxTone('intercom');
      else if (txt.indexOf('WEJD') !== -1 || txt.indexOf('KRYPT') !== -1) playFxTone('door');
      else playFxTone('build');
    });

    if (ctrlPageBgFile) {
      ctrlPageBgFile.addEventListener('change', function (ev) {
        const file = ev && ev.target && ev.target.files && ev.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (loadEv) {
          const dataUrl = loadEv && loadEv.target && loadEv.target.result;
          if (typeof dataUrl === 'string') {
            customPageBgUrl = dataUrl;
            applyPageAndPanelBg();
            saveTuneState();
          }
        };
        reader.readAsDataURL(file);
      });
    }

    if (clearPageBgBtn) {
      clearPageBgBtn.addEventListener('click', function () {
        customPageBgUrl = '';
        if (ctrlPageBgFile) ctrlPageBgFile.value = '';
        if (ctrlPageBgColor) ctrlPageBgColor.value = '';
        applyPageAndPanelBg();
        saveTuneState();
      });
    }

    if (ctrlPanelBgFile) {
      ctrlPanelBgFile.addEventListener('change', function (ev) {
        const file = ev && ev.target && ev.target.files && ev.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (loadEv) {
          const dataUrl = loadEv && loadEv.target && loadEv.target.result;
          if (typeof dataUrl === 'string') {
            customPanelBgUrl = dataUrl;
            applyPageAndPanelBg();
            saveTuneState();
          }
        };
        reader.readAsDataURL(file);
      });
    }

    if (clearPanelBgBtn) {
      clearPanelBgBtn.addEventListener('click', function () {
        customPanelBgUrl = '';
        root.style.setProperty('--panel-bg-image', 'none');
        if (ctrlPanelBgFile) ctrlPanelBgFile.value = '';
        applyPageAndPanelBg();
        saveTuneState();
      });
    }

    if (ctrlHeaderBgFile) {
      ctrlHeaderBgFile.addEventListener('change', function (ev) {
        const file = ev && ev.target && ev.target.files && ev.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (loadEv) {
          const dataUrl = loadEv && loadEv.target && loadEv.target.result;
          if (typeof dataUrl === 'string') {
            hasCustomHeaderBg = true;
            customHeaderBgDataUrl = dataUrl;
            applyHeaderBgMode();
            saveTuneState();
          }
        };
        reader.readAsDataURL(file);
      });
    }

    if (clearHeaderBgBtn) {
      clearHeaderBgBtn.addEventListener('click', function () {
        hasCustomHeaderBg = false;
        customHeaderBgDataUrl = '';
        if (ctrlHeaderBgFile) ctrlHeaderBgFile.value = '';
        applyHeaderBgMode();
        saveTuneState();
      });
    }

    openBtn.addEventListener('click', function () {
      drawer.classList.toggle('hidden');
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        drawer.classList.add('hidden');
      });
    }

    drawer.querySelectorAll('[data-vp]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        vpMode = btn.dataset.vp || 'auto';
        drawer.querySelectorAll('[data-vp]').forEach(function (b) {
          b.classList.remove('is-active');
        });
        btn.classList.add('is-active');
        document.body.classList.toggle('preview-mobile', vpMode === 'mobile');
        applyValues();
      });
    });

    [
      ctrlSpillBgToPanel, ctrlBreakpoint, ctrlSyncBgWithMain, ctrlPageBgColor,
      ctrlPageBgScale, ctrlPageBgOpacity, ctrlPanelBgRepeat, ctrlPanelBgScale,
      ctrlPanelBgOpacity, ctrlHeaderBgZoom, ctrlHeaderMotionType, ctrlHeaderMotionSpeed, ctrlHeaderBgScale, ctrlHeaderBgOpacity, ctrlTileLabelPos, ctrlTileOverlayPosY,
      ctrlTileMediaTop, ctrlTileMediaBottom, ctrlBandGap, ctrlFrameGap,
      ctrlSsize, ctrlBandRatio, ctrlTitleOffset, ctrlBandFont, ctrlBandFontSize,
      ctrlTilePad, ctrlTileFont, ctrlTileFontScale, ctrlTileGap, ctrlTileColor,
      ctrlTileShadowColor, ctrlTileShadowStrength, ctrlTilePosY, ctrlPanelBgColor,
      ctrlHeaderShadowStrength, ctrlTileBorderColor, ctrlTileBarBg, ctrlShowMainFrame,
      ctrlTileAlignAnchor, ctrlLevelBorderColor, ctrlLevelBorderWidth, ctrlLevelShadowStrength,
      ctrlSubTileColor, ctrlSubTileBarBg, ctrlFxDimOthers, ctrlFxSound
    ]
      .filter(Boolean)
      .forEach(function (el) {
        el.addEventListener('input', applyValues);
        el.addEventListener('change', applyValues);
      });

    window.addEventListener('resize', applyValues);

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        vpMode = 'auto';
        hasCustomHeaderBg = false;
        customHeaderBgDataUrl = '';
        customPageBgUrl = '';
        customPanelBgUrl = '';
        if (ctrlStylePreset) ctrlStylePreset.value = 'vault_navy_gold';
        if (ctrlShowMainFrame) ctrlShowMainFrame.checked = true;
        if (ctrlSpillBgToPanel) ctrlSpillBgToPanel.checked = false;
        if (ctrlBreakpoint) ctrlBreakpoint.value = '760';
        if (ctrlSyncBgWithMain) ctrlSyncBgWithMain.checked = false;
        if (ctrlPageBgColor) ctrlPageBgColor.value = '';
        if (ctrlPageBgScale) ctrlPageBgScale.value = '280';
        if (ctrlPageBgOpacity) ctrlPageBgOpacity.value = '0.35';
        if (ctrlPanelBgRepeat) ctrlPanelBgRepeat.value = 'repeat';
        if (ctrlPanelBgScale) ctrlPanelBgScale.value = '240';
        if (ctrlPanelBgOpacity) ctrlPanelBgOpacity.value = '0.28';
        if (ctrlPanelBgColor) ctrlPanelBgColor.value = '';
        if (ctrlHeaderBgZoom) ctrlHeaderBgZoom.value = '1';
        if (ctrlHeaderMotionType) ctrlHeaderMotionType.value = 'pan_x';
        if (ctrlHeaderMotionSpeed) ctrlHeaderMotionSpeed.value = '20';
        if (ctrlTileOverlayPosY) ctrlTileOverlayPosY.value = '6';
        if (ctrlHeaderBgScale) ctrlHeaderBgScale.value = '0';
        if (ctrlHeaderBgOpacity) ctrlHeaderBgOpacity.value = '0.62';
        if (ctrlHeaderShadowStrength) ctrlHeaderShadowStrength.value = '1.0';
        if (ctrlLevelBorderColor) ctrlLevelBorderColor.value = '';
        if (ctrlLevelBorderWidth) ctrlLevelBorderWidth.value = '1.5';
        if (ctrlLevelShadowStrength) ctrlLevelShadowStrength.value = '1.0';
        if (ctrlTileBorderColor) ctrlTileBorderColor.value = '';
        if (ctrlTileColor) ctrlTileColor.value = '';
        if (ctrlTileBarBg) ctrlTileBarBg.value = 'auto';
        if (ctrlTileFont) ctrlTileFont.value = '__header_band_font__';
        if (ctrlBandFontSize) ctrlBandFontSize.value = '34';
        if (ctrlSubTileColor) ctrlSubTileColor.value = '';
        if (ctrlSubTileBarBg) ctrlSubTileBarBg.value = 'auto';
        if (ctrlFxDimOthers) ctrlFxDimOthers.checked = false;
        if (ctrlFxSound) ctrlFxSound.checked = false;
        root.style.setProperty('--panel-bg-image', 'none');
        root.style.setProperty('--page-bg-image', 'none');
        root.style.removeProperty('--page-bg-color');
        if (ctrlPageBgFile) ctrlPageBgFile.value = '';
        if (ctrlPanelBgFile) ctrlPanelBgFile.value = '';
        if (ctrlHeaderBgFile) ctrlHeaderBgFile.value = '';
        document.body.classList.remove('preview-mobile');
        drawer.querySelectorAll('[data-vp]').forEach(function (b) {
          b.classList.toggle('is-active', b.dataset.vp === 'auto');
        });
        try {
          localStorage.removeItem(TUNE_STORAGE_KEY);
          localStorage.removeItem(LEGACY_TUNE_KEY);
        } catch (e) {}
        applyStylePreset('vault_navy_gold');
        applyValues();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const snippet = [
          ':root {',
          '  --layout-breakpoint: ' + (ctrlBreakpoint ? ctrlBreakpoint.value : 760) + 'px;',
          '  --level-border-width: ' + (ctrlLevelBorderWidth ? ctrlLevelBorderWidth.value : 1.5) + 'px;',
          '  --level-shadow-strength: ' + (ctrlLevelShadowStrength ? ctrlLevelShadowStrength.value : 1.0) + ';',
          '  --tune-frame-gap: ' + (ctrlFrameGap ? ctrlFrameGap.value : 14) + 'px;',
          '  --tune-tile-gap: ' + (ctrlTileGap ? ctrlTileGap.value : 14) + 'px;',
          '  --tune-band-font-size: ' + (ctrlBandFontSize ? ctrlBandFontSize.value : 34) + 'px;',
          '  --tune-tile-scale: ' + (ctrlTileFontScale ? ctrlTileFontScale.value : 1) + ';',
          '}'
        ].join('\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(snippet).catch(function () {});
        }
        if (feedbackBadge) {
          feedbackBadge.classList.remove('hidden');
          setTimeout(function () { feedbackBadge.classList.add('hidden'); }, 2200);
        }
      });
    }

    const saveRememberBtn = document.getElementById('saveRememberTuneBtn');
    const sharedStatusEl = document.getElementById('sharedConfigStatus');

    function setSharedStatus(msg) {
      if (sharedStatusEl) sharedStatusEl.textContent = msg;
    }

    function downloadLayoutConfigJson() {
      const blob = new Blob([JSON.stringify(collectTuneState(), null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'layout-config.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }

    if (saveRememberBtn) {
      saveRememberBtn.addEventListener('click', function () {
        applyValues();
        saveTuneState();
        downloadLayoutConfigJson();
        setSharedStatus('Zapamiętano lokalnie i pobrano layout-config.json (wrzuć do repozytorium, aby działało wszędzie).');
        if (feedbackBadge) {
          feedbackBadge.textContent = 'Zapamiętano i pobrano layout-config.json!';
          feedbackBadge.classList.remove('hidden');
          setTimeout(function () { feedbackBadge.classList.add('hidden'); }, 2400);
        }
      });
    }

    function loadLocalOrDefaultState() {
      try {
        const savedRaw = localStorage.getItem(TUNE_STORAGE_KEY) || localStorage.getItem(LEGACY_TUNE_KEY);
        if (savedRaw) {
          applyTuneState(JSON.parse(savedRaw));
          setSharedStatus('Brak layout-config.json — użyto zapisu lokalnego tej przeglądarki.');
          return;
        }
      } catch (e) {}
      applyStylePreset('vault_navy_gold');
      setSharedStatus('Brak layout-config.json — użyto ustawień domyślnych.');
    }

    if (typeof fetch === 'function') {
      fetch('./layout-config.json', { cache: 'no-store' })
        .then(function (resp) {
          if (!resp || !resp.ok) throw new Error('No shared layout-config.json');
          return resp.json();
        })
        .then(function (sharedCfg) {
          if (sharedCfg && typeof sharedCfg === 'object') {
            applyTuneState(sharedCfg);
            applyValues();
            setSharedStatus('Wczytano wspólne ustawienia z layout-config.json.');
          } else {
            loadLocalOrDefaultState();
            applyValues();
          }
        })
        .catch(function () {
          loadLocalOrDefaultState();
          applyValues();
        });
    } else {
      loadLocalOrDefaultState();
    }

    if (exportJsonBtn) {
      exportJsonBtn.addEventListener('click', function () {
        downloadLayoutConfigJson();
      });
    }

    if (importJsonInput) {
      importJsonInput.addEventListener('change', function (ev) {
        const file = ev && ev.target && ev.target.files && ev.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (loadEv) {
          try {
            const parsed = JSON.parse(String(loadEv.target.result || '{}'));
            applyTuneState(parsed);
            applyValues();
          } catch (e) {}
        };
        reader.readAsText(file);
      });
    }

    applyValues();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTunePanel);
  } else {
    initTunePanel();
  }
})();
