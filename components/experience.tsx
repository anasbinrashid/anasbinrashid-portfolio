"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Calendar, GitBranch, GitCommit, MapPin } from "lucide-react";
import { useStaggerReveal } from "@/hooks/use-animations";
import { experiences } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

/** Stable fake "commit hash" so server and client render the same value. */
function commitId(input: string): string {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash.toString(16).padStart(7, "0").slice(0, 7);
}

/** Tab height in px — must match the `h-12` class on each tab button. */
const TAB_HEIGHT = 48;

export function Experience() {
  const [active, setActive] = useState(0);
  const tabs = useStaggerReveal(experiences.length, 0.1, 100);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const job = experiences[active];
  const commitCount = job.roles.reduce((n, r) => n + r.points.length, 0);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    let next = active;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (active + 1) % experiences.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (active - 1 + experiences.length) % experiences.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = experiences.length - 1;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="experience" className="py-24 px-6 lg:px-0 relative z-10">
      <div className="max-w-4xl mx-auto">
        <SectionHeading index="02" title="Where I've Worked" comment="experience" />

        {/* Git branch indicator */}
        <div className="flex items-center gap-2 mb-6 font-mono text-xs text-muted-foreground/60" aria-hidden="true">
          <GitBranch className="w-3.5 h-3.5 text-primary/60" />
          <span className="text-primary/80">{job.branch}</span>
          <span className="text-muted-foreground/30">|</span>
          <span>
            {commitCount} commit{commitCount === 1 ? "" : "s"}
          </span>
          {job.current && (
            <>
              <span className="text-muted-foreground/30">|</span>
              <span className="inline-flex items-center gap-1.5 text-green-400/80">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                </span>
                HEAD
              </span>
            </>
          )}
        </div>

        <div ref={tabs.ref} className="flex flex-col md:flex-row gap-4 md:gap-8">
          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Employers"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-border relative shrink-0 md:w-44"
          >
            <div
              className="hidden md:block absolute -left-px w-0.5 h-12 bg-primary transition-transform duration-300 ease-out"
              style={{ transform: `translateY(${active * TAB_HEIGHT}px)` }}
              aria-hidden="true"
            />
            {experiences.map((exp, index) => (
              <button
                key={exp.tab}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`tab-${index}`}
                role="tab"
                type="button"
                aria-selected={active === index}
                aria-controls={`panel-${index}`}
                tabIndex={active === index ? 0 : -1}
                onClick={() => setActive(index)}
                className={`h-12 shrink-0 px-4 flex items-center text-left font-mono text-sm whitespace-nowrap transition-all duration-300 border-b-2 md:border-b-0 ${
                  tabs.visibleItems[index] ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                } ${
                  active === index
                    ? "text-primary bg-primary/10 border-primary"
                    : "text-muted-foreground border-transparent hover:text-primary hover:bg-primary/5"
                }`}
              >
                {exp.tab}
              </button>
            ))}
          </div>

          {/* Panel */}
          <div
            className="flex-1 min-h-[320px]"
            role="tabpanel"
            id={`panel-${active}`}
            aria-labelledby={`tab-${active}`}
          >
            <div key={active} className="animate-slide-in">
              <h3 className="text-xl font-semibold text-foreground mb-1">
                {job.title} <span className="text-primary">@ {job.company}</span>
              </h3>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mb-5">
                <p className="text-muted-foreground font-mono text-sm flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  {job.duration}
                </p>
                <p className="text-muted-foreground text-sm flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  {job.location}
                </p>
              </div>

              <div className="space-y-6">
                {job.roles.map((role, r) => (
                  <div key={role.title ?? r}>
                    {role.title && (
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 mb-3">
                        <h4 className="text-foreground font-medium">{role.title}</h4>
                        <span className="font-mono text-xs text-muted-foreground/70">{role.duration}</span>
                      </div>
                    )}
                    {/* git-log style entries */}
                    <ul className="space-y-4">
                      {role.points.map((item, i) => (
                        <li
                          key={item}
                          className="animate-fade-in-up"
                          style={{ animationDelay: `${(r * role.points.length + i) * 120}ms` }}
                        >
                          <div className="flex items-start gap-3">
                            <GitCommit className="w-4 h-4 text-primary mt-1 shrink-0" aria-hidden="true" />
                            <div>
                              <span className="text-muted-foreground hover:text-foreground transition-colors">{item}</span>
                              <p className="font-mono text-xs text-muted-foreground/40 mt-0.5" aria-hidden="true">
                                commit {commitId(`${job.company}|${role.title ?? job.title}|${item}`)} ·{" "}
                                {(role.duration ?? job.duration).split(" – ")[0]}
                              </p>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {job.tech && (
                <ul className="flex flex-wrap gap-2 mt-6" aria-label="Technologies">
                  {job.tech.map((t) => (
                    <li key={t} className="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono text-xs">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
