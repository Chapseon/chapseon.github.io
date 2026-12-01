import BlurFade from "@/components/magicui/blur-fade";
import { QuestHero } from "@/components/quest-hero";
import ContactSection from "@/components/section/contact-section";
import GamesSection from "@/components/section/games-section";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <section
        id="hero"
        className="relative -mt-12 sm:-mt-24 ml-[calc(50%-50vw)] w-screen min-h-[100svh] flex items-center overflow-hidden bg-[#261f2d] bg-[radial-gradient(ellipse_80%_80%_at_30%_30%,#463749,#261f2d_75%)] pb-16"
      >
        <QuestHero />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-background" />
      </section>
      <section id="games">
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <GamesSection />
        </BlurFade>
      </section>
      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <ContactSection />
        </BlurFade>
      </section>
    </main>
  );
}
