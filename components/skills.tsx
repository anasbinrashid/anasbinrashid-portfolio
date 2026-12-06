"use client";

import { useStaggerReveal } from "@/hooks/use-animations";
import { skillCategories } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

const totalSkills = skillCategories.reduce((acc, c) => acc + c.skills.length, 0);

export function Skills() {
  const grid = useStaggerReveal(skillCategories.length, 0.05, 100);

  return (
    <section id="skills" className="py-24 px-6 lg:px-0 relative z-10">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          index="04"
          title="Skills & Technologies"
          comment="skills"
          subline={
            <>
              {"$ pip install -r requirements.txt"}
              <span className="text-green-400/60 ml-2">Successfully installed {totalSkills} packages</span>
            </>
          }
        />

        <div ref={grid.ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className={`group bg-card border border-border rounded-lg overflow-hidden transition-all duration-500 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 ${
                  grid.visibleItems[index] ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
                }`}
              >
                {/* Import header */}
                <div className="px-4 py-2 bg-secondary/30 border-b border-border font-mono text-xs truncate" aria-hidden="true">
                  <span className="text-muted-foreground/50">import</span>{" "}
                  <span className="text-primary/60">{"{ ... }"}</span>{" "}
                  <span className="text-muted-foreground/50">from</span>{" "}
                  <span className="text-green-400/60">{`"${category.importPath}"`}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-primary/10 rounded-md group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <h3 className="text-foreground font-semibold text-sm">{category.title}</h3>
                    <span className="ml-auto font-mono text-xs text-muted-foreground/50">[{category.skills.length}]</span>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="px-2.5 py-1 bg-secondary text-secondary-foreground rounded text-[13px] font-mono transition-all duration-300 hover:bg-primary/20 hover:text-primary hover:scale-105 cursor-default"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
