"use client";

import { Award, Code2, GraduationCap } from "lucide-react";
import { useCountUp, useScrollReveal, useStaggerReveal } from "@/hooks/use-animations";
import { PUBLIC_REPO_COUNT, profile, specializations } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

const cardBase =
  "group bg-card border border-border rounded-lg p-6 transition-all duration-500 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1";

export function About() {
  const content = useScrollReveal(0.1);
  const cards = useStaggerReveal(3, 0.1, 150);
  const repoCount = useCountUp(PUBLIC_REPO_COUNT, 1500);
  const cgpa = useCountUp(3.76, 1500);

  const shown = (i: number) => (cards.visibleItems[i] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8");

  return (
    <section id="about" className="py-24 px-6 lg:px-0 relative z-10">
      <div className="max-w-4xl mx-auto">
        <SectionHeading index="01" title="About Me" comment="about" />

        <div className="grid md:grid-cols-3 gap-8">
          <div ref={content.ref} className="md:col-span-2">
            <div
              className={`space-y-4 text-muted-foreground leading-relaxed transition-all duration-700 ${
                content.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {/* JSON-like intro */}
              <div className="bg-card/50 border border-border rounded-lg p-4 font-mono text-sm overflow-x-auto">
                <p className="text-muted-foreground/50">{"{"}</p>
                <p className="pl-4 whitespace-nowrap">
                  <span className="text-primary">{'"name"'}</span>: <span className="text-green-400/80">{`"${profile.name}"`}</span>,
                </p>
                <p className="pl-4 whitespace-nowrap">
                  <span className="text-primary">{'"role"'}</span>:{" "}
                  <span className="text-green-400/80">{`"${profile.role} @ ${profile.company}"`}</span>,
                </p>
                <p className="pl-4 whitespace-nowrap">
                  <span className="text-primary">{'"education"'}</span>:{" "}
                  <span className="text-green-400/80">{'"BS Computer Science, FAST NUCES \'26"'}</span>,
                </p>
                <p className="pl-4 whitespace-nowrap">
                  <span className="text-primary">{'"focus"'}</span>:{" "}
                  <span className="text-green-400/80">{'["AI/ML", "Cloud & DevOps", "Full-Stack"]'}</span>,
                </p>
                <p className="pl-4 whitespace-nowrap">
                  <span className="text-primary">{'"open_to_collaborate"'}</span>: <span className="text-yellow-400/80">true</span>
                </p>
                <p className="text-muted-foreground/50">{"}"}</p>
              </div>

              <p>
                {"I'm a "}
                <span className="text-primary font-semibold">{profile.role}</span> at{" "}
                <span className="text-primary font-semibold">{profile.company}</span>, where I work on client projects
                across multiple domains — supporting the full software lifecycle from requirements and development to
                deployment, production support and DevOps, across backend, cloud and AI/ML initiatives.
              </p>
              <p>
                I graduated in Computer Science from{" "}
                <span className="text-primary font-semibold">FAST NUCES, Islamabad</span> in 2026 as a{" "}
                <span className="text-primary font-semibold">Gold Medalist</span>, on the {"Rector's"} List for four
                consecutive semesters. Along the way I spent three semesters as a Teaching &amp; Lab Assistant for
                Artificial Intelligence, Software for Mobile Devices, Database Systems and Computer Networks, and
                interned at <span className="text-primary font-semibold">PTCL Group</span>, building a production RAG
                pipeline for codebase analysis.
              </p>
              <p>
                My work spans generative AI and NLP (RAG, transformers, diffusion models), cloud-native DevOps (Docker,
                Kubernetes, Terraform and ArgoCD on AWS) and high-performance computing (SIMD, OpenMP, MPI, pthreads). I
                care about software that is scalable, secure and genuinely production-ready.
              </p>

              {/* import-style specialization list */}
              <div className="bg-card/50 border border-border rounded-lg p-4 font-mono text-xs mt-6">
                <p className="text-muted-foreground/50 mb-1">{"// core competencies"}</p>
                <p className="text-muted-foreground/40">{"import { "}</p>
                {specializations.map((skill, i) => (
                  <p
                    key={skill}
                    className={`pl-4 transition-all duration-500 ${
                      content.isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                    }`}
                    style={{ transitionDelay: `${600 + i * 100}ms` }}
                  >
                    <span className="text-yellow-400/70">{skill}</span>
                    {i < specializations.length - 1 ? "," : ""}
                  </p>
                ))}
                <p className="text-muted-foreground/40">
                  {"} from "}
                  <span className="text-green-400/70">{'"@anas/skills"'}</span>
                  {";"}
                </p>
              </div>
            </div>
          </div>

          {/* Stat cards */}
          <div ref={cards.ref} className="space-y-6">
            <div className={`${cardBase} ${shown(0)}`}>
              <div className="flex items-center justify-between mb-3">
                <Award className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform duration-300" />
                <span className="font-mono text-xs text-muted-foreground/40">achievement[0]</span>
              </div>
              <h3 className="font-semibold text-foreground mb-1">Gold Medalist</h3>
              <p className="text-muted-foreground text-sm">
                {"Rector's List of Honors × 4"}
                <br />
                Fall 2024 – Spring 2026
              </p>
            </div>

            <div ref={cgpa.ref} className={`${cardBase} ${shown(1)}`}>
              <div className="flex items-center justify-between mb-3">
                <GraduationCap className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform duration-300" />
                <span className="font-mono text-xs text-muted-foreground/40">stats.cgpa</span>
              </div>
              <h3 className="font-semibold text-foreground mb-1 font-mono">
                CGPA <span className="text-primary text-xl">{cgpa.count.toFixed(2)}</span>
              </h3>
              <p className="text-muted-foreground text-sm">
                BS Computer Science
                <br />
                FAST NUCES · Class of 2026
              </p>
            </div>

            <div ref={repoCount.ref} className={`${cardBase} ${shown(2)}`}>
              <div className="flex items-center justify-between mb-3">
                <Code2 className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform duration-300" />
                <span className="font-mono text-xs text-muted-foreground/40">repos.length</span>
              </div>
              <h3 className="font-semibold text-foreground mb-1">
                <span className="text-primary text-xl font-mono">{Math.floor(repoCount.count)}+</span> Public Repositories
              </h3>
              <p className="text-muted-foreground text-sm">
                From generative AI and GitOps
                <br />
                to compilers and x86 assembly
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
