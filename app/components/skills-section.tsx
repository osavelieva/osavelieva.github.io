import { SectionHeading } from "~/components/section-heading";
import { Badge } from "~/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { skillGroups } from "~/data/resume";

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 border-y bg-secondary/10">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading
          eyebrow="Capabilities"
          title="Tools I reach for"
          description="A practical toolkit shaped by product work, technical leadership, and a long-standing focus on usable interfaces."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Card
              key={group.name}
              className="gap-4 bg-card/90 py-5 shadow-xs transition-[border-color,box-shadow] hover:border-primary/60 hover:shadow-sm"
            >
              <CardHeader className="px-5">
                <CardTitle className="flex items-center gap-2.5 text-sm">
                  <span
                    className={`size-2.5 rounded-full ${
                      index % 3 === 0
                        ? "bg-primary"
                        : index % 3 === 1
                          ? "bg-secondary"
                          : "bg-accent"
                    }`}
                    aria-hidden="true"
                  />
                  {group.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2 px-5">
                {group.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="bg-background/60 font-normal"
                  >
                    {skill}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
