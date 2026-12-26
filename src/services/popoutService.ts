import { fetchWithAuth } from './api';
import { config } from '@/config';

/*
 * The public pop-up messages, apart from the rest of the site settings, so
 * the pop-up on every page doesn't download the page content kept there
 * and its Bible verses. siteSettingsService re-exports all of it for the
 * admin.
 */

export interface PopoutItem {
  id: number;
  message: string;
  button_text: string;
  link: string;
  is_active: boolean;
}

export interface PopoutSettings {
  is_enabled: boolean;
  interval_seconds: number;
  items: PopoutItem[];
}

export const getPublicPopouts = async (): Promise<PopoutSettings> =>
  fetchWithAuth(`${config.API_URL}/popouts/public/`);
