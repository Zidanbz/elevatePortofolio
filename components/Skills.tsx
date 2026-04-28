"use client";

import Image from "next/image";

import type { Skill } from "@/lib/types";

type SkillsProps = {
  skills: Skill[];
};

function MarqueeRow({ items, reverse = false }: { items: Skill[]; reverse?: boolean }) {
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden">
      <div
        className={`flex min-w-max gap-6 py-3 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {doubled.map((skill, index) => (
          <div
            key={`${skill.name}-${index}`}
            className="flex min-w-[108px] flex-col items-center justify-center gap-2.5 sm:min-w-[116px]"
          >
            <div className="relative h-14 w-14 sm:h-16 sm:w-16">
              <Image
                src={skill.logo_url}
                alt={skill.name}
                fill
                sizes="64px"
                className="object-contain"
                unoptimized
              />
            </div>
            <span className="text-xs font-bold text-olive-900 sm:text-sm">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Skills({ skills }: SkillsProps) {
  const shouldAnimate = skills.length > 8;
  const midpoint = Math.ceil(skills.length / 2);
  const source = skills.length ? skills : [];
  const firstRow = source.slice(0, midpoint);
  const secondRow = source.slice(midpoint);

  return (
    <section id="skills" className="section-shell pt-20 sm:pt-24">
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-4">
          <div className="h-px w-24 bg-olive-900/45" />
          <span className="h-2.5 w-2.5 rounded-full bg-olive-900/70" />
          <div className="h-px w-24 bg-olive-900/45" />
        </div>
        <h2 className="mt-7 text-center font-serif text-5xl leading-none text-olive-900/65 sm:text-7xl lg:text-[4.95rem]">
          <span className="italic">Skills &amp;</span>
          <br />
          <span className="text-olive-900">Certification</span>
        </h2>
      </div>

      {shouldAnimate ? (
        <div className="mt-10 space-y-4 rounded-[1.8rem] bg-white/22 px-2 py-4 shadow-soft sm:px-3 sm:py-5">
          {firstRow.length > 0 ? <MarqueeRow items={firstRow} /> : null}
          {secondRow.length > 0 ? <MarqueeRow items={secondRow} reverse /> : null}
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-5 rounded-[1.8rem] bg-white/22 px-4 py-6 shadow-soft sm:grid-cols-3 lg:grid-cols-4">
          {source.map((skill) => (
            <div
              key={skill.name}
              className="flex flex-col items-center justify-center gap-2.5 rounded-[1.2rem] bg-white/45 p-3"
            >
              <div className="relative h-14 w-14 sm:h-16 sm:w-16">
                <Image
                  src={skill.logo_url}
                  alt={skill.name}
                  fill
                  sizes="64px"
                  className="object-contain"
                  unoptimized
                />
              </div>
              <span className="text-center text-xs font-bold text-olive-900 sm:text-sm">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
