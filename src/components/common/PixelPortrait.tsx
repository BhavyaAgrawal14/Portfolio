import { motion } from "framer-motion";

export function PixelPortrait() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="relative flex h-80 w-80 items-center justify-center overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]"
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "12px 12px",
        }}
      />

      <span className="text-center text-sm tracking-[0.3em] text-[var(--muted)]">
        PIXEL
        <br />
        PORTRAIT
      </span>
    </motion.div>
  );
}