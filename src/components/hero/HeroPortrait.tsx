import { motion, MotionValue } from "framer-motion";

type HeroPortraitProps = {
  scale: MotionValue<number>;
  x: MotionValue<string>;
  y: MotionValue<string>;
  rotate: MotionValue<number>;
};

export function HeroPortrait({
  scale,
  x,
  y,
  rotate,
}: HeroPortraitProps) {
  return (
    <motion.div
      style={{
  scale,
  x,
  y,
  rotate,
}}
      className="pointer-events-none fixed left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
    >
      <div className="h-72 w-72 overflow-hidden rounded-3xl border border-white/10 shadow-2xl md:h-80 md:w-80">
        <motion.img
  src="/images/bhavya.jpg"
  alt="Bhavya Agrawal"
  className="h-full w-full object-cover"
/>
      </div>
    </motion.div>
  );
}
