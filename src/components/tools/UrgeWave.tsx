'use client';

import { useEffect, useRef, useState } from 'react';
import type { FeelingLang } from '@/lib/feelingPages';
import type { Lang } from '@/lib/i18n';
import type { ToolSource } from '@/services/analyticsService';
import { analyticsService } from '@/services/analyticsService';
import {
  chipClass,
  panelClass,
  primaryClass,
  quietClass,
  secondaryClass,
} from './toolStyles';

/**
 * Urge surfing: an urge is a wave that rises, peaks and falls within
 * minutes when nothing feeds it. Rate it, ride it for two and a half
 * minutes with slow breathing and a wave drawn rising and falling, then
 * rate it again. Nothing picked here is saved or sent; the site counts only
 * that a wave was started and ridden out.
 */

const RIDE_SECONDS = 150;

interface Words {
  title: string;
  where: string;
  places: string[];
  strong: string;
  ride: string;
  cues: string[];
  breatheIn: string;
  breatheOut: string;
  passed: string;
  stop: string;
  now: string;
  fell: (before: number, after: number) => string;
  same: string;
  swaps: string;
  done: string;
  close: string;
  secondsLeft: (s: number) => string;
}

const WORDS: Record<Lang, Words> = {
  fr: {
    title: 'Surfer sur la vague',
    where: 'Où sens-tu l’envie ?',
    places: [
      'La poitrine',
      'Le ventre',
      'Les mains',
      'La tête',
      'Tout le corps',
      'Difficile à dire',
    ],
    strong: 'À quel point est-elle forte en ce moment ?',
    ride: 'Commencer',
    cues: [
      'Inspire lentement, et expire plus longtemps.',
      'Observe l’envie. Où est-elle ? Quelle taille a-t-elle ? Regarde-la, simplement.',
      'C’est peut-être maintenant qu’elle est la plus forte. Laisse-la là et continue de respirer.',
      'Sens-la qui commence à baisser, petit à petit.',
      'Sens tes pieds sur le sol. Tu as tenu jusqu’au bout de la vague.',
    ],
    breatheIn: 'Inspire',
    breatheOut: 'Expire',
    passed: 'Elle est passée',
    stop: 'Arrêter',
    now: 'Et maintenant, à quel point est-elle forte ?',
    fell: (before, after) =>
      `De ${before} à ${after}. La vague retombe, et tu as tenu bon.`,
    same: 'Toujours forte ? Change de pièce et fais tout de suite une chose de ta liste.',
    swaps: 'Fais une de ces choses maintenant',
    done: 'Terminé',
    close: 'Fermer',
    secondsLeft: (s) => `Encore ${s} secondes`,
  },
  de: {
    title: 'Die Welle reiten',
    where: 'Wo spürst du den Drang?',
    places: [
      'Brust',
      'Bauch',
      'Hände',
      'Kopf',
      'Ganzer Körper',
      'Schwer zu sagen',
    ],
    strong: 'Wie stark ist er gerade?',
    ride: 'Los geht’s',
    cues: [
      'Atme langsam ein, und atme länger aus.',
      'Bemerk den Drang. Wo sitzt er? Wie groß ist er? Schau ihm einfach zu.',
      'Vielleicht ist er jetzt am stärksten. Lass ihn da sein und atme weiter.',
      'Spür, wie er nach und nach nachlässt.',
      'Spür deine Füße auf dem Boden. Du hast die Welle durchgestanden.',
    ],
    breatheIn: 'Ein',
    breatheOut: 'Aus',
    passed: 'Er ist vorbei',
    stop: 'Beenden',
    now: 'Wie stark ist er jetzt?',
    fell: (before, after) =>
      `Von ${before} auf ${after}. So ebbt die Welle ab, und du hast sie durchgestanden.`,
    same: 'Immer noch stark? Geh in einen anderen Raum und mach sofort eine Sache von deiner Liste.',
    swaps: 'Mach als Nächstes eins davon',
    done: 'Fertig',
    close: 'Schließen',
    secondsLeft: (s) => `Noch ${s} Sekunden`,
  },
  es: {
    title: 'Surfea la ola',
    where: '¿Dónde sientes las ganas?',
    places: [
      'Pecho',
      'Estómago',
      'Manos',
      'Cabeza',
      'Todo el cuerpo',
      'No sabría decir',
    ],
    strong: '¿Con qué fuerza las sientes ahora mismo?',
    ride: 'Empezar a surfear la ola',
    cues: [
      'Inhala despacio y exhala todavía más despacio.',
      'Nota las ganas. ¿Dónde están? ¿Qué tan grandes son? Solo obsérvalas.',
      'Puede que ahora se sientan más fuertes. Déjalas estar ahí y sigue respirando.',
      'Siente cómo empiezan a bajar, poco a poco.',
      'Nota tus pies en el piso. Aguantaste hasta que pasó.',
    ],
    breatheIn: 'Inhala',
    breatheOut: 'Exhala',
    passed: 'Ya pasó',
    stop: 'Parar',
    now: '¿Y ahora, con qué fuerza las sientes?',
    fell: (before, after) =>
      `De ${before} a ${after}. Así baja la ola, y tú la surfeaste.`,
    same: '¿Siguen fuertes? Cambia de cuarto y haz ahora mismo una cosa de tu lista.',
    swaps: 'Haz una de estas ahora',
    done: 'Listo',
    close: 'Cerrar',
    secondsLeft: (s) => `Quedan ${s} segundos`,
  },
  ko: {
    title: '충동의 파도 타기',
    where: '충동이 어디에서 느껴지나요?',
    places: ['가슴', '배', '손', '머리', '온몸', '잘 모르겠어요'],
    strong: '지금 얼마나 강한가요?',
    ride: '파도 타기 시작',
    cues: [
      '천천히 들이마시고, 더 길게 내쉬어요.',
      '충동을 알아차려 보세요. 어디에 있나요? 얼마나 큰가요? 그냥 지켜보기만 해요.',
      '지금이 가장 강할 수 있어요. 그대로 두고 계속 숨을 쉬어요.',
      '조금씩 잦아드는 걸 느껴 보세요.',
      '바닥에 닿은 발을 느껴 보세요. 파도를 끝까지 탔어요.',
    ],
    breatheIn: '들이마셔요',
    breatheOut: '내쉬어요',
    passed: '지나갔어요',
    stop: '그만하기',
    now: '지금은 얼마나 강한가요?',
    fell: (before, after) =>
      `처음엔 ${before}, 지금은 ${after}. 파도가 잦아들었고, 끝까지 잘 탔어요.`,
    same: '아직 강한가요? 다른 방으로 옮기고, 목록에 있는 일 하나를 지금 바로 해 보세요.',
    swaps: '이어서 이 중 하나를 해 보세요',
    done: '완료',
    close: '닫기',
    secondsLeft: (s) => `${s}초 남았어요`,
  },
  en: {
    title: 'Ride the wave',
    where: 'Where do you feel the urge?',
    places: ['Chest', 'Stomach', 'Hands', 'Head', 'Whole body', 'Hard to say'],
    strong: 'How strong is it right now?',
    ride: 'Start riding it',
    cues: [
      'Breathe in slowly, and breathe out longer.',
      'Notice the urge. Where is it? How big is it? Just watch it.',
      'It may feel strongest now. Let it be there and keep breathing.',
      'Feel it start to ease, little by little.',
      'Notice your feet on the floor. You rode it out.',
    ],
    breatheIn: 'In',
    breatheOut: 'Out',
    passed: 'It has passed',
    stop: 'Stop',
    now: 'How strong is it now?',
    fell: (before, after) =>
      `From ${before} to ${after}. That's the wave falling, and you rode it.`,
    same: 'Still strong? Change rooms and do one thing from your list right now.',
    swaps: 'Do one of these next',
    done: 'Done',
    close: 'Close',
    secondsLeft: (s) => `${s} seconds left`,
  },
  tl: {
    title: 'Sakyan ang alon',
    where: 'Saan mo nararamdaman ang urge?',
    places: [
      'Dibdib',
      'Tiyan',
      'Kamay',
      'Ulo',
      'Buong katawan',
      'Hindi ko alam',
    ],
    strong: 'Gaano kalakas ito ngayon?',
    ride: 'Simulan',
    cues: [
      'Huminga nang dahan-dahan, at mas matagal ang buga.',
      'Pansinin ang urge. Nasaan ito? Gaano kalaki? Panoorin lang.',
      'Baka ito na ang pinakamalakas. Hayaan lang at patuloy na huminga.',
      'Ramdamin na humihina na ito, unti-unti.',
      'Ramdamin ang paa mo sa sahig. Nalampasan mo ito.',
    ],
    breatheIn: 'Hinga',
    breatheOut: 'Buga',
    passed: 'Lumipas na',
    stop: 'Itigil',
    now: 'Gaano kalakas ito ngayon?',
    fell: (before, after) =>
      `Mula ${before} naging ${after}. Iyan ang alon na bumababa, at nalampasan mo.`,
    same: 'Malakas pa rin? Lumipat ng kwarto at gawin ang isa sa listahan mo ngayon.',
    swaps: 'Gawin ang isa sa mga ito',
    done: 'Tapos',
    close: 'Isara',
    secondsLeft: (s) => `${s} segundo pa`,
  },
};

const FALLBACK_SWAPS: Record<Lang, string[]> = {
  fr: [
    'Aller marcher',
    'Me passer de l’eau froide sur le visage',
    'Écrire à quelqu’un',
    'Quitter la pièce',
  ],
  de: [
    'Spazieren gehen',
    'Mir kaltes Wasser ins Gesicht spritzen',
    'Jemandem schreiben',
    'Den Raum verlassen',
  ],
  es: [
    'Salir a caminar',
    'Echarme agua fría en la cara',
    'Escribirle a alguien',
    'Salir del cuarto',
  ],
  ko: [
    '산책하기',
    '찬물로 세수하기',
    '누군가에게 메시지 보내기',
    '방에서 나가기',
  ],
  en: [
    'Go for a walk',
    'Splash cold water on my face',
    'Message someone',
    'Leave the room',
  ],
  tl: [
    'Maglakad-lakad',
    'Maghilamos ng malamig na tubig',
    'Mag-message sa isang tao',
    'Lumabas ng kwarto',
  ],
};

const usesReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The wave's height at a moment of the ride: rises, peaks, falls. */
const swell = (t: number) => Math.sin(Math.min(1, Math.max(0, t)) * Math.PI);

function WaveDrawing({ t, still }: { t: number; still: boolean }) {
  const width = 300;
  const height = 120;
  // The whole ride drawn as one swell, with the rider where they are now.
  const points = Array.from({ length: 61 }, (_, i) => {
    const x = (i / 60) * width;
    const y = height - 18 - swell(i / 60) * 70 - Math.sin(i / 3) * 3;
    return [x, y] as const;
  });
  const line = points.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  const riderX = Math.min(1, Math.max(0, t)) * width;
  const riderY = height - 18 - swell(t) * 70 - Math.sin((t * 60) / 3) * 3;
  return (
    <svg
      viewBox={`-10 -6 ${width + 20} ${height + 6}`}
      className="mt-4 w-full"
      role="img"
      aria-hidden
    >
      <path d={`${line} L${width} ${height} L0 ${height} Z`} fill="#DFE7CF" />
      <path d={line} fill="none" stroke="#91AFAA" strokeWidth="3" />
      <circle
        cx={riderX}
        cy={riderY - 7}
        r="7"
        fill="#6E5F47"
        className={
          still ? undefined : 'transition-all duration-1000 ease-linear'
        }
      />
    </svg>
  );
}

export function UrgeWave({
  lang,
  source,
  onClose,
  onFinish,
  doneNote,
  swaps,
}: {
  lang: FeelingLang;
  source: ToolSource;
  onClose: () => void;
  onFinish?: () => void;
  doneNote?: string;
  /** Their own swap list, from the path's picks. */
  swaps?: string[];
}) {
  const w = WORDS[lang];
  const [stage, setStage] = useState<'notice' | 'ride' | 'after' | 'done'>(
    'notice'
  );
  const [place, setPlace] = useState<number>();
  const [before, setBefore] = useState<number>();
  const [after, setAfter] = useState<number>();
  const [elapsed, setElapsed] = useState(0);
  const [still] = useState(usesReducedMotion);
  const finished = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panelRef.current?.focus();
  }, [stage]);

  useEffect(() => {
    if (stage !== 'ride') return;
    const started = Date.now() - elapsed * 1000;
    const timer = window.setInterval(() => {
      const seconds = Math.floor((Date.now() - started) / 1000);
      setElapsed(Math.min(RIDE_SECONDS, seconds));
      if (seconds >= RIDE_SECONDS) setStage('after');
    }, 1000);
    return () => window.clearInterval(timer);
    // The ride keeps its own clock once started.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    analyticsService.recordClick(`tool_urge_done_${source}`);
    onFinish?.();
  };

  const t = elapsed / RIDE_SECONDS;
  const cue =
    w.cues[Math.min(w.cues.length - 1, Math.floor(t * w.cues.length))];
  // Breathe in for 4 seconds, out for 6.
  const breathingIn = elapsed % 10 < 4;
  const list = swaps?.length ? swaps : FALLBACK_SWAPS[lang];

  return (
    <div ref={panelRef} tabIndex={-1} className={panelClass}>
      <h3 className="font-poppins text-lg font-semibold">{w.title}</h3>

      {stage === 'notice' && (
        <>
          <p className="mt-3 font-medium">{w.where}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {w.places.map((label, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={place === index}
                onClick={() => setPlace(index)}
                className={chipClass}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="mt-5 font-medium">{w.strong}</p>
          <Scale label={w.strong} value={before} onPick={setBefore} />
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              className={primaryClass}
              disabled={before === undefined}
              onClick={() => {
                analyticsService.recordClick(`tool_urge_start_${source}`);
                setStage('ride');
              }}
            >
              {w.ride}
            </button>
            <button type="button" className={quietClass} onClick={onClose}>
              {w.close}
            </button>
          </div>
        </>
      )}

      {stage === 'ride' && (
        <>
          <WaveDrawing t={t} still={still} />
          <p className="mt-4 min-h-12 text-lg leading-snug" aria-live="polite">
            {cue}
          </p>
          <div className="mt-3 flex items-center gap-4">
            <span
              aria-hidden
              className={`block h-10 w-10 rounded-full bg-[#AEC488] ${
                still
                  ? ''
                  : `transition-transform ease-in-out ${
                      breathingIn
                        ? 'scale-125 duration-[4000ms]'
                        : 'scale-75 duration-[6000ms]'
                    }`
              }`}
            />
            <span className="font-poppins font-semibold">
              {breathingIn ? w.breatheIn : w.breatheOut}
            </span>
            <span className="ml-auto text-sm tabular-nums text-[#8A7D68]">
              {w.secondsLeft(RIDE_SECONDS - elapsed)}
            </span>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              className={secondaryClass}
              onClick={() => setStage('after')}
            >
              {w.passed}
            </button>
            <button type="button" className={quietClass} onClick={onClose}>
              {w.stop}
            </button>
          </div>
        </>
      )}

      {stage === 'after' && (
        <>
          <p className="mt-3 font-medium">{w.now}</p>
          <Scale
            label={w.now}
            value={after}
            onPick={(value) => {
              setAfter(value);
              setStage('done');
              finish();
            }}
          />
        </>
      )}

      {stage === 'done' && before !== undefined && after !== undefined && (
        <>
          <p className="mt-3 text-lg leading-snug" aria-live="polite">
            {after < before ? w.fell(before, after) : w.same}
          </p>
          {doneNote && <p className="mt-2 font-medium">{doneNote}</p>}
          <p className="mt-5 font-medium">{w.swaps}</p>
          <ul className="mt-2 list-disc space-y-1 pl-6 marker:text-[#AEC488]">
            {list.map((swap) => (
              <li key={swap}>{swap}</li>
            ))}
          </ul>
          <button
            type="button"
            className={`mt-5 ${primaryClass}`}
            onClick={onClose}
          >
            {w.done}
          </button>
        </>
      )}
    </div>
  );
}

function Scale({
  label,
  value,
  onPick,
}: {
  label: string;
  value?: number;
  onPick: (value: number) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="mt-2 grid grid-cols-5 gap-2 sm:grid-cols-10"
    >
      {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          aria-pressed={value === n}
          onClick={() => onPick(n)}
          className={`${chipClass} justify-center px-0 tabular-nums`}
        >
          {n}
        </button>
      ))}
    </div>
  );
}
