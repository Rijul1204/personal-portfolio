"use client";

import { type ReactNode, useEffect, useRef } from "react";

const CURVES = [
  { name: "cost", d: "M66 74C196 80 262 158 366 226S566 306 684 311" },
  { name: "agency", d: "M66 311C200 307 276 288 372 218S574 84 684 64" },
];

/** Two lines that cross: the cost of intelligence falls, the value of agency rises. They draw themselves once, when the reader comes to them. */
export function Curves({ children }: { children: ReactNode }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (svg.getBoundingClientRect().top < innerHeight * 0.7) return;
    svg.dataset.draw = "wait";
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      svg.dataset.draw = "go";
      seen.disconnect();
    }, { threshold: 0.45 });
    seen.observe(svg);
    return () => seen.disconnect();
  }, []);

  return (
    <figure className="curves">
      <svg ref={ref} viewBox="0 0 720 384" role="img" aria-label="Two lines over time. The cost of intelligence goes down. The value of agency goes up. They cross in the middle.">
        <defs>
          {/* Makes the lines a little uneven, like ink on paper. */}
          <filter id="ink" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="4.5" />
          </filter>
        </defs>
        <g filter="url(#ink)" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path className="axis" d="M46 40V338H700M39 52L46 39L53 52M688 331L701 338L688 345" />
          {CURVES.map(({ name, d }) => <path key={name} className={`curve ${name}`} pathLength={1} d={d} />)}
        </g>
        <text x="372" y="370" textAnchor="middle" className="small">Time</text>
        <text x="-190" y="26" textAnchor="middle" transform="rotate(-90)" className="small">Relative magnitude</text>
        <text x="74" y="50" className="cost">Cost of intelligence</text>
        <text x="690" y="44" textAnchor="end" className="agency">Value of agency</text>
      </svg>
      <figcaption>{children}</figcaption>
    </figure>
  );
}
