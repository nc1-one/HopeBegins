'use client';

import { useState } from 'react';
import { Download } from 'lucide-react';
import {
  FullScreen,
  isApple,
  isInApp,
  openSheet,
  usePicture,
} from '@/components/ui/savePicture';
import { analyticsService } from '@/services/analyticsService';
import { screenHeight } from '../2027/cardImages';
import { bigButton, sectionHeading } from '../2027/parts';
import { drawGoodThing } from './goodPicture';
import { GOOD_THINGS } from './heavy';
import { chip, SUNRISE } from './look';

const FILE = 'my-january.jpg';
const draw = async (text: string, src: string) =>
  text ? drawGoodThing(text, src, screenHeight()) : null;

/** One small thing to look forward to, kept on their lock screen. */
export function GoodThing() {
  const [picked, setPicked] = useState('');
  const [message, setMessage] = useState('');
  const [fullScreen, setFullScreen] = useState<string>();
  const picture = usePicture(picked, SUNRISE, draw);

  const pick = (text: string) => {
    if (!picked) analyticsService.recordClick('hopeful2027_good_thing');
    setPicked(text);
    setMessage('');
  };

  const save = async () => {
    if (!picture) return;
    analyticsService.recordClick('hopeful2027_saved');
    const file = new File([picture.blob], FILE, { type: 'image/jpeg' });
    if (isInApp()) {
      setFullScreen(picture.url);
    } else if (isApple() && navigator.canShare?.({ files: [file] })) {
      // On iPhone, "Save Image" in the share sheet puts it in Photos.
      await openSheet({ files: [file] });
    } else {
      const link = document.createElement('a');
      link.href = picture.url;
      link.download = FILE;
      link.click();
      setMessage('Saved. Look in your photos or downloads.');
    }
  };

  return (
    <section className="bg-[#fcfdfa] px-6 py-12 text-[#4f4433]">
      <div className="mx-auto max-w-xl">
        <h2 className={sectionHeading}>Put one good thing in January</h2>
        <p className="mt-1">
          Small is fine. You’ll get a picture of it for your lock screen.
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {GOOD_THINGS.map((text) => (
            <button
              key={text}
              type="button"
              aria-pressed={picked === text}
              onClick={() => pick(text)}
              className={chip}
            >
              {text}
            </button>
          ))}
        </div>
        {picked && (
          <div className="mt-7 flex items-center gap-5 hb-step-in">
            <div className="aspect-[9/19] w-36 shrink-0 overflow-hidden rounded-[1.4rem] border-[5px] border-[#3f3629] bg-[#dfe7cf]">
              {picture && (
                // Drawn on this phone, so there is no file for next/image to size.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={picture.url}
                  alt={`Lock screen with a sunrise and the words: January 2027, ${picked}`}
                  className="h-full w-full object-cover object-bottom"
                />
              )}
            </div>
            <div className="flex-1">
              <p className="text-balance font-poppins text-lg font-bold leading-snug">
                Pick a day for it, then save this so you see it.
              </p>
              <button
                type="button"
                onClick={save}
                disabled={!picture}
                className={`mt-4 inline-flex items-center justify-center gap-2 ${bigButton}`}
              >
                <Download className="h-5 w-5 shrink-0" aria-hidden />
                Save it
              </button>
              <p role="status" className="mt-2 text-sm">
                {message}
              </p>
            </div>
          </div>
        )}
      </div>
      {fullScreen && (
        <FullScreen url={fullScreen} onClose={() => setFullScreen(undefined)} />
      )}
    </section>
  );
}
