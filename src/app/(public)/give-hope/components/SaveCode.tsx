import { useEffect, useState } from 'react';
import {
  FullScreen,
  isApple,
  isInApp,
  openSheet,
} from '@/components/ui/savePicture';
import { secondaryClass } from '@/components/tools/toolStyles';

const FILE = 'hopebegins-gcash-qr.png';

/** Saves the code where GCash can find it: with the photos. */
export function SaveCode({ src }: { src: string }) {
  const [file, setFile] = useState<File>();
  const [fullScreen, setFullScreen] = useState(false);
  // Fetched first: an iPhone opens its sheet only straight after the tap.
  useEffect(() => {
    let over = false;
    fetch(src)
      .then((response) => response.blob())
      .then((blob) => {
        if (!over) setFile(new File([blob], FILE, { type: 'image/png' }));
      })
      .catch(() => {});
    return () => {
      over = true;
    };
  }, [src]);

  const save = () => {
    if (isInApp()) {
      setFullScreen(true);
    } else if (isApple() && file && navigator.canShare?.({ files: [file] })) {
      // On iPhone, "Save Image" in the share sheet puts it in Photos.
      void openSheet({ files: [file] });
    } else {
      const link = document.createElement('a');
      link.href = src;
      link.download = FILE;
      link.click();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={save}
        className={`mt-5 w-full ${secondaryClass}`}
      >
        Save the QR code
      </button>
      {fullScreen && (
        <FullScreen url={src} onClose={() => setFullScreen(false)} />
      )}
    </>
  );
}
