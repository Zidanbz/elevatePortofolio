import Image from "next/image";

import { Reveal } from "@/components/Reveal";
import type { Experience as ExperienceType } from "@/lib/types";

type ExperienceProps = {
  experiences: ExperienceType[];
};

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

export function Experience({ experiences }: ExperienceProps) {
  return (
    <section
      id="experiences"
      className="mt-20 bg-[linear-gradient(180deg,#4f4d36_0%,#a19f90_100%)] py-20 text-white sm:mt-24 sm:py-24"
    >
      <div className="section-shell">
        <div className="flex items-center justify-center gap-5">
          <div className="hidden h-px w-24 bg-white/85 sm:block" />
          <span className="hidden h-3 w-3 rounded-full bg-white sm:block" />
          <h2 className="font-serif text-5xl leading-none sm:text-7xl lg:text-[4.7rem]">
            Experiences
          </h2>
          <span className="hidden h-3 w-3 rounded-full bg-white sm:block" />
          <div className="hidden h-px w-24 bg-white/85 sm:block" />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {experiences.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <article
                className="relative flex h-full min-h-[520px] flex-col overflow-visible rounded-[1.6rem] border border-white/15 bg-white/16 p-4 pt-7 shadow-soft backdrop-blur-sm sm:min-h-[540px]"
              >
                {item.country_flag ? (
                  <div className="absolute left-1/2 top-0 z-20 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/80 bg-white text-xl shadow-soft">
                    {flagEmojiFromCode(item.country_flag)}
                  </div>
                ) : null}
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.1rem]">
                  <Image
                    src={item.image_url}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute bottom-2 right-3 text-3xl font-extrabold text-white sm:text-5xl">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </div>

                <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                  <p className="text-sm font-extrabold text-blush sm:text-base">{item.title}</p>
                  <p className="mt-1 text-base font-bold sm:text-lg">{item.role}</p>
                  <ul className="mt-3 space-y-1 text-xs leading-6 text-white/90 sm:text-sm">
                    {item.description.slice(0, 4).map((point) => (
                      <li key={point}>· {point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
