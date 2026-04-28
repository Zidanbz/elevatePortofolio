"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

import type { Project } from "@/lib/types";

type ProjectsProps = {
  projects: Project[];
};

export function Projects({ projects }: ProjectsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const hasMultipleProjects = projects.length > 1;

  const sectionProjects = useMemo(
    () => (projects.length > 0 ? projects : []),
    [projects]
  );
  const hasManyProjects = sectionProjects.length > 5;

  useEffect(() => {
    setActiveIndex((current) => {
      if (sectionProjects.length === 0) {
        return 0;
      }
      return Math.min(current, sectionProjects.length - 1);
    });
  }, [sectionProjects.length]);

  useEffect(() => {
    if (!hasMultipleProjects || isHovered) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % sectionProjects.length);
    }, 4500);

    return () => window.clearInterval(interval);
  }, [hasMultipleProjects, isHovered, sectionProjects.length]);

  if (sectionProjects.length === 0) {
    return null;
  }

  const activeProject = sectionProjects[activeIndex] ?? sectionProjects[0];

  return (
    <section
      id="projects"
      className="section-shell relative pt-20 sm:pt-24"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="mb-8 inline-flex rounded-pill bg-olive-900 px-7 py-3 shadow-[8px_8px_14px_rgba(72,69,48,0.45)] sm:mb-10 sm:px-10 sm:py-4">
        <h2 className="font-serif text-4xl leading-none text-sand sm:text-6xl">
          Projects
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-8">
        <article className="relative overflow-hidden rounded-[2.1rem] border border-white/65 bg-[#ecebe2]/90 px-5 py-6 shadow-float sm:px-7 sm:py-7 lg:px-9 lg:py-9">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-[radial-gradient(circle_at_12%_24%,rgba(255,255,255,0.72),transparent_60%),repeating-linear-gradient(0deg,rgba(255,255,255,0.2)_0,rgba(255,255,255,0.2)_2px,transparent_2px,transparent_12px),repeating-linear-gradient(90deg,rgba(255,255,255,0.16)_0,rgba(255,255,255,0.16)_2px,transparent_2px,transparent_12px)] opacity-45 sm:w-32 lg:w-44 lg:opacity-55" />
          <div className="relative z-10">
            <h3 className="max-w-[95%] text-[1.15rem] font-extrabold leading-tight text-olive-900 sm:text-[1.35rem] lg:text-[1.85rem]">
              {activeProject.title}
            </h3>
            <p className="mt-3 text-[0.95rem] leading-7 tracking-[0.01em] text-ink/82 lg:text-[1.05rem] lg:leading-8">
              {activeProject.description}
            </p>

            <div className="mt-5 space-y-3.5 lg:mt-6 lg:space-y-4">
              <div>
                <p className="text-[1.3rem] font-extrabold text-olive-900 sm:text-[1.5rem] lg:text-[2rem]">
                  Tech Stack:
                </p>
                <p className="mt-1.5 text-[0.95rem] text-ink/84 lg:text-[1.02rem]">
                  {(activeProject.tech_stack.length
                    ? activeProject.tech_stack
                    : ["Not specified"]
                  ).join(" · ")}
                </p>
              </div>

              <div>
                <p className="text-[1.3rem] font-extrabold text-olive-900 sm:text-[1.5rem] lg:text-[2rem]">
                  Highlights:
                </p>
                <ul className="mt-1.5 space-y-1 text-[0.95rem] leading-7 text-ink/84 lg:text-[1.02rem] lg:leading-8">
                  {(activeProject.highlights.length
                    ? activeProject.highlights
                    : ["No highlight provided"]
                  ).map((highlight) => (
                    <li key={highlight}>✓ {highlight}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 lg:mt-7 lg:gap-3">
              {activeProject.demo_link ? (
                <Link
                  href={activeProject.demo_link}
                  target="_blank"
                  className="rounded-pill bg-[#cfcdbf] px-5 py-2 text-sm font-bold leading-none text-white shadow-soft transition hover:brightness-95 sm:px-6 sm:text-[0.95rem] lg:px-9 lg:py-2.5 lg:text-[2rem] lg:font-semibold"
                >
                  View on Dribble
                </Link>
              ) : null}
              {activeProject.github_link ? (
                <Link
                  href={activeProject.github_link}
                  target="_blank"
                  className="rounded-pill border border-olive-900/12 bg-white/80 px-5 py-2 text-sm font-bold text-olive-900 transition hover:bg-white sm:px-6 sm:text-[0.95rem] lg:px-7 lg:py-2.5 lg:text-[1.05rem]"
                >
                  View Detail
                </Link>
              ) : null}
            </div>
          </div>
        </article>

        <div className="relative z-10">
          <div
            className={`grid gap-5 ${
              hasManyProjects ? "lg:max-h-[660px] lg:overflow-y-auto lg:pr-2" : ""
            }`}
          >
            {sectionProjects.map((project, index) => {
              const isActive = index === activeIndex;
              const shortTitle = project.title.split(" ").slice(0, 2).join(" ");

              return (
                <motion.button
                  key={`${project.title}-chip`}
                  type="button"
                  whileHover={{ y: -3 }}
                  onClick={() => setActiveIndex(index)}
                  className={`flex min-h-[104px] w-full items-center justify-center rounded-[1.8rem] border px-6 py-4 text-center shadow-float transition sm:min-h-[122px] sm:px-8 sm:py-5 lg:min-h-[148px] lg:px-10 lg:py-6 ${
                    isActive
                      ? "border-white/70 bg-[#f0eee5] text-olive-900"
                      : "border-white/45 bg-[#e8e5da]/88 text-olive-900/40"
                  }`}
                >
                  <span className="block line-clamp-2 font-serif text-[1.75rem] leading-[0.94] sm:text-[2.15rem] lg:text-[2.8rem]">
                    {shortTitle}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {!hasManyProjects ? (
            <div className="pointer-events-none absolute right-[-1.45rem] top-1/2 hidden -translate-y-1/2 flex-col gap-2.5 lg:flex">
              {sectionProjects.map((project) => (
                <span
                  key={`${project.title}-dot`}
                  className={`h-2.5 w-2.5 rounded-full ${
                    project.title === activeProject.title
                      ? "bg-olive-900"
                      : "bg-white/85"
                  }`}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
