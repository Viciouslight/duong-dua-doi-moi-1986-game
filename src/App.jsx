import { useState } from 'react'
import './App.css'

const TEAM_COLORS = ['#c2410c', '#0f766e', '#1d4ed8', '#be123c', '#6d28d9', '#15803d']
const TOTAL_ROUNDS = 4
const STARTING_INFLUENCE = 20
const DEFAULT_TEAMS = ['Nhom 1', 'Nhom 2', 'Nhom 3', 'Nhom 4', 'Nhom 5', 'Nhom 6']

const RNG_SEQUENCES = {
  1: [0.11, 0.73, 0.26, 0.94, 0.35, 0.58, 0.84, 0.17, 0.69, 0.42, 0.97, 0.21],
  2: [0.62, 0.08, 0.91, 0.37, 0.54, 0.28, 0.79, 0.13, 0.88, 0.46, 0.67, 0.31],
  3: [0.24, 0.83, 0.15, 0.59, 0.71, 0.04, 0.93, 0.38, 0.52, 0.27, 0.76, 0.11],
}

const QUESTIONS = [
  {
    prompt: 'Doi Moi co nghia la tu bo dinh huong xa hoi chu nghia?',
    options: ['A. Dung', 'B. Sai'],
    answer: 'B. Sai',
    recap: 'Sai - Doi Moi khong phai tu bo XHCN.',
  },
  {
    prompt: 'Khoan san pham trong nong nghiep nham muc tieu gi?',
    options: ['A. Tang kiem soat tap trung', 'B. Tao dong luc san xuat', 'C. Giam san luong'],
    answer: 'B. Tao dong luc san xuat',
    recap: 'Dung - Khoan san pham de tao dong luc san xuat.',
  },
  {
    prompt: 'Mot trong tam cua Doi Moi 1986 la gi?',
    options: ['A. Xoa bo hoan toan kinh te tu nhan', 'B. Phat trien nen kinh te nhieu thanh phan', 'C. Dong cua voi the gioi'],
    answer: 'B. Phat trien nen kinh te nhieu thanh phan',
    recap: 'Dung - Doi Moi chap nhan kinh te nhieu thanh phan.',
  },
  {
    prompt: 'Doi Moi giup Viet Nam chuyen dan tu co che nao?',
    options: ['A. Bao cap, ke hoach hoa tap trung', 'B. Thi truong dinh huong XHCN', 'C. Kinh te so'],
    answer: 'A. Bao cap, ke hoach hoa tap trung',
    recap: 'Dung - Doi Moi roi dan co che bao cap.',
  },
  {
    prompt: 'Muc tieu cua mo cua va hoi nhap trong thoi ky Doi Moi la gi?',
    options: ['A. Thu hut nguon luc de phat trien', 'B. Giam giao luu quoc te', 'C. Chi uu tien tu cung tu cap'],
    answer: 'A. Thu hut nguon luc de phat trien',
    recap: 'Dung - Mo cua de tranh thu nguon luc phat trien.',
  },
  {
    prompt: 'Dai hoi VI nam 1986 thuong duoc xem la dau moc gi?',
    options: ['A. Bat dau cong cuoc Doi Moi', 'B. Ket thuc chien tranh', 'C. Gia nhap ASEAN'],
    answer: 'A. Bat dau cong cuoc Doi Moi',
    recap: 'Dung - Dai hoi VI mo ra cong cuoc Doi Moi.',
  },
]

function rollFromSeed(seedId, cursor, min, max) {
  const sequence = RNG_SEQUENCES[seedId] ?? RNG_SEQUENCES[1]
  const value = sequence[cursor % sequence.length]
  return min + Math.floor(value * (max - min + 1))
}

function createRandomPlan(teamCount, seedId) {
  let cursor = 0

  return Array.from({ length: TOTAL_ROUNDS }, (_, roundIndex) =>
    Array.from({ length: teamCount }, () => {
      const isFinalRound = roundIndex === 3
      const boost = rollFromSeed(seedId, cursor, isFinalRound ? 8 : 5, isFinalRound ? 15 : 10)
      cursor += 1
      const attack = rollFromSeed(seedId, cursor, isFinalRound ? 12 : 8, isFinalRound ? 20 : 15)
      cursor += 1

      return { boost, attack }
    }),
  )
}

function createTeams(teamNames) {
  return teamNames.map((name, index) => ({
    id: index + 1,
    name,
    influence: STARTING_INFLUENCE,
    color: TEAM_COLORS[index % TEAM_COLORS.length],
    attackedThisRound: 0,
    lastAttackTargetId: null,
  }))
}

function getRoundConfig(round) {
  return round === 4
    ? { growth: 10, boostLabel: '+8 -> +15', attackLabel: '-12 -> -20', mood: 'COMEBACK ROUND' }
    : { growth: 5, boostLabel: '+5 -> +10', attackLabel: '-8 -> -15', mood: 'ON DINH PHAT TRIEN' }
}

function App() {
  const [teamNames, setTeamNames] = useState(DEFAULT_TEAMS.join('\n'))
  const [seedId, setSeedId] = useState(1)
  const [teams, setTeams] = useState(() => createTeams(DEFAULT_TEAMS))
  const [randomPlan, setRandomPlan] = useState(() => createRandomPlan(DEFAULT_TEAMS.length, 1))
  const [round, setRound] = useState(1)
  const [currentTeamIndex, setCurrentTeamIndex] = useState(0)
  const [turnPhase, setTurnPhase] = useState('question')
  const [turnResult, setTurnResult] = useState(null)
  const [selectedTargetId, setSelectedTargetId] = useState(null)
  const [logs, setLogs] = useState([
    'Bat dau game. Seed 1 da khoa.',
  ])

  const currentTeam = teams[currentTeamIndex]
  const currentQuestion = QUESTIONS[(round - 1 + currentTeamIndex) % QUESTIONS.length]
  const roundConfig = getRoundConfig(round)
  const currentPlan = randomPlan[round - 1]?.[currentTeamIndex] ?? { boost: 5, attack: 8 }
  const activeTeams = teams.filter((team) => team.influence > 0)
  const maxRoundsReached = round > TOTAL_ROUNDS
  const ranking = [...teams].sort((a, b) => b.influence - a.influence)
  const totalTurns = teams.length * TOTAL_ROUNDS
  const completedTurns = maxRoundsReached ? totalTurns : (round - 1) * teams.length + currentTeamIndex
  const progressPercent = totalTurns === 0 ? 0 : Math.round((completedTurns / totalTurns) * 100)
  const phaseLabelByTurnPhase = {
    question: 'Cho tra loi',
    action: 'Cho hanh dong',
    resolved: 'Cho sang luot',
    finished: 'Da ket thuc',
  }
  const gameStatus = maxRoundsReached
    ? `${ranking[0]?.name ?? 'Tro choi'} dang dan dau`
    : `Vong ${round} • Luot ${currentTeam?.name ?? '-'} • ${phaseLabelByTurnPhase[turnPhase]}`

  function pushLog(message) {
    setLogs((currentLogs) => [message, ...currentLogs].slice(0, 14))
  }

  function resetGame(nextTeamNames, nextSeedId = seedId) {
    const cleanedNames = nextTeamNames
      .split('\n')
      .map((name) => name.trim())
      .filter(Boolean)
      .slice(0, 6)

    const usableNames = cleanedNames.length >= 2 ? cleanedNames : DEFAULT_TEAMS
    setTeamNames(usableNames.join('\n'))
    setSeedId(nextSeedId)
    setTeams(createTeams(usableNames))
    setRandomPlan(createRandomPlan(usableNames.length, nextSeedId))
    setRound(1)
    setCurrentTeamIndex(0)
    setTurnPhase('question')
    setTurnResult(null)
    setSelectedTargetId(null)
    setLogs([
      `Reset game. ${usableNames.length} doi, Seed ${nextSeedId}.`,
    ])
  }

  function changeSeed(nextSeedId) {
    if (nextSeedId === seedId) {
      return
    }

    resetGame(teamNames, nextSeedId)
  }

  function advanceToNextTurn(updatedTeams) {
    const isLastTeamInRound = currentTeamIndex === updatedTeams.length - 1

    if (isLastTeamInRound) {
      const growth = round === 4 ? 10 : 5
      const grownTeams = updatedTeams.map((team) => ({
        ...team,
        influence: team.influence > 0 ? team.influence + growth : 0,
        attackedThisRound: 0,
      }))

      setTeams(grownTeams)
      pushLog(`Cuoi vong ${round}: tat ca +${growth}.`)

      if (round === TOTAL_ROUNDS) {
        setRound(TOTAL_ROUNDS + 1)
        setCurrentTeamIndex(0)
        setTurnPhase('finished')
        setTurnResult(null)
        setSelectedTargetId(null)
        return
      }

      setRound((currentRound) => currentRound + 1)
      setCurrentTeamIndex(0)
      setTurnPhase('question')
      setTurnResult(null)
      setSelectedTargetId(null)
      return
    }

    setTeams(updatedTeams)
    setCurrentTeamIndex((index) => index + 1)
    setTurnPhase('question')
    setTurnResult(null)
    setSelectedTargetId(null)
  }

  function handleQuestionResult(isCorrect) {
    if (!currentTeam || turnPhase !== 'question') {
      return
    }

    if (currentTeam.influence <= 0) {
      pushLog(`${currentTeam.name} ve 0. Bo luot.`)
      advanceToNextTurn(teams)
      return
    }

    if (isCorrect) {
      setTurnResult('correct')
      setTurnPhase('action')
      pushLog(`${currentTeam.name} dung. Mo khoa hanh dong.`)
      return
    }

    setTurnResult('wrong')
    pushLog(`${currentTeam.name} sai. Mat luot.`)
    advanceToNextTurn(teams)
  }

  function handleBoost() {
    if (!currentTeam || turnPhase !== 'action') {
      return
    }

    const boostedTeams = teams.map((team) =>
      team.id === currentTeam.id
        ? { ...team, influence: team.influence + currentPlan.boost }
        : team,
    )

    setTeams(boostedTeams)
    pushLog(`${currentTeam.name} Doi Moi: +${currentPlan.boost}.`)
    setTurnPhase('resolved')
    setTurnResult('boost')
  }

  function handleAttack() {
    if (!currentTeam || turnPhase !== 'action' || selectedTargetId == null) {
      return
    }

    const target = teams.find((team) => team.id === selectedTargetId)
    if (!target || target.influence <= 0 || target.id === currentTeam.id) {
      return
    }

    const focused = target.attackedThisRound >= 1
    const damage = focused ? Math.max(4, Math.floor(currentPlan.attack / 2)) : currentPlan.attack

    const attackedTeams = teams.map((team) => {
      if (team.id === currentTeam.id) {
        return { ...team, lastAttackTargetId: selectedTargetId }
      }

      if (team.id === selectedTargetId) {
        return {
          ...team,
          influence: Math.max(0, team.influence - damage),
          attackedThisRound: team.attackedThisRound + 1,
        }
      }

      return team
    })

    setTeams(attackedTeams)
    pushLog(
      focused
        ? `${currentTeam.name} danh ${target.name}: -${damage}. Focus giam dame.`
        : `${currentTeam.name} danh ${target.name}: -${damage}.`,
    )
    setTurnPhase('resolved')
    setTurnResult('attack')
  }

  function getAttackableTeams() {
    return teams.filter((team) => {
      if (!currentTeam) {
        return false
      }

      if (team.id === currentTeam.id || team.influence <= 0) {
        return false
      }

      if (activeTeams.length > 2 && currentTeam.lastAttackTargetId === team.id) {
        return false
      }

      return true
    })
  }

  const attackableTeams = getAttackableTeams()

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">VNR202 Presentation Game</span>
          <h1>Duong Dua Doi Moi 1986</h1>
          <p>
            Moi nhom la mot nen kinh te. Random boost va attack duoc khoa bang seed tu
            dau de dam bao cong bang khi thuyet trinh.
          </p>
          <div className="game-status">
            <span className="card-label">Trang thai game</span>
            <strong>{gameStatus}</strong>
          </div>
          <div className="progress-block">
            <div className="progress-meta">
              <span>{maxRoundsReached ? 'Game da ket thuc' : `Vong ${round} • Luot ${currentTeamIndex + 1}/${teams.length}`}</span>
              <strong>{progressPercent}%</strong>
            </div>
            <div className="progress-track" aria-hidden="true">
              <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
            </div>
          </div>
        </div>

        <div className="round-card">
          <div>
            <span className="card-label">Vong hien tai</span>
            <strong>{maxRoundsReached ? 'Ket thuc' : `Vong ${round}`}</strong>
          </div>
          <div>
            <span className="card-label">Seed dang dung</span>
            <strong>Seed {seedId}</strong>
          </div>
          <div>
            <span className="card-label">Boost</span>
            <strong>{roundConfig.boostLabel}</strong>
          </div>
          <div>
            <span className="card-label">Attack</span>
            <strong>{roundConfig.attackLabel}</strong>
          </div>
        </div>
      </section>

      <section className="dashboard">
        <div className="control-column">
          <article className="panel">
            <div className="panel-head">
              <div>
                <span className="eyebrow">Setup nhanh</span>
                <h2>Ten doi choi</h2>
              </div>
              <button className="secondary-button" onClick={() => resetGame(teamNames)}>
                Reset game
              </button>
            </div>

            <textarea
              className="team-input"
              value={teamNames}
              onChange={(event) => setTeamNames(event.target.value)}
              rows={6}
            />

            <div className="seed-row">
              <span className="helper-text">Random da khoa san. Chon seed truoc khi bat dau.</span>
              <div className="seed-buttons">
                {[1, 2, 3].map((seed) => (
                  <button
                    key={seed}
                    className={seed === seedId ? 'primary-button seed-button' : 'secondary-button seed-button'}
                    onClick={() => changeSeed(seed)}
                  >
                    Seed {seed}
                  </button>
                ))}
              </div>
            </div>
          </article>

          <article className="panel spotlight-panel">
            <div className="panel-head">
              <div>
                <span className="eyebrow">Luot hien tai</span>
                <h2>{currentTeam ? currentTeam.name : 'Da ket thuc'}</h2>
              </div>
              <span className={`status-badge phase-${turnPhase}`}>{roundConfig.mood}</span>
            </div>

            {maxRoundsReached ? (
              <div className="winner-box">
                <span className="eyebrow">Quan quan</span>
                <h3>{ranking[0]?.name}</h3>
                <p>{ranking[0]?.influence ?? 0} Influence</p>
                <button className="primary-button" onClick={() => resetGame(teamNames)}>
                  Choi lai
                </button>
              </div>
            ) : (
              <>
                <div className="question-card">
                  <span className="card-label">Phase 1: Tra loi cau hoi</span>
                  <h3>{currentQuestion.prompt}</h3>
                  <ul className="option-list">
                    {currentQuestion.options.map((option) => (
                      <li key={option}>{option}</li>
                    ))}
                  </ul>
                  {turnResult === 'correct' && (
                    <p className="answer-flash success">{currentQuestion.recap}</p>
                  )}
                  {turnResult === 'wrong' && (
                    <p className="answer-flash warning">
                      Sai - Mat luot. Dap an dung la {currentQuestion.answer}.
                    </p>
                  )}
                </div>

                <div className="action-strip">
                  <button
                    className="primary-button"
                    onClick={() => handleQuestionResult(true)}
                    disabled={turnPhase !== 'question'}
                  >
                    Tra loi dung
                  </button>
                  <button
                    className="secondary-button"
                    onClick={() => handleQuestionResult(false)}
                    disabled={turnPhase !== 'question'}
                  >
                    Tra loi sai
                  </button>
                </div>

                <div className="action-grid">
                  <div className={`action-card ${turnPhase === 'action' ? 'active' : ''}`}>
                    <span className="card-label">Option A</span>
                    <h3>Doi Moi</h3>
                    <p>Tang Influence ngay lap tuc de mo cua va phat trien.</p>
                    <strong>+{currentPlan.boost}</strong>
                    <p className="helper-text">Gia tri nay da khoa san theo Seed {seedId}.</p>
                    <button
                      className="primary-button"
                      onClick={handleBoost}
                      disabled={turnPhase !== 'action'}
                    >
                      Chon boost
                    </button>
                  </div>

                  <div className={`action-card danger ${turnPhase === 'action' ? 'active' : ''}`}>
                    <span className="card-label">Option B</span>
                    <h3>Canh Tranh</h3>
                    <p>Tan cong 1 doi khac. Neu doi do bi focus lan 2 trong vong, damage con 50%.</p>
                    <strong>-{currentPlan.attack}</strong>
                    <p className="helper-text">Gia tri nay da khoa san theo Seed {seedId}.</p>
                    <div className="target-list">
                      {attackableTeams.length > 0 ? (
                        attackableTeams.map((team) => (
                          <label key={team.id} className="target-item">
                            <input
                              type="radio"
                              name="target"
                              checked={selectedTargetId === team.id}
                              onChange={() => setSelectedTargetId(team.id)}
                              disabled={turnPhase !== 'action'}
                            />
                            <span>
                              {team.name} ({team.influence})
                            </span>
                          </label>
                        ))
                      ) : (
                        <p className="helper-text">Khong con muc tieu hop le de tan cong.</p>
                      )}
                    </div>
                    <button
                      className="danger-button"
                      onClick={handleAttack}
                      disabled={
                        turnPhase !== 'action' ||
                        selectedTargetId == null ||
                        attackableTeams.length === 0
                      }
                    >
                      Tan cong muc tieu
                    </button>
                  </div>
                </div>

                <div className="resolve-bar">
                  <span>
                    {turnResult === 'correct' && 'Tra loi dung. Chon hanh dong ngay.'}
                    {turnResult === 'wrong' && 'Tra loi sai. Bam de chuyen sang doi tiep theo.'}
                    {turnResult === 'boost' && 'Da cap nhat boost. Bam de chuyen sang doi tiep theo.'}
                    {turnResult === 'attack' && 'Da cap nhat damage. Bam de chuyen sang doi tiep theo.'}
                    {turnResult == null && 'MC bam theo thu tu tung doi. Random da duoc khoa bang seed.'}
                  </span>
                  <button
                    className="secondary-button"
                    onClick={() => advanceToNextTurn(teams)}
                    disabled={turnPhase !== 'resolved'}
                  >
                    Sang doi tiep
                  </button>
                </div>
              </>
            )}
          </article>
        </div>

        <div className="score-column">
          <article className="panel">
            <div className="panel-head">
              <div>
                <span className="eyebrow">Bang diem live</span>
                <h2>Influence ranking</h2>
              </div>
              <span className="status-badge neutral">LIVE • {teams.length} doi</span>
            </div>

            <div className="ranking-highlight">
              <div>
                <span className="card-label">Dang dan dau</span>
                <h3>{ranking[0]?.name ?? 'Chua co'}</h3>
              </div>
              <strong>{ranking[0]?.influence ?? 0}</strong>
            </div>

            <div className="score-list">
              {ranking.map((team, index) => (
                <div
                  key={team.id}
                  className={`score-row ${currentTeam?.id === team.id && !maxRoundsReached ? 'current' : ''} ${index === 0 ? 'leader' : ''}`}
                >
                  <div className="team-meta">
                    <span className="team-rank">#{index + 1}</span>
                    <span className="team-dot" style={{ backgroundColor: team.color }}></span>
                    <div>
                      <strong>{team.name}</strong>
                      <p>
                        {team.attackedThisRound > 0
                          ? `Bi danh ${team.attackedThisRound} lan trong vong nay`
                          : 'On dinh'}
                      </p>
                    </div>
                  </div>
                  <div className="team-score-wrap">
                    <strong className="team-score">{team.influence}</strong>
                    <span className="team-score-label">Influence</span>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="panel">
            <div className="panel-head">
              <div>
                <span className="eyebrow">Commentary</span>
                <h2>Nhat ky su kien</h2>
              </div>
            </div>

            <div className="log-list">
              {logs.map((log, index) => (
                <div key={`${log}-${index}`} className="log-item">
                  {log}
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </main>
  )
}

export default App
