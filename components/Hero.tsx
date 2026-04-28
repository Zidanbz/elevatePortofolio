import Link from "next/link";

import type { Profile } from "@/lib/types";

const navigation = [
  {
    href: "#about",
    label: "About Me"
  },
  {
    href: "#projects",
    label: "Projects"
  },
  {
    href: "#experiences",
    label: "Experiences"
  },
  {
    href: "#achievements",
    label: "Achievements"
  },
  {
    href: "#skills",
    label: "Skills & Certification"
  },
  {
    href: "#contact",
    label: "Contact"
  }
];

const navigationRows = [
  navigation.slice(0, 4),
  navigation.slice(4)
];

type HeroProps = {
  profile: Profile;
};

export function Hero({ profile }: HeroProps) {
  return (
    <section className="w-full px-4 pt-4 sm:px-8 sm:pt-6 lg:px-12">
      <div
        className="relative overflow-hidden rounded-[2rem] border border-white/30 px-4 pb-24 pt-5 text-white shadow-float sm:px-7 sm:pb-24 lg:min-h-[755px] lg:px-8"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(49, 48, 34, 0.12) 0%, rgba(57, 54, 39, 0.26) 38%, rgba(36, 35, 27, 0.58) 100%), radial-gradient(circle at 52% 13%, rgba(255, 244, 205, 0.95) 0%, rgba(255, 239, 189, 0.54) 17%, rgba(255, 248, 228, 0.06) 34%, transparent 54%), url(${profile.hero_image_url})`,
          backgroundPosition: "center",
          backgroundSize: "cover"
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,233,0.37),transparent_19%),linear-gradient(180deg,rgba(255,255,255,0.04)_0%,rgba(45,42,30,0.08)_46%,rgba(44,42,30,0.42)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-[linear-gradient(180deg,transparent_0%,rgba(43,41,29,0.26)_44%,rgba(43,41,29,0.52)_100%)]" />

        <div className="relative z-10 max-w-[18rem] sm:max-w-[48rem]">
          <div className="flex flex-col items-start gap-2.5 sm:gap-3">
            {navigationRows.map((row, rowIndex) => (
              <div key={rowIndex} className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {row.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="frost-pill rounded-pill border border-white/18 px-4 py-2 text-[0.62rem] font-semibold text-white/95 shadow-soft backdrop-blur-md transition hover:bg-white/24 sm:px-6 sm:py-2.5 sm:text-sm"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <Link
          href={profile.cv_link || "#contact"}
          target={profile.cv_link ? "_blank" : undefined}
          className="absolute right-4 top-4 z-10 rounded-pill bg-white px-7 py-2.5 text-base font-extrabold text-olive-900 transition hover:bg-cream sm:right-7 sm:top-6 sm:px-10 sm:py-3 sm:text-xl"
        >
          CV
        </Link>

        <div className="relative z-10 flex min-h-[360px] flex-col items-center justify-center pt-14 text-center sm:min-h-[460px] sm:pt-14 lg:min-h-[580px]">
          <p className="font-serif text-[3.3rem] leading-[0.9] text-[#5a563d] sm:text-[5rem] lg:text-[5.95rem]">
            Portfolio
          </p>
          <h1 className="-mt-1 max-w-5xl font-serif text-[2.95rem] leading-[0.9] text-white sm:text-[4.85rem] lg:text-[5.9rem]">
            {profile.name}
          </h1>
          <div
            className="frost-pill mt-4 rounded-pill border border-white/18 px-7 py-2.5 text-xs font-semibold tracking-wide text-white/95 shadow-soft backdrop-blur-md sm:text-sm"
          >
            {profile.hero_badge || profile.title}
          </div>
        </div>

        <div className="absolute bottom-0 left-1/2 z-10 w-[88%] max-w-[460px] -translate-x-1/2 translate-y-[18%] rounded-[2.2rem] bg-sand px-4 py-4 shadow-float sm:max-w-[620px] sm:translate-y-[14%] sm:px-5 sm:py-5">
          <a
            href="#about"
            className="block rounded-pill bg-olive-900 px-8 py-3.5 text-center font-serif text-[2.35rem] leading-none text-white transition hover:bg-olive-800 sm:py-4 sm:text-[3.1rem]"
          >
            Let&apos;s Started!
          </a>
        </div>
      </div>
    </section>
  );
}
