import {
  ArrowUpRight,
  Download,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Separator } from "~/components/ui/separator";
import { profile } from "~/data/resume";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden" aria-labelledby="hero-title">
      <div className="hero-dots absolute inset-0 -z-20" aria-hidden="true" />
      <div
        className="absolute -top-20 right-[8%] -z-10 size-56 rounded-full bg-accent/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-[3%] -z-10 size-48 rounded-full bg-secondary/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center lg:gap-16">
        <div>
          <Badge
            variant="outline"
            className="mb-6 gap-1.5 border-primary/50 bg-card/75 px-3 py-1.5 text-xs font-medium shadow-xs"
          >
            <Sparkles className="size-3.5" aria-hidden="true" />
            10+ years of building for the web
          </Badge>
          <h1
            id="hero-title"
            className="max-w-3xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-6xl"
          >
            {profile.firstName}{" "}
            <span className="relative isolate inline-block">
              {profile.lastName}
              <span
                className="absolute right-0 -bottom-1 left-0 -z-10 h-3 -rotate-1 rounded-full bg-primary/65 sm:h-4"
                aria-hidden="true"
              />
            </span>
          </h1>
          <p className="mt-5 text-xl font-medium text-muted-foreground sm:text-2xl">
            {profile.role}
          </p>
          <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            {profile.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="shadow-sm">
              <a href={profile.cvFile} download>
                <Download aria-hidden="true" />
                Download CV
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-card/70">
              <a
                href={profile.linkedIn}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin aria-hidden="true" />
                Connect on LinkedIn
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>

        <Card className="relative bg-card/85 shadow-md backdrop-blur-sm">
          <div
            className="absolute -top-3 -right-3 size-10 rotate-12 rounded-xl border-2 border-background bg-accent shadow-sm"
            aria-hidden="true"
          />
          <CardHeader>
            <CardTitle className="text-xl">Let’s connect</CardTitle>
            <CardDescription>
              Find me online or drop a message directly.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center gap-3 text-sm">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                <MapPin className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Based in</p>
                <p className="font-medium">{profile.location}</p>
              </div>
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center gap-3 rounded-lg text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary/60">
                <Mail className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="truncate font-medium group-hover:underline">
                  {profile.email}
                </p>
              </div>
            </a>
            <a
              href={profile.linkedIn}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-lg text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/60">
                <Linkedin className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">LinkedIn</p>
                <p className="truncate font-medium group-hover:underline">
                  in/osavelieva
                </p>
              </div>
            </a>
            <Separator />
            <div>
              <p className="mb-3 text-xs font-medium text-muted-foreground">
                Core toolkit
              </p>
              <div className="flex flex-wrap gap-2">
                {["Angular", "React", "TypeScript"].map((technology) => (
                  <Badge key={technology} variant="secondary">
                    {technology}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
