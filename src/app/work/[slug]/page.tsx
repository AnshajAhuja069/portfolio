import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allCaseStudies, getProject, getProjectIndex } from "@/content/projects";
import { CaseStudy } from "@/components/case-study/CaseStudy";
import { CommunityServersCase } from "@/components/case-study/CommunityServersCase";

// Only the published case studies exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return allCaseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const url = `/work/${project.slug}`;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", title: project.title, description: project.summary, url },
    twitter: { card: "summary_large_image", title: project.title, description: project.summary },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = getProjectIndex(slug);
  if (slug === "community-servers") return <CommunityServersCase project={project} index={index} />;
  return <CaseStudy project={project} index={index} />;
}
