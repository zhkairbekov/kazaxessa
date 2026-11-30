"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";

export function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="surface-light relative bg-[var(--bg-gallery)] py-20 text-[var(--fg-ink)] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Левая полоса: редакционная заметка и проверенные факты */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h2 className="font-display text-[clamp(2rem,4.2vw,3.15rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[var(--fg-ink)]">
                {siteConfig.about.heading}
              </h2>

              <div className="mt-7 space-y-5 text-[16px] leading-[1.7] text-[#352f42] sm:text-[17px]">
                {siteConfig.about.paragraphs.map((paragraph, index) => (
                  <p key={index} className="max-w-[44ch]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Спокойный реестр реальных фактов — без выдуманной статистики */}
            <dl className="mt-12 divide-y divide-[var(--line-light)] border-y border-[var(--line-light)]">
              {siteConfig.about.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[140px_1fr] sm:items-baseline sm:gap-4"
                >
                  <dt className="text-[13px] font-medium text-[var(--fg-ink-muted)]">
                    {fact.label}
                  </dt>
                  <dd className="text-[15px] font-medium text-[var(--fg-ink)]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Правая полоса: журнальный фотоколлаж разного масштаба */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="grid grid-cols-12 items-start gap-4 sm:gap-6">
              {/* Высокий портрет на закате в Стамбуле */}
              <motion.figure
                initial={
                  reduceMotion
                    ? { opacity: 1 }
                    : { clipPath: "inset(0 0 12% 0)", opacity: 0.7 }
                }
                whileInView={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
                className="col-span-7 sm:col-span-6 lg:mt-6"
              >
                <div className="group relative aspect-[2/3] w-full overflow-hidden rounded-[2px] bg-[#d9d6e2]">
                  <Image
                    src={siteConfig.about.photos.primary.src}
                    alt={siteConfig.about.photos.primary.alt}
                    fill
                    sizes="(max-width: 768px) 60vw, 380px"
                    className="photo-zoom object-cover object-center"
                  />
                </div>
                <figcaption className="mt-2.5 font-script text-[20px] leading-none text-[#4c425e]">
                  {siteConfig.about.photos.primary.caption}
                </figcaption>
              </motion.figure>

              {/* Правая стопка: горизонтальный Париж + живой фан-арт на бумаге */}
              <div className="col-span-5 flex flex-col gap-6 sm:col-span-6 sm:gap-9">
                <figure>
                  <div className="group relative aspect-[3/2] w-full overflow-hidden rounded-[2px] bg-[#d9d6e2]">
                    <Image
                      src={siteConfig.about.photos.secondary.src}
                      alt={siteConfig.about.photos.secondary.alt}
                      fill
                      sizes="(max-width: 768px) 42vw, 340px"
                      className="photo-zoom object-cover object-[50%_25%]"
                    />
                  </div>
                  <figcaption className="mt-2.5 font-script text-[20px] leading-none text-[#4c425e]">
                    {siteConfig.about.photos.secondary.caption}
                  </figcaption>
                </figure>

                <figure className="ml-auto w-[92%] sm:w-[76%] lg:-rotate-[1.5deg]">
                  <div className="group relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-white p-2 shadow-[0_14px_34px_rgba(21,18,29,0.1)] sm:p-2.5">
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
                  <figcaption className="mt-2.5 text-right font-script text-[20px] leading-none text-[#4c425e]">
                    {siteConfig.about.photos.fanart.caption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
