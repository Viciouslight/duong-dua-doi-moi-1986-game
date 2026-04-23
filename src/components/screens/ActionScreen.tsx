'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '@/store/gameStore'
import { playSound } from '@/lib/audio'
import MiniLeaderboard from '@/components/ui/MiniLeaderboard'
import type { Team } from '@/store/gameStore'

export default function ActionScreen() {
  const {
    teams,
    currentTurnIndex,
    currentRound,
    executeBoost,
    openAttackModal,
    attackModalOpen,
    closeAttackModal,
    executeAttack,
    lastAttackedTargetId,
  } = useGameStore()

  const currentTeam = teams[currentTurnIndex]
  const validTargets = [...teams]
    .filter((team) => team.id !== currentTeam?.id && team.score > 0 && team.id !== lastAttackedTargetId)
    .sort((a, b) => b.score - a.score)

  const canAttack = (currentTeam?.score ?? 0) >= 8 && validTargets.length > 0
  const boostText = currentRound === 4 ? '+15-22 điểm GDP' : '+12-18 điểm GDP'
  const attackText = currentRound === 4
    ? '-8 điểm GDP (mình) · -20 đến 28 điểm GDP (đối thủ)'
    : '-8 điểm GDP (mình) · -15 đến 22 điểm GDP (đối thủ)'

  return (
    <div className="relative min-h-[100dvh] flex" style={{ background: 'var(--bg-ink)' }}>
      <div className="grain" />

      <aside
        className="relative z-10 flex-shrink-0 flex flex-col"
        style={{ width: '260px', background: 'var(--bg-panel)', borderRight: '1px solid var(--border)' }}
      >
        <div className="px-5 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
          <p className="font-ui font-bold" style={{ fontSize: '12px', color: 'var(--text)' }}>
            1986: DUONG DUA DOI MOI
          </p>
        </div>
        <div className="px-5 py-5" style={{ borderBottom: '1px solid var(--border)' }}>
          <p className="label mb-2" style={{ fontSize: '10px' }}>DANG HANH DONG</p>
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center font-ui font-black flex-shrink-0"
              style={{ background: 'var(--red-subtle)', border: '2px solid var(--red)', color: 'var(--text)', fontSize: '16px' }}
            >
              {currentTeam?.name.slice(0, 2).toUpperCase() ?? 'NH'}
            </div>
            <div>
              <p className="font-ui font-bold" style={{ fontSize: '18px', color: 'var(--text)', lineHeight: 1.25 }}>
                {currentTeam?.name ?? '-'}
              </p>
              <p className="label" style={{ fontSize: '10px' }}>
                VONG {currentRound} · LUOT {currentTurnIndex + 1}/{teams.length}
              </p>
            </div>
          </div>
          <div
            className="flex justify-between items-baseline px-4 py-3"
            style={{ background: 'var(--bg-desk)', border: '1px solid var(--border)' }}
          >
            <span className="label" style={{ fontSize: '10px' }}>DIEM GDP</span>
            <span className="font-mono font-black tabular-nums" style={{ fontSize: '40px', color: 'var(--score-up)', lineHeight: 1 }}>
              {currentTeam?.score ?? 0}
            </span>
          </div>
        </div>
        <div className="flex-1 overflow-hidden" style={{ borderTop: '1px solid var(--border)' }}>
          <MiniLeaderboard />
        </div>
      </aside>

      <main className="relative z-10 flex-1 flex flex-col px-8 py-6">
        <motion.p
          className="font-ui font-bold text-center mb-5"
          style={{ fontSize: '16px', color: 'var(--text-dim)', letterSpacing: '0.06em', textTransform: 'uppercase' }}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {currentTeam?.name} · Chon hanh dong chien luoc
        </motion.p>

        {currentRound === 4 && (
          <motion.div
            className="mb-5 px-5 py-3 text-center"
            style={{ background: 'rgba(192,57,43,0.1)', border: '1px solid rgba(192,57,43,0.35)' }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="font-ui font-black uppercase" style={{ fontSize: '18px', color: '#e8340a', letterSpacing: '0.08em' }}>
              Doi Moi Bung No
            </p>
            <p className="font-ui mt-1" style={{ fontSize: '14px', color: 'var(--text-dim)' }}>
              Round 4 tang boost, attack va growth de tao co hoi lat keo.
            </p>
          </motion.div>
        )}

        <div className="grid grid-cols-2 gap-6 flex-1">
          <motion.button
            onClick={() => {
              playSound('boost')
              executeBoost()
            }}
            className="relative flex flex-col items-center justify-center gap-6"
            style={{ background: 'var(--bg-surface)', border: '1px solid rgba(200,151,30,0.3)', cursor: 'pointer', padding: '40px 32px' }}
            whileHover={{ background: 'rgba(200,151,30,0.09)', borderColor: '#c8971e', y: -3 }}
            whileTap={{ scale: 0.98, y: 0 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 24 }}
          >
            <span style={{ fontSize: 64, color: '#c8971e', lineHeight: 1 }}>+</span>
            <div className="text-center">
              <h2
                className="font-ui font-black uppercase"
                style={{ fontSize: 'clamp(32px, 4vw, 48px)', color: '#c8971e', letterSpacing: '0.02em', lineHeight: 1.1 }}
              >
                Doi Moi
              </h2>
              <p className="font-ui mt-3" style={{ fontSize: '16px', color: 'var(--text-dim)', lineHeight: 1.55 }}>
                Tu tang diem GDP de mo rong phat trien
                <br />
                va tao loi the an toan.
              </p>
              <p className="font-mono mt-4" style={{ fontSize: '15px', color: '#c8971e', fontWeight: 700 }}>
                {boostText}
              </p>
              <p className="font-ui mt-2" style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                Team dang thap nhat duoc boost them 50%.
              </p>
            </div>
          </motion.button>

          <motion.button
            onClick={canAttack ? () => {
              playSound('tick')
              openAttackModal()
            } : undefined}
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
            initial={{ opacity: canAttack ? 0 : 0.45, x: 20 }}
            animate={{ opacity: canAttack ? 1 : 0.45, x: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 24 }}
          >
            <span style={{ fontSize: 64, color: canAttack ? '#B22222' : 'var(--text-muted)', lineHeight: 1 }}>!</span>
            <div className="text-center">
              <h2
                className="font-ui font-black uppercase"
                style={{ fontSize: 'clamp(32px, 4vw, 48px)', color: canAttack ? '#B22222' : 'var(--text-muted)', letterSpacing: '0.02em', lineHeight: 1.1 }}
              >
                Canh Tranh
              </h2>
              <p className="font-ui mt-3" style={{ fontSize: '16px', color: 'var(--text-dim)', lineHeight: 1.55 }}>
                Tan cong doi khac de rut ngan khoang cach
                <br />
                va tao bien dong bang xep hang.
              </p>
              <p className="font-mono mt-4" style={{ fontSize: '15px', color: canAttack ? '#B22222' : 'var(--text-muted)', fontWeight: 700 }}>
                {canAttack ? attackText : 'Can it nhat 8 diem GDP va 1 muc tieu hop le'}
              </p>
              <p className="font-ui mt-2" style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                Damage bi dieu chinh theo vi tri, focus va anti-bully.
              </p>
            </div>
            {!canAttack && (
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ background: 'rgba(15,13,11,0.5)', backdropFilter: 'blur(2px)' }}
              >
                <span
                  className="font-ui font-bold"
                  style={{
                    fontSize: '16px',
                    color: 'var(--text-muted)',
                    background: 'var(--bg-raised)',
                    border: '1px solid var(--border)',
                    padding: '8px 20px',
                  }}
                >
                  KHONG THE TAN CONG
                </span>
              </div>
            )}
          </motion.button>
        </div>
      </main>

      <AnimatePresence>
        {attackModalOpen && (
          <AttackModal
            teams={validTargets}
            currentRound={currentRound}
            onAttack={(id) => {
              playSound('attack')
              executeAttack(id)
            }}
            onClose={closeAttackModal}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

function AttackModal({
  teams,
  currentRound,
  onAttack,
  onClose,
}: {
  teams: Team[]
  currentRound: number
  onAttack: (id: number) => void
  onClose: () => void
}) {
  const attackHint = currentRound === 4
    ? 'Ban mat 8 diem GDP · Doi thu mat 20-28 diem GDP truoc modifier'
    : 'Ban mat 8 diem GDP · Doi thu mat 15-22 diem GDP truoc modifier'

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.78)', backdropFilter: 'blur(8px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="glass-modal w-full max-w-md"
        style={{ padding: '32px' }}
        initial={{ scale: 0.9, y: 18 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 18 }}
        transition={{ type: 'spring', stiffness: 290, damping: 28 }}
      >
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="label" style={{ color: '#c0392b', letterSpacing: '0.14em' }}>CANH TRANH · CHON MUC TIEU</p>
            <h3 className="font-ui font-black" style={{ fontSize: '24px', color: 'var(--text)', marginTop: 6 }}>
              Doi nao se bi tac dong?
            </h3>
            <p className="font-ui mt-1.5" style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
              {attackHint}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{ color: 'var(--text-muted)', fontSize: 26, cursor: 'pointer', background: 'none', border: 'none', lineHeight: 1 }}
          >
            x
          </button>
        </div>
        <hr className="rule mb-2" />
        {teams.length === 0 ? (
          <div className="px-4 py-6 text-center">
            <p className="font-ui" style={{ fontSize: '15px', color: 'var(--text-muted)' }}>
              Khong con muc tieu hop le trong luot nay.
            </p>
          </div>
        ) : (
          teams.map((team, i) => (
            <motion.button
              key={team.id}
              onClick={() => onAttack(team.id)}
              className="w-full flex justify-between items-center px-4 py-4 text-left cursor-pointer"
              style={{ background: 'transparent', border: 'none', borderBottom: '1px solid var(--border)' }}
              whileHover={{ background: 'rgba(178,34,34,0.09)', paddingLeft: 24 }}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <span className="font-ui font-bold" style={{ fontSize: '20px', color: 'var(--text)' }}>
                {team.name}
              </span>
              <span className="font-mono font-black tabular-nums" style={{ fontSize: '22px', color: 'var(--score-gold)' }}>
                {team.score} GDP
              </span>
            </motion.button>
          ))
        )}
      </motion.div>
    </motion.div>
  )
}
