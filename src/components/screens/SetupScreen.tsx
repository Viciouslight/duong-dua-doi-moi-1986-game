'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Users } from 'lucide-react'
import { useGameStore } from '@/store/gameStore'

const DEFAULT_NAMES = ['Nhóm 1', 'Nhóm 2', 'Nhóm 3', 'Nhóm 4', 'Nhóm 5', 'Nhóm 6']

export default function SetupScreen() {
  const { setTeamNames, startGame, setPhase } = useGameStore()
  const [names, setNames] = useState<string[]>(DEFAULT_NAMES)

  function updateName(index: number, value: string) {
    const updated = [...names]
    updated[index] = value
    setNames(updated)
  }

  function handleStart() {
    setTeamNames(names)
    startGame()
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-12"
      style={{ background: 'var(--color-surface)' }}
    >
      {/* Header */}
      <motion.div
        className="text-center mb-10"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="font-terminal text-xs mb-3" style={{ color: 'var(--color-text-muted)' }}>
          BUREAU_REGISTRATION // SECTOR 1986
        </p>
        <h1 className="font-stamp text-3xl sm:text-4xl" style={{ color: 'var(--color-red-bright)' }}>
          REGISTER UNITS
        </h1>
        <p className="font-document mt-2 text-sm" style={{ color: 'var(--color-text-dim)' }}>
          Input the 6 economic units that will compete in the reform race.
        </p>
      </motion.div>

      {/* Team inputs */}
      <motion.div
        className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {names.map((name, i) => (
          <motion.div
            key={i}
            className="flex items-center gap-3 glass-card px-4 py-3"
            style={{ border: '1px solid rgba(255,255,255,0.06)' }}
            initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * i }}
          >
            {/* Unit icon */}
            <div
              className="w-8 h-8 flex items-center justify-center flex-shrink-0 rounded-full"
              style={{ background: 'var(--color-surface-high)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <Users size={14} style={{ color: 'var(--color-text-muted)' }} />
            </div>

            {/* Label */}
            <span className="font-terminal text-xs w-16 flex-shrink-0" style={{ color: 'var(--color-text-muted)' }}>
              UNIT_{String(i + 1).padStart(2, '0')}
            </span>

            {/* Input */}
            <input
              type="text"
              value={name}
              maxLength={24}
              onChange={(e) => updateName(i, e.target.value)}
              placeholder={`Nhóm ${i + 1}`}
              className="flex-1 bg-transparent outline-none font-document text-base"
              style={{
                color: 'var(--color-text)',
                borderBottom: '1px solid rgba(50, 205, 50, 0.3)',
                paddingBottom: '2px',
                caretColor: 'var(--color-crt-green)',
              }}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Action buttons */}
      <motion.div
        className="flex gap-4 mt-10"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <button
          onClick={() => setPhase('LANDING')}
          className="px-6 py-3 font-stamp text-sm tracking-wider cursor-pointer"
          style={{
            background: 'transparent',
            border: '1px solid var(--color-surface-bright)',
            color: 'var(--color-text-muted)',
          }}
        >
          ← BACK
        </button>

        <motion.button
          onClick={handleStart}
          className="flex items-center gap-2 px-10 py-3 font-stamp text-sm tracking-widest cursor-pointer"
          style={{
            background: 'var(--color-red)',
            border: '2px solid var(--color-red-bright)',
            color: '#fff',
            boxShadow: '0 0 20px rgba(178,34,34,0.4), 4px 4px 0 rgba(0,0,0,0.5)',
          }}
          whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(178,34,34,0.6), 4px 4px 0 rgba(0,0,0,0.5)' }}
          whileTap={{ scale: 0.96 }}
        >
          EXECUTE DIRECTIVE
          <ArrowRight size={16} />
        </motion.button>
      </motion.div>

      {/* Terminal footer */}
      <motion.p
        className="mt-8 font-terminal text-xs crt-glow"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        {'>'} 6 UNITS TO BE REGISTERED — ALL FIELDS OPTIONAL
      </motion.p>
    </div>
  )
}
