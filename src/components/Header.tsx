"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useTwitchStatus } from "@/components/TwitchStatusProvider";

const DRAWER_EASE = [0.32, 0.72, 0, 1] as const;
const OUT_EASE = [0.23, 1, 0.32, 1] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const { liveStatus } = useTwitchStatus();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
      if (window.scrollY < 160) {
        setActiveSection("");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = siteConfig.navigation
      .map((item) => item.href.replace(/^#/, ""))
      .filter(Boolean);

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0.01,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isLive = liveStatus.status === "live";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-200 ease-out ${
          scrolled || menuOpen
            ? "border-b border-[var(--line-dark)] bg-[#0d0c10]/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-15 max-w-[1380px] items-center justify-between px-4 sm:h-16 sm:px-6 md:px-8 lg:px-12">
          <div className="flex items-center gap-3.5">
            <a
              href="#top"
              className="pressable font-display text-[15px] font-semibold tracking-[-0.03em] text-[var(--fg-chalk)] hover:text-[var(--accent-iris)]"
            >
              {siteConfig.brand.nickname}
            </a>

            {isLive && (
              <a
                href="#live"
                className="pressable inline-flex items-center gap-2 rounded-[3px] border border-[#e5484d]/40 bg-[#e5484d]/15 px-2.5 py-1 text-xs font-medium text-[#ffb4b6] hover:bg-[#e5484d]/25"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent-live)]"
                  aria-hidden="true"
                />
                В эфире
              </a>
            )}
          </div>

          <nav
            aria-label="Основная навигация"
            className="hidden items-center gap-7 lg:flex"
          >
            {siteConfig.navigation.map((item) => {
              const isCurrent = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? "true" : undefined}
                  className={`link-editorial py-1 text-[14px] ${
                    isCurrent
                      ? "font-medium text-[var(--accent-iris)]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg-chalk)]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={siteConfig.links.twitch}
              target="_blank"
              rel="noopener noreferrer"
              className="group pressable hidden items-center gap-1.5 rounded-[3px] border border-[var(--line-dark-strong)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] hover:bg-[var(--accent-iris)] hover:text-[#130f1a] sm:inline-flex"
            >
              <span>Twitch</span>
              <ArrowUpRight
                className="icon-nudge-tr h-3.5 w-3.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
              className="pressable relative inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-[var(--line-dark)] text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {menuOpen ? (
                  <motion.span
                    key="close"
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.14, ease: OUT_EASE }}
                    className="inline-flex"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.14, ease: OUT_EASE }}
                    className="inline-flex"
                  >
                    <Menu className="h-5 w-5" aria-hidden="true" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Навигация по сайту"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              reduceMotion
                ? { opacity: 0, transition: { duration: 0.14 } }
                : { opacity: 0, y: -8, transition: { duration: 0.16, ease: OUT_EASE } }
            }
            transition={{ duration: 0.26, ease: DRAWER_EASE }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#0d0c10] px-6 pt-22 pb-8 lg:hidden"
          >
            <nav aria-label="Мобильная навигация" className="flex flex-col">
              {siteConfig.navigation.map((item, idx) => {
                const isCurrent = activeSection === item.href;
                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: reduceMotion ? 0 : idx * 0.035,
                      ease: OUT_EASE,
                    }}
                    className={`pressable-row flex items-center justify-between border-b border-[var(--line-dark)] py-4 font-display text-[21px] font-medium tracking-[-0.02em] ${
                      isCurrent
                        ? "text-[var(--accent-iris)]"
                        : "text-[var(--fg-chalk)] active:text-[var(--accent-iris)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isCurrent && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent-iris)]"
                        aria-hidden="true"
                      />
                    )}
                  </motion.a>
                );
              })}
            </nav>

            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={siteConfig.links.twitch}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="pressable flex items-center justify-center rounded-[3px] bg-[var(--accent-iris)] px-4 py-3.5 text-sm font-semibold text-[#130f1a] hover:bg-[#ceb0ff]"
                >
                  Смотреть Twitch
                </a>
                <a
                  href="#support"
                  onClick={() => setMenuOpen(false)}
                  className="pressable flex items-center justify-center rounded-[3px] border border-[var(--line-dark-strong)] px-4 py-3.5 text-sm font-medium text-[var(--fg-chalk)] hover:border-[var(--accent-iris)]"
                >
                  Поддержать
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-sm text-[var(--fg-muted)]">
                <div className="flex flex-wrap gap-4">
                  {siteConfig.socials.items.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-editorial hover:text-[var(--fg-chalk)]"
                    >
                      {social.name}
                    </a>
                  ))}
                </div>
                <span className="font-script text-xl text-[var(--accent-iris)]">
                  {siteConfig.brand.realName} #{siteConfig.brand.jerseyNumber}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
