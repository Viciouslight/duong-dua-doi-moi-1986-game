'use client'

import { useGameStore } from '@/store/gameStore'
import { motion, AnimatePresence, Variants } from 'framer-motion'
import LandingScreen from '@/components/screens/LandingScreen'
import SetupScreen from '@/components/screens/SetupScreen'
import TriviaScreen from '@/components/screens/TriviaScreen'
import ActionScreen from '@/components/screens/ActionScreen'
import LeaderboardScreen from '@/components/screens/LeaderboardScreen'
import VictoryScreen from '@/components/screens/VictoryScreen'

const screenVariants: Variants = {
  initial: { opacity: 0, y: 16, filter: 'blur(4px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.4, ease: 'easeOut' } },
  exit:    { opacity: 0, y: -12, filter: 'blur(4px)', transition: { duration: 0.25, ease: 'easeIn' } },
}

export default function Home() {
  const gamePhase = useGameStore((s) => s.gamePhase)

  return (
    <>
      {/* CRT + grain overlays */}
      <div className="crt-overlay" />
      <div className="grain-overlay" />

      <div className="min-h-screen w-full flex flex-col" style={{ background: 'var(--color-surface)' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={gamePhase}
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="flex-1 flex flex-col"
            style={{ minHeight: '100vh' }}
          >
            {gamePhase === 'LANDING'     && <LandingScreen />}
            {gamePhase === 'SETUP'       && <SetupScreen />}
            {gamePhase === 'TRIVIA'      && <TriviaScreen />}
            {gamePhase === 'ACTION'      && <ActionScreen />}
            {gamePhase === 'LEADERBOARD' && <LeaderboardScreen />}
            {gamePhase === 'VICTORY'     && <VictoryScreen />}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  )
}
