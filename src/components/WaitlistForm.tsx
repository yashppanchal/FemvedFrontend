import { useId, useRef, useState, type FormEvent } from "react";
import { joinWaitlist } from "../api/waitlist";
import { ApiError } from "../api/client";
import { useCountry } from "../country/useCountry";
import { isValidEmail } from "../validation";
import Turnstile, { type TurnstileHandle, TURNSTILE_SITE_KEY } from "./Turnstile";
import "./WaitlistForm.scss";

type Status = "idle" | "verifying" | "submitting" | "success" | "error";

export type WaitlistFormProps = {
  /** Tag stored with the signup to tell placements apart, e.g. "home-hero". */
  source: string;
  /** DOM id for the form, so other buttons can scroll to it. */
  id?: string;
  /** "dark" when the form sits on a dark/photo background (default), "light" on cream. */
  tone?: "dark" | "light";
  buttonLabel?: string;
  placeholder?: string;
  successMessage?: string;
  className?: string;
};

/**
 * Email "sign-up pill" (Figma: Sign-up pill) that posts to POST /api/v1/waitlist.
 *
 * Spam protection mirrors the contact/auth forms: a Cloudflare Turnstile token (verified
 * by the API), a hidden honeypot field, and API-side per-IP rate limits. Turnstile runs in
 * "interaction-only" mode so the design stays clean — a checkbox appears only when
 * Cloudflare wants the visitor to click.
 */
export function WaitlistForm({
  source,
  id,
  tone = "dark",
  buttonLabel = "Join the waitlist",
  placeholder = "Your email address",
  successMessage = "You're on the list. We'll be in touch soon.",
  className,
}: WaitlistFormProps) {
  const { country } = useCountry();
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const turnstileRef = useRef<TurnstileHandle>(null);
  const captchaTokenRef = useRef("");
  /** True while a submit is waiting for Turnstile to hand us a token. */
  const pendingSubmitRef = useRef(false);

  const fail = (message: string) => {
    setStatus("error");
    setError(message);
  };

  const send = async (token: string) => {
    const trimmed = email.trim();
    setStatus("submitting");
    setError(null);
    try {
      await joinWaitlist({
        email: trimmed,
        source,
        countryCode: country === "UK" ? "GB" : country,
        captchaToken: token,
        website,
      });
      setStatus("success");
      setEmail("");
    } catch (err) {
      if (err instanceof ApiError && err.status === 429) {
        fail("Too many attempts. Please try again in a few minutes.");
      } else if (err instanceof ApiError && err.status === 400) {
        const errors = err.errors ?? {};
        const emailError = errors.email?.[0] ?? errors.Email?.[0];
        if (emailError) fail(emailError);
        else if (errors.captchaToken || errors.CaptchaToken)
          fail("We couldn't verify you're human. Please try again.");
        else fail(Object.values(errors)[0]?.[0] ?? "Please enter a valid email address.");
      } else {
        fail("Something went wrong. Please try again.");
      }
    } finally {
      // Turnstile tokens are single-use — re-arm the widget for the next attempt.
      captchaTokenRef.current = "";
      turnstileRef.current?.reset();
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting" || status === "verifying") return;

    if (!isValidEmail(email.trim())) {
      fail("Please enter a valid email address.");
      return;
    }

    if (!TURNSTILE_SITE_KEY) {
      fail("Bot verification is unavailable right now. Please try again later.");
      return;
    }

    if (!captchaTokenRef.current) {
      // The invisible check hasn't finished yet — submit as soon as it does.
      pendingSubmitRef.current = true;
      setStatus("verifying");
      setError(null);
      return;
    }

    void send(captchaTokenRef.current);
  };

  const onVerify = (token: string) => {
    captchaTokenRef.current = token;
    if (pendingSubmitRef.current) {
      pendingSubmitRef.current = false;
      void send(token);
    }
  };

  const onCaptchaLost = () => {
    captchaTokenRef.current = "";
  };

  const onCaptchaError = () => {
    captchaTokenRef.current = "";
    if (pendingSubmitRef.current) {
      pendingSubmitRef.current = false;
      fail("We couldn't verify you're human. Please refresh the page and try again.");
    }
  };

  const rootClass = ["waitlistForm", `waitlistForm--${tone}`, className]
    .filter(Boolean)
    .join(" ");

  if (status === "success") {
    return (
      <div id={id} className={rootClass}>
        <p className="waitlistForm__success" role="status">
          {successMessage}
        </p>
      </div>
    );
  }

  const busy = status === "submitting" || status === "verifying";

  return (
    <form id={id} className={rootClass} onSubmit={onSubmit} noValidate>
      <label htmlFor={inputId} className="waitlistForm__srOnly">
        Email address
      </label>
      <div className="waitlistForm__pill">
        <input
          id={inputId}
          className="waitlistForm__input"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={placeholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          aria-invalid={status === "error"}
          aria-describedby={error ? errorId : undefined}
          disabled={busy}
          required
        />
        <button type="submit" className="waitlistForm__button" disabled={busy}>
          {status === "verifying" ? "Verifying…" : status === "submitting" ? "Joining…" : buttonLabel}
        </button>
      </div>

      {/* Honeypot — hidden from people, filled by bots. */}
      <input
        className="waitlistForm__hp"
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />

      {TURNSTILE_SITE_KEY ? (
        <div className="waitlistForm__captcha">
          <Turnstile
            ref={turnstileRef}
            siteKey={TURNSTILE_SITE_KEY}
            appearance="interaction-only"
            onVerify={onVerify}
            onExpire={onCaptchaLost}
            onError={onCaptchaError}
          />
        </div>
      ) : null}

      {error ? (
        <p id={errorId} className="waitlistForm__error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}
