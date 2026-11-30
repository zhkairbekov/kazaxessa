"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useTwitchStatus } from "@/components/TwitchStatusProvider";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { liveStatus } = useTwitchStatus();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-200 ease-out ${
          scrolled || menuOpen
            ? "border-b border-[var(--line-dark)] bg-[#0d0c10]/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-15 max-w-[1380px] items-center justify-between px-4 sm:h-16 sm:px-6 md:px-8 lg:px-12">
          <div className="flex items-center gap-3.5">
            <a
              href="#top"
              className="font-display text-[15px] font-semibold tracking-[-0.03em] text-[var(--fg-chalk)] transition-colors duration-150 hover:text-[var(--accent-iris)]"
            >
              {siteConfig.brand.nickname}
            </a>

            {isLive && (
              <a
                href="#live"
                className="inline-flex items-center gap-2 rounded-[3px] border border-[#e5484d]/40 bg-[#e5484d]/15 px-2.5 py-1 text-xs font-medium text-[#ffb4b6] transition-colors duration-150 hover:bg-[#e5484d]/25"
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
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[14px] text-[var(--fg-muted)] transition-colors duration-150 hover:text-[var(--fg-chalk)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={siteConfig.links.twitch}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable hidden items-center gap-1.5 rounded-[3px] border border-[var(--line-dark-strong)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] hover:bg-[var(--accent-iris)] hover:text-[#130f1a] sm:inline-flex"
            >
              <span>Twitch</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
              className="pressable inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-[var(--line-dark)] text-[var(--fg-chalk)] hover:border-[var(--line-dark-strong)] lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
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
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#0d0c10] px-6 pt-24 pb-8 lg:hidden"
          >
            <nav aria-label="Мобильная навигация" className="flex flex-col">
              {siteConfig.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-[var(--line-dark)] py-4 font-display text-[22px] font-medium tracking-[-0.02em] text-[var(--fg-chalk)] transition-colors duration-150 active:text-[var(--accent-iris)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={siteConfig.links.twitch}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="pressable flex items-center justify-center rounded-[3px] bg-[var(--accent-iris)] px-4 py-3.5 text-sm font-semibold text-[#130f1a]"
                >
                  Смотреть Twitch
                </a>
                <a
                  href="#support"
                  onClick={() => setMenuOpen(false)}
                  className="pressable flex items-center justify-center rounded-[3px] border border-[var(--line-dark-strong)] px-4 py-3.5 text-sm font-medium text-[var(--fg-chalk)]"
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
                      className="transition-colors hover:text-[var(--fg-chalk)]"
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
