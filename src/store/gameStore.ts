import { create } from 'zustand'
import { questions as questionBank } from '@/data/questionsData'

export interface Team {
  id: number
  name: string
  score: number
  prevScore?: number
}

export type GamePhase = 'LANDING' | 'SETUP' | 'TRIVIA' | 'ACTION' | 'LEADERBOARD' | 'VICTORY'

interface FloatingText {
  id: number
  teamId: number
  text: string
  color: string
}

interface GameStore {
  teams: Team[]
  currentRound: number
  currentTurnIndex: number
  gamePhase: GamePhase
  currentQuestionIndex: number
  triviaAnswered: boolean
  floatingTexts: FloatingText[]
  shakeTeamId: number | null
  attackModalOpen: boolean

  setTeamNames: (names: string[]) => void
  startGame: () => void
  submitAnswer: (isCorrect: boolean) => void
  executeBoost: () => void
  openAttackModal: () => void
  closeAttackModal: () => void
  executeAttack: (targetId: number) => void
  nextRound: () => void
  resetGame: () => void
  setPhase: (phase: GamePhase) => void
  addFloatingText: (teamId: number, text: string, color: string) => void
  clearFloatingText: (id: number) => void
  clearShake: () => void
}

const INITIAL_SCORE = 20
const TOTAL_ROUNDS = 4
const AUTO_GROWTH = 5
const CORRECT_BONUS = 10
const BOOST_MIN = 10
const BOOST_MAX = 15
const ATTACK_COST = 5
const ATTACK_MIN = 10
const ATTACK_MAX = 15

let floatingId = 0

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function questionsForRound(round: number) {
  const pool = questionBank.filter((q) => q.round === round)
  return pool.length > 0 ? pool : questionBank
}

function defaultTeams(): Team[] {
  return Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    name: `Nhóm ${i + 1}`,
    score: INITIAL_SCORE,
  }))
}

export const useGameStore = create<GameStore>((set, get) => {
  // ── shared: advance to next turn or end of round ──────────────────────
  function advanceTurn(updatedTeams: Team[]) {
    const { currentTurnIndex, currentRound } = get()
    const isLast = currentTurnIndex >= updatedTeams.length - 1

    if (isLast) {
      const grownTeams = updatedTeams.map((t) => ({
        ...t,
        prevScore: t.score,
        score: t.score + AUTO_GROWTH,
      }))
      set({
        teams: grownTeams,
        triviaAnswered: false,
        currentQuestionIndex: 0,
        attackModalOpen: false,
        gamePhase: currentRound >= TOTAL_ROUNDS ? 'VICTORY' : 'LEADERBOARD',
      })
    } else {
      const nextIdx = currentTurnIndex + 1
      const pool = questionsForRound(currentRound)
      set({
        teams: updatedTeams,
        triviaAnswered: false,
        gamePhase: 'TRIVIA',
        currentTurnIndex: nextIdx,
        currentQuestionIndex: nextIdx % pool.length,
        attackModalOpen: false,
      })
    }
  }

  // ── floating text helper ───────────────────────────────────────────────
  function addFloat(teamId: number, text: string, color: string) {
    const id = ++floatingId
    set((s) => ({ floatingTexts: [...s.floatingTexts, { id, teamId, text, color }] }))
    setTimeout(
      () => set((s) => ({ floatingTexts: s.floatingTexts.filter((f) => f.id !== id) })),
      1800,
    )
  }

  return {
    teams: defaultTeams(),
    currentRound: 1,
    currentTurnIndex: 0,
    gamePhase: 'LANDING',
    currentQuestionIndex: 0,
    triviaAnswered: false,
    floatingTexts: [],
    shakeTeamId: null,
    attackModalOpen: false,

    // ── Setup ────────────────────────────────────────────────────────────
    setTeamNames: (names) =>
      set({
        teams: names.map((name, i) => ({
          id: i + 1,
          name: name.trim() || `Nhóm ${i + 1}`,
          score: INITIAL_SCORE,
        })),
      }),

    startGame: () =>
      set({
        gamePhase: 'TRIVIA',
        currentRound: 1,
        currentTurnIndex: 0,
        currentQuestionIndex: 0,
        triviaAnswered: false,
      }),

    // ── SCORING LOGIC (CRITICAL) ─────────────────────────────────────────
    // Correct  → +10 immediately → ACTION phase
    // Wrong    → unchanged       → next team
    submitAnswer: (isCorrect) => {
      const { teams, currentTurnIndex } = get()
      const team = teams[currentTurnIndex]
      if (!team) return

      if (isCorrect) {
        const updated = teams.map((t) =>
          t.id === team.id ? { ...t, prevScore: t.score, score: t.score + CORRECT_BONUS } : t,
        )
        addFloat(team.id, `+${CORRECT_BONUS} GDP`, '#32CD32')
        set({ teams: updated, triviaAnswered: true, gamePhase: 'ACTION' })
      } else {
        set({ triviaAnswered: false })
        advanceTurn(teams)
      }
    },

    // ── Action: Boost ────────────────────────────────────────────────────
    executeBoost: () => {
      const { teams, currentTurnIndex } = get()
      const amount = rand(BOOST_MIN, BOOST_MAX)
      const team = teams[currentTurnIndex]
      const updated = teams.map((t) =>
        t.id === team.id ? { ...t, prevScore: t.score, score: t.score + amount } : t,
      )
      addFloat(team.id, `+${amount} GDP`, '#FFB000')
      set({ teams: updated })
      advanceTurn(updated)
    },

    // ── Action: Attack ───────────────────────────────────────────────────
    openAttackModal: () => set({ attackModalOpen: true }),
    closeAttackModal: () => set({ attackModalOpen: false }),

    executeAttack: (targetId) => {
      const { teams, currentTurnIndex } = get()
      const attacker = teams[currentTurnIndex]
      if (!attacker || attacker.score < ATTACK_COST) return

      const damage = rand(ATTACK_MIN, ATTACK_MAX)
      const updated = teams.map((t) => {
        if (t.id === attacker.id) return { ...t, prevScore: t.score, score: t.score - ATTACK_COST }
        if (t.id === targetId)
          return { ...t, prevScore: t.score, score: Math.max(0, t.score - damage) }
        return t
      })

      addFloat(attacker.id, `-${ATTACK_COST} GDP`, '#FFB000')
      addFloat(targetId, `-${damage} GDP`, '#FF4444')
      set({ shakeTeamId: targetId, attackModalOpen: false, teams: updated })
      setTimeout(() => set({ shakeTeamId: null }), 700)
      advanceTurn(updated)
    },

    // ── Flow ─────────────────────────────────────────────────────────────
    nextRound: () =>
      set((s) => ({
        currentRound: s.currentRound + 1,
        currentTurnIndex: 0,
        gamePhase: 'TRIVIA',
        triviaAnswered: false,
        currentQuestionIndex: 0,
      })),

    resetGame: () =>
      set({
        teams: defaultTeams(),
        currentRound: 1,
        currentTurnIndex: 0,
        gamePhase: 'LANDING',
        currentQuestionIndex: 0,
        triviaAnswered: false,
        floatingTexts: [],
        shakeTeamId: null,
        attackModalOpen: false,
      }),

    setPhase: (phase) => set({ gamePhase: phase }),

    // ── FX helpers (exposed for external use) ────────────────────────────
    addFloatingText: addFloat,
    clearFloatingText: (id) =>
      set((s) => ({ floatingTexts: s.floatingTexts.filter((f) => f.id !== id) })),
    clearShake: () => set({ shakeTeamId: null }),
  }
})

// ── Selector: current question ────────────────────────────────────────────
export function useCurrentQuestion() {
  const { currentRound, currentTurnIndex } = useGameStore()
  const pool = questionsForRound(currentRound)
  return pool[currentTurnIndex % pool.length]
}
