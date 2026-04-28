"use client";

import { useState } from "react";

import type { Achievement, AchievementCategory } from "@/lib/types";

type AchievementsProps = {
  achievements: Achievement[];
};

const tabs: AchievementCategory[] = [
  "conference",
  "competition"
];

function flagEmojiFromCode(code?: string) {
  if (!code || code.length !== 2) {
    return code;
  }

  return code
    .toUpperCase()
    .replace(/./g, (char) =>
      String.fromCodePoint(127397 + char.charCodeAt(0))
    );
}

export function Achievements({ achievements }: AchievementsProps) {
  const [activeTab, setActiveTab] = useState<AchievementCategory>("conference");
  const items = achievements.filter((item) => item.category === activeTab);

  return (
    <section id="achievements" className="section-shell pt-20 sm:pt-24">
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-4">
          <div className="h-px w-24 bg-olive-900/45" />
          <span className="h-2.5 w-2.5 rounded-full bg-olive-900/70" />
          <div className="h-px w-24 bg-olive-900/45" />
        </div>
        <h2 className="mt-7 text-center font-serif text-5xl text-white sm:text-7xl lg:text-[4.9rem]">
          Achievements
        </h2>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`rounded-pill px-6 py-3 font-serif text-3xl shadow-float transition sm:px-8 sm:py-3.5 sm:text-[3.1rem] ${
              activeTab === tab
                ? "bg-olive-900 text-white"
                : "bg-[#e9e3d6] text-olive-900/65"
            }`}
          >
            {tab === "conference" ? "Conference" : "Competition"}
          </button>
        ))}

        <div className="ml-auto flex flex-wrap gap-3">
          {items
            .map((item) => item.country_flag)
            .filter(Boolean)
            .slice(0, 4)
            .map((flag, index) => (
              <span
                key={`${flag}-${index}`}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl shadow-soft sm:h-14 sm:w-14 sm:text-3xl"
              >
                {flagEmojiFromCode(flag)}
              </span>
            ))}
        </div>
      </div>

      <div className="mt-7 rounded-[1.7rem] bg-white/26 p-4 sm:p-6">
        {items.map((item, index) => (
          <div
            key={`${item.title}-${index}`}
            className="border-b border-olive-900/20 py-5 last:border-b-0"
          >
            <div className="flex gap-2.5 text-sm leading-7 text-ink sm:text-lg">
              <span className="w-7 shrink-0 font-semibold text-olive-900 sm:w-10">
                {index + 1}.
              </span>
              <p>
                {item.title}, <span className="text-ink/75">{item.description}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
