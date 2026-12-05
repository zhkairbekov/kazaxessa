export interface TwitchLiveStatus {
  status: "live" | "offline" | "unknown";
  channel: string;
  title?: string;
  gameName?: string;
  startedAt?: string;
  thumbnailUrl?: string;
  source?: "cdn" | "none";
  checkedAt: string;
}

/**
 * Проверка реального LIVE-статуса прямо из браузера, без сервера и ключей API.
 * Использует официальный CDN превью Twitch (live_user_<channel>), который
 * отдаёт `Access-Control-Allow-Origin: *`:
 * - редирект на 404_preview или HTTP 404 -> канал оффлайн;
 * - 200 image/* -> трансляция реально идёт;
 * - сетевая ошибка -> честный статус "unknown" (никогда не выдумывает).
 */
export async function checkTwitchLiveStatus(
  channel: string
): Promise<TwitchLiveStatus> {
  const login = channel.trim().toLowerCase();
  const checkedAt = new Date().toISOString();
  // Cache-buster раз в 2 минуты, чтобы превью эфира обновлялось
  const bucket = Math.floor(Date.now() / 120_000);
  const previewUrl = `https://static-cdn.jtvnw.net/previews-ttv/live_user_${encodeURIComponent(
    login
  )}-1280x720.jpg?t=${bucket}`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(previewUrl, {
      method: "HEAD",
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (res.url.includes("404_preview") || res.status === 404) {
      return { status: "offline", channel, source: "cdn", checkedAt };
    }

    const contentType = res.headers.get("content-type") ?? "";
    if (res.ok && contentType.startsWith("image/")) {
      return {
        status: "live",
        channel,
        thumbnailUrl: previewUrl,
        source: "cdn",
        checkedAt,
      };
    }
  } catch {
    // Остаёмся в честном состоянии unknown
  }

  return { status: "unknown", channel, source: "none", checkedAt };
}
