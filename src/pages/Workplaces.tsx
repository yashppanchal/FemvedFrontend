import { useCallback, useState } from "react";
import "./Workplaces.scss";
import { WorkplacesContactModal } from "../components/WorkplacesContactModal";
import { usePageTitle } from "../usePageTitle";
import heroImg from "../assets/workplaces/hero.jpg";

/** Figma "Workplaces · waitlist · desktop 1440" (node 272:762). */
export default function Workplaces() {
  usePageTitle("Workplaces");
  const [contactOpen, setContactOpen] = useState(false);
  const closeContact = useCallback(() => setContactOpen(false), []);

  return (
    <div className="wpPage">
      <section className="wpHero">
        <img className="wpHero__img" src={heroImg} alt="" />
        <div className="wpHero__fade" aria-hidden="true" />
        <div className="wpHero__shade" aria-hidden="true" />

        <div className="wpHero__copy">
          <h1 className="wpHero__title">
            <span>The next chapter</span> <span>of women's wellness</span>{" "}
            <span>
              at work <em>is here.</em>
            </span>
          </h1>
          <div className="wpHero__text">
            <p className="wpHero__lead">
              A smarter, more engaging approach to women's health at work.
            </p>
            <p className="wpHero__body">
              femved helps women build healthier routines around hormones, nutrition,
              movement, sleep and emotional wellbeing, with rewards that make consistency
              worthwhile.
            </p>
          </div>
          <button
            type="button"
            className="wpHero__cta"
            aria-haspopup="dialog"
            onClick={() => setContactOpen(true)}
          >
            Schedule a call
          </button>
          <p className="wpHero__note">Pilots now open for employers.</p>
        </div>
      </section>

      <WorkplacesContactModal open={contactOpen} onClose={closeContact} />
    </div>
  );
}
