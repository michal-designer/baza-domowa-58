(function () {
  const drawer = document.getElementById('tuneDrawer');
  const openBtn = document.getElementById('toggleTunePanelBtn');
  const closeBtn = document.getElementById('closeTunePanelBtn');
  const resetBtn = document.getElementById('resetTuneBtn');
  const copyBtn = document.getElementById('copyTuneCssBtn');
  if (!drawer || !openBtn) return;

  const root = document.documentElement;
  const ctrlA = document.getElementById('ctrlA');
  const ctrlSmax = document.getElementById('ctrlSmax');
  const ctrlBandRatio = document.getElementById('ctrlBandRatio');
  const ctrlTitleOffset = document.getElementById('ctrlTitleOffset');
  const ctrlTilePad = document.getElementById('ctrlTilePad');
  const ctrlTileFont = document.getElementById('ctrlTileFont');
  const ctrlTileFontScale = document.getElementById('ctrlTileFontScale');

  function syncLabels() {
    document.getElementById('valA').textContent = ctrlA.value;
    document.getElementById('valSmax').textContent = ctrlSmax.value;
    document.getElementById('valBandRatio').textContent = ctrlBandRatio.value;
    document.getElementById('valTitleOffset').textContent = ctrlTitleOffset.value;
    document.getElementById('valTilePad').textContent = ctrlTilePad.value;
    document.getElementById('valTileFontScale').textContent = Number(ctrlTileFontScale.value).toFixed(2);
  }

  function applyValues() {
    const aPx = `${ctrlA.value}px`;
    const smaxPx = `${ctrlSmax.value}px`;
    const ratio = Number(ctrlBandRatio.value);
    const offsetPx = `${ctrlTitleOffset.value}px`;
    const tilePadPx = `${ctrlTilePad.value}px`;
    const scale = Number(ctrlTileFontScale.value);

    root.style.setProperty('--A', aPx);
    root.style.setProperty('--S-max', smaxPx);
    root.style.setProperty('--H-dol', `calc(${ratio} * var(--B))`);
    root.style.setProperty('--title-offset-y', offsetPx);
    root.style.setProperty('--tile-pad', tilePadPx);
    root.style.setProperty('--tile-label-font', ctrlTileFont.value);
    root.style.setProperty('--tile-label-scale', String(scale));
    syncLabels();
  }

  openBtn.addEventListener('click', () => drawer.classList.toggle('hidden'));
  closeBtn?.addEventListener('click', () => drawer.classList.add('hidden'));

  drawer.querySelectorAll('[data-vp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      drawer.querySelectorAll('[data-vp]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      document.body.classList.toggle('preview-mobile', btn.dataset.vp === 'mobile');
    });
  });

  [ctrlA, ctrlSmax, ctrlBandRatio, ctrlTitleOffset, ctrlTilePad, ctrlTileFont, ctrlTileFontScale]
    .filter(Boolean)
    .forEach((el) => el.addEventListener('input', applyValues));

  resetBtn?.addEventListener('click', () => {
    ctrlA.value = '14';
    ctrlSmax.value = '112';
    ctrlBandRatio.value = '0.5';
    ctrlTitleOffset.value = '0';
    ctrlTilePad.value = '8';
    ctrlTileFontScale.value = '1';
    document.body.classList.remove('preview-mobile');
    drawer.querySelectorAll('[data-vp]').forEach((b) => b.classList.toggle('is-active', b.dataset.vp === 'desktop'));
    applyValues();
  });

  copyBtn?.addEventListener('click', () => {
    const snippet = [
      ':root {',
      `  --A: ${ctrlA.value}px;`,
      `  --S-max: ${ctrlSmax.value}px;`,
      `  --H-dol: calc(${ctrlBandRatio.value} * var(--B));`,
      `  --title-offset-y: ${ctrlTitleOffset.value}px;`,
      `  --tile-pad: ${ctrlTilePad.value}px;`,
      `  --tile-label-scale: ${ctrlTileFontScale.value};`,
      '}'
    ].join('\n');
    navigator.clipboard?.writeText(snippet).catch(() => {});
  });

  applyValues();
})();