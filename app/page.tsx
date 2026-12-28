import Projects from "./Projects";
import { projects } from "./project-data";
import TechStack from "./TechStack";
import Avatar from "./Avatar";
import "./portfolio.css";

import PortfolioFooter, { github, linkedin, mail } from "./PortfolioFooter";

export default function Home() {
  return (
    <main className="folio" id="home">
      <div className="mast">
        <nav className="folio-nav wrap" aria-label="Main navigation">
          <a className="signature" href="#home">Maicol Cabreja</a>
          <div className="directory">
            <a href="#work">Projects</a>
            <a href="#stack">Tech stack</a>
            <a href="/resume.pdf">Résumé</a>
          </div>
          <a className="say" href={mail}>Say hello</a>
        </nav>
        <section className="intro-grid wrap" aria-label="About me">
          <div className="identity">
            <h1>iOS <span>Developer</span></h1>
            <p className="role">Swift · SwiftUI · Product design</p>
            <div className="links">
              <a className="visit" href="#work">View projects</a>
              <a className="circle-link" href={github} aria-label="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.2-3.37-1.2-.46-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .08 1.53 1.06 1.53 1.06.9 1.56 2.35 1.11 2.92.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.32 9.32 0 0112 6.9c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.06.36.32.68.93.68 1.88 0 1.36-.01 2.46-.01 2.8 0 .27.18.59.69.49A10.23 10.23 0 0022 12.23C22 6.58 17.52 2 12 2Z" fill="currentColor" /></svg></a>
              <a className="circle-link" href={linkedin} aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 3h18v18H3z"/><path fill="#151515" d="M6 9h2.5v9H6zm1.25-4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 1 1 0-3zM10 9h2.5v1.2c1.5-2.4 5.5-2.1 5.5 2.6V18h-2.5v-5c0-2.5-3-2.5-3 0v5H10z"/></svg>
              </a>
            </div>
          </div>
          <Avatar />
        </section>
      </div>
      <Projects projects={projects} />
      <TechStack />
      <PortfolioFooter />
    </main>
  );
}
