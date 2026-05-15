import { motion } from 'framer-motion'
import { useMousePosition } from '../hooks/useMousePosition'

export default function MouseGlow() {
  const { x, y } = useMousePosition()

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-30 hidden md:block"
      style={{ mixBlendMode: 'normal' }}
    >
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 600,
          height: 600,
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.06) 0%, transparent 70%)',
          left: x - 300,
          top: y - 300,
        }}
        animate={{ left: x - 300, top: y - 300 }}
        transition={{ type: 'spring', damping: 30, stiffness: 200, mass: 0.5 }}
      />
    </motion.div>
  )
}
