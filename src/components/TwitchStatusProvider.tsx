"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { TwitchLiveStatus } from "@/lib/twitch";
import { siteConfig } from "@/config/site";

interface TwitchStatusContextValue {
  liveStatus: TwitchLiveStatus;
  isLoading: boolean;
  refresh: () => Promise<void>;
}

const initialStatus: TwitchLiveStatus = {
  status: "unknown",
  channel: siteConfig.twitch.channel,
  checkedAt: "",
};

const TwitchStatusContext = createContext<TwitchStatusContextValue>({
  liveStatus: initialStatus,
  isLoading: true,
  refresh: async () => {},
});

/**
 * Браузерный резерв на случай, если серверный /api/twitch вернул "unknown"
 * (например, локальный dev за VPN/IPv6). Проверяет официальный CORS-открытый
 * CDN превью Twitch: 404_preview означает оффлайн, иначе канал реально в эфире.
 */
async function checkLiveFromBrowser(channel: string): Promise<TwitchLiveStatus> {
  const login = channel.trim().toLowerCase();
  const checkedAt = new Date().toISOString();
  const bucket = Math.floor(Date.now() / 120_000);
  const previewUrl = `https://static-cdn.jtvnw.net/previews-ttv/live_user_${encodeURIComponent(
    login
  )}-1280x720.jpg`;

  try {
    const res = await fetch(`${previewUrl}?t=${bucket}`, {
      method: "HEAD",
      cache: "no-store",
    });

    if (res.url.includes("404_preview") || res.status === 404) {
      return {
        status: "offline",
        channel,
        source: "cdn",
        checkedAt,
      };
    }

    const contentType = res.headers.get("content-type") ?? "";
    if (res.ok && contentType.startsWith("image/")) {
      return {
        status: "live",
        channel,
        thumbnailUrl: `${previewUrl}?t=${bucket}`,
        source: "cdn",
        checkedAt,
      };
    }
  } catch {
    // Остаёмся в честном состоянии unknown
  }

  return {
    status: "unknown",
    channel,
    source: "none",
    checkedAt,
  };
}

export function TwitchStatusProvider({ children }: { children: ReactNode }) {
  const [liveStatus, setLiveStatus] = useState<TwitchLiveStatus>(initialStatus);
  const [isLoading, setIsLoading] = useState(true);

  const fetchStatus = async () => {
    try {
      const res = await fetch("/api/twitch", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as TwitchLiveStatus;
        if (data.status !== "unknown") {
          setLiveStatus(data);
          return;
        }
      }
      // Если сервер не смог достучаться до Twitch (unknown), проверяем напрямую из браузера
      const clientCheck = await checkLiveFromBrowser(siteConfig.twitch.channel);
      setLiveStatus(clientCheck);
    } catch {
      const clientCheck = await checkLiveFromBrowser(siteConfig.twitch.channel);
      setLiveStatus(clientCheck);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    const run = async () => {
      if (!active) return;
      await fetchStatus();
    };

    void run();

    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void run();
      }
    }, 60_000);

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        void run();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      active = false;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <TwitchStatusContext.Provider
      value={{ liveStatus, isLoading, refresh: fetchStatus }}
    >
      {children}
    </TwitchStatusContext.Provider>
  );
}

export function useTwitchStatus() {
  return useContext(TwitchStatusContext);
}
