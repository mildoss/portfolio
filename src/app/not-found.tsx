"use client";

import "./globals.css";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HomeIcon } from "lucide-react";

export default function NotFound() {
  return (
    <html lang="en" className="h-full">
    <body className="h-full bg-background text-foreground antialiased">
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      <h1 className="text-9xl font-extrabold tracking-tight text-primary/10">404</h1>

      <h2 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">
        Page not found
      </h2>

      <p className="mt-4 text-muted-foreground max-w-md mx-auto text-balance">
        The page you are looking for does not exist.
      </p>

      <div className="mt-10">
        <Button asChild size="lg">
          <Link href="/public">
            <HomeIcon className="mr-2 h-4 w-4" />
            Go home
          </Link>
        </Button>
      </div>
    </div>
    </body>
    </html>
  );
}