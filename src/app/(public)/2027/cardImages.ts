/*
 * Draws the two pictures people take from /2027, in their own browser: the
 * "2027 is the year I …" calendar to share, and January 2027 with what
 * they'll do, sized for their lock screen. Nothing is uploaded.
 */

const WIDTH = 1080;
const TEXT = '#4f4433';
// The marker, the green for words, and the strip the pages hang from.
const INK = '#7d9b4e';
const LEAF = '#5f7a3a';
const STRIP = '#5c4f3b';
const RULE = '#dfe7cf';
const WALL = '#aec488';
const SIDE = 84;

/** Phone screens are taller than stories, so the wallpaper fits theirs. */
export function screenHeight() {
  const { width, height } = window.screen;
  const ratio = height / width;
  return Math.round(
    WIDTH * (ratio > 1.6 ? Math.min(Math.max(ratio, 1.78), 2.23) : 2.17)
  );
}

function family(variable: string, fallback: string) {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(variable)
    .trim();
  return value || fallback;
}

export async function start(height: number) {
  const poppins = family('--font-poppins', 'Arial, sans-serif');
  await Promise.all(
    [600, 700, 800, 900].map((weight) =>
      document.fonts.load(`${weight} 40px ${poppins}`)
    )
  ).catch(() => {});
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const font = (weight: number, size: number) => {
    ctx.font = `${weight} ${size}px ${poppins}`;
  };
  /** Sets the biggest size, up to `size`, that keeps `text` on one line. */
  const fit = (text: string, weight: number, size: number, width: number) => {
    let s = size;
    font(weight, s);
    while (s > 24 && ctx.measureText(text).width > width)
      font(weight, (s -= 2));
    return s;
  };
  return { canvas, ctx, font, fit };
}

export const finish = (canvas: HTMLCanvasElement) =>
  new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/jpeg', 0.93)
  );

/** A hand-drawn line, so the marker looks the same as on the page. */
function marker(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  thickness = 9
) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = thickness;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 16, y + 7);
  ctx.bezierCurveTo(
    x + width * 0.3,
    y - 12,
    x + width * 0.6,
    y + 14,
    x + width + 18,
    y - 7
  );
  ctx.stroke();
}

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });

/** Fills a box with a photo, keeping the part at `at` (percent) in view. */
export async function cover(
  ctx: CanvasRenderingContext2D,
  src: string,
  at: [number, number],
  [x, y, width, height]: [number, number, number, number]
) {
  ctx.fillStyle = RULE;
  ctx.fillRect(x, y, width, height);
  const image = await load(src).catch(() => null);
  if (!image) return;
  const scale = Math.max(width / image.width, height / image.height);
  const w = image.width * scale;
  const h = image.height * scale;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.clip();
  ctx.drawImage(
    image,
    x - ((w - width) * at[0]) / 100,
    y - ((h - height) * at[1]) / 100,
    w,
    h
  );
  ctx.restore();
}

/** Their own photo, made small enough to keep on the phone. */
export async function shrinkPhoto(file: File) {
  const url = URL.createObjectURL(file);
  try {
    const image = await load(url);
    const scale = Math.min(1, 1200 / Math.max(image.width, image.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);
    const ctx = canvas.getContext('2d');
    if (!ctx || !canvas.width || !canvas.height) return null;
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.82);
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export interface JanuaryPicture {
  src: string;
  at: [number, number];
  /** Finishes "The year I …". */
  year: string;
  doing: string[];
  height: number;
  /** The day to circle: the day they start. */
  startDay: number;
}

/** January 2027 with the days, and what they'll do under it. */
export async function drawJanuary({
  src,
  at,
  year,
  doing,
  height,
  startDay,
}: JanuaryPicture) {
  const kit = await start(height);
  if (!kit) return null;
  const { canvas, ctx, font, fit } = kit;

  // Short phones get tighter rows, so the clock still sits on the photo.
  const row = height < 2100 ? 70 : 80;
  const line = 70;
  // Room at the bottom for the phone's own torch and camera buttons.
  const below = 174 + row * 6 + 24 + 98 + line * doing.length + 200;
  const top = height - below;

  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, WIDTH, height);
  await cover(ctx, src, at, [0, 0, WIDTH, top]);
  ctx.fillStyle = STRIP;
  ctx.fillRect(0, top, WIDTH, 12);

  ctx.textBaseline = 'alphabetic';
  let y = top + 108;
  font(800, 68);
  ctx.fillStyle = TEXT;
  ctx.fillText('January', SIDE, y);
  ctx.textAlign = 'right';
  ctx.fillStyle = LEAF;
  ctx.fillText('2027', WIDTH - SIDE, y);

  // Sunday first, with Sundays and New Year's Day in green.
  const cell = (WIDTH - SIDE * 2) / 7;
  ctx.textAlign = 'center';
  y += 66;
  font(600, 28);
  ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach((name, i) => {
    ctx.fillStyle = i === 0 ? LEAF : TEXT;
    ctx.fillText(name, SIDE + cell * (i + 0.5), y);
  });
  const FIRST = 5; // 1 January 2027 is a Friday.
  for (let day = 1; day <= 31; day += 1) {
    const index = FIRST + day - 1;
    const column = index % 7;
    const cx = SIDE + cell * (column + 0.5);
    const cy = y + row * (Math.floor(index / 7) + 1) - 12;
    font(800, 48);
    ctx.fillStyle = column === 0 || day === 1 ? LEAF : TEXT;
    ctx.fillText(String(day), cx, cy);
    if (day === startDay) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.ellipse(cx, cy - 18, 50, 38, -0.18, -0.5, Math.PI * 2 - 0.2);
      ctx.stroke();
    }
  }
  y += row * 6 + 24;

  ctx.textAlign = 'left';
  ctx.fillStyle = RULE;
  ctx.fillRect(SIDE, y, WIDTH - SIDE * 2, 3);
  fit(`The year I ${year}.`, 800, 58, WIDTH - SIDE * 2);
  ctx.fillStyle = TEXT;
  ctx.fillText(`The year I ${year}.`, SIDE, y + 76);
  y += 98;
  doing.forEach((text) => {
    fit(text, 600, 42, WIDTH - SIDE * 2);
    ctx.fillText(text, SIDE, y + 46);
    y += line;
  });

  font(600, 26);
  ctx.textAlign = 'center';
  ctx.fillText('hopebegins.today/2027', WIDTH / 2, height - 76);
  return finish(canvas);
}

export interface YearPicture {
  src: string;
  at: [number, number];
  /** What they crossed out. */
  leaving: string;
  /** Finishes "2027 is the year I …". */
  year: string;
}

/**
 * The calendar to post: story-sized, with everything inside the middle 4:5
 * so a feed that crops it still shows it all.
 */
export async function drawYear({ src, at, leaving, year }: YearPicture) {
  const height = 1920;
  const kit = await start(height);
  if (!kit) return null;
  const { canvas, ctx, font, fit } = kit;
  const left = 80;
  const w = WIDTH - left * 2;
  const top = 270;

  ctx.fillStyle = WALL;
  ctx.fillRect(0, 0, WIDTH, height);

  // One line if it's big enough on one, or two.
  const pad = 58;
  const words = `${year}.`.split(' ');
  const inside = w - pad * 2;
  font(900, 150);
  let lines = [words.join(' ')];
  if (words.length > 1 && ctx.measureText(lines[0]).width > inside * 1.1) {
    const cut = Math.ceil(words.length / 2);
    lines = [words.slice(0, cut).join(' '), words.slice(cut).join(' ')];
  }
  const size = Math.min(
    ...lines.map((text) => fit(text, 900, lines.length > 1 ? 136 : 168, inside))
  );
  const photoHeight = lines.length > 1 ? 570 : 670;
  const under = 250 + lines.length * size * 0.98 + 60;
  const pageHeight = 44 + photoHeight + under;

  // The pages behind, then the page.
  ctx.save();
  ctx.shadowColor = 'rgb(52 60 30 / 50%)';
  ctx.shadowBlur = 60;
  ctx.shadowOffsetY = 34;
  ctx.fillStyle = '#c5bfb5';
  ctx.fillRect(left + 10, top + 60, w - 20, pageHeight - 40);
  ctx.restore();
  ctx.fillStyle = '#f3f3ee';
  ctx.fillRect(left + 5, top + 60, w - 10, pageHeight - 50);
  ctx.fillStyle = '#fff';
  ctx.fillRect(left, top, w, pageHeight);
  ctx.fillStyle = STRIP;
  ctx.fillRect(left, top, w, 44);
  ctx.fillStyle = '#2f281f';
  ctx.beginPath();
  ctx.arc(WIDTH / 2, top + 22, 9, 0, Math.PI * 2);
  ctx.fill();
  await cover(ctx, src, at, [left, top + 44, w, photoHeight]);

  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = TEXT;
  let y = top + 44 + photoHeight + 86;
  fit(leaving, 600, 46, inside - 20);
  ctx.globalAlpha = 0.8;
  ctx.fillText(leaving, left + pad, y);
  ctx.globalAlpha = 1;
  marker(ctx, left + pad, y - 14, ctx.measureText(leaving).width);
  y += 96;
  ctx.fillStyle = TEXT;
  font(700, 58);
  ctx.fillText('2027 is the year I', left + pad, y);
  y += 24;
  font(900, size);
  ctx.letterSpacing = '-0.04em';
  lines.forEach((text) => {
    y += size * 0.98;
    ctx.fillText(text, left + pad, y - size * 0.12);
  });
  const last = ctx.measureText(lines[lines.length - 1]).width;
  ctx.letterSpacing = '0px';
  marker(ctx, left + pad, y + 22, last, 15);

  ctx.textAlign = 'center';
  ctx.fillStyle = TEXT;
  const end = top + pageHeight;
  font(800, 62);
  ctx.fillText('What’s yours?', WIDTH / 2, end + 104);
  font(600, 38);
  ctx.fillText('hopebegins.today/2027', WIDTH / 2, end + 162);
  return finish(canvas);
}
