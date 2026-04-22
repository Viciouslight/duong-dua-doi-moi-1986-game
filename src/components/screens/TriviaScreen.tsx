'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore, useCurrentQuestion } from '@/store/gameStore'
import MiniLeaderboard from '@/components/ui/MiniLeaderboard'

const LETTERS = ['A', 'B', 'C', 'D']
const QUESTION_TIME = 30

export default function TriviaScreen() {
  const { teams, currentRound, currentTurnIndex, submitAnswer } = useGameStore()
  const currentTeam = teams[currentTurnIndex]
  const question = useCurrentQuestion()

  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME)
  const [selected, setSelected] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Reset on new turn
  useEffect(() => {
    setTimeLeft(QUESTION_TIME)
    setSelected(null)
    setRevealed(false)
  }, [currentTurnIndex, currentRound])

  // Countdown
  useEffect(() => {
    if (revealed) { clearInterval(timerRef.current!); return }
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => { if (t <= 1) { clearInterval(timerRef.current!); return 0 } return t - 1 })
    }, 1000)
    return () => clearInterval(timerRef.current!)
  }, [revealed, currentTurnIndex, currentRound])

  function handleSelect(index: number) {
    if (revealed || !question) return
    clearInterval(timerRef.current!)
    setSelected(index)
    setRevealed(true)
    const isCorrect = question.options[index].isCorrect
    // Delay so MC/class can see the result flash before phase changes
    setTimeout(() => submitAnswer(isCorrect), 1400)
  }

  if (!question) return null

  const timerPct = (timeLeft / QUESTION_TIME) * 100
  const timerColor = timeLeft <= 10 ? '#e11d48' : timeLeft <= 20 ? '#f59e0b' : '#32CD32'

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-surface)' }}>

      {/* ── Left Sidebar ─────────────────────────────────────────────── */}
      <aside
        className="w-60 flex-shrink-0 flex flex-col"
        style={{
          background: 'rgba(0,0,0,0.55)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRight: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        {/* Logo */}
        <div className="px-5 py-4 border-b border-white/5">
          <p className="font-stamp text-xs crt-glow tracking-widest">1986: THE GREAT REFORM</p>
        </div>

        {/* Current team */}
        <div className="px-5 py-5 border-b border-white/5 flex flex-col items-center gap-2 text-center">
          <motion.div
            key={currentTeam?.id}
            className="w-14 h-14 rounded-sm flex items-center justify-center font-stamp text-lg border"
            style={{ background: 'rgba(50,205,50,0.1)', borderColor: 'rgba(50,205,50,0.4)' }}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <span className="crt-glow text-sm">{currentTeam?.name.slice(0, 3).toUpperCase()}</span>
          </motion.div>
          <p className="font-stamp text-sm" style={{ color: 'var(--color-text)' }}>
            {currentTeam?.name ?? '—'}
          </p>
          <p className="font-terminal text-xs" style={{ color: 'var(--color-text-muted)' }}>
            VÒNG {currentRound} · LƯỢT {currentTurnIndex + 1}/{teams.length}
          </p>
          <div
            className="mt-1 px-3 py-1 font-terminal text-xs"
            style={{ background: 'rgba(50,205,50,0.1)', border: '1px solid rgba(50,205,50,0.3)' }}
          >
            <span className="crt-glow">{currentTeam?.score ?? 0} GDP</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 space-y-0.5 px-3">
          {[
            { label: 'DASHBOARD', icon: '▦', active: false },
            { label: 'TRIVIA', icon: '?', active: true },
            { label: 'STRATEGY', icon: '⚔', active: false },
            { label: 'RANKINGS', icon: '▲', active: false },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 px-3 py-2.5 font-stamp text-xs tracking-wider rounded-sm"
              style={{
                background: item.active ? 'var(--color-red)' : 'transparent',
                color: item.active ? '#fff' : 'var(--color-text-muted)',
              }}
            >
              <span style={{ minWidth: 16 }}>{item.icon}</span>
              {item.label}
            </div>
          ))}
        </nav>

        {/* Mini leaderboard in sidebar */}
        <div className="border-t border-white/5">
          <MiniLeaderboard />
        </div>
      </aside>

      {/* ── Main Content ─────────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col px-8 py-6 overflow-auto">

        {/* Timer bar */}
        <div className="mb-6 max-w-4xl mx-auto w-full">
          <div className="flex justify-between items-center mb-2">
            <span className="font-terminal text-xs" style={{ color: 'var(--color-text-muted)' }}>
              DIRECTIVE COUNTDOWN
            </span>
            <motion.span
              className="font-mono text-base font-bold tabular-nums"
              style={{ color: timerColor, textShadow: `0 0 8px ${timerColor}60` }}
              animate={{ scale: timeLeft <= 5 ? [1, 1.15, 1] : 1 }}
              transition={{ duration: 0.4, repeat: timeLeft <= 5 ? Infinity : 0 }}
            >
              00:{String(timeLeft).padStart(2, '0')}
            </motion.span>
          </div>
          <div className="relative h-1.5 rounded-none overflow-hidden" style={{ background: 'rgba(255,255,255,0.07)' }}>
            <motion.div
              className="absolute left-0 top-0 h-full"
              style={{ background: `linear-gradient(90deg, ${timerColor}, ${timerColor}99)`, boxShadow: `0 0 8px ${timerColor}80` }}
              animate={{ width: `${timerPct}%` }}
              transition={{ duration: 0.9, ease: 'linear' }}
            />
          </div>
          <p className="mt-1 text-right font-terminal text-xs" style={{ color: timeLeft <= 10 ? '#e11d48' : 'var(--color-text-muted)' }}>
            {timeLeft <= 10 ? '⚠ AUTHORIZATION EXPIRING' : 'AUTHORIZATION ACTIVE'}
          </p>
        </div>

        {/* ── Paper Dossier Card ── */}
        <motion.div
          key={`q-${currentTurnIndex}-${currentRound}`}
          className="max-w-4xl mx-auto w-full h-fit shadow-2xl"
          style={{
            background: 'linear-gradient(145deg, #d9c5a3 0%, #c8b48e 100%)',
            color: '#1a1a1a',
            padding: '40px 40px 32px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -2px 4px rgba(0,0,0,0.15)',
            position: 'relative',
          }}
          initial={{ opacity: 0, y: 20, rotate: -0.3 }}
          animate={{ opacity: 1, y: 0, rotate: -0.3 }}
          transition={{ duration: 0.4, type: 'spring', stiffness: 180, damping: 22 }}
        >
          {/* Paper texture overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'repeat',
              backgroundSize: '128px',
              mixBlendMode: 'multiply',
            }}
          />

          {/* Paperclip */}
          <div
            className="absolute"
            style={{
              top: '-18px', left: '36px',
              width: '28px', height: '36px',
              border: '3px solid #888',
              borderBottom: 'none',
              borderRadius: '14px 14px 0 0',
              transform: 'rotate(-8deg)',
              zIndex: 10,
            }}
          />

          {/* Header row */}
          <div className="flex justify-between items-start mb-5 relative z-10">
            <div>
              <p className="font-stamp text-xs text-gray-600 tracking-[0.2em]">CONFIDENTIAL // MẬT</p>
              <p className="font-terminal text-xs text-gray-500 mt-0.5">
                ROUND {currentRound} — TURN {currentTurnIndex + 1}
              </p>
            </div>
            <div
              className="px-2 py-1 font-terminal text-xs"
              style={{ background: '#1a1c1e', color: '#32CD32', border: '1px solid rgba(50,205,50,0.4)', textShadow: '0 0 6px rgba(50,205,50,0.6)' }}
            >
              DOC REF: 86-R{currentRound}Q{currentTurnIndex + 1}
            </div>
          </div>

          {/* Question text */}
          <h2 className="relative z-10 font-serif text-2xl leading-snug mb-7 text-gray-900">
            &ldquo;{question.text}&rdquo;
          </h2>

          {/* Options 2×2 */}
          <div className="relative z-10 grid grid-cols-2 gap-3">
            {question.options.map((option, i) => {
              const isSelected = selected === i
              const isCorrectOpt = option.isCorrect
              let bg = 'rgba(255,255,255,0.55)'
              let border = '1px solid rgba(0,0,0,0.12)'
              let textColor = '#1a1a1a'

              if (revealed) {
                if (isCorrectOpt) {
                  bg = 'rgba(50,205,50,0.2)'
                  border = '2px solid rgba(50,205,50,0.7)'
                  textColor = '#0a4a0a'
                } else if (isSelected && !isCorrectOpt) {
                  bg = 'rgba(178,34,34,0.15)'
                  border = '2px solid rgba(178,34,34,0.6)'
                  textColor = '#5a0a0a'
                }
              }

              return (
                <motion.button
                  key={option.id}
                  onClick={() => handleSelect(i)}
                  disabled={revealed}
                  className="flex items-start gap-3 text-left px-4 py-3 rounded-none cursor-pointer"
                  style={{ background: bg, border, color: textColor, transition: 'all 0.2s ease' }}
                  whileHover={revealed ? {} : { scale: 1.02, background: 'rgba(255,255,255,0.8)', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
                  whileTap={revealed ? {} : { scale: 0.97 }}
                >
                  <span
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-mono text-sm font-bold"
                    style={{ background: revealed && isCorrectOpt ? '#1a7a1a' : '#2a2a2a', color: revealed && isCorrectOpt ? '#fff' : '#e5e2e1' }}
                  >
                    {LETTERS[i]}
                  </span>
                  <span className="font-serif text-sm leading-snug mt-0.5">{option.text}</span>
                  {revealed && isCorrectOpt && (
                    <motion.span
                      className="ml-auto flex-shrink-0 text-green-700 text-lg"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      ✓
                    </motion.span>
                  )}
                  {revealed && isSelected && !isCorrectOpt && (
                    <span className="ml-auto flex-shrink-0 text-red-700 text-lg">✗</span>
                  )}
                </motion.button>
              )
            })}
          </div>

          {/* Footer */}
          <div className="mt-6 relative z-10 flex justify-between items-center">
            <div
              className="px-2 py-1 font-stamp text-xs"
              style={{ background: 'rgba(0,0,0,0.06)', color: '#6b6b6b', border: '1px solid rgba(0,0,0,0.1)' }}
            >
              +10 GDP KHI ĐÚNG
            </div>
            <p className="font-terminal text-xs text-gray-500">⚙ AUTHENTICATED COPY</p>
          </div>
        </motion.div>

        {/* MC instruction */}
        <motion.p
          className="text-center font-terminal text-xs mt-5"
          style={{ color: 'var(--color-text-muted)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          MC: BẤM VÀO ĐÁP ÁN MÀ NHÓM CHỌN — KẾT QUẢ SẼ ĐƯỢC GHI VÀO HỒ SƠ NHÀ NƯỚC
        </motion.p>
      </main>
    </div>
  )
}
