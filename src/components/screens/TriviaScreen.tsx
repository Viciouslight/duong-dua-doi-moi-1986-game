'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useCurrentQuestion, useGameStore } from '@/store/gameStore'
import { playSound } from '@/lib/audio'
import MiniLeaderboard from '@/components/ui/MiniLeaderboard'

const LETTERS = ['A', 'B', 'C', 'D']
const QUESTION_TIME = 20

export default function TriviaScreen() {
  const { teams, currentRound, currentTurnIndex, submitAnswer } = useGameStore()
  const currentTeam = teams[currentTurnIndex]
  const question = useCurrentQuestion()

  if (!question) return null

  return (
    <TriviaTurn
      key={`${currentRound}-${currentTurnIndex}`}
      teams={teams}
      currentRound={currentRound}
      currentTurnIndex={currentTurnIndex}
      currentTeamName={currentTeam?.name ?? '—'}
      currentTeamScore={currentTeam?.score ?? 0}
      question={question}
      submitAnswer={submitAnswer}
    />
  )
}

function TriviaTurn({
  teams,
  currentRound,
  currentTurnIndex,
  currentTeamName,
  currentTeamScore,
  question,
  submitAnswer,
}: {
  teams: { id: number; name: string; score: number }[]
  currentRound: number
  currentTurnIndex: number
  currentTeamName: string
  currentTeamScore: number
  question: {
    text: string
    options: { id: string; text: string; isCorrect: boolean }[]
  }
  submitAnswer: (isCorrect: boolean) => void
}) {
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME)
  const [selected, setSelected] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (revealed) {
      clearInterval(timerRef.current!)
      return
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((time) => {
        if (time <= 1) {
          clearInterval(timerRef.current!)
          return 0
        }

        return time - 1
      })
    }, 1000)

    return () => clearInterval(timerRef.current!)
  }, [revealed])

  function handleSelect(idx: number) {
    if (revealed) return

    clearInterval(timerRef.current!)
    setSelected(idx)
    setRevealed(true)

    const ok = question.options[idx].isCorrect
    playSound(ok ? 'correct' : 'wrong')
    setTimeout(() => submitAnswer(ok), 1500)
  }

  const pct = (timeLeft / QUESTION_TIME) * 100
  const barColor = timeLeft <= 6 ? '#c0392b' : timeLeft <= 12 ? '#c8971e' : '#4a9c5a'
  const timeIsUp = timeLeft === 0 && !revealed

  return (
    <div className="relative min-h-[100dvh] flex" style={{ background: 'var(--bg-ink)' }}>
      <div className="grain" />

      <aside
        className="relative z-10 flex-shrink-0 flex flex-col"
        style={{ width: '260px', background: 'var(--bg-panel)', borderRight: '1px solid var(--border)' }}
      >
        <div className="px-4 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
          <p className="font-ui font-bold" style={{ fontSize: '12px', color: 'var(--text)' }}>
            1986: ĐƯỜNG ĐUA ĐỔI MỚI
          </p>
        </div>

        <div className="px-4 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
          <motion.div key={currentTurnIndex} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="label mb-1.5" style={{ fontSize: '9px' }}>ĐANG CHƠI</p>
            <div className="flex items-center gap-2.5 mb-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-ui font-black text-sm flex-shrink-0"
                style={{ background: 'var(--red-subtle)', border: '2px solid var(--red)', color: 'var(--text)' }}
              >
                {currentTeamName.slice(0, 2).toUpperCase() || 'NH'}
              </div>
              <div>
                <p className="font-ui font-bold" style={{ fontSize: '18px', color: 'var(--text)' }}>
                  {currentTeamName}
                </p>
                <p className="label" style={{ fontSize: '10px' }}>
                  VÒNG {currentRound} · LƯỢT {currentTurnIndex + 1}/{teams.length}
                </p>
              </div>
            </div>
            <div
              className="flex justify-between items-baseline px-4 py-3"
              style={{ background: 'var(--bg-desk)', border: '1px solid var(--border)' }}
            >
              <span className="label" style={{ fontSize: '10px' }}>ĐIỂM GDP</span>
              <span className="font-mono font-black tabular-nums" style={{ fontSize: '40px', color: 'var(--score-up)', lineHeight: 1 }}>
                {currentTeamScore}
              </span>
            </div>
          </motion.div>
        </div>

        <div className="flex-1 overflow-hidden" style={{ borderTop: '1px solid var(--border)' }}>
          <MiniLeaderboard />
        </div>
      </aside>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-8 py-6">
        <div className="w-full max-w-4xl mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="label" style={{ letterSpacing: '0.12em' }}>THỜI GIAN</span>
            <motion.span
              className="font-mono font-black tabular-nums"
              style={{ fontSize: '28px', color: barColor }}
              animate={timeLeft <= 6 ? { scale: [1, 1.08, 1] } : {}}
              transition={{ repeat: Infinity, duration: 0.6 }}
            >
              {String(timeLeft).padStart(2, '0')}s
            </motion.span>
          </div>
          <div className="progress-rail">
            <motion.div
              className="progress-bar"
              style={{ background: barColor }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 1, ease: 'linear' }}
            />
          </div>
          {timeIsUp && (
            <p className="font-ui font-bold text-center mt-1" style={{ fontSize: '14px', color: '#c0392b', letterSpacing: '0.06em' }}>
              HẾT GIỜ
            </p>
          )}
        </div>

        <motion.div
          key={`q-${currentRound}-${currentTurnIndex}`}
          className="paper-card w-full max-w-4xl"
          style={{ padding: '44px 48px 36px' }}
          initial={{ opacity: 0, y: 24, rotate: -0.4 }}
          animate={{ opacity: 1, y: 0, rotate: -0.4 }}
          transition={{ type: 'spring', stiffness: 180, damping: 22 }}
        >
          <div className="stamp-secret">TỐI MẬT</div>

          <div
            className="absolute"
            style={{
              top: -16,
              left: 32,
              width: 20,
              height: 28,
              border: '2.5px solid #8a8070',
              borderBottom: 'none',
              borderRadius: '10px 10px 0 0',
              transform: 'rotate(-8deg)',
            }}
          />

          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: 'var(--paper-muted)',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            Vòng {currentRound} · Câu hỏi {currentTurnIndex + 1} / {teams.length}
          </p>

          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(28px, 2.8vw, 38px)',
              fontWeight: 700,
              lineHeight: 1.45,
              color: 'var(--paper-text)',
              marginBottom: 32,
            }}
          >
            {question.text}
          </h2>

          <div className="grid grid-cols-2 gap-6">
            {question.options.map((opt, i) => {
              const isCorrect = opt.isCorrect
              const isSelected = selected === i
              let cls = 'option-btn'

              if (revealed) {
                cls += isCorrect ? ' correct' : isSelected ? ' wrong' : ''
              }

              return (
                <motion.button
                  key={opt.id}
                  onClick={() => handleSelect(i)}
                  disabled={revealed}
                  className={`${cls} flex items-center gap-4 px-5 py-4`}
                  whileHover={revealed ? {} : { y: -2 }}
                  whileTap={revealed ? {} : { scale: 0.985 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                >
                  <span
                    className="font-ui font-black flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg"
                    style={{
                      background: revealed && isCorrect
                        ? '#2d6a3f'
                        : revealed && isSelected && !isCorrect
                          ? '#7a1a1a'
                          : 'var(--paper-text)',
                      color: '#fff',
                    }}
                  >
                    {LETTERS[i]}
                  </span>
                  <span
                    className="font-ui font-semibold"
                    style={{ fontSize: 'clamp(20px, 1.9vw, 26px)', lineHeight: 1.4, color: 'var(--paper-text)' }}
                  >
                    {opt.text}
                  </span>
                  {revealed && isCorrect && (
                    <motion.span
                      className="ml-auto font-black text-2xl"
                      style={{ color: '#2d6a3f', flexShrink: 0 }}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      ✓
                    </motion.span>
                  )}
                  {revealed && isSelected && !isCorrect && (
                    <span className="ml-auto font-black text-2xl" style={{ color: '#7a1a1a', flexShrink: 0 }}>
                      ✕
                    </span>
                  )}
                </motion.button>
              )
            })}
          </div>

          <hr className="rule-paper mt-8 mb-4" />
          <p className="font-ui text-center" style={{ fontSize: '12px', color: 'var(--paper-muted)', fontStyle: 'italic' }}>
            Trả lời đúng: +10 điểm GDP · MC nhấp vào đáp án nhóm đã chọn
          </p>
        </motion.div>

        {timeIsUp && !revealed && (
          <motion.button
            className="btn-outline mt-5"
            style={{ fontSize: '15px', padding: '12px 32px', color: 'var(--text-dim)' }}
            onClick={() => {
              playSound('wrong')
              submitAnswer(false)
            }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            whileTap={{ scale: 0.97 }}
          >
            ⏭ SANG NHÓM TIẾP THEO
          </motion.button>
        )}
      </main>
    </div>
  )
}
