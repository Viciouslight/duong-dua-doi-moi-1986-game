'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '@/store/gameStore'

function getStatus(score: number, max: number) {
  const p = score / (max || 1)
  if (p >= 0.85) return { label: 'DẪN ĐẦU',    color: '#4a9c5a' }
  if (p >= 0.65) return { label: 'TỐT',         color: '#7ec888' }
  if (p >= 0.45) return { label: 'TRUNG BÌNH',  color: '#c8971e' }
  if (p >= 0.25) return { label: 'YẾU',         color: '#c07020' }
  return               { label: 'NGUY HIỂM',    color: '#c0392b' }
}

export default function LeaderboardScreen() {
  const { teams, currentRound, nextRound } = useGameStore()
  const sorted = [...teams].sort((a, b) => b.score - a.score)
  const max = sorted[0]?.score ?? 1
  const isLastRound = currentRound >= 4

  return (
    <div className="relative min-h-[100dvh] flex flex-col items-center justify-center px-8 py-10"
      style={{ background: 'var(--bg-ink)' }}>
      <div className="grain" />
      <div className="lamp-light" />

      <div className="relative z-10 w-full max-w-3xl">
        {/* Header */}
        <motion.div className="text-center mb-10"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <p className="label mb-3" style={{ letterSpacing: '0.2em' }}>
            KẾT THÚC VÒNG {currentRound}
          </p>
          <h1 className="font-ui font-black uppercase"
            style={{ fontSize: 'clamp(42px, 6vw, 68px)', letterSpacing: '0.04em', color: 'var(--text)', lineHeight: 1.1 }}>
            BẢNG XẾP HẠNG
          </h1>
        </motion.div>

        {/* Bảng — TO, DỄ NHÌN TRÊN MÁY CHIẾU */}
        <motion.div style={{ border: '1px solid var(--border)', background: 'var(--bg-panel)', overflow: 'hidden' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>

          {/* Header hàng */}
          <div className="grid px-6 py-3" style={{ gridTemplateColumns: '64px 1fr 140px 130px', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)' }}>
            {['#', 'TÊN ĐỘI', 'ĐIỂM GDP', 'TÌNH TRẠNG'].map(h => (
              <span key={h} className="label" style={{ fontSize: '10px' }}>{h}</span>
            ))}
          </div>

          {/* Rows với layout animation */}
          <AnimatePresence mode="popLayout">
            {sorted.map((team, i) => {
              const { label, color } = getStatus(team.score, max)
              const isFirst = i === 0
              const scoreColor = i === 0 ? 'var(--score-up)' : i === 1 ? '#7ec888' : i === 2 ? 'var(--score-gold)' : 'var(--text-dim)'
              return (
                <motion.div key={team.id} layout
                  className="grid items-center px-6"
                  style={{
                    gridTemplateColumns: '64px 1fr 140px 130px',
                    padding: '20px 24px',
                    borderBottom: '1px solid var(--border)',
                    borderLeft: isFirst ? '4px solid var(--red)' : '4px solid transparent',
                    background: isFirst ? 'rgba(178,34,34,0.07)' : 'transparent',
                  }}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 24 }}
                  transition={{ delay: i * 0.07, type: 'spring', stiffness: 200, damping: 24 }}>

                  {/* Thứ hạng */}
                  <span className="font-mono font-black" style={{ fontSize: '26px', color: isFirst ? 'var(--text)' : 'var(--text-muted)', letterSpacing: '-0.02em' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Tên đội — nổi bật nhất */}
                  <span className="font-ui font-black" style={{ fontSize: 'clamp(22px, 2.6vw, 30px)', color: 'var(--text)', letterSpacing: '-0.01em' }}>
                    {team.name}
                  </span>

                  {/* Điểm GDP — nổi bật */}
                  <motion.span key={team.score} className="font-mono font-black tabular-nums"
                    style={{ fontSize: 'clamp(26px, 3vw, 36px)', color: scoreColor, letterSpacing: '-0.02em' }}
                    animate={{ scale: [1.18, 1] }} transition={{ duration: 0.35 }}>
                    {team.score}
                  </motion.span>

                  {/* Trạng thái */}
                  <span className="font-ui font-bold" style={{ fontSize: '14px', color, letterSpacing: '0.03em' }}>
                    {label}
                  </span>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {/* Nút tiếp theo */}
        <motion.div className="flex justify-center mt-10"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}>
          <motion.button className="btn-primary" style={{ fontSize: '18px', padding: '18px 52px' }}
            onClick={nextRound} whileTap={{ scale: 0.97 }}>
            {isLastRound ? 'XEM KẾT QUẢ →' : `VÒNG ${currentRound + 1} →`}
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
