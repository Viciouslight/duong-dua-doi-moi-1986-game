'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '@/store/gameStore'

// Simple CSS confetti using random divs
function Confetti() {
  const pieces = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 2.5 + Math.random() * 2,
    color: ['#32CD32', '#FFB000', '#B22222', '#D9C5A3', '#ff6464'][Math.floor(Math.random() * 5)],
    size: 6 + Math.random() * 8,
    rotate: Math.random() * 360,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-sm"
          style={{
            left: `${p.x}%`,
            top: '-20px',
            width: p.size,
            height: p.size,
            background: p.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
          animate={{
            y: ['0vh', '110vh'],
            rotate: [p.rotate, p.rotate + 360 * (Math.random() > 0.5 ? 1 : -1)],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}

export default function VictoryScreen() {
  const { teams, resetGame } = useGameStore()
  const sorted = [...teams].sort((a, b) => b.score - a.score)
  const winner = sorted[0]
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShowDetails(true), 1600)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      className="min-h-screen relative flex flex-col items-center justify-center px-6 py-12 overflow-hidden"
      style={{ background: 'var(--color-void)' }}
    >
      <Confetti />

      {/* Background radial glow */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(50,205,50,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl w-full">

        {/* Status label */}
        <motion.p
          className="font-terminal text-xs mb-4"
          style={{ color: 'var(--color-text-muted)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          GAME_OVER // SECTOR 1986 // FINAL_RESULTS
        </motion.p>

        {/* VICTORY stamp */}
        <motion.div
          className="stamp-border px-10 py-4 mb-8"
          initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: -0.5 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
        >
          <h2 className="font-stamp text-4xl md:text-5xl" style={{ color: 'var(--color-red-bright)' }}>
            ĐẠI HỘI ĐÃ KẾT THÚC
          </h2>
        </motion.div>

        {/* Winner name */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <p className="font-terminal text-sm mb-3" style={{ color: 'var(--color-text-muted)' }}>
            🏆 WINNER — UNIT IDENTIFIER
          </p>
          <motion.h1
            className="font-stamp crt-glow"
            style={{ fontSize: 'clamp(40px, 8vw, 80px)', lineHeight: 1.1 }}
            animate={{
              textShadow: [
                '0 0 8px rgba(50,205,50,0.7), 0 0 24px rgba(50,205,50,0.35)',
                '0 0 16px rgba(50,205,50,1), 0 0 48px rgba(50,205,50,0.5)',
                '0 0 8px rgba(50,205,50,0.7), 0 0 24px rgba(50,205,50,0.35)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            {winner?.name.toUpperCase() ?? '—'}
          </motion.h1>
          <p className="font-stamp text-2xl amber-glow mt-2">{winner?.score} GDP</p>
        </motion.div>

        {/* Podium — top 3 */}
        {showDetails && (
          <motion.div
            className="w-full flex justify-center gap-4 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {sorted.slice(0, 3).map((team, i) => {
              const medals = ['🥇', '🥈', '🥉']
              const heights = ['h-28', 'h-20', 'h-16']
              return (
                <div
                  key={team.id}
                  className="flex flex-col items-center gap-2 px-6 py-4"
                  style={{
                    background: i === 0 ? 'rgba(50,205,50,0.1)' : 'var(--color-surface-high)',
                    border: `1px solid ${i === 0 ? 'rgba(50,205,50,0.3)' : 'rgba(255,255,255,0.08)'}`,
                    minWidth: '140px',
                  }}
                >
                  <span className="text-3xl">{medals[i]}</span>
                  <span className="font-stamp text-xs" style={{ color: 'var(--color-text)' }}>
                    {team.name}
                  </span>
                  <span className="font-terminal text-sm crt-glow">{team.score} GDP</span>
                </div>
              )
            })}
          </motion.div>
        )}

        {/* Full ranking */}
        {showDetails && (
          <motion.div
            className="w-full max-w-md mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ background: 'var(--color-surface-mid)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            {sorted.map((team, i) => (
              <div
                key={team.id}
                className="flex justify-between items-center px-5 py-3 border-b"
                style={{ borderColor: 'rgba(255,255,255,0.05)' }}
              >
                <span className="font-terminal text-xs w-8" style={{ color: 'var(--color-text-muted)' }}>
                  #{i + 1}
                </span>
                <span className="font-document text-sm flex-1 text-left" style={{ color: 'var(--color-text)' }}>
                  {team.name}
                </span>
                <span className="font-terminal text-sm" style={{ color: i === 0 ? 'var(--color-crt-green)' : 'var(--color-amber)' }}>
                  {team.score}
                </span>
              </div>
            ))}
          </motion.div>
        )}

        {/* Historical quote */}
        <motion.blockquote
          className="font-document italic text-center max-w-md mb-8 text-sm leading-relaxed"
          style={{ color: 'var(--color-text-dim)', borderLeft: '2px solid var(--color-red)', paddingLeft: '16px', textAlign: 'left' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          &ldquo;Nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật.&rdquo;
          <br /><span className="font-terminal text-xs not-italic" style={{ color: 'var(--color-text-muted)' }}>— Đại hội VI, 1986</span>
        </motion.blockquote>

        <motion.button
          onClick={resetGame}
          className="px-12 py-3 font-stamp text-sm tracking-widest cursor-pointer"
          style={{
            background: 'var(--color-red)',
            border: '2px solid var(--color-red-bright)',
            color: '#fff',
            boxShadow: '0 0 20px rgba(178,34,34,0.4), 4px 4px 0 rgba(0,0,0,0.5)',
          }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          🔄 REPLAY GAME
        </motion.button>
      </div>
    </div>
  )
}
