/** Small helpers for two-step sign-in in the admin area. */

/** The HTTP status of a failed request, when fetchWithAuth knows it. */
export const errorStatus = (error: unknown): number | undefined =>
  (error as { status?: number } | null)?.status;

/** What to tell someone after a sign-in or code request fails. */
export function signInErrorMessage(error: unknown, fallback: string) {
  if (errorStatus(error) === 429) {
    return 'Too many tries. Please wait 15 minutes, then try again.';
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}

/** "ABCDEFGH…" as "ABCD EFGH …", easier to type into an app. */
export const formatSetupKey = (secret: string) =>
  secret.match(/.{1,4}/g)?.join(' ') ?? secret;

/** Digits only, at most six: what a code from the app looks like. */
export const toAppCode = (value: string) =>
  value.replace(/\D/g, '').slice(0, 6);
