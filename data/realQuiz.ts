// Auto-generated from GDQP_AN_947_cau_hoi_da_kiem_dinh.docx
import { CardStatus } from "./realFlashcards"
export type Confidence = "correct" | "incorrect" | "unsure";
export type { CardStatus }

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  courseId: string;
  chapterId?: string;
  topicId?: string;
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation?: string;
  sourceDoc?: string;
  sourcePage?: number;
  status?: CardStatus;
}

export const COURSE_ID = "nat-def-1";

export const LESSONS = [
  {
    "id": "A1",
    "title": "Phòng, chống “diễn biến hòa bình”, bạo loạn lật đổ"
  },
  {
    "id": "A2",
    "title": "Dân tộc, tôn giáo và phòng, chống việc lợi dụng các vấn đề này"
  },
  {
    "id": "A5",
    "title": "Phòng, chống tội phạm xâm hại danh dự, nhân phẩm"
  },
  {
    "id": "A6",
    "title": "An toàn thông tin và phòng, chống vi phạm trên không gian mạng"
  },
  {
    "id": "A7",
    "title": "An ninh phi truyền thống và các mối đe dọa ở Việt Nam"
  },
  {
    "id": "D1",
    "title": "Quan điểm về chiến tranh, quân đội và bảo vệ Tổ quốc"
  },
  {
    "id": "D2",
    "title": "Xây dựng nền quốc phòng toàn dân, an ninh nhân dân"
  },
  {
    "id": "D3",
    "title": "Chiến tranh nhân dân bảo vệ Tổ quốc"
  },
  {
    "id": "D4",
    "title": "Xây dựng lực lượng vũ trang nhân dân"
  },
  {
    "id": "D5",
    "title": "Kết hợp phát triển kinh tế – xã hội với củng cố quốc phòng, an ninh"
  },
  {
    "id": "D7",
    "title": "Bảo vệ chủ quyền biển, đảo, biên giới quốc gia"
  },
  {
    "id": "D8",
    "title": "Dân quân tự vệ, dự bị động viên và động viên công nghiệp quốc phòng"
  },
  {
    "id": "D9",
    "title": "Xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc"
  },
  {
    "id": "D10",
    "title": "Bảo vệ an ninh quốc gia, giữ gìn trật tự, an toàn xã hội"
  }
];

export const MOCK_QUESTIONS: QuizQuestion[] = [
  {
    "id": "q-A1-1",
    "courseId": "nat-def-1",
    "question": "“Diễn biến hòa bình” được xác định là chiến lược nào sau đây?",
    "options": [
      {
        "id": "q-A1-1-a",
        "text": "A)\tLà chiến lược cấp bách."
      },
      {
        "id": "q-A1-1-b",
        "text": "B)\tLà chiến lược cơ bản."
      },
      {
        "id": "q-A1-1-c",
        "text": "C)\tTất cả phương án."
      }
    ],
    "correctOptionId": "q-A1-1-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-2",
    "courseId": "nat-def-1",
    "question": "Chiến lược“Diễn biến hòa bình” của chủ nghĩa đế quốc và các thế lực thù địch nhằm lật đổ nước nào sau đây?",
    "options": [
      {
        "id": "q-A1-2-a",
        "text": "A)\tCác nước kém phát triển."
      },
      {
        "id": "q-A1-2-b",
        "text": "B)\tCác nước đa đảng."
      },
      {
        "id": "q-A1-2-c",
        "text": "C)\tCác nước tiến bộ."
      }
    ],
    "correctOptionId": "q-A1-2-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-3",
    "courseId": "nat-def-1",
    "question": "Biện pháp chủ yếu trong chiến lược “Diễn biến hòa bình” của chủ nghĩa đế quốc và các thế lực thù địch sử dụng là gì?",
    "options": [
      {
        "id": "q-A1-3-a",
        "text": "A)\tBiện pháp phi truyền thống."
      },
      {
        "id": "q-A1-3-b",
        "text": "B)\tBiện pháp phi quân sự."
      },
      {
        "id": "q-A1-3-c",
        "text": "C)\tBiện pháp phi chính trị."
      }
    ],
    "correctOptionId": "q-A1-3-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-4",
    "courseId": "nat-def-1",
    "question": "Trong mối quan hệ giữa “Diễn biến hòa bình” và bạo loạn lật đổ đâu là cơ sở, điều kiện của nhau là gì?",
    "options": [
      {
        "id": "q-A1-4-a",
        "text": "A)\tBạo loạn lật đổ là cơ sở."
      },
      {
        "id": "q-A1-4-b",
        "text": "B)\t“Diễn biến hòa bình” là cơ sở, điều kiện."
      },
      {
        "id": "q-A1-4-c",
        "text": "C)\t“Diễn biến hoà bình” là cơ sở."
      }
    ],
    "correctOptionId": "q-A1-4-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-5",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là mối quan hệ giữa “Diễn biến hòa bình”với bạo loạn lật đổlà gì?",
    "options": [
      {
        "id": "q-A1-5-a",
        "text": "A)\t“Diễn biến hòa bình” và bạo loạn lật đổ có quan hệ chặt chẽ với nhau."
      },
      {
        "id": "q-A1-5-b",
        "text": "B)\tTuy khác nhau về phương thức tiến hành và thủ đoạn cụ thể nhưng giống nhau về mục đích."
      },
      {
        "id": "q-A1-5-c",
        "text": "C)\t“Diễn biến hòa bình” là điều kiện thúc đẩy bạo loạn xảy ra nhanh hơn."
      }
    ],
    "correctOptionId": "q-A1-5-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-6",
    "courseId": "nat-def-1",
    "question": "Mục tiêu trong Chiến lược “Diễn biến hòa bình” của chủ nghĩa đế quốc và các thế lực thù địch nhằm gì?",
    "options": [
      {
        "id": "q-A1-6-a",
        "text": "A)\tXóa bỏ vai trò lãnh đạo của Đảng Cộng sản Trung Quốc."
      },
      {
        "id": "q-A1-6-b",
        "text": "B)\tLật đổ chế độ chính trị của các nước tiến bộ."
      },
      {
        "id": "q-A1-6-c",
        "text": "C)\tLàm cho các nước phụ thuộc vào kinh tế Tư bản."
      }
    ],
    "correctOptionId": "q-A1-6-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-7",
    "courseId": "nat-def-1",
    "question": "Âm mưu trong Chiến lược “Diễn biến hòa bình” của các thế lực thù địch chống phá cách mạng nước ta là gì?",
    "options": [
      {
        "id": "q-A1-7-a",
        "text": "A)\tXóa bỏ vai trò lãnh đạo của Đảng."
      },
      {
        "id": "q-A1-7-b",
        "text": "B)\tXóa bỏ vai trò quản lý điều hành của Nhà nước."
      },
      {
        "id": "q-A1-7-c",
        "text": "C)\tTất cả phương án trên."
      }
    ],
    "correctOptionId": "q-A1-7-a",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-8",
    "courseId": "nat-def-1",
    "question": "Chiến lược “Diễn biến hòa bình” hình thành và phát triểnkhi nào?",
    "options": [
      {
        "id": "q-A1-8-a",
        "text": "A)\tTrước thời kỳ chiến tranh lạnh."
      },
      {
        "id": "q-A1-8-b",
        "text": "B)\tTrong thời kỳ chiến tranh lạnh."
      },
      {
        "id": "q-A1-8-c",
        "text": "C)\tTrong chiến tranh thế giới thứ 2."
      }
    ],
    "correctOptionId": "q-A1-8-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-9",
    "courseId": "nat-def-1",
    "question": "Chiến lược “Diễn biến hòa bình” hình thành và phát triển khi nào?",
    "options": [
      {
        "id": "q-A1-9-a",
        "text": "A)\tTrước thời kỳ chiến tranh lạnh."
      },
      {
        "id": "q-A1-9-b",
        "text": "B)\tTrong chiến thế giới thứ 2."
      },
      {
        "id": "q-A1-9-c",
        "text": "C)\tSau chiến tranh thế giới thứ 2."
      }
    ],
    "correctOptionId": "q-A1-9-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-10",
    "courseId": "nat-def-1",
    "question": "Đâu là mục đích của “Cuộc cách mạng dân chủ” để chuyển hóa các nước xã hội chủ nghĩa như thế nào?",
    "options": [
      {
        "id": "q-A1-10-a",
        "text": "A)\tVề kinh tế theo thị trường tự do tư bản."
      },
      {
        "id": "q-A1-10-b",
        "text": "B)\tVề kinh tế theo các nước phát triển."
      },
      {
        "id": "q-A1-10-c",
        "text": "C)\tVề khoa học kỹ thuật theo hướng hiện đại"
      }
    ],
    "correctOptionId": "q-A1-10-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-11",
    "courseId": "nat-def-1",
    "question": "Đâu là mục đích của “Cuộc cách mạng dân chủ” để chuyển hóa các nước xã hội chủ nghĩanhư thế nào?",
    "options": [
      {
        "id": "q-A1-11-a",
        "text": "A)\tVề quốc phòng, an ninh theo hướng chính quy hiện đại."
      },
      {
        "id": "q-A1-11-b",
        "text": "B)\tVề chính trị theo hướng dân chủ đa nguyên phương Tây."
      },
      {
        "id": "q-A1-11-c",
        "text": "C)\tTất cả các phương án trên."
      }
    ],
    "correctOptionId": "q-A1-11-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-12",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là một trong những mục đích của “Cuộc cách mạng dân chủ” để chuyển hoá các nước xã hội chủ nghĩanhư thế nào?",
    "options": [
      {
        "id": "q-A1-12-a",
        "text": "A)\tVề kinh tế theo thị trường tự do tư bản."
      },
      {
        "id": "q-A1-12-b",
        "text": "B)\tVề chính trị theo hướng dân chủ đa nguyên phương Tây."
      },
      {
        "id": "q-A1-12-c",
        "text": "C)\tVề văn hóa làm mất bản sắc văn hóa dân tộc."
      }
    ],
    "correctOptionId": "q-A1-12-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-13",
    "courseId": "nat-def-1",
    "question": "Đặc trưng cơ bản của bạo loạn lật đổ là gì?",
    "options": [
      {
        "id": "q-A1-13-a",
        "text": "A)\tChống phá bằng quân sự."
      },
      {
        "id": "q-A1-13-b",
        "text": "B)\tChống phá bằng chính trị."
      },
      {
        "id": "q-A1-13-c",
        "text": "C)\tChống phá bằng bạo lực."
      }
    ],
    "correctOptionId": "q-A1-13-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-14",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những hình thức bạo loạn của các thế lực thù địch?",
    "options": [
      {
        "id": "q-A1-14-a",
        "text": "A)\tBạo loạn phi chính trị."
      },
      {
        "id": "q-A1-14-b",
        "text": "B)\tBạo loạn phi quân sự."
      },
      {
        "id": "q-A1-14-c",
        "text": "C)\tBạo loạn chính trị kết hợp với vũ trang."
      }
    ],
    "correctOptionId": "q-A1-14-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-15",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là hình thức bạo loạn của các thế lực thù địch?",
    "options": [
      {
        "id": "q-A1-15-a",
        "text": "A)\tBạo loạn phi chính trị."
      },
      {
        "id": "q-A1-15-b",
        "text": "B)\tBạo loạn chính trị."
      },
      {
        "id": "q-A1-15-c",
        "text": "C)\tBạo loạn chính trị kết hợp với vũ trang."
      }
    ],
    "correctOptionId": "q-A1-15-a",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-16",
    "courseId": "nat-def-1",
    "question": "Đâu là sự giống nhau cơ bản giữa “Diễn biến hòa bình” và bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-16-a",
        "text": "A)\tGiống nhau về thủ đoạn."
      },
      {
        "id": "q-A1-16-b",
        "text": "B)\tGiống nhau về biện pháp."
      },
      {
        "id": "q-A1-16-c",
        "text": "C)\tGiống nhau về mục đích."
      }
    ],
    "correctOptionId": "q-A1-16-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-17",
    "courseId": "nat-def-1",
    "question": "Đâu là sự khác nhau cơ bản giữa “Diễn biến hòa bình”và bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-17-a",
        "text": "A)\tKhác nhau về biện pháp và thủ đoạn."
      },
      {
        "id": "q-A1-17-b",
        "text": "B)\tKhác nhau về phương thức và thủ đoạn."
      },
      {
        "id": "q-A1-17-c",
        "text": "C)\tKhác nhau về hình thức và thủ đoạn."
      }
    ],
    "correctOptionId": "q-A1-17-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-18",
    "courseId": "nat-def-1",
    "question": "Mục đích cuối cùng của “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "options": [
      {
        "id": "q-A1-18-a",
        "text": "A)\tXóa bỏ giai cấp và nhà nước."
      },
      {
        "id": "q-A1-18-b",
        "text": "B)\tXóa bỏ Đảng và dân tộc."
      },
      {
        "id": "q-A1-18-c",
        "text": "C)\tXóa bỏ chủ nghĩa xã hội."
      }
    ],
    "correctOptionId": "q-A1-18-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-19",
    "courseId": "nat-def-1",
    "question": "Âm mưu sâu xa, lâu dài của chủ nghĩa đế quốc và các thế lực phản động đối với cách mạng Việt Nam đó là gì?",
    "options": [
      {
        "id": "q-A1-19-a",
        "text": "A)\tXóa bỏ vai trò lãnh đạo của Đảng Cộng sản Việt Nam."
      },
      {
        "id": "q-A1-19-b",
        "text": "B)\tXóa bỏ tư tưởngphấn đấu của Đảng Cộng sản Việt Nam."
      },
      {
        "id": "q-A1-19-c",
        "text": "C)\tXóa bỏ lý tưởngsống của Đảng Cộng sản Việt Nam."
      }
    ],
    "correctOptionId": "q-A1-19-a",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-20",
    "courseId": "nat-def-1",
    "question": "Âm mưu chia rẽ sự lãnh đạo của Đảng đối với lực lượng vũ trang là gì?",
    "options": [
      {
        "id": "q-A1-20-a",
        "text": "A)\tPhi chính trị hóa lực lượng vũ trang."
      },
      {
        "id": "q-A1-20-b",
        "text": "B)\tCô lập lực lượng vũ trang."
      },
      {
        "id": "q-A1-20-c",
        "text": "C)\tGây mất lòng tin đối với lực lượng vũ trang."
      }
    ],
    "correctOptionId": "q-A1-20-a",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-21",
    "courseId": "nat-def-1",
    "question": "Âm mưu phi chính trị hóa lực lượng vũ trang của các thế lực thù địch nhằm làm gì?",
    "options": [
      {
        "id": "q-A1-21-a",
        "text": "A)\tLàm cho lực lượng vũ trang bị cô lập."
      },
      {
        "id": "q-A1-21-b",
        "text": "B)\tLàm cho lực lượng này xa rời mục tiêu chiến đấu."
      },
      {
        "id": "q-A1-21-c",
        "text": "C)\tLàm cho lực lượng vũ trang suy yếu đi."
      }
    ],
    "correctOptionId": "q-A1-21-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-22",
    "courseId": "nat-def-1",
    "question": "Đâu là âm mưu của Chiến lược “Diễn biến hòa bình” đối với Việt Nam?",
    "options": [
      {
        "id": "q-A1-22-a",
        "text": "A)\tXóa bỏ vai trò lãnh đạo của Đảng."
      },
      {
        "id": "q-A1-22-b",
        "text": "B)\tLái nước ta đi theo con đường chủ nghĩa tư bản."
      },
      {
        "id": "q-A1-22-c",
        "text": "C)\tTất cả các phương án trên."
      }
    ],
    "correctOptionId": "q-A1-22-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-23",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là một trong nhữngâm mưu của Chiến lược “Diễn biến hòa bình” đối với Việt Nam?",
    "options": [
      {
        "id": "q-A1-23-a",
        "text": "A)\tXóa bỏ quan điểm chống phá về kinh tế."
      },
      {
        "id": "q-A1-23-b",
        "text": "B)\tXóa bỏ vai trò lãnh đạo của Đảng."
      },
      {
        "id": "q-A1-23-c",
        "text": "C)\tXóa bỏ chế độ xã hội chủ nghĩa."
      }
    ],
    "correctOptionId": "q-A1-23-a",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-24",
    "courseId": "nat-def-1",
    "question": "Lĩnh vực nào được coi là “mũi nhọn, then chốt” trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-24-a",
        "text": "A)\tHoạt động đối ngoại."
      },
      {
        "id": "q-A1-24-b",
        "text": "B)\tChính trị, tư tưởng."
      },
      {
        "id": "q-A1-24-c",
        "text": "C)\tDân tộc, tôn giáo."
      }
    ],
    "correctOptionId": "q-A1-24-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-25",
    "courseId": "nat-def-1",
    "question": "Lĩnh vực nào được coi là “trọng tâm” trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-25-a",
        "text": "A)\tLĩnh vực quốc phòng, an ninh."
      },
      {
        "id": "q-A1-25-b",
        "text": "B)\tLĩnh vực dân tộc, tôn giáo."
      },
      {
        "id": "q-A1-25-c",
        "text": "C)\tLĩnh vực kinh tế và khoa học kỹ thuật."
      }
    ],
    "correctOptionId": "q-A1-25-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-26",
    "courseId": "nat-def-1",
    "question": "Một trong những thủ đoạn chủ yếu chống phá về kinh tế trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-26-a",
        "text": "A)\tPhong tỏa tài chính, cô lập kinh tế."
      },
      {
        "id": "q-A1-26-b",
        "text": "B)\tLàm mất vai trò chủ đạo kinh tế nhà nước."
      },
      {
        "id": "q-A1-26-c",
        "text": "C)\tTiến hành bao vây, cấm vận kinh tế."
      }
    ],
    "correctOptionId": "q-A1-26-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-27",
    "courseId": "nat-def-1",
    "question": "Thủ đoạn chủ yếu chống phá trên lĩnh vực tư tưởng, văn hóa trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-27-a",
        "text": "A)\tPhá vỡ nền tảng tư tưởng tư sản."
      },
      {
        "id": "q-A1-27-b",
        "text": "B)\tPhá vỡ nền tảng tư tưởng của Đảng."
      },
      {
        "id": "q-A1-27-c",
        "text": "C)\tPhá vỡ bản sắc, văn hóa dân tộc."
      }
    ],
    "correctOptionId": "q-A1-27-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-28",
    "courseId": "nat-def-1",
    "question": "Một trong những thủ đoạn chủ yếu chống phá trên lĩnh vực dân tộc, tôn giáo trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-28-a",
        "text": "A)\tKích động tư tưởng đòi li khai, tự quyết."
      },
      {
        "id": "q-A1-28-b",
        "text": "B)\tKích động tư tưởng dân tộc hẹp hòi."
      },
      {
        "id": "q-A1-28-c",
        "text": "C)\tKích động đòi tự do dân chủ, nhân quyền."
      }
    ],
    "correctOptionId": "q-A1-28-a",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-29",
    "courseId": "nat-def-1",
    "question": "Một trong những thủ đoạn chủ yếu chống phá trên lĩnh vực quốc phòng, an ninh trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-29-a",
        "text": "A)\tPhủ nhận pháp luật của Nhà nước Việt Nam vềlĩnh vực QP, AN."
      },
      {
        "id": "q-A1-29-b",
        "text": "B)\tPhủ nhận đường lối, quan điểm của đảng trong lĩnh vực QP, AN."
      },
      {
        "id": "q-A1-29-c",
        "text": "C)\tPhủ nhận vai trò lãnh đạo của Đảng trong lĩnh vực QP, AN."
      }
    ],
    "correctOptionId": "q-A1-29-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-30",
    "courseId": "nat-def-1",
    "question": "Một trong những thủ đoạn chủ yếu chống phá trên lĩnh vực chính trị trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-30-a",
        "text": "A)\tKích động tư tưởng đòi ly khai, tự quyết trên từng khu vực."
      },
      {
        "id": "q-A1-30-b",
        "text": "B)\tKích động, chống phá chính sách của nhà nước trong cáclĩnh vực."
      },
      {
        "id": "q-A1-30-c",
        "text": "C)\tKích động đòi thực hiện chế độ “đa nguyên chính trị, đa đảng đối lập”."
      }
    ],
    "correctOptionId": "q-A1-30-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-31",
    "courseId": "nat-def-1",
    "question": "Ai là người chính thức coi “Diễn biến hòa bình” là chiến lược để lật đổ các nước xã hội chủ nghĩa?",
    "options": [
      {
        "id": "q-A1-31-a",
        "text": "A)\tTổng thống Tru-man."
      },
      {
        "id": "q-A1-31-b",
        "text": "B)\tTổng thống Ai-xen-hao."
      },
      {
        "id": "q-A1-31-c",
        "text": "C)\tTổng thống Ken-nơ-đi."
      }
    ],
    "correctOptionId": "q-A1-31-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-32",
    "courseId": "nat-def-1",
    "question": "Ai là ngườicổ vũ cho chính sách“ngăn chặn”trong hình thành và phát triển của Chiến lược “Diễn biến hòa bình”?",
    "options": [
      {
        "id": "q-A1-32-a",
        "text": "A)\tTru-man."
      },
      {
        "id": "q-A1-32-b",
        "text": "B)\tAi-xen-hao."
      },
      {
        "id": "q-A1-32-c",
        "text": "C)\tKen-nan."
      }
    ],
    "correctOptionId": "q-A1-32-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-33",
    "courseId": "nat-def-1",
    "question": "Ai là đề xuất “Cuộc cách mạng dân chủ”trong hình thành và phát triển của Chiến lược “Diễn biến hòa bình”?",
    "options": [
      {
        "id": "q-A1-33-a",
        "text": "A)\tRigân."
      },
      {
        "id": "q-A1-33-b",
        "text": "B)\tB.Clin-tơn."
      },
      {
        "id": "q-A1-33-c",
        "text": "C)\tKen-nan."
      }
    ],
    "correctOptionId": "q-A1-33-a",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-34",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những tổ chức phản độngở nước ngoài được nuôi dưỡngchống phá cách mạng Việt Nam?",
    "options": [
      {
        "id": "q-A1-34-a",
        "text": "A)\tCác tổ chức bất mãn ở nước ngoài."
      },
      {
        "id": "q-A1-34-b",
        "text": "B)\tCác tổ chức phản động sống lưu vong."
      },
      {
        "id": "q-A1-34-c",
        "text": "C)\tCác phần tử quá khích sống lưu vong."
      }
    ],
    "correctOptionId": "q-A1-34-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-35",
    "courseId": "nat-def-1",
    "question": "Các thế lực thù địch thường tiến hànhnhững thủ đoạnnào để gâybạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-35-a",
        "text": "A)\tKích động sự bất bình của học sinh."
      },
      {
        "id": "q-A1-35-b",
        "text": "B)\tKích động sự bất bình của sinh viên."
      },
      {
        "id": "q-A1-35-c",
        "text": "C)\tKích động sự bất bình của quần chúng."
      }
    ],
    "correctOptionId": "q-A1-35-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-36",
    "courseId": "nat-def-1",
    "question": "Không phải là một trong những thủ đoạn bạo loạn lật đổ của các thế lực thù địch?",
    "options": [
      {
        "id": "q-A1-36-a",
        "text": "A)\tTạo sự bất bình trong học sinh, sinh viên."
      },
      {
        "id": "q-A1-36-b",
        "text": "B)\tTạo sự bất bình của quần chúng nhân dân yêu nước."
      },
      {
        "id": "q-A1-36-c",
        "text": "C)\tTạo sự uy hiếp các cơ quan quyền lực địa phương."
      }
    ],
    "correctOptionId": "q-A1-36-a",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-37",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những quan điểm phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-37-a",
        "text": "A)\tChống “Diễn biến hòa bình”là của các tổ chức, các lực lượng."
      },
      {
        "id": "q-A1-37-b",
        "text": "B)\tChống “Diễn biến hòa bình” là cấp bách hàng đầu."
      },
      {
        "id": "q-A1-37-c",
        "text": "C)\tChống “Diễn biến hòa bình” là quan trọng hàng đầu."
      }
    ],
    "correctOptionId": "q-A1-37-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-38",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là một trong những quan điểm phòng, chống Chiến lược “Diễn biến hoà bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-38-a",
        "text": "A)\tĐấu tranh chống “Diễn biến hòa bình” là một cuộc đấu tranh giai cấp."
      },
      {
        "id": "q-A1-38-b",
        "text": "B)\tChống “Diễn biến hòa bình” là cấp bách hàng đầu trong các nhiệm vụ QP,AN."
      },
      {
        "id": "q-A1-38-c",
        "text": "C)\tPhát huy sức mạnh tổng hợp của các tổ chức các lực lượng."
      }
    ],
    "correctOptionId": "q-A1-38-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-39",
    "courseId": "nat-def-1",
    "question": "Có mấy quan điểm trong phòng, chống chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ ở Việt Nam hiện nay?",
    "options": [
      {
        "id": "q-A1-39-a",
        "text": "A)\tCó 2 quan điểm."
      },
      {
        "id": "q-A1-39-b",
        "text": "B)\tCó 3 quan điểm."
      },
      {
        "id": "q-A1-39-c",
        "text": "C)\tCó 4 quan điểm."
      }
    ],
    "correctOptionId": "q-A1-39-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-40",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những nhiệm vụ phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-40-a",
        "text": "A)\tXử lý có hiệu quả, bạo loạn xảy ra không lúng túng, bị động."
      },
      {
        "id": "q-A1-40-b",
        "text": "B)\tXử lý có hiệu quả, bạo loạn xảy ra không để lúng túng, lây lan nhanh."
      },
      {
        "id": "q-A1-40-c",
        "text": "C)\tXử lý nhanh chóng, hiệu quả khi có bạo loạn xảy ra và luôn bảo vệ tốt chính trị nội bộ."
      }
    ],
    "correctOptionId": "q-A1-40-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-41",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là một trong những nhiệm vụ phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-41-a",
        "text": "A)\tĐây là nhiệm vụ cấp bách hàng đầu trong các nhiệm vụ QP,AN."
      },
      {
        "id": "q-A1-41-b",
        "text": "B)\tXử lý nhanh chóng, hiệu quả khi có bạo loạn xảy ra và luôn bảo vệ tốt chính trị nội bộ."
      },
      {
        "id": "q-A1-41-c",
        "text": "C)\tXử lý có hiệu quả, bạo loạn xảy ra không để bị động, lúng túng, lây lan nhanh."
      }
    ],
    "correctOptionId": "q-A1-41-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-42",
    "courseId": "nat-def-1",
    "question": "Có mấy phương châm phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-42-a",
        "text": "A)\tCó 3 phương châm."
      },
      {
        "id": "q-A1-42-b",
        "text": "B)\tCó 4 phương châm."
      },
      {
        "id": "q-A1-42-c",
        "text": "C)\tCó 5 phương châm."
      }
    ],
    "correctOptionId": "q-A1-42-a",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-43",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là một trong những phương châm phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-43-a",
        "text": "A)\tChủ động, kiên quyết, khôn khéo xử lý tình huống và giải quyết hậu quả khi có bạo loạn xảy ra."
      },
      {
        "id": "q-A1-43-b",
        "text": "B)\tTăng cường xây dựng tiềm lực vững mạnh của đất nước, tranh thủ sự ủng hộ của nhân dân trong nước và quốc tế…"
      },
      {
        "id": "q-A1-43-c",
        "text": "C)\tThường xuyênsơ, tổng kết, nắm phát hiện những âm mưu, thủ đoạn của địch."
      }
    ],
    "correctOptionId": "q-A1-43-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-44",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những phương châm phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-44-a",
        "text": "A)\tKết hợp chặt chẽ giữa xây và chống, lấy xây làm chính."
      },
      {
        "id": "q-A1-44-b",
        "text": "B)\tKết hợp chặt chẽ giữa giữ vững bên trong với chủ động ngăn chặn."
      },
      {
        "id": "q-A1-44-c",
        "text": "C)\tKết hợp chặt chẽ giữa xây và chống, lấy chống làm chính."
      }
    ],
    "correctOptionId": "q-A1-44-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-45",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những phương châm phòng chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-45-a",
        "text": "A)\tChủ động, kiên quyết, khôn khéo xử lý các tình huống."
      },
      {
        "id": "q-A1-45-b",
        "text": "B)\tChủ động, tích cực, chủ động, kiên quyết xử lý các tình huống."
      },
      {
        "id": "q-A1-45-c",
        "text": "C)\tChủ động, khôn khéo, nhanh chóng xử lý các tình huống."
      }
    ],
    "correctOptionId": "q-A1-45-a",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-46",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những phương châm phòng chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-46-a",
        "text": "A)\tXây dựng tiềm lực văn hóa đất nước,..."
      },
      {
        "id": "q-A1-46-b",
        "text": "B)\tXây dựng tiềm lực kinh tế đất nước,..."
      },
      {
        "id": "q-A1-46-c",
        "text": "C)\tXây dựng tiềm lực vững mạnh của đất nước, …"
      }
    ],
    "correctOptionId": "q-A1-46-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-47",
    "courseId": "nat-def-1",
    "question": "Có mấy giải pháp phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-47-a",
        "text": "A)\tCó 6 giải pháp."
      },
      {
        "id": "q-A1-47-b",
        "text": "B)\tCó 7 giải pháp."
      },
      {
        "id": "q-A1-47-c",
        "text": "C)\tCó 8 giải pháp."
      }
    ],
    "correctOptionId": "q-A1-47-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-48",
    "courseId": "nat-def-1",
    "question": "Một trong những giải pháp phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ?",
    "options": [
      {
        "id": "q-A1-48-a",
        "text": "A)\tNâng cao nhận thức về hoạt động chống phá của các thế lực thù địch."
      },
      {
        "id": "q-A1-48-b",
        "text": "B)\tNâng cao nhận thức về âm mưu, hành động của các thế lực thù địch."
      },
      {
        "id": "q-A1-48-c",
        "text": "C)\tNâng cao nhận thức về âm mưu, thủ đoạn của các thế lực thù địch."
      }
    ],
    "correctOptionId": "q-A1-48-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-49",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là giải pháp phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "options": [
      {
        "id": "q-A1-49-a",
        "text": "A)\tChủ động, khôn khéo, linh hoạt xử lý các tình huống,..."
      },
      {
        "id": "q-A1-49-b",
        "text": "B)\tĐẩy lùi tệ quan liêu, tiêu cực, tham nhũng,…"
      },
      {
        "id": "q-A1-49-c",
        "text": "C)\tXây dựng ý thức bảo vệ Tổ quốc cho toàn dân,..."
      }
    ],
    "correctOptionId": "q-A1-49-a",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-50",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những giải pháp đấu tranh phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "options": [
      {
        "id": "q-A1-50-a",
        "text": "A)\tĐẩy lùi tệ quan liêu, tham nhũng, tiêu cực trong xã hội."
      },
      {
        "id": "q-A1-50-b",
        "text": "B)\tĐẩy lùi nguy cơ tụt hậu xa hơn về kinh tế."
      },
      {
        "id": "q-A1-50-c",
        "text": "C)\tĐẩy lùi các biểu hiện, hành vi tệ nạn trong xã hội."
      }
    ],
    "correctOptionId": "q-A1-50-a",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-51",
    "courseId": "nat-def-1",
    "question": "Một trong những giải phápphòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "options": [
      {
        "id": "q-A1-51-a",
        "text": "A)\tThực đúng, đủ các phương án, các tình huống chống “Diễn biến hòa bình”, bạo loạn lật đổ."
      },
      {
        "id": "q-A1-51-b",
        "text": "B)\tThực hiện đúng, đủ các phương án, kế hoạch huấn luyệnsẵn sàng chiến đấu, bạo loạn lật đổ."
      },
      {
        "id": "q-A1-51-c",
        "text": "C)\tXây dựng, luyện tập các phương án, các tình huống chống “Diễn biến hòa bình”, bạo loạn lật đổ."
      }
    ],
    "correctOptionId": "q-A1-51-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-52",
    "courseId": "nat-def-1",
    "question": "Một trong những giải phápphòng, chống chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "options": [
      {
        "id": "q-A1-52-a",
        "text": "A)\tĐẩy mạnh phát triển văn hóa xã hội đất nước."
      },
      {
        "id": "q-A1-52-b",
        "text": "B)\tĐẩy mạnh phát triển kinh tế, xã hội đất nước."
      },
      {
        "id": "q-A1-52-c",
        "text": "C)\tĐẩy mạnh sự nghiệp công nghiệp hóa, hiện đại hóa đất nước."
      }
    ],
    "correctOptionId": "q-A1-52-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-53",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những giải phápphòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "options": [
      {
        "id": "q-A1-53-a",
        "text": "A)\tChăm lo xây dựng lực lượng dự bị động viên ở địa phương."
      },
      {
        "id": "q-A1-53-b",
        "text": "B)\tChăm lo xây dựng lực lượng vũ trang ở địa phương vững mạnh."
      },
      {
        "id": "q-A1-53-c",
        "text": "C)\tChăm lo xây dựng lực lượng vũ trang nhân dân vững mạnh."
      }
    ],
    "correctOptionId": "q-A1-53-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-54",
    "courseId": "nat-def-1",
    "question": "Một trong những giải phápphòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "options": [
      {
        "id": "q-A1-54-a",
        "text": "A)\tXây dựng tiềm lực chính trị, tinh thần ở địa phương vững mạnh."
      },
      {
        "id": "q-A1-54-b",
        "text": "B)\tXây dựng các tổ chức chính trị - xã hội về mọi mặt."
      },
      {
        "id": "q-A1-54-c",
        "text": "C)\tXây dựng cơ sở chính trị - xã hội vững mạnh về mọi mặt."
      }
    ],
    "correctOptionId": "q-A1-54-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-55",
    "courseId": "nat-def-1",
    "question": "Một trong những giải phápphòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "options": [
      {
        "id": "q-A1-55-a",
        "text": "A)\tXây dựng ý thức bảo vệ Tổ quốc cho toàn dân."
      },
      {
        "id": "q-A1-55-b",
        "text": "B)\tXây dựng ý thức bảo vệ Tổ quốc cho nhân dân."
      },
      {
        "id": "q-A1-55-c",
        "text": "C)\tXây dựng ý thức bảo vệ Tổ quốc cho các tổ chức, lực lượng."
      }
    ],
    "correctOptionId": "q-A1-55-a",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-56",
    "courseId": "nat-def-1",
    "question": "Một trong những giải phápphòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "options": [
      {
        "id": "q-A1-56-a",
        "text": "A)\tNâng cao nhận thức về mục tiêu, thủ đoạn của các thế lực thù địch, …"
      },
      {
        "id": "q-A1-56-b",
        "text": "B)\tNâng cao nhận thức về âm mưu, thủ đoạn của các thế lực thù địch, …"
      },
      {
        "id": "q-A1-56-c",
        "text": "C)\tNâng cao nhận thức về bản chất, thủ đoạn của các thế lực thù địch, …"
      }
    ],
    "correctOptionId": "q-A1-56-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-57",
    "courseId": "nat-def-1",
    "question": "Một trong những giải phápphòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ là gì?",
    "options": [
      {
        "id": "q-A1-57-a",
        "text": "A)\tĐẩy lùi tệ tham nhũng, tiêu cực trong xã hội, …"
      },
      {
        "id": "q-A1-57-b",
        "text": "B)\tĐẩy lùi tệ quan liêu, tham nhũng trong xã hội, ..."
      },
      {
        "id": "q-A1-57-c",
        "text": "C)\tĐẩy lùi tệ quan liêu, tham nhũng, tiêu cực trong xã hội, ..."
      }
    ],
    "correctOptionId": "q-A1-57-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-58",
    "courseId": "nat-def-1",
    "question": "Đâu là biện phápđể nâng cao nhận thức về âm mưu, thủ đoạn của các thế lực thù địch, nắm chắc mọi diễn biến không để bị động và bất ngờlà gì?",
    "options": [
      {
        "id": "q-A1-58-a",
        "text": "A)\tPhải giáo dục rộng rãi trong toàn xã hội..."
      },
      {
        "id": "q-A1-58-b",
        "text": "B)\tMỗi người dân Việt Nam phải có tri thức, có bản lĩnh chính trị..."
      },
      {
        "id": "q-A1-58-c",
        "text": "C)\tTất cả các phương án trên."
      }
    ],
    "correctOptionId": "q-A1-58-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-59",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những biện phápđể nâng cao nhận thức về âm mưu, thủ đoạn của các thế lực thù địch, nắm chắc mọi diễn biến không để bị động và bất ngờlà gì?",
    "options": [
      {
        "id": "q-A1-59-a",
        "text": "A)\tQuản lý chặt chẽ tình hình địa bàn dân cư, các mối quan hệ xã hội của đảng viên và nhân dân."
      },
      {
        "id": "q-A1-59-b",
        "text": "B)\tPhải tuyên truyền cho các tổ chức, lực lượng nhận thức sâu sắc, đầy đủ về âm mưu, thủ đoạn của kẻ thù…"
      },
      {
        "id": "q-A1-59-c",
        "text": "C)\tPhải giáo dục rộng rãi trong toàn xã hộiđể mọi người dân Việt Nam, mọi tổ chức chính trị - xã hội đều nhận thức sâu sắc âm mưu, thủ đoạn của kẻ thù…"
      }
    ],
    "correctOptionId": "q-A1-59-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-60",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những biện phápđể nâng cao nhận thức về âm mưu, thủ đoạn của các thế lực thù địch, nắm chắc mọi diễn biến không để bị động và bất ngờlà gì?",
    "options": [
      {
        "id": "q-A1-60-a",
        "text": "A)\tMọi người dân Việt Nam phải có động cơ, trách nhiệm trong đấu tranh làm thất bại âm mưu, thủ đoạn của kẻ thù."
      },
      {
        "id": "q-A1-60-b",
        "text": "B)\tMỗi người dân Việt Nam phải có tri thức, có bản lĩnh chính trị, có phương pháp xem xét phát hiện và báo cáo kịp thời..."
      },
      {
        "id": "q-A1-60-c",
        "text": "C)\tMọi người dân Việt Nam phải có tinh thần trách nhiệm quyết tâm cao trong đấu tranh làm thất bại âm mưu, thủ đoạn của kẻ thù."
      }
    ],
    "correctOptionId": "q-A1-60-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-61",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những biện phápđể nâng cao nhận thức về âm mưu, thủ đoạn của các thế lực thù địch, nắm chắc mọi diễn biến không để bị động và bất ngờlà gì?",
    "options": [
      {
        "id": "q-A1-61-a",
        "text": "A)\tPhải giáo dục rộng rãi trong toàn xã hội ..."
      },
      {
        "id": "q-A1-61-b",
        "text": "B)\tPhải giáo dục sâu rộng trong toàn xã hội ..."
      },
      {
        "id": "q-A1-61-c",
        "text": "C)\tPhải tuyên truyềnsâu rộng trong toàn xã hội ..."
      }
    ],
    "correctOptionId": "q-A1-61-a",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-62",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những hoạt động xử lý bạo loạn phải được thực hiện như thế nào?",
    "options": [
      {
        "id": "q-A1-62-a",
        "text": "A)\tĐặt dưới sự điều hành của mặt trận Tổ quốc."
      },
      {
        "id": "q-A1-62-b",
        "text": "B)\tĐặt dưới sự điều hành của địa phương."
      },
      {
        "id": "q-A1-62-c",
        "text": "C)\tĐặt dưới sự điều hành của chính quyền."
      }
    ],
    "correctOptionId": "q-A1-62-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-63",
    "courseId": "nat-def-1",
    "question": "Đâu là thủ đoạn chống phá về lĩnh vực tư tưởng, văn hóa trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổlà gì?",
    "options": [
      {
        "id": "q-A1-63-a",
        "text": "A)\tXóa bỏ bản sắc văn hóa dân tộc."
      },
      {
        "id": "q-A1-63-b",
        "text": "B)\tXóa bỏ chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh."
      },
      {
        "id": "q-A1-63-c",
        "text": "C)\tXóa bỏ nền văn hóa Việt Nam tiên tiến đậm đà bản sắc dân tộc."
      }
    ],
    "correctOptionId": "q-A1-63-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-64",
    "courseId": "nat-def-1",
    "question": "Đâu là thủ đoạn chống phá về lĩnh vực tư tưởng, văn hóa trong Chiến lược “Diễn biến hòa bình”, Bạo loạn lật đổlà gì?",
    "options": [
      {
        "id": "q-A1-64-a",
        "text": "A)\tTuyên truyền, xuyên tạc chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh."
      },
      {
        "id": "q-A1-64-b",
        "text": "B)\tPhá vỡ nền tảng tư tưởng của Đảng Cộng sản Việt Nam."
      },
      {
        "id": "q-A1-64-c",
        "text": "C)\tPhá vỡ nền văn hóa tiên tiến đậm đà bản sắc văn hóa dân tộc."
      }
    ],
    "correctOptionId": "q-A1-64-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-65",
    "courseId": "nat-def-1",
    "question": "Đâu là những thủ đoạn chống phá về lĩnh vực tư tưởng, văn hóa trong Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổlà gì?",
    "options": [
      {
        "id": "q-A1-65-a",
        "text": "A)\tLợi dụng xu thế mở rộng hợp tác quốc tế, du nhập những sản phẩm văn hoá phương tây."
      },
      {
        "id": "q-A1-65-b",
        "text": "B)\tLợi dụng xu thế mở rộng hợp tác quốc tế, du nhập những sản phẩm văn hoá phản động."
      },
      {
        "id": "q-A1-65-c",
        "text": "C)\tLợi dụng xu thế mở rộng hợp tác quốc tế, du nhập những sản phẩm văn hoá đồi trụy."
      }
    ],
    "correctOptionId": "q-A1-65-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-66",
    "courseId": "nat-def-1",
    "question": "Đâu là thủ đoạn chống phá trên lĩnh vực đối ngoại của Chiến lược “Diễn biến hòa bình” đối với Việt Namlà gì?",
    "options": [
      {
        "id": "q-A1-66-a",
        "text": "A)\tHạn chế sự mở rộng quan hệ hợp tác của Việt Nam đối với các nước lớn trên thế giới."
      },
      {
        "id": "q-A1-66-b",
        "text": "B)\tChia rẽ tình đoàn kết hữu nghị giữa Việt Nam với Lào, Campuchia và các nước Xã hội chủ nghĩa."
      },
      {
        "id": "q-A1-66-c",
        "text": "C)\tTất cả các phương án trên."
      }
    ],
    "correctOptionId": "q-A1-66-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-67",
    "courseId": "nat-def-1",
    "question": "Một trong những thủ đoạn chống phá trên lĩnh vực đối ngoại của Chiến lược “Diễn biến hòa bình” đối với Việt Namlà gì?",
    "options": [
      {
        "id": "q-A1-67-a",
        "text": "A)\tTuyên truyền và hướng Việt Nam đi theo quỹ đạo của chủ nghĩa tư bản."
      },
      {
        "id": "q-A1-67-b",
        "text": "B)\tTuyên truyền, hướng lái Việt Nam đi theo con đường tư bản chủ nghĩa."
      },
      {
        "id": "q-A1-67-c",
        "text": "C)\tTuyên truyền, chống phá mục tiêu độc lập dân tộc và chủ nghĩa xã hội."
      }
    ],
    "correctOptionId": "q-A1-67-a",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-68",
    "courseId": "nat-def-1",
    "question": "Một trong những thủ đoạn chống phá trên lĩnh vực đối ngoại của Chiến lược “Diễn biến hòa bình” đối với Việt Namlà gì?",
    "options": [
      {
        "id": "q-A1-68-a",
        "text": "A)\tHạn chế sự mở rộng quan hệ hợp tác của Việt Nam trên lĩnh vực kinh tế."
      },
      {
        "id": "q-A1-68-b",
        "text": "B)\tHạn chế sự mở rộng quan hệ hợp tác của Việt Nam đối với các nước lớn."
      },
      {
        "id": "q-A1-68-c",
        "text": "C)\tHạn chế sự mở rộng quan hệ hợp tác của Việt Nam đối với các đối tác."
      }
    ],
    "correctOptionId": "q-A1-68-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-69",
    "courseId": "nat-def-1",
    "question": "Một trong những thủ đoạn chống phá trên lĩnh vực đối ngoại của Chiến lược “Diễn biến hòa bình” đối với Việt Namlà gì?",
    "options": [
      {
        "id": "q-A1-69-a",
        "text": "A)\tChia rẽ tình đoàn kết hữu nghị giữa Việt Nam với các nước lớn trên thế giới."
      },
      {
        "id": "q-A1-69-b",
        "text": "B)\tChia rẽ tình đoàn kết hữu nghị giữa Việt Nam với Lào, Campuchia và các nước xã hội chủ nghĩa."
      },
      {
        "id": "q-A1-69-c",
        "text": "C)\tTuyên truyền, chống phá Việt Nam mở rộng quan hệ đối với các đối tác."
      }
    ],
    "correctOptionId": "q-A1-69-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-70",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là một trong những biện pháp để xây dựng ý thức bảo vệ Tổ quốc cho toàn dânlà gì?",
    "options": [
      {
        "id": "q-A1-70-a",
        "text": "A)\tGiáo dục tình yêu quê hương, đất nước;..."
      },
      {
        "id": "q-A1-70-b",
        "text": "B)\tGiáo dục động cơ, trách nhiệm đối với nhiệm vụ Quốc phòng, an ninh."
      },
      {
        "id": "q-A1-70-c",
        "text": "C)\tGiáo dục tinh thần quyết tử để Tổ quốc quyết sinh."
      }
    ],
    "correctOptionId": "q-A1-70-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-71",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những biện pháp để xây dựng ý thức bảo vệ Tổ quốc cho toàn dânlà gì?",
    "options": [
      {
        "id": "q-A1-71-a",
        "text": "A)\tGiáo dục lòng căm thù giặc; tinh thần cảnh giác."
      },
      {
        "id": "q-A1-71-b",
        "text": "B)\tGiáo dục động cơ trách nhiệm; tinh thần cảnh."
      },
      {
        "id": "q-A1-71-c",
        "text": "C)\tGiáo dục tình yêu quê hương, đất nước; tinh thần cảnh giác."
      }
    ],
    "correctOptionId": "q-A1-71-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-72",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những biện pháp để xây dựng ý thức bảo vệ Tổ quốc cho toàn dânlà gì?",
    "options": [
      {
        "id": "q-A1-72-a",
        "text": "A)\tGiáo dục quan điểm, đường lối của Đảng về nhiệm vụ bảo vệ Tổ quốc xã hội chủ nghĩa."
      },
      {
        "id": "q-A1-72-b",
        "text": "B)\tGiáo dục động cơ, trách nhiệm trongnhiệm vụ bảo vệ Tổ quốc xã hội chủ nghĩa."
      },
      {
        "id": "q-A1-72-c",
        "text": "C)\tGiáo dục động cơ, trách nhiệmtrong nhiệm vụ quốc phòng, an ninh."
      }
    ],
    "correctOptionId": "q-A1-72-a",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-73",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những biện pháp để xây dựng ý thức bảo vệ Tổ quốc cho toàn dânlà gì?",
    "options": [
      {
        "id": "q-A1-73-a",
        "text": "A)\tGiáo dục tinh thần yêu Tổ quốc, quyết tử để Tổ quốc quyết sinh."
      },
      {
        "id": "q-A1-73-b",
        "text": "B)\tGiáo dục tinh thần yêu Tổ quốc, yêu đồng bào, quyết tử để Tổ quốc quyết sinh."
      },
      {
        "id": "q-A1-73-c",
        "text": "C)\tGiáo dục tinh thần sẵn sàng xả thân vì Tổ quốc, quyết tử để Tổ quốc quyết sinh."
      }
    ],
    "correctOptionId": "q-A1-73-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-74",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những biện pháp chăm lo xây dựng lực lượng vũ trang ở địa phương vững mạnhlà gì?",
    "options": [
      {
        "id": "q-A1-74-a",
        "text": "A)\tXây dựng quân đội, công an và dự bị động viên vững mạnh."
      },
      {
        "id": "q-A1-74-b",
        "text": "B)\tXây dựng lực lượng dân quân tự vệ, dự bị động viên phải rộng khắp."
      },
      {
        "id": "q-A1-74-c",
        "text": "C)\tXây dựng quân đội, công an và lực lượng dân quân tự vệ vững mạnh."
      }
    ],
    "correctOptionId": "q-A1-74-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-75",
    "courseId": "nat-def-1",
    "question": "Chống phá nền tảng tư tưởng của Đảng Cộng sản Việt Nam là chống phá nội dung nào sau đâylà gì?",
    "options": [
      {
        "id": "q-A1-75-a",
        "text": "A)\tĐường lối, quan điểm của Đảng Cộng sản Việt Nam."
      },
      {
        "id": "q-A1-75-b",
        "text": "B)\tChủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh."
      },
      {
        "id": "q-A1-75-c",
        "text": "C)\tDựa trên hệ thống Hiến pháp và pháp luật của Việt Nam."
      }
    ],
    "correctOptionId": "q-A1-75-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-76",
    "courseId": "nat-def-1",
    "question": "Một trong những hoạt động xử lý bạo loạn phải được thực hiện như thế nào?",
    "options": [
      {
        "id": "q-A1-76-a",
        "text": "A)\tPhải đặt dưới sự lãnh đạo của mặt trận Tổ quốc."
      },
      {
        "id": "q-A1-76-b",
        "text": "B)\tPhải đặt dưới sự lãnh đạo của các ngành."
      },
      {
        "id": "q-A1-76-c",
        "text": "C)\tPhải đặt dưới sự lãnh đạo của Đảng."
      }
    ],
    "correctOptionId": "q-A1-76-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-77",
    "courseId": "nat-def-1",
    "question": "Trách nhiệm của sinh viên trong đấu tranh phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ như thế nào?",
    "options": [
      {
        "id": "q-A1-77-a",
        "text": "A)\tNỗ lực học tập và rèn luyện."
      },
      {
        "id": "q-A1-77-b",
        "text": "B)\tTrở thành công dân tốt, cống hiến cho đất nước."
      },
      {
        "id": "q-A1-77-c",
        "text": "C)\tTất cả các phương án đều đúng."
      }
    ],
    "correctOptionId": "q-A1-77-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-78",
    "courseId": "nat-def-1",
    "question": "Đâu là trách nhiệm của sinh viêntrong đấu tranh phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổlà gì?",
    "options": [
      {
        "id": "q-A1-78-a",
        "text": "A)\tThường xuyênnêu cao trách nhiệm trong học tập."
      },
      {
        "id": "q-A1-78-b",
        "text": "B)\tThường xuyên nêu cao tính tự học tập, rèn luyện."
      },
      {
        "id": "q-A1-78-c",
        "text": "C)\tThường xuyên nêu cao tinh thần cảnh giác cách mạng."
      }
    ],
    "correctOptionId": "q-A1-78-c",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-79",
    "courseId": "nat-def-1",
    "question": "Đâu là trách nhiệm của sinh viêntrong đấu tranh phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổlà gì?",
    "options": [
      {
        "id": "q-A1-79-a",
        "text": "A)\tTrở thành sinh viên tốt, cống hiến cho xã hội."
      },
      {
        "id": "q-A1-79-b",
        "text": "B)\tTrở thành công dân tốt, cống hiến cho đất nước."
      },
      {
        "id": "q-A1-79-c",
        "text": "C)\tTrở thành công dân tốt, cống hiến cho lĩnh vực mình đảm nhiệm."
      }
    ],
    "correctOptionId": "q-A1-79-b",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A1-80",
    "courseId": "nat-def-1",
    "question": "Đâu là trách nhiệm của sinh viêntrong đấu tranh phòng, chống Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổlà gì?",
    "options": [
      {
        "id": "q-A1-80-a",
        "text": "A)\tNỗ lực học tập và rèn luyện."
      },
      {
        "id": "q-A1-80-b",
        "text": "B)\tNỗ lực tham gia hoạt động xã hội."
      },
      {
        "id": "q-A1-80-c",
        "text": "C)\tNỗ lực giúp đỡ bạn bè học tập."
      }
    ],
    "correctOptionId": "q-A1-80-a",
    "topicId": "A1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-1",
    "courseId": "nat-def-1",
    "question": "Dân tộc là gì?",
    "options": [
      {
        "id": "q-A2-1-a",
        "text": "A)\tCộng đồng người ổn định, hình thành trong lịch sử, tạo lập một quốc gia, trên cơ sở cộng đồng bền vững về lãnh thổ quốc gia, kinh tế, ngôn ngữ, truyền thống, văn hoá, đặc điểm tâm lí, ý thức về dân tộc và tên gọi của dân tộc."
      },
      {
        "id": "q-A2-1-b",
        "text": "B)\tTập thể có cùng tôn giáo, cư trú trên một đơn vị hành chính."
      },
      {
        "id": "q-A2-1-c",
        "text": "C)\tCộng đồng người cư trú ở vùng sâu, vùng xa, miền núi."
      }
    ],
    "correctOptionId": "q-A2-1-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-2",
    "courseId": "nat-def-1",
    "question": "Tình hình quan hệ dân tộc trên thế giới hiện nay như thế nào?",
    "options": [
      {
        "id": "q-A2-2-a",
        "text": "A)\tHòa bình, hợp tác và phát triển là xu thế lớn trong quan hệ giữa các dân tộc."
      },
      {
        "id": "q-A2-2-b",
        "text": "B)\tHòa bình, quan hệ dân tộc trên thế giới tác động đến kinh tế."
      },
      {
        "id": "q-A2-2-c",
        "text": "C)\tHòa bình, quan hệ dân tộc trên thế giới tác động đến văn hóa xã hội."
      }
    ],
    "correctOptionId": "q-A2-2-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-3",
    "courseId": "nat-def-1",
    "question": "Hiện nay quan hệ dân tộc, sắc tộc trên thế giới diễn ra như thế nào?",
    "options": [
      {
        "id": "q-A2-3-a",
        "text": "A)\tMâu thuẫn, xung đột dân tộc, tôn giáo, xu hướng ly khai chia rẽ dân tộc."
      },
      {
        "id": "q-A2-3-b",
        "text": "B)\tQuan hệ giữa các dân tộc vẫn diễn ra bình thường ở phạm vi từng quốc gia."
      },
      {
        "id": "q-A2-3-c",
        "text": "C)\tQuan hệ giữa các dân tộc trên thế giới vẫn diễn ra phức tạp khó lường."
      }
    ],
    "correctOptionId": "q-A2-3-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-4",
    "courseId": "nat-def-1",
    "question": "Theo quan điểm của chủ nghĩa Mác - Lênin, vấn đề dân tộc còn tồn tại lâu dài do nguyên nhân nào?",
    "options": [
      {
        "id": "q-A2-4-a",
        "text": "A)\tDân số và trình độ phát triển kinh tế - xã hội giữa các dân tộc không đều nhau."
      },
      {
        "id": "q-A2-4-b",
        "text": "B)\tDo sự va chạm, mâu thuẫn lợi ích giữa các dân tộc."
      },
      {
        "id": "q-A2-4-c",
        "text": "C)\tDo sự tác động xấu đến mỗi quốc gia dân tộc."
      }
    ],
    "correctOptionId": "q-A2-4-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-5",
    "courseId": "nat-def-1",
    "question": "Theo quan điểm của chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh vấn đề dân tộc có vị trí như thế nào trong cách mạng XHCN",
    "options": [
      {
        "id": "q-A2-5-a",
        "text": "A)\tLà vấn đề chiến lược của cách mạng xã hội chủ nghĩa."
      },
      {
        "id": "q-A2-5-b",
        "text": "B)\tLà vấn đề lâu dài cách mạng xã hội chủ nghĩa."
      },
      {
        "id": "q-A2-5-c",
        "text": "C)\tLà vấn đề quan trọng cách mạng xã hội chủ nghĩa."
      }
    ],
    "correctOptionId": "q-A2-5-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-6",
    "courseId": "nat-def-1",
    "question": "Việt Nam hiện nay có bao nhiêu dân tộc?",
    "options": [
      {
        "id": "q-A2-6-a",
        "text": "A)\t34"
      },
      {
        "id": "q-A2-6-b",
        "text": "B)\t54"
      },
      {
        "id": "q-A2-6-c",
        "text": "C)\t64"
      }
    ],
    "correctOptionId": "q-A2-6-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-7",
    "courseId": "nat-def-1",
    "question": "Dân tộc nào ở nước ta có số dân đông nhất?",
    "options": [
      {
        "id": "q-A2-7-a",
        "text": "A)\tTày"
      },
      {
        "id": "q-A2-7-b",
        "text": "B)\tMường"
      },
      {
        "id": "q-A2-7-c",
        "text": "C)\tKinh"
      }
    ],
    "correctOptionId": "q-A2-7-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-8",
    "courseId": "nat-def-1",
    "question": "Các dân tộc ở Việt Nam có mấy đặc điểm?",
    "options": [
      {
        "id": "q-A2-8-a",
        "text": "A)\tCó 4 đặc điểm."
      },
      {
        "id": "q-A2-8-b",
        "text": "B)\tCó 5 đặc điểm."
      },
      {
        "id": "q-A2-8-c",
        "text": "C)\tCó 3 đặc điểm."
      }
    ],
    "correctOptionId": "q-A2-8-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-9",
    "courseId": "nat-def-1",
    "question": "Đặc điểm nào là đặc điểm nổi bật nhất trong quan hệ giữa các dân tộc Việt Nam?",
    "options": [
      {
        "id": "q-A2-9-a",
        "text": "A)\tCó truyền thống đoàn kết gắn bó xây dựng quốc gia dân tộc thống nhất."
      },
      {
        "id": "q-A2-9-b",
        "text": "B)\tCó quy mô dân số, trình độ phát triển không đồng đều."
      },
      {
        "id": "q-A2-9-c",
        "text": "C)\tCó sắc thái bản sắc văn hóa riêng."
      }
    ],
    "correctOptionId": "q-A2-9-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-10",
    "courseId": "nat-def-1",
    "question": "Tính đến nay ở Việt Nam những dân tộc nào có số dân dưới 1 ngàn người?",
    "options": [
      {
        "id": "q-A2-10-a",
        "text": "A)\tDân tộc Ơ đu, Si La, Tày, Thái, Si La."
      },
      {
        "id": "q-A2-10-b",
        "text": "B)\tDân tộc Brâu, Pupéo, Rơmăm, Ơđu, Si La."
      },
      {
        "id": "q-A2-10-c",
        "text": "C)\tTất cá các phương án trên."
      }
    ],
    "correctOptionId": "q-A2-10-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-11",
    "courseId": "nat-def-1",
    "question": "Quan điểm, chính sách dân tộc của Đảng, Nhà nước ta trong các giai đoạn cách mạng?",
    "options": [
      {
        "id": "q-A2-11-a",
        "text": "A)\t“Thực hiện chính sách bình đẳng, đoàn kết, tương trợ giữa các dân tộc…”"
      },
      {
        "id": "q-A2-11-b",
        "text": "B)\t“Thực hiện giúp đỡ nhau cùng tiến bộ…”"
      },
      {
        "id": "q-A2-11-c",
        "text": "C)\t“Thực hiện nâng cao đời sống và giữ gìn, phát huy bản sắc văn hóa của đồng bào các dân tộc…”"
      }
    ],
    "correctOptionId": "q-A2-11-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-12",
    "courseId": "nat-def-1",
    "question": "Đảng, Nhà nước ta xác định tập trung trọng tâm vào vấn đề cơ bản nào trong công tác dân tộc hiện nay?",
    "options": [
      {
        "id": "q-A2-12-a",
        "text": "A)\tKhắc phục sự khác biệt về trình độ phát triển kinh tế - xã hội."
      },
      {
        "id": "q-A2-12-b",
        "text": "B)\tKhuyến khích vận động cán bộ công tác ở vùng sâu, vùng xa."
      },
      {
        "id": "q-A2-12-c",
        "text": "C)\tCó chính sách kinh tế, xã hội phù hợp với từng vùng."
      }
    ],
    "correctOptionId": "q-A2-12-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-13",
    "courseId": "nat-def-1",
    "question": "Tôn giáo là gì?",
    "options": [
      {
        "id": "q-A2-13-a",
        "text": "A)\tMột cộng đồng xã hội, với các yếu tố: Hệ thống giáo lí tôn giáo."
      },
      {
        "id": "q-A2-13-b",
        "text": "B)\tMột hình thái ý thức xã hội, phản ánh hiện thực khách quan, theo quan niệm hoang đường, ảo tưởng phù hợp với tâm lí, hành vi của con người."
      },
      {
        "id": "q-A2-13-c",
        "text": "C)\tNhững hiện tượng cuồng vọng của con người đến mức mê muội."
      }
    ],
    "correctOptionId": "q-A2-13-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-14",
    "courseId": "nat-def-1",
    "question": "Trong đời sống xã hội tôn giáo là một cộng đồng như thế nào?",
    "options": [
      {
        "id": "q-A2-14-a",
        "text": "A)\tTôn giáo là một cộng đồng xã hội."
      },
      {
        "id": "q-A2-14-b",
        "text": "B)\tTôn giáo là một cộng đồng nhiều tôn giáo khác nhau."
      },
      {
        "id": "q-A2-14-c",
        "text": "C)\tTôn giáo là một cộng đồng phục vụ cho quần chúng nhân dân."
      }
    ],
    "correctOptionId": "q-A2-14-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-15",
    "courseId": "nat-def-1",
    "question": "Nguồn gốc của tôn giáo là gì?",
    "options": [
      {
        "id": "q-A2-15-a",
        "text": "A)\tNguồn gốc chính trị; nguồn gốc văn hóa - xã hội."
      },
      {
        "id": "q-A2-15-b",
        "text": "B)\tNguồn gốc kinh tế - xã hội; nguồn gốc nhận thức; nguồn gốc tâm lý."
      },
      {
        "id": "q-A2-15-c",
        "text": "C)\tNguồn gốc văn hóa; nguồn gốc kinh tế - xã hội; nhận thức."
      }
    ],
    "correctOptionId": "q-A2-15-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-16",
    "courseId": "nat-def-1",
    "question": "Tôn giáo có mấy tính chất?",
    "options": [
      {
        "id": "q-A2-16-a",
        "text": "A)\t2"
      },
      {
        "id": "q-A2-16-b",
        "text": "B)\t3"
      },
      {
        "id": "q-A2-16-c",
        "text": "C)\t4"
      }
    ],
    "correctOptionId": "q-A2-16-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-17",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là tính chất của tôn giáo?",
    "options": [
      {
        "id": "q-A2-17-a",
        "text": "A)\tTính toàn diện của tôn giáo."
      },
      {
        "id": "q-A2-17-b",
        "text": "B)\tTính lịch sử của tôn giáo."
      },
      {
        "id": "q-A2-17-c",
        "text": "C)\tTính quần chúng của tôn giáo."
      }
    ],
    "correctOptionId": "q-A2-17-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-18",
    "courseId": "nat-def-1",
    "question": "Tính chính trị của tôn giáo được hình thành bởi yếu tố nào?",
    "options": [
      {
        "id": "q-A2-18-a",
        "text": "A)\tGiai cấp thống trị lợi dụng tôn giáo làm công cụ hỗ trợ để thống trị áp bức bóc lột và mê hoặc quần chúng."
      },
      {
        "id": "q-A2-18-b",
        "text": "B)\tHệ thống chính trị lợi dụng tôn giáo."
      },
      {
        "id": "q-A2-18-c",
        "text": "C)\tTổ chức xã hội lợi dụng tôn giáo."
      }
    ],
    "correctOptionId": "q-A2-18-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-19",
    "courseId": "nat-def-1",
    "question": "Tôn giáo nào có số lượng chức sắc và tín đồ lớn nhất thế giới hiện nay?",
    "options": [
      {
        "id": "q-A2-19-a",
        "text": "A)\tKi tô giáo."
      },
      {
        "id": "q-A2-19-b",
        "text": "B)\tHồi giáo."
      },
      {
        "id": "q-A2-19-c",
        "text": "C)\tPhật giáo."
      }
    ],
    "correctOptionId": "q-A2-19-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-20",
    "courseId": "nat-def-1",
    "question": "Công tác tôn giáo là trách nhiệm của ai?",
    "options": [
      {
        "id": "q-A2-20-a",
        "text": "A)\tCông tác tôn giáo là trách nhiệm của cả hệ thống chính trị."
      },
      {
        "id": "q-A2-20-b",
        "text": "B)\tCông tác tôn giáo là trách nhiệm của các chức sắc, tín đồ."
      },
      {
        "id": "q-A2-20-c",
        "text": "C)\tCông tác tôn giáo là trách nhiệm một bộ phận cộng đồng theo tôn giáo."
      }
    ],
    "correctOptionId": "q-A2-20-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-21",
    "courseId": "nat-def-1",
    "question": "Để giải quyết giải quyết tốt vấn đề dân tộc, tôn giáo cần thực hiện mấy vấn đề có tính nguyên tắc?",
    "options": [
      {
        "id": "q-A2-21-a",
        "text": "A)\t2"
      },
      {
        "id": "q-A2-21-b",
        "text": "B)\t3"
      },
      {
        "id": "q-A2-21-c",
        "text": "C)\t4"
      }
    ],
    "correctOptionId": "q-A2-21-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-22",
    "courseId": "nat-def-1",
    "question": "Quan điểm nào của chủ nghĩa Mác - Lênin về giải quyết vấn đề dân tộc, tôn giáo?",
    "options": [
      {
        "id": "q-A2-22-a",
        "text": "A)\tGiải quyết vấn đề tôn giáo phải cải tạo xã hội cũ xây dựng xã hội mới."
      },
      {
        "id": "q-A2-22-b",
        "text": "B)\tGiải quyết vấn đề tôn giáo là một quá trình lâu dài gắn với quá trình phát triển cách mạng xã hội chủ nghĩa."
      },
      {
        "id": "q-A2-22-c",
        "text": "C)\tGiải quyết vấn đề tôn giáo là nhiệm vụ cấp bách hàng đầu."
      }
    ],
    "correctOptionId": "q-A2-22-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-23",
    "courseId": "nat-def-1",
    "question": "Quan điểm nào chủ nghĩa Mác - Lênin không thể hiện trên lĩnh vực giải quyết vấn đề dân tộc, tôn giáo?",
    "options": [
      {
        "id": "q-A2-23-a",
        "text": "A)\tTrên lĩnh vực chính trị."
      },
      {
        "id": "q-A2-23-b",
        "text": "B)\tTrên lĩnh vực kinh tế."
      },
      {
        "id": "q-A2-23-c",
        "text": "C)\tTrên lĩnh vực đối ngoại."
      }
    ],
    "correctOptionId": "q-A2-23-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-24",
    "courseId": "nat-def-1",
    "question": "Hiện nay, Việt Nam có bao nhiêu tôn giáo lớn?",
    "options": [
      {
        "id": "q-A2-24-a",
        "text": "A)\t4"
      },
      {
        "id": "q-A2-24-b",
        "text": "B)\t5"
      },
      {
        "id": "q-A2-24-c",
        "text": "C)\t6"
      }
    ],
    "correctOptionId": "q-A2-24-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-25",
    "courseId": "nat-def-1",
    "question": "Các tôn giáo lớn ở Việt Nam hiện nay có khoảng bao nhiêu triệu tín đồ?",
    "options": [
      {
        "id": "q-A2-25-a",
        "text": "A)\tGần 20 triệu tín đồ."
      },
      {
        "id": "q-A2-25-b",
        "text": "B)\tGần 30 triệu tín đồ."
      },
      {
        "id": "q-A2-25-c",
        "text": "C)\tGần 40 triệu tín đồ."
      }
    ],
    "correctOptionId": "q-A2-25-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-26",
    "courseId": "nat-def-1",
    "question": "Nội dung cốt lõi của công tác tôn giáo là gì?",
    "options": [
      {
        "id": "q-A2-26-a",
        "text": "A)\tCông tác vận động quần chúng sống tốt đời, đẹp đạo."
      },
      {
        "id": "q-A2-26-b",
        "text": "B)\tCông tác tôn giáo sống đùm bọc giúp đỡ nhau, đẹp đạo."
      },
      {
        "id": "q-A2-26-c",
        "text": "C)\tTất cả các phương án."
      }
    ],
    "correctOptionId": "q-A2-26-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-27",
    "courseId": "nat-def-1",
    "question": "Đảng ta khẳng định, đồng bào tôn giáo là một bộ phận như thế nào trong khối đại đoàn kết dân tộc?",
    "options": [
      {
        "id": "q-A2-27-a",
        "text": "A)\tQuan trọng."
      },
      {
        "id": "q-A2-27-b",
        "text": "B)\tRất quan trọng."
      },
      {
        "id": "q-A2-27-c",
        "text": "C)\tĐặc biệt quan trọng."
      }
    ],
    "correctOptionId": "q-A2-27-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-28",
    "courseId": "nat-def-1",
    "question": "Trong xã hội sinh hoạt tôn giáo tồn tạo có mấy loại mâu thuẫn?",
    "options": [
      {
        "id": "q-A2-28-a",
        "text": "A)\t2"
      },
      {
        "id": "q-A2-28-b",
        "text": "B)\t3"
      },
      {
        "id": "q-A2-28-c",
        "text": "C)\t4"
      }
    ],
    "correctOptionId": "q-A2-28-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-29",
    "courseId": "nat-def-1",
    "question": "Vì sao phải phân biệt rõ hai mặt chính trị, tư tưởng trong giải quyết vấn đề dân tộc, tôn giáo nhằm mục đích gì?",
    "options": [
      {
        "id": "q-A2-29-a",
        "text": "A)\tXây dựng phát triển cơ sở thờ tự tôn giáo."
      },
      {
        "id": "q-A2-29-b",
        "text": "B)\tXây dựng khối đại đoàn kết toàn dân tộc, đoàn kết quần chúng nhân dân, không phân biệt tín ngưỡng tôn giáo."
      },
      {
        "id": "q-A2-29-c",
        "text": "C)\tXây dựng đồng bào theo tôn giáo vì lợi ích kinh tế."
      }
    ],
    "correctOptionId": "q-A2-29-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-30",
    "courseId": "nat-def-1",
    "question": "Những yếu tố nào không phải trong đời sống xã hội của tôn giáo?",
    "options": [
      {
        "id": "q-A2-30-a",
        "text": "A)\tHệ thống giáo lý tôn giáo."
      },
      {
        "id": "q-A2-30-b",
        "text": "B)\tNghi lễ tôn giáo."
      },
      {
        "id": "q-A2-30-c",
        "text": "C)\tHiện tượng mê tín dị đoan."
      }
    ],
    "correctOptionId": "q-A2-30-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-31",
    "courseId": "nat-def-1",
    "question": "Vấn đề dân tộc hiện nay còn tồn tại như thế nào?",
    "options": [
      {
        "id": "q-A2-31-a",
        "text": "A)\tVấn đề dân tộc còn tồn tại lâu dài."
      },
      {
        "id": "q-A2-31-b",
        "text": "B)\tVấn đề dân tộc còn tồn tại du canh, du cư."
      },
      {
        "id": "q-A2-31-c",
        "text": "C)\tVấn đề dân tộc còn tồn tại lạc hậu."
      }
    ],
    "correctOptionId": "q-A2-31-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-32",
    "courseId": "nat-def-1",
    "question": "Giải quyết vấn đề dân tộc theo quan điểm của chủ nghĩa Mác - Lênin là gì?",
    "options": [
      {
        "id": "q-A2-32-a",
        "text": "A)\tCác dân tộc có quyền lợi ngang nhau trong quan hệ."
      },
      {
        "id": "q-A2-32-b",
        "text": "B)\tCác dân tộc hoàn toàn bình đẳng, không phân biệt lớn hay nhỏ đều có quyền lợi và nghĩa vụ ngang nhau trong quan hệ."
      },
      {
        "id": "q-A2-32-c",
        "text": "C)\tCác dân tộc có lợi ích kinh tế và chính trị ngang nhau trong quan hệ."
      }
    ],
    "correctOptionId": "q-A2-32-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-33",
    "courseId": "nat-def-1",
    "question": "Theo quan điểm của Lênin quyền tự quyết của các dân tộc là gì?",
    "options": [
      {
        "id": "q-A2-33-a",
        "text": "A)\tQuyền làm chủ vận mệnh của mỗi dân tộc."
      },
      {
        "id": "q-A2-33-b",
        "text": "B)\tQuyền tự quyết định về con đường phát triển."
      },
      {
        "id": "q-A2-33-c",
        "text": "C)\tQuyền tự nguyện liên hiệp với các dân tộc khác."
      }
    ],
    "correctOptionId": "q-A2-33-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-34",
    "courseId": "nat-def-1",
    "question": "Nguồn gốc nhận thức của tôn giáo bắt nguồn từ đâu?",
    "options": [
      {
        "id": "q-A2-34-a",
        "text": "A)\tTừ sự nhận thức mơ hồ về tôn giáo, có liên quan đến đời sống số phận của con người."
      },
      {
        "id": "q-A2-34-b",
        "text": "B)\tTừ sự nhận thức sai lầm về nguồn gốc, có liên quan đến đời sống số phận của con người."
      },
      {
        "id": "q-A2-34-c",
        "text": "C)\tTừ sự nhận thức hạn hẹp, mơ hồ về tự nhiên, xã hội có liên quan đến đời sống số phận của con người."
      }
    ],
    "correctOptionId": "q-A2-34-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-35",
    "courseId": "nat-def-1",
    "question": "Tính chất chính trị của tôn giáo xuất hiện khi nào?",
    "options": [
      {
        "id": "q-A2-35-a",
        "text": "A)\tXuất hiện khi xã hội đã phân chia giai cấp."
      },
      {
        "id": "q-A2-35-b",
        "text": "B)\tXuất hiện khi xã hội đã có giai cấp."
      },
      {
        "id": "q-A2-35-c",
        "text": "C)\tXuất hiện khi xã hội chưa phân chia giai cấp."
      }
    ],
    "correctOptionId": "q-A2-35-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-36",
    "courseId": "nat-def-1",
    "question": "Tính chất nào của tôn giáo phản ánh khát vọng của quần chúng bị áp bức về một xã hội tự do, bình đẳng, bác ái?",
    "options": [
      {
        "id": "q-A2-36-a",
        "text": "A)\tTính chính trị của tôn giáo."
      },
      {
        "id": "q-A2-36-b",
        "text": "B)\tTính quần chúng của tôn giáo."
      },
      {
        "id": "q-A2-36-c",
        "text": "C)\tTính lịch sử của tôn giáo."
      }
    ],
    "correctOptionId": "q-A2-36-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-37",
    "courseId": "nat-def-1",
    "question": "Tính chất nào của tôn giáo phản ánh sự ra đời, tồn tại và biến đổi, phản ánh và phục thuộc vào sự vận động, phát triển của xã hội?",
    "options": [
      {
        "id": "q-A2-37-a",
        "text": "A)\tTính chính trị của tôn giáo."
      },
      {
        "id": "q-A2-37-b",
        "text": "B)\tTính quần chúng của tôn giáo."
      },
      {
        "id": "q-A2-37-c",
        "text": "C)\tTính lịch sử của tôn giáo."
      }
    ],
    "correctOptionId": "q-A2-37-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-38",
    "courseId": "nat-def-1",
    "question": "Những năm gần đây hoạt động của các tôn giáo diễn ra theo xu hướng nào?",
    "options": [
      {
        "id": "q-A2-38-a",
        "text": "A)\tCác tôn giáo có xu hướng thu hẹp phạm vi ảnh hưởng."
      },
      {
        "id": "q-A2-38-b",
        "text": "B)\tCác tôn giáo đều có xu hướng mở rộng ảnh hưởng ra toàn cầu."
      },
      {
        "id": "q-A2-38-c",
        "text": "C)\tCác tôn giáo chỉ hoạt động theo xu hướng ly khai."
      }
    ],
    "correctOptionId": "q-A2-38-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-39",
    "courseId": "nat-def-1",
    "question": "Theo từ điển Bách khoa Phật giáo trên thế giáo hiện nay có bao nhiêu triệu tín đồ?",
    "options": [
      {
        "id": "q-A2-39-a",
        "text": "A)\t320 triệu tín đồ."
      },
      {
        "id": "q-A2-39-b",
        "text": "B)\t340 triệu tín đồ."
      },
      {
        "id": "q-A2-39-c",
        "text": "C)\t360 triệu tín đồ."
      }
    ],
    "correctOptionId": "q-A2-39-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-40",
    "courseId": "nat-def-1",
    "question": "Theo từ điển Bách khoa Hồi giáo trên thế giới hiện nay có bao nhiêu triệu tín đồ?",
    "options": [
      {
        "id": "q-A2-40-a",
        "text": "A)\t1,3 ti tín đồ."
      },
      {
        "id": "q-A2-40-b",
        "text": "B)\t1,4 tỉ tín đồ."
      },
      {
        "id": "q-A2-40-c",
        "text": "C)\t1,6 tỉ tín đồ."
      }
    ],
    "correctOptionId": "q-A2-40-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-41",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung đúng chăm lo nâng cao đời sống vật chất, tinh thần cho đồng bào các dân tộc, tôn giáo?",
    "options": [
      {
        "id": "q-A2-41-a",
        "text": "A)\tPhải chăm lo phát triển môi trường."
      },
      {
        "id": "q-A2-41-b",
        "text": "B)\tPhải chăm lo phát triển khoa học, công nghệ vùng dân tộc, tôn giáo."
      },
      {
        "id": "q-A2-41-c",
        "text": "C)\tPhải đẩy nhanh tiến độ và hiệu quả các chương trình dự án ưu tiên phát triển kinh tế, xã hội, miền núi, vùng dân tộc, vùng tôn giáo."
      }
    ],
    "correctOptionId": "q-A2-41-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-42",
    "courseId": "nat-def-1",
    "question": "Đâu là âm mưu hàng đầu địch lợi dụng vấn đề dân tộc, tôn giáo để chống phá cách mạng Việt Nam?",
    "options": [
      {
        "id": "q-A2-42-a",
        "text": "A)\tVề chính trị, tư tưởng."
      },
      {
        "id": "q-A2-42-b",
        "text": "B)\tVề kinh tế."
      },
      {
        "id": "q-A2-42-c",
        "text": "C)\tVề văn hóa."
      }
    ],
    "correctOptionId": "q-A2-42-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-43",
    "courseId": "nat-def-1",
    "question": "Âm mưu không bao giờ thay đổi của địch lợi dụng vấn đề dân tộc, tôn giáo để chống phá cách mạng Việt Nam là gì?",
    "options": [
      {
        "id": "q-A2-43-a",
        "text": "A)\tChống phá về tư tưởng."
      },
      {
        "id": "q-A2-43-b",
        "text": "B)\tChống phá về kinh tế."
      },
      {
        "id": "q-A2-43-c",
        "text": "C)\tXóa vai trò lãnh đạo của Đảng với toàn xã hội."
      }
    ],
    "correctOptionId": "q-A2-43-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-44",
    "courseId": "nat-def-1",
    "question": "Địch lợi dụng vấn đề dân tộc, tôn giáo để chống phá cách mạng Việt Nam nhằm các mục tiêu cụ thể nào?",
    "options": [
      {
        "id": "q-A2-44-a",
        "text": "A)\tTrực tiếp phá hoại khối đại đoàn kết toàn dân tộc, chia rẽ dân tộc đa số với dân tộc thiểu số."
      },
      {
        "id": "q-A2-44-b",
        "text": "B)\tTrực tiếp phá hoại trên lĩnh vực khoa học để chia rẽ dân tộc đa số với dân tộc thiểu số."
      },
      {
        "id": "q-A2-44-c",
        "text": "C)\tTrực tiếp phá hoại trên lĩnh vực giáo dục để chia rẽ dân tộc đa số với dân tộc thiểu số."
      }
    ],
    "correctOptionId": "q-A2-44-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-45",
    "courseId": "nat-def-1",
    "question": "Theo từ điển Bách khoa, Ấn độ giáo trên thế giới hiện nay có bao nhiêu triệu tín đồ?",
    "options": [
      {
        "id": "q-A2-45-a",
        "text": "A)\t700 triệu tín đồ."
      },
      {
        "id": "q-A2-45-b",
        "text": "B)\t800 triệu tín đồ."
      },
      {
        "id": "q-A2-45-c",
        "text": "C)\t900 triệu tín đồ."
      }
    ],
    "correctOptionId": "q-A2-45-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-46",
    "courseId": "nat-def-1",
    "question": "Có mấy thủ đoạn lợi dụng vấn đề dân tộc, tôn giáo các thế lực thù địch chống phá cách mạng Việt Nam?",
    "options": [
      {
        "id": "q-A2-46-a",
        "text": "A)\t3"
      },
      {
        "id": "q-A2-46-b",
        "text": "B)\t4"
      },
      {
        "id": "q-A2-46-c",
        "text": "C)\t5"
      }
    ],
    "correctOptionId": "q-A2-46-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-47",
    "courseId": "nat-def-1",
    "question": "Đâu là thủ đoạn địch lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam?",
    "options": [
      {
        "id": "q-A2-47-a",
        "text": "A)\tChúng tìm mọi cách xuyên tạc chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh."
      },
      {
        "id": "q-A2-47-b",
        "text": "B)\tChúng tìm mọi cách phá hoại khối đại đoàn kết trong các dân tộc thiểu số."
      },
      {
        "id": "q-A2-47-c",
        "text": "C)\tChúng tìm mọi cách kích động tư tưởng dân tộc hẹp hòi."
      }
    ],
    "correctOptionId": "q-A2-47-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-48",
    "courseId": "nat-def-1",
    "question": "Đâu là giải pháp quan trọng nhằm nâng cao nội lực, tạo nên sức đề kháng trước âm mưu, thủ đoạn, nham hiểm của kẻ thù?",
    "options": [
      {
        "id": "q-A2-48-a",
        "text": "A)\tTăng cường xây dựng kinh tế, văn hóa, xã hội."
      },
      {
        "id": "q-A2-48-b",
        "text": "B)\tTăng cường tiềm lực khoa học, quốc phòng, an ninh."
      },
      {
        "id": "q-A2-48-c",
        "text": "C)\tTăng cường xây dựng củng cố khối đại đoàn kết toàn dân tộc, giữ vững ổn định chính trị xã hội."
      }
    ],
    "correctOptionId": "q-A2-48-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-49",
    "courseId": "nat-def-1",
    "question": "Có mấy giải pháp đấu tranh phòng, chống địch lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam?",
    "options": [
      {
        "id": "q-A2-49-a",
        "text": "A)\t3"
      },
      {
        "id": "q-A2-49-b",
        "text": "B)\t4"
      },
      {
        "id": "q-A2-49-c",
        "text": "C)\t5"
      }
    ],
    "correctOptionId": "q-A2-49-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-50",
    "courseId": "nat-def-1",
    "question": "Đâu là giải pháp quan trọng có ý nghĩa nền tảng để vô hiệu hóa sự lợi dụng của kẻ thù?",
    "options": [
      {
        "id": "q-A2-50-a",
        "text": "A)\tChăm lo nâng cao đời sống vật chất tinh thần của đồng bào các dân tộc, tôn giáo."
      },
      {
        "id": "q-A2-50-b",
        "text": "B)\tChăm lo xây dựng văn hóa đậm đà bản sắc dân tộc."
      },
      {
        "id": "q-A2-50-c",
        "text": "C)\tChăm lo thực hiện tiến bộ và công bằng xã hội."
      }
    ],
    "correctOptionId": "q-A2-50-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-51",
    "courseId": "nat-def-1",
    "question": "Đâu là phương châm đổi mới công tác dân vận vùng dân tộc, tôn giáo?",
    "options": [
      {
        "id": "q-A2-51-a",
        "text": "A)\tChân thành, chủ động, kiên trì, vững chắc."
      },
      {
        "id": "q-A2-51-b",
        "text": "B)\tChân thành, chủ động, thận trọng, kiên trì, vững chắc."
      },
      {
        "id": "q-A2-51-c",
        "text": "C)\tChân thành, tích cực, thận trọng, kiên trì, vững chắc."
      }
    ],
    "correctOptionId": "q-A2-51-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-52",
    "courseId": "nat-def-1",
    "question": "Để vô hiệu hóa sự lợi dụng vấn đề dân tộc, tôn giáo ở Việt Nam của các thế lực thù địch thì giải pháp chung cơ bản nhất là gì?",
    "options": [
      {
        "id": "q-A2-52-a",
        "text": "A)\tThực hiện tốt chính sách phát triển kinh tế - xã hội."
      },
      {
        "id": "q-A2-52-b",
        "text": "B)\tThực hiện tốt chính sách dân số và kế hoạch hóa gia đình."
      },
      {
        "id": "q-A2-52-c",
        "text": "C)\tThực hiện tốt chính sách phát triển văn hóa - xã hội."
      }
    ],
    "correctOptionId": "q-A2-52-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-53",
    "courseId": "nat-def-1",
    "question": "Hiện nay, dân tộc Kinh ở nước ta chiếm bao nhiêu tổng dân số của cả nước?",
    "options": [
      {
        "id": "q-A2-53-a",
        "text": "A)\t86,2%"
      },
      {
        "id": "q-A2-53-b",
        "text": "B)\t87%"
      },
      {
        "id": "q-A2-53-c",
        "text": "C)\t88%"
      }
    ],
    "correctOptionId": "q-A2-53-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-54",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là thủ đoạn địch lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam là gì?",
    "options": [
      {
        "id": "q-A2-54-a",
        "text": "A)\tXuyên tạc chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh."
      },
      {
        "id": "q-A2-54-b",
        "text": "B)\tLợi dụng vấn đề dân tộc, tôn giáo để kích động tư tưởng dân tộc hẹp hòi."
      },
      {
        "id": "q-A2-54-c",
        "text": "C)\tGây khó khăn trong hoạt động đối ngoại."
      }
    ],
    "correctOptionId": "q-A2-54-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-55",
    "courseId": "nat-def-1",
    "question": "Nội dung nào dưới đây thể hiện đúng tính chất của tôn giáo?",
    "options": [
      {
        "id": "q-A2-55-a",
        "text": "A)\tTính chất lịch sử."
      },
      {
        "id": "q-A2-55-b",
        "text": "B)\tTính chất địa lý."
      },
      {
        "id": "q-A2-55-c",
        "text": "C)\tTính chất xã hội."
      }
    ],
    "correctOptionId": "q-A2-55-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-56",
    "courseId": "nat-def-1",
    "question": "Đâu là giải pháp đầu tiên rất quan trọng đấu tranh phòng, chống sự lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam?",
    "options": [
      {
        "id": "q-A2-56-a",
        "text": "A)\tRa sức tuyên truyền mặt trận đoàn kết dân tộc."
      },
      {
        "id": "q-A2-56-b",
        "text": "B)\tRa sức tuyên truyền, quán triệt quan điểm chính sách dân tộc, tôn giáo của Đảng, Nhà nước."
      },
      {
        "id": "q-A2-56-c",
        "text": "C)\tRa sức tuyên truyền chính sách dân số kế hoạch hóa gia đình ."
      }
    ],
    "correctOptionId": "q-A2-56-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-57",
    "courseId": "nat-def-1",
    "question": "Giải pháp đấu tranh phòng chống địch lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam?",
    "options": [
      {
        "id": "q-A2-57-a",
        "text": "A)\tTuyên truyền, quán triệt quan điểm, chính sách dân tộc, tôn giáo của Đảng, Nhà nước."
      },
      {
        "id": "q-A2-57-b",
        "text": "B)\tTuyên truyền ngày Lễ Phật đản cho các chức sắc tôn giáo."
      },
      {
        "id": "q-A2-57-c",
        "text": "C)\tTuyên truyền ngày Lễ Nôen cho các chức sắc tôn giáo."
      }
    ],
    "correctOptionId": "q-A2-57-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-58",
    "courseId": "nat-def-1",
    "question": "Tăng cường xây dựng củng cố khối đại đoàn kết toàn dân tộc là giải pháp có vị trí như thế nào?",
    "options": [
      {
        "id": "q-A2-58-a",
        "text": "A)\tÍt quan trọng."
      },
      {
        "id": "q-A2-58-b",
        "text": "B)\tQuan trọng."
      },
      {
        "id": "q-A2-58-c",
        "text": "C)\tKhông quan trọng."
      }
    ],
    "correctOptionId": "q-A2-58-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-59",
    "courseId": "nat-def-1",
    "question": "Các dân tộc thiểu số ở Việt Nam có trình độ phát triển kinh tế - xã hội như thế nào?",
    "options": [
      {
        "id": "q-A2-59-a",
        "text": "A)\tCó trình độ phát triển kinh tế tăng trưởng năng động."
      },
      {
        "id": "q-A2-59-b",
        "text": "B)\tCó trình độ phát phát triển kinh tế hội nhập các khu vực quốc tế."
      },
      {
        "id": "q-A2-59-c",
        "text": "C)\tCó trình độ phát triển không đều nhau."
      }
    ],
    "correctOptionId": "q-A2-59-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-60",
    "courseId": "nat-def-1",
    "question": "Vấn đề dân tộc và đoàn kết các dân tộc trong Văn kiện Đại hội XIII của Đảng có vị trí chiến lược như thế nào?",
    "options": [
      {
        "id": "q-A2-60-a",
        "text": "A)\tCó vị trí chiến lược lâu dài trong sự nghiệp cách mạng nước ta."
      },
      {
        "id": "q-A2-60-b",
        "text": "B)\tCó vị trí chiến lược đột phá."
      },
      {
        "id": "q-A2-60-c",
        "text": "C)\tTất cả phương án trên đều đúng."
      }
    ],
    "correctOptionId": "q-A2-60-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-61",
    "courseId": "nat-def-1",
    "question": "Những nội dung nào sau đây không đúng trong Văn kiện Đại hội XIII về quan điểm, chính sách dân tộc của Đảng, Nhà nước hiện nay?",
    "options": [
      {
        "id": "q-A2-61-a",
        "text": "A)\tCác dân tộc trong đại gia đình các dân tộc Việt Nam bình đẳng, đoàn kết, tôn trọng, giúp đỡ lẫn nhau cùng tiến bộ."
      },
      {
        "id": "q-A2-61-b",
        "text": "B)\tXây dựng và bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa."
      },
      {
        "id": "q-A2-61-c",
        "text": "C)\tChống biểu hiện cực đoan dân tộc."
      }
    ],
    "correctOptionId": "q-A2-61-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-62",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung không đúng trong Văn kiện Đại hội XIII về quan điểm, chính sách dân tộc của Đảng, Nhà nước hiện nay?",
    "options": [
      {
        "id": "q-A2-62-a",
        "text": "A)\tPhát triển kinh tế, chăm lo đời sống vật chất, tinh thần."
      },
      {
        "id": "q-A2-62-b",
        "text": "B)\tXóa đói giảm nghèo, nâng cao trình độ dân trí."
      },
      {
        "id": "q-A2-62-c",
        "text": "C)\tTăng cường xây dựng hoạt động đối ngoại."
      }
    ],
    "correctOptionId": "q-A2-62-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-63",
    "courseId": "nat-def-1",
    "question": "Trong Văn kiện Đại hội XIII của Đảng chỉ rõ: Thực hiện chính sách ưu tiên là người dân tộc thiểu số như thế nào?",
    "options": [
      {
        "id": "q-A2-63-a",
        "text": "A)\tThực hiện chính sách ưu tiên trong đào tạo."
      },
      {
        "id": "q-A2-63-b",
        "text": "B)\tThực hiện chính sách ưu tiên trong xây dựng nông thôn mới."
      },
      {
        "id": "q-A2-63-c",
        "text": "C)\tThực hiện chính sách ưu tiên trong đào tạo, bồi dưỡng cán bộ trí thức là người dân tộc thiểu số."
      }
    ],
    "correctOptionId": "q-A2-63-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-64",
    "courseId": "nat-def-1",
    "question": "Trong các giai đoạn cách mạng, chính sách dân tộc của Đảng, Nhà nước ta luôn có quan điểm nhất quán là gì?",
    "options": [
      {
        "id": "q-A2-64-a",
        "text": "A)\t“Thực hiện chính sách bình đẳng đoàn kết...... của cộng đồng các dân tộc Việt Nam”."
      },
      {
        "id": "q-A2-64-b",
        "text": "B)\tThực hiện tôn trọng phong tục, tập quán, “Uống nước, nhớ nguồn”."
      },
      {
        "id": "q-A2-64-c",
        "text": "C)\tCác phương án trên đều đúng."
      }
    ],
    "correctOptionId": "q-A2-64-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-65",
    "courseId": "nat-def-1",
    "question": "Trong công tác dân tộc, tôn giáo Đảng, Nhà nước ta cần tập trung chống những nội dung gì?",
    "options": [
      {
        "id": "q-A2-65-a",
        "text": "A)\tChống nhận thức lệch lạc về vấn đề dân tộc."
      },
      {
        "id": "q-A2-65-b",
        "text": "B)\tChống tư tưởng dân tộc lớn , dân tộc hẹp hòi, chống kỳ thị chia rẽ dân tộc."
      },
      {
        "id": "q-A2-65-c",
        "text": "C)\tChống xuống cấp về phẩm chất đạo đức của một bộ phận người dân tộc thiểu số."
      }
    ],
    "correctOptionId": "q-A2-65-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-66",
    "courseId": "nat-def-1",
    "question": "Khi xuất hiện “điểm nóng” ở vùng đồng bào dân tộc, vùng tôn giáo Đảng, Nhà nước, cấp ủy, chính quyền địa phương phải giải quyết tốt vấn đề gì?",
    "options": [
      {
        "id": "q-A2-66-a",
        "text": "A)\tCần vận động nhân dân khu vực điểm nóng không hoang mang, dao động."
      },
      {
        "id": "q-A2-66-b",
        "text": "B)\tCần tìm rõ nguyên nhân biện pháp giải quyết kịp thời, không để lan rộng, không để kẻ thù lấy cớ can thiệp."
      },
      {
        "id": "q-A2-66-c",
        "text": "C)\tCần chủ động, kịp thời phát hiện ,dập tắt mọi âm mưu hành động lợi dụng vấn đề dân tộc, tôn giáo kích động lôi kéo đồng bào gây bạo loạn."
      }
    ],
    "correctOptionId": "q-A2-66-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-67",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là biện pháp giải quyết các điểm nóng về vấn đề dân tộc, tôn giáo ở Việt Nam?",
    "options": [
      {
        "id": "q-A2-67-a",
        "text": "A)\tThực hiện bình đẳng, đoàn kết tôn trọng giúp đỡ lẫn nhau."
      },
      {
        "id": "q-A2-67-b",
        "text": "B)\tThực hiện xử lý nghiêm minh theo pháp luật những kẻ cầm đầu ngoan cố chống phá cách mạng."
      },
      {
        "id": "q-A2-67-c",
        "text": "C)\tThực hiện kiên trì thuyết phục những người nhẹ dạ, cả tin nghe theo kẻ xấu quay về cộng đồng."
      }
    ],
    "correctOptionId": "q-A2-67-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-68",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là thủ đoạn lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam của các thế lực thù địch?",
    "options": [
      {
        "id": "q-A2-68-a",
        "text": "A)\t3"
      },
      {
        "id": "q-A2-68-b",
        "text": "B)\t4"
      },
      {
        "id": "q-A2-68-c",
        "text": "C)\t5"
      }
    ],
    "correctOptionId": "q-A2-68-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-69",
    "courseId": "nat-def-1",
    "question": "Quan điểm, chính sách tôn giáo của Đảng, Nhà nước ta hiện nay là gì?",
    "options": [
      {
        "id": "q-A2-69-a",
        "text": "A)\tTrung thành với chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh về vấn đề tôn giáo và giải quyết vấn đề tôn giáo."
      },
      {
        "id": "q-A2-69-b",
        "text": "B)\tTrung thành trong giải quyết tôn giáo của các tôn giáo."
      },
      {
        "id": "q-A2-69-c",
        "text": "C)\tTrung thành trong giải quyết vấn đề dân tộc của các dân tộc."
      }
    ],
    "correctOptionId": "q-A2-69-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-70",
    "courseId": "nat-def-1",
    "question": "Khi tiến hành công tác tuyên truyền vận động đồng bào dân tộc thiểu số, đồng bào tôn giáo cần tập trung vào nội dung nào?",
    "options": [
      {
        "id": "q-A2-70-a",
        "text": "A)\tPhổ biến những nội dung liên quan đến vấn đề dân tộc."
      },
      {
        "id": "q-A2-70-b",
        "text": "B)\tPhổ biến các quan điểm, chính sách dân tộc, tôn giáo của Đảng, Nhà nước những thông tin mới về dân tộc, tôn giáo."
      },
      {
        "id": "q-A2-70-c",
        "text": "C)\tPhổ biến những vấn đề liên quan đến tôn giáo."
      }
    ],
    "correctOptionId": "q-A2-70-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-71",
    "courseId": "nat-def-1",
    "question": "Đâu là giải pháp rất quan trọng trong đấu tranh phòng, chống sự lợi dụng vấn đề dân tộc, tôn giáo của các thế lực thù địch chống phá cách mạng Việt Nam?",
    "options": [
      {
        "id": "q-A2-71-a",
        "text": "A)\tTăng cường củng cố khối đại đoàn kết toàn dân tộc."
      },
      {
        "id": "q-A2-71-b",
        "text": "B)\tRa sức tuyên truyền, quán triệt quan điểm, chính sách dân tộc, tôn giáo của Đảng, Nhà nước."
      },
      {
        "id": "q-A2-71-c",
        "text": "C)\tChăm lo nâng cao đời sống vật chất, tinh thần của đồng bào các dân tộc, tôn giáo."
      }
    ],
    "correctOptionId": "q-A2-71-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-72",
    "courseId": "nat-def-1",
    "question": "Đâu không là giải pháp trong đấu tranh phòng, chống sự lợi dụng vấn đề dân tộc, tôn giáo của các thế lực thù địch chống phá cách mạng Việt Nam?",
    "options": [
      {
        "id": "q-A2-72-a",
        "text": "A)\tPhát huy bản sắc văn hóa của các dân tộc, tôn giáo ở khu vực Tây Bắc."
      },
      {
        "id": "q-A2-72-b",
        "text": "B)\tRa sức tuyên truyền, quán triệt quan điểm, chính sách dân tộc, tôn giáo của Đảng, Nhà nước."
      },
      {
        "id": "q-A2-72-c",
        "text": "C)\tChăm lo nâng cao đời sống vật chất, tinh thần của đồng bào các dân tộc, tôn giáo."
      }
    ],
    "correctOptionId": "q-A2-72-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-73",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung tuyên truyền, giáo dục trong giải pháp đấu tranh phòng, chống sự lợi dụng vấn đề dân tộc, tôn giáo của các thế lực thù địch chống phá cách mạng Việt Nam?",
    "options": [
      {
        "id": "q-A2-73-a",
        "text": "A)\tNội dung tuyên truyền giáo dục phải cụ thể, phong phú, linh hoạt."
      },
      {
        "id": "q-A2-73-b",
        "text": "B)\tNội dung tuyên truyền, giáo dục phải mang tính toàn diện, tổng hợp."
      },
      {
        "id": "q-A2-73-c",
        "text": "C)\tNội dung tuyên truyền phải mang tính cấp bách, thiết thực, kịp thời."
      }
    ],
    "correctOptionId": "q-A2-73-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-74",
    "courseId": "nat-def-1",
    "question": "Hiện nay, Đảng và Nhà nước ta cần tập trung phổ biến sâu rộng cho đồng bào các dân tộc, tôn giáo những nội dung gì?",
    "options": [
      {
        "id": "q-A2-74-a",
        "text": "A)\tPhổ biến sâu rộng các chủ trương chính sách phát triển kinh tế - xã hội."
      },
      {
        "id": "q-A2-74-b",
        "text": "B)\tPhổ biến sâu rộng chính sách đối ngoại."
      },
      {
        "id": "q-A2-74-c",
        "text": "C)\tPhổ biến sâu rộng chính sách giáo dục - đào tạo."
      }
    ],
    "correctOptionId": "q-A2-74-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-75",
    "courseId": "nat-def-1",
    "question": "Đâu là phương châm đổi mới công tác dân vận vùng dân tộc, tôn giáo?",
    "options": [
      {
        "id": "q-A2-75-a",
        "text": "A)\tChân thành, tích cực, thận trọng, kiên trì, vững chắc, hiệu quả."
      },
      {
        "id": "q-A2-75-b",
        "text": "B)\tChân thành, tích cực, thận trọng, kiên trì, vững chắc."
      },
      {
        "id": "q-A2-75-c",
        "text": "C)\tChân thành, tích cực, thận trọng, kiên trì, hiệu quả."
      }
    ],
    "correctOptionId": "q-A2-75-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-76",
    "courseId": "nat-def-1",
    "question": "Hiện nay, Đảng và nhà nước ta cần tập trung vào giải pháp chăm lo nâng cao đời sống vật chất, tinh thần của đồng bào các dân tộc, tôn giáo. Là giải pháp như thế nào?",
    "options": [
      {
        "id": "q-A2-76-a",
        "text": "A)\tRất quan trọng."
      },
      {
        "id": "q-A2-76-b",
        "text": "B)\tÍt quan trọng."
      },
      {
        "id": "q-A2-76-c",
        "text": "C)\tQuan trọng."
      }
    ],
    "correctOptionId": "q-A2-76-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-77",
    "courseId": "nat-def-1",
    "question": "Quan điểm, chính sách tôn giáo của Đảng, Nhà nước ta xác định nội dung cốt lõi của công tác tôn giáo là gì?",
    "options": [
      {
        "id": "q-A2-77-a",
        "text": "A)\tLà công tác vận động quần chúng sống “tốt đời, đẹp đạo”."
      },
      {
        "id": "q-A2-77-b",
        "text": "B)\tLà công tác tác của tổ chức chính quyền địa phương “tốt đời, đẹp đạo”."
      },
      {
        "id": "q-A2-77-c",
        "text": "C)\tLà công tác của đồng bào, dân tộc theo tôn giáo “tốt đời, đẹp đạo”."
      }
    ],
    "correctOptionId": "q-A2-77-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-78",
    "courseId": "nat-def-1",
    "question": "Hiện nay, Đảng và Nhà nước ta cần tập trung vào giải pháp tăng cường củng cố khối đại đoàn kết toàn dân tộc, giữ vững ổn định chính trị, xã hội. Là giải pháp như thế nào?",
    "options": [
      {
        "id": "q-A2-78-a",
        "text": "A)\tRất quan trọng."
      },
      {
        "id": "q-A2-78-b",
        "text": "B)\tQuan trọng."
      },
      {
        "id": "q-A2-78-c",
        "text": "C)\tÍt quan trọng."
      }
    ],
    "correctOptionId": "q-A2-78-b",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-79",
    "courseId": "nat-def-1",
    "question": "Các thế lực thù địch vẫn luôn lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam là gì?",
    "options": [
      {
        "id": "q-A2-79-a",
        "text": "A)\tNhân quyền, dân chủ, tự do tôn giáo."
      },
      {
        "id": "q-A2-79-b",
        "text": "B)\tHợp tác trên lĩnh vực văn hóa."
      },
      {
        "id": "q-A2-79-c",
        "text": "C)\tHợp tác trên lĩnh vực ngoại giao."
      }
    ],
    "correctOptionId": "q-A2-79-a",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A2-80",
    "courseId": "nat-def-1",
    "question": "Các dân tộc ở Việt Nam hiện nay có mấy đặc trưng?",
    "options": [
      {
        "id": "q-A2-80-a",
        "text": "A)\t2"
      },
      {
        "id": "q-A2-80-b",
        "text": "B)\t3"
      },
      {
        "id": "q-A2-80-c",
        "text": "C)\t4"
      }
    ],
    "correctOptionId": "q-A2-80-c",
    "topicId": "A2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-1",
    "courseId": "nat-def-1",
    "question": "Danh dự là gì?",
    "options": [
      {
        "id": "q-A5-1-a",
        "text": "A)\tSự coi trọng, đánh giá cao của tập thể và xã hội đối với một người dựa trên các giá trị tinh thần, đạo đức của người đó."
      },
      {
        "id": "q-A5-1-b",
        "text": "B)\tSự coi trọng của xã hội về con người và tổ chức nào đó."
      },
      {
        "id": "q-A5-1-c",
        "text": "C)\tSự coi trọng của xã hội về con người."
      }
    ],
    "correctOptionId": "q-A5-1-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-2",
    "courseId": "nat-def-1",
    "question": "Nhân phẩm là gì?",
    "options": [
      {
        "id": "q-A5-2-a",
        "text": "A)\tGiá trị tinh thần của một cá nhân với tính cách là một con người."
      },
      {
        "id": "q-A5-2-b",
        "text": "B)\tNhững phẩm chất mà mỗi con người có được, là giá trị làm người của mỗi người."
      },
      {
        "id": "q-A5-2-c",
        "text": "C)\tPhẩm chất sẽ làm nên giá trị của cá nhân."
      }
    ],
    "correctOptionId": "q-A5-2-b",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-3",
    "courseId": "nat-def-1",
    "question": "Danh dự và nhân phẩm có mối quan hệ như thế nào?",
    "options": [
      {
        "id": "q-A5-3-a",
        "text": "A)\tChặt chẽ với nhau."
      },
      {
        "id": "q-A5-3-b",
        "text": "B)\tQuyết định lẫn nhau."
      },
      {
        "id": "q-A5-3-c",
        "text": "C)\tPhụ thuộc với nhau."
      }
    ],
    "correctOptionId": "q-A5-3-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-4",
    "courseId": "nat-def-1",
    "question": "Danh dự của một con người được hình thành như thế nào?",
    "options": [
      {
        "id": "q-A5-4-a",
        "text": "A)\tQuá trình phát triển và hoàn thiện của mỗi con người."
      },
      {
        "id": "q-A5-4-b",
        "text": "B)\tQuá trình sinh trưởng, phát triển và hoàn thiện của mỗi con người."
      },
      {
        "id": "q-A5-4-c",
        "text": "C)\tQuá trình sinh trưởng, hoàn thiện của mỗi con người."
      }
    ],
    "correctOptionId": "q-A5-4-b",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-5",
    "courseId": "nat-def-1",
    "question": "Nhân phẩm của mỗi cá nhân được đánh giá trên cơ sở nào?",
    "options": [
      {
        "id": "q-A5-5-a",
        "text": "A)\tDựa trên sự tích lũy cá nhân."
      },
      {
        "id": "q-A5-5-b",
        "text": "B)\tDựa trên chuẩn mực chung của xã hội."
      },
      {
        "id": "q-A5-5-c",
        "text": "C)\tDựa trên các giá trị tinh thần, đạo đức của người đó."
      }
    ],
    "correctOptionId": "q-A5-5-c",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-6",
    "courseId": "nat-def-1",
    "question": "Nhân phẩm và danh dự thuộc phạm trù nào sau đây?",
    "options": [
      {
        "id": "q-A5-6-a",
        "text": "A)\tKinh tế."
      },
      {
        "id": "q-A5-6-b",
        "text": "B)\tVăn hóa."
      },
      {
        "id": "q-A5-6-c",
        "text": "C)\tĐạo đức."
      }
    ],
    "correctOptionId": "q-A5-6-c",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-7",
    "courseId": "nat-def-1",
    "question": "Người có danh dự là người như thế nào?",
    "options": [
      {
        "id": "q-A5-7-a",
        "text": "A)\tChỉ biết giữ gìn nhân phẩm của bản thân."
      },
      {
        "id": "q-A5-7-b",
        "text": "B)\tQuan tâm đến gia đình trong lúc khó khăn."
      },
      {
        "id": "q-A5-7-c",
        "text": "C)\tBiết giữ gìn nhân phẩm của bản thân và làm nhân phẩm của mình được xã hội công nhận."
      }
    ],
    "correctOptionId": "q-A5-7-c",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-8",
    "courseId": "nat-def-1",
    "question": "Người đánh mất nhân phẩm là người đánh mất cái gì?",
    "options": [
      {
        "id": "q-A5-8-a",
        "text": "A)\tTiền bạc."
      },
      {
        "id": "q-A5-8-b",
        "text": "B)\tLương tâm."
      },
      {
        "id": "q-A5-8-c",
        "text": "C)\tPhẩm chất và giá trị làm người."
      }
    ],
    "correctOptionId": "q-A5-8-c",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-9",
    "courseId": "nat-def-1",
    "question": "Xâm hại danh dự, nhân phẩm của con người được thể hiệnở hành vinào?",
    "options": [
      {
        "id": "q-A5-9-a",
        "text": "A)\tNguy hiểm cho xã hội trực tiếp xâm phạm đến danh dự, nhân phẩm của con người."
      },
      {
        "id": "q-A5-9-b",
        "text": "B)\tNguy hiểm cho xã hội gián tiếp xâm phạm đến danh dự, nhân phẩm của con người."
      },
      {
        "id": "q-A5-9-c",
        "text": "C)\tCả A và B."
      }
    ],
    "correctOptionId": "q-A5-9-c",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-10",
    "courseId": "nat-def-1",
    "question": "Tội phạm là gì?",
    "options": [
      {
        "id": "q-A5-10-a",
        "text": "A)\tHành vi nguy hiểm cho xã hội được quy định trong Bộ Luật hình sự, do người có năng lực trách nhiệm hình sự thực hiện một cách cố ý hoặc vô ý."
      },
      {
        "id": "q-A5-10-b",
        "text": "B)\tHành vi nguy hiểm cho xã hội được quy định trong Bộ Luật hình sự, do người có năng lực trách nhiệm hình sự thực hiện một cách cố ý."
      },
      {
        "id": "q-A5-10-c",
        "text": "C)\tHành vi nguy hiểm cho xã hội được quy định trong Bộ Luật hình sự, do người có năng lực trách nhiệm hình sự thực hiện một cách cố ý."
      }
    ],
    "correctOptionId": "q-A5-10-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-11",
    "courseId": "nat-def-1",
    "question": "Thế nào là tội xâm phạm nhân phẩm, danh dự của con người?",
    "options": [
      {
        "id": "q-A5-11-a",
        "text": "A)\tHành vi nguy hiểm cho xã hội được quy định trong Bộ Luật hình sự, do người có năng lực trách nhiệm hình sự thực hiện một cách vô ý gây thiệt hại hoặc đe dọa gây thiệt hại cho nhân phẩm, danh dự của con người."
      },
      {
        "id": "q-A5-11-b",
        "text": "B)\tHành vi nguy hiểm cho xã hội được quy định trong Bộ Luật Dân sự, do người có năng lực trách nhiệm hình sự thực hiện một cách cố ý gây thiệt hại hoặc đe dọa gây thiệt hại cho nhân phẩm, danh dự của con người."
      },
      {
        "id": "q-A5-11-c",
        "text": "C)\tHành vi nguy hiểm cho xã hội được quy định trong Bộ Luật hình sự, do người có năng lực trách nhiệm hình sự thực hiện một cách cố ý gây thiệt hại hoặc đe dọa gây thiệt hại cho nhân phẩm, danh dự của con người."
      }
    ],
    "correctOptionId": "q-A5-11-b",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-12",
    "courseId": "nat-def-1",
    "question": "Khách thể của tội phạm là gì?",
    "options": [
      {
        "id": "q-A5-12-a",
        "text": "A)\tNhững quan hệ xã hội được luật hình sự bảo vệ và bị hành vi phạm tội xâm hại."
      },
      {
        "id": "q-A5-12-b",
        "text": "B)\tNhững hành vi có lỗi với xã hội."
      },
      {
        "id": "q-A5-12-c",
        "text": "C)\tNhững quyền con người bị lên án."
      }
    ],
    "correctOptionId": "q-A5-12-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-13",
    "courseId": "nat-def-1",
    "question": "Mặt khách quan của tội phạm là gì?",
    "options": [
      {
        "id": "q-A5-13-a",
        "text": "A)\tMặt bên ngoài của tội phạm."
      },
      {
        "id": "q-A5-13-b",
        "text": "B)\tMặt bên trong của tội phạm."
      },
      {
        "id": "q-A5-13-c",
        "text": "C)\tMặt bên cạnh của tội phạm."
      }
    ],
    "correctOptionId": "q-A5-13-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-14",
    "courseId": "nat-def-1",
    "question": "Chủ thể của tội phạm là gì?",
    "options": [
      {
        "id": "q-A5-14-a",
        "text": "A)\tNgười có năng lực trách nhiệm hình sự, đạt độ tuổi luật định và đã thực hiện hành vi phạm tội."
      },
      {
        "id": "q-A5-14-b",
        "text": "B)\tNgười có năng lực trách nhiệm hình sự thực hiện hành vi phạm tội."
      },
      {
        "id": "q-A5-14-c",
        "text": "C)\tNgười có năng lực trách nhiệm hình sự, đạt độ tuổi luậttheo luật."
      }
    ],
    "correctOptionId": "q-A5-14-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-15",
    "courseId": "nat-def-1",
    "question": "Có mấy dấu hiệu pháp lýcủa tội xâm phạm nhân phẩm, danh dự của con người?",
    "options": [
      {
        "id": "q-A5-15-a",
        "text": "A)\t3"
      },
      {
        "id": "q-A5-15-b",
        "text": "B)\t4"
      },
      {
        "id": "q-A5-15-c",
        "text": "C)\t5"
      }
    ],
    "correctOptionId": "q-A5-15-b",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-16",
    "courseId": "nat-def-1",
    "question": "Tuổi chịu trách nhiệm hình sự được quy định trongBộ Luật hình sự Việt Nam như thế nào?",
    "options": [
      {
        "id": "q-A5-16-a",
        "text": "A)\tĐủ 14 tuổi đến dưới 16 tuổi và đủ 16 tuổi trở lên."
      },
      {
        "id": "q-A5-16-b",
        "text": "B)\tĐủ 15 tuổi và đủ 17 tuổi trở lên."
      },
      {
        "id": "q-A5-16-c",
        "text": "C)\tĐủ 14 tuổi và đủ 15 tuổi trở lên."
      }
    ],
    "correctOptionId": "q-A5-16-b",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-17",
    "courseId": "nat-def-1",
    "question": "Mặt chủ quan của tội phạm là gì?",
    "options": [
      {
        "id": "q-A5-17-a",
        "text": "A)\tDiễn biến tâm lý bên trong của người phạm tội."
      },
      {
        "id": "q-A5-17-b",
        "text": "B)\tDiễn biến tâm lý bên ngoài của người phạm tội."
      },
      {
        "id": "q-A5-17-c",
        "text": "C)\tChủ thể của phạmtội."
      }
    ],
    "correctOptionId": "q-A5-17-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-18",
    "courseId": "nat-def-1",
    "question": "Mặt chủ quan của tội phạm được cấu thành bởi những yếu tố nào?",
    "options": [
      {
        "id": "q-A5-18-a",
        "text": "A)\tLỗi, động cơ và mục đích phạm tội."
      },
      {
        "id": "q-A5-18-b",
        "text": "B)\tLỗi cố ý, mục đích phạm tội."
      },
      {
        "id": "q-A5-18-c",
        "text": "C)\tLỗi vô ý, mục đích phạm tội."
      }
    ],
    "correctOptionId": "q-A5-18-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-19",
    "courseId": "nat-def-1",
    "question": "Lỗi của người phạm tội xâmhại nhân phẩm, danh dự là gì?",
    "options": [
      {
        "id": "q-A5-19-a",
        "text": "A)\tHành vi nguy hiểm cho xã hội, mong muốn thực hiện hành vi đó."
      },
      {
        "id": "q-A5-19-b",
        "text": "B)\tMâu thuẫn cá nhân hoặc các động cơ khác."
      },
      {
        "id": "q-A5-19-c",
        "text": "C)\tHam muốn, nhu cầu thấp hèn."
      }
    ],
    "correctOptionId": "q-A5-19-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-20",
    "courseId": "nat-def-1",
    "question": "Động cơ phạm tội là gì?",
    "options": [
      {
        "id": "q-A5-20-a",
        "text": "A)\tĐộng lực bên trong thúc đẩy người phạm tội."
      },
      {
        "id": "q-A5-20-b",
        "text": "B)\tĐộng lực bên ngoài thúc đẩy người phạm tội."
      },
      {
        "id": "q-A5-20-c",
        "text": "C)\tĐộng lực và mục đích bên trong thúc đẩy người phạm tội."
      }
    ],
    "correctOptionId": "q-A5-20-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-21",
    "courseId": "nat-def-1",
    "question": "Mục đích phạm tội là gì?",
    "options": [
      {
        "id": "q-A5-21-a",
        "text": "A)\tNguyên nhân trong ý thức chủ quan mà người phạm tội đặt ra phải đạt được."
      },
      {
        "id": "q-A5-21-b",
        "text": "B)\tKết quả trong ý thức chủ quan mà người phạm tội đặt ra phải đạt được."
      },
      {
        "id": "q-A5-21-c",
        "text": "C)\tThu lợi bất chính."
      }
    ],
    "correctOptionId": "q-A5-21-b",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-22",
    "courseId": "nat-def-1",
    "question": "Có mấy hành vi thuộc nhóm các tội xâm hại về tình dục?",
    "options": [
      {
        "id": "q-A5-22-a",
        "text": "A)\t01"
      },
      {
        "id": "q-A5-22-b",
        "text": "B)\t02"
      },
      {
        "id": "q-A5-22-c",
        "text": "C)\t03"
      }
    ],
    "correctOptionId": "q-A5-22-c",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-23",
    "courseId": "nat-def-1",
    "question": "Thế nào là hành vi dâm ô?",
    "options": [
      {
        "id": "q-A5-23-a",
        "text": "A)\tHành vi tình dục nhằm mục đích giao cấu."
      },
      {
        "id": "q-A5-23-b",
        "text": "B)\tThực hiện các hành vi quan hệ tình dục."
      },
      {
        "id": "q-A5-23-c",
        "text": "C)\tHành vi tình dục không nhằm mục đích giao cấu và quan hệ tình dục."
      }
    ],
    "correctOptionId": "q-A5-23-c",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-24",
    "courseId": "nat-def-1",
    "question": "Thủ đoạn các tội xâm hại về tình dục là gì?",
    "options": [
      {
        "id": "q-A5-24-a",
        "text": "A)\tDùng vũ lực."
      },
      {
        "id": "q-A5-24-b",
        "text": "B)\tMua chuộc bằng tiền."
      },
      {
        "id": "q-A5-24-c",
        "text": "C)\tTạo ra sự đồng thuận của hai bên."
      }
    ],
    "correctOptionId": "q-A5-24-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-25",
    "courseId": "nat-def-1",
    "question": "Hậu quả của hành vi lây truyền, cố ý lây truyền HIV cho người khác là gì?",
    "options": [
      {
        "id": "q-A5-25-a",
        "text": "A)\tTổn thương đến sức khoẻ của người khác."
      },
      {
        "id": "q-A5-25-b",
        "text": "B)\tTổn thương đến tinh thần của người khác."
      },
      {
        "id": "q-A5-25-c",
        "text": "C)\tTổn thương đến sức khoẻ và ảnh hưởng đến tinh thần của nạn nhân."
      }
    ],
    "correctOptionId": "q-A5-25-c",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-26",
    "courseId": "nat-def-1",
    "question": "Hành vi mua bán người là gì?",
    "options": [
      {
        "id": "q-A5-26-a",
        "text": "A)\tDùng tiền hoặc các phương tiện thanh toán khác như vàng, ngoại tệ... để trao đổi mua bán người."
      },
      {
        "id": "q-A5-26-b",
        "text": "B)\tDùng vũ lực."
      },
      {
        "id": "q-A5-26-c",
        "text": "C)\tLợi dụng sự nhẹ dạ cả tin của người khác."
      }
    ],
    "correctOptionId": "q-A5-26-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-27",
    "courseId": "nat-def-1",
    "question": "Hành vi nào sau đây là tình tiết định tội của hầu hết các tội phạm về tình dục?",
    "options": [
      {
        "id": "q-A5-27-a",
        "text": "A)\tDâm ô."
      },
      {
        "id": "q-A5-27-b",
        "text": "B)\tGiao cấu."
      },
      {
        "id": "q-A5-27-c",
        "text": "C)\tDụ dỗ."
      }
    ],
    "correctOptionId": "q-A5-27-b",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-28",
    "courseId": "nat-def-1",
    "question": "Hành vi sử dụng người dưới 16 tuổi vào mục đích khiêu dâm là gì?",
    "options": [
      {
        "id": "q-A5-28-a",
        "text": "A)\tLời nói và hành động lôi kéo, dụ dỗ, ép buộc trình diễn hoặc trực tiếp chứng kiến việc trình diễn khiêu dâm."
      },
      {
        "id": "q-A5-28-b",
        "text": "B)\tHành động lôi kéo, dụ dỗ, ép buộc trình diễn hoặc trực tiếp chứng kiến việc trình diễn khiêu dâm."
      },
      {
        "id": "q-A5-28-c",
        "text": "C)\tDùng tiền để mua chuộc người khác khiêu dâm."
      }
    ],
    "correctOptionId": "q-A5-28-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-29",
    "courseId": "nat-def-1",
    "question": "Hành vi đánh tráo trẻ em là gì?",
    "options": [
      {
        "id": "q-A5-29-a",
        "text": "A)\tTráo đứa trẻ này với đứa trẻ khác."
      },
      {
        "id": "q-A5-29-b",
        "text": "B)\tThuê đứa trẻ này với đứa trẻ khác."
      },
      {
        "id": "q-A5-29-c",
        "text": "C)\tTrộm đứa trẻ này với đứa trẻ khác."
      }
    ],
    "correctOptionId": "q-A5-29-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-30",
    "courseId": "nat-def-1",
    "question": "Hành vi chiếm đoạt trẻ em là gì?",
    "options": [
      {
        "id": "q-A5-30-a",
        "text": "A)\tTráo đứa trẻ này với đứa trẻ khác."
      },
      {
        "id": "q-A5-30-b",
        "text": "B)\tDùng tiền để mua bán."
      },
      {
        "id": "q-A5-30-c",
        "text": "C)\tTách chuyển trái phép đứa trẻ"
      }
    ],
    "correctOptionId": "q-A5-30-c",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-31",
    "courseId": "nat-def-1",
    "question": "Hành vi mua bán, chiếm đoạt mô hoặc bộ phận cơ thể người là gì?",
    "options": [
      {
        "id": "q-A5-31-a",
        "text": "A)\tLợi dụng chức vụ, quyền hạn, nghề nghiệp để mua bán, chiếm đoạt mô hoặc bộ phận cơ thể người."
      },
      {
        "id": "q-A5-31-b",
        "text": "B)\tNắm bắt nhu cầu ngày càng cao của con người về mô, tạng."
      },
      {
        "id": "q-A5-31-c",
        "text": "C)\tCả B và C."
      }
    ],
    "correctOptionId": "q-A5-31-c",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-32",
    "courseId": "nat-def-1",
    "question": "Hành vi mua bán, chiếm đoạt mô hoặc bộ phận cơ thể người vì mục đích gì?",
    "options": [
      {
        "id": "q-A5-32-a",
        "text": "A)\tKinh tế."
      },
      {
        "id": "q-A5-32-b",
        "text": "B)\tGiáo dục."
      },
      {
        "id": "q-A5-32-c",
        "text": "C)\tY tế."
      }
    ],
    "correctOptionId": "q-A5-32-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-33",
    "courseId": "nat-def-1",
    "question": "Hành vi nào sau đây có tính chất xúc phạm nghiêm trọng đến nhân phẩm, danh dự của người khác?",
    "options": [
      {
        "id": "q-A5-33-a",
        "text": "A)\tChửi bới, nhạo báng."
      },
      {
        "id": "q-A5-33-b",
        "text": "B)\tHỏi thăm."
      },
      {
        "id": "q-A5-33-c",
        "text": "C)\tTrao đổi."
      }
    ],
    "correctOptionId": "q-A5-33-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-34",
    "courseId": "nat-def-1",
    "question": "Hành vi nào sau đây là hành vi vu khống?",
    "options": [
      {
        "id": "q-A5-34-a",
        "text": "A)\tBịa đặt nhằm xúc phạm danh dự hoặc nhằm gây thiệt hại đến quyền, lợi ích hợp pháp của người khác."
      },
      {
        "id": "q-A5-34-b",
        "text": "B)\tGây thiệt hại đến quyền, lợi ích của người khác."
      },
      {
        "id": "q-A5-34-c",
        "text": "C)\tTuyên truyền vận động người khác."
      }
    ],
    "correctOptionId": "q-A5-34-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-35",
    "courseId": "nat-def-1",
    "question": "Hành vi nào sau đây là hành vi vu khống?",
    "options": [
      {
        "id": "q-A5-35-a",
        "text": "A)\tBịa đặt là người khác phạm tội và tố cáo họ trước cơ quan Nhà nước."
      },
      {
        "id": "q-A5-35-b",
        "text": "B)\tKhai thác thông tin đời tư."
      },
      {
        "id": "q-A5-35-c",
        "text": "C)\tTố cáo họ trước cơ quan Nhà nước."
      }
    ],
    "correctOptionId": "q-A5-35-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-36",
    "courseId": "nat-def-1",
    "question": "Có mấy tội danh thuộc nhómtội phạm về tình dục?",
    "options": [
      {
        "id": "q-A5-36-a",
        "text": "A)\t3"
      },
      {
        "id": "q-A5-36-b",
        "text": "B)\t5"
      },
      {
        "id": "q-A5-36-c",
        "text": "C)\t7"
      }
    ],
    "correctOptionId": "q-A5-36-c",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-37",
    "courseId": "nat-def-1",
    "question": "Tội hiếp dâm được quy định trong luật, Bộ luật nào sau đây?",
    "options": [
      {
        "id": "q-A5-37-a",
        "text": "A)\tBộ Luật Hình sự."
      },
      {
        "id": "q-A5-37-b",
        "text": "B)\tBộ Luật Dân sự."
      },
      {
        "id": "q-A5-37-c",
        "text": "C)\tLuật Bình đẳng giới."
      }
    ],
    "correctOptionId": "q-A5-37-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-38",
    "courseId": "nat-def-1",
    "question": "Tội danh nào sau đây thuộc tội phạm về tình dục?",
    "options": [
      {
        "id": "q-A5-38-a",
        "text": "A)\tDâm ô đối với người dưới 16 tuổi."
      },
      {
        "id": "q-A5-38-b",
        "text": "B)\tLàm nhục."
      },
      {
        "id": "q-A5-38-c",
        "text": "C)\tVu khống."
      }
    ],
    "correctOptionId": "q-A5-38-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-39",
    "courseId": "nat-def-1",
    "question": "Hành vi dâm ô có đặc điểm gì?",
    "options": [
      {
        "id": "q-A5-39-a",
        "text": "A)\tThỏa mãn hoặc khêu gợi, kích thích nhu cầu tình dục."
      },
      {
        "id": "q-A5-39-b",
        "text": "B)\tGiao cấu."
      },
      {
        "id": "q-A5-39-c",
        "text": "C)\tBạo lực, ép buộc."
      }
    ],
    "correctOptionId": "q-A5-39-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-40",
    "courseId": "nat-def-1",
    "question": "Thủ đoạn dùng vũ lực phạm tội tình dục là gì?",
    "options": [
      {
        "id": "q-A5-40-a",
        "text": "A)\tDùng sức mạnh vật chất đè bẹp sự kháng cự của nạn nhân."
      },
      {
        "id": "q-A5-40-b",
        "text": "B)\tThuê người khác đe dọa nạn nhân."
      },
      {
        "id": "q-A5-40-c",
        "text": "C)\tLợi dụng chỗ vắng vẻ cưỡng bức nạn nhân."
      }
    ],
    "correctOptionId": "q-A5-40-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-41",
    "courseId": "nat-def-1",
    "question": "Thủ đoạn đe dọa dùng vũ lực phạm tội tình dục là gì?",
    "options": [
      {
        "id": "q-A5-41-a",
        "text": "A)\tLàm ý chí của người phụ nữ bị tê liệt, buộc họ phải chịu sự giao cấu."
      },
      {
        "id": "q-A5-41-b",
        "text": "B)\tLợi dụng người phụ nữ đang bị say rượu."
      },
      {
        "id": "q-A5-41-c",
        "text": "C)\tLợi dụng người không có năng lực hành vi."
      }
    ],
    "correctOptionId": "q-A5-41-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-42",
    "courseId": "nat-def-1",
    "question": "Có mấy tội danh thuộc tội phạm khác xâm phạm nhân phẩm, danh dự của con người?",
    "options": [
      {
        "id": "q-A5-42-a",
        "text": "A)\t5"
      },
      {
        "id": "q-A5-42-b",
        "text": "B)\t7"
      },
      {
        "id": "q-A5-42-c",
        "text": "C)\t9"
      }
    ],
    "correctOptionId": "q-A5-42-b",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-43",
    "courseId": "nat-def-1",
    "question": "Nạn nhân của những hành vi phạm tội lây nhiễm HIV lo sợ điều gì?",
    "options": [
      {
        "id": "q-A5-43-a",
        "text": "A)\tNgười khác kỳ thị."
      },
      {
        "id": "q-A5-43-b",
        "text": "B)\tCộng đồng phát hiện."
      },
      {
        "id": "q-A5-43-c",
        "text": "C)\tTất cả các phương án trên."
      }
    ],
    "correctOptionId": "q-A5-43-c",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-44",
    "courseId": "nat-def-1",
    "question": "Nạn nhân của các hành vi phạm tội lây nhiễm HIV thường bị quy chụp như thế nào?",
    "options": [
      {
        "id": "q-A5-44-a",
        "text": "A)\tVi phạm các tệ nạn xã hội."
      },
      {
        "id": "q-A5-44-b",
        "text": "B)\tPhơi nhiễm do sơ ý."
      },
      {
        "id": "q-A5-44-c",
        "text": "C)\tPhơi nhiễm do đối tượng chống trả."
      }
    ],
    "correctOptionId": "q-A5-44-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-45",
    "courseId": "nat-def-1",
    "question": "Hành vi nào sau đây là hành vi mua bán người?",
    "options": [
      {
        "id": "q-A5-45-a",
        "text": "A)\tBiết mình đang là đối tượng bị mua bán."
      },
      {
        "id": "q-A5-45-b",
        "text": "B)\tKhông biết mình đang là đối tượng bị mua bán."
      },
      {
        "id": "q-A5-45-c",
        "text": "C)\tMua bán, chiếm đoạt mô hoặc bộ phận cơ thể người."
      }
    ],
    "correctOptionId": "q-A5-45-c",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-46",
    "courseId": "nat-def-1",
    "question": "Cố ý lây truyền HIV cho người khácgây ra ảnh hưởng tiêu cực gì?",
    "options": [
      {
        "id": "q-A5-46-a",
        "text": "A)\tTổn thương đến sức khoẻ, tinh thần của nạn nhân."
      },
      {
        "id": "q-A5-46-b",
        "text": "B)\tMất khả năng làm cha."
      },
      {
        "id": "q-A5-46-c",
        "text": "C)\tTạo nên sự bất bình đẳng."
      }
    ],
    "correctOptionId": "q-A5-46-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-47",
    "courseId": "nat-def-1",
    "question": "Người đưa tin không đúng sự thật về người khác gây hậu quả nghiêm trọng là người có hành vi gì?",
    "options": [
      {
        "id": "q-A5-47-a",
        "text": "A)\tĐánh tráo."
      },
      {
        "id": "q-A5-47-b",
        "text": "B)\tVu khống."
      },
      {
        "id": "q-A5-47-c",
        "text": "C)\tChiếm đoạt."
      }
    ],
    "correctOptionId": "q-A5-47-b",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-48",
    "courseId": "nat-def-1",
    "question": "Người luôn chửi bới, nhạo báng về người khác là người có hành vi gì?",
    "options": [
      {
        "id": "q-A5-48-a",
        "text": "A)\tXúc phạm người khác."
      },
      {
        "id": "q-A5-48-b",
        "text": "B)\tTrêu ghẹo người khác."
      },
      {
        "id": "q-A5-48-c",
        "text": "C)\tLôi kéo tham gia tệ nạn xã hội."
      }
    ],
    "correctOptionId": "q-A5-48-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-49",
    "courseId": "nat-def-1",
    "question": "Quy định các tội xâm phạm danh dự, nhân phẩm của con người trong pháp luật hình sự có ý nghĩa gì?",
    "options": [
      {
        "id": "q-A5-49-a",
        "text": "A)\tTuyên truyền, phổ biến."
      },
      {
        "id": "q-A5-49-b",
        "text": "B)\tPhòng ngừa và đấu tranh."
      },
      {
        "id": "q-A5-49-c",
        "text": "C)\tTất cả phương án trên."
      }
    ],
    "correctOptionId": "q-A5-49-c",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-50",
    "courseId": "nat-def-1",
    "question": "Mục tiêu phòng chống các tội xâm phạm danh dự, nhân phẩm của con người là gì?",
    "options": [
      {
        "id": "q-A5-50-a",
        "text": "A)\tTạo ra môi trường lành mạnh, phục vụ có hiệu quả nhiệm vụ phát triển kinh tế."
      },
      {
        "id": "q-A5-50-b",
        "text": "B)\tChống chiến tranh văn hóa."
      },
      {
        "id": "q-A5-50-c",
        "text": "C)\tChống chiến tranh thông tin."
      }
    ],
    "correctOptionId": "q-A5-50-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-51",
    "courseId": "nat-def-1",
    "question": "Mục tiêu phòng chống các tội xâm phạm danh dự, nhân phẩm của con người là gì?",
    "options": [
      {
        "id": "q-A5-51-a",
        "text": "A)\tBảo vệ cuộc sống hạnh phúc và bình yên của nhân dân."
      },
      {
        "id": "q-A5-51-b",
        "text": "B)\tTố cáo hành vi sai trái trước cơ quan Nhà nước."
      },
      {
        "id": "q-A5-51-c",
        "text": "C)\tNgăn chặn hành vixúc phạm danh dự hoặc nhằm gây thiệt hại đến quyền, lợi ích hợp pháp của người khác."
      }
    ],
    "correctOptionId": "q-A5-51-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-52",
    "courseId": "nat-def-1",
    "question": "Mục tiêu phòng chống các tội xâm phạm danh dự, nhân phẩm của con người là gì?",
    "options": [
      {
        "id": "q-A5-52-a",
        "text": "A)\tThực hiện có hiệu quả công tác tiếp nhận, bảo vệ và hỗ trợ nạn nhân bị mua bán trở về."
      },
      {
        "id": "q-A5-52-b",
        "text": "B)\tPhát huy vai trò của tổ chức quần chúng."
      },
      {
        "id": "q-A5-52-c",
        "text": "C)\tPhát huy vai trò của nhân dân."
      }
    ],
    "correctOptionId": "q-A5-52-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-53",
    "courseId": "nat-def-1",
    "question": "Mục tiêu phòng chống các tội xâm phạm danh dự, nhân phẩm của con người là gì?",
    "options": [
      {
        "id": "q-A5-53-a",
        "text": "A)\tKiềm chếcác loại tội phạm."
      },
      {
        "id": "q-A5-53-b",
        "text": "B)\tBạo lực học đường."
      },
      {
        "id": "q-A5-53-c",
        "text": "C)\tBạo lực gia đình."
      }
    ],
    "correctOptionId": "q-A5-53-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-54",
    "courseId": "nat-def-1",
    "question": "Mục tiêu phòng chống các tội xâm phạm danh dự, nhân phẩm của con người là gì?",
    "options": [
      {
        "id": "q-A5-54-a",
        "text": "A)\tLàm giảmcác loại tội phạm."
      },
      {
        "id": "q-A5-54-b",
        "text": "B)\tPhòng ngừa."
      },
      {
        "id": "q-A5-54-c",
        "text": "C)\tNgăn chặn."
      }
    ],
    "correctOptionId": "q-A5-54-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-55",
    "courseId": "nat-def-1",
    "question": "Quan điểm phòng chống các tội xâm phạm danh dự, nhân phẩm của con người là gì?",
    "options": [
      {
        "id": "q-A5-55-a",
        "text": "A)\tTrọng yếu, cấp bách, thường xuyên, liên tục và lâu dài."
      },
      {
        "id": "q-A5-55-b",
        "text": "B)\tQuan trọng,thường xuyên, liên tục và lâu dài."
      },
      {
        "id": "q-A5-55-c",
        "text": "C)\tRất quan trọng,thường xuyên, liên tục và lâu dài."
      }
    ],
    "correctOptionId": "q-A5-55-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-56",
    "courseId": "nat-def-1",
    "question": "Quan điểm phòng chống các tội xâm phạm danh dự, nhân phẩm của con người là gì?",
    "options": [
      {
        "id": "q-A5-56-a",
        "text": "A)\tNhiệm vụ của toàn Đảng, toàn dân và toàn quân."
      },
      {
        "id": "q-A5-56-b",
        "text": "B)\tNhiệm vụ của Công an, Quân đội."
      },
      {
        "id": "q-A5-56-c",
        "text": "C)\tNhiệm vụ của cả hệ thống chính trị."
      }
    ],
    "correctOptionId": "q-A5-56-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-57",
    "courseId": "nat-def-1",
    "question": "Quan điểm phòng chống các tội xâm phạm danh dự, nhân phẩm của con người là gì?",
    "options": [
      {
        "id": "q-A5-57-a",
        "text": "A)\tChủ động phòng ngừa, tích cực đấu tranh ngăn chặn tội phạm, trong đó lấy phòng ngừa là chính."
      },
      {
        "id": "q-A5-57-b",
        "text": "B)\tChủ động phòng ngừa, tích cực đấu tranh ngăn chặn tội phạm, trong đó lấy ngăn chặn là chính."
      },
      {
        "id": "q-A5-57-c",
        "text": "C)\tChủ động phòng ngừa, đấu tranh ngăn chặn tội phạm."
      }
    ],
    "correctOptionId": "q-A5-57-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-58",
    "courseId": "nat-def-1",
    "question": "Có mấy giải pháp phòng chống các tội xâm hại danh dự, nhân phẩm của con người?",
    "options": [
      {
        "id": "q-A5-58-a",
        "text": "A)\t2"
      },
      {
        "id": "q-A5-58-b",
        "text": "B)\t3"
      },
      {
        "id": "q-A5-58-c",
        "text": "C)\t4"
      }
    ],
    "correctOptionId": "q-A5-58-c",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-59",
    "courseId": "nat-def-1",
    "question": "Đâu là giải pháp phòng chống các tội xâm hại danh dự, nhân phẩm của con người?",
    "options": [
      {
        "id": "q-A5-59-a",
        "text": "A)\tĐẩy mạnh xây dựng, triển khai, áp dụng biện pháp phòng ngừa các tội xâm phạm nhân phẩm, danh dự của con người ở các địa phương."
      },
      {
        "id": "q-A5-59-b",
        "text": "B)\tTrọng yếu, cấp bách, thường xuyên, liên tục và lâu dài."
      },
      {
        "id": "q-A5-59-c",
        "text": "C)\tQuan trọng,thường xuyên, liên tục và lâu dài."
      }
    ],
    "correctOptionId": "q-A5-59-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-60",
    "courseId": "nat-def-1",
    "question": "Giải pháp phòng chống các tội xâm hại danh dự, nhân phẩm của con người là gì?",
    "options": [
      {
        "id": "q-A5-60-a",
        "text": "A)\tTăng cường công tác quản lý nhà nước về an ninh, trật tự xã hội ở các địa phương."
      },
      {
        "id": "q-A5-60-b",
        "text": "B)\tChủ động phòng ngừa, tích cực đấu tranh ngăn chặn tội phạm, trong đó lấy phòng ngừa là chính."
      },
      {
        "id": "q-A5-60-c",
        "text": "C)\tChủ động phòng ngừa, tích cực đấu tranh ngăn chặn tội phạm, trong đó lấy ngăn chặn là chính"
      }
    ],
    "correctOptionId": "q-A5-60-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-61",
    "courseId": "nat-def-1",
    "question": "Một trong những giải pháp phòng chống các tội xâm hại danh dự, nhân phẩm của con người là gì?",
    "options": [
      {
        "id": "q-A5-61-a",
        "text": "A)\tNâng cao năng lực chủ thể phòng ngừa các tội xâm phạm nhân phẩm, danh dự của con người ở các địa phương."
      },
      {
        "id": "q-A5-61-b",
        "text": "B)\tTuyên truyền, phổ biến cho mọi công dân có tinh thần, ý thức tuân thủ pháp luật."
      },
      {
        "id": "q-A5-61-c",
        "text": "C)\tTham gia phòng ngừa và đấu tranh với tội phạm xâm phạm danh dự, nhân phẩm của con người."
      }
    ],
    "correctOptionId": "q-A5-61-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-62",
    "courseId": "nat-def-1",
    "question": "Giải pháp phòng chống các tội xâm hại danh dự, nhân phẩm của con người là gì?",
    "options": [
      {
        "id": "q-A5-62-a",
        "text": "A)\tNâng cao hiệu quả phối hợp giữa các chủ thể lực phòng ngừa các tội xâm phạm nhân phẩm, danh dự của con người ở các địa phương."
      },
      {
        "id": "q-A5-62-b",
        "text": "B)\tMang tính định hướng, hệ thống và có thể phải phối kết hợp chặt chẽ giữa các cơ quan Nhà nước, tổ chức xã hội và các công dân."
      },
      {
        "id": "q-A5-62-c",
        "text": "C)\tCó hệ thống và có tổ chức chặt chẽ giữa các cơ quan Nhà nước, tổ chức xã hội và các công dân."
      }
    ],
    "correctOptionId": "q-A5-62-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-63",
    "courseId": "nat-def-1",
    "question": "Để phòng ngừa tội xâm phạm danh dự, nhân phẩm của con người trong thời gian tới cần phải tập trung vào nội dung nào?",
    "options": [
      {
        "id": "q-A5-63-a",
        "text": "A)\tTăng cường công tác tuyên truyền, phổ biến giáo dục pháp luật."
      },
      {
        "id": "q-A5-63-b",
        "text": "B)\tXây dựng chính sách tạo điều kiện mở rộng liên kết làm ăn kinh tế ở vùng biển, đảo thuộc chủ quyền nước ta với các nước phát triển."
      },
      {
        "id": "q-A5-63-c",
        "text": "C)\tLiên kết làm ăn kinh tế ở vùng biển, đảo thuộc chủ quyền nước ta với các nước bên ngoài."
      }
    ],
    "correctOptionId": "q-A5-63-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-64",
    "courseId": "nat-def-1",
    "question": "Để phòng ngừa tội xâm phạm danh dự, nhân phẩm của con người trong thời gian tới cần phải tập trung vào nội dung nào?",
    "options": [
      {
        "id": "q-A5-64-a",
        "text": "A)\tĐổi mới hình thức, nội dung, biện pháp tuyên truyền phù hợp."
      },
      {
        "id": "q-A5-64-b",
        "text": "B)\tChú trọng đầu tư phát triển chương trình đánh bắt xa bờ."
      },
      {
        "id": "q-A5-64-c",
        "text": "C)\tXử lý nghiêm các trường hợp không tuân thủ luật."
      }
    ],
    "correctOptionId": "q-A5-64-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-65",
    "courseId": "nat-def-1",
    "question": "Để phòng ngừa tội xâm phạm danh dự, nhân phẩm của con người trong thời gian tới cần phải tập trung vào nội dung nào?",
    "options": [
      {
        "id": "q-A5-65-a",
        "text": "A)\tTuyên truyền về giá trị đạo đức, truyền thống gia đình, xóm, làng, truyền thống của dân tộc."
      },
      {
        "id": "q-A5-65-b",
        "text": "B)\tXây dựng tập trung các khu công nghiệp hiện đại làm thế mạnh về kinh tế phát triển cho cả nước."
      },
      {
        "id": "q-A5-65-c",
        "text": "C)\tNgay từ khâu quy hoạch bố trí các đơn vị kinh tế của ngành công nghiệp."
      }
    ],
    "correctOptionId": "q-A5-65-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-66",
    "courseId": "nat-def-1",
    "question": "Để phòng ngừa tội xâm phạm danh dự, nhân phẩm của con người trong thời gian tới cần phải tập trung vào nội dung nào?",
    "options": [
      {
        "id": "q-A5-66-a",
        "text": "A)\tTổ chức tuyên truyền sâu rộng, dưới nhiều hình thức."
      },
      {
        "id": "q-A5-66-b",
        "text": "B)\tĐầu tư xây dựng các trang thiết bị, máy móc hiện đại."
      },
      {
        "id": "q-A5-66-c",
        "text": "C)\tTạo nên một ngành công nghiệp mạnh sản xuất mang lại giá trị kinh tế cao."
      }
    ],
    "correctOptionId": "q-A5-66-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-67",
    "courseId": "nat-def-1",
    "question": "Để phòng ngừa tội xâm phạm danh dự, nhân phẩm của con người trong thời gian tới cần phải tập trung vào nội dung nào?",
    "options": [
      {
        "id": "q-A5-67-a",
        "text": "A)\tNâng cao kỹ năng của mọi tổ chức, công dân trong phát hiện, phòng ngừa, xử lý đối với những biểu hiện, hành vi và hậu quả tác hại của tội phạm."
      },
      {
        "id": "q-A5-67-b",
        "text": "B)\tXây dựng nhiều trạm phát sóng."
      },
      {
        "id": "q-A5-67-c",
        "text": "C)\tCảnh giác cao, lựa chọn đối tác, có phương án chống âm mưu phá hoại của địch."
      }
    ],
    "correctOptionId": "q-A5-67-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-68",
    "courseId": "nat-def-1",
    "question": "Để phòng ngừa tội xâm phạm danh dự, nhân phẩm của con người trong thời gian tới cần phải tập trung vào nội dung nào?",
    "options": [
      {
        "id": "q-A5-68-a",
        "text": "A)\tĐẩy mạnh phong trào xây dựng gia đình văn hoá, nếp sống văn minh ở các cộng đồng dân cư ở các địa phương."
      },
      {
        "id": "q-A5-68-b",
        "text": "B)\tXây dựng kế hoạch thông tin liên lạc."
      },
      {
        "id": "q-A5-68-c",
        "text": "C)\tXây dựng nhiều trạm phát sóng."
      }
    ],
    "correctOptionId": "q-A5-68-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-69",
    "courseId": "nat-def-1",
    "question": "Để tăng cường hiệu quả quản lý hành chính về an ninh, trật tự cần phải làm gì?",
    "options": [
      {
        "id": "q-A5-69-a",
        "text": "A)\tTăng cường các biện pháp quản lý giáo dục đối với những đối tượng có tiền án, tiền sự, có biếu hiện vi phạm pháp luật tại cộng đồng."
      },
      {
        "id": "q-A5-69-b",
        "text": "B)\tThực hiện các qui định của địa phương."
      },
      {
        "id": "q-A5-69-c",
        "text": "C)\tTham gia các phong trào giữ gìn an ninh trật tự trên địa bàn."
      }
    ],
    "correctOptionId": "q-A5-69-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-70",
    "courseId": "nat-def-1",
    "question": "Để tăng cường hiệu quả quản lý hành chính về an ninh, trật tự cần phải làm gì?",
    "options": [
      {
        "id": "q-A5-70-a",
        "text": "A)\tTăng cường trách nhiệm của chính quyền các cấp trong việc quản lý nhân khâu, hộ tịch, tạm trú, tạm vắng trên địa bàn dân cư."
      },
      {
        "id": "q-A5-70-b",
        "text": "B)\tBí mật tố giác, cung cấp tài liệu, đấu tranh đối với bọn tội phạm."
      },
      {
        "id": "q-A5-70-c",
        "text": "C)\tTố giác, cung cấp thông tin và đấu tranh với bọn tội phạm có tổ chức."
      }
    ],
    "correctOptionId": "q-A5-70-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-71",
    "courseId": "nat-def-1",
    "question": "Để tăng cường hiệu quả quản lý hành chính về an ninh, trật tự cần phải làm gì?",
    "options": [
      {
        "id": "q-A5-71-a",
        "text": "A)\tQuản lý các ngành nghề kinh doanh, dịch vu có điều kiện và các loại hình dịch vụ khác có liên quan đến tội xâm pham danh dự, nhân phẩm của con người."
      },
      {
        "id": "q-A5-71-b",
        "text": "B)\tĐấu tranh, phát hiện, phòng ngừa, với các loại tội phạm."
      },
      {
        "id": "q-A5-71-c",
        "text": "C)\tPhòng ngừa, đấu tranh, phát hiện, đấu tranh với các loại tội phạm."
      }
    ],
    "correctOptionId": "q-A5-71-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-72",
    "courseId": "nat-def-1",
    "question": "Chính quyền các cấp cần phải làm gì trong đấu tranh phòng ngừa tội xâm phạm danh dự, nhân phẩm của con người?",
    "options": [
      {
        "id": "q-A5-72-a",
        "text": "A)\tTăng cường tuyên truyền, phổ biến, giáo dục pháp luật, đặc biệt pháp luật hình sự trên địa bàn."
      },
      {
        "id": "q-A5-72-b",
        "text": "B)\tBí mật tố giác, cung cấp tài liệu, đấu tranh đối với bọn tội phạm."
      },
      {
        "id": "q-A5-72-c",
        "text": "C)\tPhòng ngừa, đấu tranh, phát hiện, đấu tranh với các loại tội phạm."
      }
    ],
    "correctOptionId": "q-A5-72-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-73",
    "courseId": "nat-def-1",
    "question": "Để phát hiện và xử lý hành vi phạm các tội xâm phạm nhân phẩm, danh dự của con người, lực lượng Công an phải làm gì?",
    "options": [
      {
        "id": "q-A5-73-a",
        "text": "A)\tTăng cường hợp tác với quần chúng nhân dân phối hợp với các cơ quan chức năng và các đoàn thể."
      },
      {
        "id": "q-A5-73-b",
        "text": "B)\tXây dựng phòng trào toàn dân bảo vệ an ninh Tổ quốc."
      },
      {
        "id": "q-A5-73-c",
        "text": "C)\tNgăn chặn đua xe."
      }
    ],
    "correctOptionId": "q-A5-73-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-74",
    "courseId": "nat-def-1",
    "question": "Để phát hiện và xử lý hành vi phạm các tội xâm phạm nhân phẩm, danh dự của con người, lực lượng Công an phải làm gì?",
    "options": [
      {
        "id": "q-A5-74-a",
        "text": "A)\tThực hiện tốt công tácdân vận, hợp tác với quần chúng nhân dân."
      },
      {
        "id": "q-A5-74-b",
        "text": "B)\tXây dựng phòng trào toàn dân bảo vệ an ninh Tổ quốc."
      },
      {
        "id": "q-A5-74-c",
        "text": "C)\tNgăn chặn các hành vi gây rối."
      }
    ],
    "correctOptionId": "q-A5-74-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-75",
    "courseId": "nat-def-1",
    "question": "Để nâng cao năng lực chủ thể phòng ngừa các tội xâm phạm nhân phẩm, danh dự của con người ở các địa phương cần phải làm gì?",
    "options": [
      {
        "id": "q-A5-75-a",
        "text": "A)\tPhân định rõ chức năng, nhiệm vụ của các cơ quan."
      },
      {
        "id": "q-A5-75-b",
        "text": "B)\tVận động nhân dân đấu tranh chống các loại tội phạm, góp phần giữ vững ổn định an ninh trật tự."
      },
      {
        "id": "q-A5-75-c",
        "text": "C)\tVận động nhân dân chấp hành và giữ gìn trật tự an toàn giao thông."
      }
    ],
    "correctOptionId": "q-A5-75-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-76",
    "courseId": "nat-def-1",
    "question": "Để nâng cao năng lực chủ thể phòng ngừa các tội xâm phạm nhân phẩm, danh dự của con người ở các địa phương cần phải làm gì?",
    "options": [
      {
        "id": "q-A5-76-a",
        "text": "A)\tNâng cao chất lượng nguồn nhân lực phòng ngừa các tội xâm phạm danh dự, nhân phẩm của con người."
      },
      {
        "id": "q-A5-76-b",
        "text": "B)\tBảo vệ an ninh chính trị trong và ngoài nước."
      },
      {
        "id": "q-A5-76-c",
        "text": "C)\tBảo vệ an ninh biên giới."
      }
    ],
    "correctOptionId": "q-A5-76-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-77",
    "courseId": "nat-def-1",
    "question": "Để nâng cao chất lượng nguồn nhân lực phòng ngừa các tội xâm phạm danh dự, nhân phẩm của con người, trước hết cần tập trung vào vấn đề gì?",
    "options": [
      {
        "id": "q-A5-77-a",
        "text": "A)\tĐảm bảo số lượng cán bộ, công chức, chiến sĩ công an."
      },
      {
        "id": "q-A5-77-b",
        "text": "B)\tĐảm bảo cơ cấu cán bộ, công chức, chiến sĩ công an."
      },
      {
        "id": "q-A5-77-c",
        "text": "C)\tĐảm bảo chất lượng, từng bước coi trọng số lượng cán bộ, công chức, chiến sĩ công an."
      }
    ],
    "correctOptionId": "q-A5-77-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-78",
    "courseId": "nat-def-1",
    "question": "Để nâng cao chất lượng nguồn nhân lực phòng ngừa các tội xâm phạm danh dự, nhân phẩm của con người cần, đặc biệt chú trọng ở vùng nào?",
    "options": [
      {
        "id": "q-A5-78-a",
        "text": "A)\tVùng sâu, vùng xa."
      },
      {
        "id": "q-A5-78-b",
        "text": "B)\tĐồng bằng."
      },
      {
        "id": "q-A5-78-c",
        "text": "C)\tMiền núi."
      }
    ],
    "correctOptionId": "q-A5-78-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-79",
    "courseId": "nat-def-1",
    "question": "Để đấu tranh phòng,chống các tội xâm hại danh dự, nhân phẩm của con người, nhà trường phải làm gì?",
    "options": [
      {
        "id": "q-A5-79-a",
        "text": "A)\tGiáo dục cả đạo đức lẫn kiến thức."
      },
      {
        "id": "q-A5-79-b",
        "text": "B)\tTổ chức sinh hoạt hè."
      },
      {
        "id": "q-A5-79-c",
        "text": "C)\tCoi trọng sinh hoạt ngoại khóa."
      }
    ],
    "correctOptionId": "q-A5-79-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-80",
    "courseId": "nat-def-1",
    "question": "Để đấu tranh phòng,chống các tội xâm hại danh dự, nhân phẩm của con người, Đoàn thanh niên phải làm gì?",
    "options": [
      {
        "id": "q-A5-80-a",
        "text": "A)\tXung kích, tình nguyện."
      },
      {
        "id": "q-A5-80-b",
        "text": "B)\tHỗ trợ, tương tác."
      },
      {
        "id": "q-A5-80-c",
        "text": "C)\tLắng nghe và hành động."
      }
    ],
    "correctOptionId": "q-A5-80-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-81",
    "courseId": "nat-def-1",
    "question": "Trong giáo dục cho học sinh đấu tranh phòng, chống các tội xâm hại danh dự, nhân phẩm của con người, nhà trường cần đặc biệt chú trọng đến đối tượng nào?",
    "options": [
      {
        "id": "q-A5-81-a",
        "text": "A)\tBé gái."
      },
      {
        "id": "q-A5-81-b",
        "text": "B)\tBé trai."
      },
      {
        "id": "q-A5-81-c",
        "text": "C)\tHọc sinh cấp ba là nữ."
      }
    ],
    "correctOptionId": "q-A5-81-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-82",
    "courseId": "nat-def-1",
    "question": "Đâu là cáccơ quan bảo vệ Pháp luật?",
    "options": [
      {
        "id": "q-A5-82-a",
        "text": "A)\tNhà nước, Quân đội, Dân quân tự vệ."
      },
      {
        "id": "q-A5-82-b",
        "text": "B)\tCông an, Viện kiểm sát, Toà án."
      },
      {
        "id": "q-A5-82-c",
        "text": "C)\tQuốc hội và Hội đồng nhân dân."
      }
    ],
    "correctOptionId": "q-A5-82-b",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-83",
    "courseId": "nat-def-1",
    "question": "Viện kiểm sát phải làm gì trong đấu tranh phòng ngừa tội phạm?",
    "options": [
      {
        "id": "q-A5-83-a",
        "text": "A)\tKiểm sát việc tuân theo pháp luật đối với các hoạt động điều tra, xét xử, thi hành án, giam giữ, giáo dục, cải tạo phạm nhân, giữ quyền công tố."
      },
      {
        "id": "q-A5-83-b",
        "text": "B)\tTham gia phòng ngừa xã hội."
      },
      {
        "id": "q-A5-83-c",
        "text": "C)\tTrực tiếp tiến hành toàn diện hoạt động phòng ngừa nghiệp vụ, điều tra tội phạm."
      }
    ],
    "correctOptionId": "q-A5-83-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-84",
    "courseId": "nat-def-1",
    "question": "Tòa án nhân dân các cấp phải làm gì trong đấu tranh phòng ngừa tội phạm?",
    "options": [
      {
        "id": "q-A5-84-a",
        "text": "A)\tTích cực, chủ động phát hiện mọi hoạt động của tội phạm và thông báo cho các cơ quan chức năng."
      },
      {
        "id": "q-A5-84-b",
        "text": "B)\tThông qua hoạt động xét xử các vụ án đảm bảo công minh, đúng pháp luật"
      },
      {
        "id": "q-A5-84-c",
        "text": "C)\tKiểm sát việc tuân theo pháp luật đối với các hoạt động điều tra, xét xử, thi hành án"
      }
    ],
    "correctOptionId": "q-A5-84-b",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-85",
    "courseId": "nat-def-1",
    "question": "Mỗi công dân trong từng gia đình phải làm gì trong đấu tranh phòng ngừa tội phạm?",
    "options": [
      {
        "id": "q-A5-85-a",
        "text": "A)\tTrực tiếp làm tốt công tác phòng ngừa tội phạm ngay trong phạm vi gia đình (quản lý, giáo dục các thành viên trong gia đình)."
      },
      {
        "id": "q-A5-85-b",
        "text": "B)\tTrực tiếp làm tốt công tác phòng ngừa tội phạm ngay trong phạm vitoàn xã hội."
      },
      {
        "id": "q-A5-85-c",
        "text": "C)\tGián tiếp làm tốt công tác phòng ngừa tội phạm ngay trong phạm vi gia đình (quản lí, giáo dục các thành viên trong gia đình)."
      }
    ],
    "correctOptionId": "q-A5-85-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-86",
    "courseId": "nat-def-1",
    "question": "Mỗi công dân quán triệt và thực hiện tốt những nội dung gì trong đấu tranh phòng ngừa tội phạm?",
    "options": [
      {
        "id": "q-A5-86-a",
        "text": "A)\tThực hiện tốt các quyền, nghĩa vụ của công dân đã được quy định trong Hiến pháp, tích cực tham gia hoạt động phòng ngừa tội phạm."
      },
      {
        "id": "q-A5-86-b",
        "text": "B)\tPhát hiện những nguyên nhân, điều kiện của tội phạm."
      },
      {
        "id": "q-A5-86-c",
        "text": "C)\tGián tiếp làm tốt công tác phòng ngừa tội phạm ngay trong phạm vi gia đình (quản lý, giáo dục các thành viên trong gia đình)."
      }
    ],
    "correctOptionId": "q-A5-86-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-87",
    "courseId": "nat-def-1",
    "question": "Đâu là đối tượng tác động của tội phạm xâm phạm danh dự, nhân phẩm?",
    "options": [
      {
        "id": "q-A5-87-a",
        "text": "A)\tCon người."
      },
      {
        "id": "q-A5-87-b",
        "text": "B)\tPháp nhân."
      },
      {
        "id": "q-A5-87-c",
        "text": "C)\tTổ chức phi chính phủ."
      }
    ],
    "correctOptionId": "q-A5-87-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-88",
    "courseId": "nat-def-1",
    "question": "Cơ quan nào giám sát việc tuân thủ Pháp luật trong công tác đấu tranh phòng chống tội phạm?",
    "options": [
      {
        "id": "q-A5-88-a",
        "text": "A)\tQuốc hội, Hội đồng nhân dân các cấp."
      },
      {
        "id": "q-A5-88-b",
        "text": "B)\tChính phủ và Ủy ban nhân dân các cấp."
      },
      {
        "id": "q-A5-88-c",
        "text": "C)\tCác tổ chức xã hội, các tổ chức quần chúng tự quản."
      }
    ],
    "correctOptionId": "q-A5-88-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-89",
    "courseId": "nat-def-1",
    "question": "Mọi người có những quyền gì theo Điều 20 Hiến pháp nước Cộng hòa xã hội chủ nghĩa Việt Nam năm 2013?",
    "options": [
      {
        "id": "q-A5-89-a",
        "text": "A)\tQuyền tự do báo chí."
      },
      {
        "id": "q-A5-89-b",
        "text": "B)\tChỉ có quyền được pháp luật bảo hộ về sức khỏe, danh dự và nhân phẩm."
      },
      {
        "id": "q-A5-89-c",
        "text": "C)\tQuyền bất khả xâm phạm về thân thể, được pháp luật bảo hộ về sức khỏe, danh dự và nhân phẩm."
      }
    ],
    "correctOptionId": "q-A5-89-c",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A5-90",
    "courseId": "nat-def-1",
    "question": "Quyền con người, quyền công dân được xác lập, ghi nhận và bảo vệ như thế nào?",
    "options": [
      {
        "id": "q-A5-90-a",
        "text": "A)\tHiến pháp xác lập, ghi nhận và được pháp luật bảo vệ."
      },
      {
        "id": "q-A5-90-b",
        "text": "B)\tĐược Bộ luật Dân sự xác lập, ghi nhận."
      },
      {
        "id": "q-A5-90-c",
        "text": "C)\tĐược văn bản dưới luật xác lập và bảo vệ."
      }
    ],
    "correctOptionId": "q-A5-90-a",
    "topicId": "A5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-1",
    "courseId": "nat-def-1",
    "question": "Luật An toàn thông tin mạng có hiệu lực từ ngày tháng năm nào?",
    "options": [
      {
        "id": "q-A6-1-a",
        "text": "01/07/2015"
      },
      {
        "id": "q-A6-1-b",
        "text": "01/07/2015"
      },
      {
        "id": "q-A6-1-c",
        "text": "01/07/2016"
      },
      {
        "id": "q-A6-1-d",
        "text": "02/07/2016"
      }
    ],
    "correctOptionId": "q-A6-1-c",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-2",
    "courseId": "nat-def-1",
    "question": "Luật An ninh mạng có hiệu lực từ ngày tháng năm nào?",
    "options": [
      {
        "id": "q-A6-2-a",
        "text": "01/07/2018"
      },
      {
        "id": "q-A6-2-b",
        "text": "01/01/2019"
      },
      {
        "id": "q-A6-2-c",
        "text": "01/07/2019"
      },
      {
        "id": "q-A6-2-d",
        "text": "02/07/2019"
      }
    ],
    "correctOptionId": "q-A6-2-b",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-3",
    "courseId": "nat-def-1",
    "question": "Luật An toàn thông tin mạng được thông qua ngày tháng năm nào?",
    "options": [
      {
        "id": "q-A6-3-a",
        "text": "19/11/2015"
      },
      {
        "id": "q-A6-3-b",
        "text": "16/11/2015"
      },
      {
        "id": "q-A6-3-c",
        "text": "18/11/2015"
      },
      {
        "id": "q-A6-3-d",
        "text": "19/12/2015"
      }
    ],
    "correctOptionId": "q-A6-3-a",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-4",
    "courseId": "nat-def-1",
    "question": "Luật An ninh mạng được thông qua ngày tháng năm nào?",
    "options": [
      {
        "id": "q-A6-4-a",
        "text": "12/6/2018"
      },
      {
        "id": "q-A6-4-b",
        "text": "12/5/2018"
      },
      {
        "id": "q-A6-4-c",
        "text": "12/7/2018"
      },
      {
        "id": "q-A6-4-d",
        "text": "13/7/2018"
      }
    ],
    "correctOptionId": "q-A6-4-a",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-5",
    "courseId": "nat-def-1",
    "question": "Văn bản nào quy định An toàn thông tin là an toàn kỹ thuật cho các hoạt động của các cơ sở hạ tầng thông tin?",
    "options": [
      {
        "id": "q-A6-5-a",
        "text": "Luật An toàn thông tin mạng 2015."
      },
      {
        "id": "q-A6-5-b",
        "text": "Luật An ninh mạng 2018."
      },
      {
        "id": "q-A6-5-c",
        "text": "Nghị định 64-2007/NĐ-CP."
      },
      {
        "id": "q-A6-5-d",
        "text": "Hiến pháp Việt Nam."
      }
    ],
    "correctOptionId": "q-A6-5-c",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-6",
    "courseId": "nat-def-1",
    "question": "An toàn thông tin mạng là gì?",
    "options": [
      {
        "id": "q-A6-6-a",
        "text": "Là sự bảo vệ thông tin, hệ thống thông tin trên mạng."
      },
      {
        "id": "q-A6-6-b",
        "text": "Là an toàn kỹ thuật cho các hoạt động của các cơ sở hạ tầng thông tin."
      },
      {
        "id": "q-A6-6-c",
        "text": "Là sự bảo vệ thông tin trên mạng tránh bị truy nhập."
      },
      {
        "id": "q-A6-6-d",
        "text": "Là an toàn mạng tránh bị truy nhập."
      }
    ],
    "correctOptionId": "q-A6-6-a",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-7",
    "courseId": "nat-def-1",
    "question": "An ninh mạng là gì?",
    "options": [
      {
        "id": "q-A6-7-a",
        "text": "Là sự bảo đảm hoạt động trên không gian mạng không gây phương hại đến an ninh quốc gia, trật tự, an toàn xã hội."
      },
      {
        "id": "q-A6-7-b",
        "text": "Là sự bảo đảm hoạt động trên không gian mạng không gây phương hại đến quyền và lợi ích hợp pháp của cơ quan, tổ chức, cá nhân."
      },
      {
        "id": "q-A6-7-c",
        "text": "Là sự bảo đảm hoạt động trên không gian mạng không gây phương hại đến an ninh quốc gia, trật tự, an toàn xã hội, quyền và lợi ích hợp pháp của cơ quan, tổ chức, cá nhân."
      },
      {
        "id": "q-A6-7-d",
        "text": "Là sự bảo đảm không gây phương hại đến quyền và lợi ích hợp pháp của cơ quan, tổ chức, cá nhân."
      }
    ],
    "correctOptionId": "q-A6-7-c",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-8",
    "courseId": "nat-def-1",
    "question": "Tội phạm sử dụng công nghệ cao là gì?",
    "options": [
      {
        "id": "q-A6-8-a",
        "text": "Là tội phạm được thực hiện bằng việc cố ý sử dụng tri thức, kỹ năng, công cụ, phương tiện công nghệ thông tin ở trình độ cao."
      },
      {
        "id": "q-A6-8-b",
        "text": "Là hành vi nguy hiểm cho xã hội được quy định trong Bộ luật Hình sự có sử dụng công nghệ cao."
      },
      {
        "id": "q-A6-8-c",
        "text": "Là tội phạm cố ý sử dụng tri thức, kỹ năng, công cụ, phương tiện công nghệ thông tin ở trình độ cao."
      },
      {
        "id": "q-A6-8-d",
        "text": "Là tội phạm sử dụng tri thức, kỹ năng, công cụ, phương tiện công nghệ thông tin ở trình độ cao."
      }
    ],
    "correctOptionId": "q-A6-8-b",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-9",
    "courseId": "nat-def-1",
    "question": "Đặc điểm quan trọng nhất của An toàn thông tin là gì?",
    "options": [
      {
        "id": "q-A6-9-a",
        "text": "Tính bí mật, tính sẵn sàng, khả năng chi phối."
      },
      {
        "id": "q-A6-9-b",
        "text": "Tính bí mật, tính toàn vẹn, khả năng chi phối."
      },
      {
        "id": "q-A6-9-c",
        "text": "Tính bí mật, tính toàn vẹn, tính sẵn sàng."
      },
      {
        "id": "q-A6-9-d",
        "text": "Tính bí mật, khả năng chi phối."
      }
    ],
    "correctOptionId": "q-A6-9-c",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-10",
    "courseId": "nat-def-1",
    "question": "Tính bí mật của thông tin là gì?",
    "options": [
      {
        "id": "q-A6-10-a",
        "text": "Tránh lộ thông tin đến những đối tượng không được xác thực hoặc để lọt vào các hệ thống khác."
      },
      {
        "id": "q-A6-10-b",
        "text": "Tránh lộ thông tin đến các đối tượng sử dụng khác mà không được xác thực."
      },
      {
        "id": "q-A6-10-c",
        "text": "Tránh lộ thông tin đến những đối tượng xấu không được xác thực."
      },
      {
        "id": "q-A6-10-d",
        "text": "Tránh lộ thông tin đến các đối tượng sử dụng."
      }
    ],
    "correctOptionId": "q-A6-10-a",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-11",
    "courseId": "nat-def-1",
    "question": "Tính toàn vẹn của thông tin là gì?",
    "options": [
      {
        "id": "q-A6-11-a",
        "text": "Dữ liệu không thể bị chỉnh sửa mà không bị phát hiện."
      },
      {
        "id": "q-A6-11-b",
        "text": "Dữ liệu bị sửa đổi mà không bị phát hiện."
      },
      {
        "id": "q-A6-11-c",
        "text": "Dữ liệu không thể bị chuyển đổi mà không bị phát hiện."
      },
      {
        "id": "q-A6-11-d",
        "text": "Dữ liệu không thể bị chuyển đổi mà bị phát hiện."
      }
    ],
    "correctOptionId": "q-A6-11-a",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-12",
    "courseId": "nat-def-1",
    "question": "Tính sẵn sàng của thông tin là gì?",
    "options": [
      {
        "id": "q-A6-12-a",
        "text": "Thông tin có thể được truy xuất bởi những người được phép vào bất cứ khi nào họ muốn."
      },
      {
        "id": "q-A6-12-b",
        "text": "Thông tin có thể sử dụng bởi những người được phép vào bất cứ khi nào họ muốn."
      },
      {
        "id": "q-A6-12-c",
        "text": "Thông tin có thể sử dụng bởi những cá nhân, tổ chức được phép vào bất cứ khi nào."
      },
      {
        "id": "q-A6-12-d",
        "text": "Thông tin có thể sử dụng bởi những tổ chức được phép vào bất cứ khi nào."
      }
    ],
    "correctOptionId": "q-A6-12-a",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-13",
    "courseId": "nat-def-1",
    "question": "Việt Nam đứng thứ bao nhiêu về số người dùng di động bị mã độc tấn công nhiều nhất trên thế giới?",
    "options": [
      {
        "id": "q-A6-13-a",
        "text": "Thứ hai"
      },
      {
        "id": "q-A6-13-b",
        "text": "Thứ ba"
      },
      {
        "id": "q-A6-13-c",
        "text": "Thứ tư"
      },
      {
        "id": "q-A6-13-d",
        "text": "Thứ năm"
      }
    ],
    "correctOptionId": "q-A6-13-b",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-14",
    "courseId": "nat-def-1",
    "question": "Việt Nam đứng thứ bao nhiêu trên thế giới về số lượng địa chỉ IP dùng trong các mạng máy tính ma tấn công nước khác?",
    "options": [
      {
        "id": "q-A6-14-a",
        "text": "Thứ ba"
      },
      {
        "id": "q-A6-14-b",
        "text": "Thứ năm"
      },
      {
        "id": "q-A6-14-c",
        "text": "Thứ sáu"
      },
      {
        "id": "q-A6-14-d",
        "text": "Thứ bảy"
      }
    ],
    "correctOptionId": "q-A6-14-c",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-15",
    "courseId": "nat-def-1",
    "question": "Việt Nam đứng thứ bao nhiêu trên thế giới về phát tán tin nhắn rác?",
    "options": [
      {
        "id": "q-A6-15-a",
        "text": "Thứ năm"
      },
      {
        "id": "q-A6-15-b",
        "text": "Thứ sáu"
      },
      {
        "id": "q-A6-15-c",
        "text": "Thứ tám"
      },
      {
        "id": "q-A6-15-d",
        "text": "Thứ bảy"
      }
    ],
    "correctOptionId": "q-A6-15-d",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-16",
    "courseId": "nat-def-1",
    "question": "Việt Nam đứng thứ bao nhiêu trên thế giới về các hoạt động tấn công mạng?",
    "options": [
      {
        "id": "q-A6-16-a",
        "text": "Thứ chín"
      },
      {
        "id": "q-A6-16-b",
        "text": "Thứ mười một"
      },
      {
        "id": "q-A6-16-c",
        "text": "Thứ mười hai"
      },
      {
        "id": "q-A6-16-d",
        "text": "Thứ mười ba"
      }
    ],
    "correctOptionId": "q-A6-16-c",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-17",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là hành vi vi phạm pháp luật trên không gian mạng?",
    "options": [
      {
        "id": "q-A6-17-a",
        "text": "Thông tin có thể được truy xuất bởi những người được phép"
      },
      {
        "id": "q-A6-17-b",
        "text": "Đăng tải các thông tin độc hại"
      },
      {
        "id": "q-A6-17-c",
        "text": "Lừa đảo chiếm đoạt tài sản"
      },
      {
        "id": "q-A6-17-d",
        "text": "Thông tin bị truy xuất bởi người không được phép"
      }
    ],
    "correctOptionId": "q-A6-17-a",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-18",
    "courseId": "nat-def-1",
    "question": "Tin rác là gì?",
    "options": [
      {
        "id": "q-A6-18-a",
        "text": "Là những thông điệp gây phiền phức cho người nhận, được gửi đến nhiều người dùng với cùng một nội dung"
      },
      {
        "id": "q-A6-18-b",
        "text": "Là những thông điệp vô nghĩa và gây phiền phức cho người nhận, được gửi đến nhiều người dùng với cùng một nội dung"
      },
      {
        "id": "q-A6-18-c",
        "text": "Là những thông điệp vô nghĩa đối với tổ chức, cá nhân, được gửi đến nhiều đối tượng với cùng một nội dung"
      },
      {
        "id": "q-A6-18-d",
        "text": "Là những thông điệp được gửi đến nhiều người dùng với cùng một nội dung"
      }
    ],
    "correctOptionId": "q-A6-18-b",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-19",
    "courseId": "nat-def-1",
    "question": "Tin giả là gì?",
    "options": [
      {
        "id": "q-A6-19-a",
        "text": "Những thông tin sai sự thật, thường là tin giật gân, được phát tán dưới vỏ bọc tin tức"
      },
      {
        "id": "q-A6-19-b",
        "text": "Những thông tin không đúng sự thật, được phát tán dưới vỏ bọc tin tức"
      },
      {
        "id": "q-A6-19-c",
        "text": "Những thông tin không đúng sự thật, được phát tán dưới vỏ bọc tin rác"
      },
      {
        "id": "q-A6-19-d",
        "text": "Những thông tin đúng sự thật, được phát tán dưới vỏ bọc tin rác"
      }
    ],
    "correctOptionId": "q-A6-19-a",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A6-20",
    "courseId": "nat-def-1",
    "question": "Các hình thức của tin giả là gì?",
    "options": [
      {
        "id": "q-A6-20-a",
        "text": "Giả hình, giả video"
      },
      {
        "id": "q-A6-20-b",
        "text": "Giả tiếng, giả hình"
      },
      {
        "id": "q-A6-20-c",
        "text": "Giả hình, giả tiếng, giả video"
      },
      {
        "id": "q-A6-20-d",
        "text": "Giả tiếng, giả video"
      }
    ],
    "correctOptionId": "q-A6-20-c",
    "topicId": "A6",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-1",
    "courseId": "nat-def-1",
    "question": "Yếu tố tác động đến quá trình nhận thức về An ninh phi truyền thống là sự biến đổi từ khi nào?",
    "options": [
      {
        "id": "q-A7-1-a",
        "text": "A)\tCục diện quốc tế sau chiến tranh Lạnh."
      },
      {
        "id": "q-A7-1-b",
        "text": "B)\tThế giới sau khi “bức tường Beclin” sụp đổ."
      },
      {
        "id": "q-A7-1-c",
        "text": "C)\tThế giới sau khi Khối Vacsava giải tán."
      }
    ],
    "correctOptionId": "q-A7-1-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-2",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu (ba chấm) … trong câu sau: “Quá trình nhận thức về an ninh phi truyền thống bị chi phối bởi sự tăng tốc và mở rộng của...”?",
    "options": [
      {
        "id": "q-A7-2-a",
        "text": "A)\tQuá trình hợp tác khu vực."
      },
      {
        "id": "q-A7-2-b",
        "text": "B)\tTiến trình toàn cầu hóa."
      },
      {
        "id": "q-A7-2-c",
        "text": "C)\tQuá trình hợp tác vùng."
      }
    ],
    "correctOptionId": "q-A7-2-b",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-3",
    "courseId": "nat-def-1",
    "question": "Hiện nay, thế giới đang tồn tại mấy mô hình An ninh quốc gia?",
    "options": [
      {
        "id": "q-A7-3-a",
        "text": "A)\t1"
      },
      {
        "id": "q-A7-3-b",
        "text": "B)\t2"
      },
      {
        "id": "q-A7-3-c",
        "text": "C)\t3"
      }
    ],
    "correctOptionId": "q-A7-3-b",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-4",
    "courseId": "nat-def-1",
    "question": "An ninh là trạng thái như thế nào?",
    "options": [
      {
        "id": "q-A7-4-a",
        "text": "A)\tAn toàn là cơ bản."
      },
      {
        "id": "q-A7-4-b",
        "text": "B)\tKhông ổn định, có dấu hiệu nguy hiểm đe dọa."
      },
      {
        "id": "q-A7-4-c",
        "text": "C)\tỔn định an toàn, không có dấu hiệu nguy hiểm đe dọa."
      }
    ],
    "correctOptionId": "q-A7-4-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-5",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu: “An ninh là trạng thái ổn định an toàn và phát triển bình thường của ..., của từng tổ chức, của từng lĩnh vực hoạt động xã hội hoặc của toàn xã hội”?",
    "options": [
      {
        "id": "q-A7-5-a",
        "text": "A)\tĐảng, Nhà nước."
      },
      {
        "id": "q-A7-5-b",
        "text": "B)\tĐảng, Nhà nước, Mặt trận Tổ quốc."
      },
      {
        "id": "q-A7-5-c",
        "text": "C)\tCá nhân."
      }
    ],
    "correctOptionId": "q-A7-5-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-6",
    "courseId": "nat-def-1",
    "question": "An ninh quốc gia của Việt Nam diễn ra như thế nào?",
    "options": [
      {
        "id": "q-A7-6-a",
        "text": "A)\tSự ổn định, an toàn của chế độ và Nhà nước."
      },
      {
        "id": "q-A7-6-b",
        "text": "B)\tSự ổn định, phát triển bền vững của chế độ xã hội chủ nghĩa và Nhà nước."
      },
      {
        "id": "q-A7-6-c",
        "text": "C)\tSự bất khả xâm phạm đến Đảng, Nhà nước."
      }
    ],
    "correctOptionId": "q-A7-6-b",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-7",
    "courseId": "nat-def-1",
    "question": "An ninh quốc gia của Việt Nam là sự bảo đảm như thế nào đối với độc lập, chủ quyền, toàn vẹn lãnh thổ của Tổ quốc?",
    "options": [
      {
        "id": "q-A7-7-a",
        "text": "A)\tKhông có sự xâm lược."
      },
      {
        "id": "q-A7-7-b",
        "text": "B)\tBất khả xâm phạm."
      },
      {
        "id": "q-A7-7-c",
        "text": "C)\tKhông có li khai."
      }
    ],
    "correctOptionId": "q-A7-7-b",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-8",
    "courseId": "nat-def-1",
    "question": "An ninh truyền thống được hiểu như thế nào?",
    "options": [
      {
        "id": "q-A7-8-a",
        "text": "A)\tSự đảm bảo về hoạt động của quân đội."
      },
      {
        "id": "q-A7-8-b",
        "text": "B)\tSự đảm bảo về hoạt động của công an."
      },
      {
        "id": "q-A7-8-c",
        "text": "C)\tSự đảm bảo về thể chế chính trị."
      }
    ],
    "correctOptionId": "q-A7-8-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-9",
    "courseId": "nat-def-1",
    "question": "An ninh phi truyền thống là do nguyên nhân chủ yếu nào gây ra?",
    "options": [
      {
        "id": "q-A7-9-a",
        "text": "A)\tNhững yếu tố phi chính trị và phi quân sự gây ra."
      },
      {
        "id": "q-A7-9-b",
        "text": "B)\tNhững yếu tố phi chính trị gây ra."
      },
      {
        "id": "q-A7-9-c",
        "text": "C)\tNhững yếu tố phi quân sự gây ra."
      }
    ],
    "correctOptionId": "q-A7-9-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-10",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “An ninh phi truyền thống” là sự ... của nội hàm “An ninh truyền thống”?",
    "options": [
      {
        "id": "q-A7-10-a",
        "text": "A)\tThu hẹp."
      },
      {
        "id": "q-A7-10-b",
        "text": "B)\tMở rộng."
      },
      {
        "id": "q-A7-10-c",
        "text": "C)\tPhát triển."
      }
    ],
    "correctOptionId": "q-A7-10-b",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-11",
    "courseId": "nat-def-1",
    "question": "An ninh phi truyền thống bao gồm mấy lĩnh vực?",
    "options": [
      {
        "id": "q-A7-11-a",
        "text": "A)\t6."
      },
      {
        "id": "q-A7-11-b",
        "text": "B)\t7."
      },
      {
        "id": "q-A7-11-c",
        "text": "C)\t8."
      }
    ],
    "correctOptionId": "q-A7-11-b",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-12",
    "courseId": "nat-def-1",
    "question": "Lĩnh vực an ninh nào sau đây không thuộc “An ninh phi truyền thống”?",
    "options": [
      {
        "id": "q-A7-12-a",
        "text": "A)\tAn ninh môi trường."
      },
      {
        "id": "q-A7-12-b",
        "text": "B)\tAn ninh cộng đồng."
      },
      {
        "id": "q-A7-12-c",
        "text": "C)\tAn ninh trật tự."
      }
    ],
    "correctOptionId": "q-A7-12-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-13",
    "courseId": "nat-def-1",
    "question": "Lĩnh vực sau đây không thuộc lĩnh vực An ninh phi truyền thống theo Báo cáo “Phát triển con người” của Liên hợp quốc?",
    "options": [
      {
        "id": "q-A7-13-a",
        "text": "A)\tAn ninh cá nhân."
      },
      {
        "id": "q-A7-13-b",
        "text": "B)\tAn ninh sức khỏe."
      },
      {
        "id": "q-A7-13-c",
        "text": "C)\tAn ninh mạng."
      }
    ],
    "correctOptionId": "q-A7-13-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-14",
    "courseId": "nat-def-1",
    "question": "An ninh phi truyền thống có mấy đặc điểm?",
    "options": [
      {
        "id": "q-A7-14-a",
        "text": "A)\t6."
      },
      {
        "id": "q-A7-14-b",
        "text": "B)\t7."
      },
      {
        "id": "q-A7-14-c",
        "text": "C)\t8."
      }
    ],
    "correctOptionId": "q-A7-14-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-15",
    "courseId": "nat-def-1",
    "question": "An ninh phi truyền thống có thể được tạo ra từ các tác nhân nào?",
    "options": [
      {
        "id": "q-A7-15-a",
        "text": "A)\tCả tác nhân tự nhiên và xã hội."
      },
      {
        "id": "q-A7-15-b",
        "text": "B)\tTác nhân tự nhiên hoặc xã hội, hoặc kết hợp cả tự nhiên và xã hội."
      },
      {
        "id": "q-A7-15-c",
        "text": "C)\tTác nhân tự nhiên hoặc xã hội."
      }
    ],
    "correctOptionId": "q-A7-15-b",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-16",
    "courseId": "nat-def-1",
    "question": "An ninh phi truyền thống có tính chất gì?",
    "options": [
      {
        "id": "q-A7-16-a",
        "text": "A)\t“Phi bạo lực” hoặc “bạo lực phi quân sự”, hoặc kết hợp cả “phi bạo lực” và “bạo lực phi quân sự”."
      },
      {
        "id": "q-A7-16-b",
        "text": "B)\t“Phi bạo lực” hoặc “bạo lực phi quân sự”."
      },
      {
        "id": "q-A7-16-c",
        "text": "C)\tKết hợp cả “phi bạo lực” và “bạo lực phi quân sự”."
      }
    ],
    "correctOptionId": "q-A7-16-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-17",
    "courseId": "nat-def-1",
    "question": "Đâu là đặc trưng cơ bản của An ninh phi truyền thống?",
    "options": [
      {
        "id": "q-A7-17-a",
        "text": "A)\tLan rộng xuyên khu vực."
      },
      {
        "id": "q-A7-17-b",
        "text": "B)\tLan rộng xuyên quốc gia."
      },
      {
        "id": "q-A7-17-c",
        "text": "C)\tLây lan toàn cầu."
      }
    ],
    "correctOptionId": "q-A7-17-b",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-18",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Các vấn đề An ninh phi truyền thống tác động ảnh hưởng kích thích, ... , khó kiểm soát”?",
    "options": [
      {
        "id": "q-A7-18-a",
        "text": "A)\tChuyển hóa lẫn nhau."
      },
      {
        "id": "q-A7-18-b",
        "text": "B)\tChuyển hóa ngược nhau."
      },
      {
        "id": "q-A7-18-c",
        "text": "C)\tLây lan nhanh chóng."
      }
    ],
    "correctOptionId": "q-A7-18-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-19",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “An ninh truyền thống” và “An ninh phi truyền thống” có tính ... nhau?",
    "options": [
      {
        "id": "q-A7-19-a",
        "text": "A)\tGiao thoa."
      },
      {
        "id": "q-A7-19-b",
        "text": "B)\tQuan hệ."
      },
      {
        "id": "q-A7-19-c",
        "text": "C)\tChuyển hóa."
      }
    ],
    "correctOptionId": "q-A7-19-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-20",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “An ninh phi truyền thống trực tiếp uy hiếp đối với ..., đời sống xã hội của các quốc gia và toàn nhân loại”?",
    "options": [
      {
        "id": "q-A7-20-a",
        "text": "A)\tAn ninh quốc gia."
      },
      {
        "id": "q-A7-20-b",
        "text": "B)\tSinh mệnh quốc gia."
      },
      {
        "id": "q-A7-20-c",
        "text": "C)\tSinh mệnh con người."
      }
    ],
    "correctOptionId": "q-A7-20-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-21",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu… trong câu sau: “Giải quyết An ninh phi truyền thống vừa mang tính chủ quyền vừa mang tính...”?",
    "options": [
      {
        "id": "q-A7-21-a",
        "text": "A)\tLiên minh."
      },
      {
        "id": "q-A7-21-b",
        "text": "B)\tLiên kết."
      },
      {
        "id": "q-A7-21-c",
        "text": "C)\tHợp tác."
      }
    ],
    "correctOptionId": "q-A7-21-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-22",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Phạm vi của an Ainh truyền thống thường lấy đơn vị là…”?",
    "options": [
      {
        "id": "q-A7-22-a",
        "text": "A)\tQuốc gia - dân tộc."
      },
      {
        "id": "q-A7-22-b",
        "text": "B)\tKhu vực."
      },
      {
        "id": "q-A7-22-c",
        "text": "C)\tQuốc tế."
      }
    ],
    "correctOptionId": "q-A7-22-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-23",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Phạm vi của An ninh phi truyền thốngbao gồm từ con người đến quốc gia và...”?",
    "options": [
      {
        "id": "q-A7-23-a",
        "text": "A)\tĐến khu vực."
      },
      {
        "id": "q-A7-23-b",
        "text": "B)\tĐến quốc tế."
      },
      {
        "id": "q-A7-23-c",
        "text": "C)\tCả nhân loại."
      }
    ],
    "correctOptionId": "q-A7-23-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-24",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Nội dung quan tâm của an ninh… tập trung chủ yếu ở lĩnh vực quân sự, chính trị”?",
    "options": [
      {
        "id": "q-A7-24-a",
        "text": "A)\tQuốc gia."
      },
      {
        "id": "q-A7-24-b",
        "text": "B)\tPhi truyền thống."
      },
      {
        "id": "q-A7-24-c",
        "text": "C)\tTruyền thống."
      }
    ],
    "correctOptionId": "q-A7-24-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-25",
    "courseId": "nat-def-1",
    "question": "Nội dung của An ninh truyền thống tập trung chủ yếu ở lĩnh vực nào?",
    "options": [
      {
        "id": "q-A7-25-a",
        "text": "A)\tQuân sự."
      },
      {
        "id": "q-A7-25-b",
        "text": "B)\tChính trị."
      },
      {
        "id": "q-A7-25-c",
        "text": "C)\tQuân sự và chính trị."
      }
    ],
    "correctOptionId": "q-A7-25-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-26",
    "courseId": "nat-def-1",
    "question": "“An ninh phi truyền thống”,quan tâm đến lĩnh vực nào là chủ yếu?",
    "options": [
      {
        "id": "q-A7-26-a",
        "text": "A)\tMột số ít lĩnh vực cơ bản của đời sống con người."
      },
      {
        "id": "q-A7-26-b",
        "text": "B)\tLĩnh vực kinh tế, vì kinh tế tạo ra của cải."
      },
      {
        "id": "q-A7-26-c",
        "text": "C)\tNhiều lĩnh vực của đời sống xã hội."
      }
    ],
    "correctOptionId": "q-A7-26-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-27",
    "courseId": "nat-def-1",
    "question": "Mối đe dọa của An ninh truyền thống chủ yếu đến từ đâu?",
    "options": [
      {
        "id": "q-A7-27-a",
        "text": "A)\tTừ mối quan hệ giữa các quốc gia."
      },
      {
        "id": "q-A7-27-b",
        "text": "B)\tTừ bên trong nội bộ quốc gia."
      },
      {
        "id": "q-A7-27-c",
        "text": "C)\tTừ bên trong và bên ngoài quốc gia."
      }
    ],
    "correctOptionId": "q-A7-27-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-28",
    "courseId": "nat-def-1",
    "question": "Đâu là mối đe dọa chủ yếu của An ninh phi truyền thống?",
    "options": [
      {
        "id": "q-A7-28-a",
        "text": "A)\tTừ bên trong và bên ngoài quốc gia."
      },
      {
        "id": "q-A7-28-b",
        "text": "B)\tTừ bên trong khu vực quốc gia."
      },
      {
        "id": "q-A7-28-c",
        "text": "C)\tBên ngoài biên giới quốc gia."
      }
    ],
    "correctOptionId": "q-A7-28-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-29",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Ứng phó với An ninh truyền thống nhấn mạnh biện pháp...”?",
    "options": [
      {
        "id": "q-A7-29-a",
        "text": "A)\tChính trị, ngoại giao, quân sự."
      },
      {
        "id": "q-A7-29-b",
        "text": "B)\tNgoại giao, quân sự."
      },
      {
        "id": "q-A7-29-c",
        "text": "C)\tQuân sự."
      }
    ],
    "correctOptionId": "q-A7-29-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-30",
    "courseId": "nat-def-1",
    "question": "Có mấy mối de dọa An ninh phi truyền thống chủ yếu?",
    "options": [
      {
        "id": "q-A7-30-a",
        "text": "A)\t5."
      },
      {
        "id": "q-A7-30-b",
        "text": "B)\t6."
      },
      {
        "id": "q-A7-30-c",
        "text": "C)\t7."
      }
    ],
    "correctOptionId": "q-A7-30-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-31",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là mối đe dọa An ninh phi truyền thống?",
    "options": [
      {
        "id": "q-A7-31-a",
        "text": "A)\tMạng lưới tội phạm có tổ chức, xuyên quốc gia."
      },
      {
        "id": "q-A7-31-b",
        "text": "B)\tVấn đề tự do tín ngưỡng."
      },
      {
        "id": "q-A7-31-c",
        "text": "C)\tAn ninh tôn giáo, dân tộc."
      }
    ],
    "correctOptionId": "q-A7-31-b",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-32",
    "courseId": "nat-def-1",
    "question": "Tội phạm nào là mối đe dọa chính của An ninh phi truyền thống?",
    "options": [
      {
        "id": "q-A7-32-a",
        "text": "A)\tXâm phạm an ninh quốc gia."
      },
      {
        "id": "q-A7-32-b",
        "text": "B)\tChống đối chính quyền nhân dân."
      },
      {
        "id": "q-A7-32-c",
        "text": "C)\tTội phạm công nghệ cao; ma túy; rửa tiền."
      }
    ],
    "correctOptionId": "q-A7-32-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-33",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “ … được coi là một mối đe dọa An ninh phi truyền thống chủ yếu”?",
    "options": [
      {
        "id": "q-A7-33-a",
        "text": "A)\tAn ninh tôn giáo, dân tộc."
      },
      {
        "id": "q-A7-33-b",
        "text": "B)\tVấn đề tín ngưỡng."
      },
      {
        "id": "q-A7-33-c",
        "text": "C)\tVấn đề dân chủ, nhân quyền."
      }
    ],
    "correctOptionId": "q-A7-33-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-34",
    "courseId": "nat-def-1",
    "question": "Có mấy ảnh hưởng của mối đe dọa An ninh phi truyền thống đối với Việt Nam hiện nay?",
    "options": [
      {
        "id": "q-A7-34-a",
        "text": "A)\t5."
      },
      {
        "id": "q-A7-34-b",
        "text": "B)\t6."
      },
      {
        "id": "q-A7-34-c",
        "text": "C)\t7."
      }
    ],
    "correctOptionId": "q-A7-34-b",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-35",
    "courseId": "nat-def-1",
    "question": "Đâu là ảnh hưởng chủ yếu của mối đe dọa An ninh phi truyền thống đến quốc gia?",
    "options": [
      {
        "id": "q-A7-35-a",
        "text": "A)\tẢnh hưởng đến an ninh quốc gia."
      },
      {
        "id": "q-A7-35-b",
        "text": "B)\tẢnh hưởng đến biên giới quốc gia."
      },
      {
        "id": "q-A7-35-c",
        "text": "C)\tẢnh hưởng đến chủ quyền biển, đảo."
      }
    ],
    "correctOptionId": "q-A7-35-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-36",
    "courseId": "nat-def-1",
    "question": "Có mấy mối đe dọa An ninh phi truyền thống đang tác động mạnh mẽ đối với An ninh quốc gia nước ta?",
    "options": [
      {
        "id": "q-A7-36-a",
        "text": "A)\t4."
      },
      {
        "id": "q-A7-36-b",
        "text": "B)\t5."
      },
      {
        "id": "q-A7-36-c",
        "text": "C)\t6."
      }
    ],
    "correctOptionId": "q-A7-36-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-37",
    "courseId": "nat-def-1",
    "question": "Trong các mối đe dọa sau đây ở Việt Nam, mối đe dọa nào là lớn nhất?",
    "options": [
      {
        "id": "q-A7-37-a",
        "text": "A)\tTội phạm công nghệ cao."
      },
      {
        "id": "q-A7-37-b",
        "text": "B)\tAn ninh dân tộc."
      },
      {
        "id": "q-A7-37-c",
        "text": "C)\tKhủng bố."
      }
    ],
    "correctOptionId": "q-A7-37-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-38",
    "courseId": "nat-def-1",
    "question": "Trong các mối đe dọa sau đây ở Việt Nam, mối đe dọa nào là nhỏ nhất?",
    "options": [
      {
        "id": "q-A7-38-a",
        "text": "A)\tAn ninh an toàn thông tin."
      },
      {
        "id": "q-A7-38-b",
        "text": "B)\tAn ninh tôn giáo."
      },
      {
        "id": "q-A7-38-c",
        "text": "C)\tAn ninh khí hậu."
      }
    ],
    "correctOptionId": "q-A7-38-b",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-39",
    "courseId": "nat-def-1",
    "question": "Hiện nay, để chống phá cách mạng nước ta, các thế lực thù địch coi “vấn đề kinh tế” là công cụ phương tiện như thế nào?",
    "options": [
      {
        "id": "q-A7-39-a",
        "text": "A)\tLà khâu đột phá."
      },
      {
        "id": "q-A7-39-b",
        "text": "B)\tLà mũi nhọn."
      },
      {
        "id": "q-A7-39-c",
        "text": "C)\tLà ngòi nổ."
      }
    ],
    "correctOptionId": "q-A7-39-b",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-40",
    "courseId": "nat-def-1",
    "question": "Hiện nay, để chống phá cách mạng nước ta, các thế lực thù địch coi “vấn đề ngoại giao” là công cụ phương tiện như thế nào?",
    "options": [
      {
        "id": "q-A7-40-a",
        "text": "A)\tLà mũi nhọn."
      },
      {
        "id": "q-A7-40-b",
        "text": "B)\tLà ngòi nổ."
      },
      {
        "id": "q-A7-40-c",
        "text": "C)\tLà hỗ trợ hậu thuẫn."
      }
    ],
    "correctOptionId": "q-A7-40-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-41",
    "courseId": "nat-def-1",
    "question": "Hiện nay, để chống phá cách mạng nước ta, các thế lực thù địch coi “vấn đề dân tộc, tôn giáo” là công cụ phương tiện như thế nào?",
    "options": [
      {
        "id": "q-A7-41-a",
        "text": "A)\tLà khâu đột phá."
      },
      {
        "id": "q-A7-41-b",
        "text": "B)\tLà mũi nhọn."
      },
      {
        "id": "q-A7-41-c",
        "text": "C)\tLà ngòi nổ."
      }
    ],
    "correctOptionId": "q-A7-41-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-42",
    "courseId": "nat-def-1",
    "question": "Hiện nay, để chống phá cách mạng nước ta, các thế lực thù địch coi “vấn đề chính trị, tư tưởng” là công cụ phương tiện như thế nào?",
    "options": [
      {
        "id": "q-A7-42-a",
        "text": "A)\tLà khâu đột phá."
      },
      {
        "id": "q-A7-42-b",
        "text": "B)\tLà mũi nhọn."
      },
      {
        "id": "q-A7-42-c",
        "text": "C)\tLà ngòi nổ."
      }
    ],
    "correctOptionId": "q-A7-42-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-43",
    "courseId": "nat-def-1",
    "question": "Cho 3 mối đe dọa An ninh phi truyền thống: 1. Vấn đề an ninh tiền tệ; 2. Vấn đề an ninh dân tộc; 3. Vấn đề tội phạm. Mối đe dọa nào là lớn nhất đối với Việt Nam hiện nay?",
    "options": [
      {
        "id": "q-A7-43-a",
        "text": "A)\t1."
      },
      {
        "id": "q-A7-43-b",
        "text": "B)\t2."
      },
      {
        "id": "q-A7-43-c",
        "text": "C)\t3."
      }
    ],
    "correctOptionId": "q-A7-43-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-44",
    "courseId": "nat-def-1",
    "question": "Cho 3 mối đe dọa An ninh phi truyền thống: 1. Vấn đề an ninh an toàn thông tin; 2. dịch bệnh; 3. Vấn đề an ninh lương thực. Mối đe dọa nào là nhỏ nhất đối với Việt Nam hiện nay?",
    "options": [
      {
        "id": "q-A7-44-a",
        "text": "A)\t1."
      },
      {
        "id": "q-A7-44-b",
        "text": "B)\t2."
      },
      {
        "id": "q-A7-44-c",
        "text": "C)\t3."
      }
    ],
    "correctOptionId": "q-A7-44-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-45",
    "courseId": "nat-def-1",
    "question": "Cho 3 mối đe dọa An ninh phi truyền thống: 1. Vấn đề an ninh kinh tế; 2. Vấn đề an ninh tôn giáo; 3. Vấn đề khủng bố. Mối đe dọa nào là nhỏ nhất đối với Việt Nam hiện nay?",
    "options": [
      {
        "id": "q-A7-45-a",
        "text": "A)\t1."
      },
      {
        "id": "q-A7-45-b",
        "text": "B)\t2."
      },
      {
        "id": "q-A7-45-c",
        "text": "C)\t3."
      }
    ],
    "correctOptionId": "q-A7-45-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-46",
    "courseId": "nat-def-1",
    "question": "Cho 3 mối đe dọa An ninh phi truyền thống: 1. Vấn đề tội phạm công nghệ cao; 2. Vấn đề dịch bệnh; 3. Vấn đề an ninh nguồn nước. Mối đe dọa nào là lớn nhất đối với Việt Nam hiện nay?",
    "options": [
      {
        "id": "q-A7-46-a",
        "text": "A)\t1."
      },
      {
        "id": "q-A7-46-b",
        "text": "B)\t2."
      },
      {
        "id": "q-A7-46-c",
        "text": "C)\t3."
      }
    ],
    "correctOptionId": "q-A7-46-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-47",
    "courseId": "nat-def-1",
    "question": "Đâu được coi là ảnh hưởng của mối đe dọa An ninh phi truyền thống đối với Việt Nam hiện nay?",
    "options": [
      {
        "id": "q-A7-47-a",
        "text": "A)\tẢnh hưởng đến thể chế hiến pháp."
      },
      {
        "id": "q-A7-47-b",
        "text": "B)\tẢnh hưởng đến thể chế chính trị."
      },
      {
        "id": "q-A7-47-c",
        "text": "C)\tẢnh hưởng đến thể chế pháp luật."
      }
    ],
    "correctOptionId": "q-A7-47-b",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-48",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “... được coi là một vấn đề ảnh hưởng của mối đe dọa An ninh phi truyền thống”?",
    "options": [
      {
        "id": "q-A7-48-a",
        "text": "A)\tKinh tế."
      },
      {
        "id": "q-A7-48-b",
        "text": "B)\tThương mại."
      },
      {
        "id": "q-A7-48-c",
        "text": "C)\tĐầu tư."
      }
    ],
    "correctOptionId": "q-A7-48-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-49",
    "courseId": "nat-def-1",
    "question": "Ảnh hưởng của mối đe dọa An ninh phi truyền thống đến đâu?",
    "options": [
      {
        "id": "q-A7-49-a",
        "text": "A)\tĐến môi trường."
      },
      {
        "id": "q-A7-49-b",
        "text": "B)\tĐến môi trường mặt đất."
      },
      {
        "id": "q-A7-49-c",
        "text": "C)\tĐến môi trường mặt nước."
      }
    ],
    "correctOptionId": "q-A7-49-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-50",
    "courseId": "nat-def-1",
    "question": "Ảnh hưởng của mối đe dọa An ninh phi truyền thống đến với lực lượng nào là chủ yếu?",
    "options": [
      {
        "id": "q-A7-50-a",
        "text": "A)\tCông an."
      },
      {
        "id": "q-A7-50-b",
        "text": "B)\tDân quân tự vệ."
      },
      {
        "id": "q-A7-50-c",
        "text": "C)\tQuốc phòng."
      }
    ],
    "correctOptionId": "q-A7-50-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-51",
    "courseId": "nat-def-1",
    "question": "Đảng ta đề ra mấy quan điểm ứng phó với các mối đe dọa An ninh phi truyền thống?",
    "options": [
      {
        "id": "q-A7-51-a",
        "text": "A)\t2."
      },
      {
        "id": "q-A7-51-b",
        "text": "B)\t3."
      },
      {
        "id": "q-A7-51-c",
        "text": "C)\t4."
      }
    ],
    "correctOptionId": "q-A7-51-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-52",
    "courseId": "nat-def-1",
    "question": "Việt Nam đề cập đến các mối đe dọa An ninh phi truyền thống là từ Văn kiện Đại hội Đại biểu toàn quốc lần thứ mấy?",
    "options": [
      {
        "id": "q-A7-52-a",
        "text": "A)\tVI."
      },
      {
        "id": "q-A7-52-b",
        "text": "B)\tVII."
      },
      {
        "id": "q-A7-52-c",
        "text": "C)\tVIII."
      }
    ],
    "correctOptionId": "q-A7-52-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-53",
    "courseId": "nat-def-1",
    "question": "Thuật ngữ “An ninh phi truyền thống” được Đảng ta sử dụng từ Đại hội mấy?",
    "options": [
      {
        "id": "q-A7-53-a",
        "text": "A)\tIX."
      },
      {
        "id": "q-A7-53-b",
        "text": "B)\tX."
      },
      {
        "id": "q-A7-53-c",
        "text": "C)\tXI."
      }
    ],
    "correctOptionId": "q-A7-53-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-54",
    "courseId": "nat-def-1",
    "question": "Văn kiện Đảng nào dưới đây chính thức đặt vấn đề “An ninh phi truyền thống” bên cạnh “An ninh truyền thống”?",
    "options": [
      {
        "id": "q-A7-54-a",
        "text": "A)\tVăn kiện Đảng X."
      },
      {
        "id": "q-A7-54-b",
        "text": "B)\tVăn kiện Đảng XIII."
      },
      {
        "id": "q-A7-54-c",
        "text": "C)\tVăn kiện Đảng XII."
      }
    ],
    "correctOptionId": "q-A7-54-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-55",
    "courseId": "nat-def-1",
    "question": "Phòng ngừa, ứng phó với các mối đe dọa An ninh phi truyền thống là nhiệm vụ như thế nào?",
    "options": [
      {
        "id": "q-A7-55-a",
        "text": "A)\tRất to lớn."
      },
      {
        "id": "q-A7-55-b",
        "text": "B)\tVô cùng to lớn."
      },
      {
        "id": "q-A7-55-c",
        "text": "C)\tTrọng yếu, thường xuyên."
      }
    ],
    "correctOptionId": "q-A7-55-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-56",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Phòng ngừa, ứng phó với các mối đe dọa An ninh phi truyền thống là nhiệm vụ ... của Hệ thống chính trị và Nhân dân”?",
    "options": [
      {
        "id": "q-A7-56-a",
        "text": "A)\tCần phải được quan tâm."
      },
      {
        "id": "q-A7-56-b",
        "text": "B)\tCần phải được chú trọng."
      },
      {
        "id": "q-A7-56-c",
        "text": "C)\tTrọng yếu, thường xuyên."
      }
    ],
    "correctOptionId": "q-A7-56-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-57",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Những mối đe dọa An ninh phi truyền thống được xác định là đối tượng ... của Chiến lược an ninh quốc gia”?",
    "options": [
      {
        "id": "q-A7-57-a",
        "text": "A)\tQuan trọng."
      },
      {
        "id": "q-A7-57-b",
        "text": "B)\tRất lớn."
      },
      {
        "id": "q-A7-57-c",
        "text": "C)\tNguy hiểm."
      }
    ],
    "correctOptionId": "q-A7-57-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-58",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Phòng ngừa, ứng phó với thách thức An ninh phi truyền thống là vấn đề ... của quốc gia”?",
    "options": [
      {
        "id": "q-A7-58-a",
        "text": "A)\tChiến lược."
      },
      {
        "id": "q-A7-58-b",
        "text": "B)\tSách lược."
      },
      {
        "id": "q-A7-58-c",
        "text": "C)\tBức thiết."
      }
    ],
    "correctOptionId": "q-A7-58-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-59",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Chủ động, ... hợp tác quốc tế trong phòng ngừa, ứng phó với những mối đe dọa An ninh phi truyền thống”?",
    "options": [
      {
        "id": "q-A7-59-a",
        "text": "A)\tĐa phương hóa."
      },
      {
        "id": "q-A7-59-b",
        "text": "B)\tLiên hệ."
      },
      {
        "id": "q-A7-59-c",
        "text": "C)\tTích cực."
      }
    ],
    "correctOptionId": "q-A7-59-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-60",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Chủ động, tích cực hợp tác... trong phòng ngừa, ứng phó với những mối đe dọa An ninh phi truyền thống”?",
    "options": [
      {
        "id": "q-A7-60-a",
        "text": "A)\tVới các nước anh em."
      },
      {
        "id": "q-A7-60-b",
        "text": "B)\tVới các nước láng giềng."
      },
      {
        "id": "q-A7-60-c",
        "text": "C)\tQuốc tế."
      }
    ],
    "correctOptionId": "q-A7-60-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-61",
    "courseId": "nat-def-1",
    "question": "Có mấy nội dung để thực hiện quan điểm của Đảng ta, về hợp tác quốc tế trong phòng ngừa, ứng phó với các mối đe dọa An ninh phi truyền thống?",
    "options": [
      {
        "id": "q-A7-61-a",
        "text": "A)\t3."
      },
      {
        "id": "q-A7-61-b",
        "text": "B)\t4."
      },
      {
        "id": "q-A7-61-c",
        "text": "C)\t5."
      }
    ],
    "correctOptionId": "q-A7-61-b",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-62",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Hợp tác quốc tế trong phòng ngừa, ứng phó với các mối đe dọa An ninh phi truyền thống là...”?",
    "options": [
      {
        "id": "q-A7-62-a",
        "text": "A)\tVấn đề chiến lược."
      },
      {
        "id": "q-A7-62-b",
        "text": "B)\tVấn đề cấp bách."
      },
      {
        "id": "q-A7-62-c",
        "text": "C)\tTất yếu khách quan."
      }
    ],
    "correctOptionId": "q-A7-62-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-63",
    "courseId": "nat-def-1",
    "question": "Hợp tác quốc tế trong phòng ngừa, ứng phó với các mối đe dọa An ninh phi truyền thống phải trên tinh thần như thế nào?",
    "options": [
      {
        "id": "q-A7-63-a",
        "text": "A)\tTrách nhiệm."
      },
      {
        "id": "q-A7-63-b",
        "text": "B)\tCùng có lợi."
      },
      {
        "id": "q-A7-63-c",
        "text": "C)\tTin tưởng, trách nhiệm, cùng có lợi."
      }
    ],
    "correctOptionId": "q-A7-63-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-64",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Kiên quyết đấu tranh làm thất bại mọi âm mưu, hành động của ... lợi dụng sự hợp tác trong phòng ngừa, ứng phó với các mối đe dọa An ninh phi truyền thống”?",
    "options": [
      {
        "id": "q-A7-64-a",
        "text": "A)\tCác cường quốc."
      },
      {
        "id": "q-A7-64-b",
        "text": "B)\tCác nước tư bản."
      },
      {
        "id": "q-A7-64-c",
        "text": "C)\tCác thế lực thù địch."
      }
    ],
    "correctOptionId": "q-A7-64-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-65",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Việt Nam xác định trước hết phải ... giải quyết các vấn đề An ninh phi truyền thống là chính”?",
    "options": [
      {
        "id": "q-A7-65-a",
        "text": "A)\tHợp tác với các nước trong khu vực."
      },
      {
        "id": "q-A7-65-b",
        "text": "B)\tNhờ sự giúp đỡ của các cường quốc."
      },
      {
        "id": "q-A7-65-c",
        "text": "C)\tTự mình."
      }
    ],
    "correctOptionId": "q-A7-65-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-66",
    "courseId": "nat-def-1",
    "question": "Có mấy giải pháp để ứng phó với các mối đe dọa An ninh phi truyền thống?",
    "options": [
      {
        "id": "q-A7-66-a",
        "text": "A)\t3."
      },
      {
        "id": "q-A7-66-b",
        "text": "B)\t4."
      },
      {
        "id": "q-A7-66-c",
        "text": "C)\t5."
      }
    ],
    "correctOptionId": "q-A7-66-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-67",
    "courseId": "nat-def-1",
    "question": "Trong các giải pháp sau đây, giải pháp nào không phải là giải pháp ứng phó với các mối đe dọa An ninh phi truyền thống?",
    "options": [
      {
        "id": "q-A7-67-a",
        "text": "A)\tChủ động, tích cực phòng ngừa, ứng phó với các mối đe dọa."
      },
      {
        "id": "q-A7-67-b",
        "text": "B)\tPhát huy sức mạnh tổng hợp của hệ thống chính trị và toàn xã hội."
      },
      {
        "id": "q-A7-67-c",
        "text": "C)\tSẵn sàng sử dụng Quân đội để tiến hành các hoạt động quân sự."
      }
    ],
    "correctOptionId": "q-A7-67-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-68",
    "courseId": "nat-def-1",
    "question": "Giải pháp ứng phó với các mối đe dọa An ninh phi truyền thống là: “Nâng cao ... về các mối đe dọa An ninh phi truyền thống”?",
    "options": [
      {
        "id": "q-A7-68-a",
        "text": "A)\tNhận thức."
      },
      {
        "id": "q-A7-68-b",
        "text": "B)\tDự báo."
      },
      {
        "id": "q-A7-68-c",
        "text": "C)\tTính chủ động."
      }
    ],
    "correctOptionId": "q-A7-68-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-69",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau: “Chủ động, tích cực hợp tác trong việc ứng phó với những thách thức An ninh phi truyền thống, trên cơ sở giữ vững..., phát huy tối đa nội lực”?",
    "options": [
      {
        "id": "q-A7-69-a",
        "text": "A)\tĐộc lập tự chủ."
      },
      {
        "id": "q-A7-69-b",
        "text": "B)\tChủ quyền lãnh thổ."
      },
      {
        "id": "q-A7-69-c",
        "text": "C)\tAn ninh quốc gia."
      }
    ],
    "correctOptionId": "q-A7-69-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-70",
    "courseId": "nat-def-1",
    "question": "Có thể huy động nguồn lực tài chính để ứng phó với các mối đe dọa An ninh phi truyền thống từ những nguồn nào?",
    "options": [
      {
        "id": "q-A7-70-a",
        "text": "A)\tTài chính doanh nghiệp."
      },
      {
        "id": "q-A7-70-b",
        "text": "B)\tTừ quan hệ đối tác công - tư."
      },
      {
        "id": "q-A7-70-c",
        "text": "C)\tNgân sách Nhà nước, tài chính doanh nghiệp, từ quan hệ đối tác công - tư, từ nguồn xã hội hóa."
      }
    ],
    "correctOptionId": "q-A7-70-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-71",
    "courseId": "nat-def-1",
    "question": "Đâu là nguồn tài chính cơ bản để sử dụng ứng phó với các mối đe dọa An ninh phi truyền thống?",
    "options": [
      {
        "id": "q-A7-71-a",
        "text": "A)\tNgân sách Nhà nước."
      },
      {
        "id": "q-A7-71-b",
        "text": "B)\tTài chính doanh nghiệp."
      },
      {
        "id": "q-A7-71-c",
        "text": "C)\tTừ quan hệ đối tác công - tư."
      }
    ],
    "correctOptionId": "q-A7-71-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-72",
    "courseId": "nat-def-1",
    "question": "Khi ứng phó với các mối đe dọa An ninh phi truyền thống, thường sử dụng tài chính từ những nguồn nào?",
    "options": [
      {
        "id": "q-A7-72-a",
        "text": "A)\tTài chính xã hội hóa."
      },
      {
        "id": "q-A7-72-b",
        "text": "B)\tTài chính quốc tế."
      },
      {
        "id": "q-A7-72-c",
        "text": "C)\tCả B và C."
      }
    ],
    "correctOptionId": "q-A7-72-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-73",
    "courseId": "nat-def-1",
    "question": "Vấn đề nào không thuộc An ninh phi truyền thống?",
    "options": [
      {
        "id": "q-A7-73-a",
        "text": "A)\tAn ninh tôn giáo."
      },
      {
        "id": "q-A7-73-b",
        "text": "B)\tAn ninh dân tộc."
      },
      {
        "id": "q-A7-73-c",
        "text": "C)\tAn ninh dân số."
      }
    ],
    "correctOptionId": "q-A7-73-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-74",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau đây: “An ninh phi truyền thống” xuất hiện … “An ninh truyền thống”?",
    "options": [
      {
        "id": "q-A7-74-a",
        "text": "A)\tSớm hơn."
      },
      {
        "id": "q-A7-74-b",
        "text": "B)\tSong song."
      },
      {
        "id": "q-A7-74-c",
        "text": "C)\tMuộn hơn."
      }
    ],
    "correctOptionId": "q-A7-74-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-75",
    "courseId": "nat-def-1",
    "question": "Để ứng phó với các mối đe dọa An ninh phi truyền thống, Đảng ta xác định: “Chủ động ... với thách thức An ninh phi truyền thống, không để bị động bất ngờ trong mọi tình huống”?",
    "options": [
      {
        "id": "q-A7-75-a",
        "text": "A)\tPhòng ngừa, ngăn chặn, ứng phó."
      },
      {
        "id": "q-A7-75-b",
        "text": "B)\tPhòng ngừa tốt."
      },
      {
        "id": "q-A7-75-c",
        "text": "C)\tNgăn chặn tốt."
      }
    ],
    "correctOptionId": "q-A7-75-a",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-76",
    "courseId": "nat-def-1",
    "question": "Việt Nam bắt đầu đưa khái niệm “An ninh môi trường” vào Luật nào?",
    "options": [
      {
        "id": "q-A7-76-a",
        "text": "A)\tLuật Lâm nghiệp."
      },
      {
        "id": "q-A7-76-b",
        "text": "B)\tLuật Khoáng sản."
      },
      {
        "id": "q-A7-76-c",
        "text": "C)\tLuật Bảo vệ môi trường."
      }
    ],
    "correctOptionId": "q-A7-76-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-77",
    "courseId": "nat-def-1",
    "question": "Việt Nam bắt đầu đưa khái niệm “An ninh môi trường” vào Luật Bảo vệ môi trường từ năm nào?",
    "options": [
      {
        "id": "q-A7-77-a",
        "text": "A)\t2012."
      },
      {
        "id": "q-A7-77-b",
        "text": "B)\t2013."
      },
      {
        "id": "q-A7-77-c",
        "text": "C)\t2014."
      }
    ],
    "correctOptionId": "q-A7-77-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-78",
    "courseId": "nat-def-1",
    "question": "Tính đến nay, ở Việt Nam, đã có “Tổ chức tội phạm khủng bố” tiến hành các hoạt động phá hoại hay chưa?",
    "options": [
      {
        "id": "q-A7-78-a",
        "text": "A)\tChưa từng có trên lãnh thổ."
      },
      {
        "id": "q-A7-78-b",
        "text": "B)\tĐã từng xuất hiện và trở thành một mối nguy cơ."
      },
      {
        "id": "q-A7-78-c",
        "text": "C)\tĐang tồn tại và ta chưa khắc phục được."
      }
    ],
    "correctOptionId": "q-A7-78-b",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-79",
    "courseId": "nat-def-1",
    "question": "Cho các vấn đề An ninh phi truyền thống sau đây: “Cạn kiệt tài nguyên; khủng hoảng tài chính tiền tệ; buôn lậu ma túy; dịch bệnh...”. Đâu là vấn đề có tính chất “bạo lực phi quân sự”?",
    "options": [
      {
        "id": "q-A7-79-a",
        "text": "A)\tCạn kiệt tài nguyên."
      },
      {
        "id": "q-A7-79-b",
        "text": "B)\tKhủng hoảng tài chính tiền tệ."
      },
      {
        "id": "q-A7-79-c",
        "text": "C)\tBuôn lậu ma túy."
      }
    ],
    "correctOptionId": "q-A7-79-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-A7-80",
    "courseId": "nat-def-1",
    "question": "Cho các vấn đề An ninh phi truyền thống sau đây: Buôn lậu ma túy; tội phạm có tổ chức; an ninh nguồn nước...”. Đâu là vấn đề có tính chất “phi bạo lực”?",
    "options": [
      {
        "id": "q-A7-80-a",
        "text": "A)\tBuôn lậu ma túy."
      },
      {
        "id": "q-A7-80-b",
        "text": "B)\tTội phạm có tổ chức."
      },
      {
        "id": "q-A7-80-c",
        "text": "C)\tAn ninh nguồn nước."
      }
    ],
    "correctOptionId": "q-A7-80-c",
    "topicId": "A7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-1",
    "courseId": "nat-def-1",
    "question": "Mác - Ăngghen phân chia tính chất xã hội của chiến tranh như thế nào?",
    "options": [
      {
        "id": "q-D1-1-a",
        "text": "A)\tChiến tranh cách mạng và chiến tranh phản cách mạng"
      },
      {
        "id": "q-D1-1-b",
        "text": "B)\tChiến tranh chính nghĩa và chiến tranh phi nghĩa"
      },
      {
        "id": "q-D1-1-c",
        "text": "C)\tChiến tranh tiến bộ và chiến tranh phản động"
      }
    ],
    "correctOptionId": "q-D1-1-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-2",
    "courseId": "nat-def-1",
    "question": "Theo quan điểm chủ nghĩa Mác - Lênin, đặc trưng của chiến tranh là gì?",
    "options": [
      {
        "id": "q-D1-2-a",
        "text": "A)\tĐấu tranh vũ trang"
      },
      {
        "id": "q-D1-2-b",
        "text": "B)\tĐấu tranh quân sự và ngoại giao"
      },
      {
        "id": "q-D1-2-c",
        "text": "C)\tĐấu tranh quân sự, chính trị và ngoại giao."
      }
    ],
    "correctOptionId": "q-D1-2-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-3",
    "courseId": "nat-def-1",
    "question": "Trong hội nghị Véc-Xây, Hồ Chí Minh đã vạch trần những nội dung gì?",
    "options": [
      {
        "id": "q-D1-3-a",
        "text": "A)\tVạch trần bản chất của chế độ thực dân Pháp"
      },
      {
        "id": "q-D1-3-b",
        "text": "B)\tVạch tội ác của chế độ thực dân Pháp"
      },
      {
        "id": "q-D1-3-c",
        "text": "C)\tVạch trần chiến tranh cướp bóc của chủ nghĩa thực dân Pháp"
      }
    ],
    "correctOptionId": "q-D1-3-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-4",
    "courseId": "nat-def-1",
    "question": "Trong sức mạnh bảo vệ Tổ quốc, Bác đặc biệt coi trọng yếu tố nào?",
    "options": [
      {
        "id": "q-D1-4-a",
        "text": "A)\tSức mạnh nhân dân, sức mạnh lòng dân."
      },
      {
        "id": "q-D1-4-b",
        "text": "B)\tTruyền thống yêu nước của dân tộc"
      },
      {
        "id": "q-D1-4-c",
        "text": "C)\tSức mạnh chính trị tinh thần"
      }
    ],
    "correctOptionId": "q-D1-4-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-5",
    "courseId": "nat-def-1",
    "question": "Hồ Chí Minh xác định tính chất xã hội của chiến tranh như thế nào?",
    "options": [
      {
        "id": "q-D1-5-a",
        "text": "A)\tChính nghĩa, phi nghĩa"
      },
      {
        "id": "q-D1-5-b",
        "text": "B)\tXâm lược và tự vệ"
      },
      {
        "id": "q-D1-5-c",
        "text": "C)\tXâm lược, phản động và tự vệ, cách mạng"
      }
    ],
    "correctOptionId": "q-D1-5-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-6",
    "courseId": "nat-def-1",
    "question": "Quan điểm của Hồ Chí Minh về phương pháp đấu tranh cách mạng chủ yếu là gì?",
    "options": [
      {
        "id": "q-D1-6-a",
        "text": "A)\tĐấu tranh chính trị, ngoại giao giành thắng lợi đỡ tổn thất"
      },
      {
        "id": "q-D1-6-b",
        "text": "B)\tĐấu tranh bằng phương pháp hoà bình tránh đổ máu"
      },
      {
        "id": "q-D1-6-c",
        "text": "C)\tDùng bạo lực cách mạng chống lại bạo lực phản cách mạng"
      }
    ],
    "correctOptionId": "q-D1-6-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-7",
    "courseId": "nat-def-1",
    "question": "Theo quan điểm của chủ nghĩa Mác - Lênin về nguồn gốc ra đời quân đội như thế nào?",
    "options": [
      {
        "id": "q-D1-7-a",
        "text": "A)\tKhi xuất hiện chế độ tư hữu về tư liệu sản xuất và sự đối kháng giai cấp trong xã hội"
      },
      {
        "id": "q-D1-7-b",
        "text": "B)\tQuân đội ra đời là sản phẩm tất yếu tự nhiên thuần tuý của xã hội loài người"
      },
      {
        "id": "q-D1-7-c",
        "text": "C)\tQuân đội là sản phẩm tất yếu tự nhiên, xuất hiện cùng sự xuất hiện của loài người."
      }
    ],
    "correctOptionId": "q-D1-7-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-8",
    "courseId": "nat-def-1",
    "question": "Theo Tư tưởng Hồ Chí Minh, Quân Đội ta có những chức năng cơ bản nào sau đây?",
    "options": [
      {
        "id": "q-D1-8-a",
        "text": "A)\tHuấn luyện, chiến đấu và công tác."
      },
      {
        "id": "q-D1-8-b",
        "text": "B)\tChiến đấu, công tác và lao động sản xuất."
      },
      {
        "id": "q-D1-8-c",
        "text": "C)\tHuấn luyện, sẵn sàng chiến đấu và chiến đấu."
      }
    ],
    "correctOptionId": "q-D1-8-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-9",
    "courseId": "nat-def-1",
    "question": "Chủ tịch Hồ Chí Minh khẳng định chiến tranh giải phóng dân tộc của Nhân dân ta là gì?",
    "options": [
      {
        "id": "q-D1-9-a",
        "text": "A)\tTrường kỳ kháng chiến giành thắng lợi"
      },
      {
        "id": "q-D1-9-b",
        "text": "B)\tChiến tranh toàn dân, toàn diện"
      },
      {
        "id": "q-D1-9-c",
        "text": "C)\tChiến tranh nhân dân dưới sự lãnh đạo của Đảng"
      }
    ],
    "correctOptionId": "q-D1-9-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-10",
    "courseId": "nat-def-1",
    "question": "Đâu là người đã chỉ rõ chiến tranh trở thành “bạn đường” của mọi chế độ tư hữu.",
    "options": [
      {
        "id": "q-D1-10-a",
        "text": "A)\tV.I. Lênin"
      },
      {
        "id": "q-D1-10-b",
        "text": "B)\tC. Mác"
      },
      {
        "id": "q-D1-10-c",
        "text": "C)\tPh. Ăngghen"
      }
    ],
    "correctOptionId": "q-D1-10-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-11",
    "courseId": "nat-def-1",
    "question": "Chủ tịch Hồ Chí Minh xác định mục tiêu bảo vệ Tổ quốc XHCN là gì?",
    "options": [
      {
        "id": "q-D1-11-a",
        "text": "A)\tBảo vệ độc lập chủ quyền thống nhất toàn vẹn lãnh thổ"
      },
      {
        "id": "q-D1-11-b",
        "text": "B)\tBảo vệ độc lập dân tộc và chủ quyền quốc gia"
      },
      {
        "id": "q-D1-11-c",
        "text": "C)\tBảo vệ độc lập dân tộc và CNXH."
      }
    ],
    "correctOptionId": "q-D1-11-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-12",
    "courseId": "nat-def-1",
    "question": "Một trong những nội dung Tư tưởng Hồ Chí Minh về bảo vệ Tổ quốc?",
    "options": [
      {
        "id": "q-D1-12-a",
        "text": "A)\tLà qui luật tồn tại và phát triển của dân tộc ta."
      },
      {
        "id": "q-D1-12-b",
        "text": "B)\tLà tất yếu khách quan, là qui luật tồn tại và phát triển của dân tộc ta."
      },
      {
        "id": "q-D1-12-c",
        "text": "C)\tLà tất yếu khách quan, thể hiện ý chí quyết tâm của nhân dân ta"
      }
    ],
    "correctOptionId": "q-D1-12-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-13",
    "courseId": "nat-def-1",
    "question": "Theo quan điểm của chủ nghĩa Mác - Lênin, chiến tranh có nguồn gốc xuất hiện từ khi nào?",
    "options": [
      {
        "id": "q-D1-13-a",
        "text": "A)\tKhi xuất hiện chế độ nhà nước áp bức bóc lột"
      },
      {
        "id": "q-D1-13-b",
        "text": "B)\tKhi xuất hiện giai cấp áp bức bóc lột."
      },
      {
        "id": "q-D1-13-c",
        "text": "C)\tKhi xuất hiện chế độ tư hữu, giai cấp, nhà nước."
      }
    ],
    "correctOptionId": "q-D1-13-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-14",
    "courseId": "nat-def-1",
    "question": "Quan điểm của chủ nghĩa Mác-Lênin muốn loại trừ chiến tranh phải làm gì?",
    "options": [
      {
        "id": "q-D1-14-a",
        "text": "A)\tPhải xóa bỏ mầm mống của chiến tranh"
      },
      {
        "id": "q-D1-14-b",
        "text": "B)\tPhải xóa bỏ nguồn gốc sinh ra nó"
      },
      {
        "id": "q-D1-14-c",
        "text": "C)\tPhải xóa bỏ tình trạng chiến tranh"
      }
    ],
    "correctOptionId": "q-D1-14-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-15",
    "courseId": "nat-def-1",
    "question": "Tiền thân của Quân đội nhân dân Việt Nam có tên là gì?",
    "options": [
      {
        "id": "q-D1-15-a",
        "text": "A)\tĐội tuyên truyền Việt Nam giải phóng quân"
      },
      {
        "id": "q-D1-15-b",
        "text": "B)\tĐội giải phóng quân"
      },
      {
        "id": "q-D1-15-c",
        "text": "C)\tĐội Việt Nam tuyên truyền giải phóng quân"
      }
    ],
    "correctOptionId": "q-D1-15-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-16",
    "courseId": "nat-def-1",
    "question": "Trong chiến tranh, yếu tố nào quyết định thắng lợi trên chiến trường?",
    "options": [
      {
        "id": "q-D1-16-a",
        "text": "A)\tVũ khí hiện đại và phương tiện tốt quyết định."
      },
      {
        "id": "q-D1-16-b",
        "text": "B)\tCon người và vũ khí, con người là quyết định"
      },
      {
        "id": "q-D1-16-c",
        "text": "C)\tCon người và vũ khí, vũ khí là quyết định"
      }
    ],
    "correctOptionId": "q-D1-16-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-17",
    "courseId": "nat-def-1",
    "question": "Quan điểm chủ nghĩa Mác - Lênin về bản chất giai cấp của quân đội như thế nào?",
    "options": [
      {
        "id": "q-D1-17-a",
        "text": "A)\tMang bản chất của giai cấp công nhân và nhân dân lao động."
      },
      {
        "id": "q-D1-17-b",
        "text": "B)\tMang bản chất của giai cấp, của nhà nước đã tổ chức ra quân đội"
      },
      {
        "id": "q-D1-17-c",
        "text": "C)\tKhông mang bản chất của giai cấp nào"
      }
    ],
    "correctOptionId": "q-D1-17-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-18",
    "courseId": "nat-def-1",
    "question": "Trong chiến tranh, Hồ Chí Minh xác định mặt trận quân sự có vị trí như thế nào?",
    "options": [
      {
        "id": "q-D1-18-a",
        "text": "A)\tQuân sự là mặt trận có ý nghĩa chiến lược trong chiến tranh"
      },
      {
        "id": "q-D1-18-b",
        "text": "B)\tQuân sự là mặt trận quan trọng trong chiến tranh"
      },
      {
        "id": "q-D1-18-c",
        "text": "C)\tQuân sự là việc chủ chốt trong kháng chiến"
      }
    ],
    "correctOptionId": "q-D1-18-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-19",
    "courseId": "nat-def-1",
    "question": "Chọn từ thích hợp điền vào dấu ba chấm trong câu nói của Hồ Chí Minh về bạo lực cách mạng:\"Chế độ thực dân, tự bản thân nó đã là một hành động...\"?",
    "options": [
      {
        "id": "q-D1-19-a",
        "text": "A)\tLật đổ."
      },
      {
        "id": "q-D1-19-b",
        "text": "B)\tBạo lực"
      },
      {
        "id": "q-D1-19-c",
        "text": "C)\tĂn cướp"
      }
    ],
    "correctOptionId": "q-D1-19-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-20",
    "courseId": "nat-def-1",
    "question": "Theo quan điểm C.Ph.Claudơvít đặc trưng cơ bản của chiến tranh là gì?",
    "options": [
      {
        "id": "q-D1-20-a",
        "text": "A)\tSử dụng mọi biện pháp."
      },
      {
        "id": "q-D1-20-b",
        "text": "B)\tSử dụng sức mạnh"
      },
      {
        "id": "q-D1-20-c",
        "text": "C)\tSử dụng bạo lực."
      }
    ],
    "correctOptionId": "q-D1-20-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-21",
    "courseId": "nat-def-1",
    "question": "Theo quan điểm của Chủ nghĩa Mác Lê nin, nguồn gốc kinh tế có tác động gì đến sự xuất hiện, tồn tại của chiến tranh?",
    "options": [
      {
        "id": "q-D1-21-a",
        "text": "A)\tLà nguồn gốc sâu xa"
      },
      {
        "id": "q-D1-21-b",
        "text": "B)\tLà nguồn gốc trực tiếp"
      },
      {
        "id": "q-D1-21-c",
        "text": "C)\tLà nguồn gốc gián tiếp"
      }
    ],
    "correctOptionId": "q-D1-21-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-22",
    "courseId": "nat-def-1",
    "question": "Theo quan điểm của Chủ nghĩa Mác Lê nin, nguồn gốc xã hội có tác động gì đến sự xuất hiện, tồn tại của chiến tranh?.",
    "options": [
      {
        "id": "q-D1-22-a",
        "text": "A)\tLà nguồn gốc sâu xa"
      },
      {
        "id": "q-D1-22-b",
        "text": "B)\tLà nguồn gốc trực tiếp."
      },
      {
        "id": "q-D1-22-c",
        "text": "C)\tLà nguồn gốc gián tiếp"
      }
    ],
    "correctOptionId": "q-D1-22-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-23",
    "courseId": "nat-def-1",
    "question": "Câu nói: “Trong thời đại ngày nay còn chủ nghĩa đế quốc thì còn nguy cơ xảy ra chiến tranh...\" là của ai?",
    "options": [
      {
        "id": "q-D1-23-a",
        "text": "A)\tC.Ph Claudơvít"
      },
      {
        "id": "q-D1-23-b",
        "text": "B)\tV.I.Lênin"
      },
      {
        "id": "q-D1-23-c",
        "text": "C)\tPh. Ăngghen"
      }
    ],
    "correctOptionId": "q-D1-23-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-24",
    "courseId": "nat-def-1",
    "question": "Câu nói:\"Chiến tranh là sự tiếp tục của chính trị bằng biện pháp bạo lực là của ai?",
    "options": [
      {
        "id": "q-D1-24-a",
        "text": "A)\tCác Mác"
      },
      {
        "id": "q-D1-24-b",
        "text": "B)\tC. Ph Claudơít"
      },
      {
        "id": "q-D1-24-c",
        "text": "C)\tVI. Lênin"
      }
    ],
    "correctOptionId": "q-D1-24-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-25",
    "courseId": "nat-def-1",
    "question": "Câu nói \"Người Pháp khai hóa văn minh bằng rượu lậu, thuốc phiện\" là của ai?",
    "options": [
      {
        "id": "q-D1-25-a",
        "text": "A)\tVõ Nguyên Giáp."
      },
      {
        "id": "q-D1-25-b",
        "text": "B)\tPhạm Văn Đồng"
      },
      {
        "id": "q-D1-25-c",
        "text": "C)\tHồ Chí Minh"
      }
    ],
    "correctOptionId": "q-D1-25-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-26",
    "courseId": "nat-def-1",
    "question": "Chọn từ thích hợp điền vào dấu ba chấm trong lời nói của Hồ Chí Minh về chiến tranh nhân dân:\"Ai cũng phải...chống thực dân Pháp cứu nước\".",
    "options": [
      {
        "id": "q-D1-26-a",
        "text": "A)\tDũng cảm"
      },
      {
        "id": "q-D1-26-b",
        "text": "B)\tRa sức"
      },
      {
        "id": "q-D1-26-c",
        "text": "C)\tQuyết tâm"
      }
    ],
    "correctOptionId": "q-D1-26-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-27",
    "courseId": "nat-def-1",
    "question": "Khái niệm “Quân đội là một tập đoàn người vũ trang, có tổ chức do nhà nước xây dựng để dùng vào cuộc chiến tranh tiến công hoặc chiến tranh phòng ngự” là của ai?",
    "options": [
      {
        "id": "q-D1-27-a",
        "text": "A)\tC.Ph Claudơvít"
      },
      {
        "id": "q-D1-27-b",
        "text": "B)\tPh. Ăngghen"
      },
      {
        "id": "q-D1-27-c",
        "text": "C)\tV.I Lê Nin"
      }
    ],
    "correctOptionId": "q-D1-27-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-28",
    "courseId": "nat-def-1",
    "question": "Chọn từ thích hợp điền vào dấu ba chấm trong câu sau của Lênin:\"Chức năng cơ bản của quân đội đế quốc là tiến hành chiến tranh...\"",
    "options": [
      {
        "id": "q-D1-28-a",
        "text": "A)\tXâm lược"
      },
      {
        "id": "q-D1-28-b",
        "text": "B)\tHủy diệt"
      },
      {
        "id": "q-D1-28-c",
        "text": "C)\tKhủng bố"
      }
    ],
    "correctOptionId": "q-D1-28-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-29",
    "courseId": "nat-def-1",
    "question": "Thực chất quan điểm “phi chính trị hóa” quân đội của các học giả tư sản nhằm làm gì đối với quân đội?",
    "options": [
      {
        "id": "q-D1-29-a",
        "text": "A)\tSuy yếu sự lãnh đạo của Đảng Cộng sản đối với quân đội"
      },
      {
        "id": "q-D1-29-b",
        "text": "B)\tLàm giảm sức mạnh chiến đấu của quân đội"
      },
      {
        "id": "q-D1-29-c",
        "text": "C)\tLàm thoái hóa về chính trị tư tưởng của cán bộ đảng viên"
      }
    ],
    "correctOptionId": "q-D1-29-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-30",
    "courseId": "nat-def-1",
    "question": "Theo Chủ nghĩa Mác - Lênin sức mạnh chiến đấu của quân đội phụ thuộc vào những yếu tố nào?",
    "options": [
      {
        "id": "q-D1-30-a",
        "text": "A)\tVai trò lãnh đạo của Đảng và liên minh giai cấp"
      },
      {
        "id": "q-D1-30-b",
        "text": "B)\tCon người, điều kiện kinh tế, chính trị, xã hội, văn hóa; vũ khí trang bị, khoa học quân sự"
      },
      {
        "id": "q-D1-30-c",
        "text": "C)\tThời cuộc và sự ủng hộ của nhân dân trên thế giới"
      }
    ],
    "correctOptionId": "q-D1-30-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-31",
    "courseId": "nat-def-1",
    "question": "Để bảo vệ thành quả của Cách mạng Tháng Mười Nga năm 1917 Lênin đã đưa ra yêu cầu gì?",
    "options": [
      {
        "id": "q-D1-31-a",
        "text": "A)\tGiải tán quân đội cũ, thành lập quân đội mới"
      },
      {
        "id": "q-D1-31-b",
        "text": "B)\tThành lập quân đội của giai cấp tư sản"
      },
      {
        "id": "q-D1-31-c",
        "text": "C)\tGiải tán quân đội cũ và thành lập quân đội kiểu mới của giai cấp vô sản"
      }
    ],
    "correctOptionId": "q-D1-31-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-32",
    "courseId": "nat-def-1",
    "question": "Chọn từ thích hợp điền vào dấu ba chấm trong câu nói của Lênin:\"Giành chính quyền đã khó, nhưng giữ được chính quyền còn...”?",
    "options": [
      {
        "id": "q-D1-32-a",
        "text": "A)\tGian nan nhiều"
      },
      {
        "id": "q-D1-32-b",
        "text": "B)\tPhức tạp hơn"
      },
      {
        "id": "q-D1-32-c",
        "text": "C)\tKhó khăn hơn"
      }
    ],
    "correctOptionId": "q-D1-32-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-33",
    "courseId": "nat-def-1",
    "question": "Chọn từ thích hợp điền vào dấu ba chấm trong câu nói của Lênin về bảo vệ Tổ quốc:\"Tuyệt đối không chủ quan, phải có thái độ...với quốc phòng\"?",
    "options": [
      {
        "id": "q-D1-33-a",
        "text": "A)\tTích cực"
      },
      {
        "id": "q-D1-33-b",
        "text": "B)\tNghiêm túc"
      },
      {
        "id": "q-D1-33-c",
        "text": "C)\tXây dựng"
      }
    ],
    "correctOptionId": "q-D1-33-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-34",
    "courseId": "nat-def-1",
    "question": "Điền từ đúng vào dấu (…) trong câu sau: “Bảo vệ sự nghiệp mà một khi ... sẽ đảm bảo cho họ cũng như con cái họ có khả năng hưởng thụ mọi thành quả văn hoá, mọi thành quả lao động của con người?",
    "options": [
      {
        "id": "q-D1-34-a",
        "text": "A)\tThắng lợi"
      },
      {
        "id": "q-D1-34-b",
        "text": "B)\tThành công"
      },
      {
        "id": "q-D1-34-c",
        "text": "C)\tChiến thắng"
      }
    ],
    "correctOptionId": "q-D1-34-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-35",
    "courseId": "nat-def-1",
    "question": "Câu nói “Bất kì đàn ông, đàn bà, bất kì người già, người trẻ, không chia tôn giáo, đảng phái, dân tộc... hễ là người Việt Nam thì phải đứng lên đánh thực dân Pháp để cứu Tổ quốc ” là của ai ?",
    "options": [
      {
        "id": "q-D1-35-a",
        "text": "A)\tTrường Chinh"
      },
      {
        "id": "q-D1-35-b",
        "text": "B)\tLê Duẩn"
      },
      {
        "id": "q-D1-35-c",
        "text": "C)\tHồ Chí Minh"
      }
    ],
    "correctOptionId": "q-D1-35-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-36",
    "courseId": "nat-def-1",
    "question": "Theo chủ nghĩa Mác-Lênin chiến tranh có thể đẩy nhanh sự chín muồi của cách mạng hoặc làm mất đi những gì của cách mạng?",
    "options": [
      {
        "id": "q-D1-36-a",
        "text": "A)\tChiều hướng cách mạng"
      },
      {
        "id": "q-D1-36-b",
        "text": "B)\tLực lượng cách mạng"
      },
      {
        "id": "q-D1-36-c",
        "text": "C)\tTình thế cách mạng"
      }
    ],
    "correctOptionId": "q-D1-36-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-37",
    "courseId": "nat-def-1",
    "question": "Nghiên cứu quan điểm của chủ nghĩa Mác-Lênin, tư tưởng Hồ Chí Minh về chiến tranh có ý nghĩa như thế nào?",
    "options": [
      {
        "id": "q-D1-37-a",
        "text": "A)\tLà cơ sở khoa học đấu tranh chống lại các quan điểm sai trái về chiến tranh"
      },
      {
        "id": "q-D1-37-b",
        "text": "B)\tLà cơ sở khoa học xây dựng khái niệm chiến tranh"
      },
      {
        "id": "q-D1-37-c",
        "text": "C)\tGiữ vững ổn định chính trị, đảm bảo an ninh quốc gia"
      }
    ],
    "correctOptionId": "q-D1-37-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-38",
    "courseId": "nat-def-1",
    "question": "Tư tưởng Hồ Chí Minh về sức mạnh chiến đấu của quân đội, yếu tố nào giữ vai trò quyết định?",
    "options": [
      {
        "id": "q-D1-38-a",
        "text": "A)\tVũ khí và cán bộ giỏi giữ vai trò quyết định"
      },
      {
        "id": "q-D1-38-b",
        "text": "B)\tVũ khí giữ vai trò quyết định."
      },
      {
        "id": "q-D1-38-c",
        "text": "C)\tCon người giữ vai trò quyết định"
      }
    ],
    "correctOptionId": "q-D1-38-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-39",
    "courseId": "nat-def-1",
    "question": "Hồ Chí Minh xác định mục đích của chiến tranh chống xâm lược là gì?",
    "options": [
      {
        "id": "q-D1-39-a",
        "text": "A)\tBảo vệ độc lập dân tộc, chủ quyền quốc gia."
      },
      {
        "id": "q-D1-39-b",
        "text": "B)\tBảo vệ Đảng, Nhà nước và nhân dân."
      },
      {
        "id": "q-D1-39-c",
        "text": "C)\tBảo vệ Đảng, Nhà nước, nhân dân và chế độ dân chủ"
      }
    ],
    "correctOptionId": "q-D1-39-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-40",
    "courseId": "nat-def-1",
    "question": "Khi xem xét bản chất của một cuộc chiến tranh, chúng ta phải xem xét nội dung gì?",
    "options": [
      {
        "id": "q-D1-40-a",
        "text": "A)\tPhương tiện, thủ đoạn của giai cấp, Nhà nước tiến hành chiến tranh."
      },
      {
        "id": "q-D1-40-b",
        "text": "B)\tLực lượng, phương tiện, thủ đoạn tiến hành chiến tranh của giai cấp, nhà nước"
      },
      {
        "id": "q-D1-40-c",
        "text": "C)\tMục đích chính trị của cuộc chiến tranh đó và giai cấp, Nhà nước điều hành nó"
      }
    ],
    "correctOptionId": "q-D1-40-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-41",
    "courseId": "nat-def-1",
    "question": "Đâu là nguyên tắc xây dựng quân đội kiểu mới?",
    "options": [
      {
        "id": "q-D1-41-a",
        "text": "A)\tTuyệt đối, trực tiếp, về mọi mặt"
      },
      {
        "id": "q-D1-41-b",
        "text": "B)\tTrực tiếp, Tuyệt đối, về mọi mặt"
      },
      {
        "id": "q-D1-41-c",
        "text": "C)\tTuyệt đối, gián tiếp, về mọi mặt"
      }
    ],
    "correctOptionId": "q-D1-41-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-42",
    "courseId": "nat-def-1",
    "question": "Lênin đã chỉ ra mấy nguyên tắc trong xây dựng quân đội kiểu mới của Hồng quân?",
    "options": [
      {
        "id": "q-D1-42-a",
        "text": "A)\t3"
      },
      {
        "id": "q-D1-42-b",
        "text": "B)\t5"
      },
      {
        "id": "q-D1-42-c",
        "text": "C)\t7"
      }
    ],
    "correctOptionId": "q-D1-42-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-43",
    "courseId": "nat-def-1",
    "question": "Theo quan niệm của C.Ph. Claudơvít, chiến tranh là một hành vi bạo lực dùng để buộc đối phương làm gì với ý chí của mình?",
    "options": [
      {
        "id": "q-D1-43-a",
        "text": "A)\tTôn thờ ý chí của mình"
      },
      {
        "id": "q-D1-43-b",
        "text": "B)\tPhục tùng ý chí của mình"
      },
      {
        "id": "q-D1-43-c",
        "text": "C)\tPhủ định ý chí của mình"
      }
    ],
    "correctOptionId": "q-D1-43-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-44",
    "courseId": "nat-def-1",
    "question": "Chọn từ thích hợp đưa vào dấu ba chấm trong câu nói của Lênin: “Chiến tranh là ... của chủ nghĩa đế quốc”?",
    "options": [
      {
        "id": "q-D1-44-a",
        "text": "A)\tƯớc vọng"
      },
      {
        "id": "q-D1-44-b",
        "text": "B)\tBạn đường"
      },
      {
        "id": "q-D1-44-c",
        "text": "C)\tĐối tượng"
      }
    ],
    "correctOptionId": "q-D1-44-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-45",
    "courseId": "nat-def-1",
    "question": "Theo tư tưởng Hồ Chí Minh, các chức năng của quân đội phản ánh vấn đề gì?",
    "options": [
      {
        "id": "q-D1-45-a",
        "text": "A)\tĐối nội, đối ngoại"
      },
      {
        "id": "q-D1-45-b",
        "text": "B)\tChiến đấu, xây dựng"
      },
      {
        "id": "q-D1-45-c",
        "text": "C)\tKỷ luật, đoàn kết"
      }
    ],
    "correctOptionId": "q-D1-45-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-46",
    "courseId": "nat-def-1",
    "question": "Các nhà triết học Hy lạp cổ đại quan niệm chiến tranh là gì?",
    "options": [
      {
        "id": "q-D1-46-a",
        "text": "A)\tLà một hiện tượng tự nhiên vốn có, hợp lý, có quy luật."
      },
      {
        "id": "q-D1-46-b",
        "text": "B)\tLà hiện tượng tự nhiên của các dân tộc"
      },
      {
        "id": "q-D1-46-c",
        "text": "C)\tLà một sự ham mê của những người hoạt động quân sự"
      }
    ],
    "correctOptionId": "q-D1-46-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-47",
    "courseId": "nat-def-1",
    "question": "Kinh thánh quan niệm chiến tranh là gì?",
    "options": [
      {
        "id": "q-D1-47-a",
        "text": "A)\tLà một hiện tượng tự nhiên vốn có, hợp lý, có quy luật"
      },
      {
        "id": "q-D1-47-b",
        "text": "B)\tLà một sự ham mê của những người hoạt động quân sự"
      },
      {
        "id": "q-D1-47-c",
        "text": "C)\tLà “công cụ của Thượng đế” để đấu tranh chống lại “cái xấu” và trừng trị kẻ phạm tội"
      }
    ],
    "correctOptionId": "q-D1-47-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-48",
    "courseId": "nat-def-1",
    "question": "C.Ph.Claudơvid quan niệm chiến tranh là gì?",
    "options": [
      {
        "id": "q-D1-48-a",
        "text": "A)\tChiến tranh là một hành vi bạo lực dùng để buộc đối phương phục tùng ý chí của mình."
      },
      {
        "id": "q-D1-48-b",
        "text": "B)\tLà hiện tượng tự nhiên của các dân tộc"
      },
      {
        "id": "q-D1-48-c",
        "text": "C)\tLà “công cụ của Thượng đế” để đấu tranh chống lại “cái xấu” và trừng trị kẻ phạm tội"
      }
    ],
    "correctOptionId": "q-D1-48-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-49",
    "courseId": "nat-def-1",
    "question": "Tại sao chủ nghĩa Mác-Lênin có quan niệm khoa học về chiến tranh?",
    "options": [
      {
        "id": "q-D1-49-a",
        "text": "A)\tVì đứng trên lập trường duy tâm siêu hình"
      },
      {
        "id": "q-D1-49-b",
        "text": "B)\tVì đứng trên lập trường duy vật biện chứng, đã luận giải chiến tranh một cách toàn diện, khoa học và cách mạng"
      },
      {
        "id": "q-D1-49-c",
        "text": "C)\tVì đứng trên quan điểm của tôn giáo"
      }
    ],
    "correctOptionId": "q-D1-49-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-50",
    "courseId": "nat-def-1",
    "question": "Chiến tranh ra đời và tồn tại như thế nào?",
    "options": [
      {
        "id": "q-D1-50-a",
        "text": "A)\tChiến tranh ra đời, tồn tại ở hình thái kinh tế - xã hội cộng sản nguyên thủy"
      },
      {
        "id": "q-D1-50-b",
        "text": "B)\tChiến tranh ra đời, tồn tại ở hình thái kinh tế - xã hội cộng sản chủ nghĩa"
      },
      {
        "id": "q-D1-50-c",
        "text": "C)\tChiến tranh ra đời, tồn tại trong những điều kiện kinh tế, xã hội nhất định và mất đi khi những điều kiện đó không còn nữa"
      }
    ],
    "correctOptionId": "q-D1-50-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-51",
    "courseId": "nat-def-1",
    "question": "Chiến tranh có mấy đặc trưng?",
    "options": [
      {
        "id": "q-D1-51-a",
        "text": "A)\t2"
      },
      {
        "id": "q-D1-51-b",
        "text": "B)\t3"
      },
      {
        "id": "q-D1-51-c",
        "text": "C)\t4"
      }
    ],
    "correctOptionId": "q-D1-51-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-52",
    "courseId": "nat-def-1",
    "question": "Chiến tranh lạnh xuất hiện từ khi nào?",
    "options": [
      {
        "id": "q-D1-52-a",
        "text": "A)\tSau chiến tranh thế giới thứ nhất"
      },
      {
        "id": "q-D1-52-b",
        "text": "B)\tSau năm 1975"
      },
      {
        "id": "q-D1-52-c",
        "text": "C)\tSau chiến tranh thế giới thứ hai"
      }
    ],
    "correctOptionId": "q-D1-52-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-53",
    "courseId": "nat-def-1",
    "question": "Đâu là nội hàm khái niệm chiến tranh?",
    "options": [
      {
        "id": "q-D1-53-a",
        "text": "A)\tLà cuộc chiến tranh tiền tệ…"
      },
      {
        "id": "q-D1-53-b",
        "text": "B)\tLà hiện tượng chính trị- xã hội có tính lịch sử…"
      },
      {
        "id": "q-D1-53-c",
        "text": "C)\tLà cuộc chiến tranh dầu lửa…"
      }
    ],
    "correctOptionId": "q-D1-53-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-54",
    "courseId": "nat-def-1",
    "question": "Có mấy nguồn gốc ra đời của chiến tranh?",
    "options": [
      {
        "id": "q-D1-54-a",
        "text": "A)\t2"
      },
      {
        "id": "q-D1-54-b",
        "text": "B)\t4"
      },
      {
        "id": "q-D1-54-c",
        "text": "C)\t6"
      }
    ],
    "correctOptionId": "q-D1-54-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-55",
    "courseId": "nat-def-1",
    "question": "Đâu là nguồn gốc kinh tế của chiến tranh?",
    "options": [
      {
        "id": "q-D1-55-a",
        "text": "A)\tSự xuất hiện và tồn tại chủ nghĩa tư bản độc quyền nhà nước"
      },
      {
        "id": "q-D1-55-b",
        "text": "B)\tSự xuất hiện và tồn tại của chế độ chiếm hữu tư nhân về tư liệu sản xuất"
      },
      {
        "id": "q-D1-55-c",
        "text": "C)\tSự xuất hiện và tồn tại của giai cấp và đối kháng giai cấp"
      }
    ],
    "correctOptionId": "q-D1-55-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-56",
    "courseId": "nat-def-1",
    "question": "Đâu là nguồn gốc xã hội của chiến tranh?",
    "options": [
      {
        "id": "q-D1-56-a",
        "text": "A)\tSự xuất hiện và tồn tại của chế độ chiếm hữu tư nhân về tư liệu sản xuất"
      },
      {
        "id": "q-D1-56-b",
        "text": "B)\tSự xuất hiện và tồn tại của giai cấp và đối kháng giai cấp"
      },
      {
        "id": "q-D1-56-c",
        "text": "C)\tSự xuất hiện và tồn tại chủ nghĩa tư bản độc quyền nhà nước"
      }
    ],
    "correctOptionId": "q-D1-56-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-57",
    "courseId": "nat-def-1",
    "question": "Đâu là lý do khẳng định xung đột vũ trang trong xã hội nguyên thủy không phải là chiến tranh?",
    "options": [
      {
        "id": "q-D1-57-a",
        "text": "A)\tVì xung đột vũ trang trong thời kỳ nguyên thủy không phải là một hiện tượng chính trị- xã hội."
      },
      {
        "id": "q-D1-57-b",
        "text": "B)\tVì không phải phương thức sản xuất nào cũng đẻ ra chiến tranh"
      },
      {
        "id": "q-D1-57-c",
        "text": "C)\tVì nguồn gốc của chiến tranh phải từ kinh tế"
      }
    ],
    "correctOptionId": "q-D1-57-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-58",
    "courseId": "nat-def-1",
    "question": "Đâu là quan điểm khoa học về bản chất của chiến tranh?",
    "options": [
      {
        "id": "q-D1-58-a",
        "text": "A)\tBản chất chiến tranh là sự kế tục của chính trị bằng thủ đoạn khác (cụ thể bạo lực chính trị)"
      },
      {
        "id": "q-D1-58-b",
        "text": "B)\tBản chất chiến tranh là sự tiếp tục của chính trị bằng các biện pháp khác (cụ thể là bằng bạo lực)"
      },
      {
        "id": "q-D1-58-c",
        "text": "C)\tBản chất của chiến tranh là công cụ thực hiện mục đích chính trị"
      }
    ],
    "correctOptionId": "q-D1-58-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-59",
    "courseId": "nat-def-1",
    "question": "Ai là tác giả của tác phẩm “Bàn về Chiến tranh”?",
    "options": [
      {
        "id": "q-D1-59-a",
        "text": "A)\tC. Mác"
      },
      {
        "id": "q-D1-59-b",
        "text": "B)\tĂng ghen"
      },
      {
        "id": "q-D1-59-c",
        "text": "C)\tClaudơvít"
      }
    ],
    "correctOptionId": "q-D1-59-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-60",
    "courseId": "nat-def-1",
    "question": "Giữa chiến tranh và chính trị có quan hệ với nhau như thế nào?",
    "options": [
      {
        "id": "q-D1-60-a",
        "text": "A)\tChính trị chi phối, chỉ đạo và quyết định toàn bộ hoặc phần lớn tiến trình và kết cục chiến tranh"
      },
      {
        "id": "q-D1-60-b",
        "text": "B)\tChính trị chi phối toàn bộ tiến trình và kết cục chiến tranh"
      },
      {
        "id": "q-D1-60-c",
        "text": "C)\tChính trị quyết định toàn bộ tiến trình và kết cục chiến tranh"
      }
    ],
    "correctOptionId": "q-D1-60-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-61",
    "courseId": "nat-def-1",
    "question": "Hồ Chí Minh đã đánh giá quy luật của chiến tranh như thế nào",
    "options": [
      {
        "id": "q-D1-61-a",
        "text": "A)\tMạnh được, yếu thua"
      },
      {
        "id": "q-D1-61-b",
        "text": "B)\tMạnh thắng, yếu thua"
      },
      {
        "id": "q-D1-61-c",
        "text": "C)\tMạnh thắng, yếu phụ thuộc"
      }
    ],
    "correctOptionId": "q-D1-61-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-62",
    "courseId": "nat-def-1",
    "question": "Hồ Chí Minh quan niệm về tác động của chiến tranh như thế nào?",
    "options": [
      {
        "id": "q-D1-62-a",
        "text": "A)\tTác động đến lĩnh vực quân sự và đời sống xã hội"
      },
      {
        "id": "q-D1-62-b",
        "text": "B)\tTác động đến mọi lĩnh vực của đời sống xã hội"
      },
      {
        "id": "q-D1-62-c",
        "text": "C)\tTác động đến lĩnh vực chính trị và đời sống xã hội"
      }
    ],
    "correctOptionId": "q-D1-62-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-63",
    "courseId": "nat-def-1",
    "question": "Hồ Chí Minh xác định tích chất xã hội của chiến tranh như thế nào ?",
    "options": [
      {
        "id": "q-D1-63-a",
        "text": "A)\tChiến tranh xâm lược là phi nghĩa; chiến tranh chống xâm lược là chính nghĩa."
      },
      {
        "id": "q-D1-63-b",
        "text": "B)\tChiến tranh đế quốc là phi nghĩa; chiến tranh vệ quốc là chính nghĩa"
      },
      {
        "id": "q-D1-63-c",
        "text": "C)\tChiến tranh của Thực dân pháp là phi nghĩa; chiến tranh vệ quốc là chính nghĩa"
      }
    ],
    "correctOptionId": "q-D1-63-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-64",
    "courseId": "nat-def-1",
    "question": "Hồ Chí Minh quan niệm như thế nào về vai trò của con người đối với thắng lợi của chiến tranh?",
    "options": [
      {
        "id": "q-D1-64-a",
        "text": "A)\tLà nhân tố quyết định"
      },
      {
        "id": "q-D1-64-b",
        "text": "B)\tLà nhân tố quan trọng"
      },
      {
        "id": "q-D1-64-c",
        "text": "C)\tLà nhân tố rất quan trọng"
      }
    ],
    "correctOptionId": "q-D1-64-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-65",
    "courseId": "nat-def-1",
    "question": "Phát huy sức mạnh tổng hợp của toàn dân đánh địch trên những mặt trận nào?",
    "options": [
      {
        "id": "q-D1-65-a",
        "text": "A)\tChỉ trên mặt trận quân sự, ngoại giao"
      },
      {
        "id": "q-D1-65-b",
        "text": "B)\tChỉ trên mặt trận kinh tế"
      },
      {
        "id": "q-D1-65-c",
        "text": "C)\tTrên tất cả các mặt trận: Quân sự; chính trị; kinh tế; văn hoá..."
      }
    ],
    "correctOptionId": "q-D1-65-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-66",
    "courseId": "nat-def-1",
    "question": "Tiền thân của Quân đội nhân dân Việt Nam có tên là gì?",
    "options": [
      {
        "id": "q-D1-66-a",
        "text": "A)\tĐội Việt Nam tuyên truyền giải phóng quân"
      },
      {
        "id": "q-D1-66-b",
        "text": "B)\tTự vệ đội, Vệ quốc Đoàn"
      },
      {
        "id": "q-D1-66-c",
        "text": "C)\tViệt Nam Thanh niên cách mạng đồng chí hội"
      }
    ],
    "correctOptionId": "q-D1-66-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-67",
    "courseId": "nat-def-1",
    "question": "Tôn giáo quan niệm như thế nào về nguồn gốc quân đội?",
    "options": [
      {
        "id": "q-D1-67-a",
        "text": "A)\tDo Thượng đế phái xuống để thống trị thần dân bảo vệ nhà thờ"
      },
      {
        "id": "q-D1-67-b",
        "text": "B)\tLà sản phẩm tất yếu tự nhiên thuần tuý của xã hội loài người"
      },
      {
        "id": "q-D1-67-c",
        "text": "C)\tLà một tổ chức của một giai cấp và nhà nước nhất định"
      }
    ],
    "correctOptionId": "q-D1-67-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-68",
    "courseId": "nat-def-1",
    "question": "Chủ nghĩa Mác - Lênin quan niệm như thế nào về quân đội?",
    "options": [
      {
        "id": "q-D1-68-a",
        "text": "A)\tDo Thượng đế phái xuống để thống trị thần dân bảo vệ nhà thờ"
      },
      {
        "id": "q-D1-68-b",
        "text": "B)\tLà sản phẩm tất yếu tự nhiên thuần tuý của xã hội loài người, là một tổ chức của một giai cấp và nhà nước nhất định"
      },
      {
        "id": "q-D1-68-c",
        "text": "C)\tQuân đội là một hiện tượng lịch sử, ra đời trong giai đoạn phát triển nhất định của xã hội loài người, khi xuất hiện chế độ tư hữu về tư liệu sản xuất và sự đối kháng giai cấp trong xã hội."
      }
    ],
    "correctOptionId": "q-D1-68-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-69",
    "courseId": "nat-def-1",
    "question": "Hình thái kinh tế - xã hội nào không tồn tại quân đội?",
    "options": [
      {
        "id": "q-D1-69-a",
        "text": "A)\tCộng sản nguyên thủy và cộng sản chủ nghĩa"
      },
      {
        "id": "q-D1-69-b",
        "text": "B)\tChiếm hữu nô lệ và phong kiến"
      },
      {
        "id": "q-D1-69-c",
        "text": "C)\tPhong kiến và chủ nghĩa xã hội"
      }
    ],
    "correctOptionId": "q-D1-69-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-70",
    "courseId": "nat-def-1",
    "question": "Quân đội được thành lập nhằm mục đích gì?",
    "options": [
      {
        "id": "q-D1-70-a",
        "text": "A)\tBảo vệ lợi ích của giai cấp bị trị và nhà nước đã tổ chức, nuôi dưỡng, sử dụng nó"
      },
      {
        "id": "q-D1-70-b",
        "text": "B)\tBảo vệ lợi ích của giai cấp thống trị và nhà nước đã tổ chức, nuôi dưỡng, sử dụng nó"
      },
      {
        "id": "q-D1-70-c",
        "text": "C)\tBảo vệ lợi ích một bộ phận nhân dân và nhà nước đã tổ chức, nuôi dưỡng, sử dụng nó"
      }
    ],
    "correctOptionId": "q-D1-70-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-71",
    "courseId": "nat-def-1",
    "question": "Trong sức mạnh chiến đấu của quân đội, yếu tố nào giữ vai trò quyết định ?",
    "options": [
      {
        "id": "q-D1-71-a",
        "text": "A)\tChính trị tinh thần"
      },
      {
        "id": "q-D1-71-b",
        "text": "B)\tVăn hóa - xã hội"
      },
      {
        "id": "q-D1-71-c",
        "text": "C)\tKinh tế và vũ khí trang bị"
      }
    ],
    "correctOptionId": "q-D1-71-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-72",
    "courseId": "nat-def-1",
    "question": "Ai là người quyết định chuyển từ phương châm “đánh nhanh, thắng nhanh” thành “đánh chắc, thắng chắc” trong trận Điện Biên Phủ ?",
    "options": [
      {
        "id": "q-D1-72-a",
        "text": "A)\tĐại tướng Văn Tiến Dũng"
      },
      {
        "id": "q-D1-72-b",
        "text": "B)\tĐại tướng Võ Nguyên Giáp"
      },
      {
        "id": "q-D1-72-c",
        "text": "C)\tĐại tướng Nguyễn Chí Thanh"
      }
    ],
    "correctOptionId": "q-D1-72-b",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-73",
    "courseId": "nat-def-1",
    "question": "Đâu là nguyên tắc quan trọng nhất, quyết định đến sức mạnh, sự tồn tại, phát triển, chiến đấu, chiến thắng của Hồng quân Liên Xô?",
    "options": [
      {
        "id": "q-D1-73-a",
        "text": "A)\tĐảng cộng sản lãnh đạo Hồng quân tăng cường bản chất giai cấp công nhân."
      },
      {
        "id": "q-D1-73-b",
        "text": "B)\tĐoàn kết thống nhất quân đội với nhân dân"
      },
      {
        "id": "q-D1-73-c",
        "text": "C)\tTrung thành với chủ nghĩa quốc tế vô sản"
      }
    ],
    "correctOptionId": "q-D1-73-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-74",
    "courseId": "nat-def-1",
    "question": "Theo tư tưởng Hồ Chí Minh, muốn giải phóng dân tộc, giải phóng giai cấp chúng ta phải làm gì ?",
    "options": [
      {
        "id": "q-D1-74-a",
        "text": "A)\tTổ chức ra bạo lực cách mạng để chống lại bạo lực phản cách mạng"
      },
      {
        "id": "q-D1-74-b",
        "text": "B)\tTranh thủ sự ủng hộ của cộng đồng quốc tế"
      },
      {
        "id": "q-D1-74-c",
        "text": "C)\tVạch rõ âm mưu, thủ đoạn của kể thù"
      }
    ],
    "correctOptionId": "q-D1-74-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-75",
    "courseId": "nat-def-1",
    "question": "Theo tư tưởng Hồ Chí Minh, yếu tố nào khẳng định Quân đội ta thực sự là quân đội kiểu mới ?",
    "options": [
      {
        "id": "q-D1-75-a",
        "text": "A)\tMang bản chất của giai cấp tư sản, có tính nhân dân và tính dân tộc sâu sắc"
      },
      {
        "id": "q-D1-75-b",
        "text": "B)\tMang bản chất cách mạng của giai cấp nông nhân, có tính nhân dân và tính dân tộc sâu sắc"
      },
      {
        "id": "q-D1-75-c",
        "text": "C)\tMang bản chất cách mạng của giai cấp công nhân, có tính nhân dân và tính dân tộc sâu sắc"
      }
    ],
    "correctOptionId": "q-D1-75-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-76",
    "courseId": "nat-def-1",
    "question": "Theo tư tưởng Hồ Chí Minh, lực lượng tham gia Quân đội nhân dân Việt Nam là những ai?",
    "options": [
      {
        "id": "q-D1-76-a",
        "text": "A)\tNhững thanh niên ưu tú trong các phong trào đấu tranh yêu nước"
      },
      {
        "id": "q-D1-76-b",
        "text": "B)\tNhững người bị áp bức và bóc lột, muốn vùng lên đấu tranh giải phóng dân tộc, giành độc lập cho Nhân dân"
      },
      {
        "id": "q-D1-76-c",
        "text": "C)\tCon em ruột thịt của Nhân dân"
      }
    ],
    "correctOptionId": "q-D1-76-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-77",
    "courseId": "nat-def-1",
    "question": "Theo tư tưởng Hồ Chí Minh, Quân đội ta có mấy nhiệm vụ?",
    "options": [
      {
        "id": "q-D1-77-a",
        "text": "A)\t2"
      },
      {
        "id": "q-D1-77-b",
        "text": "B)\t3"
      },
      {
        "id": "q-D1-77-c",
        "text": "C)\t4"
      }
    ],
    "correctOptionId": "q-D1-77-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-78",
    "courseId": "nat-def-1",
    "question": "Theo tư tưởng Hồ Chí Minh, Quân đội ta có mấy chức năng",
    "options": [
      {
        "id": "q-D1-78-a",
        "text": "A)\t3"
      },
      {
        "id": "q-D1-78-b",
        "text": "B)\t4"
      },
      {
        "id": "q-D1-78-c",
        "text": "C)\t5"
      }
    ],
    "correctOptionId": "q-D1-78-a",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-79",
    "courseId": "nat-def-1",
    "question": "Theo tư tưởng Hồ Chí Minh, đâu là nhiệm vụ của Quân đội",
    "options": [
      {
        "id": "q-D1-79-a",
        "text": "A)\tLà đội quân chiến đấu, đội quân công tác"
      },
      {
        "id": "q-D1-79-b",
        "text": "B)\tLà đội quân lao động sản xuất"
      },
      {
        "id": "q-D1-79-c",
        "text": "C)\tXây dựng một đội quân ngày càng hùng mạnh và sẵn sàng chiến đấu"
      }
    ],
    "correctOptionId": "q-D1-79-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D1-80",
    "courseId": "nat-def-1",
    "question": "Ai là người đã khẳng định mục tiêu bảo vệ Tổ quốc là độc lập dân tộc và chủ nghĩa xã hội, là nghĩa vụ và trách nhiệm của mọi công dân?",
    "options": [
      {
        "id": "q-D1-80-a",
        "text": "A)\tVõ Nguyên Giáp"
      },
      {
        "id": "q-D1-80-b",
        "text": "B)\tTrường Chinh"
      },
      {
        "id": "q-D1-80-c",
        "text": "C)\tHồ Chí Minh"
      }
    ],
    "correctOptionId": "q-D1-80-c",
    "topicId": "D1",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-1",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung xây dựng nền quốc phòng toàn dân, an ninh nhân dân?",
    "options": [
      {
        "id": "q-D2-1-a",
        "text": "A)\tTiềm lực chính trị, kinh tế, khoa học công nghệ, quân sự an ninh."
      },
      {
        "id": "q-D2-1-b",
        "text": "B)\tXây dựng hậu phương chiến lược"
      },
      {
        "id": "q-D2-1-c",
        "text": "C)\tTiềm lực quốc phòng, an ninh và thế trận quốc phòng, an ninh."
      }
    ],
    "correctOptionId": "q-D2-1-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-2",
    "courseId": "nat-def-1",
    "question": "Nền Quốc phòng toàn dân phát triển theo hướng như thế nào?",
    "options": [
      {
        "id": "q-D2-2-a",
        "text": "A)\tNền Quốc phòng toàn dân phát triển theo hướng hiện đại."
      },
      {
        "id": "q-D2-2-b",
        "text": "B)\tToàn dân, toàn diện, độc lập, tự chủ, tự lực, tự cường và ngày càng hiện đại."
      },
      {
        "id": "q-D2-2-c",
        "text": "C)\tNền QPTD phát triển theo hướng vững mạnh và ngày càng hiện đại."
      }
    ],
    "correctOptionId": "q-D2-2-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-3",
    "courseId": "nat-def-1",
    "question": "Để xây dựng tiềm lực quân sự, an ninh cần thực hiện tốt nội dung nào sau đây?",
    "options": [
      {
        "id": "q-D2-3-a",
        "text": "A)\tBảo đảm tốt vũ khí cho quân đội và công an"
      },
      {
        "id": "q-D2-3-b",
        "text": "B)\tNâng cao chất lượng huấn luyện của quân đội và công an"
      },
      {
        "id": "q-D2-3-c",
        "text": "C)\tXây dựng lực lượng vũ trang vững mạnh toàn diện"
      }
    ],
    "correctOptionId": "q-D2-3-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-4",
    "courseId": "nat-def-1",
    "question": "Có mấy nhiệm vụ xây dựng nền quốc phòng toàn dân, an ninh nhân dân vững mạnh hiện nay?",
    "options": [
      {
        "id": "q-D2-4-a",
        "text": "A)\t2"
      },
      {
        "id": "q-D2-4-b",
        "text": "B)\t3"
      },
      {
        "id": "q-D2-4-c",
        "text": "C)\t4"
      }
    ],
    "correctOptionId": "q-D2-4-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-5",
    "courseId": "nat-def-1",
    "question": "Một trong những đặc trưng cơ bản của nền QPTD, ANND là gì?",
    "options": [
      {
        "id": "q-D2-5-a",
        "text": "A)\tLà nền QPTD, ANND có sức mạnh tổng hợp chiến thắng mọi kẻ thù xâm lược."
      },
      {
        "id": "q-D2-5-b",
        "text": "B)\tLà nền QPTD, ANND có sức mạnh tổng hợp do nhiều yếu tố tạo thành"
      },
      {
        "id": "q-D2-5-c",
        "text": "C)\tLà nền QPTD, ANND có sức mạnh tổng hợp đánh bại mọi loại hình chiến tranh."
      }
    ],
    "correctOptionId": "q-D2-5-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-6",
    "courseId": "nat-def-1",
    "question": "Đâu là những tiềm lực quốc phòng an ninh?",
    "options": [
      {
        "id": "q-D2-6-a",
        "text": "A)\tTiềm lực chính trị tinh thần, tiềm lực khoa học công nghệ"
      },
      {
        "id": "q-D2-6-b",
        "text": "B)\tTiềm lực kinh tế, tiềm lực quân sự an ninh"
      },
      {
        "id": "q-D2-6-c",
        "text": "C)\tTiềm lực chính trị, tinh thần; kinh tế; khoa học, công nghệ; tiềm lực quân sự, an ninh."
      }
    ],
    "correctOptionId": "q-D2-6-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-7",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những nội dung xây dựng tiềm lực quốc phòng, an ninh ngày càng vững mạnh?",
    "options": [
      {
        "id": "q-D2-7-a",
        "text": "A)\tXây dựng lực lượng an ninh nhân dân vững mạnh"
      },
      {
        "id": "q-D2-7-b",
        "text": "B)\tXây dựng tiềm lực chính trị, tinh thần"
      },
      {
        "id": "q-D2-7-c",
        "text": "C)\tXây dựng tiềm lực vũ khí quốc gia"
      }
    ],
    "correctOptionId": "q-D2-7-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-8",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những nội dung xây dựng tiềm lực quốc phòng, an ninh ngày càng vững mạnh?",
    "options": [
      {
        "id": "q-D2-8-a",
        "text": "A)\tXây dựng tiềm lực kinh tế"
      },
      {
        "id": "q-D2-8-b",
        "text": "B)\tXây dựng tiềm lực vũ khí, trang bị hiện đại"
      },
      {
        "id": "q-D2-8-c",
        "text": "C)\tXây dựng tiềm lực tác chiến trên không, trên bộ và trên biển"
      }
    ],
    "correctOptionId": "q-D2-8-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-9",
    "courseId": "nat-def-1",
    "question": "Bổ sung cụm từ phù hợp nhất trong dấu “ba chấm” sau đây: “tiềm lực chính trị, tinh thần là nhân tố cơ bản tạo nên sức mạnh của …”?",
    "options": [
      {
        "id": "q-D2-9-a",
        "text": "A)\tĐảng"
      },
      {
        "id": "q-D2-9-b",
        "text": "B)\tQuốc phòng, an ninh"
      },
      {
        "id": "q-D2-9-c",
        "text": "C)\tVũ khí và phương tiện chiến tranh"
      }
    ],
    "correctOptionId": "q-D2-9-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-10",
    "courseId": "nat-def-1",
    "question": "Bổ sung cụm từ phù hợp nhất trong dấu “ba chấm” sau đây: “tiềm lực kinh tế của nền quốc phòng, an ninh là khả năng về kinh tế của đất nước có thể…nhằm phục vụ cho quốc phòng, an ninh”?",
    "options": [
      {
        "id": "q-D2-10-a",
        "text": "A)\tKhai thác, huy động"
      },
      {
        "id": "q-D2-10-b",
        "text": "B)\tLãnh đạo thực hiện"
      },
      {
        "id": "q-D2-10-c",
        "text": "C)\tQuản lý điều hành"
      }
    ],
    "correctOptionId": "q-D2-10-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-11",
    "courseId": "nat-def-1",
    "question": "Bổ sung cụm từ phù hợp nhất trong dấu “ba chấm” sau đây: “tiềm lực kinh tế của nền quốc phòng, an ninh được biểu hiện ở….”?",
    "options": [
      {
        "id": "q-D2-11-a",
        "text": "A)\tNguồn tài nguyên"
      },
      {
        "id": "q-D2-11-b",
        "text": "B)\tNhân lực, vật lực, tài lực"
      },
      {
        "id": "q-D2-11-c",
        "text": "C)\tKhả năng quản lý điều hành"
      }
    ],
    "correctOptionId": "q-D2-11-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-12",
    "courseId": "nat-def-1",
    "question": "Bổ sung cụm từ cho đúng khái niệm tiềm lực quân sự, an ninh: “tiềm lực quân sự, an ninh nhân dân là khả năng………có thể huy động”?",
    "options": [
      {
        "id": "q-D2-12-a",
        "text": "A)\tNguồn tài nguyên"
      },
      {
        "id": "q-D2-12-b",
        "text": "B)\tVề vật chất và tinh thần"
      },
      {
        "id": "q-D2-12-c",
        "text": "C)\tVề kinh tế"
      }
    ],
    "correctOptionId": "q-D2-12-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-13",
    "courseId": "nat-def-1",
    "question": "Nòng cốt của an ninh nhân dân là lực lượng nào?",
    "options": [
      {
        "id": "q-D2-13-a",
        "text": "A)\tBộ đội Biên phòng"
      },
      {
        "id": "q-D2-13-b",
        "text": "B)\tAn ninh nhân dân"
      },
      {
        "id": "q-D2-13-c",
        "text": "C)\tCảnh sát biển"
      }
    ],
    "correctOptionId": "q-D2-13-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-14",
    "courseId": "nat-def-1",
    "question": "Có bao nhiêu đặc trưng cơ bản của nền QPTD, ANND?",
    "options": [
      {
        "id": "q-D2-14-a",
        "text": "A)\t3"
      },
      {
        "id": "q-D2-14-b",
        "text": "B)\t4"
      },
      {
        "id": "q-D2-14-c",
        "text": "C)\t5"
      }
    ],
    "correctOptionId": "q-D2-14-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-15",
    "courseId": "nat-def-1",
    "question": "Tính toàn diện trong xây dựng nền QPTD, ANND được thể hiện ở nội dung nào sau đây?",
    "options": [
      {
        "id": "q-D2-15-a",
        "text": "A)\tCả tiềm lực và thế trận quốc phòng"
      },
      {
        "id": "q-D2-15-b",
        "text": "B)\tLà sức mạnh tổng hợp do nhiều yếu tố tạo thành"
      },
      {
        "id": "q-D2-15-c",
        "text": "C)\tXây dựng nền quốc phòng bằng sức mạnh quân sự to lớn, kinh tế phát triển."
      }
    ],
    "correctOptionId": "q-D2-15-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-16",
    "courseId": "nat-def-1",
    "question": "Hãy chọn cụm từ đúng nhất điền vào dấu “ba chấm” trong câu sau: “Quốc phòng là công việc giữ nước của một quốc gia, bao gồm tổng thể các hoạt động đối ngoại và đối nội trên tất cả các lĩnh vực: …,” ?",
    "options": [
      {
        "id": "q-D2-16-a",
        "text": "A)\tChiến đấu và sẵn sàng chiến đấu, xây dựng đất nước"
      },
      {
        "id": "q-D2-16-b",
        "text": "B)\tKinh tế, chính trị, quân sự, văn hóa, xã hội"
      },
      {
        "id": "q-D2-16-c",
        "text": "C)\tQuốc phòng, an ninh và đối ngoại"
      }
    ],
    "correctOptionId": "q-D2-16-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-17",
    "courseId": "nat-def-1",
    "question": "Để xây dựng tiềm lực khoa học công nghệ vững mạnh cần phải làm gì?",
    "options": [
      {
        "id": "q-D2-17-a",
        "text": "A)\tHuy động tổng lực khoa học, công nghệ của quốc gia"
      },
      {
        "id": "q-D2-17-b",
        "text": "B)\tHuy động tối đa khoa học quốc gia"
      },
      {
        "id": "q-D2-17-c",
        "text": "C)\tHuy động tối đa khoa học quân sự và công nghệ quốc gia"
      }
    ],
    "correctOptionId": "q-D2-17-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-18",
    "courseId": "nat-def-1",
    "question": "Một trong những nội dung cơ bản xây dựng tiềm lực kinh tế trong xây dựng nền QPTD, ANND là gì?",
    "options": [
      {
        "id": "q-D2-18-a",
        "text": "A)\tKết hợp xây dựng kinh tế và xã hội"
      },
      {
        "id": "q-D2-18-b",
        "text": "B)\tKết hợp xây dựng hạ tầng kinh tế với hạ tầng quốc phòng"
      },
      {
        "id": "q-D2-18-c",
        "text": "C)\tKết hợp xây dựng hạ tầng quốc phòng gắn với hạ tầng an ninh"
      }
    ],
    "correctOptionId": "q-D2-18-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-19",
    "courseId": "nat-def-1",
    "question": "Cơ sở nào xác định tính chất toàn dân của nền quốc phòng toàn dân?",
    "options": [
      {
        "id": "q-D2-19-a",
        "text": "A)\tTừ truyền thống dân tộc trong chiến đấu chống giặc ngoại xâm"
      },
      {
        "id": "q-D2-19-b",
        "text": "B)\tTừ bài học quý báu xây dựng lực lượng vũ trang nhân dân"
      },
      {
        "id": "q-D2-19-c",
        "text": "C)\tTừ truyền thống, kinh nghiệm của dân tộc trong lịch sử dựng nước và giữ nước"
      }
    ],
    "correctOptionId": "q-D2-19-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-20",
    "courseId": "nat-def-1",
    "question": "Một trong những biện pháp chủ yếu xây dựng nền QPTD, ANND là gì?",
    "options": [
      {
        "id": "q-D2-20-a",
        "text": "A)\tLuôn tăng cường giáo dục ý thức trách nhiệm của công dân"
      },
      {
        "id": "q-D2-20-b",
        "text": "B)\tLuôn thực hiện tốt giáo dục quốc phòng- an ninh"
      },
      {
        "id": "q-D2-20-c",
        "text": "C)\tLuôn tăng cường giáo dục nghĩa vụ công dân"
      }
    ],
    "correctOptionId": "q-D2-20-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-21",
    "courseId": "nat-def-1",
    "question": "Nội dung nào biểu hiện tính chất toàn dân của nền QPTD, ANND?",
    "options": [
      {
        "id": "q-D2-21-a",
        "text": "A)\tNền quốc phòng mang tính giai cấp, nhân dân sâu sắc."
      },
      {
        "id": "q-D2-21-b",
        "text": "B)\tNền quốc phòng vì dân, của dân, do dân"
      },
      {
        "id": "q-D2-21-c",
        "text": "C)\tNền quốc phòng bảo vệ quyền lợi của dân"
      }
    ],
    "correctOptionId": "q-D2-21-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-22",
    "courseId": "nat-def-1",
    "question": "Xây dựng tiềm lực quốc phòng, an ninh ngày càng vững mạnh gồm mấy nội dung?",
    "options": [
      {
        "id": "q-D2-22-a",
        "text": "A)\t3"
      },
      {
        "id": "q-D2-22-b",
        "text": "B)\t4"
      },
      {
        "id": "q-D2-22-c",
        "text": "C)\t5"
      }
    ],
    "correctOptionId": "q-D2-22-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-23",
    "courseId": "nat-def-1",
    "question": "Một trong những nội dung xây dựng thế trận quốc phòng toàn dân, an ninh nhân dân hiện nay là gì?",
    "options": [
      {
        "id": "q-D2-23-a",
        "text": "A)\tPhân vùng chiến lược về quốc phòng, an ninh kết hợp với vùng kinh tế, trên cơ sở quy hoạch các vùng dân cư"
      },
      {
        "id": "q-D2-23-b",
        "text": "B)\tPhân vùng chiến lược gắn với xây dựng hậu phương chiến lược"
      },
      {
        "id": "q-D2-23-c",
        "text": "C)\tPhân vùng chiến lược gắn với bố trí lực lượng quân sự mạnh"
      }
    ],
    "correctOptionId": "q-D2-23-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-24",
    "courseId": "nat-def-1",
    "question": "Xây dựng thế trận quốc phòng toàn dân, an ninh nhân dân được hiểu như thế nào?",
    "options": [
      {
        "id": "q-D2-24-a",
        "text": "A)\tTổ chức và bố trí các lực lượng vũ trang trên toàn bộ lãnh thổ theo ý đồ chiến lược phòng thủ đất nước"
      },
      {
        "id": "q-D2-24-b",
        "text": "B)\tLà sự tổ chức bố trí lực lượng, tiềm lực mọi mặt của đất nước và của toàn dân trên cả nước"
      },
      {
        "id": "q-D2-24-c",
        "text": "C)\tTổ chức và bố trí các khu vực phòng thủ của Tỉnh (Thành phố) mạnh, có trọng tâm, trọng điểm"
      }
    ],
    "correctOptionId": "q-D2-24-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-25",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung quan trọng xây dựng thế trận QPTD, ANND?",
    "options": [
      {
        "id": "q-D2-25-a",
        "text": "A)\tTổ chức phòng thủ dân sự và phòng tránh khắc phục hậu quả chiến tranh"
      },
      {
        "id": "q-D2-25-b",
        "text": "B)\tTổ chức phòng thủ dân sự bảo đảm an toàn"
      },
      {
        "id": "q-D2-25-c",
        "text": "C)\tPhân vùng chiến lược về quốc phòng, an ninh kết hợp với vùng kinh tế"
      }
    ],
    "correctOptionId": "q-D2-25-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-26",
    "courseId": "nat-def-1",
    "question": "Mục đích xây dựng nền QPTD, ANND vững mạnh hiện nay là gì?",
    "options": [
      {
        "id": "q-D2-26-a",
        "text": "A)\tTạo thế chủ động cho sự nghiệp xây dựng và bảo vệ Tổ quốc"
      },
      {
        "id": "q-D2-26-b",
        "text": "B)\tPhát huy vai trò nòng cốt của lực lượng vũ trang"
      },
      {
        "id": "q-D2-26-c",
        "text": "C)\tPhát huy sức mạnh tổng hợp trong xây dựng và củng cố nền quốc phòng toàn dân"
      }
    ],
    "correctOptionId": "q-D2-26-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-27",
    "courseId": "nat-def-1",
    "question": "Tiềm lực chính trị tinh thần có vai trò như thế nào trong xây dựng tiềm lực quốc phòng, an ninh?",
    "options": [
      {
        "id": "q-D2-27-a",
        "text": "A)\tNhân tố quyết định tạo nên sức mạnh quốc phòng, an ninh"
      },
      {
        "id": "q-D2-27-b",
        "text": "B)\tNhân tố rất quan trọng tạo nên sức mạnh quốc phòng, an ninh"
      },
      {
        "id": "q-D2-27-c",
        "text": "C)\tNhân tố cơ bản tạo nên sức mạnh quốc phòng, an ninh"
      }
    ],
    "correctOptionId": "q-D2-27-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-28",
    "courseId": "nat-def-1",
    "question": "Xây dựng nền QPTD, ANND vững mạnh hiện nay nhằm mục đích gì?",
    "options": [
      {
        "id": "q-D2-28-a",
        "text": "A)\tXây dựng nền QPTD vững mạnh chống chiến tranh xâm lược"
      },
      {
        "id": "q-D2-28-b",
        "text": "B)\tGiữ vững ổn định chính trị,môi trường hòa bình, phát triển theo định hướng XHCN."
      },
      {
        "id": "q-D2-28-c",
        "text": "C)\tChống chiến tranh xâm lược, bảo vệ độc lập chủ quyền quốc gia."
      }
    ],
    "correctOptionId": "q-D2-28-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-29",
    "courseId": "nat-def-1",
    "question": "Một trong những đặc trưng cơ bản của nền QPTD, ANND là gì?",
    "options": [
      {
        "id": "q-D2-29-a",
        "text": "A)\tNền QPTD, ANND do nhân dân lao động làm chủ"
      },
      {
        "id": "q-D2-29-b",
        "text": "B)\tNền QPTD, ANND chỉ có một mục đích duy nhất là tự vệ chính đáng"
      },
      {
        "id": "q-D2-29-c",
        "text": "C)\tNền QPTD, ANND do đông đảo nhân dân lao động tham gia"
      }
    ],
    "correctOptionId": "q-D2-29-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-30",
    "courseId": "nat-def-1",
    "question": "Xây dựng lực lượng quốc phòng, an ninh là xây dựng lực lượng nào?",
    "options": [
      {
        "id": "q-D2-30-a",
        "text": "A)\tLực lượng chính trị và lực lượng vũ trang nhân dân"
      },
      {
        "id": "q-D2-30-b",
        "text": "B)\tBộ đội chủ lực, bộ đội địa phương và dân quân tự vệ"
      },
      {
        "id": "q-D2-30-c",
        "text": "C)\tBộ đội chủ lực, bộ đội địa phương, bộ đội biên phòng và công an nhân dân"
      }
    ],
    "correctOptionId": "q-D2-30-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-31",
    "courseId": "nat-def-1",
    "question": "Tiềm lực chính trị tinh thần (CTTT) trong xây dựng tiềm lực quốc phòng, an ninh là gì?",
    "options": [
      {
        "id": "q-D2-31-a",
        "text": "A)\tLà những yếu tố tiềm tàng, ẩn dấu về CTTT"
      },
      {
        "id": "q-D2-31-b",
        "text": "B)\tKhả năng về CTTT của xã hội để thực hiện nhiệm vụ QPAN"
      },
      {
        "id": "q-D2-31-c",
        "text": "C)\tKhả năng về CTTT có thể huy động tạo nên sức mạnh để thực hiện nhiệmvụ QPAN"
      }
    ],
    "correctOptionId": "q-D2-31-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-32",
    "courseId": "nat-def-1",
    "question": "Trong xây dựng nền QPTD, ANND lực lượng nào là nòng cốt?",
    "options": [
      {
        "id": "q-D2-32-a",
        "text": "A)\tQuân đội và công an."
      },
      {
        "id": "q-D2-32-b",
        "text": "B)\tLực lượng vũ trang nhân dân"
      },
      {
        "id": "q-D2-32-c",
        "text": "C)\tBộ đội chủ lực và công an nhân dân."
      }
    ],
    "correctOptionId": "q-D2-32-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-33",
    "courseId": "nat-def-1",
    "question": "Nền quốc phòng toàn dân, an ninh nhân dân phải gắn chặt với yếu tố nào?",
    "options": [
      {
        "id": "q-D2-33-a",
        "text": "A)\tNền quốc phòng toàn phải gắn chặt với quân đội nhân dân"
      },
      {
        "id": "q-D2-33-b",
        "text": "B)\tNền quốc phòng toàn dân phải gắn với bảo vệ Tổ quốc"
      },
      {
        "id": "q-D2-33-c",
        "text": "C)\tNền quốc phòng toàn dân gắn chặt với nền an ninh nhân dân"
      }
    ],
    "correctOptionId": "q-D2-33-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-34",
    "courseId": "nat-def-1",
    "question": "Một trong những biện pháp xây dựng nền QPTD, ANND là gì?",
    "options": [
      {
        "id": "q-D2-34-a",
        "text": "A)\tThực hiện tốt nhiệm vụ giáo dục quốc phòng, an ninh"
      },
      {
        "id": "q-D2-34-b",
        "text": "B)\tXây dựng công an nhân dân vững mạnh toàn diện"
      },
      {
        "id": "q-D2-34-c",
        "text": "C)\tXây dựng quân đội cách mạng, chính qui, tinh nhuệ, từng bước hiện đại"
      }
    ],
    "correctOptionId": "q-D2-34-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-35",
    "courseId": "nat-def-1",
    "question": "Nền QPTD, ANND là gì?",
    "options": [
      {
        "id": "q-D2-35-a",
        "text": "A)\tĐược xây dựng toàn diện và hiện đại."
      },
      {
        "id": "q-D2-35-b",
        "text": "B)\tĐược xây dựng toàn dân, toàn diện và từng bước hiện đại"
      },
      {
        "id": "q-D2-35-c",
        "text": "C)\tĐược xây dựng toàn diện và từng bước hiện đại"
      }
    ],
    "correctOptionId": "q-D2-35-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-36",
    "courseId": "nat-def-1",
    "question": "Hãy lựa chọn từ còn thiều điền vào dấu “…”: Nền quốc phòng toàn dân, an ninh nhân dân là nền quốc phòng vì dân, của dân và …. tiến hành?",
    "options": [
      {
        "id": "q-D2-36-a",
        "text": "A)\tDo Công an nhân dân tiến hành"
      },
      {
        "id": "q-D2-36-b",
        "text": "B)\tDo Quân đội nhân dân tiến hành"
      },
      {
        "id": "q-D2-36-c",
        "text": "C)\tDo đông đảo nhân dân lao tham gia"
      }
    ],
    "correctOptionId": "q-D2-36-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-37",
    "courseId": "nat-def-1",
    "question": "Tiềm lực chính trị tinh thần có vai trò như thế nào trong xây dựng tiềm lực quốc phòng, an ninh?",
    "options": [
      {
        "id": "q-D2-37-a",
        "text": "A)\tLà nhân tố cơ bản trực tiếp đấu tranh trên mặt trận chính trị tư tưởng."
      },
      {
        "id": "q-D2-37-b",
        "text": "B)\tLà nhân tố cơ bản quyết định giành thắng lợi trong chiến tranh"
      },
      {
        "id": "q-D2-37-c",
        "text": "C)\tTác động to lớn đến hiệu quả xây dựng và sử dụng các tiềm lực khác"
      }
    ],
    "correctOptionId": "q-D2-37-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-38",
    "courseId": "nat-def-1",
    "question": "Nền quốc phòng toàn dân, an ninh nhân dân có vị trí như thế nào?",
    "options": [
      {
        "id": "q-D2-38-a",
        "text": "A)\tĐể không thất thoát tài sản của Nhà nước và nhân dân."
      },
      {
        "id": "q-D2-38-b",
        "text": "B)\tTạo ra sức mạnh, ngăn ngừa, đẩy lùi, đánh bại mọi âm mưu hành động của kẻ địch đến Tổ quốc Việt Nam."
      },
      {
        "id": "q-D2-38-c",
        "text": "C)\tXây dựng mối đoàn kết giữa cán bộ với nhân dân."
      }
    ],
    "correctOptionId": "q-D2-38-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-39",
    "courseId": "nat-def-1",
    "question": "Một trong những biện pháp xây dựng nền QPTD, ANND là ?",
    "options": [
      {
        "id": "q-D2-39-a",
        "text": "A)\tThường xuyên thực hiện giáo dục quốc phòng, an ninh"
      },
      {
        "id": "q-D2-39-b",
        "text": "B)\tThường xuyên chăm lo xây dựng LLVTND vững mạnh toàn diện."
      },
      {
        "id": "q-D2-39-c",
        "text": "C)\tThường xuyên chăm lo xây dựng LLDQTV và CAND vững mạnh"
      }
    ],
    "correctOptionId": "q-D2-39-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-40",
    "courseId": "nat-def-1",
    "question": "Nền an ninh nhân dân là sức mạnh về gì?",
    "options": [
      {
        "id": "q-D2-40-a",
        "text": "A)\tSức mạnh về tinh thần, vật chất, sự đoàn kết và truyền thống dựng nước, giữ nước của dân tộc."
      },
      {
        "id": "q-D2-40-b",
        "text": "B)\tSức mạnh của dân tộc và sức mạnh của thời đại"
      },
      {
        "id": "q-D2-40-c",
        "text": "C)\tSức mạnh của truyền thống LLVT"
      }
    ],
    "correctOptionId": "q-D2-40-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-41",
    "courseId": "nat-def-1",
    "question": "Mục đích duy nhất của nền quốc phòng toàn dân, an ninh nhân dân hiện nay là ?",
    "options": [
      {
        "id": "q-D2-41-a",
        "text": "A)\tGiải phóng nhân dân khỏi áp bức, bóc lột"
      },
      {
        "id": "q-D2-41-b",
        "text": "B)\tĐấu tranh chống lại kẻ thù xâm lược"
      },
      {
        "id": "q-D2-41-c",
        "text": "C)\tTự vệ chính đáng"
      }
    ],
    "correctOptionId": "q-D2-41-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-42",
    "courseId": "nat-def-1",
    "question": "Vai trò của tiềm lực kinh tế trong xây dựng nền QPTD, ANND là gì?",
    "options": [
      {
        "id": "q-D2-42-a",
        "text": "A)\tLà điều kiện vật chất đáp ứng yêu cầu của hoạt động quốc phòng toàn dân."
      },
      {
        "id": "q-D2-42-b",
        "text": "B)\tTạo sức mạnh vật chất cho nền quốc phòng toàn dân, an ninh nhân dân"
      },
      {
        "id": "q-D2-42-c",
        "text": "C)\tTạo sức mạnh vật chất cho lực lượng vũ trang nhân dân"
      }
    ],
    "correctOptionId": "q-D2-42-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-43",
    "courseId": "nat-def-1",
    "question": "Xây dựng nền quốc phòng toàn dân, an ninh nhân dân vững mạnh nhằm mục đích gì?",
    "options": [
      {
        "id": "q-D2-43-a",
        "text": "A)\tNgăn ngừa, đẩy lùi, đánh bại mọi âm mưu hành động xâm hại tới mục tiêu bảo vệ TQVNXHCN"
      },
      {
        "id": "q-D2-43-b",
        "text": "B)\tĐáp ứng với yêu cầu nhiệm vụ xây dựng và bảo vệ Tổ quốc"
      },
      {
        "id": "q-D2-43-c",
        "text": "C)\tĐáp ứng mục tiêu hiện đại hóa lực lượng vũ trang."
      }
    ],
    "correctOptionId": "q-D2-43-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-44",
    "courseId": "nat-def-1",
    "question": "Tiềm lực chính trị, tinh thần của nền quốc phòng toàn dân biểu hiện như thế nào ?",
    "options": [
      {
        "id": "q-D2-44-a",
        "text": "A)\tPhát triển kinh tế, xã hội"
      },
      {
        "id": "q-D2-44-b",
        "text": "B)\tPhát triển văn hóa xã hội"
      },
      {
        "id": "q-D2-44-c",
        "text": "C)\tThái độ chính trị của nhân dân đối với quốc gia, với chế độ chính trị xã hội."
      }
    ],
    "correctOptionId": "q-D2-44-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-45",
    "courseId": "nat-def-1",
    "question": "An ninh nhân dân là sự nghiệp của ai?",
    "options": [
      {
        "id": "q-D2-45-a",
        "text": "A)\tChủ nghĩa đế quốc được thế lực phản động nước ngoài thao túng"
      },
      {
        "id": "q-D2-45-b",
        "text": "B)\tLà sự nghiệp của toàn dân, do nhân dân tiến hành"
      },
      {
        "id": "q-D2-45-c",
        "text": "C)\tChủ nghĩa đế quốc câu kết với lực lượng thù địch phản động trong nước"
      }
    ],
    "correctOptionId": "q-D2-45-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-46",
    "courseId": "nat-def-1",
    "question": "Mục đích xây dựng nền QPTD, ANND là gì?",
    "options": [
      {
        "id": "q-D2-46-a",
        "text": "A)\tTạo sức mạnh tổng hợp của đất nước cả về CT, QS, AN, KT, VHXH, KHCN…."
      },
      {
        "id": "q-D2-46-b",
        "text": "B)\tPhát huy vai trò nòng cốt của lực lượng vũ trang"
      },
      {
        "id": "q-D2-46-c",
        "text": "C)\tPhát huy sức mạnh tổng hợp trong xây dựng và củng cố nền quốc phòng toàn dân…"
      }
    ],
    "correctOptionId": "q-D2-46-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-48",
    "courseId": "nat-def-1",
    "question": "Có mấy nội dung xây dựng tiềm lực chính trị tinh thần?",
    "options": [
      {
        "id": "q-D2-48-a",
        "text": "A)\t2"
      },
      {
        "id": "q-D2-48-b",
        "text": "B)\t3"
      },
      {
        "id": "q-D2-48-c",
        "text": "C)\t4"
      }
    ],
    "correctOptionId": "q-D2-48-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-49",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung xây dựng tiềm lực chính trị tinh thần?",
    "options": [
      {
        "id": "q-D2-49-a",
        "text": "A)\tĐẩy mạnh xây dựng và phát triển nguồn nhân lực đội ngũ cán bộ"
      },
      {
        "id": "q-D2-49-b",
        "text": "B)\tXây dựng hệ thống chính trị trong sạch, vững mạnh, phát huy quyền làm chủ của nhân dân"
      },
      {
        "id": "q-D2-49-c",
        "text": "C)\tXây dựng tình yêu, niềm tin sự vững chắc của nền QP-AN"
      }
    ],
    "correctOptionId": "q-D2-49-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-50",
    "courseId": "nat-def-1",
    "question": "Có mấy nội dung xây dựng tiềm lực kinh tế?",
    "options": [
      {
        "id": "q-D2-50-a",
        "text": "A)\t2"
      },
      {
        "id": "q-D2-50-b",
        "text": "B)\t3"
      },
      {
        "id": "q-D2-50-c",
        "text": "C)\t4"
      }
    ],
    "correctOptionId": "q-D2-50-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-51",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung chủ yếu xây dựng tiềm lực kinh tế?",
    "options": [
      {
        "id": "q-D2-51-a",
        "text": "A)\tXây dựng hậu phương tạo chỗ dựa vững chắc đảm bảo an toàn phát triển kinh tế"
      },
      {
        "id": "q-D2-51-b",
        "text": "B)\tCó kế hoạch chuyển sản xuất từ thời bình sang thời chiến…"
      },
      {
        "id": "q-D2-51-c",
        "text": "C)\tPhát triển nông nghiệp, trang bị VKKT hiện đại cho QĐ và CA"
      }
    ],
    "correctOptionId": "q-D2-51-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-52",
    "courseId": "nat-def-1",
    "question": "Một trong những nội dung xây dựng tiềm lực khoa học, công nghệ là gì?",
    "options": [
      {
        "id": "q-D2-52-a",
        "text": "A)\tHuy động tổng lực các khoa học, công nghệ quốc gia…"
      },
      {
        "id": "q-D2-52-b",
        "text": "B)\tHuy động tối đa khoa học quốc gia"
      },
      {
        "id": "q-D2-52-c",
        "text": "C)\tHuy động tối đa khoa học quân sự và công nghệ quốc gia…"
      }
    ],
    "correctOptionId": "q-D2-52-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-53",
    "courseId": "nat-def-1",
    "question": "Xây dựng tiềm lực khoa học, công nghệ cần chú trọng nội dung nào sau dấy?",
    "options": [
      {
        "id": "q-D2-53-a",
        "text": "A)\tThực hiện tốt công tác phối kết hợp có hiệu quả đội ngũ cán bộ KHCN"
      },
      {
        "id": "q-D2-53-b",
        "text": "B)\tThực hiện tốt công tác đào tạo, bồi dưỡng, sử dụng có hiệu quả đội ngũ cán bộ khoa học kỹ thuật"
      },
      {
        "id": "q-D2-53-c",
        "text": "C)\tThực hiện tốt công tác đào tạo, chuyên ngành đội ngũ cán bộ KHCN có trình độ cao"
      }
    ],
    "correctOptionId": "q-D2-53-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-54",
    "courseId": "nat-def-1",
    "question": "Tiềm lực KHCN được biểu hiện như thế nào?",
    "options": [
      {
        "id": "q-D2-54-a",
        "text": "A)\tĐược biểu hiện ở năng lực đội ngũ cán bộ KHKT"
      },
      {
        "id": "q-D2-54-b",
        "text": "B)\tĐược biểu hiện trình độ đội ngũ cán bộ KHKT"
      },
      {
        "id": "q-D2-54-c",
        "text": "C)\tĐược biểu hiện ở số lượng, chất lượng đội ngũ cán bộ KHKT"
      }
    ],
    "correctOptionId": "q-D2-54-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-55",
    "courseId": "nat-def-1",
    "question": "Có mấy nội dung xây dựng tiềm lực quân sự, an ninh?",
    "options": [
      {
        "id": "q-D2-55-a",
        "text": "A)\t4"
      },
      {
        "id": "q-D2-55-b",
        "text": "B)\t5"
      },
      {
        "id": "q-D2-55-c",
        "text": "C)\t6"
      }
    ],
    "correctOptionId": "q-D2-55-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-56",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung chủ yếu xây dựng tiềm lực quân sự, an ninh?",
    "options": [
      {
        "id": "q-D2-56-a",
        "text": "A)\tGắn quá trình CNH, HĐH với quá trình tăng cường vũ khí trang bị cho các lực lượng vũ trang"
      },
      {
        "id": "q-D2-56-b",
        "text": "B)\tXây dựng lực lượng VTND hoàn thành tốt mọi nhiệm vụ được giao"
      },
      {
        "id": "q-D2-56-c",
        "text": "C)\tXây dựng lực lượng VTND hoàn thành xuất sắc mội nhiệm vụ"
      }
    ],
    "correctOptionId": "q-D2-56-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-57",
    "courseId": "nat-def-1",
    "question": "Tiềm lực quân sự, an ninh được biểu hiện như thế nào?",
    "options": [
      {
        "id": "q-D2-57-a",
        "text": "A)\tỞ khả năng duy trì và phát triển trình độ SSCĐ của các lực lượng."
      },
      {
        "id": "q-D2-57-b",
        "text": "B)\tỞ khả năng đánh bại mọi đợt tiến công của địch"
      },
      {
        "id": "q-D2-57-c",
        "text": "C)\tỞ khả năng duy trì và không ngừng phát triển trình độ SSCĐ, năng lực và sức mạnh chiến đấu của LLVT Nhân dân"
      }
    ],
    "correctOptionId": "q-D2-57-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-58",
    "courseId": "nat-def-1",
    "question": "Có mấy nội dung xây dựng thế trận quốc phòng toàn dân?",
    "options": [
      {
        "id": "q-D2-58-a",
        "text": "A)\t4"
      },
      {
        "id": "q-D2-58-b",
        "text": "B)\t5"
      },
      {
        "id": "q-D2-58-c",
        "text": "C)\t6"
      }
    ],
    "correctOptionId": "q-D2-58-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-59",
    "courseId": "nat-def-1",
    "question": "Nội dung chủ yếu xây dựng thế trận quốc phòng toàn dân hiện nay là gì?",
    "options": [
      {
        "id": "q-D2-59-a",
        "text": "A)\tXây dựng hậu phương vững mạnh toàn diện"
      },
      {
        "id": "q-D2-59-b",
        "text": "B)\tXây dựng hậu phương vững chắc"
      },
      {
        "id": "q-D2-59-c",
        "text": "C)\tXây dựng hậu phương, tạo chỗ dựa vững chắc cho thế trận QP, AN"
      }
    ],
    "correctOptionId": "q-D2-59-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-60",
    "courseId": "nat-def-1",
    "question": "Xây dựng tiềm lực quân sự, an ninh cần tập trung vào nội dung nào sau đây?",
    "options": [
      {
        "id": "q-D2-60-a",
        "text": "A)\tXây dựng lực lượng vũ trang nhân dân vững mạnh toàn diện"
      },
      {
        "id": "q-D2-60-b",
        "text": "B)\tXây dựng lực lượng vũ trang nhân dân hoàn thành tốt mọi nhiệm vụ được giao"
      },
      {
        "id": "q-D2-60-c",
        "text": "C)\tXây dựng lực lượng vũ trang nhân dân hoàn thành xuất sắc mọi nhiệm vụ được giao"
      }
    ],
    "correctOptionId": "q-D2-60-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-61",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung xây dựng tiềm lực kinh tế?",
    "options": [
      {
        "id": "q-D2-61-a",
        "text": "A)\tXây dựng hậu phương tạo chỗ dựa vững chắc đảm bảo an toàn phát triển kinh tế"
      },
      {
        "id": "q-D2-61-b",
        "text": "B)\tĐẩy mạnh CNH, HĐH xây dựng KHKT độc lập tự chủ"
      },
      {
        "id": "q-D2-61-c",
        "text": "C)\tĐẩy mạnh CNH, HĐH đất nước xây dựng tiềm lực kinh tế độc lập, tự chủ."
      }
    ],
    "correctOptionId": "q-D2-61-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-62",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung xây dựng tiềm lực chính trị tinh thần?",
    "options": [
      {
        "id": "q-D2-62-a",
        "text": "A)\tXây dựng tình yêu quê hương, đất nước, niềm tin của nhân dân đối với sự lãnh đạo của Đảng"
      },
      {
        "id": "q-D2-62-b",
        "text": "B)\tĐẩy mạnh xây dựng và phát triển nguồn nhân lực đội ngũ cán bộ"
      },
      {
        "id": "q-D2-62-c",
        "text": "C)\tXây dựng tình yêu, niềm tin sự vững chắc của nền QP-AN"
      }
    ],
    "correctOptionId": "q-D2-62-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-63",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung xây dựng thế trận quốc phòng toàn dân hiện nay?",
    "options": [
      {
        "id": "q-D2-63-a",
        "text": "A)\tXây dựng hậu phương vững mạnh toàn diện"
      },
      {
        "id": "q-D2-63-b",
        "text": "B)\tXây dựng khu vực phòng thủ tỉnh (thành phố) tạo nền tảng của thế trận QPTD, ANND."
      },
      {
        "id": "q-D2-63-c",
        "text": "C)\tXây dựng tạo chỗ dựa vững chắc đảm bảo an toàn QP - AN"
      }
    ],
    "correctOptionId": "q-D2-63-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-64",
    "courseId": "nat-def-1",
    "question": "Không phải là nội dung xây dựng thế trận quốc phòng toàn dân?",
    "options": [
      {
        "id": "q-D2-64-a",
        "text": "A)\tXây dựng tạo chỗ dựa vững chắc đảm bảo an toàn, làm chỗ sựa vững chắc cho toàn dân đánh giặc"
      },
      {
        "id": "q-D2-64-b",
        "text": "B)\tXây dựng khu vực phòng thủ tỉnh (thành phố) tạo nền tảng của thế trận QPTD, ANND."
      },
      {
        "id": "q-D2-64-c",
        "text": "C)\tTổ chức phòng thủ dân sự, kết hợp cải tạo địa hình với xây dựng hạ tầng và các công trình QP, AN"
      }
    ],
    "correctOptionId": "q-D2-64-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-65",
    "courseId": "nat-def-1",
    "question": "Xây dựng tiềm lực chính trị tinh thần cần chú trọng nội dung nào sau đây?",
    "options": [
      {
        "id": "q-D2-65-a",
        "text": "A)\tXây dựng hệ thống chính trị trong sach, vững mạnh, phát huy quyền làm chủ của nhân dân"
      },
      {
        "id": "q-D2-65-b",
        "text": "B)\tĐẩy mạnh xây dựng và phát triển nguồn nhân lực đội ngũ cán bộ, công chức trong Quân đội"
      },
      {
        "id": "q-D2-65-c",
        "text": "C)\tXây dựng tình yêu, niềm tin sự vững chắc của nền QP-AN"
      }
    ],
    "correctOptionId": "q-D2-65-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-66",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung xây dựng tiềm lực chính trị tinh thần?",
    "options": [
      {
        "id": "q-D2-66-a",
        "text": "A)\tXây dựng hậu phương tạo chỗ dựa vững chắc đảm bảo an toàn cho mọi lực lượng"
      },
      {
        "id": "q-D2-66-b",
        "text": "B)\tĐẩy mạnh xây dựng và phát triển nguồn nhân lực đội ngũ cán bộ trong công an nhân dân"
      },
      {
        "id": "q-D2-66-c",
        "text": "C)\tXây dựng tình yêu, niềm tin sự vững chắc của nền QP-AN"
      }
    ],
    "correctOptionId": "q-D2-66-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-67",
    "courseId": "nat-def-1",
    "question": "Không phải là nội dung chủ yếu xây dựng tiềm lực quân sự, an ninh?",
    "options": [
      {
        "id": "q-D2-67-a",
        "text": "A)\tXây dựng lực lượng vũ trang nhân dân luôn sẵn sàng chiến đấu hoàn thành xuất sắc mọi nhiệm vụ"
      },
      {
        "id": "q-D2-67-b",
        "text": "B)\tBố trí lực lượng luôn đáp ứng yêu cầu chuẩn bị cho đất nước về mọi mặt, sẵn sàng động viên thời chiến"
      },
      {
        "id": "q-D2-67-c",
        "text": "C)\tTăng cường nghiên cứu khoa học quân sự, nghệ thuật quân sự trong chiến tranh nhân dân BVTQ hiện nay"
      }
    ],
    "correctOptionId": "q-D2-67-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-68",
    "courseId": "nat-def-1",
    "question": "Xây dựng tiềm lực quân sự, an ninh cần chú trọng nội dung nào sau đây?",
    "options": [
      {
        "id": "q-D2-68-a",
        "text": "A)\tXây dựng đội ngũ cán bộ trong LLVT nhân dân đáp ứng yêu cầu nhiệm vụ BVTQ trong tình hình mới"
      },
      {
        "id": "q-D2-68-b",
        "text": "B)\tXây dựng lực lượng vũ trang nhân dân hoàn thành tốt mọi nhiệm vụ được giao trong mọi tình huông"
      },
      {
        "id": "q-D2-68-c",
        "text": "C)\tXây dựng lực lượng vũ trang nhân dân hoàn thành xuất sắc mọi nhiệm vụ được giao"
      }
    ],
    "correctOptionId": "q-D2-68-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-69",
    "courseId": "nat-def-1",
    "question": "Không phải là nội dung chủ yếu xây dựng tiềm lực kinh tế?",
    "options": [
      {
        "id": "q-D2-69-a",
        "text": "A)\tKết hợp chặt chẽ phát triển KT, XH với củng cố, tăng cường QPAN"
      },
      {
        "id": "q-D2-69-b",
        "text": "B)\tPhát triển nông nghiệp, trang bị VKKT hiện đại cho quân đội và công an đáp ứng với yêu cầu nhiệm vụ"
      },
      {
        "id": "q-D2-69-c",
        "text": "C)\tKết hợp xây dựng cơ sở hạ tầng kinh tế với cơ sở hạ tầng quốc phòng"
      }
    ],
    "correctOptionId": "q-D2-69-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-70",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung chủ yếu xây dựng tiềm lực kinh tế?",
    "options": [
      {
        "id": "q-D2-70-a",
        "text": "A)\tQuan tâm đến lợi ích lãnh thổ, quốc gia dân tộc về kinh tế"
      },
      {
        "id": "q-D2-70-b",
        "text": "B)\tQuan tâm đến lợi ích phát triển kinh tế"
      },
      {
        "id": "q-D2-70-c",
        "text": "C)\tKết hợp chặt chẽ phát triển KT, XH với củng cố, tăng cường QPAN"
      }
    ],
    "correctOptionId": "q-D2-70-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-71",
    "courseId": "nat-def-1",
    "question": "Có mấy biện pháp xây dựng nền QPTD, ANND ?",
    "options": [
      {
        "id": "q-D2-71-a",
        "text": "A)\t2"
      },
      {
        "id": "q-D2-71-b",
        "text": "B)\t3"
      },
      {
        "id": "q-D2-71-c",
        "text": "C)\t4"
      }
    ],
    "correctOptionId": "q-D2-71-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-72",
    "courseId": "nat-def-1",
    "question": "Một trong những biện pháp xây dựng nền QPTD, ANND là gì?",
    "options": [
      {
        "id": "q-D2-72-a",
        "text": "A)\tThường xuyên chăm lo xây dựng Quân đội và công an"
      },
      {
        "id": "q-D2-72-b",
        "text": "B)\tNâng cao ý thức, trách nhiệm công dân cho sinh viên trong xây dựng nền QPTD, ANND"
      },
      {
        "id": "q-D2-72-c",
        "text": "C)\tThường xuyên chăm lo xây dựng LLDQTV và CAND vững mạnh"
      }
    ],
    "correctOptionId": "q-D2-72-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-73",
    "courseId": "nat-def-1",
    "question": "Có bao nhiêu đặc trưng cơ bản của nền QPTD, ANND?",
    "options": [
      {
        "id": "q-D2-73-a",
        "text": "A)\t4"
      },
      {
        "id": "q-D2-73-b",
        "text": "B)\t5"
      },
      {
        "id": "q-D2-73-c",
        "text": "C)\t6"
      }
    ],
    "correctOptionId": "q-D2-73-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-74",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung về nâng cao ý thức, trách nhiệm công dân cho sinh viên trong xây dựng nền QPTD, ANND?",
    "options": [
      {
        "id": "q-D2-74-a",
        "text": "A)\tXây dựng nền QPTD, ANND là trách nhiệm của toàn dân"
      },
      {
        "id": "q-D2-74-b",
        "text": "B)\tXây dựng nền QPTD, ANND là trách nhiệm của đội ngũ cán bộ"
      },
      {
        "id": "q-D2-74-c",
        "text": "C)\tXây dựng tạo chỗ dựa vững chắc đảm bảo an toàn QP - AN"
      }
    ],
    "correctOptionId": "q-D2-74-a",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-75",
    "courseId": "nat-def-1",
    "question": "Đâu là nhiệm vụ xây dựng nền quốc phòng toàn dân, an ninh nhân dân vững mạnh hiện nay?",
    "options": [
      {
        "id": "q-D2-75-a",
        "text": "A)\tXây dựng lực lượng QPAN thường xuyên, liên tục"
      },
      {
        "id": "q-D2-75-b",
        "text": "B)\tXây dựng lực lượng QPAN bảo vệ biên giới"
      },
      {
        "id": "q-D2-75-c",
        "text": "C)\tXây dựng lực lượng QPAN đáp ứng yêu cầu bảo vệ vững chắc Tổ quốc Việt Nam XHCN"
      }
    ],
    "correctOptionId": "q-D2-75-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-76",
    "courseId": "nat-def-1",
    "question": "Để xây dựng tiềm lực kinh tế cần chú trọng vào nội dung nào sau đây?",
    "options": [
      {
        "id": "q-D2-76-a",
        "text": "A)\tXây dựng hậu phương tạo chỗ dựa vững chắc đảm bảo an toàn phát triển kinh tế"
      },
      {
        "id": "q-D2-76-b",
        "text": "B)\tPhát triển công nghiệp quốc phòng, trang bị kỹ thuật hiện đại cho Quân đội và Công an."
      },
      {
        "id": "q-D2-76-c",
        "text": "C)\tPhát triển nông nghiệp, trang bị VKKT hiện đại cho QĐ và CA"
      }
    ],
    "correctOptionId": "q-D2-76-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-77",
    "courseId": "nat-def-1",
    "question": "Để xây dựng tiềm lực kinh tế phải không ngừng cải thiện đời sống, vật chất, tinh thần cho lực lượng nào sau đây?",
    "options": [
      {
        "id": "q-D2-77-a",
        "text": "A)\tCho Công an nhân dân"
      },
      {
        "id": "q-D2-77-b",
        "text": "B)\tCác lực lượng vũ trang nhân dân"
      },
      {
        "id": "q-D2-77-c",
        "text": "C)\tCho Quân đội nhân dân"
      }
    ],
    "correctOptionId": "q-D2-77-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-78",
    "courseId": "nat-def-1",
    "question": "Sinh viên phải làm gì để xây dựng nền quốc phòng toàn dân và xây dựng nền an ninh nhân dân?",
    "options": [
      {
        "id": "q-D2-78-a",
        "text": "A)\tTích cực nghiên cứu nâng cao trình độ khoa học quân sự, nghệ thuật quân sự"
      },
      {
        "id": "q-D2-78-b",
        "text": "B)\tTự giác, tích cực luyện tập các kỹ năng quân sự, an ninh"
      },
      {
        "id": "q-D2-78-c",
        "text": "C)\tXây dựng tinh thần trách nhiệm thực hiện tốt nhiệm vụ QP, AN"
      }
    ],
    "correctOptionId": "q-D2-78-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-79",
    "courseId": "nat-def-1",
    "question": "Có mấy nội dung về tăng cường sự lãnh đạo của Đảng, sự quản lý của nhà nước…với xây dựng nền QPTD, ANND?",
    "options": [
      {
        "id": "q-D2-79-a",
        "text": "A)\t2"
      },
      {
        "id": "q-D2-79-b",
        "text": "B)\t3"
      },
      {
        "id": "q-D2-79-c",
        "text": "C)\t4"
      }
    ],
    "correctOptionId": "q-D2-79-c",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D2-80",
    "courseId": "nat-def-1",
    "question": "Có mấy nội dung về nâng cao ý thức, trách nhiệm công dân cho sinh viên trong xây dựng nền QPTD, ANND?",
    "options": [
      {
        "id": "q-D2-80-a",
        "text": "A)\t2"
      },
      {
        "id": "q-D2-80-b",
        "text": "B)\t3"
      },
      {
        "id": "q-D2-80-c",
        "text": "C)\t4"
      }
    ],
    "correctOptionId": "q-D2-80-b",
    "topicId": "D2",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-1",
    "courseId": "nat-def-1",
    "question": "Tiến hành chiến tranh nhân dân là một quá trình như thế nào?",
    "options": [
      {
        "id": "q-D3-1-a",
        "text": "A)\tLà quá trình sử dụng tiềm lực kinh tế"
      },
      {
        "id": "q-D3-1-b",
        "text": "B)\tLà quá trình sử dụng tiềm lực mọi mặt của đất nước để chuẩn bị và tiến hành chiến tranh"
      },
      {
        "id": "q-D3-1-c",
        "text": "C)\tLà quá trình sử dụng tiềm lực quân sự"
      }
    ],
    "correctOptionId": "q-D3-1-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-2",
    "courseId": "nat-def-1",
    "question": "Mục đích của “Kết hợp sức mạnh dân tộc với sức mạnh thời đại” là gì?",
    "options": [
      {
        "id": "q-D3-2-a",
        "text": "A)\tThế thắng lực"
      },
      {
        "id": "q-D3-2-b",
        "text": "B)\tPhát huy nội lực, tranh thủ ngoại lực"
      },
      {
        "id": "q-D3-2-c",
        "text": "C)\tLực thắng thế"
      }
    ],
    "correctOptionId": "q-D3-2-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-3",
    "courseId": "nat-def-1",
    "question": "Quy luật của giành thắng lợi trong chiến tranh là gì?",
    "options": [
      {
        "id": "q-D3-3-a",
        "text": "A)\tMạnh được, yếu thua"
      },
      {
        "id": "q-D3-3-b",
        "text": "B)\tDựng nước đi đôi với giữ nước"
      },
      {
        "id": "q-D3-3-c",
        "text": "C)\tChính thắng tà"
      }
    ],
    "correctOptionId": "q-D3-3-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-4",
    "courseId": "nat-def-1",
    "question": "Điểm mạnh của địch khi tiến hành xâm lược nước ta là gì?",
    "options": [
      {
        "id": "q-D3-4-a",
        "text": "A)\tDễ triển khai lực lượng, phương tiện chiến tranh trên các địa hình ở nước ta"
      },
      {
        "id": "q-D3-4-b",
        "text": "B)\tLuôn được dư luận thế giới ủng hộ"
      },
      {
        "id": "q-D3-4-c",
        "text": "C)\tCó tiềm lực quân sự, kinh tế mạnh hơn ta gấp nhiều lần"
      }
    ],
    "correctOptionId": "q-D3-4-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-5",
    "courseId": "nat-def-1",
    "question": "Mục đích quan trọng hàng dầu trong chiến tranh nhân dân là gì?",
    "options": [
      {
        "id": "q-D3-5-a",
        "text": "A)\tBảo vệ vững chắc độc lập, chủ quyền, thống nhất toàn vẹn lãnh thổ"
      },
      {
        "id": "q-D3-5-b",
        "text": "B)\tBảo vệ chế độ XHCN, có nghĩa vụ quốc tế cao cả"
      },
      {
        "id": "q-D3-5-c",
        "text": "C)\tBảo vệ nền văn hóa, khoa học kỹ thuật, nền kinh tế"
      }
    ],
    "correctOptionId": "q-D3-5-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-6",
    "courseId": "nat-def-1",
    "question": "Tiến hành chiến tranh nhân dân nhằm mục đích gì?",
    "options": [
      {
        "id": "q-D3-6-a",
        "text": "A)\tĐánh bại hành động gây rối ở nước ta"
      },
      {
        "id": "q-D3-6-b",
        "text": "B)\tĐánh bại âm mưu gây bạo loạn ở nước ta"
      },
      {
        "id": "q-D3-6-c",
        "text": "C)\tĐánh bại ý đồ xâm lược, lật đổ của kẻ thù"
      }
    ],
    "correctOptionId": "q-D3-6-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-7",
    "courseId": "nat-def-1",
    "question": "Trong chiến tranh, kẻ thù thực hiện các biện pháp phi vũ trang nhằm làm gì là chủ yếu?",
    "options": [
      {
        "id": "q-D3-7-a",
        "text": "A)\tLừa bịp dư luận"
      },
      {
        "id": "q-D3-7-b",
        "text": "B)\tTạo sức mạnh của kẻ thù"
      },
      {
        "id": "q-D3-7-c",
        "text": "C)\tTạo liên minh"
      }
    ],
    "correctOptionId": "q-D3-7-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-8",
    "courseId": "nat-def-1",
    "question": "Một trong những cơ sở chủ yếu để ta chủ động tiến hành chiến tranh nhân dân là gì?",
    "options": [
      {
        "id": "q-D3-8-a",
        "text": "A)\tLàm tốt công tác giáo dục quốc phòng, an ninh"
      },
      {
        "id": "q-D3-8-b",
        "text": "B)\tPhát triển các LLVTND ngày càng hiện đại"
      },
      {
        "id": "q-D3-8-c",
        "text": "C)\tĐất nước được chuẩn bị sẵn sàng"
      }
    ],
    "correctOptionId": "q-D3-8-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-9",
    "courseId": "nat-def-1",
    "question": "Đặc điểm cơ bản của chiến tranh nhân dân là gì?",
    "options": [
      {
        "id": "q-D3-9-a",
        "text": "A)\tDiễn ra khẩn trương, quyết liệt phức tạp ngay từ đầu và trong suốt quá trình"
      },
      {
        "id": "q-D3-9-b",
        "text": "B)\tDiễn ra phức tạp, quyết liệt ngay từ đầu và trong suốt quá trình chiến đấu"
      },
      {
        "id": "q-D3-9-c",
        "text": "C)\tDiễn ra khốc liệt ngay từ đầu và trong suốt quá trình chiến đấu"
      }
    ],
    "correctOptionId": "q-D3-9-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-10",
    "courseId": "nat-def-1",
    "question": "Khi tiến hành chiến tranh xâm lược nước ta, kẻ thù có điểm yếu cơ bản nào sau đây?",
    "options": [
      {
        "id": "q-D3-10-a",
        "text": "A)\tRất khó cấu kết với lực lượng phản động bên trong"
      },
      {
        "id": "q-D3-10-b",
        "text": "B)\tKhó khăn khi triển khai lực lượng, phương tiện chiến tranh"
      },
      {
        "id": "q-D3-10-c",
        "text": "C)\tKhả năng đảm bảo vũ khí, phương tiện chiến tranh không tốt"
      }
    ],
    "correctOptionId": "q-D3-10-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-11",
    "courseId": "nat-def-1",
    "question": "Kết hợp kháng chiến với xây dựng trong chiến tranh nhân dân nhằm để làm gì?",
    "options": [
      {
        "id": "q-D3-11-a",
        "text": "A)\tDuy trì tiềm lực quân sự, kinh tế đảm bảo cho chiến tranh"
      },
      {
        "id": "q-D3-11-b",
        "text": "B)\tDuy trì sức mạnh cho đất nước đảm bảo cho chiến tranh"
      },
      {
        "id": "q-D3-11-c",
        "text": "C)\tKết hợp kinh tế với quốc phòng đảm bảo cho chiến tranh"
      }
    ],
    "correctOptionId": "q-D3-11-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-12",
    "courseId": "nat-def-1",
    "question": "Sau cách mạng Tháng 8, lực lượng nào là kẻ thù chính của cách mạng Việt Nam?",
    "options": [
      {
        "id": "q-D3-12-a",
        "text": "A)\tThực dân Pháp."
      },
      {
        "id": "q-D3-12-b",
        "text": "B)\tThực dân Pháp và phát xít Nhật."
      },
      {
        "id": "q-D3-12-c",
        "text": "C)\tThực dân Pháp và quân Tưởng."
      }
    ],
    "correctOptionId": "q-D3-12-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-13",
    "courseId": "nat-def-1",
    "question": "Thắng lợi của dân tộc ta trong kháng chiến chống Mỹ có ý nghĩa gì đối với thế giới?",
    "options": [
      {
        "id": "q-D3-13-a",
        "text": "A)\tLà nguồn cổ vũ to lớn đối với các dân tộc đang đấu tranh chống chủ nghĩa đế quốc"
      },
      {
        "id": "q-D3-13-b",
        "text": "B)\tChấm dứt vĩnh viễn ách thống trị của CNĐQ và chế độ Phong kiến Việt Nam"
      },
      {
        "id": "q-D3-13-c",
        "text": "C)\tGiải phóng hoàn toàn Miền Nam, thống nhất đất nước."
      }
    ],
    "correctOptionId": "q-D3-13-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-14",
    "courseId": "nat-def-1",
    "question": "Thắng lợi của dân tộc ta trong kháng chiến chống Mỹ có ý nghĩa gì đối với thế giới?",
    "options": [
      {
        "id": "q-D3-14-a",
        "text": "A)\tGiải phóng hoàn toàn Miền Nam, thống nhất đất nước, xây dnựg CNCS"
      },
      {
        "id": "q-D3-14-b",
        "text": "B)\tMở ra kỷ nguyên mới của dân tộc, đất nước thống nhất đi lên xây dựng CNXH"
      },
      {
        "id": "q-D3-14-c",
        "text": "C)\tPhá vỡ phòng tuyến quan trọng ngăn chặn Chủ nghĩa cộng sản ở Đông Nam Á của đế quốc Mỹ"
      }
    ],
    "correctOptionId": "q-D3-14-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-15",
    "courseId": "nat-def-1",
    "question": "Có các loại hậu phương nào trong chiến tranh?",
    "options": [
      {
        "id": "q-D3-15-a",
        "text": "A)\tHậu phương quốc gia, hậu phương chiến lược, hậu phương tại chỗ."
      },
      {
        "id": "q-D3-15-b",
        "text": "B)\tHậu phương chiến lược, hậu phương vùng chiến lược, hậu phương tại chỗ"
      },
      {
        "id": "q-D3-15-c",
        "text": "C)\tHậu phương quốc gia, hậu phương chiến lược, hậu phương vùng chiến lược"
      }
    ],
    "correctOptionId": "q-D3-15-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-16",
    "courseId": "nat-def-1",
    "question": "Thế trận chiến tranh nhân dân được tổ chức như thế nào?",
    "options": [
      {
        "id": "q-D3-16-a",
        "text": "A)\tTổ chức rộng trên phạm vi cả nước nhưng có trọng tâm, trọng điểm"
      },
      {
        "id": "q-D3-16-b",
        "text": "B)\tBố trí rộng khắp, rải đều, phân tán ở đâu cũng có người đánh giặc"
      },
      {
        "id": "q-D3-16-c",
        "text": "C)\tBố trí phân tán để tránh thương vong."
      }
    ],
    "correctOptionId": "q-D3-16-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-17",
    "courseId": "nat-def-1",
    "question": "Tổ chức thế trận chiến tranh nhân dân phụ thuộc vào yếu tố nào?",
    "options": [
      {
        "id": "q-D3-17-a",
        "text": "A)\tChỉ phụ thuộc vào việc bố trí LLVT trên phạm vi cả nước"
      },
      {
        "id": "q-D3-17-b",
        "text": "B)\tVào việc tổ chức bố trí lực lượng lao động, dân cư ở từng địa bàn và trên cả nước"
      },
      {
        "id": "q-D3-17-c",
        "text": "C)\tChỉ phụ thuộc vào bố trí dân cư trên cả nước và các khu vực địa bàn chiến lược"
      }
    ],
    "correctOptionId": "q-D3-17-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-18",
    "courseId": "nat-def-1",
    "question": "Trong hai cuộc kháng chiến, chiến dịch nào là chủ yếu, tại sao?",
    "options": [
      {
        "id": "q-D3-18-a",
        "text": "A)\tChiến dịch phòng ngự là chủ yếu vì ta bị địch tiến công"
      },
      {
        "id": "q-D3-18-b",
        "text": "B)\tChiến dịch phòng không là chủ yếu vì địch luôn sử dụng ưu thế không quân đánh ta"
      },
      {
        "id": "q-D3-18-c",
        "text": "C)\tChiến dịch tiến công là chủ yếu vì địch ở trên đất nước ta"
      }
    ],
    "correctOptionId": "q-D3-18-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-19",
    "courseId": "nat-def-1",
    "question": "Có mấy đặc điểm trong chiến tranh nhân dân bảo vệ Tổ quốc?",
    "options": [
      {
        "id": "q-D3-19-a",
        "text": "A)\t3"
      },
      {
        "id": "q-D3-19-b",
        "text": "B)\t4"
      },
      {
        "id": "q-D3-19-c",
        "text": "C)\t5"
      }
    ],
    "correctOptionId": "q-D3-19-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-20",
    "courseId": "nat-def-1",
    "question": "Nội dung quan điểm “thực hiện toàn dân đánh giặc” trong chiến tranh nhân dân có vị trí như thế nào?",
    "options": [
      {
        "id": "q-D3-20-a",
        "text": "A)\tLà quan điểm quyết định thắng lợi trong chiến tranh giải phóng"
      },
      {
        "id": "q-D3-20-b",
        "text": "B)\tLà quan điểm cơ bản xuyên suốt, thể hiện tính nhân dân sâu sắc trong chiến tranh"
      },
      {
        "id": "q-D3-20-c",
        "text": "C)\tLà quan điểm chủ yếu nhằm phát huy sức mạnh của toàn dân, toàn quân"
      }
    ],
    "correctOptionId": "q-D3-20-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-21",
    "courseId": "nat-def-1",
    "question": "Hồ Chí Minh khẳng định mục đích cuộc chiến tranh xâm lược của thực dân Pháp là gì?",
    "options": [
      {
        "id": "q-D3-21-a",
        "text": "A)\tLà đi cướp nước có chủ quyền"
      },
      {
        "id": "q-D3-21-b",
        "text": "B)\tLà đi bóc lột, thống trị"
      },
      {
        "id": "q-D3-21-c",
        "text": "C)\tLà cướp nước, thống trị các dân tộc thuộc địa"
      }
    ],
    "correctOptionId": "q-D3-21-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-22",
    "courseId": "nat-def-1",
    "question": "Một trong những tính chất của chiến tranh nhân dân Việt Nam là gì?",
    "options": [
      {
        "id": "q-D3-22-a",
        "text": "A)\tLà cuộc chiến tranh nhân dân toàn dân, toàn diện dưới sự lãnh đạo của Đảng"
      },
      {
        "id": "q-D3-22-b",
        "text": "B)\tLà cuộc chiến tranh của dân, lấy LLVT ba thứ quân làm nòng cốt"
      },
      {
        "id": "q-D3-22-c",
        "text": "C)\tLà cuộc chiến tranh của dân, do dân và vì dân, dưới sự điều hành của Đảng"
      }
    ],
    "correctOptionId": "q-D3-22-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-23",
    "courseId": "nat-def-1",
    "question": "Mục đích chính trị của cuộc chiến tranh xâm lược là gì?",
    "options": [
      {
        "id": "q-D3-23-a",
        "text": "A)\tThường được chúng che đậy bằng mục đích khác mang tính mỵ dân"
      },
      {
        "id": "q-D3-23-b",
        "text": "B)\tThường chúng bộc lộ ra ngay từ đầu cuộc chiến tranh xâm lược"
      },
      {
        "id": "q-D3-23-c",
        "text": "C)\tThường chúng bộc lộ dần dần trong cuộc chiến tranh xâm lược"
      }
    ],
    "correctOptionId": "q-D3-23-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-24",
    "courseId": "nat-def-1",
    "question": "Đâu là “Điểm yếu” của địch khi tiến hành chiến tranh xâm lược nước ta?",
    "options": [
      {
        "id": "q-D3-24-a",
        "text": "A)\tLà cuộc chiến tranh phi nghĩa, bị dư luận thế giới lên án"
      },
      {
        "id": "q-D3-24-b",
        "text": "B)\tCó tiềm lực khoa học công nghệ hạn chế"
      },
      {
        "id": "q-D3-24-c",
        "text": "C)\tKhả năng chi viện giữa các lực lượng không tốt"
      }
    ],
    "correctOptionId": "q-D3-24-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-25",
    "courseId": "nat-def-1",
    "question": "Thế trận chiến tranh nhân dân là gì?",
    "options": [
      {
        "id": "q-D3-25-a",
        "text": "A)\tLà sự tổ chức bố trí LLVT và phương tiện chiến tranh trên các địa phương"
      },
      {
        "id": "q-D3-25-b",
        "text": "B)\tLà sự tổ chức bố trí LLVT, lực lượng lao động và dân cư trên cả nước"
      },
      {
        "id": "q-D3-25-c",
        "text": "C)\tLà sự tổ chức bố trí lực lượng để tiến hành chiến tranh và hoạt động tác chiến."
      }
    ],
    "correctOptionId": "q-D3-25-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-26",
    "courseId": "nat-def-1",
    "question": "Hãy điền cụm từ đúng trong quan điểm của Đảng ta về chiến tranh nhân dân bảo vệ Tổ quốc:\"tiến hành chiến tranh nhân dân, toàn dân đánh giặc lấy…\"?",
    "options": [
      {
        "id": "q-D3-26-a",
        "text": "A)\tLực lượng vũ trang nhân dân làm nòng cốt"
      },
      {
        "id": "q-D3-26-b",
        "text": "B)\tLực lượng vũ trang 3 thứ quân làm nòng cốt"
      },
      {
        "id": "q-D3-26-c",
        "text": "C)\tLực lượng vũ trang địa phương làm nòng cốt"
      }
    ],
    "correctOptionId": "q-D3-26-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-27",
    "courseId": "nat-def-1",
    "question": "Tính chất của chiến tranh nhân dân bảo vệ Tổ quốc ở nước ta là gì ?",
    "options": [
      {
        "id": "q-D3-27-a",
        "text": "A)\tChiến tranh chính nghĩa, bảo vệ Tổ quốc"
      },
      {
        "id": "q-D3-27-b",
        "text": "B)\tChiến tranh chính nghĩa, tự vệ, cách mạng"
      },
      {
        "id": "q-D3-27-c",
        "text": "C)\tChiến tranh chính nghĩa, tự vệ, tự chủ"
      }
    ],
    "correctOptionId": "q-D3-27-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-28",
    "courseId": "nat-def-1",
    "question": "Lực lượng tiến hành chiến tranh nhân dân là lực lượng nào sau đây?",
    "options": [
      {
        "id": "q-D3-28-a",
        "text": "A)\tLực lượng vũ tranh nhân dân 3 thứ quân"
      },
      {
        "id": "q-D3-28-b",
        "text": "B)\tToàn dân, toàn quân và tất cả các lực lượng"
      },
      {
        "id": "q-D3-28-c",
        "text": "C)\tQuân đội nhân dân và công an nhân dân"
      }
    ],
    "correctOptionId": "q-D3-28-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-29",
    "courseId": "nat-def-1",
    "question": "Tính chất của cuộc chiến tranh nhân dân Việt Nam là gì?",
    "options": [
      {
        "id": "q-D3-29-a",
        "text": "A)\tTự vệ, toàn diện, tích cực"
      },
      {
        "id": "q-D3-29-b",
        "text": "B)\tToàn dân, toàn diện, sáng tạo"
      },
      {
        "id": "q-D3-29-c",
        "text": "C)\tMang tính hiện đại"
      }
    ],
    "correctOptionId": "q-D3-29-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-30",
    "courseId": "nat-def-1",
    "question": "Âm mưu của kẻ thù khi xâm lược nước ta là gì?",
    "options": [
      {
        "id": "q-D3-30-a",
        "text": "A)\tĐánh chắc, tiến chắc"
      },
      {
        "id": "q-D3-30-b",
        "text": "B)\tĐánh nhanh, thắng nhanh"
      },
      {
        "id": "q-D3-30-c",
        "text": "C)\tĐánh lâu dài nhằm lật đổ chế độ"
      }
    ],
    "correctOptionId": "q-D3-30-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-31",
    "courseId": "nat-def-1",
    "question": "Thắng lợi trên mặt trận nào sau đây là yếu tố quyết định để kết thúc chiến tranh?",
    "options": [
      {
        "id": "q-D3-31-a",
        "text": "A)\tChính trị"
      },
      {
        "id": "q-D3-31-b",
        "text": "B)\tKinh tế, văn hóa"
      },
      {
        "id": "q-D3-31-c",
        "text": "C)\tQuân sự"
      }
    ],
    "correctOptionId": "q-D3-31-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-32",
    "courseId": "nat-def-1",
    "question": "Để đánh thắng đội quân xâm lược trong chiến tranh nhân dân bảo vệ Tổ quốc Đảng ta dựa vào sức mạnh nào sau đây?",
    "options": [
      {
        "id": "q-D3-32-a",
        "text": "A)\tSức mạnh của lực lượng vũ trang 3 thứ quân"
      },
      {
        "id": "q-D3-32-b",
        "text": "B)\tSức mạnh của lực lượng vũ trang"
      },
      {
        "id": "q-D3-32-c",
        "text": "C)\tSức mạnh của toàn dân"
      }
    ],
    "correctOptionId": "q-D3-32-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-33",
    "courseId": "nat-def-1",
    "question": "Theo tư tưởng Hồ Chí Minh, trong xây dựng phong trào toàn dân đánh giặc thì lực lượng vũ trang nhân dân có vị trí như thế nào?",
    "options": [
      {
        "id": "q-D3-33-a",
        "text": "A)\tTrụ cột"
      },
      {
        "id": "q-D3-33-b",
        "text": "B)\tNòng cốt"
      },
      {
        "id": "q-D3-33-c",
        "text": "C)\tXung phong"
      }
    ],
    "correctOptionId": "q-D3-33-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-34",
    "courseId": "nat-def-1",
    "question": "Trong chiến tranh nhân dân, vì sao phải kết hợp đấu tranh quân sự với bảo đảm an ninh chính trị?",
    "options": [
      {
        "id": "q-D3-34-a",
        "text": "A)\tLực lượng phản động sẽ tiến hành các hoạt động phá hoại làm rối loạn hậu phương ta"
      },
      {
        "id": "q-D3-34-b",
        "text": "B)\tLực lượng phản động lợi dụng chiến tranh nổi dậy cướp chính quyền."
      },
      {
        "id": "q-D3-34-c",
        "text": "C)\tLực lượng phản động lợi dụng chiến tranh chạy ra nước ngoài để tập hợp lực lượng"
      }
    ],
    "correctOptionId": "q-D3-34-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-35",
    "courseId": "nat-def-1",
    "question": "Chỉ thị kháng chiến kiến quốc chỉ ra ba việc khó khăn của cách mạng Việt Nam là gì?",
    "options": [
      {
        "id": "q-D3-35-a",
        "text": "A)\tChống giặc đói, chống giặc dốt, các thế lực phản động"
      },
      {
        "id": "q-D3-35-b",
        "text": "B)\tChống Pháp, chống Nhật, chống quân Tưởng, xóa mù chữ"
      },
      {
        "id": "q-D3-35-c",
        "text": "C)\tChống thực dân Pháp, trừ nạn đói, xử trí với bọn Đại Việt, Việt Nam quốc dân đảng"
      }
    ],
    "correctOptionId": "q-D3-35-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-36",
    "courseId": "nat-def-1",
    "question": "Tháng 12/1946 Bác kêu gọi nhân dân ta đứng lên đánh thực dân Pháp với tinh thần như thế nào?",
    "options": [
      {
        "id": "q-D3-36-a",
        "text": "A)\tThà chết được tự do còn hơn sống làm nô lệ"
      },
      {
        "id": "q-D3-36-b",
        "text": "B)\tQuyết tử cho Tổ quốc quyết sinh"
      },
      {
        "id": "q-D3-36-c",
        "text": "C)\tThà hy sinh tất cả"
      }
    ],
    "correctOptionId": "q-D3-36-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-37",
    "courseId": "nat-def-1",
    "question": "Tháng 11/ 1946, thực dân Pháp tăng them quân, đổ bộ lên Đà Nẵng, Đồ Sơn, Cát Bà để thực hiện chiến lược gì?",
    "options": [
      {
        "id": "q-D3-37-a",
        "text": "A)\tChứng minh cho thế giới biết sức mạnh quân sự của Mỹ."
      },
      {
        "id": "q-D3-37-b",
        "text": "B)\tRăn đe các nước đang đấu tranh chống Mỹ"
      },
      {
        "id": "q-D3-37-c",
        "text": "C)\tĐánh nhanh, thắng nhanh"
      }
    ],
    "correctOptionId": "q-D3-37-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-38",
    "courseId": "nat-def-1",
    "question": "Trong chiến tranh nhân dân bảo vệ Tổ quốc, tiến hành chiến tranh toàn diện được thể hiện như thế nào?",
    "options": [
      {
        "id": "q-D3-38-a",
        "text": "A)\tĐánh địch trên các chiến trường: miền núi, đồng bằng, trên không, trên biển…"
      },
      {
        "id": "q-D3-38-b",
        "text": "B)\tĐánh địch từ xa, đánh địch trên không, trên biển, trên đất liền…"
      },
      {
        "id": "q-D3-38-c",
        "text": "C)\tTiến công địch trên tất cả các mặt trận: quân sự, chính trị, kinh tế, ngoại giao..."
      }
    ],
    "correctOptionId": "q-D3-38-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-39",
    "courseId": "nat-def-1",
    "question": "Đâu là “Đối tượng tác chiến” của chiến tranh nhân dân bảo vệ Tổ quốc?",
    "options": [
      {
        "id": "q-D3-39-a",
        "text": "A)\tNhững lực lượng xâm phạm an ninh chính trị, tiến hành chiến tranh xâm lược"
      },
      {
        "id": "q-D3-39-b",
        "text": "B)\tNhững lực lượng gây Bạo loạn lật đổ, tiến hành chiến tranh xâm lược"
      },
      {
        "id": "q-D3-39-c",
        "text": "C)\tChủ nghĩa đế quốc và lực lượng phản động có hành động phá hoại, xâm lược lật đổ cách mạng"
      }
    ],
    "correctOptionId": "q-D3-39-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-40",
    "courseId": "nat-def-1",
    "question": "Trong chiến tranh nhân dân nội dung: “Phối hợp chặt chẽ chống quân địch tiến công từ bên ngoài vào và BLLĐ bên trong” được xác định như thế nào?",
    "options": [
      {
        "id": "q-D3-40-a",
        "text": "A)\tLà nội dung chủ yếu"
      },
      {
        "id": "q-D3-40-b",
        "text": "B)\tLà nội dung thứ yếu"
      },
      {
        "id": "q-D3-40-c",
        "text": "C)\tLà nội dung có ý nghĩa quyết định"
      }
    ],
    "correctOptionId": "q-D3-40-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-41",
    "courseId": "nat-def-1",
    "question": "Nếu chiến tranh xảy ra, chúng ta đánh giá quân địch có điểm mạnh gì?",
    "options": [
      {
        "id": "q-D3-41-a",
        "text": "A)\tCó tiềm lực quân sự, kinh tế, khoa học công nghệ lớn hơn ta gấp nhiều lần"
      },
      {
        "id": "q-D3-41-b",
        "text": "B)\tGiàu về kinh tế, khả năng bảo đảm cho cuộc chiến tranh lớn"
      },
      {
        "id": "q-D3-41-c",
        "text": "C)\tCó vũ khí rất hiện đại, con người được đào tạo về mọ mặt"
      }
    ],
    "correctOptionId": "q-D3-41-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-42",
    "courseId": "nat-def-1",
    "question": "Khi chiến tranh xảy ra, lực lượng nào là lực lượng nòng cốt cho địa phương đánh giặc?",
    "options": [
      {
        "id": "q-D3-42-a",
        "text": "A)\tLực lượng dự bị động viên và dân quân tự vệ"
      },
      {
        "id": "q-D3-42-b",
        "text": "B)\tBộ đội địa phương và lực lượng dự bị động viên"
      },
      {
        "id": "q-D3-42-c",
        "text": "C)\tBộ đội địa phương và dân quân tự vệ"
      }
    ],
    "correctOptionId": "q-D3-42-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-43",
    "courseId": "nat-def-1",
    "question": "Trong chiến tranh, yếu tố nào quyết định thắng lợi trên chiến trường?",
    "options": [
      {
        "id": "q-D3-43-a",
        "text": "A)\tVũ khí hiện đại và phương tiện tốt quyết định"
      },
      {
        "id": "q-D3-43-b",
        "text": "B)\tVũ khí hiện đại và người chỉ huy giỏi, người chỉ huy là quyết định"
      },
      {
        "id": "q-D3-43-c",
        "text": "C)\tCon người và vũ khí, con người là quyết định"
      }
    ],
    "correctOptionId": "q-D3-43-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-44",
    "courseId": "nat-def-1",
    "question": "Trong chiến tranh nhân dân thì “Lực lượng toàn dân” được tổ chức như thế nào?",
    "options": [
      {
        "id": "q-D3-44-a",
        "text": "A)\tTổ chức chặt chẽ thành lực lượng quân sự ở từng địa phương và trên cả nước"
      },
      {
        "id": "q-D3-44-b",
        "text": "B)\tTổ chức thành lực lượng quân sự kết hợp chặt chẽ với LLVT"
      },
      {
        "id": "q-D3-44-c",
        "text": "C)\tTổ chức chặt chẽ thành lực lượng quần chúng rộng rãi và lực lượng quân sự"
      }
    ],
    "correctOptionId": "q-D3-44-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-45",
    "courseId": "nat-def-1",
    "question": "Hậu phương trong chiến tranh có đặc điểm gì?",
    "options": [
      {
        "id": "q-D3-45-a",
        "text": "A)\tĐịa phương phía sau, không bị kẻ địch đánh phá, có điều kiện xây dựng về mọi mặt"
      },
      {
        "id": "q-D3-45-b",
        "text": "B)\tĐịa phương nằm sâu trong đất liền, không có chiến sự"
      },
      {
        "id": "q-D3-45-c",
        "text": "C)\tĐịa phương không có hoặc ít có chiến sự, tương đối an toàn ổn định"
      }
    ],
    "correctOptionId": "q-D3-45-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-46",
    "courseId": "nat-def-1",
    "question": "Thủ đoạn của địch khi tiến hành xâm lược nước ta?",
    "options": [
      {
        "id": "q-D3-46-a",
        "text": "A)\tBao vây, phong tỏa, sau sử dụng hỏa lực đánh bất ngờ, ồ ạt, tiến tới lật đổ"
      },
      {
        "id": "q-D3-46-b",
        "text": "B)\tTriển khai lực lượng đánh bất ngờ, bị động về chiến lược"
      },
      {
        "id": "q-D3-46-c",
        "text": "C)\tKết hợp lực lượng phản động bên trong với các lực lượng yêu chuộng hòa bình"
      }
    ],
    "correctOptionId": "q-D3-46-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-47",
    "courseId": "nat-def-1",
    "question": "Khi tiến hành chiến tranh xâm lược nước ta địch có điểm yếu nào?",
    "options": [
      {
        "id": "q-D3-47-a",
        "text": "A)\tĐây là cuộc chiến tranh phi nghĩa, bị dư luận thế giới lên án"
      },
      {
        "id": "q-D3-47-b",
        "text": "B)\tĐây là cuộc chiến tranh chính nghĩa được dư luận thế giới ủng hộ"
      },
      {
        "id": "q-D3-47-c",
        "text": "C)\tSức cơ động và vũ khí tối tân"
      }
    ],
    "correctOptionId": "q-D3-47-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-48",
    "courseId": "nat-def-1",
    "question": "Lực lượng vũ trang 3 thứ quân bao gồm những lực lượng nào?",
    "options": [
      {
        "id": "q-D3-48-a",
        "text": "A)\tBộ đội chủ lực; bộ đội địa phương; dân quân du kích"
      },
      {
        "id": "q-D3-48-b",
        "text": "B)\tBộ đội chủ lực; bộ đội địa phương; dân quân tự vệ"
      },
      {
        "id": "q-D3-48-c",
        "text": "C)\tBộ đội chủ lực, công an, dân quân tự vệ"
      }
    ],
    "correctOptionId": "q-D3-48-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-49",
    "courseId": "nat-def-1",
    "question": "Thế nào là cuộc chiến tranh mang tính hiện đại?",
    "options": [
      {
        "id": "q-D3-49-a",
        "text": "A)\tHiện đại về vũ khí, trang bị, tri thức, và nghệ thuật quân sự"
      },
      {
        "id": "q-D3-49-b",
        "text": "B)\tHiện đại về nghệ thuật, vũ khí được đầu tư hiện đại"
      },
      {
        "id": "q-D3-49-c",
        "text": "C)\tHiện đại về trang bị, tri thức"
      }
    ],
    "correctOptionId": "q-D3-49-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-50",
    "courseId": "nat-def-1",
    "question": "Tiến hành chiến tranh nhân dân, toàn dân đánh giặc Đảng ta xác định lấy lực lượng nào làm nòng cốt?",
    "options": [
      {
        "id": "q-D3-50-a",
        "text": "A)\tBộ đội chủ lực"
      },
      {
        "id": "q-D3-50-b",
        "text": "B)\tDân quân tự vệ"
      },
      {
        "id": "q-D3-50-c",
        "text": "C)\tLực lượng vũ trang nhân dân"
      }
    ],
    "correctOptionId": "q-D3-50-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-51",
    "courseId": "nat-def-1",
    "question": "Trong tiến hành chiến tranh toàn diện, đấu tranh trên lĩnh vực nào là chủ yếu?",
    "options": [
      {
        "id": "q-D3-51-a",
        "text": "A)\tĐấu tranh trên lĩnh vực chính trị"
      },
      {
        "id": "q-D3-51-b",
        "text": "B)\tĐấu tranh trên lĩnh vực ngoại giao"
      },
      {
        "id": "q-D3-51-c",
        "text": "C)\tĐấu tranh trên lĩnh vực quân sự"
      }
    ],
    "correctOptionId": "q-D3-51-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-52",
    "courseId": "nat-def-1",
    "question": "Cuộc chiến tranh nhân dân của ta là cuộc chiến tranh như thế nào?",
    "options": [
      {
        "id": "q-D3-52-a",
        "text": "A)\tLà một cuộc thử thách toàn diện trên các lĩnh vực"
      },
      {
        "id": "q-D3-52-b",
        "text": "B)\tLà một cuộc chiến tranh chính nghĩa, tự vệ, cách mạng"
      },
      {
        "id": "q-D3-52-c",
        "text": "C)\tLà một cuộc thử sức mạnh về vật chất"
      }
    ],
    "correctOptionId": "q-D3-52-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-53",
    "courseId": "nat-def-1",
    "question": "Yếu tố nào quyết định đến giành thắng lợi trong chiến tranh?",
    "options": [
      {
        "id": "q-D3-53-a",
        "text": "A)\tThắng lợi trên chiến trường"
      },
      {
        "id": "q-D3-53-b",
        "text": "B)\tThắng lợi trên bàn đàm phán"
      },
      {
        "id": "q-D3-53-c",
        "text": "C)\tThắng lợi trong tuyên truyền vận động"
      }
    ],
    "correctOptionId": "q-D3-53-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-54",
    "courseId": "nat-def-1",
    "question": "Trong chiến tranh những hình thức đấu tranh nào là hình thức đấu tranh cơ bản?",
    "options": [
      {
        "id": "q-D3-54-a",
        "text": "A)\tĐấu tranh tư tưởng, văn hóa"
      },
      {
        "id": "q-D3-54-b",
        "text": "B)\tĐấu tranh kinh tế"
      },
      {
        "id": "q-D3-54-c",
        "text": "C)\tĐấu tranh vũ trang, đấu tranh chính trị"
      }
    ],
    "correctOptionId": "q-D3-54-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-55",
    "courseId": "nat-def-1",
    "question": "Tại sao phải thu hẹp không gian chiến tranh?",
    "options": [
      {
        "id": "q-D3-55-a",
        "text": "A)\tĐể không cho địch mở rộng chiến tranh ra phạm vi cả nước"
      },
      {
        "id": "q-D3-55-b",
        "text": "B)\tĐể tập trung lực lượng tiêu diệt địch"
      },
      {
        "id": "q-D3-55-c",
        "text": "C)\tĐể phát huy khả năng tiềm lực quân sự trong tiêu diệt địch"
      }
    ],
    "correctOptionId": "q-D3-55-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-56",
    "courseId": "nat-def-1",
    "question": "Chuẩn bị mọi mặt cho chiến tranh thì mặt nào giữ vai trò quan trọng nhất?",
    "options": [
      {
        "id": "q-D3-56-a",
        "text": "A)\tChuẩn bị về vũ khí, khí tài"
      },
      {
        "id": "q-D3-56-b",
        "text": "B)\tChuẩn bị về con người"
      },
      {
        "id": "q-D3-56-c",
        "text": "C)\tChuẩn bị về kế hoạch tác chiến"
      }
    ],
    "correctOptionId": "q-D3-56-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-57",
    "courseId": "nat-def-1",
    "question": "Sức mạnh trong chiến tranh được thể hiện ở các yếu tố thế nào?",
    "options": [
      {
        "id": "q-D3-57-a",
        "text": "A)\tLà sức mạnh tổng hợp của các yếu tố"
      },
      {
        "id": "q-D3-57-b",
        "text": "B)\tLà sức mạnh của con người"
      },
      {
        "id": "q-D3-57-c",
        "text": "C)\tLà sức mạnh của vũ khí, khí tài"
      }
    ],
    "correctOptionId": "q-D3-57-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-58",
    "courseId": "nat-def-1",
    "question": "Tại sao phải vừa kháng chiến, vừa duy trì sản xuất trong chiến tranh bảo vệ Tổ quốc?",
    "options": [
      {
        "id": "q-D3-58-a",
        "text": "A)\tĐể cung cấp vật chất cho chiến tranh"
      },
      {
        "id": "q-D3-58-b",
        "text": "B)\tĐể đảm bảo vật chất cho chiến tranh và ổn định đời sống nhân dân"
      },
      {
        "id": "q-D3-58-c",
        "text": "C)\tĐể tạo tiềm lực kinh tế cho chiến tranh"
      }
    ],
    "correctOptionId": "q-D3-58-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-59",
    "courseId": "nat-def-1",
    "question": "Trước chiến tranh xảy ra phải chuẩn bị tốt các kế hoạch nào?",
    "options": [
      {
        "id": "q-D3-59-a",
        "text": "A)\tKế hoạch chuyển đất nước từ thời bình sang thời chiến"
      },
      {
        "id": "q-D3-59-b",
        "text": "B)\tKế hoạch kinh tế về con người về cơ sở vật chất, phương tiện chiến tranh hiện đại"
      },
      {
        "id": "q-D3-59-c",
        "text": "C)\tKế hoạch kết hợp kinh tế với quốc phòng, kịp thời chuyển đất nước sang thời chiến; động viên thời chiến; tổ chức phòng thủ dân sự, phân tán, sơ tán, phòng tránh."
      }
    ],
    "correctOptionId": "q-D3-59-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-60",
    "courseId": "nat-def-1",
    "question": "Trong chiến tranh kết hợp giữa đấu tranh quân sự trên chiến trường với bảo đảm yếu tố nào ở hậu phương?",
    "options": [
      {
        "id": "q-D3-60-a",
        "text": "A)\tAn ninh chính trị, giữ gìn trật tự, an toàn xã hội"
      },
      {
        "id": "q-D3-60-b",
        "text": "B)\tAn ninh kinh tế"
      },
      {
        "id": "q-D3-60-c",
        "text": "C)\tĐảm bảo an toàn cho nhân dân"
      }
    ],
    "correctOptionId": "q-D3-60-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-61",
    "courseId": "nat-def-1",
    "question": "Để tạo sức mạnh tổng hợp trong chiến tranh cần kết hợp sức mạnh nào?",
    "options": [
      {
        "id": "q-D3-61-a",
        "text": "A)\tSức mạnh con người với sức mạnh vật chất"
      },
      {
        "id": "q-D3-61-b",
        "text": "B)\tSức mạnh dân tộc với sức mạnh thời đại"
      },
      {
        "id": "q-D3-61-c",
        "text": "C)\tSức mạnh kinh tế với khoa học kỹ thuật"
      }
    ],
    "correctOptionId": "q-D3-61-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-62",
    "courseId": "nat-def-1",
    "question": "Mục đích của phát huy nội lực, tranh thủ ngoại lực trong chiến tranh là gì?",
    "options": [
      {
        "id": "q-D3-62-a",
        "text": "A)\tĐể tăng tiềm lực vật chất cho chiến tranh"
      },
      {
        "id": "q-D3-62-b",
        "text": "B)\tĐể tạo sức mạnh tổng hợp cho chiến tranh"
      },
      {
        "id": "q-D3-62-c",
        "text": "C)\tĐể tăng sức mạnh cho chiến tranh"
      }
    ],
    "correctOptionId": "q-D3-62-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-63",
    "courseId": "nat-def-1",
    "question": "Thế trận chiến tranh nhân dân được bố trí như thế nào?",
    "options": [
      {
        "id": "q-D3-63-a",
        "text": "A)\tTrên một khu vực"
      },
      {
        "id": "q-D3-63-b",
        "text": "B)\tTrên một vùng chiến lược"
      },
      {
        "id": "q-D3-63-c",
        "text": "C)\tTrên cả nước có trọng tâm, trọng điểm"
      }
    ],
    "correctOptionId": "q-D3-63-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-64",
    "courseId": "nat-def-1",
    "question": "Để có thế trận chiến tranh nhân dân vững chắc, hiện nay cần tập trung xây dựng khu vực phòng thủ như thế nào?",
    "options": [
      {
        "id": "q-D3-64-a",
        "text": "A)\tVững mạnh toàn diện"
      },
      {
        "id": "q-D3-64-b",
        "text": "B)\tVững mạnh về tiềm lực kinh tế"
      },
      {
        "id": "q-D3-64-c",
        "text": "C)\tVững mạnh về quân sự"
      }
    ],
    "correctOptionId": "q-D3-64-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-65",
    "courseId": "nat-def-1",
    "question": "Lực lượng tiến hành chiến tranh nhân dân?",
    "options": [
      {
        "id": "q-D3-65-a",
        "text": "A)\tLực lượng Quân đội"
      },
      {
        "id": "q-D3-65-b",
        "text": "B)\tLực lượng Công an"
      },
      {
        "id": "q-D3-65-c",
        "text": "C)\tToàn dân"
      }
    ],
    "correctOptionId": "q-D3-65-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-66",
    "courseId": "nat-def-1",
    "question": "Chiến tranh nhân dân do lực lượng nào lãnh đạo?",
    "options": [
      {
        "id": "q-D3-66-a",
        "text": "A)\tDo Đảng ta lãnh đạo"
      },
      {
        "id": "q-D3-66-b",
        "text": "B)\tDo các cơ quan của Nhà nước lãnh đạo"
      },
      {
        "id": "q-D3-66-c",
        "text": "C)\tDo Đảng bộ Quân đội lãnh đạo"
      }
    ],
    "correctOptionId": "q-D3-66-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-67",
    "courseId": "nat-def-1",
    "question": "Xây dựng LLVT nhân dân lấy xây dựng về yếu tố nào làm cơ sở?",
    "options": [
      {
        "id": "q-D3-67-a",
        "text": "A)\tXây dựng về khoa học kỹ thuật"
      },
      {
        "id": "q-D3-67-b",
        "text": "B)\tXây dựng về chính trị"
      },
      {
        "id": "q-D3-67-c",
        "text": "C)\tXây dựng về nền nếp chính quy"
      }
    ],
    "correctOptionId": "q-D3-67-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-68",
    "courseId": "nat-def-1",
    "question": "Kẻ thù xâm lược nước ta, có thể sẽ sử dụng lực lượng tiến công như thế nào?",
    "options": [
      {
        "id": "q-D3-68-a",
        "text": "A)\tKết hợp lực lượng tiến công từ bên ngoài với bạo loạn lật đổ ở bên trong"
      },
      {
        "id": "q-D3-68-b",
        "text": "B)\tSử dụng lực lượng bên ngoài tiến công ồ ạt vào trong đất nước ta"
      },
      {
        "id": "q-D3-68-c",
        "text": "C)\tSử dụng bạo loạn bên trong để chiến tranh lật đổ bộ máy chính quyền"
      }
    ],
    "correctOptionId": "q-D3-68-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-69",
    "courseId": "nat-def-1",
    "question": "Thế nào là đánh giặc toàn diện?",
    "options": [
      {
        "id": "q-D3-69-a",
        "text": "A)\tĐánh giặc trên lĩnh vực kinh tế, ngoại giao, khoa học kỹ thuật…"
      },
      {
        "id": "q-D3-69-b",
        "text": "B)\tĐánh giặc trên tất cả các lĩnh vực: Chính trị, quân sự, kinh tế, ngoại giao, văn hóa - xã hội…"
      },
      {
        "id": "q-D3-69-c",
        "text": "C)\tĐánh giặc trên lĩnh vực Quân sự, kinh tế kết hợp với địch vận…"
      }
    ],
    "correctOptionId": "q-D3-69-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-70",
    "courseId": "nat-def-1",
    "question": "Trong chiến tranh nhân tố nào giữ vai trò quyết định?",
    "options": [
      {
        "id": "q-D3-70-a",
        "text": "A)\tVũ khí, khí tài"
      },
      {
        "id": "q-D3-70-b",
        "text": "B)\tPhương tiện, kỹ thuật"
      },
      {
        "id": "q-D3-70-c",
        "text": "C)\tCon người"
      }
    ],
    "correctOptionId": "q-D3-70-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-71",
    "courseId": "nat-def-1",
    "question": "Trong chiến tranh nhân dân của ta lấy phát huy sức mạnh nào là chính?",
    "options": [
      {
        "id": "q-D3-71-a",
        "text": "A)\tPhát huy sức mạnh của dân tộc"
      },
      {
        "id": "q-D3-71-b",
        "text": "B)\tPhát huy sức mạnh của thời đại"
      },
      {
        "id": "q-D3-71-c",
        "text": "C)\tPhát huy sức mạnh của các dân tộc yêu chuộng hòa bình trên thế giới"
      }
    ],
    "correctOptionId": "q-D3-71-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-72",
    "courseId": "nat-def-1",
    "question": "Mục đích của chiến tranh nhân dân bảo vệ Tổ quốc?",
    "options": [
      {
        "id": "q-D3-72-a",
        "text": "A)\tBảo vệ vững chắc độc lập, chủ quyền của đất nước"
      },
      {
        "id": "q-D3-72-b",
        "text": "B)\tBảo vệ thành quả cách mạng của Đảng, nhà nước và nhân dân"
      },
      {
        "id": "q-D3-72-c",
        "text": "C)\tĐánh bại ý đồ xâm lược lật đổ của kẻ thù đối với cách mạng nước ta"
      }
    ],
    "correctOptionId": "q-D3-72-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-73",
    "courseId": "nat-def-1",
    "question": "Trongtiến hành chiến tranh nhân dân thì sử dụng tiềm lực nào làm nòng cốt?",
    "options": [
      {
        "id": "q-D3-73-a",
        "text": "A)\tTiềm lực khoa học, công nghệ"
      },
      {
        "id": "q-D3-73-b",
        "text": "B)\tTiềm lực kinh tế"
      },
      {
        "id": "q-D3-73-c",
        "text": "C)\tTiềm lực quốc phòng, an ninh"
      }
    ],
    "correctOptionId": "q-D3-73-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-74",
    "courseId": "nat-def-1",
    "question": "Mục đích của các thế lực thù địch lợi dụng vấn đề dân tộc, tôn giáo, dân chủ, nhân quyền để làm gì đối với cách mạng nước ta?",
    "options": [
      {
        "id": "q-D3-74-a",
        "text": "A)\tLàm con bài chính trị"
      },
      {
        "id": "q-D3-74-b",
        "text": "B)\tĐể tuyên truyền quan điểm sai trái"
      },
      {
        "id": "q-D3-74-c",
        "text": "C)\tĐể tạo cớ can thiệp vào công việc nội bộ của nước ta"
      }
    ],
    "correctOptionId": "q-D3-74-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-75",
    "courseId": "nat-def-1",
    "question": "Khi tiến hành chiến tranh xâm lược nước ta địch có điểm mạnh mang tính ưu thế tuyệt đối nào?",
    "options": [
      {
        "id": "q-D3-75-a",
        "text": "A)\tVề sức mạnh quân sự, kinh tế và tiềm lực KHCN"
      },
      {
        "id": "q-D3-75-b",
        "text": "B)\tVề sức mạnh chính trị"
      },
      {
        "id": "q-D3-75-c",
        "text": "C)\tVề sức mạnh vật chất"
      }
    ],
    "correctOptionId": "q-D3-75-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-76",
    "courseId": "nat-def-1",
    "question": "Tại sao ta phải tiến hành chiến tranh toàn dân, toàn diện?",
    "options": [
      {
        "id": "q-D3-76-a",
        "text": "A)\tVì đây là cuộc chiến tranh quyết liệt, phức tạp"
      },
      {
        "id": "q-D3-76-b",
        "text": "B)\tĐể huy động mọi nguồn lực trong chiến tranh"
      },
      {
        "id": "q-D3-76-c",
        "text": "C)\tĐể lôi kéo nhân dân vào cuộc chiến tranh"
      }
    ],
    "correctOptionId": "q-D3-76-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-77",
    "courseId": "nat-def-1",
    "question": "Có mấy quan điểm của Đảng trong chiến tranh nhân dân bảo vệ Tổ quốc?",
    "options": [
      {
        "id": "q-D3-77-a",
        "text": "A)\t3"
      },
      {
        "id": "q-D3-77-b",
        "text": "B)\t5"
      },
      {
        "id": "q-D3-77-c",
        "text": "C)\t6"
      }
    ],
    "correctOptionId": "q-D3-77-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-78",
    "courseId": "nat-def-1",
    "question": "Có mấy nội dung chủ yếu trong chiến tranh nhân dân bảo vệ Tổ quốc?",
    "options": [
      {
        "id": "q-D3-78-a",
        "text": "A)\t2"
      },
      {
        "id": "q-D3-78-b",
        "text": "B)\t3"
      },
      {
        "id": "q-D3-78-c",
        "text": "C)\t4"
      }
    ],
    "correctOptionId": "q-D3-78-b",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-79",
    "courseId": "nat-def-1",
    "question": "Trong các quan điểm của Đảng trong chiến tranh nhân dân bảo vệ Tổ quốc thì quan điểm nào là cơ bản xuyên suốt nhất?",
    "options": [
      {
        "id": "q-D3-79-a",
        "text": "A)\tQuan điểm 1"
      },
      {
        "id": "q-D3-79-b",
        "text": "B)\tQuan điểm 2"
      },
      {
        "id": "q-D3-79-c",
        "text": "C)\tQuan điểm 3"
      }
    ],
    "correctOptionId": "q-D3-79-a",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D3-80",
    "courseId": "nat-def-1",
    "question": "Trong chiến tranh hình thức đấu tranh chính trị được xác định là hình thức đấu tranh gì?",
    "options": [
      {
        "id": "q-D3-80-a",
        "text": "A)\tLà hình thức đấu tranh quan trọng"
      },
      {
        "id": "q-D3-80-b",
        "text": "B)\tLà hình thức đấu tranh chủ yếu nhất"
      },
      {
        "id": "q-D3-80-c",
        "text": "C)\tLà một hình thức đấu tranh cơ bản"
      }
    ],
    "correctOptionId": "q-D3-80-c",
    "topicId": "D3",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-1",
    "courseId": "nat-def-1",
    "question": "Lực lượng vũ trang nhân dân Việt Nam bao gồm các lực lượng nào?",
    "options": [
      {
        "id": "q-D4-1-a",
        "text": "A)\tBộ đội chủ lực, bộ đội địa phương và dân quân tự vệ"
      },
      {
        "id": "q-D4-1-b",
        "text": "B)\tBộ đội chủ lực, bộ đội biên phòng và cảnh sát biển"
      },
      {
        "id": "q-D4-1-c",
        "text": "C)\tQuân đội nhân dân, công an nhân dân và dân quân tự vệ"
      }
    ],
    "correctOptionId": "q-D4-1-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-2",
    "courseId": "nat-def-1",
    "question": "Đảng Cộng sản Việt Nam lãnh đạo lực lượng vũ trang nhân dân theo nguyên tắc nào?",
    "options": [
      {
        "id": "q-D4-2-a",
        "text": "A)\tTuyệt đối, trực tiếp"
      },
      {
        "id": "q-D4-2-b",
        "text": "B)\tTuyệt đối, toàn diện"
      },
      {
        "id": "q-D4-2-c",
        "text": "C)\tTuyệt đối, trực tiếp, về mọi mặt"
      }
    ],
    "correctOptionId": "q-D4-2-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-3",
    "courseId": "nat-def-1",
    "question": "Đảng Cộng sản Việt Nam lãnh đạo lực lượng vũ trang nhân dân như thế nào?",
    "options": [
      {
        "id": "q-D4-3-a",
        "text": "A)\tTheo hệ thống tổ chức của Đảng từ Trung ương đến cơ sở"
      },
      {
        "id": "q-D4-3-b",
        "text": "B)\tTheo hệ thống tổ chức của Đảng từ Bộ Quốc phòng đến Tiểu đội"
      },
      {
        "id": "q-D4-3-c",
        "text": "C)\tTheo hệ thống tổ chức của Đảng từ Trung ương đến địa phương"
      }
    ],
    "correctOptionId": "q-D4-3-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-4",
    "courseId": "nat-def-1",
    "question": "Mối quan hệ giữa Đảng Cộng sản Việt Nam với lực lượng vũ trang nhân dân Việt Nam như thế nào?",
    "options": [
      {
        "id": "q-D4-4-a",
        "text": "A)\tĐảng độc tôn nắm quyền quản lý lực lượng vũ trang nhân dân Việt Nam"
      },
      {
        "id": "q-D4-4-b",
        "text": "B)\tĐảng độc tôn nắm quyền lãnh đạo lực lượng vũ trang nhân dân Việt Nam"
      },
      {
        "id": "q-D4-4-c",
        "text": "C)\tĐảng độc tôn nắm quyền điều hành lực lượng vũ trang nhân dân Việt Nam"
      }
    ],
    "correctOptionId": "q-D4-4-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-5",
    "courseId": "nat-def-1",
    "question": "Quan điểm nào là chưa đúng trong xây dựng lực lượng vũ trang nhân dân của Đảng Cộng sản Việt Nam hiện nay?",
    "options": [
      {
        "id": "q-D4-5-a",
        "text": "A)\tGiữ vững và tăng cường sự lãnh đạo của Đảng đối với lực lượng vũ trang nhân dân"
      },
      {
        "id": "q-D4-5-b",
        "text": "B)\tXây dựng lực lượng vũ trang nhân dân lấy chất lượng là chính, lấy xây dựng về quân sự làm cơ sở"
      },
      {
        "id": "q-D4-5-c",
        "text": "C)\tBảo đảmlực lượng vũ trang nhân dân luôn trong tư thế sẵn sàng chiến đấu và chiến đấu thắng lợi"
      }
    ],
    "correctOptionId": "q-D4-5-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-6",
    "courseId": "nat-def-1",
    "question": "Để đáp ứng yêu cầu bảo vệ Tổ quốc trong tình hình mới, cần xây dựng lực lượng vũ trang nhân dân như thế nào?",
    "options": [
      {
        "id": "q-D4-6-a",
        "text": "A)\tNgày càng phát triển về quân số"
      },
      {
        "id": "q-D4-6-b",
        "text": "B)\tGọn, có trình độ tác chiến cao"
      },
      {
        "id": "q-D4-6-c",
        "text": "C)\tGọn, mạnh, cơ động, có sức chiến đấu cao"
      }
    ],
    "correctOptionId": "q-D4-6-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-7",
    "courseId": "nat-def-1",
    "question": "Đâu là quan điểm của Đảng ta trong xây dựng lực lượng vũ trang nhân dân?",
    "options": [
      {
        "id": "q-D4-7-a",
        "text": "A)\tXây dựng LLVTND lấy chất lượng là chính, lấy xây dựngchính trị làm cơ sở"
      },
      {
        "id": "q-D4-7-b",
        "text": "B)\tXây dựng LLVTND lấy quân sự là chính, lấy xây dựng về chính trị làm cơ sở"
      },
      {
        "id": "q-D4-7-c",
        "text": "C)\tXây dựng LLVTND lấy nhân tố con người là chính, lấy xây dựng về quân sự làm cơ sở"
      }
    ],
    "correctOptionId": "q-D4-7-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-8",
    "courseId": "nat-def-1",
    "question": "Quân đội nhân dân Việt Nam bao gồm những lực lượng nào?",
    "options": [
      {
        "id": "q-D4-8-a",
        "text": "A)\tBộ đội chủ lực và bộ độ địa phương"
      },
      {
        "id": "q-D4-8-b",
        "text": "B)\tLực lượng thường trực và lực lượng dự bị động viên"
      },
      {
        "id": "q-D4-8-c",
        "text": "C)\tBộ đội chủ lực, bộ độ địa phương, bộ đội biên phòng"
      }
    ],
    "correctOptionId": "q-D4-8-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-9",
    "courseId": "nat-def-1",
    "question": "Xây dựng quân đội nhân dân, công an nhân dân Việt Nam theo hướng nào trong tình hình hiện nay?",
    "options": [
      {
        "id": "q-D4-9-a",
        "text": "A)\tCách mạng, chính quy, tinh nhuệ, từng bước hiện đại"
      },
      {
        "id": "q-D4-9-b",
        "text": "B)\tVững mạnh, rộng khắp, lấy chất lượng làm chính"
      },
      {
        "id": "q-D4-9-c",
        "text": "C)\tCách mạng, chính quy, tinh nhuệ và ngày càng hùng hậu"
      }
    ],
    "correctOptionId": "q-D4-9-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-10",
    "courseId": "nat-def-1",
    "question": "Xây dựng lực lượng dự bị động viên trong tình hình hiện nay theo hướng nào sau đây?",
    "options": [
      {
        "id": "q-D4-10-a",
        "text": "A)\tCách mạng, chính quy, tinh nhuệ và từng bước hiện đại để xây dựng"
      },
      {
        "id": "q-D4-10-b",
        "text": "B)\tVững mạnh, rộng khắp, lấy chất lượng làm chính để xây dựng"
      },
      {
        "id": "q-D4-10-c",
        "text": "C)\tHùng hậu, được huấn luyện và quản lý tốt, bảo đảm khi cần thiết có thể động viên nhanh chóng theo kế hoạch"
      }
    ],
    "correctOptionId": "q-D4-10-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-11",
    "courseId": "nat-def-1",
    "question": "Phương hướng xây dựng lực lượng quân tự vệ hiện nay?",
    "options": [
      {
        "id": "q-D4-11-a",
        "text": "A)\tCách mạng, chính quy, tinh nhuệ và từng bước hiện đại"
      },
      {
        "id": "q-D4-11-b",
        "text": "B)\tVững mạnh, rộng khắp, lấy chất lượng làm chính"
      },
      {
        "id": "q-D4-11-c",
        "text": "C)\tCách mạng, chính quy, tinh nhuệ và ngày càng hùng hậu"
      }
    ],
    "correctOptionId": "q-D4-11-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-12",
    "courseId": "nat-def-1",
    "question": "Lực lượng dân quân, tự vệ gồm có những thành phần nào?",
    "options": [
      {
        "id": "q-D4-12-a",
        "text": "A)\tDân quân tự vệ thường trực;Dân quân tự vệ dự bị đủ mạnh có chất lượng tổng hợp cao"
      },
      {
        "id": "q-D4-12-b",
        "text": "B)\tDân quân tự vệ thường trực; Dân quân tự vệ rộng rãi có chất lượng tổng hợp cao"
      },
      {
        "id": "q-D4-12-c",
        "text": "C)\tDân quân tự vệ tại chỗ; Dân quân tự vệ cơ động; Dân quân thường trực; Dân quân tự vệ biển; Dân quân tự vệ phòng không, pháo binh, trinh sát, thông tin, công binh, phòng hóa, y tế"
      }
    ],
    "correctOptionId": "q-D4-12-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-13",
    "courseId": "nat-def-1",
    "question": "Cần xây dựnglực lượng dân quân tự vệ hiện nay như thế nào?",
    "options": [
      {
        "id": "q-D4-13-a",
        "text": "A)\tVững mạnh, rộng khắp, rải đều trên phạm vi cả nước"
      },
      {
        "id": "q-D4-13-b",
        "text": "B)\tVững mạnh, rộng khắp nhưng có trọng tâm, trọng điểm"
      },
      {
        "id": "q-D4-13-c",
        "text": "C)\tCách mạng, chính qui, tinh nhuệ và ngày càng hùng hậu"
      }
    ],
    "correctOptionId": "q-D4-13-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-14",
    "courseId": "nat-def-1",
    "question": "Đội Việt Nam Tuyên truyền giải phóng quân do ai đặt tên?",
    "options": [
      {
        "id": "q-D4-14-a",
        "text": "A)\tĐ/c Võ Nguyên Giáp"
      },
      {
        "id": "q-D4-14-b",
        "text": "B)\tĐ/c Hoàng Sâm"
      },
      {
        "id": "q-D4-14-c",
        "text": "C)\tChủ tịch Hồ Chí Minh"
      }
    ],
    "correctOptionId": "q-D4-14-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-15",
    "courseId": "nat-def-1",
    "question": "Đảng ta xác định, một trong các thách thức lớn của đất nước ta hiện nay là gì?",
    "options": [
      {
        "id": "q-D4-15-a",
        "text": "A)\tTụt hậu xa hơn về kinh tế so với nhiều nước trong khu vực và trên thế giới"
      },
      {
        "id": "q-D4-15-b",
        "text": "B)\tNền kinh tế của đất nước ta bị lệ thuộc vào nước lớn trên thế giới"
      },
      {
        "id": "q-D4-15-c",
        "text": "C)\tThâm hụt cán cân thương mại trên các lĩnh vực, làm cho kinh tế kém phát triển"
      }
    ],
    "correctOptionId": "q-D4-15-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-16",
    "courseId": "nat-def-1",
    "question": "Tổ chức nào sau đây là tổ chức vũ trang?",
    "options": [
      {
        "id": "q-D4-16-a",
        "text": "A)\tQuân đội"
      },
      {
        "id": "q-D4-16-b",
        "text": "B)\tCông an"
      },
      {
        "id": "q-D4-16-c",
        "text": "C)\tQuân đội, công an"
      }
    ],
    "correctOptionId": "q-D4-16-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-17",
    "courseId": "nat-def-1",
    "question": "Tổ chức nào sau đây là tổ chức bán vũ trang?",
    "options": [
      {
        "id": "q-D4-17-a",
        "text": "A)\tQuân đội"
      },
      {
        "id": "q-D4-17-b",
        "text": "B)\tCông an"
      },
      {
        "id": "q-D4-17-c",
        "text": "C)\tDân quân, tự vệ"
      }
    ],
    "correctOptionId": "q-D4-17-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-18",
    "courseId": "nat-def-1",
    "question": "Nắm vững quan điểm “tự lực, tự cường” trong xây dựng lực lượng vũ trang nhân dân có ý nghĩa gì?",
    "options": [
      {
        "id": "q-D4-18-a",
        "text": "A)\tĐể giữ vững tính độc lập, tự chủ"
      },
      {
        "id": "q-D4-18-b",
        "text": "B)\tĐể giữ vững sự chủ động"
      },
      {
        "id": "q-D4-18-c",
        "text": "C)\tĐể không bị chi phối ràng buộc"
      }
    ],
    "correctOptionId": "q-D4-18-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-19",
    "courseId": "nat-def-1",
    "question": "Tại sao, trong xây dựng lực lượng vũ trang, phải lấy xây dựng chính trị làm cơ sở?",
    "options": [
      {
        "id": "q-D4-19-a",
        "text": "A)\tLà yếu tố được chuyển hóa thành tư tưởng của người lính"
      },
      {
        "id": "q-D4-19-b",
        "text": "B)\tLà cơ sở để nâng cao chất lượng tổng hợp của lực lượng vũ trang"
      },
      {
        "id": "q-D4-19-c",
        "text": "C)\tLà sức mạnh vô địch không có gì lay chuyển được"
      }
    ],
    "correctOptionId": "q-D4-19-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-20",
    "courseId": "nat-def-1",
    "question": "Chọn từ thích hợp điền vào dấu … trong câu nói của Bác sau đây: “Quân đội ta trung với Đảng, hiếu với dân, …vì độc lập tự do của Tổ quốc, vì chủ nghĩa xã hội, nhiệm vụ nào cũng hoàn thành, khó khăn nào cũng vượt qua, kẻ thù nào cũng đánh thắng”?",
    "options": [
      {
        "id": "q-D4-20-a",
        "text": "A)\tQuyết tâm đánh giặc"
      },
      {
        "id": "q-D4-20-b",
        "text": "B)\tSẵn sàng chiến đấu hy sinh"
      },
      {
        "id": "q-D4-20-c",
        "text": "C)\tSẵn sàng chiến đấu quên mình"
      }
    ],
    "correctOptionId": "q-D4-20-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-21",
    "courseId": "nat-def-1",
    "question": "Một trong những nội dung để xây dựng quân đội cách mạng hiện nay là gì?",
    "options": [
      {
        "id": "q-D4-21-a",
        "text": "A)\tXây dựng quân đội có tổ chức, biên chế quân số đông đảo."
      },
      {
        "id": "q-D4-21-b",
        "text": "B)\tXây dựng quân đội có trình độ tác chiến giỏi"
      },
      {
        "id": "q-D4-21-c",
        "text": "C)\tXây dựng quân đội có kỷ luật tự giác, nghiêm minh, dân chủ rộng rãi"
      }
    ],
    "correctOptionId": "q-D4-21-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-22",
    "courseId": "nat-def-1",
    "question": "Chức năng cơ bản của Quân đội nhân dân Việt Nam thể hiện vấn đề gì?",
    "options": [
      {
        "id": "q-D4-22-a",
        "text": "A)\tPhản ánh truyền thống của quân đội"
      },
      {
        "id": "q-D4-22-b",
        "text": "B)\tPhản ánh bản chất của quân đội"
      },
      {
        "id": "q-D4-22-c",
        "text": "C)\tPhản ánh cả mặt đối nội, đối ngoại của quân đội"
      }
    ],
    "correctOptionId": "q-D4-22-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-23",
    "courseId": "nat-def-1",
    "question": "Nhân tố nào là quan trọng hàng đầu trong xây dựng lực lượng vũ trang nhân dân Việt Nam?",
    "options": [
      {
        "id": "q-D4-23-a",
        "text": "A)\tXây dựng về chính trị"
      },
      {
        "id": "q-D4-23-b",
        "text": "B)\tXây dựng về tổ chức biên chế"
      },
      {
        "id": "q-D4-23-c",
        "text": "C)\tXây dựng về vũ khí trang bị"
      }
    ],
    "correctOptionId": "q-D4-23-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-24",
    "courseId": "nat-def-1",
    "question": "Để xây dựng Quân đội và Công an ngày càng tinh nhuệ, thì nội dung quan trọng hàng đầu là gì?",
    "options": [
      {
        "id": "q-D4-24-a",
        "text": "A)\tTinh nhuệ về chính trị"
      },
      {
        "id": "q-D4-24-b",
        "text": "B)\tTinh nhuệ về quân sự"
      },
      {
        "id": "q-D4-24-c",
        "text": "C)\tTinh nhuệ về kỹ thuật"
      }
    ],
    "correctOptionId": "q-D4-24-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-25",
    "courseId": "nat-def-1",
    "question": "Đâu là chức năng của Quân đội nhân dân Việt Nam?",
    "options": [
      {
        "id": "q-D4-25-a",
        "text": "A)\tChức năng đội quân chiến đấu"
      },
      {
        "id": "q-D4-25-b",
        "text": "B)\tChức năng đội quân xây dựng"
      },
      {
        "id": "q-D4-25-c",
        "text": "C)\tChức năng đội quân giữ gìn hòa bình"
      }
    ],
    "correctOptionId": "q-D4-25-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-26",
    "courseId": "nat-def-1",
    "question": "Xây dựng Quân đội và Công an tinh nhuệ về chính trị được biểu hiện như thế nào?",
    "options": [
      {
        "id": "q-D4-26-a",
        "text": "A)\tCó khả năng phân tích và kết luận chính xác đúng - sai, từ đó có thái độ chính trị đúng đắn trước mọi tình hình diễn biến"
      },
      {
        "id": "q-D4-26-b",
        "text": "B)\tCó khả năng nghiên cứu và chế tạo các vũ khí, trang bị, khí tài hiện đại"
      },
      {
        "id": "q-D4-26-c",
        "text": "C)\tCó khả năng sử dụng các vũ khí, trang bị, khí tài hiện đại"
      }
    ],
    "correctOptionId": "q-D4-26-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-27",
    "courseId": "nat-def-1",
    "question": "Trong các quan điểm, nguyên tắc sau đây về xây dựng lực lượng vũ trang nhân dân, đâu là quan điểm, nguyên tắc cơ bản nhất?",
    "options": [
      {
        "id": "q-D4-27-a",
        "text": "A)\tGiữ vững và tăng cường sự lãnh đạo của Đảng đối với lực lượng vũ trang nhân dân"
      },
      {
        "id": "q-D4-27-b",
        "text": "B)\tTự lực, tự cường xây dựng lực lượng vũ trang nhân dân vững mạnh về mọi mặt"
      },
      {
        "id": "q-D4-27-c",
        "text": "C)\tBảo đảm lực lượng vũ trang nhân dân luôn trong tư thế sẵn sàng chiến đấu và chiến đấu thắng lợi"
      }
    ],
    "correctOptionId": "q-D4-27-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-28",
    "courseId": "nat-def-1",
    "question": "Một trong những nội dung để bảo đảm lực lượng vũ trang nhân dân luôn trong tư thế sẵn sàng chiến đấu và chiến đấu thắng lợi là gì?",
    "options": [
      {
        "id": "q-D4-28-a",
        "text": "A)\tChấp hành nghiêm chế độ phòng gian"
      },
      {
        "id": "q-D4-28-b",
        "text": "B)\tChấp hành nghiêm chế độ bảo mật"
      },
      {
        "id": "q-D4-28-c",
        "text": "C)\tChấp hành nghiêm chế độ trực chiến"
      }
    ],
    "correctOptionId": "q-D4-28-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-29",
    "courseId": "nat-def-1",
    "question": "Đảng Cộng sản Việt Nam lãnh đạo lực lượng vũ trang nhân dân Việt Nam có ý nghĩa gì?",
    "options": [
      {
        "id": "q-D4-29-a",
        "text": "A)\tBảo đảm cho quân đội giữ vững mục tiêu, phương hướng chiến đấu, đường lối tổ chức và cơ chế hoạt động của lực lượng vũ trang nhân dân"
      },
      {
        "id": "q-D4-29-b",
        "text": "B)\tBảo đảm Nhà nước ta nắm chắc lực lượng vũ trang nhân dân trong mọi tình huống"
      },
      {
        "id": "q-D4-29-c",
        "text": "C)\tBảo đảm Đảng nắm chắc lực lượng vũ trang nhân dân trong mọi tình huống"
      }
    ],
    "correctOptionId": "q-D4-29-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-30",
    "courseId": "nat-def-1",
    "question": "Sự lãnh đạo “trực tiếp” của Đảng đối với lực lượng vũ trang nhân dân được thể hiện như thế nào?",
    "options": [
      {
        "id": "q-D4-30-a",
        "text": "A)\tĐảng không nhường quyền hoặc chia sẻ quyền lãnh đạo cho bất cứ giai cấp, lực lượng, tổ chức nào"
      },
      {
        "id": "q-D4-30-b",
        "text": "B)\tĐảng lãnh đạo lực lượng vũ trang nhân dân bằng hệ thống tổ chức từ Trung ương đến cơ sở và không thông qua bất cứ một khâu trung gian nào"
      },
      {
        "id": "q-D4-30-c",
        "text": "C)\tĐảng lãnh đạo lực lượng vũ trang nhân dân trên tất cả các lĩnh vực chính trị, tư tưởng, tổ chức"
      }
    ],
    "correctOptionId": "q-D4-30-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-31",
    "courseId": "nat-def-1",
    "question": "Một trong những quan điểm, nguyên tắc về xây dựng lực lượng vũ trang nhân dân trong giai đoạn mới hiện nay là gì?",
    "options": [
      {
        "id": "q-D4-31-a",
        "text": "A)\tXây dựng lực lượng vũ trang nhân dân phải lấy quân sự là chính, lấy xây dựng chính trị làm cơ sở"
      },
      {
        "id": "q-D4-31-b",
        "text": "B)\tXây dựng lực lượng vũ trang nhân dân lấy chất lượng là chính, lấy xây dựng chính trị làm cơ sở"
      },
      {
        "id": "q-D4-31-c",
        "text": "C)\tXây dựng lực lượng vũ trang nhân dân lấy chất lượng là chính, số lượng cũng là vấn đề quan trọng"
      }
    ],
    "correctOptionId": "q-D4-31-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-32",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là nhiệm vụ của Quân đội?",
    "options": [
      {
        "id": "q-D4-32-a",
        "text": "A)\tThực hiện chức năng đội quân lao động sản xuất"
      },
      {
        "id": "q-D4-32-b",
        "text": "B)\tHuấn luyện, xây dựng đơn vị vững mạnh toàn diện"
      },
      {
        "id": "q-D4-32-c",
        "text": "C)\tThực hiện tốt công tác dân vận"
      }
    ],
    "correctOptionId": "q-D4-32-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-33",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là quan điểm của Đảng ta, về xây dựng lực lượng vũ trang nhân dânhiện nay?",
    "options": [
      {
        "id": "q-D4-33-a",
        "text": "A)\tTự chủ xây dựng lực lượng vũ trang nhân dân, không hợp tác với các nước tư bản chủ nghĩa để tránh bị lệ thuộc"
      },
      {
        "id": "q-D4-33-b",
        "text": "B)\tGiữ vững và tăng cường sự lãnh đạo của Đảng đối với lực lượng vũ trang nhân dân"
      },
      {
        "id": "q-D4-33-c",
        "text": "C)\tXây dựng lực lượng vũ trang nhân dân lấy chất lượng là chính, lấy xây dựng về chính trị làm cơ sở"
      }
    ],
    "correctOptionId": "q-D4-33-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-34",
    "courseId": "nat-def-1",
    "question": "Đội Việt Nam tuyên truyền giải phóng quân ra đời vào thời gian nào, ai làm đội trưởng?",
    "options": [
      {
        "id": "q-D4-34-a",
        "text": "A)\t22/12/1944, đồng chí Xích Thắng làm đội trưởng"
      },
      {
        "id": "q-D4-34-b",
        "text": "B)\t22/12/1944, đồng chí Hoàng Sâm làm đội trưởng"
      },
      {
        "id": "q-D4-34-c",
        "text": "C)\t22/12/1944, đồng chí Võ Nguyên Giáp làm đội trưởng"
      }
    ],
    "correctOptionId": "q-D4-34-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-35",
    "courseId": "nat-def-1",
    "question": "Để giữ vững và phát huy bản chất cách mạng của lực lượng vũ trang nhân dân cần thực hiện tốt nguyên tắc nào?",
    "options": [
      {
        "id": "q-D4-35-a",
        "text": "A)\tĐề cao vai trò lãnh đạo của Đảng đối với lực lượng vũ trang"
      },
      {
        "id": "q-D4-35-b",
        "text": "B)\tĐảng phải thường xuyên chăm lo xây dựng lực lượng vũ trang"
      },
      {
        "id": "q-D4-35-c",
        "text": "C)\tGiữ vững và tăng cường sự lãnh đạo của Đảng đối với lực lượng vũ trang"
      }
    ],
    "correctOptionId": "q-D4-35-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-36",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau:Quân đội nhân dân là … để bảo vệ Tổ quốc, bảo vệ Đảng, Nhà nước, Nhân dân và Chế độ xã hội chủ nghĩa.",
    "options": [
      {
        "id": "q-D4-36-a",
        "text": "A)\tCông cụ bạo lực sắc bén"
      },
      {
        "id": "q-D4-36-b",
        "text": "B)\tCông cụ chính trị"
      },
      {
        "id": "q-D4-36-c",
        "text": "C)\tCông cụ chủ lực"
      }
    ],
    "correctOptionId": "q-D4-36-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-37",
    "courseId": "nat-def-1",
    "question": "Để xây dựng lực lượng vũ trang nhân dân“lấy chất lượng làm chính” cần làm gì?",
    "options": [
      {
        "id": "q-D4-37-a",
        "text": "A)\tNắm vững và giải quyết tốt mối quan hệ giữa số lượng và chất lượng"
      },
      {
        "id": "q-D4-37-b",
        "text": "B)\tTập trung chủ yếu vào công tác xây dựng con người, vì nhân tố con người là nhân tố quyết định"
      },
      {
        "id": "q-D4-37-c",
        "text": "C)\tTập trung chủ yếu vào công tác mua sắm trang bị vũ khí hiện đại, vì chiến tranh nếu xảy ra trong tương lai là cuộc chiến tranh công nghệ cao"
      }
    ],
    "correctOptionId": "q-D4-37-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-38",
    "courseId": "nat-def-1",
    "question": "Quan điểm nào sau đây là sai với các quan điểm xây dựng lực lượng vũ trang nhân dân?",
    "options": [
      {
        "id": "q-D4-38-a",
        "text": "A)\tGiữ vững và tăng cường sự lãnh đạo của Đảng đối với lực lượng vũ trang"
      },
      {
        "id": "q-D4-38-b",
        "text": "B)\tXây dựng lực lượng vũ trang lấy chất lượng là chính, lấy xây dựng về quân sự làm cơ sở"
      },
      {
        "id": "q-D4-38-c",
        "text": "C)\tXây dựng lực lượng vũ trang lấy chất lượng là chính, lấy xây dựng về chính trị làm cơ sở"
      }
    ],
    "correctOptionId": "q-D4-38-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-39",
    "courseId": "nat-def-1",
    "question": "Một trong những biện pháp để nâng cao chất lượng sẵn sàng chiến đấu của lực lượng vũ trang nhân dân là gì?",
    "options": [
      {
        "id": "q-D4-39-a",
        "text": "A)\tThường xuyên làm tốt công tác huấn luyện và diễn tập chiến đấu"
      },
      {
        "id": "q-D4-39-b",
        "text": "B)\tThường xuyên làm tốt công tác tổ chức"
      },
      {
        "id": "q-D4-39-c",
        "text": "C)\tThường xuyên làm tốt công tác chính trị"
      }
    ],
    "correctOptionId": "q-D4-39-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-40",
    "courseId": "nat-def-1",
    "question": "Cơ sở xuất phát nào sau đây là quan trọng nhất, để Đảng ta đi đến xác định “xây dựng lực lượng vũ trang nhân dân phải lấy xây dựng về chính trị làm cơ sở”?",
    "options": [
      {
        "id": "q-D4-40-a",
        "text": "A)\tKẻ thù luôn tìm mọi cách thực hiện âm mưu “phi chính trị hóa” đối với lực lượng vũ trang nhân dân"
      },
      {
        "id": "q-D4-40-b",
        "text": "B)\tKẻ thù luôn tìm cách chia rẽ ngay trong nội bộ Quân đội nhân dân và nội bộ Công an nhân dân"
      },
      {
        "id": "q-D4-40-c",
        "text": "C)\tKẻ thù luôn tìm cách chia rẽ Quân đội nhân dân và Công an nhân dân"
      }
    ],
    "correctOptionId": "q-D4-40-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-41",
    "courseId": "nat-def-1",
    "question": "Bảo đảm lực lượng vũ trang nhân dân luôn trong tư thế sẵn sàng chiến đấu và chiến đấu thắng lợi nhằm mục đích gì?",
    "options": [
      {
        "id": "q-D4-41-a",
        "text": "A)\tGiành được sự chủ động trong mọi tình huống"
      },
      {
        "id": "q-D4-41-b",
        "text": "B)\tChủ động đối phó kịp thời và thắng lợi trong mọi tình huống có thể xảy ra"
      },
      {
        "id": "q-D4-41-c",
        "text": "C)\tKhông bị động, bất ngờ trong mọi tình huống"
      }
    ],
    "correctOptionId": "q-D4-41-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-42",
    "courseId": "nat-def-1",
    "question": "Xây dựng Quân đội nhân dân và Công an nhân dân chính quy để làm gì?",
    "options": [
      {
        "id": "q-D4-42-a",
        "text": "A)\tTăng cường sức mạnh chiến đấu tổng hợp"
      },
      {
        "id": "q-D4-42-b",
        "text": "B)\tTăng cường sức mạnh quốc phòng"
      },
      {
        "id": "q-D4-42-c",
        "text": "C)\tTăng cường sức mạnh an ninh"
      }
    ],
    "correctOptionId": "q-D4-42-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-43",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là nhiệm vụ của Quân đội?",
    "options": [
      {
        "id": "q-D4-43-a",
        "text": "A)\tSẵn sàng chiến đấu và chiến đấu thắng lợi"
      },
      {
        "id": "q-D4-43-b",
        "text": "B)\tHuấn luyện, xây dựng đơn vị vững mạnh toàn diện"
      },
      {
        "id": "q-D4-43-c",
        "text": "C)\tThực hiện chức năng đội quân chiến đấu và công tác"
      }
    ],
    "correctOptionId": "q-D4-43-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-44",
    "courseId": "nat-def-1",
    "question": "Xây dựng Quân đội nhân dân, Công an nhân dân “chính quy” là xây dựng như thế nào?",
    "options": [
      {
        "id": "q-D4-44-a",
        "text": "A)\tThống nhất về chính trị"
      },
      {
        "id": "q-D4-44-b",
        "text": "B)\tThống nhất về tư tưởng"
      },
      {
        "id": "q-D4-44-c",
        "text": "C)\tThống nhất về mọi mặt"
      }
    ],
    "correctOptionId": "q-D4-44-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-45",
    "courseId": "nat-def-1",
    "question": "Tại sao chúng ta phải xây dựng lực lượng vũ trang nhân dân theo hướng “từng bước hiện đại”?",
    "options": [
      {
        "id": "q-D4-45-a",
        "text": "A)\tNền kinh tế và trình độ khoa học công nghệ của đất nước ta,chưa đáp ứng yêu cầu ngay một lúc có thể trang bị hiện đại cho toàn thể lực lượng vũ trang nhân dân"
      },
      {
        "id": "q-D4-45-b",
        "text": "B)\tChưa cần thiết phải xây dựng lực lượng vũ trang nhân dân hiện đại ngay, vì xu thế hiện nay là “hòa bình và hợp tác”"
      },
      {
        "id": "q-D4-45-c",
        "text": "C)\tChúng ta đã từng đánh thắng cường quốc số 1 thế giới, nên hiện nay, chưa có nước nào dám đương đầu trực tiếp với nước ta"
      }
    ],
    "correctOptionId": "q-D4-45-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-46",
    "courseId": "nat-def-1",
    "question": "Quy luật tồn tại và phát triển của dân tộc ta là gì?",
    "options": [
      {
        "id": "q-D4-46-a",
        "text": "A)\tDựng nước đi đôi với giữ nước"
      },
      {
        "id": "q-D4-46-b",
        "text": "B)\tGiải phóng dân tộc và phát triển kinh tế xã hội"
      },
      {
        "id": "q-D4-46-c",
        "text": "C)\tGiữ nước khi nước còn chưa nguy"
      }
    ],
    "correctOptionId": "q-D4-46-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-47",
    "courseId": "nat-def-1",
    "question": "Bản chất giai cấp của Quân đội nhân dân Việt Nam là gì?",
    "options": [
      {
        "id": "q-D4-47-a",
        "text": "A)\tBản chất của các giai cấp và đội ngũ: công nhân, nông dân, trí thức"
      },
      {
        "id": "q-D4-47-b",
        "text": "B)\tBản chất của đội ngũ trí thức"
      },
      {
        "id": "q-D4-47-c",
        "text": "C)\tBản chất của giai cấp công nhân"
      }
    ],
    "correctOptionId": "q-D4-47-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-48",
    "courseId": "nat-def-1",
    "question": "Mục tiêu, lý tưởng chiến đấu của Quân đội nhân dân Việt Nam là gì?",
    "options": [
      {
        "id": "q-D4-48-a",
        "text": "A)\tĐộc lập và tự do cho Tổ quốc"
      },
      {
        "id": "q-D4-48-b",
        "text": "B)\tĐộc lập dân tộc và chủ nghĩa xã hội"
      },
      {
        "id": "q-D4-48-c",
        "text": "C)\tHạnh phúc của nhân dân"
      }
    ],
    "correctOptionId": "q-D4-48-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-49",
    "courseId": "nat-def-1",
    "question": "Lực lượng vũ trang nhân dân là gì?",
    "options": [
      {
        "id": "q-D4-49-a",
        "text": "A)\tLà các tổ chức quân đội nhân dân và công an nhân dân"
      },
      {
        "id": "q-D4-49-b",
        "text": "B)\tLà các tổ chức vũ trang do Đảng Cộng sản Việt Nam lãnh đạo"
      },
      {
        "id": "q-D4-49-c",
        "text": "C)\tLà các tổ chức vũ trang và bán vũ trang của nhân dân Việt Nam"
      }
    ],
    "correctOptionId": "q-D4-49-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-50",
    "courseId": "nat-def-1",
    "question": "Lực lượng nào là lực lượng xung kích trong khởi nghĩa toàn dân giành chính quyền?",
    "options": [
      {
        "id": "q-D4-50-a",
        "text": "A)\tQuân đội nhân dân"
      },
      {
        "id": "q-D4-50-b",
        "text": "B)\tCông an nhân dân"
      },
      {
        "id": "q-D4-50-c",
        "text": "C)\tLực lượng vũ trang nhân dân"
      }
    ],
    "correctOptionId": "q-D4-50-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-51",
    "courseId": "nat-def-1",
    "question": "Lực lượng nào là lực lượng nòng cốt của quốc phòng toàn dân và chiến tranh nhân dân?",
    "options": [
      {
        "id": "q-D4-51-a",
        "text": "A)\tLực lượng Quân đội"
      },
      {
        "id": "q-D4-51-b",
        "text": "B)\tLực lượng vũ trang nhân dân"
      },
      {
        "id": "q-D4-51-c",
        "text": "C)\tLực lượng Công an"
      }
    ],
    "correctOptionId": "q-D4-51-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-52",
    "courseId": "nat-def-1",
    "question": "Nhiệm vụ chiến lược của cách mạng Việt Nam hiện nay là gì?",
    "options": [
      {
        "id": "q-D4-52-a",
        "text": "A)\tXây dựng và phát triển kinh tế đất nước"
      },
      {
        "id": "q-D4-52-b",
        "text": "B)\tBảo vệ toàn vẹn chủ quyền lãnh thổ"
      },
      {
        "id": "q-D4-52-c",
        "text": "C)\tXây dựng và bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa"
      }
    ],
    "correctOptionId": "q-D4-52-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-53",
    "courseId": "nat-def-1",
    "question": "Mục tiêu xây dựng nước Việt Nam là gì?",
    "options": [
      {
        "id": "q-D4-53-a",
        "text": "A)\tDân giàu, nước mạnh, dân chủ, công bằng, văn minh"
      },
      {
        "id": "q-D4-53-b",
        "text": "B)\tDân giàu, nước mạnh, công bằng, dân chủ, văn minh"
      },
      {
        "id": "q-D4-53-c",
        "text": "C)\tQuốc hùng, dân phú, dân chủ, công bằng"
      }
    ],
    "correctOptionId": "q-D4-53-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-54",
    "courseId": "nat-def-1",
    "question": "Một trong các thách thức lớn của đất nước ta hiện nay là gì?",
    "options": [
      {
        "id": "q-D4-54-a",
        "text": "A)\tChệch hướng về chính trị"
      },
      {
        "id": "q-D4-54-b",
        "text": "B)\tChệch hướng phát triển kinh tế"
      },
      {
        "id": "q-D4-54-c",
        "text": "C)\tChệch hướng xã hội chủ nghĩa"
      }
    ],
    "correctOptionId": "q-D4-54-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-55",
    "courseId": "nat-def-1",
    "question": "Quân đội nhân dân Việt Nam có mấy nhiệm vụ?",
    "options": [
      {
        "id": "q-D4-55-a",
        "text": "A)\t3"
      },
      {
        "id": "q-D4-55-b",
        "text": "B)\t4"
      },
      {
        "id": "q-D4-55-c",
        "text": "C)\t5"
      }
    ],
    "correctOptionId": "q-D4-55-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-56",
    "courseId": "nat-def-1",
    "question": "Một trong những quan điểm xây dựng lực lượng vũ trang nhân dân trong giai đoạn mới là gì?",
    "options": [
      {
        "id": "q-D4-56-a",
        "text": "A)\tBảo đảm lực lượng vũ trang nhân dân luôn sẵn sàng nhận và hoàn thành nhiệm vụ bảo vệ chủ quyền biển, đảo"
      },
      {
        "id": "q-D4-56-b",
        "text": "B)\tBảo đảm lực lượng vũ trang nhân dân luôn sẵn sàng nhận và hoàn thành nhiệm vụ khắc phục hậu quả thiên tai"
      },
      {
        "id": "q-D4-56-c",
        "text": "C)\tBảo đảm lực lượng vũ trang nhân dân luôn trong tư thế sẵn sàng chiến đấu và chiến đấu thắng lợi"
      }
    ],
    "correctOptionId": "q-D4-56-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-57",
    "courseId": "nat-def-1",
    "question": "Một trong các thách thức lớn của đất nước, được Đảng taxác định là gì?",
    "options": [
      {
        "id": "q-D4-57-a",
        "text": "A)\tCác thế lực bên ngoài chống phá cách mạng việt nam trên tất cả các mặt trận, các lĩnh vực"
      },
      {
        "id": "q-D4-57-b",
        "text": "B)\tCác thế lực bên trong quấy nhiễu cách mạng việt nam trên tất cả các mặt trận, các lĩnh vực"
      },
      {
        "id": "q-D4-57-c",
        "text": "C)\tCác thế lực thù địch thực hiện chiến lược “diễn biến hòa bình”, bạo loạn lật đổ"
      }
    ],
    "correctOptionId": "q-D4-57-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-58",
    "courseId": "nat-def-1",
    "question": "Bản chất của kỉ luật trong quân đội là gì?",
    "options": [
      {
        "id": "q-D4-58-a",
        "text": "A)\tLà kỉ luật thép, công bằng và tự giác"
      },
      {
        "id": "q-D4-58-b",
        "text": "B)\tLà kỉ luật sắt, cứng rắn và nghiêm minh"
      },
      {
        "id": "q-D4-58-c",
        "text": "C)\tLà tự giác và nghiêm minh"
      }
    ],
    "correctOptionId": "q-D4-58-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-59",
    "courseId": "nat-def-1",
    "question": "Nhân tố nào là nhân tố quyết định sức mạnh chiến đấu của Quân đội nhân dân Việt Nam?",
    "options": [
      {
        "id": "q-D4-59-a",
        "text": "A)\tNhân tố con người"
      },
      {
        "id": "q-D4-59-b",
        "text": "B)\tNhân tố vũ khí trang bị"
      },
      {
        "id": "q-D4-59-c",
        "text": "C)\tNhân tố kỹ thuật - chiến thuật"
      }
    ],
    "correctOptionId": "q-D4-59-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-60",
    "courseId": "nat-def-1",
    "question": "Dân quân là lực lượng được tổ chức ở đâu?",
    "options": [
      {
        "id": "q-D4-60-a",
        "text": "A)\tĐược tổ chức ở địa phương"
      },
      {
        "id": "q-D4-60-b",
        "text": "B)\tĐược tổ chức ở cơ quan nhà nước, tổ chức chính trị"
      },
      {
        "id": "q-D4-60-c",
        "text": "C)\tĐược tổ chức ở vùng biên giới"
      }
    ],
    "correctOptionId": "q-D4-60-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-61",
    "courseId": "nat-def-1",
    "question": "Tự vệ là lực lượng được tổ chức ở đâu?",
    "options": [
      {
        "id": "q-D4-61-a",
        "text": "A)\tĐược tổ chức ở địa phương"
      },
      {
        "id": "q-D4-61-b",
        "text": "B)\tĐược tổ chức ở cơ quan nhà nước, tổ chức chính trị, …"
      },
      {
        "id": "q-D4-61-c",
        "text": "C)\tĐược tổ chức ở các nhà máy, xí nghiệp"
      }
    ],
    "correctOptionId": "q-D4-61-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-62",
    "courseId": "nat-def-1",
    "question": "Dân quân tự vệ là lực lượng như thế nào?",
    "options": [
      {
        "id": "q-D4-62-a",
        "text": "A)\tLà lực lượng vũ trang chuyên nghiệp"
      },
      {
        "id": "q-D4-62-b",
        "text": "B)\tLà lực lượng vũ trang bán chuyên nghiệp"
      },
      {
        "id": "q-D4-62-c",
        "text": "C)\tLà lực lượng vũ trang quần chúng"
      }
    ],
    "correctOptionId": "q-D4-62-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-63",
    "courseId": "nat-def-1",
    "question": "Dân quân tự vệ là lực lượng như thế nào?",
    "options": [
      {
        "id": "q-D4-63-a",
        "text": "A)\tLà lực lượng vũ trang không thoát ly sản xuất, công tác"
      },
      {
        "id": "q-D4-63-b",
        "text": "B)\tLà lực lượng vũ trang thoát ly khỏi sản xuất, công tác"
      },
      {
        "id": "q-D4-63-c",
        "text": "C)\tLà lực lượng vũ trang bán thoát ly sản xuất, công tác"
      }
    ],
    "correctOptionId": "q-D4-63-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-64",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là quan điểm của Đảng, Nhà nước ta về xây dựng lực lượng vũ trang nhân dân trong giai đoạn mới?",
    "options": [
      {
        "id": "q-D4-64-a",
        "text": "A)\tGiữ vững và tăng cường sự lãnh đạo của Đảng đối với lực lượng vũ trang nhân dân"
      },
      {
        "id": "q-D4-64-b",
        "text": "B)\tTự lực, tự cường xây dựng lực lượng vũ trang nhân dân"
      },
      {
        "id": "q-D4-64-c",
        "text": "C)\tBảo đảm xây dựng lực lượng dự bị động viên và dân quân tự vệ hùng mạnh, rộng khắp"
      }
    ],
    "correctOptionId": "q-D4-64-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-65",
    "courseId": "nat-def-1",
    "question": "Dân quân tự vệ biển là lực lượng như thế nào?",
    "options": [
      {
        "id": "q-D4-65-a",
        "text": "A)\tLàm nhiệm vụ trên các đảo, quần đảo"
      },
      {
        "id": "q-D4-65-b",
        "text": "B)\tLàm nhiệm vụ trên các hải đảo, vùng biển Việt Nam"
      },
      {
        "id": "q-D4-65-c",
        "text": "C)\tLàm nhiệm vụ trên các tàu thuyền của ngư dân và doanh nghiệp"
      }
    ],
    "correctOptionId": "q-D4-65-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-66",
    "courseId": "nat-def-1",
    "question": "Lực lượng dự bị động viên bao gồm những lực lượng nào?",
    "options": [
      {
        "id": "q-D4-66-a",
        "text": "A)\tHạ sĩ quan dự bị và binh sĩ dự bị"
      },
      {
        "id": "q-D4-66-b",
        "text": "B)\tSĩ quan dự bị, hạ sĩ quan dự bị và binh sĩ dự bị"
      },
      {
        "id": "q-D4-66-c",
        "text": "C)\tQuân nhân dự bị và phương tiện kỹ thuật dự bị"
      }
    ],
    "correctOptionId": "q-D4-66-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-67",
    "courseId": "nat-def-1",
    "question": "Việc đăng ký, quản lý và sắp xếp lực lượng dự bị động viên như thế nào là đúng?",
    "options": [
      {
        "id": "q-D4-67-a",
        "text": "A)\tLực lượng dự bị động viên được đăng ký, quản lý và sắp xếp vào đơn vị dự bị động viên để sẵn sàng bổ sung cho lực lượng thường trực của Quân đội nhân dân"
      },
      {
        "id": "q-D4-67-b",
        "text": "B)\tLực lượng dự bị động viên được đăng ký, quản lý và sắp xếp vào đơn vị bộ đội chủ lực của Quân đội nhân dân"
      },
      {
        "id": "q-D4-67-c",
        "text": "C)\tLực lượng dự bị động viên được đăng ký, quản lý và sắp xếp vào đơn vị dự bị động viên của Quân đội nhân dân và Công an nhân dân"
      }
    ],
    "correctOptionId": "q-D4-67-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-68",
    "courseId": "nat-def-1",
    "question": "Quân nhân dự bị bao gồm những lực lượng nào?",
    "options": [
      {
        "id": "q-D4-68-a",
        "text": "A)\tSĩ quan dự bị, quân nhân chuyên nghiệp dự bị và hạ sĩ quan dự bị"
      },
      {
        "id": "q-D4-68-b",
        "text": "B)\tSĩ quan dự bị, quân nhân chuyên nghiệp dự bị và hạ sĩ quan, binh sĩ dự bị"
      },
      {
        "id": "q-D4-68-c",
        "text": "C)\tQuân nhân chuyên nghiệp dự bị và hạ sĩ quan, binh sĩ dự bị"
      }
    ],
    "correctOptionId": "q-D4-68-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-69",
    "courseId": "nat-def-1",
    "question": "Đơn vị dự bị động viên là gì?",
    "options": [
      {
        "id": "q-D4-69-a",
        "text": "A)\tĐơn vị dự bị động viên là tổ chức quân sự gồm phần lớn là quân nhân dự bị và phương tiện kỹ thuật dự bị"
      },
      {
        "id": "q-D4-69-b",
        "text": "B)\tĐơn vị dự bị động viên là tổ chức quân sự gồm toàn bộ là quân nhân dự bị và phương tiện kỹ thuật dự bị"
      },
      {
        "id": "q-D4-69-c",
        "text": "C)\tĐơn vị dự bị động viên là tổ chức quân sự gồm phần lớn hoặc toàn bộ là quân nhân dự bị và phương tiện kỹ thuật dự bị"
      }
    ],
    "correctOptionId": "q-D4-69-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-70",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu và dấu … trong câu sau:Đơn vị dự bị động viên là tổ chức quân sự gồm … là quân nhân dự bị và phương tiện kỹ thuật dự bị.",
    "options": [
      {
        "id": "q-D4-70-a",
        "text": "A)\tPhần lớn hoặc toàn bộ"
      },
      {
        "id": "q-D4-70-b",
        "text": "B)\tPhần lớn hoặc tất cả"
      },
      {
        "id": "q-D4-70-c",
        "text": "C)\tToàn bộ và tất cả"
      }
    ],
    "correctOptionId": "q-D4-70-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-71",
    "courseId": "nat-def-1",
    "question": "Một trong những biện pháp chủ yếu xây dựng lực lượng vũ trang nhân dân là gì?",
    "options": [
      {
        "id": "q-D4-71-a",
        "text": "A)\tXây dựng đội ngũ cán bộ lãnh đạo, chỉ huy có đạo đức và kỷ luật tốt là đủ."
      },
      {
        "id": "q-D4-71-b",
        "text": "B)\tXây dựng đội ngũ cán bộ lãnh đạo, chỉ huy có năng lực chỉ huy tác chiến tốt là đủ."
      },
      {
        "id": "q-D4-71-c",
        "text": "C)\tXây dựng đội ngũ cán bộ lực lượng vũ trang có phẩm chất, trình độ, năng lực tốt."
      }
    ],
    "correctOptionId": "q-D4-71-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-72",
    "courseId": "nat-def-1",
    "question": "Trong các quan điểm sau đây, đâu là quan điểm phản ánh chức năng, nhiệm vụ chủ yếu, cơ bản, thường xuyên của lực lượng vũ trang nhân dân?",
    "options": [
      {
        "id": "q-D4-72-a",
        "text": "A)\tGiữ vững và tăng cường sự lãnh đạo của Đảng đối với lực lượng vũ trang nhân dân"
      },
      {
        "id": "q-D4-72-b",
        "text": "B)\tTự lực, tự cường xây dựng lực lượng vũ trang nhân dân vững mạnh, có sức chiến đấu cao"
      },
      {
        "id": "q-D4-72-c",
        "text": "C)\tBảo đảm lực lượng vũ trang nhân dân luôn trong tư thế sẵn sàng chiến đấu và chiến đấu thắng lợi"
      }
    ],
    "correctOptionId": "q-D4-72-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-73",
    "courseId": "nat-def-1",
    "question": "Sự lãnh đạo “tuyệt đối” của Đảng đối với lực lượng vũ trang nhân dân được thể hiện như thế nào?",
    "options": [
      {
        "id": "q-D4-73-a",
        "text": "A)\tĐảng là lực lượng duy nhất, độc tôn nắm quyền lãnh đạo LLVTND"
      },
      {
        "id": "q-D4-73-b",
        "text": "B)\tĐảng lãnh đạo LLVTND bằng các tổ chức đảng từ Trung ương đến cơ sở"
      },
      {
        "id": "q-D4-73-c",
        "text": "C)\tĐảng lãnh đạo LLVTND trên tất cả các lĩnh vực chính trị, tư tưởng, tổ chức"
      }
    ],
    "correctOptionId": "q-D4-73-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-74",
    "courseId": "nat-def-1",
    "question": "Trong các phương án sau đây, phương án nào được xác định là một trong các thách thức lớn của đất nước ta hiện nay?",
    "options": [
      {
        "id": "q-D4-74-a",
        "text": "A)\tMột số cán bộ, đảng viên phai nhạt lý tưởng, phẩm chất, đạo đức cách mạng trong thực hiện chức trách"
      },
      {
        "id": "q-D4-74-b",
        "text": "B)\tMột số cán bộ, đảng viên xa rời quần chúng, quan liêu, nhũng nhiễu, sa sút về phẩm chất"
      },
      {
        "id": "q-D4-74-c",
        "text": "C)\tTình trạng suy thoái về tư tưởng, chính trị, đạo đức, lối sống của một bộ phận cán bộ, đảng viên gắn với tệ quan liêu, tham nhũng, lãng phí"
      }
    ],
    "correctOptionId": "q-D4-74-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-75",
    "courseId": "nat-def-1",
    "question": "Đâu là quan điểm của Đảng ta về xây dựng lực lượng vũ trang nhân dân trong giai đoạn hiện nay?",
    "options": [
      {
        "id": "q-D4-75-a",
        "text": "A)\tGiữ vững và tăng cường sự lãnh đạo của Đảng đối với lực lượng vũ trang nhân dân"
      },
      {
        "id": "q-D4-75-b",
        "text": "B)\tGiữ vững và tăng cường vai trò quản lý của Đảng đối với lực lượng vũ trang nhân dân"
      },
      {
        "id": "q-D4-75-c",
        "text": "C)\tNâng cao hiệu lực hiệu quả lãnh đạo của Nhà nước đối với lực lượng vũ trang nhân dân"
      }
    ],
    "correctOptionId": "q-D4-75-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-76",
    "courseId": "nat-def-1",
    "question": "Dân quân thường trực là lực lượng làm nhiệm vụ ở đâu?",
    "options": [
      {
        "id": "q-D4-76-a",
        "text": "A)\tLàm nhiệm vụ tại các địa bàn biên giới"
      },
      {
        "id": "q-D4-76-b",
        "text": "B)\tLàm nhiệm vụ tại các địa bàn cửa khẩu"
      },
      {
        "id": "q-D4-76-c",
        "text": "C)\tLàm nhiệm vụ tại các địa bàn trọng điểm về quốc phòng"
      }
    ],
    "correctOptionId": "q-D4-76-c",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-77",
    "courseId": "nat-def-1",
    "question": "Quân đội nhân dân Việt Nam có mấy chức năng?",
    "options": [
      {
        "id": "q-D4-77-a",
        "text": "A)\t3"
      },
      {
        "id": "q-D4-77-b",
        "text": "B)\t4"
      },
      {
        "id": "q-D4-77-c",
        "text": "C)\t5"
      }
    ],
    "correctOptionId": "q-D4-77-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-78",
    "courseId": "nat-def-1",
    "question": "Bản chất của “chức năng đội quân công tác” của Quân đội ta là gì?",
    "options": [
      {
        "id": "q-D4-78-a",
        "text": "A)\tLà công tác vận động quần chúng"
      },
      {
        "id": "q-D4-78-b",
        "text": "B)\tLà công tác tăng gia sản xuất tại đơn vị"
      },
      {
        "id": "q-D4-78-c",
        "text": "C)\tLà công tác thực hiện nhiệm vụ sẵn sàng chiến đấu tại đơn vị"
      }
    ],
    "correctOptionId": "q-D4-78-a",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-79",
    "courseId": "nat-def-1",
    "question": "Điền từ còn thiếu vào dấu … trong câu sau đây:Công an nhân dân là … để bảo vệ Đảng, Nhà nước, Nhân dân và Chế độ XHCN",
    "options": [
      {
        "id": "q-D4-79-a",
        "text": "A)\tCông cụ bạo lực sắc bén"
      },
      {
        "id": "q-D4-79-b",
        "text": "B)\tThanh bảo kiếm"
      },
      {
        "id": "q-D4-79-c",
        "text": "C)\tCông cụ bạo lực sắc bén và thanh bảo kiếm"
      }
    ],
    "correctOptionId": "q-D4-79-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D4-80",
    "courseId": "nat-def-1",
    "question": "Ngày thành lập Quân đội nhân dân Việt Nam là ngày, tháng, năm nào?",
    "options": [
      {
        "id": "q-D4-80-a",
        "text": "A)\t19/8/1945"
      },
      {
        "id": "q-D4-80-b",
        "text": "B)\t22/12/1944"
      },
      {
        "id": "q-D4-80-c",
        "text": "C)\t02/9/1945"
      }
    ],
    "correctOptionId": "q-D4-80-b",
    "topicId": "D4",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-1",
    "courseId": "nat-def-1",
    "question": "Đâu là cơ sở lý luận của sự kết hợp phát triển KT-XHvới tăng cường củng cố quốc phòng, an ninh ở Việt Nam?",
    "options": [
      {
        "id": "q-D5-1-a",
        "text": "A)\tXuất phát từ mối quan hệ mang tính tất yếu của kinh tế, quốc phòng, an ninh"
      },
      {
        "id": "q-D5-1-b",
        "text": "B)\tXuất phát từ an ninh phi truyền thống"
      },
      {
        "id": "q-D5-1-c",
        "text": "C)\tÂm mưu của các thế lực thù địch"
      }
    ],
    "correctOptionId": "q-D5-1-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-2",
    "courseId": "nat-def-1",
    "question": "Nội dung nào sau đây là cơ sở lý luận của sự kết hợp phát triển KT-XH với tăng cường củng cố quốc phòng, an ninh ở Việt Nam?",
    "options": [
      {
        "id": "q-D5-2-a",
        "text": "A)\tDo các thế lực thù địch thực hiện chiến lược “Diễn biến hòa bình”"
      },
      {
        "id": "q-D5-2-b",
        "text": "B)\tXuất phát từ kinh tế là yếu tố quyết định đến quốc phòng, an ninh"
      },
      {
        "id": "q-D5-2-c",
        "text": "C)\tQuá trình phát triển kinh tế"
      }
    ],
    "correctOptionId": "q-D5-2-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-3",
    "courseId": "nat-def-1",
    "question": "Đâu là cơ sở lý luận của sự kết hợp phát triển KT-XHvới tăng cường củng cố quốc phòng, an ninh ở Việt Nam ?",
    "options": [
      {
        "id": "q-D5-3-a",
        "text": "A)\tÂm mưu của các thế lực thù địch"
      },
      {
        "id": "q-D5-3-b",
        "text": "B)\tDo nhu cầu của quá trình công nghiệp hóa hiện đại hóa"
      },
      {
        "id": "q-D5-3-c",
        "text": "C)\tXuất phát từ quốc phòng, an ninh tác động tích cực, tiêu cực trở lại với kinh tế, bảo vệ và tạo điều kiện thúc đẩy kinh tế phát triển"
      }
    ],
    "correctOptionId": "q-D5-3-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-4",
    "courseId": "nat-def-1",
    "question": "Nội dung nào sau đây là cơ sở thực tiễn của sự kết hợp phát triển KT-XHvới tăng cường củng cố quốc phòng, an ninh ở Việt Nam?",
    "options": [
      {
        "id": "q-D5-4-a",
        "text": "A)\tLà trách nhiệm của các cấp, các ngành, các địa phương, kết hợp với sức mạnh thời đại"
      },
      {
        "id": "q-D5-4-b",
        "text": "B)\tXây dựng Quân đội chính quy tinh nhuệ từng bước hiện đại"
      },
      {
        "id": "q-D5-4-c",
        "text": "C)\tDựng nước đi đôi với giữ nước là quy luật tồn tại, phát triển của dân tộc ta"
      }
    ],
    "correctOptionId": "q-D5-4-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-5",
    "courseId": "nat-def-1",
    "question": "Việc kết hợp phát triển kinh tế xã hội với tăng cường, củng cố quốc phòng, an ninh được thể hiện ở nội dung nào sau đây?",
    "options": [
      {
        "id": "q-D5-5-a",
        "text": "A)\tXây dựng và phát huy mọi nguồn lực"
      },
      {
        "id": "q-D5-5-b",
        "text": "B)\tXây dựng chiến lược phát triển kinh tế của quốc gia, trong việc hoạch định mục tiêu phát triển quốc gia,..."
      },
      {
        "id": "q-D5-5-c",
        "text": "C)\tDựng nước đi đôi với giữ nước là quy luật tồn tại, phát triển của dân tộc ta"
      }
    ],
    "correctOptionId": "q-D5-5-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-6",
    "courseId": "nat-def-1",
    "question": "Hiện nay, nước ta xác định mấy vùng kinh tế trọng điểm?",
    "options": [
      {
        "id": "q-D5-6-a",
        "text": "A)\t5 vùng"
      },
      {
        "id": "q-D5-6-b",
        "text": "B)\t4 vùng"
      },
      {
        "id": "q-D5-6-c",
        "text": "C)\t3 vùng"
      }
    ],
    "correctOptionId": "q-D5-6-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-7",
    "courseId": "nat-def-1",
    "question": "Vùng kinh tế trọng điểm phía Bắc gồm những tỉnh, thành phố nào?",
    "options": [
      {
        "id": "q-D5-7-a",
        "text": "A)\tHà Nội, Bắc Ninh, Vĩnh Phúc"
      },
      {
        "id": "q-D5-7-b",
        "text": "B)\tHà Nội, Quảng Ninh, Thái Nguyên"
      },
      {
        "id": "q-D5-7-c",
        "text": "C)\tHà Nội, Hải Phòng, Quảng Ninh"
      }
    ],
    "correctOptionId": "q-D5-7-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-8",
    "courseId": "nat-def-1",
    "question": "Vùng kinh tế trọng điểm phía Nam gồm những tỉnh, thành phố nào?",
    "options": [
      {
        "id": "q-D5-8-a",
        "text": "A)\tThành phố Hồ Chí Minh, Đồng Nai, Bà Rịa - Vũng Tàu"
      },
      {
        "id": "q-D5-8-b",
        "text": "B)\tThành phố Hồ Chí Minh, Đồng Nai, Sài Gòn"
      },
      {
        "id": "q-D5-8-c",
        "text": "C)\tThành phố Hồ Chí Minh, Đồng Nai, Phú Quốc"
      }
    ],
    "correctOptionId": "q-D5-8-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-9",
    "courseId": "nat-def-1",
    "question": "Vùng kinh tế trọng điểm Miền trung gồm những tỉnh, thành phố nào?",
    "options": [
      {
        "id": "q-D5-9-a",
        "text": "A)\tĐà Nẵng, Quảng Bình, Quảng Ngãi"
      },
      {
        "id": "q-D5-9-b",
        "text": "B)\tĐà Nẵng, Thừa Thiên Huế, Dung Quất - Quảng Ngãi"
      },
      {
        "id": "q-D5-9-c",
        "text": "C)\tThanh Hóa, Đà Nẵng, Thừa Thiên Huế"
      }
    ],
    "correctOptionId": "q-D5-9-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-10",
    "courseId": "nat-def-1",
    "question": "Kết hợp phát triển KT-XHvới tăng cường củng cố QP,AN trong phân vùng lãnh thổ được thể hiện ở nội dung nào sau đây?",
    "options": [
      {
        "id": "q-D5-10-a",
        "text": "A)\tTrong lựa chọn và thực hiện các giải pháp chiến lược"
      },
      {
        "id": "q-D5-10-b",
        "text": "B)\tTrong huy động nguồn lực và thực hiện các giải pháp chiến lược"
      },
      {
        "id": "q-D5-10-c",
        "text": "C)\tTrong quy hoạch tổng thể phát triển KT-XHvới QP,AN"
      }
    ],
    "correctOptionId": "q-D5-10-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-11",
    "courseId": "nat-def-1",
    "question": "Tại sao đảng ta lại chú trọng hơn đối với các vùng kinh tế trọng điểm về mặt kinh tế?",
    "options": [
      {
        "id": "q-D5-11-a",
        "text": "A)\tCó mật độ dân cư và tính chất đô thị hóa cao, gắn liền với các khu công nghiệp lớn, đặc khu kinh tế, các liên doanh có vốn đầu tư nước ngoài"
      },
      {
        "id": "q-D5-11-b",
        "text": "B)\tCác thế lực thù địch thường thực hiện các mưu đồ chính trị"
      },
      {
        "id": "q-D5-11-c",
        "text": "C)\tLà khu phòng thủ vững chắc"
      }
    ],
    "correctOptionId": "q-D5-11-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-12",
    "courseId": "nat-def-1",
    "question": "Tại sao đảng ta lại chú trọng hơn đối với các vùng kinh tế trọng điểm về mặt quốc phòng, an ninh?",
    "options": [
      {
        "id": "q-D5-12-a",
        "text": "A)\tThường nằm trong các khu vực phòng thủ và phòng thủ then chốt của đất nước"
      },
      {
        "id": "q-D5-12-b",
        "text": "B)\tlà nơi có điều kiện thuận lợi để phát triển"
      },
      {
        "id": "q-D5-12-c",
        "text": "C)\tNhân dân có trình độ cao"
      }
    ],
    "correctOptionId": "q-D5-12-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-13",
    "courseId": "nat-def-1",
    "question": "Nội dung hàng đầu trong kết hợp kinh tế xã hội với quốc phòng, an ninh đối với vùng kinh tế trọng điểm là gì?",
    "options": [
      {
        "id": "q-D5-13-a",
        "text": "A)\tTrong quy hoạch, kế hoạch xây dựng các thành phố, các khu công nghiệp cần lựa chọn quy mô trung bình, bố trí phân tán, …"
      },
      {
        "id": "q-D5-13-b",
        "text": "B)\tPhát triển các vùng chuyên canh sản xuất ở các địa bàn trọng điểm về quốc phòng, an ninh,…"
      },
      {
        "id": "q-D5-13-c",
        "text": "C)\tPhát triển các khu công nghiệp nặng bố trí xen kẽ trên các địa bàn chiến lược của Tổ quốc,…"
      }
    ],
    "correctOptionId": "q-D5-13-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-14",
    "courseId": "nat-def-1",
    "question": "Tại sao đảng ta lại chú trọng hơn đối với các vùng kinh tế trọng điểm về mặt quốc phòng, an ninh?",
    "options": [
      {
        "id": "q-D5-14-a",
        "text": "A)\tNơi tập trung nhiều nhân lực phát triển cho đất nước"
      },
      {
        "id": "q-D5-14-b",
        "text": "B)\tLà nơi có nhiều mục tiêu quan trọng phải bảo vệ"
      },
      {
        "id": "q-D5-14-c",
        "text": "C)\tNơi có trận địa phòng thủ then chốt"
      }
    ],
    "correctOptionId": "q-D5-14-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-15",
    "courseId": "nat-def-1",
    "question": "Tại sao đảng ta lại chú trọng hơn đối với các vùng kinh tế trọng điểm về mặt quốc phòng, an ninh?",
    "options": [
      {
        "id": "q-D5-15-a",
        "text": "A)\tNơi tập trung nhiều cơ quan, trường học"
      },
      {
        "id": "q-D5-15-b",
        "text": "B)\tTập trung nhiều khu vui chơi giải trí"
      },
      {
        "id": "q-D5-15-c",
        "text": "C)\tLà địa bàn trọng điểm để địch thực hiện chiến lược \"Diễn biến hòa bình\", bạo loạn lật đổ với nước ta"
      }
    ],
    "correctOptionId": "q-D5-15-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-16",
    "courseId": "nat-def-1",
    "question": "Đối với các vùng kinh tế trọng điểm nội dung kết hợp kinh tế với quốc phòng, anninh cần tập trung vào vấn đề nào sau?",
    "options": [
      {
        "id": "q-D5-16-a",
        "text": "A)\tXây dựng các khu công nghiệp lớn có dây truyền máy móc hiện đại"
      },
      {
        "id": "q-D5-16-b",
        "text": "B)\tĐầu tư khoa học - công nghệ"
      },
      {
        "id": "q-D5-16-c",
        "text": "C)\tTrong quy hoạch, kế hoạch xây dựng các thành phố, các khu công nghiệp cần lựa chọn quy mô trung bình, bố trí phân tán, trải đều trên diện rộng"
      }
    ],
    "correctOptionId": "q-D5-16-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-17",
    "courseId": "nat-def-1",
    "question": "Ở các vùng kinh tế trọng điểm nội dung kết hợp kinh tế với quốc phòng, an ninh cần tập trung vào vấn đề nào sau?",
    "options": [
      {
        "id": "q-D5-17-a",
        "text": "A)\tPhải kết hợp chặt chẽ trong xây dựng kết cấu hạ tầng kinh tế với kết cấu hạ tầng của nền quốc phòng toàn dân"
      },
      {
        "id": "q-D5-17-b",
        "text": "B)\tPhải kết hợp chặt chẽ trong đấu tranh với các tệ nạn xã hội để thực hiện nhiệm vụ quốc phòng, an ninh bảo vệ Tổ quốc"
      },
      {
        "id": "q-D5-17-c",
        "text": "C)\tPhát huy tốt vai trò xung kích của đoàn viên thanh niên"
      }
    ],
    "correctOptionId": "q-D5-17-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-18",
    "courseId": "nat-def-1",
    "question": "Trongcác vùng kinh tế trọng điểm nội dung kết hợp kinh tế với quốc phòng, anninh cần tập trung vào vấn đề nào sau?",
    "options": [
      {
        "id": "q-D5-18-a",
        "text": "A)\tLàm tốt cống tác kế hoạch dân số"
      },
      {
        "id": "q-D5-18-b",
        "text": "B)\tTrong quá trình xây dựng các khu công nghiệp tập trung, đặc khu kinh tế phải gắn với quy hoạch xây dựng lực lượng quốc phòng và an ninh"
      },
      {
        "id": "q-D5-18-c",
        "text": "C)\tThành lập các lực lượng chiến đấu tại chỗ ở các vùng kinh tế trọng điểm của đất nước"
      }
    ],
    "correctOptionId": "q-D5-18-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-19",
    "courseId": "nat-def-1",
    "question": "Nội dung kết hợp kinh tế với quốc phòng, an ninh ở các vùng kinh tế trọng điểm cần tập trung vào vấn đề nào sau?",
    "options": [
      {
        "id": "q-D5-19-a",
        "text": "A)\tKiên quyết đấu tranh với các luận điệu sai trái"
      },
      {
        "id": "q-D5-19-b",
        "text": "B)\tPhối hợp với lực lượng công an trấn áp các loại tội phạm xã hội để thực hiện nhiệm vụ phát triển kinh tế xã hội ở biên giới, hải đảo..."
      },
      {
        "id": "q-D5-19-c",
        "text": "C)\tViệc xây dựng, phát triển kinh tế ở các vùng kinh tế trọng điểm phải nhằm đáp ứng phục vụ nhu cầu dân sinh thời bình ..."
      }
    ],
    "correctOptionId": "q-D5-19-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-20",
    "courseId": "nat-def-1",
    "question": "Ở vùng biên giới nội dung kết hợp kinh tế với quốc phòng, an ninh cần tập trung vào vấn đề gì?",
    "options": [
      {
        "id": "q-D5-20-a",
        "text": "A)\tBố trí sắp xếp phân tán các khu công nghiệp trong phạm vi của cả nước và các địa bàn trọng yếu về quốc phòng, an ninh của đất nước"
      },
      {
        "id": "q-D5-20-b",
        "text": "B)\tChăm lo đời sống cho các đồng bào dân tộc ít người"
      },
      {
        "id": "q-D5-20-c",
        "text": "C)\tPhải quan tâm đầu tư phát triển kinh tế với củng cố quốc phòng và an ninh ở các vùng cửa khẩu, các vùng giáp biên giới với các nước"
      }
    ],
    "correctOptionId": "q-D5-20-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-21",
    "courseId": "nat-def-1",
    "question": "Việc kết hợp kinh tế với quốc phòng, an ninh ở vùng biên giới cần tập trung vào nội dung nào sau đây?",
    "options": [
      {
        "id": "q-D5-21-a",
        "text": "A)\tPhải tổ chức tốt việc định canh, định cư tại chỗ ..."
      },
      {
        "id": "q-D5-21-b",
        "text": "B)\tChăm lo phát triển hệ thống y tế, giáo dục..."
      },
      {
        "id": "q-D5-21-c",
        "text": "C)\tCơ cấu lại cây trồng vật nuôi..."
      }
    ],
    "correctOptionId": "q-D5-21-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-22",
    "courseId": "nat-def-1",
    "question": "Đối với vùng biên giới nội dung kết hợp kinh tế với quốc phòng, an ninh cần tập trung vào vấn đề nào sau?",
    "options": [
      {
        "id": "q-D5-22-a",
        "text": "A)\tXây dựng, quy hoạch các khu công nghiệp trọng điểm"
      },
      {
        "id": "q-D5-22-b",
        "text": "B)\tLàm tốt công tác phòng chống các loại tội phạm tệ nạn xã hội"
      },
      {
        "id": "q-D5-22-c",
        "text": "C)\tTập trung xây dựng các xã trọng điểm về kinh tế và quốc phòng, an ninh"
      }
    ],
    "correctOptionId": "q-D5-22-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-23",
    "courseId": "nat-def-1",
    "question": "Ở vùng biên giới nội dung kết hợp kinh tế với quốc phòng, an ninh cần tập trung vào vấn đề nào sau?",
    "options": [
      {
        "id": "q-D5-23-a",
        "text": "A)\tXây dựng các vùng kinh tế mới,..."
      },
      {
        "id": "q-D5-23-b",
        "text": "B)\tTăng cường hoạt động tuần tra biên giới,..."
      },
      {
        "id": "q-D5-23-c",
        "text": "C)\tThực hiện tốt chương trình xóa đói, giảm nghèo, ..."
      }
    ],
    "correctOptionId": "q-D5-23-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-24",
    "courseId": "nat-def-1",
    "question": "Nội dung kết hợp kinh tế với quốc phòng, an ninh đối với vùng biển đảocần tập trung vào vấn đề gì?",
    "options": [
      {
        "id": "q-D5-24-a",
        "text": "A)\tTập trung trước hết vào xây dựng, hoàn thiện chiến lược phát triển kinh tế ..."
      },
      {
        "id": "q-D5-24-b",
        "text": "B)\tXây dựng lực lượng hải quân hùng mạnh, sẵn sàng chiến đấu cao...."
      },
      {
        "id": "q-D5-24-c",
        "text": "C)\tTăng cường hoạt động đánh bắt trên biển,phát triển kinh tế ..."
      }
    ],
    "correctOptionId": "q-D5-24-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-25",
    "courseId": "nat-def-1",
    "question": "Ở vùng biển đảo nội dung kết hợp kinh tế với quốc phòng, an ninh cần tập trung vào vấn đề nào sau?",
    "options": [
      {
        "id": "q-D5-25-a",
        "text": "A)\tTập trung trước hết vào xây dựng, hoàn thiện chiến lược phát triển kinh tế ..."
      },
      {
        "id": "q-D5-25-b",
        "text": "B)\tXây dựng quy hoạch, kế hoạch từng bước đưa dân ra vùng ven biển ..."
      },
      {
        "id": "q-D5-25-c",
        "text": "C)\tTăng cường hoạt động đánh bắt trên biển..."
      }
    ],
    "correctOptionId": "q-D5-25-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-26",
    "courseId": "nat-def-1",
    "question": "Trong kết hợp kinh tế với quốc phòng, an ninh ở vùng biển đảocần tập trung vào nội dung nào?",
    "options": [
      {
        "id": "q-D5-26-a",
        "text": "A)\tPhát huy sức mạnh nội lực kết hợp với sức mạnh bên ngoài"
      },
      {
        "id": "q-D5-26-b",
        "text": "B)\tTăng cường hợp tác quốc tế về biển"
      },
      {
        "id": "q-D5-26-c",
        "text": "C)\tNhà nước phải có cơ chế chính sách thỏa đáng động viên, khích lệ dân ra đảo bám trụ làm ăn lâu dài"
      }
    ],
    "correctOptionId": "q-D5-26-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-27",
    "courseId": "nat-def-1",
    "question": "Nội dung kết hợp kinh tế với quốc phòng, an ninh ở vùng biển đảocần tập trung vào vấn đề nào sau?",
    "options": [
      {
        "id": "q-D5-27-a",
        "text": "A)\tXây dựng tiềm lực mạnh về biển, tạo điều kiện cho dân bám trụ, sinh sống, làm ăn"
      },
      {
        "id": "q-D5-27-b",
        "text": "B)\tXây dựng quốc gia mạnh về biển, tạo điều kiện cho dân bám trụ, sinh sống, làm ăn"
      },
      {
        "id": "q-D5-27-c",
        "text": "C)\tPhát triển các loại hình dịch vụ trên biển, đảo, tạo điều kiện cho dân bám trụ, sinh sống, làm ăn"
      }
    ],
    "correctOptionId": "q-D5-27-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-28",
    "courseId": "nat-def-1",
    "question": "Đối với vùng biển đảo nội dung kết hợp kinh tế với quốc phòng, an ninh cần tập trung vào vấn đề nào sau?",
    "options": [
      {
        "id": "q-D5-28-a",
        "text": "A)\tXây dựng cơ chế, chính sách tạo điều kiên mở rộng liên kết làm ăn kinh tế ở vùng biển, đảo thuộc chủ quyền nước ta với các nước phát triển"
      },
      {
        "id": "q-D5-28-b",
        "text": "B)\tXây dựng chính sách tạo điều kiên mở rộng liên kết làm ăn kinh tế ở vùng biển, đảo thuộc chủ quyền nước ta với các nước phát triển"
      },
      {
        "id": "q-D5-28-c",
        "text": "C)\tTừng bước liên kết làm ăn kinh tế ở vùng biển, đảo thuộc chủ quyền nước ta với các nước bên ngoài"
      }
    ],
    "correctOptionId": "q-D5-28-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-29",
    "courseId": "nat-def-1",
    "question": "Việc kết hợp kinh tế với quốc phòng, an ninh ở vùng biển đảocần tập trung vào nội dung nào sau?",
    "options": [
      {
        "id": "q-D5-29-a",
        "text": "A)\tTăng cường các hoạt động giao lưu văn hóa văn nghệ,..."
      },
      {
        "id": "q-D5-29-b",
        "text": "B)\tChú trọng đầu tư phát triển chương trình đánh bắt xa bờ,..."
      },
      {
        "id": "q-D5-29-c",
        "text": "C)\tXử lý nghiêm các trường hợp không tuân thủ luật biển Việt Nam,..."
      }
    ],
    "correctOptionId": "q-D5-29-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-30",
    "courseId": "nat-def-1",
    "question": "Trong kết hợp kinh tế với quốc phòng, an ninh ở vùng biển đảocần tập trung vào vấn đề nào?",
    "options": [
      {
        "id": "q-D5-30-a",
        "text": "A)\tTừng bước hiện đại hóa lực lượng Hải quân đáp ứng nhiệm vụ bảo vệ chủ quyền biển, đảo"
      },
      {
        "id": "q-D5-30-b",
        "text": "B)\tTừng bước hiện đại hóa lực lượng không quân đáp ứng nhiệm vụ bảo vệ chủ quyền biển, đảo"
      },
      {
        "id": "q-D5-30-c",
        "text": "C)\tXây dựng phương án đối phó với các tình huống có thể xảy ra ở vùng biển, đảo nước ta"
      }
    ],
    "correctOptionId": "q-D5-30-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-31",
    "courseId": "nat-def-1",
    "question": "Nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh tập trung vào ngành nào sau đây?",
    "options": [
      {
        "id": "q-D5-31-a",
        "text": "A)\tMay Mặc"
      },
      {
        "id": "q-D5-31-b",
        "text": "B)\tGiày da"
      },
      {
        "id": "q-D5-31-c",
        "text": "C)\tTrong công nghiệp"
      }
    ],
    "correctOptionId": "q-D5-31-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-32",
    "courseId": "nat-def-1",
    "question": "Để làm tốt việc kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh cần tập trung vào ngành nào sau đây?",
    "options": [
      {
        "id": "q-D5-32-a",
        "text": "A)\tTrong nông, lâm, ngư nghiệp"
      },
      {
        "id": "q-D5-32-b",
        "text": "B)\tTrong trồng cây gây rừng"
      },
      {
        "id": "q-D5-32-c",
        "text": "C)\tTăng cường bảo vệ rừng đầu nguồn"
      }
    ],
    "correctOptionId": "q-D5-32-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-33",
    "courseId": "nat-def-1",
    "question": "Việc kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh cần tập trung vào ngành nào sau đây?",
    "options": [
      {
        "id": "q-D5-33-a",
        "text": "A)\tTrong đầu tư xây xựng cơ sở hạ tầng ở các vùng miền núi, hải đảo..."
      },
      {
        "id": "q-D5-33-b",
        "text": "B)\tGiao thông vận tải, bưu điện, y tế, khoa học - công nghệ, ..."
      },
      {
        "id": "q-D5-33-c",
        "text": "C)\tBưu điện, điện lực, các cơ sở kỹ thuật..."
      }
    ],
    "correctOptionId": "q-D5-33-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-34",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong công nghiệp?",
    "options": [
      {
        "id": "q-D5-34-a",
        "text": "A)\tPhải xây dựng tập trung các khu công nghiệp lớn, hiện đại"
      },
      {
        "id": "q-D5-34-b",
        "text": "B)\tPhải xây dựng tập trung các khu công nghiệp hiện đại làm thế mạnh về kinh tế phát triển cho cả nước"
      },
      {
        "id": "q-D5-34-c",
        "text": "C)\tKết hợp ngay từ khâu quy hoạch bố trí các đơn vị kinh tế của ngành công nghiệp"
      }
    ],
    "correctOptionId": "q-D5-34-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-35",
    "courseId": "nat-def-1",
    "question": "Nội dung nào sau đây thể hiện sự kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong công nghiệp?",
    "options": [
      {
        "id": "q-D5-35-a",
        "text": "A)\tĐầu tư xây dựng các trang thiết bị, máy móc hiện đại"
      },
      {
        "id": "q-D5-35-b",
        "text": "B)\tTạo nên một ngành công nghiệp mạnh sản xuất mang lại giá trị kinh tế cao"
      },
      {
        "id": "q-D5-35-c",
        "text": "C)\tTập trung đầu tư phát triển một số ngành công nghiệp liên quan đến quốc phòng"
      }
    ],
    "correctOptionId": "q-D5-35-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-36",
    "courseId": "nat-def-1",
    "question": "Trong công nghiệp, nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh như thế nào?",
    "options": [
      {
        "id": "q-D5-36-a",
        "text": "A)\tPhát triển công nghiệp quốc gia theo hướng mỗi nhà máy, xí nghiệp vừa có thể sản xuất hàng dân dụng, vừa có thể sản xuất hàng quân sự"
      },
      {
        "id": "q-D5-36-b",
        "text": "B)\tPhát triển công nghiệp quốc gia theo hướng mỗi nhà máy, xí nghiệp chỉ sản xuất hàng quân sự"
      },
      {
        "id": "q-D5-36-c",
        "text": "C)\tPhát triển công nghiệp theo hướng mỗi nhà máy, xí nghiệp chỉ sản xuất hàng dân dụng phục vụ nhu cầu dân sinh"
      }
    ],
    "correctOptionId": "q-D5-36-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-37",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong công nghiệp?",
    "options": [
      {
        "id": "q-D5-37-a",
        "text": "A)\tTự động hóa dây truyền sản xuấtcó chất lượng cao, phục vụ tiêu dùng trong nước và xuất khẩu các thị trường"
      },
      {
        "id": "q-D5-37-b",
        "text": "B)\tCác nhà máy công nghiệp quốc phòng trong thời bình, ngoài việc sản xuất ra hàng quân sự phải tham gia sản xuất hàng dân sự chất lượng cao, phục vụ tiêu dùng trong nước và xuất khẩu"
      },
      {
        "id": "q-D5-37-c",
        "text": "C)\tĐầu tư có chiều sâu, tăng hàm lượng chất xám trong mỗi sản phẩmcó chất lượng cao, phục vụ tiêu dùng trong nước và xuất khẩu các thị trường"
      }
    ],
    "correctOptionId": "q-D5-37-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-38",
    "courseId": "nat-def-1",
    "question": "Nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong công nghiệp là gì?",
    "options": [
      {
        "id": "q-D5-38-a",
        "text": "A)\tMở rộng liên doanh, liên kết với tất các các nước trên thế giớiđể phát triển kinh tế - xã hội"
      },
      {
        "id": "q-D5-38-b",
        "text": "B)\tLiên doanh, liên kết giữa các ngành công nghiệp nước ta kể cả công nghiệp quốc phòng để phát triển kinh tế - xã hội"
      },
      {
        "id": "q-D5-38-c",
        "text": "C)\tMở rộng liên doanh, liên kết giữa ngành công nghiệp nước ta với công nghiệp của các nước tiên tiến trên thế giới; ưu tiên những ngành, lĩnh vực có tính lưỡng dụng cao"
      }
    ],
    "correctOptionId": "q-D5-38-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-39",
    "courseId": "nat-def-1",
    "question": "Việc kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong công nghiệp được thực hiện như thế nào?",
    "options": [
      {
        "id": "q-D5-39-a",
        "text": "A)\tThực hiện chuyển giao công nghệ với các nước tiên tiến để phát triển đất nước theo định hướng xã hội chủ nghĩa"
      },
      {
        "id": "q-D5-39-b",
        "text": "B)\tTrao đổi kinh nghiệm trong quá trình sản xuấtđể phát triển đất nước theo định hướng xã hội chủ nghĩa"
      },
      {
        "id": "q-D5-39-c",
        "text": "C)\tThực hiện chuyển giao công nghệ hai chiều, từ công nghiệp quốc phòng vào công nghiệp dân dụng và ngược lại."
      }
    ],
    "correctOptionId": "q-D5-39-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-40",
    "courseId": "nat-def-1",
    "question": "Nội dung nào sau đây thể hiện sự kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong công nghiệp?",
    "options": [
      {
        "id": "q-D5-40-a",
        "text": "A)\tPhát triển hệ thống phòng không công nghiệp và phát triển lực lượng tự vệ để bảo vệ các nhà máy, xí nghiệp trong cả thời bình và thời chiến"
      },
      {
        "id": "q-D5-40-b",
        "text": "B)\tXây dựng lực lượng dân quân ngày một vững mạnhđể củng cố quốc phòng, an ninh bảo vệ Tổ quốc xã hội chủ nghĩa"
      },
      {
        "id": "q-D5-40-c",
        "text": "C)\tXây dựng lực lượng dự bị động viên, được trang bị hiện đạiđể củng cố quốc phòng, an ninh bảo vệ Tổ quốc xã hội chủ nghĩa"
      }
    ],
    "correctOptionId": "q-D5-40-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-41",
    "courseId": "nat-def-1",
    "question": "Trong công nghiệp việc kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh được thể hiện ở nội dung nào sau?",
    "options": [
      {
        "id": "q-D5-41-a",
        "text": "A)\tHuy động thực hiện dự trữ chiến lược các nguyên, nhiên, vật liệu quý hiếm cho sản xuất dân sự"
      },
      {
        "id": "q-D5-41-b",
        "text": "B)\tXây dựng kế hoạch động viên công nghiệp quốc gia phục vụ thời chiến"
      },
      {
        "id": "q-D5-41-c",
        "text": "C)\tTập trung sản xuất các vật liệu quý hiếm cho sản xuất dân sự và quân sự"
      }
    ],
    "correctOptionId": "q-D5-41-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-42",
    "courseId": "nat-def-1",
    "question": "Nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong nông, lâm, ngư nghiệp là gì?",
    "options": [
      {
        "id": "q-D5-42-a",
        "text": "A)\tKết hợp phải nhằm khai thác đánh bắt hải sảnđể phát triển kinh tế-xã hội...."
      },
      {
        "id": "q-D5-42-b",
        "text": "B)\tKết hợp trong khai thác và sử dụng đúng mục đích sả dụng đất để phát triển kinh tế-xã hội..."
      },
      {
        "id": "q-D5-42-c",
        "text": "C)\tKết hợp phải nhằm khai thác có hiệu quả tiềm năng đất, rừng, đảo và lực lượng lao động..."
      }
    ],
    "correctOptionId": "q-D5-42-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-43",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong nông, lâm, ngư nghiệp?",
    "options": [
      {
        "id": "q-D5-43-a",
        "text": "A)\tGiải quyết tốt các vấn đề an sinh xã hộiđể phát triển đất nước theo định hướng xã hội chủ nghĩa..."
      },
      {
        "id": "q-D5-43-b",
        "text": "B)\tĐấu tranh với các loại tội phạm để góp phần củng cố quốc phòng, an ninh trong nông, lâm, ngư nghiệp…"
      },
      {
        "id": "q-D5-43-c",
        "text": "C)\tKết hợp trong nông, lâm, ngư nghiệp phải gắn với việc giải quyết tốt các vấn đề xã hội, như: xóa đói, giảm nghèo, nâng cao dân trí..."
      }
    ],
    "correctOptionId": "q-D5-43-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-44",
    "courseId": "nat-def-1",
    "question": "Trong nông, lâm, ngư nghiệp nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh như thế nào?",
    "options": [
      {
        "id": "q-D5-44-a",
        "text": "A)\tPhải kết hợp gắn việc động viên đưa dân ra lập nghiệp ở các đảo để xây dựng các làng, xã, huyện đảo vững mạnh, xây dựng lực lượng tự vệ, lực lượng dân quân biển, đảo."
      },
      {
        "id": "q-D5-44-b",
        "text": "B)\tĐộng viên nhân dân bám biển, phát triển kinh tế biển gắn với tăng cường, củng cố quốc phòng, an ninh."
      },
      {
        "id": "q-D5-44-c",
        "text": "C)\tĐiều dân đi xây dựng các vùng kinh tế mới phát triển kinh tế biển gắn với tăng cường, củng cố quốc phòng, an ninh."
      }
    ],
    "correctOptionId": "q-D5-44-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-45",
    "courseId": "nat-def-1",
    "question": "Việc kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong nông, lâm, ngư nghiệp được thể hiện như thế nào?",
    "options": [
      {
        "id": "q-D5-45-a",
        "text": "A)\tPhải đẩy mạnh phát triển trồng rừng xây dựng các cơ sở chính trị vững chắc ở các vùng rừng núi biên giới nước ta, đặc biệt là ở Tây Nguyên."
      },
      {
        "id": "q-D5-45-b",
        "text": "B)\tPhải đẩy mạnh phát triển trồng rừng gắn với công tác định canhđịnhcư, xây dựng các cơ sở chính trị vững chắc ở các vùng rừng núi biên giới nước ta, đặc biệt là ở Tây Bắc, Tây Nguyên và Tây Nam Bộ."
      },
      {
        "id": "q-D5-45-c",
        "text": "C)\tPhải đẩy mạnh phát triển trồng rừng gắn với công tác định canhđịnhcư, xây dựng các cơ sở chính trị vững chắc ở các vùng rừng núi biên giới nước ta, đặc biệt là ở Tây Bắc."
      }
    ],
    "correctOptionId": "q-D5-45-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-46",
    "courseId": "nat-def-1",
    "question": "Nội dung nào sau đây thể hiện sự kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong giao thông vận tải ?",
    "options": [
      {
        "id": "q-D5-46-a",
        "text": "A)\tPhát triển hệ thống giao thông vận tải đường bộ gắn với các công trình quốc phòng, an ninh,..."
      },
      {
        "id": "q-D5-46-b",
        "text": "B)\tPhát triển hệ thống giao thông vận tải đường sắtgắn với các công trình quốc phòng, an ninh,..."
      },
      {
        "id": "q-D5-46-c",
        "text": "C)\tPhát triển hệ thống giao thông vận tải đồng bộ cả đường bộ, đường sắt, đường không, đường thuỷ, ..."
      }
    ],
    "correctOptionId": "q-D5-46-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-47",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninhtrong giao thông vận tải?",
    "options": [
      {
        "id": "q-D5-47-a",
        "text": "A)\tPhải chú trọng xây dựng hệ thống đường cao tốc tạo hành lang phát triển kinh tế các vùng miền"
      },
      {
        "id": "q-D5-47-b",
        "text": "B)\tMở rộng các tuyến đường để phục vụ cho phát triển kinh tế tạo hành lang phát triển kinh tế các vùng miền"
      },
      {
        "id": "q-D5-47-c",
        "text": "C)\tXây dựng các mạng đường bộ, cần chú trọng mở rộng, nâng cấp các tuyến trục đường Bắc - Nam với tuyến đường trục dọc Trường Sơn, đường Hồ Chí Minh"
      }
    ],
    "correctOptionId": "q-D5-47-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-48",
    "courseId": "nat-def-1",
    "question": "Trong giao thông vận tải nội dung nào sau đây thể hiện sự kết hợpphát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh?",
    "options": [
      {
        "id": "q-D5-48-a",
        "text": "A)\tTrong thiết kế, thi công các công trình giao thông vận tải, đặc biệt là các tuyến vận tải chiến lược, phải tính đến cả nhu cầu hoạt động thời bình và thời chiến"
      },
      {
        "id": "q-D5-48-b",
        "text": "B)\tTrong thiết kế, thi công các công trình giao thông vận tải cần ưu tiên cho phát triển kinh tế"
      },
      {
        "id": "q-D5-48-c",
        "text": "C)\tTrong thiết kế, thi công các công trình giao thông vận tải chỉ ưu tiên cho phát triển kinh tế, phục vụ dân sinh"
      }
    ],
    "correctOptionId": "q-D5-48-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-49",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung kết hợpphát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong giao thông vận tải?",
    "options": [
      {
        "id": "q-D5-49-a",
        "text": "A)\tƯu tiên phát triển đường thủy nội địa, đường không quốc tế để phát triển kinh tế-xã hội gắn với tăng cường, củng cố quốc phòng, an ninh trong giao thông vận tải"
      },
      {
        "id": "q-D5-49-b",
        "text": "B)\tỞ các vùng đồng bằng ven biển, đi đôi với phát triển hệ thống đường bộ, cần chú trọng cải tạo, phát triển đường sông, đường biển, xây dựng các cảng sông, cảng biển, bảo đảm đi lại, bốc dỡ thuận tiện"
      },
      {
        "id": "q-D5-49-c",
        "text": "C)\tĐầu tư xây dựng cảng sông cảng biển nhất là các cảng nước sâu để phát triển kinh tế-xã hội gắn với tăng cường, củng cố quốc phòng, an ninh trong giao thông vận tải"
      }
    ],
    "correctOptionId": "q-D5-49-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-50",
    "courseId": "nat-def-1",
    "question": "Nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninhtrong giao thông vận tải được thể hiện như thế nào?",
    "options": [
      {
        "id": "q-D5-50-a",
        "text": "A)\tLên kế hoạch chuẩn bị cho thời chiến"
      },
      {
        "id": "q-D5-50-b",
        "text": "B)\tXây dựng hệ thống đường ống bí mật"
      },
      {
        "id": "q-D5-50-c",
        "text": "C)\tXây dựng kế hoạch động viên giao thông vận tải cho thời chiến"
      }
    ],
    "correctOptionId": "q-D5-50-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-51",
    "courseId": "nat-def-1",
    "question": "Trong bưu chính viễn thông nội dung kết hợpphát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh được thể hiện như thế nào?",
    "options": [
      {
        "id": "q-D5-51-a",
        "text": "A)\tPhải kết hợp chặt chẽ giữa ngành bưu điện quốc gia với bưu điện quân đội, công an..."
      },
      {
        "id": "q-D5-51-b",
        "text": "B)\tPhải kết hợp chặt chẽ giữa ngành bưu điện quốc gia với các địa phương, địa bàn trọng yếu, ..."
      },
      {
        "id": "q-D5-51-c",
        "text": "C)\tPhải kết hợp chặt chẽ giữa ngành bưu điện quốc gia với ngành thông tin quân đội, công an để phát triển hệ thống thông tin quốc gia hiện đại,..."
      }
    ],
    "correctOptionId": "q-D5-51-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-52",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninhtrong bưu chính viễn thông?",
    "options": [
      {
        "id": "q-D5-52-a",
        "text": "A)\tCó phương án thiết kế xây dựng và bảo vệ hệ thống thông tin liên lạc một cách vững chắc trong mọi tình huống"
      },
      {
        "id": "q-D5-52-b",
        "text": "B)\tPhát triển mạng 5G thành công phục vụ và nâng cao đời sống vật chất tinh thần của nhân dân lao động"
      },
      {
        "id": "q-D5-52-c",
        "text": "C)\tPhủ sóng mạng cho toàn dânnâng cao đời sống vật chất tinh thần của nhân dân lao động"
      }
    ],
    "correctOptionId": "q-D5-52-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-53",
    "courseId": "nat-def-1",
    "question": "Nội dung kết hợpphát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninhtrong bưu chính viễn thông là gì?",
    "options": [
      {
        "id": "q-D5-53-a",
        "text": "A)\tCác phương tiện thông tin liên lạc và điện tử cần phải được bảo đảm bí mật và có khả năng chống nhiễu cao, phòng chống chiến tranh lạnh"
      },
      {
        "id": "q-D5-53-b",
        "text": "B)\tCác phương tiện thông tin liên lạc và điện tử cần phải được bảo đảm bí mật và có khả năng chống nhiễu cao, phòng chống chiến tranh thông tin điện tử của địch"
      },
      {
        "id": "q-D5-53-c",
        "text": "C)\tCác phương tiện thông tin liên lạc và điện tử cần phải được bảo đảm bí mật phòng chống chiến tranh lạnh"
      }
    ],
    "correctOptionId": "q-D5-53-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-54",
    "courseId": "nat-def-1",
    "question": "Việc kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninhtrong bưu chính viễn thông là gì?",
    "options": [
      {
        "id": "q-D5-54-a",
        "text": "A)\tXây dựng nhiều trạm phát sóng với công nghệ hiện đại so với các nước trên thế giới và trong khu vực để thực hiện tốt nhiệm vụ quốc phòng"
      },
      {
        "id": "q-D5-54-b",
        "text": "B)\tChuyển đổi số hóa điện tửvới công nghệ hiện đại so với các nước trên thế giới và trong khu vực để thực hiện tốt nhiệm vụ quốc phòng"
      },
      {
        "id": "q-D5-54-c",
        "text": "C)\tKhi hợp tác với nước ngoài về xây dựng, mua sắm các thiết bị thông tin điện tử phải cảnh giác cao, lựa chọn đối tác, có phương án chống âm mưu phá hoại của địch"
      }
    ],
    "correctOptionId": "q-D5-54-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-55",
    "courseId": "nat-def-1",
    "question": "Nội dung nào sau đât là sự kết hợpphát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninhtrong bưu chính viễn thông?",
    "options": [
      {
        "id": "q-D5-55-a",
        "text": "A)\tXây dựng kế hoạch thông tin liên lạc cho cho thời bình"
      },
      {
        "id": "q-D5-55-b",
        "text": "B)\tXây dựng kế hoạch thông tin liên lạc cho cho thời chiến"
      },
      {
        "id": "q-D5-55-c",
        "text": "C)\tXây dựng kế hoạch động viên thông tin liên lạc cho thời chiến"
      }
    ],
    "correctOptionId": "q-D5-55-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-56",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung kết hợpphát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninhtrong xây dựng cơ bản ?",
    "options": [
      {
        "id": "q-D5-56-a",
        "text": "A)\tKhi xây dựng bất cứ công trình nào, ở đâu, quy mô nào cũng phải tính đến yếu tố tự bảo vệ và có thể chuyển hoá phục vụ được cả cho quốc phòng, an ninh, cho phòng thủ tác chiến và phòng thủ dân sự."
      },
      {
        "id": "q-D5-56-b",
        "text": "B)\tXây dựng chiến lược bảo vệ Tổ quốc từ sớm, từ xa, từ khi đất nước chưa bị lâm nguy"
      },
      {
        "id": "q-D5-56-c",
        "text": "C)\tXây dựng hệ thống hầm, hào liên hoàn, xây dựng các khu phòng thủ dân sự của đất nước nhằm phát triển kinh tế xã hội với củng cố quốc phòng, an ninh trong xây dựng cơ bản."
      }
    ],
    "correctOptionId": "q-D5-56-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-57",
    "courseId": "nat-def-1",
    "question": "Trong xây dựng cơ bảnnội dung nào sau đây là sự kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh?",
    "options": [
      {
        "id": "q-D5-57-a",
        "text": "A)\tKhi xây dựng các thành phố lớn cầnxây dựng các trung tâm công nghiệp lớn phải có các công trình ngầm"
      },
      {
        "id": "q-D5-57-b",
        "text": "B)\tKhi xây dựng các thành phố đô thị, phải gắn với các khu vực phòng thủ địa phương, phải xây dựng các công trình ngầm..."
      },
      {
        "id": "q-D5-57-c",
        "text": "C)\tChuẩn bị các phương án chiến đấu trong thời bình và thời chiến..."
      }
    ],
    "correctOptionId": "q-D5-57-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-58",
    "courseId": "nat-def-1",
    "question": "Việc kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong xây dựng cơ bản được thể hiện như thế nào?",
    "options": [
      {
        "id": "q-D5-58-a",
        "text": "A)\tKhi xây dựng các khu công nghiệp tập trung, các nhà máy cần phải tính đến sự phát triển"
      },
      {
        "id": "q-D5-58-b",
        "text": "B)\tXây dựng các khu công nghiệp lớn và nhỏ cần phải tính đến thời chiến"
      },
      {
        "id": "q-D5-58-c",
        "text": "C)\tKhi xây dựng các khu công nghiệp tập trung, các nhà máy, xí nghiêp lớn, quan trọng đều phải tính đến khả năng bảo vệ và di dời khi cần thiết"
      }
    ],
    "correctOptionId": "q-D5-58-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-59",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung kết hợp phát triển kinh tế - xã hội với tăng cường, củng cố quốc phòng, an ninh trong xây dựng cơ bản?",
    "options": [
      {
        "id": "q-D5-59-a",
        "text": "A)\tKhi xây dựng cần làm tốt công tác cấp phép để xây dựng các khu phòng thủ quốc gia"
      },
      {
        "id": "q-D5-59-b",
        "text": "B)\tXây dựng các khu phòng thủ quốc gia,làm tốt phương án sẵn sàng chiến đấu"
      },
      {
        "id": "q-D5-59-c",
        "text": "C)\tKhi cấp phép đầu tư xây dựng cho các đối tác nước ngoài, phải có sự tham gia ý kiến của cơ quan quân sự có thẩm quyền"
      }
    ],
    "correctOptionId": "q-D5-59-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-60",
    "courseId": "nat-def-1",
    "question": "Theo em vùng nào là vùng dễ mất ổn định về quốc phòng, an ninh trong bối cảnh hiện nay?",
    "options": [
      {
        "id": "q-D5-60-a",
        "text": "A)\tVùng biển, đảo; vùng kinh tế trọng điểm"
      },
      {
        "id": "q-D5-60-b",
        "text": "B)\tVùng biên giới trên đất liền và trên biển"
      },
      {
        "id": "q-D5-60-c",
        "text": "C)\tVùng đồng bằng ven biển"
      }
    ],
    "correctOptionId": "q-D5-60-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-61",
    "courseId": "nat-def-1",
    "question": "Nội dung nào sau đây thể hiệnkinh tế quyết định đến quốc phòng, an ninh?",
    "options": [
      {
        "id": "q-D5-61-a",
        "text": "A)\tKinh tế quyết định đến nguồn gốc ra đời, sức mạnh của quốc phòng – an ninh"
      },
      {
        "id": "q-D5-61-b",
        "text": "B)\tKinh tế quyết định đến việc ổn định tình hình an ninh thế giới, quyết định đến mục tiêu của mỗi nước"
      },
      {
        "id": "q-D5-61-c",
        "text": "C)\tKinh tế quyết định đến nền hòa bình của mỗi quốc gia"
      }
    ],
    "correctOptionId": "q-D5-61-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-62",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung thể hiện kinh tế quyết định đến quốc phòng, an ninh?",
    "options": [
      {
        "id": "q-D5-62-a",
        "text": "A)\tKinh tế quyết định đến nền an ninh bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa"
      },
      {
        "id": "q-D5-62-b",
        "text": "B)\tBản chất của chế độ kinh tế - xã hội quyết định đến bản chất của quốc phòng - an ninh"
      },
      {
        "id": "q-D5-62-c",
        "text": "C)\tKhoa học công nghệ càng phát triển góp phầnbảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa"
      }
    ],
    "correctOptionId": "q-D5-62-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-63",
    "courseId": "nat-def-1",
    "question": "Kinh tế quyết định đến quốc phòng, an ninh được thể hiện ở nội dung nào sau đây?",
    "options": [
      {
        "id": "q-D5-63-a",
        "text": "A)\tLập trường tư tưởng của lực lượng vũ trang nhân dân trong thực hiện nhiệm vụ quốc phòng, an ninh bảo vệ Tổ quốc"
      },
      {
        "id": "q-D5-63-b",
        "text": "B)\tSự thành thạo trong chiến đấu, đầu tư cơ sở vạt chất hiện đạiđể thực hiện nhiệm vụ quốc phòng, an ninh bảo vệ Tổ quốc"
      },
      {
        "id": "q-D5-63-c",
        "text": "C)\tKinh tế quyết định đến việc cung cấp số lượng, chất lượng nguồn nhân lực cho quốc phòng an ninh"
      }
    ],
    "correctOptionId": "q-D5-63-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-64",
    "courseId": "nat-def-1",
    "question": "Nội dung nào sau đây thể hiện kinh tế quyết định đến quốc phòng an, ninh?",
    "options": [
      {
        "id": "q-D5-64-a",
        "text": "A)\tQuốc phòng - an ninh quyết định đến việc góp phần phát triển kinh tế xã hội của đất nước"
      },
      {
        "id": "q-D5-64-b",
        "text": "B)\tQuyết định đến việc duy trì trật tự an ninh xã hội, đầu tư mua sắm vũ khí, trang bị"
      },
      {
        "id": "q-D5-64-c",
        "text": "C)\tKinh tế quyết định đến việc cung cấp cơ sở vật chất, kỹ thuật cho hoạt động quốc phòng, an ninh"
      }
    ],
    "correctOptionId": "q-D5-64-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-65",
    "courseId": "nat-def-1",
    "question": "Quốc phòng, an ninh tác động trở lại với kinh tế xã hội theo hướng nào?",
    "options": [
      {
        "id": "q-D5-65-a",
        "text": "A)\tTích cực"
      },
      {
        "id": "q-D5-65-b",
        "text": "B)\tTiêu cực"
      },
      {
        "id": "q-D5-65-c",
        "text": "C)\tCả tích cực và tiêu cực"
      }
    ],
    "correctOptionId": "q-D5-65-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-66",
    "courseId": "nat-def-1",
    "question": "Quốc phòng, an ninh tác động tích cực với kinh tế xã hội như thế nào?",
    "options": [
      {
        "id": "q-D5-66-a",
        "text": "A)\tQuốc phòng và an ninh vững mạnh sẽ tạo môi trường hòa bình, ổn định lâu dài, tạo điều kiện thuận lợi cho phát triển kinh tế - xã hội"
      },
      {
        "id": "q-D5-66-b",
        "text": "B)\tBảo vệ vững chắc độc lập chủ quyền của đất nước, góp phần đẩy lùi các loại tệ nạn xã hội."
      },
      {
        "id": "q-D5-66-c",
        "text": "C)\tGiữ vững an ninh chính trị, trật tự an toàn xã hội, góp phần đấu tranh các loại tệ nạn xã hội"
      }
    ],
    "correctOptionId": "q-D5-66-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-67",
    "courseId": "nat-def-1",
    "question": "Nội dung nào sau đây thể hiện quốc phòng, an ninh tác động tích cực với kinh tế xã hội?",
    "options": [
      {
        "id": "q-D5-67-a",
        "text": "A)\tGiúp nhân dân phòng chống khắc phục hậu quả thiên tai để phát triển kinh tế xã hội, củng cố quốc phòng"
      },
      {
        "id": "q-D5-67-b",
        "text": "B)\tQuá trình thực hiện nhiệm vụ quốc phòng và an ninh trong thời bình, ở mức độ nhất định cũng có tác dụng kích thích kinh tế phát triển"
      },
      {
        "id": "q-D5-67-c",
        "text": "C)\tLà đội quân lao động sản xuất, phát triểnkinh tế xã hội, củng cố quốc phòng ở các địa bàn trọng điểm"
      }
    ],
    "correctOptionId": "q-D5-67-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-68",
    "courseId": "nat-def-1",
    "question": "Quốc phòng, an ninh tác động tiêu cực với kinh tế, xã hội như thế nào?",
    "options": [
      {
        "id": "q-D5-68-a",
        "text": "A)\tĐời sống nhân dân bị đảo lộn,kinh tế chậm phát triển so với các nước trên thế giới và trong khu vực"
      },
      {
        "id": "q-D5-68-b",
        "text": "B)\tLàm cho nền kinh tế bi tàn phá nặng nề, kinh tế chậm phát triển so với các nước trên thế giới và trong khu vực"
      },
      {
        "id": "q-D5-68-c",
        "text": "C)\tHoạt động quốc phòng và an ninh tiêu tốn đáng kể một phần nguồn nhân lực, vật lực, tài chính của xã hội"
      }
    ],
    "correctOptionId": "q-D5-68-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-69",
    "courseId": "nat-def-1",
    "question": "Sự tác động tiêu cự của quốc phòng, an ninh với kinh tế, xã hội được biểu hiện ở nội dung nào sau đây?",
    "options": [
      {
        "id": "q-D5-69-a",
        "text": "A)\tHoạt động quốc phòng ảnh hưởng đến môi trường thiên nhiên, đời sống xã hội"
      },
      {
        "id": "q-D5-69-b",
        "text": "B)\tHoạt động quốc phòng ảnh hưởng đến trật tự xã hội,ảnh hưởng đến tâm trạng của con người"
      },
      {
        "id": "q-D5-69-c",
        "text": "C)\tHoạt động quốc phòng, an ninh còn ảnh hưởng đến đường lối phát triển kinh tế, cơ cấu kinh tế"
      }
    ],
    "correctOptionId": "q-D5-69-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-70",
    "courseId": "nat-def-1",
    "question": "Nội dung nào sau đây thể hiện quốc phòng, an ninh tác động tiêu cực với kinh tế, xã hội?",
    "options": [
      {
        "id": "q-D5-70-a",
        "text": "A)\tHoạt động QP&AN còn có thể dẫn đến huỷ hoại môi trường sinh thái, để lại hậu quả nặng nề cho kinh tế, nhất là khi chiến tranh xảy ra"
      },
      {
        "id": "q-D5-70-b",
        "text": "B)\tTác động, ảnh hưởng sâu sắc đến việc xây dựng cơ sở hạ tầng, y tế, giáo dục hiện đại của đất nướcnhất là khi chiến tranh xảy ra"
      },
      {
        "id": "q-D5-70-c",
        "text": "C)\tTác động, ảnh hưởng sâu sắc đến lĩnh vực giao thông vận tải, đây là một trong những điểm nghẽn của phát triển kinh tế - xã hội"
      }
    ],
    "correctOptionId": "q-D5-70-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-71",
    "courseId": "nat-def-1",
    "question": "Hoạt động kinh tế là gì?",
    "options": [
      {
        "id": "q-D5-71-a",
        "text": "A)\tLà quá trình lao động của các cơ quan, đơn vị sự nghiệp hành chính và các tổ chức kinh tế"
      },
      {
        "id": "q-D5-71-b",
        "text": "B)\tLà toàn bộ quá trình hoạt động sản xuất và tái sản xuất ra của cải vật chất"
      },
      {
        "id": "q-D5-71-c",
        "text": "C)\tLà hoạt động sản xuất ra máy móc, trang thiết bị hiện đại"
      }
    ],
    "correctOptionId": "q-D5-71-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-72",
    "courseId": "nat-def-1",
    "question": "Quốc phòng là gì?",
    "options": [
      {
        "id": "q-D5-72-a",
        "text": "A)\tLà lực lượng quốc phòng- an ninh,..."
      },
      {
        "id": "q-D5-72-b",
        "text": "B)\tLà hoạt động xây dựng đất nước của quốc gia…"
      },
      {
        "id": "q-D5-72-c",
        "text": "C)\tLà công cuộc giữ nước của một quốc gia, ..."
      }
    ],
    "correctOptionId": "q-D5-72-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-73",
    "courseId": "nat-def-1",
    "question": "An ninh là gì?",
    "options": [
      {
        "id": "q-D5-73-a",
        "text": "A)\tLà tình hình an ninh trận tự của cơ quan công an trong giữ gìn an ninh chính trị, trật tự an toàn xã hội của đất nước"
      },
      {
        "id": "q-D5-73-b",
        "text": "B)\tLà xã hội không có tệ nạn, tình hình đất nước ổn định về mọi mặt"
      },
      {
        "id": "q-D5-73-c",
        "text": "C)\tAn ninh là trạng thái của quốc gia có sự ổn định về mọi mặt, các lợi ích quốc gia được toàn vẹn không bị xâm phạm hoặc bị đe dọa xâm phạm."
      }
    ],
    "correctOptionId": "q-D5-73-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-74",
    "courseId": "nat-def-1",
    "question": "Kết hợp phát triển KT-XH với tăng cường củng cố QP,AN là gì?",
    "options": [
      {
        "id": "q-D5-74-a",
        "text": "A)\tLà hoạt động tích cực, chủ động của Nhà nước và Nhân dân trong việc gắn kết chặt chẽ hoạt động KTXH, QPAN, …"
      },
      {
        "id": "q-D5-74-b",
        "text": "B)\tLà hoạt động phát triển kinh tế nhằm thực hiện thắng lợi hai nhiệm vụ chiến lược…"
      },
      {
        "id": "q-D5-74-c",
        "text": "C)\tLà hoạt động xây dựng quốc phòng, an ninh vững chắc…"
      }
    ],
    "correctOptionId": "q-D5-74-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-75",
    "courseId": "nat-def-1",
    "question": "Yêu cầu của việc kết hợp phát triển KT-XH với tăng cường củng cố QP, AN là gì?",
    "options": [
      {
        "id": "q-D5-75-a",
        "text": "A)\tKhoa học, hợp lý, cân đối và đồng thời"
      },
      {
        "id": "q-D5-75-b",
        "text": "B)\tKhoa học, cân đối, đồng thời và phù hợp"
      },
      {
        "id": "q-D5-75-c",
        "text": "C)\tKhoa học, hợp lý, cân đối và hài hòa"
      }
    ],
    "correctOptionId": "q-D5-75-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-76",
    "courseId": "nat-def-1",
    "question": "Hoạt động kết hợp phát triển kinh tế - xã hội và tăng cường củng cố quốc phòng, an ninh ở nước ta nhằm mục đích gì?",
    "options": [
      {
        "id": "q-D5-76-a",
        "text": "A)\tXây dựng nền quốc phòng an ninh vững chắc"
      },
      {
        "id": "q-D5-76-b",
        "text": "B)\tThực hiện thắng lợi hai nhiệm vụ chiến lược của Đảng"
      },
      {
        "id": "q-D5-76-c",
        "text": "C)\tXây dựng nền kinh tế vững mạnh"
      }
    ],
    "correctOptionId": "q-D5-76-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-77",
    "courseId": "nat-def-1",
    "question": "Mối quan hệ giữa kinh tế – xã hội (KT-XH) với quốc phòng, an ninh (QP,AN) được biểu hiện ở nội dung nào sau đây?",
    "options": [
      {
        "id": "q-D5-77-a",
        "text": "A)\tBản chất chế độ KT-XH quyết định bản chất QP,AN"
      },
      {
        "id": "q-D5-77-b",
        "text": "B)\tBản chất QP,AN quyết định bản chất chế độ KT-XH"
      },
      {
        "id": "q-D5-77-c",
        "text": "C)\tQPAN vững mạnh quyết định đến trình độ phát triển của KT - XH"
      }
    ],
    "correctOptionId": "q-D5-77-a",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-78",
    "courseId": "nat-def-1",
    "question": "Mối quan hệ giữa quốc phòng, an ninh với kinh tế - xã hội được biểu hiện như thế nào?",
    "options": [
      {
        "id": "q-D5-78-a",
        "text": "A)\tQPAN vững mạnh quyết định sự tăng trưởng KT - XH bền vững"
      },
      {
        "id": "q-D5-78-b",
        "text": "B)\tBản chất quốc phòng an ninh quyết định bản chất chế độ KT-XH"
      },
      {
        "id": "q-D5-78-c",
        "text": "C)\tQPAN vững mạnh tạo môi trường thuận lợi cho KT - XH phát triển"
      }
    ],
    "correctOptionId": "q-D5-78-c",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D5-79",
    "courseId": "nat-def-1",
    "question": "Phần lớn nguồn lực để xây dựng và bảo vệ Tổ quốc trong các ngành, lĩnh vực kinh tế nào?",
    "options": [
      {
        "id": "q-D5-79-a",
        "text": "A)\tCông nghiệp và khoa học, công nghệ, giáo dục."
      },
      {
        "id": "q-D5-79-b",
        "text": "B)\tNông, lâm, ngư nghiệp."
      },
      {
        "id": "q-D5-79-c",
        "text": "C)\tCông nghiệp, giao thông vận tải và xây dựng cơ bản."
      }
    ],
    "correctOptionId": "q-D5-79-b",
    "topicId": "D5",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-1",
    "courseId": "nat-def-1",
    "question": "Chủ quyền quốc gia là đặc trưng như thế nào của một quốc gia?",
    "options": [
      {
        "id": "q-D7-1-a",
        "text": "Quan trọng, chiến lược"
      },
      {
        "id": "q-D7-1-b",
        "text": "Chiến lược, cơ bản"
      },
      {
        "id": "q-D7-1-c",
        "text": "Cơ bản, quan trọng nhất"
      },
      {
        "id": "q-D7-1-d",
        "text": "Chiến lược, cực kỳ quan trọng"
      }
    ],
    "correctOptionId": "q-D7-1-c",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-2",
    "courseId": "nat-def-1",
    "question": "Chủ quyền của một quốc gia bao gồm những nội dung cơ bản nào?",
    "options": [
      {
        "id": "q-D7-2-a",
        "text": "Quyền lập pháp, hành pháp, tư pháp"
      },
      {
        "id": "q-D7-2-b",
        "text": "Quyền được tự do của dân tộc"
      },
      {
        "id": "q-D7-2-c",
        "text": "Quyền được bảo vệ lãnh thổ, quốc gia"
      },
      {
        "id": "q-D7-2-d",
        "text": "Quyền tối cao trong lãnh thổ"
      }
    ],
    "correctOptionId": "q-D7-2-a",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-3",
    "courseId": "nat-def-1",
    "question": "Chủ quyền lãnh thổ, biên giới quốc gia có ý nghĩa như thế nào đối với dân tộc ta?",
    "options": [
      {
        "id": "q-D7-3-a",
        "text": "Thiêng liêng, bất khả xâm lược"
      },
      {
        "id": "q-D7-3-b",
        "text": "Thiêng liêng, bất khả xâm phạm"
      },
      {
        "id": "q-D7-3-c",
        "text": "Thiêng liêng, không thể xâm lược"
      },
      {
        "id": "q-D7-3-d",
        "text": "Thiêng liêng, không thể xâm phạm"
      }
    ],
    "correctOptionId": "q-D7-3-b",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-4",
    "courseId": "nat-def-1",
    "question": "Lãnh thổ của một quốc gia được cấu thành bởi những bộ phận nào?",
    "options": [
      {
        "id": "q-D7-4-a",
        "text": "Vùng đất, vùng biển, vùng trời và hệ thống sông, hồ"
      },
      {
        "id": "q-D7-4-b",
        "text": "Vùng đất, vùng biển, vùng trời, vùng lãnh thổ đặc biệt"
      },
      {
        "id": "q-D7-4-c",
        "text": "Vùng lãnh hải, nội thủy, vùng đất và vùng trời"
      },
      {
        "id": "q-D7-4-d",
        "text": "Đại sứ quán ở nước ngoài, vùng trời, vùng biển, vùng đất"
      }
    ],
    "correctOptionId": "q-D7-4-b",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-5",
    "courseId": "nat-def-1",
    "question": "Chủ quyền lãnh thổ quốc gia có vị trí như thế nào đối với chủ quyền của một quốc gia?",
    "options": [
      {
        "id": "q-D7-5-a",
        "text": "Không tách rời"
      },
      {
        "id": "q-D7-5-b",
        "text": "Là chủ quyền quốc gia"
      },
      {
        "id": "q-D7-5-c",
        "text": "Vững chắc, độc lập"
      },
      {
        "id": "q-D7-5-d",
        "text": "Một bộ phận"
      }
    ],
    "correctOptionId": "q-D7-5-d",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-6",
    "courseId": "nat-def-1",
    "question": "Bờ biển Việt Nam dài bao nhiêu km?",
    "options": [
      {
        "id": "q-D7-6-a",
        "text": "3250 km"
      },
      {
        "id": "q-D7-6-b",
        "text": "3260 km"
      },
      {
        "id": "q-D7-6-c",
        "text": "3620 km"
      },
      {
        "id": "q-D7-6-d",
        "text": "3520 km"
      }
    ],
    "correctOptionId": "q-D7-6-b",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-7",
    "courseId": "nat-def-1",
    "question": "Đường biên giới đất liền của Việt Nam tiếp giáp với nước nào là dài nhất?",
    "options": [
      {
        "id": "q-D7-7-a",
        "text": "Trung quốc"
      },
      {
        "id": "q-D7-7-b",
        "text": "Thái lan"
      },
      {
        "id": "q-D7-7-c",
        "text": "Cămpuchia"
      },
      {
        "id": "q-D7-7-d",
        "text": "Lào"
      }
    ],
    "correctOptionId": "q-D7-7-d",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-8",
    "courseId": "nat-def-1",
    "question": "Một trong những nội dung xây dựng và bảo vệ biên giới quốc gia mà Đảng ta xác định là gì?",
    "options": [
      {
        "id": "q-D7-8-a",
        "text": "Củng cố QP, AN khu vực biên giới vững mạnh toàn diện"
      },
      {
        "id": "q-D7-8-b",
        "text": "Đầu tư và xây dựng khu vực biên giới vững mạnh toàn diện"
      },
      {
        "id": "q-D7-8-c",
        "text": "Xây dựng phát triển xã hội khu vực biên giới vững mạnh"
      },
      {
        "id": "q-D7-8-d",
        "text": "Đầu tư mạnh về kinh tế, khoa học cho khu vực biên giới"
      }
    ],
    "correctOptionId": "q-D7-8-b",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-9",
    "courseId": "nat-def-1",
    "question": "Xây dựng và bảo vệ chủ quyền lãnh thổ, biên giới có vị trí như thế nào trong sự nghiệp xây dựng và bảo vệ Tổ quốc hiện nay?",
    "options": [
      {
        "id": "q-D7-9-a",
        "text": "Là nội dung quan trọng"
      },
      {
        "id": "q-D7-9-b",
        "text": "Là nội dung rất quan trọng"
      },
      {
        "id": "q-D7-9-c",
        "text": "Là nội dung chiến lược"
      },
      {
        "id": "q-D7-9-d",
        "text": "Là nội dung cực kỳ quan trọng"
      }
    ],
    "correctOptionId": "q-D7-9-c",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-10",
    "courseId": "nat-def-1",
    "question": "Một trong những nội dung xây dựng và bảo vệ chủ quyền lãnh thổ quốc gia Việt Nam là gì?",
    "options": [
      {
        "id": "q-D7-10-a",
        "text": "Bảo vệ sự thống nhất đất nước"
      },
      {
        "id": "q-D7-10-b",
        "text": "Bảo vệ sự thống nhất quốc gia"
      },
      {
        "id": "q-D7-10-c",
        "text": "Bảo vệ sự thống nhất dân tộc"
      },
      {
        "id": "q-D7-10-d",
        "text": "Bảo vệ sự thống nhất lãnh thổ đất nước"
      }
    ],
    "correctOptionId": "q-D7-10-d",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-11",
    "courseId": "nat-def-1",
    "question": "Vùng biển đặc quyền về kinh tế tính từ đường cơ sở ra phía ngoài rộng bao nhiêu hải lý?",
    "options": [
      {
        "id": "q-D7-11-a",
        "text": "Rộng 250 hải lý"
      },
      {
        "id": "q-D7-11-b",
        "text": "Rộng 100 hải lý"
      },
      {
        "id": "q-D7-11-c",
        "text": "Rộng 200 hải lý"
      },
      {
        "id": "q-D7-11-d",
        "text": "Rộng 150 hải lý"
      }
    ],
    "correctOptionId": "q-D7-11-c",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-12",
    "courseId": "nat-def-1",
    "question": "Lãnh hải là vùng biển rộng bao nhiêu hải lý tính từ đường cơ sở?",
    "options": [
      {
        "id": "q-D7-12-a",
        "text": "Rộng10 hải lý"
      },
      {
        "id": "q-D7-12-b",
        "text": "Rộng 15 hải lý"
      },
      {
        "id": "q-D7-12-c",
        "text": "Rộng 12 hải lý"
      },
      {
        "id": "q-D7-12-d",
        "text": "Rộng 20 hải lý"
      }
    ],
    "correctOptionId": "q-D7-12-c",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-13",
    "courseId": "nat-def-1",
    "question": "Lãnh thổ đất liền của nước ta rộng bao nhiêu Km2?",
    "options": [
      {
        "id": "q-D7-13-a",
        "text": "Rộng 330.689 Km2"
      },
      {
        "id": "q-D7-13-b",
        "text": "Rộng 332.689 Km2"
      },
      {
        "id": "q-D7-13-c",
        "text": "Rộng 331.689 Km2"
      },
      {
        "id": "q-D7-13-d",
        "text": "Rộng 333.689 Km2"
      }
    ],
    "correctOptionId": "q-D7-13-c",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-14",
    "courseId": "nat-def-1",
    "question": "Đảng, Nhà nước ta chủ trương giải quyết tranh chấp chủ quyền lãnh thổ, biên giới quốc gia theo quan điểm nào?",
    "options": [
      {
        "id": "q-D7-14-a",
        "text": "Thông qua đối thoại"
      },
      {
        "id": "q-D7-14-b",
        "text": "Thông qua đàm phán hòa bình"
      },
      {
        "id": "q-D7-14-c",
        "text": "Dùng vũ lực của quốc gia"
      },
      {
        "id": "q-D7-14-d",
        "text": "Thông qua thương lượng"
      }
    ],
    "correctOptionId": "q-D7-14-b",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-15",
    "courseId": "nat-def-1",
    "question": "Nội dung quan trọng hàng đầu xây dựng và bảo vệ chủ quyền lãnh thổ quốc gia là gì?",
    "options": [
      {
        "id": "q-D7-15-a",
        "text": "Bảo vệ sự thống nhất của lãnh thổ"
      },
      {
        "id": "q-D7-15-b",
        "text": "Bảo vệ sự toàn vẹn của lãnh thổ"
      },
      {
        "id": "q-D7-15-c",
        "text": "Bảo vệ kinh tế, chính trị quốc gia"
      },
      {
        "id": "q-D7-15-d",
        "text": "Xây dựng, phát triển mọi mặt"
      }
    ],
    "correctOptionId": "q-D7-15-d",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-16",
    "courseId": "nat-def-1",
    "question": "Lực lượng nào làm nòng cốt trong xây dựng và bảo vệ chủ quyền biên giới quốc gia?",
    "options": [
      {
        "id": "q-D7-16-a",
        "text": "Lực lượng vũ trang"
      },
      {
        "id": "q-D7-16-b",
        "text": "Công an nhân dân"
      },
      {
        "id": "q-D7-16-c",
        "text": "Quân đội nhân dân"
      },
      {
        "id": "q-D7-16-d",
        "text": "Chính quyền địa phương"
      }
    ],
    "correctOptionId": "q-D7-16-a",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-17",
    "courseId": "nat-def-1",
    "question": "Biên giới đất liền của Việt Nam tiếp giáp với mấy quốc gia?",
    "options": [
      {
        "id": "q-D7-17-a",
        "text": "Tiếp giáp 2 quốc gia"
      },
      {
        "id": "q-D7-17-b",
        "text": "Tiếp giáp 4 quốc gia"
      },
      {
        "id": "q-D7-17-c",
        "text": "Tiếp giáp 3 quốc gia"
      },
      {
        "id": "q-D7-17-d",
        "text": "Tiếp giáp 5 quốc gia"
      }
    ],
    "correctOptionId": "q-D7-17-c",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-18",
    "courseId": "nat-def-1",
    "question": "Một trong những biện pháp xây dựng và bảo vệ biên giới quốc gia là gì?",
    "options": [
      {
        "id": "q-D7-18-a",
        "text": "Sử dụng tổng hợp các lực lượng và biện pháp của Nhà nước"
      },
      {
        "id": "q-D7-18-b",
        "text": "Sử dụng tổng hợp các lực lượng và biện pháp của Quân đội"
      },
      {
        "id": "q-D7-18-c",
        "text": "Sử dụng tổng hợp các lực lượng và biện pháp của Công an"
      },
      {
        "id": "q-D7-18-d",
        "text": "Sử dụng tổng hợp các lực lượng và biện pháp của LLVT"
      }
    ],
    "correctOptionId": "q-D7-18-a",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-19",
    "courseId": "nat-def-1",
    "question": "Xây dựng, bảo vệ chủ quyền lãnh thổ quốc gia hiện nay cần thực hiện mấy nội dung?",
    "options": [
      {
        "id": "q-D7-19-a",
        "text": "5 nội dung"
      },
      {
        "id": "q-D7-19-b",
        "text": "4 nội dung"
      },
      {
        "id": "q-D7-19-c",
        "text": "6 nội dung"
      },
      {
        "id": "q-D7-19-d",
        "text": "7 nội dung"
      }
    ],
    "correctOptionId": "q-D7-19-b",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D7-20",
    "courseId": "nat-def-1",
    "question": "Xây dựng, bảo vệ chủ quyền lãnh thổ, biên giới quốc gia có vị trí như thế nào trong tình hình hiện nay?",
    "options": [
      {
        "id": "q-D7-20-a",
        "text": "Là nội dung rất quan trọng"
      },
      {
        "id": "q-D7-20-b",
        "text": "Là nội dung chiến lược"
      },
      {
        "id": "q-D7-20-c",
        "text": "Là nội dung quan trọng"
      },
      {
        "id": "q-D7-20-d",
        "text": "Là nội dung cực kỳ quan trọng"
      }
    ],
    "correctOptionId": "q-D7-20-c",
    "topicId": "D7",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-1",
    "courseId": "nat-def-1",
    "question": "Luật Dân quân tự vệ năm 2019 có hiệu lực thi hành từ ngày, tháng, năm nào?",
    "options": [
      {
        "id": "q-D8-1-a",
        "text": "Ngày 01 tháng 01 năm 2020"
      },
      {
        "id": "q-D8-1-b",
        "text": "Ngày 01 tháng 3 năm 2020"
      },
      {
        "id": "q-D8-1-c",
        "text": "Ngày 01 tháng 7 năm 2020"
      }
    ],
    "correctOptionId": "q-D8-1-c",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-2",
    "courseId": "nat-def-1",
    "question": "Điều 5 của Luật Dân quân tự vệ năm 2019 xác định Dân quân tự vệ có mấy nhiệm vụ?",
    "options": [
      {
        "id": "q-D8-2-a",
        "text": "Có 03 nhiệm vụ."
      },
      {
        "id": "q-D8-2-b",
        "text": "Có 05 nhiệm vụ."
      },
      {
        "id": "q-D8-2-c",
        "text": "Có 07 nhiệm vụ."
      }
    ],
    "correctOptionId": "q-D8-2-c",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-3",
    "courseId": "nat-def-1",
    "question": "Nội dung nào sau đây là nhiệm vụ của Dân quân tự vệ?",
    "options": [
      {
        "id": "q-D8-3-a",
        "text": "Phòng, chống, khắc phục hậu quả thảm họa, sự cố, thiên tai, dịch bệnh, cháy, nổ tìm kiếm, cứu nạn, cứu hộ bảo vệ rừng, bảo vệ môi trường và nhiệm vụ phòng thủ dân sự khác theo quy định của pháp luật."
      },
      {
        "id": "q-D8-3-b",
        "text": "Tuyên truyền, vận động Nhân dân thực hiện đường lối, quan điểm của Đảng, chính sách, pháp luật của Nhà nước về quốc phòng, an ninh tham gia xây dựng địa phương, cơ sở vững mạnh toàn diện, thực hiện chính sách xã hội."
      },
      {
        "id": "q-D8-3-c",
        "text": "Thực hiện các nhiệm vụ khác theo quy định của pháp luật."
      },
      {
        "id": "q-D8-3-d",
        "text": "Cả ba nội dung trên."
      }
    ],
    "correctOptionId": "q-D8-3-d",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-4",
    "courseId": "nat-def-1",
    "question": "Nội dung nào sau đây là phương châm xây dựng lực lượng Dân quân tự vệ?",
    "options": [
      {
        "id": "q-D8-4-a",
        "text": "Vững mạnh."
      },
      {
        "id": "q-D8-4-b",
        "text": "Rộng khắp."
      },
      {
        "id": "q-D8-4-c",
        "text": "Coi trọng chất lượng là chính."
      },
      {
        "id": "q-D8-4-d",
        "text": "Cả 3 nội dung trên."
      }
    ],
    "correctOptionId": "q-D8-4-d",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-5",
    "courseId": "nat-def-1",
    "question": "Điều 6, Luật DQTV năm 2019 quy định lực lượng DQTV gồm những lực lượng nào?",
    "options": [
      {
        "id": "q-D8-5-a",
        "text": "DQTV tại chỗ; DQTV cơ động; Dân quân thường trực; DQTV biển; DQTV phòng không, pháo binh, trinh sát, thông tin, công binh, phòng hóa, y tế."
      },
      {
        "id": "q-D8-5-b",
        "text": "Lực lượng tự vệ cơ động, tự vệ thường trực, tự vệ biển."
      },
      {
        "id": "q-D8-5-c",
        "text": "Dân quân tự vệ phòng không, pháo binh, trinh sát, thông tin, công binh, phòng hóa, y tế."
      }
    ],
    "correctOptionId": "q-D8-5-a",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-6",
    "courseId": "nat-def-1",
    "question": "Điều 7, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định Quy mô tổ chức Dân quân tự vệ trong thời bình ở cấp thôn như thế nào?",
    "options": [
      {
        "id": "q-D8-6-a",
        "text": "Tổ chức 2 trung đội Dân quân tại chỗ"
      },
      {
        "id": "q-D8-6-b",
        "text": "Tổ chức từ 1 đến 3 tổ hoặc 1 đến 2 tiểu đội hoặc 1 trung đội Dân quân tại chỗ"
      },
      {
        "id": "q-D8-6-c",
        "text": "Tổ chức 3 trung đội Dân quân tại chỗ"
      }
    ],
    "correctOptionId": "q-D8-6-b",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-7",
    "courseId": "nat-def-1",
    "question": "Điều 7, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định Quy mô tổ chức Dân quân tự vệ cối 60 mm trong thời bình ở cấp xã như thế nào?",
    "options": [
      {
        "id": "q-D8-7-a",
        "text": "Tổ chức từ 1 đến 2 khẩu đội cối 60mm"
      },
      {
        "id": "q-D8-7-b",
        "text": "Tổ chức từ 2 đến 3khẩu đội cối 60mm"
      },
      {
        "id": "q-D8-7-c",
        "text": "Tổ chức từ 3 đến 4 khẩu đội cối 60mm"
      }
    ],
    "correctOptionId": "q-D8-7-a",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-8",
    "courseId": "nat-def-1",
    "question": "Đồng chí cho biết trong Điều 7, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định Quy mô tổ chức Dân quân trinh sát trong thời bình ở cấp xã như thế nào?",
    "options": [
      {
        "id": "q-D8-8-a",
        "text": "Tổ chức từ 1 đến 2 tổ hoặc tiểu đội Dân quân trinh sát"
      },
      {
        "id": "q-D8-8-b",
        "text": "Tổ chức từ 3 đến 5 tổ hoặc 2 tiểu đội Dân quân trinh sát."
      },
      {
        "id": "q-D8-8-c",
        "text": "Tổ chức từ 2 tiểu đội hoặc 3 tiểu đội Dân quân trinh sát"
      }
    ],
    "correctOptionId": "q-D8-8-a",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-9",
    "courseId": "nat-def-1",
    "question": "Đồng chí cho biết trong Điều 7, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định Quy mô tổ chức Dân quân thông tin trong thời bình ở cấp xã như thế nào?",
    "options": [
      {
        "id": "q-D8-9-a",
        "text": "Tổ chức từ 1 đến 2 tổ hoặc tiểu đội Dân quân thông tin"
      },
      {
        "id": "q-D8-9-b",
        "text": "Tổ chức từ 3 đến 5 tổ hoặc 2 tiểu đội Dân quân thông tin"
      },
      {
        "id": "q-D8-9-c",
        "text": "Tổ chức từ 2 tiểu đội hoặc 3 tiểu đội Dân quân thông tin"
      }
    ],
    "correctOptionId": "q-D8-9-a",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-10",
    "courseId": "nat-def-1",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế cấp tổ DQTV tại chỗ, DQTV cơ động, DQTV thường trực như thế nào?",
    "options": [
      {
        "id": "q-D8-10-a",
        "text": "1 đồng chí."
      },
      {
        "id": "q-D8-10-b",
        "text": "2 đồng chí."
      },
      {
        "id": "q-D8-10-c",
        "text": "3 đồng chí."
      }
    ],
    "correctOptionId": "q-D8-10-c",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-11",
    "courseId": "nat-def-1",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế cấp tiểu đội DQTV tại chỗ, DQTV cơ động, DQTV thường trực như thế nào?",
    "options": [
      {
        "id": "q-D8-11-a",
        "text": "7 đồng chí."
      },
      {
        "id": "q-D8-11-b",
        "text": "8 đồng chí."
      },
      {
        "id": "q-D8-11-c",
        "text": "9 đồng chí."
      }
    ],
    "correctOptionId": "q-D8-11-c",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-12",
    "courseId": "nat-def-1",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế cấp trung đội DQTV tại chỗ, DQTV cơ động, DQTV thường trực như thế nào?",
    "options": [
      {
        "id": "q-D8-12-a",
        "text": "26 đồng chí."
      },
      {
        "id": "q-D8-12-b",
        "text": "27 đồng chí."
      },
      {
        "id": "q-D8-12-c",
        "text": "28 đồng chí."
      }
    ],
    "correctOptionId": "q-D8-12-c",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-13",
    "courseId": "nat-def-1",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế cấp đại đội DQTV tại chỗ, DQTV cơ động, DQTV thường trực như thế nào?",
    "options": [
      {
        "id": "q-D8-13-a",
        "text": "86 đồng chí."
      },
      {
        "id": "q-D8-13-b",
        "text": "88 đồng chí."
      },
      {
        "id": "q-D8-13-c",
        "text": "90 đồng chí."
      }
    ],
    "correctOptionId": "q-D8-13-b",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-14",
    "courseId": "nat-def-1",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế khẩu đội DQTV súng máy phòng không 12,7 mm như thế nào?",
    "options": [
      {
        "id": "q-D8-14-a",
        "text": "6 đồng chí."
      },
      {
        "id": "q-D8-14-b",
        "text": "8 đồng chí."
      },
      {
        "id": "q-D8-14-c",
        "text": "10 đồng chí."
      }
    ],
    "correctOptionId": "q-D8-14-c",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-15",
    "courseId": "nat-def-1",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế trung đội DQTV súng máy phòng không 12,7 mm như thế nào?",
    "options": [
      {
        "id": "q-D8-15-a",
        "text": "27 đồng chí."
      },
      {
        "id": "q-D8-15-b",
        "text": "29 đồng chí."
      },
      {
        "id": "q-D8-15-c",
        "text": "31 đồng chí."
      }
    ],
    "correctOptionId": "q-D8-15-c",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-16",
    "courseId": "nat-def-1",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế khẩu đội Dân quân tự vệ ĐKZ như thế nào?",
    "options": [
      {
        "id": "q-D8-16-a",
        "text": "4 đồng chí."
      },
      {
        "id": "q-D8-16-b",
        "text": "5 đồng chí."
      },
      {
        "id": "q-D8-16-c",
        "text": "6 đồng chí."
      }
    ],
    "correctOptionId": "q-D8-16-c",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-17",
    "courseId": "nat-def-1",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế trung đội Dân quân tự vệ ĐKZ như thế nào?",
    "options": [
      {
        "id": "q-D8-17-a",
        "text": "17 đồng chí."
      },
      {
        "id": "q-D8-17-b",
        "text": "19 đồng chí."
      },
      {
        "id": "q-D8-17-c",
        "text": "21 đồng chí."
      }
    ],
    "correctOptionId": "q-D8-17-b",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-18",
    "courseId": "nat-def-1",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế khẩu đội Dân quân tự vệ cối 82 mm như thế nào?",
    "options": [
      {
        "id": "q-D8-18-a",
        "text": "4 đồng chí."
      },
      {
        "id": "q-D8-18-b",
        "text": "5 đồng chí."
      },
      {
        "id": "q-D8-18-c",
        "text": "6 đồng chí."
      }
    ],
    "correctOptionId": "q-D8-18-c",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-19",
    "courseId": "nat-def-1",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế trung đội Dân quân tự vệ cối 82 mm như thế nào?",
    "options": [
      {
        "id": "q-D8-19-a",
        "text": "11 đồng chí."
      },
      {
        "id": "q-D8-19-b",
        "text": "13 đồng chí."
      },
      {
        "id": "q-D8-19-c",
        "text": "15 đồng chí."
      }
    ],
    "correctOptionId": "q-D8-19-b",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D8-20",
    "courseId": "nat-def-1",
    "question": "Đồng chí cho biết trong Điều 12, Thông tư số 77/2020/TT-BQP ngày 23/6/2020 của Bộ trưởng Bộ Quốc phòng có quy định tổ chức biên chế khẩu đội Dân quân tự vệ cối 60 mm như thế nào?",
    "options": [
      {
        "id": "q-D8-20-a",
        "text": "2 đồng chí."
      },
      {
        "id": "q-D8-20-b",
        "text": "3 đồng chí."
      },
      {
        "id": "q-D8-20-c",
        "text": "4 đồng chí."
      }
    ],
    "correctOptionId": "q-D8-20-b",
    "topicId": "D8",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-1",
    "courseId": "nat-def-1",
    "question": "Có mấy loại hình tổ chức quần chúng ở cơ sở làm công tác an ninh trật tự?",
    "options": [
      {
        "id": "q-D9-1-a",
        "text": "A)\t2"
      },
      {
        "id": "q-D9-1-b",
        "text": "B)\t3"
      },
      {
        "id": "q-D9-1-c",
        "text": "C)\t4"
      }
    ],
    "correctOptionId": "q-D9-1-b",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-2",
    "courseId": "nat-def-1",
    "question": "Giáo dục, nâng cao cảnh giác cách mạng, phát huy truyền thống yêu nước của nhân dân tham gia phòng ngừa đấu tranh chống mọi âm mưu hoạt động của các thế lực thù địch trong và ngoài nước, bao gồm mấy nội dung?",
    "options": [
      {
        "id": "q-D9-2-a",
        "text": "A)\t4"
      },
      {
        "id": "q-D9-2-b",
        "text": "B)\t5"
      },
      {
        "id": "q-D9-2-c",
        "text": "C)\t6"
      }
    ],
    "correctOptionId": "q-D9-2-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-3",
    "courseId": "nat-def-1",
    "question": "Phương pháp nắm tình hình để xây dựng kế hoạch phát động phong trào toàn dân bảo vệ an ninh Tổ quốc là như thế nào?",
    "options": [
      {
        "id": "q-D9-3-a",
        "text": "A)\tĐiều tra một cách cụ thể, chính xác, toàn diện"
      },
      {
        "id": "q-D9-3-b",
        "text": "B)\tĐiều tra một cách chính xác, công khai, toàn diện"
      },
      {
        "id": "q-D9-3-c",
        "text": "C)\tTrực tiếp điều tra khảo sát mọi hoạt động của tổ chức Đảng, chính quyền"
      }
    ],
    "correctOptionId": "q-D9-3-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-4",
    "courseId": "nat-def-1",
    "question": "Cần căn cứ vào yếu tố nào để xây dựng kế hoạch phát động phong trào toàn dân bảo vệ an ninh Tổ quốc?",
    "options": [
      {
        "id": "q-D9-4-a",
        "text": "A)\tTình hình an ninh trật tự"
      },
      {
        "id": "q-D9-4-b",
        "text": "B)\tChỉ thị nghị quyết của cấp ủy Đảng"
      },
      {
        "id": "q-D9-4-c",
        "text": "C)\tHoạt động phong trào toàn dân bảo vệ an ninh Tổ quốc"
      }
    ],
    "correctOptionId": "q-D9-4-b",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-5",
    "courseId": "nat-def-1",
    "question": "Tuyên truyền, giáo dục thực hiện nhiệm vụ bảo vệ an ninh Tổ quốc, trước hết cần tuyên truyền, giáo dục nâng cao nhận thức cho đối tượng nào?",
    "options": [
      {
        "id": "q-D9-5-a",
        "text": "A)\tNhững người phạm tội"
      },
      {
        "id": "q-D9-5-b",
        "text": "B)\tĐội ngũ chức sắc tôn giáo"
      },
      {
        "id": "q-D9-5-c",
        "text": "C)\tQuần chúng nhân dân"
      }
    ],
    "correctOptionId": "q-D9-5-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-6",
    "courseId": "nat-def-1",
    "question": "Lực lượng nào là nòng cốt trong bảo vệ an ninh Tổ quốc?",
    "options": [
      {
        "id": "q-D9-6-a",
        "text": "A)\tQuân đội"
      },
      {
        "id": "q-D9-6-b",
        "text": "B)\tCông an"
      },
      {
        "id": "q-D9-6-c",
        "text": "C)\tDân quân tự vệ"
      }
    ],
    "correctOptionId": "q-D9-6-b",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-7",
    "courseId": "nat-def-1",
    "question": "Công cuộc đấu tranh phòng chống tội phạm, giữ gìn an ninh trật tự diễn ra như thế nào?",
    "options": [
      {
        "id": "q-D9-7-a",
        "text": "A)\tGay go và phức tạp, lâu dài"
      },
      {
        "id": "q-D9-7-b",
        "text": "B)\tGay go, quyết liệt, phức tạp và lâu dài"
      },
      {
        "id": "q-D9-7-c",
        "text": "C)\tKhó khăn và quyết liệt"
      }
    ],
    "correctOptionId": "q-D9-7-b",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-8",
    "courseId": "nat-def-1",
    "question": "Sinh viên tạm trú trong các khu vực dân cư, cần thực hiện tốt vấn đề gì đầu tiên để góp phần xây dựng phong trào bảo vệ an ninh Tổ quốc ở cơ sở có hiệu quả?",
    "options": [
      {
        "id": "q-D9-8-a",
        "text": "A)\tThực hiện đầy đủ các quy định về khai báo tạm trú"
      },
      {
        "id": "q-D9-8-b",
        "text": "B)\tThực hiện các qui định của địa phương"
      },
      {
        "id": "q-D9-8-c",
        "text": "C)\tTham gia các phong trào giữ gìn an ninh trật tự trên địa bàn"
      }
    ],
    "correctOptionId": "q-D9-8-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-9",
    "courseId": "nat-def-1",
    "question": "Hướng dẫn cho quần chúng nhân dân khi tham gia phòng chống tội phạm, bảo vệ an ninh trật tự cần tiến hành như thế nào?",
    "options": [
      {
        "id": "q-D9-9-a",
        "text": "A)\tBí mật tố giác, cung cấp tài liệu, tin tức về hoạt động của bọn tội phạm"
      },
      {
        "id": "q-D9-9-b",
        "text": "B)\tBí mật tố giác, cung cấp tài liệu, đấu tranh đối với bọn tội phạm"
      },
      {
        "id": "q-D9-9-c",
        "text": "C)\tTố giác, cung cấp thông tin và đấu tranh với bọn tội phạm có tổ chức"
      }
    ],
    "correctOptionId": "q-D9-9-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-10",
    "courseId": "nat-def-1",
    "question": "Đối tượng đấu tranh của phong trào toàn dân bảo vệ an ninh Tổ quốc là gì?",
    "options": [
      {
        "id": "q-D9-10-a",
        "text": "A)\tCác thế lực thù địch và các loại tội phạm"
      },
      {
        "id": "q-D9-10-b",
        "text": "B)\tChủ nghĩa đế quốc và các loại tội phạm"
      },
      {
        "id": "q-D9-10-c",
        "text": "C)\tChủ nghĩa đế quốc và các thế lực thù địch"
      }
    ],
    "correctOptionId": "q-D9-10-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-11",
    "courseId": "nat-def-1",
    "question": "Đâu là đặc điểm của phong trào toàn dân bảo vệ ANTQ?",
    "options": [
      {
        "id": "q-D9-11-a",
        "text": "A)\tNội dung, hình thức, phương pháp xây dựng phòng trào toàn dân BVAN Tổ quốc ở các địa bàn, lĩnh vực khác nhau có sự khác nhau"
      },
      {
        "id": "q-D9-11-b",
        "text": "B)\tQuần chúng nhân dân được tổ chức thành phong trào hoạt động cụ thể"
      },
      {
        "id": "q-D9-11-c",
        "text": "C)\tQuần chúng tự giác tham gia phong trào nhiều hơn, trực tiếp và tốt hơn"
      }
    ],
    "correctOptionId": "q-D9-11-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-12",
    "courseId": "nat-def-1",
    "question": "Tiến hành phong trào toàn dân bảo vệ an ninh Tổ quốc cần huy động sức mạnh của nhân dân nhằm mục đích gì?",
    "options": [
      {
        "id": "q-D9-12-a",
        "text": "A)\tPhòng ngừa, phát hiện, ngăn chặn đấu tranh với các loại tội phạm"
      },
      {
        "id": "q-D9-12-b",
        "text": "B)\tĐấu tranh, phát hiện, phòng ngừa, với các loại tội phạm"
      },
      {
        "id": "q-D9-12-c",
        "text": "C)\tPhòng ngừa, đấu tranh, phát hiện, đấu tranh với các loại tội phạm"
      }
    ],
    "correctOptionId": "q-D9-12-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-13",
    "courseId": "nat-def-1",
    "question": "Đối tượng của phong trào toàn dân bảo vệ an ninh Tổ quốc là gì?",
    "options": [
      {
        "id": "q-D9-13-a",
        "text": "A)\tBọn gián điệp, phản động và tội phạm"
      },
      {
        "id": "q-D9-13-b",
        "text": "B)\tBọn gián điệp, bọn phản động"
      },
      {
        "id": "q-D9-13-c",
        "text": "C)\tBọn phản động"
      }
    ],
    "correctOptionId": "q-D9-13-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-14",
    "courseId": "nat-def-1",
    "question": "Ngày hội toàn dân bảo vệ an ninh Tổ quốc là ngày nào?",
    "options": [
      {
        "id": "q-D9-14-a",
        "text": "A)\t22/12"
      },
      {
        "id": "q-D9-14-b",
        "text": "B)\t19/12"
      },
      {
        "id": "q-D9-14-c",
        "text": "C)\t19/8"
      }
    ],
    "correctOptionId": "q-D9-14-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-15",
    "courseId": "nat-def-1",
    "question": "Phong trào toàn dân bảo vệ an ninh Tổ quốc có vị trí như thế nào trong sự nghiệp bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội?",
    "options": [
      {
        "id": "q-D9-15-a",
        "text": "A)\tQuan trọng"
      },
      {
        "id": "q-D9-15-b",
        "text": "B)\tRất quan trọng"
      },
      {
        "id": "q-D9-15-c",
        "text": "C)\tChiến lược"
      }
    ],
    "correctOptionId": "q-D9-15-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-16",
    "courseId": "nat-def-1",
    "question": "Một trong những nội dung giáo dục, nâng cao cảnh giác cách mạng… phòng ngừa đấu tranh chống mọi âm mưu hoạt động của các thế lực thù địch trong và ngoài nước là gì?",
    "options": [
      {
        "id": "q-D9-16-a",
        "text": "A)\tBảo vệ an ninh kinh tế, an ninh xã hội, bảo vệ bí mật quốc gia"
      },
      {
        "id": "q-D9-16-b",
        "text": "B)\tBảo vệ an ninh chính trị trong và ngoài nước"
      },
      {
        "id": "q-D9-16-c",
        "text": "C)\tBảo vệ an ninh biên giới, bảo vệ an ninh hải đảo"
      }
    ],
    "correctOptionId": "q-D9-16-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-17",
    "courseId": "nat-def-1",
    "question": "Một trong những nội dung giáo dục, nâng cao cảnh giác cách mạng… phòng ngừa đấu tranh chống mọi âm mưu hoạt động của các thế lực thù địch trong và ngoài nước là gì?",
    "options": [
      {
        "id": "q-D9-17-a",
        "text": "A)\tChống chiến tranh tâm lý phá hoại tư tưởng của các thế lực thù địch"
      },
      {
        "id": "q-D9-17-b",
        "text": "B)\tChống chiến tranh văn hóa phá hoại tư tưởng của các thế lực thù địch"
      },
      {
        "id": "q-D9-17-c",
        "text": "C)\tChống chiến tranh thông tin phá hoại tư tưởng của các thế lực thù địch"
      }
    ],
    "correctOptionId": "q-D9-17-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-18",
    "courseId": "nat-def-1",
    "question": "Có mấy nội dung cơ bản trong vận động toàn dân tích cực tham gia chương trình quốc gia phòng chống tội phạm?",
    "options": [
      {
        "id": "q-D9-18-a",
        "text": "A)\t3 nội dung"
      },
      {
        "id": "q-D9-18-b",
        "text": "B)\t4 nội dung"
      },
      {
        "id": "q-D9-18-c",
        "text": "C)\t5 nội dung"
      }
    ],
    "correctOptionId": "q-D9-18-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-19",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung vận động toàn dân tích cực tham gia chương trình quốc gia phòng chống tội phạm?",
    "options": [
      {
        "id": "q-D9-19-a",
        "text": "A)\tVận động nhân dân tích cực đấu tranh chống các loại tội phạm, góp phần giữ vững ổn định ANTT tại địa bàn"
      },
      {
        "id": "q-D9-19-b",
        "text": "B)\tVận động nhân dân đấu tranh chống các loại tội phạm, góp phần giữ vững ổn định ANTT"
      },
      {
        "id": "q-D9-19-c",
        "text": "C)\tVận động nhân dân tích cực tham gia phát hiện, tố giác, đấu tranh chống các loại tội phạm, góp phần giữ vững ổn định ANTT tại địa bàn"
      }
    ],
    "correctOptionId": "q-D9-19-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-20",
    "courseId": "nat-def-1",
    "question": "Yếu tố thuận lợi của nước ta trong bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội hiện nay là gì?",
    "options": [
      {
        "id": "q-D9-20-a",
        "text": "A)\tĐiều kiện tự nhiên thuận lợi"
      },
      {
        "id": "q-D9-20-b",
        "text": "B)\tLực lượng vũ trang tuyệt đối trung thành với Đảng, Tổ quốc, nhân dân."
      },
      {
        "id": "q-D9-20-c",
        "text": "C)\tĐiều kiện tự nhiên thuận lợi; Lực lượng vũ trang tuyệt đối trung thành với Đảng, Tổ quốc, nhân dân; Nhân dân có truyền thống yêu nước, đoàn kết, tin tưởng Đảng và chế độ."
      }
    ],
    "correctOptionId": "q-D9-20-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-21",
    "courseId": "nat-def-1",
    "question": "Một trong những nội dung giáo dục, nâng cao cảnh giác cách mạng… phòng ngừa đấu tranh chống mọi âm mưu hoạt động của các thế lực thù địch trong và ngoài nước là gì?",
    "options": [
      {
        "id": "q-D9-21-a",
        "text": "A)\tGiữ vững ổn định chính trị, góp phần xây dựng hệ thống chính trị ở cơ sở trong sạch vững mạnh"
      },
      {
        "id": "q-D9-21-b",
        "text": "B)\tGiữ vững khối đoàn kết toàn dân, ổn định chính trị,góp phần xây dựng hệ thống chính trị ở cơ sở trong sạch vững mạnh"
      },
      {
        "id": "q-D9-21-c",
        "text": "C)\tGiữ vững khối đoàn kết toàn dân, ổn định chính trị, bảo vệ nội bộ, góp phần xây dựng hệ thống chính trị ở cơ sở trong sạch vững mạnh"
      }
    ],
    "correctOptionId": "q-D9-21-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-22",
    "courseId": "nat-def-1",
    "question": "Kế hoạch phát động phong trào toàn dân bảo vệ an ninh Tổ quốc ở cơ sở do ai duyệt?",
    "options": [
      {
        "id": "q-D9-22-a",
        "text": "A)\tBí thư đảng uỷ"
      },
      {
        "id": "q-D9-22-b",
        "text": "B)\tChủ tịch hội đồng nhân dân"
      },
      {
        "id": "q-D9-22-c",
        "text": "C)\tChủ tịch uỷ ban nhân dân"
      }
    ],
    "correctOptionId": "q-D9-22-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-23",
    "courseId": "nat-def-1",
    "question": "Phương pháp hướng dẫn nhân dân thực hiện nhiệm vụ bảo vệ an ninh trật tự được tiến hành thế nào?",
    "options": [
      {
        "id": "q-D9-23-a",
        "text": "A)\tTừ trên xuống dưới, đơn giản đến phức tạp"
      },
      {
        "id": "q-D9-23-b",
        "text": "B)\tTừ nội dung khó đến nội dung dễ"
      },
      {
        "id": "q-D9-23-c",
        "text": "C)\tTừ thấp đến cao, đơn giản đến phức tạp"
      }
    ],
    "correctOptionId": "q-D9-23-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-24",
    "courseId": "nat-def-1",
    "question": "Một trong những mục tiêu tuyên truyền giáo dục quần chúng nhân dân trong công tác xây dựng phong trào toàn dân bảo vệ an ninh tổ quốc là gì?",
    "options": [
      {
        "id": "q-D9-24-a",
        "text": "A)\tNâng cao nhận thức chính trị, tinh thần cảnh giác cách mạng"
      },
      {
        "id": "q-D9-24-b",
        "text": "B)\tNâng cao tinh thần sẵn sàng chiến đấu"
      },
      {
        "id": "q-D9-24-c",
        "text": "C)\tNâng cao khả năng chiến đấu và chiến đấu thắng lợi"
      }
    ],
    "correctOptionId": "q-D9-24-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-25",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung vận động toàn dân tích cực tham gia chương trình quốc gia phòng chống tội phạm?",
    "options": [
      {
        "id": "q-D9-25-a",
        "text": "A)\tHướng dẫn và vận động nhân dân bài trừ tệ nạn xã hội, văn hóa phẩm độc hại."
      },
      {
        "id": "q-D9-25-b",
        "text": "B)\tHướng dẫn và vận động nhân dân bài trừ, đấu tranh văn hóa phẩm độc hại, các tệ nạn xã hội xâm nhập vào trong nước."
      },
      {
        "id": "q-D9-25-c",
        "text": "C)\tHướng dẫn và vận động nhân dân bài trừ tệ nạn xã hội, bài trừ các hủ tục lạc hậu, đấu tranh bài trừ văn hóa phẩm độc hại."
      }
    ],
    "correctOptionId": "q-D9-25-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-26",
    "courseId": "nat-def-1",
    "question": "Một trong những nội dung tuyên truyền cho quần chúng nhân dân trong thực hiện phong trào toàn dân bảo vệ an ninh Tổ quốc là gì?",
    "options": [
      {
        "id": "q-D9-26-a",
        "text": "A)\tTuyên truyền, giáo dục về âm mưu, phương thức, thủ đoạn của các thế lực thù địch và tội phạm"
      },
      {
        "id": "q-D9-26-b",
        "text": "B)\tTuyên truyền, giáo dục về mục tiêu an ninh quốc gia từ đó nâng cao tinh thần cảnh giác cách mạng"
      },
      {
        "id": "q-D9-26-c",
        "text": "C)\tTuyên truyền, giáo dục về mục tiêu phòng chống tội phạm"
      }
    ],
    "correctOptionId": "q-D9-26-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-27",
    "courseId": "nat-def-1",
    "question": "Các tổ chức quần chúng làm nhiệm vụ bảo vệ an ninh, trật tự ở cơ sở do ai ra quyết định thành lập?",
    "options": [
      {
        "id": "q-D9-27-a",
        "text": "A)\tTrưởng, phó trưởng công an xã, phường, thị trấn"
      },
      {
        "id": "q-D9-27-b",
        "text": "B)\tChủ tịch, Phó chủ tịch ủy ban nhân dân"
      },
      {
        "id": "q-D9-27-c",
        "text": "C)\tBí thư, phó bí thư đảng ủy cơ sở"
      }
    ],
    "correctOptionId": "q-D9-27-b",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-28",
    "courseId": "nat-def-1",
    "question": "Đội dân phòng thực hiện nhiệm vụ nào sau đây?",
    "options": [
      {
        "id": "q-D9-28-a",
        "text": "A)\tTuần tra, canh gác bảo vệ an ninh trật tự"
      },
      {
        "id": "q-D9-28-b",
        "text": "B)\tPhòng cháy, chữa cháy bảo vệ các cơ quan đơn vị, có các phương án bảo vệ an toàn các nhà máy, xí nghiệp, cơ quan, đơn vị"
      },
      {
        "id": "q-D9-28-c",
        "text": "C)\tTuần tra, canh gác bảo vệ an ninh trật tự; phòng cháy, chữa cháy; thực hiện các hoạt động đột xuất về an ninh trật tự"
      }
    ],
    "correctOptionId": "q-D9-28-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-29",
    "courseId": "nat-def-1",
    "question": "Mục đích của phong trào toàn dân bảo vệ an ninh trật tự là gì?",
    "options": [
      {
        "id": "q-D9-29-a",
        "text": "A)\tPhát huy quyền làm chủ của nhân dân trong bảo vệ an ninh trật tự"
      },
      {
        "id": "q-D9-29-b",
        "text": "B)\tXây dựng phong trào cách mạng cho quần chúng nhân dân"
      },
      {
        "id": "q-D9-29-c",
        "text": "C)\tGóp phần xây dựng và bảo vệ Tổ quốc Việt Nam XHCN"
      }
    ],
    "correctOptionId": "q-D9-29-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-30",
    "courseId": "nat-def-1",
    "question": "Quần chúng nhân dân có vai trò như thế nào cho sự phát triển của xã hội?",
    "options": [
      {
        "id": "q-D9-30-a",
        "text": "A)\tNền tảng, gốc rễ, động lực"
      },
      {
        "id": "q-D9-30-b",
        "text": "B)\tĐộng lực, gốc rễ"
      },
      {
        "id": "q-D9-30-c",
        "text": "C)\tNền tảng, gốc rễ"
      }
    ],
    "correctOptionId": "q-D9-30-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-31",
    "courseId": "nat-def-1",
    "question": "Chọn từ thích hợp điền vào dấu “ba chấm” trong câu nói sau: “Trong bầu trời không có gì quí bằng…”?",
    "options": [
      {
        "id": "q-D9-31-a",
        "text": "A)\tNhân dân"
      },
      {
        "id": "q-D9-31-b",
        "text": "B)\tDân tộc"
      },
      {
        "id": "q-D9-31-c",
        "text": "C)\tQuần chúng"
      }
    ],
    "correctOptionId": "q-D9-31-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-32",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung cơ bản của công tác xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc ?",
    "options": [
      {
        "id": "q-D9-32-a",
        "text": "A)\tTham gia xây dựng tổ chức chính quyền, đoàn thể quần chúng tại cơ sở"
      },
      {
        "id": "q-D9-32-b",
        "text": "B)\tTham gia xây dựng tổ chức đoàn thể quần chúng tại cơ sở vững mạnh, góp phần cùng với toàn dân bảo vệ an ninh Tổ quốc"
      },
      {
        "id": "q-D9-32-c",
        "text": "C)\tTham gia xây dựng tổ chức Đảng, chính quyền, đoàn thể quần chúng tại cơ sở vững mạnh"
      }
    ],
    "correctOptionId": "q-D9-32-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-33",
    "courseId": "nat-def-1",
    "question": "Quần chúng nhân dân có vai trò như thế nào trong bảo vệ an ninh Tổ quốc?",
    "options": [
      {
        "id": "q-D9-33-a",
        "text": "A)\tPhát hiện, quản lý, giáo dục"
      },
      {
        "id": "q-D9-33-b",
        "text": "B)\tPhát hiện, quản lý, giáo dục, cải tạo"
      },
      {
        "id": "q-D9-33-c",
        "text": "C)\tGiáo dục, cải tạo, phát hiện, quản lý"
      }
    ],
    "correctOptionId": "q-D9-33-b",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-34",
    "courseId": "nat-def-1",
    "question": "Khi người dân có ý thức tự giác, có tinh thần làm chủ trong xây dựng cuộc sống mới lành mạnh sẽ như thế nào?",
    "options": [
      {
        "id": "q-D9-34-a",
        "text": "A)\tKhắc phục được sơ hở mà địch, tội phạm lợi dụng để xây dựng cuộc sống mới lành mạnh"
      },
      {
        "id": "q-D9-34-b",
        "text": "B)\tKhắc phục được thiếu sót mà địch, tội phạm lợi dụng"
      },
      {
        "id": "q-D9-34-c",
        "text": "C)\tKhắc phục dần những sơ hở, thiếu sót mà địch và bọn tội phạm có thể lợi dụng"
      }
    ],
    "correctOptionId": "q-D9-34-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-35",
    "courseId": "nat-def-1",
    "question": "Chọn từ thích hợp điền vào dấu “ba chấm” trong câu nói sau: “… giúp ta nhiều thì thành công nhiều, giúp ta ít thì thành công ít, giúp ta hoàn toàn thì thắng lợi hoàn toàn”?",
    "options": [
      {
        "id": "q-D9-35-a",
        "text": "A)\tCán bộ"
      },
      {
        "id": "q-D9-35-b",
        "text": "B)\tNhân dân"
      },
      {
        "id": "q-D9-35-c",
        "text": "C)\tCông an"
      }
    ],
    "correctOptionId": "q-D9-35-b",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-36",
    "courseId": "nat-def-1",
    "question": "Tại sao phải làm tốt công tác vận động quần chúng nhân dân trong bảo vệ an ninh Tổ quốc?",
    "options": [
      {
        "id": "q-D9-36-a",
        "text": "A)\tKinh tế xã hội phát triển"
      },
      {
        "id": "q-D9-36-b",
        "text": "B)\tKinh tế xã hội kém phát triển"
      },
      {
        "id": "q-D9-36-c",
        "text": "C)\tLực lượng công an có hạn"
      }
    ],
    "correctOptionId": "q-D9-36-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-37",
    "courseId": "nat-def-1",
    "question": "Phong trào toàn dân bảo vệ an ninh Tổ quốc là hoạt động tự giác có tổ chức của ai?",
    "options": [
      {
        "id": "q-D9-37-a",
        "text": "A)\tNhân dân"
      },
      {
        "id": "q-D9-37-b",
        "text": "B)\tQuân đội"
      },
      {
        "id": "q-D9-37-c",
        "text": "C)\tĐông đảo nhân dân tham gia"
      }
    ],
    "correctOptionId": "q-D9-37-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-38",
    "courseId": "nat-def-1",
    "question": "Đối tượng chính của phong trào toàn dân bảo vệ an ninh trật tự là gì?",
    "options": [
      {
        "id": "q-D9-38-a",
        "text": "A)\tBọn gián điệp"
      },
      {
        "id": "q-D9-38-b",
        "text": "B)\tBọn phản động"
      },
      {
        "id": "q-D9-38-c",
        "text": "C)\tCác loại tội phạm"
      }
    ],
    "correctOptionId": "q-D9-38-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-39",
    "courseId": "nat-def-1",
    "question": "Đâu là phương pháp xây dựng các tổ chức quần chúng nòng cốt?",
    "options": [
      {
        "id": "q-D9-39-a",
        "text": "A)\tXác định hình thức cần xây dựng"
      },
      {
        "id": "q-D9-39-b",
        "text": "B)\tXác định, nội dung cần tổ chức xây dựng"
      },
      {
        "id": "q-D9-39-c",
        "text": "C)\tXác định hình thức tổ chức quần chúng cần xây dựng"
      }
    ],
    "correctOptionId": "q-D9-39-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-40",
    "courseId": "nat-def-1",
    "question": "Có mấy nội dung cơ bản của công tác xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc?",
    "options": [
      {
        "id": "q-D9-40-a",
        "text": "A)\t3 nội dung"
      },
      {
        "id": "q-D9-40-b",
        "text": "B)\t4 nội dung"
      },
      {
        "id": "q-D9-40-c",
        "text": "C)\t5 nội dung"
      }
    ],
    "correctOptionId": "q-D9-40-b",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-41",
    "courseId": "nat-def-1",
    "question": "Từ trước đến nay Đảng ta luôn khẳng định: Cách mạng là sự nghiệp của ai?",
    "options": [
      {
        "id": "q-D9-41-a",
        "text": "A)\tQuần chúng"
      },
      {
        "id": "q-D9-41-b",
        "text": "B)\tQuân đội"
      },
      {
        "id": "q-D9-41-c",
        "text": "C)\tCông an"
      }
    ],
    "correctOptionId": "q-D9-41-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-42",
    "courseId": "nat-def-1",
    "question": "Quan điểm của Đảng ta về quần chúng nhân dân trong bảo vệ an ninh Tổ quốc là gì?",
    "options": [
      {
        "id": "q-D9-42-a",
        "text": "A)\tNền tảng của đất nước, gốc rễ của dân tộc, động lực cho sự phát triển của xã hội"
      },
      {
        "id": "q-D9-42-b",
        "text": "B)\tĐộng lực cho sự phát triển của xã hội"
      },
      {
        "id": "q-D9-42-c",
        "text": "C)\tLà lực lượng đông đảo, nền tảng của đất nuớc, gốc rễ của dân tộc, động lực chính để thúc đẩy sự phát triển của xã hội"
      }
    ],
    "correctOptionId": "q-D9-42-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-43",
    "courseId": "nat-def-1",
    "question": "Một trong những nội dung giáo dục, nâng cao cảnh giác cách mạng… phòng ngừa đấu tranh chống mọi âm mưu hoạt động của các thế lực thù địch trong và ngoài nước là gì?",
    "options": [
      {
        "id": "q-D9-43-a",
        "text": "A)\tChống địch lợi dụng dân tộc, tôn giáo, lợi dụng dân chủ, nhân quyền để gây mất ổn định chính trị"
      },
      {
        "id": "q-D9-43-b",
        "text": "B)\tChống chiến tranh văn hóa phá hoại tư tưởng của các thế lực thù địch, nhằm thực hiện tốt phòng trào toàn dân bảo vệ an ninh Tổ quốc"
      },
      {
        "id": "q-D9-43-c",
        "text": "C)\tChống chiến tranh thông tin phá hoại tư tưởng của các thế lực thù địch"
      }
    ],
    "correctOptionId": "q-D9-43-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-44",
    "courseId": "nat-def-1",
    "question": "Mục tiêu của phong trào toàn dân bảo vệ an ninh Tổ quốc là?",
    "options": [
      {
        "id": "q-D9-44-a",
        "text": "A)\tBảo vệ an ninh chính trị, trật tự an toàn xã hội, tài sản nhà nước, tính mạng và tài sản của nhân dân"
      },
      {
        "id": "q-D9-44-b",
        "text": "B)\tBảo vệ an ninh chính trị, nền kinh tế, văn hóa, tính mạng, tài sản của nhân dân trong các vùng chiến lược"
      },
      {
        "id": "q-D9-44-c",
        "text": "C)\tBảo vệ an ninh chính trị, quốc phòng an ninh, đối ngoại, đoàn kết dân tộc, tôn giáo"
      }
    ],
    "correctOptionId": "q-D9-44-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-45",
    "courseId": "nat-def-1",
    "question": "Phong trào toàn dàn bảo vệ ANTQ giữ vị trí như thế nào trong sự nghiệp cách mạng?",
    "options": [
      {
        "id": "q-D9-45-a",
        "text": "A)\tQuan trọng, không thể thiếu"
      },
      {
        "id": "q-D9-45-b",
        "text": "B)\tTiên phong, không thể thiểu"
      },
      {
        "id": "q-D9-45-c",
        "text": "C)\tTrọng tâm, trọng điểm"
      }
    ],
    "correctOptionId": "q-D9-45-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-46",
    "courseId": "nat-def-1",
    "question": "Phong trào toàn dân bảo vệ ANTQ và các phong trào cách mạng khác của Đảng ở địa phương, đơn vị có mối quan hệ như thế nào?",
    "options": [
      {
        "id": "q-D9-46-a",
        "text": "A)\tKhăng khít, tác động hổ trợ nhau"
      },
      {
        "id": "q-D9-46-b",
        "text": "B)\tKhăng khít, chặt chẽ"
      },
      {
        "id": "q-D9-46-c",
        "text": "C)\tMật thiết để xây dựng kinh tế phát triển"
      }
    ],
    "correctOptionId": "q-D9-46-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-47",
    "courseId": "nat-def-1",
    "question": "Đâu là phương pháp xây dựng các tổ chức quần chúng nòng cốt?",
    "options": [
      {
        "id": "q-D9-47-a",
        "text": "A)\tĐề xuất với địa phương ra quyết định thành lập tổ chức quần chúng BVAN trật tự"
      },
      {
        "id": "q-D9-47-b",
        "text": "B)\tĐề xuất với cấp ủy, chính quyền ra quyết định thành lập tổ chức quần chúng BVAN trật tự"
      },
      {
        "id": "q-D9-47-c",
        "text": "C)\tĐề xuất với Công an ra quyết định thành lập tổ chức quần chúng BVAN trật tự"
      }
    ],
    "correctOptionId": "q-D9-47-b",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-48",
    "courseId": "nat-def-1",
    "question": "Phong trào toàn dân bảo vệ ANTQ có vai trò quan trọng như thế nào tác động đến việc nâng cao ý thức tự giác của đại bộ phận quần chúng nhân dân?",
    "options": [
      {
        "id": "q-D9-48-a",
        "text": "A)\tLà động lực quan trọng"
      },
      {
        "id": "q-D9-48-b",
        "text": "B)\tSự hỗ trợ đắc lực tinh thần tự giác"
      },
      {
        "id": "q-D9-48-c",
        "text": "C)\tLà hoạt động quan trọng"
      }
    ],
    "correctOptionId": "q-D9-48-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-49",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là phương pháp xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc?",
    "options": [
      {
        "id": "q-D9-49-a",
        "text": "A)\tNắm tình hình và xây dựng kế hoạch phát động phong trào toàn dân BVAN Tổ quốc"
      },
      {
        "id": "q-D9-49-b",
        "text": "B)\tTuyên truyền, giáo dục và hướng dân quần chúng nhân dân thực hiện nhiệm vụ BVAN Tổ quốc"
      },
      {
        "id": "q-D9-49-c",
        "text": "C)\tXây dựng tổ chức Đảng, chính quyền, đoàn thể quần chúng tại cơ sở vững mạng"
      }
    ],
    "correctOptionId": "q-D9-49-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-50",
    "courseId": "nat-def-1",
    "question": "Đâu là phương pháp xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc?",
    "options": [
      {
        "id": "q-D9-50-a",
        "text": "A)\tPhát huy quyền làm chủ quần chúng nhân dân tham gia bảo vệ an ninh trật tự"
      },
      {
        "id": "q-D9-50-b",
        "text": "B)\tXây dựng kế hoạch phát động phong trào toàn dân bảo vệ an ninh Tổ quốc"
      },
      {
        "id": "q-D9-50-c",
        "text": "C)\tTập hợp lực lượng phòng ngửa, phát hiện đấu tranh trấn áp tội phạm"
      }
    ],
    "correctOptionId": "q-D9-50-b",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-51",
    "courseId": "nat-def-1",
    "question": "Phong trào bảo vệ ANTQ huy động sức mạnh của nhân dân nhằm mục đích gì?",
    "options": [
      {
        "id": "q-D9-51-a",
        "text": "A)\tPhòng ngừa, phát hiện, ngăn chặn, đấu tranh với tội phạm"
      },
      {
        "id": "q-D9-51-b",
        "text": "B)\tTập hợp lực lượng quần chúng tham gia bảo vệ ANTQ"
      },
      {
        "id": "q-D9-51-c",
        "text": "C)\tTạo điêu kiện đê quân chúng nhân dân thực hiện quyền làm chủ"
      }
    ],
    "correctOptionId": "q-D9-51-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-52",
    "courseId": "nat-def-1",
    "question": "Có mấy đặc điểm của phong trào toàn dân bảo vệ ANTQ là gì?",
    "options": [
      {
        "id": "q-D9-52-a",
        "text": "A)\t1"
      },
      {
        "id": "q-D9-52-b",
        "text": "B)\t2"
      },
      {
        "id": "q-D9-52-c",
        "text": "C)\t3"
      }
    ],
    "correctOptionId": "q-D9-52-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-53",
    "courseId": "nat-def-1",
    "question": "Đâu là đặc điểm của phong trào toàn dân bảo vệ ANTQ?",
    "options": [
      {
        "id": "q-D9-53-a",
        "text": "A)\tĐối tượng tham gia phong trào toàn dân BVAN Tổ quốc đa dạng, liên quan đến mọi người, mọi tầng lớp của xã hội"
      },
      {
        "id": "q-D9-53-b",
        "text": "B)\tSức mạnh và khả năng sáng tạo của quần chúng nhân dân là rất to lớn trong phong trào toàn dân BVAN Tổ quốc"
      },
      {
        "id": "q-D9-53-c",
        "text": "C)\tQuần chúng nhân dân được tổ chức thành phong trào hoạt động cụ thể"
      }
    ],
    "correctOptionId": "q-D9-53-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-54",
    "courseId": "nat-def-1",
    "question": "Phong trào toàn dân bảo vệ ANTQ mang tính chất gì?",
    "options": [
      {
        "id": "q-D9-54-a",
        "text": "A)\tTính xã hội sâu sắc"
      },
      {
        "id": "q-D9-54-b",
        "text": "B)\tTính chính trị đa Đảng"
      },
      {
        "id": "q-D9-54-c",
        "text": "C)\tTính kinh tế to lớn"
      }
    ],
    "correctOptionId": "q-D9-54-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-55",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là đặc điểm của phong trào toàn dân bảo vệ an ninh Tổ quốc?",
    "options": [
      {
        "id": "q-D9-55-a",
        "text": "A)\tĐối tượng tham gia phong trào toàn dân bảo vệ an ninh Tổ quốc đa dạng, liên quan đến mọi người, mọi tầng lớp của xã hội"
      },
      {
        "id": "q-D9-55-b",
        "text": "B)\tNội dung, hình thức, phương pháp xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc ở các địa bàn, lĩnh vực khác nhau có sự khác nhau"
      },
      {
        "id": "q-D9-55-c",
        "text": "C)\tXây dựng và mở rộng liên kết phối hợp chặt chẽ với các ngành, các đoàn thể quần chúng, các tổ chức chính trị xã hội trong các phong trào của địa phương"
      }
    ],
    "correctOptionId": "q-D9-55-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-56",
    "courseId": "nat-def-1",
    "question": "Đâu không phải loại hình tổ chức quần chúng ở cơ sở làm công tác an ninh trật tự ?",
    "options": [
      {
        "id": "q-D9-56-a",
        "text": "A)\tLoại tổ chức quần chúng có chức năng tư vấn"
      },
      {
        "id": "q-D9-56-b",
        "text": "B)\tLoại có chức năng quản lý, điều hành"
      },
      {
        "id": "q-D9-56-c",
        "text": "C)\tLoại có chức năng tham mưu"
      }
    ],
    "correctOptionId": "q-D9-56-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-57",
    "courseId": "nat-def-1",
    "question": "Bốn nội dung cơ bản của công tác xây dựng phong trào toàn dân bảo vệ Tổ quốc có mối quan hệ như thế nào?",
    "options": [
      {
        "id": "q-D9-57-a",
        "text": "A)\tMối quan hệ qua lại với nhau"
      },
      {
        "id": "q-D9-57-b",
        "text": "B)\tMối quan tác động với nhau"
      },
      {
        "id": "q-D9-57-c",
        "text": "C)\tMối quan hệ chặt chẽ với nhau"
      }
    ],
    "correctOptionId": "q-D9-57-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-58",
    "courseId": "nat-def-1",
    "question": "Có mấy nội dung Tuyên truyền, giáo dục và hướng dẫn quần chúng nhân dân thực hiện nhiệm vụ bảo vệ an ninh - trật tự?",
    "options": [
      {
        "id": "q-D9-58-a",
        "text": "A)\t5 nội dung"
      },
      {
        "id": "q-D9-58-b",
        "text": "B)\t6 nội dung"
      },
      {
        "id": "q-D9-58-c",
        "text": "C)\t7 nội dung"
      }
    ],
    "correctOptionId": "q-D9-58-b",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-59",
    "courseId": "nat-def-1",
    "question": "Có mấy nội dung phương pháp hướng dẫn nhân dân thực hiện nhiệm vụ bảo vệ an ninh trật - trật tự?",
    "options": [
      {
        "id": "q-D9-59-a",
        "text": "A)\t5"
      },
      {
        "id": "q-D9-59-b",
        "text": "B)\t6"
      },
      {
        "id": "q-D9-59-c",
        "text": "C)\t7"
      }
    ],
    "correctOptionId": "q-D9-59-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-60",
    "courseId": "nat-def-1",
    "question": "Có mấy nội dung phương pháp nắm tình hình trong xây dựng kế hoạch phát động phong trào toàn dân BVAN Tổ quốc?",
    "options": [
      {
        "id": "q-D9-60-a",
        "text": "A)\t3"
      },
      {
        "id": "q-D9-60-b",
        "text": "B)\t4"
      },
      {
        "id": "q-D9-60-c",
        "text": "C)\t6"
      }
    ],
    "correctOptionId": "q-D9-60-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-61",
    "courseId": "nat-def-1",
    "question": "Đâu là phương pháp nắm tình hình xây dựng kế hoạch phong trào toàn dân bảo vệ ANTQ?",
    "options": [
      {
        "id": "q-D9-61-a",
        "text": "A)\tNghiên cứu, khai thác tài liệu sẵn có."
      },
      {
        "id": "q-D9-61-b",
        "text": "B)\tNắm tình hình tội phạm"
      },
      {
        "id": "q-D9-61-c",
        "text": "C)\tNghiên cứu nắm tình hình an ninh trật tự"
      }
    ],
    "correctOptionId": "q-D9-61-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-62",
    "courseId": "nat-def-1",
    "question": "Đâu là loại hình tổ chức quần chúng ở cơ sở làm công tác an ninh trật tự?",
    "options": [
      {
        "id": "q-D9-62-a",
        "text": "A)\tĐội dân phòng"
      },
      {
        "id": "q-D9-62-b",
        "text": "B)\tTổ an ninh nhân dân, an ninh công nhân"
      },
      {
        "id": "q-D9-62-c",
        "text": "C)\tLoại tổ chức quần chúng có chức năng tư vấn"
      }
    ],
    "correctOptionId": "q-D9-62-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-63",
    "courseId": "nat-def-1",
    "question": "Đâu là loại hình tổ chức quần chúng ở cơ sở làm công tác an ninh trật tự?",
    "options": [
      {
        "id": "q-D9-63-a",
        "text": "A)\tLoại hình có chức năng lãnh đạo"
      },
      {
        "id": "q-D9-63-b",
        "text": "B)\tLoại hình có chức năng quản lý"
      },
      {
        "id": "q-D9-63-c",
        "text": "C)\tLoại hình có chức năng thực hành"
      }
    ],
    "correctOptionId": "q-D9-63-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-64",
    "courseId": "nat-def-1",
    "question": "Phong trào toàn dân bảo vệ ANTQ là hình thức hoạt động tự giác có tổ chức của lực lượng nào?",
    "options": [
      {
        "id": "q-D9-64-a",
        "text": "A)\tCông nhân"
      },
      {
        "id": "q-D9-64-b",
        "text": "B)\tDân quân tự vệ, dân phòng"
      },
      {
        "id": "q-D9-64-c",
        "text": "C)\tQuần chúng nhân dân"
      }
    ],
    "correctOptionId": "q-D9-64-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-65",
    "courseId": "nat-def-1",
    "question": "Thông qua phòng trào toàn dân BVAN Tổ quốc để thường xuyên góp ý kiến xây dựng cho Tổ chức nào?",
    "options": [
      {
        "id": "q-D9-65-a",
        "text": "A)\tTổ chức Đảng, chính quyền cơ sở, lực lượng Quân đội"
      },
      {
        "id": "q-D9-65-b",
        "text": "B)\tTổ chức Đảng, chính quyền cơ sở, lực lượng dân quân"
      },
      {
        "id": "q-D9-65-c",
        "text": "C)\tTổ chức Đảng, chính quyền cơ sở, lực lượng Công an"
      }
    ],
    "correctOptionId": "q-D9-65-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-66",
    "courseId": "nat-def-1",
    "question": "Mọi hoạt động xây dựng phong trào toàn dân bảo vệ ANTQ xuất phát từ đâu?",
    "options": [
      {
        "id": "q-D9-66-a",
        "text": "A)\tLợi ích của doanh nghiệp"
      },
      {
        "id": "q-D9-66-b",
        "text": "B)\tLợi ích của công nhân"
      },
      {
        "id": "q-D9-66-c",
        "text": "C)\tLợi ích của quần chúng nhân dân"
      }
    ],
    "correctOptionId": "q-D9-66-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-67",
    "courseId": "nat-def-1",
    "question": "Thông qua phòng trào toàn dân BVAN Tổ quốc để rèn luyện thử thách xây dựng đội ngũ nào?",
    "options": [
      {
        "id": "q-D9-67-a",
        "text": "A)\tĐội ngũ cán bộ viên chức nhà nước ở cơ sở"
      },
      {
        "id": "q-D9-67-b",
        "text": "B)\tĐội ngũ cán bộ công an xã"
      },
      {
        "id": "q-D9-67-c",
        "text": "C)\tĐội ngũ cán bộ chính quyền"
      }
    ],
    "correctOptionId": "q-D9-67-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-68",
    "courseId": "nat-def-1",
    "question": "Một trong những nội dung hướng dẫn nhân dân thực hiện nhiệm vụ bảo vệ an ninh - trật tự?",
    "options": [
      {
        "id": "q-D9-68-a",
        "text": "A)\tPhòng ngừa, đấu tranh phát hiện và giúp đỡ cơ quan chức năng"
      },
      {
        "id": "q-D9-68-b",
        "text": "B)\tPhòng ngừa, tích cực giúp đỡ cơ quan chức năng trong đấu giải quyết các tranh mâu thuẫn trong nội bộ nhân dân"
      },
      {
        "id": "q-D9-68-c",
        "text": "C)\tPhòng ngừa tội phạm tham gia hòa giải các mâu thuẫn trong nội bộ nhân dân"
      }
    ],
    "correctOptionId": "q-D9-68-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-69",
    "courseId": "nat-def-1",
    "question": "Trách nhiệm của sinh viên trước hết phải làm gì để góp phần xây dựng phong trào toàn dân BVAN Tổ quốc?",
    "options": [
      {
        "id": "q-D9-69-a",
        "text": "A)\tMỗi sinh viên phải có nhận thức đúng đắn đầy đủ về trách nhiệm của công dân đối với công cuộc BVAN trật tự của Tổ Quốc"
      },
      {
        "id": "q-D9-69-b",
        "text": "B)\tMỗi sinh viên tích cực học tập, nâng cao trách nhiệm của công dân đối với công cuộc BVAN trật tự của Tổ Quốc"
      },
      {
        "id": "q-D9-69-c",
        "text": "C)\tMỗi sinh viên phải chủ động tham gia BVAN trật tự của Tổ Quốc"
      }
    ],
    "correctOptionId": "q-D9-69-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-70",
    "courseId": "nat-def-1",
    "question": "Đối với sinh viên lưu trú trong ký túc xá cần thực hiện tốt nội dùng gì sau đây ?",
    "options": [
      {
        "id": "q-D9-70-a",
        "text": "A)\tThực hiện đầy đủ các quy định về khai báo tạm trú"
      },
      {
        "id": "q-D9-70-b",
        "text": "B)\tChấp hành tốt quy định của địa phương, phát hiện đấu tranh các tệ nạn xã hội, các biểu hiện bất lương, mất đoàn kết trong Nhà trường"
      },
      {
        "id": "q-D9-70-c",
        "text": "C)\tGiữ gìn và bảo vệ tài sản của nhà trường, không được sử dụng một các bừa bãi, làm hư hỏng mất mát tài sản và trang thiết bị trong ký túc xá"
      }
    ],
    "correctOptionId": "q-D9-70-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-71",
    "courseId": "nat-def-1",
    "question": "Đối với sinh viên lưu trú trong ký túc xá cần thực hiện tốt nội dùng gì sau đây?",
    "options": [
      {
        "id": "q-D9-71-a",
        "text": "A)\tChấp hành tốt nội quy của kí túc xá, thực hiện đầy đủ những cam kết được ghi trong hợp đồng với Ban quản lí kí túc xá"
      },
      {
        "id": "q-D9-71-b",
        "text": "B)\tChấp hành tốt quy định của địa phương, quy định của nhà trường và nội quy trong học tập công tác, báo cáo kịp thời với nhà trường các vụ việc xảy ra"
      },
      {
        "id": "q-D9-71-c",
        "text": "C)\tTích cực và gương mẫu chấp hành pháp luật của Nhà nước"
      }
    ],
    "correctOptionId": "q-D9-71-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-72",
    "courseId": "nat-def-1",
    "question": "Trách nhiệm của sinh viên phải làm gì để góp phần xây dựng phong trào toàn dân BVAN Tổ quốc?",
    "options": [
      {
        "id": "q-D9-72-a",
        "text": "A)\tMỗi sinh viên chấp hành các quy định về đảm bảo an ninh trật tự của nhà trường và của địa phương nơi cư trú"
      },
      {
        "id": "q-D9-72-b",
        "text": "B)\tMỗi sinh viên chấp hành các quy định của nhà trường và của địa phương nơi cư trú"
      },
      {
        "id": "q-D9-72-c",
        "text": "C)\tMỗi sinh viên tự giác chấp hành các quy định về đảm bảo an ninh trật tự của nhà trường và của địa phương nơi cư trú"
      }
    ],
    "correctOptionId": "q-D9-72-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-73",
    "courseId": "nat-def-1",
    "question": "Trách nhiệm của sinh viên phải làm gì để góp phần xây dựng phong trào toàn dân BVAN Tổ quốc?",
    "options": [
      {
        "id": "q-D9-73-a",
        "text": "A)\tTích cực tham gia vào các hoạt động phong trào của địa phương"
      },
      {
        "id": "q-D9-73-b",
        "text": "B)\tTích cực tham gia vào các phong trào bảo vệ an ninh trật tự của nhà trường"
      },
      {
        "id": "q-D9-73-c",
        "text": "C)\tTích cực tham gia vào các phong trào bảo vệ an ninh trật tự của địa phương"
      }
    ],
    "correctOptionId": "q-D9-73-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-74",
    "courseId": "nat-def-1",
    "question": "Đâu là phương pháp xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc?",
    "options": [
      {
        "id": "q-D9-74-a",
        "text": "A)\tXây dựng cơ sở vững mạnh để tổ chức vận động quần chúng bảo vệ an ninh Tổ quốc"
      },
      {
        "id": "q-D9-74-b",
        "text": "B)\tXây dựng, vận động quần chúng bảo vệ an ninh Tổ quốc"
      },
      {
        "id": "q-D9-74-c",
        "text": "C)\tXây dựng điển hình tiên tiến làm cơ sở để tổ chức vận động quần chúng bảo vệ an ninh Tổ quốc"
      }
    ],
    "correctOptionId": "q-D9-74-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-75",
    "courseId": "nat-def-1",
    "question": "Sinh viên phải làm gì để thực hiện tốt phong trào toàn dân bảo vệ an ninh Tổ quốc?",
    "options": [
      {
        "id": "q-D9-75-a",
        "text": "A)\tKịp thời trấn áp kẻ xấu khi bị kích động, lôi kéo vào việc xấu"
      },
      {
        "id": "q-D9-75-b",
        "text": "B)\tChủ động đề phòng không để bị kẻ xấu kích động, lôi kéo vào việc xấu"
      },
      {
        "id": "q-D9-75-c",
        "text": "C)\tChủ động truy bắt khi bị kẻ xấu kích động, lôi kéo vào việc xấu"
      }
    ],
    "correctOptionId": "q-D9-75-b",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-76",
    "courseId": "nat-def-1",
    "question": "Quần chúng nhân dân có khả năng như thế nào để thu hẹp dần đối tượng phạm tội?",
    "options": [
      {
        "id": "q-D9-76-a",
        "text": "A)\tCó khả năng giáo dục, bồi dưỡng, giúp đỡ các loại tội phạm tiến bộ"
      },
      {
        "id": "q-D9-76-b",
        "text": "B)\tCó khả năng tố giác các loại tội phạm nguy hiểm cho xã hộ"
      },
      {
        "id": "q-D9-76-c",
        "text": "C)\tCó khả năng phát hiện, quản lí, giáo dục, cải tạo các loại tội phạm"
      }
    ],
    "correctOptionId": "q-D9-76-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-77",
    "courseId": "nat-def-1",
    "question": "Câu nói “Nhân dân giúp ta nhiều thì thành công nhiều, giúp ta ít thì thành công ít, giúp ta hoàn toàn thì thắng lợi hoàn toàn” là của ai?",
    "options": [
      {
        "id": "q-D9-77-a",
        "text": "A)\tCủa Tổng bí thư Nguyễn Phú Trọng"
      },
      {
        "id": "q-D9-77-b",
        "text": "B)\tChủ tịch Hồ Chí Minh"
      },
      {
        "id": "q-D9-77-c",
        "text": "C)\tĐảng ta và Chủ tịch Hồ Chí Minh"
      }
    ],
    "correctOptionId": "q-D9-77-b",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-78",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung cơ bản của công tác xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc?",
    "options": [
      {
        "id": "q-D9-78-a",
        "text": "A)\tVận động nhân dân tích cực tham gia phát hiện, tố giác, đấu tranh"
      },
      {
        "id": "q-D9-78-b",
        "text": "B)\tVận động nhân dân than gia quản lí, giáo dục, cảm hóa các phần tử cơ hội, bất mãn chống phá"
      },
      {
        "id": "q-D9-78-c",
        "text": "C)\tVận động toàn dân tích cực tham gia chương trình quốc gia phòng chống tội phạm"
      }
    ],
    "correctOptionId": "q-D9-78-c",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D9-79",
    "courseId": "nat-def-1",
    "question": "Trong việc tham gia xây dựng phong trào bảo vệ an ninh Tổ quốc sinh viên có mấy trách nhiệm?",
    "options": [
      {
        "id": "q-D9-79-a",
        "text": "A)\t4"
      },
      {
        "id": "q-D9-79-b",
        "text": "B)\t5"
      },
      {
        "id": "q-D9-79-c",
        "text": "C)\t6"
      }
    ],
    "correctOptionId": "q-D9-79-a",
    "topicId": "D9",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-1",
    "courseId": "nat-def-1",
    "question": "Nhiệm vụ quan trọng hàng đầu của chiến lược bảo vệ tổ quốc trong tình hình mới là gì?",
    "options": [
      {
        "id": "q-D10-1-a",
        "text": "A)\tGiữ vững ổn định trật tự xã hội"
      },
      {
        "id": "q-D10-1-b",
        "text": "B)\tGiữ vững an ninh chính trị"
      },
      {
        "id": "q-D10-1-c",
        "text": "C)\tGiữ vững sự an toàn xã hội"
      }
    ],
    "correctOptionId": "q-D10-1-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-2",
    "courseId": "nat-def-1",
    "question": "Bảo vệ an ninh quốc gia (ANQG) bao gồm những hoạt động chủ yếu nào?",
    "options": [
      {
        "id": "q-D10-2-a",
        "text": "A)\tPhòng ngừa, trinh sát, phát hiện, đấu tranh làm thất bại các hoạt động xâm hại ANQG"
      },
      {
        "id": "q-D10-2-b",
        "text": "B)\tTrinh sát, phát hiện, đấu tranh làm thất bại các hoạt động xâm hại ANQG"
      },
      {
        "id": "q-D10-2-c",
        "text": "C)\tPhòng ngừa, phát hiện, ngăn chặn, đấu tranh làm thất bại các hoạt động xâm hại ANQG"
      }
    ],
    "correctOptionId": "q-D10-2-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-3",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung cơ bản, quan trọng nhất trong công tác giữ gìn trật tự an toàn xã hội?",
    "options": [
      {
        "id": "q-D10-3-a",
        "text": "A)\tĐấu tranh phòng, chống các tệ nạn xã hội"
      },
      {
        "id": "q-D10-3-b",
        "text": "B)\tĐấu tranh phòng, chống tội phạm"
      },
      {
        "id": "q-D10-3-c",
        "text": "C)\tPhòng ngừa thiên tai"
      }
    ],
    "correctOptionId": "q-D10-3-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-4",
    "courseId": "nat-def-1",
    "question": "Có mấy nguyên tắc cần tuân thủ khi thực hiện nhiệm vụ bảo vệ an ninh quốc gia?",
    "options": [
      {
        "id": "q-D10-4-a",
        "text": "A)\t3 nguyên tắc"
      },
      {
        "id": "q-D10-4-b",
        "text": "B)\t4 nguyên tắc"
      },
      {
        "id": "q-D10-4-c",
        "text": "C)\t5 nguyên tắc"
      }
    ],
    "correctOptionId": "q-D10-4-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-5",
    "courseId": "nat-def-1",
    "question": "Nội dung bảo vệ an ninh quốc gia là gì?",
    "options": [
      {
        "id": "q-D10-5-a",
        "text": "A)\tBảo vệ an ninh xã hội"
      },
      {
        "id": "q-D10-5-b",
        "text": "B)\tBảo vệ an ninh môi trường"
      },
      {
        "id": "q-D10-5-c",
        "text": "C)\tBảo vệ an ninh chính trị nội bộ"
      }
    ],
    "correctOptionId": "q-D10-5-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-6",
    "courseId": "nat-def-1",
    "question": "Có mấy thuận lợi trong công tác bảo vệ an ninh quốc gia, giữ gìn trật tự, an toàn xã hội ở Việt Nam trong những năm tới?",
    "options": [
      {
        "id": "q-D10-6-a",
        "text": "A)\t4"
      },
      {
        "id": "q-D10-6-b",
        "text": "B)\t5"
      },
      {
        "id": "q-D10-6-c",
        "text": "C)\t6"
      }
    ],
    "correctOptionId": "q-D10-6-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-7",
    "courseId": "nat-def-1",
    "question": "Khi phát hiện người, hoặc hiện tượng nghi vấn xâm phạm an ninh quốc gia, trật tự xã hội thì phải tố giác với tổ chức nào?",
    "options": [
      {
        "id": "q-D10-7-a",
        "text": "A)\tQuân đội, công an"
      },
      {
        "id": "q-D10-7-b",
        "text": "B)\tChính quyền, quân đội"
      },
      {
        "id": "q-D10-7-c",
        "text": "C)\tChính quyền, công an"
      }
    ],
    "correctOptionId": "q-D10-7-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-8",
    "courseId": "nat-def-1",
    "question": "Tại sao bảo vệ an ninh quốc gia phải kết hợp chặt chẽ với giữ gìn trật tự an toàn xã hội?",
    "options": [
      {
        "id": "q-D10-8-a",
        "text": "A)\tHai yếu tố có quan hệ hữu cơ, cấu thành xã hội"
      },
      {
        "id": "q-D10-8-b",
        "text": "B)\tHai yếu tố có quan hệ biện chứng, cấu thành trật tự xã hội"
      },
      {
        "id": "q-D10-8-c",
        "text": "C)\tHai yếu tố đó cấu thành trật tự xã hội"
      }
    ],
    "correctOptionId": "q-D10-8-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-9",
    "courseId": "nat-def-1",
    "question": "Tiến hành công tác bảo vệ trật tự, an toàn xã hội nhằm làm gì?",
    "options": [
      {
        "id": "q-D10-9-a",
        "text": "A)\tXây dựng đất nước độc lập"
      },
      {
        "id": "q-D10-9-b",
        "text": "B)\tXây dựng đất nước thống nhất"
      },
      {
        "id": "q-D10-9-c",
        "text": "C)\tXây dựng xã hội phát triển"
      }
    ],
    "correctOptionId": "q-D10-9-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-10",
    "courseId": "nat-def-1",
    "question": "Đối tượng xâm phạm an ninh quốc gia là?",
    "options": [
      {
        "id": "q-D10-10-a",
        "text": "A)\tTội phạm kinh tế"
      },
      {
        "id": "q-D10-10-b",
        "text": "B)\tLực lượng gián điệp và phản động"
      },
      {
        "id": "q-D10-10-c",
        "text": "C)\tTội phạm lừa đảo chiếm đoạt tài sản"
      }
    ],
    "correctOptionId": "q-D10-10-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-11",
    "courseId": "nat-def-1",
    "question": "Có mấy loại đối tượng xâm phạm trật tự, an toàn xã hội hiện nay?",
    "options": [
      {
        "id": "q-D10-11-a",
        "text": "A)\tCó 5 đối tượng"
      },
      {
        "id": "q-D10-11-b",
        "text": "B)\tCó 4 đối tượng"
      },
      {
        "id": "q-D10-11-c",
        "text": "C)\tCó 3 đối tượng"
      }
    ],
    "correctOptionId": "q-D10-11-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-12",
    "courseId": "nat-def-1",
    "question": "Nhiệm vụ quan trọng hàng đầu trong bảo vệ an ninh quốc gia là gì?",
    "options": [
      {
        "id": "q-D10-12-a",
        "text": "A)\tBảo vệ chế độ chính trị, Nhà nước, độc lập, chủ quyền, thống nhất toàn vẹn lãnh thổ."
      },
      {
        "id": "q-D10-12-b",
        "text": "B)\tBảo vệ an ninh về tư tưởng văn hóa, quyền và lợi ích hợp pháp của công dân"
      },
      {
        "id": "q-D10-12-c",
        "text": "C)\tBảo vệ bí mật nhà nước và các mục tiêu quan trọng về an ninh quốc gia"
      }
    ],
    "correctOptionId": "q-D10-12-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-13",
    "courseId": "nat-def-1",
    "question": "Nội dung không phải là bảo vệ an ninh trong lĩnh vực văn hóa tư tưởng?",
    "options": [
      {
        "id": "q-D10-13-a",
        "text": "A)\tBảo vệ những giá trị đạo đức truyền thống"
      },
      {
        "id": "q-D10-13-b",
        "text": "B)\tBảo vệ thông tin trên không gian mạng"
      },
      {
        "id": "q-D10-13-c",
        "text": "C)\tBảo vệ chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh trong đời sống tinh thần của xã hội"
      }
    ],
    "correctOptionId": "q-D10-13-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-14",
    "courseId": "nat-def-1",
    "question": "Mục tiêu của bảo vệ an ninh trong lĩnh vực kinh tế là gì?",
    "options": [
      {
        "id": "q-D10-14-a",
        "text": "A)\tBảo vệ sự ổn định, phát triển vững mạnh của nền kinh tế thị trường nhiều thành phần theo định hướng XHCN"
      },
      {
        "id": "q-D10-14-b",
        "text": "B)\tChống các biểu hiện chệch hướng của nền kinh tế theo định hướng XHCN"
      },
      {
        "id": "q-D10-14-c",
        "text": "C)\tChống các hoạt động phá hoại nền kinh tế theo định hướng XHCN"
      }
    ],
    "correctOptionId": "q-D10-14-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-15",
    "courseId": "nat-def-1",
    "question": "Nhiệm vụ quan trọng hàng đầu trong bảo vệ an ninh quốc gia là gì?",
    "options": [
      {
        "id": "q-D10-15-a",
        "text": "A)\tBảo vệ chế độ chính trị và Nhà nước Cộng hòa XHCN Việt Nam, bảo vệ độc lập chủ quyền, thống nhất toàn vẹn lãnh thổ của Tổ quốc"
      },
      {
        "id": "q-D10-15-b",
        "text": "B)\tBảo vệ khối đại đoàn kết toàn dân tộc"
      },
      {
        "id": "q-D10-15-c",
        "text": "C)\tBảo vệ an ninh phi truyền thống"
      }
    ],
    "correctOptionId": "q-D10-15-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-16",
    "courseId": "nat-def-1",
    "question": "Đâu không phải nguyên tắc bảo vệ an ninh quốc gia?",
    "options": [
      {
        "id": "q-D10-16-a",
        "text": "A)\tTuân thủ hiến pháp, pháp luật"
      },
      {
        "id": "q-D10-16-b",
        "text": "B)\tĐảng lãnh đạo, Nhà nước quản lý"
      },
      {
        "id": "q-D10-16-c",
        "text": "C)\tChủ động phòng chống khắc phục hậu quả"
      }
    ],
    "correctOptionId": "q-D10-16-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-17",
    "courseId": "nat-def-1",
    "question": "Theo quan điểm của Đảng, mối quan hệ giữa an ninh quốc gia với trật tự an toàn xã hội là gì?",
    "options": [
      {
        "id": "q-D10-17-a",
        "text": "A)\tPhải kết hợp chặt chẽ với nhau"
      },
      {
        "id": "q-D10-17-b",
        "text": "B)\tTách riêng nhau để phát triển"
      },
      {
        "id": "q-D10-17-c",
        "text": "C)\tSong song cùng nhau."
      }
    ],
    "correctOptionId": "q-D10-17-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-18",
    "courseId": "nat-def-1",
    "question": "Tuân thủ Hiến pháp, pháp luật, bảo đảm lợi ích của Nhà nước, quyền và lợi ích hợp pháp của tổ chức và cá nhân là nguyên tắc có vị trí như thế nào?",
    "options": [
      {
        "id": "q-D10-18-a",
        "text": "A)\tQuan trọng hàng đầu"
      },
      {
        "id": "q-D10-18-b",
        "text": "B)\tQuan trọng"
      },
      {
        "id": "q-D10-18-c",
        "text": "C)\tRất quan trọng"
      }
    ],
    "correctOptionId": "q-D10-18-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-19",
    "courseId": "nat-def-1",
    "question": "Để giữ vững trật tự an toàn xã hội cần thực hiện tốt mấy nội dung cơ bản?",
    "options": [
      {
        "id": "q-D10-19-a",
        "text": "A)\tCần 5 nội dung"
      },
      {
        "id": "q-D10-19-b",
        "text": "B)\tCần 6 nội dung"
      },
      {
        "id": "q-D10-19-c",
        "text": "C)\tCần 7 nội dung"
      }
    ],
    "correctOptionId": "q-D10-19-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-20",
    "courseId": "nat-def-1",
    "question": "Tình hình an ninh quốc gia trong những năm qua nổi lên những vấn đề như thế nào?",
    "options": [
      {
        "id": "q-D10-20-a",
        "text": "A)\tKhá phức tạp và nhạy cảm"
      },
      {
        "id": "q-D10-20-b",
        "text": "B)\tBình thường"
      },
      {
        "id": "q-D10-20-c",
        "text": "C)\tỔn định"
      }
    ],
    "correctOptionId": "q-D10-20-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-21",
    "courseId": "nat-def-1",
    "question": "An ninh quốc gia là gì?",
    "options": [
      {
        "id": "q-D10-21-a",
        "text": "A)\tLà sự ổn định, phát triển bền vững của chế độ xã hội chủ nghĩa và Nhà nước Cộng hoà xã hội chủ nghĩa Việt Nam, sự bất khả xâm phạm độc lập, chủ quyền, thống nhất, toàn vẹn lãnh thổ của Tổ quốc."
      },
      {
        "id": "q-D10-21-b",
        "text": "B)\tBí mật nhà nước trong tất cả các lĩnh vực của đời sống xã hội, đấu tranh chống các loại tội phạm trong lĩnh vực công nghệ thông tin"
      },
      {
        "id": "q-D10-21-c",
        "text": "C)\tHòa bình ổn định và trật tự an toàn xã hội, đấu tranh chống các loại tội phạm trong lĩnh vực công nghệ thông tin, bảo vệ bí mật nhà nước, bí mật quốc gia"
      }
    ],
    "correctOptionId": "q-D10-21-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-22",
    "courseId": "nat-def-1",
    "question": "Có mấy nội dung bảo vệ an ninh quốc gia?",
    "options": [
      {
        "id": "q-D10-22-a",
        "text": "A)\t5"
      },
      {
        "id": "q-D10-22-b",
        "text": "B)\t6"
      },
      {
        "id": "q-D10-22-c",
        "text": "C)\t7"
      }
    ],
    "correctOptionId": "q-D10-22-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-23",
    "courseId": "nat-def-1",
    "question": "Sự nghiệp bảo vệ an ninh quốc gia là trách nhiệm của lực lượng nào?",
    "options": [
      {
        "id": "q-D10-23-a",
        "text": "A)\tCủa toàn dân"
      },
      {
        "id": "q-D10-23-b",
        "text": "B)\tCủa các lực lượng vũ trang"
      },
      {
        "id": "q-D10-23-c",
        "text": "C)\tCủa các cơ quan nghiệp vụ"
      }
    ],
    "correctOptionId": "q-D10-23-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-24",
    "courseId": "nat-def-1",
    "question": "Nhân tố quyết định thắng lợi trong sự nghiệp bảo vệ anh ninh quốc gia là gì?",
    "options": [
      {
        "id": "q-D10-24-a",
        "text": "A)\tSự lãnh đạo đúng đắn của Đảng"
      },
      {
        "id": "q-D10-24-b",
        "text": "B)\tSự nhạy bén của lực lượng công an"
      },
      {
        "id": "q-D10-24-c",
        "text": "C)\tSự cảnh giác, đấu tranh kiên quyết của lực lượng chuyên môn"
      }
    ],
    "correctOptionId": "q-D10-24-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-25",
    "courseId": "nat-def-1",
    "question": "Đâu là nhiệm vụ trọng yếu hàng đầu, thường xuyên và cấp bách trong nội dung bảo vệ an ninh quốc gia?",
    "options": [
      {
        "id": "q-D10-25-a",
        "text": "A)\tBảo vệ an ninh về dân tộc, tôn giáo"
      },
      {
        "id": "q-D10-25-b",
        "text": "B)\tBảo vệ an ninh chính trị nội bộ"
      },
      {
        "id": "q-D10-25-c",
        "text": "C)\tBảo vệ an ninh văn hóa, tư tưởng"
      }
    ],
    "correctOptionId": "q-D10-25-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-26",
    "courseId": "nat-def-1",
    "question": "Đâu là một nhiệm vụ chiến lược cực kì quan trọng trong nội dung bảo vệ an ninh quốc gia hiện nay?",
    "options": [
      {
        "id": "q-D10-26-a",
        "text": "A)\tBảo vệ chế độ chính trị và Nhà nước, bảo vệ độc lập chủ quyền, toàn vẹn lãnh thổ của Tổ quốc"
      },
      {
        "id": "q-D10-26-b",
        "text": "B)\tBảo vệ an ninh thông tin nội bộ, bí mật quốc gia, đấu tranh chống các thế lực phản động tuyên truyền xuyên tạc đường lối, quan điểm của Đảng"
      },
      {
        "id": "q-D10-26-c",
        "text": "C)\tBảo vệ an ninh dân tộc, tôn giáo"
      }
    ],
    "correctOptionId": "q-D10-26-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-27",
    "courseId": "nat-def-1",
    "question": "Đâu là thuận lợi trong công tác bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội hiện nay?",
    "options": [
      {
        "id": "q-D10-27-a",
        "text": "A)\tNhân dân ta luôn xác định tốt sứ mệnh lịch sử trong cách mạng"
      },
      {
        "id": "q-D10-27-b",
        "text": "B)\tĐảng ta có bản lĩnh chính trị vững vàng, dày dạn kinh nghiệm"
      },
      {
        "id": "q-D10-27-c",
        "text": "C)\tNhân dân luôn tin tưởng, giao phó trách nhiệm cho lực lượng công an"
      }
    ],
    "correctOptionId": "q-D10-27-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-28",
    "courseId": "nat-def-1",
    "question": "Đâu là thuận lợi cơ bản của Việt Nam trong bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội trong thời gian tới?",
    "options": [
      {
        "id": "q-D10-28-a",
        "text": "A)\tTiềm lực và vị thế quốc tế Việt Nam được tăng cường"
      },
      {
        "id": "q-D10-28-b",
        "text": "B)\tThu nhập bình quân tăng, đời sống được cải thiện"
      },
      {
        "id": "q-D10-28-c",
        "text": "C)\tChỉ số phát triển con người (HDI) đã vượt lên"
      }
    ],
    "correctOptionId": "q-D10-28-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-29",
    "courseId": "nat-def-1",
    "question": "Có mấy khó khăn trong công tác bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội ở Việt Nam trong những năm tới?",
    "options": [
      {
        "id": "q-D10-29-a",
        "text": "A)\t3"
      },
      {
        "id": "q-D10-29-b",
        "text": "B)\t4"
      },
      {
        "id": "q-D10-29-c",
        "text": "C)\t5"
      }
    ],
    "correctOptionId": "q-D10-29-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-30",
    "courseId": "nat-def-1",
    "question": "Một trong những khó khăn trong công tác bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội trong thời gian tới đối với nước ta được Đảng ta nhận định là gì?",
    "options": [
      {
        "id": "q-D10-30-a",
        "text": "A)\tChính sách kinh tế - xã hội bộc lộ nhiều bất cập"
      },
      {
        "id": "q-D10-30-b",
        "text": "B)\tTổ chức hệ thống chính trị chưa chặt chẽ"
      },
      {
        "id": "q-D10-30-c",
        "text": "C)\tCác hành động xâm hại độc lập, chủ quyền,toàn vẹn lãnh thổ sẽ tiếp diễn"
      }
    ],
    "correctOptionId": "q-D10-30-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-31",
    "courseId": "nat-def-1",
    "question": "Căn cứ vào đâu để xác đinh đúng đối tượng đấu tranh trong công tác bảo vệ an ninh trật tự?",
    "options": [
      {
        "id": "q-D10-31-a",
        "text": "A)\tNhiệm vụ và đối tượng đấu tranh của cách mạng trong từng giai đoạn"
      },
      {
        "id": "q-D10-31-b",
        "text": "B)\tNội dung, yêu cầu xây dựng, bảo vệ ở Việt Nam hiện nay"
      },
      {
        "id": "q-D10-31-c",
        "text": "C)\tHoạt động của đối tượng xâm phạm trật tự an toàn xã hội hiện nay"
      }
    ],
    "correctOptionId": "q-D10-31-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-32",
    "courseId": "nat-def-1",
    "question": "Đâu là căn cứ để xác đinh đúng đối tượng đấu tranh trong công tác bảo vệ an ninh trật tự?",
    "options": [
      {
        "id": "q-D10-32-a",
        "text": "A)\tNội dung, yêu cầu, nhiệm vụ xây dựng và bảo vệ CNXH"
      },
      {
        "id": "q-D10-32-b",
        "text": "B)\tCăn cứ vào yêu cầu công tác của lực lượng công an"
      },
      {
        "id": "q-D10-32-c",
        "text": "C)\tSự định hướng xây dựng, phát triển đất nước trong thời kì mới"
      }
    ],
    "correctOptionId": "q-D10-32-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-33",
    "courseId": "nat-def-1",
    "question": "Bảo vệ an ninh quốc gia, trong tình hình hiện nay cần tập trung đấu tranh với đối tượng nào?",
    "options": [
      {
        "id": "q-D10-33-a",
        "text": "A)\tTổ chức cá nhân phản động, người Việt Nam ở nước ngoài đang có những hoạt động chống Việt Nam"
      },
      {
        "id": "q-D10-33-b",
        "text": "B)\tBọn phản động gây rối, các phần tử cơ hội, bất mãn chống phá cách mạng Việt Nam trên các lĩnh vực"
      },
      {
        "id": "q-D10-33-c",
        "text": "C)\tBọn phản động chống phá"
      }
    ],
    "correctOptionId": "q-D10-33-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-34",
    "courseId": "nat-def-1",
    "question": "Tình hình về tệ nạn xã hội, tai nạn, ô nhiễm môi trường xảy ra như thế nào?",
    "options": [
      {
        "id": "q-D10-34-a",
        "text": "A)\tPhức tạp, thậm chí rất nghiêm trọng"
      },
      {
        "id": "q-D10-34-b",
        "text": "B)\tNghiêm trọng và ảnh hưởng đến môi trường"
      },
      {
        "id": "q-D10-34-c",
        "text": "C)\tNguy hiểm"
      }
    ],
    "correctOptionId": "q-D10-34-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-35",
    "courseId": "nat-def-1",
    "question": "Lực lượng gián điệp thường tiến hành các hoạt động chủ yếu nào chống lại nhà nước CHXHCN Việt Nam?",
    "options": [
      {
        "id": "q-D10-35-a",
        "text": "A)\tKích động, chia rẽ, gây rối trong đồng bào dân tộc, tôn giáo, chia rẽ nội bộ Đảng, nhà nước và nhân dân trong quá trình xây dựng CNXH"
      },
      {
        "id": "q-D10-35-b",
        "text": "B)\tĐiều tra thu thập tình báo, gây cơ sở bí mật, và phá hoại nhằm chống lại nước Cộng hòa xã hội chủ nghĩa Việt Nam"
      },
      {
        "id": "q-D10-35-c",
        "text": "C)\tMua chuộc, lôi kéo quần chúng có tư tưởng dao động"
      }
    ],
    "correctOptionId": "q-D10-35-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-36",
    "courseId": "nat-def-1",
    "question": "Điểm nóng về an ninh trật tự thường xuất phát từ nguyên nhân nào?",
    "options": [
      {
        "id": "q-D10-36-a",
        "text": "A)\tTừ những bức xúc, bất bình của nhân dân trước các việc làm tiêu cực của cán bộ"
      },
      {
        "id": "q-D10-36-b",
        "text": "B)\tTừ việc buông lỏng công tác đấu tranh giữ gìn an ninh trật tự của đội ngũ cán bộ"
      },
      {
        "id": "q-D10-36-c",
        "text": "C)\tTừ thái độ thờ ơ của nhân dân trong công tác đấu tranh giữ gìn an ninh trật tự"
      }
    ],
    "correctOptionId": "q-D10-36-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-37",
    "courseId": "nat-def-1",
    "question": "Đâu không phải là đối tượng xâm phạm về an ninh quốc gia, trật tự, an toàn xã hội?",
    "options": [
      {
        "id": "q-D10-37-a",
        "text": "A)\tBọn nội gián"
      },
      {
        "id": "q-D10-37-b",
        "text": "B)\tBọn phản động"
      },
      {
        "id": "q-D10-37-c",
        "text": "C)\tBọn tham nhũng"
      }
    ],
    "correctOptionId": "q-D10-37-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-38",
    "courseId": "nat-def-1",
    "question": "Điền vào dấu “...” sau đây. Đảng lãnh đạo ..., ... về mọi mặt là nhân tố quyết định thắng lợi của cuộc đấu tranh bảo vệ an ninh quốc gia và trật tự, an toàn xã hội?",
    "options": [
      {
        "id": "q-D10-38-a",
        "text": "A)\tGián tiếp, đồng thời"
      },
      {
        "id": "q-D10-38-b",
        "text": "B)\tTrực tiếp, thường xuyên"
      },
      {
        "id": "q-D10-38-c",
        "text": "C)\tTuyệt đối, trực tiếp"
      }
    ],
    "correctOptionId": "q-D10-38-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-39",
    "courseId": "nat-def-1",
    "question": "Hoạt động cụ thể nào, thể hiện sự tích cực của sinh viên trong bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội?",
    "options": [
      {
        "id": "q-D10-39-a",
        "text": "A)\tPhát hiện hoạt động tệ nạn xã hội, báo cáo nhà trường, chính quyền, cơ quan pháp luật"
      },
      {
        "id": "q-D10-39-b",
        "text": "B)\tNhận thức được hành vi tác hại của tệ nạn xã hội, trực tiếp đấu tranh phê phán các hoạt động tệ nạn xã hội"
      },
      {
        "id": "q-D10-39-c",
        "text": "C)\tTố giác phạm tội với địa phương và cơ quan chức năng"
      }
    ],
    "correctOptionId": "q-D10-39-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-40",
    "courseId": "nat-def-1",
    "question": "Mục tiêu quan trọng về an ninh quốc gia là gì?",
    "options": [
      {
        "id": "q-D10-40-a",
        "text": "A)\tĐối tượng, địa điểm, công trình thuộc danh mục cần được bảo vệ"
      },
      {
        "id": "q-D10-40-b",
        "text": "B)\tCán bộ và cơ quan nhà nước thuộc danh mục cần được bảo vệ"
      },
      {
        "id": "q-D10-40-c",
        "text": "C)\tKhu công nghiệp, đô thị của thủ đô thuộc danh mục cần được bảo vệ"
      }
    ],
    "correctOptionId": "q-D10-40-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-41",
    "courseId": "nat-def-1",
    "question": "An ninh ở lĩnh vực nào là cốt lõi, xuyên suốt của an ninh quốc gia?",
    "options": [
      {
        "id": "q-D10-41-a",
        "text": "A)\tKinh tế"
      },
      {
        "id": "q-D10-41-b",
        "text": "B)\tChính trị"
      },
      {
        "id": "q-D10-41-c",
        "text": "C)\tTư tưởng - văn hóa"
      }
    ],
    "correctOptionId": "q-D10-41-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-42",
    "courseId": "nat-def-1",
    "question": "Để xác định đúng các đối tượng đấu tranh trong công tác bảo vệ an ninh trật tự cần dựa vào mấy căn cứ?",
    "options": [
      {
        "id": "q-D10-42-a",
        "text": "A)\t1"
      },
      {
        "id": "q-D10-42-b",
        "text": "B)\t2"
      },
      {
        "id": "q-D10-42-c",
        "text": "C)\t3"
      }
    ],
    "correctOptionId": "q-D10-42-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-43",
    "courseId": "nat-def-1",
    "question": "Đối tượng xâm phạm trật tự xã hội được gọi là tội phạm gì?",
    "options": [
      {
        "id": "q-D10-43-a",
        "text": "A)\tTội phạm hình sự"
      },
      {
        "id": "q-D10-43-b",
        "text": "B)\tTội phạm kinh tế"
      },
      {
        "id": "q-D10-43-c",
        "text": "C)\tTội phạm ma túy"
      }
    ],
    "correctOptionId": "q-D10-43-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-44",
    "courseId": "nat-def-1",
    "question": "Trong đấu tranh phòng chống tội phạm kinh tế, tập trung trước tiên vào đối tượng nào?",
    "options": [
      {
        "id": "q-D10-44-a",
        "text": "A)\tTiêu thụ hàng kém chất lượng"
      },
      {
        "id": "q-D10-44-b",
        "text": "B)\tTham nhũng"
      },
      {
        "id": "q-D10-44-c",
        "text": "C)\tBuôn lậu"
      }
    ],
    "correctOptionId": "q-D10-44-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-45",
    "courseId": "nat-def-1",
    "question": "Nguyên tắc quan trọng hàng đầu trong bảo vệ an ninh quốc gia là gì?",
    "options": [
      {
        "id": "q-D10-45-a",
        "text": "A)\tTuân thủ hiến pháp, pháp luật, bảo đảm quyền lợi của Nhà nước, tổ chức, cá nhân"
      },
      {
        "id": "q-D10-45-b",
        "text": "B)\tĐặt dưới sự lãnh đạo của Đảng, sự quản lí thống nhất của Nhà nước"
      },
      {
        "id": "q-D10-45-c",
        "text": "C)\tKết hợp nhiệm vụ bảo vệ an ninh quốc gia với xây dựng, phát triển kinh tế -xã hội của đất nước."
      }
    ],
    "correctOptionId": "q-D10-45-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-46",
    "courseId": "nat-def-1",
    "question": "An ninh quốc gia là gì?",
    "options": [
      {
        "id": "q-D10-46-a",
        "text": "A)\tLà cuộc sống ấm no hạnh phúc của nhân dân Việt Nam"
      },
      {
        "id": "q-D10-46-b",
        "text": "B.\tLà sự ổn định, phát triển bền vững của chế độ XHCN và Nhà nước Cộng hòa XHCN Việt Nam"
      },
      {
        "id": "q-D10-46-c",
        "text": "C.\tLà sự bất khả xâm phạm độc lập chủ quyền, thống nhất, toàn vẹn lãnh thổ Tổ quốc"
      }
    ],
    "correctOptionId": "q-D10-46-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-47",
    "courseId": "nat-def-1",
    "question": "Trong an ninh quốc gia lĩnh vực nào là cốt lõi, xuyên suốt?",
    "options": [
      {
        "id": "q-D10-47-a",
        "text": "A)\tAn ninh đối ngoại"
      },
      {
        "id": "q-D10-47-b",
        "text": "B.\tAn ninh kinh tế"
      },
      {
        "id": "q-D10-47-c",
        "text": "C.\tAn ninh chính trị"
      }
    ],
    "correctOptionId": "q-D10-47-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-48",
    "courseId": "nat-def-1",
    "question": "Bảo vệ an ninh quốc gia là gì?",
    "options": [
      {
        "id": "q-D10-48-a",
        "text": "A)\tPhòng ngừa các hoạt động xâm hại an ninh quốc gia, tham gia đấu tranh làm thất bại các hoạt động chống phá của các thế lực thù địch"
      },
      {
        "id": "q-D10-48-b",
        "text": "B)\tPhát hiện các hoạt động xâm hại an ninh quốc gia"
      },
      {
        "id": "q-D10-48-c",
        "text": "C)\tPhòng ngừa, phát hiện, ngăn chặn, đấu tranh làm thất bại các hoạt động xâm hại an ninh quốc gia"
      }
    ],
    "correctOptionId": "q-D10-48-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-49",
    "courseId": "nat-def-1",
    "question": "Mục tiêu quan trọng về an ninh quốc gia là gì?",
    "options": [
      {
        "id": "q-D10-49-a",
        "text": "A)\tLực lượng vũ trang nhân dân Việt Nam, các cơ quan của Nhà nước, nhân dân"
      },
      {
        "id": "q-D10-49-b",
        "text": "B)\tNhững đối tượng, địa điểm, công trình, cơ sở về chính trị, an ninh, quốc phòng, kinh tế"
      },
      {
        "id": "q-D10-49-c",
        "text": "C)\tNhững danh mục nơi tín ngưỡng thờ tự cần được bảo vệ theo quyết định của pháp luật"
      }
    ],
    "correctOptionId": "q-D10-49-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-50",
    "courseId": "nat-def-1",
    "question": "Một trong những nhiệm vụ bảo vệ an ninh quốc gia là gì ?",
    "options": [
      {
        "id": "q-D10-50-a",
        "text": "A)\tBảo vệ sự nghiệp CNH, HĐH của đất nước , bảo vệ lợi ích quốc gia, dân tộc chế độ và nhà nước Cộng hòa xã hội chủ nghĩa Việt Nam"
      },
      {
        "id": "q-D10-50-b",
        "text": "B)\tBảo vệ chính quyền các cấp, sự nghiệp công nghiệp hoá, hiện đại hoá đất nước, sự nghiệp đổi mới"
      },
      {
        "id": "q-D10-50-c",
        "text": "C)\tBảo vệ bí mật của Nhà nước và các mục tiêu quan trọng về an ninh quốc gia"
      }
    ],
    "correctOptionId": "q-D10-50-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-51",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những nguyên tắc bảo vệ an ninh quốc gia?",
    "options": [
      {
        "id": "q-D10-51-a",
        "text": "A)\tKết hợp chặt chẽ giữa phát triển kinh tế xã hội với bảo vệ các công trình quốc phòng, an ninh"
      },
      {
        "id": "q-D10-51-b",
        "text": "B)\tKết hợp bảo vệ an ninh chính trị với bảo vệ độc lập, chủ quyền, thống nhất toàn vẹn lãnh thổ Tổ quốc"
      },
      {
        "id": "q-D10-51-c",
        "text": "C)\tChủ động phòng ngừa, đấu tranh làm thất bại âm mưu và hoạt động xâm phạm ANQG"
      }
    ],
    "correctOptionId": "q-D10-51-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-52",
    "courseId": "nat-def-1",
    "question": "Đâu là một trong những nguyên tắc bảo vệ an ninh quốc gia?",
    "options": [
      {
        "id": "q-D10-52-a",
        "text": "A)\tKết hợp giữa bảo vệ an ninh tư tưởng với bảo vệ quyền lợi của nhân dân"
      },
      {
        "id": "q-D10-52-b",
        "text": "B)\tĐặt dưới sự lãnh đạo của Đảng Cộng sản Việt Nam, sự quản lý thống nhất của Nhà nước"
      },
      {
        "id": "q-D10-52-c",
        "text": "C)\tKết hợp giữa phát hiện với đấu tranh làm thất bại các hoạt động xâm phạm an ninh quốc gia"
      }
    ],
    "correctOptionId": "q-D10-52-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-53",
    "courseId": "nat-def-1",
    "question": "Cơ quan chuyên trách bảo vệ an ninh quốc gia là cơ quan nào ?",
    "options": [
      {
        "id": "q-D10-53-a",
        "text": "A)\tCơ quan chỉ đạo, chỉ huy và các đơn vị bảo vệ an ninh, tình báo, cảnh sát, cảnh vệ CAND"
      },
      {
        "id": "q-D10-53-b",
        "text": "B)\tCơ quan chỉ đạo, chỉ huy và các đơn vị Biên phòng, dân quân tự vệ, dự bị động viên"
      },
      {
        "id": "q-D10-53-c",
        "text": "C)\tCơ quan chỉ đạo tác chiến và các đơn vị an ninh quân đội, tình báo quân đội của ta"
      }
    ],
    "correctOptionId": "q-D10-53-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-54",
    "courseId": "nat-def-1",
    "question": "Một trong các biện pháp bảo vệ an ninh quốc gia?",
    "options": [
      {
        "id": "q-D10-54-a",
        "text": "A)\tVận động quần chúng, pháp luật, ngoại giao, kinh tế, khoa học kỹ thuật, nghiệp vụ, vũ trang"
      },
      {
        "id": "q-D10-54-b",
        "text": "B)\tVận động quần chúng, lực lượng vũ trang, thực hiện chương trình q.gia phòng chống tội phạm"
      },
      {
        "id": "q-D10-54-c",
        "text": "C)\tVận động quần chúng, đẩy mạnh xây dựng phong trào toàn dân bảo vệ an ninh tổ quốc ở cơ sở"
      }
    ],
    "correctOptionId": "q-D10-54-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-55",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung bảo vệ an ninh quốc gia?",
    "options": [
      {
        "id": "q-D10-55-a",
        "text": "A)\tBảo vệ an ninh chính trị, an ninh quốc phòng, bảo vệ Đảng, Nhà nước, nhân dân"
      },
      {
        "id": "q-D10-55-b",
        "text": "B)\tBảo vệ an ninh chính trị nội bộ, kinh tế, văn hoá, tư tưởng, dân tộc, tôn giáo, biên giới, thông tin"
      },
      {
        "id": "q-D10-55-c",
        "text": "C)\tBảo vệ an ninh đối ngoại, bảo vệ sự nghiệp công nghiệp hoá, hiện đại hoá"
      }
    ],
    "correctOptionId": "q-D10-55-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-56",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung bảo vệ an ninh chính trị nội bộ?",
    "options": [
      {
        "id": "q-D10-56-a",
        "text": "A)\tGiữ gìn sự trong sạch, vững mạnh về mọi mặt của tổ chức Đảng, Nhà nước"
      },
      {
        "id": "q-D10-56-b",
        "text": "B)\tGiữ gìn sự trong sạch, vững mạnh về mọi mặt của các tổ chức chính trị xã hội"
      },
      {
        "id": "q-D10-56-c",
        "text": "C)\tGiữ gìn sự trong sạch, vững mạnh về mọi mặt của các tổ chức quần chúng"
      }
    ],
    "correctOptionId": "q-D10-56-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-57",
    "courseId": "nat-def-1",
    "question": "Trong bảo vệ an ninh quốc gia, nội dung nào là nhiệm vụ trọng yếu, hàng đầu, thường xuyên và cấp bách của toàn Đảng, toàn dân, của các ngành, các cấp:",
    "options": [
      {
        "id": "q-D10-57-a",
        "text": "A)\tBảo vệ an ninh biên giới"
      },
      {
        "id": "q-D10-57-b",
        "text": "B)\tBảo vệ an ninh kinh tế"
      },
      {
        "id": "q-D10-57-c",
        "text": "C)\tBảo vệ an ninh chính trị nội bộ"
      }
    ],
    "correctOptionId": "q-D10-57-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-58",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung bảo vệ an ninh kinh tế?",
    "options": [
      {
        "id": "q-D10-58-a",
        "text": "A)\tBảo vệ các thành quả kinh tế, thành quả lao động sản xuất và đời sống của nhân dân"
      },
      {
        "id": "q-D10-58-b",
        "text": "B)\tBảo vệ sự ổn định, phát triển vững mạnh của nền kinh tế thị trường nhiều thành phần theo định hướng XHCN"
      },
      {
        "id": "q-D10-58-c",
        "text": "C)\tBảo vệ sự ổn định, phát triển vững mạnh của nền kinh tế thị trường xã hội chủ nghĩa"
      }
    ],
    "correctOptionId": "q-D10-58-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-59",
    "courseId": "nat-def-1",
    "question": "Đâu là nội dung bảo vệ an ninh văn hóa, tư tưởng?",
    "options": [
      {
        "id": "q-D10-59-a",
        "text": "A)\tBảo vệ sự đúng đắn, vai trò chủ đạo của chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh"
      },
      {
        "id": "q-D10-59-b",
        "text": "B)\tBảo vệ các chủ trương, chính sách của Đảng, pháp luật Nhà nước Việt Nam, tư tưởng Hồ Chí Minh"
      },
      {
        "id": "q-D10-59-c",
        "text": "C)\tBảo vệ phong tục tập quán, truyền thống, tín ngưỡng của các dân tộc Việt Nam"
      }
    ],
    "correctOptionId": "q-D10-59-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-60",
    "courseId": "nat-def-1",
    "question": "Nội dung giữ gìn trật tự an toàn xã hội là gì?",
    "options": [
      {
        "id": "q-D10-60-a",
        "text": "A)\tĐấu tranh phòng chống tội phạm, giữ gìn trật tự nơi công cộng, bảo đảm trật tự an toàn giao thông"
      },
      {
        "id": "q-D10-60-b",
        "text": "B)\tPhòng ngừa tai nạn lao động, đấu tranh chống các loại tội phạm vi phạm trong lĩnh vực an ninh, trật tự"
      },
      {
        "id": "q-D10-60-c",
        "text": "C)\tPhòng chống các thói hư, tật xấu"
      }
    ],
    "correctOptionId": "q-D10-60-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-61",
    "courseId": "nat-def-1",
    "question": "Đảm bảo trật tự an toàn giao thông là trách nhiệm của ai?",
    "options": [
      {
        "id": "q-D10-61-a",
        "text": "A)\tTất cả mọi người tham gia giao thông"
      },
      {
        "id": "q-D10-61-b",
        "text": "B)\tCảnh sát giao thông, thanh tra giao thông"
      },
      {
        "id": "q-D10-61-c",
        "text": "C)\tChính phủ và Ủy ban nhân dân các cấp"
      }
    ],
    "correctOptionId": "q-D10-61-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-62",
    "courseId": "nat-def-1",
    "question": "Hiện nay Việt Nam khẳng định đối tác là gì?",
    "options": [
      {
        "id": "q-D10-62-a",
        "text": "A)\tNhững quốc gia, vùng lãnh thổ, các tổ chức phi chính phủ giúp đỡ Việt Nam"
      },
      {
        "id": "q-D10-62-b",
        "text": "B)\tNhững nước xã hội chủ nghĩa và các nước đang phát triển giúp đỡ Việt Nam phát triển kinh tế, văn hóa xã hội, quốc phòng, an ninh và đối ngoại"
      },
      {
        "id": "q-D10-62-c",
        "text": "C)\tNhững ai chủ trương tôn trọng độc lập, chủ quyền, thiết lập và mở rộng quan hệ hữu nghị và hợp tác bình đẳng, cùng có lợi với Việt Nam"
      }
    ],
    "correctOptionId": "q-D10-62-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-63",
    "courseId": "nat-def-1",
    "question": "Đâu là đối tượng xâm phạm đến an ninh quốc gia?",
    "options": [
      {
        "id": "q-D10-63-a",
        "text": "A)\tBọn tội tội phạm kinh tế"
      },
      {
        "id": "q-D10-63-b",
        "text": "B)\tBọn gián điệp, bọn phản động"
      },
      {
        "id": "q-D10-63-c",
        "text": "C)\tCác đối tượng xâm phạm trật tự an toàn xã hội"
      }
    ],
    "correctOptionId": "q-D10-63-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-64",
    "courseId": "nat-def-1",
    "question": "Trong tình hình hiện nay chúng ta cần tập trung đấu tranh chống lực lượng phản động nào?",
    "options": [
      {
        "id": "q-D10-64-a",
        "text": "A)\tBọn phản động lợi dụng tôn giáo, dân tộc, người Việt Nam ở nước ngoài"
      },
      {
        "id": "q-D10-64-b",
        "text": "B)\tBọn phản động đội lốt doanh nhân"
      },
      {
        "id": "q-D10-64-c",
        "text": "C)\tBọn phản động có tư tưởng quan điểm sai trái, thoái hoá, biến chất chống phá cách mạng Việt Nam trên các lĩnh vực"
      }
    ],
    "correctOptionId": "q-D10-64-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-65",
    "courseId": "nat-def-1",
    "question": "Đâu là đối tượng xâm phạm về trật tự an toàn xã hội?",
    "options": [
      {
        "id": "q-D10-65-a",
        "text": "A)\tBọn phản động trong và ngoài nước và các tội phạm xuyên quốc gia"
      },
      {
        "id": "q-D10-65-b",
        "text": "B)\tBọn tội phạm ma tuý, tội phạm kinh tế, tội phạm hình sự"
      },
      {
        "id": "q-D10-65-c",
        "text": "C)\tBọn tội phạm buôn người"
      }
    ],
    "correctOptionId": "q-D10-65-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-66",
    "courseId": "nat-def-1",
    "question": "Đâu là quan điểm của Đảng, Nhà nước ta trong công tác bảo vệ an ninh quốc gia, trật tự, an toàn xã hội?",
    "options": [
      {
        "id": "q-D10-66-a",
        "text": "A)\tĐảng lãnh đạo trực tiếp, tuyệt đối về mọi mặt bảo vệ an ninh quốc gia"
      },
      {
        "id": "q-D10-66-b",
        "text": "B)\tKết hợp chặt chẽ giữa hoạt động của lực lượng công an với lực lượng quân đội"
      },
      {
        "id": "q-D10-66-c",
        "text": "C.\tKết hợp chặt chẽ nhiệm vụ xây dựng với nhiệm vụ bảo vệ Tổ quốc"
      }
    ],
    "correctOptionId": "q-D10-66-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-67",
    "courseId": "nat-def-1",
    "question": "Đâu là quan điểm của Đảng, Nhà nước ta trong công tác bảo vệ an ninh quốc gia, trật tự, an toàn xã hội?",
    "options": [
      {
        "id": "q-D10-67-a",
        "text": "A)\tBảo vệ an ninh quốc gia phải kết hợp chặt chẽ với phát triển kinh tế"
      },
      {
        "id": "q-D10-67-b",
        "text": "B)\tBảo vệ an ninh quốc gia phải kết hợp chặt chẽ với giữ gìn trật tự, an toàn xã hội"
      },
      {
        "id": "q-D10-67-c",
        "text": "C)\tBảo vệ an ninh quốc gia là nhiệm vụ cấp bách hàng đầu"
      }
    ],
    "correctOptionId": "q-D10-67-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-68",
    "courseId": "nat-def-1",
    "question": "Trong bảo vệ an ninh quốc gia, trật tự, an toàn xã hội lực lượng nào là nòng cốt?",
    "options": [
      {
        "id": "q-D10-68-a",
        "text": "A)\tQuần chúng nhân dân"
      },
      {
        "id": "q-D10-68-b",
        "text": "B)\tQuân đội nhân dân"
      },
      {
        "id": "q-D10-68-c",
        "text": "C)\tCông an nhân dân"
      }
    ],
    "correctOptionId": "q-D10-68-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-69",
    "courseId": "nat-def-1",
    "question": "Đâu là trách nhiệm của sinh viên trong công tác bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội?",
    "options": [
      {
        "id": "q-D10-69-a",
        "text": "A)\tTích cực, tự giác tham gia các hoạt động cụ thể để bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội"
      },
      {
        "id": "q-D10-69-b",
        "text": "B)\tTích cực tham gia chiến dịch tình nguyện mùa hè, tuyên truyền đấu tranh các tội phạm vi phạm an ninh quốc gia"
      },
      {
        "id": "q-D10-69-c",
        "text": "C)\tTăng cường rèn luyện thể lực"
      }
    ],
    "correctOptionId": "q-D10-69-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-70",
    "courseId": "nat-def-1",
    "question": "Có mấy nhiệm vụ bảo vệ an ninh quốc gia?",
    "options": [
      {
        "id": "q-D10-70-a",
        "text": "A)\t3"
      },
      {
        "id": "q-D10-70-b",
        "text": "B)\t7"
      },
      {
        "id": "q-D10-70-c",
        "text": "C)\t5"
      }
    ],
    "correctOptionId": "q-D10-70-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-71",
    "courseId": "nat-def-1",
    "question": "Tình hình khu vực Đông Nam Á vẫn còn tiềm ẩn nhân tố mất ổn định nào sau đây?",
    "options": [
      {
        "id": "q-D10-71-a",
        "text": "A)\tChủ nghĩa khủng bố vẫn hoạt động ở một số nước gây ra những thảm họa cho nhân dân và chính quyền ở nơi đó"
      },
      {
        "id": "q-D10-71-b",
        "text": "B)\tSự gắn kết trong ASEAN và vị trí của Hiệp hội trên trường quốc tế sẽ gặp nhiều thách thức"
      },
      {
        "id": "q-D10-71-c",
        "text": "C)\tMột số nước còn mâu thuẫn về kinh tế"
      }
    ],
    "correctOptionId": "q-D10-71-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-72",
    "courseId": "nat-def-1",
    "question": "Đối tác trong công tác bảo vệ an ninh quốc gia, trật tự an toàn xã hội là gì?",
    "options": [
      {
        "id": "q-D10-72-a",
        "text": "A)\tNhững ai chủ trương tôn trọng độc lập, chủ quyền, thiết lập và mở rộng quan hệ hữu nghị và hợp tác bình đẳng, cùng có lợi với Việt Nam đều là đối tác của chúng ta"
      },
      {
        "id": "q-D10-72-b",
        "text": "B)\tNhững ai tôn trọng độc lập, chủ quyền, và mở rộng quan hệ hữu nghị và hợp tác bình đẳng, cùng có lợi với Việt Nam đều là đối tác của Việt Nam trên tất cả các lĩnh vực"
      },
      {
        "id": "q-D10-72-c",
        "text": "C)\tNhững ai tôn trọng độc lập, chủ quyền, thiết lập và mở rộng quan hệ hữu nghị và hợp tác bình đẳng với Việt Nam đều là đối tác của chúng ta"
      }
    ],
    "correctOptionId": "q-D10-72-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-73",
    "courseId": "nat-def-1",
    "question": "Trong tình hình hiện nay cần tập trung đấu tranh với các loại đối tượng xâm phạm an ninh quốc gia?",
    "options": [
      {
        "id": "q-D10-73-a",
        "text": "A)\tBọn phản động lợi dụng tôn giáo"
      },
      {
        "id": "q-D10-73-b",
        "text": "B)\tTội phạm kinh tế"
      },
      {
        "id": "q-D10-73-c",
        "text": "C)\tTội phạm vượt biên"
      }
    ],
    "correctOptionId": "q-D10-73-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-74",
    "courseId": "nat-def-1",
    "question": "Đối tượng xâm phạm về trật tự, an toàn xã hội là gì?",
    "options": [
      {
        "id": "q-D10-74-a",
        "text": "A)\tLà những người có hành vi phạm tội gây thiệt hại đến tài sản xã hội chủ nghĩa và tài sản của công dân, đến tính mạng sức khỏe và danh dự phẩm giá của con người, đến trật tự an toàn xã hội nhưng không có mục đích chống lại Nhà nước Cộng hoà xã hội chủ nghĩa Việt Nam"
      },
      {
        "id": "q-D10-74-b",
        "text": "B)\tLà những người có hành vi phạm tội gây thiệt hại đến tài sản xã hội chủ nghĩa và tài sản của công dân, chống người thi hành công vụ, gây rối trật tự công cộng, trật tự an toàn xã hội,…"
      },
      {
        "id": "q-D10-74-c",
        "text": "C)\tLà người có hành vi phạm đến trật tự an toàn xã hội nhưng không có mục đích chống lại Nhà nước Cộng hoà xã hội chủ nghĩa Việt Nam"
      }
    ],
    "correctOptionId": "q-D10-74-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-75",
    "courseId": "nat-def-1",
    "question": "Tại sao bảo vệ an ninh quốc gia phải kết hợp chặt chẽ với giữ gìn trật tự, an toàn xã hội?",
    "options": [
      {
        "id": "q-D10-75-a",
        "text": "A)\tPhát triển kinh tế"
      },
      {
        "id": "q-D10-75-b",
        "text": "B)\tĐáp ứng nhu cầu nhân dân, giữ gìn trật tự an toàn xã hội để đẩy mạnh công nghiệp hóa, hiện đại hóa phát triển đất nước"
      },
      {
        "id": "q-D10-75-c",
        "text": "C)\tAn ninh quốc gia và trật tự, an toàn xã hội là hai thành phần cấu thành trật tự xã hội"
      }
    ],
    "correctOptionId": "q-D10-75-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-76",
    "courseId": "nat-def-1",
    "question": "Bảo vệ an ninh thông tin là gì?",
    "options": [
      {
        "id": "q-D10-76-a",
        "text": "A)\tLà sự an toàn, nhanh chóng, chính xác và bí mật của thông tin trong quá trình xác lập, chuyển tải, thu nhận, xử lí và lưu giữ tin"
      },
      {
        "id": "q-D10-76-b",
        "text": "B)\tLà bí mật nhà nước, bảo vệ bí mật quốc gia, bí mật nội bộ đảng, chính quyền các tổ chức chính trị, xã hội"
      },
      {
        "id": "q-D10-76-c",
        "text": "C)\tChính xác, bí mật, an toàn tuyệt đối các cơ quan đảng, nhà nước"
      }
    ],
    "correctOptionId": "q-D10-76-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-77",
    "courseId": "nat-def-1",
    "question": "Trong vấn đề về bảo vệ môi trường, môi trường có tầm quan trọng đặc biệt đối với?",
    "options": [
      {
        "id": "q-D10-77-a",
        "text": "A)\tĐời sống của con người, đời sống nhân dân, các công trình phúc lợi xã hội để phát triển đất nước"
      },
      {
        "id": "q-D10-77-b",
        "text": "B)\tSinh vật và sự phát triển kinh tế"
      },
      {
        "id": "q-D10-77-c",
        "text": "C)\tĐời sống của con người, sinh vật và sự phát triển kinh tế, văn hoá, xã hội của đất nước, dân tộc và nhân loại."
      }
    ],
    "correctOptionId": "q-D10-77-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-78",
    "courseId": "nat-def-1",
    "question": "Tình hình về tệ nạn xã hội, tai nạn, ô nhiễm môi trường xảy ra như thế nào?",
    "options": [
      {
        "id": "q-D10-78-a",
        "text": "A)\tBình thường"
      },
      {
        "id": "q-D10-78-b",
        "text": "B)\tPhức tạp thậm chí rất nghiêm trọng"
      },
      {
        "id": "q-D10-78-c",
        "text": "C)\tBất ổn"
      }
    ],
    "correctOptionId": "q-D10-78-b",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-79",
    "courseId": "nat-def-1",
    "question": "Đối tượng tham gia tệ nạn xã hội?",
    "options": [
      {
        "id": "q-D10-79-a",
        "text": "A)\tNam, nữ"
      },
      {
        "id": "q-D10-79-b",
        "text": "B)\tMọi công dân và lứa tuổi"
      },
      {
        "id": "q-D10-79-c",
        "text": "C)\tĐủ các lửa tuổi, giới tính"
      }
    ],
    "correctOptionId": "q-D10-79-c",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  },
  {
    "id": "q-D10-80",
    "courseId": "nat-def-1",
    "question": "Đâu là các biện pháp bảo vệ an ninh quốc gia?",
    "options": [
      {
        "id": "q-D10-80-a",
        "text": "A)\tVận động quần chúng, pháp luật, ngoại giao, kinh tế, khoa học kĩ thuật, nghiệp vụ, vũ trang"
      },
      {
        "id": "q-D10-80-b",
        "text": "B)\tTuyên truyền, vận động dân nhân chấp hành nghiêm đường lối chủ trương của Đảng về bảo vệ an ninh quốc gia"
      },
      {
        "id": "q-D10-80-c",
        "text": "C)\tTích cực tham gia bảo vệ môi trường"
      }
    ],
    "correctOptionId": "q-D10-80-a",
    "topicId": "D10",
    "sourceDoc": "GDQP_AN_947_cau_hoi_da_kiem_dinh.docx"
  }
];

export function getQuestionsByTopic(topicId: string): QuizQuestion[] {
  return MOCK_QUESTIONS.filter((q) => q.topicId === topicId);
}

export function getQuestionsByChapter(chapterId: string): QuizQuestion[] {
  return MOCK_QUESTIONS.filter((q) => q.chapterId === chapterId);
}

export function getQuestionsByCourse(courseId: string): QuizQuestion[] {
  return MOCK_QUESTIONS.filter((q) => q.courseId === courseId);
}

export function getAllQuestions(): QuizQuestion[] {
  return MOCK_QUESTIONS;
}

export function pickRandomQuestions(pool: QuizQuestion[], count: number): QuizQuestion[] {
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, pool.length));
}
