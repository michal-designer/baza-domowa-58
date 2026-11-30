async function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Nie udało się odczytać obrazu.'));
      img.src = String(reader.result || '');
    };
    reader.onerror = () => reject(new Error('Nie udało się wczytać pliku.'));
    reader.readAsDataURL(file);
  });
}

/**
 * Uniwersalne skalowanie i kompresja obrazu po stronie przeglądarki.
 * Nadaje się zarówno do avatarów (np. maxWidth: 256, maxHeight: 256, squareCrop: true),
 * jak i później do zdjęć potraw (np. maxWidth: 1024, maxHeight: 1024, squareCrop: false).
 */
async function prepareImageForStorage(file, options = {}) {
  const {
    maxWidth = 512,
    maxHeight = 512,
    quality = 0.82,
    mimeType = 'image/jpeg',
    squareCrop = false
  } = options;

  if (!file || !file.type || !file.type.startsWith('image/')) {
    throw new Error('Wybierz poprawny plik graficzny (JPG, PNG lub WEBP).');
  }

  const img = await loadImageFromFile(file);
  const srcW = img.naturalWidth || img.width;
  const srcH = img.naturalHeight || img.height;

  if (!srcW || !srcH) {
    throw new Error('Obraz ma niepoprawne wymiary.');
  }

  let sx = 0;
  let sy = 0;
  let sw = srcW;
  let sh = srcH;
  let targetW = srcW;
  let targetH = srcH;

  if (squareCrop) {
    const side = Math.min(srcW, srcH);
    sx = Math.floor((srcW - side) / 2);
    sy = Math.floor((srcH - side) / 2);
    sw = side;
    sh = side;
    targetW = Math.min(side, maxWidth);
    targetH = Math.min(side, maxHeight);
  } else {
    const ratio = Math.min(maxWidth / srcW, maxHeight / srcH, 1);
    targetW = Math.max(1, Math.round(srcW * ratio));
    targetH = Math.max(1, Math.round(srcH * ratio));
  }

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Brak obsługi płótna graficznego w przeglądarce.');
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);

  const outputMime = mimeType === 'image/png' ? 'image/png' : 'image/jpeg';
  const dataUrl =
    outputMime === 'image/png'
      ? canvas.toDataURL('image/png')
      : canvas.toDataURL('image/jpeg', quality);

  return {
    dataUrl,
    width: targetW,
    height: targetH,
    sizeKb: Math.round((dataUrl.length * 3) / 4 / 1024)
  };
}

window.MediaHelper = {
  prepareImageForStorage
};
