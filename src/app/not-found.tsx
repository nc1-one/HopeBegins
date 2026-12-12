import { footerFeelings } from '@/components/layout/footerFeelings';
import {
  FooterContent,
  Header,
  NotFoundMessage,
} from '@/components/layout/NotFoundParts';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#fcfdfa] font-dm-sans">
      <Header />
      <main className="flex-1 px-6 pt-10 pb-24">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-2xl">
            <NotFoundMessage />
          </div>
        </div>
      </main>
      <FooterContent {...footerFeelings()} />
    </div>
  );
}
