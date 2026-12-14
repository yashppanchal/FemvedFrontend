/**
 * Home page switch.
 *
 *  - "classic"  → the original home page (hero carousel, journey stages, …) and the full header.
 *  - "waitlist" → the new Habit Intelligence App landing page (from Figma) with the
 *                 "Join the waitlist" form. While active, "Wellness Library" is hidden
 *                 from the header (the /wellness-library routes still work).
 *
 * Configure with env vars (set in Netlify → Site settings → Environment variables, then redeploy):
 *
 *   VITE_HOME_VARIANT=waitlist | classic      (default: waitlist)
 *   VITE_HOME_WAITLIST_UNTIL=2027-02-03       (default below; ISO date, exclusive)
 *
 * "waitlist" automatically falls back to "classic" once VITE_HOME_WAITLIST_UNTIL has passed,
 * so the 2-month campaign ends on its own without a redeploy. Set VITE_HOME_VARIANT=classic
 * to switch back early.
 *
 * Preview override (not shared with other visitors): append `?home=classic` or `?home=waitlist`
 * to any URL. It sticks for the browser tab session; `?home=auto` clears it.
 */
export type HomeVariant = "classic" | "waitlist";

/** Two months from launch (2026-12-03). */
const DEFAULT_WAITLIST_UNTIL = "2027-02-03";

const PREVIEW_STORAGE_KEY = "femved.homeVariant.preview";

function parseVariant(value: string | null | undefined): HomeVariant | null {
  const v = value?.trim().toLowerCase();
  return v === "classic" || v === "waitlist" ? v : null;
}

function configuredVariant(now: Date): HomeVariant {
  const configured = parseVariant(import.meta.env.VITE_HOME_VARIANT) ?? "waitlist";
  if (configured === "classic") return "classic";

  const until = new Date(import.meta.env.VITE_HOME_WAITLIST_UNTIL || DEFAULT_WAITLIST_UNTIL);
  if (!Number.isNaN(until.getTime()) && now >= until) return "classic";
  return "waitlist";
}

function previewVariant(): HomeVariant | null {
  if (typeof window === "undefined") return null;
  try {
    const param = new URLSearchParams(window.location.search).get("home");
    if (param?.toLowerCase() === "auto") {
      window.sessionStorage.removeItem(PREVIEW_STORAGE_KEY);
      return null;
    }
    const fromParam = parseVariant(param);
    if (fromParam) {
      window.sessionStorage.setItem(PREVIEW_STORAGE_KEY, fromParam);
      return fromParam;
    }
    return parseVariant(window.sessionStorage.getItem(PREVIEW_STORAGE_KEY));
  } catch {
    return null;
  }
}

/** Resolved once at page load so the header and home page always agree. */
export const HOME_VARIANT: HomeVariant = previewVariant() ?? configuredVariant(new Date());

export const IS_WAITLIST_HOME = HOME_VARIANT === "waitlist";

/** DOM id of the waitlist form at the bottom of the waitlist home (header "Join the waitlist" scrolls to it). */
export const WAITLIST_FORM_ID = "waitlist";
