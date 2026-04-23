'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '@/store/gameStore'
import { playSound } from '@/lib/audio'

const DEFAULT = ['Nhóm 1', 'Nhóm 2', 'Nhóm 3', 'Nhóm 4', 'Nhóm 5', 'Nhóm 7']

export default function SetupScreen() {
  const { setTeamNames, startGame, setPhase } = useGameStore()
  const [names, setNames] = useState<string[]>(DEFAULT)

  function update(i: number, v: string) {
    const n = [...names]; n[i] = v; setNames(n)
  }

  function handleStart() {
    setTeamNames(names)
    playSound('tick')
    startGame()
  }

  return (
    <div className="relative min-h-[100dvh] flex flex-col items-center justify-center px-6 py-12"
      style={{ background: 'var(--bg-ink)' }}>
      <div className="grain" />
      <div className="lamp-light" />

      <div className="relative z-10 w-full max-w-xl">
        <motion.div className="text-center mb-8"
          initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <p className="label mb-3" style={{ letterSpacing: '0.2em' }}>
            THIẾT LẬP ĐỘI CHƠI
          </p>
          <h1 className="font-ui font-black uppercase"
            style={{ fontSize: 'clamp(30px, 4.5vw, 50px)', color: '#e8340a', letterSpacing: '0.05em',
              textShadow: '2px 2px 0 rgba(0,0,0,0.5)' }}>
            NHẬP TÊN 6 ĐỘI
          </h1>
          <p className="font-ui mt-2" style={{ fontSize: '15px', color: 'var(--text-dim)' }}>
            Điền tên các đội tham gia cuộc đua Đổi Mới 1986.
          </p>
        </motion.div>

        <motion.div className="grid grid-cols-2 gap-3 mb-7"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          {names.map((name, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i + 0.15 }}>
              <p className="label mb-1.5" style={{ fontSize: '9px', letterSpacing: '0.14em' }}>
                ĐỘI {String(i + 1).padStart(2, '0')}
              </p>
              <input
                type="text" value={name} maxLength={24}
                placeholder={`Nhóm ${i + 1}`}
                onChange={(e) => update(i, e.target.value)}
                className="field" style={{ fontSize: '17px', fontWeight: 700 }}
              />
            </motion.div>
          ))}
        </motion.div>

        <hr className="rule mb-7" />

        <motion.div className="flex items-center justify-center gap-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          <button className="btn-outline" onClick={() => setPhase('LANDING')}>
            ← QUAY LẠI
          </button>
          <motion.button className="btn-primary" style={{ fontSize: '16px', padding: '14px 36px' }}
            onClick={handleStart} whileTap={{ scale: 0.97 }}>
            BẮT ĐẦU →
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
