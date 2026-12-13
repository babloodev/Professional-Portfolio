import { GraduationCap, Award, Circle, ExternalLink } from 'lucide-react';
import { GradientCard } from '@/components/ui/gradient-card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function Education() {
  return (
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-12 flex items-center gap-2">
        <GraduationCap className="w-6 h-6" />
        EDUCATION & CERTIFICATIONS
      </h2>
      <div className="relative">
        {/* Timeline line - visible only on desktop */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-primary/50 to-primary/20 hidden md:block"></div>
        
        <div className="space-y-6 md:space-y-12">
          {/* Education Card */}
          <div className={cn(
            "relative",
            "md:pl-24", // Padding only on desktop
            "flex flex-col",
            "before:absolute before:left-[50%] before:-translate-x-[50%] before:top-full before:h-4 before:w-0.5 before:bg-gradient-to-b before:from-primary/50 before:to-transparent", // Mobile connector
            "before:md:hidden" // Hide connector on desktop
          )}>
            <div className="absolute left-6 w-4 h-4 rounded-full bg-primary border-4 border-background hidden md:block"></div>
            <GradientCard className="transform transition-all duration-300 hover:scale-[1.02]">
              <div className="flex flex-col md:flex-row justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold">B.Tech in Computer Science</h3>
                  <p className="text-primary">IK Gujral Punjab Technical University</p>
                </div>
                <Badge className="mt-2 md:mt-0 bg-gradient-to-r from-primary/80 to-primary">2015 - 2019</Badge>
              </div>
              <div className="mt-4">
                <h4 className="font-medium mb-2">Achievements</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Circle className="w-2 h-2 fill-current flex-shrink-0" />
                    <p>Second Position, Web Development — College Tech Fest "PRAYOG", 2017</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Circle className="w-2 h-2 fill-current flex-shrink-0" />
                    <p>Aggregate: 69%</p>
                  </div>
                </div>
              </div>
            </GradientCard>
          </div>

          {/* Certifications Card */}
          <div className={cn(
            "relative",
            "md:pl-24",
            "flex flex-col"
          )}>
            <div className="absolute left-6 w-4 h-4 rounded-full bg-primary/50 border-4 border-background hidden md:block"></div>
            <GradientCard className="transform transition-all duration-300 hover:scale-[1.02]">
              <h3 className="text-xl font-semibold mb-4">Professional Certifications</h3>
              <div className="space-y-4">
                {([
                  {
                    title: "Project: Generative AI Applications with RAG and LangChain",
                    org: "IBM, offered through Coursera",
                    year: "Apr 2026",
                    detail: "Grade 96% · Credential ID 1UGV8SNU38BE",
                    url: "https://coursera.org/share/f14e66578c5da2b59f99e5d92de44167"
                  },
                  {
                    title: "GenAI / ML Engineer",
                    org: "Coursera",
                    year: ""
                  },
                  {
                    title: "Prompt Engineering",
                    org: "Coursera",
                    year: ""
                  },
                  {
                    title: "Full-Stack MERN Developer",
                    org: "Coursera",
                    year: ""
                  },
                  {
                    title: "Figma & Playwright (JS/TS)",
                    org: "Udemy",
                    year: ""
                  },
                  {
                    title: "Python & Node.js",
                    org: "Naresh i Technologies",
                    year: ""
                  }
                ] as { title: string; org: string; year: string; detail?: string; url?: string }[]).map((cert, index) => (
                  <div key={index} className="flex items-start gap-3 group p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <Award className="w-5 h-5 text-primary mt-1 group-hover:scale-110 transition-transform flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="font-medium">{cert.title}</p>
                      <p className="text-sm text-muted-foreground">{cert.org}{cert.year ? ` - ${cert.year}` : ""}</p>
                      {cert.detail && <p className="text-sm text-muted-foreground">{cert.detail}</p>}
                      {cert.url && (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
                        >
                          View certificate
                          <span className="sr-only">: {cert.title} (opens Coursera in a new tab)</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </GradientCard>
          </div>
        </div>
      </div>
    </div>
  );
}