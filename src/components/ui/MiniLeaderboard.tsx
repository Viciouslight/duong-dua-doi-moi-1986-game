'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '@/store/gameStore'

export default function MiniLeaderboard() {
  const { teams, currentTurnIndex } = useGameStore()
  const sorted = [...teams].sort((a, b) => b.score - a.score)

  return (
    <div className="px-3 py-3">
      <p className="font-terminal text-xs mb-2 px-1" style={{ color: 'var(--color-text-muted)' }}>
        GDP RANKINGS
      </p>
      <div className="space-y-1">
        <AnimatePresence mode="popLayout">
          {sorted.map((team, i) => {
            const isActive = team.id === teams[currentTurnIndex]?.id
            const scoreColor =
              i === 0 ? 'var(--color-crt-green)' :
              i === 1 ? '#6ee7a0' :
              i <= 2 ? 'var(--color-amber)' : 'var(--color-text-muted)'

            return (
              <motion.div
                key={team.id}
                layout
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="flex items-center gap-2 px-2 py-1.5 rounded-sm"
                style={{
                  background: isActive ? 'rgba(50,205,50,0.1)' : 'transparent',
                  border: isActive ? '1px solid rgba(50,205,50,0.25)' : '1px solid transparent',
                }}
              >
                <span
                  className="font-mono text-xs w-5 flex-shrink-0"
                  style={{ color: i === 0 ? 'var(--color-amber)' : 'var(--color-text-muted)' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span
                  className="flex-1 font-terminal text-xs truncate"
                  style={{ color: isActive ? 'var(--color-crt-green)' : 'var(--color-text-dim)', fontSize: '10px' }}
                >
                  {team.name}
                </span>
                <motion.span
                  key={team.score}
                  className="font-mono text-xs flex-shrink-0"
                  style={{ color: scoreColor }}
                  animate={{ scale: [1.2, 1] }}
                  transition={{ duration: 0.3 }}
                >
                  {team.score}
                </motion.span>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}
