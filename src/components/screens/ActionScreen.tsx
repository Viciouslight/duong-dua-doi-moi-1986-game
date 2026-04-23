'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '@/store/gameStore'
import { playSound } from '@/lib/audio'
import MiniLeaderboard from '@/components/ui/MiniLeaderboard'
import type { Team } from '@/store/gameStore'

export default function ActionScreen() {
  const { teams, currentTurnIndex, currentRound, executeBoost, openAttackModal,
    attackModalOpen, closeAttackModal, executeAttack } = useGameStore()
  const currentTeam = teams[currentTurnIndex]
  const canAttack = (currentTeam?.score ?? 0) >= 5

  return (
    <div className="relative min-h-[100dvh] flex" style={{ background: 'var(--bg-ink)' }}>
      <div className="grain" />

      {/* Sidebar — 260px, same as TriviaScreen */}
      <aside className="relative z-10 flex-shrink-0 flex flex-col"
        style={{ width: '260px', background: 'var(--bg-panel)', borderRight: '1px solid var(--border)' }}>
        <div className="px-5 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
          <p className="font-ui font-bold" style={{ fontSize: '12px', color: 'var(--text)' }}>1986: ĐƯỜNG ĐUA ĐỔI MỚI</p>
        </div>
        <div className="px-5 py-5" style={{ borderBottom: '1px solid var(--border)' }}>
          <p className="label mb-2" style={{ fontSize: '10px' }}>ĐANG HÀNH ĐỘNG</p>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center font-ui font-black flex-shrink-0"
              style={{ background: 'var(--red-subtle)', border: '2px solid var(--red)', color: 'var(--text)', fontSize: '16px' }}>
              {currentTeam?.name.slice(0, 2).toUpperCase() ?? 'NH'}
            </div>
            <div>
              <p className="font-ui font-bold" style={{ fontSize: '18px', color: 'var(--text)', lineHeight: 1.25 }}>
                {currentTeam?.name ?? '—'}
              </p>
              <p className="label" style={{ fontSize: '10px' }}>
                VÒNG {currentRound} · LƯỢT {currentTurnIndex + 1}/{teams.length}
              </p>
            </div>
          </div>
          <div className="flex justify-between items-baseline px-4 py-3"
            style={{ background: 'var(--bg-desk)', border: '1px solid var(--border)' }}>
            <span className="label" style={{ fontSize: '10px' }}>ĐIỂM GDP</span>
            <span className="font-mono font-black tabular-nums" style={{ fontSize: '40px', color: 'var(--score-up)', lineHeight: 1 }}>
              {currentTeam?.score ?? 0}
            </span>
          </div>
        </div>
        <div className="flex-1 overflow-hidden" style={{ borderTop: '1px solid var(--border)' }}>
          <MiniLeaderboard />
        </div>
      </aside>

      {/* Main — action cards fill full height */}
      <main className="relative z-10 flex-1 flex flex-col px-8 py-6">
        <motion.p className="font-ui font-bold text-center mb-5"
          style={{ fontSize: '16px', color: 'var(--text-dim)', letterSpacing: '0.06em', textTransform: 'uppercase' }}
          initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
          {currentTeam?.name} · Chọn hành động chiến lược
        </motion.p>

        {/* Cards stretch to fill remaining space */}
        <div className="grid grid-cols-2 gap-6 flex-1">
          {/* MỞ CỬA */}
          <motion.button
            onClick={() => { playSound('boost'); executeBoost() }}
            className="relative flex flex-col items-center justify-center gap-6"
            style={{ background: 'var(--bg-surface)', border: '1px solid rgba(200,151,30,0.3)', cursor: 'pointer', padding: '40px 32px' }}
            whileHover={{ background: 'rgba(200,151,30,0.09)', borderColor: '#c8971e', y: -3 }}
            whileTap={{ scale: 0.98, y: 0 }}
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 24 }}>
            <span style={{ fontSize: 64, color: '#c8971e', lineHeight: 1 }}>☀</span>
            <div className="text-center">
              <h2 className="font-ui font-black uppercase"
                style={{ fontSize: 'clamp(32px, 4vw, 48px)', color: '#c8971e', letterSpacing: '0.02em', lineHeight: 1.1 }}>
                MỞ CỬA
              </h2>
              <p className="font-ui mt-3" style={{ fontSize: '16px', color: 'var(--text-dim)', lineHeight: 1.55 }}>
                Cải cách kinh tế, thu hút đầu tư,<br />khai thông nguồn lực
              </p>
              <p className="font-mono mt-4" style={{ fontSize: '15px', color: '#c8971e', fontWeight: 700 }}>
                + Ngẫu nhiên 10–15 GDP
              </p>
            </div>
          </motion.button>

          {/* KÌM HÃM */}
          <motion.button
            onClick={canAttack ? () => { playSound('tick'); openAttackModal() } : undefined}
            className="relative flex flex-col items-center justify-center gap-6"
            style={{
              background: 'var(--bg-surface)',
              border: `1px solid ${canAttack ? 'rgba(178,34,34,0.35)' : 'var(--border)'}`,
              cursor: canAttack ? 'pointer' : 'not-allowed',
              opacity: canAttack ? 1 : 0.45,
              padding: '40px 32px',
            }}
            whileHover={canAttack ? { background: 'rgba(178,34,34,0.09)', borderColor: '#B22222', y: -3 } : {}}
            whileTap={canAttack ? { scale: 0.98, y: 0 } : {}}
            initial={{ opacity: canAttack ? 0 : 0.45, x: 20 }} animate={{ opacity: canAttack ? 1 : 0.45, x: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 24 }}>
            <span style={{ fontSize: 64, color: canAttack ? '#B22222' : 'var(--text-muted)', lineHeight: 1 }}>!</span>
            <div className="text-center">
              <h2 className="font-ui font-black uppercase"
                style={{ fontSize: 'clamp(32px, 4vw, 48px)', color: canAttack ? '#B22222' : 'var(--text-muted)', letterSpacing: '0.02em', lineHeight: 1.1 }}>
                KÌM HÃM
              </h2>
              <p className="font-ui mt-3" style={{ fontSize: '16px', color: 'var(--text-dim)', lineHeight: 1.55 }}>
                Phá vỡ chuỗi cung ứng đối thủ,<br />gây thiệt hại nặng nề
              </p>
              <p className="font-mono mt-4" style={{ fontSize: '15px', color: canAttack ? '#B22222' : 'var(--text-muted)', fontWeight: 700 }}>
                {canAttack ? '−5 GDP (mình) · −10 đến 15 GDP (đối thủ)' : 'Cần ít nhất 5 GDP để thực hiện'}
              </p>
            </div>
            {!canAttack && (
              <div className="absolute inset-0 flex items-center justify-center"
                style={{ background: 'rgba(15,13,11,0.5)', backdropFilter: 'blur(2px)' }}>
                <span className="font-ui font-bold" style={{ fontSize: '16px', color: 'var(--text-muted)',
                  background: 'var(--bg-raised)', border: '1px solid var(--border)', padding: '8px 20px' }}>
                  KHÔNG ĐỦ GDP
                </span>
              </div>
            )}
          </motion.button>
        </div>
      </main>

      <AnimatePresence>
        {attackModalOpen && (
          <AttackModal teams={teams} currentTeam={currentTeam}
            onAttack={(id) => { playSound('attack'); executeAttack(id) }}
            onClose={closeAttackModal} />
        )}
      </AnimatePresence>
    </div>
  )
}

function AttackModal({ teams, currentTeam, onAttack, onClose }: {
  teams: Team[]; currentTeam: Team | undefined
  onAttack: (id: number) => void; onClose: () => void
}) {
  const targets = [...teams].filter(t => t.id !== currentTeam?.id).sort((a, b) => b.score - a.score)
  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.78)', backdropFilter: 'blur(8px)' }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="glass-modal w-full max-w-md" style={{ padding: '32px' }}
        initial={{ scale: 0.9, y: 18 }} animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 18 }} transition={{ type: 'spring', stiffness: 290, damping: 28 }}>
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="label" style={{ color: '#c0392b', letterSpacing: '0.14em' }}>KÌM HÃM · CHỌN MỤC TIÊU</p>
            <h3 className="font-ui font-black" style={{ fontSize: '24px', color: 'var(--text)', marginTop: 6 }}>
              Đội nào bị kìm hãm?
            </h3>
            <p className="font-ui mt-1.5" style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
              Bạn mất 5 GDP · Đối thủ mất 10–15 GDP
            </p>
          </div>
          <button onClick={onClose} style={{ color: 'var(--text-muted)', fontSize: 26, cursor: 'pointer', background: 'none', border: 'none', lineHeight: 1 }}>×</button>
        </div>
        <hr className="rule mb-2" />
        {targets.map((team, i) => (
          <motion.button key={team.id} onClick={() => onAttack(team.id)}
            className="w-full flex justify-between items-center px-4 py-4 text-left cursor-pointer"
            style={{ background: 'transparent', border: 'none', borderBottom: '1px solid var(--border)' }}
            whileHover={{ background: 'rgba(178,34,34,0.09)', paddingLeft: 24 }}
            initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
            <span className="font-ui font-bold" style={{ fontSize: '20px', color: 'var(--text)' }}>{team.name}</span>
            <span className="font-mono font-black tabular-nums" style={{ fontSize: '22px', color: 'var(--score-gold)' }}>
              {team.score} GDP
            </span>
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  )
}
