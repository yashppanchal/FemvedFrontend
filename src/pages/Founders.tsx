import "./Founders.scss";
import { WaitlistForm } from "../components/WaitlistForm";
import { FOUNDERS } from "../data/founders";
import { usePageTitle } from "../usePageTitle";

/** Know Your Team: Figma "Founders · desktop 1440" (node 296:899). Founder and co-founders only. */
export default function Founders() {
  usePageTitle("Know Your Team");

  return (
    <div className="founders">
      <section className="founders__intro">
        <p className="founders__eyebrow">Our founders</p>
        <h1 className="founders__title">The women behind femved.</h1>
        <p className="founders__lead">
          Three women. One belief. Healthy living should feel rewarding, not overwhelming.
        </p>
      </section>

      {FOUNDERS.map((founder, i) => (
        <section
          key={founder.id}
          id={founder.id}
          className={[
            "founder",
            i % 2 === 1 ? "founder--reverse" : "",
            i === 0 ? "founder--lead" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-labelledby={`founder-${founder.id}`}
        >
          <img
            className="founder__img"
            src={founder.image}
            alt={founder.name}
            width={520}
            height={660}
            loading={i === 0 ? "eager" : "lazy"}
          />
          <div className="founder__story">
            <p className="founder__role">
              {founder.role}
              <span aria-hidden="true">{"  ·  "}</span>
              <span className="founder__srOnly">, </span>
              {founder.name}
            </p>
            <h2 id={`founder-${founder.id}`} className="founder__headline">
              {founder.headline}
            </h2>
            {founder.story.map((block) =>
              block.kind === "quote" ? (
                <blockquote key={block.text} className="founder__quote">
                  <p>“{block.text}”</p>
                </blockquote>
              ) : (
                <p key={block.text} className="founder__p">
                  {block.text}
                </p>
              ),
            )}
            {founder.closing ? <p className="founder__closing">{founder.closing}</p> : null}
            <p className="founder__signature">{founder.name}</p>
            <p className="founder__caption">{founder.caption}</p>
          </div>
        </section>
      ))}

      <section className="founders__join">
        <h2 className="founders__joinTitle">Be first in.</h2>
        <p className="founders__joinSub">Your first two months are on us.</p>
        <WaitlistForm source="founders" tone="dark" />
      </section>
    </div>
  );
}
