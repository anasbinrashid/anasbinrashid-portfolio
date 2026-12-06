"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink, FileCode, Folder, Github, Sparkles, Users } from "lucide-react";
import { useScrollReveal, useTilt } from "@/hooks/use-animations";
import {
  featuredProjects,
  profile,
  projectCategories,
  projects,
  type FeaturedProject,
  type ProjectCategory,
} from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

/** Minimal syntax colouring for the pseudo-code panels. */
function CodeLine({ line }: { line: string }) {
  if (line.startsWith("#") || line.startsWith("//")) {
    return <span className="text-muted-foreground/50 italic">{line}</span>;
  }
  const eq = line.indexOf(" = ");
  if (eq > -1) {
    return (
      <>
        <span className="text-yellow-400/70">{line.slice(0, eq)}</span>
        <span className="text-muted-foreground/50"> = </span>
        <span className="text-primary/80">{line.slice(eq + 3)}</span>
      </>
    );
  }
  const colon = line.indexOf(": ");
  if (colon > -1) {
    return (
      <>
        <span className="text-primary/80">{line.slice(0, colon)}</span>
        <span className="text-muted-foreground/50">: </span>
        <span className="text-green-400/70">{line.slice(colon + 2)}</span>
      </>
    );
  }
  return <span className="text-muted-foreground/70">{line}</span>;
}

function FeaturedProjectCard({ project, index }: { project: FeaturedProject; index: number }) {
  const tilt = useTilt(6);
  const reveal = useScrollReveal(0.1);
  const flip = index % 2 === 1;

  return (
    <div
      ref={reveal.ref}
      className={`transition-all duration-700 ${reveal.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
    >
      {/* Both columns share grid row 1 so the row grows to fit the taller one — no overlap. */}
      <div className="grid md:grid-cols-12 gap-6 md:gap-4 items-center">
        {/* Pseudo-code panel */}
        <div
          ref={tilt.ref}
          className={`md:row-start-1 md:col-span-7 bg-card border border-border rounded-lg overflow-hidden relative group transition-transform duration-200 ease-out ${
            flip ? "md:col-start-6" : "md:col-start-1"
          }`}
          style={{ transform: tilt.transform }}
          aria-hidden="true"
        >
          <div
            className={`flex items-center gap-2 px-4 py-2 bg-secondary/50 border-b border-border ${flip ? "md:pl-24" : ""}`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
            <span className="text-muted-foreground/60 font-mono text-xs ml-2 truncate">
              <FileCode className="w-3 h-3 inline mr-1" />
              {project.file}
            </span>
          </div>
          {/* Pad the side the content column overlaps so code isn't hidden beneath it. */}
          <div
            className={`p-6 font-mono text-[13px] min-h-[200px] flex flex-col justify-center overflow-x-auto ${
              flip ? "md:pl-24" : "md:pr-24"
            }`}
          >
            {project.code.map((line, i) => (
              <div key={line} className="flex gap-3 whitespace-pre">
                <span className="text-muted-foreground/30 select-none w-4 text-right text-xs leading-6">{i + 1}</span>
                <span className="leading-6">
                  <CodeLine line={line} />
                </span>
              </div>
            ))}
            <div className="flex gap-3 mt-1">
              <span className="text-muted-foreground/30 select-none w-4 text-right text-xs">{project.code.length + 1}</span>
              <span className="w-2 h-4 bg-primary/50 animate-blink" />
            </div>
          </div>
          <div className="absolute bottom-3 right-3 flex flex-wrap gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
            {project.tech.slice(0, 3).map((t) => (
              <span key={t} className="px-2 py-0.5 bg-primary/20 text-primary text-xs font-mono rounded">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Project content */}
        <div
          className={`md:row-start-1 md:col-span-6 relative z-10 ${
            flip ? "md:col-start-1 md:text-left" : "md:col-start-7 md:text-right"
          }`}
        >
          <p className={`text-primary font-mono text-sm mb-2 flex items-center gap-2 ${flip ? "" : "md:justify-end"}`}>
            <Sparkles className="w-3.5 h-3.5" />
            {project.label}
          </p>
          <h3 className="text-2xl font-bold text-foreground mb-4">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
          <div className="bg-card/95 backdrop-blur-sm border border-border rounded-lg p-6 mb-4 shadow-xl text-left transition-colors duration-300 hover:border-primary/30">
            <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
            <ul className="mt-4 space-y-1.5">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-2 text-sm text-muted-foreground">
                  <span className="text-primary shrink-0" aria-hidden="true">
                    ▹
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
          <ul
            className={`flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground mb-4 ${
              flip ? "md:justify-start" : "md:justify-end"
            }`}
            aria-label="Technologies"
          >
            {project.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {(project.github || project.live) && (
            <div className={`flex gap-4 ${flip ? "md:justify-start" : "md:justify-end"}`}>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                  aria-label={`${project.title} on GitHub`}
                >
                  <Github className="w-5 h-5" />
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                  aria-label={`${project.title} live demo`}
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type Filter = "All" | ProjectCategory;
const INITIAL_COUNT = 9;

function ProjectArchive() {
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState(false);
  const heading = useScrollReveal();
  const grid = useScrollReveal<HTMLUListElement>(0.05);

  const counts = useMemo(() => {
    const map = new Map<ProjectCategory, number>();
    for (const p of projects) map.set(p.category, (map.get(p.category) ?? 0) + 1);
    return map;
  }, []);

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const visible = expanded ? filtered : filtered.slice(0, INITIAL_COUNT);
  const hiddenCount = filtered.length - visible.length;

  const select = (f: Filter) => {
    setFilter(f);
    setExpanded(false);
  };

  return (
    <div>
      <div ref={heading.ref} className="text-center mb-8">
        <h3
          className={`text-xl font-semibold text-foreground mb-2 transition-all duration-700 ${
            heading.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Other Noteworthy Projects
        </h3>
        <p
          className={`font-mono text-xs text-muted-foreground/40 transition-opacity duration-700 delay-200 ${
            heading.isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {"$ ls ~/projects | wc -l"}
          <span className="text-primary/70 ml-2">{projects.length + featuredProjects.length}</span>
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-8" role="group" aria-label="Filter projects by category">
        {(["All", ...projectCategories] as Filter[]).map((f) => {
          const count = f === "All" ? projects.length : counts.get(f) ?? 0;
          if (count === 0) return null;
          const activeFilter = filter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => select(f)}
              aria-pressed={activeFilter}
              className={`px-3 py-1.5 rounded-md font-mono text-xs border transition-all duration-300 ${
                activeFilter
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-primary"
              }`}
            >
              {f} <span className="opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <ul ref={grid.ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.map((project, index) => (
          <li
            key={`${filter}-${project.title}`}
            className={`group flex flex-col bg-card border border-border rounded-lg p-6 transition-[border-color,box-shadow,transform] duration-300 hover:border-primary/50 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-primary/5 ${
              grid.isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
            style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
          >
            <div className="flex items-center justify-between mb-4">
              <Folder className="w-9 h-9 text-primary group-hover:scale-110 transition-transform duration-300" />
              <div className="flex items-center gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`${project.title} on GitHub`}
                  >
                    <Github className="w-5 h-5" />
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`${project.title} live demo`}
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 mb-2 font-mono text-[11px] text-muted-foreground/60">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
              {project.team && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3 h-3" /> team
                  </span>
                </>
              )}
            </div>
            <h4 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
              {project.title}
            </h4>
            <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">{project.description}</p>
            <ul className="flex flex-wrap gap-2 font-mono text-xs text-muted-foreground" aria-label="Technologies">
              {project.tech.map((t) => (
                <li
                  key={t}
                  className="px-2 py-0.5 bg-secondary rounded group-hover:bg-primary/10 group-hover:text-primary transition-colors duration-300"
                >
                  {t}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
        {(hiddenCount > 0 || expanded) && filtered.length > INITIAL_COUNT && (
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="font-mono text-sm text-primary border border-primary px-6 py-3 rounded-lg hover:bg-primary/10 transition-colors"
          >
            {expanded ? "Show less" : `Show ${hiddenCount} more`}
          </button>
        )}
        <a
          href={`${profile.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          View all on GitHub <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 lg:px-0 relative z-10">
      <div className="max-w-5xl mx-auto">
        <SectionHeading index="03" title="Things I've Built" comment="projects" />

        <div className="space-y-24 mb-28">
          {featuredProjects.map((project, index) => (
            <FeaturedProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        <ProjectArchive />
      </div>
    </section>
  );
}
