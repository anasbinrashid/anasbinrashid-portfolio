import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";

const links = [
  { href: profile.github, icon: Github, label: "GitHub" },
  { href: profile.linkedin, icon: Linkedin, label: "LinkedIn" },
  { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
];

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">
        <p className="text-muted-foreground/40 font-mono text-xs" aria-hidden="true">
          {"/* built with Next.js, Tailwind CSS and too much caffeine */"}
        </p>

        <div className="flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.label !== "Email" ? "_blank" : undefined}
              rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
              className="group text-muted-foreground hover:text-primary transition-colors duration-300"
              aria-label={link.label}
            >
              <link.icon className="w-5 h-5 group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-300" />
            </a>
          ))}
        </div>

        <div className="text-center">
          <p className="text-muted-foreground text-sm font-mono">
            Designed &amp; Built by {profile.name} · © {new Date().getFullYear()}
          </p>
          <p className="text-muted-foreground/40 font-mono text-xs mt-1" aria-hidden="true">
            {"return 0; // exit(SUCCESS)"}
          </p>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowUp className="w-3.5 h-3.5" /> back to top
        </a>

        <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" aria-hidden="true" />
      </div>
    </footer>
  );
}
