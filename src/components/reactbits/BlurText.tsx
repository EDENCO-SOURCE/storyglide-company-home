// Adapted from React Bits "BlurText": words resolve from a blur as they scroll into view.
import { motion, useReducedMotion } from "motion/react";
import type { ElementType } from "react";

export function BlurText({ text, as = "h2", className, delay = 0.06 }: { text: string; as?: ElementType; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  const Tag = as;
  return (
    <Tag className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block will-change-[filter,transform]"
          initial={reduce ? false : { filter: "blur(12px)", opacity: 0, y: 24 }}
          whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7, delay: i * delay, ease: [0.22, 1, 0.36, 1] }}
        >
          {w}
          {"\u00A0"}
        </motion.span>
      ))}
    </Tag>
  );
}
