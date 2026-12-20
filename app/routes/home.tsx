import { EducationSection } from "~/components/education-section";
import { ExperienceTimeline } from "~/components/experience-timeline";
import { Hero } from "~/components/hero";
import { SiteFooter } from "~/components/site-footer";
import { SiteHeader } from "~/components/site-header";
import { SkillsSection } from "~/components/skills-section";
import { profile } from "~/data/resume";

const siteUrl = "https://osavelieva.github.io/";
const title = `${profile.name} – ${profile.role}`;
const description =
  "Senior Frontend Developer with 10+ years of experience in Angular, React, and TypeScript, frontend leadership, AI-integrated products, and geospatial visualizations.";
const socialImage = "https://osavelieva.github.io/social-preview.png";
const socialImageAlt = title;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteUrl}#profile`,
  url: siteUrl,
  name: title,
  description,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}#person`,
    name: profile.name,
    givenName: profile.firstName,
    familyName: profile.lastName,
    url: siteUrl,
    jobTitle: profile.role,
    description: profile.summary,
    homeLocation: {
      "@type": "Place",
      name: profile.location,
    },
    sameAs: [profile.linkedIn],
    knowsAbout: [
      "Angular",
      "React",
      "TypeScript",
      "Frontend leadership",
      "AI-integrated products",
      "Geospatial visualizations",
    ],
  },
};

export function meta() {
  return [
    { title },
    { name: "description", content: description },
    { name: "author", content: profile.name },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: siteUrl },
    { property: "og:locale", content: "en_US" },
    { property: "og:site_name", content: profile.name },
    { property: "og:image", content: socialImage },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: socialImageAlt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: socialImage },
    { name: "twitter:image:alt", content: socialImageAlt },
  ];
}

export default function Home() {
  return (
    <div id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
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
