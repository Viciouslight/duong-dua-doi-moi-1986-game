# 1986: THE GREAT REFORM — Classroom Game Show

> **Dành cho AI tiếp theo đọc file này:** Đây là toàn bộ ngữ cảnh bạn cần để tiếp tục phát triển dự án mà không cần hỏi lại từ đầu.

---

## 🎯 Project Overview

Đây là một **web game show offline chạy trên trình duyệt**, được thiết kế để MC điều khiển trực tiếp trên laptop trong lớp học (chiếu lên màn hình). Game phục vụ bài học lịch sử về **Đại hội Đảng lần thứ VI (1986) — Công cuộc Đổi Mới**.

- **Không có server/backend** — toàn bộ logic chạy client-side
- **Không có multiplayer online** — 6 nhóm ngồi trong lớp, MC click thay cho các nhóm
- **Thời lượng dự kiến:** 40–45 phút cho một session đầy đủ

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | **Next.js 15** (App Router, TypeScript) |
| Styling | **Tailwind CSS v4** + Custom CSS tokens (globals.css) |
| Animation | **Framer Motion** (spring physics, layout transitions, AnimatePresence) |
| State | **Zustand** (global store, client-only) |
| Icons | **@phosphor-icons/react** (duotone weight) |
| Fonts | **Geist Sans** (display/body) + **Geist Mono** (data/terminal) — via `geist` npm package |
| Audio | HTML5 Audio API (placeholder — user cần thêm MP3 vào `public/sounds/`) |

---

## 🎨 Design System

### Aesthetic Philosophy
**Retro-Bureaucratic CRT Terminal** — 1986 Vietnam government office meets early computer terminal.
Áp dụng theo `SKILL.md` (d:\MyProject\Rules & Skills\UI Skill\taste-skill):
- `DESIGN_VARIANCE: 8` → Asymmetric split-screen layouts, NOT centered
- `MOTION_INTENSITY: 6` → Framer Motion spring physics, staggered reveals
- `VISUAL_DENSITY: 5` → Clean data rows with dividers, minimal card boxing

### CSS Design Tokens (`globals.css`)
```css
/* Off-blacks (NEVER pure #000 — taste-skill Rule: NO Pure Black) */
--bg-base:    #0a0a0b   /* root background */
--bg-panel:   #111113   /* sidebars, headers */
--bg-surface: #18181b   /* cards, inputs */
--bg-raised:  #232326   /* elevated elements */
--bg-hover:   #2c2c30   /* hover states */

/* Accent — deep rose red, desaturated (taste-skill: max 1 accent, sat <80%) */
--accent:       #c0392b
--accent-hover: #e74c3c

/* Data colors (desaturated) */
--data-green: #4ade80   /* scores, active, OPTIMAL */
--data-amber: #f59e0b   /* resources, boost, STABLE */
--data-red:   #f87171   /* attacks, CRITICAL */

/* Paper card */
--paper-bg:   #e8dcc8   /* dossier card background */
```

### Typography Rules (taste-skill §3 Rule 1)
- **Display/UI:** `Geist Sans` — `font-black tracking-tight` for headlines
- **Data/Scores:** `Geist Mono` — always `tabular-nums` for numbers
- **Labels:** `.font-label` → `font-mono text-[10px] uppercase tracking-[0.14em] text-muted`
- **BANNED:** Inter font (explicit ban in taste-skill), Serif fonts on dashboards

### UI Component Patterns
- **Glassmorphism (Liquid Glass):** `backdrop-blur(24px) + border-white/10 + inset shadow` — simulates physical edge refraction (NOT just backdrop-blur)
- **Paper dossier:** `linear-gradient(160deg, #ece0c8, #ddd0b4)` + tinted box-shadow (no neon)
- **Buttons:** Tinted `inset box-shadow` only — **NO outer glow box-shadows** (banned)
- **Sidebar:** No card boxes — `divide-y border-subtle` only (DASHBOARD HARDENING rule)
- **Leaderboard table:** `divide-y` rows, `borderLeft accent` for rank 1 — NOT cards
- **Magnetic CTA:** `useMotionValue + useSpring` on LandingScreen (never useState for hover)

### What Was FIXED vs Before
| Before (bad) | After (taste-skill compliant) |
|---|---|
| Centered everything (anti-pattern) | Asymmetric 55/45 split-screen |
| Inter font | Geist Sans + Geist Mono |
| `box-shadow: 0 0 20px neon-color` glows | Tinted `inset` shadows only |
| Neon `.crt-glow` text-shadow everywhere | Subtle `--data-green` color only |
| Serif font for question text | Geist Sans (sans-serif on dashboards) |
| Card boxes wrapping every data section | `divide-y` + negative space |
| `h-screen` (iOS Safari bug) | `min-h-[100dvh]` |
| Emojis in UI | Phosphor icons only |
| Generic Lucide user SVG avatar | Initials-based styled div |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          ← Root layout (fonts, metadata)
│   ├── page.tsx            ← Phase router (AnimatePresence switching)
│   └── globals.css         ← Design tokens, CRT effects, utility classes
├── store/
│   └── gameStore.ts        ← Zustand store (SINGLE SOURCE OF TRUTH)
├── data/
│   ├── questionsData.ts    ← 24 câu hỏi lịch sử (6 câu × 4 vòng)
│   └── questionsData.md    ← Hướng dẫn cập nhật câu hỏi
└── components/
    ├── screens/
    │   ├── LandingScreen.tsx    ← Màn hình chờ (LANDING phase)
    │   ├── SetupScreen.tsx      ← Nhập tên 6 nhóm (SETUP phase)
    │   ├── TriviaScreen.tsx     ← Câu hỏi + timer (TRIVIA phase)
    │   ├── ActionScreen.tsx     ← ĐỔI MỚI / CẠNH TRANH (ACTION phase)
    │   ├── LeaderboardScreen.tsx ← Bảng xếp hạng vòng (LEADERBOARD phase)
    │   └── VictoryScreen.tsx    ← Màn hình chiến thắng (VICTORY phase)
    └── ui/
        └── MiniLeaderboard.tsx  ← Live ranking sidebar (dùng trong Trivia + Action)
```

---

## 🎮 Game Flow & Logic

```
LANDING → SETUP → TRIVIA → ACTION → (next team TRIVIA)
                                ↓  (after all 6 teams done)
                          LEADERBOARD
                                ↓  (if round < 4)
                          TRIVIA (round + 1)
                                ↓  (after round 4)
                           VICTORY
```

### Phase Details

#### `TRIVIA` Phase
- Hiển thị câu hỏi từ `questionsData.ts` theo round hiện tại
- Countdown timer 30 giây (Framer Motion animated bar)
- MC click vào đáp án mà nhóm chọn
- **Đúng:** `+10 GDP` ngay lập tức → chuyển sang `ACTION`
- **Sai:** Không thay đổi điểm → chuyển sang nhóm tiếp theo (`TRIVIA`)

#### `ACTION` Phase
- **ĐỔI MỚI (Boost):**
  - Vòng 1-3: `+Random(12, 18) GDP`
  - Vòng 4: `+Random(15, 22) GDP`
  - Nếu team hiện tại đang thuộc nhóm thấp điểm nhất, lượng boost cuối cùng được nhân `1.5` và làm tròn xuống
- **CẠNH TRANH (Attack):**
  - Cost: `-8 GDP` từ attacker
  - Damage gốc lên target:
    - Vòng 1-3: `Random(15, 22) GDP`
    - Vòng 4: `Random(20, 28) GDP`
  - Modifier damage:
    - Target thấp điểm hơn attacker: `x0.7`
    - Target cao điểm hơn attacker: `x1.2`
    - Target đang thuộc nhóm thấp điểm nhất: `x0.7`
    - Target đã bị tấn công ít nhất 1 lần trong vòng: `x0.5`
  - Disabled nếu `attacker.score < 8`
  - Không được đánh lại đúng target của đòn hợp lệ ngay trước đó trong cùng vòng
  - Không được chọn target có `score <= 0`
  - MC chọn target từ modal danh sách teams

#### End of Round
- Auto-growth:
  - Vòng 1-3: `+6 GDP`
  - Vòng 4: `+10 GDP`
- Chuyển sang `LEADERBOARD`

#### `LEADERBOARD` Phase  
- Sort descending by score (always)
- Framer Motion layout animation cho rows reorder
- Status labels: OPTIMAL / NOMINAL / STABLE / DECLINE / CRITICAL (theo % so với max)
- Button: VÒNG TIẾP THEO → reset turn index, increment round

#### `VICTORY` Phase (sau vòng 4)
- Confetti animation (Framer Motion, 60 pieces)
- Winner name với CRT green pulsing glow
- Podium top 3
- Full ranking table
- Historical quote từ Đại hội VI
- REPLAY button → reset toàn bộ về `LANDING`

---

## 📊 Zustand Store Schema

```typescript
interface Team {
  id: number       // 1-6
  name: string     // Tên nhóm (nhập ở SetupScreen)
  score: number    // Điểm hiện tại (bắt đầu: 50)
  prevScore?: number  // Điểm trước đó (cho animation)
}

type GamePhase = 'LANDING' | 'SETUP' | 'TRIVIA' | 'ACTION' | 'LEADERBOARD' | 'VICTORY'

interface GameStore {
  teams: Team[]              // 6 teams
  currentRound: number       // 1–4
  currentTurnIndex: number   // 0–5 (index vào teams[])
  gamePhase: GamePhase
  currentQuestionIndex: number
  triviaAnswered: boolean    // true khi đã trả lời đúng, đang ở ACTION
  floatingTexts: FloatingText[]  // "+10 GDP" pop-up animations
  shakeTeamId: number | null     // screen shake khi bị attack
  attackModalOpen: boolean
  attackCountsThisRound: Record<number, number>
  lastAttackedTargetId: number | null

  // Actions
  setTeamNames(names: string[]): void
  startGame(): void
  submitAnswer(isCorrect: boolean): void   // ← TRIVIA: đúng/sai
  executeBoost(): void                      // ← ACTION: ĐỔI MỚI
  openAttackModal(): void
  closeAttackModal(): void
  executeAttack(targetId: number): void    // ← ACTION: CẠNH TRANH
  nextRound(): void
  resetGame(): void
  setPhase(phase: GamePhase): void
  addFloatingText(teamId, text, color): void
}
```

### Scoring Constants
```typescript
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
```

---

## 📝 Question Data Format

File: `src/data/questionsData.ts`

```typescript
interface Option {
  id: string      // "A" | "B" | "C" | "D"
  text: string
  isCorrect: boolean
}

interface Question {
  id: number
  round: number   // 1 | 2 | 3 | 4 — câu hỏi được filter theo round
  text: string
  options: Option[]
}
```

**Hiện có 24 câu hỏi (6 câu × 4 vòng):**
- Vòng 1: Bối cảnh & Khủng hoảng (id 1–6)
- Vòng 2: Đột phá tư duy kinh tế (id 7–12)
- Vòng 3: Ba chương trình kinh tế lớn (id 13–18)
- Vòng 4: Ý nghĩa & Liên hệ thực tiễn (id 19–24)

**Để thêm/sửa câu hỏi:** Chỉ cần chỉnh `questionsData.ts`, đảm bảo `round` đúng (1–4) và **chỉ 1 option có `isCorrect: true`**.

---

## 🚀 Running the Project

```bash
# Development
npm run dev
# → http://localhost:3000

# Build production
npm run build
npm run start
```

---

## 📋 Current Status (as of 2026-04-23 — UI Overhaul Complete)

### ✅ Completed
- [x] Zustand store với full game logic
- [x] 5 game screens (Landing, Setup, Trivia, Action, Leaderboard, Victory)
- [x] 24 câu hỏi lịch sử thật theo 4 vòng
- [x] Scoring logic: +10 correct, boost theo round, -8 cost / attack theo round với anti-focus + anti-spam
- [x] Auto-growth theo round: +6 ở vòng 1-3, +10 ở vòng 4
- [x] MiniLeaderboard sidebar (live, auto-sort, Framer Motion layout animation)
- [x] LeaderboardScreen với AnimatePresence row reordering
- [x] VictoryScreen với confetti + podium + historical quote
- [x] CRT scanlines + film grain overlay
- [x] Glassmorphism sidebar/modal
- [x] Paper dossier card (h-fit, paper texture, inner shadow)
- [x] Countdown timer với color changes (green → amber → red)
- [x] Attack modal (glassmorphism, sorted by score)
- [x] Framer Motion transitions giữa các phases

### 🔲 Pending / Nice to Have
- [ ] **Sound effects:** Thêm MP3 vào `public/sounds/` (correct.mp3, wrong.mp3, boost.mp3, attack.mp3) và wire vào `submitAnswer` / `executeBoost` / `executeAttack`
- [ ] **Background image:** Thêm `public/desk-bg.jpg` cho LandingScreen (hiện đang dùng CSS gradient)
- [ ] **Responsive:** Kiểm tra trên màn chiếu projector (1920×1080 landscape)
- [ ] **Print/Export:** Thêm tính năng in bảng điểm cuối game

---

## 🎨 Design Reference

Các ảnh mockup gốc nằm trong thư mục `stitch_1986_the_great_reform/` (nếu còn):
```
1._start_landing_page/screen.png     ← Landing screen reference
2._m_n_h_nh_c_u_h_i/screen.png      ← Trivia screen reference  
3._m_n_h_nh_h_nh_ng/screen.png      ← Action screen reference
4._b_ng_x_p_h_ng/screen.png         ← Leaderboard reference
i_m_i_1986/DESIGN.md                ← Full design system spec
```

---

## 📚 Historical Context (Game Content)

Bài học tập trung vào:
- **Bối cảnh:** Khủng hoảng kinh tế-xã hội 1979-1986, lạm phát 774.7%
- **Tư duy:** "Nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật"
- **Nội dung:** 3 chương trình kinh tế lớn, xóa bỏ quan liêu bao cấp
- **Ý nghĩa:** Bước ngoặt lịch sử, từ thiếu ăn thành xuất khẩu gạo hàng đầu

---

## ⚙️ Environment

- Node.js: 18+
- npm: 9+
- OS: Windows (phát triển), cross-platform (build)
- Browser target: Modern Chromium (Chrome/Edge cho classroom projection)

---

*Last updated: 2026-04-23 by Antigravity AI*
*Game designed for VNR202 classroom presentation — 40-45 minute session*
