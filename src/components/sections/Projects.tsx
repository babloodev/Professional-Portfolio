import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/data/projects";
import { ease, spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

const FILTERS = [
  { id: "dev", label: "Built (AI & Full-Stack)" },
  { id: "test", label: "Automated & Tested (QA)" },
] as const;

export function Projects() {
  const [activeTab, setActiveTab] = useState<"dev" | "test">("dev");
  const filteredProjects = projects.filter((project) => project.category === activeTab);

  return (
    <div className="py-4">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Work</span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Featured projects</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Apps and automations I've built, and products I've tested. Personal demos and open-source work are labelled,
            so you can tell them apart from client work. Three have full case studies.
          </p>
        </motion.div>

        <div className="mb-12 flex justify-center">
          <LayoutGroup id="project-filter">
            <div
              role="group"
              aria-label="Filter projects by type"
              className="glass inline-flex rounded-full p-1.5"
            >
              {FILTERS.map((f) => {
                const on = activeTab === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setActiveTab(f.id)}
                    className={cn(
                      "relative rounded-full px-5 py-2.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-primary sm:px-6",
                      on ? "text-white" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {on && (
                      <motion.span
                        layoutId="project-filter-pill"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg"
                        transition={spring}
                        aria-hidden
                      />
                    )}
                    <span className="relative">{f.label}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.18 } }}
                transition={{ duration: 0.45, delay: Math.min(index, 6) * 0.05, ease }}
                layout
              >
                <ProjectCard project={project} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
