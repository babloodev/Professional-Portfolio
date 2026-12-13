import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Project } from "@/data/projects";
import { SpotlightCard } from "@/components/ui/spotlight-card";

interface ProjectCardProps {
  project: Project;
  index: number;
}

// "#" or empty means "no public link"; showing it would open this page again in a new tab.
const isRealLink = (url?: string) => !!url && url !== "#";

export function ProjectCard({ project }: ProjectCardProps) {
  const hasGithub = isRealLink(project.links.github);
  const hasDemo = isRealLink(project.links.demo);
  const githubIsRepo = hasGithub && /github\.com\/[^/]+\/[^/]+/.test(project.links.github);

  return (
    <SpotlightCard className="group flex h-full flex-col">
      <div className="flex h-full flex-col p-6">
        <div className="mb-4 flex items-start justify-between">
          <div className="rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 p-2.5 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
            {project.icon}
          </div>
          <div className="flex gap-1">
            {hasGithub && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={githubIsRepo ? `${project.title} source code on GitHub` : "GitHub profile"}
                title={githubIsRepo ? "Source code" : "GitHub profile"}
                className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-primary"
              >
                <Github className="h-5 w-5" />
              </a>
            )}
            {hasDemo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title}`}
                title="Open live site or demo"
                className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-primary"
              >
                <ExternalLink className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>

        {project.label && (
          <Badge variant="outline" className="mb-2 w-fit border-amber-500/40 text-amber-700 dark:text-amber-400">
            {project.label}
          </Badge>
        )}

        <h3 className="mb-2 text-xl font-bold transition-colors group-hover:text-primary">{project.title}</h3>

        <p className="mb-4 flex-grow text-sm text-muted-foreground">{project.description}</p>

        {project.note && <p className="mb-4 text-xs italic text-muted-foreground/90">{project.note}</p>}

        <div className="mt-auto flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="bg-secondary/60 transition-colors hover:bg-cyan-500/15 hover:text-foreground">
              {tag}
            </Badge>
          ))}
        </div>

        {project.caseStudy && (
          <a
            href={`/projects/${project.caseStudy}/`}
            className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-lg text-sm font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-primary"
          >
            Read the case study
            <span className="sr-only">: {project.title}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        )}
      </div>
    </SpotlightCard>
  );
}
