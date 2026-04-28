import Image from "next/image";

import type { PortfolioData } from "@/lib/types";

type PortfolioImageProps = {
  data: PortfolioData;
};

type OverlayLink = {
  ariaLabel: string;
  href: string;
  left: string;
  top: string;
  width: string;
  height: string;
  external?: boolean;
};

const sectionAnchors = [
  { id: "about", top: "10.6%" },
  { id: "projects", top: "17.1%" },
  { id: "experiences", top: "40.7%" },
  { id: "achievements", top: "61.8%" },
  { id: "skills", top: "74.0%" },
  { id: "contact", top: "90.9%" }
];

function ensureExternalLink(value: string, fallbackProtocol = "https://") {
  const normalized = value.trim();

  if (!normalized) {
    return "";
  }

  if (
    normalized.startsWith("http://") ||
    normalized.startsWith("https://") ||
    normalized.startsWith("mailto:") ||
    normalized.startsWith("tel:")
  ) {
    return normalized;
  }

  return `${fallbackProtocol}${normalized}`;
}

function whatsappLink(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "";
}

function overlayClassName() {
  return "absolute block rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-olive-900/60";
}

export function PortfolioImage({ data }: PortfolioImageProps) {
  const { profile, projects, certifications } = data;

  const navLinks: OverlayLink[] = [
    {
      ariaLabel: "About Me",
      href: "#about",
      left: "8.2%",
      top: "0.79%",
      width: "9.9%",
      height: "0.56%"
    },
    {
      ariaLabel: "Projects",
      href: "#projects",
      left: "19.4%",
      top: "0.79%",
      width: "10.1%",
      height: "0.56%"
    },
    {
      ariaLabel: "Experiences",
      href: "#experiences",
      left: "30.8%",
      top: "0.79%",
      width: "10.3%",
      height: "0.56%"
    },
    {
      ariaLabel: "Achievements",
      href: "#achievements",
      left: "41.9%",
      top: "0.79%",
      width: "11.4%",
      height: "0.56%"
    },
    {
      ariaLabel: "Skills & Certification",
      href: "#skills",
      left: "8.2%",
      top: "1.48%",
      width: "14.9%",
      height: "0.62%"
    },
    {
      ariaLabel: "Contact",
      href: "#contact",
      left: "24.1%",
      top: "1.48%",
      width: "10%",
      height: "0.62%"
    }
  ];

  const actionLinks: OverlayLink[] = [
    {
      ariaLabel: "Open CV",
      href: ensureExternalLink(profile.cv_link ?? "") || "#contact",
      left: "82.8%",
      top: "0.79%",
      width: "10%",
      height: "0.56%",
      external: Boolean(profile.cv_link)
    },
    {
      ariaLabel: "Scroll to About section",
      href: "#about",
      left: "30.8%",
      top: "8.08%",
      width: "38.5%",
      height: "1.05%"
    }
  ];

  if (projects[0]?.demo_link) {
    actionLinks.push({
      ariaLabel: "Open first project publication link",
      href: ensureExternalLink(projects[0].demo_link),
      left: "8.5%",
      top: "27.92%",
      width: "22.5%",
      height: "0.6%",
      external: true
    });
  }

  if (projects[0]?.github_link) {
    actionLinks.push({
      ariaLabel: "Open second project publication link",
      href: ensureExternalLink(projects[0].github_link),
      left: "32.3%",
      top: "27.92%",
      width: "22.5%",
      height: "0.6%",
      external: true
    });
  }

  if (certifications[0]?.credential_link) {
    actionLinks.push({
      ariaLabel: "Open first certification",
      href: ensureExternalLink(certifications[0].credential_link),
      left: "21.5%",
      top: "85.95%",
      width: "12.6%",
      height: "0.72%",
      external: true
    });
  }

  if (certifications[1]?.credential_link) {
    actionLinks.push({
      ariaLabel: "Open second certification",
      href: ensureExternalLink(certifications[1].credential_link),
      left: "66.4%",
      top: "85.95%",
      width: "12.6%",
      height: "0.72%",
      external: true
    });
  }

  const contactLinks: OverlayLink[] = [
    {
      ariaLabel: "Send email",
      href: ensureExternalLink(profile.email, "mailto:"),
      left: "40.8%",
      top: "91.15%",
      width: "46.7%",
      height: "0.86%"
    },
    {
      ariaLabel: "Open LinkedIn profile",
      href: ensureExternalLink(profile.linkedin),
      left: "40.8%",
      top: "92.42%",
      width: "46.7%",
      height: "0.86%",
      external: true
    },
    {
      ariaLabel: "Open WhatsApp contact",
      href: whatsappLink(profile.whatsapp) || ensureExternalLink(profile.whatsapp, "tel:"),
      left: "40.8%",
      top: "93.69%",
      width: "46.7%",
      height: "0.86%",
      external: true
    },
    {
      ariaLabel: "Open Instagram profile",
      href: ensureExternalLink(
        profile.instagram.replace(/^@/, "instagram.com/"),
        "https://"
      ),
      left: "40.8%",
      top: "94.97%",
      width: "46.7%",
      height: "0.86%",
      external: true
    }
  ];

  const allLinks = [...navLinks, ...actionLinks, ...contactLinks].filter(
    (link) => link.href
  );

  return (
    <main className="bg-[#e4dfd1]">
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="relative">
          <Image
            src="/design/full-portfolio.png"
            alt={`Portfolio ${profile.name || "User"}`}
            width={1280}
            height={7739}
            priority
            className="h-auto w-full"
          />

          {sectionAnchors.map((anchor) => (
            <span
              key={anchor.id}
              id={anchor.id}
              className="absolute left-0 h-px w-px"
              style={{ top: anchor.top }}
            />
          ))}

          {allLinks.map((link) => (
            <a
              key={`${link.ariaLabel}-${link.left}-${link.top}`}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
              aria-label={link.ariaLabel}
              className={overlayClassName()}
              style={{
                left: link.left,
                top: link.top,
                width: link.width,
                height: link.height
              }}
            >
              <span className="sr-only">{link.ariaLabel}</span>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
