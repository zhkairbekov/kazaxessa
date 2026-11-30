"use client";

import Image from "next/image";
import { ArrowUp, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[var(--line-dark)] bg-[#09080c] pt-11 pb-6 sm:pt-14 sm:pb-8">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Мобильная и планшетная компактная шапка футера (< lg) */}
        <div className="pb-8 lg:hidden">
          <div className="flex items-start justify-between gap-4">
            <div>
              <a
                href="#top"
                className="pressable font-display text-[17px] font-semibold tracking-[-0.03em] text-[var(--fg-chalk)] hover:text-[var(--accent-iris)]"
              >
                {siteConfig.brand.nickname}
              </a>
              <p className="mt-1 text-[13px] text-[var(--fg-muted)]">
                {siteConfig.brand.realName}, {siteConfig.brand.team}
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Вернуться наверх"
              className="group pressable inline-flex shrink-0 items-center gap-1.5 rounded-[3px] border border-[var(--line-dark-strong)] px-3 py-2 text-[12px] font-medium text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] hover:text-[var(--accent-iris)]"
            >
              <span>Наверх</span>
              <ArrowUp
                className="icon-nudge-up h-3.5 w-3.5"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-6 md:flex md:items-center md:justify-between">
            <nav
              aria-label="Разделы сайта"
              className="flex flex-col gap-2.5 text-[14px] text-[var(--fg-muted)] md:flex-row md:flex-wrap md:gap-x-5"
            >
              {siteConfig.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="link-editorial w-fit hover:text-[var(--fg-chalk)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-2.5 text-[14px] text-[var(--fg-muted)] md:flex-row md:flex-wrap md:gap-x-5">
              {siteConfig.socials.items.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-editorial w-fit hover:text-[var(--accent-iris)]"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Десктоп (lg+) */}
        <div className="hidden grid-cols-12 items-start gap-6 pb-10 lg:grid">
          <div className="lg:col-span-3">
            <a
              href="#top"
              className="pressable font-display text-[17px] font-semibold tracking-[-0.03em] text-[var(--fg-chalk)] hover:text-[var(--accent-iris)]"
            >
              {siteConfig.brand.nickname}
            </a>
            <p className="mt-2 text-[14px] text-[var(--fg-muted)]">
              {siteConfig.brand.realName}, {siteConfig.brand.team}
            </p>
          </div>

          <nav
            aria-label="Навигация в подвале"
            className="flex flex-wrap justify-center gap-x-5 gap-y-2 lg:col-span-5"
          >
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="link-editorial text-[14px] text-[var(--fg-muted)] hover:text-[var(--fg-chalk)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-end gap-4 lg:col-span-4">
            <div className="flex flex-wrap gap-x-4 gap-y-2 lg:gap-x-5">
              {siteConfig.socials.items.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-editorial text-[14px] text-[var(--fg-muted)] hover:text-[var(--accent-iris)]"
                >
                  {social.name}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Вернуться наверх"
              className="group pressable inline-flex items-center gap-1.5 rounded-[3px] border border-[var(--line-dark-strong)] px-3.5 py-2 text-[13px] font-medium whitespace-nowrap text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] hover:text-[var(--accent-iris)]"
            >
              <span>Наверх</span>
              <ArrowUp
                className="icon-nudge-up h-3.5 w-3.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Нижняя полоса: копирайт и авторская плашка разработчика */}
        <div className="flex flex-col-reverse gap-4 border-t border-[var(--line-dark)] py-6 sm:flex-row sm:items-center sm:justify-between sm:py-7">
          <p className="text-[12px] text-[#736c80] sm:text-[13px]">
            © {siteConfig.brand.copyrightYear} {siteConfig.brand.nickname}
          </p>

          <a
            href={siteConfig.developer.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group pressable inline-flex w-full items-center gap-3.5 rounded-[3px] border border-[var(--line-dark-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 hover:border-[var(--accent-iris)] hover:bg-[#1a1624] sm:w-auto"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[2px] border border-[var(--line-dark)] bg-[#0d0c10] transition-colors duration-150 group-hover:border-[var(--accent-iris)]/40">
              <Image
                src={siteConfig.developer.logoSrc}
                alt={siteConfig.developer.logoAlt}
                width={40}
                height={40}
                className="photo-zoom h-8 w-8 object-contain"
              />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-[11px] font-medium tracking-[0.03em] text-[var(--fg-muted)]">
                {siteConfig.developer.label}
              </span>
              <span className="mt-0.5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--fg-chalk)] transition-colors duration-150 group-hover:text-[var(--accent-iris)] sm:text-[14px]">
                <span className="truncate">{siteConfig.developer.name}</span>
                <ExternalLink
                  className="icon-nudge-tr h-3.5 w-3.5 shrink-0 text-[var(--fg-muted)] transition-colors duration-150 group-hover:text-[var(--accent-iris)]"
                  aria-hidden="true"
                />
              </span>
            </span>
          </a>
        </div>

        {/* Архитектурная подпись во всю ширину внизу страницы */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none border-t border-[var(--line-dark)] pt-5 text-center font-display text-[clamp(2.2rem,12.2vw,10.5rem)] leading-[0.86] font-semibold tracking-[-0.05em] text-[#17141f] sm:pt-6"
        >
          {siteConfig.brand.displayTitle}
        </div>
      </div>
    </footer>
  );
}
