import { motion } from "framer-motion";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { AnimatePresence } from "framer-motion";
import { heroData, heroWords } from "@/data/hero";
import { useRotatingText } from "@/hooks/useRotatingText";
import { PixelPortrait } from "@/components/common/PixelPortrait";

export function Hero() {
  const currentWord = useRotatingText(heroWords, 1800);
  return (
    <section className="flex min-h-screen items-center">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <PixelPortrait />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <p className="mb-4 text-lg text-[var(--accent)]">
            {heroData.greeting}
          </p>

          <h1 className="text-6xl font-bold leading-tight md:text-8xl">
            <>
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentWord}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.35 }}
                  className="block"
                >
                  I {currentWord}
                </motion.span>
              </AnimatePresence>

              <span className="mt-4 block">{heroData.tagline}</span>
            </>
          </h1>

          <p className="mt-8 max-w-2xl text-lg text-[var(--muted)]">
            {heroData.description}
          </p>

          <div className="mt-10 flex gap-4">
            <Button size="lg">View Projects</Button>
            <Button variant="outline" size="lg">
              Resume
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
