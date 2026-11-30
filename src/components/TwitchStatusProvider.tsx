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
  status: "unconfigured",
  channel: siteConfig.twitch.channel,
  checkedAt: "",
};

const TwitchStatusContext = createContext<TwitchStatusContextValue>({
  liveStatus: initialStatus,
  isLoading: true,
  refresh: async () => {},
});

export function TwitchStatusProvider({ children }: { children: ReactNode }) {
  const [liveStatus, setLiveStatus] = useState<TwitchLiveStatus>(initialStatus);
  const [isLoading, setIsLoading] = useState(true);

  const fetchStatus = async () => {
    try {
      const res = await fetch("/api/twitch", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as TwitchLiveStatus;
      setLiveStatus(data);
    } catch {
      // Тихий фоллбэк: не показываем фейковый LIVE-статус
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
    }, 90_000);

    return () => {
      active = false;
      window.clearInterval(interval);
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
