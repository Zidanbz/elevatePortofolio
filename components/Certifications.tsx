import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/Reveal";
import type { Certification } from "@/lib/types";

type CertificationsProps = {
  certifications: Certification[];
};

export function Certifications({ certifications }: CertificationsProps) {
  if (!certifications.length) {
    return null;
  }

  return (
    <section className="section-shell pt-8">
      <div className="grid gap-6 md:grid-cols-2">
        {certifications.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.08}>
            <article className="rounded-[1.8rem] border border-white/36 bg-[#d2ccbe]/72 p-5 shadow-soft backdrop-blur-sm sm:p-6">
              <div className="relative mx-auto aspect-[16/9] max-w-[360px] overflow-hidden rounded-[1rem] bg-white">
                <Image
                  src={item.image_url}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-base font-extrabold text-white sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-white/82 sm:text-base">
                  {item.issuer}
                </p>
                {item.credential_link ? (
                  <Link
                    href={item.credential_link}
                    target="_blank"
                    className="mt-5 inline-flex rounded-pill border border-white/30 bg-white/20 px-6 py-2 text-sm font-semibold text-white transition hover:bg-white/30"
                  >
                    See More
                  </Link>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
