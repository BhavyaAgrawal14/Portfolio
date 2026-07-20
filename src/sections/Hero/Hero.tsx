import { Container } from "@/components/layout/Container";
import { BackgroundWords } from "@/components/hero/BackgroundWords";
import { HeroText } from "@/components/hero/HeroText";
import { ScrollIndicator } from "@/components/hero/ScrollIndicator";
import { motion, MotionValue } from "framer-motion";
import type { RefObject } from "react";

type HeroProps = {
  heroRef: RefObject<HTMLElement | null>;
  heroOpacity: MotionValue<number>;
  heroY: MotionValue<string>;
  backgroundOpacity: MotionValue<number>;
};

export function Hero({
  heroRef,
  heroOpacity,
  heroY,
  backgroundOpacity,
}: HeroProps) {

  return (
    <section
      ref={heroRef}
      className="relative flex h-screen items-center justify-center overflow-hidden"
    >
      <motion.div style={{ opacity: backgroundOpacity }}>
  <BackgroundWords />
</motion.div>
      <Container>
     <motion.div
  style={{
    opacity: heroOpacity,
    y: heroY,
  }}
  className="relative z-10 flex h-screen flex-col items-center justify-center"
>
  <HeroText />
</motion.div>

        <ScrollIndicator />
      </Container>
    </section>
  );
}
