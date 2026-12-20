import { ArrowUp, Linkedin, Mail } from "lucide-react";

import { profile } from "~/data/resume";

export function SiteFooter() {
  return (
    <footer className="print-hidden border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="text-sm font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {profile.role} · {profile.location}
          </p>
        </div>
        <div className="flex items-center gap-5 text-sm">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-1.5 rounded-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <Mail className="size-4" aria-hidden="true" />
            Email
          </a>
          <a
            href={profile.linkedIn}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <Linkedin className="size-4" aria-hidden="true" />
            LinkedIn
          </a>
          <a
            href="#top"
            className="flex items-center gap-1.5 rounded-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
