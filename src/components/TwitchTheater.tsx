"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  MessageSquare,
  Play,
  Radio,
  RotateCcw,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useTwitchStatus } from "@/components/TwitchStatusProvider";
import { Reveal } from "@/components/Reveal";

const OUT_EASE = [0.23, 1, 0.32, 1] as const;

function buildTwitchParents(): string[] {
  const parents = new Set<string>();

  if (typeof window !== "undefined" && window.location.hostname) {
    parents.add(window.location.hostname);
  }

  const configured = process.env.NEXT_PUBLIC_TWITCH_PARENTS;
  if (configured) {
    configured
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((host) => parents.add(host));
  }

  if (parents.size === 0) {
    parents.add("localhost");
  }

  return Array.from(parents);
}

export function TwitchTheater() {
  const { liveStatus, isLoading } = useTwitchStatus();
  const [playerActive, setPlayerActive] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [embedError, setEmbedError] = useState(false);
  const reduceMotion = useReducedMotion();

  const isLive = liveStatus.status === "live";
  const isOffline = !isLoading && liveStatus.status === "offline";
  const parents = playerActive ? buildTwitchParents() : ["localhost"];

  const stageHeadline = isLive
    ? liveStatus.title || siteConfig.twitch.liveFallbackHeadline
    : isOffline
      ? siteConfig.twitch.offlineHeadline
      : siteConfig.twitch.unknownHeadline;

  const stageCopy = isLive
    ? siteConfig.twitch.liveFallbackCopy
    : isOffline
      ? siteConfig.twitch.offlineCopy
      : siteConfig.twitch.unknownCopy;

  const stageBackdropSrc =
    isLive && liveStatus.thumbnailUrl
      ? liveStatus.thumbnailUrl
      : siteConfig.twitch.offlineBackdrop;

  const stageBackdropAlt = isLive
    ? "Превью текущей прямой трансляции kazaxessa на Twitch"
    : siteConfig.twitch.offlineBackdropAlt;

  const parentParams = parents
    .map((host) => `parent=${encodeURIComponent(host)}`)
    .join("&");

  const playerSrc = `https://player.twitch.tv/?channel=${encodeURIComponent(
    siteConfig.twitch.channel
  )}&${parentParams}&muted=false`;

  const chatSrc = `https://www.twitch.tv/embed/${encodeURIComponent(
    siteConfig.twitch.channel
  )}/chat?${parentParams}&darkpopout`;

  return (
    <section
      id="live"
      className="editorial-grain relative bg-[var(--bg-night)] py-14 sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 md:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-3 border-b border-[var(--line-dark)] pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <div className="min-w-0">
              <h2 className="font-display text-[clamp(1.75rem,4vw,3rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--fg-chalk)]">
                {siteConfig.twitch.sectionHeading}
              </h2>
              <p className="mt-1.5 text-[14px] text-[var(--fg-muted)] sm:text-[15px]">
                {isLive && liveStatus.title
                  ? liveStatus.title
                  : "twitch.tv/kazaxessa — просмотр на сайте или в Twitch"}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:gap-3">
              {!isLoading && isLive && (
                <span className="inline-flex items-center gap-2 rounded-[3px] border border-[#e5484d]/45 bg-[#e5484d]/15 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-[#ffc7c8]">
                  <Radio
                    className="h-3.5 w-3.5 text-[var(--accent-live)]"
                    aria-hidden="true"
                  />
                  <span>
                    В эфире{liveStatus.gameName ? ` — ${liveStatus.gameName}` : ""}
                  </span>
                </span>
              )}

              {!isLoading && liveStatus.status === "offline" && (
                <span className="inline-flex items-center gap-2 rounded-[3px] border border-[var(--line-dark)] px-3 py-1.5 text-xs whitespace-nowrap text-[var(--fg-muted)]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--fg-muted)]"
                    aria-hidden="true"
                  />
                  Сейчас оффлайн
                </span>
              )}

              {playerActive && (
                <button
                  type="button"
                  onClick={() => setShowChat((prev) => !prev)}
                  aria-pressed={showChat}
                  className={`pressable hidden items-center gap-2 rounded-[3px] border px-3.5 py-2 text-[13px] font-medium whitespace-nowrap lg:inline-flex ${
                    showChat
                      ? "border-[var(--accent-iris)] bg-[var(--accent-iris)]/12 text-[var(--accent-iris)]"
                      : "border-[var(--line-dark-strong)] text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] hover:text-[var(--accent-iris)]"
                  }`}
                >
                  <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{showChat ? "Скрыть чат" : "Открыть чат"}</span>
                </button>
              )}

              <a
                href={siteConfig.twitch.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group pressable hidden items-center gap-1.5 rounded-[3px] border border-[var(--line-dark-strong)] px-4 py-2 text-[13px] font-medium whitespace-nowrap text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] hover:bg-[var(--accent-iris)] hover:text-[#130f1a] sm:inline-flex"
              >
                <span>{siteConfig.twitch.openTwitchCta}</span>
                <ArrowUpRight
                  className="icon-nudge-tr h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Основной экран плеера + опциональный чат на десктопе */}
        <Reveal delay={0.07}>
          <div
            className={`mt-6 grid grid-cols-1 gap-4 sm:mt-7 ${
              playerActive && showChat ? "lg:grid-cols-12" : ""
            }`}
          >
            <div
              className={`relative overflow-hidden rounded-[3px] border border-[var(--line-dark)] bg-[#0c0a10] transition-colors duration-200 hover:border-[var(--line-dark-strong)] ${
                playerActive && showChat ? "lg:col-span-9" : ""
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {!playerActive ? (
                  <motion.div
                    key="curtain"
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0, transition: { duration: 0.14 } }
                        : { opacity: 0, scale: 0.99, transition: { duration: 0.15, ease: OUT_EASE } }
                    }
                    transition={{ duration: 0.22, ease: OUT_EASE }}
                  >
                    <div className="group relative aspect-video w-full overflow-hidden">
                      <Image
                        src={stageBackdropSrc}
                        alt={stageBackdropAlt}
                        fill
                        unoptimized={isLive && Boolean(liveStatus.thumbnailUrl)}
                        sizes="(max-width: 1240px) 100vw, 1180px"
                        className={`photo-zoom-subtle object-cover contrast-[1.04] ${
                          isLive && liveStatus.thumbnailUrl
                            ? "object-center brightness-[0.76] sm:brightness-[0.58]"
                            : "object-[50%_20%] brightness-[0.68] sm:brightness-[0.42]"
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0c0a10] via-[#0c0a10]/25 to-[#0c0a10]/15 sm:via-[#0c0a10]/45"
                      />

                      <span className="absolute top-3.5 left-4 z-10 flex items-center gap-2 font-script text-[20px] text-[#ebe3f8] sm:top-7 sm:left-8 sm:text-[26px] lg:top-9 lg:left-10">
                        {isLive && (
                          <span
                            className="h-2 w-2 rounded-full bg-[var(--accent-live)]"
                            aria-hidden="true"
                          />
                        )}
                        <span>{isLive ? "эфир уже идёт" : "канал kazaxessa"}</span>
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          setEmbedError(false);
                          setPlayerActive(true);
                        }}
                        aria-label={
                          isLive
                            ? "Смотреть эфир здесь"
                            : siteConfig.twitch.launchPlayerCta
                        }
                        className="play-badge pressable absolute right-3.5 bottom-3.5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-[3px] bg-[var(--accent-iris)] text-[#130f1a] hover:bg-[#ceb0ff] sm:hidden"
                      >
                        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      </button>

                      {/* Планшет/десктоп оверлей внутри 16:9 */}
                      <div className="absolute inset-x-0 bottom-0 z-10 hidden p-7 sm:block lg:p-10">
                        <div className="max-w-[540px]">
                          <h3 className="font-display text-[clamp(1.3rem,2.4vw,1.95rem)] leading-[1.15] font-medium tracking-[-0.02em] text-[var(--fg-chalk)]">
                            {stageHeadline}
                          </h3>

                          <p className="mt-2.5 max-w-[46ch] text-[14px] leading-[1.58] text-[#c7c0d4] lg:text-[15px]">
                            {stageCopy}
                          </p>

                          <div className="mt-5 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                setEmbedError(false);
                                setPlayerActive(true);
                              }}
                              className="pressable inline-flex items-center gap-2.5 rounded-[3px] bg-[var(--accent-iris)] px-5 py-3 text-[14px] font-semibold text-[#130f1a] hover:bg-[#ceb0ff]"
                            >
                              <Play
                                className="h-4 w-4 fill-current"
                                aria-hidden="true"
                              />
                              <span>
                                {isLive
                                  ? "Смотреть эфир здесь"
                                  : siteConfig.twitch.launchPlayerCta}
                              </span>
                            </button>

                            <a
                              href={siteConfig.twitch.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group pressable inline-flex items-center gap-1.5 rounded-[3px] border border-[var(--line-dark-strong)] bg-[#0d0c10]/65 px-4 py-3 text-[14px] font-medium whitespace-nowrap text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] hover:text-[var(--accent-iris)]"
                            >
                              <span>Открыть Twitch</span>
                              <ArrowUpRight
                                className="icon-nudge-tr h-4 w-4"
                                aria-hidden="true"
                              />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Компактная информационная панель под 16:9 на телефоне (< sm) */}
                    <div className="border-t border-[var(--line-dark)] bg-[#13101a] p-4 sm:hidden">
                      <h3 className="font-display text-[17px] leading-[1.25] font-medium tracking-[-0.02em] text-[var(--fg-chalk)]">
                        {stageHeadline}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-[1.55] text-[var(--fg-muted)]">
                        {stageCopy}
                      </p>
                      <div className="mt-4 grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEmbedError(false);
                            setPlayerActive(true);
                          }}
                          className="pressable inline-flex items-center justify-center gap-1.5 rounded-[3px] bg-[var(--accent-iris)] px-3 py-2.5 text-[13px] font-semibold text-[#130f1a] hover:bg-[#ceb0ff]"
                        >
                          <Play
                            className="h-3.5 w-3.5 fill-current"
                            aria-hidden="true"
                          />
                          <span>Плеер</span>
                        </button>
                        <a
                          href={siteConfig.twitch.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pressable inline-flex items-center justify-center gap-1.5 rounded-[3px] border border-[var(--line-dark-strong)] px-3 py-2.5 text-[13px] font-medium text-[var(--fg-chalk)] hover:border-[var(--accent-iris)]"
                        >
                          <span>На Twitch</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="player"
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0, transition: { duration: 0.14 } }
                        : { opacity: 0, scale: 0.99, transition: { duration: 0.15, ease: OUT_EASE } }
                    }
                    transition={{ duration: 0.24, ease: OUT_EASE }}
                  >
                    <div className="relative aspect-video w-full">
                      {embedError ? (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-[#121017] p-5 text-center">
                          <p className="font-display text-base font-medium text-[var(--fg-chalk)] sm:text-lg">
                            Встроенный плеер Twitch не загрузился
                          </p>
                          <p className="mt-2 max-w-[44ch] text-xs leading-relaxed text-[var(--fg-muted)] sm:text-sm">
                            Иногда этому мешают блокировщики трекеров или сторонние cookie. Трансляцию всегда можно открыть напрямую на Twitch.
                          </p>
                          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => setEmbedError(false)}
                              className="pressable inline-flex items-center gap-2 rounded-[3px] border border-[var(--line-dark-strong)] px-3.5 py-2 text-xs text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] sm:text-sm"
                            >
                              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Повторить</span>
                            </button>
                            <a
                              href={siteConfig.twitch.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group pressable inline-flex items-center gap-1.5 rounded-[3px] bg-[var(--accent-iris)] px-3.5 py-2 text-xs font-semibold text-[#130f1a] hover:bg-[#ceb0ff] sm:text-sm"
                            >
                              <span>Открыть Twitch</span>
                              <ArrowUpRight
                                className="icon-nudge-tr h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          </div>
                        </div>
                      ) : (
                        <iframe
                          src={playerSrc}
                          title="Twitch плеер kazaxessa"
                          allowFullScreen
                          allow="autoplay; fullscreen"
                          onError={() => setEmbedError(true)}
                          className="h-full w-full border-0"
                        />
                      )}
                    </div>

                    {!embedError && (
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line-dark)] bg-[#121018] px-4 py-2.5 text-[13px] text-[var(--fg-muted)]">
                        <span>
                          Канал{" "}
                          <strong className="font-medium text-[var(--fg-chalk)]">
                            {siteConfig.twitch.channel}
                          </strong>
                        </span>
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => setEmbedError(true)}
                            className="pressable transition-colors hover:text-[var(--fg-chalk)]"
                          >
                            Не грузится?
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setPlayerActive(false);
                              setShowChat(false);
                            }}
                            className="pressable inline-flex items-center gap-1 text-[var(--fg-chalk)] hover:text-[var(--accent-iris)]"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Свернуть</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <AnimatePresence>
              {playerActive && showChat && (
                <motion.div
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    reduceMotion
                      ? { opacity: 0, transition: { duration: 0.14 } }
                      : { opacity: 0, x: 10, transition: { duration: 0.16, ease: OUT_EASE } }
                  }
                  transition={{ duration: 0.22, ease: OUT_EASE }}
                  className="hidden overflow-hidden rounded-[3px] border border-[var(--line-dark)] bg-[#121018] lg:col-span-3 lg:block"
                >
                  <iframe
                    src={chatSrc}
                    title="Чат трансляции kazaxessa"
                    className="h-full min-h-[460px] w-full border-0"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Подсказка под плеером */}
        <div className="mt-4 flex flex-col gap-1.5 text-[13px] text-[var(--fg-muted)] sm:mt-5 sm:flex-row sm:items-center sm:justify-between sm:text-[14px]">
          <p>
            Анонсы запуска и выбор игр на вечер — сначала в{" "}
            <a
              href={siteConfig.links.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial border-b border-[var(--line-dark-strong)] text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] hover:text-[var(--accent-iris)]"
            >
              Telegram @kazaxessa
            </a>
            .
          </p>
          <p className="hidden text-[13px] text-[#7c7489] sm:block">
            Поддерживается полноэкранный режим
          </p>
        </div>
      </div>
    </section>
  );
}
