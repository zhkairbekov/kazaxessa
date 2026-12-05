"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  buildFallbackFaceitProfile,
  getFaceitLevelColor,
  type FaceitProfileData,
} from "@/lib/faceit";

function FaceitMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M23.999 2.705a.167.167 0 0 0-.312-.1 1141.27 1141.27 0 0 0-6.053 9.375H.218c-.221 0-.301.282-.11.352 7.227 2.73 17.667 6.836 23.5 9.134.15.06.39-.08.39-.18z" />
    </svg>
  );
}

function LevelRing({
  level,
  progressPercent,
}: {
  level: number;
  progressPercent: number;
}) {
  const color = getFaceitLevelColor(level);
  const size = 46;
  const strokeWidth = 3.2;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  // 270° открытая спортивная шкала, как на официальном бейдже FACEIT
  const arcLength = circumference * 0.75;
  const filledLength = arcLength * (Math.min(100, Math.max(0, progressPercent)) / 100);

  return (
    <div
      className="relative flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[#1e1a29]"
      aria-label={`Уровень FACEIT ${level}`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0 rotate-[135deg]"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(242, 238, 233, 0.14)"
          strokeWidth={strokeWidth}
          strokeDasharray={`${arcLength} ${circumference}`}
          strokeLinecap="round"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={`${filledLength} ${circumference}`}
          strokeLinecap="round"
          className="transition-[stroke-dasharray] duration-500 ease-out"
        />
      </svg>
      <span
        className="relative font-display text-[17px] leading-none font-bold tabular-nums"
        style={{ color }}
      >
        {level}
      </span>
    </div>
  );
}

export function FaceitBadge() {
  const [profile, setProfile] = useState<FaceitProfileData>(
    buildFallbackFaceitProfile,
  );

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const res = await fetch("/api/faceit", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as FaceitProfileData;
        if (active && typeof data.elo === "number" && typeof data.level === "number") {
          setProfile(data);
        }
      } catch {
        // Оставляем fallback-данные
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  const levelColor = getFaceitLevelColor(profile.level);
  const formattedElo = new Intl.NumberFormat("ru-RU").format(profile.elo);
  const hasExtendedStats =
    profile.matches !== undefined ||
    profile.winRate !== undefined ||
    profile.kdRatio !== undefined;

  return (
    <a
      href={profile.profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group pressable relative mt-6 block overflow-hidden rounded-[4px] border border-[#2a2438] bg-[#15121d] text-[var(--fg-chalk)] shadow-[0_14px_34px_rgba(21,18,29,0.14)] hover:border-[#ff5500]/55 hover:shadow-[0_18px_40px_rgba(21,18,29,0.22)] lg:mt-8"
    >
      {/* Левая акцентная полоса FACEIT */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[3px] bg-[#ff5500]"
      />

      <div className="px-4 py-3.5 pl-5 sm:px-5 sm:py-4 sm:pl-6">
        {/* Верхняя строка: логотип FACEIT + регион + стрелка */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.08em] uppercase text-[#c7bfd6]">
            <FaceitMark className="h-3.5 w-3.5 text-[#ff5500]" />
            <span>FACEIT</span>
            <span className="text-white/25" aria-hidden="true">
              /
            </span>
            <span className="text-[var(--fg-chalk)]">{profile.game}</span>
            <span className="rounded-[2px] border border-white/12 bg-white/[0.04] px-1.5 py-0.5 text-[10px] tracking-[0.06em] text-[#b4abc4]">
              {profile.region}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#b4abc4] transition-colors duration-150 group-hover:text-[#ff7a33]">
            <span className="hidden sm:inline">Профиль</span>
            <ArrowUpRight
              className="icon-nudge-tr h-3.5 w-3.5"
              aria-hidden="true"
            />
          </span>
        </div>

        {/* Основная строка: кольцо уровня + ELO и прогресс */}
        <div className="mt-3 flex items-center gap-3.5 sm:gap-4">
          <LevelRing
            level={profile.level}
            progressPercent={profile.progressPercent}
          />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <span className="font-display text-[17px] leading-tight font-semibold tracking-[-0.02em] text-[var(--fg-chalk)] sm:text-[19px]">
                {profile.nickname}
              </span>
              <span className="font-display text-[14px] leading-tight font-semibold tabular-nums text-[#ff7a33] sm:text-[15px]">
                {formattedElo} ELO
              </span>
            </div>

            <p className="mt-1 text-[12px] leading-snug text-[#a59cb5] sm:text-[12.5px]">
              {profile.eloToNextLevel !== null && profile.nextLevelElo !== null ? (
                <>
                  Уровень {profile.level} · ещё{" "}
                  <span className="font-medium tabular-nums text-[#ded8ea]">
                    {profile.eloToNextLevel} ELO
                  </span>{" "}
                  до {profile.level + 1} lvl
                </>
              ) : (
                <>Максимальный уровень FACEIT (10 lvl)</>
              )}
            </p>
          </div>
        </div>

        {/* Тонкая полоса прогресса до следующего уровня */}
        <div
          className="mt-3.5 h-[3px] w-full overflow-hidden rounded-full bg-white/10"
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full transition-[width] duration-500 ease-out"
            style={{
              width: `${profile.progressPercent}%`,
              backgroundColor: levelColor,
            }}
          />
        </div>

        {/* Расширенная статистика (показывается автоматически, если задан FACEIT_API_KEY) */}
        {hasExtendedStats && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-[11.5px] text-[#b4abc4]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
              {profile.matches !== undefined && (
                <span>
                  Матчи:{" "}
                  <strong className="font-semibold text-[var(--fg-chalk)]">
                    {profile.matches}
                  </strong>
                </span>
              )}
              {profile.winRate !== undefined && (
                <span>
                  WR:{" "}
                  <strong className="font-semibold text-[var(--fg-chalk)]">
                    {profile.winRate}%
                  </strong>
                </span>
              )}
              {profile.kdRatio && (
                <span>
                  K/D:{" "}
                  <strong className="font-semibold text-[var(--fg-chalk)]">
                    {profile.kdRatio}
                  </strong>
                </span>
              )}
            </div>

            {profile.recentResults && profile.recentResults.length > 0 && (
              <div className="flex items-center gap-1" aria-label="Последние матчи">
                {profile.recentResults.map((res, idx) => (
                  <span
                    key={idx}
                    className={`inline-flex h-4.5 w-4.5 items-center justify-center rounded-[2px] text-[10px] font-bold ${
                      res === "W"
                        ? "bg-[#1ce400]/18 text-[#5bf545]"
                        : "bg-[#e5484d]/20 text-[#ff7c80]"
                    }`}
                  >
                    {res}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </a>
  );
}
