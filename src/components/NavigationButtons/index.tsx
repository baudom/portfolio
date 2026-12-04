"use client";

import { FC, useEffect, useState, MouseEvent } from "react";
import quickLinks from "@/utils/quick-links";
import { cn } from "@/utils/tailwind";

const NavigationButtons: FC = () => {
  const [navShown, setNavShown] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    const sectionIds = quickLinks.map(
      (link) => link.anchor.replace("#", "") || "start",
    );
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    let prevScrollY = window.scrollY;
    const visibleHeights = new Map<string, number>();

    const syncActiveSection = () => {
      if (window.scrollY < 80) {
        setActiveIdx(0);
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveIdx(sectionIds.length - 1);
        return;
      }

      let bestId: string | null = null;
      let bestHeight = 0;

      visibleHeights.forEach((height, id) => {
        if (height > bestHeight) {
          bestHeight = height;
          bestId = id;
        }
      });

      if (bestId) {
        const index = sectionIds.indexOf(bestId);
        if (index !== -1) {
          setActiveIdx(index);
        }
      }
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setNavShown(currentScrollY > 150);

      // Clear URL hash only when actively scrolling back to top, not during downward jump from y=0
      if (
        currentScrollY < 80 &&
        currentScrollY < prevScrollY &&
        window.location.hash
      ) {
        window.history.replaceState(null, "", window.location.pathname);
      }

      prevScrollY = currentScrollY;
      syncActiveSection();
    };

    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleHeights.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRect.height : 0,
          );
        });
        syncActiveSection();
      },
      {
        rootMargin: "-15% 0px -25% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    sections.forEach((section) => activeObserver.observe(section));
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      activeObserver.disconnect();
    };
  }, []);

  const handleLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    anchor: string,
    idx: number,
  ) => {
    e.preventDefault();
    setActiveIdx(idx);

    if (anchor === "#" || anchor === "#start" || !anchor) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", window.location.pathname);
      return;
    }

    const targetId = anchor.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", anchor);
    }
  };

  return (
    <nav
      aria-hidden={!navShown}
      className={cn(
        "fixed z-50 transition-all duration-500 ease-in-out select-none print:hidden",
        "bg-foreground/90 backdrop-blur-md border border-background/15 shadow-2xl rounded-2xl text-background",
        "skewed",
        "bottom-4 left-4 right-4 sm:left-6 sm:right-6 md:left-[12.5%] md:right-[12.5%] lg:left-auto lg:right-8 lg:bottom-8 lg:w-auto",
        "p-2.5 lg:p-3",
        navShown
          ? "opacity-100 translate-y-0 lg:translate-x-0"
          : "opacity-0 pointer-events-none translate-y-24 lg:translate-y-0 lg:translate-x-24",
      )}
      aria-label="Navigation"
    >
      <div className="flex flex-row justify-around items-center w-full lg:flex-col lg:justify-start lg:w-auto lg:gap-3">
        {quickLinks.map((link, idx) => {
          const isActive = activeIdx === idx;
          return (
            <a
              key={link.title}
              href={link.anchor}
              tabIndex={navShown ? 0 : -1}
              onClick={(e) => handleLinkClick(e, link.anchor, idx)}
              className="relative group flex flex-col items-center gap-1 flex-1 lg:flex-none rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
              aria-current={isActive ? "page" : undefined}
              title={link.title}
              aria-label={link.title}
            >
              <div className="hidden lg:block absolute right-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-all duration-200 pointer-events-none z-10">
                <div className="px-2.5 py-1 rounded-lg bg-foreground text-card-heading text-xs font-semibold border border-background/15 shadow-xl whitespace-nowrap">
                  <span className="skewed-reverse inline-block">
                    {link.title}
                  </span>
                </div>
              </div>

              <div
                className={cn(
                  "flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 rounded-xl transition-all duration-200",
                  isActive
                    ? "bg-secondary text-background shadow-lg shadow-secondary/40 border border-secondary scale-105"
                    : "bg-glass text-card-highlight border border-glass group-hover:bg-secondary/30 group-hover:border-secondary/60 group-hover:text-background",
                )}
              >
                <link.icon
                  size="1.25rem"
                  className="skewed-reverse"
                />
              </div>

              <span
                className={cn(
                  "text-[10px] sm:text-xs lg:hidden skewed-reverse transition-colors duration-200",
                  isActive
                    ? "text-background font-bold"
                    : "text-muted font-medium group-hover:text-background",
                )}
              >
                {link.title}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
};

export default NavigationButtons;
