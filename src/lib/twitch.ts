import { siteConfig } from "@/config/site";

export interface TwitchLiveStatus {
  status: "live" | "offline" | "unconfigured";
  channel: string;
  title?: string;
  gameName?: string;
  startedAt?: string;
  thumbnailUrl?: string;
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
 * Проверяет реальный статус трансляции через официальный Twitch Helix API.
 * Если TWITCH_CLIENT_ID или TWITCH_CLIENT_SECRET не заданы, возвращает
 * честный статус "unconfigured" — никогда не имитирует LIVE.
 */
export async function fetchTwitchLiveStatus(
  channel = siteConfig.twitch.channel
): Promise<TwitchLiveStatus> {
  const checkedAt = new Date().toISOString();
  const clientId = process.env.TWITCH_CLIENT_ID?.trim();
  const clientSecret = process.env.TWITCH_CLIENT_SECRET?.trim();

  if (!clientId || !clientSecret) {
    return {
      status: "unconfigured",
      channel,
      checkedAt,
    };
  }

  try {
    const token = await getAppAccessToken(clientId, clientSecret);
    if (!token) {
      return {
        status: "offline",
        channel,
        checkedAt,
      };
    }

    const helixUrl = new URL("https://api.twitch.tv/helix/streams");
    helixUrl.searchParams.set("user_login", channel);

    const res = await fetch(helixUrl.toString(), {
      headers: {
        "Client-ID": clientId,
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!res.ok) {
      return {
        status: "offline",
        channel,
        checkedAt,
      };
    }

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
      checkedAt,
    };
  } catch {
    return {
      status: "offline",
      channel,
      checkedAt,
    };
  }
}
