"use client";

import { FileDown, Linkedin, Mail, MapPin, Phone, Send, Terminal } from "lucide-react";
import { useMagnetic, useScrollReveal } from "@/hooks/use-animations";
import { asset, profile } from "@/lib/data";

export function Contact() {
  const heading = useScrollReveal();
  const content = useScrollReveal(0.2);
  const magnetic = useMagnetic<HTMLAnchorElement>(0.3);

  const reveal = (delay = "", hidden = "opacity-0 translate-y-8") =>
    `transition-all duration-700 ${delay} ${content.isVisible ? "opacity-100 translate-y-0" : hidden}`;

  return (
    <section id="contact" className="py-24 px-6 lg:px-0 relative z-10">
      <div className="max-w-2xl mx-auto text-center">
        <div ref={heading.ref}>
          <p
            className={`text-muted-foreground/40 font-mono text-xs mb-2 transition-opacity duration-500 ${
              heading.isVisible ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden="true"
          >
            {"// section: contact"}
          </p>
          <p
            className={`text-primary font-mono text-sm mb-4 transition-all duration-700 ${
              heading.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            06. {"What's"} Next?
          </p>
          <h2
            className={`text-4xl md:text-5xl font-bold text-foreground mb-6 transition-all duration-700 delay-200 ${
              heading.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Get In Touch
          </h2>
        </div>

        <div ref={content.ref}>
          {/* Terminal-style message */}
          <div
            className={`inline-block bg-card/60 border border-border rounded-lg px-6 py-4 mb-8 text-left font-mono text-sm ${reveal()}`}
            aria-hidden="true"
          >
            <div className="flex items-center gap-2 text-muted-foreground/60 mb-2">
              <Terminal className="w-3.5 h-3.5 text-primary/60" />
              <span className="text-xs">contact.sh</span>
            </div>
            <p className="text-muted-foreground/70 mt-2">
              <span className="text-primary">$</span> echo <span className="text-yellow-400/70">$INBOX_STATUS</span>
            </p>
            <p className="text-green-400/80 mt-1 pl-4">ALWAYS_OPEN</p>
          </div>

          <p className={`text-muted-foreground text-lg leading-relaxed mb-8 ${reveal("delay-200")}`}>
            Whether you have an opportunity, want to collaborate on a project, or just want to say hi, my inbox is
            always open — {"I'll"} do my best to get back to you.
          </p>

          <div
            className={`flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-8 gap-y-3 mb-12 ${reveal(
              "delay-300",
              "opacity-0 translate-y-4"
            )}`}
          >
            <span className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-5 h-5 text-primary" />
              {profile.location}
            </span>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Phone className="w-5 h-5 text-primary" />
              {profile.phone}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="w-5 h-5 text-primary" />
              in/{profile.githubUser}
            </a>
          </div>

          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-6 ${reveal(
              "delay-500",
              "opacity-0 scale-90"
            )}`}
          >
            <a
              ref={magnetic.ref}
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-3 text-primary border-2 border-primary px-10 py-5 rounded-lg font-mono text-lg relative overflow-hidden transition-transform duration-200 ease-out"
              style={{ transform: `translate(${magnetic.position.x}px, ${magnetic.position.y}px)` }}
            >
              <span className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              <Mail className="w-5 h-5 relative z-10 group-hover:text-primary-foreground transition-colors duration-500" />
              <span className="relative z-10 group-hover:text-primary-foreground transition-colors duration-500">
                ./send --hello
              </span>
              <Send className="w-4 h-4 relative z-10 group-hover:text-primary-foreground group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500" />
            </a>
            <a
              href={asset(profile.resume)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <FileDown className="w-4 h-4" />
              resume.pdf
            </a>
          </div>

          <p className={`font-mono text-xs text-muted-foreground/40 mt-10 ${reveal("delay-700", "opacity-0")}`}>
            {`// ${profile.email}`}
          </p>
        </div>
      </div>
    </section>
  );
}
