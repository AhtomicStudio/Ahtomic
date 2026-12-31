import React from "react";
import { m } from "motion/react";
import { revealProps } from "./motion";
import { Badge } from "../components/display/Badge";
import { Button } from "../components/forms/Button";
import { Page } from "./shared";
import "./snapacat.css";

// SnapaCat showcase, shown at /work/snapacat instead of the generic project
// page. It is a teaser on purpose: every picture is a flattened crop and the
// copy says what the game is, never how it works. Keep prices, item lists,
// scanner details and unreleased plans off this page.
const ASSETS = "/assets/portfolio/snapacat/";

// Scenes come in two widths: 1280 for small screens, 2432 (-lg) for the rest.
const widths = (name) => `${ASSETS}${name}.webp 1280w, ${ASSETS}${name}-lg.webp 2432w`;

const LIGHTS = [
  { id: "day", label: "Day" },
  { id: "dusk", label: "Dusk" },
  { id: "night", label: "Night" },
];

const BEATS = [
  ["Snap", "Photograph a cat you meet, or the one on your sofa."],
  ["Meet", "It becomes a small, cozy character. You give it a name and a page of its own."],
  ["Visit", "It turns up in a place you decorate, to eat, nap and get in the way."],
];

const systemReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// A silent, looping screen capture. It plays only while on screen, stays on
// its poster when motion is reduced, and always has a visible pause control.
function Clip({ name, width, height, label, motionOff, className = "" }) {
  const ref = React.useRef(null);
  const userPaused = React.useRef(false);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    const video = ref.current;
    if (motionOff || systemReducedMotion()) {
      userPaused.current = true;
      video.pause();
      return undefined;
    }
    userPaused.current = false;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (!userPaused.current) video.play().catch(() => {}); // autoplay refused: the poster stays
    }, { threshold: 0.25 });
    io.observe(video);
    return () => io.disconnect();
  }, [motionOff]);

  const toggle = () => {
    const video = ref.current;
    userPaused.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className={`sc-clip ${className}`}>
      <video
        ref={ref} width={width} height={height} poster={`${ASSETS}${name}.webp`} src={`${ASSETS}${name}.mp4`}
        muted loop playsInline preload="none" role="img" aria-label={label}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      />
      <button type="button" className="sc-clip__toggle" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} clip: ${label}`}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
          {playing
            ? <><rect x="2.5" y="2" width="3" height="10" rx="1" /><rect x="8.5" y="2" width="3" height="10" rx="1" /></>
            : <path d="M4 2.4v9.2a.6.6 0 0 0 .9.5l7.2-4.6a.6.6 0 0 0 0-1L4.9 1.9a.6.6 0 0 0-.9.5z" />}
        </svg>
      </button>
    </div>
  );
}

// The ship from morning to night. Night falls once by itself, then the light
// is the visitor's to change.
function Ship({ motionOff, children }) {
  const [light, setLight] = React.useState("day");
  const [ready, setReady] = React.useState(false); // dusk and night load after the first paint
  const touched = React.useRef(false);

  React.useEffect(() => {
    setReady(true);
    if (motionOff || systemReducedMotion()) return undefined;
    const step = (id) => () => { if (!touched.current) setLight(id); };
    const timers = [setTimeout(step("dusk"), 1800), setTimeout(step("night"), 3800)];
    return () => timers.forEach(clearTimeout);
  }, [motionOff]);

  const current = LIGHTS.findIndex((l) => l.id === light);
  const choose = (id) => { touched.current = true; setLight(id); };

  return (
    <section className="sc-hero" aria-label="SnapaCat">
      <div className="sc-hero__scene" role="img" aria-label="A pirate ship crewed by cats, with a treasure chest full of fish.">
        {/* Later light sits on top of earlier light, so no fade ever flashes back to day */}
        {LIGHTS.map((l, i) => (i === 0 || ready) && (
          <img key={l.id} src={`${ASSETS}ship-${l.id}.webp`} srcSet={widths(`ship-${l.id}`)} sizes="max(100vw, 900px)" alt="" width="1280" height="842" data-on={String(i <= current)} fetchpriority={i === 0 ? "high" : "low"} />
        ))}
      </div>
      <div className="sc-hero__body">
        <Page>
          <div className="sc-hero__row">
            <div>{children}</div>
            <div className="sc-lights" role="group" aria-label="Time of day on the ship">
              {LIGHTS.map((l) => (
                <button key={l.id} type="button" aria-pressed={l.id === light} onClick={() => choose(l.id)}>{l.label}</button>
              ))}
            </div>
          </div>
        </Page>
      </div>
    </section>
  );
}

function Place({ name, line, className = "", delay = 0, children }) {
  return (
    <m.figure {...revealProps(delay)} className={`sc-place ${className}`}>
      {children}
      <figcaption><strong>{name}</strong><span>{line}</span></figcaption>
    </m.figure>
  );
}

const Dot = () => <span className="sc-dot">.</span>;

export function SnapacatPage({ go, project, motionOff }) {
  return (
    <div className="sc">
      <Ship motionOff={motionOff}>
        <div className="sc-title">
          <h1>SnapaCat<Dot /></h1>
          {project.live ? <Badge tone="positive" dot>Live</Badge> : <Badge tone="warning" dot>In progress</Badge>}
        </div>
        <p className="sc-hero__line">Your real cat, drawn.</p>
        <p className="sc-hero__sub">A cozy Android game about the cats you already know. Designed and built by us.</p>
      </Ship>

      <Page>
        <section className="sc-beats">
          <Clip name="snap-clip" width={720} height={1600} motionOff={motionOff} className="sc-beats__phone" label="The SnapaCat camera taking a photo of a sleepy ginger cat, then showing it as a small orange tabby character" />
          <div>
            <h2>Snap a cat. Keep the company<Dot /></h2>
            <dl>
              {BEATS.map(([term, text]) => (
                <div key={term}><dt>{term}</dt><dd>{text}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="sc-places">
          <h2>Somewhere for them to be<Dot /></h2>
          <p className="sc-lede">Each place is painted by the hour, with its own light, its own jokes and somewhere good to sleep.</p>
          <div className="sc-places__grid">
            <Place name="Cardboard Moon" line="They went in a box. Now they float up onto things." className="sc-place--moon">
              <img src={`${ASSETS}moon.webp`} srcSet={widths("moon")} sizes="(max-width: 1200px) 100vw, 1200px" width="1280" height="758" loading="lazy" alt="A moon base made of cardboard boxes, with a three-eyed mouse in a crater" />
            </Place>
            <Place name="The Loaf House" line="Thirteen to the dozen. One of them is asleep." className="sc-place--bakery">
              <Clip name="bakery-clip" width={720} height={760} motionOff={motionOff} label="Cats wandering around a bakery while another cat kneads dough" />
            </Place>
            <Place name="Aquarium After Hours" line="The fish waited all day to see the cats." className="sc-place--aquarium" delay={90}>
              <Clip name="aquarium-clip" width={540} height={752} motionOff={motionOff} label="Rows of fish in a tank watching cats walk past at night" />
            </Place>
          </div>
        </section>
      </Page>

      <section className="sc-play">
        <Page>
          <div className="sc-play__grid">
            <div className="sc-play__copy">
              <h2>Small things to do with a cat.</h2>
              <p>Shove everything off a shelf while another cat keeps watch.</p>
              <p>Or make a scrapbook page, stickers and all, for the one who only came in because it rained.</p>
            </div>
            <Clip name="arcade-clip" width={440} height={920} motionOff={motionOff} className="sc-play__game" label="A paw pushing a clock, a vase and a ball of yarn off a shelf" />
            <img className="sc-play__page" src={`${ASSETS}scrapbook.webp`} width="488" height="740" loading="lazy" alt="A scrapbook page with cat stickers and a note: Rained all morning. Gave in after one tuna" />
          </div>
        </Page>
      </section>

      <Page>
        <section className="sc-private">
          <h2>No map. No GPS<Dot /></h2>
          <p>SnapaCat never asks where you are. Places are names you type, so nothing in the game points to where a real cat lives.</p>
        </section>

        <section className="sc-cta">
          <p>Have an app in mind? Tell us what it should do.</p>
          <div className="btn-row">
            <Button variant="primary" size="lg" onClick={() => go("Contact")}>Start a project</Button>
            <Button variant="secondary" size="lg" onClick={() => go("Work")}>Back to work</Button>
          </div>
        </section>
      </Page>
    </div>
  );
}
