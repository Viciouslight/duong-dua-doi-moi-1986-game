#TASK:COMPLETEREFACTORWITHEXTERNALDATA

Refactor the current project based on the following context.

#ASSETS&DATA(ALREADYPROVIDED)

-Refer to `questionsData.ts`for the full setof24 historical questions.

-Refer to `Context.md`for the original game loop and mechanics.

-Refer to attached UI images for the Cyberpunk/Retro aesthetic.

#KEYUPDATESTOIMPLEMENT:

1.**ScoringLogic:**

   -CorrectTriviaAnswer:`+10 GDP` immediately.

   -BoostAction: Round 1-3 `+ Random(12, 18) GDP`, Round 4 `+ Random(15, 22) GDP`.

   -LowestTeamBoost: If the acting team is currently tied for lowest score, final boost is multiplied by `1.5` and rounded down.

   -AttackAction: Cost `-8 GDP` to attacker.

   -AttackDamage: Round 1-3 `- Random(15, 22) GDP`, Round 4 `- Random(20, 28) GDP` before modifiers.

   -AttackModifiers:
    -Target lower score than attacker: damage `x0.7`.
    -Target higher score than attacker: damage `x1.2`.
    -Target is currently tied for lowest score: damage `x0.7`.
    -Target has already been attacked at least once this round: damage `x0.5`.

   -AttackRestrictions:
    -Cannot attack yourself.
    -Cannot attack a team with `score <= 0`.
    -Cannot attack the same target as the immediately previous successful attack in the same round.

   -RoundGrowth: Round 1-3 `+6 GDP` to all teams, Round 4 `+10 GDP`.

2.**UIPolishing:**

   -FixTrivia paper height (limit `max-w-4xl`, center it).

   -Add glassmorphism to sidebar/leaderboard.

   -Implement dynamic sorting on the Leaderboard after every turn.

   -Use the provided color palette (NeonPink#B22222,Cyan#D9C5A3,Dark#1A1C1E).

3.**GameFlow:**

   -SetupScreen(Names) -> 4Rounds(6Turns each) -> Leaderboard(Round end) -> Victory(Final).

   -Ensure the MC can control everything via MouseClicks(MCDashboard style).

Start by building the Zustand store (`src/store/gameStore.ts`) and the main GameContainer.
