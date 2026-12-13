import { Code as Code2, Brain, TestTube, Database, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Source: resume v2 "Core Technical Skills" (Dec 2026). Add a skill here only if the resume lists it.
const skillCategories = [
  {
    title: "Generative AI & LLM Engineering",
    icon: <Brain className="w-5 h-5" />,
    skills: [
      "LLM Application Development",
      "RAG",
      "LangChain",
      "LlamaIndex",
      "AI Agents & Multi-Agent Workflows",
      "Prompt Engineering",
      "Tool / Function Calling",
      "Structured Outputs",
      "Embeddings & Vector Search",
      "LLM Evaluation",
      "Hallucination Detection",
      "n8n Automation",
    ],
  },
  {
    title: "Models, Vector Stores & Data",
    icon: <Database className="w-5 h-5" />,
    skills: [
      "OpenAI",
      "Anthropic Claude",
      "Google Gemini",
      "Mistral",
      "Hugging Face",
      "FAISS / Pinecone / Chroma / pgvector",
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Supabase",
      "Pandas / NumPy",
    ],
  },
  {
    title: "Full-Stack & Backend",
    icon: <Code2 className="w-5 h-5" />,
    skills: [
      "Python",
      "FastAPI",
      "Django",
      "TypeScript / JavaScript",
      "Node.js / Express",
      "React / Next.js",
      "REST APIs",
      "JWT Auth & Role-Based Access",
      "Tailwind CSS",
    ],
  },
  {
    title: "QA Automation & AI Quality",
    icon: <TestTube className="w-5 h-5" />,
    skills: [
      "Playwright",
      "Selenium",
      "Pytest",
      "Appium",
      "BDD (Behave / Cucumber)",
      "API Testing (Postman / SoapUI)",
      "JMeter",
      "Regression & Integration Testing",
      "Cross-Browser Testing",
      "LLM Testing & Prompt Regression",
      "JSON / Schema Validation",
    ],
  },
  {
    title: "Cloud, DevOps & Tools",
    icon: <Wrench className="w-5 h-5" />,
    skills: [
      "AWS (EC2)",
      "GCP",
      "Docker",
      "Kubernetes",
      "Git / GitHub",
      "GitHub Actions / Jenkins / CI/CD",
      "Jira / Agile",
      "Cursor AI / Windsurf / Google Antigravity",
    ],
  },
];

const SkillCard = motion(Card);
const SkillBadge = motion(Badge);

export function Skills() {
  return (
    <div className="container mx-auto px-4">
      <div className="mb-8">
        <h2 className="text-3xl font-bold flex items-center gap-2">
          <Code2 className="w-6 h-6" />
          Technical Skills & Expertise
        </h2>
        <p className="text-muted-foreground mt-2 max-w-3xl">
          The tools I use across AI engineering, full-stack development and QA
          automation, as listed on my resume.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, categoryIndex) => (
          <SkillCard
            key={category.title}
            className={cn(
              "p-6 relative overflow-hidden",
              "before:absolute before:inset-0 before:bg-[length:400%_400%] before:bg-gradient-to-r before:from-[#FF6B6B]/5 before:via-[#4ECDC4]/5 before:to-[#45B7D1]/5 before:opacity-0 before:transition-all before:duration-300 before:animate-gradient hover:before:opacity-100",
              "after:absolute after:inset-0 after:rounded-lg after:shadow-lg after:transition-all after:duration-300 hover:after:shadow-xl",
              "animate-fade-in opacity-0",
              `[animation-delay:${categoryIndex * 150}ms]`
            )}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{
              y: -5,
              transition: {
                duration: 0.3,
                ease: "easeInOut",
              },
            }}
          >
            <motion.div
              className="flex items-center gap-2 mb-4"
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                className="p-2 rounded-lg bg-primary/10"
                whileHover={{
                  rotate: [0, -10, 10, -5, 5, 0],
                  transition: {
                    duration: 0.5,
                    ease: "easeInOut",
                  },
                }}
              >
                {category.icon}
              </motion.div>
              <h3 className="text-xl font-semibold">{category.title}</h3>
            </motion.div>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, skillIndex) => (
                <SkillBadge
                  key={skill}
                  variant="outline"
                  className={cn(
                    "animate-fade-in opacity-0 cursor-default relative overflow-hidden",
                    "before:absolute before:inset-0 before:bg-gradient-to-r before:from-[#FF6B6B]/10 before:via-[#4ECDC4]/10 before:to-[#45B7D1]/10 before:opacity-0 before:transition-all before:duration-300 hover:before:opacity-100",
                    `[animation-delay:${
                      categoryIndex * 150 + skillIndex * 50
                    }ms]`
                  )}
                  initial={false}
                  whileHover={{
                    scale: 1.05,
                    rotate: 2,
                    transition: {
                      duration: 0.3,
                      ease: "easeInOut",
                    },
                  }}
                >
                  {skill}
                </SkillBadge>
              ))}
            </div>
          </SkillCard>
        ))}
      </div>
    </div>
  );
}
