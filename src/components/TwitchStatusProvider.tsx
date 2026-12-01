"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { checkTwitchLiveStatus, type TwitchLiveStatus } from "@/lib/twitch";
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

export function TwitchStatusProvider({ children }: { children: ReactNode }) {
  const [liveStatus, setLiveStatus] = useState<TwitchLiveStatus>(initialStatus);
  const [isLoading, setIsLoading] = useState(true);

  const fetchStatus = async () => {
    try {
      setLiveStatus(await checkTwitchLiveStatus(siteConfig.twitch.channel));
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
