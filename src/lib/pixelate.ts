export function pixelate(
  source: HTMLImageElement,
  canvas: HTMLCanvasElement,
  pixelSize: number
) {
  const ctx = canvas.getContext("2d");

  if (!ctx) return;

  const width = source.naturalWidth;
  const height = source.naturalHeight;

  canvas.width = width;
  canvas.height = height;

  const tempCanvas = document.createElement("canvas");
  const tempCtx = tempCanvas.getContext("2d");

  if (!tempCtx) return;

  const scale = Math.max(1, pixelSize);

  tempCanvas.width = Math.ceil(width / scale);
  tempCanvas.height = Math.ceil(height / scale);

  tempCtx.imageSmoothingEnabled = true;

  tempCtx.drawImage(
    source,
    0,
    0,
    tempCanvas.width,
    tempCanvas.height
  );

  ctx.imageSmoothingEnabled = false;

  ctx.clearRect(0, 0, width, height);

  ctx.drawImage(
    tempCanvas,
    0,
    0,
    tempCanvas.width,
    tempCanvas.height,
    0,
    0,
    width,
    height
  );
}