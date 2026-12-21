import React from "react";
import { IconArrowDown } from "@tabler/icons-react";

// Each result is the number, what it measures, and a one-line summary; the
// full story is in the Experience section (constants/timeline.tsx).
const IMPACT = [
  {
    value: "95%",
    metric: "less memory",
    context: "Streamed multi-GB mainframe file comparisons page by page, eliminating timeouts.",
  },
  {
    value: "35%",
    metric: "higher throughput",
    context: "Re-architected VSAM file processing from single- to multi-threaded execution.",
  },
  {
    value: "60%",
    metric: "less manual effort",
    context: "Automated migrating 10+ Spring Batch jobs into Spring Boot microservices.",
  },
];

// The three headline results from CloudFrame, laid out as a flight progress
// strip, with a pointer to the full details in the Experience section.
export const ImpactStrip = () => {
  return (
    <section aria-labelledby="impact-title">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 id="impact-title" className="strip-label">
          Results from my work at CloudFrame
        </h2>
        <a
          href="#experience"
          className="inline-flex items-center gap-1 font-display font-semibold text-sm text-chart hover:text-ink transition-colors"
        >
          See technical details
          <IconArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
      <div className="strip flex-col sm:flex-row">
        <div
          className="strip-band h-2 w-full sm:h-auto sm:w-3 bg-go"
          aria-hidden="true"
        />
        <ul className="grid flex-1 grid-cols-1 sm:grid-cols-3 m-0 p-0 list-none">
          {IMPACT.map((item, idx) => (
            <li
              key={item.value}
              className={`strip-cell justify-start gap-2 py-4 ${
                idx < IMPACT.length - 1 ? "border-b sm:border-b-0 sm:border-r" : ""
              }`}
            >
              <p className="flex flex-wrap items-baseline gap-x-2 text-ink">
                <span className="font-display font-bold text-3xl sm:text-4xl num">
                  {item.value}
                </span>
                <span className="font-display font-semibold text-base">
                  {item.metric}
                </span>
              </p>
              <p className="text-sm leading-relaxed text-ink-soft">{item.context}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
