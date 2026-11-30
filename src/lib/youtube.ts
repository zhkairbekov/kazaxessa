import { siteConfig, type CuratedVideo, type VideoCategory } from "@/config/site";

function classifyVideo(title: string): {
  category: VideoCategory;
  categoryLabel: string;
} {
  const lower = title.toLowerCase();
  if (
    lower.includes("cs2") ||
    lower.includes("cs 2") ||
    lower.includes("cs:go") ||
    lower.includes("фейсит") ||
    lower.includes("faceit") ||
    lower.includes("novaq") ||
    lower.includes("pgl") ||
    lower.includes("мажор") ||
    lower.includes("major") ||
    /\bкс2?\b/.test(lower)
  ) {
    return { category: "cs2", categoryLabel: "CS2" };
  }
  if (
    lower.includes("valorant") ||
    lower.includes("вайпер") ||
    lower.includes("рейз") ||
    lower.includes("рейне") ||
    lower.includes("феникс")
  ) {
    return { category: "valorant", categoryLabel: "Valorant" };
  }
  if (
    lower.includes("backrooms") ||
    lower.includes("labyrinthine") ||
    lower.includes("фазм") ||
    lower.includes("dbd") ||
    lower.includes("dead by daylight") ||
    lower.includes("phasmophobia") ||
    lower.includes("resident evil")
  ) {
    return { category: "horror", categoryLabel: "Хоррор" };
  }
  if (lower.includes("trip") || lower.includes("влог") || lower.includes("vlog")) {
    return { category: "vlogs", categoryLabel: "Влог" };
  }
  return { category: "streams", categoryLabel: "Моменты" };
}

function decodeXmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

async function resolveBestThumbnail(
  videoId: string,
  rssThumb?: string
): Promise<string> {
  const candidates = [
    `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/sddefault.jpg`,
  ];

  for (const url of candidates) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 2500);
      const res = await fetch(url, {
        method: "HEAD",
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (res.ok) {
        return url;
      }
    } catch {
      // Переходим к следующему разрешению превью
    }
  }

  return rssThumb || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

/**
 * Загружает реальные видео из публичного Atom RSS-фида YouTube-канала
 * и объединяет их с курируемой подборкой из siteConfig.
 * Самый свежий новый ролик автоматически становится главным (#1).
 */
export async function fetchYouTubeVideos(): Promise<{
  items: CuratedVideo[];
  source: "rss" | "curated";
}> {
  try {
    const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${siteConfig.youtube.channelId}`;
    const res = await fetch(feedUrl, {
      headers: {
        "User-Agent": "kazaxessa-site/1.0",
      },
    });

    if (!res.ok) {
      return { items: [...siteConfig.videos.items], source: "curated" };
    }

    const xml = await res.text();
    const entryMatches = xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g);

    const rssEntries: Array<{
      id: string;
      title: string;
      publishedIso: string;
      publishedAt: string;
      rssThumb?: string;
    }> = [];

    for (const match of entryMatches) {
      const block = match[1];
      const id = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim();
      const rawTitle = block.match(/<title>([^<]+)<\/title>/)?.[1]?.trim();
      const publishedIso =
        block.match(/<published>([^<]+)<\/published>/)?.[1]?.trim() ?? "";
      const rssThumb = block
        .match(/<media:thumbnail[^>]+url="([^"]+)"/)?.[1]
        ?.trim();

      if (!id || !rawTitle) continue;
      rssEntries.push({
        id,
        title: decodeXmlEntities(rawTitle),
        publishedIso,
        publishedAt: publishedIso ? publishedIso.slice(0, 10) : "",
        rssThumb,
      });
    }

    const rssById = new Map(rssEntries.map((entry) => [entry.id, entry]));
    const curatedIds = new Set(siteConfig.videos.items.map((v) => v.id));
    const excluded = new Set(siteConfig.youtube.excludedIds);
    const cutoffDate = siteConfig.youtube.autoSyncAfter;

    // 1. Новые ролики, опубликованные после autoSyncAfter (сортируем от самого свежего к более раннему)
    const freshRaw = rssEntries
      .filter(
        (entry) =>
          !curatedIds.has(entry.id) &&
          !excluded.has(entry.id) &&
          entry.publishedAt > cutoffDate
      )
      .sort((a, b) => b.publishedIso.localeCompare(a.publishedIso));

    const freshVideos: CuratedVideo[] = await Promise.all(
      freshRaw.map(async (entry, index) => {
        const cls = classifyVideo(entry.title);
        const thumbnail = await resolveBestThumbnail(entry.id, entry.rssThumb);
        return {
          id: entry.id,
          title: entry.title,
          publishedAt: entry.publishedAt,
          category: cls.category,
          categoryLabel: cls.categoryLabel,
          url: `https://www.youtube.com/watch?v=${entry.id}`,
          thumbnail,
          featured: index === 0,
        };
      })
    );

    const hasFresh = freshVideos.length > 0;

    // 2. Курируемые ролики из siteConfig (если появился свежий ролик, он забирает слот #1)
    const curatedVideos: CuratedVideo[] = siteConfig.videos.items.map(
      (curated) => {
        const live = rssById.get(curated.id);
        return {
          ...curated,
          title: live?.title ?? curated.title,
          publishedAt: live?.publishedAt || curated.publishedAt,
          featured: hasFresh ? false : curated.featured,
        };
      }
    );

    const merged = [...freshVideos, ...curatedVideos];

    return {
      items: merged.length > 0 ? merged : [...siteConfig.videos.items],
      source: "rss",
    };
  } catch {
    return { items: [...siteConfig.videos.items], source: "curated" };
  }
}

export function formatRussianDate(isoDate: string): string {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const months = [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря",
  ];
  return `${day} ${months[month - 1] ?? ""} ${year}`;
}
