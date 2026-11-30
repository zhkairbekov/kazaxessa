"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PhotoReveal, Reveal } from "@/components/Reveal";

export function CommunityBand() {
  return (
    <section
      id="community"
      className="editorial-grain relative border-t border-[var(--line-dark)] bg-[var(--bg-night)] py-14 sm:py-20 md:py-24 lg:py-30"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12 md:items-center md:gap-8 lg:items-end lg:gap-10">
          {/* Приглашение в Telegram-канал */}
          <Reveal className="md:col-span-6">
            <span className="font-script text-[25px] leading-none text-[var(--accent-iris)] sm:text-[28px]">
              {siteConfig.community.handwrittenNote}
            </span>

            <h2 className="mt-2.5 font-display text-[clamp(1.75rem,4vw,3.25rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--fg-chalk)]">
              {siteConfig.community.heading}
            </h2>

            <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.65] text-[#bfb8cd] sm:mt-5 sm:text-[16px] lg:text-[17px] lg:leading-[1.7]">
              {siteConfig.community.copy}
            </p>

            <div className="mt-6 sm:mt-7">
              <a
                href={siteConfig.community.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group pressable inline-flex w-full items-center justify-center gap-2.5 rounded-[3px] bg-[var(--fg-chalk)] px-6 py-3.5 text-[14px] font-semibold text-[#130f1a] hover:bg-[var(--accent-iris)] sm:w-auto sm:text-[15px]"
              >
                <span>{siteConfig.community.ctaLabel}</span>
                <ArrowUpRight
                  className="icon-nudge-tr h-4 w-4"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          {/* Лента реальных моментов из канала */}
          <div className="md:col-span-6">
            <div className="grid grid-cols-3 items-end gap-2.5 sm:gap-4 lg:gap-5">
              {siteConfig.community.galleryStrip.map((item, idx) => (
                <PhotoReveal
                  key={item.src}
                  delay={idx * 0.06}
                  className={idx === 1 ? "mb-3 sm:mb-5 lg:mb-7" : ""}
                >
                  <figure className="group">
                    <div className="frame-lift relative aspect-[3/4] w-full overflow-hidden rounded-[2px] border border-transparent bg-[var(--bg-surface)] hover:border-[var(--line-dark-strong)]">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 768px) 30vw, 220px"
                        className="photo-zoom object-cover object-top"
                      />
                    </div>
                    <figcaption className="mt-2 font-script text-[15px] leading-tight text-[#d7cfe4] transition-colors duration-150 group-hover:text-[var(--accent-iris)] sm:text-[18px] lg:text-[19px]">
                      {item.caption}
                    </figcaption>
                  </figure>
                </PhotoReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
