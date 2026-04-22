#TASK:COMPLETEREFACTORWITHEXTERNALDATA

Refactor the current project based on the following context.

#ASSETS&DATA(ALREADYPROVIDED)

-Refer to `questionsData.ts`for the full setof24 historical questions.

-Refer to `Context.md`for the original game loop and mechanics.

-Refer to attached UI images for the Cyberpunk/Retro aesthetic.

#KEYUPDATESTOIMPLEMENT:

1.**ScoringLogic:**

   -CorrectTriviaAnswer:`+10 GDP` immediately.

   -BoostAction:`+ Random(10, 15) GDP`.

   -AttackAction:Cost `-5 GDP` to attacker,Deduct `- Random(10, 15) GDP`from target.

2.**UIPolishing:**

   -FixTrivia paper height (limit `max-w-4xl`, center it).

   -Add glassmorphism to sidebar/leaderboard.

   -Implement dynamic sorting on the Leaderboard after every turn.

   -Use the provided color palette (NeonPink#B22222,Cyan#D9C5A3,Dark#1A1C1E).

3.**GameFlow:**

   -SetupScreen(Names) -> 4Rounds(6Turns each) -> Leaderboard(Round end) -> Victory(Final).

   -Ensure the MC can control everything via MouseClicks(MCDashboard style).

Start by building the Zustand store (`src/store/gameStore.ts`) and the main GameContainer.
