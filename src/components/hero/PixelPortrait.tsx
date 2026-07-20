import { motion, MotionValue } from "framer-motion";

type PixelPortraitProps = {
  scale: MotionValue<number>;
  x: MotionValue<string>;
};

export function PixelPortrait({
  scale,
  x,
}: PixelPortraitProps) {
  return (
    <motion.div
      style={{
        scale,
        x,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 0.8,
      }}
      className="relative z-10 flex h-52 w-52 items-center justify-center overflow-hidden rounded-3xl border border-white/10 shadow-2xl md:h-56 md:w-56"
    >
      <img
        src="/images/bhavya.jpg"
        alt="Bhavya Agrawal"
        className="h-full w-full object-cover"
      />
    </motion.div>
  );
}