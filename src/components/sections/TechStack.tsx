import * as React from "react";
import { Badge } from "@/components/ui/badge";

interface TechStackProps {
  dict: {
    techStack: {
      title: string;
      frontend: string;
      backend: string;
      tools: string;
    };
  };
}

export function TechStack({ dict }: TechStackProps) {
  const frontendStack = ["React", "Next.js", "TypeScript", "Redux Toolkit", "Redux Toolkit Query", "Tailwind CSS", "Shadcn", "Zustand", "React Hook Form","Zod"];
  const backendStack = ["NestJS", "Fastify", "Express", "Prisma ORM", "PostgreSQL", "Supabase", "Kafka", "WebSockets"];
  const toolsStack = ["OpenAI API", "Stripe", "Cloudinary", "Git", "Docker"];

  return (
    <section className="w-full max-w-5xl mx-auto py-20 px-6" id="tech">
      <h2 className="text-3xl font-extrabold tracking-tight mb-12 text-center md:text-left">
        {dict.techStack.title}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-5">
          <h3 className="text-xl font-semibold text-primary/80 border-b border-border pb-2">
            {dict.techStack.frontend}
          </h3>
          <div className="flex flex-wrap gap-2">
            {frontendStack.map((tech) => (
              <Badge key={tech} variant="secondary" className="px-3 py-1 text-sm">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <h3 className="text-xl font-semibold text-primary/80 border-b border-border pb-2">
            {dict.techStack.backend}
          </h3>
          <div className="flex flex-wrap gap-2">
            {backendStack.map((tech) => (
              <Badge key={tech} variant="secondary" className="px-3 py-1 text-sm">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <h3 className="text-xl font-semibold text-primary/80 border-b border-border pb-2">
            {dict.techStack.tools}
          </h3>
          <div className="flex flex-wrap gap-2">
            {toolsStack.map((tech) => (
              <Badge key={tech} variant="secondary" className="px-3 py-1 text-sm">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}