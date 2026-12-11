(function () {
  function initTunePanel() {
    const drawer = document.getElementById('tuneDrawer');
    const openBtn = document.getElementById('toggleTunePanelBtn');
    if (!drawer || !openBtn) return;

    const closeBtn = document.getElementById('closeTunePanelBtn');
    const resetBtn = document.getElementById('resetTuneBtn');
    const copyBtn = document.getElementById('copyTuneCssBtn');
    const root = document.documentElement;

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

    function setText(id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    }

    function applyValues() {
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

      setText('valBandGap', String(bandGapVal));
      setText('valFrameGap', String(frameGapVal));
      setText('valSsize', String(sSizeVal));
      setText('valBandRatio', ratioVal.toFixed(2));
      setText('valTitleOffset', String(offsetVal));
      setText('valBandFontSize', String(bandFontSizeVal));
      setText('valTilePad', String(tilePadVal));
      setText('valTileFontScale', scaleVal.toFixed(2));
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
        drawer.querySelectorAll('[data-vp]').forEach(function (b) {
          b.classList.remove('is-active');
        });
        btn.classList.add('is-active');
        document.body.classList.toggle('preview-mobile', btn.dataset.vp === 'mobile');
      });
    });

    [
      ctrlBandGap, ctrlFrameGap, ctrlSsize, ctrlBandRatio, ctrlTitleOffset,
      ctrlBandFont, ctrlBandFontSize, ctrlTilePad, ctrlTileFont, ctrlTileFontScale
    ]
      .filter(Boolean)
      .forEach(function (el) {
        el.addEventListener('input', applyValues);
        el.addEventListener('change', applyValues);
      });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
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
          b.classList.toggle('is-active', b.dataset.vp === 'desktop');
        });
        applyValues();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const snippet = [
          ':root {',
          '  --tune-band-gap: ' + (ctrlBandGap ? ctrlBandGap.value : 14) + 'px;',
          '  --tune-frame-gap: ' + (ctrlFrameGap ? ctrlFrameGap.value : 14) + 'px;',
          '  --tune-s-size: ' + (ctrlSsize ? ctrlSsize.value : 112) + 'px;',
          '  --tune-band-ratio: ' + (ctrlBandRatio ? ctrlBandRatio.value : 1.0) + ';',
          '  --tune-title-offset-y: ' + (ctrlTitleOffset ? ctrlTitleOffset.value : 0) + 'px;',
          '  --tune-band-font-size: ' + (ctrlBandFontSize ? ctrlBandFontSize.value : 24) + 'px;',
          '  --tune-tile-pad: ' + (ctrlTilePad ? ctrlTilePad.value : 8) + 'px;',
          '  --tune-tile-scale: ' + (ctrlTileFontScale ? ctrlTileFontScale.value : 1) + ';',
          '}'
        ].join('\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(snippet).catch(function () {});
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
