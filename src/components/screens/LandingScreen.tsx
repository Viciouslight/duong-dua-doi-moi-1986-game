'use client'

import { motion } from 'framer-motion'
import { Play, Archive, Settings } from 'lucide-react'
import { useGameStore } from '@/store/gameStore'

export default function LandingScreen() {
  const setPhase = useGameStore((s) => s.setPhase)

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 60% 40% at 50% 30%, rgba(40, 15, 0, 0.7) 0%, transparent 70%),
          url('/desk-bg.jpg') center/cover no-repeat,
          var(--color-void)
        `,
      }}
    >
      {/* Ambient lamp glow (CSS) */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,190,80,0.18) 0%, transparent 70%)',
          filter: 'blur(40px)',
          top: '-60px',
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center max-w-2xl w-full">

        {/* Directive label */}
        <motion.p
          className="font-terminal text-xs tracking-widest"
          style={{ color: 'var(--color-text-muted)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          DIRECTIVE 100
        </motion.p>

        {/* Main title stamp */}
        <motion.div
          className="stamp-border px-8 py-5 w-full"
          initial={{ opacity: 0, scale: 0.94, rotate: -0.5 }}
          animate={{ opacity: 1, scale: 1, rotate: -0.5 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 200, damping: 20 }}
        >
          <h1
            className="font-stamp text-4xl sm:text-5xl leading-none"
            style={{ color: 'var(--color-red-bright)', fontSize: 'clamp(28px, 5vw, 56px)' }}
          >
            1986: THE GREAT REFORM
          </h1>
        </motion.div>

        {/* Description card */}
        <motion.div
          className="glass-card px-8 py-5 w-full"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <p className="font-document text-base leading-relaxed" style={{ color: 'var(--color-text-dim)' }}>
            Authorization required to access Sector 1986. Present credentials for immediate processing.
            The Bureau monitors all attempts.
          </p>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          className="flex gap-4 flex-wrap justify-center"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          {/* START */}
          <motion.button
            onClick={() => setPhase('SETUP')}
            className="flex items-center gap-2 px-8 py-3 font-stamp text-sm tracking-widest cursor-pointer"
            style={{
              background: 'var(--color-red)',
              border: '2px solid var(--color-red-bright)',
              color: '#fff',
              boxShadow: '0 0 16px rgba(178,34,34,0.35), 4px 4px 0 rgba(0,0,0,0.5)',
            }}
            whileHover={{ scale: 1.04, boxShadow: '0 0 24px rgba(178,34,34,0.55), 4px 4px 0 rgba(0,0,0,0.5)' }}
            whileTap={{ scale: 0.96 }}
          >
            <Play size={16} />
            START
          </motion.button>

          {/* ARCHIVE */}
          <motion.button
            className="flex items-center gap-2 px-6 py-3 font-stamp text-sm tracking-widest cursor-pointer"
            style={{
              background: 'var(--color-surface-high)',
              border: '2px solid var(--color-surface-bright)',
              color: 'var(--color-text-dim)',
              boxShadow: '4px 4px 0 rgba(0,0,0,0.5)',
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <Archive size={16} />
            ARCHIVE
          </motion.button>

          {/* SETTINGS */}
          <motion.button
            className="flex items-center justify-center w-12 h-12 cursor-pointer"
            style={{
              background: 'var(--color-surface-high)',
              border: '2px solid var(--color-surface-bright)',
              color: 'var(--color-text-dim)',
              boxShadow: '4px 4px 0 rgba(0,0,0,0.5)',
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <Settings size={18} />
          </motion.button>
        </motion.div>

        {/* Terminal log */}
        <motion.div
          className="font-terminal text-xs space-y-1"
          style={{ color: 'var(--color-crt-green)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <p className="crt-glow text-xs">{'>'} SYSTEM_READY...</p>
          <p className="crt-glow text-xs cursor-blink">{'>'} AWAITING_INPUT</p>
        </motion.div>
      </div>
    </div>
  )
}
