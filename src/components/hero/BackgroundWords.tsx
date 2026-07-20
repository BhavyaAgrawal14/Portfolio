import { motion } from "framer-motion";

const words = [
  { text: "BUILD", top: "8%", left: "8%" },
  { text: "DESIGN", top: "22%", right: "10%" },
  { text: "CREATE", top: "45%", left: "5%" },
  { text: "SOLVE", top: "60%", right: "8%" },
  { text: "LEARN", top: "80%", left: "28%" },
];

export function BackgroundWords() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {words.map((word, index) => (
        <motion.h2
          key={word.text}
          initial={{ opacity: 0, y: 30 }}
          animate={{
            opacity: 0.035,
            y: [0, -8, 0],
          }}
          transition={{
            opacity: {
              duration: 1,
              delay: index * 0.15,
            },
            y: {
              duration: 6 + index,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="absolute select-none font-black uppercase tracking-tight text-white"
          style={{
            fontSize: "clamp(4rem, 10vw, 9rem)",
            ...("left" in word ? { left: word.left } : {}),
            ...("right" in word ? { right: word.right } : {}),
            top: word.top,
          }}
        >
          {word.text}
        </motion.h2>
      ))}
    </div>
  );
}