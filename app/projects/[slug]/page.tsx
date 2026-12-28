import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects, kakkoiScreens } from "../../project-data";
import DockUICaseStudy from "./DockUICaseStudy";
import MetadataTranslatorCaseStudy from "./MetadataTranslatorCaseStudy";
import SoberTrackerCaseStudy from "./SoberTrackerCaseStudy";
import "./case-study.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((project) => !project.listing).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug && !item.listing);
  return project ? { title: `${project.title} — Maicol`, description: project.overview } : {};
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug && !item.listing);
  if (!project) notFound();
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <main className="case-study">
      <nav className="case-nav" aria-label="Case study navigation">
        <Link className="signature" href="/">Maicol Cabreja</Link>
        <Link href="/#work">All projects</Link>
      </nav>
      <article>
        <header className={`case-header${project.slug === "kakkoi" || project.slug === "dockui" || project.slug === "sober-tracker" || project.slug === "metadata-translator" ? " case-header-centered" : ""}`}>
          <div className="case-app-icon" aria-hidden="true">{project.image ? <Image src={project.image} alt="" width={80} height={80} priority /> : project.icon}</div>
          {project.slug !== "dockui" && <p className="case-eyebrow">Product design &amp; development · {project.dates}</p>}
          <h1>{project.title}</h1>
          <p className="case-caption">{project.caption}</p>
          {project.slug !== "dockui" && <ul className="case-tags" aria-label="Technologies">{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul>}
        </header>
        <div className="case-body">
          {project.slug === "dockui" ? <DockUICaseStudy /> : project.slug === "sober-tracker" ? <SoberTrackerCaseStudy /> : project.slug === "metadata-translator" ? <MetadataTranslatorCaseStudy /> : <>
          {project.slug === "kakkoi" && (
            <div className="kakkoi-gallery">
              {kakkoiScreens.map(({src, alt}) => (
                <a key={src} href={src}><Image src={src} alt={alt} width={900} height={1948} unoptimized /></a>
              ))}
            </div>
          )}
          <section><p className="case-eyebrow">Overview</p><h2>The product</h2><p>{project.overview}</p></section>
          <section><p className="case-eyebrow">The problem</p><h2>A more focused workflow</h2><p>{project.challenge}</p></section>
          <section><p className="case-eyebrow">My contribution</p><h2>Design &amp; engineering</h2>{project.sections.map((section) => <div className="case-detail" key={section.title}><h3>{section.title}</h3><p>{section.text}</p></div>)}</section>
          {project.slug === "kakkoi" && (
            <section className="kakkoi-learn">
              <div>
                <p className="case-eyebrow">Learn</p>
                <h2>Follow the quiz map</h2>
                <p>Start with money basics and work your way toward credit. Each quiz unlocks the next stop on the map. Finish the unit challenge to open the treasure chest.</p>
              </div>
              <a href="/images/kakkoi/learn.webp">
                <Image src="/images/kakkoi/learn.webp" alt="Kakkoi’s Learn map showing the first quiz, locked lessons and a treasure chest before the Credit unit" width={900} height={1948} unoptimized />
              </a>
            </section>
          )}
          {project.slug === "kakkoi" && <Link className="case-privacy" href="/kakeibo/privacy-policy/">Privacy policy</Link>}
          </>}
        </div>
      </article>
      <footer className="case-footer">
        <div className="case-navigation">
          <div>
            <p className="case-eyebrow">Next project</p>
            <Link className="case-next" href={nextProject.listing ?? `/projects/${nextProject.slug}`}>{nextProject.title}</Link>
          </div>
          <Link className="case-all" href="/#work">All projects</Link>
        </div>
      </footer>
    </main>
  );
}
