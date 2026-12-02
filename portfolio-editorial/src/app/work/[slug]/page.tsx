import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, SITE_CONTENT } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  if (projectIndex === -1) notFound();

  const project = PROJECTS[projectIndex];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
  const t = SITE_CONTENT.pt;

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <header className="border-b border-black">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 md:px-12">
          <Link
            href="/"
            className="font-mono text-xs tracking-[0.12em] uppercase hover:underline"
          >
            {t.backToHome}
          </Link>

          <span className="font-mono text-xs tracking-[0.1em] text-neutral-500 uppercase">
            WORK &gt; {project.slug.toUpperCase()}
          </span>
        </div>
      </header>

      {/* Article Container */}
      <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <p className="font-mono text-xs tracking-[0.12em] text-neutral-500 uppercase">
          {project.category.pt}
        </p>

        <h1 className="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.02em] sm:text-6xl">
          {project.title}
        </h1>

        <p className="mt-8 font-serif text-xl leading-relaxed text-neutral-800 sm:text-2xl">
          {project.lead.pt}
        </p>

        {/* Metadata Strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-y border-black py-6 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[11px] tracking-[0.1em] text-neutral-500 uppercase">
              {t.roleLabel}
            </p>
            <p className="mt-1 text-sm font-medium">{project.role.pt}</p>
          </div>

          <div>
            <p className="font-mono text-[11px] tracking-[0.1em] text-neutral-500 uppercase">
              {t.yearLabel}
            </p>
            <p className="mt-1 font-mono text-sm">{project.year}</p>
          </div>

          <div>
            <p className="font-mono text-[11px] tracking-[0.1em] text-neutral-500 uppercase">
              {t.sourceLabel}
            </p>
            <div className="mt-1 flex flex-col gap-1 font-mono text-xs">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  {project.liveUrl.replace("https://", "")} ↗
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  {project.repoUrl.replace("https://", "")} ↗
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Technical Metrics */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.value} className="border border-black p-4">
              <p className="font-mono text-[10px] tracking-[0.12em] text-neutral-500 uppercase">
                {metric.label.pt}
              </p>
              <p className="mt-2 font-mono text-xs leading-snug font-medium">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        {/* Long-Form Engineering Essay */}
        <div className="mt-16 space-y-14">
          {project.sections.pt.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-3xl tracking-[-0.01em]">
                {section.heading}
              </h2>

              <div className="mt-5 space-y-5 text-base leading-[1.8] text-neutral-800">
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {section.callout && (
                <div className="mt-8 border-l-2 border-black bg-neutral-50 p-6">
                  <p className="font-mono text-[11px] tracking-[0.12em] text-neutral-500 uppercase">
                    {section.callout.label}
                  </p>
                  <p className="mt-2 font-serif text-xl leading-snug text-black">
                    {section.callout.value}
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>
      </article>

      {/* Next Case Study Footer */}
      <footer className="border-t border-black">
        <Link
          href={`/work/${nextProject.slug}`}
          className="group block transition-colors hover:bg-black hover:text-white"
        >
          <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-12 md:px-12">
            <div>
              <p className="font-mono text-xs tracking-[0.12em] text-neutral-500 uppercase group-hover:text-neutral-400">
                PRÓXIMO ESTUDO DE CASO
              </p>
              <p className="mt-2 font-serif text-3xl sm:text-4xl">
                {nextProject.title}
              </p>
            </div>
            <span className="font-mono text-xl transition-transform group-hover:translate-x-2">
              →
            </span>
          </div>
        </Link>
      </footer>
    </div>
  );
}
