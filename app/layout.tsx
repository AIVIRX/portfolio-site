import type { Metadata } from "next";
import Script from "next/script";
import ScrollReveal from "./ScrollReveal";
import "./globals.css";
import "./hero.css";
import "./glance.css";
import "./glance-fix.css";
import "./color-system.css";
import "./footer-icons.css";
import "./hero-icons.css";
import "./footer-linkedin.css";
import "./instagram-icons.css";
import "./social-style.css";
import "./footer-social-fix.css";
import "./footer-instagram.css";
import "./social-sizing.css";
import "./hero-type.css";
import "./typography.css";
import "./avatar.css";
import "./projects.css";
import "./tech-stack.css";
import "./contact.css";
import "./scroll-reveal.css";
import "./wordmark.css";
import "./anton.css";

export const metadata: Metadata = {
  title: "Maicol Cabreja — Developer & Product Designer",
  description: "Explore Maicol Cabreja’s iOS and macOS projects, Swift and SwiftUI experience, product design work, and résumé.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <ScrollReveal />
        <Script
          async
          src="https://cdn.telemetrydeck.com/websdk/telemetrydeck.min.js"
          data-app-id="1E14E3D0-A994-4A42-84BB-AA2084B03D48"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
