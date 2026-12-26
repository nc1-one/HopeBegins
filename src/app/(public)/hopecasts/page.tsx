import { config } from '@/config';
import { Hopecasts, type FirstHopecasts } from './Hopecasts';

/** One HopeCasts list from the API, kept as long as the pages are. */
async function read<T>(path: string): Promise<T> {
  const response = await fetch(`${config.API_URL}/hopecasts/${path}`, {
    next: { revalidate: 21600 },
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`HopeCasts: ${response.status}`);
  return (await response.json()).data;
}

/** The first page of HopeCasts, or nothing when the API can't be reached. */
async function firstHopecasts(): Promise<FirstHopecasts | undefined> {
  try {
    const [categories, hopecasts] = await Promise.all([
      read<FirstHopecasts['categories']>('categories/'),
      read<FirstHopecasts['hopecasts']>('?page=1&page_size=10'),
    ]);
    if (!Array.isArray(categories) || !Array.isArray(hopecasts?.results)) {
      return undefined;
    }
    return { categories, hopecasts };
  } catch {
    // The list still loads in the browser.
    return undefined;
  }
}

export default async function HopecastsPage() {
  return <Hopecasts first={await firstHopecasts()} />;
}
