import { useEffect, useState } from "react";
import { GraduationCap, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Button } from "@/components/shared/Button";
import { navItems } from "@/data/siteData";
import { cn } from "@/utils/cn";

export function Navbar() {
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-12 z-40 transition-all duration-300",
          isScrolled ? "px-3 sm:px-6" : "px-0"
        )}
      >
        <div
          className={cn(
            "section-shell flex max-w-7xl items-center justify-between rounded-[1.5rem] border px-4 py-3 transition-all duration-300 sm:px-6",
            isScrolled
              ? "border-white/40 bg-white/74 shadow-[0_20px_50px_rgba(15,23,42,0.14)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/70"
              : "border-transparent bg-transparent"
          )}
        >
          <Link className="flex items-center gap-3" to="/">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--brand-deep),var(--brand-blue))] text-white shadow-glow">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-2xl leading-none text-[var(--ink)]">
                Aurora Heights
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">
                International School
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === item.href
                  : pathname.startsWith(item.href);

              return (
                <Link
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition",
                    isActive
                      ? "bg-[var(--surface-soft)] text-[var(--ink)]"
                      : "text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--ink)]"
                  )}
                  key={item.href}
                  to={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            <Button href="/admissions">Apply Now</Button>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <ThemeToggle />
            <button
              aria-label="Toggle menu"
              className="rounded-full border border-[var(--border-strong)] bg-[var(--surface-soft)] p-3 text-[var(--ink)]"
              onClick={() => setIsMenuOpen((current) => !current)}
              type="button"
            >
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen ? (
        <div className="fixed inset-x-4 top-32 z-40 rounded-[2rem] border border-white/35 bg-white/92 p-6 shadow-glow backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/92 lg:hidden">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                className="rounded-2xl px-4 py-3 text-base font-medium text-[var(--ink)] transition hover:bg-[var(--surface-soft)]"
                key={item.href}
                onClick={() => setIsMenuOpen(false)}
                to={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Button
            className="mt-5 w-full"
            href="/admissions"
            onClick={() => setIsMenuOpen(false)}
          >
            Apply Now
          </Button>
        </div>
      ) : null}
    </>
  );
}
