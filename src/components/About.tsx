"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site";
import { FaceitBadge } from "@/components/FaceitBadge";
import { PhotoReveal, Reveal } from "@/components/Reveal";
import type { FaceitProfileData } from "@/lib/faceit";

export function About({
  faceitProfile,
}: {
  faceitProfile?: FaceitProfileData;
}) {
  return (
    <section
      id="about"
      className="surface-light relative bg-[var(--bg-gallery)] py-14 text-[var(--fg-ink)] sm:py-20 md:py-24 lg:py-30"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-9 md:grid-cols-12 md:items-start md:gap-8 lg:gap-10">
          {/* Левая полоса: редакционная заметка и компактный реестр фактов */}
          <div className="flex flex-col justify-between md:col-span-6 lg:col-span-5">
            <Reveal>
              <h2 className="font-display text-[clamp(1.75rem,4vw,3.1rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--fg-ink)]">
                {siteConfig.about.heading}
              </h2>

              <div className="mt-5 space-y-3.5 text-[15px] leading-[1.65] text-[#352f42] sm:mt-6 sm:space-y-4 sm:text-[16px] lg:text-[17px] lg:leading-[1.7]">
                {siteConfig.about.paragraphs.map((paragraph, index) => (
                  <p key={index} className="max-w-[44ch]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <dl className="mt-7 grid grid-cols-2 gap-x-4 gap-y-4 border-y border-[var(--line-light)] py-4 lg:mt-10 lg:block lg:divide-y lg:divide-[var(--line-light)] lg:py-0">
                {siteConfig.about.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col gap-0.5 lg:grid lg:grid-cols-[136px_1fr] lg:items-baseline lg:gap-4 lg:py-3.5"
                  >
                    <dt className="text-[12px] font-medium text-[var(--fg-ink-muted)] lg:text-[13px]">
                      {fact.label}
                    </dt>
                    <dd className="text-[14px] leading-[1.4] font-medium text-[var(--fg-ink)] lg:text-[15px]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <FaceitBadge initialProfile={faceitProfile} />
            </Reveal>
          </div>

          {/* Правая полоса: собранный журнальный фотоколлаж */}
          <div className="md:col-span-6 lg:col-span-7 lg:pl-6">
            <div className="grid grid-cols-12 items-start gap-3 sm:gap-4 lg:gap-6">
              {/* Высокий портрет на закате в Стамбуле */}
              <PhotoReveal className="col-span-7 sm:col-span-6 lg:mt-6">
                <figure className="group">
                  <div className="relative aspect-[2/3] w-full overflow-hidden rounded-[2px] bg-[#d9d6e2]">
                    <Image
                      src={siteConfig.about.photos.primary.src}
                      alt={siteConfig.about.photos.primary.alt}
                      fill
                      sizes="(max-width: 768px) 58vw, (max-width: 1024px) 28vw, 380px"
                      className="photo-zoom object-cover object-center"
                    />
                  </div>
                  <figcaption className="mt-2 font-script text-[18px] leading-none text-[#4c425e] sm:text-[20px]">
                    {siteConfig.about.photos.primary.caption}
                  </figcaption>
                </figure>
              </PhotoReveal>

              {/* Правая стопка: горизонтальный Париж + фан-арт на бумаге */}
              <div className="col-span-5 flex flex-col gap-4 sm:col-span-6 sm:gap-6 lg:gap-8">
                <PhotoReveal delay={0.07}>
                  <figure className="group">
                    <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[2px] bg-[#d9d6e2]">
                      <Image
                        src={siteConfig.about.photos.secondary.src}
                        alt={siteConfig.about.photos.secondary.alt}
                        fill
                        sizes="(max-width: 768px) 40vw, (max-width: 1024px) 24vw, 340px"
                        className="photo-zoom object-cover object-[50%_25%]"
                      />
                    </div>
                    <figcaption className="mt-2 font-script text-[18px] leading-none text-[#4c425e] sm:text-[20px]">
                      {siteConfig.about.photos.secondary.caption}
                    </figcaption>
                  </figure>
                </PhotoReveal>

                <PhotoReveal
                  delay={0.13}
                  className="ml-auto w-[94%] sm:w-[82%] lg:w-[76%]"
                >
                  <figure className="group lg:-rotate-[1.5deg]">
                    <div className="frame-lift relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-white p-1.5 shadow-[0_12px_28px_rgba(21,18,29,0.1)] hover:shadow-[0_18px_38px_rgba(21,18,29,0.16)] sm:p-2">
                      <div className="relative h-full w-full overflow-hidden">
                        <Image
                          src={siteConfig.about.photos.fanart.src}
                          alt={siteConfig.about.photos.fanart.alt}
                          fill
                          sizes="(max-width: 768px) 38vw, 240px"
                          className="photo-zoom object-cover object-top"
                        />
                      </div>
                    </div>
                    <figcaption className="mt-2 text-right font-script text-[18px] leading-none text-[#4c425e] sm:text-[20px] p-[10px]">
                      {siteConfig.about.photos.fanart.caption}
                    </figcaption>
                  </figure>
                </PhotoReveal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
