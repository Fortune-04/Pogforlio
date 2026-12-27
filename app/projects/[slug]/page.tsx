import { notFound } from "next/navigation";
import { projects } from "../../../data/projects";
import Link from "next/link";
import PageTop from "../../../components/PageTop";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

// Required for static export: list all project slugs
export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.name,
    description: project.description,
  };
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <>
      <PageTop title={project.name} place={project.slug}>
        <p>{project.tags.join(", ")}</p>
      </PageTop>
      <section className="soil">
        <div className="wrap py-14">
          <div className="panel p-6 md:p-10">
            <p className="text-xl md:text-2xl leading-relaxed max-w-3xl">{project.description}</p>
            {(project.website || project.repo) && (
              <div className="mt-8 flex flex-wrap gap-4">
                {project.website && (
                  <a href={project.website} className="key" target="_blank" rel="noopener noreferrer">
                    Live website
                  </a>
                )}
                {project.repo && (
                  <a href={project.repo} className="key key-plain" target="_blank" rel="noopener noreferrer">
                    Source code
                  </a>
                )}
              </div>
            )}
          </div>
          <nav aria-label="More projects" className="mt-12 flex flex-wrap gap-4">
            <Link href="/projects" className="key">All projects</Link>
            <Link href={`/projects/${next.slug}`} className="key key-plain">Next: {next.name}</Link>
          </nav>
        </div>
      </section>
    </>
  );
}
