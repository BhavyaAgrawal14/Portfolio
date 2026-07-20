import { Container } from "@/components/layout/Container";
import { BackgroundWords } from "@/components/hero/BackgroundWords";
import { HeroText } from "@/components/hero/HeroText";
import { ScrollIndicator } from "@/components/hero/ScrollIndicator";
import type { RefObject } from "react";

type HeroProps = {
  heroRef: RefObject<HTMLElement | null>;
};

export function Hero({ heroRef }: HeroProps) {

  return (
    <section
      ref={heroRef}
      className="relative flex h-screen items-center justify-center overflow-hidden"
    >
      <BackgroundWords />
      <Container>
        <div className="relative z-10 flex h-screen flex-col items-center justify-center">
          <HeroText />
        </div>

        <ScrollIndicator />
      </Container>
    </section>
  );
}
