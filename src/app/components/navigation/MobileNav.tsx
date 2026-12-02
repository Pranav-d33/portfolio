"use client";

import { useCallback, useEffect, useRef } from "react";
import { scrollToSection } from "@/lib/scroll";
import { useTheme } from "@/lib/useTheme";
import { Briefcase, FlaskConical, FolderGit2, Mail, Moon, PenLine, Sun, User } from "lucide-react";
import "./mobile-navigation.css";

const navItems = [
  { id: "about", label: "Background", Icon: User },
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "research", label: "Research", Icon: FlaskConical },
  { id: "writing", label: "Writing", Icon: PenLine },
  { id: "projects", label: "Projects", Icon: FolderGit2 },
  { id: "contact", label: "Contact", Icon: Mail },
];

export function MobileNav({
  activeSection,
  onOpenAgentView,
}: {
  activeSection: string;
  onOpenAgentView?: () => void;
}) {
  const { isDark, toggle: toggleDark } = useTheme();

  const scrollTo = useCallback((id: string) => {
    scrollToSection(id);
  }, []);

  /* Chrome on Android lays `position: fixed` out against the LAYOUT viewport,
     which is sized as though the URL bar were already retracted. On first
     paint the bar is still showing, so `bottom: 1rem` resolves to a point
     roughly 60px below what you can actually see — the dock is off screen
     until scrolling collapses the bar. (The chat pill escapes this only
     because its 80px offset happens to clear the bar.) Lift the dock by
     whatever the browser chrome is currently covering. */
  const dockRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const sync = () => {
      const covered = document.documentElement.clientHeight - (vv.offsetTop + vv.height);
      // The soft keyboard shrinks the same viewport; clamp so the dock rides
      // the URL bar without launching itself up the screen on input focus.
      const lift = Math.min(Math.max(covered, 0), 120);
      dockRef.current?.style.setProperty("--dock-lift", `${lift}px`);
    };
    sync();

    /* The layout viewport changes without emitting a visualViewport resize —
       notably when SiteIntro releases `body { overflow: hidden }` and the page
       becomes scrollable, which is precisely when this first goes wrong. Watch
       the document element itself so that resize is not missed. */
    const ro = new ResizeObserver(sync);
    ro.observe(document.documentElement);

    vv.addEventListener("resize", sync);
    vv.addEventListener("scroll", sync);
    window.addEventListener("resize", sync);
    window.addEventListener("orientationchange", sync);
    return () => {
      ro.disconnect();
      vv.removeEventListener("resize", sync);
      vv.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      window.removeEventListener("orientationchange", sync);
    };
  }, []);

  return (
    <>
      {/* Theme: a lone button in the corner, no bar */}
      <button
        onClick={toggleDark}
        className="fixed z-50 top-3 right-3 lg:hidden flex h-11 w-11 items-center justify-center rounded-full border border-border-dim bg-background/70 backdrop-blur-xl text-ebony-text shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
        type="button"
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        title={isDark ? "Light mode" : "Dark mode"}
      >
        {isDark ? <Moon className="w-5 h-5 stroke-[1.7]" aria-hidden="true" /> : <Sun className="w-5 h-5 stroke-[1.7]" aria-hidden="true" />}
      </button>

      {/* Bottom bar: section nav */}
      <nav
        ref={dockRef}
        className="mobile-dock fixed z-50 bottom-4 left-4 right-4 lg:hidden"
        aria-label="Mobile navigation"
      >
        <div className="px-3 py-2 bg-background/70 border border-border-dim rounded-2xl shadow-[0_18px_50px_rgba(0,0,0,0.32)] backdrop-blur-xl overflow-hidden">
          <ul className="flex flex-row justify-between">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollTo(item.id)}
                  aria-current={activeSection === item.id ? "location" : undefined}
                  aria-label={item.label}
                  title={item.label}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                    activeSection === item.id
                      ? "bg-ebony-text/[0.04] dark:bg-white/[0.04] text-ebony-text"
                      : "text-graphite-text hover:text-ebony-text"
                  } transition-colors`}
                  type="button"
                >
                  <item.Icon className="w-5 h-5 stroke-[1.7]" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
