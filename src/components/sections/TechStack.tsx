import Image from "next/image";
import React from "react";
import { Heading } from "@/components/ui/Heading";
import { twMerge } from "tailwind-merge";
import { skills } from "@/constants/skills";

// Skills as compact, grouped chips (a small logo plus the name). Skills used
// in production at work get a stronger chip and a green dot, per the legend.
export const TechStack = () => {
  return (
    <div className="mt-14">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <Heading as="h3">Skills</Heading>
        <p className="flex items-center gap-2 text-sm text-ink-soft">
          <span className="h-2 w-2 rounded-full bg-go" aria-hidden="true" />
          Used in production at CloudFrame
        </p>
      </div>
      <dl className="m-0 bg-sheet border rounded-lg divide-y">
        {skills.map((group) => (
          <div
            key={group.group}
            className="grid grid-cols-1 sm:grid-cols-[10rem_minmax(0,1fr)] gap-2 sm:gap-6 sm:items-center px-5 py-3"
          >
            <dt className="strip-label">{group.group}</dt>
            <dd className="m-0 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item.title}
                  className={twMerge(
                    "chip gap-1.5 py-1 text-sm text-ink",
                    item.work && "border-ink-soft bg-sheet font-semibold"
                  )}
                >
                  <Image
                    src={item.src}
                    width={16}
                    height={16}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  {item.title}
                  {item.work && (
                    <>
                      <span className="h-1.5 w-1.5 rounded-full bg-go" aria-hidden="true" />
                      <span className="sr-only">(used in production)</span>
                    </>
                  )}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};
