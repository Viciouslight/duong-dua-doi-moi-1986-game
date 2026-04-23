'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '@/store/gameStore'

export default function MiniLeaderboard() {
  const { teams, currentTurnIndex, shakeTeamId } = useGameStore()
  const sorted = [...teams].sort((a, b) => b.score - a.score)

  const scoreColor = (i: number) =>
    i === 0 ? 'var(--score-up)' : i === 1 ? '#7ec888' : i === 2 ? 'var(--score-gold)' : 'var(--text-muted)'

  return (
    <div className="pt-4 pb-2">
      <p className="label px-5 mb-3" style={{ fontSize: '10px', letterSpacing: '0.18em' }}>
        BẢNG ĐIỂM
      </p>
      <AnimatePresence mode="popLayout">
        {sorted.map((team, i) => {
          const isActive = team.id === teams[currentTurnIndex]?.id
          const isShaking = team.id === shakeTeamId
          return (
            <motion.div key={team.id} layout
              initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className={`flex items-center px-5 py-3 ${isShaking ? 'shake' : ''}`}
              style={{
                borderLeft: `3px solid ${isActive ? 'var(--red)' : 'transparent'}`,
                background: isActive ? 'var(--red-subtle)' : 'transparent',
                borderBottom: '1px solid var(--border)',
              }}>
              <span className="font-mono flex-shrink-0" style={{ fontSize: '12px', color: 'var(--text-muted)', width: 24 }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-ui flex-1 truncate" style={{
                fontSize: '15px', fontWeight: isActive ? 700 : 500,
                color: isActive ? 'var(--text)' : 'var(--text-dim)',
              }}>
                {team.name}
              </span>
              <motion.span key={team.score} className="font-mono font-black tabular-nums flex-shrink-0"
                style={{ fontSize: '16px', color: scoreColor(i) }}
                animate={{ scale: [1.22, 1] }} transition={{ duration: 0.28 }}>
                {team.score}
              </motion.span>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
