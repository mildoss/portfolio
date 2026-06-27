"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  const toggleLanguage = () => {
    if (!pathname) return;

    const segments = pathname.split("/");
    segments[1] = segments[1] === "ru" ? "en" : "ru";

    router.push(segments.join("/"));
  };

  const currentLang = pathname?.startsWith("/ru") ? "RU" : "EN";

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="font-semibold w-12"
    >
      {currentLang}
    </Button>
  );
}