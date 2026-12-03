import { useId, useState, type FormEvent } from "react";
import { joinWaitlist } from "../api/waitlist";
import { ApiError } from "../api/client";
import { useCountry } from "../country/useCountry";
import { isValidEmail } from "../validation";
import "./WaitlistForm.scss";

type Status = "idle" | "submitting" | "success" | "error";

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

/** Email "sign-up pill" (Figma: Sign-up pill) that posts to POST /api/v1/waitlist. */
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

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    const trimmed = email.trim();
    if (!isValidEmail(trimmed)) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    setError(null);
    try {
      await joinWaitlist({
        email: trimmed,
        source,
        countryCode: country === "UK" ? "GB" : country,
        website,
      });
      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      if (err instanceof ApiError && err.status === 429) {
        setError("Too many attempts. Please try again in a few minutes.");
      } else if (err instanceof ApiError && err.status === 400) {
        setError(
          Object.values(err.errors ?? {})[0]?.[0] ?? "Please enter a valid email address.",
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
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
          disabled={status === "submitting"}
          required
        />
        <button
          type="submit"
          className="waitlistForm__button"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Joining…" : buttonLabel}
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

      {error ? (
        <p id={errorId} className="waitlistForm__error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}
