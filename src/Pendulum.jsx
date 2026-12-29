import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function Pendulum() {
  const [sway, setSway] = useState(0)
  const still = useReducedMotion()
  const label = sway < -5 ? 'Caught in your past identity' : sway > 5 ? 'Caught in your future identity' : 'Present moment'
  const rad = (sway * Math.PI) / 180
  const move = still ? { duration: 0 } : { type: 'spring', stiffness: 90, damping: 8 }
  const x = 200 + Math.sin(rad) * 200
  const y = 70 + Math.cos(rad) * 200
  return (
    <div className="text-center">
      <svg viewBox="0 0 400 350" role="img" aria-label={`Pendulum: ${label}`} className="w-full font-hand text-xl">
        <motion.line x1="200" y1="70" initial={false} animate={{ x2: x, y2: y }} transition={move} stroke="#17181c" strokeWidth="3" strokeDasharray="8 6" />
        <circle cx="200" cy="70" r="20" fill="#f2b92e" />
        <text x="232" y="66">Your soul</text>
        <motion.circle r="17" fill="#1d3b8b" initial={false} animate={{ cx: x, cy: y }} transition={move} />
        <ellipse cx="200" cy="320" rx="55" ry="17" fill="#17181c" />
        <text x="265" y="327" fill="#b92d39">Black hole</text>
      </svg>
      <input type="range" min="-50" max="50" value={sway} aria-label="Sway between past and future"
        onChange={(e) => setSway(+e.target.value)} onPointerUp={() => setSway(0)} className="w-full accent-ink" />
      <div className="flex justify-between font-hand"><span>Past</span><span>Future</span></div>
      <p className="font-hand text-3xl text-marker" aria-live="polite">{label}</p>
    </div>
  )
}
