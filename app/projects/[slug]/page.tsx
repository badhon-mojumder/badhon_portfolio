import { notFound } from "next/navigation";
import { projects } from "@/features/projects/projects";
import { ProjectDetails } from "@/features/projects/ProjectDetails";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function findProject(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return projects.find(project => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { name, description } = await findProject(params);
  return { title: name + " | Badhon Mojumder", description };
}

export default async function Page({ params }: PageProps<"/projects/[slug]">) {
  return <ProjectDetails project={await findProject(params)} />;
}
