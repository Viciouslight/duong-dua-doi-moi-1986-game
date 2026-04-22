export interface Option {
    id: string;
    text: string;
    isCorrect: boolean;
}

export interface Question {
    id: number;
    round: number;
    text: string;
    options: Option[];
}

export const questions: Question[] = [
    // VÒNG 1: BỐI CẢNH & KHỦNG HOẢNG
    {
        id: 1, round: 1, text: "Trước Đổi mới, nền kinh tế Việt Nam rơi vào tình trạng nào?",
        options: [
            { id: "A", text: "Khủng hoảng kinh tế - xã hội trầm trọng", isCorrect: true },
            { id: "B", text: "Phát triển ổn định nhưng chậm chạp", isCorrect: false },
            { id: "C", text: "Bùng nổ kinh tế nhờ viện trợ", isCorrect: false },
            { id: "D", text: "Lạm phát ở mức một con số", isCorrect: false }
        ]
    },
    {
        id: 2, round: 1, text: "Chỉ số lạm phát phi mã của Việt Nam năm 1986 đạt mức bao nhiêu?",
        options: [
            { id: "A", text: "300%", isCorrect: false },
            { id: "B", text: "550%", isCorrect: false },
            { id: "C", text: "774,7%", isCorrect: true },
            { id: "D", text: "900%", isCorrect: false }
        ]
    },
    {
        id: 3, round: 1, text: "Đặc điểm nổi bật của cơ chế quản lý kinh tế trước năm 1986 là gì?",
        options: [
            { id: "A", text: "Kinh tế thị trường tự do", isCorrect: false },
            { id: "B", text: "Tập trung quan liêu, bao cấp", isCorrect: true },
            { id: "C", text: "Kinh tế hỗn hợp", isCorrect: false },
            { id: "D", text: "Khoán sản phẩm đến nhóm và người lao động", isCorrect: false }
        ]
    },
    {
        id: 4, round: 1, text: "Đâu là nguyên nhân chủ quan dẫn đến khủng hoảng kinh tế trước Đổi mới?",
        options: [
            { id: "A", text: "Bệnh chủ quan, duy ý chí, nóng vội", isCorrect: true },
            { id: "B", text: "Do hậu quả nặng nề của chiến tranh", isCorrect: false },
            { id: "C", text: "Do sự bao vây cấm vận của Mỹ", isCorrect: false },
            { id: "D", text: "Thiên tai liên tiếp xảy ra", isCorrect: false }
        ]
    },
    {
        id: 5, round: 1, text: "Khẩu hiệu nổi tiếng tại Đại hội VI thể hiện sự thẳng thắn của Đảng là gì?",
        options: [
            { id: "A", text: "Tất cả vì mục tiêu dân giàu nước mạnh", isCorrect: false },
            { id: "B", text: "Nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật", isCorrect: true },
            { id: "C", text: "Đổi mới hay là chết", isCorrect: false },
            { id: "D", text: "Không có gì quý hơn độc lập tự do", isCorrect: false }
        ]
    },
    {
        id: 6, round: 1, text: "Đại hội VI của Đảng diễn ra vào thời gian nào?",
        options: [
            { id: "A", text: "Tháng 12/1976", isCorrect: false },
            { id: "B", text: "Tháng 3/1982", isCorrect: false },
            { id: "C", text: "Tháng 12/1986", isCorrect: true },
            { id: "D", text: "Tháng 6/1991", isCorrect: false }
        ]
    },

    // VÒNG 2: ĐỘT PHÁ TƯ DUY KINH TẾ
    {
        id: 7, round: 2, text: "Đại hội VI xác định nhiệm vụ trước mắt của kinh tế là gì?",
        options: [
            { id: "A", text: "Ưu tiên phát triển công nghiệp nặng", isCorrect: false },
            { id: "B", text: "Thực hiện công nghiệp hóa, hiện đại hóa", isCorrect: false },
            { id: "C", text: "Ổn định tình hình kinh tế - xã hội", isCorrect: true },
            { id: "D", text: "Xây dựng hạ tầng giao thông quy mô lớn", isCorrect: false }
        ]
    },
    {
        id: 8, round: 2, text: "Một trong những đột phá về tư duy kinh tế tại Đại hội VI là gì?",
        options: [
            { id: "A", text: "Phát triển kinh tế hàng hóa nhiều thành phần", isCorrect: true },
            { id: "B", text: "Xây dựng nền kinh tế khép kín", isCorrect: false },
            { id: "C", text: "Chỉ thừa nhận kinh tế quốc doanh", isCorrect: false },
            { id: "D", text: "Tiếp tục duy trì chế độ tem phiếu", isCorrect: false }
        ]
    },
    {
        id: 9, round: 2, text: "Cơ chế quản lý kinh tế mới được Đại hội VI xác lập thay thế bao cấp là gì?",
        options: [
            { id: "A", text: "Cơ chế quản lý tập trung", isCorrect: false },
            { id: "B", text: "Cơ chế hạch toán kinh doanh xã hội chủ nghĩa", isCorrect: true },
            { id: "C", text: "Cơ chế tự cung tự cấp", isCorrect: false },
            { id: "D", text: "Cơ chế xin - cho", isCorrect: false }
        ]
    },
    {
        id: 10, round: 2, text: "Đại hội VI coi thành phần kinh tế nào giữ vai trò chủ đạo?",
        options: [
            { id: "A", text: "Kinh tế tư nhân", isCorrect: false },
            { id: "B", text: "Kinh tế tập thể", isCorrect: false },
            { id: "C", text: "Kinh tế quốc doanh", isCorrect: true },
            { id: "D", text: "Kinh tế có vốn đầu tư nước ngoài", isCorrect: false }
        ]
    },
    {
        id: 11, round: 2, text: "Đại hội VI chủ trương xóa bỏ hiện tượng gì trong lưu thông phân phối?",
        options: [
            { id: "A", text: "Xóa bỏ ngăn sông cấm chợ", isCorrect: true },
            { id: "B", text: "Xóa bỏ việc mua bán bằng tiền mặt", isCorrect: false },
            { id: "C", text: "Xóa bỏ thị trường tự do", isCorrect: false },
            { id: "D", text: "Xóa bỏ quan hệ kinh tế với nước ngoài", isCorrect: false }
        ]
    },
    {
        id: 12, round: 2, text: "Ai được bầu làm Tổng Bí thư tại Đại hội VI?",
        options: [
            { id: "A", text: "Lê Duẩn", isCorrect: false },
            { id: "B", text: "Trường Chinh", isCorrect: false },
            { id: "C", text: "Nguyễn Văn Linh", isCorrect: true },
            { id: "D", text: "Đỗ Mười", isCorrect: false }
        ]
    },

    // VÒNG 3: BA CHƯƠNG TRÌNH KINH TẾ LỚN
    {
        id: 13, round: 3, text: "Đại hội VI xác định 3 chương trình kinh tế lớn nào?",
        options: [
            { id: "A", text: "Giao thông - Điện lực - Thủy lợi", isCorrect: false },
            { id: "B", text: "Lương thực thực phẩm - Hàng tiêu dùng - Hàng xuất khẩu", isCorrect: true },
            { id: "C", text: "Giáo dục - Y tế - Văn hóa", isCorrect: false },
            { id: "D", text: "Công nghiệp nặng - Dầu khí - Cơ khí", isCorrect: false }
        ]
    },
    {
        id: 14, round: 3, text: "Mục tiêu quan trọng nhất của chương trình Lương thực - Thực phẩm là gì?",
        options: [
            { id: "A", text: "Sản xuất lúa gạo để tích trữ chiến tranh", isCorrect: false },
            { id: "B", text: "Đáp ứng nhu cầu ăn của xã hội và có dự trữ", isCorrect: true },
            { id: "C", text: "Chỉ tập trung trồng các loại cây công nghiệp", isCorrect: false },
            { id: "D", text: "Xuất khẩu toàn bộ để lấy ngoại tệ", isCorrect: false }
        ]
    },
    {
        id: 15, round: 3, text: "Chương trình hàng tiêu dùng nhằm mục đích gì?",
        options: [
            { id: "A", text: "Phục vụ đời sống nhân dân và tái sản xuất sức lao động", isCorrect: true },
            { id: "B", text: "Sản xuất các loại máy móc hạng nặng", isCorrect: false },
            { id: "C", text: "Hạn chế mua sắm của người dân", isCorrect: false },
            { id: "D", text: "Chỉ sản xuất hàng cao cấp dành cho xuất khẩu", isCorrect: false }
        ]
    },
    {
        id: 16, round: 3, text: "Chương trình hàng xuất khẩu có vai trò gì trong thời kỳ này?",
        options: [
            { id: "A", text: "Tạo nguồn thu ngoại tệ để nhập khẩu vật tư, máy móc", isCorrect: true },
            { id: "B", text: "Để khẳng định vị thế thương hiệu Việt", isCorrect: false },
            { id: "C", text: "Thay thế hoàn toàn sản xuất trong nước", isCorrect: false },
            { id: "D", text: "Để trả nợ cho tất cả các quốc gia phương Tây", isCorrect: false }
        ]
    },
    {
        id: 17, round: 3, text: "Tại sao Đại hội VI ưu tiên 3 chương trình này thay vì công nghiệp nặng?",
        options: [
            { id: "A", text: "Vì chúng ta không có tài nguyên khoáng sản", isCorrect: false },
            { id: "B", text: "Để giải quyết những nhu cầu cấp bách nhất của nhân dân", isCorrect: true },
            { id: "C", text: "Vì công nghiệp nặng đã phát triển quá mạnh", isCorrect: false },
            { id: "D", text: "Do yêu cầu của các tổ chức quốc tế", isCorrect: false }
        ]
    },
    {
        id: 18, round: 3, text: "Đại hội VI khẳng định kinh tế nước ta đang ở giai đoạn nào?",
        options: [
            { id: "A", text: "Giai đoạn cuối của thời kỳ quá độ", isCorrect: false },
            { id: "B", text: "Chặng đường đầu tiên của thời kỳ quá độ", isCorrect: true },
            { id: "C", text: "Giai đoạn tiến thẳng lên Chủ nghĩa Cộng sản", isCorrect: false },
            { id: "D", text: "Thời kỳ phục hồi sau chiến tranh hoàn tất", isCorrect: false }
        ]
    },

    // VÒNG 4: Ý NGHĨA & LIÊN HỆ THỰC TIỄN
    {
        id: 19, round: 4, text: "Đại hội VI có ý nghĩa lịch sử gì đối với dân tộc Việt Nam?",
        options: [
            { id: "A", text: "Là bước ngoặt mở ra thời kỳ đổi mới", isCorrect: true },
            { id: "B", text: "Kết thúc hoàn toàn thời kỳ quá độ", isCorrect: false },
            { id: "C", text: "Đánh dấu sự sụp đổ của bao cấp chỉ sau 1 năm", isCorrect: false },
            { id: "D", text: "Chuyển sang nền kinh tế tư bản chủ nghĩa", isCorrect: false }
        ]
    },
    {
        id: 20, round: 4, text: "Thành tựu lớn nhất về lương thực sau Đổi mới là gì?",
        options: [
            { id: "A", text: "Việt Nam trở thành cường quốc công nghiệp nặng", isCorrect: false },
            { id: "B", text: "Từ nước thiếu ăn trở thành nước xuất khẩu gạo hàng đầu", isCorrect: true },
            { id: "C", text: "Nhân dân không còn phải trồng lúa nữa", isCorrect: false },
            { id: "D", text: "Gạo Việt Nam có giá đắt nhất thế giới", isCorrect: false }
        ]
    },
    {
        id: 21, round: 4, text: "Chính sách đối ngoại được khơi nguồn từ Đại hội VI là gì?",
        options: [
            { id: "A", text: "Việt Nam muốn làm bạn với tất cả các nước", isCorrect: true },
            { id: "B", text: "Chỉ quan hệ với các nước láng giềng", isCorrect: false },
            { id: "C", text: "Đóng cửa để tự bảo vệ chủ quyền", isCorrect: false },
            { id: "D", text: "Liên minh quân sự với các cường quốc", isCorrect: false }
        ]
    },
    {
        id: 22, round: 4, text: "Bài học lớn nhất của Đại hội VI về mối quan hệ giữa Đảng và Dân là gì?",
        options: [
            { id: "A", text: "Dân phải nghe theo mọi mệnh lệnh của Đảng", isCorrect: false },
            { id: "B", text: "Lấy dân làm gốc, vì lợi ích của nhân dân", isCorrect: true },
            { id: "C", text: "Đảng làm thay mọi việc cho dân", isCorrect: false },
            { id: "D", text: "Hạn chế quyền tự do kinh doanh của dân", isCorrect: false }
        ]
    },
    {
        id: 23, round: 4, text: "Đổi mới tại Việt Nam là công cuộc đổi mới như thế nào?",
        options: [
            { id: "A", text: "Chỉ đổi mới về kinh tế", isCorrect: false },
            { id: "B", text: "Chỉ đổi mới về chính trị", isCorrect: false },
            { id: "C", text: "Đổi mới toàn diện, đồng bộ nhưng có trọng tâm là kinh tế", isCorrect: true },
            { id: "D", text: "Thay đổi hoàn toàn mục tiêu xã hội chủ nghĩa", isCorrect: false }
        ]
    },
    {
        id: 24, round: 4, text: "Đại hội nào tiếp tục khẳng định và hoàn thiện con đường Đổi mới của Đại hội VI?",
        options: [
            { id: "A", text: "Tất cả các Đại hội Đảng sau này", isCorrect: true },
            { id: "B", text: "Không có Đại hội nào nhắc lại", isCorrect: false },
            { id: "C", text: "Chỉ duy nhất Đại hội VII", isCorrect: false },
            { id: "D", text: "Chủ trương Đổi mới dừng lại ở năm 1990", isCorrect: false }
        ]
    }
];
