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
      className="editorial-grain relative overflow-x-clip bg-[var(--bg-night)] pt-22 pb-14 sm:pt-28 sm:pb-20 lg:min-h-[100svh] lg:flex lg:flex-col lg:justify-between lg:pt-28 lg:pb-12"
    >
      {/* Едва заметный верхний контровой свет в палитре комнаты стрима — без неонового свечения */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[420px] w-[520px] opacity-35"
        style={{
          background:
            "radial-gradient(ellipse at 78% 18%, rgba(192, 155, 248, 0.14) 0%, rgba(223, 146, 184, 0.05) 38%, rgba(13, 12, 16, 0) 72%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:my-auto lg:px-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:items-center lg:gap-6">
          {/* Левая колонка: авторская типографика и личное обращение */}
          <div className="relative z-20 lg:col-span-6 lg:py-4">
            <div className="hero-stagger hero-stagger-1 flex flex-wrap items-center gap-4">
              <span className="font-script text-[28px] leading-none text-[var(--accent-iris)] sm:text-[32px]">
                {siteConfig.hero.signature}
              </span>

              {isLive && (
                <a
                  href="#live"
                  className="inline-flex items-center gap-2 rounded-[3px] border border-[#e5484d]/45 bg-[#e5484d]/15 px-3 py-1 text-xs font-medium text-[#ffd0d1]"
                >
                  <Radio className="h-3.5 w-3.5 text-[var(--accent-live)]" aria-hidden="true" />
                  <span>Сейчас в эфире{liveStatus.gameName ? ` — ${liveStatus.gameName}` : ""}</span>
                </a>
              )}
            </div>

            <h1 className="hero-stagger hero-stagger-2 mt-4 font-display text-[clamp(3.05rem,11.8vw,6.85rem)] leading-[0.9] font-semibold tracking-[-0.045em] text-[var(--fg-chalk)] lg:-mr-20">
              <span className="block">KAZA</span>
              <span className="block pl-[0.42em] sm:pl-[0.58em]">XESSA</span>
            </h1>

            <p className="hero-stagger hero-stagger-3 mt-7 max-w-[42ch] text-[16px] leading-[1.65] text-[#c3bccf] sm:text-[17px]">
              {siteConfig.hero.lead}
            </p>

            <div className="hero-stagger hero-stagger-4 mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href={siteConfig.hero.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex items-center justify-center gap-2.5 rounded-[3px] bg-[var(--accent-iris)] px-6 py-3.5 text-[15px] font-semibold text-[#130f1a] hover:bg-[#ceb0ff]"
              >
                <span>{siteConfig.hero.primaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.hero.secondaryCta.href}
                className="pressable inline-flex items-center justify-center border-b border-[var(--line-dark-strong)] px-1 py-2.5 text-[15px] font-medium text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] hover:text-[var(--accent-iris)]"
              >
                {siteConfig.hero.secondaryCta.label}
              </a>
            </div>
          </div>

          {/* Правая колонка: живая фотография со стрима + перекрывающий кадр джерси #18 */}
          <div className="hero-stagger hero-stagger-3 relative z-10 lg:col-span-6 lg:pl-4">
            <div className="relative ml-auto max-w-[630px]">
              {/* Основной кадр: реальное фото со стрима за микрофоном */}
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[3px] bg-[var(--bg-surface)]">
                <Image
                  src={siteConfig.hero.mainPhoto.src}
                  alt={siteConfig.hero.mainPhoto.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 630px"
                  className="photo-zoom object-cover object-[50%_28%]"
                />
                {/* Мягкое кинематографичное затемнение к нижнему краю для глубины */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0c10]/65 via-transparent to-[#0d0c10]/10"
                />
              </div>

              {/* Второй слой композиции: кадр со спины в джерси kazaxessa #18 на арене */}
              <figure className="relative -mt-12 ml-auto mr-2 w-[156px] sm:-mt-20 sm:mr-6 sm:w-[196px] lg:-mt-24 lg:mr-auto lg:-ml-14 lg:w-[205px]">
                <div className="group relative aspect-[3/4] overflow-hidden rounded-[2px] border border-[var(--line-dark-strong)] bg-[var(--bg-surface)] shadow-[0_24px_50px_rgba(0,0,0,0.55)]">
                  <Image
                    src={siteConfig.hero.insetPhoto.src}
                    alt={siteConfig.hero.insetPhoto.alt}
                    fill
                    sizes="210px"
                    className="photo-zoom object-cover object-center"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between gap-2">
                  <span className="font-script text-[18px] leading-none text-[#d7cfe4]">
                    {siteConfig.hero.insetPhoto.caption}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>

      {/* Нижняя редакционная полоса соцсетей и локации */}
      <div className="relative mx-auto mt-12 w-full max-w-[1380px] px-5 sm:px-8 lg:mt-10 lg:px-12">
        <div className="flex flex-col gap-4 border-t border-[var(--line-dark)] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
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

          <div className="flex items-center justify-between gap-6 text-[13px] text-[var(--fg-muted)] sm:justify-end">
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
