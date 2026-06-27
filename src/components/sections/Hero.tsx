import * as React from "react";
import { Button } from "@/components/ui/button";
import { SendIcon } from "lucide-react";
import Link from "next/link";
import { GithubIcon } from "@/components/icons/GithubIcon";

interface HeroProps {
  dict: {
    hero: {
      greeting: string;
      role: string;
      description: string;
      projectsBtn: string;
      contactBtn: string;
    };
  };
}

export function Hero({ dict }: HeroProps) {
  return (
    <section className="flex flex-col items-center justify-center py-24 text-center px-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-in-out">
      <div className="space-y-6 max-w-3xl">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-balance">
          {dict.hero.greeting}
          <span className="block text-primary mt-2">{dict.hero.role}</span>
        </h1>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
          {dict.hero.description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Button asChild size="lg" className="font-semibold">
            <a href="#projects">{dict.hero.projectsBtn}</a>
          </Button>

          <Button asChild variant="outline" size="lg" className="font-semibold">
            <Link href="https://t.me/mildos" target="_blank" rel="noreferrer">
              <SendIcon className="mr-2 h-4 w-4" />
              {dict.hero.contactBtn}
            </Link>
          </Button>

          <Button asChild variant="ghost" size="icon" className="ml-2 rounded-full">
            <Link href="https://github.com/mildoss" target="_blank" rel="noreferrer">
              <GithubIcon className="h-6 w-6" />
              <span className="sr-only">GitHub</span>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}