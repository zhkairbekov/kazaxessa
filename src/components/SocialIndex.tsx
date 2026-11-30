"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig, type SocialLinkItem } from "@/config/site";

export function SocialIndex() {
  const [activeId, setActiveId] = useState<SocialLinkItem["id"]>("twitch");

  const activeSocial =
    siteConfig.socials.items.find((item) => item.id === activeId) ??
    siteConfig.socials.items[0];

  return (
    <section
      id="socials"
      className="relative border-t border-[var(--line-dark)] bg-[var(--bg-night)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Левая часть: крупный типографический указатель площадок */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(1.95rem,4vw,3.1rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--fg-chalk)]">
              {siteConfig.socials.heading}
            </h2>

            <ul className="mt-10 divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
              {siteConfig.socials.items.map((social) => {
                const isActive = social.id === activeId;

                return (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => setActiveId(social.id)}
                      onFocus={() => setActiveId(social.id)}
                      className="social-row group flex items-start justify-between gap-4 py-6 sm:items-center sm:gap-6 sm:py-7"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                          <span
                            className={`social-row-title font-display text-[clamp(1.6rem,3vw,2.45rem)] leading-[1.1] font-medium tracking-[-0.025em] ${
                              isActive
                                ? "text-[var(--fg-chalk)]"
                                : "text-[#d2cadf]"
                            }`}
                          >
                            {social.name}
                          </span>
                          <span className="text-[13px] text-[var(--fg-muted)]">
                            {social.handle}
                          </span>
                        </div>
                        <p className="mt-2 max-w-[46ch] text-[14px] leading-[1.55] text-[var(--fg-muted)] sm:text-[15px]">
                          {social.description}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] border border-[var(--line-dark)] text-[var(--fg-chalk)] transition-colors duration-150 group-hover:border-[var(--accent-iris)] group-hover:bg-[var(--accent-iris)] group-hover:text-[#130f1a]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Правая часть (desktop): живая фото-витрина, меняющаяся по наведению */}
          <div className="hidden lg:col-span-5 lg:block lg:pt-14">
            <div className="sticky top-24 ml-auto max-w-[420px]">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[3px] bg-[var(--bg-surface)]">
                {siteConfig.socials.items.map((social) => {
                  const shown = social.id === activeId;
                  return (
                    <div
                      key={social.id}
                      aria-hidden={!shown}
                      className={`absolute inset-0 transition-opacity duration-300 ease-out ${
                        shown ? "opacity-100" : "pointer-events-none opacity-0"
                      }`}
                    >
                      <Image
                        src={social.previewImage}
                        alt={social.previewAlt}
                        fill
                        sizes="420px"
                        className="object-cover object-center"
                      />
                    </div>
                  );
                })}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0c10]/65 via-transparent to-transparent"
                />
                <div className="absolute right-5 bottom-4 left-5 flex items-baseline justify-between gap-4">
                  <span className="font-script text-[22px] text-[var(--fg-chalk)]">
                    {activeSocial.previewCaption}
                  </span>
                  <span className="text-[12px] text-[#d6cfe4]">
                    {activeSocial.handle}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
