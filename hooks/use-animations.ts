"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Tracks the user's `prefers-reduced-motion` setting. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/** True when the primary input can hover precisely (i.e. not a touch screen). */
function canHover() {
  return typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/** Calls `onVisible` once, the first time the element enters the viewport. */
function useOnceVisible<T extends HTMLElement>(threshold: number, onVisible: () => void) {
  const ref = useRef<T | null>(null);
  const callback = useRef(onVisible);
  callback.current = onVisible;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      callback.current();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          callback.current();
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}

/** Reveal an element once it scrolls into view. */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.15) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useOnceVisible<T>(threshold, () => setIsVisible(true));
  return { ref, isVisible };
}

/** Reveal `itemCount` children one after another once the container is in view. */
export function useStaggerReveal<T extends HTMLElement = HTMLDivElement>(
  itemCount: number,
  threshold = 0.1,
  staggerMs = 80
) {
  const [revealed, setRevealed] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const ref = useOnceVisible<T>(threshold, () => {
    for (let i = 0; i < itemCount; i++) {
      timers.current.push(setTimeout(() => setRevealed((n) => Math.max(n, i + 1)), i * staggerMs));
    }
  });

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const visibleItems = Array.from({ length: itemCount }, (_, i) => i < revealed);
  return { ref, visibleItems };
}

/** Animate a number from 0 to `end` once the element is visible. */
export function useCountUp<T extends HTMLElement = HTMLDivElement>(end: number, duration = 1500) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const reduced = usePrefersReducedMotion();
  const ref = useOnceVisible<T>(0.5, () => setStarted(true));

  useEffect(() => {
    if (!started) return;
    if (reduced) {
      setCount(end);
      return;
    }
    let startTime: number | undefined;
    let frame: number;
    const animate = (timestamp: number) => {
      if (startTime === undefined) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(eased * end);
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [started, end, duration, reduced]);

  return { count, ref };
}

/** Subtle 3D tilt that follows the cursor (disabled on touch and reduced motion). */
export function useTilt<T extends HTMLElement = HTMLDivElement>(intensity = 15) {
  const ref = useRef<T | null>(null);
  const [transform, setTransform] = useState("");
  const reduced = usePrefersReducedMotion();

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setTransform(`perspective(1000px) rotateY(${x * intensity}deg) rotateX(${-y * intensity}deg)`);
    },
    [intensity]
  );

  const handleMouseLeave = useCallback(() => setTransform(""), []);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !canHover()) return;
    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave, reduced]);

  return { ref, transform };
}

/**
 * Typewriter that cycles through `texts`.
 * Keyed on the joined text so callers can pass an inline array without
 * restarting the timers on every parent re-render.
 */
export function useTypingEffect(texts: string[], typingSpeed = 80, deletingSpeed = 40, pauseMs = 2000) {
  const key = texts.join("\u0000");
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const items = key.split("\u0000");
    const full = items[index % items.length];
    let delay: number;
    let step: () => void;

    if (!deleting && text.length < full.length) {
      delay = typingSpeed;
      step = () => setText(full.slice(0, text.length + 1));
    } else if (!deleting) {
      delay = pauseMs;
      step = () => setDeleting(true);
    } else if (text.length > 0) {
      delay = deletingSpeed;
      step = () => setText(full.slice(0, text.length - 1));
    } else {
      delay = typingSpeed;
      step = () => {
        setDeleting(false);
        setIndex((i) => (i + 1) % items.length);
      };
    }

    if (reduced) return;
    const timeout = setTimeout(step, delay);
    return () => clearTimeout(timeout);
  }, [key, text, index, deleting, typingSpeed, deletingSpeed, pauseMs, reduced]);

  return reduced ? key.split("\u0000")[0] : text;
}

/** Element drifts toward the cursor while hovered (disabled on touch and reduced motion). */
export function useMagnetic<T extends HTMLElement = HTMLDivElement>(strength = 0.3) {
  const ref = useRef<T | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const reduced = usePrefersReducedMotion();

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setPosition({
        x: (e.clientX - (rect.left + rect.width / 2)) * strength,
        y: (e.clientY - (rect.top + rect.height / 2)) * strength,
      });
    },
    [strength]
  );

  const handleMouseLeave = useCallback(() => setPosition({ x: 0, y: 0 }), []);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !canHover()) return;
    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave, reduced]);

  return { ref, position };
}
