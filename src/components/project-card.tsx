import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

// "#" or empty means "no public link"; showing it would open this page again in a new tab.
const isRealLink = (url?: string) => !!url && url !== "#";

export function ProjectCard({ project }: ProjectCardProps) {
  const hasGithub = isRealLink(project.links.github);
  const hasDemo = isRealLink(project.links.demo);
  const githubIsRepo =
    hasGithub && /github\.com\/[^/]+\/[^/]+/.test(project.links.github);

  return (
    <Card className="flex flex-col h-full bg-card/50 backdrop-blur-sm border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-xl group">
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="p-2 bg-primary/10 rounded-lg text-primary group-hover:scale-110 transition-transform duration-300">
            {project.icon}
          </div>
          <div className="flex gap-2">
            {hasGithub && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  githubIsRepo
                    ? `${project.title} source code on GitHub`
                    : "GitHub profile"
                }
                title={githubIsRepo ? "Source code" : "GitHub profile"}
                className="p-2 hover:bg-secondary rounded-full transition-colors text-muted-foreground hover:text-primary"
              >
                <Github className="w-5 h-5" />
              </a>
            )}
            {hasDemo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title}`}
                title="Open live site or demo"
                className="p-2 hover:bg-secondary rounded-full transition-colors text-muted-foreground hover:text-primary"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>

        {project.label && (
          <Badge
            variant="outline"
            className="w-fit mb-2 border-amber-500/40 text-amber-600 dark:text-amber-400"
          >
            {project.label}
          </Badge>
        )}

        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>

        <p className="text-muted-foreground mb-4 text-sm flex-grow">
          {project.description}
        </p>

        {project.note && (
          <p className="text-xs text-muted-foreground/90 italic mb-4">
            {project.note}
          </p>
        )}

        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-secondary/50 hover:bg-secondary"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}
