import type { Metadata } from "next";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { CtaBand, Eyebrow, Wrap } from "../components/site/ui";
import { ProjectsExplorer } from "../components/site/ProjectsGrid";
import { PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects | Mega Glass LLC",
  description:
    "Selected commercial glazing projects by Mega Glass: retail, auto dealerships, hospitality, offices, fitness, restaurants, banks and more.",
};

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main className="pt-[84px]">
        <section className="py-16 md:py-20">
          <Wrap>
            <Eyebrow>Portfolio</Eyebrow>
            <h1 className="mg-hang mt-3 text-4xl font-bold tracking-tight text-mg-ink md:text-6xl">Selected <span className="text-mg-teal">commercial work</span></h1>
            <p className="mt-5 max-w-2xl text-mg-muted">
              Explore projects by market. Repeat-client programs are grouped by brand. Select a project to view location,
              general contractor and scope.
            </p>
            <ProjectsExplorer projects={PROJECTS} className="mt-10" />
          </Wrap>
        </section>
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
