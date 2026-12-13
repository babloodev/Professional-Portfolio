import { motion, type HTMLMotionProps } from "framer-motion";
import type { Variants } from "framer-motion";
import { ease, fadeUp, stagger, viewportOnce } from "@/lib/motion";

const delayed = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, delay, ease } },
});

type RevealProps = HTMLMotionProps<"div"> & {
  /** Stagger direct <RevealItem> children instead of fading the block as one. */
  group?: boolean;
  delay?: number;
};

/** Scroll-triggered entrance. Reduced motion is handled globally by <MotionConfig reducedMotion="user">. */
export function Reveal({ group, delay = 0, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={group ? stagger(0.08, delay) : delayed(delay)}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, ...rest }: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={fadeUp} {...rest}>
      {children}
    </motion.div>
  );
}
