import { About } from "@/components/About";
import { Achievements } from "@/components/Achievements";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { getPortfolioData } from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getPortfolioData();

  return (
    <main className="bg-sand pb-4">
      <Hero profile={data.profile} />
      <About profile={data.profile} />
      <Projects projects={data.projects} />
      <Experience experiences={data.experiences} />
      <Achievements achievements={data.achievements} />
      <Skills skills={data.skills} />
      <Certifications certifications={data.certifications} />
      <Contact profile={data.profile} />
    </main>
  );
}
