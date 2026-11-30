"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig, type SocialLinkItem } from "@/config/site";
import { Reveal } from "@/components/Reveal";

const OUT_EASE = [0.23, 1, 0.32, 1] as const;

export function SocialIndex() {
  const [activeId, setActiveId] = useState<SocialLinkItem["id"]>("twitch");
  const reduceMotion = useReducedMotion();

  const activeSocial =
    siteConfig.socials.items.find((item) => item.id === activeId) ??
    siteConfig.socials.items[0];

  return (
    <section
      id="socials"
      className="relative border-t border-[var(--line-dark)] bg-[var(--bg-night)] py-14 sm:py-20 md:py-24 lg:py-30"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start md:gap-8 lg:gap-12">
          {/* Левая часть: крупный типографический указатель площадок */}
          <div className="md:col-span-7">
            <Reveal>
              <h2 className="font-display text-[clamp(1.75rem,4vw,3.1rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--fg-chalk)]">
                {siteConfig.socials.heading}
              </h2>
            </Reveal>

            <Reveal delay={0.07}>
              <ul className="mt-6 divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)] sm:mt-8 lg:mt-10">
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
                        className="social-row pressable-row group flex items-center justify-between gap-4 px-1 py-4.5 transition-colors duration-200 hover:bg-white/[0.025] sm:px-2 sm:py-5.5 lg:py-7"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                            <span
                              className={`social-row-title font-display text-[clamp(1.35rem,3vw,2.4rem)] leading-[1.1] font-medium tracking-[-0.025em] ${
                                isActive
                                  ? "text-[var(--fg-chalk)]"
                                  : "text-[#d2cadf]"
                              }`}
                            >
                              {social.name}
                            </span>
                            <span className="text-[12px] text-[var(--fg-muted)] transition-colors duration-150 group-hover:text-[#c7bed7] sm:text-[13px]">
                              {social.handle}
                            </span>
                          </div>
                          <p className="mt-1.5 max-w-[46ch] text-[13px] leading-[1.5] text-[var(--fg-muted)] transition-colors duration-150 group-hover:text-[#bfb7cd] sm:mt-2 sm:text-[14px] lg:text-[15px]">
                            {social.description}
                          </p>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border transition-colors duration-150 sm:h-10 sm:w-10 ${
                            isActive
                              ? "border-[var(--accent-iris)]/55 text-[var(--accent-iris)] group-hover:border-[var(--accent-iris)] group-hover:bg-[var(--accent-iris)] group-hover:text-[#130f1a]"
                              : "border-[var(--line-dark)] text-[var(--fg-chalk)] group-hover:border-[var(--accent-iris)] group-hover:bg-[var(--accent-iris)] group-hover:text-[#130f1a]"
                          }`}
                        >
                          <ArrowUpRight className="icon-nudge-tr h-4 w-4" />
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>

          {/* Правая часть (планшет md+ и десктоп): живая фото-витрина с мягким кроссфейдом */}
          <div className="hidden md:col-span-5 md:block md:pt-12 lg:pt-14">
            <div className="sticky top-24 ml-auto max-w-[420px]">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[3px] border border-[var(--line-dark)] bg-[var(--bg-surface)]">
                {siteConfig.socials.items.map((social) => {
                  const shown = social.id === activeId;
                  return (
                    <div
                      key={social.id}
                      data-active={shown ? "true" : "false"}
                      aria-hidden={!shown}
                      className="social-preview-image absolute inset-0"
                    >
                      <Image
                        src={social.previewImage}
                        alt={social.previewAlt}
                        fill
                        sizes="(max-width: 1024px) 38vw, 420px"
                        className="object-cover object-center"
                      />
                    </div>
                  );
                })}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0c10]/72 via-transparent to-transparent"
                />
                <div className="absolute right-4 bottom-3.5 left-4 lg:right-5 lg:bottom-4 lg:left-5">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeSocial.id}
                      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        reduceMotion
                          ? { opacity: 0, transition: { duration: 0.1 } }
                          : { opacity: 0, y: -4, transition: { duration: 0.12, ease: OUT_EASE } }
                      }
                      transition={{ duration: 0.18, ease: OUT_EASE }}
                      className="flex items-baseline justify-between gap-3"
                    >
                      <span className="font-script text-[20px] text-[var(--fg-chalk)] lg:text-[22px]">
                        {activeSocial.previewCaption}
                      </span>
                      <span className="text-[11px] text-[#d6cfe4] lg:text-[12px]">
                        {activeSocial.handle}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
