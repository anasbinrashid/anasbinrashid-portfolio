"use client";

import { useEffect, useState } from "react";
import { FileDown, Menu, Terminal, X } from "lucide-react";
import { asset, navItems, profile } from "@/lib/data";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mounted, setMounted] = useState(false);

  // Scroll state + active section (rAF-throttled, passive listener)
  useEffect(() => {
    setMounted(true);
    let frame = 0;
    const update = () => {
      frame = 0;
      setIsScrolled(window.scrollY > 50);
      let current = "";
      for (const item of navItems) {
        const section = document.querySelector(item.href);
        if (section && section.getBoundingClientRect().top <= 120) current = item.href;
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Mobile menu: lock body scroll, close on Escape or when resized to desktop
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth >= 768 && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const enter = mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled || menuOpen
            ? "bg-background/80 backdrop-blur-xl shadow-lg shadow-primary/5 border-b border-border/50"
            : ""
        }`}
      >
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:bg-card focus:text-primary focus:px-4 focus:py-2 focus:rounded-md font-mono text-sm"
        >
          Skip to content
        </a>
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between" aria-label="Primary">
          <a
            href="#top"
            className={`group flex items-center gap-2 text-primary font-mono text-xl font-bold hover:text-primary/80 transition-all duration-500 ${enter}`}
            aria-label={`${profile.name} — back to top`}
          >
            <Terminal className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span className="relative">
              {profile.shortName}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
            </span>
          </a>

          {/* Desktop */}
          <ul className="hidden md:flex items-center gap-1">
            {navItems.map((item, index) => (
              <li
                key={item.name}
                className={`transition-all duration-500 ${enter}`}
                style={{ transitionDelay: `${(index + 1) * 80}ms` }}
              >
                <a
                  href={item.href}
                  aria-current={activeSection === item.href ? "true" : undefined}
                  className={`relative px-3 py-2 rounded-md font-mono text-sm transition-all duration-300 ${
                    activeSection === item.href
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  <span className="text-primary text-xs">0{index + 1}.</span> {item.name}
                </a>
              </li>
            ))}
            <li
              className={`ml-3 transition-all duration-500 ${enter}`}
              style={{ transitionDelay: `${(navItems.length + 1) * 80}ms` }}
            >
              <a
                href={asset(profile.resume)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-primary text-primary font-mono text-sm hover:bg-primary/10 transition-colors"
              >
                <FileDown className="w-3.5 h-3.5" />
                Resume
              </a>
            </li>
          </ul>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden text-primary relative z-50 p-1"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span className="relative block w-6 h-6">
              <Menu
                className={`w-6 h-6 absolute transition-all duration-300 ${
                  menuOpen ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"
                }`}
              />
              <X
                className={`w-6 h-6 absolute transition-all duration-300 ${
                  menuOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Mobile menu — sibling of <header>: a backdrop-filter ancestor would trap `position: fixed`. */}
      <div
        id="mobile-menu"
        className={`md:hidden fixed inset-0 z-40 h-dvh bg-background/95 backdrop-blur-xl transition-opacity duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        <ul className="flex flex-col items-center justify-center h-full gap-8">
          {navItems.map((item, index) => (
            <li
              key={item.name}
              className={`transition-all duration-500 ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: menuOpen ? `${index * 70}ms` : "0ms" }}
            >
              <a
                href={item.href}
                tabIndex={menuOpen ? 0 : -1}
                className="text-muted-foreground hover:text-primary transition-colors font-mono text-lg"
                onClick={() => setMenuOpen(false)}
              >
                <span className="text-primary">0{index + 1}.</span> {item.name}
              </a>
            </li>
          ))}
          <li
            className={`transition-all duration-500 ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: menuOpen ? `${navItems.length * 70}ms` : "0ms" }}
          >
            <a
              href={asset(profile.resume)}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={menuOpen ? 0 : -1}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-primary text-primary font-mono"
            >
              <FileDown className="w-4 h-4" />
              Resume
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
