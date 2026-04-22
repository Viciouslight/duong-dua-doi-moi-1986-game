# PROJECT CONTEXT: ĐƯỜNG ĐUA ĐỔI MỚI 1986 (FULL KNOWLEDGE & LOGIC)

## 1. Cơ sở Tri thức Lịch sử (Historical Knowledge Base)
*AI hãy sử dụng dữ liệu này để sinh nội dung câu hỏi (Questions) và lời dẫn (Narrative):*

### A. Bối cảnh (The Why):
- Khủng hoảng kinh tế - xã hội trầm trọng, lạm phát phi mã (đỉnh điểm 774,7% năm 1986).
- Cơ chế quản lý tập trung, quan liêu, bao cấp (Tem phiếu, sổ gạo) triệt tiêu động lực lao động.
- Đất nước bị bao vây, cấm vận; nguồn viện trợ từ khối XHCN giảm mạnh.
- Phương châm: "Đổi mới hay là chết", "Nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật".

### B. Nội dung Đổi mới (The What):
- **Cơ cấu kinh tế:** Chuyển từ ưu tiên công nghiệp nặng sang thực hiện **3 Chương trình kinh tế lớn**: (1) Lương thực - thực phẩm, (2) Hàng tiêu dùng, (3) Hàng xuất khẩu.
- **Mô hình kinh tế:** Phát triển kinh tế hàng hóa nhiều thành phần (thừa nhận kinh tế tư nhân), vận hành theo cơ chế thị trường.
- **Quản lý:** Xóa bỏ cơ chế quan liêu bao cấp, chuyển sang hạch toán kinh doanh xã hội chủ nghĩa.
- **Ngoại giao:** Đa phương hóa, đa dạng hóa, muốn làm bạn với tất cả các nước.

### C. Ý nghĩa (The Impact):
- Đưa đất nước thoát khỏi khủng hoảng, mở ra thời kỳ quá độ lên CNXH thực chất hơn.
- Việt Nam từ nước thiếu ăn trở thành cường quốc xuất khẩu gạo.

---

## 2. Logic Game "Đường Đua Đổi Mới 1986"

### A. Thiết lập ban đầu (Initial State):
- Đội chơi: 6 Nhóm.
- Điểm bắt đầu (Influence/GDP): `20 điểm`.
- Tổng số vòng: 4 Vòng.

### B. Vòng lặp Game (Game Loop - 3 Phase):
1. **Phase 1 (Trivia):** MC đặt câu hỏi từ Knowledge Base ở trên.
   - Nếu trả lời ĐÚNG (`isCorrect == true`): Được quyền chọn Hành động ở Phase 2.
   - Nếu SAI: Skip lượt hành động.
2. **Phase 2 (Action):** Nhóm chọn 1 trong 2:
   - **Option A (Đổi mới - Boost):** `+ Random(5, 10)` GDP cho chính mình.
   - **Option B (Cạnh tranh - Attack):** `- Random(8, 15)` GDP của 1 đối thủ.
3. **Phase 3 (Auto Growth):** Cuối mỗi vòng, TẤT CẢ các đội tự động được `+ 5 GDP`.

### C. Luật đặc biệt (Modifiers & Anti-Toxic):
- **Focus Protection:** Nếu 1 đội bị tấn công từ lần thứ 2 trở đi trong 1 vòng, sát thương nhận vào giảm 50%.
- **No Spamming:** Không được tấn công cùng 1 mục tiêu 2 lần liên tiếp.
- **Round 4 (Bùng nổ):** Base Growth = `+10`, Boost = `+ Random(8, 15)`, Attack = `- Random(12, 20)`.

---

## 3. Hướng dẫn Lập trình cho AI (Coding Guidance)

- **Tech Stack:** Next.js (App Router), Tailwind CSS, Framer Motion, Lucide React (Icons).
- **State Management:** Khuyến khích dùng `Zustand` hoặc `useContext` để quản lý `teamState` (mảng gồm 6 object chứa id, name, score, và history).
- **UI Style:** - Theme: Dark Mode / Historical Vintage (Màu đỏ bã trầu, vàng ngà, đen sâu).
  - Font: Serif (Playfair Display) cho tiêu đề, Mono (Space Mono) cho con số GDP.
  - Hiệu ứng: Dùng Framer Motion để làm hiệu ứng điểm số nhảy số (counter effect) và hiệu ứng rung màn hình (shake) khi bị Attack.
- **Components cần thiết:** - `Leaderboard`: Hiển thị thứ hạng 6 đội realtime.
  - `ActionPanel`: Form điều khiển cho Admin/MC nhập kết quả.
  - `HistoryLog`: Hiển thị dòng sự kiện (VD: "Đội 1 đã mở cửa giao thương, +8 GDP").
  
## 8. Hiệu ứng Âm thanh (Sound Effects Logic)
Cần tích hợp hệ thống phát âm thanh đơn giản (sử dụng `new Audio()`) khi tương tác:
* File path chuẩn: Các file audio được đặt trong thư mục `/sounds/` (ví dụ: `/sounds/correct.mp3`).
* **Triggers cần thiết:**
  - Khi MC chọn Đội trả lời ĐÚNG -> Play `correct.mp3`.
  - Khi MC chọn Đội trả lời SAI -> Play `wrong.mp3`.
  - Khi xác nhận hành động Option A (Mở cửa giao thương) -> Play `boost.mp3`.
  - Khi xác nhận hành động Option B (Gây lạm phát) -> Play `attack.mp3`.
* LƯU Ý CHO COPILOT: Hãy tạo một custom hook hoặc một helper function `playSound(soundName)` để tái sử dụng ở nhiều component mà không bị lỗi trên trình duyệt (Handle DOM Exception nếu user chưa tương tác với document).