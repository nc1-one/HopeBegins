import Image from 'next/image';
import type { Photo } from './leaving';

export const focusRing =
  'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#4f4433]/50';
export const bigButton = `min-h-14 w-full rounded-xl bg-[#5c4f3b] px-6 font-poppins text-lg font-bold text-white transition-colors hover:bg-[#4f4433] ${focusRing}`;
export const headingClass =
  'text-balance font-poppins text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.03em] focus:outline-none';
export const sectionHeading =
  'text-balance font-poppins text-[1.375rem] font-extrabold leading-tight tracking-[-0.02em]';
export const quietButton = `min-h-11 font-semibold underline underline-offset-4 ${focusRing}`;

/** The photo at the top of a page, with the big date sitting on its corner. */
export function PageTop({
  photo,
  day,
  month,
  weekday,
  isHoliday = false,
  isFirst = false,
}: {
  photo: Photo;
  day: string;
  month: string;
  weekday: string;
  isHoliday?: boolean;
  /** On screen as the page opens, so it shouldn't wait. */
  isFirst?: boolean;
}) {
  return (
    <div className="relative">
      <Image
        src={photo.src}
        alt=""
        width={1280}
        height={853}
        sizes="(min-width: 480px) 432px, 92vw"
        loading={isFirst ? 'eager' : 'lazy'}
        fetchPriority={isFirst ? 'high' : 'auto'}
        className={`aspect-[2/1] w-full object-cover ${isFirst ? '' : '[@media(min-height:45rem)]:aspect-[3/2]'}`}
        style={{ objectPosition: `${photo.at[0]}% ${photo.at[1]}%` }}
      />
      <p className="absolute -bottom-px left-0 flex items-end gap-2.5 rounded-tr-lg bg-white pl-4 pr-4 pt-3 font-poppins leading-none">
        <span
          className={`text-[4.25rem] font-black leading-[0.76] tracking-[-0.05em] ${
            isHoliday ? 'text-[#5f7a3a]' : ''
          }`}
        >
          {day}
        </span>
        <span className="text-[0.9375rem] font-bold leading-tight">
          {month}
          <span className="block font-medium">{weekday}</span>
        </span>
      </p>
    </div>
  );
}
