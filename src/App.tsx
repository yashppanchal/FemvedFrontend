import "./App.scss";
import { AuthProvider } from "./auth/useAuth";
import { CountryProvider } from "./country/useCountry";
import { Footer } from "./components/Footer";
import { CookieConsentBanner } from "./components/CookieConsentBanner";
import { NavBar } from "./components/NavBar";
import RevealOnScroll from "./components/RevealOnScroll";
import type { CSSProperties, ReactNode } from "react";
import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { CookieConsentProvider } from "./consent/useCookieConsent";
import { IS_WAITLIST_HOME } from "./config/homeVariant";
import { KNOW_YOUR_TEAM_PATH, WORKPLACES_NAV_PATH } from "./nav/menu";

const PAGE_TRANSITION_MS = 320;

/** Pages that lay out their own full-width sections (no `.container` wrapper on <main>). */
const FULL_BLEED_PATHS = new Set(["/", WORKPLACES_NAV_PATH, KNOW_YOUR_TEAM_PATH]);

function PageTransition({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<"enter" | "exit">("exit");

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setPhase("enter"));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const style = {
    ["--pageTransitionMs" as never]: `${PAGE_TRANSITION_MS}ms`,
  } as CSSProperties;

  return (
    <div
      className={`pageTransition ${
        phase === "enter" ? "pageTransition--enter" : "pageTransition--exit"
      }`}
      style={style}
    >
      {children}
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const [isAtTop, setIsAtTop] = useState(true);
  const isFullBleed = FULL_BLEED_PATHS.has(location.pathname);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const atTop = window.scrollY <= 0;
      setIsAtTop(atTop);
    };

    const onScroll = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!location.hash) return;

    const targetId = location.hash.slice(1);
    const scrollToHashTarget = () => {
      const target = document.getElementById(targetId);
      if (!target) return false;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return true;
    };

    const raf = window.requestAnimationFrame(() => {
      if (!scrollToHashTarget()) {
        window.setTimeout(scrollToHashTarget, 150);
      }
    });

    return () => window.cancelAnimationFrame(raf);
  }, [location.hash, location.pathname]);

  return (
    <CountryProvider>
      <AuthProvider>
        <CookieConsentProvider>
          <div className="layout">
            <a href="#main-content" className="skipLink">Skip to content</a>
            <header
              className={`layout__header ${isAtTop ? "layout__header--atTop" : "layout__header--scrolled"}${IS_WAITLIST_HOME ? " layout__header--waitlist" : ""}`}
            >
              <div className={IS_WAITLIST_HOME ? "layout__headerInner" : "container"}>
                <NavBar />
              </div>
            </header>

            <main id="main-content" className="layout__main">
              {isFullBleed ? (
                <RevealOnScroll className="layout__pageReveal">
                  <PageTransition key={location.key}>
                    <Outlet />
                  </PageTransition>
                </RevealOnScroll>
              ) : (
                <div className="container">
                  <RevealOnScroll className="layout__pageReveal">
                    <PageTransition key={location.key}>
                      <Outlet />
                    </PageTransition>
                  </RevealOnScroll>
                </div>
              )}
            </main>

            <footer className="layout__footer">
              <div className="container">
                <Footer />
              </div>
            </footer>
            <CookieConsentBanner />
          </div>
        </CookieConsentProvider>
      </AuthProvider>
    </CountryProvider>
  );
}
