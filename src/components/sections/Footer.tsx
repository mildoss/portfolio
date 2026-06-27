import * as React from "react";
import Link from "next/link";
import { SendIcon } from "lucide-react";
import {GithubIcon} from "@/components/icons/GithubIcon";

interface FooterProps {
  dict: {
    footer: {
      rights: string;
    };
  };
}

export function Footer({ dict }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border/40 bg-background/50 backdrop-blur-sm mt-auto">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
        <p>
          © {currentYear} Vladislav Maslo. {dict.footer.rights}
        </p>

        <div className="flex items-center gap-5">
          <Link href="https://github.com/mildoss" target="_blank" className="hover:text-foreground transition-colors">
            <span className="sr-only">GitHub</span>
            <GithubIcon className="h-5 w-5" />
          </Link>
          <Link href="https://t.me/mildos" target="_blank" className="hover:text-foreground transition-colors">
            <span className="sr-only">Telegram</span>
            <SendIcon className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}