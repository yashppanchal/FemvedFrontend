declare module "*.scss";
declare module "*.sass";

declare module "@cashfreepayments/cashfree-js" {
  interface CashfreeCheckoutOptions {
    paymentSessionId: string;
    redirectTarget?: "_self" | "_blank" | "_modal" | HTMLElement;
  }

  interface CashfreeCheckoutError {
    message: string;
    type: string;
    code?: string;
  }

  interface CashfreeCheckoutResult {
    error?: CashfreeCheckoutError;
    paymentDetails?: {
      paymentMessage?: string;
    };
  }

  interface CashfreeInstance {
    checkout(options: CashfreeCheckoutOptions): Promise<CashfreeCheckoutResult>;
  }

  interface LoadOptions {
    mode: "sandbox" | "production";
  }

  export function load(options: LoadOptions): Promise<CashfreeInstance>;
}

interface ImportMetaEnv {
  readonly VITE_CASHFREE_MODE: "sandbox" | "production";
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_ENABLE_CREATE_PROGRAM?: string;
  /** Cloudinary cloud name (e.g. from dashboard URL). Used for unsigned image uploads in admin. */
  readonly VITE_CLOUDINARY_CLOUD_NAME?: string;
  /** Unsigned upload preset (must allow unsigned uploads in Cloudinary dashboard). */
  readonly VITE_CLOUDINARY_UPLOAD_PRESET?: string;
  /** Home page switch: "waitlist" (Figma landing, default) or "classic". See src/config/homeVariant.ts. */
  readonly VITE_HOME_VARIANT?: string;
  /** ISO date after which the waitlist home auto-reverts to classic. See src/config/homeVariant.ts. */
  readonly VITE_HOME_WAITLIST_UNTIL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
