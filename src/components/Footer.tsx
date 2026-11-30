"use client";

import Image from "next/image";
import { ArrowUp, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[var(--line-dark)] bg-[#09080c] pt-14 pb-8 sm:pt-16">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-3">
            <a
              href="#top"
              className="font-display text-[17px] font-semibold tracking-[-0.03em] text-[var(--fg-chalk)]"
            >
              {siteConfig.brand.nickname}
            </a>
            <p className="mt-2.5 text-[14px] text-[var(--fg-muted)]">
              {siteConfig.brand.realName}, {siteConfig.brand.team}
            </p>
          </div>

          <nav
            aria-label="Навигация в подвале"
            className="flex flex-wrap gap-x-5 gap-y-2.5 lg:col-span-5 lg:justify-center"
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

          <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2 lg:col-span-4 lg:justify-end">
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {siteConfig.socials.items.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] text-[var(--fg-muted)] transition-colors duration-150 hover:text-[var(--accent-iris)]"
                >
                  {social.name}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Вернуться наверх"
              className="pressable inline-flex items-center gap-1.5 rounded-[3px] border border-[var(--line-dark-strong)] px-3.5 py-2 text-[13px] font-medium text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] hover:text-[var(--accent-iris)]"
            >
              <span>Наверх</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Нижняя полоса: копирайт и авторская плашка разработчика в стилистике сайта */}
        <div className="flex flex-col gap-5 border-t border-[var(--line-dark)] py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-[#736c80]">
            © {siteConfig.brand.copyrightYear} {siteConfig.brand.nickname}
          </p>

          <a
            href={siteConfig.developer.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group pressable inline-flex self-start items-center gap-3.5 rounded-[3px] border border-[var(--line-dark-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 hover:border-[var(--accent-iris)] hover:bg-[#1a1624] sm:self-auto"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[2px] border border-[var(--line-dark)] bg-[#0d0c10]">
              <Image
                src={siteConfig.developer.logoSrc}
                alt={siteConfig.developer.logoAlt}
                width={40}
                height={40}
                className="photo-zoom h-8 w-8 object-contain"
              />
            </span>
            <span className="flex flex-col">
              <span className="text-[11px] font-medium tracking-[0.03em] text-[var(--fg-muted)]">
                {siteConfig.developer.label}
              </span>
              <span className="mt-0.5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--fg-chalk)] transition-colors duration-150 group-hover:text-[var(--accent-iris)] sm:text-[14px]">
                <span>{siteConfig.developer.name}</span>
                <ExternalLink
                  className="h-3.5 w-3.5 shrink-0 text-[var(--fg-muted)] transition-colors duration-150 group-hover:text-[var(--accent-iris)]"
                  aria-hidden="true"
                />
              </span>
            </span>
          </a>
        </div>

        {/* Архитектурная подпись во всю ширину внизу страницы */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none border-t border-[var(--line-dark)] pt-6 text-center font-display text-[clamp(2.5rem,12.2vw,10.5rem)] leading-[0.86] font-semibold tracking-[-0.05em] text-[#17141f]"
        >
          {siteConfig.brand.displayTitle}
        </div>
      </div>
    </footer>
  );
}
