import { siteConfig } from "@/config/site";

export interface FaceitProfileData {
  nickname: string;
  profileUrl: string;
  game: string;
  level: number;
  elo: number;
  region: string;
  country: string;
  levelMinElo: number;
  nextLevelElo: number | null;
  eloToNextLevel: number | null;
  progressPercent: number;
  matches?: number;
  winRate?: number;
  kdRatio?: string;
  recentResults?: Array<"W" | "L">;
  source: "live" | "fallback";
}

/** Официальные пороги ELO для уровней 1–10 в FACEIT CS2 */
const CS2_LEVEL_THRESHOLDS: Record<number, { min: number; max: number | null }> = {
  1: { min: 100, max: 500 },
  2: { min: 501, max: 750 },
  3: { min: 751, max: 900 },
  4: { min: 901, max: 1050 },
  5: { min: 1051, max: 1200 },
  6: { min: 1201, max: 1350 },
  7: { min: 1351, max: 1530 },
  8: { min: 1531, max: 1750 },
  9: { min: 1751, max: 2000 },
  10: { min: 2001, max: null },
};

export function getFaceitLevelColor(level: number): string {
  if (level >= 10) return "#fe1f00";
  if (level >= 8) return "#ff6309";
  if (level >= 4) return "#ffc800";
  if (level >= 2) return "#1ce400";
  return "#eeeeee";
}

export function computeLevelProgress(level: number, elo: number) {
  const safeLevel = Math.min(10, Math.max(1, Math.round(level)));
  const range = CS2_LEVEL_THRESHOLDS[safeLevel] ?? CS2_LEVEL_THRESHOLDS[5];

  if (range.max === null) {
    return {
      level: 10,
      levelMinElo: range.min,
      nextLevelElo: null,
      eloToNextLevel: null,
      progressPercent: 100,
    };
  }

  const nextLevelElo = range.max + 1;
  const span = Math.max(1, nextLevelElo - range.min);
  const clamped = Math.min(nextLevelElo, Math.max(range.min, elo));
  const progressPercent = Math.round(((clamped - range.min) / span) * 100);
  const eloToNextLevel = Math.max(1, nextLevelElo - elo);

  return {
    level: safeLevel,
    levelMinElo: range.min,
    nextLevelElo,
    eloToNextLevel,
    progressPercent: Math.min(99, Math.max(4, progressPercent)),
  };
}

export function buildFallbackFaceitProfile(): FaceitProfileData {
  const { nickname, profileUrl, game, fallback } = siteConfig.faceit;
  const progress = computeLevelProgress(fallback.level, fallback.elo);

  return {
    nickname,
    profileUrl,
    game,
    elo: fallback.elo,
    region: fallback.region,
    country: fallback.country,
    ...progress,
    source: "fallback",
  };
}

interface PublicFaceitUserResponse {
  result?: string;
  payload?: {
    nickname?: string;
    country?: string;
    games?: {
      cs2?: {
        faceit_elo?: number;
        skill_level?: number;
        region?: string;
      };
    };
  };
}

interface OpenFaceitPlayerResponse {
  player_id?: string;
  nickname?: string;
  country?: string;
  games?: {
    cs2?: {
      faceit_elo?: number;
      skill_level?: number;
      region?: string;
    };
  };
}

interface OpenFaceitStatsResponse {
  lifetime?: {
    Matches?: string;
    "Win Rate %"?: string;
    "Average K/D Ratio"?: string;
    "Recent Results"?: string[];
  };
}

async function fetchViaOpenApi(
  nickname: string,
  apiKey: string,
): Promise<FaceitProfileData | null> {
  const headers = { Authorization: `Bearer ${apiKey}` };
  const playerRes = await fetch(
    `https://open.faceit.com/data/v4/players?nickname=${encodeURIComponent(nickname)}`,
    { headers, signal: AbortSignal.timeout(5000), cache: "no-store" },
  );

  if (!playerRes.ok) return null;
  const player = (await playerRes.json()) as OpenFaceitPlayerResponse;
  const cs2 = player.games?.cs2;
  if (!cs2 || typeof cs2.faceit_elo !== "number" || typeof cs2.skill_level !== "number") {
    return null;
  }

  let matches: number | undefined;
  let winRate: number | undefined;
  let kdRatio: string | undefined;
  let recentResults: Array<"W" | "L"> | undefined;

  if (player.player_id) {
    try {
      const statsRes = await fetch(
        `https://open.faceit.com/data/v4/players/${encodeURIComponent(player.player_id)}/stats/cs2`,
        { headers, signal: AbortSignal.timeout(4000), cache: "no-store" },
      );
      if (statsRes.ok) {
        const stats = (await statsRes.json()) as OpenFaceitStatsResponse;
        const life = stats.lifetime;
        if (life) {
          const parsedMatches = Number(life.Matches);
          if (Number.isFinite(parsedMatches) && parsedMatches > 0) {
            matches = parsedMatches;
          }
          const parsedWinRate = Number(life["Win Rate %"]);
          if (Number.isFinite(parsedWinRate)) {
            winRate = Math.round(parsedWinRate);
          }
          if (life["Average K/D Ratio"]) {
            kdRatio = life["Average K/D Ratio"];
          }
          if (Array.isArray(life["Recent Results"])) {
            recentResults = life["Recent Results"]
              .slice(0, 5)
              .map((r) => (r === "1" ? "W" : "L"));
          }
        }
      }
    } catch {
      // Статистика опциональна — базовый профиль всё равно валиден
    }
  }

  const progress = computeLevelProgress(cs2.skill_level, cs2.faceit_elo);

  return {
    nickname: player.nickname || nickname,
    profileUrl: siteConfig.faceit.profileUrl,
    game: siteConfig.faceit.game,
    elo: cs2.faceit_elo,
    region: (cs2.region || siteConfig.faceit.fallback.region).toUpperCase(),
    country: (player.country || siteConfig.faceit.fallback.country).toUpperCase(),
    ...progress,
    matches,
    winRate,
    kdRatio,
    recentResults,
    source: "live",
  };
}

async function fetchViaPublicProfile(nickname: string): Promise<FaceitProfileData | null> {
  const res = await fetch(
    `https://api.faceit.com/users/v1/nicknames/${encodeURIComponent(nickname)}`,
    {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; KazaxessaSite/1.0)",
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    },
  );

  if (!res.ok) return null;
  const data = (await res.json()) as PublicFaceitUserResponse;
  const cs2 = data.payload?.games?.cs2;
  if (!cs2 || typeof cs2.faceit_elo !== "number" || typeof cs2.skill_level !== "number") {
    return null;
  }

  const progress = computeLevelProgress(cs2.skill_level, cs2.faceit_elo);

  return {
    nickname: data.payload?.nickname || nickname,
    profileUrl: siteConfig.faceit.profileUrl,
    game: siteConfig.faceit.game,
    elo: cs2.faceit_elo,
    region: (cs2.region || siteConfig.faceit.fallback.region).toUpperCase(),
    country: (data.payload?.country || siteConfig.faceit.fallback.country).toUpperCase(),
    ...progress,
    source: "live",
  };
}

export async function fetchFaceitProfile(): Promise<FaceitProfileData> {
  const { nickname } = siteConfig.faceit;
  const apiKey = process.env.FACEIT_API_KEY?.trim();

  try {
    if (apiKey) {
      const openData = await fetchViaOpenApi(nickname, apiKey);
      if (openData) return openData;
    }

    const publicData = await fetchViaPublicProfile(nickname);
    if (publicData) return publicData;
  } catch {
    // Мягкий откат на актуальный снимок профиля
  }

  return buildFallbackFaceitProfile();
}
