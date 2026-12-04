"use client";
import { motion, useReducedMotion } from "framer-motion";

export default function Reveal({ children, className, id, as = "section", ...rest }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M id={id} className={className} {...rest}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </M>
  );
}
