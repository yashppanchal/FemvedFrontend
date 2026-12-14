import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { submitContact } from "../api/contact";
import { ApiError } from "../api/client";
import { isValidEmail } from "../validation";
import Turnstile, { type TurnstileHandle, TURNSTILE_SITE_KEY } from "./Turnstile";
import "./WorkplacesContactModal.scss";

type Status = "idle" | "verifying" | "submitting" | "success" | "error";
type JoiningAs = "An employer" | "A channel partner";

const JOINING_AS: JoiningAs[] = ["An employer", "A channel partner"];

const TEAM_SIZES = ["Fewer than 50", "50–249", "250–999", "1,000–4,999", "5,000 or more"];

type Props = {
  open: boolean;
  onClose: () => void;
};

/**
 * "Get in touch" modal for employers and channel partners
 * (Figma "Employers · pilot form · desktop 1440", node 272:787).
 *
 * Sends through the public contact endpoint (POST /contact), which emails the site admins
 * with Reply-To set to the visitor. Company, team size and role go in the message body.
 * Same spam protection as the waitlist form: invisible Turnstile + honeypot + API rate limits.
 */
export function WorkplacesContactModal({ open, onClose }: Props) {
  const titleId = useId();
  const nameRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [joiningAs, setJoiningAs] = useState<JoiningAs>("An employer");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const turnstileRef = useRef<TurnstileHandle>(null);
  const captchaTokenRef = useRef("");
  const pendingSubmitRef = useRef(false);

  // Escape closes; the page behind doesn't scroll; focus starts on the first field.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    nameRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  const fail = (message: string) => {
    setStatus("error");
    setError(message);
  };

  const send = async (token: string) => {
    setStatus("submitting");
    setError(null);
    try {
      await submitContact({
        name: name.trim(),
        email: email.trim(),
        message: [
          "Workplaces enquiry (femved.com/workplaces)",
          "",
          `Joining as: ${joiningAs}`,
          `Company: ${company.trim()}`,
          `Women in the organisation: ${teamSize}`,
        ].join("\n"),
        captchaToken: token,
        website,
      });
      setStatus("success");
    } catch (err) {
      if (err instanceof ApiError && err.status === 429) {
        fail("Too many attempts. Please try again in a few minutes.");
      } else if (err instanceof ApiError && err.status === 400) {
        const errors = err.errors ?? {};
        if (errors.captchaToken || errors.CaptchaToken)
          fail("We couldn't verify you're human. Please try again.");
        else fail(Object.values(errors)[0]?.[0] ?? "Please check your details and try again.");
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

    if (!name.trim()) return fail("Please enter your name.");
    if (!isValidEmail(email.trim())) return fail("Please enter a valid work email.");
    if (!company.trim()) return fail("Please enter your company name.");
    if (!teamSize) return fail("Please choose how many women are in your organisation.");

    if (!TURNSTILE_SITE_KEY) {
      return fail("Bot verification is unavailable right now. Please try again later.");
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

  const onCaptchaError = () => {
    captchaTokenRef.current = "";
    if (pendingSubmitRef.current) {
      pendingSubmitRef.current = false;
      fail("We couldn't verify you're human. Please refresh the page and try again.");
    }
  };

  const clearError = () => {
    if (status === "error") {
      setStatus("idle");
      setError(null);
    }
  };

  const busy = status === "submitting" || status === "verifying";

  return createPortal(
    <div className="wpModal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="wpModal__card" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <button type="button" className="wpModal__close" aria-label="Close" onClick={onClose}>
          ×
        </button>

        <h2 id={titleId} className="wpModal__title">
          Get in touch
        </h2>

        {status === "success" ? (
          <>
            <p className="wpModal__sub">Thank you. We'll be in touch personally, soon.</p>
            <button type="button" className="wpModal__send" onClick={onClose}>
              Close
            </button>
          </>
        ) : (
          <form className="wpModal__form" onSubmit={onSubmit} noValidate>
            <p className="wpModal__sub">Leave your details and we'll contact you.</p>

            <label className="wpModal__field">
              <span className="wpModal__label">Full name</span>
              <input
                ref={nameRef}
                className="wpModal__input"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={name}
                maxLength={200}
                onChange={(e) => {
                  setName(e.target.value);
                  clearError();
                }}
                disabled={busy}
              />
            </label>

            <label className="wpModal__field">
              <span className="wpModal__label">Work email</span>
              <input
                className="wpModal__input"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                maxLength={254}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearError();
                }}
                disabled={busy}
              />
            </label>

            <label className="wpModal__field">
              <span className="wpModal__label">Company</span>
              <input
                className="wpModal__input"
                type="text"
                autoComplete="organization"
                placeholder="Company name"
                value={company}
                maxLength={200}
                onChange={(e) => {
                  setCompany(e.target.value);
                  clearError();
                }}
                disabled={busy}
              />
            </label>

            <label className="wpModal__field">
              <span className="wpModal__label">Women in your organisation</span>
              <span className="wpModal__selectWrap">
                <select
                  className={`wpModal__input wpModal__select${teamSize ? "" : " wpModal__select--empty"}`}
                  value={teamSize}
                  onChange={(e) => {
                    setTeamSize(e.target.value);
                    clearError();
                  }}
                  disabled={busy}
                >
                  <option value="" disabled>
                    Choose a range
                  </option>
                  {TEAM_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </span>
            </label>

            <fieldset className="wpModal__field wpModal__roles">
              <legend className="wpModal__label">I'm joining as</legend>
              <div className="wpModal__chips">
                {JOINING_AS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`wpModal__chip${joiningAs === option ? " wpModal__chip--active" : ""}`}
                    aria-pressed={joiningAs === option}
                    onClick={() => setJoiningAs(option)}
                    disabled={busy}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Honeypot — hidden from people, filled by bots. */}
            <input
              className="wpModal__hp"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />

            {TURNSTILE_SITE_KEY ? (
              <Turnstile
                ref={turnstileRef}
                siteKey={TURNSTILE_SITE_KEY}
                appearance="interaction-only"
                onVerify={onVerify}
                onExpire={() => {
                  captchaTokenRef.current = "";
                }}
                onError={onCaptchaError}
              />
            ) : null}

            {error ? (
              <p className="wpModal__error" role="alert">
                {error}
              </p>
            ) : null}

            <button type="submit" className="wpModal__send" disabled={busy}>
              {status === "verifying" ? "Verifying…" : status === "submitting" ? "Sending…" : "Send"}
            </button>
            <p className="wpModal__note">We'll be in touch personally. No spam, ever.</p>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}
