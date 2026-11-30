import { siteConfig } from "@/config/site";

export interface TwitchLiveStatus {
  status: "live" | "offline" | "unknown";
  channel: string;
  title?: string;
  gameName?: string;
  startedAt?: string;
  thumbnailUrl?: string;
  source?: "helix" | "cdn" | "none";
  checkedAt: string;
}

interface CachedToken {
  accessToken: string;
  expiresAt: number;
}

let cachedToken: CachedToken | null = null;

async function getAppAccessToken(
  clientId: string,
  clientSecret: string
): Promise<string | null> {
  const now = Date.now();
  if (cachedToken && cachedToken.expiresAt > now + 60_000) {
    return cachedToken.accessToken;
  }

  const tokenUrl = new URL("https://id.twitch.tv/oauth2/token");
  tokenUrl.searchParams.set("client_id", clientId);
  tokenUrl.searchParams.set("client_secret", clientSecret);
  tokenUrl.searchParams.set("grant_type", "client_credentials");

  const res = await fetch(tokenUrl.toString(), {
    method: "POST",
    cache: "no-store",
  });

  if (!res.ok) {
    return null;
  }

  const data = (await res.json()) as {
    access_token?: string;
    expires_in?: number;
  };

  if (!data.access_token) {
    return null;
  }

  cachedToken = {
    accessToken: data.access_token,
    expiresAt: now + (data.expires_in ?? 3600) * 1000,
  };

  return cachedToken.accessToken;
}

/**
 * Резервная проверка реального LIVE-статуса без ключей API через официальный
 * CDN-превью Twitch (live_user_<channel>):
 * - HTTP 200 (image/jpeg) -> трансляция реально идёт;
 * - HTTP 302/301 на 404_preview или HTTP 404 -> канал оффлайн;
 * - сетевая ошибка -> честный статус "unknown" (никогда не выдумывает).
 */
async function checkLiveViaTwitchCdn(
  channel: string,
  checkedAt: string
): Promise<TwitchLiveStatus> {
  const login = channel.trim().toLowerCase();
  const basePreviewUrl = `https://static-cdn.jtvnw.net/previews-ttv/live_user_${encodeURIComponent(
    login
  )}-1280x720.jpg`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(basePreviewUrl, {
      method: "HEAD",
      redirect: "manual",
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(timeout);

    const contentType = res.headers.get("content-type") ?? "";
    if (res.status === 200 && contentType.startsWith("image/")) {
      // Cache-buster раз в 2 минуты, чтобы превью эфира обновлялось
      const bucket = Math.floor(Date.now() / 120_000);
      return {
        status: "live",
        channel,
        thumbnailUrl: `${basePreviewUrl}?t=${bucket}`,
        source: "cdn",
        checkedAt,
      };
    }

    if (res.status === 301 || res.status === 302 || res.status === 404) {
      return {
        status: "offline",
        channel,
        source: "cdn",
        checkedAt,
      };
    }

    return {
      status: "unknown",
      channel,
      source: "none",
      checkedAt,
    };
  } catch {
    return {
      status: "unknown",
      channel,
      source: "none",
      checkedAt,
    };
  }
}

/**
 * Проверяет реальный статус трансляции:
 * 1) Если заданы TWITCH_CLIENT_ID и TWITCH_CLIENT_SECRET — через Twitch Helix API
 *    (возвращает точное название эфира, игру и статус).
 * 2) Если ключи не заданы — через официальный CDN превью Twitch.
 * Никогда не показывает ложный LIVE или ложный OFFLINE при ошибке.
 */
export async function fetchTwitchLiveStatus(
  channel = siteConfig.twitch.channel
): Promise<TwitchLiveStatus> {
  const checkedAt = new Date().toISOString();
  const clientId = process.env.TWITCH_CLIENT_ID?.trim();
  const clientSecret = process.env.TWITCH_CLIENT_SECRET?.trim();

  if (clientId && clientSecret) {
    try {
      const token = await getAppAccessToken(clientId, clientSecret);
      if (token) {
        const helixUrl = new URL("https://api.twitch.tv/helix/streams");
        helixUrl.searchParams.set("user_login", channel);

        const res = await fetch(helixUrl.toString(), {
          headers: {
            "Client-ID": clientId,
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        });

        if (res.ok) {
          const payload = (await res.json()) as {
            data?: Array<{
              type?: string;
              title?: string;
              game_name?: string;
              started_at?: string;
              thumbnail_url?: string;
            }>;
          };

          const active = payload.data?.find((stream) => stream.type === "live");

          if (!active) {
            return {
              status: "offline",
              channel,
              source: "helix",
              checkedAt,
            };
          }

          return {
            status: "live",
            channel,
            title: active.title,
            gameName: active.game_name,
            startedAt: active.started_at,
            thumbnailUrl: active.thumbnail_url
              ?.replace("{width}", "1280")
              .replace("{height}", "720"),
            source: "helix",
            checkedAt,
          };
        }
      }
    } catch {
      // Переходим на резервную проверку CDN ниже
    }
  }

  return checkLiveViaTwitchCdn(channel, checkedAt);
}
