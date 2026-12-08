"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";
import { Grainient } from "./Grainient";
import { resumePath } from "@/lib/portfolioData";

const NOW = [
  { n: "01", t: "Agriculture SLM", d: "AIISC · pre-training" },
  { n: "02", t: "Cryptography", d: "Applied + protocol design" },
  { n: "03", t: "Mech interpretability", d: "Probing model internals" },
];

// Paper tones per theme, so text contrast holds over the grain.
const HERO_BG = {
  light: { color1: "#EBE7DD", color2: "#F4F1EA", color3: "#D8D2C5" },
  dark: { color1: "#222222", color2: "#1A1A1A", color3: "#374151" },
} as const;

function subscribeDark(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export function KineticHero() {
  const reduced = useReducedMotion();
  const isDark = useSyncExternalStore(
    subscribeDark,
    () => document.documentElement.classList.contains("dark"),
    () => false
  );
  const palette = isDark ? HERO_BG.dark : HERO_BG.light;
  // The server can't know the theme, so wait for the client before starting
  // WebGL: one canvas in the right colours, not a light one torn down at once.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  return (
    <div className="hero-wrap">
      {mounted && !reduced && (
        <div className="hero-bg" aria-hidden="true">
          <Grainient
            key={isDark ? "dark" : "light"}
            color1={palette.color1}
            color2={palette.color2}
            color3={palette.color3}
            timeSpeed={0.25}
            colorBalance={0.0}
            warpStrength={1.0}
            warpFrequency={5.0}
            warpSpeed={2.0}
            warpAmplitude={50.0}
            blendAngle={0.0}
            blendSoftness={0.05}
            rotationAmount={500.0}
            noiseScale={2.0}
            grainAmount={0.1}
            grainScale={2.0}
            grainAnimated={false}
            contrast={1.1}
            gamma={1.0}
            saturation={0.7}
            centerX={0.0}
            centerY={0.0}
            zoom={0.9}
          />
        </div>
      )}
    <div className="hero">
      <div className="hero-stage">
        <div className="hero-copy">
          <p className="hero-role">
            Research intern at AIISC, University of South Carolina · LFX ’26 mentee, Hyperledger Cello
          </p>
          <h1 className="hero-display">I train small language models, then take them <em>apart.</em></h1>
          <p className="hero-dek">
            Pre-training a 140M-parameter agriculture SLM at AIISC, with a neurosymbolic layer that
            checks its answers against India-Agri-KG, a knowledge graph of 784 districts.
          </p>

          <a
            href="https://openreview.net/forum?id=mSc2Zx13f6"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-paper"
          >
            <span className="hero-paper__meta">Preprint · first author</span>
            <span className="hero-paper__title">Navigate, Don’t Generate</span>
            <span className="hero-paper__venue">
              NeurIPS 2026, AI4Good Workshop · <span className="hero-paper__link">OpenReview ↗</span>
            </span>
          </a>

          <div className="hero-actions">
            <a href={resumePath} target="_blank" rel="noreferrer" className="btn-primary">
              Resume (PDF)
            </a>
            <a href="#projects" className="hero-secondary">
              Selected work ↓
            </a>
          </div>
        </div>

        <figure className="hero-media cine">
          <Image
            src="/portfolio_image.jpeg"
            alt="Pranav Dhiran"
            width={720}
            height={900}
            priority
            sizes="(max-width: 1024px) 100vw, 360px"
            className="hero-media-img"
          />
        </figure>
      </div>

      <div className="hero-now">
        <span className="hero-now__label">Now</span>
        <ol className="hero-now__list">
          {NOW.map((item) => (
            <li key={item.n} className="hero-now__item">
              <span className="hero-now__t">
                <span className="hero-now__n">{item.n}</span> {item.t}
              </span>
              <span className="hero-now__d">{item.d}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
    </div>
  );
}
