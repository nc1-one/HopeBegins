'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, ImagePlus, Share2 } from 'lucide-react';
import { analyticsService } from '@/services/analyticsService';
import styles from './calendar.module.css';
import {
  drawJanuary,
  drawYear,
  screenHeight,
  shrinkPhoto,
  type JanuaryPicture,
  type YearPicture,
} from './cardImages';
import { Days } from './Days';
import { HelpNow } from './HelpNow';
import { LEAVING, ownLeaving, sitePhoto, type Photo } from './leaving';
import { Marker } from './Marker';
import { focusRing, headingClass, quietButton, sectionHeading } from './parts';
import { saveJanuary, saveOwnPhoto, useOwnPhoto, type January } from './saved';

const PLACES: { name: string; photo: Photo }[] = [
  { name: 'Sunrise on the lake', photo: sitePhoto('hope-sunrise', 40, 80) },
  { name: 'Misty hills', photo: sitePhoto('unsure-misty-hills') },
];
const PAGE_URL = 'https://hopebegins.today/2027';

/** Facebook, Messenger, Instagram and TikTok open links in their own browser, where saving a file does nothing. */
const isInApp = () =>
  /FBAN|FBAV|FB_IAB|Instagram|Messenger|musical_ly|TikTok|Line\//i.test(
    navigator.userAgent
  );
const isApple = () => /iPhone|iPad|iPod/.test(navigator.userAgent);

/** The day to circle: today during January 2027, or New Year's Day. */
const startDay = () => {
  const now = new Date();
  return now.getFullYear() === 2027 && now.getMonth() === 0 ? now.getDate() : 1;
};

interface Picture {
  blob: Blob;
  url: string;
}

/** Draws again when what's in the picture changes, so it's ready to share. */
function usePicture(
  details: string,
  src: string,
  draw: (details: string, src: string) => Promise<Blob | null>
) {
  const [picture, setPicture] = useState<Picture>();
  useEffect(() => {
    let isCurrent = true;
    let url = '';
    draw(details, src).then((blob) => {
      if (!blob || !isCurrent) return;
      url = URL.createObjectURL(blob);
      setPicture({ blob, url });
    });
    return () => {
      isCurrent = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [details, src, draw]);
  return picture;
}
const drawYearFrom = (details: string, src: string) =>
  drawYear({ ...(JSON.parse(details) as Omit<YearPicture, 'src'>), src });
const drawJanuaryFrom = (details: string, src: string) =>
  drawJanuary({
    ...(JSON.parse(details) as Omit<JanuaryPicture, 'src' | 'height'>),
    src,
    height: screenHeight(),
  });

/** Opens the phone's own share sheet. Closing it is fine too. */
const openSheet = (data: ShareData) => navigator.share(data).catch(() => {});

export function KeepIt({
  january,
  isBack,
  headingRef,
  onChange,
  onStartOver,
}: {
  january: January;
  /** They made it before and came back, so today's day comes first. */
  isBack: boolean;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onChange: () => void;
  onStartOver: () => void;
}) {
  const options = january.own ? [...LEAVING, ownLeaving(january.own)] : LEAVING;
  const leaving = january.leaving
    .map((id) => options.find((item) => item.id === id))
    .filter((item) => item !== undefined);
  const doing = leaving.map((item) => january.instead[item.id]);
  const main = leaving.find((item) => item.id === january.year) ?? leaving[0];

  const ownPhoto = useOwnPhoto();
  const [place, setPlace] = useState<Photo>();
  const [isOwn, setIsOwn] = useState(ownPhoto !== null);
  const own: Photo | undefined =
    ownPhoto && isOwn ? { src: ownPhoto, at: [50, 35] } : undefined;
  const yearPhoto = own ?? place ?? main.photo;
  // Nobody wants a stranger on their lock screen, so that one gets a view.
  const lockPhoto = own ?? place ?? PLACES[0].photo;

  const [message, setMessage] = useState('');
  const [fullScreen, setFullScreen] = useState<string>();

  const post = usePicture(
    JSON.stringify({ leaving: main.text, year: main.year, at: yearPhoto.at }),
    yearPhoto.src,
    drawYearFrom
  );
  const lock = usePicture(
    JSON.stringify({
      year: main.year,
      doing,
      startDay: startDay(),
      at: lockPhoto.at,
    }),
    lockPhoto.src,
    drawJanuaryFrom
  );

  const asFile = (picture: Picture, name: string) =>
    new File([picture.blob], name, { type: 'image/jpeg' });
  const canShare = (file: File) =>
    Boolean(navigator.canShare?.({ files: [file] }));

  const save = async (picture: Picture | undefined, name: string) => {
    if (!picture) return;
    analyticsService.recordClick('2027_saved');
    setMessage('');
    const file = asFile(picture, name);
    if (isInApp()) {
      setFullScreen(picture.url);
    } else if (isApple() && canShare(file)) {
      // On iPhone, "Save Image" in the share sheet puts it in Photos.
      await openSheet({ files: [file] });
    } else {
      const link = document.createElement('a');
      link.href = picture.url;
      link.download = name;
      link.click();
      setMessage('Saved. Look in your photos or downloads.');
    }
  };

  const share = async () => {
    if (!post) return;
    analyticsService.recordClick('2027_shared');
    setMessage('');
    const file = asFile(post, 'my-2027.jpg');
    const text = `2027 is the year I ${main.year}. What’s yours? ${PAGE_URL}`;
    if (canShare(file)) {
      // iPhone apps drop the picture when words come with it.
      await openSheet(isApple() ? { files: [file] } : { files: [file], text });
    } else if (typeof navigator.share === 'function') {
      await openSheet({ text });
    } else {
      try {
        await navigator.clipboard.writeText(text);
        setMessage('Copied. Paste it in a chat or post.');
      } catch {
        setMessage(`Copy this link: ${PAGE_URL}`);
      }
    }
  };

  const addPhoto = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const small = await shrinkPhoto(file);
    if (!small) {
      setMessage('That photo didn’t open. Try another one.');
      return;
    }
    setMessage('');
    saveOwnPhoto(small);
    setIsOwn(true);
  };

  const choose = (photo?: Photo) => {
    setIsOwn(false);
    setPlace(photo);
  };

  const days = (
    <Days
      days={january.days}
      doing={doing}
      onChange={(next) => saveJanuary({ ...january, days: next })}
    />
  );
  const YearHeading = isBack ? 'h2' : 'h1';

  return (
    <div className="mx-auto max-w-[27rem] text-[#4f4433] hb-step-in">
      {isBack && (
        <div className="mb-10">
          <h1 ref={headingRef} tabIndex={-1} className={headingClass}>
            Did you do it today?
          </h1>
          {days}
        </div>
      )}

      <div className={styles.board}>
        <div className={styles.strip} aria-hidden />
        <div className={styles.page}>
          <div
            {...(own
              ? { role: 'img', 'aria-label': 'Your photo' }
              : { 'aria-hidden': true })}
            className="aspect-[5/4] w-full bg-cover"
            style={{
              backgroundImage: `url(${yearPhoto.src})`,
              backgroundPosition: `${yearPhoto.at[0]}% ${yearPhoto.at[1]}%`,
            }}
          />
          <div className="px-5 pb-8 pt-5 font-poppins">
            <p className="font-semibold">
              <Marker on>{main.text}</Marker>
            </p>
            <YearHeading
              ref={isBack ? undefined : headingRef}
              tabIndex={-1}
              className="mt-2 font-bold focus:outline-none"
            >
              <span className="block text-xl">2027 is the year I</span>{' '}
              <span
                key={main.id}
                className="mt-1 block text-balance text-[3.25rem] font-black leading-[0.98] tracking-[-0.045em] hb-step-in"
              >
                <Marker on isUnderline seed={1}>
                  {main.year}.
                </Marker>
              </span>
            </YearHeading>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-[3fr_2fr] gap-3">
        <button
          type="button"
          onClick={share}
          className={`inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-[#5c4f3b] px-4 font-poppins text-lg font-bold text-white hover:bg-[#4f4433] ${focusRing}`}
        >
          <Share2 className="h-5 w-5" aria-hidden />
          Share it
        </button>
        <button
          type="button"
          onClick={() => save(post, 'my-2027.jpg')}
          className={`inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-white px-4 font-poppins text-lg font-bold hover:bg-[#eff3e7] ${focusRing}`}
        >
          <Download className="h-5 w-5" aria-hidden />
          Save
        </button>
      </div>
      <p role="status" className="mt-2 min-h-6 text-center font-medium">
        {message}
      </p>

      {leaving.length > 1 && (
        <div className="mt-3">
          <p className="font-poppins font-bold">Or make it the year I</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {leaving.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === main.id}
                onClick={() => saveJanuary({ ...january, year: item.id })}
                className={`min-h-11 rounded-full px-4 font-poppins font-bold transition-colors ${focusRing} ${
                  item.id === main.id
                    ? 'bg-[#5c4f3b] text-white'
                    : 'bg-white hover:bg-[#eff3e7]'
                }`}
              >
                {item.year}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-5">
        <p className="font-poppins font-bold">Change the photo</p>
        <div className="mt-2 flex items-center gap-2.5">
          <label
            className={`flex min-h-14 flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-white px-2 font-poppins text-[0.9375rem] font-bold hover:bg-[#eff3e7] has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-[#4f4433]/50 ${
              own ? 'outline-3 outline-offset-2 outline-[#5c4f3b]' : ''
            }`}
          >
            <ImagePlus className="h-5 w-5 shrink-0" aria-hidden />
            Use mine
            <input
              type="file"
              accept="image/*"
              onChange={addPhoto}
              className="sr-only"
            />
          </label>
          {[{ name: 'The first photo', photo: undefined }, ...PLACES].map(
            ({ name, photo }) => {
              const isOn = !own && place?.src === photo?.src;
              const shown = photo ?? main.photo;
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={isOn}
                  aria-label={name}
                  onClick={() => choose(photo)}
                  style={{
                    backgroundImage: `url(${shown.src})`,
                    backgroundPosition: `${shown.at[0]}% ${shown.at[1]}%`,
                  }}
                  className={`h-14 w-14 shrink-0 rounded-lg bg-cover ${focusRing} ${
                    isOn ? 'outline-3 outline-offset-2 outline-[#5c4f3b]' : ''
                  }`}
                />
              );
            }
          )}
        </div>
        <p className="mt-2 text-sm">Your own photo stays on this phone.</p>
      </div>

      <div className="mt-12 flex items-center gap-5">
        <div className={styles.phone}>
          {lock && (
            // Drawn on this phone, so there is no file for next/image to size.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={lock.url}
              alt={`Lock screen with a January 2027 calendar, and: ${doing.join(', ')}`}
              className="block h-auto w-full"
            />
          )}
          <p aria-hidden className={styles.clock}>
            <span>Friday, January 1</span>
            6:00
          </p>
        </div>
        <div className="flex-1">
          <h2 className={sectionHeading}>Put January on your lock screen</h2>
          <p className="mt-2">You’ll see it before the apps.</p>
          <button
            type="button"
            onClick={() => save(lock, 'my-january.jpg')}
            className={`mt-4 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#5c4f3b] px-3 font-poppins text-lg font-bold leading-tight text-white hover:bg-[#4f4433] ${focusRing}`}
          >
            <Download className="h-5 w-5 shrink-0" aria-hidden />
            Save it
          </button>
        </div>
      </div>

      {!isBack && (
        <div className="mt-10">
          <h2 className={sectionHeading}>Cross off the days</h2>
          <p className="mt-1">
            Start any day. Open this page on the same phone and your calendar
            will be here.
          </p>
          {days}
        </div>
      )}

      <HelpNow leaving={leaving} />

      <div className="mt-6 flex flex-wrap justify-center gap-x-6">
        <button type="button" onClick={onChange} className={quietButton}>
          Change my answers
        </button>
        <button type="button" onClick={onStartOver} className={quietButton}>
          Erase and start over
        </button>
      </div>

      {fullScreen && (
        <FullScreen url={fullScreen} onClose={() => setFullScreen(undefined)} />
      )}
    </div>
  );
}

/** The picture on its own, to screenshot where files can't be saved. */
function FullScreen({ url, onClose }: { url: string; onClose: () => void }) {
  const [showTip, setShowTip] = useState(true);
  useEffect(() => {
    const id = window.setTimeout(() => setShowTip(false), 3500);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(id);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return createPortal(
    <button
      type="button"
      autoFocus
      onClick={onClose}
      aria-label="Close the full-screen picture"
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#aec488] focus:outline-none"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={url} alt="" className="h-dvh w-full object-contain" />
      <span
        role="status"
        className={`absolute inset-x-6 top-8 rounded-xl bg-[#5c4f3b] px-5 py-4 text-center font-poppins font-bold text-white transition-opacity duration-300 ${
          showTip ? '' : 'opacity-0'
        }`}
      >
        Take a screenshot when this note fades. Tap anywhere to close.
      </span>
    </button>,
    document.body
  );
}
