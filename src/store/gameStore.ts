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
  attackCountsThisRound: Record<number, number>
  lastAttackedTargetId: number | null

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

const INITIAL_SCORE = 50
const TOTAL_ROUNDS = 4
const CORRECT_BONUS = 10

const BOOST_MIN_R1_TO_R3 = 12
const BOOST_MAX_R1_TO_R3 = 18
const BOOST_MIN_R4 = 15
const BOOST_MAX_R4 = 22

const ATTACK_COST = 8
const ATTACK_MIN_R1_TO_R3 = 15
const ATTACK_MAX_R1_TO_R3 = 22
const ATTACK_MIN_R4 = 20
const ATTACK_MAX_R4 = 28

const GROWTH_R1_TO_R3 = 6
const GROWTH_R4 = 10

const LOWEST_TEAM_BOOST_MULTIPLIER = 1.5
const LOWEST_TEAM_DEFENSE_MULTIPLIER = 0.7
const ATTACK_LOWER_TARGET_MULTIPLIER = 0.7
const ATTACK_HIGHER_TARGET_MULTIPLIER = 1.2
const REPEATED_TARGET_DAMAGE_MULTIPLIER = 0.5

let floatingId = 0

const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min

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

function getGrowthForRound(round: number) {
  return round === TOTAL_ROUNDS ? GROWTH_R4 : GROWTH_R1_TO_R3
}

function getBoostRange(round: number) {
  return round === TOTAL_ROUNDS
    ? [BOOST_MIN_R4, BOOST_MAX_R4] as const
    : [BOOST_MIN_R1_TO_R3, BOOST_MAX_R1_TO_R3] as const
}

function getAttackRange(round: number) {
  return round === TOTAL_ROUNDS
    ? [ATTACK_MIN_R4, ATTACK_MAX_R4] as const
    : [ATTACK_MIN_R1_TO_R3, ATTACK_MAX_R1_TO_R3] as const
}

function getLowestScore(teams: Team[]) {
  return teams.reduce((min, team) => Math.min(min, team.score), Number.POSITIVE_INFINITY)
}

function isLowestTeam(team: Team | undefined, teams: Team[]) {
  if (!team) return false
  return team.score === getLowestScore(teams)
}

export const useGameStore = create<GameStore>((set, get) => {
  function addFloat(teamId: number, text: string, color: string) {
    const id = ++floatingId
    set((s) => ({ floatingTexts: [...s.floatingTexts, { id, teamId, text, color }] }))
    setTimeout(() => {
      set((s) => ({ floatingTexts: s.floatingTexts.filter((f) => f.id !== id) }))
    }, 1800)
  }

  function advanceTurnDirect(updatedTeams: Team[]) {
    const { currentTurnIndex, currentRound } = get()
    const isLast = currentTurnIndex >= updatedTeams.length - 1

    if (isLast) {
      const growth = getGrowthForRound(currentRound)
      const grown = updatedTeams.map((team) => ({
        ...team,
        prevScore: team.score,
        score: team.score + growth,
      }))

      set({
        teams: grown,
        triviaAnswered: false,
        attackModalOpen: false,
        gamePhase: currentRound >= TOTAL_ROUNDS ? 'VICTORY' : 'LEADERBOARD',
      })
      return
    }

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
    attackCountsThisRound: {},
    lastAttackedTargetId: null,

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
        attackCountsThisRound: {},
        lastAttackedTargetId: null,
      }),

    submitAnswer: (isCorrect) => {
      const { teams, currentTurnIndex } = get()
      const team = teams[currentTurnIndex]
      if (!team) return

      if (isCorrect) {
        const updated = teams.map((entry) =>
          entry.id === team.id
            ? { ...entry, prevScore: entry.score, score: entry.score + CORRECT_BONUS }
            : entry
        )

        addFloat(team.id, `+${CORRECT_BONUS} GDP`, '#4a9c5a')
        set({ teams: updated, triviaAnswered: true, gamePhase: 'ACTION' })
        return
      }

      set({ triviaAnswered: false })
      advanceTurnDirect(teams)
    },

    executeBoost: () => {
      const { teams, currentTurnIndex, currentRound } = get()
      const team = teams[currentTurnIndex]
      if (!team) return

      const [minBoost, maxBoost] = getBoostRange(currentRound)
      const baseAmount = rand(minBoost, maxBoost)
      const amount = isLowestTeam(team, teams)
        ? Math.floor(baseAmount * LOWEST_TEAM_BOOST_MULTIPLIER)
        : baseAmount

      const updated = teams.map((entry) =>
        entry.id === team.id
          ? { ...entry, prevScore: entry.score, score: entry.score + amount }
          : entry
      )

      addFloat(team.id, `+${amount} GDP`, '#c8971e')
      set({ teams: updated })
      advanceTurnDirect(updated)
    },

    openAttackModal: () => set({ attackModalOpen: true }),
    closeAttackModal: () => set({ attackModalOpen: false }),

    executeAttack: (targetId) => {
      const {
        teams,
        currentTurnIndex,
        currentRound,
        attackCountsThisRound,
        lastAttackedTargetId,
      } = get()

      const attacker = teams[currentTurnIndex]
      const target = teams.find((team) => team.id === targetId)

      if (!attacker || !target) return
      if (attacker.id === target.id) return
      if (attacker.score < ATTACK_COST) return
      if (target.score <= 0) return
      if (lastAttackedTargetId === targetId) return

      const [minAttack, maxAttack] = getAttackRange(currentRound)
      const baseDamage = rand(minAttack, maxAttack)

      let multiplier = 1

      if (target.score < attacker.score) {
        multiplier *= ATTACK_LOWER_TARGET_MULTIPLIER
      } else if (target.score > attacker.score) {
        multiplier *= ATTACK_HIGHER_TARGET_MULTIPLIER
      }

      if (isLowestTeam(target, teams)) {
        multiplier *= LOWEST_TEAM_DEFENSE_MULTIPLIER
      }

      let finalDamage = Math.floor(baseDamage * multiplier)

      if ((attackCountsThisRound[target.id] ?? 0) >= 1) {
        finalDamage = Math.floor(finalDamage * REPEATED_TARGET_DAMAGE_MULTIPLIER)
      }

      const updated = teams.map((team) => {
        if (team.id === attacker.id) {
          return {
            ...team,
            prevScore: team.score,
            score: Math.max(0, team.score - ATTACK_COST),
          }
        }

        if (team.id === target.id) {
          return {
            ...team,
            prevScore: team.score,
            score: Math.max(0, team.score - finalDamage),
          }
        }

        return team
      })

      addFloat(attacker.id, `-${ATTACK_COST} GDP`, '#c8971e')
      addFloat(target.id, `-${finalDamage} GDP`, '#c0392b')

      set({
        teams: updated,
        shakeTeamId: target.id,
        attackModalOpen: false,
        attackCountsThisRound: {
          ...attackCountsThisRound,
          [target.id]: (attackCountsThisRound[target.id] ?? 0) + 1,
        },
        lastAttackedTargetId: target.id,
      })

      setTimeout(() => set({ shakeTeamId: null }), 700)
      advanceTurnDirect(updated)
    },

    nextRound: () =>
      set((state) => ({
        currentRound: state.currentRound + 1,
        currentTurnIndex: 0,
        gamePhase: 'TRIVIA',
        triviaAnswered: false,
        currentQuestionIndex: 0,
        attackCountsThisRound: {},
        lastAttackedTargetId: null,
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
        attackCountsThisRound: {},
        lastAttackedTargetId: null,
      }),

    setPhase: (phase) => set({ gamePhase: phase }),
    addFloatingText: addFloat,
    clearFloatingText: (id) =>
      set((state) => ({
        floatingTexts: state.floatingTexts.filter((entry) => entry.id !== id),
      })),
    clearShake: () => set({ shakeTeamId: null }),
  }
})

export function useCurrentQuestion() {
  const { currentRound, currentTurnIndex } = useGameStore()
  const pool = questionsForRound(currentRound)
  return pool[currentTurnIndex % pool.length]
}
