"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PhotoReveal, Reveal } from "@/components/Reveal";

export function DonateSection() {
  return (
    <section
      id="support"
      className="relative border-t border-[var(--line-dark)] bg-[var(--bg-surface)] py-14 sm:py-20 md:py-24 lg:py-30"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Планшет и десктоп: вертикальный ночной портрет слева */}
          <PhotoReveal className="hidden md:col-span-4 md:block lg:col-span-5">
            <div className="relative max-w-[390px]">
              <div className="group relative aspect-[3/4] w-full overflow-hidden rounded-[3px] bg-[#0b0a0f]">
                <Image
                  src={siteConfig.support.photo.src}
                  alt={siteConfig.support.photo.alt}
                  fill
                  sizes="(max-width: 1024px) 32vw, 390px"
                  className="photo-zoom object-cover object-[50%_38%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15121b]/55 via-transparent to-transparent"
                />
              </div>
            </div>
          </PhotoReveal>

          {/* Основная колонка */}
          <div className="md:col-span-8 lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-4 md:block">
                <div className="relative h-22 w-18 shrink-0 overflow-hidden rounded-[3px] border border-[var(--line-dark-strong)] bg-[#0b0a0f] md:hidden">
                  <Image
                    src={siteConfig.support.photo.src}
                    alt={siteConfig.support.photo.alt}
                    fill
                    sizes="80px"
                    className="object-cover object-[50%_34%]"
                  />
                </div>
                <div>
                  <h2 className="font-display text-[clamp(1.6rem,4vw,3.1rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--fg-chalk)]">
                    {siteConfig.support.heading}
                  </h2>
                </div>
              </div>

              <p className="mt-4 max-w-[50ch] text-[15px] leading-[1.65] text-[#c5bed3] sm:mt-5 sm:text-[16px] lg:text-[17px] lg:leading-[1.7]">
                {siteConfig.support.copy}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-7 divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)] sm:mt-9">
                {siteConfig.support.options.map((option, index) => {
                  const isPrimary = index === 0;
                  return (
                    <div
                      key={option.id}
                      className="flex flex-col gap-4 py-5.5 transition-colors duration-200 hover:bg-white/[0.018] lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-2 lg:py-7"
                    >
                      <div className="min-w-0 max-w-[40ch]">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                          <h3 className="font-display text-[19px] font-medium tracking-[-0.02em] text-[var(--fg-chalk)] sm:text-[22px]">
                            {option.name}
                          </h3>
                          <span className="text-[12px] text-[var(--accent-iris)] sm:text-[13px]">
                            {option.regionLabel}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[13px] leading-[1.55] text-[#bcb4ca] sm:mt-2 sm:text-[14px]">
                          {option.description}
                        </p>
                      </div>

                      <a
                        href={option.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group pressable inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-[3px] px-4 py-3 text-[13px] font-semibold whitespace-nowrap sm:w-fit sm:px-5 sm:py-3.5 sm:text-[14px] ${
                          isPrimary
                            ? "bg-[var(--accent-iris)] text-[#130f1a] hover:bg-[#ceb0ff]"
                            : "border border-[var(--line-dark-strong)] bg-transparent text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] hover:bg-[var(--accent-iris)]/10 hover:text-[var(--accent-iris)]"
                        }`}
                      >
                        <span>{option.ctaLabel}</span>
                        <ArrowUpRight
                          className="icon-nudge-tr h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
