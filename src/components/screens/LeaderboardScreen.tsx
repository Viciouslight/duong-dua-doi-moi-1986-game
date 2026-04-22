'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '@/store/gameStore'

function getStatus(score: number, maxScore: number): { label: string; color: string } {
  const pct = score / maxScore
  if (pct >= 0.85) return { label: 'OPTIMAL',  color: '#32CD32' }
  if (pct >= 0.65) return { label: 'NOMINAL',  color: '#6ee7a0' }
  if (pct >= 0.45) return { label: 'STABLE',   color: '#FFB000' }
  if (pct >= 0.25) return { label: 'DECLINE',  color: '#fb923c' }
  return                    { label: 'CRITICAL', color: '#ef4444' }
}

export default function LeaderboardScreen() {
  const { teams, currentRound, nextRound } = useGameStore()
  const sorted = [...teams].sort((a, b) => b.score - a.score)
  const maxScore = sorted[0]?.score ?? 1
  const isLastRound = currentRound >= 4

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-8 py-16 relative overflow-hidden"
      style={{ background: 'var(--color-void)' }}
    >
      {/* Noise texture */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px',
        }}
      />

      {/* Radial gradient */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(50,205,50,0.04) 0%, transparent 70%)' }}
      />

      <motion.div
        className="w-full max-w-3xl relative z-10"
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="mb-6">
          <motion.p
            className="font-terminal text-xs mb-3"
            style={{ color: 'var(--color-text-muted)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            END OF ROUND {currentRound} — AUTO GROWTH +5 GDP APPLIED TO ALL
          </motion.p>
          <h1 className="font-stamp text-5xl md:text-6xl tracking-widest"
              style={{ color: 'var(--color-paper)', textShadow: '4px 4px 0 rgba(0,0,0,0.6)' }}>
            RANKINGS
          </h1>
          <div
            className="mt-3 inline-flex items-center gap-2 px-3 py-1.5"
            style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(8px)' }}
          >
            <span className="crt-glow font-terminal text-xs">▣</span>
            <span className="font-terminal text-xs" style={{ color: 'var(--color-text-muted)' }}>
              SYS_STAT: LIVE_FEED_ACTIVE // SECTOR 1986 // GDP_INDEX
            </span>
          </div>
        </div>

        {/* Table */}
        <div
          style={{
            border: '1px solid rgba(255,255,255,0.09)',
            background: 'rgba(14,14,14,0.85)',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 32px 64px rgba(0,0,0,0.5)',
          }}
        >
          {/* Table header */}
          <div
            className="grid items-center px-6 py-3 border-b border-white/5"
            style={{ gridTemplateColumns: '80px 1fr 120px 120px' }}
          >
            {['RANK', 'TEAM IDENTIFIER', 'GDP_VAL', 'STATUS'].map((col) => (
              <span key={col} className="font-terminal text-xs" style={{ color: 'var(--color-text-muted)' }}>
                {col}
              </span>
            ))}
          </div>

          {/* Rows — sorted, with layout animation */}
          <AnimatePresence mode="popLayout">
            {sorted.map((team, i) => {
              const { label, color } = getStatus(team.score, maxScore)
              const isFirst = i === 0
              const scoreColor =
                i === 0 ? 'var(--color-crt-green)' :
                i === 1 ? '#6ee7a0' :
                i === 2 ? 'var(--color-amber)' :
                i <= 3 ? '#fb923c' : '#ef4444'

              return (
                <motion.div
                  key={team.id}
                  layout
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 24 }}
                  transition={{ delay: i * 0.07, type: 'spring', stiffness: 200, damping: 22 }}
                  className="grid items-center px-6 py-4 border-b border-white/[0.04] relative"
                  style={{
                    gridTemplateColumns: '80px 1fr 120px 120px',
                    borderLeft: isFirst ? '3px solid var(--color-crt-green)' : '3px solid transparent',
                    background: isFirst ? 'rgba(50,205,50,0.04)' : 'transparent',
                  }}
                >
                  {/* Rank */}
                  <span
                    className="font-stamp text-2xl"
                    style={{ color: isFirst ? 'var(--color-text)' : 'var(--color-text-muted)' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Name */}
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 flex-shrink-0 flex items-center justify-center font-mono text-xs"
                      style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--color-text-muted)' }}
                    >
                      {team.name.slice(0, 2).toUpperCase()}
                    </div>
                    <span className="font-stamp text-sm tracking-wider" style={{ color: 'var(--color-text)' }}>
                      {team.name.toUpperCase()}
                    </span>
                  </div>

                  {/* Score — animates when it changes */}
                  <motion.span
                    key={team.score}
                    className="font-mono text-xl font-bold tabular-nums"
                    style={{
                      color: scoreColor,
                      textShadow: isFirst ? `0 0 10px rgba(50,205,50,0.6)` : 'none',
                    }}
                    animate={{ scale: [1.1, 1] }}
                    transition={{ duration: 0.3 }}
                  >
                    {team.score}
                  </motion.span>

                  {/* Status */}
                  <span className="font-terminal text-xs" style={{ color }}>
                    {label}
                  </span>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <motion.div
          className="mt-8 flex justify-between items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div>
            <p className="font-terminal text-xs crt-glow">
              {isLastRound ? '> VÒNG 4 KẾT THÚC — TỔNG KẾT CUỐI GAME' : `> TIẾP THEO: VÒNG ${currentRound + 1} / 4`}
            </p>
          </div>
          <motion.button
            onClick={nextRound}
            className="px-10 py-3 font-stamp text-sm tracking-widest cursor-pointer"
            style={{
              background: 'var(--color-red)',
              border: '2px solid var(--color-red-bright)',
              color: '#fff',
              boxShadow: '0 0 20px rgba(178,34,34,0.4), 4px 4px 0 rgba(0,0,0,0.5)',
            }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 35px rgba(178,34,34,0.65), 4px 4px 0 rgba(0,0,0,0.5)' }}
            whileTap={{ scale: 0.96 }}
          >
            {isLastRound ? '🏆 XEM KẾT QUẢ' : `VÒNG ${currentRound + 1} →`}
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  )
}
