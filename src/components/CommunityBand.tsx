import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function CommunityBand() {
  return (
    <section
      id="community"
      className="editorial-grain relative border-t border-[var(--line-dark)] bg-[var(--bg-night)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Приглашение в Telegram-канал */}
          <div className="lg:col-span-6">
            <span className="font-script text-[28px] leading-none text-[var(--accent-iris)]">
              {siteConfig.community.handwrittenNote}
            </span>

            <h2 className="mt-3 font-display text-[clamp(1.95rem,4.2vw,3.3rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[var(--fg-chalk)]">
              {siteConfig.community.heading}
            </h2>

            <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.7] text-[#bfb8cd] sm:text-[17px]">
              {siteConfig.community.copy}
            </p>

            <div className="mt-8">
              <a
                href={siteConfig.community.href}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex items-center gap-2.5 rounded-[3px] bg-[var(--fg-chalk)] px-6 py-3.5 text-[15px] font-semibold text-[#130f1a] hover:bg-[var(--accent-iris)]"
              >
                <span>{siteConfig.community.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Небольшая лента реальных моментов из канала */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-3 items-end gap-3 sm:gap-5">
              {siteConfig.community.galleryStrip.map((item, idx) => (
                <figure
                  key={item.src}
                  className={idx === 1 ? "mb-4 sm:mb-7" : ""}
                >
                  <div className="group relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-[var(--bg-surface)]">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 30vw, 220px"
                      className="photo-zoom object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-2.5 font-script text-[18px] leading-none text-[#d7cfe4] sm:text-[19px]">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
