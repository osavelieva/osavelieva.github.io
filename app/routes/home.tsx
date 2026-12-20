import type { Route } from "./+types/home";
import { EducationSection } from "~/components/education-section";
import { ExperienceTimeline } from "~/components/experience-timeline";
import { Hero } from "~/components/hero";
import { SiteFooter } from "~/components/site-footer";
import { SiteHeader } from "~/components/site-header";
import { SkillsSection } from "~/components/skills-section";
import { profile } from "~/data/resume";

export function meta({}: Route.MetaArgs) {
  const title = `${profile.name} — ${profile.role}`;
  const description =
    "Senior Frontend Developer with 10+ years of experience in Angular, React, and TypeScript, frontend leadership, AI-integrated products, and geospatial visualizations.";

  return [
    { title },
    { name: "description", content: description },
    { name: "author", content: profile.name },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: "https://osavelieva.github.io/" },
    { property: "og:locale", content: "en_US" },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
}

export default function Home() {
  return (
    <div id="top">
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <ExperienceTimeline />
        <SkillsSection />
        <EducationSection />
      </main>
      <SiteFooter />
    </div>
  );
}
