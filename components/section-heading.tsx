"use client";

import type { ReactNode } from "react";
import { useScrollReveal } from "@/hooks/use-animations";

interface SectionHeadingProps {
  index: string;
  title: string;
  /** Rendered as `// section: <comment>` above the heading. */
  comment: string;
  /** Optional mono "command" line under the heading. */
  subline?: ReactNode;
}

export function SectionHeading({ index, title, comment, subline }: SectionHeadingProps) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div ref={ref} className="mb-12">
      <p
        className={`text-muted-foreground/40 font-mono text-xs mb-2 transition-opacity duration-500 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      >
        {`// section: ${comment}`}
      </p>
      <h2
        className={`flex items-center gap-4 text-2xl md:text-3xl font-bold text-foreground transition-all duration-700 ${
          subline ? "mb-4" : ""
        } ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
      >
        <span className="text-primary font-mono text-xl">{index}.</span>
        <span>{title}</span>
        <span
          className={`h-px bg-border flex-1 ml-4 origin-left transition-transform duration-1000 delay-300 ${
            isVisible ? "scale-x-100" : "scale-x-0"
          }`}
          aria-hidden="true"
        />
      </h2>
      {subline && (
        <p
          className={`font-mono text-xs text-muted-foreground/40 transition-opacity duration-700 delay-300 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {subline}
        </p>
      )}
    </div>
  );
}
