import { cover, finish, start } from '../2027/cardImages';

const WIDTH = 1080;
const SIDE = 84;

/**
 * The sunrise with their one good thing for January under it, sized for a
 * lock screen. Drawn on the phone; nothing is uploaded.
 */
export async function drawGoodThing(
  text: string,
  src: string,
  height: number
): Promise<Blob | null> {
  const kit = await start(height);
  if (!kit) return null;
  const { canvas, ctx, font } = kit;

  const wrap = (size: number) => {
    font(800, size);
    const lines: string[] = [];
    for (const word of text.split(' ')) {
      const longer = [lines.at(-1), word].filter(Boolean).join(' ');
      if (lines.length && ctx.measureText(longer).width <= WIDTH - SIDE * 2)
        lines[lines.length - 1] = longer;
      else lines.push(word);
    }
    return lines;
  };
  const size = 112;
  const lines = wrap(size);
  // Room at the bottom for the phone's own torch and camera buttons.
  const top = Math.round(height - (190 + lines.length * size * 1.08 + 270));

  await cover(ctx, src, [30, 50], [0, 0, WIDTH, top]);
  ctx.fillStyle = '#5c4f3b';
  ctx.fillRect(0, top, WIDTH, height - top);

  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#dfe7cf';
  font(700, 46);
  ctx.fillText('January 2027', SIDE, top + 112);
  ctx.fillStyle = '#fff';
  font(800, size);
  ctx.letterSpacing = '-0.03em';
  lines.forEach((line, i) =>
    ctx.fillText(line, SIDE, top + 236 + i * size * 1.08)
  );
  ctx.letterSpacing = '0px';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#dfe7cf';
  font(600, 26);
  ctx.fillText('hopebegins.today/hopeful2027', WIDTH / 2, height - 76);
  return finish(canvas);
}
