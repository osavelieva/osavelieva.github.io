import { Download } from "lucide-react";
import { AccessibilityMenu } from "~/components/accessibility-menu";
import { FrogLogo } from "~/components/frog-logo";
import { ThemeToggle } from "~/components/theme-toggle";
import { Button } from "~/components/ui/button";
import { profile } from "~/data/resume";

const navigation = [
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
];

export function SiteHeader() {
  return (
    <header className="print-hidden sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <a
        href="#main-content"
        className="fixed top-3 left-3 z-[100] -translate-y-20 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground shadow-xs transition-transform group-hover:-rotate-3">
            <FrogLogo className="size-6" />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-semibold">{profile.name}</span>
            <span className="block text-xs text-muted-foreground">
              Frontend Developer
            </span>
          </span>
          <span className="sr-only">Back to top</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-sm text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <AccessibilityMenu />
          <ThemeToggle />
          <Button asChild size="sm" className="px-2.5 sm:px-3">
            <a
              href={profile.cvFile}
              download
              aria-label="Download CV as a PDF"
            >
              <Download aria-hidden="true" />
              <span className="hidden sm:inline">Download CV</span>
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
