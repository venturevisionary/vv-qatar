"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

type TypewriterTextProps = {
  text: string;
  className?: string;
  /** ms per character */
  speed?: number;
};

/** Compact typewriter used for Insights category titles. */
export function TypewriterText({
  text,
  className = "",
  speed = 28,
}: TypewriterTextProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <TypewriterAnimated
      key={text}
      text={text}
      className={className}
      speed={speed}
    />
  );
}

function TypewriterAnimated({
  text,
  className,
  speed,
}: {
  text: string;
  className: string;
  speed: number;
}) {
  const [shown, setShown] = useState("");

  useEffect(() => {
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setShown(text.slice(0, index));
      if (index >= text.length) window.clearInterval(timer);
    }, speed);

    return () => window.clearInterval(timer);
  }, [text, speed]);

  return (
    <span className={className}>
      {shown}
      {shown.length < text.length ? (
        <span
          aria-hidden
          className="ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[0.08em] animate-pulse bg-current align-baseline"
        />
      ) : null}
    </span>
  );
}
