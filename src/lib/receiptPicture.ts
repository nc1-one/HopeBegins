/** Wide enough to read the small print on a receipt. */
const LONGEST_SIDE = 1600;
/** Servers often refuse uploads over 1 MB. */
const LARGEST = 900_000;

const asJpeg = (canvas: HTMLCanvasElement, quality: number) =>
  new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('picture'))),
      'image/jpeg',
      quality
    )
  );

/**
 * A chosen picture as a small JPEG, so it sends fast on a weak signal.
 * Drawing it again also leaves out where and when a photo was taken. Throws
 * when the file doesn't open as a picture.
 */
export async function smallPicture(file: File): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const picture = new Image();
    picture.src = url;
    await picture.decode();
    const { naturalWidth: width, naturalHeight: height } = picture;
    const scale = Math.min(1, LONGEST_SIDE / Math.max(width, height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const pen = canvas.getContext('2d');
    if (!pen) throw new Error('picture');
    pen.fillStyle = '#fff';
    pen.fillRect(0, 0, canvas.width, canvas.height);
    pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
    const sharp = await asJpeg(canvas, 0.85);
    return sharp.size <= LARGEST ? sharp : await asJpeg(canvas, 0.6);
  } finally {
    URL.revokeObjectURL(url);
  }
}
