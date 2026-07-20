import { motion } from "framer-motion";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="flex min-h-screen items-center">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <p className="mb-4 text-lg text-[var(--accent)]">
            Hi, I'm Bhavya.
          </p>

          <h1 className="text-6xl font-bold leading-tight md:text-8xl">
            Building thoughtful
            <br />
            digital experiences.
          </h1>

          <p className="mt-8 max-w-2xl text-lg text-[var(--muted)]">
            Computer Science student, developer, designer, and problem solver
            passionate about creating products that are both functional and
            beautiful.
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