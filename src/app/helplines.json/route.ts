import {
  COUNTRY_HELP,
  FIND_A_HELPLINE,
  HELPLINES_CHECKED,
} from '@/lib/helplines';

/**
 * The crisis lines as data, at /helplines.json, so src/lib/helplines.ts is
 * the one place they are kept. The backend reads this file for the crisis
 * line in its emails (common/helplines.py) instead of keeping its own copy.
 * Built once with the site; it changes only when helplines.ts does.
 */
export const dynamic = 'force-static';

export function GET() {
  return Response.json(
    {
      checked: HELPLINES_CHECKED,
      findAHelpline: FIND_A_HELPLINE,
      countries: COUNTRY_HELP,
    },
    { headers: { 'Cache-Control': 'public, max-age=3600' } }
  );
}
