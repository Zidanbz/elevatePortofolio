import Image from "next/image";

import { Reveal } from "@/components/Reveal";
import type { Profile } from "@/lib/types";

type AboutProps = {
  profile: Profile;
};

export function About({ profile }: AboutProps) {
  return (
    <section id="about" className="section-shell pt-24 sm:pt-28 lg:pt-32">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <Reveal>
          <div className="relative z-10 max-w-[650px]">
            <h2 className="font-serif text-5xl leading-none text-olive-900 sm:text-7xl lg:text-[4.9rem]">
              About <span className="italic text-olive-700">Me</span>
            </h2>
            <div className="mt-4 h-px w-24 bg-olive-900/75" />
            <p className="mt-8 max-w-[600px] text-base leading-7 text-ink/85 sm:text-[1.05rem] sm:leading-8">
              {profile.description}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative z-0 mx-auto w-full max-w-[340px] lg:max-w-[360px]">
            <div className="pointer-events-none absolute left-[-48%] top-1/2 hidden h-px w-[50%] -translate-y-1/2 bg-white/90 xl:block" />
            <div className="pointer-events-none absolute left-[-49%] top-[49%] hidden h-4 w-4 rounded-full bg-white shadow-soft xl:block" />
            <div className="overflow-hidden rounded-[2.1rem] border border-white/80 bg-white/36 p-2.5 shadow-float backdrop-blur-sm">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.8rem] bg-[#d8d2c3] p-1.5">
                <Image
                  src={profile.photo_url}
                  alt={profile.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover object-center"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
