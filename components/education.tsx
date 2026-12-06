"use client";

import type { ReactNode } from "react";
import { Award, BadgeCheck, Database, GraduationCap, Medal, Trophy } from "lucide-react";
import { useCountUp, useStaggerReveal } from "@/hooks/use-animations";
import { certifications, education, honors, type EducationEntry, type HonorIcon } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

const honorIcons: Record<HonorIcon, typeof Trophy> = { trophy: Trophy, award: Award, medal: Medal };

function Score({ score }: { score: EducationEntry["score"] }) {
  const { count, ref } = useCountUp<HTMLParagraphElement>(score.value, 1500);
  return (
    <p ref={ref} className="text-primary font-mono text-sm font-semibold mt-2">
      {score.prefix}
      {count.toFixed(score.decimals)}
      <span className="text-muted-foreground font-normal">{score.suffix}</span>
    </p>
  );
}

function ColumnHeading({ icon: Icon, title, note }: { icon: typeof Trophy; title: string; note: ReactNode }) {
  return (
    <>
      <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-2">
        <span className="p-1.5 bg-primary/10 rounded-md">
          <Icon className="w-5 h-5 text-primary" />
        </span>
        {title}
      </h3>
      <p className="font-mono text-xs text-muted-foreground/40 mb-6">{note}</p>
    </>
  );
}

export function Education() {
  const eduCards = useStaggerReveal(education.length, 0.1, 150);
  const honorItems = useStaggerReveal<HTMLUListElement>(honors.length, 0.1, 100);
  const certItems = useStaggerReveal<HTMLUListElement>(certifications.length, 0.1, 120);

  return (
    <section id="education" className="py-24 px-6 lg:px-0 relative z-10">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          index="05"
          title="Education & Honors"
          comment="education"
          subline="SELECT * FROM academic_records ORDER BY year DESC;"
        />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <ColumnHeading
              icon={GraduationCap}
              title="Education"
              note={
                <>
                  <Database className="w-3 h-3 inline mr-1" />
                  {`${education.length} rows returned`}
                </>
              }
            />
            <div ref={eduCards.ref} className="space-y-6 border-l-2 border-border pl-6">
              {education.map((edu, index) => (
                <div
                  key={edu.degree}
                  className={`relative group transition-all duration-500 ${
                    eduCards.visibleItems[index] ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                  }`}
                >
                  <div
                    className={`absolute -left-[33px] top-1.5 w-4 h-4 rounded-full border-2 transition-all duration-500 ${
                      edu.highlight
                        ? "bg-primary border-primary shadow-[0_0_12px_rgba(94,234,212,0.5)]"
                        : "bg-background border-primary group-hover:bg-primary"
                    }`}
                    aria-hidden="true"
                  />
                  <div className="bg-card border border-border rounded-lg overflow-hidden group-hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                    <div
                      className="px-3 py-1.5 bg-secondary/30 border-b border-border font-mono text-[11px] text-muted-foreground/50 truncate"
                      aria-hidden="true"
                    >
                      {edu.query}
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                          {edu.institution}
                        </h4>
                        {edu.note && (
                          <span className="shrink-0 px-2 py-0.5 rounded bg-primary/10 text-primary font-mono text-[11px]">
                            {edu.note}
                          </span>
                        )}
                      </div>
                      <p className="text-muted-foreground text-sm">{edu.degree}</p>
                      <p className="text-muted-foreground font-mono text-xs mt-1">{edu.duration}</p>
                      <Score score={edu.score} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Honors */}
          <div>
            <ColumnHeading icon={Award} title="Honors & Awards" note={`assert len(awards) == ${honors.length}  # verified`} />
            <ul ref={honorItems.ref} className="space-y-3">
              {honors.map((honor, index) => {
                const Icon = honorIcons[honor.icon];
                return (
                  <li
                    key={honor.text}
                    className={`group flex items-start gap-3 bg-card border border-border rounded-lg transition-all duration-500 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5 ${
                      honorItems.visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                    }`}
                  >
                    <div className="flex items-start gap-3 p-4 flex-1">
                      <Icon className="w-4 h-4 text-primary mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="text-muted-foreground text-sm group-hover:text-foreground transition-colors">
                        {honor.text}
                      </span>
                    </div>
                    <span className="px-2 py-1 bg-primary/10 text-primary font-mono text-[11px] self-start mt-3 mr-3 rounded">
                      {honor.tag}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-16">
          <ColumnHeading icon={BadgeCheck} title="Certifications & Tests" note="$ openssl verify --all certs/*" />
          <ul ref={certItems.ref} className="grid sm:grid-cols-3 gap-4">
            {certifications.map((cert, index) => (
              <li
                key={cert.name}
                className={`group bg-card border border-border rounded-lg p-5 transition-all duration-500 hover:border-primary/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 ${
                  certItems.visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <BadgeCheck className="w-6 h-6 text-primary group-hover:rotate-12 transition-transform duration-300" />
                  <span className="px-2 py-0.5 bg-primary/10 text-primary font-mono text-[11px] rounded">{cert.tag}</span>
                </div>
                <h4 className="text-sm font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {cert.name}
                </h4>
                <p className="font-mono text-xs text-muted-foreground">{cert.issuer}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
