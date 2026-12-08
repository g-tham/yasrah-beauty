// Keep editorial content visible even when visitors scroll quickly or reduce motion.
export default function Reveal({ children, className = '' }) {
  return <div className={className}>{children}</div>
}
