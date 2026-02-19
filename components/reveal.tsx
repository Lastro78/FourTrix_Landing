"use client";

import { motion, type Variants } from "framer-motion";

const defaultVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.25, 0.4, 0.25, 1] },
  }),
};

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delayIndex?: number;
  variants?: Variants;
  as?: keyof typeof motion;
};

export function Reveal({
  children,
  className,
  delayIndex = 0,
  variants = defaultVariants,
  as = "div",
}: RevealProps) {
  const Component = motion[as] as typeof motion.div;
  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={variants}
      custom={delayIndex}
      className={className}
    >
      {children}
    </Component>
  );
}
