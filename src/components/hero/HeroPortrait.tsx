import { motion, MotionValue } from "framer-motion";
import { PixelatedImage } from "./PixelatedImage";

type HeroPortraitProps = {
  scale: MotionValue<number>;
  x: MotionValue<string>;
  pixelation: MotionValue<number>;
};

export function HeroPortrait({ scale, x, pixelation }: HeroPortraitProps) {
  return (
    <motion.div
      style={{ scale, x }}
      className="pointer-events-none fixed left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
    >
      <div className="h-72 w-72 md:h-80 md:w-80 overflow-hidden rounded-3xl border border-white/10 shadow-2xl md:h-56 md:w-56">
        <PixelatedImage
  src="/images/bhavya.jpg"
  alt="Bhavya Agrawal"
  pixelation={pixelation}
/>
      </div>
    </motion.div>
  );
}
