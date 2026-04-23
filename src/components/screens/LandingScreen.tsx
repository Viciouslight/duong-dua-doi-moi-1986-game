'use client'

import { motion } from 'framer-motion'
import { useGameStore } from '@/store/gameStore'
import { playSound } from '@/lib/audio'

export default function LandingScreen() {
  const setPhase = useGameStore((s) => s.setPhase)

  return (
    <div className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'var(--bg-ink)' }}>
      <div className="grain" />
      <div className="lamp-light" />
      <div className="fixed inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 40% 34% at 50% 44%, rgba(210,165,75,0.15) 0%, transparent 100%)' }} />

      <div className="relative z-10 flex flex-col items-center text-center gap-7 px-6 max-w-2xl w-full">
        <motion.p className="label" style={{ letterSpacing: '0.22em' }}
          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          HỒ SƠ LƯU TRỮ TỐI MẬT · KỲ HỌP ĐẠI HỘI VI · 1986
        </motion.p>

        <motion.div className="red-frame"
          initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.15, type: 'spring', stiffness: 140, damping: 18 }}>
          <h1 className="font-ui font-black uppercase"
            style={{ fontSize: 'clamp(42px, 6vw, 76px)', color: '#e8340a', letterSpacing: '0.04em', lineHeight: 1.1,
              textShadow: '2px 2px 0 rgba(0,0,0,0.55)' }}>
            1986:<br />ĐƯỜNG ĐUA<br />ĐỔI MỚI
          </h1>
        </motion.div>

        <motion.div className="w-full max-w-md" style={{ borderLeft: '3px solid var(--red)', paddingLeft: 16 }}
          initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
          <p className="font-serif text-lg italic" style={{ color: 'var(--text-dim)', lineHeight: 1.65 }}>
            &ldquo;Nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật&rdquo;
          </p>
          <p className="label mt-1.5" style={{ fontSize: '9px', letterSpacing: '0.18em' }}>
            VĂN KIỆN ĐẠI HỘI ĐẠI BIỂU TOÀN QUỐC LẦN THỨ VI
          </p>
        </motion.div>

        <motion.button className="btn-primary"
          style={{ fontSize: '18px', padding: '18px 48px', letterSpacing: '0.1em' }}
          onClick={() => { playSound('tick'); setPhase('SETUP') }}
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          whileTap={{ scale: 0.97 }}>
          ▶ BẮT ĐẦU
        </motion.button>
      </div>
    </div>
  )
}
