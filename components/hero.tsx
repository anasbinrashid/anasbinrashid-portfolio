"use client";

import { ChevronDown, FileDown, Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { useMagnetic, useTypingEffect } from "@/hooks/use-animations";
import { asset, heroPhrases, profile } from "@/lib/data";

const socials = [
  { href: profile.github, icon: Github, label: "GitHub", cmd: "git remote -v" },
  { href: profile.linkedin, icon: Linkedin, label: "LinkedIn", cmd: "curl linkedin" },
  { href: `mailto:${profile.email}`, icon: Mail, label: "Email", cmd: "sendmail" },
];

export function Hero() {
  const typedText = useTypingEffect(heroPhrases, 70, 40, 1800);
  const magnetic = useMagnetic<HTMLAnchorElement>(0.35);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const reveal = (delay: string, distance = "translate-y-8") =>
    `transition-all duration-700 ${delay} ${mounted ? "opacity-100 translate-y-0" : `opacity-0 ${distance}`}`;

  return (
    <section id="top" className="min-h-screen flex flex-col justify-center pt-28 pb-24 px-6 lg:px-0 relative z-10">
      <div className="max-w-3xl">
        {/* Terminal block */}
        <div className={`mb-8 ${reveal("", "translate-y-4")}`}>
          <div className="inline-flex items-center gap-2 bg-card/80 border border-border rounded-t-lg px-4 py-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
            <span className="text-muted-foreground font-mono text-xs ml-2">anas@portfolio:~</span>
          </div>
          <div className="bg-card/60 border border-t-0 border-border rounded-b-lg rounded-tr-lg px-4 py-3 font-mono text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="text-primary">$</span>
              <span>whoami</span>
            </div>
            <div className="text-foreground mt-1 pl-4">{profile.name}</div>
            <div className="flex items-center gap-2 text-muted-foreground mt-2">
              <span className="text-primary">$</span>
              <span>cat /etc/role</span>
            </div>
            <div className="text-foreground mt-1 pl-4">
              {profile.role} <span className="text-primary">@ {profile.company}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground mt-2">
              <span className="text-primary">$</span>
              <span>cat /etc/specialization</span>
            </div>
            <div className="text-foreground mt-1 pl-4">AI/ML · Cloud &amp; DevOps · Full-Stack</div>
          </div>
        </div>

        {/* Name */}
        <h1 className={`text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-2 text-balance ${reveal("delay-200")}`}>
          {profile.name.split(" ").map((word, i) => (
            <span key={word}>
              {i > 0 && " "}
              <span className="inline-block hover:text-primary transition-colors duration-300">{word}</span>
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <p
          className={`text-3xl md:text-5xl lg:text-6xl font-bold text-muted-foreground mb-6 text-balance ${reveal("delay-300")}`}
        >
          I build{" "}
          <span className="text-primary relative">
            intelligent systems
            <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary/50 animate-pulse" />
          </span>
          .
        </p>

        {/* Typing effect */}
        <div
          className={`font-mono text-sm text-muted-foreground mb-6 min-h-8 flex flex-wrap items-center ${reveal("delay-500", "translate-y-4")}`}
          aria-label={`Specialisations: ${heroPhrases.join(", ")}`}
        >
          <span className="text-primary mr-2" aria-hidden="true">{">>>"}</span>
          <span aria-hidden="true">
            <span className="text-yellow-400/80">engineer</span>
            <span>.</span>
            <span className="text-green-400/80">specialize</span>
            <span>(</span>
            <span className="text-orange-400/80">{`"${typedText}"`}</span>
            <span>)</span>
          </span>
          <span className="w-2 h-5 bg-primary ml-0.5 animate-blink inline-block" aria-hidden="true" />
        </div>

        {/* Doc-comment description */}
        <div className={`mb-10 ${reveal("delay-700")}`}>
          <p className="text-muted-foreground/50 font-mono text-xs mb-1" aria-hidden="true">{"/**"}</p>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl leading-relaxed pl-3 border-l-2 border-primary/20">
            {profile.role} at <span className="text-primary font-semibold">{profile.company}</span> and a{" "}
            <span className="text-primary font-semibold">Gold Medalist</span> Computer Science graduate from{" "}
            <span className="text-primary font-semibold">FAST NUCES</span>. I build production-grade AI systems,
            cloud-native infrastructure and full-stack software — from RAG pipelines and deep learning models to
            Kubernetes, CI/CD and GitOps on AWS.
          </p>
          <p className="text-muted-foreground/50 font-mono text-xs mt-1" aria-hidden="true">{" */"}</p>
        </div>

        {/* Social links */}
        <div className={`flex items-center gap-8 mb-12 ${reveal("delay-[900ms]", "translate-y-4")}`}>
          {socials.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.label !== "Email" ? "_blank" : undefined}
              rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
              className="group relative flex items-center text-muted-foreground hover:text-primary transition-colors duration-300"
              aria-label={link.label}
            >
              <link.icon className="w-6 h-6 group-hover:scale-125 group-hover:-translate-y-1 transition-transform duration-300" />
              <span
                className="hidden md:block absolute left-1/2 -translate-x-1/2 top-full mt-2 whitespace-nowrap pointer-events-none font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              >
                {link.cmd}
              </span>
            </a>
          ))}
        </div>

        {/* CTAs */}
        <div className={`flex flex-wrap items-center gap-4 ${reveal("delay-[1100ms]", "translate-y-4")}`}>
          <a
            ref={magnetic.ref}
            href="#about"
            className="group inline-flex items-center gap-2 text-primary border border-primary px-8 py-4 rounded-lg hover:bg-primary/10 transition-[background-color,transform] duration-200 ease-out font-mono text-sm relative overflow-hidden"
            style={{ transform: `translate(${magnetic.position.x}px, ${magnetic.position.y}px)` }}
          >
            <span className="relative">./explore --work</span>
            <ChevronDown className="w-4 h-4 relative animate-bounce" />
          </a>
          <a
            href={asset(profile.resume)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary px-4 py-4 font-mono text-sm transition-colors"
          >
            <FileDown className="w-4 h-4" />
            cat resume.pdf
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex [@media(max-height:760px)]:hidden flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-muted-foreground/30 font-mono text-xs">scroll()</span>
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}
