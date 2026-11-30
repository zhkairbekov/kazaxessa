import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function DonateSection() {
  return (
    <section
      id="support"
      className="relative border-t border-[var(--line-dark)] bg-[var(--bg-surface)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Живой ночной портрет слева — создаёт тёплое человеческое присутствие */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="relative max-w-[390px]">
              <div className="group relative aspect-[5/4] w-full overflow-hidden rounded-[3px] bg-[#0b0a0f] lg:aspect-[3/4]">
                <Image
                  src={siteConfig.support.photo.src}
                  alt={siteConfig.support.photo.alt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 390px"
                  className="photo-zoom object-cover object-[50%_40%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15121b]/55 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>

          {/* Правая колонка: спокойный личный текст и две понятные редакционные полосы */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <h2 className="font-display text-[clamp(1.95rem,4vw,3.1rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--fg-chalk)]">
              {siteConfig.support.heading}
            </h2>

            <p className="mt-5 max-w-[50ch] text-[16px] leading-[1.7] text-[#c5bed3] sm:text-[17px]">
              {siteConfig.support.copy}
            </p>

            <div className="mt-10 divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
              {siteConfig.support.options.map((option, index) => {
                const isPrimary = index === 0;
                return (
                  <div
                    key={option.id}
                    className="flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
                  >
                    <div className="max-w-[38ch]">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-display text-[22px] font-medium tracking-[-0.02em] text-[var(--fg-chalk)]">
                          {option.name}
                        </h3>
                        <span className="text-[13px] text-[var(--accent-iris)]">
                          {option.regionLabel}
                        </span>
                      </div>
                      <p className="mt-2 text-[14px] leading-[1.6] text-[#bcb4ca]">
                        {option.description}
                      </p>
                    </div>

                    <a
                      href={option.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`pressable inline-flex shrink-0 items-center justify-center gap-2.5 rounded-[3px] px-5 py-3.5 text-[14px] font-semibold ${
                        isPrimary
                          ? "bg-[var(--accent-iris)] text-[#130f1a] hover:bg-[#ceb0ff]"
                          : "border border-[var(--line-dark-strong)] bg-transparent text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] hover:text-[var(--accent-iris)]"
                      }`}
                    >
                      <span>{option.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
