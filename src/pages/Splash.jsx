import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Logo from '../components/Logo'

const EXIT_START_MS = 2000
const EXIT_DURATION_MS = 500

export default function Splash() {
  const navigate = useNavigate()
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const startExit = setTimeout(() => setLeaving(true), EXIT_START_MS)
    const go = setTimeout(() => navigate('/onboarding', { replace: true }), EXIT_START_MS + EXIT_DURATION_MS)
    return () => {
      clearTimeout(startExit)
      clearTimeout(go)
    }
  }, [navigate])

  return (
    <motion.div
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: EXIT_DURATION_MS / 1000, ease: [0.4, 0, 0.2, 1] }}
      className="flex min-h-dvh flex-col items-center justify-center bg-tile px-6 text-center"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <Logo size={84} animate />
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="mt-5 font-heading text-2xl font-medium text-tile-fg"
      >
        Circuit
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="mt-1.5 text-sm text-tile-fg/50"
      >
        Charge smarter
      </motion.p>
    </motion.div>
  )
}
