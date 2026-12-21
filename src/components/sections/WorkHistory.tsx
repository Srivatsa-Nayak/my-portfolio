import { timeline } from "@/constants/timeline";
import React from "react";
import Image from "next/image";
import { IconMapPin } from "@tabler/icons-react";
import { twMerge } from "tailwind-merge";
import { ShowMore } from "@/components/ui/ShowMore";

// Bullets shown per role before the rest go behind "Show more".
const VISIBLE_BULLETS = 4;
const LIST_CLASS = "max-w-3xl space-y-3 list-none p-0";

type Responsibility = (typeof timeline)[number]["responsibilities"][number];

// Bold percentages so a skimmer catches the results.
const emphasiseNumbers = (text: string) =>
  text.split(/(\d+(?:\.\d+)?%)/).map((part, idx) =>
    idx % 2 === 1 ? (
      <strong key={idx} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      part
    )
  );

const ResponsibilityItem = ({ item }: { item: Responsibility }) => (
  <li>
    <span className="font-display font-semibold text-base text-ink">
      {item.title}
    </span>
    <p className="text-base leading-relaxed text-ink-soft">
      {emphasiseNumbers(item.description)}
    </p>
  </li>
);

// Roles drawn like stations on a route line: the current role gets the green
// "go" marker, earlier ones the neutral one.
export const WorkHistory = ({ className }: { className?: string }) => {
  return (
    <ol className={twMerge("relative m-0 p-0 list-none", className)}>
      {timeline.map((item, index) => (
        <li
          key={`timeline-${index}`}
          className="relative pl-10 sm:pl-12 pb-12 last:pb-0"
        >
          {index < timeline.length - 1 && (
            <span
              className="absolute left-[11px] top-6 bottom-0 w-0.5 bg-magenta"
              aria-hidden="true"
            />
          )}
          <span
            className={twMerge(
              "absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border-2 bg-sheet",
              item.current ? "border-go" : "border-ink-soft"
            )}
            aria-hidden="true"
          >
            <span
              className={twMerge(
                "h-2.5 w-2.5 rounded-full",
                item.current ? "bg-go" : "bg-ink-soft"
              )}
            />
          </span>

          <div className="panel">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <div>
                {/* Company wordmark (from cloudframe.com); alt text keeps the name for screen readers. */}
                <Image
                  src={item.logo}
                  alt={item.company}
                  className="h-6 w-auto"
                />
                <h3 className="text-2xl font-bold mt-2">{item.title}</h3>
              </div>
              <div className="flex flex-col sm:items-end gap-0.5 text-sm text-ink-soft num">
                <span className="flex items-center gap-2 font-display font-semibold text-sm text-ink">
                  {item.current && (
                    <span className="inline-flex items-center gap-1.5 text-go">
                      <span className="h-2 w-2 rounded-full bg-go" />
                      Current
                    </span>
                  )}
                  {item.date}
                </span>
                <span className="flex items-center gap-1">
                  <IconMapPin className="h-3.5 w-3.5 flex-shrink-0" />
                  {item.location}
                </span>
              </div>
            </div>

            <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">{item.summary}</p>

            <div className="mt-4 border-t pt-4">
              <ul className={LIST_CLASS}>
                {item.responsibilities.slice(0, VISIBLE_BULLETS).map((responsibility) => (
                  <ResponsibilityItem key={responsibility.title} item={responsibility} />
                ))}
              </ul>
              {item.responsibilities.length > VISIBLE_BULLETS && (
                <ShowMore
                  count={item.responsibilities.length - VISIBLE_BULLETS}
                  noun="achievements"
                  listClassName={twMerge(LIST_CLASS, "mt-3")}
                >
                  {item.responsibilities.slice(VISIBLE_BULLETS).map((responsibility) => (
                    <ResponsibilityItem key={responsibility.title} item={responsibility} />
                  ))}
                </ShowMore>
              )}
            </div>

            {/* Stack keywords for recruiters scanning for specific tech. */}
            <ul className="mt-5 flex flex-wrap gap-2 m-0 p-0 list-none" aria-label="Technologies used">
              {item.stack.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
};
