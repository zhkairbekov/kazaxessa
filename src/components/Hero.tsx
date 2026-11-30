"use client";

import Image from "next/image";
import { ArrowUpRight, Radio } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useTwitchStatus } from "@/components/TwitchStatusProvider";

export function Hero() {
  const { liveStatus } = useTwitchStatus();
  const isLive = liveStatus.status === "live";

  return (
    <section
      id="top"
      className="editorial-grain relative overflow-x-clip bg-[var(--bg-night)] pt-20 pb-8 sm:pt-24 sm:pb-12 md:pt-24 md:pb-12 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-between lg:pt-26 lg:pb-10"
    >
      {/* Едва заметный верхний контровой свет в палитре комнаты стрима — без неонового свечения */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[360px] w-[480px] opacity-35"
        style={{
          background:
            "radial-gradient(ellipse at 78% 18%, rgba(192, 155, 248, 0.14) 0%, rgba(223, 146, 184, 0.05) 38%, rgba(13, 12, 16, 0) 72%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1380px] px-4 sm:px-6 md:px-8 lg:my-auto lg:px-12">
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:items-center md:gap-8 lg:gap-6">
          {/* Текстовая колонка: компактный первый экран на телефоне, 2 колонки уже с планшета (md) */}
          <div className="relative z-20 md:col-span-6 lg:py-4">
            <div className="hero-stagger hero-stagger-1 flex flex-wrap items-center gap-3">
              <span className="font-script text-[24px] leading-none text-[var(--accent-iris)] sm:text-[28px] lg:text-[32px]">
                {siteConfig.hero.signature}
              </span>

              {isLive && (
                <a
                  href="#live"
                  className="inline-flex items-center gap-2 rounded-[3px] border border-[#e5484d]/45 bg-[#e5484d]/15 px-2.5 py-1 text-xs font-medium text-[#ffd0d1]"
                >
                  <Radio
                    className="h-3.5 w-3.5 text-[var(--accent-live)]"
                    aria-hidden="true"
                  />
                  <span>
                    В эфире{liveStatus.gameName ? ` — ${liveStatus.gameName}` : ""}
                  </span>
                </a>
              )}
            </div>

            <h1 className="hero-stagger hero-stagger-2 mt-2.5 font-display text-[clamp(2.55rem,11vw,3.8rem)] leading-[0.92] font-semibold tracking-[-0.045em] text-[var(--fg-chalk)] md:mt-3 md:text-[clamp(2.85rem,5.3vw,4.35rem)] lg:text-[clamp(3.3rem,5.4vw,5.4rem)] xl:-mr-14 xl:text-[6.4rem]">
              <span className="block">KAZA</span>
              <span className="block pl-[0.36em] sm:pl-[0.44em] xl:pl-[0.54em]">
                XESSA
              </span>
            </h1>

            {/* Мобильный диптих (только < md): 2 живых кадра рядом без пустых чёрных зон, помещается в 1 экран */}
            <div className="hero-stagger hero-stagger-3 mt-5 grid grid-cols-12 items-stretch gap-2.5 md:hidden">
              <div className="relative col-span-8 aspect-[4/3] overflow-hidden rounded-[3px] bg-[var(--bg-surface)]">
                <Image
                  src={siteConfig.hero.mainPhoto.src}
                  alt={siteConfig.hero.mainPhoto.alt}
                  fill
                  priority
                  sizes="64vw"
                  className="object-cover object-[50%_24%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0c10]/55 via-transparent to-transparent"
                />
              </div>

              <div className="relative col-span-4 overflow-hidden rounded-[3px] border border-[var(--line-dark)] bg-[var(--bg-surface)]">
                <Image
                  src={siteConfig.hero.insetPhoto.src}
                  alt={siteConfig.hero.insetPhoto.alt}
                  fill
                  priority
                  sizes="32vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0c10]/80 via-transparent to-transparent"
                />
                <span className="absolute right-2 bottom-1.5 left-2 font-script text-[15px] leading-tight text-[#ebe4f7]">
                  NOVAQ #{siteConfig.brand.jerseyNumber}
                </span>
              </div>
            </div>

            <p className="hero-stagger hero-stagger-3 mt-4 max-w-[42ch] text-[15px] leading-[1.6] text-[#c3bccf] sm:text-[16px] md:mt-6 lg:text-[17px] lg:leading-[1.65]">
              {siteConfig.hero.lead}
            </p>

            <div className="hero-stagger hero-stagger-4 mt-5 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-5 md:mt-7">
              <a
                href={siteConfig.hero.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex items-center justify-center gap-2 rounded-[3px] bg-[var(--accent-iris)] px-4 py-3 text-[14px] font-semibold text-[#130f1a] hover:bg-[#ceb0ff] sm:px-6 sm:py-3.5 sm:text-[15px]"
              >
                <span className="whitespace-nowrap">
                  {siteConfig.hero.primaryCta.label}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.hero.secondaryCta.href}
                className="pressable inline-flex items-center justify-center rounded-[3px] border border-[var(--line-dark-strong)] px-4 py-3 text-[14px] font-medium text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] hover:text-[var(--accent-iris)] sm:rounded-none sm:border-0 sm:border-b sm:px-1 sm:py-2.5 sm:text-[15px]"
              >
                {siteConfig.hero.secondaryCta.label}
              </a>
            </div>
          </div>

          {/* Планшет (md) и десктоп (lg/xl): 2-слойная редакционная фотокомпозиция без коллизии с текстом */}
          <div className="relative z-10 hidden md:col-span-6 md:block lg:pl-2 xl:pl-4">
            <div className="relative ml-auto w-full max-w-[630px]">
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[3px] bg-[var(--bg-surface)]">
                <Image
                  src={siteConfig.hero.mainPhoto.src}
                  alt={siteConfig.hero.mainPhoto.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 48vw, 630px"
                  className="photo-zoom object-cover object-[50%_26%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0c10]/65 via-transparent to-[#0d0c10]/10"
                />
              </div>

              <figure className="relative -mt-14 ml-4 w-[144px] lg:-mt-16 lg:-ml-4 lg:w-[172px] xl:-mt-24 xl:-ml-12 xl:w-[202px]">
                <div className="group relative aspect-[3/4] overflow-hidden rounded-[2px] border border-[var(--line-dark-strong)] bg-[var(--bg-surface)] shadow-[0_24px_50px_rgba(0,0,0,0.55)]">
                  <Image
                    src={siteConfig.hero.insetPhoto.src}
                    alt={siteConfig.hero.insetPhoto.alt}
                    fill
                    sizes="205px"
                    className="photo-zoom object-cover object-center"
                  />
                </div>
                <figcaption className="mt-2 font-script text-[17px] leading-none text-[#d7cfe4] lg:text-[18px]">
                  {siteConfig.hero.insetPhoto.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>

      {/* Нижняя редакционная полоса соцсетей и локации */}
      <div className="relative mx-auto mt-7 w-full max-w-[1380px] px-4 sm:mt-9 sm:px-6 md:px-8 lg:mt-8 lg:px-12">
        <div className="flex flex-col gap-3 border-t border-[var(--line-dark)] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-6">
            {siteConfig.socials.items.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] text-[var(--fg-muted)] transition-colors duration-150 hover:text-[var(--accent-iris)] sm:text-[14px]"
              >
                {social.name}
              </a>
            ))}
          </div>

          <div className="flex items-center justify-between gap-6 text-[12px] text-[var(--fg-muted)] sm:justify-end sm:text-[13px]">
            <span>{siteConfig.brand.location}</span>
            <a
              href="#about"
              className="hidden text-[var(--fg-chalk)] transition-colors duration-150 hover:text-[var(--accent-iris)] sm:inline"
            >
              Ниже о себе
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
