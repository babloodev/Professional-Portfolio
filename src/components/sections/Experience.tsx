import { motion } from "framer-motion";
import { Briefcase, Circle } from "lucide-react";
import { ease } from "@/lib/motion";
import { GradientCard } from "@/components/ui/gradient-card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function Experience() {
  // Source: resume v2 (Dec 2026), which Babloo confirmed as the reference on 2026-12-13.
  // Only results the resume states are shown. Babloo asked on 2026-12-13 for the current
  // employer to be named exactly "DigiHelp IT Services".
  const experiences = [
    {
      title: "GenAI Engineer · Full-Stack Developer · QA Automation",
      company: "DigiHelp IT Services · Remote, India",
      period: "Jul 2022 - Present",
      description:
        "Build LLM-powered applications, RAG knowledge assistants and support chatbots, backend APIs and admin dashboards, and keep them reliable with UI/API test automation and AI-output testing.",
      skills: ["RAG", "LLM APIs", "FastAPI", "Node.js", "React / Next.js", "n8n", "Playwright", "Pytest"],
      achievements: [
        "Retrieval workflows: ingestion, embeddings, vector search and grounded answers",
        "OpenAI, Claude and Gemini integrations with memory, structured outputs and tool calling",
        "AI response testing: edge cases, output validation, groundedness and hallucination checks",
        "Automated UI/API regression coverage with Playwright, Selenium, Pytest and BDD",
      ],
    },
    {
      title: "Full-Stack Developer (MERN) · QA Automation",
      company: "Intelligaia Pvt. Ltd. · Remote, India",
      period: "Sep 2019 - Jul 2022",
      description:
        "Built and maintained React/Node.js web applications and REST APIs, and tested POS and eCommerce products across web, desktop and mobile.",
      skills: ["React", "Node.js", "Express", "MongoDB", "AWS", "Selenium", "Appium", "JMeter"],
      achievements: [
        "REST APIs with authentication, validation and third-party integrations",
        "Automated eCommerce flows: registration, search, cart, checkout and payment",
        "API testing (Postman, SoapUI), database checks and JMeter load tests",
        "Test runs wired into CI/CD with Git, GitHub and Jenkins",
      ],
    },
  ];

  return (
    <div className="container mx-auto px-4">
      <div className="mb-12 max-w-3xl">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">Experience</span>
        <h2 className="mt-2 flex items-center gap-2 text-3xl font-bold md:text-4xl">
          <Briefcase className="h-7 w-7" aria-hidden />
          Professional experience
        </h2>
      </div>
      <div className="relative">
        {/* Timeline line - visible only on desktop */}
        <motion.div
          aria-hidden
          className="absolute left-8 top-0 bottom-0 hidden w-0.5 origin-top bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500/40 md:block"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, ease }}
        />

        <div className="space-y-6 md:space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.period}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: index * 0.12, ease }}
              className={cn(
                "relative",
                "md:pl-24",
                "flex flex-col",
                index !== experiences.length - 1 &&
                  "before:absolute before:left-[50%] before:-translate-x-[50%] before:top-full before:h-4 before:w-0.5 before:bg-gradient-to-b before:from-primary/50 before:to-transparent before:md:hidden"
              )}
            >
              <div aria-hidden className="absolute left-6 top-7 hidden h-4 w-4 rounded-full border-4 border-background bg-cyan-500 shadow-[0_0_0_4px_rgba(34,211,238,0.18)] md:block" />
              <GradientCard className="transition-shadow duration-300 hover:shadow-xl">
                <div className="flex flex-col md:flex-row justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold">{exp.title}</h3>
                    <p className="text-primary">{exp.company}</p>
                  </div>
                  <Badge className="mt-2 md:mt-0 bg-gradient-to-r from-cyan-400 to-blue-600 text-white border-0">
                    {exp.period}
                  </Badge>
                </div>
                <p className="text-muted-foreground mb-4">{exp.description}</p>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="bg-cyan-500/10 text-cyan-500 hover:bg-cyan-500/20 transition-colors border-cyan-500/20"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium">Highlights</h4>
                    {exp.achievements.map((achievement, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <Circle className="w-2 h-2 fill-current flex-shrink-0" />
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </GradientCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
