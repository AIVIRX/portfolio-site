"use client";

import Image from "next/image";
import { useState } from "react";

const messages = [
  "It worked on my machine.",
  "One more tiny adjustment.",
  "Currently overthinking this pixel.",
  "Powered by coffee and Cmd+Z.",
  "Yes, the spacing is intentional.",
  "Just one more side project…",
];

export function Badge() {
  const points = Array.from({length: 32}, (_, i) => {
    const r = i % 2 ? 38 : 49;
    return [Math.round(50 + r * Math.cos(i * Math.PI / 16)), Math.round(50 + r * Math.sin(i * Math.PI / 16))].join(",");
  });
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="badge-art">
      <polygon points={points.join(" ")} fill="var(--indigo-light)" stroke="#101010" strokeWidth="1.2"/>
      <path d="M27 51C34 79 66 79 73 51M35 33l10 12m0-12L35 45m20-12 10 12m0-12L55 45" stroke="#101010" fill="none" strokeWidth="5" strokeLinecap="round"/>
    </svg>
  );
}

export default function Avatar() {
  const [back, flip] = useState(false);
  const [index, setIndex] = useState(0);

  return (
    <div className="pass-area">
      <button type="button" className="pass" aria-pressed={back}
        aria-label={back ? messages[index] + " Flip to portrait" : "Maicol’s illustrated ID. Flip for a thought"}
        onClick={() => {
          if (back) setIndex((index + 1) % messages.length);
          flip(!back);
        }}
        onPointerMove={event => {
          if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          const card = event.currentTarget;
          const bounds = card.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width;
          const y = (event.clientY - bounds.top) / bounds.height;
          card.style.setProperty("--rx", (0.5 - y) * 18 + "deg");
          card.style.setProperty("--ry", (x - 0.5) * 22 + "deg");
          card.style.setProperty("--glint", x * 100 + "%");
        }}
        onPointerLeave={event => event.currentTarget.removeAttribute("style")}>
        <span className="pass-tilt">
          <span className="pass-turn">
            <span className="foil-side front">
              <span className="pass-top">Developer ID <span>№ 001</span></span>
              <span className="illustration">
                <Image src="/images/maicol-portrait.png" alt="" width={480} height={480} priority />
                <span className="crosses" aria-hidden="true">✦</span>
              </span>
              <span className="id-strip"><span>Maicol Cabreja</span><i /></span>
              <Badge />
            </span>
            <span className="foil-side reverse"><span>Behind the scenes</span><strong>{messages[index]}</strong><span>Maicol Cabreja</span></span>
          </span>
        </span>
      </button>
    </div>
  );
}
