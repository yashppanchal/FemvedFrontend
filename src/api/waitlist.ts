import { apiFetch } from "./client";

export interface JoinWaitlistRequest {
  email: string;
  /** Where on the site the signup happened, e.g. "home-hero". Max 50 chars. */
  source?: string;
  /** API country code (IN / GB / US). */
  countryCode?: string;
  /** Cloudflare Turnstile token — required by the API. */
  captchaToken: string;
  /** Honeypot. Always empty for real users; bots fill it and the API silently drops them. */
  website?: string;
}

/**
 * Adds an email to the waitlist. Resolves on 202 Accepted. Throws ApiError on
 * validation (400 — including `errors.email` when the email is already on the list, and
 * `errors.captchaToken` when bot verification fails) or rate-limit (429) failures.
 */
export function joinWaitlist(request: JoinWaitlistRequest): Promise<void> {
  return apiFetch<void>("/waitlist", {
    method: "POST",
    skipAuth: true,
    body: JSON.stringify(request),
  });
}
