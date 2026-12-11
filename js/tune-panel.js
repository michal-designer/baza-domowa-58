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
    const TUNE_STORAGE_KEY = 'fs_tune_state_v10';
    const feedbackBadge = document.getElementById('copyFeedbackBadge');
    const root = document.documentElement;

    const ctrlBreakpoint = document.getElementById('ctrlLayoutBreakpoint');
    const ctrlGhostFrame = document.getElementById('ctrlGhostFrame');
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
    const ctrlHeaderBgScale = document.getElementById('ctrlHeaderBgScale');
    const ctrlHeaderBgOpacity = document.getElementById('ctrlHeaderBgOpacity');
    const ctrlTileLabelPos = document.getElementById('ctrlTileLabelPos');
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


    let vpMode = 'auto';
    let hasCustomHeaderBg = false;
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

    function applyHeaderBgMode() {
      const headerEl = document.querySelector('.hero-header');
      if (!headerEl) return;
      const hScale = ctrlHeaderBgScale ? Number(ctrlHeaderBgScale.value) : 0;
      const hOp = ctrlHeaderBgOpacity ? Number(ctrlHeaderBgOpacity.value) : 0.62;
      const alphaTop = Math.max(0.08, Math.min(0.92, (1 - hOp) * 0.85 + 0.12));
      const alphaMid = Math.max(0.05, Math.min(0.85, (1 - hOp) * 0.72 + 0.08));
      const overlay = 'linear-gradient(180deg, rgba(14, 34, 64, ' + alphaTop.toFixed(2) + ') 0%, rgba(19, 47, 90, ' + alphaMid.toFixed(2) + ') 52%, rgba(14, 34, 64, ' + alphaTop.toFixed(2) + ') 100%)';
      if (hasCustomHeaderBg) {
        const customUrl = root.style.getPropertyValue('--header-custom-bg');
        if (hScale > 0) {
          root.style.setProperty('--header-bg-repeat', 'repeat');
          root.style.setProperty('--header-bg-size', hScale + 'px ' + hScale + 'px');
          headerEl.style.backgroundImage = overlay + ', ' + customUrl;
        } else {
          root.style.setProperty('--header-bg-repeat', 'no-repeat');
          root.style.setProperty('--header-bg-size', '100% 100%, cover');
          headerEl.style.backgroundImage = overlay + ', ' + customUrl;
        }
      } else {
        root.style.setProperty('--header-bg-repeat', 'no-repeat');
        root.style.setProperty('--header-bg-size', '100% 100%, 165% auto');
        if (typeof window.syncWastelandPanorama === 'function') {
          window.syncWastelandPanorama();
        }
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
        const effectivePanelUrl = window.__fsActivePanelMapSrc || 'assets/tapeta_swiateczna_1.jpg';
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
        const effectivePanelUrl = customPanelBgUrl || window.__fsActivePanelMapSrc || 'assets/tapeta_swiateczna_1.jpg';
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
        vpMode: vpMode,
        breakpoint: ctrlBreakpoint ? Number(ctrlBreakpoint.value) : 760,
        ghostFrame: Boolean(ctrlGhostFrame && ctrlGhostFrame.checked),
        syncBgWithMain: Boolean(ctrlSyncBgWithMain && ctrlSyncBgWithMain.checked),
        pageBgColor: ctrlPageBgColor ? ctrlPageBgColor.value : '',
        pageBgScale: ctrlPageBgScale ? Number(ctrlPageBgScale.value) : 280,
        pageBgOpacity: ctrlPageBgOpacity ? Number(ctrlPageBgOpacity.value) : 0.35,
        panelBgRepeat: ctrlPanelBgRepeat ? ctrlPanelBgRepeat.value : 'repeat',
        panelBgScale: ctrlPanelBgScale ? Number(ctrlPanelBgScale.value) : 240,
        panelBgOpacity: ctrlPanelBgOpacity ? Number(ctrlPanelBgOpacity.value) : 0.28,
        headerBgScale: ctrlHeaderBgScale ? Number(ctrlHeaderBgScale.value) : 0,
        headerBgOpacity: ctrlHeaderBgOpacity ? Number(ctrlHeaderBgOpacity.value) : 0.62,
        upperTitleText: document.getElementById('ctrlUpperTitleText') ? document.getElementById('ctrlUpperTitleText').value : '',
        placePresetBg: document.getElementById('ctrlPlacePresetBg') ? document.getElementById('ctrlPlacePresetBg').value : 'auto',
        tileLabelPos: ctrlTileLabelPos ? ctrlTileLabelPos.value : 'top',
        tileMediaTop: ctrlTileMediaTop ? Number(ctrlTileMediaTop.value) : 0,
        tileMediaBottom: ctrlTileMediaBottom ? Number(ctrlTileMediaBottom.value) : 0,
        tilePad: ctrlTilePad ? Number(ctrlTilePad.value) : 8,
        tileFont: ctrlTileFont ? ctrlTileFont.value : '',
        tileFontScale: ctrlTileFontScale ? Number(ctrlTileFontScale.value) : 1,
        bandGap: ctrlBandGap ? Number(ctrlBandGap.value) : 14,
        frameGap: ctrlFrameGap ? Number(ctrlFrameGap.value) : 14,
        sSize: ctrlSsize ? Number(ctrlSsize.value) : 112,
        bandRatio: ctrlBandRatio ? Number(ctrlBandRatio.value) : 1.0,
        titleOffset: ctrlTitleOffset ? Number(ctrlTitleOffset.value) : 0,
        bandFont: ctrlBandFont ? ctrlBandFont.value : '',
        bandFontSize: ctrlBandFontSize ? Number(ctrlBandFontSize.value) : 24,
        customPageBgUrl: customPageBgUrl,
        customPanelBgUrl: customPanelBgUrl,
        hasCustomHeaderBg: hasCustomHeaderBg,
        customHeaderBgCss: root.style.getPropertyValue('--header-custom-bg') || ''
      };
    }

    function applyTuneState(st) {
      if (!st || typeof st !== 'object') return;
      if (st.vpMode) {
        vpMode = st.vpMode;
        drawer.querySelectorAll('[data-vp]').forEach(function (b) {
          b.classList.toggle('is-active', (b.dataset.vp || 'auto') === vpMode);
        });
        document.body.classList.toggle('preview-mobile', vpMode === 'mobile');
      }
      if (ctrlBreakpoint && st.breakpoint !== undefined) ctrlBreakpoint.value = String(st.breakpoint);
      if (ctrlGhostFrame && st.ghostFrame !== undefined) ctrlGhostFrame.checked = Boolean(st.ghostFrame);
      if (ctrlSyncBgWithMain && st.syncBgWithMain !== undefined) ctrlSyncBgWithMain.checked = Boolean(st.syncBgWithMain);
      if (ctrlPageBgColor && st.pageBgColor !== undefined) ctrlPageBgColor.value = st.pageBgColor;
      if (ctrlPageBgScale && st.pageBgScale !== undefined) ctrlPageBgScale.value = String(st.pageBgScale);
      if (ctrlPageBgOpacity && st.pageBgOpacity !== undefined) ctrlPageBgOpacity.value = String(st.pageBgOpacity);
      if (ctrlPanelBgRepeat && st.panelBgRepeat !== undefined) ctrlPanelBgRepeat.value = st.panelBgRepeat;
      if (ctrlPanelBgScale && st.panelBgScale !== undefined) ctrlPanelBgScale.value = String(st.panelBgScale);
      if (ctrlPanelBgOpacity && st.panelBgOpacity !== undefined) ctrlPanelBgOpacity.value = String(st.panelBgOpacity);
      if (ctrlHeaderBgScale && st.headerBgScale !== undefined) ctrlHeaderBgScale.value = String(st.headerBgScale);
      if (ctrlHeaderBgOpacity && st.headerBgOpacity !== undefined) ctrlHeaderBgOpacity.value = String(st.headerBgOpacity);
      const titleInp = document.getElementById('ctrlUpperTitleText');
      if (titleInp && st.upperTitleText !== undefined) {
        titleInp.value = st.upperTitleText;
        if (typeof window.applyUpperTitleOverride === 'function') window.applyUpperTitleOverride(st.upperTitleText);
      }
      const presetSel = document.getElementById('ctrlPlacePresetBg');
      if (presetSel && st.placePresetBg !== undefined) {
        presetSel.value = st.placePresetBg;
        if (typeof window.applyPlacePresetBg === 'function') window.applyPlacePresetBg(st.placePresetBg);
      }
      if (ctrlTileLabelPos && st.tileLabelPos !== undefined) ctrlTileLabelPos.value = st.tileLabelPos;
      if (ctrlTileMediaTop && st.tileMediaTop !== undefined) ctrlTileMediaTop.value = String(st.tileMediaTop);
      if (ctrlTileMediaBottom && st.tileMediaBottom !== undefined) ctrlTileMediaBottom.value = String(st.tileMediaBottom);
      if (ctrlTilePad && st.tilePad !== undefined) ctrlTilePad.value = String(st.tilePad);
      if (ctrlTileFont && st.tileFont) ctrlTileFont.value = st.tileFont;
      if (ctrlTileFontScale && st.tileFontScale !== undefined) ctrlTileFontScale.value = String(st.tileFontScale);
      if (ctrlBandGap && st.bandGap !== undefined) ctrlBandGap.value = String(st.bandGap);
      if (ctrlFrameGap && st.frameGap !== undefined) ctrlFrameGap.value = String(st.frameGap);
      if (ctrlSsize && st.sSize !== undefined) ctrlSsize.value = String(st.sSize);
      if (ctrlBandRatio && st.bandRatio !== undefined) ctrlBandRatio.value = String(st.bandRatio);
      if (ctrlTitleOffset && st.titleOffset !== undefined) ctrlTitleOffset.value = String(st.titleOffset);
      if (ctrlBandFont && st.bandFont) ctrlBandFont.value = st.bandFont;
      if (ctrlBandFontSize && st.bandFontSize !== undefined) ctrlBandFontSize.value = String(st.bandFontSize);
      if (typeof st.customPageBgUrl === 'string') customPageBgUrl = st.customPageBgUrl;
      if (typeof st.customPanelBgUrl === 'string') customPanelBgUrl = st.customPanelBgUrl;
      hasCustomHeaderBg = Boolean(st.hasCustomHeaderBg && st.customHeaderBgCss);
      if (hasCustomHeaderBg) {
        root.style.setProperty('--header-custom-bg', st.customHeaderBgCss);
      }
    }

    function saveTuneState() {
      try {
        localStorage.setItem(TUNE_STORAGE_KEY, JSON.stringify(collectTuneState()));
      } catch (e) {}
    }


    function resolveBarBgCss(mode) {
      if (mode === 'vault_green') return 'linear-gradient(180deg, #041A0E 0%, #09351D 100%)';
      if (mode === 'navy') return 'linear-gradient(180deg, #07162B 0%, #0D274D 100%)';
      if (mode === 'dark_bar') return 'rgba(5, 10, 18, 0.78)';
      if (mode === 'none') return 'transparent';
      return 'radial-gradient(circle at center, var(--crt-bg-center) 0%, var(--crt-bg-edge) 100%)';
    }

    function applyValues() {
      const bpVal = ctrlBreakpoint ? Number(ctrlBreakpoint.value) : 760;
      const ghostFrame = Boolean(ctrlGhostFrame && ctrlGhostFrame.checked);
      const pageScaleVal = ctrlPageBgScale ? Number(ctrlPageBgScale.value) : 280;
      const pageOpacityVal = ctrlPageBgOpacity ? Number(ctrlPageBgOpacity.value) : 0.35;
      const panelBgScaleVal = ctrlPanelBgScale ? Number(ctrlPanelBgScale.value) : 240;
      const panelBgOpacityVal = ctrlPanelBgOpacity ? Number(ctrlPanelBgOpacity.value) : 0.28;
      const hScaleVal = ctrlHeaderBgScale ? Number(ctrlHeaderBgScale.value) : 0;
      const hOpVal = ctrlHeaderBgOpacity ? Number(ctrlHeaderBgOpacity.value) : 0.62;
      const mediaTopVal = ctrlTileMediaTop ? Number(ctrlTileMediaTop.value) : 0;
      const mediaBottomVal = ctrlTileMediaBottom ? Number(ctrlTileMediaBottom.value) : 0;
      const bandGapVal = ctrlBandGap ? Number(ctrlBandGap.value) : 14;
      const frameGapVal = ctrlFrameGap ? Number(ctrlFrameGap.value) : 14;
      const sSizeVal = ctrlSsize ? Number(ctrlSsize.value) : 112;
      const ratioVal = ctrlBandRatio ? Number(ctrlBandRatio.value) : 1.0;
      const offsetVal = ctrlTitleOffset ? Number(ctrlTitleOffset.value) : 0;
      const bandFontVal = ctrlBandFont ? ctrlBandFont.value : "var(--font-display, 'Chakra Petch', sans-serif)";
      const bandFontSizeVal = ctrlBandFontSize ? Number(ctrlBandFontSize.value) : 24;
      const tilePadVal = ctrlTilePad ? Number(ctrlTilePad.value) : 8;
      const fontVal = ctrlTileFont ? ctrlTileFont.value : 'inherit';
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

      document.body.classList.toggle('ghost-main-frame', ghostFrame);
      const isMobile = resolveIsMobileLayout(bpVal);
      document.body.classList.toggle('layout-mobile', isMobile);

      applyPageAndPanelBg();
      applyHeaderBgMode();

      if (window.VaultCore && typeof window.VaultCore.syncResponsiveLogos === 'function') {
        window.VaultCore.syncResponsiveLogos('');
      }
      if (typeof window.renderEntryMainTiles === 'function') {
        window.renderEntryMainTiles();
      }

      setText('valLayoutBreakpoint', String(bpVal));
      setText('valPageBgScale', String(pageScaleVal));
      setText('valPageBgOpacity', pageOpacityVal.toFixed(2));
      setText('valPanelBgScale', String(panelBgScaleVal));
      setText('valPanelBgOpacity', panelBgOpacityVal.toFixed(2));
      setText('valHeaderBgScale', String(hScaleVal));
      setText('valHeaderBgOpacity', hOpVal.toFixed(2));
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
      const tileGapVal = ctrlTileGap ? Number(ctrlTileGap.value) : frameGapVal;
      const tileColorVal = ctrlTileColor ? ctrlTileColor.value : '';
      const tileShadowColorVal = ctrlTileShadowColor ? ctrlTileShadowColor.value : 'rgba(14, 34, 64, 0.92)';
      const tileShadowStrengthVal = ctrlTileShadowStrength ? Number(ctrlTileShadowStrength.value) : 1.0;
      const tilePosYVal = ctrlTilePosY ? Number(ctrlTilePosY.value) : 0;
      root.style.setProperty('--tune-tile-gap', tileGapVal + 'px');
      if (tileColorVal) {
        root.style.setProperty('--tune-tile-color', tileColorVal);
      } else {
        root.style.removeProperty('--tune-tile-color');
      }
      root.style.setProperty('--tune-tile-shadow-color', tileShadowColorVal);
      root.style.setProperty('--tune-tile-shadow-strength', String(tileShadowStrengthVal));
      root.style.setProperty('--tune-tile-pos-y', tilePosYVal + 'px');
      setText('valTileGap', String(tileGapVal));
      setText('valTileShadowStrength', tileShadowStrengthVal.toFixed(2));
      setText('valTilePosY', String(tilePosYVal));
      const lvlBorderCol = ctrlLevelBorderColor ? ctrlLevelBorderColor.value : '';
      const lvlBorderW = ctrlLevelBorderWidth ? Number(ctrlLevelBorderWidth.value) : 1.5;
      const lvlShadowS = ctrlLevelShadowStrength ? Number(ctrlLevelShadowStrength.value) : 1.0;
      if (lvlBorderCol) {
        root.style.setProperty('--level-border-color', lvlBorderCol);
      } else {
        root.style.removeProperty('--level-border-color');
      }
      root.style.setProperty('--level-border-width', lvlBorderW + 'px');
      root.style.setProperty('--level-shadow-strength', String(lvlShadowS));
      setText('valLevelBorderWidth', lvlBorderW.toFixed(1));
      setText('valLevelShadowStrength', lvlShadowS.toFixed(2));
      const panelColorVal = ctrlPanelBgColor ? ctrlPanelBgColor.value : '';
      const headerShadowVal = ctrlHeaderShadowStrength ? Number(ctrlHeaderShadowStrength.value) : 1.0;
      const tileBorderVal = ctrlTileBorderColor ? ctrlTileBorderColor.value : '';
      const tileBarBgKey = ctrlTileBarBg ? ctrlTileBarBg.value : 'crt';
      const tileBarBgVal = resolveBarBgCss(tileBarBgKey);
      if (panelColorVal) {
        root.style.setProperty('--tune-panel-color', panelColorVal);
      } else {
        root.style.removeProperty('--tune-panel-color');
      }
      root.style.setProperty('--tune-header-shadow-strength', String(headerShadowVal));
      if (tileBorderVal) {
        root.style.setProperty('--tune-tile-border', tileBorderVal);
      } else {
        root.style.removeProperty('--tune-tile-border');
      }
      root.style.setProperty('--tune-tile-bar-bg', tileBarBgVal);
      setText('valHeaderShadowStrength', headerShadowVal.toFixed(2));
      const showFrame = ctrlShowMainFrame ? Boolean(ctrlShowMainFrame.checked) : true;
      const anchorMode = ctrlTileAlignAnchor ? ctrlTileAlignAnchor.value : 'default';
      document.body.classList.toggle('frameless-main-panel', !showFrame);
      document.querySelectorAll('.fs-tile').forEach(function (t) {
        t.setAttribute('data-tile-anchor', anchorMode);
      });
      saveTuneState();
    }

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
            root.style.setProperty('--header-custom-bg', "url('" + dataUrl + "')");
            applyHeaderBgMode();
          }
        };
        reader.readAsDataURL(file);
      });
    }

    if (clearHeaderBgBtn) {
      clearHeaderBgBtn.addEventListener('click', function () {
        hasCustomHeaderBg = false;
        root.style.setProperty('--header-custom-bg', 'none');
        if (ctrlHeaderBgFile) ctrlHeaderBgFile.value = '';
        applyHeaderBgMode();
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
      ctrlBreakpoint, ctrlGhostFrame, ctrlSyncBgWithMain, ctrlPageBgColor,
      ctrlPageBgScale, ctrlPageBgOpacity, ctrlPanelBgRepeat, ctrlPanelBgScale,
      ctrlPanelBgOpacity, ctrlHeaderBgScale, ctrlHeaderBgOpacity, ctrlTileLabelPos,
      ctrlTileMediaTop, ctrlTileMediaBottom, ctrlBandGap, ctrlFrameGap,
      ctrlSsize, ctrlBandRatio, ctrlTitleOffset, ctrlBandFont, ctrlBandFontSize,
      ctrlTilePad, ctrlTileFont, ctrlTileFontScale, ctrlTileGap, ctrlTileColor, ctrlTileShadowColor, ctrlTileShadowStrength, ctrlTilePosY, ctrlPanelBgColor, ctrlHeaderShadowStrength, ctrlTileBorderColor, ctrlTileBarBg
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
        customPageBgUrl = '';
        customPanelBgUrl = '';
        if (ctrlBreakpoint) ctrlBreakpoint.value = '760';
        if (ctrlGhostFrame) ctrlGhostFrame.checked = false;
        if (ctrlSyncBgWithMain) ctrlSyncBgWithMain.checked = false;
        if (ctrlPageBgColor) ctrlPageBgColor.value = '';
        if (ctrlPageBgScale) ctrlPageBgScale.value = '280';
        if (ctrlPageBgOpacity) ctrlPageBgOpacity.value = '0.35';
        if (ctrlPanelBgRepeat) ctrlPanelBgRepeat.value = 'repeat';
        if (ctrlPanelBgScale) ctrlPanelBgScale.value = '240';
        if (ctrlPanelBgOpacity) ctrlPanelBgOpacity.value = '0.28';
        if (ctrlHeaderBgScale) ctrlHeaderBgScale.value = '0';
        if (ctrlHeaderBgOpacity) ctrlHeaderBgOpacity.value = '0.62';
        root.style.setProperty('--panel-bg-image', 'none');
        root.style.setProperty('--page-bg-image', 'none');
        root.style.setProperty('--header-custom-bg', 'none');
        root.style.removeProperty('--page-bg-color');
        if (ctrlPageBgFile) ctrlPageBgFile.value = '';
        if (ctrlPanelBgFile) ctrlPanelBgFile.value = '';
        if (ctrlHeaderBgFile) ctrlHeaderBgFile.value = '';
        const titleInp = document.getElementById('ctrlUpperTitleText');
        if (titleInp) { titleInp.value = ''; applyUpperTitleOverride(''); }
        const presetSel = document.getElementById('ctrlPlacePresetBg');
        if (presetSel) { presetSel.value = 'auto'; applyPlacePresetBg('auto'); }
        if (ctrlTileLabelPos) ctrlTileLabelPos.value = 'top';
        if (ctrlTileMediaTop) ctrlTileMediaTop.value = '0';
        if (ctrlTileMediaBottom) ctrlTileMediaBottom.value = '0';
        if (ctrlBandGap) ctrlBandGap.value = '14';
        if (ctrlFrameGap) ctrlFrameGap.value = '14';
        if (ctrlSsize) ctrlSsize.value = '112';
        if (ctrlBandRatio) ctrlBandRatio.value = '1.0';
        if (ctrlTitleOffset) ctrlTitleOffset.value = '0';
        if (ctrlBandFontSize) ctrlBandFontSize.value = '24';
        if (ctrlTilePad) ctrlTilePad.value = '8';
        if (ctrlTileFontScale) ctrlTileFontScale.value = '1';
        document.body.classList.remove('preview-mobile');
        drawer.querySelectorAll('[data-vp]').forEach(function (b) {
          b.classList.toggle('is-active', b.dataset.vp === 'auto');
        });
        try { localStorage.removeItem(TUNE_STORAGE_KEY); } catch (e) {}
        applyValues();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const snippet = [
          ':root {',
          '  --layout-breakpoint: ' + (ctrlBreakpoint ? ctrlBreakpoint.value : 760) + 'px;',
          '  --page-bg-size: ' + (ctrlPageBgScale ? ctrlPageBgScale.value + 'px ' + ctrlPageBgScale.value + 'px' : '280px 280px') + ';',
          '  --page-bg-opacity: ' + (ctrlPageBgOpacity ? ctrlPageBgOpacity.value : 0.35) + ';',
          '  --panel-bg-repeat: ' + (ctrlPanelBgRepeat ? ctrlPanelBgRepeat.value : 'repeat') + ';',
          '  --panel-bg-size: ' + (ctrlPanelBgScale ? ctrlPanelBgScale.value + 'px ' + ctrlPanelBgScale.value + 'px' : '240px 240px') + ';',
          '  --panel-bg-opacity: ' + (ctrlPanelBgOpacity ? ctrlPanelBgOpacity.value : 0.28) + ';',
          '  --header-bg-opacity: ' + (ctrlHeaderBgOpacity ? ctrlHeaderBgOpacity.value : 0.62) + ';',
          '  --tune-band-gap: ' + (ctrlBandGap ? ctrlBandGap.value : 14) + 'px;',
          '  --tune-frame-gap: ' + (ctrlFrameGap ? ctrlFrameGap.value : 14) + 'px;',
          '  --tune-s-size: ' + (ctrlSsize ? ctrlSsize.value : 112) + 'px;',
          '  --tune-band-ratio: ' + (ctrlBandRatio ? ctrlBandRatio.value : 1.0) + ';',
          '  --tune-title-offset-y: ' + (ctrlTitleOffset ? ctrlTitleOffset.value : 0) + 'px;',
          '  --tune-band-font-size: ' + (ctrlBandFontSize ? ctrlBandFontSize.value : 24) + 'px;',
          '  --tune-tile-pad: ' + (ctrlTilePad ? ctrlTilePad.value : 8) + 'px;',
          '  --tune-tile-media-top: ' + (ctrlTileMediaTop ? ctrlTileMediaTop.value : 0) + 'px;',
          '  --tune-tile-media-bottom: ' + (ctrlTileMediaBottom ? ctrlTileMediaBottom.value : 0) + 'px;',
          '  --tune-tile-scale: ' + (ctrlTileFontScale ? ctrlTileFontScale.value : 1) + ';',
          '}'
        ].join('\\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(snippet).catch(function () {});
        }
        if (feedbackBadge) {
          feedbackBadge.classList.remove('hidden');
          setTimeout(function () { feedbackBadge.classList.add('hidden'); }, 2200);
        }
      });
    }


    try {
      const savedRaw = localStorage.getItem(TUNE_STORAGE_KEY);
      if (savedRaw) applyTuneState(JSON.parse(savedRaw));
    } catch (e) {}

    if (exportJsonBtn) {
      exportJsonBtn.addEventListener('click', function () {
        const blob = new Blob([JSON.stringify(collectTuneState(), null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'wasteland-layout-metadata.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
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
