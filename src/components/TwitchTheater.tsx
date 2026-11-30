"use client";

import { useState } from "react";
import Image from "next/image";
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

  const isLive = liveStatus.status === "live";
  const parents = playerActive ? buildTwitchParents() : ["localhost"];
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
      className="editorial-grain relative bg-[var(--bg-night)] py-16 sm:py-24 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        {/* Верхняя строка кинозала */}
        <div className="flex flex-col gap-5 border-b border-[var(--line-dark)] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-[clamp(1.95rem,4vw,3.1rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--fg-chalk)]">
              {siteConfig.twitch.sectionHeading}
            </h2>
            <p className="mt-2 text-[15px] text-[var(--fg-muted)]">
              {isLive && liveStatus.title
                ? liveStatus.title
                : "twitch.tv/kazaxessa — просмотр прямо на сайте или в приложении Twitch"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Честный статус трансляции — никогда не подделывает LIVE */}
            {!isLoading && isLive && (
              <span className="inline-flex items-center gap-2 rounded-[3px] border border-[#e5484d]/45 bg-[#e5484d]/15 px-3 py-1.5 text-xs font-medium text-[#ffc7c8]">
                <Radio className="h-3.5 w-3.5 text-[var(--accent-live)]" aria-hidden="true" />
                <span>
                  В эфире{liveStatus.gameName ? ` — ${liveStatus.gameName}` : ""}
                </span>
              </span>
            )}

            {!isLoading && liveStatus.status === "offline" && (
              <span className="inline-flex items-center gap-2 rounded-[3px] border border-[var(--line-dark)] px-3 py-1.5 text-xs text-[var(--fg-muted)]">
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
                className="pressable hidden items-center gap-2 rounded-[3px] border border-[var(--line-dark-strong)] px-3.5 py-2 text-[13px] font-medium text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] hover:text-[var(--accent-iris)] lg:inline-flex"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showChat ? "Скрыть чат" : "Открыть чат"}</span>
              </button>
            )}

            <a
              href={siteConfig.twitch.url}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-1.5 rounded-[3px] border border-[var(--line-dark-strong)] px-4 py-2 text-[13px] font-medium text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] hover:bg-[var(--accent-iris)] hover:text-[#130f1a]"
            >
              <span>{siteConfig.twitch.openTwitchCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Основной экран плеера + опциональный чат на десктопе */}
        <div
          className={`mt-8 grid grid-cols-1 gap-4 ${
            playerActive && showChat ? "lg:grid-cols-12" : ""
          }`}
        >
          <div
            className={`relative overflow-hidden rounded-[3px] border border-[var(--line-dark)] bg-[#09080c] ${
              playerActive && showChat ? "lg:col-span-9" : ""
            }`}
          >
            <div
              className={`relative w-full ${
                playerActive ? "aspect-video" : "min-h-[300px] sm:min-h-0 sm:aspect-video"
              }`}
            >
              {!playerActive ? (
                /* Спокойный атмосферный экран до запуска плеера (экономит трафик и красиво оформляет оффлайн) */
                <div className="relative h-full min-h-[300px] w-full sm:min-h-0">
                  <Image
                    src={siteConfig.twitch.offlineBackdrop}
                    alt={siteConfig.twitch.offlineBackdropAlt}
                    fill
                    sizes="(max-width: 1240px) 100vw, 1180px"
                    className="object-cover object-[50%_20%] brightness-[0.42] contrast-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0d0c10] via-[#0d0c10]/45 to-[#0d0c10]/20"
                  />

                  <div className="relative z-10 flex h-full min-h-[300px] flex-col justify-between p-5 sm:absolute sm:inset-0 sm:min-h-0 sm:p-8 lg:p-10">
                    <div className="flex items-center justify-between">
                      <span className="font-script text-[22px] text-[#ded5ee] sm:text-[26px]">
                        {isLive ? "эфир уже идёт" : "канал kazaxessa"}
                      </span>
                    </div>

                    <div className="max-w-[540px] pt-10 sm:pt-0">
                      <h3 className="font-display text-[clamp(1.2rem,2.4vw,1.95rem)] leading-[1.15] font-medium tracking-[-0.02em] text-[var(--fg-chalk)]">
                        {isLive && liveStatus.title
                          ? liveStatus.title
                          : siteConfig.twitch.offlineHeadline}
                      </h3>

                      <p className="mt-2.5 max-w-[46ch] text-[14px] leading-[1.55] text-[#c7c0d4] sm:mt-3 sm:text-[15px] sm:leading-[1.6]">
                        {siteConfig.twitch.offlineCopy}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
                        <button
                          type="button"
                          onClick={() => {
                            setEmbedError(false);
                            setPlayerActive(true);
                          }}
                          className="pressable inline-flex items-center gap-2.5 rounded-[3px] bg-[var(--accent-iris)] px-5 py-3 text-[14px] font-semibold text-[#130f1a] hover:bg-[#ceb0ff]"
                        >
                          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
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
                          className="pressable hidden items-center gap-1.5 rounded-[3px] border border-[var(--line-dark-strong)] bg-[#0d0c10]/65 px-4 py-3 text-[14px] font-medium text-[var(--fg-chalk)] hover:border-[var(--fg-chalk)] sm:inline-flex"
                        >
                          <span>Открыть Twitch</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ) : embedError ? (
                /* Понятное состояние ошибки, если браузер или расширение заблокировали iframe Twitch */
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#121017] p-6 text-center">
                  <p className="font-display text-lg font-medium text-[var(--fg-chalk)]">
                    Встроенный плеер Twitch не загрузился
                  </p>
                  <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-[var(--fg-muted)]">
                    Иногда этому мешают блокировщики трекеров или настройки сторонних cookie. Трансляцию всегда можно открыть напрямую на Twitch.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setEmbedError(false)}
                      className="pressable inline-flex items-center gap-2 rounded-[3px] border border-[var(--line-dark-strong)] px-4 py-2.5 text-sm text-[var(--fg-chalk)] hover:border-[var(--accent-iris)]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Попробовать снова</span>
                    </button>
                    <a
                      href={siteConfig.twitch.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pressable inline-flex items-center gap-2 rounded-[3px] bg-[var(--accent-iris)] px-4 py-2.5 text-sm font-semibold text-[#130f1a]"
                    >
                      <span>Перейти на Twitch</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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

            {playerActive && !embedError && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line-dark)] bg-[#121018] px-4 py-2.5 text-[13px] text-[var(--fg-muted)]">
                <span>
                  Плеер подключён к каналу{" "}
                  <strong className="font-medium text-[var(--fg-chalk)]">
                    {siteConfig.twitch.channel}
                  </strong>
                </span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setEmbedError(true)}
                    className="transition-colors hover:text-[var(--fg-chalk)]"
                  >
                    Не грузится?
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPlayerActive(false);
                      setShowChat(false);
                    }}
                    className="inline-flex items-center gap-1 text-[var(--fg-chalk)] transition-colors hover:text-[var(--accent-iris)]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Свернуть</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {playerActive && showChat && (
            <div className="hidden overflow-hidden rounded-[3px] border border-[var(--line-dark)] bg-[#121018] lg:col-span-3 lg:block">
              <iframe
                src={chatSrc}
                title="Чат трансляции kazaxessa"
                className="h-full min-h-[460px] w-full border-0"
              />
            </div>
          )}
        </div>

        {/* Подсказка под плеером */}
        <div className="mt-5 flex flex-col gap-2 text-[14px] text-[var(--fg-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Когда запуск и во что играем вечером — всегда сначала пишу в{" "}
            <a
              href={siteConfig.links.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-[var(--line-dark-strong)] text-[var(--fg-chalk)] transition-colors hover:border-[var(--accent-iris)] hover:text-[var(--accent-iris)]"
            >
              Telegram @kazaxessa
            </a>
            .
          </p>
          <p className="text-[13px] text-[#7c7489]">
            Мобильный просмотр и полноэкранный режим поддерживаются
          </p>
        </div>
      </div>
    </section>
  );
}
