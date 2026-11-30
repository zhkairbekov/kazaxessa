"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play, X } from "lucide-react";
import {
  siteConfig,
  type CuratedVideo,
  type VideoCategory,
} from "@/config/site";
import { formatRussianDate } from "@/lib/youtube";
import { Reveal } from "@/components/Reveal";

type FilterValue = "all" | VideoCategory;

const OUT_EASE = [0.23, 1, 0.32, 1] as const;

const allFilters: Array<{
  value: FilterValue;
  label: string;
  alwaysShow?: boolean;
}> = [
  { value: "all", label: "Всё", alwaysShow: true },
  { value: "vlogs", label: "Влоги", alwaysShow: true },
  { value: "horror", label: "Хорроры", alwaysShow: true },
  { value: "valorant", label: "Valorant", alwaysShow: true },
  { value: "cs2", label: "CS2" },
  { value: "streams", label: "Моменты" },
];

function VideoThumb({
  video,
  sizes,
}: {
  video: CuratedVideo;
  sizes: string;
}) {
  const [src, setSrc] = useState(video.thumbnail);
  const fallback = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;

  return (
    <Image
      src={src}
      alt={video.title}
      fill
      sizes={sizes}
      onError={() => {
        if (src !== fallback) setSrc(fallback);
      }}
      className="photo-zoom object-cover"
    />
  );
}

export function ContentArchive({ videos }: { videos: CuratedVideo[] }) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [playingVideo, setPlayingVideo] = useState<CuratedVideo | null>(null);
  const [showAllFiltered, setShowAllFiltered] = useState(false);
  const reduceMotion = useReducedMotion();

  const presentCategories = new Set(videos.map((v) => v.category));
  const filters = allFilters.filter(
    (f) => f.alwaysShow || (f.value !== "all" && presentCategories.has(f.value))
  );

  useEffect(() => {
    if (!playingVideo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPlayingVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [playingVideo]);

  const visibleVideos =
    activeFilter === "all"
      ? videos
      : videos.filter((v) => v.category === activeFilter);

  const featured =
    visibleVideos.find((v) => v.featured) ?? visibleVideos[0] ?? null;
  const rest = featured
    ? visibleVideos.filter((v) => v.id !== featured.id)
    : [];

  const restLimited = rest.slice(0, 6);
  const highlightLarge = restLimited[0] ?? null;
  const highlightStack = restLimited.slice(1, 3);
  const archiveRow = restLimited.slice(3, 6);

  const filteredList = showAllFiltered
    ? visibleVideos
    : visibleVideos.slice(0, 6);

  return (
    <section
      id="videos"
      className="relative border-t border-[var(--line-dark)] bg-[var(--bg-surface)] py-14 sm:py-20 md:py-24 lg:py-30"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-display text-[clamp(1.75rem,4vw,3.1rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--fg-chalk)]">
                {siteConfig.videos.heading}
              </h2>
              <p className="mt-2 max-w-[46ch] text-[14px] leading-[1.6] text-[var(--fg-muted)] sm:text-[15px]">
                {siteConfig.videos.subheading}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:justify-end lg:gap-5">
              <div
                role="tablist"
                aria-label="Фильтр видео по категориям"
                className="-mx-4 flex items-center gap-1 overflow-x-auto border-b border-[var(--line-dark)] px-4 sm:mx-0 sm:px-0"
              >
                {filters.map((filter) => {
                  const isActive = activeFilter === filter.value;
                  return (
                    <button
                      key={filter.value}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveFilter(filter.value);
                        setShowAllFiltered(false);
                      }}
                      className={`pressable relative shrink-0 px-3 py-2 text-[13px] whitespace-nowrap sm:px-3.5 sm:text-[14px] ${
                        isActive
                          ? "font-medium text-[var(--fg-chalk)]"
                          : "text-[var(--fg-muted)] hover:text-[var(--fg-chalk)]"
                      }`}
                    >
                      {filter.label}
                      {isActive && (
                        <motion.span
                          layoutId="video-filter-underline"
                          aria-hidden="true"
                          transition={
                            reduceMotion
                              ? { duration: 0.12 }
                              : { type: "spring", stiffness: 460, damping: 36 }
                          }
                          className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[var(--accent-iris)]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <a
                href={siteConfig.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group link-editorial inline-flex shrink-0 items-center gap-1.5 self-start text-[13px] font-medium whitespace-nowrap text-[var(--fg-chalk)] hover:text-[var(--accent-iris)] sm:self-auto sm:text-[14px]"
              >
                <span>Канал {siteConfig.youtube.handle}</span>
                <ArrowUpRight
                  className="icon-nudge-tr h-4 w-4"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </Reveal>

        <AnimatePresence mode="wait" initial={false}>
          {activeFilter === "all" && featured ? (
            <motion.div
              key="all"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                reduceMotion
                  ? { opacity: 0, transition: { duration: 0.12 } }
                  : { opacity: 0, y: -4, transition: { duration: 0.13, ease: OUT_EASE } }
              }
              transition={{ duration: 0.2, ease: OUT_EASE }}
              className="mt-7 space-y-8 sm:mt-10 md:space-y-10 lg:mt-12 lg:space-y-14"
            >
              {/* 1. Главный featured-выпуск */}
              <article className="grid grid-cols-1 items-end gap-4 sm:gap-5 md:grid-cols-12 md:items-center md:gap-7 lg:items-end lg:gap-10">
                <button
                  type="button"
                  onClick={() => setPlayingVideo(featured)}
                  className="group pressable relative aspect-video w-full overflow-hidden rounded-[3px] bg-[#0b0a0f] text-left md:col-span-7 lg:col-span-8"
                >
                  <VideoThumb
                    key={featured.id}
                    video={featured}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 58vw, 860px"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0d0c10]/70 via-transparent to-transparent"
                  />
                  <span className="play-badge absolute bottom-3.5 left-3.5 inline-flex items-center gap-2 rounded-[3px] bg-[#0d0c10]/85 px-3.5 py-2 text-[13px] font-medium text-[var(--fg-chalk)] backdrop-blur-sm group-hover:bg-[var(--accent-iris)] group-hover:text-[#130f1a] sm:bottom-5 sm:left-5 sm:px-4">
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>Смотреть здесь</span>
                  </span>
                </button>

                <div className="flex flex-col justify-between md:col-span-5 lg:col-span-4 lg:pb-2">
                  <div>
                    <span className="text-[12px] text-[var(--accent-iris)] sm:text-[13px]">
                      {featured.categoryLabel}
                    </span>
                    <h3 className="mt-1.5 font-display text-[clamp(1.15rem,2.3vw,1.9rem)] leading-[1.22] font-medium tracking-[-0.02em] text-[var(--fg-chalk)] sm:mt-2">
                      <button
                        type="button"
                        onClick={() => setPlayingVideo(featured)}
                        className="pressable text-left hover:text-[var(--accent-iris)]"
                      >
                        {featured.title}
                      </button>
                    </h3>
                    {featured.note && (
                      <p className="mt-2.5 max-w-[38ch] text-[14px] leading-[1.55] text-[var(--fg-muted)] sm:mt-3 sm:text-[15px]">
                        {featured.note}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--line-dark)] pt-3.5 text-[12px] text-[var(--fg-muted)] sm:mt-6 sm:pt-4 sm:text-[13px]">
                    <time dateTime={featured.publishedAt}>
                      {formatRussianDate(featured.publishedAt)}
                    </time>
                    <a
                      href={featured.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group link-editorial inline-flex items-center gap-1 text-[var(--fg-chalk)] hover:text-[var(--accent-iris)]"
                    >
                      <span>YouTube</span>
                      <ArrowUpRight
                        className="icon-nudge-tr h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>

              {/* 2A. Мобильный компактный список (< md) */}
              {restLimited.length > 0 && (
                <div className="divide-y divide-[var(--line-dark)] border-t border-[var(--line-dark)] md:hidden">
                  {restLimited.map((video) => (
                    <article
                      key={video.id}
                      className="pressable-row grid grid-cols-12 items-center gap-3.5 py-3.5"
                    >
                      <button
                        type="button"
                        onClick={() => setPlayingVideo(video)}
                        className="group pressable relative col-span-5 aspect-video overflow-hidden rounded-[2px] bg-[#0b0a0f]"
                      >
                        <VideoThumb
                          key={video.id}
                          video={video}
                          sizes="40vw"
                        />
                        <span className="play-badge absolute right-1.5 bottom-1.5 inline-flex h-6 w-6 items-center justify-center rounded-[2px] bg-[#0d0c10]/85 text-[var(--fg-chalk)] group-hover:bg-[var(--accent-iris)] group-hover:text-[#130f1a]">
                          <Play
                            className="h-2.5 w-2.5 fill-current"
                            aria-hidden="true"
                          />
                        </span>
                      </button>

                      <div className="col-span-7 min-w-0">
                        <span className="text-[11px] text-[var(--fg-muted)]">
                          {video.categoryLabel}
                        </span>
                        <h3 className="mt-0.5 line-clamp-2 text-[14px] leading-[1.35] font-medium text-[var(--fg-chalk)]">
                          <button
                            type="button"
                            onClick={() => setPlayingVideo(video)}
                            className="text-left transition-colors active:text-[var(--accent-iris)]"
                          >
                            {video.title}
                          </button>
                        </h3>
                        <time
                          dateTime={video.publishedAt}
                          className="mt-1.5 block text-[11px] text-[var(--fg-muted)]"
                        >
                          {formatRussianDate(video.publishedAt)}
                        </time>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* 2B. Планшетная сбалансированная 2-колоночная сетка (md..lg) */}
              {restLimited.length > 0 && (
                <div className="hidden grid-cols-2 gap-x-6 gap-y-8 border-t border-[var(--line-dark)] pt-8 md:grid lg:hidden">
                  {restLimited.map((video) => (
                    <article key={video.id} className="group">
                      <button
                        type="button"
                        onClick={() => setPlayingVideo(video)}
                        className="pressable relative block aspect-video w-full overflow-hidden rounded-[2px] bg-[#0b0a0f]"
                      >
                        <VideoThumb
                          key={video.id}
                          video={video}
                          sizes="46vw"
                        />
                        <span className="play-badge absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-[2px] bg-[#0d0c10]/85 text-[var(--fg-chalk)] group-hover:bg-[var(--accent-iris)] group-hover:text-[#130f1a]">
                          <Play
                            className="h-3.5 w-3.5 fill-current"
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                      <div className="mt-3 flex items-baseline justify-between gap-3 text-[12px] text-[var(--fg-muted)]">
                        <span>{video.categoryLabel}</span>
                        <time dateTime={video.publishedAt}>
                          {formatRussianDate(video.publishedAt)}
                        </time>
                      </div>
                      <h3 className="mt-1 text-[15px] leading-[1.35] font-medium text-[var(--fg-chalk)]">
                        <button
                          type="button"
                          onClick={() => setPlayingVideo(video)}
                          className="text-left transition-colors duration-150 group-hover:text-[var(--accent-iris)]"
                        >
                          {video.title}
                        </button>
                      </h3>
                    </article>
                  ))}
                </div>
              )}

              {/* 2C. Десктопная авторская асимметричная раскладка (lg+) */}
              {highlightLarge && (
                <div className="hidden grid-cols-12 gap-10 border-t border-[var(--line-dark)] pt-12 lg:grid">
                  <article className="group col-span-6">
                    <button
                      type="button"
                      onClick={() => setPlayingVideo(highlightLarge)}
                      className="pressable relative block aspect-video w-full overflow-hidden rounded-[3px] bg-[#0b0a0f] text-left"
                    >
                      <VideoThumb
                        key={highlightLarge.id}
                        video={highlightLarge}
                        sizes="620px"
                      />
                      <span className="play-badge absolute right-3.5 bottom-3.5 inline-flex h-10 w-10 items-center justify-center rounded-[3px] bg-[#0d0c10]/85 text-[var(--fg-chalk)] group-hover:bg-[var(--accent-iris)] group-hover:text-[#130f1a]">
                        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      </span>
                    </button>

                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <div>
                        <span className="text-[13px] text-[var(--fg-muted)]">
                          {highlightLarge.categoryLabel}
                        </span>
                        <h3 className="mt-1 font-display text-[19px] leading-[1.3] font-medium text-[var(--fg-chalk)]">
                          <button
                            type="button"
                            onClick={() => setPlayingVideo(highlightLarge)}
                            className="text-left transition-colors duration-150 group-hover:text-[var(--accent-iris)]"
                          >
                            {highlightLarge.title}
                          </button>
                        </h3>
                      </div>
                      <time
                        dateTime={highlightLarge.publishedAt}
                        className="shrink-0 text-[13px] text-[var(--fg-muted)]"
                      >
                        {formatRussianDate(highlightLarge.publishedAt)}
                      </time>
                    </div>
                  </article>

                  <div className="col-span-6 flex flex-col divide-y divide-[var(--line-dark)]">
                    {highlightStack.map((video) => (
                      <article
                        key={video.id}
                        className="group grid grid-cols-12 items-center gap-5 py-5 first:pt-0 last:pb-0"
                      >
                        <button
                          type="button"
                          onClick={() => setPlayingVideo(video)}
                          className="pressable relative col-span-5 aspect-video overflow-hidden rounded-[2px] bg-[#0b0a0f]"
                        >
                          <VideoThumb
                            key={video.id}
                            video={video}
                            sizes="260px"
                          />
                          <span className="play-badge absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center rounded-[2px] bg-[#0d0c10]/85 text-[var(--fg-chalk)] group-hover:bg-[var(--accent-iris)] group-hover:text-[#130f1a]">
                            <Play
                              className="h-3 w-3 fill-current"
                              aria-hidden="true"
                            />
                          </span>
                        </button>

                        <div className="col-span-7 flex flex-col justify-between">
                          <span className="text-[12px] text-[var(--fg-muted)]">
                            {video.categoryLabel}
                          </span>
                          <h3 className="mt-1 text-[17px] leading-[1.35] font-medium text-[var(--fg-chalk)]">
                            <button
                              type="button"
                              onClick={() => setPlayingVideo(video)}
                              className="text-left transition-colors duration-150 group-hover:text-[var(--accent-iris)]"
                            >
                              {video.title}
                            </button>
                          </h3>
                          <div className="mt-2.5 flex items-center gap-4 text-[12px] text-[var(--fg-muted)]">
                            <time dateTime={video.publishedAt}>
                              {formatRussianDate(video.publishedAt)}
                            </time>
                            <a
                              href={video.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="link-editorial hover:text-[var(--fg-chalk)]"
                            >
                              На YouTube
                            </a>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {archiveRow.length > 0 && (
                <div className="hidden grid-cols-3 gap-8 border-t border-[var(--line-dark)] pt-10 lg:grid">
                  {archiveRow.map((video) => (
                    <article key={video.id} className="group">
                      <button
                        type="button"
                        onClick={() => setPlayingVideo(video)}
                        className="pressable relative block aspect-video w-full overflow-hidden rounded-[2px] bg-[#0b0a0f]"
                      >
                        <VideoThumb
                          key={video.id}
                          video={video}
                          sizes="410px"
                        />
                        <span className="play-badge absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-[2px] bg-[#0d0c10]/80 text-[var(--fg-chalk)] opacity-0 transition-opacity duration-150 group-hover:bg-[var(--accent-iris)] group-hover:text-[#130f1a] group-hover:opacity-100">
                          <Play
                            className="h-3.5 w-3.5 fill-current"
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                      <div className="mt-3.5 flex items-baseline justify-between gap-3">
                        <span className="text-[12px] text-[var(--fg-muted)]">
                          {video.categoryLabel}
                        </span>
                        <time
                          dateTime={video.publishedAt}
                          className="text-[12px] text-[var(--fg-muted)]"
                        >
                          {formatRussianDate(video.publishedAt)}
                        </time>
                      </div>
                      <h3 className="mt-1.5 text-[15px] leading-[1.4] font-medium text-[var(--fg-chalk)]">
                        <button
                          type="button"
                          onClick={() => setPlayingVideo(video)}
                          className="text-left transition-colors duration-150 group-hover:text-[var(--accent-iris)]"
                        >
                          {video.title}
                        </button>
                      </h3>
                    </article>
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key={activeFilter}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                reduceMotion
                  ? { opacity: 0, transition: { duration: 0.12 } }
                  : { opacity: 0, y: -4, transition: { duration: 0.13, ease: OUT_EASE } }
              }
              transition={{ duration: 0.2, ease: OUT_EASE }}
              className="mt-7 sm:mt-10"
            >
              <div className="divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)] sm:hidden">
                {filteredList.map((video) => (
                  <article
                    key={video.id}
                    className="pressable-row grid grid-cols-12 items-center gap-3.5 py-3.5"
                  >
                    <button
                      type="button"
                      onClick={() => setPlayingVideo(video)}
                      className="pressable relative col-span-5 aspect-video overflow-hidden rounded-[2px] bg-[#0b0a0f]"
                    >
                      <VideoThumb key={video.id} video={video} sizes="40vw" />
                      <span className="absolute right-1.5 bottom-1.5 inline-flex h-6 w-6 items-center justify-center rounded-[2px] bg-[#0d0c10]/85 text-[var(--fg-chalk)]">
                        <Play
                          className="h-2.5 w-2.5 fill-current"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                    <div className="col-span-7 min-w-0">
                      <h3 className="line-clamp-2 text-[14px] leading-[1.35] font-medium text-[var(--fg-chalk)]">
                        <button
                          type="button"
                          onClick={() => setPlayingVideo(video)}
                          className="text-left"
                        >
                          {video.title}
                        </button>
                      </h3>
                      <time
                        dateTime={video.publishedAt}
                        className="mt-1.5 block text-[11px] text-[var(--fg-muted)]"
                      >
                        {formatRussianDate(video.publishedAt)}
                      </time>
                    </div>
                  </article>
                ))}
              </div>

              <div className="hidden grid-cols-2 gap-6 sm:grid lg:grid-cols-3 lg:gap-8">
                {filteredList.map((video) => (
                  <article key={video.id} className="group">
                    <button
                      type="button"
                      onClick={() => setPlayingVideo(video)}
                      className="pressable relative block aspect-video w-full overflow-hidden rounded-[3px] bg-[#0b0a0f]"
                    >
                      <VideoThumb
                        key={video.id}
                        video={video}
                        sizes="(max-width: 1024px) 46vw, 410px"
                      />
                      <span className="play-badge absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-[3px] bg-[#0d0c10]/85 text-[var(--fg-chalk)] group-hover:bg-[var(--accent-iris)] group-hover:text-[#130f1a]">
                        <Play
                          className="h-3.5 w-3.5 fill-current"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                    <div className="mt-3 flex items-center justify-between text-[12px] text-[var(--fg-muted)]">
                      <span>{video.categoryLabel}</span>
                      <time dateTime={video.publishedAt}>
                        {formatRussianDate(video.publishedAt)}
                      </time>
                    </div>
                    <h3 className="mt-1.5 text-[15px] leading-[1.4] font-medium text-[var(--fg-chalk)] sm:text-[16px]">
                      <button
                        type="button"
                        onClick={() => setPlayingVideo(video)}
                        className="text-left transition-colors duration-150 group-hover:text-[var(--accent-iris)]"
                      >
                        {video.title}
                      </button>
                    </h3>
                  </article>
                ))}
              </div>

              {visibleVideos.length > 6 && !showAllFiltered && (
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllFiltered(true)}
                    className="pressable rounded-[3px] border border-[var(--line-dark-strong)] px-5 py-2.5 text-[13px] font-medium text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] hover:text-[var(--accent-iris)]"
                  >
                    Показать ещё ({visibleVideos.length - 6})
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Модальное окно встроенного плеера YouTube (асимметричный вход/выход) */}
      <AnimatePresence>
        {playingVideo && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={playingVideo.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.14, ease: "easeOut" } }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={() => setPlayingVideo(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#07060a]/88 p-3 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={
                reduceMotion
                  ? { opacity: 0, transition: { duration: 0.12 } }
                  : { opacity: 0, scale: 0.97, transition: { duration: 0.15, ease: OUT_EASE } }
              }
              transition={{ duration: 0.23, ease: OUT_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[960px] overflow-hidden rounded-[4px] border border-[var(--line-dark-strong)] bg-[#110f16] shadow-[0_32px_80px_rgba(0,0,0,0.65)]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--line-dark)] px-4 py-3 sm:px-5 sm:py-3.5">
                <p className="truncate text-[13px] font-medium text-[var(--fg-chalk)] sm:text-[15px]">
                  {playingVideo.title}
                </p>
                <div className="flex shrink-0 items-center gap-3">
                  <a
                    href={playingVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group link-editorial hidden items-center gap-1 text-[13px] text-[var(--fg-muted)] hover:text-[var(--accent-iris)] sm:inline-flex"
                  >
                    <span>Открыть на YouTube</span>
                    <ArrowUpRight
                      className="icon-nudge-tr h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                  </a>
                  <button
                    type="button"
                    onClick={() => setPlayingVideo(null)}
                    aria-label="Закрыть видео"
                    className="pressable inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-[var(--line-dark)] text-[var(--fg-chalk)] hover:border-[var(--accent-iris)] hover:text-[var(--accent-iris)]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${playingVideo.id}?autoplay=1&rel=0`}
                  title={playingVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
