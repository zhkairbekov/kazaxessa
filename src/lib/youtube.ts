import { siteConfig, type CuratedVideo, type VideoCategory } from "@/config/site";

function classifyVideo(title: string): {
  category: VideoCategory;
  categoryLabel: string;
} {
  const lower = title.toLowerCase();
  if (lower.includes("valorant") || lower.includes("вайпер") || lower.includes("рейз") || lower.includes("рейне") || lower.includes("феникс")) {
    return { category: "valorant", categoryLabel: "Valorant" };
  }
  if (
    lower.includes("backrooms") ||
    lower.includes("labyrinthine") ||
    lower.includes("фазм") ||
    lower.includes("dbd") ||
    lower.includes("phasmophobia")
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

/**
 * Загружает реальные видео из публичного Atom RSS-фида YouTube-канала
 * и аккуратно объединяет их с курируемой подборкой из siteConfig.
 * Не выдумывает статистику, просмотры или несуществующие ролики.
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
    const merged: CuratedVideo[] = [];
    const seen = new Set<string>();

    // Сначала сохраняем курируемые элементы в заданном порядке, обновляя метаданные из RSS при совпадении
    const rssById = new Map<string, { title: string; publishedAt: string }>();

    for (const match of entryMatches) {
      const block = match[1];
      const id = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim();
      const rawTitle = block.match(/<title>([^<]+)<\/title>/)?.[1]?.trim();
      const published = block.match(/<published>([^<]+)<\/published>/)?.[1]?.trim();

      if (!id || !rawTitle) continue;
      rssById.set(id, {
        title: decodeXmlEntities(rawTitle),
        publishedAt: published ? published.slice(0, 10) : "",
      });
    }

    for (const curated of siteConfig.videos.items) {
      const live = rssById.get(curated.id);
      seen.add(curated.id);
      merged.push({
        ...curated,
        title: live?.title ?? curated.title,
        publishedAt: live?.publishedAt || curated.publishedAt,
      });
    }

    // Если на канале вышли новые ролики позже autoSyncAfter, добавляем их автоматически
    const excluded = new Set(siteConfig.youtube.excludedIds);
    const cutoffDate = siteConfig.youtube.autoSyncAfter;

    for (const [id, info] of rssById.entries()) {
      if (seen.has(id) || excluded.has(id)) continue;
      if (info.publishedAt && info.publishedAt > cutoffDate) {
        const cls = classifyVideo(info.title);
        merged.unshift({
          id,
          title: info.title,
          publishedAt: info.publishedAt,
          category: cls.category,
          categoryLabel: cls.categoryLabel,
          url: `https://www.youtube.com/watch?v=${id}`,
          thumbnail: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
        });
        seen.add(id);
      }
    }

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
