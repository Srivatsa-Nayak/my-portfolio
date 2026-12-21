"use client";
import { navlinks } from "@/constants/navlinks";
import { socials } from "@/constants/socials";
import { Navlink } from "@/types/navlink";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { usePathname } from "next/navigation";
import { twMerge } from "tailwind-merge";
import { IconMenu2, IconX } from "@tabler/icons-react";
import { DownloadResumeButton } from "@/components/ui/DownloadResumeButton";
import { useActiveSection } from "@/components/layout/ActiveSectionProvider";

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection();
  const [heroIdentityVisible, setHeroIdentityVisible] = useState(true);

  const pathname = usePathname();

  // The hero already shows the name, so the header only repeats it once that
  // block has scrolled up behind it. Pages without the hero always show it.
  useEffect(() => {
    const heroIdentity = document.getElementById("hero-identity");
    if (!heroIdentity) {
      setHeroIdentityVisible(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setHeroIdentityVisible(entry.isIntersecting),
      { rootMargin: "-64px 0px 0px 0px" }
    );
    observer.observe(heroIdentity);
    return () => observer.disconnect();
  }, [pathname]);

  const isActive = (href: string) => href.replace("#", "") === activeSection;

  // Links point at "/#section" so they work from other pages too; on the home
  // page the section exists, so scroll to it in place instead.
  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const target = document.getElementById(href.replace("#", ""));
    if (!target) {
      setMobileOpen(false);
      return;
    }
    e.preventDefault();
    // Close the mobile menu before measuring: it sits in the sticky header,
    // so scrolling while it's open would land a menu-height past the section.
    flushSync(() => setMobileOpen(false));
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur border-b">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-6">
        <a
          href="/#home"
          onClick={(e) => scrollToSection(e, "#home")}
          aria-label="Srivatsa Nayak — back to top"
          className="flex items-center gap-2.5 h-9 flex-shrink-0"
        >
          {/* The SN monogram is the site's mark on every screen size (also used
              in the social preview image). */}
          <span
            className="flex h-9 w-9 items-center justify-center rounded-md bg-ink font-display font-bold text-sm text-white"
            aria-hidden="true"
          >
            SN
          </span>
          <span
            className={twMerge(
              "font-display font-bold text-lg tracking-tight text-ink transition-[opacity,visibility] duration-150",
              // `invisible` as well as transparent, so the name isn't in the
              // page text twice while the hero shows it.
              heroIdentityVisible ? "opacity-0 invisible" : "opacity-100 visible"
            )}
            aria-hidden="true"
          >
            Srivatsa Nayak
          </span>
        </a>

        <ul className="hidden md:flex gap-6 m-0 p-0 list-none ml-auto">
          {navlinks.map((link: Navlink) => (
            <li key={link.href}>
              <a
                href={`/${link.href}`}
                onClick={(e) => scrollToSection(e, link.href)}
                className={twMerge(
                  "font-display font-semibold text-sm pb-1 border-b-2 transition-colors",
                  isActive(link.href)
                    ? "border-magenta text-ink"
                    : "border-transparent text-ink-soft hover:text-ink"
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4 flex-shrink-0">
          {socials.map((link: Navlink) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="text-ink-soft hover:text-ink transition-colors"
            >
              <link.icon className="h-5 w-5" />
            </a>
          ))}
          <DownloadResumeButton />
        </div>

        <button
          className="md:hidden ml-auto h-9 w-9 flex items-center justify-center rounded-md border border-ink text-ink flex-shrink-0"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <IconX className="h-5 w-5" />
          ) : (
            <IconMenu2 className="h-5 w-5" />
          )}
        </button>
      </nav>

      {mobileOpen && (
          // CSS-only entrance (see .menu-enter in globals.css), so the site
          // ships no animation library.
          <div className="menu-enter md:hidden border-t bg-paper">
            <div className="flex flex-col px-4 py-3">
              {navlinks.map((link: Navlink) => (
                <a
                  key={link.href}
                  href={`/${link.href}`}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={twMerge(
                    "font-display font-semibold text-base py-2 pl-3 border-l-2 transition-colors",
                    isActive(link.href)
                      ? "border-magenta text-ink"
                      : "border-transparent text-ink-soft hover:text-ink"
                  )}
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center gap-4 pt-3 mt-2 border-t">
                {socials.map((link: Navlink) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="text-ink-soft hover:text-ink transition-colors"
                  >
                    <link.icon className="h-5 w-5" />
                  </a>
                ))}
                <DownloadResumeButton className="ml-auto" />
              </div>
            </div>
          </div>
        )}
    </header>
  );
};
