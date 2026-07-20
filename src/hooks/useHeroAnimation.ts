import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";

export function useHeroAnimation() {
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Portrait
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.68]);
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-42%"]);
  const y = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    ["0%", "-4%", "18%"]
  );
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -3]);

  // Hero Content
  const heroOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.35], ["0%", "-18%"]);

  // Background Typography
  const backgroundOpacity = useTransform(
    scrollYProgress,
    [0, 0.3],
    [0.08, 0]
  );

  // Navbar
  const navbarOpacity = useTransform(
    scrollYProgress,
    [0.12, 0.24],
    [0, 1]
  );
  const navbarY = useTransform(scrollYProgress, [0.12, 0.24], [-16, 0]);

  // About Section
  const aboutOpacity = useTransform(
    scrollYProgress,
    [0.45, 0.75],
    [0, 1]
  );
  const aboutY = useTransform(scrollYProgress, [0.45, 0.75], [40, 0]);

  return {
    heroRef,
    scrollYProgress,

    scale,
    x,
    y,
    rotate,

    heroOpacity,
    heroY,

    backgroundOpacity,

    navbarOpacity,
    navbarY,

    aboutOpacity,
    aboutY,
  };
}