import Link from "next/link";
import Image from "next/image";

import type { Profile } from "@/lib/types";

type ContactProps = {
  profile: Profile;
};

function ensureExternalLink(value: string, fallbackProtocol = "https://") {
  if (!value) {
    return "";
  }

  if (
    value.startsWith("http://") ||
    value.startsWith("https://") ||
    value.startsWith("mailto:") ||
    value.startsWith("tel:")
  ) {
    return value;
  }

  return `${fallbackProtocol}${value}`;
}

export function Contact({ profile }: ContactProps) {
  const links = [
    {
      label: "Email",
      value: profile.email,
      href: ensureExternalLink(profile.email, "mailto:"),
      icon: "/assets/contact/icon-email.png"
    },
    {
      label: "LinkedIn",
      value: profile.linkedin,
      href: ensureExternalLink(profile.linkedin),
      icon: "/assets/contact/icon-linkedin.png"
    },
    {
      label: "Telepon/Whatsapp",
      value: profile.whatsapp,
      href: ensureExternalLink(profile.whatsapp.replace(/\s+/g, ""), "tel:"),
      icon: "/assets/contact/icon-whatsapp.png"
    },
    {
      label: "Instagram",
      value: profile.instagram,
      href: ensureExternalLink(
        profile.instagram.replace(/^@/, "instagram.com/"),
        "https://"
      ),
      icon: "/assets/contact/icon-instagram.png"
    }
  ];

  return (
    <section id="contact" className="mt-14">
      <div className="space-y-2">
        <div className="h-px bg-olive-900/90" />
        <div className="h-px bg-olive-900/90" />
      </div>

      <div className="section-shell grid gap-8 py-12 lg:grid-cols-[0.38fr_0.62fr] lg:items-start">
        <div>
          <h2 className="font-serif text-5xl leading-none text-olive-900 sm:text-7xl lg:text-[4.9rem]">
            Get <span className="text-olive-900/45">in</span>
            <br />
            <span className="italic">Touch</span>
          </h2>
        </div>

        <div className="space-y-3">
          {links.map((item) => (
            <div key={item.label} className="border-b border-olive-900/26 pb-3">
              <div className="grid grid-cols-[2rem_minmax(0,1fr)] items-center gap-3 text-sm text-olive-900 sm:grid-cols-[2.35rem_minmax(0,1fr)] sm:text-base">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/72 shadow-soft sm:h-9 sm:w-9">
                  <Image
                    src={item.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="h-4 w-4 shrink-0 object-contain sm:h-5 sm:w-5"
                    unoptimized
                  />
                </div>
                <p className="min-w-0">
                  <span className="font-extrabold">{item.label}:</span>{" "}
                  <Link
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    className="break-words font-medium text-ink/85 transition hover:text-olive-900"
                  >
                    {item.value}
                  </Link>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="h-px bg-olive-900/90" />
        <div className="h-px bg-olive-900/90" />
      </div>

      <div className="mt-4 bg-[linear-gradient(180deg,#6f6b4f_0%,#e2e1d4_50%,#6f6b4f_100%)] py-5 text-center text-xs text-olive-900 sm:text-sm">
        © 2026 {profile.name}
      </div>
    </section>
  );
}
