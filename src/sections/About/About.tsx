import { Container } from "@/components/layout/Container";

export function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center py-32"
    >
      <Container>
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div className="hidden lg:block" />

          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-white/50">
              About
            </p>

            <h2 className="text-5xl font-bold tracking-tight">
              Who is Bhavya?
            </h2>

            <p className="mt-8 max-w-xl text-lg leading-8 text-white/70">
              I'm a Computer Science student who enjoys building products that
              blend thoughtful design with solid engineering. I love turning
              ideas into polished experiences through code, UI/UX, and
              continuous learning.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}