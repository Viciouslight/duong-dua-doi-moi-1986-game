'use client'

import { useEffect, useState, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '@/store/gameStore'
import { playSound } from '@/lib/audio'

const Confetti = memo(function Confetti({ i }: { i: number }) {
  const colors = ['#B22222', '#c8971e', '#4a9c5a', '#D9C5A3', '#8b5a2b']
  const color = colors[i % colors.length]
  const x = (i * 11 + 5) % 100
  const dur = 2.4 + (i % 6) * 0.4
  const size = 6 + (i % 5)
  return (
    <motion.div className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: -20, width: size, height: size, background: color, borderRadius: i % 3 === 0 ? '50%' : 2, opacity: 0.9 }}
      animate={{ y: '110vh', rotate: i % 2 ? [0, 360] : [0, -360], opacity: [0.9, 0.9, 0] }}
      transition={{ duration: dur, delay: (i * 0.18) % 3.5, repeat: Infinity, ease: 'linear' }} />
  )
})

const MEDALS = ['🥇', '🥈', '🥉']

export default function VictoryScreen() {
  const { teams, resetGame } = useGameStore()
  const sorted = [...teams].sort((a, b) => b.score - a.score)
  const winner = sorted[0]
  const [showTable, setShowTable] = useState(false)

  useEffect(() => {
    playSound('victory', 0.5)
    const t = setTimeout(() => setShowTable(true), 1200)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="relative min-h-[100dvh] flex flex-col items-center justify-center px-8 py-12 overflow-hidden"
      style={{ background: 'var(--bg-ink)' }}>
      <div className="grain" />
      <div className="lamp-light" />
      <div className="fixed inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(160,90,30,0.22) 0%, transparent 70%)' }} />

      {/* Confetti */}
      <div className="fixed inset-0 z-20 pointer-events-none overflow-hidden">
        {Array.from({ length: 55 }, (_, i) => <Confetti key={i} i={i} />)}
      </div>

      <div className="relative z-10 w-full max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>

          {/* Label */}
          <p className="label text-center mb-6" style={{ letterSpacing: '0.24em', fontSize: '12px' }}>
            KẾT THÚC CUỘC ĐUA · TỔNG KẾT ĐIỂM
          </p>

          {/* Winner announcement */}
          <div className="text-center mb-8">
            <p className="font-ui font-bold mb-2" style={{ fontSize: '18px', color: 'var(--text-dim)', letterSpacing: '0.06em' }}>
              ĐỘI CHIẾN THẮNG
            </p>
            <div className="red-frame inline-block mb-5">
              <motion.h1 className="font-ui font-black uppercase"
                style={{ fontSize: 'clamp(40px, 6vw, 72px)', color: '#e8340a', letterSpacing: '0.04em', lineHeight: 1.1 }}
                animate={{ opacity: [0.8, 1, 0.8] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}>
                {winner?.name.toUpperCase() ?? '—'}
              </motion.h1>
            </div>
            <p className="font-mono font-black tabular-nums" style={{ fontSize: '52px', color: 'var(--score-up)', display: 'block', lineHeight: 1 }}>
              {winner?.score}
              <span className="font-ui font-bold" style={{ fontSize: '22px', marginLeft: 8, color: 'var(--text-dim)' }}>GDP</span>
            </p>
          </div>

          {/* Trích dẫn */}
          <div className="mb-8 mx-auto max-w-xl px-6 py-4"
            style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid var(--border)', borderLeft: '3px solid var(--red)' }}>
            <p className="font-serif italic" style={{ fontSize: '18px', color: 'var(--text-dim)', lineHeight: 1.7 }}>
              &ldquo;Nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật.&rdquo;
            </p>
            <p className="label mt-2" style={{ fontSize: '10px' }}>Đại hội VI · Tháng 12 · 1986</p>
          </div>

          {/* Chơi lại */}
          <div className="flex justify-center mb-10">
            <motion.button className="btn-primary" style={{ fontSize: '17px', padding: '16px 44px' }}
              onClick={() => { playSound('tick'); resetGame() }} whileTap={{ scale: 0.97 }}>
              ▶ CHƠI LẠI
            </motion.button>
          </div>
        </motion.div>

        {/* Bảng xếp hạng cuối — xuất hiện sau */}
        <AnimatePresence>
          {showTable && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <p className="label text-center mb-5" style={{ letterSpacing: '0.2em', fontSize: '11px' }}>
                KẾT QUẢ TOÀN BỘ CÁC ĐỘI
              </p>
              <div style={{ border: '1px solid var(--border)', background: 'var(--bg-panel)', overflow: 'hidden' }}>
                {/* Header */}
                <div className="grid px-6 py-3"
                  style={{ gridTemplateColumns: '56px 1fr 120px', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)' }}>
                  {['#', 'TÊN ĐỘI', 'ĐIỂM GDP'].map(h => (
                    <span key={h} className="label" style={{ fontSize: '10px' }}>{h}</span>
                  ))}
                </div>
                {sorted.map((team, i) => (
                  <motion.div key={team.id}
                    className="grid items-center px-6"
                    style={{
                      gridTemplateColumns: '56px 1fr 120px',
                      padding: '18px 24px',
                      borderBottom: i < sorted.length - 1 ? '1px solid var(--border)' : 'none',
                      background: i === 0 ? 'rgba(178,34,34,0.07)' : 'transparent',
                      borderLeft: i === 0 ? '4px solid var(--red)' : '4px solid transparent',
                    }}
                    initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
                    <span className="font-ui font-black" style={{ fontSize: '22px' }}>
                      {MEDALS[i] ?? String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-ui font-bold" style={{ fontSize: 'clamp(20px, 2.4vw, 26px)', color: 'var(--text)' }}>
                      {team.name}
                    </span>
                    <span className="font-mono font-black tabular-nums"
                      style={{ fontSize: 'clamp(22px, 2.6vw, 30px)', color: i === 0 ? 'var(--score-up)' : 'var(--text-dim)' }}>
                      {team.score}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
