import * as React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLinkIcon } from "lucide-react";
import Link from "next/link";
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { GithubIcon } from "@/components/icons/GithubIcon";

interface ProjectsProps {
  dict: {
    projects: {
      title: string;
      viewCode: string;
      viewDemo: string;
      readMore: string;
      aboutProject: string;
      keyFeatures: string;
      techStackTitle: string;
      list: {
        title: string;
        description: string;
        fullDescription: string;
        features: string[];
        stack: string[];
        githubLink: string;
        demoLink: string;
      }[];
    };
  };
}

export function Projects({ dict }: ProjectsProps) {
  return (
    <section className="w-full max-w-5xl mx-auto py-20 px-6 scroll-mt-20" id="projects">
      <h2 className="text-3xl font-extrabold tracking-tight mb-12 text-center md:text-left">
        {dict.projects.title}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dict.projects.list.map((project, index) => (
          <Card key={index} className="flex flex-col h-full bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-colors">
            <CardHeader>
              <CardTitle className="text-xl">{project.title}</CardTitle>
              <CardDescription className="text-sm mt-2 line-clamp-2">
                {project.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="flex flex-wrap gap-2 mb-4">
                {project.stack.slice(0, 3).map((tech) => (
                  <Badge key={tech} variant="outline" className="bg-background/50 text-xs">
                    {tech}
                  </Badge>
                ))}
                {project.stack.length > 3 && (
                  <Badge variant="outline" className="bg-background/50 text-xs">
                    +{project.stack.length - 3}
                  </Badge>
                )}
              </div>

              <div className="mt-auto">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="secondary" className="w-full text-xs h-8">
                      {dict.projects.readMore}
                    </Button>
                  </SheetTrigger>
                  <SheetContent className="w-full sm:max-w-md overflow-y-auto border-border">
                    <SheetHeader className="mb-6 text-left">
                      <SheetTitle className="text-2xl">{project.title}</SheetTitle>
                      <SheetDescription className="text-base mt-2">
                        {project.description}
                      </SheetDescription>
                    </SheetHeader>

                    <div className="space-y-8">
                      <div>
                        <h4 className="font-semibold mb-3 text-foreground border-b border-border pb-2">{dict.projects.aboutProject}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {project.fullDescription}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3 text-foreground border-b border-border pb-2">{dict.projects.keyFeatures}</h4>
                        <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-2.5 marker:text-primary/70">
                          {project.features.map((feature, i) => (
                            <li key={i} className="pl-1 leading-relaxed">{feature}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3 text-foreground border-b border-border pb-2">{dict.projects.techStackTitle}</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <Badge key={tech} variant="default" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-3 pt-4 border-t border-border">
                        <Button asChild variant="default" className="flex-1">
                          <Link href={project.githubLink} target="_blank">
                            <GithubIcon className="mr-2 h-4 w-4 shrink-0" />
                            {dict.projects.viewCode}
                          </Link>
                        </Button>
                        {project.demoLink && (
                          <Button asChild variant="outline" className="flex-1">
                            <Link href={project.demoLink} target="_blank">
                              <ExternalLinkIcon className="mr-2 h-4 w-4 shrink-0" />
                              {dict.projects.viewDemo}
                            </Link>
                          </Button>
                        )}
                      </div>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </CardContent>

            <CardFooter className="flex w-full gap-3 pt-4 border-t border-border/50 bg-muted/20">
              <Button asChild variant="ghost" size="sm" className="flex-1 overflow-hidden hover:bg-background/50">
                <Link href={project.githubLink} target="_blank">
                  <GithubIcon className="mr-2 h-4 w-4 shrink-0" />
                  <span className="truncate">{dict.projects.viewCode}</span>
                </Link>
              </Button>
              {project.demoLink && (
                <Button asChild variant="ghost" size="sm" className="flex-1 overflow-hidden hover:bg-background/50">
                  <Link href={project.demoLink} target="_blank">
                    <ExternalLinkIcon className="mr-2 h-4 w-4 shrink-0" />
                    <span className="truncate">{dict.projects.viewDemo}</span>
                  </Link>
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}