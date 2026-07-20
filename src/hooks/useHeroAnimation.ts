import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";

export function useHeroAnimation() {
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const pixelation = useTransform(scrollYProgress, [0, 1], [24, 0]);

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-32%"]);

  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  const aboutOpacity = useTransform(scrollYProgress, [0.35, 0.7], [0, 1]);

  return {
    heroRef,
    scrollYProgress,
    pixelation,
    scale,
    x,
    opacity,
    aboutOpacity,
  };
}