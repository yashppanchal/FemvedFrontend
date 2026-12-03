import type { CSSProperties } from "react";
import "./HomeWaitlist.scss";
import { WaitlistForm } from "../components/WaitlistForm";
import { usePageTitle } from "../usePageTitle";
import { WHATSAPP_COMMUNITY_URL, YOUTUBE_CHANNEL_URL } from "../constants";

import heroImg from "../assets/waitlist-home/hero.jpg";
import evidenceImg from "../assets/waitlist-home/evidence.jpg";
import systemImg from "../assets/waitlist-home/system.png";
import flowDot from "../assets/waitlist-home/flow-dot.svg";
import flowDotEnd from "../assets/waitlist-home/flow-dot-end.svg";
import mapDot from "../assets/waitlist-home/map-dot.svg";
import mapLine1 from "../assets/waitlist-home/map-line-1.svg";
import mapLine2 from "../assets/waitlist-home/map-line-2.svg";
import mapLine3 from "../assets/waitlist-home/map-line-3.svg";
import mapLine4 from "../assets/waitlist-home/map-line-4.svg";
import howItWorksCards from "../assets/waitlist-home/how-it-works-cards.png";
import podcastFeatureImg from "../assets/waitlist-home/podcast-feature.jpg";
import playCircle from "../assets/waitlist-home/play.svg";
import playIcon from "../assets/waitlist-home/play-icon.svg";
import episode1Img from "../assets/waitlist-home/episode-1.jpg";
import episode2Img from "../assets/waitlist-home/episode-2.jpg";
import episode3Img from "../assets/waitlist-home/episode-3.jpg";
import community1 from "../assets/waitlist-home/community-1.png";
import community2 from "../assets/waitlist-home/community-2.png";
import community3 from "../assets/waitlist-home/community-3.png";
import community4 from "../assets/waitlist-home/community-4.png";
import community5 from "../assets/waitlist-home/community-5.png";
import community6 from "../assets/waitlist-home/community-6.png";
import joinImg from "../assets/waitlist-home/join.jpg";

/**
 * Waitlist home page — Figma "Waitlist home · v5 · desktop 1440"
 * (file q7zaYb9EE9jXsll20lZuFA, frame 237:762). Shown when the home switch is
 * "waitlist" (see src/config/homeVariant.ts). The site's own header and footer are
 * kept; the design's nav and footer frames are intentionally not used.
 */

const WAITLIST_FORM_ID = "waitlist";

const DIARY = [
  { day: "1ST", quote: "“New month. New me.”" },
  { day: "4TH", quote: "“Okay, the 5am club is not for me.”" },
  { day: "12TH", quote: "“I'm actually doing it this time.”" },
  { day: "19TH", quote: "“Why do I feel like this?”" },
  { day: "24TH", quote: "“Is it just me?”" },
  { day: "28TH", quote: "“Fine. Starting again on Monday.”" },
];

const EVIDENCE = [
  {
    value: "2–4",
    unit: "×",
    text: "more likely to face major depression in perimenopause.",
    source: "SWAN · PSYCHOLOGICAL MEDICINE, 2011",
  },
  {
    value: "25",
    unit: "%",
    text: "more of our lives spent in poor health than men.",
    source: "WORLD ECONOMIC FORUM & MCKINSEY, 2024",
  },
  {
    value: "6",
    unit: "%",
    text: "of exercise studies look at women alone. Most fitness rules were written on men.",
    source: "COWLEY ET AL., WOMEN IN SPORT & PHYSICAL ACTIVITY JOURNAL, 2021",
  },
];

const FLOW = [
  { label: "Sleep", caption: "A RESTLESS NIGHT" },
  { label: "Mind", caption: "TIRED BUT WIRED" },
  { label: "Body", caption: "HORMONES, GUT AND SKIN FOLLOW" },
];

/** Positions in Figma px on the 720 × 900 "img/system" frame; converted to % in CSS. */
const LIFE_STAGES = [
  { name: "CYCLE", n: "01", x: 103, y: 113 },
  { name: "PREGNANCY", n: "02", x: 243, y: 283 },
  { name: "POSTPARTUM", n: "03", x: 143, y: 463 },
  { name: "PERIMENOPAUSE", n: "04", x: 413, y: 613 },
  // `flip` puts the label left of the dot on narrow screens so it can't run off the edge.
  { name: "MENOPAUSE", n: "05", x: 553, y: 793, flip: true },
];

/** Dashed connectors between the stages: centre (cx, cy), length and rotation from Figma. */
const STAGE_LINES = [
  { src: mapLine1, cx: 180, cy: 205, length: 220.227, angle: 50.53 },
  { src: mapLine2, cx: 200, cy: 380, length: 205.913, angle: 119.05 },
  { src: mapLine3, cx: 285, cy: 545, length: 308.869, angle: 29.05 },
  { src: mapLine4, cx: 490, cy: 710, length: 228.035, angle: 52.13 },
];

const STEPS = [
  {
    n: "01",
    title: "Tell us about you.",
    text: "A gentle chat about your body, your cycle and your life. Ten minutes, tops.",
    preview: "App preview: a short onboarding chat",
  },
  {
    n: "02",
    title: "Find your rhythm.",
    text: "We map what your sleep, hormones, gut and mind need right now.",
    preview: "App preview: your daily plan and points",
  },
  {
    n: "03",
    title: "One habit a day.",
    text: "Small enough to keep, even on the hard weeks.",
    preview: "App preview: your habit calendar",
  },
  {
    n: "04",
    title: "Be rewarded.",
    text: "Every habit you keep earns reward points redeemed with your favourite brand offers and a community to be part of.",
    preview: "App preview: the rewards store",
  },
];

/** Episode links point at the channel until individual episode URLs are provided. */
const PODCAST_FEATURE_URL = YOUTUBE_CHANNEL_URL;
const EPISODES = [
  {
    img: episode1Img,
    duration: "18m",
    title: "The luteal uglies explained: why PMS anxiety happens",
    url: YOUTUBE_CHANNEL_URL,
  },
  {
    img: episode2Img,
    duration: "37m",
    title: "Is it anxiety, ADHD or perimenopause? With Dr Agnes Simone",
    url: YOUTUBE_CHANNEL_URL,
  },
  {
    img: episode3Img,
    duration: "11m",
    title: "Your morning cortisol window: the 90-minute routine for your hormones",
    url: YOUTUBE_CHANNEL_URL,
  },
];

const COMMUNITY_PHOTOS = [
  { src: community1, wide: true },
  { src: community2, wide: false },
  { src: community3, wide: false },
  { src: community4, wide: false },
  { src: community5, wide: false },
  { src: community6, wide: true },
];

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

function scrollToWaitlist() {
  const form = document.getElementById(WAITLIST_FORM_ID);
  if (!form) return;
  form.scrollIntoView({ behavior: "smooth", block: "center" });
  form.querySelector<HTMLInputElement>("input[type=email]")?.focus({ preventScroll: true });
}

export default function HomeWaitlist() {
  usePageTitle("Habit Intelligence for Women");

  return (
    <div className="wlHome">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="wlHero">
        <img className="wlHero__img" src={heroImg} alt="" />
        <div className="wlHero__shade" aria-hidden="true" />
        <div className="wlHero__copy">
          <h1 className="wlHero__title">
            Can healthy habits be <em>rewarding?</em>
          </h1>
          <div className="wlHero__lede">
            <p className="wlHero__tagline">Healthy routines built for you.</p>
            <p className="wlHero__text">
              It learns your rhythm, helps you build a routine you'll actually keep and
              rewards you for every habit.
            </p>
          </div>
          <WaitlistForm source="home-hero" tone="dark" />
          <p className="wlHero__note">Join the waitlist. Get 2 months free.</p>
        </div>
      </section>

      {/* ── Sound familiar ───────────────────────────────────────────────── */}
      <section className="wlFamiliar">
        <p className="wlEyebrow wlEyebrow--bronze">SOUND FAMILIAR?</p>
        <h2 className="wlFamiliar__title">
          Does your wellness routine <em>sound like this?</em>
        </h2>
        <ol className="wlFamiliar__diary">
          {DIARY.map((d) => (
            <li key={d.day} className="wlFamiliar__entry">
              <span className="wlFamiliar__day">{d.day}</span>
              <span className="wlFamiliar__quote">{d.quote}</span>
            </li>
          ))}
        </ol>
        <p className="wlFamiliar__closing">
          So why does every healthy habit <em>feel so hard to keep?</em>
        </p>
      </section>

      {/* ── The evidence ─────────────────────────────────────────────────── */}
      <section className="wlEvidence">
        <div className="wlEvidence__media">
          <img className="wlEvidence__img" src={evidenceImg} alt="" />
          <div className="wlEvidence__wash" aria-hidden="true" />
          <div className="wlEvidence__intro">
            <p className="wlEyebrow wlEyebrow--blush">THE EVIDENCE</p>
            <h2 className="wlEvidence__title">
              As research reveals more about women's biology, rigid protocols no longer fit.
            </h2>
          </div>
        </div>
        <ul className="wlEvidence__stats">
          {EVIDENCE.map((s) => (
            <li key={s.value} className="wlEvidence__stat">
              <div className="wlEvidence__figure" aria-label={`${s.value}${s.unit}`}>
                <span className="wlEvidence__value" aria-hidden="true">
                  {s.value}
                </span>
                <span className="wlEvidence__unit" aria-hidden="true">
                  {s.unit}
                </span>
              </div>
              <div className="wlEvidence__detail">
                <p className="wlEvidence__text">{s.text}</p>
                <p className="wlEvidence__source">{s.source}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ── The system ───────────────────────────────────────────────────── */}
      <section className="wlSystem">
        <div className="wlSystem__left">
          <p className="wlEyebrow wlEyebrow--ink">HOW FEMVED THINKS</p>
          <h2 className="wlSystem__title">
            One life stage shifts. <em>Four things ripple.</em>
          </h2>
          <ol className="wlFlow">
            {FLOW.map((f) => (
              <li key={f.label} className="wlFlow__step">
                <img className="wlFlow__dot" src={flowDot} alt="" width={14} height={14} />
                <span className="wlFlow__label">{f.label}</span>
                <span className="wlFlow__caption">{f.caption}</span>
                <span className="wlFlow__arrow" aria-hidden="true">
                  ↓
                </span>
              </li>
            ))}
            <li className="wlFlow__step wlFlow__step--end">
              <img className="wlFlow__dot" src={flowDotEnd} alt="" width={26} height={26} />
              <span className="wlFlow__label">Your routine</span>
              <span className="wlFlow__caption">SHOULD CHANGE WHEN YOU DO</span>
            </li>
          </ol>
        </div>

        <div className="wlMap">
          <img className="wlMap__img" src={systemImg} alt="" />
          <div className="wlMap__tint" aria-hidden="true" />
          <div className="wlMap__axis wlMap__axis--v" aria-hidden="true" />
          <div className="wlMap__axis wlMap__axis--h" aria-hidden="true" />
          {STAGE_LINES.map((l) => (
            <img
              key={l.src}
              className="wlMap__line"
              src={l.src}
              alt=""
              style={
                {
                  "--cx": l.cx,
                  "--cy": l.cy,
                  "--len": l.length,
                  "--angle": `${l.angle}deg`,
                } as CssVars
              }
            />
          ))}
          <ol className="wlMap__stages" aria-label="Life stages">
            {LIFE_STAGES.map((s) => (
              <li
                key={s.name}
                className={`wlMap__stage${"flip" in s && s.flip ? " wlMap__stage--flip" : ""}`}
                style={{ "--x": s.x, "--y": s.y } as CssVars}
              >
                <img className="wlMap__dot" src={mapDot} alt="" width={14} height={14} />
                <span className="wlMap__name">{s.name}</span>
                <span className="wlMap__num">{s.n}</span>
              </li>
            ))}
          </ol>
          <span className="wlMap__caption wlMap__caption--left" aria-hidden="true">
            {"[  YOUR RHYTHM, MAPPED  ]"}
          </span>
          <span className="wlMap__caption wlMap__caption--right" aria-hidden="true">
            {"[  YOUR RHYTHM, MAPPED  ]"}
          </span>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────────── */}
      <section className="wlHow">
        <header className="wlHow__head">
          <p className="wlEyebrow wlEyebrow--bronze wlEyebrow--wide">HOW IT WORKS</p>
          <h2 className="wlHow__title">
            Here's how it moves with you. <em>And how it rewards you.</em>
          </h2>
          <p className="wlHow__sub">Four gentle steps. No 5am alarm required.</p>
        </header>
        <ol className="wlHow__steps">
          {STEPS.map((s, i) => (
            <li key={s.n} className="wlStep">
              <div
                className="wlStep__visual"
                role="img"
                aria-label={s.preview}
                style={
                  {
                    "--i": i,
                    backgroundImage: `url(${howItWorksCards})`,
                  } as CssVars
                }
              />
              <span className="wlStep__n">{s.n}</span>
              <h3 className="wlStep__title">{s.title}</h3>
              <p className="wlStep__text">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="wlHow__cta">
          <button type="button" className="wlPillButton" onClick={scrollToWaitlist}>
            JOIN THE WAITLIST
          </button>
        </div>
      </section>

      {/* ── Podcast ──────────────────────────────────────────────────────── */}
      <section className="wlPodcast">
        <p className="wlEyebrow wlEyebrow--blush wlEyebrow--tight">
          THE HER DAILY RHYTHM PODCAST
        </p>
        <h2 className="wlPodcast__title">
          Listen to our podcast. <em>Find your answers, and feel understood.</em>
        </h2>
        <p className="wlPodcast__intro">
          Honest conversations about our cyclical rhythm, with experts at the top of their
          field. The science, the wisdom and what to do first. It's how we've been learning
          what you need.
        </p>
        <div className="wlPodcast__row">
          <div className="wlPodcast__featured">
            <a
              className="wlPodcast__feature"
              href={PODCAST_FEATURE_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Watch: Your most powerful age (episode 42)"
            >
              <img className="wlPodcast__featureImg" src={podcastFeatureImg} alt="" />
              <span className="wlPodcast__play" aria-hidden="true">
                <img src={playCircle} alt="" width={72} height={72} />
                <img className="wlPodcast__playIcon" src={playIcon} alt="" width={24} height={26} />
              </span>
            </a>
            <p className="wlPodcast__caption">
              Women's bodies are cyclical. Our approach to health should be too. This is the
              science behind everything we're building.
            </p>
          </div>
          <div className="wlPodcast__episodes">
            <p className="wlPodcast__episodesHead">THE QUESTIONS YOU'VE BEEN ASKING</p>
            <ul className="wlPodcast__list">
              {EPISODES.map((ep) => (
                <li key={ep.title} className="wlEpisode">
                  <img className="wlEpisode__img" src={ep.img} alt="" />
                  <div className="wlEpisode__meta">
                    <span className="wlEpisode__duration">{ep.duration}</span>
                    <p className="wlEpisode__title">{ep.title}</p>
                    <a
                      className="wlEpisode__listen"
                      href={ep.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Listen: ${ep.title}`}
                    >
                      {"▶  LISTEN"}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── WhatsApp community ───────────────────────────────────────────── */}
      <section className="wlCommunity">
        <p className="wlEyebrow wlEyebrow--muted wlEyebrow--tight">THE FEMVED COMMUNITY</p>
        <h2 className="wlCommunity__title">
          We're not just another app. <em>We're built on our community.</em>
        </h2>
        <p className="wlCommunity__text">
          Their experiences and concerns shaped every part of it: how hormone shifts and life
          stages knock routines off course, and what it really takes to stay consistent. Come
          and be part of it.
        </p>
        <a
          className="wlRectButton"
          href={WHATSAPP_COMMUNITY_URL}
          target="_blank"
          rel="noreferrer"
        >
          JOIN US ON WHATSAPP
        </a>
        <div className="wlCommunity__mosaic">
          {COMMUNITY_PHOTOS.map((p) => (
            <img
              key={p.src}
              className={`wlCommunity__photo${p.wide ? " wlCommunity__photo--wide" : ""}`}
              src={p.src}
              alt="FemVed community members at a gathering"
              loading="lazy"
            />
          ))}
        </div>
      </section>

      {/* ── Join ─────────────────────────────────────────────────────────── */}
      <section className="wlJoin">
        <img className="wlJoin__img" src={joinImg} alt="" loading="lazy" />
        <div className="wlJoin__shade" aria-hidden="true" />
        <div className="wlJoin__copy">
          <p className="wlEyebrow wlEyebrow--blush wlEyebrow--wide">THE WAITLIST IS OPEN</p>
          <h2 className="wlJoin__title">
            No more starting again on Monday. <em>Your rhythm starts here.</em>
          </h2>
          <p className="wlJoin__sub">
            The first habit intelligence that grows with your rhythm and your day.
          </p>
          <WaitlistForm id={WAITLIST_FORM_ID} source="home-join" tone="dark" />
          <p className="wlEyebrow wlEyebrow--blush wlEyebrow--wide">
            TWO MONTHS FREE FOR THE WAITLIST
          </p>
        </div>
      </section>
    </div>
  );
}
