import { motion, MotionValue } from "framer-motion";

type HeroPortraitProps = {
  scale: MotionValue<number>;
  x: MotionValue<string>;
};

export function HeroPortrait({
  scale,
  x,
}: HeroPortraitProps) {
  return (
    <motion.div
      style={{ scale, x }}
      className="pointer-events-none fixed left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
    >
      <div className="h-52 w-52 overflow-hidden rounded-3xl border border-white/10 shadow-2xl md:h-56 md:w-56">
        <img
          src="/images/bhavya.jpg"
          alt="Bhavya Agrawal"
          className="h-full w-full object-cover"
        />
      </div>
    </motion.div>
  );
}