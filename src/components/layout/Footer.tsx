import React from "react";
import { IconFileText } from "@tabler/icons-react";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { socials } from "@/constants/socials";

const LINK_CLASS =
  "inline-flex items-center gap-1.5 hover:text-ink hover:underline underline-offset-2 transition-colors";

export const Footer = () => {
  return (
    <footer className="border-t">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 text-sm text-ink-soft flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <span>
          © {new Date().getFullYear()} Srivatsa Nayak · Software Engineer,
          Bangalore, India
        </span>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {socials.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_CLASS}
            >
              <link.icon className="h-4 w-4" aria-hidden="true" />
              {link.label}
            </a>
          ))}
          <a href="/Resume_Srivatsa_Nayak.pdf" download className={LINK_CLASS}>
            <IconFileText className="h-4 w-4" aria-hidden="true" />
            Resume (PDF)
          </a>
          <CopyEmailButton className="text-ink-soft" underline={false} />
        </div>
      </div>
    </footer>
  );
};
