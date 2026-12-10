import { motion } from "framer-motion";

export const MaskLines = ({ lines, className = "", delay = 0, testid }) => (
  <span className={className} data-testid={testid}>
    {lines.map((l, i) => (
      <span key={i} className="block overflow-hidden pb-[0.08em]">
        <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }}
          transition={{ duration: 1.1, delay: delay + i * 0.12, ease: [0.19, 1, 0.22, 1] }}>
          {l}
        </motion.span>
      </span>
    ))}
  </span>
);

export const Rise = ({ children, className = "", delay = 0, ...rest }) => (
  <motion.div className={className} initial={{ opacity: 0.001, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.9, delay, ease: [0.19, 1, 0.22, 1] }} {...rest}>
    {children}
  </motion.div>
);

export const SectionHead = ({ left, right }) => (
  <div className="flex items-baseline justify-between border-b hair pb-5">
    <h2 className="label">{left}</h2>
    <span className="label">{right}</span>
  </div>
);
