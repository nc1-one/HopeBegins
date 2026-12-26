import {
  Cloud,
  CloudLightning,
  CloudRain,
  CloudSun,
  Sun,
  type LucideIcon,
} from 'lucide-react';
import type { Weather } from '@/lib/checkIns';

/** The five kinds of weather inside, storm first. */
export const WEATHER: { value: Weather; icon: LucideIcon }[] = [
  { value: 1, icon: CloudLightning },
  { value: 2, icon: CloudRain },
  { value: 3, icon: Cloud },
  { value: 4, icon: CloudSun },
  { value: 5, icon: Sun },
];

export function WeatherIcon({
  weather,
  className,
}: {
  weather: Weather;
  className?: string;
}) {
  const Icon = WEATHER[weather - 1].icon;
  return <Icon aria-hidden className={className} />;
}
