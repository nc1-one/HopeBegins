import type { MetadataRoute } from 'next';
import { brandName } from '@/lib/brand';

// Lets visitors add HopeBegins to their home screen. On iPhone this also keeps
// a saved plan from being cleared after a week without a visit.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: brandName(),
    // Under the icon on a home screen, where there is room for one word.
    short_name: 'HopeBegins',
    description:
      'Free mental health support when you are not okay: calming tools, a personal plan, someone to talk to and the free helplines where you live.',
    start_url: '/action-plan',
    scope: '/',
    display: 'standalone',
    background_color: '#FCFDFA',
    theme_color: '#FFFFFF',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
