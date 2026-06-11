import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink, Github, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { githubProfile, projects, type Project } from "@/data/site";

const solidCta =
  "group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium tracking-tight text-paper transition-colors hover:bg-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

const outlineCta =
  "group inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-medium tracking-tight text-ink transition-colors hover:border-ink/40 hover:bg-ink/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

function TechTags({ tech }: { tech: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tech.map((item) => (
        <li
          key={item}
          className="rounded-full border border-ink/12 px-3 py-1 font-mono text-[0.7rem] tracking-tight text-ink/65"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const hasDemo = Boolean(project.demo);

  return (
    <Card
      className={`hover:-translate-y-1 hover:border-ink/25 hover:shadow-lg hover:shadow-ink/5 sm:p-8 ${
        project.featured ? "border-ink/20" : ""
      }`}
    >
      <div className="flex flex-col gap-5">
        {project.featured && (
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-ink/15 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink/60">
            <Star className="h-3 w-3" />
            Dự án nổi bật
          </span>
        )}

        <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          {project.title}
        </h3>
        <p className="max-w-3xl text-pretty text-sm leading-relaxed text-ink/60">
          {project.description}
        </p>

        <TechTags tech={project.tech} />

        {/* Actions — elegant CTA buttons, never raw URLs */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Mã nguồn ${project.title} trên GitHub`}
            className={hasDemo ? outlineCta : solidCta}
          >
            <Github className="h-4 w-4" />
            {hasDemo ? "GitHub" : "Xem trên GitHub"}
            {!hasDemo && (
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            )}
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Mở bản demo ${project.title}`}
              className={solidCta}
            >
              Demo trực tuyến
              <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}

export function Projects() {
  return (
    <section id="du-an" className="bg-paper py-24 lg:py-36">
      <Container className="flex flex-col gap-14">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Tuyển chọn"
            title="Dự án trên GitHub"
            description="Những dự án full-stack và web tiêu biểu — xây dựng với ASP.NET Core, Clean Architecture và giao diện hiện đại, hướng tới hệ thống dễ mở rộng."
            tone="dark"
            className="max-w-xl"
          />
          <a
            href={githubProfile.url}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-medium tracking-tight text-ink transition-colors hover:border-ink/40 hover:bg-ink/[0.04]"
          >
            <Github className="h-4 w-4" />
            Xem tất cả trên GitHub
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col gap-4"
        >
          {projects.map((project) => (
            <motion.div key={project.title} variants={fadeUp}>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
