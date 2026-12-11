(function () {
  function initTunePanel() {
    const drawer = document.getElementById('tuneDrawer');
    const openBtn = document.getElementById('toggleTunePanelBtn');
    if (!drawer || !openBtn) return;

    const closeBtn = document.getElementById('closeTunePanelBtn');
    const resetBtn = document.getElementById('resetTuneBtn');
    const copyBtn = document.getElementById('copyTuneCssBtn');
    const feedbackBadge = document.getElementById('copyFeedbackBadge');
    const root = document.documentElement;

    const ctrlBreakpoint = document.getElementById('ctrlLayoutBreakpoint');
    const ctrlGhostFrame = document.getElementById('ctrlGhostFrame');
    const ctrlPanelBgFile = document.getElementById('ctrlPanelBgFile');
    const clearPanelBgBtn = document.getElementById('clearPanelBgBtn');
    const ctrlPanelBgOpacity = document.getElementById('ctrlPanelBgOpacity');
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

    let vpMode = 'auto';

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

    function applyValues() {
      const bpVal = ctrlBreakpoint ? Number(ctrlBreakpoint.value) : 760;
      const ghostFrame = Boolean(ctrlGhostFrame && ctrlGhostFrame.checked);
      const panelBgOpacityVal = ctrlPanelBgOpacity ? Number(ctrlPanelBgOpacity.value) : 0.28;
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
      root.style.setProperty('--panel-bg-opacity', String(panelBgOpacityVal));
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

      if (window.VaultCore && typeof window.VaultCore.syncResponsiveLogos === 'function') {
        window.VaultCore.syncResponsiveLogos('');
      }
      if (typeof window.renderEntryMainTiles === 'function') {
        window.renderEntryMainTiles();
      }

      setText('valLayoutBreakpoint', String(bpVal));
      setText('valPanelBgOpacity', panelBgOpacityVal.toFixed(2));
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
    }

    if (ctrlPanelBgFile) {
      ctrlPanelBgFile.addEventListener('change', function (ev) {
        const file = ev && ev.target && ev.target.files && ev.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (loadEv) {
          const dataUrl = loadEv && loadEv.target && loadEv.target.result;
          if (typeof dataUrl === 'string') {
            root.style.setProperty('--panel-bg-image', "url('" + dataUrl + "')");
          }
        };
        reader.readAsDataURL(file);
      });
    }

    if (clearPanelBgBtn) {
      clearPanelBgBtn.addEventListener('click', function () {
        root.style.setProperty('--panel-bg-image', 'none');
        if (ctrlPanelBgFile) ctrlPanelBgFile.value = '';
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
      ctrlBreakpoint, ctrlGhostFrame, ctrlPanelBgOpacity, ctrlTileLabelPos,
      ctrlTileMediaTop, ctrlTileMediaBottom, ctrlBandGap, ctrlFrameGap,
      ctrlSsize, ctrlBandRatio, ctrlTitleOffset, ctrlBandFont, ctrlBandFontSize,
      ctrlTilePad, ctrlTileFont, ctrlTileFontScale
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
        if (ctrlBreakpoint) ctrlBreakpoint.value = '760';
        if (ctrlGhostFrame) ctrlGhostFrame.checked = false;
        if (ctrlPanelBgOpacity) ctrlPanelBgOpacity.value = '0.28';
        root.style.setProperty('--panel-bg-image', 'none');
        if (ctrlPanelBgFile) ctrlPanelBgFile.value = '';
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
        applyValues();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const snippet = [
          ':root {',
          '  --layout-breakpoint: ' + (ctrlBreakpoint ? ctrlBreakpoint.value : 760) + 'px;',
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

    applyValues();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTunePanel);
  } else {
    initTunePanel();
  }
})();
