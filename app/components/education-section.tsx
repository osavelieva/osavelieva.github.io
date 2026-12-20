import {
  ArrowUpRight,
  CalendarDays,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { SectionHeading } from "~/components/section-heading";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { education, profile } from "~/data/resume";

export function EducationSection() {
  return (
    <section id="education" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading
          eyebrow="Background"
          title="Education"
          description="Formal education alongside years of hands-on product development."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="shadow-sm">
            <CardHeader className="flex flex-row gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/70">
                <GraduationCap className="size-6" aria-hidden="true" />
              </span>
              <div className="space-y-2">
                <CardTitle className="text-xl leading-snug">
                  {education.institution}
                </CardTitle>
                <CardDescription className="text-base leading-relaxed text-foreground">
                  {education.degree}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <MapPin className="size-4" aria-hidden="true" />
                {education.location}
              </span>
              <span className="flex items-center gap-2">
                <CalendarDays className="size-4" aria-hidden="true" />
                {education.period}
              </span>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden bg-primary/25 shadow-sm">
            <div
              className="absolute -right-10 -bottom-14 size-40 rounded-full bg-secondary/35 blur-2xl"
              aria-hidden="true"
            />
            <CardHeader className="relative">
              <CardTitle className="text-2xl tracking-tight">
                Let’s build something useful.
              </CardTitle>
              <CardDescription className="max-w-md leading-relaxed text-foreground/70">
                Get in touch to talk about frontend development, AI-integrated
                products, and thoughtful user experiences.
              </CardDescription>
            </CardHeader>
            <CardContent className="relative flex flex-wrap gap-3">
              <Button asChild>
                <a href={`mailto:${profile.email}`}>
                  <Mail aria-hidden="true" />
                  Send an email
                </a>
              </Button>
              <Button asChild variant="outline" className="bg-card/70">
                <a
                  href={profile.linkedIn}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin aria-hidden="true" />
                  LinkedIn
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
