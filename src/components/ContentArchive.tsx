"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Play, X } from "lucide-react";
import {
  siteConfig,
  type CuratedVideo,
  type VideoCategory,
} from "@/config/site";
import { formatRussianDate } from "@/lib/youtube";

type FilterValue = "all" | VideoCategory;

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

  const highlightLarge = rest[0] ?? null;
  const highlightStack = rest.slice(1, 3);
  const archiveRow = rest.slice(3, 6);

  return (
    <section
      id="videos"
      className="relative border-t border-[var(--line-dark)] bg-[var(--bg-surface)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Заголовок секции и сдержанные фильтры */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-[clamp(1.95rem,4vw,3.1rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--fg-chalk)]">
              {siteConfig.videos.heading}
            </h2>
            <p className="mt-2.5 max-w-[46ch] text-[15px] leading-[1.6] text-[var(--fg-muted)]">
              {siteConfig.videos.subheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end">
            <div
              role="tablist"
              aria-label="Фильтр видео по категориям"
              className="flex flex-wrap items-center gap-1 border-b border-[var(--line-dark)]"
            >
              {filters.map((filter) => {
                const isActive = activeFilter === filter.value;
                return (
                  <button
                    key={filter.value}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.value)}
                    className={`relative px-3.5 py-2 text-[14px] transition-colors duration-150 ${
                      isActive
                        ? "font-medium text-[var(--fg-chalk)]"
                        : "text-[var(--fg-muted)] hover:text-[var(--fg-chalk)]"
                    }`}
                  >
                    {filter.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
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
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--fg-chalk)] transition-colors duration-150 hover:text-[var(--accent-iris)]"
            >
              <span>Канал {siteConfig.youtube.handle}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Режим «Всё»: асимметричная журнальная раскладка разного масштаба */}
        {activeFilter === "all" && featured ? (
          <div className="mt-10 space-y-12 lg:mt-14 lg:space-y-16">
            {/* 1. Главный featured-выпуск */}
            <article className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
              <button
                type="button"
                onClick={() => setPlayingVideo(featured)}
                className="group pressable relative aspect-video w-full overflow-hidden rounded-[3px] bg-[#0b0a0f] text-left lg:col-span-8"
              >
                <VideoThumb
                  key={featured.id}
                  video={featured}
                  sizes="(max-width: 1024px) 100vw, 860px"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0d0c10]/70 via-transparent to-transparent"
                />
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-[3px] bg-[#0d0c10]/85 px-4 py-2 text-[13px] font-medium text-[var(--fg-chalk)] backdrop-blur-sm transition-colors duration-150 group-hover:bg-[var(--accent-iris)] group-hover:text-[#130f1a] sm:bottom-6 sm:left-6">
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Смотреть здесь</span>
                </span>
              </button>

              <div className="flex flex-col justify-between lg:col-span-4 lg:pb-2">
                <div>
                  <span className="text-[13px] text-[var(--accent-iris)]">
                    {featured.categoryLabel}
                  </span>
                  <h3 className="mt-2.5 font-display text-[clamp(1.35rem,2.4vw,1.95rem)] leading-[1.2] font-medium tracking-[-0.02em] text-[var(--fg-chalk)]">
                    <button
                      type="button"
                      onClick={() => setPlayingVideo(featured)}
                      className="text-left transition-colors duration-150 hover:text-[var(--accent-iris)]"
                    >
                      {featured.title}
                    </button>
                  </h3>
                  {featured.note && (
                    <p className="mt-3.5 max-w-[38ch] text-[15px] leading-[1.6] text-[var(--fg-muted)]">
                      {featured.note}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--line-dark)] pt-4 text-[13px] text-[var(--fg-muted)]">
                  <time dateTime={featured.publishedAt}>
                    {formatRussianDate(featured.publishedAt)}
                  </time>
                  <a
                    href={featured.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--fg-chalk)] transition-colors hover:text-[var(--accent-iris)]"
                  >
                    <span>YouTube</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>

            {/* 2. Средний ярус: крупный игровой выпуск слева + компактная пара справа */}
            {highlightLarge && (
              <div className="grid grid-cols-1 gap-8 border-t border-[var(--line-dark)] pt-10 lg:grid-cols-12 lg:gap-10 lg:pt-12">
                <article className="lg:col-span-6">
                  <button
                    type="button"
                    onClick={() => setPlayingVideo(highlightLarge)}
                    className="group pressable relative block aspect-video w-full overflow-hidden rounded-[3px] bg-[#0b0a0f] text-left"
                  >
                    <VideoThumb
                      key={highlightLarge.id}
                      video={highlightLarge}
                      sizes="(max-width: 1024px) 100vw, 620px"
                    />
                    <span className="absolute right-3.5 bottom-3.5 inline-flex h-10 w-10 items-center justify-center rounded-[3px] bg-[#0d0c10]/85 text-[var(--fg-chalk)] transition-colors group-hover:bg-[var(--accent-iris)] group-hover:text-[#130f1a]">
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
                          className="text-left transition-colors hover:text-[var(--accent-iris)]"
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

                <div className="flex flex-col divide-y divide-[var(--line-dark)] lg:col-span-6">
                  {highlightStack.map((video) => (
                    <article
                      key={video.id}
                      className="grid grid-cols-12 items-center gap-4 py-5 first:pt-0 last:pb-0 sm:gap-5"
                    >
                      <button
                        type="button"
                        onClick={() => setPlayingVideo(video)}
                        className="group pressable relative col-span-5 aspect-video overflow-hidden rounded-[2px] bg-[#0b0a0f]"
                      >
                        <VideoThumb
                          video={video}
                          sizes="(max-width: 768px) 42vw, 260px"
                        />
                        <span className="absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center rounded-[2px] bg-[#0d0c10]/85 text-[var(--fg-chalk)] transition-colors group-hover:bg-[var(--accent-iris)] group-hover:text-[#130f1a]">
                          <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                        </span>
                      </button>

                      <div className="col-span-7 flex flex-col justify-between">
                        <span className="text-[12px] text-[var(--fg-muted)]">
                          {video.categoryLabel}
                        </span>
                        <h3 className="mt-1 text-[16px] leading-[1.35] font-medium text-[var(--fg-chalk)] sm:text-[17px]">
                          <button
                            type="button"
                            onClick={() => setPlayingVideo(video)}
                            className="text-left transition-colors hover:text-[var(--accent-iris)]"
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
                            className="transition-colors hover:text-[var(--fg-chalk)]"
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

            {/* 3. Нижний архивный ряд — лёгкая редакционная полка без рамок */}
            {archiveRow.length > 0 && (
              <div className="grid grid-cols-1 gap-7 border-t border-[var(--line-dark)] pt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {archiveRow.map((video) => (
                  <article key={video.id} className="group">
                    <button
                      type="button"
                      onClick={() => setPlayingVideo(video)}
                      className="pressable relative block aspect-video w-full overflow-hidden rounded-[2px] bg-[#0b0a0f]"
                    >
                      <VideoThumb
                        video={video}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 410px"
                      />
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
                        className="text-left transition-colors hover:text-[var(--accent-iris)]"
                      >
                        {video.title}
                      </button>
                    </h3>
                  </article>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Отфильтрованный вид */
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {visibleVideos.map((video) => (
              <article key={video.id} className="group">
                <button
                  type="button"
                  onClick={() => setPlayingVideo(video)}
                  className="pressable relative block aspect-video w-full overflow-hidden rounded-[3px] bg-[#0b0a0f]"
                >
                  <VideoThumb
                    video={video}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 410px"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-[3px] bg-[#0d0c10]/85 text-[var(--fg-chalk)] transition-colors group-hover:bg-[var(--accent-iris)] group-hover:text-[#130f1a]">
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  </span>
                </button>
                <div className="mt-3.5 flex items-center justify-between text-[12px] text-[var(--fg-muted)]">
                  <span>{video.categoryLabel}</span>
                  <time dateTime={video.publishedAt}>
                    {formatRussianDate(video.publishedAt)}
                  </time>
                </div>
                <h3 className="mt-1.5 text-[16px] leading-[1.4] font-medium text-[var(--fg-chalk)]">
                  <button
                    type="button"
                    onClick={() => setPlayingVideo(video)}
                    className="text-left transition-colors hover:text-[var(--accent-iris)]"
                  >
                    {video.title}
                  </button>
                </h3>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Модальное окно встроенного плеера YouTube (privacy-enhanced) */}
      <AnimatePresence>
        {playingVideo && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={playingVideo.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={() => setPlayingVideo(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#07060a]/88 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[960px] overflow-hidden rounded-[4px] border border-[var(--line-dark-strong)] bg-[#110f16]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--line-dark)] px-4 py-3.5 sm:px-5">
                <p className="truncate text-[14px] font-medium text-[var(--fg-chalk)] sm:text-[15px]">
                  {playingVideo.title}
                </p>
                <div className="flex shrink-0 items-center gap-3">
                  <a
                    href={playingVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden items-center gap-1 text-[13px] text-[var(--fg-muted)] transition-colors hover:text-[var(--accent-iris)] sm:inline-flex"
                  >
                    <span>Открыть на YouTube</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setPlayingVideo(null)}
                    aria-label="Закрыть видео"
                    className="pressable inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-[var(--line-dark)] text-[var(--fg-chalk)] hover:border-[var(--accent-iris)]"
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
