// Auto-generated from GDQP_AN_947_cau_hoi_da_kiem_dinh.docx
export type CardStatus = "known" | "unknown" | "unsure";

export interface Flashcard {
  id: string;
  courseId: string;
  chapterId?: string;
  topicId?: string;
  question: string;
  answer: string;
  sourceDoc?: string;
  sourcePage?: number;
  status?: CardStatus;
  reviewedAt?: string;
  nextReviewAt?: string;
  createdAt: string;
}

export interface Topic {
  id: string;
  chapterId: string;
  title: string;
}

export interface Chapter {
  id: string;
  courseId: string;
  title: string;
  order: number;
}

export interface Course {
  id: string;
  title: string;
  code: string;
  order: number;
}

export const COURSES: Course[] = [
  { id: "nat-def-1", title: "Giáo dục quốc phòng và an ninh", code: "QPAN-101", order: 1 },
];

export const CHAPTERS: Chapter[] = [
  { id: "ch-1", courseId: "nat-def-1", title: "Phòng, chống các mưu đồ của thế lực thù địch", order: 1 },
  { id: "ch-2", courseId: "nat-def-1", title: "An ninh, quốc phòng và bảo vệ Tổ quốc", order: 2 },
];

export const TOPICS: Topic[] = [
  {
    "id": "A1",
    "chapterId": "ch-1",
    "title": "Phòng, chống “diễn biến hòa bình”, bạo loạn lật đổ"
  },
  {
    "id": "A2",
    "chapterId": "ch-1",
    "title": "Dân tộc, tôn giáo và phòng, chống việc lợi dụng các vấn đề này"
  },
  {
    "id": "A5",
    "chapterId": "ch-2",
    "title": "Phòng, chống tội phạm xâm hại danh dự, nhân phẩm"
  },
  {
    "id": "A6",
    "chapterId": "ch-2",
    "title": "An toàn thông tin và phòng, chống vi phạm trên không gian mạng"
  },
  {
    "id": "A7",
    "chapterId": "ch-2",
    "title": "An ninh phi truyền thống và các mối đe dọa ở Việt Nam"
  },
  {
    "id": "D1",
    "chapterId": "ch-2",
    "title": "Quan điểm về chiến tranh, quân đội và bảo vệ Tổ quốc"
  },
  {
    "id": "D2",
    "chapterId": "ch-2",
    "title": "Xây dựng nền quốc phòng toàn dân, an ninh nhân dân"
  },
  {
    "id": "D3",
    "chapterId": "ch-2",
    "title": "Chiến tranh nhân dân bảo vệ Tổ quốc"
  },
  {
    "id": "D4",
    "chapterId": "ch-2",
    "title": "Xây dựng lực lượng vũ trang nhân dân"
  },
  {
    "id": "D5",
    "chapterId": "ch-2",
    "title": "Kết hợp phát triển kinh tế – xã hội với củng cố quốc phòng, an ninh"
  },
  {
    "id": "D7",
    "chapterId": "ch-2",
    "title": "Bảo vệ chủ quyền biển, đảo, biên giới quốc gia"
  },
  {
    "id": "D8",
    "chapterId": "ch-2",
    "title": "Dân quân tự vệ, dự bị động viên và động viên công nghiệp quốc phòng"
  },
  {
    "id": "D9",
    "chapterId": "ch-2",
    "title": "Xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc"
  },
  {
    "id": "D10",
    "chapterId": "ch-2",
    "title": "Bảo vệ an ninh quốc gia, giữ gìn trật tự, an toàn xã hội"
  }
];

export const MOCK_FLASHCARDS: Flashcard[] = [
  {
    "id": "card-q-A1-1",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "“Diễn biến hòa bình” được xác định là chiến lược nào sau đây?",
    "answer": "Đáp án đúng: B)\tLà chiến lược cơ bản.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.009Z"
  },
  {
    "id": "card-q-A1-2",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Chiến lược“Diễn biến hòa bình” của chủ nghĩa đế quốc và các thế lực thù địch nhằm lật đổ nước nào sau đây?",
    "answer": "Đáp án đúng: C)\tCác nước tiến bộ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-3",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Biện pháp chủ yếu trong chiến lược “Diễn biến hòa bình” của chủ nghĩa đế quốc và các thế lực thù địch sử dụng là gì?",
    "answer": "Đáp án đúng: B)\tBiện pháp phi quân sự.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-4",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Trong mối quan hệ giữa “Diễn biến hòa bình” và bạo loạn lật đổ đâu là cơ sở, điều kiện của nhau là gì?",
    "answer": "Đáp án đúng: B)\t“Diễn biến hòa bình” là cơ sở, điều kiện.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-5",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu không phải là mối quan hệ giữa “Diễn biến hòa bình”với bạo loạn lật đổlà gì?",
    "answer": "Đáp án đúng: C)\t“Diễn biến hòa bình” là điều kiện thúc đẩy bạo loạn xảy ra nhanh hơn.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-6",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Mục tiêu trong Chiến lược “Diễn biến hòa bình” của chủ nghĩa đế quốc và các thế lực thù địch nhằm gì?",
    "answer": "Đáp án đúng: B)\tLật đổ chế độ chính trị của các nước tiến bộ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-7",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Âm mưu trong Chiến lược “Diễn biến hòa bình” của các thế lực thù địch chống phá cách mạng nước ta là gì?",
    "answer": "Đáp án đúng: A)\tXóa bỏ vai trò lãnh đạo của Đảng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-8",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Chiến lược “Diễn biến hòa bình” hình thành và phát triểnkhi nào?",
    "answer": "Đáp án đúng: B)\tTrong thời kỳ chiến tranh lạnh.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-9",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Chiến lược “Diễn biến hòa bình” hình thành và phát triển khi nào?",
    "answer": "Đáp án đúng: C)\tSau chiến tranh thế giới thứ 2.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-10",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là mục đích của “Cuộc cách mạng dân chủ” để chuyển hóa các nước xã hội chủ nghĩa như thế nào?",
    "answer": "Đáp án đúng: B)\tVề kinh tế theo các nước phát triển.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-11",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là mục đích của “Cuộc cách mạng dân chủ” để chuyển hóa các nước xã hội chủ nghĩanhư thế nào?",
    "answer": "Đáp án đúng: B)\tVề chính trị theo hướng dân chủ đa nguyên phương Tây.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-12",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu không phải là một trong những mục đích của “Cuộc cách mạng dân chủ” để chuyển hoá các nước xã hội chủ nghĩanhư thế nào?",
    "answer": "Đáp án đúng: C)\tVề văn hóa làm mất bản sắc văn hóa dân tộc.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-13",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đặc trưng cơ bản của bạo loạn lật đổ là gì?",
    "answer": "Đáp án đúng: C)\tChống phá bằng bạo lực.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-14",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là một trong những hình thức bạo loạn của các thế lực thù địch?",
    "answer": "Đáp án đúng: C)\tBạo loạn chính trị kết hợp với vũ trang.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-15",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu không phải là hình thức bạo loạn của các thế lực thù địch?",
    "answer": "Đáp án đúng: A)\tBạo loạn phi chính trị.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-16",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là sự giống nhau cơ bản giữa “Diễn biến hòa bình” và bạo loạn lật đổ?",
    "answer": "Đáp án đúng: C)\tGiống nhau về mục đích.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-17",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là sự khác nhau cơ bản giữa “Diễn biến hòa bình”và bạo loạn lật đổ?",
    "answer": "Đáp án đúng: B)\tKhác nhau về phương thức và thủ đoạn.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-18",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Mục đích cuối cùng của “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "answer": "Đáp án đúng: C)\tXóa bỏ chủ nghĩa xã hội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-19",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Âm mưu sâu xa, lâu dài của chủ nghĩa đế quốc và các thế lực phản động đối với cách mạng Việt Nam đó là gì?",
    "answer": "Đáp án đúng: A)\tXóa bỏ vai trò lãnh đạo của Đảng Cộng sản Việt Nam.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-20",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Âm mưu chia rẽ sự lãnh đạo của Đảng đối với lực lượng vũ trang là gì?",
    "answer": "Đáp án đúng: A)\tPhi chính trị hóa lực lượng vũ trang.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-21",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Âm mưu phi chính trị hóa lực lượng vũ trang của các thế lực thù địch nhằm làm gì?",
    "answer": "Đáp án đúng: B)\tLàm cho lực lượng này xa rời mục tiêu chiến đấu.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-22",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là âm mưu của Chiến lược “Diễn biến hòa bình” đối với Việt Nam?",
    "answer": "Đáp án đúng: C)\tTất cả các phương án trên.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-23",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu không phải là một trong nhữngâm mưu của Chiến lược “Diễn biến hòa bình” đối với Việt Nam?",
    "answer": "Đáp án đúng: A)\tXóa bỏ quan điểm chống phá về kinh tế.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-24",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Lĩnh vực nào được coi là “mũi nhọn, then chốt” trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: B)\tChính trị, tư tưởng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-25",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Lĩnh vực nào được coi là “trọng tâm” trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: C)\tLĩnh vực kinh tế và khoa học kỹ thuật.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-26",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Một trong những thủ đoạn chủ yếu chống phá về kinh tế trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: B)\tLàm mất vai trò chủ đạo kinh tế nhà nước.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-27",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Thủ đoạn chủ yếu chống phá trên lĩnh vực tư tưởng, văn hóa trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: B)\tPhá vỡ nền tảng tư tưởng của Đảng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-28",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Một trong những thủ đoạn chủ yếu chống phá trên lĩnh vực dân tộc, tôn giáo trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: A)\tKích động tư tưởng đòi li khai, tự quyết.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-29",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Một trong những thủ đoạn chủ yếu chống phá trên lĩnh vực quốc phòng, an ninh trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: C)\tPhủ nhận vai trò lãnh đạo của Đảng trong lĩnh vực QP, AN.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-30",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Một trong những thủ đoạn chủ yếu chống phá trên lĩnh vực chính trị trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: C)\tKích động đòi thực hiện chế độ “đa nguyên chính trị, đa đảng đối lập”.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-31",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Ai là người chính thức coi “Diễn biến hòa bình” là chiến lược để lật đổ các nước xã hội chủ nghĩa?",
    "answer": "Đáp án đúng: B)\tTổng thống Ai-xen-hao.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-32",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Ai là ngườicổ vũ cho chính sách“ngăn chặn”trong hình thành và phát triển của Chiến lược “Diễn biến hòa bình”?",
    "answer": "Đáp án đúng: C)\tKen-nan.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-33",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Ai là đề xuất “Cuộc cách mạng dân chủ”trong hình thành và phát triển của Chiến lược “Diễn biến hòa bình”?",
    "answer": "Đáp án đúng: A)\tRigân.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-34",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là một trong những tổ chức phản độngở nước ngoài được nuôi dưỡngchống phá cách mạng Việt Nam?",
    "answer": "Đáp án đúng: B)\tCác tổ chức phản động sống lưu vong.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-35",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Các thế lực thù địch thường tiến hànhnhững thủ đoạnnào để gâybạo loạn lật đổ?",
    "answer": "Đáp án đúng: C)\tKích động sự bất bình của quần chúng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-36",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Không phải là một trong những thủ đoạn bạo loạn lật đổ của các thế lực thù địch?",
    "answer": "Đáp án đúng: A)\tTạo sự bất bình trong học sinh, sinh viên.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-37",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là một trong những quan điểm phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: B)\tChống “Diễn biến hòa bình” là cấp bách hàng đầu.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-38",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu không phải là một trong những quan điểm phòng, chống Chiến lược “Diễn biến hoà bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: C)\tPhát huy sức mạnh tổng hợp của các tổ chức các lực lượng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-39",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Có mấy quan điểm trong phòng, chống chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ ở Việt Nam hiện nay?",
    "answer": "Đáp án đúng: B)\tCó 3 quan điểm.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-40",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là một trong những nhiệm vụ phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: C)\tXử lý nhanh chóng, hiệu quả khi có bạo loạn xảy ra và luôn bảo vệ tốt chính trị nội bộ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-41",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu không phải là một trong những nhiệm vụ phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: C)\tXử lý có hiệu quả, bạo loạn xảy ra không để bị động, lúng túng, lây lan nhanh.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-42",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Có mấy phương châm phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: A)\tCó 3 phương châm.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-43",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu không phải là một trong những phương châm phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: C)\tThường xuyênsơ, tổng kết, nắm phát hiện những âm mưu, thủ đoạn của địch.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-44",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là một trong những phương châm phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: B)\tKết hợp chặt chẽ giữa giữ vững bên trong với chủ động ngăn chặn.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-45",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là một trong những phương châm phòng chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: A)\tChủ động, kiên quyết, khôn khéo xử lý các tình huống.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-46",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là một trong những phương châm phòng chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: C)\tXây dựng tiềm lực vững mạnh của đất nước, …",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-47",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Có mấy giải pháp phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: B)\tCó 7 giải pháp.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-48",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Một trong những giải pháp phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "answer": "Đáp án đúng: C)\tNâng cao nhận thức về âm mưu, thủ đoạn của các thế lực thù địch.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-49",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu không phải là giải pháp phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "answer": "Đáp án đúng: A)\tChủ động, khôn khéo, linh hoạt xử lý các tình huống,...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-50",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là một trong những giải pháp đấu tranh phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "answer": "Đáp án đúng: A)\tĐẩy lùi tệ quan liêu, tham nhũng, tiêu cực trong xã hội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-51",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Một trong những giải phápphòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "answer": "Đáp án đúng: C)\tXây dựng, luyện tập các phương án, các tình huống chống “Diễn biến hòa bình”, bạo loạn lật đổ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-52",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Một trong những giải phápphòng, chống chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "answer": "Đáp án đúng: C)\tĐẩy mạnh sự nghiệp công nghiệp hóa, hiện đại hóa đất nước.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-53",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là một trong những giải phápphòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "answer": "Đáp án đúng: B)\tChăm lo xây dựng lực lượng vũ trang ở địa phương vững mạnh.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-54",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Một trong những giải phápphòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "answer": "Đáp án đúng: C)\tXây dựng cơ sở chính trị - xã hội vững mạnh về mọi mặt.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-55",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Một trong những giải phápphòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "answer": "Đáp án đúng: A)\tXây dựng ý thức bảo vệ Tổ quốc cho toàn dân.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-56",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Một trong những giải phápphòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "answer": "Đáp án đúng: B)\tNâng cao nhận thức về âm mưu, thủ đoạn của các thế lực thù địch, …",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-57",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Một trong những giải phápphòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "answer": "Đáp án đúng: C)\tĐẩy lùi tệ quan liêu, tham nhũng, tiêu cực trong xã hội, ...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-58",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là biện phápđể nâng cao nhận thức về âm mưu, thủ đoạn của các thế lực thù địch, nắm chắc mọi diễn biến không để bị động và bất ngờlà gì?",
    "answer": "Đáp án đúng: C)\tTất cả các phương án trên.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-59",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là một trong những biện phápđể nâng cao nhận thức về âm mưu, thủ đoạn của các thế lực thù địch, nắm chắc mọi diễn biến không để bị động và bất ngờlà gì?",
    "answer": "Đáp án đúng: C)\tPhải giáo dục rộng rãi trong toàn xã hộiđể mọi người dân Việt Nam, mọi tổ chức chính trị - xã hội đều nhận thức sâu sắc âm mưu, thủ đoạn của kẻ thù…",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-60",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là một trong những biện phápđể nâng cao nhận thức về âm mưu, thủ đoạn của các thế lực thù địch, nắm chắc mọi diễn biến không để bị động và bất ngờlà gì?",
    "answer": "Đáp án đúng: B)\tMỗi người dân Việt Nam phải có tri thức, có bản lĩnh chính trị, có phương pháp xem xét phát hiện và báo cáo kịp thời...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-61",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là một trong những biện phápđể nâng cao nhận thức về âm mưu, thủ đoạn của các thế lực thù địch, nắm chắc mọi diễn biến không để bị động và bất ngờlà gì?",
    "answer": "Đáp án đúng: A)\tPhải giáo dục rộng rãi trong toàn xã hội ...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-62",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là một trong những hoạt động xử lý bạo loạn phải được thực hiện như thế nào?",
    "answer": "Đáp án đúng: C)\tĐặt dưới sự điều hành của chính quyền.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-63",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là thủ đoạn chống phá về lĩnh vực tư tưởng, văn hóa trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổlà gì?",
    "answer": "Đáp án đúng: B)\tXóa bỏ chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-64",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là thủ đoạn chống phá về lĩnh vực tư tưởng, văn hóa trong Chiến lược “Diễn biến hòa bình”, Bạo loạn lật đổlà gì?",
    "answer": "Đáp án đúng: B)\tPhá vỡ nền tảng tư tưởng của Đảng Cộng sản Việt Nam.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-65",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là những thủ đoạn chống phá về lĩnh vực tư tưởng, văn hóa trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổlà gì?",
    "answer": "Đáp án đúng: C)\tLợi dụng xu thế mở rộng hợp tác quốc tế, du nhập những sản phẩm văn hoá đồi trụy.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-66",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là thủ đoạn chống phá trên lĩnh vực đối ngoại của Chiến lược “Diễn biến hòa bình” đối với Việt Namlà gì?",
    "answer": "Đáp án đúng: C)\tTất cả các phương án trên.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-67",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Một trong những thủ đoạn chống phá trên lĩnh vực đối ngoại của Chiến lược “Diễn biến hòa bình” đối với Việt Namlà gì?",
    "answer": "Đáp án đúng: A)\tTuyên truyền và hướng Việt Nam đi theo quỹ đạo của chủ nghĩa tư bản.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-68",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Một trong những thủ đoạn chống phá trên lĩnh vực đối ngoại của Chiến lược “Diễn biến hòa bình” đối với Việt Namlà gì?",
    "answer": "Đáp án đúng: B)\tHạn chế sự mở rộng quan hệ hợp tác của Việt Nam đối với các nước lớn.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-69",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Một trong những thủ đoạn chống phá trên lĩnh vực đối ngoại của Chiến lược “Diễn biến hòa bình” đối với Việt Namlà gì?",
    "answer": "Đáp án đúng: B)\tChia rẽ tình đoàn kết hữu nghị giữa Việt Nam với Lào, Campuchia và các nước xã hội chủ nghĩa.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-70",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu không phải là một trong những biện pháp để xây dựng ý thức bảo vệ Tổ quốc cho toàn dânlà gì?",
    "answer": "Đáp án đúng: B)\tGiáo dục động cơ, trách nhiệm đối với nhiệm vụ Quốc phòng, an ninh.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-71",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là một trong những biện pháp để xây dựng ý thức bảo vệ Tổ quốc cho toàn dânlà gì?",
    "answer": "Đáp án đúng: C)\tGiáo dục tình yêu quê hương, đất nước; tinh thần cảnh giác.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-72",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là một trong những biện pháp để xây dựng ý thức bảo vệ Tổ quốc cho toàn dânlà gì?",
    "answer": "Đáp án đúng: A)\tGiáo dục quan điểm, đường lối của Đảng về nhiệm vụ bảo vệ Tổ quốc xã hội chủ nghĩa.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-73",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là một trong những biện pháp để xây dựng ý thức bảo vệ Tổ quốc cho toàn dânlà gì?",
    "answer": "Đáp án đúng: C)\tGiáo dục tinh thần sẵn sàng xả thân vì Tổ quốc, quyết tử để Tổ quốc quyết sinh.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-74",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là một trong những biện pháp chăm lo xây dựng lực lượng vũ trang ở địa phương vững mạnhlà gì?",
    "answer": "Đáp án đúng: B)\tXây dựng lực lượng dân quân tự vệ, dự bị động viên phải rộng khắp.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-75",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Chống phá nền tảng tư tưởng của Đảng Cộng sản Việt Nam là chống phá nội dung nào sau đâylà gì?",
    "answer": "Đáp án đúng: B)\tChủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-76",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Một trong những hoạt động xử lý bạo loạn phải được thực hiện như thế nào?",
    "answer": "Đáp án đúng: C)\tPhải đặt dưới sự lãnh đạo của Đảng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-77",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Trách nhiệm của sinh viên trong đấu tranh phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ như thế nào?",
    "answer": "Đáp án đúng: C)\tTất cả các phương án đều đúng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-78",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là trách nhiệm của sinh viêntrong đấu tranh phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổlà gì?",
    "answer": "Đáp án đúng: C)\tThường xuyên nêu cao tinh thần cảnh giác cách mạng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-79",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là trách nhiệm của sinh viêntrong đấu tranh phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổlà gì?",
    "answer": "Đáp án đúng: B)\tTrở thành công dân tốt, cống hiến cho đất nước.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A1-80",
    "courseId": "nat-def-1",
    "topicId": "A1",
    "question": "Đâu là trách nhiệm của sinh viêntrong đấu tranh phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổlà gì?",
    "answer": "Đáp án đúng: A)\tNỗ lực học tập và rèn luyện.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-1",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Dân tộc là gì?",
    "answer": "Đáp án đúng: A)\tCộng đồng người ổn định, hình thành trong lịch sử, tạo lập một quốc gia, trên cơ sở cộng đồng bền vững về lãnh thổ quốc gia, kinh tế, ngôn ngữ, truyền thống, văn hoá, đặc điểm tâm lí, ý thức về dân tộc và tên gọi của dân tộc.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-2",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Tình hình quan hệ dân tộc trên thế giới hiện nay như thế nào?",
    "answer": "Đáp án đúng: A)\tHòa bình, hợp tác và phát triển là xu thế lớn trong quan hệ giữa các dân tộc.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-3",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Hiện nay quan hệ dân tộc, sắc tộc trên thế giới diễn ra như thế nào?",
    "answer": "Đáp án đúng: A)\tMâu thuẫn, xung đột dân tộc, tôn giáo, xu hướng ly khai chia rẽ dân tộc.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-4",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Theo quan điểm của chủ nghĩa Mác - Lênin, vấn đề dân tộc còn tồn tại lâu dài do nguyên nhân nào?",
    "answer": "Đáp án đúng: A)\tDân số và trình độ phát triển kinh tế - xã hội giữa các dân tộc không đều nhau.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-5",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Theo quan điểm của chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh vấn đề dân tộc có vị trí như thế nào trong cách mạng XHCN",
    "answer": "Đáp án đúng: A)\tLà vấn đề chiến lược của cách mạng xã hội chủ nghĩa.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-6",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Việt Nam hiện nay có bao nhiêu dân tộc?",
    "answer": "Đáp án đúng: B)\t54",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-7",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Dân tộc nào ở nước ta có số dân đông nhất?",
    "answer": "Đáp án đúng: C)\tKinh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-8",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Các dân tộc ở Việt Nam có mấy đặc điểm?",
    "answer": "Đáp án đúng: A)\tCó 4 đặc điểm.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-9",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đặc điểm nào là đặc điểm nổi bật nhất trong quan hệ giữa các dân tộc Việt Nam?",
    "answer": "Đáp án đúng: A)\tCó truyền thống đoàn kết gắn bó xây dựng quốc gia dân tộc thống nhất.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-10",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Tính đến nay ở Việt Nam những dân tộc nào có số dân dưới 1 ngàn người?",
    "answer": "Đáp án đúng: B)\tDân tộc Brâu, Pupéo, Rơmăm, Ơđu, Si La.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-11",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Quan điểm, chính sách dân tộc của Đảng, Nhà nước ta trong các giai đoạn cách mạng?",
    "answer": "Đáp án đúng: A)\t“Thực hiện chính sách bình đẳng, đoàn kết, tương trợ giữa các dân tộc…”",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-12",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đảng, Nhà nước ta xác định tập trung trọng tâm vào vấn đề cơ bản nào trong công tác dân tộc hiện nay?",
    "answer": "Đáp án đúng: A)\tKhắc phục sự khác biệt về trình độ phát triển kinh tế - xã hội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-13",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Tôn giáo là gì?",
    "answer": "Đáp án đúng: B)\tMột hình thái ý thức xã hội, phản ánh hiện thực khách quan, theo quan niệm hoang đường, ảo tưởng phù hợp với tâm lí, hành vi của con người.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-14",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Trong đời sống xã hội tôn giáo là một cộng đồng như thế nào?",
    "answer": "Đáp án đúng: A)\tTôn giáo là một cộng đồng xã hội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-15",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Nguồn gốc của tôn giáo là gì?",
    "answer": "Đáp án đúng: B)\tNguồn gốc kinh tế - xã hội; nguồn gốc nhận thức; nguồn gốc tâm lý.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-16",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Tôn giáo có mấy tính chất?",
    "answer": "Đáp án đúng: B)\t3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-17",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đâu không phải là tính chất của tôn giáo?",
    "answer": "Đáp án đúng: A)\tTính toàn diện của tôn giáo.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-18",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Tính chính trị của tôn giáo được hình thành bởi yếu tố nào?",
    "answer": "Đáp án đúng: A)\tGiai cấp thống trị lợi dụng tôn giáo làm công cụ hỗ trợ để thống trị áp bức bóc lột và mê hoặc quần chúng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-19",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Tôn giáo nào có số lượng chức sắc và tín đồ lớn nhất thế giới hiện nay?",
    "answer": "Đáp án đúng: A)\tKi tô giáo.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-20",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Công tác tôn giáo là trách nhiệm của ai?",
    "answer": "Đáp án đúng: A)\tCông tác tôn giáo là trách nhiệm của cả hệ thống chính trị.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-21",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Để giải quyết giải quyết tốt vấn đề dân tộc, tôn giáo cần thực hiện mấy vấn đề có tính nguyên tắc?",
    "answer": "Đáp án đúng: C)\t4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-22",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Quan điểm nào của chủ nghĩa Mác - Lênin về giải quyết vấn đề dân tộc, tôn giáo?",
    "answer": "Đáp án đúng: B)\tGiải quyết vấn đề tôn giáo là một quá trình lâu dài gắn với quá trình phát triển cách mạng xã hội chủ nghĩa.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-23",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Quan điểm nào chủ nghĩa Mác - Lênin không thể hiện trên lĩnh vực giải quyết vấn đề dân tộc, tôn giáo?",
    "answer": "Đáp án đúng: C)\tTrên lĩnh vực đối ngoại.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-24",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Hiện nay, Việt Nam có bao nhiêu tôn giáo lớn?",
    "answer": "Đáp án đúng: C)\t6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-25",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Các tôn giáo lớn ở Việt Nam hiện nay có khoảng bao nhiêu triệu tín đồ?",
    "answer": "Đáp án đúng: A)\tGần 20 triệu tín đồ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-26",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Nội dung cốt lõi của công tác tôn giáo là gì?",
    "answer": "Đáp án đúng: A)\tCông tác vận động quần chúng sống tốt đời, đẹp đạo.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-27",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đảng ta khẳng định, đồng bào tôn giáo là một bộ phận như thế nào trong khối đại đoàn kết dân tộc?",
    "answer": "Đáp án đúng: A)\tQuan trọng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-28",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Trong xã hội sinh hoạt tôn giáo tồn tạo có mấy loại mâu thuẫn?",
    "answer": "Đáp án đúng: A)\t2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-29",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Vì sao phải phân biệt rõ hai mặt chính trị, tư tưởng trong giải quyết vấn đề dân tộc, tôn giáo nhằm mục đích gì?",
    "answer": "Đáp án đúng: B)\tXây dựng khối đại đoàn kết toàn dân tộc, đoàn kết quần chúng nhân dân, không phân biệt tín ngưỡng tôn giáo.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-30",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Những yếu tố nào không phải trong đời sống xã hội của tôn giáo?",
    "answer": "Đáp án đúng: C)\tHiện tượng mê tín dị đoan.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-31",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Vấn đề dân tộc hiện nay còn tồn tại như thế nào?",
    "answer": "Đáp án đúng: A)\tVấn đề dân tộc còn tồn tại lâu dài.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-32",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Giải quyết vấn đề dân tộc theo quan điểm của chủ nghĩa Mác - Lênin là gì?",
    "answer": "Đáp án đúng: B)\tCác dân tộc hoàn toàn bình đẳng, không phân biệt lớn hay nhỏ đều có quyền lợi và nghĩa vụ ngang nhau trong quan hệ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-33",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Theo quan điểm của Lênin quyền tự quyết của các dân tộc là gì?",
    "answer": "Đáp án đúng: A)\tQuyền làm chủ vận mệnh của mỗi dân tộc.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-34",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Nguồn gốc nhận thức của tôn giáo bắt nguồn từ đâu?",
    "answer": "Đáp án đúng: C)\tTừ sự nhận thức hạn hẹp, mơ hồ về tự nhiên, xã hội có liên quan đến đời sống số phận của con người.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-35",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Tính chất chính trị của tôn giáo xuất hiện khi nào?",
    "answer": "Đáp án đúng: A)\tXuất hiện khi xã hội đã phân chia giai cấp.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-36",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Tính chất nào của tôn giáo phản ánh khát vọng của quần chúng bị áp bức về một xã hội tự do, bình đẳng, bác ái?",
    "answer": "Đáp án đúng: B)\tTính quần chúng của tôn giáo.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-37",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Tính chất nào của tôn giáo phản ánh sự ra đời, tồn tại và biến đổi, phản ánh và phục thuộc vào sự vận động, phát triển của xã hội?",
    "answer": "Đáp án đúng: C)\tTính lịch sử của tôn giáo.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-38",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Những năm gần đây hoạt động của các tôn giáo diễn ra theo xu hướng nào?",
    "answer": "Đáp án đúng: B)\tCác tôn giáo đều có xu hướng mở rộng ảnh hưởng ra toàn cầu.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-39",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Theo từ điển Bách khoa Phật giáo trên thế giáo hiện nay có bao nhiêu triệu tín đồ?",
    "answer": "Đáp án đúng: C)\t360 triệu tín đồ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-40",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Theo từ điển Bách khoa Hồi giáo trên thế giới hiện nay có bao nhiêu triệu tín đồ?",
    "answer": "Đáp án đúng: A)\t1,3 ti tín đồ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-41",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đâu là nội dung đúng chăm lo nâng cao đời sống vật chất, tinh thần cho đồng bào các dân tộc, tôn giáo?",
    "answer": "Đáp án đúng: C)\tPhải đẩy nhanh tiến độ và hiệu quả các chương trình dự án ưu tiên phát triển kinh tế, xã hội, miền núi, vùng dân tộc, vùng tôn giáo.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-42",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đâu là âm mưu hàng đầu địch lợi dụng vấn đề dân tộc, tôn giáo để chống phá cách mạng Việt Nam?",
    "answer": "Đáp án đúng: A)\tVề chính trị, tư tưởng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-43",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Âm mưu không bao giờ thay đổi của địch lợi dụng vấn đề dân tộc, tôn giáo để chống phá cách mạng Việt Nam là gì?",
    "answer": "Đáp án đúng: C)\tXóa vai trò lãnh đạo của Đảng với toàn xã hội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-44",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Địch lợi dụng vấn đề dân tộc, tôn giáo để chống phá cách mạng Việt Nam nhằm các mục tiêu cụ thể nào?",
    "answer": "Đáp án đúng: A)\tTrực tiếp phá hoại khối đại đoàn kết toàn dân tộc, chia rẽ dân tộc đa số với dân tộc thiểu số.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-45",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Theo từ điển Bách khoa, Ấn độ giáo trên thế giới hiện nay có bao nhiêu triệu tín đồ?",
    "answer": "Đáp án đúng: C)\t900 triệu tín đồ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-46",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Có mấy thủ đoạn lợi dụng vấn đề dân tộc, tôn giáo các thế lực thù địch chống phá cách mạng Việt Nam?",
    "answer": "Đáp án đúng: B)\t4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-47",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đâu là thủ đoạn địch lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam?",
    "answer": "Đáp án đúng: A)\tChúng tìm mọi cách xuyên tạc chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-48",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đâu là giải pháp quan trọng nhằm nâng cao nội lực, tạo nên sức đề kháng trước âm mưu, thủ đoạn, nham hiểm của kẻ thù?",
    "answer": "Đáp án đúng: C)\tTăng cường xây dựng củng cố khối đại đoàn kết toàn dân tộc, giữ vững ổn định chính trị xã hội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-49",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Có mấy giải pháp đấu tranh phòng, chống địch lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam?",
    "answer": "Đáp án đúng: C)\t5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-50",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đâu là giải pháp quan trọng có ý nghĩa nền tảng để vô hiệu hóa sự lợi dụng của kẻ thù?",
    "answer": "Đáp án đúng: A)\tChăm lo nâng cao đời sống vật chất tinh thần của đồng bào các dân tộc, tôn giáo.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-51",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đâu là phương châm đổi mới công tác dân vận vùng dân tộc, tôn giáo?",
    "answer": "Đáp án đúng: C)\tChân thành, tích cực, thận trọng, kiên trì, vững chắc.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-52",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Để vô hiệu hóa sự lợi dụng vấn đề dân tộc, tôn giáo ở Việt Nam của các thế lực thù địch thì giải pháp chung cơ bản nhất là gì?",
    "answer": "Đáp án đúng: A)\tThực hiện tốt chính sách phát triển kinh tế - xã hội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-53",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Hiện nay, dân tộc Kinh ở nước ta chiếm bao nhiêu tổng dân số của cả nước?",
    "answer": "Đáp án đúng: A)\t86,2%",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-54",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đâu không phải là thủ đoạn địch lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam là gì?",
    "answer": "Đáp án đúng: C)\tGây khó khăn trong hoạt động đối ngoại.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-55",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Nội dung nào dưới đây thể hiện đúng tính chất của tôn giáo?",
    "answer": "Đáp án đúng: A)\tTính chất lịch sử.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-56",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đâu là giải pháp đầu tiên rất quan trọng đấu tranh phòng, chống sự lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam?",
    "answer": "Đáp án đúng: B)\tRa sức tuyên truyền, quán triệt quan điểm chính sách dân tộc, tôn giáo của Đảng, Nhà nước.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-57",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Giải pháp đấu tranh phòng chống địch lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam?",
    "answer": "Đáp án đúng: A)\tTuyên truyền, quán triệt quan điểm, chính sách dân tộc, tôn giáo của Đảng, Nhà nước.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-58",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Tăng cường xây dựng củng cố khối đại đoàn kết toàn dân tộc là giải pháp có vị trí như thế nào?",
    "answer": "Đáp án đúng: B)\tQuan trọng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-59",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Các dân tộc thiểu số ở Việt Nam có trình độ phát triển kinh tế - xã hội như thế nào?",
    "answer": "Đáp án đúng: C)\tCó trình độ phát triển không đều nhau.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-60",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Vấn đề dân tộc và đoàn kết các dân tộc trong Văn kiện Đại hội XIII của Đảng có vị trí chiến lược như thế nào?",
    "answer": "Đáp án đúng: A)\tCó vị trí chiến lược lâu dài trong sự nghiệp cách mạng nước ta.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-61",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Những nội dung nào sau đây không đúng trong Văn kiện Đại hội XIII về quan điểm, chính sách dân tộc của Đảng, Nhà nước hiện nay?",
    "answer": "Đáp án đúng: C)\tChống biểu hiện cực đoan dân tộc.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-62",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đâu là nội dung không đúng trong Văn kiện Đại hội XIII về quan điểm, chính sách dân tộc của Đảng, Nhà nước hiện nay?",
    "answer": "Đáp án đúng: C)\tTăng cường xây dựng hoạt động đối ngoại.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-63",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Trong Văn kiện Đại hội XIII của Đảng chỉ rõ: Thực hiện chính sách ưu tiên là người dân tộc thiểu số như thế nào?",
    "answer": "Đáp án đúng: C)\tThực hiện chính sách ưu tiên trong đào tạo, bồi dưỡng cán bộ trí thức là người dân tộc thiểu số.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-64",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Trong các giai đoạn cách mạng, chính sách dân tộc của Đảng, Nhà nước ta luôn có quan điểm nhất quán là gì?",
    "answer": "Đáp án đúng: A)\t“Thực hiện chính sách bình đẳng đoàn kết...... của cộng đồng các dân tộc Việt Nam”.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-65",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Trong công tác dân tộc, tôn giáo Đảng, Nhà nước ta cần tập trung chống những nội dung gì?",
    "answer": "Đáp án đúng: B)\tChống tư tưởng dân tộc lớn , dân tộc hẹp hòi, chống kỳ thị chia rẽ dân tộc.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-66",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Khi xuất hiện “điểm nóng” ở vùng đồng bào dân tộc, vùng tôn giáo Đảng, Nhà nước, cấp ủy, chính quyền địa phương phải giải quyết tốt vấn đề gì?",
    "answer": "Đáp án đúng: B)\tCần tìm rõ nguyên nhân biện pháp giải quyết kịp thời, không để lan rộng, không để kẻ thù lấy cớ can thiệp.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-67",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đâu không phải là biện pháp giải quyết các điểm nóng về vấn đề dân tộc, tôn giáo ở Việt Nam?",
    "answer": "Đáp án đúng: A)\tThực hiện bình đẳng, đoàn kết tôn trọng giúp đỡ lẫn nhau.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-68",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đâu không phải là thủ đoạn lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam của các thế lực thù địch?",
    "answer": "Đáp án đúng: A)\t3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-69",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Quan điểm, chính sách tôn giáo của Đảng, Nhà nước ta hiện nay là gì?",
    "answer": "Đáp án đúng: A)\tTrung thành với chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh về vấn đề tôn giáo và giải quyết vấn đề tôn giáo.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-70",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Khi tiến hành công tác tuyên truyền vận động đồng bào dân tộc thiểu số, đồng bào tôn giáo cần tập trung vào nội dung nào?",
    "answer": "Đáp án đúng: B)\tPhổ biến các quan điểm, chính sách dân tộc, tôn giáo của Đảng, Nhà nước những thông tin mới về dân tộc, tôn giáo.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-71",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đâu là giải pháp rất quan trọng trong đấu tranh phòng, chống sự lợi dụng vấn đề dân tộc, tôn giáo của các thế lực thù địch chống phá cách mạng Việt Nam?",
    "answer": "Đáp án đúng: B)\tRa sức tuyên truyền, quán triệt quan điểm, chính sách dân tộc, tôn giáo của Đảng, Nhà nước.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-72",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đâu không là giải pháp trong đấu tranh phòng, chống sự lợi dụng vấn đề dân tộc, tôn giáo của các thế lực thù địch chống phá cách mạng Việt Nam?",
    "answer": "Đáp án đúng: A)\tPhát huy bản sắc văn hóa của các dân tộc, tôn giáo ở khu vực Tây Bắc.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-73",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đâu là nội dung tuyên truyền, giáo dục trong giải pháp đấu tranh phòng, chống sự lợi dụng vấn đề dân tộc, tôn giáo của các thế lực thù địch chống phá cách mạng Việt Nam?",
    "answer": "Đáp án đúng: B)\tNội dung tuyên truyền, giáo dục phải mang tính toàn diện, tổng hợp.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-74",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Hiện nay, Đảng và Nhà nước ta cần tập trung phổ biến sâu rộng cho đồng bào các dân tộc, tôn giáo những nội dung gì?",
    "answer": "Đáp án đúng: A)\tPhổ biến sâu rộng các chủ trương chính sách phát triển kinh tế - xã hội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-75",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Đâu là phương châm đổi mới công tác dân vận vùng dân tộc, tôn giáo?",
    "answer": "Đáp án đúng: A)\tChân thành, tích cực, thận trọng, kiên trì, vững chắc, hiệu quả.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-76",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Hiện nay, Đảng và nhà nước ta cần tập trung vào giải pháp chăm lo nâng cao đời sống vật chất, tinh thần của đồng bào các dân tộc, tôn giáo. Là giải pháp như thế nào?",
    "answer": "Đáp án đúng: C)\tQuan trọng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-77",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Quan điểm, chính sách tôn giáo của Đảng, Nhà nước ta xác định nội dung cốt lõi của công tác tôn giáo là gì?",
    "answer": "Đáp án đúng: A)\tLà công tác vận động quần chúng sống “tốt đời, đẹp đạo”.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-78",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Hiện nay, Đảng và Nhà nước ta cần tập trung vào giải pháp tăng cường củng cố khối đại đoàn kết toàn dân tộc, giữ vững ổn định chính trị, xã hội. Là giải pháp như thế nào?",
    "answer": "Đáp án đúng: B)\tQuan trọng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-79",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Các thế lực thù địch vẫn luôn lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam là gì?",
    "answer": "Đáp án đúng: A)\tNhân quyền, dân chủ, tự do tôn giáo.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A2-80",
    "courseId": "nat-def-1",
    "topicId": "A2",
    "question": "Các dân tộc ở Việt Nam hiện nay có mấy đặc trưng?",
    "answer": "Đáp án đúng: C)\t4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-1",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Danh dự là gì?",
    "answer": "Đáp án đúng: A)\tSự coi trọng, đánh giá cao của tập thể và xã hội đối với một người dựa trên các giá trị tinh thần, đạo đức của người đó.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-2",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Nhân phẩm là gì?",
    "answer": "Đáp án đúng: B)\tNhững phẩm chất mà mỗi con người có được, là giá trị làm người của mỗi người.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-3",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Danh dự và nhân phẩm có mối quan hệ như thế nào?",
    "answer": "Đáp án đúng: A)\tChặt chẽ với nhau.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-4",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Danh dự của một con người được hình thành như thế nào?",
    "answer": "Đáp án đúng: B)\tQuá trình sinh trưởng, phát triển và hoàn thiện của mỗi con người.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-5",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Nhân phẩm của mỗi cá nhân được đánh giá trên cơ sở nào?",
    "answer": "Đáp án đúng: C)\tDựa trên các giá trị tinh thần, đạo đức của người đó.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-6",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Nhân phẩm và danh dự thuộc phạm trù nào sau đây?",
    "answer": "Đáp án đúng: C)\tĐạo đức.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-7",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Người có danh dự là người như thế nào?",
    "answer": "Đáp án đúng: C)\tBiết giữ gìn nhân phẩm của bản thân và làm nhân phẩm của mình được xã hội công nhận.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-8",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Người đánh mất nhân phẩm là người đánh mất cái gì?",
    "answer": "Đáp án đúng: C)\tPhẩm chất và giá trị làm người.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-9",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Xâm hại danh dự, nhân phẩm của con người được thể hiệnở hành vinào?",
    "answer": "Đáp án đúng: C)\tCả A và B.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-10",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Tội phạm là gì?",
    "answer": "Đáp án đúng: A)\tHành vi nguy hiểm cho xã hội được quy định trong Bộ Luật hình sự, do người có năng lực trách nhiệm hình sự thực hiện một cách cố ý hoặc vô ý.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-11",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Thế nào là tội xâm phạm nhân phẩm, danh dự của con người?",
    "answer": "Đáp án đúng: B)\tHành vi nguy hiểm cho xã hội được quy định trong Bộ Luật Dân sự, do người có năng lực trách nhiệm hình sự thực hiện một cách cố ý gây thiệt hại hoặc đe dọa gây thiệt hại cho nhân phẩm, danh dự của con người.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-12",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Khách thể của tội phạm là gì?",
    "answer": "Đáp án đúng: A)\tNhững quan hệ xã hội được luật hình sự bảo vệ và bị hành vi phạm tội xâm hại.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-13",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Mặt khách quan của tội phạm là gì?",
    "answer": "Đáp án đúng: A)\tMặt bên ngoài của tội phạm.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-14",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Chủ thể của tội phạm là gì?",
    "answer": "Đáp án đúng: A)\tNgười có năng lực trách nhiệm hình sự, đạt độ tuổi luật định và đã thực hiện hành vi phạm tội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-15",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Có mấy dấu hiệu pháp lýcủa tội xâm phạm nhân phẩm, danh dự của con người?",
    "answer": "Đáp án đúng: B)\t4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-16",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Tuổi chịu trách nhiệm hình sự được quy định trongBộ Luật hình sự Việt Nam như thế nào?",
    "answer": "Đáp án đúng: B)\tĐủ 15 tuổi và đủ 17 tuổi trở lên.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-17",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Mặt chủ quan của tội phạm là gì?",
    "answer": "Đáp án đúng: A)\tDiễn biến tâm lý bên trong của người phạm tội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-18",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Mặt chủ quan của tội phạm được cấu thành bởi những yếu tố nào?",
    "answer": "Đáp án đúng: A)\tLỗi, động cơ và mục đích phạm tội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-19",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Lỗi của người phạm tội xâmhại nhân phẩm, danh dự là gì?",
    "answer": "Đáp án đúng: A)\tHành vi nguy hiểm cho xã hội, mong muốn thực hiện hành vi đó.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-20",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Động cơ phạm tội là gì?",
    "answer": "Đáp án đúng: A)\tĐộng lực bên trong thúc đẩy người phạm tội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-21",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Mục đích phạm tội là gì?",
    "answer": "Đáp án đúng: B)\tKết quả trong ý thức chủ quan mà người phạm tội đặt ra phải đạt được.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-22",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Có mấy hành vi thuộc nhóm các tội xâm hại về tình dục?",
    "answer": "Đáp án đúng: C)\t03",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-23",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Thế nào là hành vi dâm ô?",
    "answer": "Đáp án đúng: C)\tHành vi tình dục không nhằm mục đích giao cấu và quan hệ tình dục.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-24",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Thủ đoạn các tội xâm hại về tình dục là gì?",
    "answer": "Đáp án đúng: A)\tDùng vũ lực.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-25",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Hậu quả của hành vi lây truyền, cố ý lây truyền HIV cho người khác là gì?",
    "answer": "Đáp án đúng: C)\tTổn thương đến sức khoẻ và ảnh hưởng đến tinh thần của nạn nhân.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-26",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Hành vi mua bán người là gì?",
    "answer": "Đáp án đúng: A)\tDùng tiền hoặc các phương tiện thanh toán khác như vàng, ngoại tệ... để trao đổi mua bán người.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-27",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Hành vi nào sau đây là tình tiết định tội của hầu hết các tội phạm về tình dục?",
    "answer": "Đáp án đúng: B)\tGiao cấu.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-28",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Hành vi sử dụng người dưới 16 tuổi vào mục đích khiêu dâm là gì?",
    "answer": "Đáp án đúng: A)\tLời nói và hành động lôi kéo, dụ dỗ, ép buộc trình diễn hoặc trực tiếp chứng kiến việc trình diễn khiêu dâm.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-29",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Hành vi đánh tráo trẻ em là gì?",
    "answer": "Đáp án đúng: A)\tTráo đứa trẻ này với đứa trẻ khác.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-30",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Hành vi chiếm đoạt trẻ em là gì?",
    "answer": "Đáp án đúng: C)\tTách chuyển trái phép đứa trẻ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-31",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Hành vi mua bán, chiếm đoạt mô hoặc bộ phận cơ thể người là gì?",
    "answer": "Đáp án đúng: C)\tCả B và C.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-32",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Hành vi mua bán, chiếm đoạt mô hoặc bộ phận cơ thể người vì mục đích gì?",
    "answer": "Đáp án đúng: A)\tKinh tế.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-33",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Hành vi nào sau đây có tính chất xúc phạm nghiêm trọng đến nhân phẩm, danh dự của người khác?",
    "answer": "Đáp án đúng: A)\tChửi bới, nhạo báng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-34",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Hành vi nào sau đây là hành vi vu khống?",
    "answer": "Đáp án đúng: A)\tBịa đặt nhằm xúc phạm danh dự hoặc nhằm gây thiệt hại đến quyền, lợi ích hợp pháp của người khác.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-35",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Hành vi nào sau đây là hành vi vu khống?",
    "answer": "Đáp án đúng: A)\tBịa đặt là người khác phạm tội và tố cáo họ trước cơ quan Nhà nước.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-36",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Có mấy tội danh thuộc nhómtội phạm về tình dục?",
    "answer": "Đáp án đúng: C)\t7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-37",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Tội hiếp dâm được quy định trong luật, Bộ luật nào sau đây?",
    "answer": "Đáp án đúng: A)\tBộ Luật Hình sự.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-38",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Tội danh nào sau đây thuộc tội phạm về tình dục?",
    "answer": "Đáp án đúng: A)\tDâm ô đối với người dưới 16 tuổi.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-39",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Hành vi dâm ô có đặc điểm gì?",
    "answer": "Đáp án đúng: A)\tThỏa mãn hoặc khêu gợi, kích thích nhu cầu tình dục.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-40",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Thủ đoạn dùng vũ lực phạm tội tình dục là gì?",
    "answer": "Đáp án đúng: A)\tDùng sức mạnh vật chất đè bẹp sự kháng cự của nạn nhân.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-41",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Thủ đoạn đe dọa dùng vũ lực phạm tội tình dục là gì?",
    "answer": "Đáp án đúng: A)\tLàm ý chí của người phụ nữ bị tê liệt, buộc họ phải chịu sự giao cấu.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-42",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Có mấy tội danh thuộc tội phạm khác xâm phạm nhân phẩm, danh dự của con người?",
    "answer": "Đáp án đúng: B)\t7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-43",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Nạn nhân của những hành vi phạm tội lây nhiễm HIV lo sợ điều gì?",
    "answer": "Đáp án đúng: C)\tTất cả các phương án trên.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-44",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Nạn nhân của các hành vi phạm tội lây nhiễm HIV thường bị quy chụp như thế nào?",
    "answer": "Đáp án đúng: A)\tVi phạm các tệ nạn xã hội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-45",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Hành vi nào sau đây là hành vi mua bán người?",
    "answer": "Đáp án đúng: C)\tMua bán, chiếm đoạt mô hoặc bộ phận cơ thể người.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-46",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Cố ý lây truyền HIV cho người khácgây ra ảnh hưởng tiêu cực gì?",
    "answer": "Đáp án đúng: A)\tTổn thương đến sức khoẻ, tinh thần của nạn nhân.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-47",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Người đưa tin không đúng sự thật về người khác gây hậu quả nghiêm trọng là người có hành vi gì?",
    "answer": "Đáp án đúng: B)\tVu khống.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-48",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Người luôn chửi bới, nhạo báng về người khác là người có hành vi gì?",
    "answer": "Đáp án đúng: A)\tXúc phạm người khác.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-49",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Quy định các tội xâm phạm danh dự, nhân phẩm của con người trong pháp luật hình sự có ý nghĩa gì?",
    "answer": "Đáp án đúng: C)\tTất cả phương án trên.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-50",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Mục tiêu phòng chống các tội xâm phạm danh dự, nhân phẩm của con người là gì?",
    "answer": "Đáp án đúng: A)\tTạo ra môi trường lành mạnh, phục vụ có hiệu quả nhiệm vụ phát triển kinh tế.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-51",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Mục tiêu phòng chống các tội xâm phạm danh dự, nhân phẩm của con người là gì?",
    "answer": "Đáp án đúng: A)\tBảo vệ cuộc sống hạnh phúc và bình yên của nhân dân.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-52",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Mục tiêu phòng chống các tội xâm phạm danh dự, nhân phẩm của con người là gì?",
    "answer": "Đáp án đúng: A)\tThực hiện có hiệu quả công tác tiếp nhận, bảo vệ và hỗ trợ nạn nhân bị mua bán trở về.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-53",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Mục tiêu phòng chống các tội xâm phạm danh dự, nhân phẩm của con người là gì?",
    "answer": "Đáp án đúng: A)\tKiềm chếcác loại tội phạm.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-54",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Mục tiêu phòng chống các tội xâm phạm danh dự, nhân phẩm của con người là gì?",
    "answer": "Đáp án đúng: A)\tLàm giảmcác loại tội phạm.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-55",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Quan điểm phòng chống các tội xâm phạm danh dự, nhân phẩm của con người là gì?",
    "answer": "Đáp án đúng: A)\tTrọng yếu, cấp bách, thường xuyên, liên tục và lâu dài.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-56",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Quan điểm phòng chống các tội xâm phạm danh dự, nhân phẩm của con người là gì?",
    "answer": "Đáp án đúng: A)\tNhiệm vụ của toàn Đảng, toàn dân và toàn quân.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-57",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Quan điểm phòng chống các tội xâm phạm danh dự, nhân phẩm của con người là gì?",
    "answer": "Đáp án đúng: A)\tChủ động phòng ngừa, tích cực đấu tranh ngăn chặn tội phạm, trong đó lấy phòng ngừa là chính.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-58",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Có mấy giải pháp phòng chống các tội xâm hại danh dự, nhân phẩm của con người?",
    "answer": "Đáp án đúng: C)\t4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-59",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Đâu là giải pháp phòng chống các tội xâm hại danh dự, nhân phẩm của con người?",
    "answer": "Đáp án đúng: A)\tĐẩy mạnh xây dựng, triển khai, áp dụng biện pháp phòng ngừa các tội xâm phạm nhân phẩm, danh dự của con người ở các địa phương.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-60",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Giải pháp phòng chống các tội xâm hại danh dự, nhân phẩm của con người là gì?",
    "answer": "Đáp án đúng: A)\tTăng cường công tác quản lý nhà nước về an ninh, trật tự xã hội ở các địa phương.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-61",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Một trong những giải pháp phòng chống các tội xâm hại danh dự, nhân phẩm của con người là gì?",
    "answer": "Đáp án đúng: A)\tNâng cao năng lực chủ thể phòng ngừa các tội xâm phạm nhân phẩm, danh dự của con người ở các địa phương.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-62",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Giải pháp phòng chống các tội xâm hại danh dự, nhân phẩm của con người là gì?",
    "answer": "Đáp án đúng: A)\tNâng cao hiệu quả phối hợp giữa các chủ thể lực phòng ngừa các tội xâm phạm nhân phẩm, danh dự của con người ở các địa phương.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-63",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Để phòng ngừa tội xâm phạm danh dự, nhân phẩm của con người trong thời gian tới cần phải tập trung vào nội dung nào?",
    "answer": "Đáp án đúng: A)\tTăng cường công tác tuyên truyền, phổ biến giáo dục pháp luật.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-64",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Để phòng ngừa tội xâm phạm danh dự, nhân phẩm của con người trong thời gian tới cần phải tập trung vào nội dung nào?",
    "answer": "Đáp án đúng: A)\tĐổi mới hình thức, nội dung, biện pháp tuyên truyền phù hợp.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-65",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Để phòng ngừa tội xâm phạm danh dự, nhân phẩm của con người trong thời gian tới cần phải tập trung vào nội dung nào?",
    "answer": "Đáp án đúng: A)\tTuyên truyền về giá trị đạo đức, truyền thống gia đình, xóm, làng, truyền thống của dân tộc.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-66",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Để phòng ngừa tội xâm phạm danh dự, nhân phẩm của con người trong thời gian tới cần phải tập trung vào nội dung nào?",
    "answer": "Đáp án đúng: A)\tTổ chức tuyên truyền sâu rộng, dưới nhiều hình thức.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-67",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Để phòng ngừa tội xâm phạm danh dự, nhân phẩm của con người trong thời gian tới cần phải tập trung vào nội dung nào?",
    "answer": "Đáp án đúng: A)\tNâng cao kỹ năng của mọi tổ chức, công dân trong phát hiện, phòng ngừa, xử lý đối với những biểu hiện, hành vi và hậu quả tác hại của tội phạm.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-68",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Để phòng ngừa tội xâm phạm danh dự, nhân phẩm của con người trong thời gian tới cần phải tập trung vào nội dung nào?",
    "answer": "Đáp án đúng: A)\tĐẩy mạnh phong trào xây dựng gia đình văn hoá, nếp sống văn minh ở các cộng đồng dân cư ở các địa phương.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-69",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Để tăng cường hiệu quả quản lý hành chính về an ninh, trật tự cần phải làm gì?",
    "answer": "Đáp án đúng: A)\tTăng cường các biện pháp quản lý giáo dục đối với những đối tượng có tiền án, tiền sự, có biếu hiện vi phạm pháp luật tại cộng đồng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-70",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Để tăng cường hiệu quả quản lý hành chính về an ninh, trật tự cần phải làm gì?",
    "answer": "Đáp án đúng: A)\tTăng cường trách nhiệm của chính quyền các cấp trong việc quản lý nhân khâu, hộ tịch, tạm trú, tạm vắng trên địa bàn dân cư.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-71",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Để tăng cường hiệu quả quản lý hành chính về an ninh, trật tự cần phải làm gì?",
    "answer": "Đáp án đúng: A)\tQuản lý các ngành nghề kinh doanh, dịch vu có điều kiện và các loại hình dịch vụ khác có liên quan đến tội xâm pham danh dự, nhân phẩm của con người.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-72",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Chính quyền các cấp cần phải làm gì trong đấu tranh phòng ngừa tội xâm phạm danh dự, nhân phẩm của con người?",
    "answer": "Đáp án đúng: A)\tTăng cường tuyên truyền, phổ biến, giáo dục pháp luật, đặc biệt pháp luật hình sự trên địa bàn.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-73",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Để phát hiện và xử lý hành vi phạm các tội xâm phạm nhân phẩm, danh dự của con người, lực lượng Công an phải làm gì?",
    "answer": "Đáp án đúng: A)\tTăng cường hợp tác với quần chúng nhân dân phối hợp với các cơ quan chức năng và các đoàn thể.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-74",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Để phát hiện và xử lý hành vi phạm các tội xâm phạm nhân phẩm, danh dự của con người, lực lượng Công an phải làm gì?",
    "answer": "Đáp án đúng: A)\tThực hiện tốt công tácdân vận, hợp tác với quần chúng nhân dân.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-75",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Để nâng cao năng lực chủ thể phòng ngừa các tội xâm phạm nhân phẩm, danh dự của con người ở các địa phương cần phải làm gì?",
    "answer": "Đáp án đúng: A)\tPhân định rõ chức năng, nhiệm vụ của các cơ quan.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-76",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Để nâng cao năng lực chủ thể phòng ngừa các tội xâm phạm nhân phẩm, danh dự của con người ở các địa phương cần phải làm gì?",
    "answer": "Đáp án đúng: A)\tNâng cao chất lượng nguồn nhân lực phòng ngừa các tội xâm phạm danh dự, nhân phẩm của con người.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-77",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Để nâng cao chất lượng nguồn nhân lực phòng ngừa các tội xâm phạm danh dự, nhân phẩm của con người, trước hết cần tập trung vào vấn đề gì?",
    "answer": "Đáp án đúng: A)\tĐảm bảo số lượng cán bộ, công chức, chiến sĩ công an.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-78",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Để nâng cao chất lượng nguồn nhân lực phòng ngừa các tội xâm phạm danh dự, nhân phẩm của con người cần, đặc biệt chú trọng ở vùng nào?",
    "answer": "Đáp án đúng: A)\tVùng sâu, vùng xa.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-79",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Để đấu tranh phòng,chống các tội xâm hại danh dự, nhân phẩm của con người, nhà trường phải làm gì?",
    "answer": "Đáp án đúng: A)\tGiáo dục cả đạo đức lẫn kiến thức.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-80",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Để đấu tranh phòng,chống các tội xâm hại danh dự, nhân phẩm của con người, Đoàn thanh niên phải làm gì?",
    "answer": "Đáp án đúng: A)\tXung kích, tình nguyện.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-81",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Trong giáo dục cho học sinh đấu tranh phòng, chống các tội xâm hại danh dự, nhân phẩm của con người, nhà trường cần đặc biệt chú trọng đến đối tượng nào?",
    "answer": "Đáp án đúng: A)\tBé gái.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-82",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Đâu là cáccơ quan bảo vệ Pháp luật?",
    "answer": "Đáp án đúng: B)\tCông an, Viện kiểm sát, Toà án.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-83",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Viện kiểm sát phải làm gì trong đấu tranh phòng ngừa tội phạm?",
    "answer": "Đáp án đúng: A)\tKiểm sát việc tuân theo pháp luật đối với các hoạt động điều tra, xét xử, thi hành án, giam giữ, giáo dục, cải tạo phạm nhân, giữ quyền công tố.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-84",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Tòa án nhân dân các cấp phải làm gì trong đấu tranh phòng ngừa tội phạm?",
    "answer": "Đáp án đúng: B)\tThông qua hoạt động xét xử các vụ án đảm bảo công minh, đúng pháp luật",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-85",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Mỗi công dân trong từng gia đình phải làm gì trong đấu tranh phòng ngừa tội phạm?",
    "answer": "Đáp án đúng: A)\tTrực tiếp làm tốt công tác phòng ngừa tội phạm ngay trong phạm vi gia đình (quản lý, giáo dục các thành viên trong gia đình).",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-86",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Mỗi công dân quán triệt và thực hiện tốt những nội dung gì trong đấu tranh phòng ngừa tội phạm?",
    "answer": "Đáp án đúng: A)\tThực hiện tốt các quyền, nghĩa vụ của công dân đã được quy định trong Hiến pháp, tích cực tham gia hoạt động phòng ngừa tội phạm.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-87",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Đâu là đối tượng tác động của tội phạm xâm phạm danh dự, nhân phẩm?",
    "answer": "Đáp án đúng: A)\tCon người.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-88",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Cơ quan nào giám sát việc tuân thủ Pháp luật trong công tác đấu tranh phòng chống tội phạm?",
    "answer": "Đáp án đúng: A)\tQuốc hội, Hội đồng nhân dân các cấp.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-89",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Mọi người có những quyền gì theo Điều 20 Hiến pháp nước Cộng hòa xã hội chủ nghĩa Việt Nam năm 2013?",
    "answer": "Đáp án đúng: C)\tQuyền bất khả xâm phạm về thân thể, được pháp luật bảo hộ về sức khỏe, danh dự và nhân phẩm.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A5-90",
    "courseId": "nat-def-1",
    "topicId": "A5",
    "question": "Quyền con người, quyền công dân được xác lập, ghi nhận và bảo vệ như thế nào?",
    "answer": "Đáp án đúng: A)\tHiến pháp xác lập, ghi nhận và được pháp luật bảo vệ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-1",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Luật An toàn thông tin mạng có hiệu lực từ ngày tháng năm nào?",
    "answer": "Đáp án đúng: 01/07/2016",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-2",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Luật An ninh mạng có hiệu lực từ ngày tháng năm nào?",
    "answer": "Đáp án đúng: 01/01/2019",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-3",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Luật An toàn thông tin mạng được thông qua ngày tháng năm nào?",
    "answer": "Đáp án đúng: 19/11/2015",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-4",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Luật An ninh mạng được thông qua ngày tháng năm nào?",
    "answer": "Đáp án đúng: 12/6/2018",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-5",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Văn bản nào quy định An toàn thông tin là an toàn kỹ thuật cho các hoạt động của các cơ sở hạ tầng thông tin?",
    "answer": "Đáp án đúng: Nghị định 64-2007/NĐ-CP.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-6",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "An toàn thông tin mạng là gì?",
    "answer": "Đáp án đúng: Là sự bảo vệ thông tin, hệ thống thông tin trên mạng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-7",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "An ninh mạng là gì?",
    "answer": "Đáp án đúng: Là sự bảo đảm hoạt động trên không gian mạng không gây phương hại đến an ninh quốc gia, trật tự, an toàn xã hội, quyền và lợi ích hợp pháp của cơ quan, tổ chức, cá nhân.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-8",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Tội phạm sử dụng công nghệ cao là gì?",
    "answer": "Đáp án đúng: Là hành vi nguy hiểm cho xã hội được quy định trong Bộ luật Hình sự có sử dụng công nghệ cao.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-9",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Đặc điểm quan trọng nhất của An toàn thông tin là gì?",
    "answer": "Đáp án đúng: Tính bí mật, tính toàn vẹn, tính sẵn sàng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-10",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Tính bí mật của thông tin là gì?",
    "answer": "Đáp án đúng: Tránh lộ thông tin đến những đối tượng không được xác thực hoặc để lọt vào các hệ thống khác.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-11",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Tính toàn vẹn của thông tin là gì?",
    "answer": "Đáp án đúng: Dữ liệu không thể bị chỉnh sửa mà không bị phát hiện.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-12",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Tính sẵn sàng của thông tin là gì?",
    "answer": "Đáp án đúng: Thông tin có thể được truy xuất bởi những người được phép vào bất cứ khi nào họ muốn.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-13",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Việt Nam đứng thứ bao nhiêu về số người dùng di động bị mã độc tấn công nhiều nhất trên thế giới?",
    "answer": "Đáp án đúng: Thứ ba",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-14",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Việt Nam đứng thứ bao nhiêu trên thế giới về số lượng địa chỉ IP dùng trong các mạng máy tính ma tấn công nước khác?",
    "answer": "Đáp án đúng: Thứ sáu",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-15",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Việt Nam đứng thứ bao nhiêu trên thế giới về phát tán tin nhắn rác?",
    "answer": "Đáp án đúng: Thứ bảy",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-16",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Việt Nam đứng thứ bao nhiêu trên thế giới về các hoạt động tấn công mạng?",
    "answer": "Đáp án đúng: Thứ mười hai",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-17",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Đâu không phải là hành vi vi phạm pháp luật trên không gian mạng?",
    "answer": "Đáp án đúng: Thông tin có thể được truy xuất bởi những người được phép",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-18",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Tin rác là gì?",
    "answer": "Đáp án đúng: Là những thông điệp vô nghĩa và gây phiền phức cho người nhận, được gửi đến nhiều người dùng với cùng một nội dung",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-19",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Tin giả là gì?",
    "answer": "Đáp án đúng: Những thông tin sai sự thật, thường là tin giật gân, được phát tán dưới vỏ bọc tin tức",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A6-20",
    "courseId": "nat-def-1",
    "topicId": "A6",
    "question": "Các hình thức của tin giả là gì?",
    "answer": "Đáp án đúng: Giả hình, giả tiếng, giả video",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-1",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Yếu tố tác động đến quá trình nhận thức về An ninh phi truyền thống là sự biến đổi từ khi nào?",
    "answer": "Đáp án đúng: A)\tCục diện quốc tế sau chiến tranh Lạnh.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-2",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu (ba chấm) … trong câu sau: “Quá trình nhận thức về an ninh phi truyền thống bị chi phối bởi sự tăng tốc và mở rộng của...”?",
    "answer": "Đáp án đúng: B)\tTiến trình toàn cầu hóa.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-3",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Hiện nay, thế giới đang tồn tại mấy mô hình An ninh quốc gia?",
    "answer": "Đáp án đúng: B)\t2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-4",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "An ninh là trạng thái như thế nào?",
    "answer": "Đáp án đúng: C)\tỔn định an toàn, không có dấu hiệu nguy hiểm đe dọa.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-5",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu: “An ninh là trạng thái ổn định an toàn và phát triển bình thường của ..., của từng tổ chức, của từng lĩnh vực hoạt động xã hội hoặc của toàn xã hội”?",
    "answer": "Đáp án đúng: C)\tCá nhân.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-6",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "An ninh quốc gia của Việt Nam diễn ra như thế nào?",
    "answer": "Đáp án đúng: B)\tSự ổn định, phát triển bền vững của chế độ xã hội chủ nghĩa và Nhà nước.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-7",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "An ninh quốc gia của Việt Nam là sự bảo đảm như thế nào đối với độc lập, chủ quyền, toàn vẹn lãnh thổ của Tổ quốc?",
    "answer": "Đáp án đúng: B)\tBất khả xâm phạm.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-8",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "An ninh truyền thống được hiểu như thế nào?",
    "answer": "Đáp án đúng: C)\tSự đảm bảo về thể chế chính trị.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-9",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "An ninh phi truyền thống là do nguyên nhân chủ yếu nào gây ra?",
    "answer": "Đáp án đúng: A)\tNhững yếu tố phi chính trị và phi quân sự gây ra.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-10",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “An ninh phi truyền thống” là sự ... của nội hàm “An ninh truyền thống”?",
    "answer": "Đáp án đúng: B)\tMở rộng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-11",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "An ninh phi truyền thống bao gồm mấy lĩnh vực?",
    "answer": "Đáp án đúng: B)\t7.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-12",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Lĩnh vực an ninh nào sau đây không thuộc “An ninh phi truyền thống”?",
    "answer": "Đáp án đúng: C)\tAn ninh trật tự.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-13",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Lĩnh vực sau đây không thuộc lĩnh vực An ninh phi truyền thống theo Báo cáo “Phát triển con người” của Liên hợp quốc?",
    "answer": "Đáp án đúng: C)\tAn ninh mạng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-14",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "An ninh phi truyền thống có mấy đặc điểm?",
    "answer": "Đáp án đúng: A)\t6.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-15",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "An ninh phi truyền thống có thể được tạo ra từ các tác nhân nào?",
    "answer": "Đáp án đúng: B)\tTác nhân tự nhiên hoặc xã hội, hoặc kết hợp cả tự nhiên và xã hội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-16",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "An ninh phi truyền thống có tính chất gì?",
    "answer": "Đáp án đúng: A)\t“Phi bạo lực” hoặc “bạo lực phi quân sự”, hoặc kết hợp cả “phi bạo lực” và “bạo lực phi quân sự”.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-17",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Đâu là đặc trưng cơ bản của An ninh phi truyền thống?",
    "answer": "Đáp án đúng: B)\tLan rộng xuyên quốc gia.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-18",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Các vấn đề An ninh phi truyền thống tác động ảnh hưởng kích thích, ... , khó kiểm soát”?",
    "answer": "Đáp án đúng: A)\tChuyển hóa lẫn nhau.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-19",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “An ninh truyền thống” và “An ninh phi truyền thống” có tính ... nhau?",
    "answer": "Đáp án đúng: C)\tChuyển hóa.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-20",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “An ninh phi truyền thống trực tiếp uy hiếp đối với ..., đời sống xã hội của các quốc gia và toàn nhân loại”?",
    "answer": "Đáp án đúng: C)\tSinh mệnh con người.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-21",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu… trong câu sau: “Giải quyết An ninh phi truyền thống vừa mang tính chủ quyền vừa mang tính...”?",
    "answer": "Đáp án đúng: C)\tHợp tác.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-22",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Phạm vi của an Ainh truyền thống thường lấy đơn vị là…”?",
    "answer": "Đáp án đúng: A)\tQuốc gia - dân tộc.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-23",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Phạm vi của An ninh phi truyền thốngbao gồm từ con người đến quốc gia và...”?",
    "answer": "Đáp án đúng: C)\tCả nhân loại.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-24",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Nội dung quan tâm của an ninh… tập trung chủ yếu ở lĩnh vực quân sự, chính trị”?",
    "answer": "Đáp án đúng: C)\tTruyền thống.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-25",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Nội dung của An ninh truyền thống tập trung chủ yếu ở lĩnh vực nào?",
    "answer": "Đáp án đúng: C)\tQuân sự và chính trị.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-26",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "“An ninh phi truyền thống”,quan tâm đến lĩnh vực nào là chủ yếu?",
    "answer": "Đáp án đúng: C)\tNhiều lĩnh vực của đời sống xã hội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-27",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Mối đe dọa của An ninh truyền thống chủ yếu đến từ đâu?",
    "answer": "Đáp án đúng: C)\tTừ bên trong và bên ngoài quốc gia.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-28",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Đâu là mối đe dọa chủ yếu của An ninh phi truyền thống?",
    "answer": "Đáp án đúng: A)\tTừ bên trong và bên ngoài quốc gia.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-29",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Ứng phó với An ninh truyền thống nhấn mạnh biện pháp...”?",
    "answer": "Đáp án đúng: A)\tChính trị, ngoại giao, quân sự.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-30",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Có mấy mối de dọa An ninh phi truyền thống chủ yếu?",
    "answer": "Đáp án đúng: A)\t5.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-31",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Đâu không phải là mối đe dọa An ninh phi truyền thống?",
    "answer": "Đáp án đúng: B)\tVấn đề tự do tín ngưỡng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-32",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Tội phạm nào là mối đe dọa chính của An ninh phi truyền thống?",
    "answer": "Đáp án đúng: C)\tTội phạm công nghệ cao; ma túy; rửa tiền.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-33",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “ … được coi là một mối đe dọa An ninh phi truyền thống chủ yếu”?",
    "answer": "Đáp án đúng: A)\tAn ninh tôn giáo, dân tộc.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-34",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Có mấy ảnh hưởng của mối đe dọa An ninh phi truyền thống đối với Việt Nam hiện nay?",
    "answer": "Đáp án đúng: B)\t6.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-35",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Đâu là ảnh hưởng chủ yếu của mối đe dọa An ninh phi truyền thống đến quốc gia?",
    "answer": "Đáp án đúng: A)\tẢnh hưởng đến an ninh quốc gia.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-36",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Có mấy mối đe dọa An ninh phi truyền thống đang tác động mạnh mẽ đối với An ninh quốc gia nước ta?",
    "answer": "Đáp án đúng: C)\t6.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-37",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Trong các mối đe dọa sau đây ở Việt Nam, mối đe dọa nào là lớn nhất?",
    "answer": "Đáp án đúng: A)\tTội phạm công nghệ cao.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-38",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Trong các mối đe dọa sau đây ở Việt Nam, mối đe dọa nào là nhỏ nhất?",
    "answer": "Đáp án đúng: B)\tAn ninh tôn giáo.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-39",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Hiện nay, để chống phá cách mạng nước ta, các thế lực thù địch coi “vấn đề kinh tế” là công cụ phương tiện như thế nào?",
    "answer": "Đáp án đúng: B)\tLà mũi nhọn.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-40",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Hiện nay, để chống phá cách mạng nước ta, các thế lực thù địch coi “vấn đề ngoại giao” là công cụ phương tiện như thế nào?",
    "answer": "Đáp án đúng: C)\tLà hỗ trợ hậu thuẫn.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-41",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Hiện nay, để chống phá cách mạng nước ta, các thế lực thù địch coi “vấn đề dân tộc, tôn giáo” là công cụ phương tiện như thế nào?",
    "answer": "Đáp án đúng: C)\tLà ngòi nổ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-42",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Hiện nay, để chống phá cách mạng nước ta, các thế lực thù địch coi “vấn đề chính trị, tư tưởng” là công cụ phương tiện như thế nào?",
    "answer": "Đáp án đúng: A)\tLà khâu đột phá.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-43",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Cho 3 mối đe dọa An ninh phi truyền thống: 1. Vấn đề an ninh tiền tệ; 2. Vấn đề an ninh dân tộc; 3. Vấn đề tội phạm. Mối đe dọa nào là lớn nhất đối với Việt Nam hiện nay?",
    "answer": "Đáp án đúng: A)\t1.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-44",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Cho 3 mối đe dọa An ninh phi truyền thống: 1. Vấn đề an ninh an toàn thông tin; 2. dịch bệnh; 3. Vấn đề an ninh lương thực. Mối đe dọa nào là nhỏ nhất đối với Việt Nam hiện nay?",
    "answer": "Đáp án đúng: C)\t3.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-45",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Cho 3 mối đe dọa An ninh phi truyền thống: 1. Vấn đề an ninh kinh tế; 2. Vấn đề an ninh tôn giáo; 3. Vấn đề khủng bố. Mối đe dọa nào là nhỏ nhất đối với Việt Nam hiện nay?",
    "answer": "Đáp án đúng: C)\t3.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-46",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Cho 3 mối đe dọa An ninh phi truyền thống: 1. Vấn đề tội phạm công nghệ cao; 2. Vấn đề dịch bệnh; 3. Vấn đề an ninh nguồn nước. Mối đe dọa nào là lớn nhất đối với Việt Nam hiện nay?",
    "answer": "Đáp án đúng: A)\t1.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-47",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Đâu được coi là ảnh hưởng của mối đe dọa An ninh phi truyền thống đối với Việt Nam hiện nay?",
    "answer": "Đáp án đúng: B)\tẢnh hưởng đến thể chế chính trị.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-48",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “... được coi là một vấn đề ảnh hưởng của mối đe dọa An ninh phi truyền thống”?",
    "answer": "Đáp án đúng: A)\tKinh tế.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-49",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Ảnh hưởng của mối đe dọa An ninh phi truyền thống đến đâu?",
    "answer": "Đáp án đúng: A)\tĐến môi trường.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-50",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Ảnh hưởng của mối đe dọa An ninh phi truyền thống đến với lực lượng nào là chủ yếu?",
    "answer": "Đáp án đúng: C)\tQuốc phòng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-51",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Đảng ta đề ra mấy quan điểm ứng phó với các mối đe dọa An ninh phi truyền thống?",
    "answer": "Đáp án đúng: A)\t2.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-52",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Việt Nam đề cập đến các mối đe dọa An ninh phi truyền thống là từ Văn kiện Đại hội Đại biểu toàn quốc lần thứ mấy?",
    "answer": "Đáp án đúng: C)\tVIII.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-53",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Thuật ngữ “An ninh phi truyền thống” được Đảng ta sử dụng từ Đại hội mấy?",
    "answer": "Đáp án đúng: C)\tXI.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-54",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Văn kiện Đảng nào dưới đây chính thức đặt vấn đề “An ninh phi truyền thống” bên cạnh “An ninh truyền thống”?",
    "answer": "Đáp án đúng: C)\tVăn kiện Đảng XII.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-55",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Phòng ngừa, ứng phó với các mối đe dọa An ninh phi truyền thống là nhiệm vụ như thế nào?",
    "answer": "Đáp án đúng: C)\tTrọng yếu, thường xuyên.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-56",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Phòng ngừa, ứng phó với các mối đe dọa An ninh phi truyền thống là nhiệm vụ ... của Hệ thống chính trị và Nhân dân”?",
    "answer": "Đáp án đúng: C)\tTrọng yếu, thường xuyên.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-57",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Những mối đe dọa An ninh phi truyền thống được xác định là đối tượng ... của Chiến lược an ninh quốc gia”?",
    "answer": "Đáp án đúng: A)\tQuan trọng.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-58",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Phòng ngừa, ứng phó với thách thức An ninh phi truyền thống là vấn đề ... của quốc gia”?",
    "answer": "Đáp án đúng: A)\tChiến lược.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-59",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Chủ động, ... hợp tác quốc tế trong phòng ngừa, ứng phó với những mối đe dọa An ninh phi truyền thống”?",
    "answer": "Đáp án đúng: C)\tTích cực.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-60",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Chủ động, tích cực hợp tác... trong phòng ngừa, ứng phó với những mối đe dọa An ninh phi truyền thống”?",
    "answer": "Đáp án đúng: C)\tQuốc tế.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-61",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Có mấy nội dung để thực hiện quan điểm của Đảng ta, về hợp tác quốc tế trong phòng ngừa, ứng phó với các mối đe dọa An ninh phi truyền thống?",
    "answer": "Đáp án đúng: B)\t4.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-62",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Hợp tác quốc tế trong phòng ngừa, ứng phó với các mối đe dọa An ninh phi truyền thống là...”?",
    "answer": "Đáp án đúng: C)\tTất yếu khách quan.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-63",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Hợp tác quốc tế trong phòng ngừa, ứng phó với các mối đe dọa An ninh phi truyền thống phải trên tinh thần như thế nào?",
    "answer": "Đáp án đúng: C)\tTin tưởng, trách nhiệm, cùng có lợi.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-64",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Kiên quyết đấu tranh làm thất bại mọi âm mưu, hành động của ... lợi dụng sự hợp tác trong phòng ngừa, ứng phó với các mối đe dọa An ninh phi truyền thống”?",
    "answer": "Đáp án đúng: C)\tCác thế lực thù địch.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-65",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Việt Nam xác định trước hết phải ... giải quyết các vấn đề An ninh phi truyền thống là chính”?",
    "answer": "Đáp án đúng: C)\tTự mình.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-66",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Có mấy giải pháp để ứng phó với các mối đe dọa An ninh phi truyền thống?",
    "answer": "Đáp án đúng: C)\t5.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-67",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Trong các giải pháp sau đây, giải pháp nào không phải là giải pháp ứng phó với các mối đe dọa An ninh phi truyền thống?",
    "answer": "Đáp án đúng: C)\tSẵn sàng sử dụng Quân đội để tiến hành các hoạt động quân sự.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-68",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Giải pháp ứng phó với các mối đe dọa An ninh phi truyền thống là: “Nâng cao ... về các mối đe dọa An ninh phi truyền thống”?",
    "answer": "Đáp án đúng: A)\tNhận thức.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-69",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Chủ động, tích cực hợp tác trong việc ứng phó với những thách thức An ninh phi truyền thống, trên cơ sở giữ vững..., phát huy tối đa nội lực”?",
    "answer": "Đáp án đúng: A)\tĐộc lập tự chủ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-70",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Có thể huy động nguồn lực tài chính để ứng phó với các mối đe dọa An ninh phi truyền thống từ những nguồn nào?",
    "answer": "Đáp án đúng: C)\tNgân sách Nhà nước, tài chính doanh nghiệp, từ quan hệ đối tác công - tư, từ nguồn xã hội hóa.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-71",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Đâu là nguồn tài chính cơ bản để sử dụng ứng phó với các mối đe dọa An ninh phi truyền thống?",
    "answer": "Đáp án đúng: A)\tNgân sách Nhà nước.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-72",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Khi ứng phó với các mối đe dọa An ninh phi truyền thống, thường sử dụng tài chính từ những nguồn nào?",
    "answer": "Đáp án đúng: C)\tCả B và C.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-73",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Vấn đề nào không thuộc An ninh phi truyền thống?",
    "answer": "Đáp án đúng: C)\tAn ninh dân số.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-74",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau đây: “An ninh phi truyền thống” xuất hiện … “An ninh truyền thống”?",
    "answer": "Đáp án đúng: C)\tMuộn hơn.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-75",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Để ứng phó với các mối đe dọa An ninh phi truyền thống, Đảng ta xác định: “Chủ động ... với thách thức An ninh phi truyền thống, không để bị động bất ngờ trong mọi tình huống”?",
    "answer": "Đáp án đúng: A)\tPhòng ngừa, ngăn chặn, ứng phó.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-76",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Việt Nam bắt đầu đưa khái niệm “An ninh môi trường” vào Luật nào?",
    "answer": "Đáp án đúng: C)\tLuật Bảo vệ môi trường.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-77",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Việt Nam bắt đầu đưa khái niệm “An ninh môi trường” vào Luật Bảo vệ môi trường từ năm nào?",
    "answer": "Đáp án đúng: C)\t2014.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-78",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Tính đến nay, ở Việt Nam, đã có “Tổ chức tội phạm khủng bố” tiến hành các hoạt động phá hoại hay chưa?",
    "answer": "Đáp án đúng: B)\tĐã từng xuất hiện và trở thành một mối nguy cơ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-79",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Cho các vấn đề An ninh phi truyền thống sau đây: “Cạn kiệt tài nguyên; khủng hoảng tài chính tiền tệ; buôn lậu ma túy; dịch bệnh...”. Đâu là vấn đề có tính chất “bạo lực phi quân sự”?",
    "answer": "Đáp án đúng: C)\tBuôn lậu ma túy.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-A7-80",
    "courseId": "nat-def-1",
    "topicId": "A7",
    "question": "Cho các vấn đề An ninh phi truyền thống sau đây: Buôn lậu ma túy; tội phạm có tổ chức; an ninh nguồn nước...”. Đâu là vấn đề có tính chất “phi bạo lực”?",
    "answer": "Đáp án đúng: C)\tAn ninh nguồn nước.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-1",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Mác - Ăngghen phân chia tính chất xã hội của chiến tranh như thế nào?",
    "answer": "Đáp án đúng: C)\tChiến tranh tiến bộ và chiến tranh phản động",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-2",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Theo quan điểm chủ nghĩa Mác - Lênin, đặc trưng của chiến tranh là gì?",
    "answer": "Đáp án đúng: A)\tĐấu tranh vũ trang",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-3",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Trong hội nghị Véc-Xây, Hồ Chí Minh đã vạch trần những nội dung gì?",
    "answer": "Đáp án đúng: C)\tVạch trần chiến tranh cướp bóc của chủ nghĩa thực dân Pháp",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-4",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Trong sức mạnh bảo vệ Tổ quốc, Bác đặc biệt coi trọng yếu tố nào?",
    "answer": "Đáp án đúng: A)\tSức mạnh nhân dân, sức mạnh lòng dân.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-5",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Hồ Chí Minh xác định tính chất xã hội của chiến tranh như thế nào?",
    "answer": "Đáp án đúng: A)\tChính nghĩa, phi nghĩa",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-6",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Quan điểm của Hồ Chí Minh về phương pháp đấu tranh cách mạng chủ yếu là gì?",
    "answer": "Đáp án đúng: C)\tDùng bạo lực cách mạng chống lại bạo lực phản cách mạng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-7",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Theo quan điểm của chủ nghĩa Mác - Lênin về nguồn gốc ra đời quân đội như thế nào?",
    "answer": "Đáp án đúng: A)\tKhi xuất hiện chế độ tư hữu về tư liệu sản xuất và sự đối kháng giai cấp trong xã hội",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-8",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Theo Tư tưởng Hồ Chí Minh, Quân Đội ta có những chức năng cơ bản nào sau đây?",
    "answer": "Đáp án đúng: B)\tChiến đấu, công tác và lao động sản xuất.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-9",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Chủ tịch Hồ Chí Minh khẳng định chiến tranh giải phóng dân tộc của Nhân dân ta là gì?",
    "answer": "Đáp án đúng: C)\tChiến tranh nhân dân dưới sự lãnh đạo của Đảng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-10",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Đâu là người đã chỉ rõ chiến tranh trở thành “bạn đường” của mọi chế độ tư hữu.",
    "answer": "Đáp án đúng: C)\tPh. Ăngghen",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-11",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Chủ tịch Hồ Chí Minh xác định mục tiêu bảo vệ Tổ quốc XHCN là gì?",
    "answer": "Đáp án đúng: C)\tBảo vệ độc lập dân tộc và CNXH.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-12",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Một trong những nội dung Tư tưởng Hồ Chí Minh về bảo vệ Tổ quốc?",
    "answer": "Đáp án đúng: C)\tLà tất yếu khách quan, thể hiện ý chí quyết tâm của nhân dân ta",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-13",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Theo quan điểm của chủ nghĩa Mác - Lênin, chiến tranh có nguồn gốc xuất hiện từ khi nào?",
    "answer": "Đáp án đúng: C)\tKhi xuất hiện chế độ tư hữu, giai cấp, nhà nước.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-14",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Quan điểm của chủ nghĩa Mác-Lênin muốn loại trừ chiến tranh phải làm gì?",
    "answer": "Đáp án đúng: B)\tPhải xóa bỏ nguồn gốc sinh ra nó",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-15",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Tiền thân của Quân đội nhân dân Việt Nam có tên là gì?",
    "answer": "Đáp án đúng: C)\tĐội Việt Nam tuyên truyền giải phóng quân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-16",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Trong chiến tranh, yếu tố nào quyết định thắng lợi trên chiến trường?",
    "answer": "Đáp án đúng: B)\tCon người và vũ khí, con người là quyết định",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-17",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Quan điểm chủ nghĩa Mác - Lênin về bản chất giai cấp của quân đội như thế nào?",
    "answer": "Đáp án đúng: B)\tMang bản chất của giai cấp, của nhà nước đã tổ chức ra quân đội",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-18",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Trong chiến tranh, Hồ Chí Minh xác định mặt trận quân sự có vị trí như thế nào?",
    "answer": "Đáp án đúng: C)\tQuân sự là việc chủ chốt trong kháng chiến",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-19",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Chọn từ thích hợp điền vào dấu ba chấm trong câu nói của Hồ Chí Minh về bạo lực cách mạng:\"Chế độ thực dân, tự bản thân nó đã là một hành động...\"?",
    "answer": "Đáp án đúng: B)\tBạo lực",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-20",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Theo quan điểm C.Ph.Claudơvít đặc trưng cơ bản của chiến tranh là gì?",
    "answer": "Đáp án đúng: C)\tSử dụng bạo lực.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-21",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Theo quan điểm của Chủ nghĩa Mác Lê nin, nguồn gốc kinh tế có tác động gì đến sự xuất hiện, tồn tại của chiến tranh?",
    "answer": "Đáp án đúng: A)\tLà nguồn gốc sâu xa",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-22",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Theo quan điểm của Chủ nghĩa Mác Lê nin, nguồn gốc xã hội có tác động gì đến sự xuất hiện, tồn tại của chiến tranh?.",
    "answer": "Đáp án đúng: B)\tLà nguồn gốc trực tiếp.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-23",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Câu nói: “Trong thời đại ngày nay còn chủ nghĩa đế quốc thì còn nguy cơ xảy ra chiến tranh...\" là của ai?",
    "answer": "Đáp án đúng: B)\tV.I.Lênin",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-24",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Câu nói:\"Chiến tranh là sự tiếp tục của chính trị bằng biện pháp bạo lực là của ai?",
    "answer": "Đáp án đúng: C)\tVI. Lênin",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-25",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Câu nói \"Người Pháp khai hóa văn minh bằng rượu lậu, thuốc phiện\" là của ai?",
    "answer": "Đáp án đúng: C)\tHồ Chí Minh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-26",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Chọn từ thích hợp điền vào dấu ba chấm trong lời nói của Hồ Chí Minh về chiến tranh nhân dân:\"Ai cũng phải...chống thực dân Pháp cứu nước\".",
    "answer": "Đáp án đúng: B)\tRa sức",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-27",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Khái niệm “Quân đội là một tập đoàn người vũ trang, có tổ chức do nhà nước xây dựng để dùng vào cuộc chiến tranh tiến công hoặc chiến tranh phòng ngự” là của ai?",
    "answer": "Đáp án đúng: B)\tPh. Ăngghen",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-28",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Chọn từ thích hợp điền vào dấu ba chấm trong câu sau của Lênin:\"Chức năng cơ bản của quân đội đế quốc là tiến hành chiến tranh...\"",
    "answer": "Đáp án đúng: A)\tXâm lược",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-29",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Thực chất quan điểm “phi chính trị hóa” quân đội của các học giả tư sản nhằm làm gì đối với quân đội?",
    "answer": "Đáp án đúng: A)\tSuy yếu sự lãnh đạo của Đảng Cộng sản đối với quân đội",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-30",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Theo Chủ nghĩa Mác - Lênin sức mạnh chiến đấu của quân đội phụ thuộc vào những yếu tố nào?",
    "answer": "Đáp án đúng: B)\tCon người, điều kiện kinh tế, chính trị, xã hội, văn hóa; vũ khí trang bị, khoa học quân sự",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-31",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Để bảo vệ thành quả của Cách mạng Tháng Mười Nga năm 1917 Lênin đã đưa ra yêu cầu gì?",
    "answer": "Đáp án đúng: C)\tGiải tán quân đội cũ và thành lập quân đội kiểu mới của giai cấp vô sản",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-32",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Chọn từ thích hợp điền vào dấu ba chấm trong câu nói của Lênin:\"Giành chính quyền đã khó, nhưng giữ được chính quyền còn...”?",
    "answer": "Đáp án đúng: C)\tKhó khăn hơn",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-33",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Chọn từ thích hợp điền vào dấu ba chấm trong câu nói của Lênin về bảo vệ Tổ quốc:\"Tuyệt đối không chủ quan, phải có thái độ...với quốc phòng\"?",
    "answer": "Đáp án đúng: B)\tNghiêm túc",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-34",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Điền từ đúng vào dấu (…) trong câu sau: “Bảo vệ sự nghiệp mà một khi ... sẽ đảm bảo cho họ cũng như con cái họ có khả năng hưởng thụ mọi thành quả văn hoá, mọi thành quả lao động của con người?",
    "answer": "Đáp án đúng: A)\tThắng lợi",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-35",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Câu nói “Bất kì đàn ông, đàn bà, bất kì người già, người trẻ, không chia tôn giáo, đảng phái, dân tộc... hễ là người Việt Nam thì phải đứng lên đánh thực dân Pháp để cứu Tổ quốc ” là của ai ?",
    "answer": "Đáp án đúng: C)\tHồ Chí Minh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-36",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Theo chủ nghĩa Mác-Lênin chiến tranh có thể đẩy nhanh sự chín muồi của cách mạng hoặc làm mất đi những gì của cách mạng?",
    "answer": "Đáp án đúng: C)\tTình thế cách mạng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-37",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Nghiên cứu quan điểm của chủ nghĩa Mác-Lênin, tư tưởng Hồ Chí Minh về chiến tranh có ý nghĩa như thế nào?",
    "answer": "Đáp án đúng: A)\tLà cơ sở khoa học đấu tranh chống lại các quan điểm sai trái về chiến tranh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-38",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Tư tưởng Hồ Chí Minh về sức mạnh chiến đấu của quân đội, yếu tố nào giữ vai trò quyết định?",
    "answer": "Đáp án đúng: C)\tCon người giữ vai trò quyết định",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-39",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Hồ Chí Minh xác định mục đích của chiến tranh chống xâm lược là gì?",
    "answer": "Đáp án đúng: A)\tBảo vệ độc lập dân tộc, chủ quyền quốc gia.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-40",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Khi xem xét bản chất của một cuộc chiến tranh, chúng ta phải xem xét nội dung gì?",
    "answer": "Đáp án đúng: C)\tMục đích chính trị của cuộc chiến tranh đó và giai cấp, Nhà nước điều hành nó",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-41",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Đâu là nguyên tắc xây dựng quân đội kiểu mới?",
    "answer": "Đáp án đúng: A)\tTuyệt đối, trực tiếp, về mọi mặt",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-42",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Lênin đã chỉ ra mấy nguyên tắc trong xây dựng quân đội kiểu mới của Hồng quân?",
    "answer": "Đáp án đúng: C)\t7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-43",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Theo quan niệm của C.Ph. Claudơvít, chiến tranh là một hành vi bạo lực dùng để buộc đối phương làm gì với ý chí của mình?",
    "answer": "Đáp án đúng: B)\tPhục tùng ý chí của mình",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-44",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Chọn từ thích hợp đưa vào dấu ba chấm trong câu nói của Lênin: “Chiến tranh là ... của chủ nghĩa đế quốc”?",
    "answer": "Đáp án đúng: B)\tBạn đường",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-45",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Theo tư tưởng Hồ Chí Minh, các chức năng của quân đội phản ánh vấn đề gì?",
    "answer": "Đáp án đúng: A)\tĐối nội, đối ngoại",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-46",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Các nhà triết học Hy lạp cổ đại quan niệm chiến tranh là gì?",
    "answer": "Đáp án đúng: A)\tLà một hiện tượng tự nhiên vốn có, hợp lý, có quy luật.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-47",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Kinh thánh quan niệm chiến tranh là gì?",
    "answer": "Đáp án đúng: C)\tLà “công cụ của Thượng đế” để đấu tranh chống lại “cái xấu” và trừng trị kẻ phạm tội",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-48",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "C.Ph.Claudơvid quan niệm chiến tranh là gì?",
    "answer": "Đáp án đúng: A)\tChiến tranh là một hành vi bạo lực dùng để buộc đối phương phục tùng ý chí của mình.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-49",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Tại sao chủ nghĩa Mác-Lênin có quan niệm khoa học về chiến tranh?",
    "answer": "Đáp án đúng: B)\tVì đứng trên lập trường duy vật biện chứng, đã luận giải chiến tranh một cách toàn diện, khoa học và cách mạng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-50",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Chiến tranh ra đời và tồn tại như thế nào?",
    "answer": "Đáp án đúng: C)\tChiến tranh ra đời, tồn tại trong những điều kiện kinh tế, xã hội nhất định và mất đi khi những điều kiện đó không còn nữa",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-51",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Chiến tranh có mấy đặc trưng?",
    "answer": "Đáp án đúng: B)\t3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-52",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Chiến tranh lạnh xuất hiện từ khi nào?",
    "answer": "Đáp án đúng: C)\tSau chiến tranh thế giới thứ hai",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-53",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Đâu là nội hàm khái niệm chiến tranh?",
    "answer": "Đáp án đúng: B)\tLà hiện tượng chính trị- xã hội có tính lịch sử…",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-54",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Có mấy nguồn gốc ra đời của chiến tranh?",
    "answer": "Đáp án đúng: A)\t2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-55",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Đâu là nguồn gốc kinh tế của chiến tranh?",
    "answer": "Đáp án đúng: B)\tSự xuất hiện và tồn tại của chế độ chiếm hữu tư nhân về tư liệu sản xuất",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-56",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Đâu là nguồn gốc xã hội của chiến tranh?",
    "answer": "Đáp án đúng: B)\tSự xuất hiện và tồn tại của giai cấp và đối kháng giai cấp",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-57",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Đâu là lý do khẳng định xung đột vũ trang trong xã hội nguyên thủy không phải là chiến tranh?",
    "answer": "Đáp án đúng: A)\tVì xung đột vũ trang trong thời kỳ nguyên thủy không phải là một hiện tượng chính trị- xã hội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-58",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Đâu là quan điểm khoa học về bản chất của chiến tranh?",
    "answer": "Đáp án đúng: B)\tBản chất chiến tranh là sự tiếp tục của chính trị bằng các biện pháp khác (cụ thể là bằng bạo lực)",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-59",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Ai là tác giả của tác phẩm “Bàn về Chiến tranh”?",
    "answer": "Đáp án đúng: C)\tClaudơvít",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-60",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Giữa chiến tranh và chính trị có quan hệ với nhau như thế nào?",
    "answer": "Đáp án đúng: A)\tChính trị chi phối, chỉ đạo và quyết định toàn bộ hoặc phần lớn tiến trình và kết cục chiến tranh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-61",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Hồ Chí Minh đã đánh giá quy luật của chiến tranh như thế nào",
    "answer": "Đáp án đúng: A)\tMạnh được, yếu thua",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-62",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Hồ Chí Minh quan niệm về tác động của chiến tranh như thế nào?",
    "answer": "Đáp án đúng: B)\tTác động đến mọi lĩnh vực của đời sống xã hội",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-63",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Hồ Chí Minh xác định tích chất xã hội của chiến tranh như thế nào ?",
    "answer": "Đáp án đúng: A)\tChiến tranh xâm lược là phi nghĩa; chiến tranh chống xâm lược là chính nghĩa.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-64",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Hồ Chí Minh quan niệm như thế nào về vai trò của con người đối với thắng lợi của chiến tranh?",
    "answer": "Đáp án đúng: A)\tLà nhân tố quyết định",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-65",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Phát huy sức mạnh tổng hợp của toàn dân đánh địch trên những mặt trận nào?",
    "answer": "Đáp án đúng: C)\tTrên tất cả các mặt trận: Quân sự; chính trị; kinh tế; văn hoá...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-66",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Tiền thân của Quân đội nhân dân Việt Nam có tên là gì?",
    "answer": "Đáp án đúng: A)\tĐội Việt Nam tuyên truyền giải phóng quân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-67",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Tôn giáo quan niệm như thế nào về nguồn gốc quân đội?",
    "answer": "Đáp án đúng: A)\tDo Thượng đế phái xuống để thống trị thần dân bảo vệ nhà thờ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-68",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Chủ nghĩa Mác - Lênin quan niệm như thế nào về quân đội?",
    "answer": "Đáp án đúng: C)\tQuân đội là một hiện tượng lịch sử, ra đời trong giai đoạn phát triển nhất định của xã hội loài người, khi xuất hiện chế độ tư hữu về tư liệu sản xuất và sự đối kháng giai cấp trong xã hội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-69",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Hình thái kinh tế - xã hội nào không tồn tại quân đội?",
    "answer": "Đáp án đúng: A)\tCộng sản nguyên thủy và cộng sản chủ nghĩa",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-70",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Quân đội được thành lập nhằm mục đích gì?",
    "answer": "Đáp án đúng: B)\tBảo vệ lợi ích của giai cấp thống trị và nhà nước đã tổ chức, nuôi dưỡng, sử dụng nó",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-71",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Trong sức mạnh chiến đấu của quân đội, yếu tố nào giữ vai trò quyết định ?",
    "answer": "Đáp án đúng: A)\tChính trị tinh thần",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-72",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Ai là người quyết định chuyển từ phương châm “đánh nhanh, thắng nhanh” thành “đánh chắc, thắng chắc” trong trận Điện Biên Phủ ?",
    "answer": "Đáp án đúng: B)\tĐại tướng Võ Nguyên Giáp",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-73",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Đâu là nguyên tắc quan trọng nhất, quyết định đến sức mạnh, sự tồn tại, phát triển, chiến đấu, chiến thắng của Hồng quân Liên Xô?",
    "answer": "Đáp án đúng: A)\tĐảng cộng sản lãnh đạo Hồng quân tăng cường bản chất giai cấp công nhân.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-74",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Theo tư tưởng Hồ Chí Minh, muốn giải phóng dân tộc, giải phóng giai cấp chúng ta phải làm gì ?",
    "answer": "Đáp án đúng: A)\tTổ chức ra bạo lực cách mạng để chống lại bạo lực phản cách mạng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-75",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Theo tư tưởng Hồ Chí Minh, yếu tố nào khẳng định Quân đội ta thực sự là quân đội kiểu mới ?",
    "answer": "Đáp án đúng: C)\tMang bản chất cách mạng của giai cấp công nhân, có tính nhân dân và tính dân tộc sâu sắc",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-76",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Theo tư tưởng Hồ Chí Minh, lực lượng tham gia Quân đội nhân dân Việt Nam là những ai?",
    "answer": "Đáp án đúng: A)\tNhững thanh niên ưu tú trong các phong trào đấu tranh yêu nước",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-77",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Theo tư tưởng Hồ Chí Minh, Quân đội ta có mấy nhiệm vụ?",
    "answer": "Đáp án đúng: A)\t2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-78",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Theo tư tưởng Hồ Chí Minh, Quân đội ta có mấy chức năng",
    "answer": "Đáp án đúng: A)\t3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-79",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Theo tư tưởng Hồ Chí Minh, đâu là nhiệm vụ của Quân đội",
    "answer": "Đáp án đúng: C)\tXây dựng một đội quân ngày càng hùng mạnh và sẵn sàng chiến đấu",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D1-80",
    "courseId": "nat-def-1",
    "topicId": "D1",
    "question": "Ai là người đã khẳng định mục tiêu bảo vệ Tổ quốc là độc lập dân tộc và chủ nghĩa xã hội, là nghĩa vụ và trách nhiệm của mọi công dân?",
    "answer": "Đáp án đúng: C)\tHồ Chí Minh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-1",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Đâu là nội dung xây dựng nền quốc phòng toàn dân, an ninh nhân dân?",
    "answer": "Đáp án đúng: C)\tTiềm lực quốc phòng, an ninh và thế trận quốc phòng, an ninh.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-2",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Nền Quốc phòng toàn dân phát triển theo hướng như thế nào?",
    "answer": "Đáp án đúng: B)\tToàn dân, toàn diện, độc lập, tự chủ, tự lực, tự cường và ngày càng hiện đại.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-3",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Để xây dựng tiềm lực quân sự, an ninh cần thực hiện tốt nội dung nào sau đây?",
    "answer": "Đáp án đúng: C)\tXây dựng lực lượng vũ trang vững mạnh toàn diện",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-4",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Có mấy nhiệm vụ xây dựng nền quốc phòng toàn dân, an ninh nhân dân vững mạnh hiện nay?",
    "answer": "Đáp án đúng: A)\t2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-5",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Một trong những đặc trưng cơ bản của nền QPTD, ANND là gì?",
    "answer": "Đáp án đúng: B)\tLà nền QPTD, ANND có sức mạnh tổng hợp do nhiều yếu tố tạo thành",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-6",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Đâu là những tiềm lực quốc phòng an ninh?",
    "answer": "Đáp án đúng: C)\tTiềm lực chính trị, tinh thần; kinh tế; khoa học, công nghệ; tiềm lực quân sự, an ninh.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-7",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Đâu là một trong những nội dung xây dựng tiềm lực quốc phòng, an ninh ngày càng vững mạnh?",
    "answer": "Đáp án đúng: B)\tXây dựng tiềm lực chính trị, tinh thần",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-8",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Đâu là một trong những nội dung xây dựng tiềm lực quốc phòng, an ninh ngày càng vững mạnh?",
    "answer": "Đáp án đúng: A)\tXây dựng tiềm lực kinh tế",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-9",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Bổ sung cụm từ phù hợp nhất trong dấu “ba chấm” sau đây: “tiềm lực chính trị, tinh thần là nhân tố cơ bản tạo nên sức mạnh của …”?",
    "answer": "Đáp án đúng: B)\tQuốc phòng, an ninh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-10",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Bổ sung cụm từ phù hợp nhất trong dấu “ba chấm” sau đây: “tiềm lực kinh tế của nền quốc phòng, an ninh là khả năng về kinh tế của đất nước có thể…nhằm phục vụ cho quốc phòng, an ninh”?",
    "answer": "Đáp án đúng: A)\tKhai thác, huy động",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-11",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Bổ sung cụm từ phù hợp nhất trong dấu “ba chấm” sau đây: “tiềm lực kinh tế của nền quốc phòng, an ninh được biểu hiện ở….”?",
    "answer": "Đáp án đúng: B)\tNhân lực, vật lực, tài lực",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-12",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Bổ sung cụm từ cho đúng khái niệm tiềm lực quân sự, an ninh: “tiềm lực quân sự, an ninh nhân dân là khả năng………có thể huy động”?",
    "answer": "Đáp án đúng: B)\tVề vật chất và tinh thần",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-13",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Nòng cốt của an ninh nhân dân là lực lượng nào?",
    "answer": "Đáp án đúng: B)\tAn ninh nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-14",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Có bao nhiêu đặc trưng cơ bản của nền QPTD, ANND?",
    "answer": "Đáp án đúng: C)\t5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-15",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Tính toàn diện trong xây dựng nền QPTD, ANND được thể hiện ở nội dung nào sau đây?",
    "answer": "Đáp án đúng: B)\tLà sức mạnh tổng hợp do nhiều yếu tố tạo thành",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-16",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Hãy chọn cụm từ đúng nhất điền vào dấu “ba chấm” trong câu sau: “Quốc phòng là công việc giữ nước của một quốc gia, bao gồm tổng thể các hoạt động đối ngoại và đối nội trên tất cả các lĩnh vực: …,” ?",
    "answer": "Đáp án đúng: B)\tKinh tế, chính trị, quân sự, văn hóa, xã hội",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-17",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Để xây dựng tiềm lực khoa học công nghệ vững mạnh cần phải làm gì?",
    "answer": "Đáp án đúng: A)\tHuy động tổng lực khoa học, công nghệ của quốc gia",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-18",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Một trong những nội dung cơ bản xây dựng tiềm lực kinh tế trong xây dựng nền QPTD, ANND là gì?",
    "answer": "Đáp án đúng: B)\tKết hợp xây dựng hạ tầng kinh tế với hạ tầng quốc phòng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-19",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Cơ sở nào xác định tính chất toàn dân của nền quốc phòng toàn dân?",
    "answer": "Đáp án đúng: C)\tTừ truyền thống, kinh nghiệm của dân tộc trong lịch sử dựng nước và giữ nước",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-20",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Một trong những biện pháp chủ yếu xây dựng nền QPTD, ANND là gì?",
    "answer": "Đáp án đúng: B)\tLuôn thực hiện tốt giáo dục quốc phòng- an ninh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-21",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Nội dung nào biểu hiện tính chất toàn dân của nền QPTD, ANND?",
    "answer": "Đáp án đúng: B)\tNền quốc phòng vì dân, của dân, do dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-22",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Xây dựng tiềm lực quốc phòng, an ninh ngày càng vững mạnh gồm mấy nội dung?",
    "answer": "Đáp án đúng: B)\t4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-23",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Một trong những nội dung xây dựng thế trận quốc phòng toàn dân, an ninh nhân dân hiện nay là gì?",
    "answer": "Đáp án đúng: A)\tPhân vùng chiến lược về quốc phòng, an ninh kết hợp với vùng kinh tế, trên cơ sở quy hoạch các vùng dân cư",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-24",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Xây dựng thế trận quốc phòng toàn dân, an ninh nhân dân được hiểu như thế nào?",
    "answer": "Đáp án đúng: B)\tLà sự tổ chức bố trí lực lượng, tiềm lực mọi mặt của đất nước và của toàn dân trên cả nước",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-25",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Đâu là nội dung quan trọng xây dựng thế trận QPTD, ANND?",
    "answer": "Đáp án đúng: C)\tPhân vùng chiến lược về quốc phòng, an ninh kết hợp với vùng kinh tế",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-26",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Mục đích xây dựng nền QPTD, ANND vững mạnh hiện nay là gì?",
    "answer": "Đáp án đúng: A)\tTạo thế chủ động cho sự nghiệp xây dựng và bảo vệ Tổ quốc",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-27",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Tiềm lực chính trị tinh thần có vai trò như thế nào trong xây dựng tiềm lực quốc phòng, an ninh?",
    "answer": "Đáp án đúng: C)\tNhân tố cơ bản tạo nên sức mạnh quốc phòng, an ninh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.010Z"
  },
  {
    "id": "card-q-D2-28",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Xây dựng nền QPTD, ANND vững mạnh hiện nay nhằm mục đích gì?",
    "answer": "Đáp án đúng: B)\tGiữ vững ổn định chính trị,môi trường hòa bình, phát triển theo định hướng XHCN.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-29",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Một trong những đặc trưng cơ bản của nền QPTD, ANND là gì?",
    "answer": "Đáp án đúng: B)\tNền QPTD, ANND chỉ có một mục đích duy nhất là tự vệ chính đáng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-30",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Xây dựng lực lượng quốc phòng, an ninh là xây dựng lực lượng nào?",
    "answer": "Đáp án đúng: A)\tLực lượng chính trị và lực lượng vũ trang nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-31",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Tiềm lực chính trị tinh thần (CTTT) trong xây dựng tiềm lực quốc phòng, an ninh là gì?",
    "answer": "Đáp án đúng: C)\tKhả năng về CTTT có thể huy động tạo nên sức mạnh để thực hiện nhiệmvụ QPAN",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-32",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Trong xây dựng nền QPTD, ANND lực lượng nào là nòng cốt?",
    "answer": "Đáp án đúng: B)\tLực lượng vũ trang nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-33",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Nền quốc phòng toàn dân, an ninh nhân dân phải gắn chặt với yếu tố nào?",
    "answer": "Đáp án đúng: C)\tNền quốc phòng toàn dân gắn chặt với nền an ninh nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-34",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Một trong những biện pháp xây dựng nền QPTD, ANND là gì?",
    "answer": "Đáp án đúng: A)\tThực hiện tốt nhiệm vụ giáo dục quốc phòng, an ninh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-35",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Nền QPTD, ANND là gì?",
    "answer": "Đáp án đúng: C)\tĐược xây dựng toàn diện và từng bước hiện đại",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-36",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Hãy lựa chọn từ còn thiều điền vào dấu “…”: Nền quốc phòng toàn dân, an ninh nhân dân là nền quốc phòng vì dân, của dân và …. tiến hành?",
    "answer": "Đáp án đúng: B)\tDo Quân đội nhân dân tiến hành",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-37",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Tiềm lực chính trị tinh thần có vai trò như thế nào trong xây dựng tiềm lực quốc phòng, an ninh?",
    "answer": "Đáp án đúng: C)\tTác động to lớn đến hiệu quả xây dựng và sử dụng các tiềm lực khác",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-38",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Nền quốc phòng toàn dân, an ninh nhân dân có vị trí như thế nào?",
    "answer": "Đáp án đúng: B)\tTạo ra sức mạnh, ngăn ngừa, đẩy lùi, đánh bại mọi âm mưu hành động của kẻ địch đến Tổ quốc Việt Nam.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-39",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Một trong những biện pháp xây dựng nền QPTD, ANND là ?",
    "answer": "Đáp án đúng: A)\tThường xuyên thực hiện giáo dục quốc phòng, an ninh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-40",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Nền an ninh nhân dân là sức mạnh về gì?",
    "answer": "Đáp án đúng: A)\tSức mạnh về tinh thần, vật chất, sự đoàn kết và truyền thống dựng nước, giữ nước của dân tộc.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-41",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Mục đích duy nhất của nền quốc phòng toàn dân, an ninh nhân dân hiện nay là ?",
    "answer": "Đáp án đúng: C)\tTự vệ chính đáng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-42",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Vai trò của tiềm lực kinh tế trong xây dựng nền QPTD, ANND là gì?",
    "answer": "Đáp án đúng: B)\tTạo sức mạnh vật chất cho nền quốc phòng toàn dân, an ninh nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-43",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Xây dựng nền quốc phòng toàn dân, an ninh nhân dân vững mạnh nhằm mục đích gì?",
    "answer": "Đáp án đúng: B)\tĐáp ứng với yêu cầu nhiệm vụ xây dựng và bảo vệ Tổ quốc",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-44",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Tiềm lực chính trị, tinh thần của nền quốc phòng toàn dân biểu hiện như thế nào ?",
    "answer": "Đáp án đúng: C)\tThái độ chính trị của nhân dân đối với quốc gia, với chế độ chính trị xã hội.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-45",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "An ninh nhân dân là sự nghiệp của ai?",
    "answer": "Đáp án đúng: B)\tLà sự nghiệp của toàn dân, do nhân dân tiến hành",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-46",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Mục đích xây dựng nền QPTD, ANND là gì?",
    "answer": "Đáp án đúng: A)\tTạo sức mạnh tổng hợp của đất nước cả về CT, QS, AN, KT, VHXH, KHCN….",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-48",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Có mấy nội dung xây dựng tiềm lực chính trị tinh thần?",
    "answer": "Đáp án đúng: C)\t4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-49",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Đâu là nội dung xây dựng tiềm lực chính trị tinh thần?",
    "answer": "Đáp án đúng: B)\tXây dựng hệ thống chính trị trong sạch, vững mạnh, phát huy quyền làm chủ của nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-50",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Có mấy nội dung xây dựng tiềm lực kinh tế?",
    "answer": "Đáp án đúng: C)\t4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-51",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Đâu là nội dung chủ yếu xây dựng tiềm lực kinh tế?",
    "answer": "Đáp án đúng: B)\tCó kế hoạch chuyển sản xuất từ thời bình sang thời chiến…",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-52",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Một trong những nội dung xây dựng tiềm lực khoa học, công nghệ là gì?",
    "answer": "Đáp án đúng: A)\tHuy động tổng lực các khoa học, công nghệ quốc gia…",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-53",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Xây dựng tiềm lực khoa học, công nghệ cần chú trọng nội dung nào sau dấy?",
    "answer": "Đáp án đúng: B)\tThực hiện tốt công tác đào tạo, bồi dưỡng, sử dụng có hiệu quả đội ngũ cán bộ khoa học kỹ thuật",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-54",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Tiềm lực KHCN được biểu hiện như thế nào?",
    "answer": "Đáp án đúng: C)\tĐược biểu hiện ở số lượng, chất lượng đội ngũ cán bộ KHKT",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-55",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Có mấy nội dung xây dựng tiềm lực quân sự, an ninh?",
    "answer": "Đáp án đúng: B)\t5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-56",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Đâu là nội dung chủ yếu xây dựng tiềm lực quân sự, an ninh?",
    "answer": "Đáp án đúng: A)\tGắn quá trình CNH, HĐH với quá trình tăng cường vũ khí trang bị cho các lực lượng vũ trang",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-57",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Tiềm lực quân sự, an ninh được biểu hiện như thế nào?",
    "answer": "Đáp án đúng: C)\tỞ khả năng duy trì và không ngừng phát triển trình độ SSCĐ, năng lực và sức mạnh chiến đấu của LLVT Nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-58",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Có mấy nội dung xây dựng thế trận quốc phòng toàn dân?",
    "answer": "Đáp án đúng: B)\t5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-59",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Nội dung chủ yếu xây dựng thế trận quốc phòng toàn dân hiện nay là gì?",
    "answer": "Đáp án đúng: C)\tXây dựng hậu phương, tạo chỗ dựa vững chắc cho thế trận QP, AN",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-60",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Xây dựng tiềm lực quân sự, an ninh cần tập trung vào nội dung nào sau đây?",
    "answer": "Đáp án đúng: A)\tXây dựng lực lượng vũ trang nhân dân vững mạnh toàn diện",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-61",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Đâu là nội dung xây dựng tiềm lực kinh tế?",
    "answer": "Đáp án đúng: C)\tĐẩy mạnh CNH, HĐH đất nước xây dựng tiềm lực kinh tế độc lập, tự chủ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-62",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Đâu là nội dung xây dựng tiềm lực chính trị tinh thần?",
    "answer": "Đáp án đúng: A)\tXây dựng tình yêu quê hương, đất nước, niềm tin của nhân dân đối với sự lãnh đạo của Đảng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-63",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Đâu là nội dung xây dựng thế trận quốc phòng toàn dân hiện nay?",
    "answer": "Đáp án đúng: B)\tXây dựng khu vực phòng thủ tỉnh (thành phố) tạo nền tảng của thế trận QPTD, ANND.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-64",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Không phải là nội dung xây dựng thế trận quốc phòng toàn dân?",
    "answer": "Đáp án đúng: A)\tXây dựng tạo chỗ dựa vững chắc đảm bảo an toàn, làm chỗ sựa vững chắc cho toàn dân đánh giặc",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-65",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Xây dựng tiềm lực chính trị tinh thần cần chú trọng nội dung nào sau đây?",
    "answer": "Đáp án đúng: A)\tXây dựng hệ thống chính trị trong sach, vững mạnh, phát huy quyền làm chủ của nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-66",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Đâu là nội dung xây dựng tiềm lực chính trị tinh thần?",
    "answer": "Đáp án đúng: A)\tXây dựng hậu phương tạo chỗ dựa vững chắc đảm bảo an toàn cho mọi lực lượng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-67",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Không phải là nội dung chủ yếu xây dựng tiềm lực quân sự, an ninh?",
    "answer": "Đáp án đúng: A)\tXây dựng lực lượng vũ trang nhân dân luôn sẵn sàng chiến đấu hoàn thành xuất sắc mọi nhiệm vụ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-68",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Xây dựng tiềm lực quân sự, an ninh cần chú trọng nội dung nào sau đây?",
    "answer": "Đáp án đúng: A)\tXây dựng đội ngũ cán bộ trong LLVT nhân dân đáp ứng yêu cầu nhiệm vụ BVTQ trong tình hình mới",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-69",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Không phải là nội dung chủ yếu xây dựng tiềm lực kinh tế?",
    "answer": "Đáp án đúng: B)\tPhát triển nông nghiệp, trang bị VKKT hiện đại cho quân đội và công an đáp ứng với yêu cầu nhiệm vụ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-70",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Đâu là nội dung chủ yếu xây dựng tiềm lực kinh tế?",
    "answer": "Đáp án đúng: C)\tKết hợp chặt chẽ phát triển KT, XH với củng cố, tăng cường QPAN",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-71",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Có mấy biện pháp xây dựng nền QPTD, ANND ?",
    "answer": "Đáp án đúng: B)\t3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-72",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Một trong những biện pháp xây dựng nền QPTD, ANND là gì?",
    "answer": "Đáp án đúng: B)\tNâng cao ý thức, trách nhiệm công dân cho sinh viên trong xây dựng nền QPTD, ANND",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-73",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Có bao nhiêu đặc trưng cơ bản của nền QPTD, ANND?",
    "answer": "Đáp án đúng: B)\t5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-74",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Đâu là nội dung về nâng cao ý thức, trách nhiệm công dân cho sinh viên trong xây dựng nền QPTD, ANND?",
    "answer": "Đáp án đúng: A)\tXây dựng nền QPTD, ANND là trách nhiệm của toàn dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-75",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Đâu là nhiệm vụ xây dựng nền quốc phòng toàn dân, an ninh nhân dân vững mạnh hiện nay?",
    "answer": "Đáp án đúng: C)\tXây dựng lực lượng QPAN đáp ứng yêu cầu bảo vệ vững chắc Tổ quốc Việt Nam XHCN",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-76",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Để xây dựng tiềm lực kinh tế cần chú trọng vào nội dung nào sau đây?",
    "answer": "Đáp án đúng: B)\tPhát triển công nghiệp quốc phòng, trang bị kỹ thuật hiện đại cho Quân đội và Công an.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-77",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Để xây dựng tiềm lực kinh tế phải không ngừng cải thiện đời sống, vật chất, tinh thần cho lực lượng nào sau đây?",
    "answer": "Đáp án đúng: B)\tCác lực lượng vũ trang nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-78",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Sinh viên phải làm gì để xây dựng nền quốc phòng toàn dân và xây dựng nền an ninh nhân dân?",
    "answer": "Đáp án đúng: B)\tTự giác, tích cực luyện tập các kỹ năng quân sự, an ninh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-79",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Có mấy nội dung về tăng cường sự lãnh đạo của Đảng, sự quản lý của nhà nước…với xây dựng nền QPTD, ANND?",
    "answer": "Đáp án đúng: C)\t4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D2-80",
    "courseId": "nat-def-1",
    "topicId": "D2",
    "question": "Có mấy nội dung về nâng cao ý thức, trách nhiệm công dân cho sinh viên trong xây dựng nền QPTD, ANND?",
    "answer": "Đáp án đúng: B)\t3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-1",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Tiến hành chiến tranh nhân dân là một quá trình như thế nào?",
    "answer": "Đáp án đúng: B)\tLà quá trình sử dụng tiềm lực mọi mặt của đất nước để chuẩn bị và tiến hành chiến tranh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-2",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Mục đích của “Kết hợp sức mạnh dân tộc với sức mạnh thời đại” là gì?",
    "answer": "Đáp án đúng: B)\tPhát huy nội lực, tranh thủ ngoại lực",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-3",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Quy luật của giành thắng lợi trong chiến tranh là gì?",
    "answer": "Đáp án đúng: A)\tMạnh được, yếu thua",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-4",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Điểm mạnh của địch khi tiến hành xâm lược nước ta là gì?",
    "answer": "Đáp án đúng: C)\tCó tiềm lực quân sự, kinh tế mạnh hơn ta gấp nhiều lần",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-5",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Mục đích quan trọng hàng dầu trong chiến tranh nhân dân là gì?",
    "answer": "Đáp án đúng: A)\tBảo vệ vững chắc độc lập, chủ quyền, thống nhất toàn vẹn lãnh thổ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-6",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Tiến hành chiến tranh nhân dân nhằm mục đích gì?",
    "answer": "Đáp án đúng: C)\tĐánh bại ý đồ xâm lược, lật đổ của kẻ thù",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-7",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Trong chiến tranh, kẻ thù thực hiện các biện pháp phi vũ trang nhằm làm gì là chủ yếu?",
    "answer": "Đáp án đúng: A)\tLừa bịp dư luận",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-8",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Một trong những cơ sở chủ yếu để ta chủ động tiến hành chiến tranh nhân dân là gì?",
    "answer": "Đáp án đúng: C)\tĐất nước được chuẩn bị sẵn sàng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-9",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Đặc điểm cơ bản của chiến tranh nhân dân là gì?",
    "answer": "Đáp án đúng: A)\tDiễn ra khẩn trương, quyết liệt phức tạp ngay từ đầu và trong suốt quá trình",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-10",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Khi tiến hành chiến tranh xâm lược nước ta, kẻ thù có điểm yếu cơ bản nào sau đây?",
    "answer": "Đáp án đúng: B)\tKhó khăn khi triển khai lực lượng, phương tiện chiến tranh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-11",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Kết hợp kháng chiến với xây dựng trong chiến tranh nhân dân nhằm để làm gì?",
    "answer": "Đáp án đúng: A)\tDuy trì tiềm lực quân sự, kinh tế đảm bảo cho chiến tranh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-12",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Sau cách mạng Tháng 8, lực lượng nào là kẻ thù chính của cách mạng Việt Nam?",
    "answer": "Đáp án đúng: A)\tThực dân Pháp.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-13",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Thắng lợi của dân tộc ta trong kháng chiến chống Mỹ có ý nghĩa gì đối với thế giới?",
    "answer": "Đáp án đúng: A)\tLà nguồn cổ vũ to lớn đối với các dân tộc đang đấu tranh chống chủ nghĩa đế quốc",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-14",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Thắng lợi của dân tộc ta trong kháng chiến chống Mỹ có ý nghĩa gì đối với thế giới?",
    "answer": "Đáp án đúng: C)\tPhá vỡ phòng tuyến quan trọng ngăn chặn Chủ nghĩa cộng sản ở Đông Nam Á của đế quốc Mỹ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-15",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Có các loại hậu phương nào trong chiến tranh?",
    "answer": "Đáp án đúng: B)\tHậu phương chiến lược, hậu phương vùng chiến lược, hậu phương tại chỗ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-16",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Thế trận chiến tranh nhân dân được tổ chức như thế nào?",
    "answer": "Đáp án đúng: A)\tTổ chức rộng trên phạm vi cả nước nhưng có trọng tâm, trọng điểm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-17",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Tổ chức thế trận chiến tranh nhân dân phụ thuộc vào yếu tố nào?",
    "answer": "Đáp án đúng: B)\tVào việc tổ chức bố trí lực lượng lao động, dân cư ở từng địa bàn và trên cả nước",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-18",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Trong hai cuộc kháng chiến, chiến dịch nào là chủ yếu, tại sao?",
    "answer": "Đáp án đúng: C)\tChiến dịch tiến công là chủ yếu vì địch ở trên đất nước ta",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-19",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Có mấy đặc điểm trong chiến tranh nhân dân bảo vệ Tổ quốc?",
    "answer": "Đáp án đúng: A)\t3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-20",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Nội dung quan điểm “thực hiện toàn dân đánh giặc” trong chiến tranh nhân dân có vị trí như thế nào?",
    "answer": "Đáp án đúng: B)\tLà quan điểm cơ bản xuyên suốt, thể hiện tính nhân dân sâu sắc trong chiến tranh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-21",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Hồ Chí Minh khẳng định mục đích cuộc chiến tranh xâm lược của thực dân Pháp là gì?",
    "answer": "Đáp án đúng: C)\tLà cướp nước, thống trị các dân tộc thuộc địa",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-22",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Một trong những tính chất của chiến tranh nhân dân Việt Nam là gì?",
    "answer": "Đáp án đúng: A)\tLà cuộc chiến tranh nhân dân toàn dân, toàn diện dưới sự lãnh đạo của Đảng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-23",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Mục đích chính trị của cuộc chiến tranh xâm lược là gì?",
    "answer": "Đáp án đúng: A)\tThường được chúng che đậy bằng mục đích khác mang tính mỵ dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-24",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Đâu là “Điểm yếu” của địch khi tiến hành chiến tranh xâm lược nước ta?",
    "answer": "Đáp án đúng: A)\tLà cuộc chiến tranh phi nghĩa, bị dư luận thế giới lên án",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-25",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Thế trận chiến tranh nhân dân là gì?",
    "answer": "Đáp án đúng: C)\tLà sự tổ chức bố trí lực lượng để tiến hành chiến tranh và hoạt động tác chiến.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-26",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Hãy điền cụm từ đúng trong quan điểm của Đảng ta về chiến tranh nhân dân bảo vệ Tổ quốc:\"tiến hành chiến tranh nhân dân, toàn dân đánh giặc lấy…\"?",
    "answer": "Đáp án đúng: A)\tLực lượng vũ trang nhân dân làm nòng cốt",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-27",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Tính chất của chiến tranh nhân dân bảo vệ Tổ quốc ở nước ta là gì ?",
    "answer": "Đáp án đúng: B)\tChiến tranh chính nghĩa, tự vệ, cách mạng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-28",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Lực lượng tiến hành chiến tranh nhân dân là lực lượng nào sau đây?",
    "answer": "Đáp án đúng: B)\tToàn dân, toàn quân và tất cả các lực lượng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-29",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Tính chất của cuộc chiến tranh nhân dân Việt Nam là gì?",
    "answer": "Đáp án đúng: C)\tMang tính hiện đại",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-30",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Âm mưu của kẻ thù khi xâm lược nước ta là gì?",
    "answer": "Đáp án đúng: B)\tĐánh nhanh, thắng nhanh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-31",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Thắng lợi trên mặt trận nào sau đây là yếu tố quyết định để kết thúc chiến tranh?",
    "answer": "Đáp án đúng: C)\tQuân sự",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-32",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Để đánh thắng đội quân xâm lược trong chiến tranh nhân dân bảo vệ Tổ quốc Đảng ta dựa vào sức mạnh nào sau đây?",
    "answer": "Đáp án đúng: C)\tSức mạnh của toàn dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-33",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Theo tư tưởng Hồ Chí Minh, trong xây dựng phong trào toàn dân đánh giặc thì lực lượng vũ trang nhân dân có vị trí như thế nào?",
    "answer": "Đáp án đúng: B)\tNòng cốt",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-34",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Trong chiến tranh nhân dân, vì sao phải kết hợp đấu tranh quân sự với bảo đảm an ninh chính trị?",
    "answer": "Đáp án đúng: A)\tLực lượng phản động sẽ tiến hành các hoạt động phá hoại làm rối loạn hậu phương ta",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-35",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Chỉ thị kháng chiến kiến quốc chỉ ra ba việc khó khăn của cách mạng Việt Nam là gì?",
    "answer": "Đáp án đúng: C)\tChống thực dân Pháp, trừ nạn đói, xử trí với bọn Đại Việt, Việt Nam quốc dân đảng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-36",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Tháng 12/1946 Bác kêu gọi nhân dân ta đứng lên đánh thực dân Pháp với tinh thần như thế nào?",
    "answer": "Đáp án đúng: C)\tThà hy sinh tất cả",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-37",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Tháng 11/ 1946, thực dân Pháp tăng them quân, đổ bộ lên Đà Nẵng, Đồ Sơn, Cát Bà để thực hiện chiến lược gì?",
    "answer": "Đáp án đúng: C)\tĐánh nhanh, thắng nhanh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-38",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Trong chiến tranh nhân dân bảo vệ Tổ quốc, tiến hành chiến tranh toàn diện được thể hiện như thế nào?",
    "answer": "Đáp án đúng: C)\tTiến công địch trên tất cả các mặt trận: quân sự, chính trị, kinh tế, ngoại giao...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-39",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Đâu là “Đối tượng tác chiến” của chiến tranh nhân dân bảo vệ Tổ quốc?",
    "answer": "Đáp án đúng: C)\tChủ nghĩa đế quốc và lực lượng phản động có hành động phá hoại, xâm lược lật đổ cách mạng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-40",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Trong chiến tranh nhân dân nội dung: “Phối hợp chặt chẽ chống quân địch tiến công từ bên ngoài vào và BLLĐ bên trong” được xác định như thế nào?",
    "answer": "Đáp án đúng: A)\tLà nội dung chủ yếu",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-41",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Nếu chiến tranh xảy ra, chúng ta đánh giá quân địch có điểm mạnh gì?",
    "answer": "Đáp án đúng: A)\tCó tiềm lực quân sự, kinh tế, khoa học công nghệ lớn hơn ta gấp nhiều lần",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-42",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Khi chiến tranh xảy ra, lực lượng nào là lực lượng nòng cốt cho địa phương đánh giặc?",
    "answer": "Đáp án đúng: C)\tBộ đội địa phương và dân quân tự vệ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-43",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Trong chiến tranh, yếu tố nào quyết định thắng lợi trên chiến trường?",
    "answer": "Đáp án đúng: C)\tCon người và vũ khí, con người là quyết định",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-44",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Trong chiến tranh nhân dân thì “Lực lượng toàn dân” được tổ chức như thế nào?",
    "answer": "Đáp án đúng: C)\tTổ chức chặt chẽ thành lực lượng quần chúng rộng rãi và lực lượng quân sự",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-45",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Hậu phương trong chiến tranh có đặc điểm gì?",
    "answer": "Đáp án đúng: C)\tĐịa phương không có hoặc ít có chiến sự, tương đối an toàn ổn định",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-46",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Thủ đoạn của địch khi tiến hành xâm lược nước ta?",
    "answer": "Đáp án đúng: A)\tBao vây, phong tỏa, sau sử dụng hỏa lực đánh bất ngờ, ồ ạt, tiến tới lật đổ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-47",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Khi tiến hành chiến tranh xâm lược nước ta địch có điểm yếu nào?",
    "answer": "Đáp án đúng: A)\tĐây là cuộc chiến tranh phi nghĩa, bị dư luận thế giới lên án",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-48",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Lực lượng vũ trang 3 thứ quân bao gồm những lực lượng nào?",
    "answer": "Đáp án đúng: B)\tBộ đội chủ lực; bộ đội địa phương; dân quân tự vệ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-49",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Thế nào là cuộc chiến tranh mang tính hiện đại?",
    "answer": "Đáp án đúng: A)\tHiện đại về vũ khí, trang bị, tri thức, và nghệ thuật quân sự",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-50",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Tiến hành chiến tranh nhân dân, toàn dân đánh giặc Đảng ta xác định lấy lực lượng nào làm nòng cốt?",
    "answer": "Đáp án đúng: C)\tLực lượng vũ trang nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-51",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Trong tiến hành chiến tranh toàn diện, đấu tranh trên lĩnh vực nào là chủ yếu?",
    "answer": "Đáp án đúng: C)\tĐấu tranh trên lĩnh vực quân sự",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-52",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Cuộc chiến tranh nhân dân của ta là cuộc chiến tranh như thế nào?",
    "answer": "Đáp án đúng: B)\tLà một cuộc chiến tranh chính nghĩa, tự vệ, cách mạng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-53",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Yếu tố nào quyết định đến giành thắng lợi trong chiến tranh?",
    "answer": "Đáp án đúng: A)\tThắng lợi trên chiến trường",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-54",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Trong chiến tranh những hình thức đấu tranh nào là hình thức đấu tranh cơ bản?",
    "answer": "Đáp án đúng: C)\tĐấu tranh vũ trang, đấu tranh chính trị",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-55",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Tại sao phải thu hẹp không gian chiến tranh?",
    "answer": "Đáp án đúng: A)\tĐể không cho địch mở rộng chiến tranh ra phạm vi cả nước",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-56",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Chuẩn bị mọi mặt cho chiến tranh thì mặt nào giữ vai trò quan trọng nhất?",
    "answer": "Đáp án đúng: B)\tChuẩn bị về con người",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-57",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Sức mạnh trong chiến tranh được thể hiện ở các yếu tố thế nào?",
    "answer": "Đáp án đúng: A)\tLà sức mạnh tổng hợp của các yếu tố",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-58",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Tại sao phải vừa kháng chiến, vừa duy trì sản xuất trong chiến tranh bảo vệ Tổ quốc?",
    "answer": "Đáp án đúng: B)\tĐể đảm bảo vật chất cho chiến tranh và ổn định đời sống nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-59",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Trước chiến tranh xảy ra phải chuẩn bị tốt các kế hoạch nào?",
    "answer": "Đáp án đúng: C)\tKế hoạch kết hợp kinh tế với quốc phòng, kịp thời chuyển đất nước sang thời chiến; động viên thời chiến; tổ chức phòng thủ dân sự, phân tán, sơ tán, phòng tránh.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-60",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Trong chiến tranh kết hợp giữa đấu tranh quân sự trên chiến trường với bảo đảm yếu tố nào ở hậu phương?",
    "answer": "Đáp án đúng: A)\tAn ninh chính trị, giữ gìn trật tự, an toàn xã hội",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-61",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Để tạo sức mạnh tổng hợp trong chiến tranh cần kết hợp sức mạnh nào?",
    "answer": "Đáp án đúng: B)\tSức mạnh dân tộc với sức mạnh thời đại",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-62",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Mục đích của phát huy nội lực, tranh thủ ngoại lực trong chiến tranh là gì?",
    "answer": "Đáp án đúng: B)\tĐể tạo sức mạnh tổng hợp cho chiến tranh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-63",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Thế trận chiến tranh nhân dân được bố trí như thế nào?",
    "answer": "Đáp án đúng: C)\tTrên cả nước có trọng tâm, trọng điểm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-64",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Để có thế trận chiến tranh nhân dân vững chắc, hiện nay cần tập trung xây dựng khu vực phòng thủ như thế nào?",
    "answer": "Đáp án đúng: A)\tVững mạnh toàn diện",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-65",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Lực lượng tiến hành chiến tranh nhân dân?",
    "answer": "Đáp án đúng: C)\tToàn dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-66",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Chiến tranh nhân dân do lực lượng nào lãnh đạo?",
    "answer": "Đáp án đúng: A)\tDo Đảng ta lãnh đạo",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-67",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Xây dựng LLVT nhân dân lấy xây dựng về yếu tố nào làm cơ sở?",
    "answer": "Đáp án đúng: B)\tXây dựng về chính trị",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-68",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Kẻ thù xâm lược nước ta, có thể sẽ sử dụng lực lượng tiến công như thế nào?",
    "answer": "Đáp án đúng: A)\tKết hợp lực lượng tiến công từ bên ngoài với bạo loạn lật đổ ở bên trong",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-69",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Thế nào là đánh giặc toàn diện?",
    "answer": "Đáp án đúng: B)\tĐánh giặc trên tất cả các lĩnh vực: Chính trị, quân sự, kinh tế, ngoại giao, văn hóa - xã hội…",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-70",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Trong chiến tranh nhân tố nào giữ vai trò quyết định?",
    "answer": "Đáp án đúng: C)\tCon người",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-71",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Trong chiến tranh nhân dân của ta lấy phát huy sức mạnh nào là chính?",
    "answer": "Đáp án đúng: A)\tPhát huy sức mạnh của dân tộc",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-72",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Mục đích của chiến tranh nhân dân bảo vệ Tổ quốc?",
    "answer": "Đáp án đúng: C)\tĐánh bại ý đồ xâm lược lật đổ của kẻ thù đối với cách mạng nước ta",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-73",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Trongtiến hành chiến tranh nhân dân thì sử dụng tiềm lực nào làm nòng cốt?",
    "answer": "Đáp án đúng: C)\tTiềm lực quốc phòng, an ninh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-74",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Mục đích của các thế lực thù địch lợi dụng vấn đề dân tộc, tôn giáo, dân chủ, nhân quyền để làm gì đối với cách mạng nước ta?",
    "answer": "Đáp án đúng: C)\tĐể tạo cớ can thiệp vào công việc nội bộ của nước ta",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-75",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Khi tiến hành chiến tranh xâm lược nước ta địch có điểm mạnh mang tính ưu thế tuyệt đối nào?",
    "answer": "Đáp án đúng: A)\tVề sức mạnh quân sự, kinh tế và tiềm lực KHCN",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-76",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Tại sao ta phải tiến hành chiến tranh toàn dân, toàn diện?",
    "answer": "Đáp án đúng: B)\tĐể huy động mọi nguồn lực trong chiến tranh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-77",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Có mấy quan điểm của Đảng trong chiến tranh nhân dân bảo vệ Tổ quốc?",
    "answer": "Đáp án đúng: C)\t6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-78",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Có mấy nội dung chủ yếu trong chiến tranh nhân dân bảo vệ Tổ quốc?",
    "answer": "Đáp án đúng: B)\t3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-79",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Trong các quan điểm của Đảng trong chiến tranh nhân dân bảo vệ Tổ quốc thì quan điểm nào là cơ bản xuyên suốt nhất?",
    "answer": "Đáp án đúng: A)\tQuan điểm 1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D3-80",
    "courseId": "nat-def-1",
    "topicId": "D3",
    "question": "Trong chiến tranh hình thức đấu tranh chính trị được xác định là hình thức đấu tranh gì?",
    "answer": "Đáp án đúng: C)\tLà một hình thức đấu tranh cơ bản",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-1",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Lực lượng vũ trang nhân dân Việt Nam bao gồm các lực lượng nào?",
    "answer": "Đáp án đúng: C)\tQuân đội nhân dân, công an nhân dân và dân quân tự vệ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-2",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Đảng Cộng sản Việt Nam lãnh đạo lực lượng vũ trang nhân dân theo nguyên tắc nào?",
    "answer": "Đáp án đúng: C)\tTuyệt đối, trực tiếp, về mọi mặt",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-3",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Đảng Cộng sản Việt Nam lãnh đạo lực lượng vũ trang nhân dân như thế nào?",
    "answer": "Đáp án đúng: A)\tTheo hệ thống tổ chức của Đảng từ Trung ương đến cơ sở",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-4",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Mối quan hệ giữa Đảng Cộng sản Việt Nam với lực lượng vũ trang nhân dân Việt Nam như thế nào?",
    "answer": "Đáp án đúng: B)\tĐảng độc tôn nắm quyền lãnh đạo lực lượng vũ trang nhân dân Việt Nam",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-5",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Quan điểm nào là chưa đúng trong xây dựng lực lượng vũ trang nhân dân của Đảng Cộng sản Việt Nam hiện nay?",
    "answer": "Đáp án đúng: B)\tXây dựng lực lượng vũ trang nhân dân lấy chất lượng là chính, lấy xây dựng về quân sự làm cơ sở",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-6",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Để đáp ứng yêu cầu bảo vệ Tổ quốc trong tình hình mới, cần xây dựng lực lượng vũ trang nhân dân như thế nào?",
    "answer": "Đáp án đúng: C)\tGọn, mạnh, cơ động, có sức chiến đấu cao",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-7",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Đâu là quan điểm của Đảng ta trong xây dựng lực lượng vũ trang nhân dân?",
    "answer": "Đáp án đúng: A)\tXây dựng LLVTND lấy chất lượng là chính, lấy xây dựngchính trị làm cơ sở",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-8",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Quân đội nhân dân Việt Nam bao gồm những lực lượng nào?",
    "answer": "Đáp án đúng: B)\tLực lượng thường trực và lực lượng dự bị động viên",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-9",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Xây dựng quân đội nhân dân, công an nhân dân Việt Nam theo hướng nào trong tình hình hiện nay?",
    "answer": "Đáp án đúng: A)\tCách mạng, chính quy, tinh nhuệ, từng bước hiện đại",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-10",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Xây dựng lực lượng dự bị động viên trong tình hình hiện nay theo hướng nào sau đây?",
    "answer": "Đáp án đúng: C)\tHùng hậu, được huấn luyện và quản lý tốt, bảo đảm khi cần thiết có thể động viên nhanh chóng theo kế hoạch",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-11",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Phương hướng xây dựng lực lượng quân tự vệ hiện nay?",
    "answer": "Đáp án đúng: B)\tVững mạnh, rộng khắp, lấy chất lượng làm chính",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-12",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Lực lượng dân quân, tự vệ gồm có những thành phần nào?",
    "answer": "Đáp án đúng: C)\tDân quân tự vệ tại chỗ; Dân quân tự vệ cơ động; Dân quân thường trực; Dân quân tự vệ biển; Dân quân tự vệ phòng không, pháo binh, trinh sát, thông tin, công binh, phòng hóa, y tế",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-13",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Cần xây dựnglực lượng dân quân tự vệ hiện nay như thế nào?",
    "answer": "Đáp án đúng: B)\tVững mạnh, rộng khắp nhưng có trọng tâm, trọng điểm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-14",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Đội Việt Nam Tuyên truyền giải phóng quân do ai đặt tên?",
    "answer": "Đáp án đúng: C)\tChủ tịch Hồ Chí Minh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-15",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Đảng ta xác định, một trong các thách thức lớn của đất nước ta hiện nay là gì?",
    "answer": "Đáp án đúng: A)\tTụt hậu xa hơn về kinh tế so với nhiều nước trong khu vực và trên thế giới",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-16",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Tổ chức nào sau đây là tổ chức vũ trang?",
    "answer": "Đáp án đúng: C)\tQuân đội, công an",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-17",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Tổ chức nào sau đây là tổ chức bán vũ trang?",
    "answer": "Đáp án đúng: C)\tDân quân, tự vệ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-18",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Nắm vững quan điểm “tự lực, tự cường” trong xây dựng lực lượng vũ trang nhân dân có ý nghĩa gì?",
    "answer": "Đáp án đúng: A)\tĐể giữ vững tính độc lập, tự chủ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-19",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Tại sao, trong xây dựng lực lượng vũ trang, phải lấy xây dựng chính trị làm cơ sở?",
    "answer": "Đáp án đúng: B)\tLà cơ sở để nâng cao chất lượng tổng hợp của lực lượng vũ trang",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-20",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Chọn từ thích hợp điền vào dấu … trong câu nói của Bác sau đây: “Quân đội ta trung với Đảng, hiếu với dân, …vì độc lập tự do của Tổ quốc, vì chủ nghĩa xã hội, nhiệm vụ nào cũng hoàn thành, khó khăn nào cũng vượt qua, kẻ thù nào cũng đánh thắng”?",
    "answer": "Đáp án đúng: B)\tSẵn sàng chiến đấu hy sinh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-21",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Một trong những nội dung để xây dựng quân đội cách mạng hiện nay là gì?",
    "answer": "Đáp án đúng: C)\tXây dựng quân đội có kỷ luật tự giác, nghiêm minh, dân chủ rộng rãi",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-22",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Chức năng cơ bản của Quân đội nhân dân Việt Nam thể hiện vấn đề gì?",
    "answer": "Đáp án đúng: C)\tPhản ánh cả mặt đối nội, đối ngoại của quân đội",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-23",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Nhân tố nào là quan trọng hàng đầu trong xây dựng lực lượng vũ trang nhân dân Việt Nam?",
    "answer": "Đáp án đúng: A)\tXây dựng về chính trị",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-24",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Để xây dựng Quân đội và Công an ngày càng tinh nhuệ, thì nội dung quan trọng hàng đầu là gì?",
    "answer": "Đáp án đúng: A)\tTinh nhuệ về chính trị",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-25",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Đâu là chức năng của Quân đội nhân dân Việt Nam?",
    "answer": "Đáp án đúng: A)\tChức năng đội quân chiến đấu",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-26",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Xây dựng Quân đội và Công an tinh nhuệ về chính trị được biểu hiện như thế nào?",
    "answer": "Đáp án đúng: A)\tCó khả năng phân tích và kết luận chính xác đúng - sai, từ đó có thái độ chính trị đúng đắn trước mọi tình hình diễn biến",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-27",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Trong các quan điểm, nguyên tắc sau đây về xây dựng lực lượng vũ trang nhân dân, đâu là quan điểm, nguyên tắc cơ bản nhất?",
    "answer": "Đáp án đúng: C)\tBảo đảm lực lượng vũ trang nhân dân luôn trong tư thế sẵn sàng chiến đấu và chiến đấu thắng lợi",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-28",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Một trong những nội dung để bảo đảm lực lượng vũ trang nhân dân luôn trong tư thế sẵn sàng chiến đấu và chiến đấu thắng lợi là gì?",
    "answer": "Đáp án đúng: C)\tChấp hành nghiêm chế độ trực chiến",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-29",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Đảng Cộng sản Việt Nam lãnh đạo lực lượng vũ trang nhân dân Việt Nam có ý nghĩa gì?",
    "answer": "Đáp án đúng: C)\tBảo đảm Đảng nắm chắc lực lượng vũ trang nhân dân trong mọi tình huống",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-30",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Sự lãnh đạo “trực tiếp” của Đảng đối với lực lượng vũ trang nhân dân được thể hiện như thế nào?",
    "answer": "Đáp án đúng: B)\tĐảng lãnh đạo lực lượng vũ trang nhân dân bằng hệ thống tổ chức từ Trung ương đến cơ sở và không thông qua bất cứ một khâu trung gian nào",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-31",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Một trong những quan điểm, nguyên tắc về xây dựng lực lượng vũ trang nhân dân trong giai đoạn mới hiện nay là gì?",
    "answer": "Đáp án đúng: B)\tXây dựng lực lượng vũ trang nhân dân lấy chất lượng là chính, lấy xây dựng chính trị làm cơ sở",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-32",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Đâu không phải là nhiệm vụ của Quân đội?",
    "answer": "Đáp án đúng: A)\tThực hiện chức năng đội quân lao động sản xuất",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-33",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Đâu không phải là quan điểm của Đảng ta, về xây dựng lực lượng vũ trang nhân dânhiện nay?",
    "answer": "Đáp án đúng: A)\tTự chủ xây dựng lực lượng vũ trang nhân dân, không hợp tác với các nước tư bản chủ nghĩa để tránh bị lệ thuộc",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-34",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Đội Việt Nam tuyên truyền giải phóng quân ra đời vào thời gian nào, ai làm đội trưởng?",
    "answer": "Đáp án đúng: B)\t22/12/1944, đồng chí Hoàng Sâm làm đội trưởng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-35",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Để giữ vững và phát huy bản chất cách mạng của lực lượng vũ trang nhân dân cần thực hiện tốt nguyên tắc nào?",
    "answer": "Đáp án đúng: C)\tGiữ vững và tăng cường sự lãnh đạo của Đảng đối với lực lượng vũ trang",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-36",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau:Quân đội nhân dân là … để bảo vệ Tổ quốc, bảo vệ Đảng, Nhà nước, Nhân dân và Chế độ xã hội chủ nghĩa.",
    "answer": "Đáp án đúng: A)\tCông cụ bạo lực sắc bén",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-37",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Để xây dựng lực lượng vũ trang nhân dân“lấy chất lượng làm chính” cần làm gì?",
    "answer": "Đáp án đúng: A)\tNắm vững và giải quyết tốt mối quan hệ giữa số lượng và chất lượng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-38",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Quan điểm nào sau đây là sai với các quan điểm xây dựng lực lượng vũ trang nhân dân?",
    "answer": "Đáp án đúng: B)\tXây dựng lực lượng vũ trang lấy chất lượng là chính, lấy xây dựng về quân sự làm cơ sở",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-39",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Một trong những biện pháp để nâng cao chất lượng sẵn sàng chiến đấu của lực lượng vũ trang nhân dân là gì?",
    "answer": "Đáp án đúng: A)\tThường xuyên làm tốt công tác huấn luyện và diễn tập chiến đấu",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-40",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Cơ sở xuất phát nào sau đây là quan trọng nhất, để Đảng ta đi đến xác định “xây dựng lực lượng vũ trang nhân dân phải lấy xây dựng về chính trị làm cơ sở”?",
    "answer": "Đáp án đúng: A)\tKẻ thù luôn tìm mọi cách thực hiện âm mưu “phi chính trị hóa” đối với lực lượng vũ trang nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-41",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Bảo đảm lực lượng vũ trang nhân dân luôn trong tư thế sẵn sàng chiến đấu và chiến đấu thắng lợi nhằm mục đích gì?",
    "answer": "Đáp án đúng: B)\tChủ động đối phó kịp thời và thắng lợi trong mọi tình huống có thể xảy ra",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-42",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Xây dựng Quân đội nhân dân và Công an nhân dân chính quy để làm gì?",
    "answer": "Đáp án đúng: A)\tTăng cường sức mạnh chiến đấu tổng hợp",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-43",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Đâu không phải là nhiệm vụ của Quân đội?",
    "answer": "Đáp án đúng: C)\tThực hiện chức năng đội quân chiến đấu và công tác",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-44",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Xây dựng Quân đội nhân dân, Công an nhân dân “chính quy” là xây dựng như thế nào?",
    "answer": "Đáp án đúng: C)\tThống nhất về mọi mặt",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-45",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Tại sao chúng ta phải xây dựng lực lượng vũ trang nhân dân theo hướng “từng bước hiện đại”?",
    "answer": "Đáp án đúng: A)\tNền kinh tế và trình độ khoa học công nghệ của đất nước ta,chưa đáp ứng yêu cầu ngay một lúc có thể trang bị hiện đại cho toàn thể lực lượng vũ trang nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-46",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Quy luật tồn tại và phát triển của dân tộc ta là gì?",
    "answer": "Đáp án đúng: A)\tDựng nước đi đôi với giữ nước",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-47",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Bản chất giai cấp của Quân đội nhân dân Việt Nam là gì?",
    "answer": "Đáp án đúng: C)\tBản chất của giai cấp công nhân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-48",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Mục tiêu, lý tưởng chiến đấu của Quân đội nhân dân Việt Nam là gì?",
    "answer": "Đáp án đúng: B)\tĐộc lập dân tộc và chủ nghĩa xã hội",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-49",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Lực lượng vũ trang nhân dân là gì?",
    "answer": "Đáp án đúng: C)\tLà các tổ chức vũ trang và bán vũ trang của nhân dân Việt Nam",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-50",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Lực lượng nào là lực lượng xung kích trong khởi nghĩa toàn dân giành chính quyền?",
    "answer": "Đáp án đúng: C)\tLực lượng vũ trang nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-51",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Lực lượng nào là lực lượng nòng cốt của quốc phòng toàn dân và chiến tranh nhân dân?",
    "answer": "Đáp án đúng: B)\tLực lượng vũ trang nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-52",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Nhiệm vụ chiến lược của cách mạng Việt Nam hiện nay là gì?",
    "answer": "Đáp án đúng: C)\tXây dựng và bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-53",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Mục tiêu xây dựng nước Việt Nam là gì?",
    "answer": "Đáp án đúng: A)\tDân giàu, nước mạnh, dân chủ, công bằng, văn minh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-54",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Một trong các thách thức lớn của đất nước ta hiện nay là gì?",
    "answer": "Đáp án đúng: C)\tChệch hướng xã hội chủ nghĩa",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-55",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Quân đội nhân dân Việt Nam có mấy nhiệm vụ?",
    "answer": "Đáp án đúng: C)\t5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-56",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Một trong những quan điểm xây dựng lực lượng vũ trang nhân dân trong giai đoạn mới là gì?",
    "answer": "Đáp án đúng: C)\tBảo đảm lực lượng vũ trang nhân dân luôn trong tư thế sẵn sàng chiến đấu và chiến đấu thắng lợi",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-57",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Một trong các thách thức lớn của đất nước, được Đảng taxác định là gì?",
    "answer": "Đáp án đúng: C)\tCác thế lực thù địch thực hiện chiến lược “diễn biến hòa bình”, bạo loạn lật đổ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-58",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Bản chất của kỉ luật trong quân đội là gì?",
    "answer": "Đáp án đúng: C)\tLà tự giác và nghiêm minh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-59",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Nhân tố nào là nhân tố quyết định sức mạnh chiến đấu của Quân đội nhân dân Việt Nam?",
    "answer": "Đáp án đúng: A)\tNhân tố con người",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-60",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Dân quân là lực lượng được tổ chức ở đâu?",
    "answer": "Đáp án đúng: A)\tĐược tổ chức ở địa phương",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-61",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Tự vệ là lực lượng được tổ chức ở đâu?",
    "answer": "Đáp án đúng: B)\tĐược tổ chức ở cơ quan nhà nước, tổ chức chính trị, …",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-62",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Dân quân tự vệ là lực lượng như thế nào?",
    "answer": "Đáp án đúng: C)\tLà lực lượng vũ trang quần chúng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-63",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Dân quân tự vệ là lực lượng như thế nào?",
    "answer": "Đáp án đúng: A)\tLà lực lượng vũ trang không thoát ly sản xuất, công tác",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-64",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Đâu không phải là quan điểm của Đảng, Nhà nước ta về xây dựng lực lượng vũ trang nhân dân trong giai đoạn mới?",
    "answer": "Đáp án đúng: C)\tBảo đảm xây dựng lực lượng dự bị động viên và dân quân tự vệ hùng mạnh, rộng khắp",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-65",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Dân quân tự vệ biển là lực lượng như thế nào?",
    "answer": "Đáp án đúng: B)\tLàm nhiệm vụ trên các hải đảo, vùng biển Việt Nam",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-66",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Lực lượng dự bị động viên bao gồm những lực lượng nào?",
    "answer": "Đáp án đúng: C)\tQuân nhân dự bị và phương tiện kỹ thuật dự bị",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-67",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Việc đăng ký, quản lý và sắp xếp lực lượng dự bị động viên như thế nào là đúng?",
    "answer": "Đáp án đúng: A)\tLực lượng dự bị động viên được đăng ký, quản lý và sắp xếp vào đơn vị dự bị động viên để sẵn sàng bổ sung cho lực lượng thường trực của Quân đội nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-68",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Quân nhân dự bị bao gồm những lực lượng nào?",
    "answer": "Đáp án đúng: B)\tSĩ quan dự bị, quân nhân chuyên nghiệp dự bị và hạ sĩ quan, binh sĩ dự bị",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-69",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Đơn vị dự bị động viên là gì?",
    "answer": "Đáp án đúng: C)\tĐơn vị dự bị động viên là tổ chức quân sự gồm phần lớn hoặc toàn bộ là quân nhân dự bị và phương tiện kỹ thuật dự bị",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-70",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Điền từ còn thiếu và dấu … trong câu sau:Đơn vị dự bị động viên là tổ chức quân sự gồm … là quân nhân dự bị và phương tiện kỹ thuật dự bị.",
    "answer": "Đáp án đúng: A)\tPhần lớn hoặc toàn bộ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-71",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Một trong những biện pháp chủ yếu xây dựng lực lượng vũ trang nhân dân là gì?",
    "answer": "Đáp án đúng: C)\tXây dựng đội ngũ cán bộ lực lượng vũ trang có phẩm chất, trình độ, năng lực tốt.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-72",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Trong các quan điểm sau đây, đâu là quan điểm phản ánh chức năng, nhiệm vụ chủ yếu, cơ bản, thường xuyên của lực lượng vũ trang nhân dân?",
    "answer": "Đáp án đúng: C)\tBảo đảm lực lượng vũ trang nhân dân luôn trong tư thế sẵn sàng chiến đấu và chiến đấu thắng lợi",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-73",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Sự lãnh đạo “tuyệt đối” của Đảng đối với lực lượng vũ trang nhân dân được thể hiện như thế nào?",
    "answer": "Đáp án đúng: A)\tĐảng là lực lượng duy nhất, độc tôn nắm quyền lãnh đạo LLVTND",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-74",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Trong các phương án sau đây, phương án nào được xác định là một trong các thách thức lớn của đất nước ta hiện nay?",
    "answer": "Đáp án đúng: C)\tTình trạng suy thoái về tư tưởng, chính trị, đạo đức, lối sống của một bộ phận cán bộ, đảng viên gắn với tệ quan liêu, tham nhũng, lãng phí",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-75",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Đâu là quan điểm của Đảng ta về xây dựng lực lượng vũ trang nhân dân trong giai đoạn hiện nay?",
    "answer": "Đáp án đúng: A)\tGiữ vững và tăng cường sự lãnh đạo của Đảng đối với lực lượng vũ trang nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-76",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Dân quân thường trực là lực lượng làm nhiệm vụ ở đâu?",
    "answer": "Đáp án đúng: C)\tLàm nhiệm vụ tại các địa bàn trọng điểm về quốc phòng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-77",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Quân đội nhân dân Việt Nam có mấy chức năng?",
    "answer": "Đáp án đúng: A)\t3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-78",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Bản chất của “chức năng đội quân công tác” của Quân đội ta là gì?",
    "answer": "Đáp án đúng: A)\tLà công tác vận động quần chúng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-79",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau đây:Công an nhân dân là … để bảo vệ Đảng, Nhà nước, Nhân dân và Chế độ XHCN",
    "answer": "Đáp án đúng: B)\tThanh bảo kiếm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D4-80",
    "courseId": "nat-def-1",
    "topicId": "D4",
    "question": "Ngày thành lập Quân đội nhân dân Việt Nam là ngày, tháng, năm nào?",
    "answer": "Đáp án đúng: B)\t22/12/1944",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-1",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Đâu là cơ sở lý luận của sự kết hợp phát triển KT-XHvới tăng cường củng cố quốc phòng, an ninh ở Việt Nam?",
    "answer": "Đáp án đúng: A)\tXuất phát từ mối quan hệ mang tính tất yếu của kinh tế, quốc phòng, an ninh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-2",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung nào sau đây là cơ sở lý luận của sự kết hợp phát triển KT-XH với tăng cường củng cố quốc phòng, an ninh ở Việt Nam?",
    "answer": "Đáp án đúng: B)\tXuất phát từ kinh tế là yếu tố quyết định đến quốc phòng, an ninh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-3",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Đâu là cơ sở lý luận của sự kết hợp phát triển KT-XHvới tăng cường củng cố quốc phòng, an ninh ở Việt Nam ?",
    "answer": "Đáp án đúng: C)\tXuất phát từ quốc phòng, an ninh tác động tích cực, tiêu cực trở lại với kinh tế, bảo vệ và tạo điều kiện thúc đẩy kinh tế phát triển",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-4",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung nào sau đây là cơ sở thực tiễn của sự kết hợp phát triển KT-XHvới tăng cường củng cố quốc phòng, an ninh ở Việt Nam?",
    "answer": "Đáp án đúng: C)\tDựng nước đi đôi với giữ nước là quy luật tồn tại, phát triển của dân tộc ta",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-5",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Việc kết hợp phát triển kinh tế xã hội với tăng cường, củng cố quốc phòng, an ninh được thể hiện ở nội dung nào sau đây?",
    "answer": "Đáp án đúng: B)\tXây dựng chiến lược phát triển kinh tế của quốc gia, trong việc hoạch định mục tiêu phát triển quốc gia,...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-6",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Hiện nay, nước ta xác định mấy vùng kinh tế trọng điểm?",
    "answer": "Đáp án đúng: C)\t3 vùng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-7",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Vùng kinh tế trọng điểm phía Bắc gồm những tỉnh, thành phố nào?",
    "answer": "Đáp án đúng: C)\tHà Nội, Hải Phòng, Quảng Ninh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-8",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Vùng kinh tế trọng điểm phía Nam gồm những tỉnh, thành phố nào?",
    "answer": "Đáp án đúng: A)\tThành phố Hồ Chí Minh, Đồng Nai, Bà Rịa - Vũng Tàu",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-9",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Vùng kinh tế trọng điểm Miền trung gồm những tỉnh, thành phố nào?",
    "answer": "Đáp án đúng: B)\tĐà Nẵng, Thừa Thiên Huế, Dung Quất - Quảng Ngãi",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-10",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Kết hợp phát triển KT-XHvới tăng cường củng cố QP,AN trong phân vùng lãnh thổ được thể hiện ở nội dung nào sau đây?",
    "answer": "Đáp án đúng: C)\tTrong quy hoạch tổng thể phát triển KT-XHvới QP,AN",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-11",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Tại sao đảng ta lại chú trọng hơn đối với các vùng kinh tế trọng điểm về mặt kinh tế?",
    "answer": "Đáp án đúng: A)\tCó mật độ dân cư và tính chất đô thị hóa cao, gắn liền với các khu công nghiệp lớn, đặc khu kinh tế, các liên doanh có vốn đầu tư nước ngoài",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-12",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Tại sao đảng ta lại chú trọng hơn đối với các vùng kinh tế trọng điểm về mặt quốc phòng, an ninh?",
    "answer": "Đáp án đúng: A)\tThường nằm trong các khu vực phòng thủ và phòng thủ then chốt của đất nước",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-13",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung hàng đầu trong kết hợp kinh tế xã hội với quốc phòng, an ninh đối với vùng kinh tế trọng điểm là gì?",
    "answer": "Đáp án đúng: A)\tTrong quy hoạch, kế hoạch xây dựng các thành phố, các khu công nghiệp cần lựa chọn quy mô trung bình, bố trí phân tán, …",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-14",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Tại sao đảng ta lại chú trọng hơn đối với các vùng kinh tế trọng điểm về mặt quốc phòng, an ninh?",
    "answer": "Đáp án đúng: B)\tLà nơi có nhiều mục tiêu quan trọng phải bảo vệ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-15",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Tại sao đảng ta lại chú trọng hơn đối với các vùng kinh tế trọng điểm về mặt quốc phòng, an ninh?",
    "answer": "Đáp án đúng: C)\tLà địa bàn trọng điểm để địch thực hiện chiến lược \"Diễn biến hòa bình\", bạo loạn lật đổ với nước ta",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-16",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Đối với các vùng kinh tế trọng điểm nội dung kết hợp kinh tế với quốc phòng, anninh cần tập trung vào vấn đề nào sau?",
    "answer": "Đáp án đúng: C)\tTrong quy hoạch, kế hoạch xây dựng các thành phố, các khu công nghiệp cần lựa chọn quy mô trung bình, bố trí phân tán, trải đều trên diện rộng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-17",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Ở các vùng kinh tế trọng điểm nội dung kết hợp kinh tế với quốc phòng, an ninh cần tập trung vào vấn đề nào sau?",
    "answer": "Đáp án đúng: A)\tPhải kết hợp chặt chẽ trong xây dựng kết cấu hạ tầng kinh tế với kết cấu hạ tầng của nền quốc phòng toàn dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-18",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Trongcác vùng kinh tế trọng điểm nội dung kết hợp kinh tế với quốc phòng, anninh cần tập trung vào vấn đề nào sau?",
    "answer": "Đáp án đúng: B)\tTrong quá trình xây dựng các khu công nghiệp tập trung, đặc khu kinh tế phải gắn với quy hoạch xây dựng lực lượng quốc phòng và an ninh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-19",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung kết hợp kinh tế với quốc phòng, an ninh ở các vùng kinh tế trọng điểm cần tập trung vào vấn đề nào sau?",
    "answer": "Đáp án đúng: C)\tViệc xây dựng, phát triển kinh tế ở các vùng kinh tế trọng điểm phải nhằm đáp ứng phục vụ nhu cầu dân sinh thời bình ...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-20",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Ở vùng biên giới nội dung kết hợp kinh tế với quốc phòng, an ninh cần tập trung vào vấn đề gì?",
    "answer": "Đáp án đúng: C)\tPhải quan tâm đầu tư phát triển kinh tế với củng cố quốc phòng và an ninh ở các vùng cửa khẩu, các vùng giáp biên giới với các nước",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-21",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Việc kết hợp kinh tế với quốc phòng, an ninh ở vùng biên giới cần tập trung vào nội dung nào sau đây?",
    "answer": "Đáp án đúng: A)\tPhải tổ chức tốt việc định canh, định cư tại chỗ ...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-22",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Đối với vùng biên giới nội dung kết hợp kinh tế với quốc phòng, an ninh cần tập trung vào vấn đề nào sau?",
    "answer": "Đáp án đúng: C)\tTập trung xây dựng các xã trọng điểm về kinh tế và quốc phòng, an ninh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-23",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Ở vùng biên giới nội dung kết hợp kinh tế với quốc phòng, an ninh cần tập trung vào vấn đề nào sau?",
    "answer": "Đáp án đúng: C)\tThực hiện tốt chương trình xóa đói, giảm nghèo, ...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-24",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung kết hợp kinh tế với quốc phòng, an ninh đối với vùng biển đảocần tập trung vào vấn đề gì?",
    "answer": "Đáp án đúng: A)\tTập trung trước hết vào xây dựng, hoàn thiện chiến lược phát triển kinh tế ...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-25",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Ở vùng biển đảo nội dung kết hợp kinh tế với quốc phòng, an ninh cần tập trung vào vấn đề nào sau?",
    "answer": "Đáp án đúng: B)\tXây dựng quy hoạch, kế hoạch từng bước đưa dân ra vùng ven biển ...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-26",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Trong kết hợp kinh tế với quốc phòng, an ninh ở vùng biển đảocần tập trung vào nội dung nào?",
    "answer": "Đáp án đúng: C)\tNhà nước phải có cơ chế chính sách thỏa đáng động viên, khích lệ dân ra đảo bám trụ làm ăn lâu dài",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-27",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung kết hợp kinh tế với quốc phòng, an ninh ở vùng biển đảocần tập trung vào vấn đề nào sau?",
    "answer": "Đáp án đúng: C)\tPhát triển các loại hình dịch vụ trên biển, đảo, tạo điều kiện cho dân bám trụ, sinh sống, làm ăn",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-28",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Đối với vùng biển đảo nội dung kết hợp kinh tế với quốc phòng, an ninh cần tập trung vào vấn đề nào sau?",
    "answer": "Đáp án đúng: A)\tXây dựng cơ chế, chính sách tạo điều kiên mở rộng liên kết làm ăn kinh tế ở vùng biển, đảo thuộc chủ quyền nước ta với các nước phát triển",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-29",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Việc kết hợp kinh tế với quốc phòng, an ninh ở vùng biển đảocần tập trung vào nội dung nào sau?",
    "answer": "Đáp án đúng: B)\tChú trọng đầu tư phát triển chương trình đánh bắt xa bờ,...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-30",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Trong kết hợp kinh tế với quốc phòng, an ninh ở vùng biển đảocần tập trung vào vấn đề nào?",
    "answer": "Đáp án đúng: C)\tXây dựng phương án đối phó với các tình huống có thể xảy ra ở vùng biển, đảo nước ta",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-31",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh tập trung vào ngành nào sau đây?",
    "answer": "Đáp án đúng: C)\tTrong công nghiệp",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-32",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Để làm tốt việc kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh cần tập trung vào ngành nào sau đây?",
    "answer": "Đáp án đúng: A)\tTrong nông, lâm, ngư nghiệp",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-33",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Việc kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh cần tập trung vào ngành nào sau đây?",
    "answer": "Đáp án đúng: B)\tGiao thông vận tải, bưu điện, y tế, khoa học - công nghệ, ...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-34",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Đâu là nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong công nghiệp?",
    "answer": "Đáp án đúng: C)\tKết hợp ngay từ khâu quy hoạch bố trí các đơn vị kinh tế của ngành công nghiệp",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-35",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung nào sau đây thể hiện sự kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong công nghiệp?",
    "answer": "Đáp án đúng: C)\tTập trung đầu tư phát triển một số ngành công nghiệp liên quan đến quốc phòng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-36",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Trong công nghiệp, nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh như thế nào?",
    "answer": "Đáp án đúng: A)\tPhát triển công nghiệp quốc gia theo hướng mỗi nhà máy, xí nghiệp vừa có thể sản xuất hàng dân dụng, vừa có thể sản xuất hàng quân sự",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-37",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Đâu là nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong công nghiệp?",
    "answer": "Đáp án đúng: B)\tCác nhà máy công nghiệp quốc phòng trong thời bình, ngoài việc sản xuất ra hàng quân sự phải tham gia sản xuất hàng dân sự chất lượng cao, phục vụ tiêu dùng trong nước và xuất khẩu",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-38",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong công nghiệp là gì?",
    "answer": "Đáp án đúng: C)\tMở rộng liên doanh, liên kết giữa ngành công nghiệp nước ta với công nghiệp của các nước tiên tiến trên thế giới; ưu tiên những ngành, lĩnh vực có tính lưỡng dụng cao",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-39",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Việc kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong công nghiệp được thực hiện như thế nào?",
    "answer": "Đáp án đúng: C)\tThực hiện chuyển giao công nghệ hai chiều, từ công nghiệp quốc phòng vào công nghiệp dân dụng và ngược lại.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-40",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung nào sau đây thể hiện sự kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong công nghiệp?",
    "answer": "Đáp án đúng: A)\tPhát triển hệ thống phòng không công nghiệp và phát triển lực lượng tự vệ để bảo vệ các nhà máy, xí nghiệp trong cả thời bình và thời chiến",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-41",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Trong công nghiệp việc kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh được thể hiện ở nội dung nào sau?",
    "answer": "Đáp án đúng: B)\tXây dựng kế hoạch động viên công nghiệp quốc gia phục vụ thời chiến",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-42",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong nông, lâm, ngư nghiệp là gì?",
    "answer": "Đáp án đúng: C)\tKết hợp phải nhằm khai thác có hiệu quả tiềm năng đất, rừng, đảo và lực lượng lao động...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-43",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Đâu là nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong nông, lâm, ngư nghiệp?",
    "answer": "Đáp án đúng: C)\tKết hợp trong nông, lâm, ngư nghiệp phải gắn với việc giải quyết tốt các vấn đề xã hội, như: xóa đói, giảm nghèo, nâng cao dân trí...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-44",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Trong nông, lâm, ngư nghiệp nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh như thế nào?",
    "answer": "Đáp án đúng: A)\tPhải kết hợp gắn việc động viên đưa dân ra lập nghiệp ở các đảo để xây dựng các làng, xã, huyện đảo vững mạnh, xây dựng lực lượng tự vệ, lực lượng dân quân biển, đảo.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-45",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Việc kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong nông, lâm, ngư nghiệp được thể hiện như thế nào?",
    "answer": "Đáp án đúng: B)\tPhải đẩy mạnh phát triển trồng rừng gắn với công tác định canhđịnhcư, xây dựng các cơ sở chính trị vững chắc ở các vùng rừng núi biên giới nước ta, đặc biệt là ở Tây Bắc, Tây Nguyên và Tây Nam Bộ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-46",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung nào sau đây thể hiện sự kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong giao thông vận tải ?",
    "answer": "Đáp án đúng: C)\tPhát triển hệ thống giao thông vận tải đồng bộ cả đường bộ, đường sắt, đường không, đường thuỷ, ...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-47",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Đâu là nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninhtrong giao thông vận tải?",
    "answer": "Đáp án đúng: C)\tXây dựng các mạng đường bộ, cần chú trọng mở rộng, nâng cấp các tuyến trục đường Bắc - Nam với tuyến đường trục dọc Trường Sơn, đường Hồ Chí Minh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-48",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Trong giao thông vận tải nội dung nào sau đây thể hiện sự kết hợpphát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh?",
    "answer": "Đáp án đúng: A)\tTrong thiết kế, thi công các công trình giao thông vận tải, đặc biệt là các tuyến vận tải chiến lược, phải tính đến cả nhu cầu hoạt động thời bình và thời chiến",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-49",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Đâu là nội dung kết hợpphát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong giao thông vận tải?",
    "answer": "Đáp án đúng: B)\tỞ các vùng đồng bằng ven biển, đi đôi với phát triển hệ thống đường bộ, cần chú trọng cải tạo, phát triển đường sông, đường biển, xây dựng các cảng sông, cảng biển, bảo đảm đi lại, bốc dỡ thuận tiện",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-50",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninhtrong giao thông vận tải được thể hiện như thế nào?",
    "answer": "Đáp án đúng: C)\tXây dựng kế hoạch động viên giao thông vận tải cho thời chiến",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-51",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Trong bưu chính viễn thông nội dung kết hợpphát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh được thể hiện như thế nào?",
    "answer": "Đáp án đúng: C)\tPhải kết hợp chặt chẽ giữa ngành bưu điện quốc gia với ngành thông tin quân đội, công an để phát triển hệ thống thông tin quốc gia hiện đại,...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-52",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Đâu là nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninhtrong bưu chính viễn thông?",
    "answer": "Đáp án đúng: A)\tCó phương án thiết kế xây dựng và bảo vệ hệ thống thông tin liên lạc một cách vững chắc trong mọi tình huống",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-53",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung kết hợpphát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninhtrong bưu chính viễn thông là gì?",
    "answer": "Đáp án đúng: B)\tCác phương tiện thông tin liên lạc và điện tử cần phải được bảo đảm bí mật và có khả năng chống nhiễu cao, phòng chống chiến tranh thông tin điện tử của địch",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-54",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Việc kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninhtrong bưu chính viễn thông là gì?",
    "answer": "Đáp án đúng: C)\tKhi hợp tác với nước ngoài về xây dựng, mua sắm các thiết bị thông tin điện tử phải cảnh giác cao, lựa chọn đối tác, có phương án chống âm mưu phá hoại của địch",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-55",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung nào sau đât là sự kết hợpphát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninhtrong bưu chính viễn thông?",
    "answer": "Đáp án đúng: C)\tXây dựng kế hoạch động viên thông tin liên lạc cho thời chiến",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-56",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Đâu là nội dung kết hợpphát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninhtrong xây dựng cơ bản ?",
    "answer": "Đáp án đúng: A)\tKhi xây dựng bất cứ công trình nào, ở đâu, quy mô nào cũng phải tính đến yếu tố tự bảo vệ và có thể chuyển hoá phục vụ được cả cho quốc phòng, an ninh, cho phòng thủ tác chiến và phòng thủ dân sự.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-57",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Trong xây dựng cơ bảnnội dung nào sau đây là sự kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh?",
    "answer": "Đáp án đúng: B)\tKhi xây dựng các thành phố đô thị, phải gắn với các khu vực phòng thủ địa phương, phải xây dựng các công trình ngầm...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-58",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Việc kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong xây dựng cơ bản được thể hiện như thế nào?",
    "answer": "Đáp án đúng: C)\tKhi xây dựng các khu công nghiệp tập trung, các nhà máy, xí nghiêp lớn, quan trọng đều phải tính đến khả năng bảo vệ và di dời khi cần thiết",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-59",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Đâu là nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong xây dựng cơ bản?",
    "answer": "Đáp án đúng: C)\tKhi cấp phép đầu tư xây dựng cho các đối tác nước ngoài, phải có sự tham gia ý kiến của cơ quan quân sự có thẩm quyền",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-60",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Theo em vùng nào là vùng dễ mất ổn định về quốc phòng, an ninh trong bối cảnh hiện nay?",
    "answer": "Đáp án đúng: A)\tVùng biển, đảo; vùng kinh tế trọng điểm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-61",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung nào sau đây thể hiệnkinh tế quyết định đến quốc phòng, an ninh?",
    "answer": "Đáp án đúng: A)\tKinh tế quyết định đến nguồn gốc ra đời, sức mạnh của quốc phòng – an ninh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-62",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Đâu là nội dung thể hiện kinh tế quyết định đến quốc phòng, an ninh?",
    "answer": "Đáp án đúng: B)\tBản chất của chế độ kinh tế - xã hội quyết định đến bản chất của quốc phòng - an ninh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-63",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Kinh tế quyết định đến quốc phòng, an ninh được thể hiện ở nội dung nào sau đây?",
    "answer": "Đáp án đúng: C)\tKinh tế quyết định đến việc cung cấp số lượng, chất lượng nguồn nhân lực cho quốc phòng an ninh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-64",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung nào sau đây thể hiện kinh tế quyết định đến quốc phòng an, ninh?",
    "answer": "Đáp án đúng: C)\tKinh tế quyết định đến việc cung cấp cơ sở vật chất, kỹ thuật cho hoạt động quốc phòng, an ninh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-65",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Quốc phòng, an ninh tác động trở lại với kinh tế xã hội theo hướng nào?",
    "answer": "Đáp án đúng: C)\tCả tích cực và tiêu cực",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-66",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Quốc phòng, an ninh tác động tích cực với kinh tế xã hội như thế nào?",
    "answer": "Đáp án đúng: A)\tQuốc phòng và an ninh vững mạnh sẽ tạo môi trường hòa bình, ổn định lâu dài, tạo điều kiện thuận lợi cho phát triển kinh tế - xã hội",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-67",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung nào sau đây thể hiện quốc phòng, an ninh tác động tích cực với kinh tế xã hội?",
    "answer": "Đáp án đúng: B)\tQuá trình thực hiện nhiệm vụ quốc phòng và an ninh trong thời bình, ở mức độ nhất định cũng có tác dụng kích thích kinh tế phát triển",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-68",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Quốc phòng, an ninh tác động tiêu cực với kinh tế, xã hội như thế nào?",
    "answer": "Đáp án đúng: C)\tHoạt động quốc phòng và an ninh tiêu tốn đáng kể một phần nguồn nhân lực, vật lực, tài chính của xã hội",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-69",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Sự tác động tiêu cự của quốc phòng, an ninh với kinh tế, xã hội được biểu hiện ở nội dung nào sau đây?",
    "answer": "Đáp án đúng: C)\tHoạt động quốc phòng, an ninh còn ảnh hưởng đến đường lối phát triển kinh tế, cơ cấu kinh tế",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-70",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Nội dung nào sau đây thể hiện quốc phòng, an ninh tác động tiêu cực với kinh tế, xã hội?",
    "answer": "Đáp án đúng: A)\tHoạt động QP&AN còn có thể dẫn đến huỷ hoại môi trường sinh thái, để lại hậu quả nặng nề cho kinh tế, nhất là khi chiến tranh xảy ra",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-71",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Hoạt động kinh tế là gì?",
    "answer": "Đáp án đúng: B)\tLà toàn bộ quá trình hoạt động sản xuất và tái sản xuất ra của cải vật chất",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-72",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Quốc phòng là gì?",
    "answer": "Đáp án đúng: C)\tLà công cuộc giữ nước của một quốc gia, ...",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-73",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "An ninh là gì?",
    "answer": "Đáp án đúng: C)\tAn ninh là trạng thái của quốc gia có sự ổn định về mọi mặt, các lợi ích quốc gia được toàn vẹn không bị xâm phạm hoặc bị đe dọa xâm phạm.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-74",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Kết hợp phát triển KT-XH với tăng cường củng cố QP,AN là gì?",
    "answer": "Đáp án đúng: A)\tLà hoạt động tích cực, chủ động của Nhà nước và Nhân dân trong việc gắn kết chặt chẽ hoạt động KTXH, QPAN, …",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-75",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Yêu cầu của việc kết hợp phát triển KT-XH với tăng cường củng cố QP, AN là gì?",
    "answer": "Đáp án đúng: C)\tKhoa học, hợp lý, cân đối và hài hòa",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-76",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Hoạt động kết hợp phát triển kinh tế - xã hội và tăng cường củng cố quốc phòng, an ninh ở nước ta nhằm mục đích gì?",
    "answer": "Đáp án đúng: B)\tThực hiện thắng lợi hai nhiệm vụ chiến lược của Đảng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-77",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Mối quan hệ giữa kinh tế – xã hội (KT-XH) với quốc phòng, an ninh (QP,AN) được biểu hiện ở nội dung nào sau đây?",
    "answer": "Đáp án đúng: A)\tBản chất chế độ KT-XH quyết định bản chất QP,AN",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-78",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Mối quan hệ giữa quốc phòng, an ninh với kinh tế - xã hội được biểu hiện như thế nào?",
    "answer": "Đáp án đúng: C)\tQPAN vững mạnh tạo môi trường thuận lợi cho KT - XH phát triển",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D5-79",
    "courseId": "nat-def-1",
    "topicId": "D5",
    "question": "Phần lớn nguồn lực để xây dựng và bảo vệ Tổ quốc trong các ngành, lĩnh vực kinh tế nào?",
    "answer": "Đáp án đúng: B)\tNông, lâm, ngư nghiệp.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-1",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Chủ quyền quốc gia là đặc trưng như thế nào của một quốc gia?",
    "answer": "Đáp án đúng: Cơ bản, quan trọng nhất",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-2",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Chủ quyền của một quốc gia bao gồm những nội dung cơ bản nào?",
    "answer": "Đáp án đúng: Quyền lập pháp, hành pháp, tư pháp",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-3",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Chủ quyền lãnh thổ, biên giới quốc gia có ý nghĩa như thế nào đối với dân tộc ta?",
    "answer": "Đáp án đúng: Thiêng liêng, bất khả xâm phạm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-4",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Lãnh thổ của một quốc gia được cấu thành bởi những bộ phận nào?",
    "answer": "Đáp án đúng: Vùng đất, vùng biển, vùng trời, vùng lãnh thổ đặc biệt",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-5",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Chủ quyền lãnh thổ quốc gia có vị trí như thế nào đối với chủ quyền của một quốc gia?",
    "answer": "Đáp án đúng: Một bộ phận",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-6",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Bờ biển Việt Nam dài bao nhiêu km?",
    "answer": "Đáp án đúng: 3260 km",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-7",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Đường biên giới đất liền của Việt Nam tiếp giáp với nước nào là dài nhất?",
    "answer": "Đáp án đúng: Lào",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-8",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Một trong những nội dung xây dựng và bảo vệ biên giới quốc gia mà Đảng ta xác định là gì?",
    "answer": "Đáp án đúng: Đầu tư và xây dựng khu vực biên giới vững mạnh toàn diện",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-9",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Xây dựng và bảo vệ chủ quyền lãnh thổ, biên giới có vị trí như thế nào trong sự nghiệp xây dựng và bảo vệ Tổ quốc hiện nay?",
    "answer": "Đáp án đúng: Là nội dung chiến lược",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-10",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Một trong những nội dung xây dựng và bảo vệ chủ quyền lãnh thổ quốc gia Việt Nam là gì?",
    "answer": "Đáp án đúng: Bảo vệ sự thống nhất lãnh thổ đất nước",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-11",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Vùng biển đặc quyền về kinh tế tính từ đường cơ sở ra phía ngoài rộng bao nhiêu hải lý?",
    "answer": "Đáp án đúng: Rộng 200 hải lý",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-12",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Lãnh hải là vùng biển rộng bao nhiêu hải lý tính từ đường cơ sở?",
    "answer": "Đáp án đúng: Rộng 12 hải lý",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-13",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Lãnh thổ đất liền của nước ta rộng bao nhiêu Km2?",
    "answer": "Đáp án đúng: Rộng 331.689 Km2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-14",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Đảng, Nhà nước ta chủ trương giải quyết tranh chấp chủ quyền lãnh thổ, biên giới quốc gia theo quan điểm nào?",
    "answer": "Đáp án đúng: Thông qua đàm phán hòa bình",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-15",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Nội dung quan trọng hàng đầu xây dựng và bảo vệ chủ quyền lãnh thổ quốc gia là gì?",
    "answer": "Đáp án đúng: Xây dựng, phát triển mọi mặt",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-16",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Lực lượng nào làm nòng cốt trong xây dựng và bảo vệ chủ quyền biên giới quốc gia?",
    "answer": "Đáp án đúng: Lực lượng vũ trang",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-17",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Biên giới đất liền của Việt Nam tiếp giáp với mấy quốc gia?",
    "answer": "Đáp án đúng: Tiếp giáp 3 quốc gia",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-18",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Một trong những biện pháp xây dựng và bảo vệ biên giới quốc gia là gì?",
    "answer": "Đáp án đúng: Sử dụng tổng hợp các lực lượng và biện pháp của Nhà nước",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-19",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Xây dựng, bảo vệ chủ quyền lãnh thổ quốc gia hiện nay cần thực hiện mấy nội dung?",
    "answer": "Đáp án đúng: 4 nội dung",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D7-20",
    "courseId": "nat-def-1",
    "topicId": "D7",
    "question": "Xây dựng, bảo vệ chủ quyền lãnh thổ, biên giới quốc gia có vị trí như thế nào trong tình hình hiện nay?",
    "answer": "Đáp án đúng: Là nội dung quan trọng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-1",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Luật Dân quân tự vệ năm 2019 có hiệu lực thi hành từ ngày, tháng, năm nào?",
    "answer": "Đáp án đúng: Ngày 01 tháng 7 năm 2020",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-2",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Điều 5 của Luật Dân quân tự vệ năm 2019 xác định Dân quân tự vệ có mấy nhiệm vụ?",
    "answer": "Đáp án đúng: Có 07 nhiệm vụ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-3",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Nội dung nào sau đây là nhiệm vụ của Dân quân tự vệ?",
    "answer": "Đáp án đúng: Cả ba nội dung trên.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-4",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Nội dung nào sau đây là phương châm xây dựng lực lượng Dân quân tự vệ?",
    "answer": "Đáp án đúng: Cả 3 nội dung trên.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-5",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Điều 6, Luật DQTV năm 2019 quy định lực lượng DQTV gồm những lực lượng nào?",
    "answer": "Đáp án đúng: DQTV tại chỗ; DQTV cơ động; Dân quân thường trực; DQTV biển; DQTV phòng không, pháo binh, trinh sát, thông tin, công binh, phòng hóa, y tế.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-6",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Điều 7, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định Quy mô tổ chức Dân quân tự vệ trong thời bình ở cấp thôn như thế nào?",
    "answer": "Đáp án đúng: Tổ chức từ 1 đến 3 tổ hoặc 1 đến 2 tiểu đội hoặc 1 trung đội Dân quân tại chỗ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-7",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Điều 7, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định Quy mô tổ chức Dân quân tự vệ cối 60 mm trong thời bình ở cấp xã như thế nào?",
    "answer": "Đáp án đúng: Tổ chức từ 1 đến 2 khẩu đội cối 60mm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-8",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Đồng chí cho biết trong Điều 7, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định Quy mô tổ chức Dân quân trinh sát trong thời bình ở cấp xã như thế nào?",
    "answer": "Đáp án đúng: Tổ chức từ 1 đến 2 tổ hoặc tiểu đội Dân quân trinh sát",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-9",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Đồng chí cho biết trong Điều 7, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định Quy mô tổ chức Dân quân thông tin trong thời bình ở cấp xã như thế nào?",
    "answer": "Đáp án đúng: Tổ chức từ 1 đến 2 tổ hoặc tiểu đội Dân quân thông tin",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-10",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế cấp tổ DQTV tại chỗ, DQTV cơ động, DQTV thường trực như thế nào?",
    "answer": "Đáp án đúng: 3 đồng chí.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-11",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế cấp tiểu đội DQTV tại chỗ, DQTV cơ động, DQTV thường trực như thế nào?",
    "answer": "Đáp án đúng: 9 đồng chí.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-12",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế cấp trung đội DQTV tại chỗ, DQTV cơ động, DQTV thường trực như thế nào?",
    "answer": "Đáp án đúng: 28 đồng chí.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-13",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế cấp đại đội DQTV tại chỗ, DQTV cơ động, DQTV thường trực như thế nào?",
    "answer": "Đáp án đúng: 88 đồng chí.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-14",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế khẩu đội DQTV súng máy phòng không 12,7 mm như thế nào?",
    "answer": "Đáp án đúng: 10 đồng chí.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-15",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế trung đội DQTV súng máy phòng không 12,7 mm như thế nào?",
    "answer": "Đáp án đúng: 31 đồng chí.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-16",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế khẩu đội Dân quân tự vệ ĐKZ như thế nào?",
    "answer": "Đáp án đúng: 6 đồng chí.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-17",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế trung đội Dân quân tự vệ ĐKZ như thế nào?",
    "answer": "Đáp án đúng: 19 đồng chí.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-18",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế khẩu đội Dân quân tự vệ cối 82 mm như thế nào?",
    "answer": "Đáp án đúng: 6 đồng chí.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-19",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế trung đội Dân quân tự vệ cối 82 mm như thế nào?",
    "answer": "Đáp án đúng: 13 đồng chí.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D8-20",
    "courseId": "nat-def-1",
    "topicId": "D8",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế khẩu đội Dân quân tự vệ cối 60 mm như thế nào?",
    "answer": "Đáp án đúng: 3 đồng chí.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-1",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Có mấy loại hình tổ chức quần chúng ở cơ sở làm công tác an ninh trật tự?",
    "answer": "Đáp án đúng: B)\t3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-2",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Giáo dục, nâng cao cảnh giác cách mạng, phát huy truyền thống yêu nước của nhân dân tham gia phòng ngừa đấu tranh chống mọi âm mưu hoạt động của các thế lực thù địch trong và ngoài nước, bao gồm mấy nội dung?",
    "answer": "Đáp án đúng: A)\t4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-3",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Phương pháp nắm tình hình để xây dựng kế hoạch phát động phong trào toàn dân bảo vệ an ninh Tổ quốc là như thế nào?",
    "answer": "Đáp án đúng: C)\tTrực tiếp điều tra khảo sát mọi hoạt động của tổ chức Đảng, chính quyền",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-4",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Cần căn cứ vào yếu tố nào để xây dựng kế hoạch phát động phong trào toàn dân bảo vệ an ninh Tổ quốc?",
    "answer": "Đáp án đúng: B)\tChỉ thị nghị quyết của cấp ủy Đảng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-5",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Tuyên truyền, giáo dục thực hiện nhiệm vụ bảo vệ an ninh Tổ quốc, trước hết cần tuyên truyền, giáo dục nâng cao nhận thức cho đối tượng nào?",
    "answer": "Đáp án đúng: C)\tQuần chúng nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-6",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Lực lượng nào là nòng cốt trong bảo vệ an ninh Tổ quốc?",
    "answer": "Đáp án đúng: B)\tCông an",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-7",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Công cuộc đấu tranh phòng chống tội phạm, giữ gìn an ninh trật tự diễn ra như thế nào?",
    "answer": "Đáp án đúng: B)\tGay go, quyết liệt, phức tạp và lâu dài",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-8",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Sinh viên tạm trú trong các khu vực dân cư, cần thực hiện tốt vấn đề gì đầu tiên để góp phần xây dựng phong trào bảo vệ an ninh Tổ quốc ở cơ sở có hiệu quả?",
    "answer": "Đáp án đúng: A)\tThực hiện đầy đủ các quy định về khai báo tạm trú",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-9",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Hướng dẫn cho quần chúng nhân dân khi tham gia phòng chống tội phạm, bảo vệ an ninh trật tự cần tiến hành như thế nào?",
    "answer": "Đáp án đúng: A)\tBí mật tố giác, cung cấp tài liệu, tin tức về hoạt động của bọn tội phạm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-10",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đối tượng đấu tranh của phong trào toàn dân bảo vệ an ninh Tổ quốc là gì?",
    "answer": "Đáp án đúng: A)\tCác thế lực thù địch và các loại tội phạm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-11",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đâu là đặc điểm của phong trào toàn dân bảo vệ ANTQ?",
    "answer": "Đáp án đúng: A)\tNội dung, hình thức, phương pháp xây dựng phòng trào toàn dân BVAN Tổ quốc ở các địa bàn, lĩnh vực khác nhau có sự khác nhau",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-12",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Tiến hành phong trào toàn dân bảo vệ an ninh Tổ quốc cần huy động sức mạnh của nhân dân nhằm mục đích gì?",
    "answer": "Đáp án đúng: A)\tPhòng ngừa, phát hiện, ngăn chặn đấu tranh với các loại tội phạm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-13",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đối tượng của phong trào toàn dân bảo vệ an ninh Tổ quốc là gì?",
    "answer": "Đáp án đúng: A)\tBọn gián điệp, phản động và tội phạm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-14",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Ngày hội toàn dân bảo vệ an ninh Tổ quốc là ngày nào?",
    "answer": "Đáp án đúng: C)\t19/8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-15",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Phong trào toàn dân bảo vệ an ninh Tổ quốc có vị trí như thế nào trong sự nghiệp bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội?",
    "answer": "Đáp án đúng: C)\tChiến lược",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-16",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Một trong những nội dung giáo dục, nâng cao cảnh giác cách mạng… phòng ngừa đấu tranh chống mọi âm mưu hoạt động của các thế lực thù địch trong và ngoài nước là gì?",
    "answer": "Đáp án đúng: A)\tBảo vệ an ninh kinh tế, an ninh xã hội, bảo vệ bí mật quốc gia",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-17",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Một trong những nội dung giáo dục, nâng cao cảnh giác cách mạng… phòng ngừa đấu tranh chống mọi âm mưu hoạt động của các thế lực thù địch trong và ngoài nước là gì?",
    "answer": "Đáp án đúng: A)\tChống chiến tranh tâm lý phá hoại tư tưởng của các thế lực thù địch",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-18",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Có mấy nội dung cơ bản trong vận động toàn dân tích cực tham gia chương trình quốc gia phòng chống tội phạm?",
    "answer": "Đáp án đúng: C)\t5 nội dung",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-19",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đâu là nội dung vận động toàn dân tích cực tham gia chương trình quốc gia phòng chống tội phạm?",
    "answer": "Đáp án đúng: C)\tVận động nhân dân tích cực tham gia phát hiện, tố giác, đấu tranh chống các loại tội phạm, góp phần giữ vững ổn định ANTT tại địa bàn",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-20",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Yếu tố thuận lợi của nước ta trong bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội hiện nay là gì?",
    "answer": "Đáp án đúng: C)\tĐiều kiện tự nhiên thuận lợi; Lực lượng vũ trang tuyệt đối trung thành với Đảng, Tổ quốc, nhân dân; Nhân dân có truyền thống yêu nước, đoàn kết, tin tưởng Đảng và chế độ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-21",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Một trong những nội dung giáo dục, nâng cao cảnh giác cách mạng… phòng ngừa đấu tranh chống mọi âm mưu hoạt động của các thế lực thù địch trong và ngoài nước là gì?",
    "answer": "Đáp án đúng: C)\tGiữ vững khối đoàn kết toàn dân, ổn định chính trị, bảo vệ nội bộ, góp phần xây dựng hệ thống chính trị ở cơ sở trong sạch vững mạnh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-22",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Kế hoạch phát động phong trào toàn dân bảo vệ an ninh Tổ quốc ở cơ sở do ai duyệt?",
    "answer": "Đáp án đúng: C)\tChủ tịch uỷ ban nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-23",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Phương pháp hướng dẫn nhân dân thực hiện nhiệm vụ bảo vệ an ninh trật tự được tiến hành thế nào?",
    "answer": "Đáp án đúng: C)\tTừ thấp đến cao, đơn giản đến phức tạp",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-24",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Một trong những mục tiêu tuyên truyền giáo dục quần chúng nhân dân trong công tác xây dựng phong trào toàn dân bảo vệ an ninh tổ quốc là gì?",
    "answer": "Đáp án đúng: A)\tNâng cao nhận thức chính trị, tinh thần cảnh giác cách mạng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-25",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đâu là nội dung vận động toàn dân tích cực tham gia chương trình quốc gia phòng chống tội phạm?",
    "answer": "Đáp án đúng: C)\tHướng dẫn và vận động nhân dân bài trừ tệ nạn xã hội, bài trừ các hủ tục lạc hậu, đấu tranh bài trừ văn hóa phẩm độc hại.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-26",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Một trong những nội dung tuyên truyền cho quần chúng nhân dân trong thực hiện phong trào toàn dân bảo vệ an ninh Tổ quốc là gì?",
    "answer": "Đáp án đúng: A)\tTuyên truyền, giáo dục về âm mưu, phương thức, thủ đoạn của các thế lực thù địch và tội phạm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-27",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Các tổ chức quần chúng làm nhiệm vụ bảo vệ an ninh, trật tự ở cơ sở do ai ra quyết định thành lập?",
    "answer": "Đáp án đúng: B)\tChủ tịch, Phó chủ tịch ủy ban nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-28",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đội dân phòng thực hiện nhiệm vụ nào sau đây?",
    "answer": "Đáp án đúng: C)\tTuần tra, canh gác bảo vệ an ninh trật tự; phòng cháy, chữa cháy; thực hiện các hoạt động đột xuất về an ninh trật tự",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-29",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Mục đích của phong trào toàn dân bảo vệ an ninh trật tự là gì?",
    "answer": "Đáp án đúng: C)\tGóp phần xây dựng và bảo vệ Tổ quốc Việt Nam XHCN",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-30",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Quần chúng nhân dân có vai trò như thế nào cho sự phát triển của xã hội?",
    "answer": "Đáp án đúng: A)\tNền tảng, gốc rễ, động lực",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-31",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Chọn từ thích hợp điền vào dấu “ba chấm” trong câu nói sau: “Trong bầu trời không có gì quí bằng…”?",
    "answer": "Đáp án đúng: A)\tNhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-32",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đâu là nội dung cơ bản của công tác xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc ?",
    "answer": "Đáp án đúng: C)\tTham gia xây dựng tổ chức Đảng, chính quyền, đoàn thể quần chúng tại cơ sở vững mạnh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-33",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Quần chúng nhân dân có vai trò như thế nào trong bảo vệ an ninh Tổ quốc?",
    "answer": "Đáp án đúng: B)\tPhát hiện, quản lý, giáo dục, cải tạo",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-34",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Khi người dân có ý thức tự giác, có tinh thần làm chủ trong xây dựng cuộc sống mới lành mạnh sẽ như thế nào?",
    "answer": "Đáp án đúng: C)\tKhắc phục dần những sơ hở, thiếu sót mà địch và bọn tội phạm có thể lợi dụng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-35",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Chọn từ thích hợp điền vào dấu “ba chấm” trong câu nói sau: “… giúp ta nhiều thì thành công nhiều, giúp ta ít thì thành công ít, giúp ta hoàn toàn thì thắng lợi hoàn toàn”?",
    "answer": "Đáp án đúng: B)\tNhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-36",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Tại sao phải làm tốt công tác vận động quần chúng nhân dân trong bảo vệ an ninh Tổ quốc?",
    "answer": "Đáp án đúng: C)\tLực lượng công an có hạn",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-37",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Phong trào toàn dân bảo vệ an ninh Tổ quốc là hoạt động tự giác có tổ chức của ai?",
    "answer": "Đáp án đúng: C)\tĐông đảo nhân dân tham gia",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-38",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đối tượng chính của phong trào toàn dân bảo vệ an ninh trật tự là gì?",
    "answer": "Đáp án đúng: C)\tCác loại tội phạm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-39",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đâu là phương pháp xây dựng các tổ chức quần chúng nòng cốt?",
    "answer": "Đáp án đúng: C)\tXác định hình thức tổ chức quần chúng cần xây dựng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-40",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Có mấy nội dung cơ bản của công tác xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc?",
    "answer": "Đáp án đúng: B)\t4 nội dung",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-41",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Từ trước đến nay Đảng ta luôn khẳng định: Cách mạng là sự nghiệp của ai?",
    "answer": "Đáp án đúng: A)\tQuần chúng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-42",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Quan điểm của Đảng ta về quần chúng nhân dân trong bảo vệ an ninh Tổ quốc là gì?",
    "answer": "Đáp án đúng: C)\tLà lực lượng đông đảo, nền tảng của đất nuớc, gốc rễ của dân tộc, động lực chính để thúc đẩy sự phát triển của xã hội",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-43",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Một trong những nội dung giáo dục, nâng cao cảnh giác cách mạng… phòng ngừa đấu tranh chống mọi âm mưu hoạt động của các thế lực thù địch trong và ngoài nước là gì?",
    "answer": "Đáp án đúng: A)\tChống địch lợi dụng dân tộc, tôn giáo, lợi dụng dân chủ, nhân quyền để gây mất ổn định chính trị",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-44",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Mục tiêu của phong trào toàn dân bảo vệ an ninh Tổ quốc là?",
    "answer": "Đáp án đúng: A)\tBảo vệ an ninh chính trị, trật tự an toàn xã hội, tài sản nhà nước, tính mạng và tài sản của nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-45",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Phong trào toàn dàn bảo vệ ANTQ giữ vị trí như thế nào trong sự nghiệp cách mạng?",
    "answer": "Đáp án đúng: A)\tQuan trọng, không thể thiếu",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-46",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Phong trào toàn dân bảo vệ ANTQ và các phong trào cách mạng khác của Đảng ở địa phương, đơn vị có mối quan hệ như thế nào?",
    "answer": "Đáp án đúng: A)\tKhăng khít, tác động hổ trợ nhau",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-47",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đâu là phương pháp xây dựng các tổ chức quần chúng nòng cốt?",
    "answer": "Đáp án đúng: B)\tĐề xuất với cấp ủy, chính quyền ra quyết định thành lập tổ chức quần chúng BVAN trật tự",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-48",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Phong trào toàn dân bảo vệ ANTQ có vai trò quan trọng như thế nào tác động đến việc nâng cao ý thức tự giác của đại bộ phận quần chúng nhân dân?",
    "answer": "Đáp án đúng: A)\tLà động lực quan trọng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-49",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đâu không phải là phương pháp xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc?",
    "answer": "Đáp án đúng: C)\tXây dựng tổ chức Đảng, chính quyền, đoàn thể quần chúng tại cơ sở vững mạng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-50",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đâu là phương pháp xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc?",
    "answer": "Đáp án đúng: B)\tXây dựng kế hoạch phát động phong trào toàn dân bảo vệ an ninh Tổ quốc",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-51",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Phong trào bảo vệ ANTQ huy động sức mạnh của nhân dân nhằm mục đích gì?",
    "answer": "Đáp án đúng: A)\tPhòng ngừa, phát hiện, ngăn chặn, đấu tranh với tội phạm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-52",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Có mấy đặc điểm của phong trào toàn dân bảo vệ ANTQ là gì?",
    "answer": "Đáp án đúng: C)\t3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-53",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đâu là đặc điểm của phong trào toàn dân bảo vệ ANTQ?",
    "answer": "Đáp án đúng: A)\tĐối tượng tham gia phong trào toàn dân BVAN Tổ quốc đa dạng, liên quan đến mọi người, mọi tầng lớp của xã hội",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-54",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Phong trào toàn dân bảo vệ ANTQ mang tính chất gì?",
    "answer": "Đáp án đúng: A)\tTính xã hội sâu sắc",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-55",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đâu không phải là đặc điểm của phong trào toàn dân bảo vệ an ninh Tổ quốc?",
    "answer": "Đáp án đúng: C)\tXây dựng và mở rộng liên kết phối hợp chặt chẽ với các ngành, các đoàn thể quần chúng, các tổ chức chính trị xã hội trong các phong trào của địa phương",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-56",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đâu không phải loại hình tổ chức quần chúng ở cơ sở làm công tác an ninh trật tự ?",
    "answer": "Đáp án đúng: C)\tLoại có chức năng tham mưu",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-57",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Bốn nội dung cơ bản của công tác xây dựng phong trào toàn dân bảo vệ Tổ quốc có mối quan hệ như thế nào?",
    "answer": "Đáp án đúng: C)\tMối quan hệ chặt chẽ với nhau",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-58",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Có mấy nội dung Tuyên truyền, giáo dục và hướng dẫn quần chúng nhân dân thực hiện nhiệm vụ bảo vệ an ninh - trật tự?",
    "answer": "Đáp án đúng: B)\t6 nội dung",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-59",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Có mấy nội dung phương pháp hướng dẫn nhân dân thực hiện nhiệm vụ bảo vệ an ninh trật - trật tự?",
    "answer": "Đáp án đúng: A)\t5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-60",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Có mấy nội dung phương pháp nắm tình hình trong xây dựng kế hoạch phát động phong trào toàn dân BVAN Tổ quốc?",
    "answer": "Đáp án đúng: C)\t6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-61",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đâu là phương pháp nắm tình hình xây dựng kế hoạch phong trào toàn dân bảo vệ ANTQ?",
    "answer": "Đáp án đúng: A)\tNghiên cứu, khai thác tài liệu sẵn có.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-62",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đâu là loại hình tổ chức quần chúng ở cơ sở làm công tác an ninh trật tự?",
    "answer": "Đáp án đúng: C)\tLoại tổ chức quần chúng có chức năng tư vấn",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-63",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đâu là loại hình tổ chức quần chúng ở cơ sở làm công tác an ninh trật tự?",
    "answer": "Đáp án đúng: C)\tLoại hình có chức năng thực hành",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-64",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Phong trào toàn dân bảo vệ ANTQ là hình thức hoạt động tự giác có tổ chức của lực lượng nào?",
    "answer": "Đáp án đúng: C)\tQuần chúng nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-65",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Thông qua phòng trào toàn dân BVAN Tổ quốc để thường xuyên góp ý kiến xây dựng cho Tổ chức nào?",
    "answer": "Đáp án đúng: C)\tTổ chức Đảng, chính quyền cơ sở, lực lượng Công an",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-66",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Mọi hoạt động xây dựng phong trào toàn dân bảo vệ ANTQ xuất phát từ đâu?",
    "answer": "Đáp án đúng: C)\tLợi ích của quần chúng nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-67",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Thông qua phòng trào toàn dân BVAN Tổ quốc để rèn luyện thử thách xây dựng đội ngũ nào?",
    "answer": "Đáp án đúng: A)\tĐội ngũ cán bộ viên chức nhà nước ở cơ sở",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-68",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Một trong những nội dung hướng dẫn nhân dân thực hiện nhiệm vụ bảo vệ an ninh - trật tự?",
    "answer": "Đáp án đúng: C)\tPhòng ngừa tội phạm tham gia hòa giải các mâu thuẫn trong nội bộ nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-69",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Trách nhiệm của sinh viên trước hết phải làm gì để góp phần xây dựng phong trào toàn dân BVAN Tổ quốc?",
    "answer": "Đáp án đúng: A)\tMỗi sinh viên phải có nhận thức đúng đắn đầy đủ về trách nhiệm của công dân đối với công cuộc BVAN trật tự của Tổ Quốc",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-70",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đối với sinh viên lưu trú trong ký túc xá cần thực hiện tốt nội dùng gì sau đây ?",
    "answer": "Đáp án đúng: C)\tGiữ gìn và bảo vệ tài sản của nhà trường, không được sử dụng một các bừa bãi, làm hư hỏng mất mát tài sản và trang thiết bị trong ký túc xá",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-71",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đối với sinh viên lưu trú trong ký túc xá cần thực hiện tốt nội dùng gì sau đây?",
    "answer": "Đáp án đúng: A)\tChấp hành tốt nội quy của kí túc xá, thực hiện đầy đủ những cam kết được ghi trong hợp đồng với Ban quản lí kí túc xá",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-72",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Trách nhiệm của sinh viên phải làm gì để góp phần xây dựng phong trào toàn dân BVAN Tổ quốc?",
    "answer": "Đáp án đúng: C)\tMỗi sinh viên tự giác chấp hành các quy định về đảm bảo an ninh trật tự của nhà trường và của địa phương nơi cư trú",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-73",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Trách nhiệm của sinh viên phải làm gì để góp phần xây dựng phong trào toàn dân BVAN Tổ quốc?",
    "answer": "Đáp án đúng: C)\tTích cực tham gia vào các phong trào bảo vệ an ninh trật tự của địa phương",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-74",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đâu là phương pháp xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc?",
    "answer": "Đáp án đúng: C)\tXây dựng điển hình tiên tiến làm cơ sở để tổ chức vận động quần chúng bảo vệ an ninh Tổ quốc",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-75",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Sinh viên phải làm gì để thực hiện tốt phong trào toàn dân bảo vệ an ninh Tổ quốc?",
    "answer": "Đáp án đúng: B)\tChủ động đề phòng không để bị kẻ xấu kích động, lôi kéo vào việc xấu",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-76",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Quần chúng nhân dân có khả năng như thế nào để thu hẹp dần đối tượng phạm tội?",
    "answer": "Đáp án đúng: C)\tCó khả năng phát hiện, quản lí, giáo dục, cải tạo các loại tội phạm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-77",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Câu nói “Nhân dân giúp ta nhiều thì thành công nhiều, giúp ta ít thì thành công ít, giúp ta hoàn toàn thì thắng lợi hoàn toàn” là của ai?",
    "answer": "Đáp án đúng: B)\tChủ tịch Hồ Chí Minh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-78",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Đâu là nội dung cơ bản của công tác xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc?",
    "answer": "Đáp án đúng: C)\tVận động toàn dân tích cực tham gia chương trình quốc gia phòng chống tội phạm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D9-79",
    "courseId": "nat-def-1",
    "topicId": "D9",
    "question": "Trong việc tham gia xây dựng phong trào bảo vệ an ninh Tổ quốc sinh viên có mấy trách nhiệm?",
    "answer": "Đáp án đúng: A)\t4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-1",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Nhiệm vụ quan trọng hàng đầu của chiến lược bảo vệ tổ quốc trong tình hình mới là gì?",
    "answer": "Đáp án đúng: B)\tGiữ vững an ninh chính trị",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-2",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Bảo vệ an ninh quốc gia (ANQG) bao gồm những hoạt động chủ yếu nào?",
    "answer": "Đáp án đúng: C)\tPhòng ngừa, phát hiện, ngăn chặn, đấu tranh làm thất bại các hoạt động xâm hại ANQG",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-3",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là nội dung cơ bản, quan trọng nhất trong công tác giữ gìn trật tự an toàn xã hội?",
    "answer": "Đáp án đúng: B)\tĐấu tranh phòng, chống tội phạm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-4",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Có mấy nguyên tắc cần tuân thủ khi thực hiện nhiệm vụ bảo vệ an ninh quốc gia?",
    "answer": "Đáp án đúng: B)\t4 nguyên tắc",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-5",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Nội dung bảo vệ an ninh quốc gia là gì?",
    "answer": "Đáp án đúng: C)\tBảo vệ an ninh chính trị nội bộ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-6",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Có mấy thuận lợi trong công tác bảo vệ an ninh quốc gia, giữ gìn trật tự, an toàn xã hội ở Việt Nam trong những năm tới?",
    "answer": "Đáp án đúng: A)\t4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-7",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Khi phát hiện người, hoặc hiện tượng nghi vấn xâm phạm an ninh quốc gia, trật tự xã hội thì phải tố giác với tổ chức nào?",
    "answer": "Đáp án đúng: C)\tChính quyền, công an",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-8",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Tại sao bảo vệ an ninh quốc gia phải kết hợp chặt chẽ với giữ gìn trật tự an toàn xã hội?",
    "answer": "Đáp án đúng: B)\tHai yếu tố có quan hệ biện chứng, cấu thành trật tự xã hội",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-9",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Tiến hành công tác bảo vệ trật tự, an toàn xã hội nhằm làm gì?",
    "answer": "Đáp án đúng: C)\tXây dựng xã hội phát triển",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-10",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đối tượng xâm phạm an ninh quốc gia là?",
    "answer": "Đáp án đúng: B)\tLực lượng gián điệp và phản động",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-11",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Có mấy loại đối tượng xâm phạm trật tự, an toàn xã hội hiện nay?",
    "answer": "Đáp án đúng: C)\tCó 3 đối tượng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-12",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Nhiệm vụ quan trọng hàng đầu trong bảo vệ an ninh quốc gia là gì?",
    "answer": "Đáp án đúng: A)\tBảo vệ chế độ chính trị, Nhà nước, độc lập, chủ quyền, thống nhất toàn vẹn lãnh thổ.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-13",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Nội dung không phải là bảo vệ an ninh trong lĩnh vực văn hóa tư tưởng?",
    "answer": "Đáp án đúng: B)\tBảo vệ thông tin trên không gian mạng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-14",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Mục tiêu của bảo vệ an ninh trong lĩnh vực kinh tế là gì?",
    "answer": "Đáp án đúng: A)\tBảo vệ sự ổn định, phát triển vững mạnh của nền kinh tế thị trường nhiều thành phần theo định hướng XHCN",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-15",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Nhiệm vụ quan trọng hàng đầu trong bảo vệ an ninh quốc gia là gì?",
    "answer": "Đáp án đúng: A)\tBảo vệ chế độ chính trị và Nhà nước Cộng hòa XHCN Việt Nam, bảo vệ độc lập chủ quyền, thống nhất toàn vẹn lãnh thổ của Tổ quốc",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-16",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu không phải nguyên tắc bảo vệ an ninh quốc gia?",
    "answer": "Đáp án đúng: C)\tChủ động phòng chống khắc phục hậu quả",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-17",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Theo quan điểm của Đảng, mối quan hệ giữa an ninh quốc gia với trật tự an toàn xã hội là gì?",
    "answer": "Đáp án đúng: C)\tSong song cùng nhau.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-18",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Tuân thủ Hiến pháp, pháp luật, bảo đảm lợi ích của Nhà nước, quyền và lợi ích hợp pháp của tổ chức và cá nhân là nguyên tắc có vị trí như thế nào?",
    "answer": "Đáp án đúng: A)\tQuan trọng hàng đầu",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-19",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Để giữ vững trật tự an toàn xã hội cần thực hiện tốt mấy nội dung cơ bản?",
    "answer": "Đáp án đúng: B)\tCần 6 nội dung",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-20",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Tình hình an ninh quốc gia trong những năm qua nổi lên những vấn đề như thế nào?",
    "answer": "Đáp án đúng: A)\tKhá phức tạp và nhạy cảm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-21",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "An ninh quốc gia là gì?",
    "answer": "Đáp án đúng: A)\tLà sự ổn định, phát triển bền vững của chế độ xã hội chủ nghĩa và Nhà nước Cộng hoà xã hội chủ nghĩa Việt Nam, sự bất khả xâm phạm độc lập, chủ quyền, thống nhất, toàn vẹn lãnh thổ của Tổ quốc.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-22",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Có mấy nội dung bảo vệ an ninh quốc gia?",
    "answer": "Đáp án đúng: C)\t7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-23",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Sự nghiệp bảo vệ an ninh quốc gia là trách nhiệm của lực lượng nào?",
    "answer": "Đáp án đúng: A)\tCủa toàn dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-24",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Nhân tố quyết định thắng lợi trong sự nghiệp bảo vệ anh ninh quốc gia là gì?",
    "answer": "Đáp án đúng: A)\tSự lãnh đạo đúng đắn của Đảng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-25",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là nhiệm vụ trọng yếu hàng đầu, thường xuyên và cấp bách trong nội dung bảo vệ an ninh quốc gia?",
    "answer": "Đáp án đúng: B)\tBảo vệ an ninh chính trị nội bộ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-26",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là một nhiệm vụ chiến lược cực kì quan trọng trong nội dung bảo vệ an ninh quốc gia hiện nay?",
    "answer": "Đáp án đúng: A)\tBảo vệ chế độ chính trị và Nhà nước, bảo vệ độc lập chủ quyền, toàn vẹn lãnh thổ của Tổ quốc",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-27",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là thuận lợi trong công tác bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội hiện nay?",
    "answer": "Đáp án đúng: B)\tĐảng ta có bản lĩnh chính trị vững vàng, dày dạn kinh nghiệm",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-28",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là thuận lợi cơ bản của Việt Nam trong bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội trong thời gian tới?",
    "answer": "Đáp án đúng: A)\tTiềm lực và vị thế quốc tế Việt Nam được tăng cường",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-29",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Có mấy khó khăn trong công tác bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội ở Việt Nam trong những năm tới?",
    "answer": "Đáp án đúng: B)\t4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-30",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Một trong những khó khăn trong công tác bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội trong thời gian tới đối với nước ta được Đảng ta nhận định là gì?",
    "answer": "Đáp án đúng: C)\tCác hành động xâm hại độc lập, chủ quyền,toàn vẹn lãnh thổ sẽ tiếp diễn",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-31",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Căn cứ vào đâu để xác đinh đúng đối tượng đấu tranh trong công tác bảo vệ an ninh trật tự?",
    "answer": "Đáp án đúng: A)\tNhiệm vụ và đối tượng đấu tranh của cách mạng trong từng giai đoạn",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-32",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là căn cứ để xác đinh đúng đối tượng đấu tranh trong công tác bảo vệ an ninh trật tự?",
    "answer": "Đáp án đúng: A)\tNội dung, yêu cầu, nhiệm vụ xây dựng và bảo vệ CNXH",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-33",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Bảo vệ an ninh quốc gia, trong tình hình hiện nay cần tập trung đấu tranh với đối tượng nào?",
    "answer": "Đáp án đúng: A)\tTổ chức cá nhân phản động, người Việt Nam ở nước ngoài đang có những hoạt động chống Việt Nam",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-34",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Tình hình về tệ nạn xã hội, tai nạn, ô nhiễm môi trường xảy ra như thế nào?",
    "answer": "Đáp án đúng: A)\tPhức tạp, thậm chí rất nghiêm trọng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-35",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Lực lượng gián điệp thường tiến hành các hoạt động chủ yếu nào chống lại nhà nước CHXHCN Việt Nam?",
    "answer": "Đáp án đúng: B)\tĐiều tra thu thập tình báo, gây cơ sở bí mật, và phá hoại nhằm chống lại nước Cộng hòa xã hội chủ nghĩa Việt Nam",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-36",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Điểm nóng về an ninh trật tự thường xuất phát từ nguyên nhân nào?",
    "answer": "Đáp án đúng: A)\tTừ những bức xúc, bất bình của nhân dân trước các việc làm tiêu cực của cán bộ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-37",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu không phải là đối tượng xâm phạm về an ninh quốc gia, trật tự, an toàn xã hội?",
    "answer": "Đáp án đúng: C)\tBọn tham nhũng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-38",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Điền vào dấu “...” sau đây. Đảng lãnh đạo ..., ... về mọi mặt là nhân tố quyết định thắng lợi của cuộc đấu tranh bảo vệ an ninh quốc gia và trật tự, an toàn xã hội?",
    "answer": "Đáp án đúng: C)\tTuyệt đối, trực tiếp",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-39",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Hoạt động cụ thể nào, thể hiện sự tích cực của sinh viên trong bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội?",
    "answer": "Đáp án đúng: A)\tPhát hiện hoạt động tệ nạn xã hội, báo cáo nhà trường, chính quyền, cơ quan pháp luật",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-40",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Mục tiêu quan trọng về an ninh quốc gia là gì?",
    "answer": "Đáp án đúng: A)\tĐối tượng, địa điểm, công trình thuộc danh mục cần được bảo vệ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-41",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "An ninh ở lĩnh vực nào là cốt lõi, xuyên suốt của an ninh quốc gia?",
    "answer": "Đáp án đúng: B)\tChính trị",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-42",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Để xác định đúng các đối tượng đấu tranh trong công tác bảo vệ an ninh trật tự cần dựa vào mấy căn cứ?",
    "answer": "Đáp án đúng: B)\t2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-43",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đối tượng xâm phạm trật tự xã hội được gọi là tội phạm gì?",
    "answer": "Đáp án đúng: A)\tTội phạm hình sự",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-44",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Trong đấu tranh phòng chống tội phạm kinh tế, tập trung trước tiên vào đối tượng nào?",
    "answer": "Đáp án đúng: B)\tTham nhũng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-45",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Nguyên tắc quan trọng hàng đầu trong bảo vệ an ninh quốc gia là gì?",
    "answer": "Đáp án đúng: A)\tTuân thủ hiến pháp, pháp luật, bảo đảm quyền lợi của Nhà nước, tổ chức, cá nhân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-46",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "An ninh quốc gia là gì?",
    "answer": "Đáp án đúng: B.\tLà sự ổn định, phát triển bền vững của chế độ XHCN và Nhà nước Cộng hòa XHCN Việt Nam",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-47",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Trong an ninh quốc gia lĩnh vực nào là cốt lõi, xuyên suốt?",
    "answer": "Đáp án đúng: C.\tAn ninh chính trị",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-48",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Bảo vệ an ninh quốc gia là gì?",
    "answer": "Đáp án đúng: C)\tPhòng ngừa, phát hiện, ngăn chặn, đấu tranh làm thất bại các hoạt động xâm hại an ninh quốc gia",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-49",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Mục tiêu quan trọng về an ninh quốc gia là gì?",
    "answer": "Đáp án đúng: B)\tNhững đối tượng, địa điểm, công trình, cơ sở về chính trị, an ninh, quốc phòng, kinh tế",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-50",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Một trong những nhiệm vụ bảo vệ an ninh quốc gia là gì ?",
    "answer": "Đáp án đúng: C)\tBảo vệ bí mật của Nhà nước và các mục tiêu quan trọng về an ninh quốc gia",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-51",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là một trong những nguyên tắc bảo vệ an ninh quốc gia?",
    "answer": "Đáp án đúng: C)\tChủ động phòng ngừa, đấu tranh làm thất bại âm mưu và hoạt động xâm phạm ANQG",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-52",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là một trong những nguyên tắc bảo vệ an ninh quốc gia?",
    "answer": "Đáp án đúng: B)\tĐặt dưới sự lãnh đạo của Đảng Cộng sản Việt Nam, sự quản lý thống nhất của Nhà nước",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-53",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Cơ quan chuyên trách bảo vệ an ninh quốc gia là cơ quan nào ?",
    "answer": "Đáp án đúng: A)\tCơ quan chỉ đạo, chỉ huy và các đơn vị bảo vệ an ninh, tình báo, cảnh sát, cảnh vệ CAND",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-54",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Một trong các biện pháp bảo vệ an ninh quốc gia?",
    "answer": "Đáp án đúng: A)\tVận động quần chúng, pháp luật, ngoại giao, kinh tế, khoa học kỹ thuật, nghiệp vụ, vũ trang",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-55",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là nội dung bảo vệ an ninh quốc gia?",
    "answer": "Đáp án đúng: B)\tBảo vệ an ninh chính trị nội bộ, kinh tế, văn hoá, tư tưởng, dân tộc, tôn giáo, biên giới, thông tin",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-56",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là nội dung bảo vệ an ninh chính trị nội bộ?",
    "answer": "Đáp án đúng: A)\tGiữ gìn sự trong sạch, vững mạnh về mọi mặt của tổ chức Đảng, Nhà nước",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-57",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Trong bảo vệ an ninh quốc gia, nội dung nào là nhiệm vụ trọng yếu, hàng đầu, thường xuyên và cấp bách của toàn Đảng, toàn dân, của các ngành, các cấp:",
    "answer": "Đáp án đúng: C)\tBảo vệ an ninh chính trị nội bộ",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-58",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là nội dung bảo vệ an ninh kinh tế?",
    "answer": "Đáp án đúng: B)\tBảo vệ sự ổn định, phát triển vững mạnh của nền kinh tế thị trường nhiều thành phần theo định hướng XHCN",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-59",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là nội dung bảo vệ an ninh văn hóa, tư tưởng?",
    "answer": "Đáp án đúng: A)\tBảo vệ sự đúng đắn, vai trò chủ đạo của chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-60",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Nội dung giữ gìn trật tự an toàn xã hội là gì?",
    "answer": "Đáp án đúng: A)\tĐấu tranh phòng chống tội phạm, giữ gìn trật tự nơi công cộng, bảo đảm trật tự an toàn giao thông",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-61",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đảm bảo trật tự an toàn giao thông là trách nhiệm của ai?",
    "answer": "Đáp án đúng: A)\tTất cả mọi người tham gia giao thông",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-62",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Hiện nay Việt Nam khẳng định đối tác là gì?",
    "answer": "Đáp án đúng: C)\tNhững ai chủ trương tôn trọng độc lập, chủ quyền, thiết lập và mở rộng quan hệ hữu nghị và hợp tác bình đẳng, cùng có lợi với Việt Nam",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-63",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là đối tượng xâm phạm đến an ninh quốc gia?",
    "answer": "Đáp án đúng: B)\tBọn gián điệp, bọn phản động",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-64",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Trong tình hình hiện nay chúng ta cần tập trung đấu tranh chống lực lượng phản động nào?",
    "answer": "Đáp án đúng: A)\tBọn phản động lợi dụng tôn giáo, dân tộc, người Việt Nam ở nước ngoài",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-65",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là đối tượng xâm phạm về trật tự an toàn xã hội?",
    "answer": "Đáp án đúng: B)\tBọn tội phạm ma tuý, tội phạm kinh tế, tội phạm hình sự",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-66",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là quan điểm của Đảng, Nhà nước ta trong công tác bảo vệ an ninh quốc gia, trật tự, an toàn xã hội?",
    "answer": "Đáp án đúng: C.\tKết hợp chặt chẽ nhiệm vụ xây dựng với nhiệm vụ bảo vệ Tổ quốc",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-67",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là quan điểm của Đảng, Nhà nước ta trong công tác bảo vệ an ninh quốc gia, trật tự, an toàn xã hội?",
    "answer": "Đáp án đúng: B)\tBảo vệ an ninh quốc gia phải kết hợp chặt chẽ với giữ gìn trật tự, an toàn xã hội",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-68",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Trong bảo vệ an ninh quốc gia, trật tự, an toàn xã hội lực lượng nào là nòng cốt?",
    "answer": "Đáp án đúng: C)\tCông an nhân dân",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-69",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là trách nhiệm của sinh viên trong công tác bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội?",
    "answer": "Đáp án đúng: A)\tTích cực, tự giác tham gia các hoạt động cụ thể để bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-70",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Có mấy nhiệm vụ bảo vệ an ninh quốc gia?",
    "answer": "Đáp án đúng: C)\t5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-71",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Tình hình khu vực Đông Nam Á vẫn còn tiềm ẩn nhân tố mất ổn định nào sau đây?",
    "answer": "Đáp án đúng: B)\tSự gắn kết trong ASEAN và vị trí của Hiệp hội trên trường quốc tế sẽ gặp nhiều thách thức",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-72",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đối tác trong công tác bảo vệ an ninh quốc gia, trật tự an toàn xã hội là gì?",
    "answer": "Đáp án đúng: A)\tNhững ai chủ trương tôn trọng độc lập, chủ quyền, thiết lập và mở rộng quan hệ hữu nghị và hợp tác bình đẳng, cùng có lợi với Việt Nam đều là đối tác của chúng ta",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-73",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Trong tình hình hiện nay cần tập trung đấu tranh với các loại đối tượng xâm phạm an ninh quốc gia?",
    "answer": "Đáp án đúng: A)\tBọn phản động lợi dụng tôn giáo",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-74",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đối tượng xâm phạm về trật tự, an toàn xã hội là gì?",
    "answer": "Đáp án đúng: A)\tLà những người có hành vi phạm tội gây thiệt hại đến tài sản xã hội chủ nghĩa và tài sản của công dân, đến tính mạng sức khỏe và danh dự phẩm giá của con người, đến trật tự an toàn xã hội nhưng không có mục đích chống lại Nhà nước Cộng hoà xã hội chủ nghĩa Việt Nam",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-75",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Tại sao bảo vệ an ninh quốc gia phải kết hợp chặt chẽ với giữ gìn trật tự, an toàn xã hội?",
    "answer": "Đáp án đúng: C)\tAn ninh quốc gia và trật tự, an toàn xã hội là hai thành phần cấu thành trật tự xã hội",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-76",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Bảo vệ an ninh thông tin là gì?",
    "answer": "Đáp án đúng: A)\tLà sự an toàn, nhanh chóng, chính xác và bí mật của thông tin trong quá trình xác lập, chuyển tải, thu nhận, xử lí và lưu giữ tin",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-77",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Trong vấn đề về bảo vệ môi trường, môi trường có tầm quan trọng đặc biệt đối với?",
    "answer": "Đáp án đúng: C)\tĐời sống của con người, sinh vật và sự phát triển kinh tế, văn hoá, xã hội của đất nước, dân tộc và nhân loại.",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-78",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Tình hình về tệ nạn xã hội, tai nạn, ô nhiễm môi trường xảy ra như thế nào?",
    "answer": "Đáp án đúng: B)\tPhức tạp thậm chí rất nghiêm trọng",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-79",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đối tượng tham gia tệ nạn xã hội?",
    "answer": "Đáp án đúng: C)\tĐủ các lửa tuổi, giới tính",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  },
  {
    "id": "card-q-D10-80",
    "courseId": "nat-def-1",
    "topicId": "D10",
    "question": "Đâu là các biện pháp bảo vệ an ninh quốc gia?",
    "answer": "Đáp án đúng: A)\tVận động quần chúng, pháp luật, ngoại giao, kinh tế, khoa học kĩ thuật, nghiệp vụ, vũ trang",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx",
    "createdAt": "2026-12-26T11:20:44.011Z"
  }
];

export function getFlashcardsByTopic(topicId: string): Flashcard[] {
  return MOCK_FLASHCARDS.filter((c) => c.topicId === topicId);
}

export function getFlashcardsByChapter(chapterId: string): Flashcard[] {
  return MOCK_FLASHCARDS.filter((c) => c.chapterId === chapterId);
}

export function getFlashcardsByCourse(courseId: string): Flashcard[] {
  const chapterIds = CHAPTERS.filter((c) => c.courseId === courseId).map((c) => c.id);
  return MOCK_FLASHCARDS.filter((c) => chapterIds.includes(c.chapterId!));
}

export function getReviewQueue(): Flashcard[] {
  return MOCK_FLASHCARDS.filter((c) => c.status === "unsure" || c.status === "unknown");
}

export function getStudyStats(): { studied: number; correct: number; incorrect: number; unsure: number; notStudied: number } {
  const studied = MOCK_FLASHCARDS.filter((c) => c.status).length;
  const correct = MOCK_FLASHCARDS.filter((c) => c.status === "known").length;
  const incorrect = MOCK_FLASHCARDS.filter((c) => c.status === "unknown").length;
  const unsure = MOCK_FLASHCARDS.filter((c) => c.status === "unsure").length;
  return { studied, correct, incorrect, unsure, notStudied: MOCK_FLASHCARDS.length - studied };
}
