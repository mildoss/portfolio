import { getDictionary } from "@/lib/dictionary";
import { Hero } from "@/components/sections/Hero";
import { TechStack } from "@/components/sections/TechStack";
import { Projects } from "@/components/sections/Projects";
import { Education } from "@/components/sections/Education";
import { Footer } from "@/components/sections/Footer";
import { FadeIn } from "@/components/FadeIn";

export default async function Home({
  params,
  }: {
  params: Promise<{ lang: "en" | "ru" }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      <FadeIn delay={0.1}>
        <Hero dict={dict} />
      </FadeIn>

      <FadeIn delay={0.2}>
        <TechStack dict={dict} />
      </FadeIn>

      <FadeIn delay={0.2}>
        <Projects dict={dict} />
      </FadeIn>

      <FadeIn delay={0.2}>
        <Education dict={dict} />
      </FadeIn>

      <Footer dict={dict} />
    </div>
  );
}