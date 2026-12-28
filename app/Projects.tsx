"use client";

import { useLayoutEffect, useRef, useState } from "react";

import Image from "next/image";
import { kakkoiScreens, type Project } from "./project-data";

const screenshots: Record<string, { src: string; alt: string }[]> = {
  kakkoi: kakkoiScreens,
  dockui: [
    { src: "/images/dockui/layers.png", alt: "DockUI visual editor with its component layers panel" },
    { src: "/images/dockui/code-generation.png", alt: "SwiftUI source code generated from a DockUI design" },
    { src: "/images/dockui/sf-symbols.png", alt: "DockUI’s searchable SF Symbols browser" },
  ],
  "metadata-translator": [
    { src: "/images/metadata-translator/translation.png", alt: "Metadata Translator translating App Store subtitles across languages" },
    { src: "/images/metadata-translator/publishing.png", alt: "Successfully saved metadata across 50 localizations" },
    { src: "/images/metadata-translator/apps.png", alt: "Metadata Translator’s connected apps list" },
  ],
  "sober-tracker": [
    { src: "/images/sober-tracker/journey.png", alt: "Sober Tracker journey view with personal milestones and progress" },
    { src: "/images/sober-tracker/today.png", alt: "Sober Tracker today view with a live sobriety counter and check-in" },
    { src: "/images/sober-tracker/journal.png", alt: "Sober Tracker journal view with reflection prompts and a seven-day streak" },
  ],
};

export default function Projects({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLDivElement>(null);

  function advance(direction: number) {
    const element = track.current;
    if (!element) return;
    const cards = Array.from(element.children) as HTMLElement[];
    const padding = parseFloat(getComputedStyle(element).paddingLeft);
    const offsets = cards.map((card) => card.offsetLeft - padding);
    const target = direction > 0
      ? offsets.find((offset) => offset > element.scrollLeft + 2)
      : offsets.reverse().find((offset) => offset < element.scrollLeft - 2);
    const atEnd = element.scrollLeft + element.clientWidth >= element.scrollWidth - 2;
    element.scrollTo({
      left: direction > 0 && atEnd ? 0 : target ?? element.scrollWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section className="shelf" id="work" aria-labelledby="projects-heading">
      <div className="shelf-heading wrap">
        <h2 id="projects-heading">Projects <sup>({String(projects.length).padStart(2, "0")})</sup></h2>
        <div>
          <button aria-label="Previous project" onClick={() => advance(-1)}>Prev</button>
          <button aria-label="Next project" onClick={() => advance(1)}>Next</button>
        </div>
      </div>
      <div
        className="deck"
        id="project-track"
        ref={track}
        tabIndex={0}
        role="region"
        aria-label="Projects. Scroll horizontally to explore."
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            advance(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} number={index + 1} total={projects.length} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, number, total }: { project: Project; number: number; total: number }) {
  const [flipped, setFlipped] = useState(false);
  const title = project.title.split(":")[0].replace(" - Translate", "");
  const shots = screenshots[project.slug];
  const platform = project.slug === "string-catalog-translate" ? "macOS" : "iOS";
  const serial = [number, total].map(n => String(n).padStart(3, "0")).join(" / ");

  const activeButton = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);

  useLayoutEffect(() => {
    if (restoreFocus.current) {
      activeButton.current?.focus({ preventScroll: true });
      restoreFocus.current = false;
    }
  }, [flipped]);

  function actions(back: boolean) {
    return (
      <div className="card-actions">
        <a href={project.listing ?? `/projects/${project.slug}/`}
          aria-label={project.listing ? `View ${project.title} on the App Store` : `Read the ${project.title} case study`}>
          {project.listing ? "App Store" : "Case study"}
        </a>
        <button type="button" ref={flipped === back ? activeButton : null}
          aria-label={`Flip ${title} card`} aria-pressed={back}
          onClick={event => {
            restoreFocus.current = event.currentTarget === document.activeElement;
            setFlipped(!back);
          }}>
          {back ? "Front" : "Flip"}
        </button>
      </div>
    );
  }

  return (
    <article className="collectible" data-project={project.slug} data-flipped={flipped}
      onPointerMove={event => {
        if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const rect = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--shine", (event.clientX - rect.left) / rect.width * 100 + "%");
      }}
      onPointerLeave={event => event.currentTarget.style.removeProperty("--shine")}>
      <div className="card-turn">
        <div className="card-face" inert={flipped}>
          <div className="card-name">
            <Image src={project.image} alt="" width={42} height={42} />
            <h3>{title}</h3>
            <span>{platform}</span>
          </div>
          <div className="card-art">
            {shots ? shots.map(({ src, alt }) => (
              <Image key={src} src={src} alt={alt} width={943} height={2048} />
            )) : <Image className="desktop-art" src="/images/string-catalog/editor.png" alt="String Catalog editor" width={960} height={620} />}
          </div>
          <div className="card-copy">
            <div className="card-meta">
              <span>{project.dates}</span>
              <span aria-hidden="true">✦ ✦ ✦</span>
            </div>
            <p>{project.caption}</p>
          </div>
          <div className="card-print"><i aria-hidden="true" />{serial}</div>
          {actions(false)}
        </div>
        <div className="card-face card-back" inert={!flipped}>
          <div className="card-name"><h3>{title}</h3><span>{platform}</span></div>
          <div className="card-copy">
            <h4>Features</h4>
            <ul>{project.steps.map(step => <li key={step}>{step}</li>)}</ul>
            <h4>Tech stack</h4>
            <p>{project.technologies.join(" · ")}</p>
          </div>
          <div className="card-print"><i aria-hidden="true" />{serial}</div>
          {actions(true)}
        </div>
      </div>
    </article>
  );
}
