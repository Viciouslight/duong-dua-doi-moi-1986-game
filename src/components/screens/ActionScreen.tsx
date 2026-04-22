'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Sun, AlertCircle, AlertTriangle, X, Info } from 'lucide-react'
import { useGameStore } from '@/store/gameStore'
import MiniLeaderboard from '@/components/ui/MiniLeaderboard'
import type { Team } from '@/store/gameStore'

export default function ActionScreen() {
  const { teams, currentTurnIndex, currentRound, executeBoost, openAttackModal, attackModalOpen, closeAttackModal, executeAttack } =
    useGameStore()

  const currentTeam = teams[currentTurnIndex]
  const canAttack = (currentTeam?.score ?? 0) >= 5
  const maxScore = Math.max(...teams.map((t) => t.score), 1)
  const resourcePct = Math.min(Math.round(((currentTeam?.score ?? 0) / maxScore) * 100), 100)

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-surface)' }}>

      {/* ── Sidebar ─────────────────────────────────────────────────── */}
      <aside
        className="w-60 flex-shrink-0 flex flex-col"
        style={{
          background: 'rgba(0,0,0,0.55)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRight: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div className="px-5 py-4 border-b border-white/5">
          <p className="font-stamp text-xs crt-glow tracking-widest">1986: THE GREAT REFORM</p>
        </div>

        <div className="px-5 py-5 border-b border-white/5 flex flex-col items-center gap-2 text-center">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center font-stamp text-base border-2"
            style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.15)', color: 'var(--color-text)' }}
          >
            {currentTeam?.name.slice(0, 2).toUpperCase() ?? '??'}
          </div>
          <p className="font-stamp text-sm" style={{ color: 'var(--color-text)' }}>OFFICIAL BUREAU</p>
          <p className="font-terminal text-xs" style={{ color: 'var(--color-text-muted)' }}>
            VÒNG {currentRound} · LƯỢT {currentTurnIndex + 1}/{teams.length}
          </p>
        </div>

        <nav className="py-4 space-y-0.5 px-3">
          {[
            { label: 'DASHBOARD', icon: '▦', active: false },
            { label: 'TRIVIA', icon: '?', active: false },
            { label: 'STRATEGY', icon: '⚔', active: true },
            { label: 'RANKINGS', icon: '▲', active: false },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 px-3 py-2.5 font-stamp text-xs tracking-wider rounded-sm"
              style={{
                background: item.active ? 'rgba(255,176,0,0.15)' : 'transparent',
                color: item.active ? 'var(--color-amber)' : 'var(--color-text-muted)',
              }}
            >
              <span style={{ minWidth: 16 }}>{item.icon}</span>
              {item.label}
            </div>
          ))}
        </nav>

        <div className="flex-1 border-t border-white/5">
          <MiniLeaderboard />
        </div>
      </aside>

      {/* ── Main ─────────────────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col px-8 py-6">

        {/* Status bars */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <StatusBar
            label="RESOURCES"
            value={`${currentTeam?.score ?? 0} GDP`}
            pct={resourcePct}
            barColor="linear-gradient(90deg, #FFB000, #ffe566)"
            glowColor="rgba(255,176,0,0.4)"
            icon={<span className="text-amber-400 text-sm">📋</span>}
          />
          <StatusBar
            label="STABILITY"
            value={canAttack ? `STABLE (${resourcePct}%)` : 'CRITICAL — CANNOT ATTACK'}
            pct={canAttack ? resourcePct : 15}
            barColor={canAttack ? "linear-gradient(90deg, #e57373, #ff6b6b)" : "var(--color-red)"}
            glowColor="rgba(178,34,34,0.3)"
            icon={<AlertTriangle size={14} style={{ color: canAttack ? '#e57373' : 'var(--color-red-bright)' }} />}
            danger={!canAttack}
          />
        </div>

        {/* Action cards */}
        <div className="flex-1 grid grid-cols-2 gap-6 relative min-h-0">

          {/* VS badge */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-10
                       rounded-full flex items-center justify-center font-stamp text-xs"
            style={{ background: 'var(--color-surface-high)', border: '2px solid rgba(255,255,255,0.15)', color: 'var(--color-text-muted)', zIndex: 10 }}
          >
            VS
          </div>

          {/* MỞ CỬA */}
          <ActionCard
            tag="ACT_01"
            icon={<Sun size={44} className="amber-glow" />}
            iconRingColor="var(--color-amber)"
            glowColor="rgba(255,176,0,0.3)"
            borderActiveColor="rgba(255,176,0,0.6)"
            title="MỞ CỬA"
            titleColor="var(--color-amber)"
            titleGlow="rgba(255,176,0,0.5)"
            desc="Khởi xướng cải cách thị trường. Tăng resources, rủi ro thấp."
            statText="+RANDOM(10–15) GDP"
            statColor="var(--color-crt-green)"
            disabled={false}
            onClick={executeBoost}
          />

          {/* LẠM PHÁT */}
          <ActionCard
            tag="ACT_02"
            icon={<AlertCircle size={44} style={{ color: canAttack ? '#ff6464' : 'rgba(150,150,150,0.4)' }} />}
            iconRingColor={canAttack ? '#ff6464' : 'rgba(150,150,150,0.3)'}
            glowColor="rgba(255,80,80,0.3)"
            borderActiveColor="rgba(255,80,80,0.7)"
            title="LẠM PHÁT"
            titleColor={canAttack ? '#ff6464' : 'rgba(150,150,150,0.4)'}
            titleGlow="rgba(255,80,80,0.5)"
            desc="Phá giá tiền tệ cưỡng bức. Thiệt hại nặng cho mục tiêu, rủi ro cao."
            statText={canAttack ? `−5 GDP (bản thân) · −RANDOM(10–15) GDP (mục tiêu)` : 'CẦN ≥5 GDP ĐỂ THỰC HIỆN'}
            statColor={canAttack ? '#ff8080' : 'rgba(150,150,150,0.5)'}
            disabled={!canAttack}
            onClick={canAttack ? openAttackModal : undefined}
            lockedLabel="LOCKED"
          />
        </div>

        {/* Instruction */}
        <div
          className="mt-5 flex items-center gap-3 px-4 py-3"
          style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.06)', backdropFilter: 'blur(8px)' }}
        >
          <Info size={14} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
          <p className="font-terminal text-xs" style={{ color: 'var(--color-text-muted)' }}>
            Đang chờ chỉ thị chính thức. Lựa chọn là không thể thay đổi và sẽ được ghi vào sổ cái nhà nước.
          </p>
        </div>
      </main>

      {/* Attack target modal */}
      <AnimatePresence>
        {attackModalOpen && (
          <AttackModal teams={teams} currentTeam={currentTeam} onAttack={executeAttack} onClose={closeAttackModal} />
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Subcomponents ──────────────────────────────────────────────────────────

function StatusBar({
  label, value, pct, barColor, glowColor, icon, danger = false,
}: {
  label: string; value: string; pct: number; barColor: string; glowColor: string
  icon: React.ReactNode; danger?: boolean
}) {
  return (
    <div
      className="px-4 py-3"
      style={{
        background: 'rgba(0,0,0,0.4)',
        border: `1px solid ${danger ? 'rgba(178,34,34,0.5)' : 'rgba(255,255,255,0.07)'}`,
        backdropFilter: 'blur(8px)',
      }}
    >
      <div className="flex justify-between items-center mb-2">
        <span className="font-terminal text-xs" style={{ color: 'var(--color-text-dim)' }}>{label}</span>
        {icon}
      </div>
      <p className="font-mono text-sm font-bold mb-2" style={{ color: danger ? 'var(--color-red-bright)' : 'var(--color-amber)' }}>
        {value}
      </p>
      <div className="h-1.5" style={{ background: 'rgba(255,255,255,0.07)' }}>
        <motion.div
          className="h-full"
          style={{ background: barColor, boxShadow: `0 0 8px ${glowColor}` }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8 }}
        />
      </div>
    </div>
  )
}

function ActionCard({
  tag, icon, iconRingColor, glowColor, borderActiveColor, title, titleColor, titleGlow,
  desc, statText, statColor, disabled, onClick, lockedLabel,
}: {
  tag: string; icon: React.ReactNode; iconRingColor: string; glowColor: string
  borderActiveColor: string; title: string; titleColor: string; titleGlow: string
  desc: string; statText: string; statColor: string; disabled: boolean
  onClick?: () => void; lockedLabel?: string
}) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className="relative flex flex-col items-center justify-center gap-5 p-8 text-center outline-none"
      style={{
        background: 'rgba(0,0,0,0.45)',
        border: `2px solid ${disabled ? 'rgba(100,100,100,0.15)' : `${iconRingColor}40`}`,
        backdropFilter: 'blur(12px)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.55 : 1,
      }}
      whileHover={!disabled ? {
        borderColor: borderActiveColor,
        boxShadow: `0 0 40px ${glowColor}, 0 0 80px ${glowColor}40, inset 0 0 30px ${glowColor}10`,
        scale: 1.01,
      } : {}}
      whileTap={!disabled ? { scale: 0.97 } : {}}
      transition={{ duration: 0.2 }}
    >
      <div className="w-full flex justify-between items-start">
        <span className="font-terminal text-xs" style={{ color: 'var(--color-text-muted)' }}>{tag}</span>
        {disabled && <span className="font-terminal text-xs" style={{ color: 'rgba(150,150,150,0.5)' }}>⚠</span>}
      </div>

      <div
        className="w-24 h-24 rounded-full flex items-center justify-center"
        style={{
          border: `3px solid ${iconRingColor}`,
          boxShadow: disabled ? 'none' : `0 0 20px ${glowColor}, 0 0 40px ${glowColor}60`,
        }}
      >
        {icon}
      </div>

      <div>
        <h2
          className="font-stamp text-3xl md:text-4xl tracking-widest"
          style={{
            color: titleColor,
            textShadow: disabled ? 'none' : `0 0 8px ${titleGlow}, 0 0 20px ${titleGlow}60`,
          }}
        >
          {title}
        </h2>
        <p className="font-document text-sm mt-2 leading-relaxed max-w-xs mx-auto" style={{ color: 'var(--color-text-dim)' }}>
          {desc}
        </p>
        <p className="font-mono text-xs mt-3" style={{ color: statColor }}>
          {statText}
        </p>
      </div>

      {disabled && lockedLabel && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(2px)' }}
        >
          <span className="font-stamp text-sm px-4 py-2" style={{ background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--color-text-muted)' }}>
            {lockedLabel}
          </span>
        </div>
      )}
    </motion.button>
  )
}

function AttackModal({
  teams, currentTeam, onAttack, onClose,
}: {
  teams: Team[]
  currentTeam: Team | undefined
  onAttack: (targetId: number) => void
  onClose: () => void
}) {
  const targets = [...teams]
    .filter((t: Team) => t.id !== currentTeam?.id)
    .sort((a, b) => b.score - a.score)

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="w-full max-w-md"
        style={{
          background: 'rgba(20,19,19,0.92)',
          border: '1px solid rgba(255,80,80,0.35)',
          backdropFilter: 'blur(24px)',
          boxShadow: '0 0 60px rgba(178,34,34,0.25), 0 40px 80px rgba(0,0,0,0.6)',
          padding: '24px',
        }}
        initial={{ scale: 0.88, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.88, opacity: 0, y: 20 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      >
        <div className="flex justify-between items-start mb-5">
          <div>
            <p className="font-terminal text-xs mb-1" style={{ color: '#ff6464' }}>⚠ LẠM PHÁT — KÌM HÃM</p>
            <h3 className="font-stamp text-xl" style={{ color: 'var(--color-text)' }}>CHỌN MỤC TIÊU</h3>
            <p className="font-terminal text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
              CHI PHÍ: −5 GDP (bạn) · THIỆT HẠI: −10~15 GDP (mục tiêu)
            </p>
          </div>
          <button onClick={onClose} className="cursor-pointer p-1" style={{ color: 'var(--color-text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        <div className="space-y-2">
          {targets.map((team: Team, i: number) => (
            <motion.button
              key={team.id}
              onClick={() => onAttack(team.id)}
              className="w-full flex justify-between items-center px-4 py-3 cursor-pointer"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
              whileHover={{
                background: 'rgba(178,34,34,0.15)',
                borderColor: 'rgba(178,34,34,0.5)',
                x: 4,
              }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs w-5" style={{ color: 'var(--color-text-muted)' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-document text-sm" style={{ color: 'var(--color-text)' }}>{team.name}</span>
              </div>
              <span className="font-mono text-sm font-bold" style={{ color: 'var(--color-amber)' }}>
                {team.score} GDP
              </span>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
