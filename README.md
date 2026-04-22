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
| Styling | **Tailwind CSS v4** + Custom CSS (globals.css) |
| Animation | **Framer Motion** |
| State | **Zustand** (global store, client-only) |
| Icons | **Lucide React** |
| Fonts | Public Sans (stamps), Inter (terminal), Newsreader (documents) |
| Audio | HTML5 Audio API (placeholder — user sẽ thêm MP3) |

---

## 🎨 Design System

Aesthetic: **Retro-Bureaucratic + CRT Terminal** (1986 Vietnam government office + early computer terminal).

### Color Palette
```
--color-void:          #0e0e0e   (pure black background)
--color-surface:       #141313   (main app background)
--color-surface-mid:   #201f1f   (panels, sidebar bg)
--color-surface-high:  #2a2a2a   (cards, raised elements)
--color-paper:         #D9C5A3   (dossier/document card background)
--color-red:           #B22222   (official red — buttons, accents)
--color-red-bright:    #e02020   (hover/active red)
--color-crt-green:     #32CD32   (CRT terminal green — scores, active)
--color-amber:         #FFB000   (amber glow — boost, resources)
--color-text:          #e5e2e1   (primary text)
--color-text-dim:      #c5c6ca   (secondary text)
--color-text-muted:    #8f9194   (labels, hints)
```

### Typography Rules
- `font-stamp` → Public Sans 900, uppercase, letter-spacing wide (headers, buttons)
- `font-terminal` → Inter 500, uppercase, monospace-feel (labels, system text)
- `font-serif` → Newsreader (question text on paper cards)
- `font-mono` → Courier New, tabular-nums (scores, counters)
- `font-document` → Newsreader (document body text)

### UI Effects
- **CRT Scanlines:** `div.crt-overlay` (fixed, z-9999, CSS repeating-linear-gradient)
- **Film Grain:** `div.grain-overlay` (fixed, z-9998, SVG noise texture)
- **Glassmorphism:** `bg-black/55 backdrop-blur-20px border-white/8` for sidebars/modals
- **Paper cards:** `background: linear-gradient(145deg, #d9c5a3, #c8b48e)` + SVG noise texture overlay
- **Neon glow:** `text-shadow: 0 0 8px rgba(color, 0.7)` for CRT green and amber elements
- **CRT glow class:** `.crt-glow` applies green text shadow
- **Amber glow class:** `.amber-glow` applies amber text shadow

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
    │   ├── ActionScreen.tsx     ← MỞ CỬA / LẠM PHÁT (ACTION phase)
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
- **MỞ CỬA (Boost):** `+Random(10, 15) GDP` cho team hiện tại → next turn
- **LẠM PHÁT (Attack):**
  - Cost: `-5 GDP` từ attacker
  - Effect: `-Random(10, 15) GDP` từ target
  - Disabled nếu `attacker.score < 5`
  - MC chọn target từ modal danh sách teams

#### End of Round
- Auto-growth: `+5 GDP` cho tất cả teams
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
  score: number    // Điểm hiện tại (bắt đầu: 20)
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

  // Actions
  setTeamNames(names: string[]): void
  startGame(): void
  submitAnswer(isCorrect: boolean): void   // ← TRIVIA: đúng/sai
  executeBoost(): void                      // ← ACTION: MỞ CỬA
  openAttackModal(): void
  closeAttackModal(): void
  executeAttack(targetId: number): void    // ← ACTION: LẠM PHÁT
  nextRound(): void
  resetGame(): void
  setPhase(phase: GamePhase): void
  addFloatingText(teamId, text, color): void
}
```

### Scoring Constants
```typescript
const INITIAL_SCORE = 20
const TOTAL_ROUNDS  = 4
const AUTO_GROWTH   = 5    // cuối mỗi vòng, tất cả +5
const CORRECT_BONUS = 10   // trả lời đúng
const BOOST_MIN     = 10
const BOOST_MAX     = 15
const ATTACK_COST   = 5    // chi phí tấn công (trừ attacker)
const ATTACK_MIN    = 10
const ATTACK_MAX    = 15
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

## 📋 Current Status (as of 2026-04-23)

### ✅ Completed
- [x] Zustand store với full game logic
- [x] 5 game screens (Landing, Setup, Trivia, Action, Leaderboard, Victory)
- [x] 24 câu hỏi lịch sử thật theo 4 vòng
- [x] Scoring logic: +10 correct, +10-15 boost, -5 cost / -10-15 attack
- [x] Auto-growth +5 cuối vòng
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
