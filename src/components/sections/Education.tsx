import * as React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { GraduationCapIcon, AwardIcon, ExternalLinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface EducationProps {
  dict: {
    education: {
      title: string;
      university: string;
      degree: string;
      duration: string;
      status: string;
      certTitle: string;
      certName: string;
      certDesc: string;
      viewCert: string;
    };
  };
}

export function Education({ dict }: EducationProps) {
  return (
    <section className="w-full max-w-5xl mx-auto py-20 px-6" id="education">
      <h2 className="text-3xl font-extrabold tracking-tight mb-12 text-center md:text-left">
        {dict.education.title}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-card/50 backdrop-blur-sm border-border">
          <CardHeader className="flex flex-row items-start gap-4 pb-2">
            <div className="p-2 bg-primary/10 rounded-lg mt-1">
              <GraduationCapIcon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-xl leading-tight">{dict.education.university}</CardTitle>
              <CardDescription className="text-sm mt-2">{dict.education.duration}</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="ml-14">
            <p className="font-medium">{dict.education.degree}</p>
            <p className="text-muted-foreground text-sm mt-1">{dict.education.status}</p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur-sm border-border flex flex-col">
          <CardHeader className="flex flex-row items-start gap-4 pb-2">
            <div className="p-2 bg-primary/10 rounded-lg mt-1">
              <AwardIcon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-xl leading-tight">{dict.education.certTitle}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="ml-14 flex-1 flex flex-col">
            <p className="font-medium">{dict.education.certName}</p>
            <p className="text-muted-foreground text-sm mt-1 mb-3">{dict.education.certDesc}</p>
            <div className="mt-auto">
              <Button asChild variant="link" className="p-0 h-auto text-primary">
                <Link href="https://learn.nvidia.com/certificates?id=f1WKi9a9SGuB5_l9pb8orw" target="_blank">
                  {dict.education.viewCert}
                  <ExternalLinkIcon className="ml-1.5 h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}