import { CalendarDays } from "lucide-react";
import { SectionHeading } from "~/components/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "~/components/ui/accordion";
import { Badge } from "~/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { experiences, type Experience } from "~/data/resume";

const recentRoles = experiences.slice(0, 3);
const earlierRoles = experiences.slice(3);

function Period({ children }: { children: string }) {
  return (
    <Badge variant="outline" className="gap-1.5 font-mono text-xs font-normal">
      <CalendarDays className="size-3.5" aria-hidden="true" />
      {children}
    </Badge>
  );
}

function RoleDetails({ role }: { role: Experience }) {
  return (
    <div>
      <ul className="space-y-3">
        {role.achievements.map((achievement) => (
          <li
            key={achievement}
            className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
          >
            <span
              className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-primary"
              aria-hidden="true"
            />
            <span>{achievement}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
        {role.technologies.map((technology) => (
          <Badge
            key={technology}
            variant="secondary"
            className="font-normal"
          >
            {technology}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function TimelineDot({ earlier = false }: { earlier?: boolean }) {
  return (
    <span
      className={`absolute top-8 left-0 size-[15px] rounded-full border-[3px] border-background ring-1 ring-border ${
        earlier ? "bg-secondary" : "bg-primary"
      }`}
      aria-hidden="true"
    />
  );
}

export function ExperienceTimeline() {
  return (
    <section id="experience" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading
          eyebrow="Career"
          title="Experience"
          description="From responsive interfaces and complex map visualizations to frontend leadership and GenAI-powered products."
        />

        <div className="relative">
          <div
            className="absolute top-8 bottom-8 left-[7px] w-px bg-border"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {recentRoles.map((role) => (
              <article key={role.id} className="relative pl-8 sm:pl-10">
                <TimelineDot />
                <Card className="gap-5 border-border/80 shadow-sm transition-shadow hover:shadow-md">
                  <CardHeader className="gap-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <CardTitle className="text-xl leading-snug text-balance sm:text-2xl">
                          <h3>{role.position}</h3>
                        </CardTitle>
                        <p className="mt-1.5 font-medium">{role.company}</p>
                      </div>
                      <Period>{role.period}</Period>
                    </div>
                    <CardDescription className="leading-relaxed">
                      {role.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <RoleDetails role={role} />
                  </CardContent>
                </Card>
              </article>
            ))}
          </div>

          <p className="mt-10 mb-4 pl-8 font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase sm:pl-10">
            Earlier roles
          </p>
          <Accordion
            type="multiple"
            className="space-y-4"
            aria-label="Earlier roles"
          >
            {earlierRoles.map((role) => (
              <AccordionItem
                key={role.id}
                value={role.id}
                className="relative border-b-0 pl-8 sm:pl-10"
              >
                <TimelineDot earlier />
                <div className="overflow-hidden rounded-xl border bg-card shadow-sm transition-shadow hover:shadow-md">
                  <AccordionTrigger className="rounded-none px-5 py-5 hover:bg-muted/20 hover:no-underline sm:px-6">
                    <div className="grid gap-3 pr-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                      <div>
                        <p className="text-base font-semibold text-balance">
                          {role.position}
                        </p>
                        <p className="mt-1 text-sm font-normal text-muted-foreground">
                          {role.company}
                        </p>
                      </div>
                      <Period>{role.period}</Period>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-5 pt-1 pb-5 sm:px-6 sm:pb-6">
                    <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                      {role.description}
                    </p>
                    <RoleDetails role={role} />
                  </AccordionContent>
                </div>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
