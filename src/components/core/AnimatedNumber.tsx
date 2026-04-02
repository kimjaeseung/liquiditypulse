import { useEffect } from 'react'
import { useSpring, useTransform, motion } from 'framer-motion'

interface AnimatedNumberProps {
  value: number
  formatFn?: (v: number) => string
  className?: string
}

export default function AnimatedNumber({ value, formatFn, className }: AnimatedNumberProps) {
  const spring = useSpring(value, { duration: 1200, bounce: 0 })
  const display = useTransform(spring, (v) =>
    formatFn ? formatFn(v) : Math.round(v).toLocaleString()
  )

  useEffect(() => {
    spring.set(value)
  }, [value, spring])

  return <motion.span className={className}>{display}</motion.span>
}
