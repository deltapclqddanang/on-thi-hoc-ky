/* ==========================================================================
   IELTS 6.0 Coach Studio v2 — Giáo án 2 tuần đầu, 60 thẻ, 4 Listening Lab, AI Speaking
   ========================================================================== */

window.IELTS_DATA = {
  meta: {
    totalWeeks: 26,
    examTargetDate: "2027-06-14",
    dailyWindow: "10:00 – 11:30 (90 phút/ngày)",
    currentGate: "Cổng 1: 4.0 → 4.5 (Sát hạch cuối Tuần 5)",
    target: "5.5 – 6.0+ (Tháng 06/2027)"
  },

  weeks: [
    {
      id: "w1",
      weekNumber: 1,
      title: "Tuần 1 · 14/12 – 20/12/2026",
      subtitle: "Voice Reset (6 bài gốc) + Nhập môn Nghe/Viết · Chủ đề: Education & Technology",
      days: [
        {
          id: "w1_d1",
          dayLabel: "Thứ 2 · Ngày 1",
          date: "14/12",
          theme: "Voice Reset Bài 1 (Âm cuối) + Nhập môn Nghe",
          kpiSummary: "Đọc Cam 12 T1 P1 (1–7) ≥ 5/7",
          scoreInputs: [{ key: "r_c12_t1_p1a", label: "Đọc Cam 12 T1 P1 (1–7)", max: 7, minPass: 5 }],
          blocks: [
            {
              id: "anki",
              time: "10:00 – 10:15",
              skill: "Từ vựng",
              title: "10 thẻ Band 4.5 (Education & Technology)",
              detail: "Mở Anki deck Ielts::01_Band_4.5_Nen_Tang hoặc tab Từ vựng, bấm nghe giọng người thật & đọc to IPA.",
              links: [{ label: "Mở tab Từ vựng", action: "tab:vocab" }]
            },
            {
              id: "speak",
              time: "10:15 – 10:40",
              skill: "Giọng & Nói",
              title: "Bài 1: Chữa nuốt âm cuối /s/ /z/ /t/ /d/ + AI Speaking",
              detail: "10p đọc câu mẫu Bài 1 (so khớp Xanh/Đỏ bằng Mic trên web) + 15p nói chủ đề Typing vs Handwriting (Gemini Live hoặc Phòng Thu).",
              links: [{ label: "Mở Bài 1 Giọng", action: "voice:v1" }, { label: "Gemini Live", url: "https://gemini.google.com" }]
            },
            {
              id: "listen",
              time: "10:40 – 11:05",
              skill: "Nghe",
              title: "Đọc luật Nghe + Làm Listening Lab 1 & DailyDictation",
              detail: "5p đọc Cẩm nang Nghe; 10p làm Lab 1 (VKU Club) ngay trên web; 10p chép 2 bài đầu mục IELTS Listening trên DailyDictation.",
              links: [{ label: "Mở Nghe Lab 1", action: "tab:listening" }, { label: "DailyDictation", url: "https://dailydictation.com" }]
            },
            {
              id: "rw",
              time: "11:05 – 11:30",
              skill: "Đọc",
              title: "Study4: Cam 12 – Test 1 – Passage 1 (câu 1–7)",
              detail: "Làm câu 1–7 không tra từ điển, gạch từ khóa câu hỏi trước khi scan. KPI sàn: ≥ 5/7.",
              links: [{ label: "Study4", url: "https://study4.com" }]
            }
          ]
        },
        {
          id: "w1_d2",
          dayLabel: "Thứ 3 · Ngày 2",
          date: "15/12",
          theme: "Trọng âm từ + Nghe Part 1 đầu tiên + Nhập môn Viết",
          kpiSummary: "Nghe Cam 12 T1 P1 ≥ 6/10 + Sửa 6 câu Viết",
          scoreInputs: [{ key: "l_c12_t1_p1", label: "Nghe Cam 12 T1 P1", max: 10, minPass: 6 }],
          blocks: [
            {
              id: "anki",
              time: "10:00 – 10:15",
              skill: "Từ vựng",
              title: "Ôn 10 thẻ Band 4.5 + đặt miệng 5 câu",
              detail: "Đọc to 5 câu thật về việc học CNTT tại VKU.",
              links: [{ label: "Mở tab Từ vựng", action: "tab:vocab" }]
            },
            {
              id: "speak",
              time: "10:15 – 10:40",
              skill: "Giọng & Nói",
              title: "Bài 2: Trọng âm từ + Speaking Part 1 (Teachers)",
              detail: "10p luyện nhấn cao-to-dài (im-POR-tant, tech-NO-lo-gy) + 15p nói chủ đề Teachers & Childhood Dreams.",
              links: [{ label: "Mở Bài 2 Giọng", action: "voice:v2" }, { label: "Gemini Live", url: "https://gemini.google.com" }]
            },
            {
              id: "listen",
              time: "10:40 – 11:05",
              skill: "Nghe",
              title: "Study4: Cam 12 – Test 1 – Listening Part 1",
              detail: "Nghe ĐÚNG 1 LẦN (10 câu). Chấm xong bật Transcript kiểm tra bẫy tự sửa lời và số. KPI sàn: ≥ 6/10.",
              links: [{ label: "Study4", url: "https://study4.com" }]
            },
            {
              id: "rw",
              time: "11:05 – 11:30",
              skill: "Viết",
              title: "Nhập môn Viết: Viết 6 câu số liệu Task 1",
              detail: "Đọc Luật Viết ở tab Nghe Lab & Nhập môn; viết 6 câu mô tả tăng/giảm đúng giới từ (from...to, by...%, at...%) gửi Antigravity chấm gắt.",
              links: [{ label: "Luật Viết", action: "tab:listening" }]
            }
          ]
        },
        {
          id: "w1_d3",
          dayLabel: "Thứ 4 · Ngày 3",
          date: "16/12",
          theme: "Nguyên âm ngắn/dài + Nối âm Nghe + Đọc Paraphrase",
          kpiSummary: "Đọc Cam 12 T1 P1 (8–13) ≥ 5/6 + 6 cặp Paraphrase",
          scoreInputs: [{ key: "r_c12_t1_p1b", label: "Đọc Cam 12 T1 P1 (8–13)", max: 6, minPass: 5 }],
          blocks: [
            {
              id: "anki",
              time: "10:00 – 10:15",
              skill: "Từ vựng",
              title: "Mở 10 thẻ Band 5.5 (Education & Technology)",
              detail: "Nạp academic performance, critical thinking skills, a double-edged sword, keep pace with.",
              links: [{ label: "Mở tab Từ vựng", action: "tab:vocab" }]
            },
            {
              id: "speak",
              time: "10:15 – 10:40",
              skill: "Giọng & Nói",
              title: "Bài 3: Nguyên âm ngắn vs dài (/ɪ/–/iː/, /æ/–/e/)",
              detail: "10p thu âm kiểm cặp âm dễ nhầm (live vs leave, bad vs bed) + 15p nói chủ đề Crowded Places.",
              links: [{ label: "Mở Bài 3 Giọng", action: "voice:v3" }, { label: "Gemini Live", url: "https://gemini.google.com" }]
            },
            {
              id: "listen",
              time: "10:40 – 11:05",
              skill: "Nghe",
              title: "Nghe Lab 2 + DailyDictation IELTS (2 bài)",
              detail: "Làm Lab 2 (Library Orientation) chú ý ONE WORD ONLY + chép 2 bài DailyDictation soi nối âm.",
              links: [{ label: "Mở Nghe Lab", action: "tab:listening" }, { label: "DailyDictation", url: "https://dailydictation.com" }]
            },
            {
              id: "rw",
              time: "11:05 – 11:30",
              skill: "Đọc",
              title: "Study4: Cam 12 – Test 1 – Passage 1 (8–13)",
              detail: "Làm nốt 6 câu cuối và rút ra ít nhất 6 cặp Keyword Paraphrase. KPI sàn: ≥ 5/6.",
              links: [{ label: "Study4", url: "https://study4.com" }]
            }
          ]
        },
        {
          id: "w1_d4",
          dayLabel: "Thứ 5 · Ngày 4",
          date: "17/12",
          theme: "4 Phụ âm gió + Nghe Part 1 nâng sàn + Overview Task 1",
          kpiSummary: "Nghe Cam 12 T2 P1 ≥ 7/10 + Nộp Intro & Overview T1",
          scoreInputs: [{ key: "l_c12_t2_p1", label: "Nghe Cam 12 T2 P1", max: 10, minPass: 7 }],
          blocks: [
            {
              id: "anki",
              time: "10:00 – 10:15",
              skill: "Từ vựng",
              title: "Ôn 20 thẻ (Band 4.5 + Band 5.5)",
              detail: "Thẻ nào khựng > 3 giây đánh dấu Cần ôn ngay.",
              links: [{ label: "Mở tab Từ vựng", action: "tab:vocab" }]
            },
            {
              id: "speak",
              time: "10:15 – 10:40",
              skill: "Giọng & Nói",
              title: "Bài 4: 4 phụ âm gió /θ/ /ð/ /ʃ/ /tʃ/ + Tech IT",
              detail: "10p luyện đặt lưỡi /θ/ /ð/ + 15p nói Prompt 4 (Tech & Career English) kể về đồ án Java OOP.",
              links: [{ label: "Mở Bài 4 Giọng", action: "voice:v4" }, { label: "Gemini Live", url: "https://gemini.google.com" }]
            },
            {
              id: "listen",
              time: "10:40 – 11:05",
              skill: "Nghe",
              title: "Study4: Cam 12 – Test 2 – Listening Part 1",
              detail: "Nghe 1 lần duy nhất; nâng sàn ≥ 7/10. Mở Transcript mổ câu sai.",
              links: [{ label: "Study4", url: "https://study4.com" }]
            },
            {
              id: "rw",
              time: "11:05 – 11:30",
              skill: "Viết",
              title: "Viết Intro + Overview cho Cam 12 T1 Task 1",
              detail: "Không viết Body, không chép số liệu vào Overview; gửi Antigravity chấm gắt & sửa câu lỗi.",
              links: [{ label: "Luật Task 1", action: "tab:listening" }]
            }
          ]
        },
        {
          id: "w1_d5",
          dayLabel: "Thứ 6 · Ngày 5",
          date: "18/12",
          theme: "Ngữ điệu lên/xuống + Thử sức Listening Part 2",
          kpiSummary: "Nghe T1 P2 ≥ 5/10 · Đọc T2 P1 ≥ 8/13 (22p)",
          scoreInputs: [
            { key: "l_c12_t1_p2", label: "Nghe Cam 12 T1 P2", max: 10, minPass: 5 },
            { key: "r_c12_t2_p1", label: "Đọc Cam 12 T2 P1", max: 13, minPass: 8 }
          ],
          blocks: [
            {
              id: "anki",
              time: "10:00 – 10:15",
              skill: "Từ vựng",
              title: "Mở 10 thẻ Band 6.0 (Học thuật & IT)",
              detail: "Nạp foster independent inquiry, cognitive overload, mitigate the risk of, streamline.",
              links: [{ label: "Mở tab Từ vựng", action: "tab:vocab" }]
            },
            {
              id: "speak",
              time: "10:15 – 10:40",
              skill: "Giọng & Nói",
              title: "Bài 5: Ngữ điệu & Ngắt cụm + Mở bài Cue Card",
              detail: "10p luyện lên giọng vế mở / xuống giọng cuối câu + 15p tập mở đầu Part 2 tự nhiên.",
              links: [{ label: "Mở Bài 5 Giọng", action: "voice:v5" }, { label: "Gemini Live", url: "https://gemini.google.com" }]
            },
            {
              id: "listen",
              time: "10:40 – 11:05",
              skill: "Nghe",
              title: "Study4: Cam 12 – Test 1 – Listening Part 2",
              detail: "Làm quen độc thoại giới thiệu & câu gây nhiễu. KPI sàn lần đầu: ≥ 5/10.",
              links: [{ label: "Study4", url: "https://study4.com" }]
            },
            {
              id: "rw",
              time: "11:05 – 11:30",
              skill: "Đọc",
              title: "Study4: Cam 12 – Test 2 – Passage 1 (bấm 22p)",
              detail: "Bật đồng hồ 25p trên thanh trên cùng; làm trọn 13 câu. KPI sàn: ≥ 8/13.",
              links: [{ label: "Study4", url: "https://study4.com" }]
            }
          ]
        },
        {
          id: "w1_d6",
          dayLabel: "Thứ 7 · Ngày 6",
          date: "19/12",
          theme: "Nối âm tự nhiên + Đoạn PEEL đầu tiên",
          kpiSummary: "Cue Card ≥ 1p30s + PEEL 90–110 chữ (≥ 2 cụm 5.5)",
          scoreInputs: [],
          blocks: [
            {
              id: "anki",
              time: "10:00 – 10:15",
              skill: "Từ vựng",
              title: "Ôn tổng lực 30 thẻ Tuần 1",
              detail: "Rà lại 3 tầng Band 4.5, 5.5, 6.0.",
              links: [{ label: "Mở tab Từ vựng", action: "tab:vocab" }]
            },
            {
              id: "speak",
              time: "10:15 – 10:40",
              skill: "Giọng & Nói",
              title: "Bài 6: Nối âm + Cue Card Computer Problem",
              detail: "10p luyện nối âm (work on, rely on, a lot of) + 15p nói trọn 1.5 phút Cue Card không ngắt lời.",
              links: [{ label: "Mở Bài 6 Giọng", action: "voice:v6" }, { label: "Gemini Live", url: "https://gemini.google.com" }]
            },
            {
              id: "listen",
              time: "10:40 – 11:05",
              skill: "Nghe",
              title: "BBC 6 Minute English tập mới nhất + chép 60s",
              detail: "Nghe toàn tập 6 phút lấy ý chính; chọn 60 giây giữa bài chép chính tả và Shadowing lại.",
              links: [{ label: "BBC 6 Min", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english" }]
            },
            {
              id: "rw",
              time: "11:05 – 11:30",
              skill: "Viết",
              title: "Viết 1 đoạn PEEL (90–110 chữ): Lợi ích của AI",
              detail: "Point → Explain → Example → Link. Dùng ít nhất 2 cụm Band 5.5 và không viết tắt.",
              links: [{ label: "Khung PEEL", action: "tab:listening" }]
            }
          ]
        },
        {
          id: "w1_d7",
          dayLabel: "Chủ nhật · Ngày 7",
          date: "20/12",
          theme: "Thu âm giọng thật + Sát hạch Tuần 1 & Nhận Tuần 2",
          kpiSummary: "Anki ≥ 85% + Có file ghi âm + Nộp báo cáo Antigravity",
          scoreInputs: [],
          blocks: [
            {
              id: "anki",
              time: "10:00 – 10:15",
              skill: "Từ vựng",
              title: "Kiểm tra sạch 30 thẻ Tuần 1 (≥ 85%)",
              detail: "Đảm bảo thuộc ít nhất 26/30 thẻ trước khi qua Tuần 2.",
              links: [{ label: "Mở tab Từ vựng", action: "tab:vocab" }]
            },
            {
              id: "speak",
              time: "10:15 – 10:40",
              skill: "Giọng & Nói",
              title: "THU ÂM GIỌNG THẬT (3–4p) trong Phòng Thu AI Speaking",
              detail: "Bật Mic đọc 3 câu Bài 1–2 + trả lời 2 câu Part 1 + 1.5p Cue Card → tải file + copy Gói Chấm AI Speaking gửi Antigravity.",
              links: [{ label: "Mở Phòng Thu", action: "voice:recorder" }]
            },
            {
              id: "listen",
              time: "10:40 – 11:05",
              skill: "Viết",
              title: "Viết đoạn PEEL 2: Tác hại phụ thuộc AI (90–110 chữ)",
              detail: "Hoàn thiện mặt đối lập để đủ cặp thân bài Task 2.",
              links: [{ label: "Khung PEEL", action: "tab:listening" }]
            },
            {
              id: "rw",
              time: "11:05 – 11:30",
              skill: "Chốt tuần",
              title: "Copy Báo cáo Tuần 1 gửi Antigravity chấm gắt",
              detail: "Nộp file ghi âm + 2 đoạn PEEL + điểm Study4 để chốt Band thật Tuần 1.",
              links: [{ label: "Copy Báo cáo", action: "copy:report" }]
            }
          ]
        }
      ]
    },
    {
      id: "w2",
      weekNumber: 2,
      title: "Tuần 2 · 21/12 – 27/12/2026",
      subtitle: "Ghép Full Task 1 đầu tiên + Cứng Part 1–2 Nghe · Chủ đề: Daily Life & Work/IT",
      days: [
        {
          id: "w2_d1",
          dayLabel: "Thứ 2 · Ngày 8",
          date: "21/12",
          theme: "Nạp 10 thẻ Daily/Work + Ghép Bài 1–2 Luyện Giọng",
          kpiSummary: "Đọc Cam 12 T3 P1 (1–7) ≥ 5/7",
          scoreInputs: [{ key: "r_c12_t3_p1a", label: "Đọc Cam 12 T3 P1 (1–7)", max: 7, minPass: 5 }],
          blocks: [
            { id: "anki", time: "10:00 – 10:15", skill: "Từ vựng", title: "10 thẻ Band 4.5 (Daily & Work/IT)", detail: "Học commute to, apply for an internship, fix a software bug, work under pressure.", links: [{ label: "Mở tab Từ vựng", action: "tab:vocab" }] },
            { id: "speak", time: "10:15 – 10:40", skill: "Giọng & Nói", title: "Ôn Âm cuối + Trọng âm + Part 1 (Daily Routine)", detail: "10p đọc câu mẫu Bài 1–2 giữ WPM ≥ 110 + 15p Gemini Live chủ đề Daily Routine.", links: [{ label: "Mở Phòng Thu", action: "voice:v1" }, { label: "Gemini Live", url: "https://gemini.google.com" }] },
            { id: "listen", time: "10:40 – 11:05", skill: "Nghe", title: "Nghe Lab 3 (Tech Workshop) + DailyDictation", detail: "Hoàn thành Lab 3 soi bẫy used to be & chính tả + 1 bài DailyDictation IELTS.", links: [{ label: "Mở Nghe Lab", action: "tab:listening" }, { label: "DailyDictation", url: "https://dailydictation.com" }] },
            { id: "rw", time: "11:05 – 11:30", skill: "Đọc", title: "Study4: Cam 12 – Test 3 – Passage 1 (1–7)", detail: "Luyện dạng True/False/Not Given không suy diễn ngoài bài. KPI sàn: ≥ 5/7.", links: [{ label: "Study4", url: "https://study4.com" }] }
          ]
        },
        {
          id: "w2_d2",
          dayLabel: "Thứ 3 · Ngày 9",
          date: "22/12",
          theme: "Part 1 Nghe nâng sàn 8/10 + Ghép Body Task 1 đầu tiên",
          kpiSummary: "Nghe Cam 12 T3 P1 ≥ 7/10 + Viết đủ 2 Body Task 1",
          scoreInputs: [{ key: "l_c12_t3_p1", label: "Nghe Cam 12 T3 P1", max: 10, minPass: 7 }],
          blocks: [
            { id: "anki", time: "10:00 – 10:15", skill: "Từ vựng", title: "Ôn 10 thẻ Band 4.5 Tuần 2", detail: "Đặt miệng 5 câu về thực tập và dự án phần mềm.", links: [{ label: "Mở tab Từ vựng", action: "tab:vocab" }] },
            { id: "speak", time: "10:15 – 10:40", skill: "Giọng & Nói", title: "Bài 3–4 Giọng + Part 1 Hometown & Weather", detail: "Sửa /θ/ /ð/ và nguyên âm dài + nói 15p công thức A.R.E.A trên Gemini Live.", links: [{ label: "Mở Bài 4 Giọng", action: "voice:v4" }, { label: "Gemini Live", url: "https://gemini.google.com" }] },
            { id: "listen", time: "10:40 – 11:05", skill: "Nghe", title: "Study4: Cam 12 – Test 3 – Listening Part 1", detail: "Nghe 1 lần duy nhất, mục tiêu ≥ 7–8/10.", links: [{ label: "Study4", url: "https://study4.com" }] },
            { id: "rw", time: "11:05 – 11:30", skill: "Viết", title: "Viết trọn 2 đoạn Body cho Cam 12 T1 Task 1", detail: "Ghép với Intro & Overview Tuần 1 thành bài Task 1 hoàn chỉnh (160+ chữ) nộp Antigravity.", links: [{ label: "Khung Task 1", action: "tab:listening" }] }
          ]
        },
        {
          id: "w2_d3",
          dayLabel: "Thứ 4 · Ngày 10",
          date: "23/12",
          theme: "Mở 10 thẻ Band 5.5 + Đọc Cam 12 T3 P1 (8–13)",
          kpiSummary: "Đọc Cam 12 T3 P1 (8–13) ≥ 5/6 + 6 paraphrase",
          scoreInputs: [{ key: "r_c12_t3_p1b", label: "Đọc Cam 12 T3 P1 (8–13)", max: 6, minPass: 5 }],
          blocks: [
            { id: "anki", time: "10:00 – 10:15", skill: "Từ vựng", title: "Mở 10 thẻ Band 5.5 (Daily & Work/IT)", detail: "Học stick to a daily routine, work-life balance, career prospects, meet tight deadlines.", links: [{ label: "Mở tab Từ vựng", action: "tab:vocab" }] },
            { id: "speak", time: "10:15 – 10:40", skill: "Giọng & Nói", title: "Shadowing Ngữ điệu + Cue Card Useful Invention", detail: "10p Shadowing Bài 5 + 15p nói Cue Card Forecast 2026 về 1 phát minh hữu ích.", links: [{ label: "Mở Bài 5 Giọng", action: "voice:v5" }, { label: "Gemini Live", url: "https://gemini.google.com" }] },
            { id: "listen", time: "10:40 – 11:05", skill: "Nghe", title: "Nghe Lab 4 (Part 2 Map/Tour) + DailyDictation", detail: "Làm Lab 4 trên web luyện nghe chỉ đường & paraphrase địa điểm.", links: [{ label: "Mở Nghe Lab", action: "tab:listening" }, { label: "DailyDictation", url: "https://dailydictation.com" }] },
            { id: "rw", time: "11:05 – 11:30", skill: "Đọc", title: "Study4: Cam 12 – Test 3 – Passage 1 (8–13)", detail: "Hoàn thành và trích 6 cặp Keyword Paraphrase.", links: [{ label: "Study4", url: "https://study4.com" }] }
          ]
        },
        {
          id: "w2_d4",
          dayLabel: "Thứ 5 · Ngày 11",
          date: "24/12",
          theme: "Nghe Part 2 Cam 12 + Ghép Full Task 2 đầu tiên",
          kpiSummary: "Nghe Cam 12 T2 P2 ≥ 6/10 + Full Task 2 (250+ chữ)",
          scoreInputs: [{ key: "l_c12_t2_p2", label: "Nghe Cam 12 T2 P2", max: 10, minPass: 6 }],
          blocks: [
            { id: "anki", time: "10:00 – 10:15", skill: "Từ vựng", title: "Ôn 20 thẻ Tuần 2 (Band 4.5 + 5.5)", detail: "Rà sạch các cụm hay sai giới từ.", links: [{ label: "Mở tab Từ vựng", action: "tab:vocab" }] },
            { id: "speak", time: "10:15 – 10:40", skill: "Giọng & Nói", title: "Bài 6 Nối âm + Tech IT Interview (Prompt 4)", detail: "Luyện trả lời câu hỏi phỏng vấn thực tập về Git, Java OOP và cách fix bug.", links: [{ label: "Mở Phòng Thu", action: "voice:v6" }, { label: "Gemini Live", url: "https://gemini.google.com" }] },
            { id: "listen", time: "10:40 – 11:05", skill: "Nghe", title: "Study4: Cam 12 – Test 2 – Listening Part 2", detail: "Nghe 1 lần duy nhất (≥ 6/10), mổ kỹ bẫy đánh lạc hướng.", links: [{ label: "Study4", url: "https://study4.com" }] },
            { id: "rw", time: "11:05 – 11:30", skill: "Viết", title: "Ghép Intro + 2 Body PEEL + Conclusion (Task 2)", detail: "Chưa cần ép 40p, mục tiêu đúng khung 4 đoạn, đủ 250+ chữ, ít nhất 3 cụm Band 5.5.", links: [{ label: "Khung Task 2", action: "tab:listening" }] }
          ]
        },
        {
          id: "w2_d5",
          dayLabel: "Thứ 6 · Ngày 12",
          date: "25/12",
          theme: "Mở 10 thẻ Band 6.0 + Reading Cam 12 T4 P1",
          kpiSummary: "Đọc Cam 12 T4 P1 ≥ 9/13 (20p)",
          scoreInputs: [{ key: "r_c12_t4_p1", label: "Đọc Cam 12 T4 P1", max: 13, minPass: 9 }],
          blocks: [
            { id: "anki", time: "10:00 – 10:15", skill: "Từ vựng", title: "Mở 10 thẻ Band 6.0 (Daily & Work/IT)", detail: "Nạp sedentary lifestyle, urban infrastructure, automate repetitive tasks, scalable architecture.", links: [{ label: "Mở tab Từ vựng", action: "tab:vocab" }] },
            { id: "speak", time: "10:15 – 10:40", skill: "Giọng & Nói", title: "Part 3 Phản biện O.R.E.C (Prompt 3)", detail: "Trả lời câu hỏi Part 3 về Work-Life Balance và AI thay thế công việc lặp lại.", links: [{ label: "Mở Prompt 3", action: "voice:recorder" }, { label: "Gemini Live", url: "https://gemini.google.com" }] },
            { id: "listen", time: "10:40 – 11:05", skill: "Nghe", title: "Study4: Cam 12 – Test 4 – Listening Part 1", detail: "Mục tiêu chạm ≥ 8/10 để khóa chắc Part 1.", links: [{ label: "Study4", url: "https://study4.com" }] },
            { id: "rw", time: "11:05 – 11:30", skill: "Đọc", title: "Study4: Cam 12 – Test 4 – Passage 1 (bấm 20p)", detail: "Bật đồng hồ đếm ngược; mục tiêu ≥ 9/13.", links: [{ label: "Study4", url: "https://study4.com" }] }
          ]
        },
        {
          id: "w2_d6",
          dayLabel: "Thứ 7 · Ngày 13",
          date: "26/12",
          theme: "Ghép Nghe 20 câu liên tiếp + Sửa lỗi Writing Tuần 2",
          kpiSummary: "Nghe P1+P2 ≥ 14/20",
          scoreInputs: [{ key: "l_c12_t4_p12", label: "Nghe Cam 12 T4 P1+2", max: 20, minPass: 14 }],
          blocks: [
            { id: "anki", time: "10:00 – 10:15", skill: "Từ vựng", title: "Ôn đủ 30 thẻ Tuần 2 + Rà thẻ khó Tuần 1", detail: "Kiểm tra tốc độ bật nghĩa dưới 2 giây.", links: [{ label: "Mở tab Từ vựng", action: "tab:vocab" }] },
            { id: "speak", time: "10:15 – 10:40", skill: "Giọng & Nói", title: "Tập nói Mock 4 phút chuẩn bị thu âm", detail: "Chú ý giữ hơi, không 'à, ờ', bật đủ âm cuối /s/ /t/ /d/.", links: [{ label: "Mở Phòng Thu", action: "voice:recorder" }] },
            { id: "listen", time: "10:40 – 11:05", skill: "Nghe", title: "Study4: Cam 12 – Test 4 – Part 1 + Part 2 (20 câu)", detail: "Làm liền mạch 20 câu không nghỉ; mục tiêu ≥ 14/20.", links: [{ label: "Study4", url: "https://study4.com" }] },
            { id: "rw", time: "11:05 – 11:30", skill: "Viết", title: "Tự sửa lỗi & Viết lại 1 bài Task 1 (25p)", detail: "Áp dụng bản sửa của Antigravity viết lại sạch 0 lỗi chia thì/giới từ.", links: [{ label: "Luật Viết", action: "tab:listening" }] }
          ]
        },
        {
          id: "w2_d7",
          dayLabel: "Chủ nhật · Ngày 14",
          date: "27/12",
          theme: "Thu âm Tuần 2 + Nộp sát hạch chốt 14 ngày",
          kpiSummary: "60 thẻ ≥ 85% + Có Audio Tuần 2 + Nộp Full T1 & T2",
          scoreInputs: [],
          blocks: [
            { id: "anki", time: "10:00 – 10:15", skill: "Từ vựng", title: "Kiểm tra tổng 60 thẻ (Tuần 1 + Tuần 2)", detail: "Mục tiêu ≥ 85% tầng Band 4.5.", links: [{ label: "Mở tab Từ vựng", action: "tab:vocab" }] },
            { id: "speak", time: "10:15 – 10:40", skill: "Giọng & Nói", title: "THU ÂM TUẦN 2 (4 phút): Part 1 + Cue Card + Part 3", detail: "Thu âm ngay trong Phòng Thu, bấm Copy Gói Chấm AI Speaking gửi cùng file.", links: [{ label: "Mở Phòng Thu", action: "voice:recorder" }] },
            { id: "listen", time: "10:40 – 11:05", skill: "Nghe", title: "BBC 6 Minute English mới nhất + chép 60s", detail: "Rèn tai nghe đều mỗi tuần không nghỉ.", links: [{ label: "BBC 6 Min", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english" }] },
            { id: "rw", time: "11:05 – 11:30", skill: "Chốt tuần", title: "Nộp trọn bộ Tuần 2 vào Antigravity", detail: "So sánh giọng nói Tuần 2 vs Tuần 1 và nhận Gói Tuần 3.", links: [{ label: "Copy Báo cáo", action: "copy:report" }] }
          ]
        }
      ]
    }
  ],

  voiceLessons: [
    {
      id: "v1",
      title: "Bài 1: Chữa nuốt âm cuối (Ending Sounds)",
      focus: "/s/ · /z/ · /t/ · /d/ · /ɪd/ · /k/ · /p/",
      rule: "Người Việt hay bỏ phụ âm cuối làm mất cả điểm Ngữ pháp lẫn Phát âm. Bật nhẹ hơi rõ ở cuối từ.",
      drills: [
        { text: "She works on three projects, fixes bugs, and helps students.", ipa: "/wɜːks/ · /ˈprɒdʒ.ekts/ · /ˈfɪk.sɪz/ · /helps/ · /ˈstjuː.dənts/", note: "Bật rõ -ks, -ts, -ɪz, -ps" },
        { text: "I worked late and needed a good laptop.", ipa: "/wɜːkt/ · /ˈniː.dɪd/ · /ɡʊd/ · /ˈlæp.tɒp/", note: "worked đọc /t/, needed đọc /ɪd/" }
      ]
    },
    {
      id: "v2",
      title: "Bài 2: Trọng âm từ (Word Stress)",
      focus: "Cao – To – Dài đúng âm tiết nhấn",
      rule: "Danh từ 2 âm tiết nhấn âm 1; động từ 2 âm tiết nhấn âm 2; -tion/-ic nhấn trước nó; -y/-gy/-ty nhấn âm 3 từ cuối.",
      drills: [
        { text: "University students need modern technology and useful information.", ipa: "/ˌjuː.nɪˈvɜː.sə.ti/ · /tekˈnɒl.ə.dʒi/ · /ˌɪn.fəˈmeɪ.ʃən/", note: "Nhấn mạnh VER, NOL, MA" },
        { text: "We should improve our daily project work.", ipa: "/ɪmˈpruːv/ · /ˈprɒdʒ.ekt/", note: "improve (V) nhấn 2; project (N) nhấn 1" }
      ]
    },
    {
      id: "v3",
      title: "Bài 3: Nguyên âm ngắn vs Nguyên âm dài",
      focus: "/ɪ/ vs /iː/ · /ʊ/ vs /uː/ · /æ/ vs /e/",
      rule: "Đọc sai độ dài nguyên âm làm người nghe nhầm sang từ khác (live vs leave, full vs fool, bad vs bed).",
      drills: [
        { text: "I live near the beach and leave early to eat.", ipa: "/lɪv/ vs /liːv/ · /biːtʃ/ · /iːt/", note: "live ngắn; leave và eat kéo dài" },
        { text: "That bad app crashed right before bedtime.", ipa: "/bæd/ · /æp/ vs /ˈbed.taɪm/", note: "bad/app mở rộng hàm lai a-e" }
      ]
    },
    {
      id: "v4",
      title: "Bài 4: Bốn phụ âm gió (/θ/ /ð/ /ʃ/ /tʃ/)",
      focus: "Đặt lưỡi giữa 2 răng & Chu môi thổi hơi",
      rule: "Không đọc /θ/ thành 'thờ' Việt và /ð/ thành 'dờ' Việt. Đưa nhẹ đầu lưỡi chạm mép răng trên rồi thổi hơi.",
      drills: [
        { text: "I think that this method helps both of them.", ipa: "/θɪŋk/ · /ðæt/ · /ðɪs/ · /ˈmeθ.əd/ · /bəʊθ/", note: "think/method/both không rung; that/this/them rung" },
        { text: "The teacher checked the information machine.", ipa: "/ˈtiː.tʃər/ · /tʃekt/ · /məˈʃiːn/", note: "Phân biệt /tʃ/ (teacher) và /ʃ/ (machine)" }
      ]
    },
    {
      id: "v5",
      title: "Bài 5: Ngữ điệu lên/xuống & Ngắt cụm",
      focus: "Đọc theo cụm 3–5 từ có nhịp thở",
      rule: "Hơi lên giọng cuối vế mở đầu và hạ giọng dứt khoát ở cuối câu khẳng định.",
      drills: [
        { text: "When I have free time, I usually listen to music, read tech blogs, and unwind.", ipa: "Ngắt: / time, / music, / blogs, /", note: "Lên nhẹ ở time, music, blogs; hạ giọng ở unwind" },
        { text: "To be honest, coding on a laptop is much faster than writing by hand.", ipa: "Ngắt: / honest, / laptop / hand.", note: "Nhấn vào faster và by hand" }
      ]
    },
    {
      id: "v6",
      title: "Bài 6: Nối âm cơ bản (Linking)",
      focus: "Phụ âm cuối + Nguyên âm đầu",
      rule: "Nối liền phụ âm cuối sang nguyên âm đầu từ tiếp theo để câu nói mượt và tăng điểm Fluency.",
      drills: [
        { text: "I ran into a technical issue while working on an app.", ipa: "ra-nin-tu-wə · wor-kin-on-ən-æp", note: "Nối ran_into_a và working_on_an_app" },
        { text: "Students rely on a lot of online tools.", ipa: "re-ly-o-nə · lɒ-təv", note: "Nối on_a và lot_of" }
      ]
    }
  ],

  speakingDrills: [
    {
      id: "sd1",
      part: "Part 1 (Forecast 2026)",
      title: "Typing vs Handwriting",
      question: "Do you prefer typing on a keyboard or writing by hand? Why? Have your writing habits changed since entering university?",
      targetPhrases: ["save a great deal of time", "take notes by hand", "streamline my workflow"],
      hint: "Dùng A.R.E.A: Trả lời thích gõ phím khi code/viết luận vì nhanh, nhưng vẫn ghi tay công thức toán để nhớ lâu."
    },
    {
      id: "sd2",
      part: "Part 1 (Forecast 2026)",
      title: "Teachers & Learning",
      question: "Did you have a favorite teacher at school? What makes a good university lecturer in your opinion?",
      targetPhrases: ["foster independent inquiry", "pedagogical approach", "hands-on experience"],
      hint: "Kể về 1 thầy/cô dạy dễ hiểu, khuyến khích sinh viên tự tìm tòi thay vì chỉ đọc slide."
    },
    {
      id: "sd3",
      part: "Part 2 (Cue Card · 2 phút)",
      title: "A Problem With a Computer / Device",
      question: "Describe a time you had a problem using a computer or another electronic device. You should say: when it happened, what the problem was, how you solved it, and how you felt.",
      targetPhrases: ["run into a technical issue", "narrow down the root cause", "troubleshoot an error", "meet tight deadlines"],
      hint: "Bối cảnh thật: Laptop lag/lỗi MySQL ngay sát hạn nộp đồ án Java OOP -> kiểm tra error log -> sửa kịp và thở phào."
    },
    {
      id: "sd4",
      part: "Part 2 (Cue Card · 2 phút)",
      title: "A Useful Invention",
      question: "Describe an invention that has changed daily life in a positive way. Say: what it is, how people use it, why it is important, and whether it has any drawbacks.",
      targetPhrases: ["be widely adopted across", "a double-edged sword", "bridge the gap between", "save a great deal of time"],
      hint: "Chọn Cloud Storage hoặc AI Coding Assistants — gắn với cuộc sống sinh viên CNTT."
    },
    {
      id: "sd5",
      part: "Part 3 (Thảo luận · O.R.E.C)",
      title: "AI & University Students",
      question: "Many students rely heavily on AI tools for their studies. Do you think the benefits outweigh the drawbacks?",
      targetPhrases: ["rely heavily on", "a double-edged sword", "critical thinking skills", "drawbacks outweigh the benefits"],
      hint: "O.R.E.C: Công cụ tốt nếu dùng để giải thích lỗi, nhưng hại tư duy phản biện nếu copy nguyên bài."
    },
    {
      id: "sd6",
      part: "Tech & Career English",
      title: "IT Internship Interview",
      question: "Tell me about a software project you are building. What technical challenge did you face and how did you collaborate with your team?",
      targetPhrases: ["gain practical exposure to", "collaborate with teammates", "scalable architecture", "deploy a production build"],
      hint: "Giới thiệu VKU-EV-Charging-Swap-Manager (Java Swing + MySQL JDBC), tách lớp model/service/GUI."
    }
  ],

  prompts: [
    {
      id: "p1",
      title: "Prompt 1: IELTS Speaking Part 1 Examiner (5–10p)",
      tag: "Dùng hằng ngày · Ngắt ngắn dưới 60 từ",
      content: `Act as a strict IELTS Speaking Examiner. My current level is Band 4.0 and my target is Band 6.0 (especially fixing pronunciation and ending sounds).
Rules:
1. Ask ONE Part 1 question at a time. Wait for my spoken answer.
2. Keep your response under 60 words.
3. After each answer, give 3 quick lines:
   - Point out 1 pronunciation mistake (missing ending sounds /s/, /t/, /d/ or wrong word stress) or grammar mistake I made.
   - Give 1 natural Band 6.0 version of MY exact idea (2–3 sentences).
   - Ask me to repeat that improved version once before moving on.
Start now with Question 1 on: Typing vs Handwriting.`
    },
    {
      id: "p2",
      title: "Prompt 2: IELTS Speaking Part 2 Cue Card (10p)",
      tag: "Nói liền 1.5–2 phút không ngắt lời",
      content: `Let's practice IELTS Speaking Part 2. My goal is Band 5.5–6.0.
1. Give me ONE current IELTS Part 2 Cue Card (e.g., a computer problem or a useful invention).
2. Say "Your 1-minute prep starts now" and wait until I say "Ready".
3. Listen for 1.5 to 2 minutes WITHOUT interrupting until I say "I'm done".
4. Grade me strictly on Fluency, Vocabulary, Grammar, and Pronunciation (0.5 stricter than real test).
5. Point out my top 3 mistakes and rewrite a clean Band 6.0 version of MY story (~150 words) so I can shadow it.`
    },
    {
      id: "p3",
      title: "Prompt 3: IELTS Speaking Part 3 & Phản biện O.R.E.C",
      tag: "Rèn tư duy lập luận Band 6.0",
      content: `Act as an IELTS Speaking Part 3 examiner. Train me to answer using O.R.E.C (Opinion -> Reason -> Example -> Contrast).
1. Ask ONE Part 3 question about AI in education, technology, or work-life balance.
2. Wait for my answer. If shorter than 3 sentences, push me with "Why?" or "Can you give an example?".
3. Correct my top 2 mistakes and show one 3-sentence Band 6.5 model answer. Start with Question 1.`
    },
    {
      id: "p4",
      title: "Prompt 4: Real-World Tech & Career English (Dân CNTT)",
      tag: "Giao tiếp & phỏng vấn IT thực chiến",
      content: `Let's do a 10-minute practical English conversation for an IT student in Vietnam. Roleplay as a senior software engineer interviewing me.
Ask ONE question at a time about my Java OOP / MySQL project, debugging, or teamwork.
Keep turns under 50 words. Whenever I translate word-for-word from Vietnamese, pause briefly, give me the natural phrase engineers use, let me repeat it, and continue.`
    }
  ],

  listeningLabs: [
    {
      id: "lab1",
      title: "Lab 1 (Part 1): Đăng ký CLB Tiếng Anh VKU",
      level: "Mức 4.5 · Bẫy đánh vần, đổi số & used to",
      instruction: "Hoàn thành phiếu đăng ký bằng KHÔNG QUÁ 1 TỪ VÀ/HOẶC 1 CON SỐ (ONE WORD AND/OR A NUMBER).",
      dialogue: [
        { speaker: "F", text: "Good morning, VKU English Club. Can I take your surname to register?" },
        { speaker: "M", text: "Sure, my name is Tran Minh Duc. Wait—some people add two Ns, so let me spell it: T-R-A-N." },
        { speaker: "F", text: "Got it, T-R-A-N. And is your phone number 0905 415 820?" },
        { speaker: "M", text: "Almost, it is 0905 450 820, not 415. Also, is the monthly fee still 50,000 dong?" },
        { speaker: "F", text: "It used to be 50,000, but this semester it is 35,000 dong for freshmen. We meet every Thursday evening in the main library." }
      ],
      questions: [
        { id: "q1", prompt: "1. Surname: __________", answers: ["tran"], explain: "Bẫy tự đính chính chữ cái: T-R-A-N (không phải 2 chữ N)." },
        { id: "q2", prompt: "2. Phone number: 0905 __________ 820", answers: ["450"], explain: "Bẫy số -teen/-ty: người nói đính chính '450, not 415'." },
        { id: "q3", prompt: "3. Current monthly fee: __________ dong", answers: ["35000", "35,000", "35.000"], explain: "Bẫy 'used to be 50,000', nhưng học kỳ này là 35,000." },
        { id: "q4", prompt: "4. Meeting location: the main __________", answers: ["library"], explain: "Nghe danh từ số ít đúng giới hạn 1 từ: library." }
      ]
    },
    {
      id: "lab2",
      title: "Lab 2 (Part 1): Hướng dẫn Thư viện Đại học",
      level: "Mức 4.5–5.0 · Bẫy đổi ngày & số lượng",
      instruction: "Điền ĐÚNG 1 TỪ HOẶC 1 CON SỐ (ONE WORD OR A NUMBER).",
      dialogue: [
        { speaker: "M", text: "Welcome to the university library orientation. First-year students usually think they can only borrow 3 books, right?" },
        { speaker: "F", text: "Yes, isn't 3 the limit?" },
        { speaker: "M", text: "Actually, we increased the limit last month—undergraduates can now borrow 6 books for up to two weeks." },
        { speaker: "F", text: "Great! Are the quiet study rooms on the second floor?" },
        { speaker: "M", text: "Those are for group discussions. If you want total silence, go up to the third floor. Just remember to bring your student card, because we no longer accept paper forms." }
      ],
      questions: [
        { id: "q1", prompt: "1. Maximum books undergraduates can borrow: __________", answers: ["6", "six"], explain: "Bẫy thông tin cũ (3 books), đáp án mới tăng lên 6." },
        { id: "q2", prompt: "2. Loan period: two __________", answers: ["weeks"], explain: "Bắt buộc có chữ -s số nhiều (weeks) sau 'two'; viết 'week' bị 0đ." },
        { id: "q3", prompt: "3. Quiet study rooms are on the __________ floor.", answers: ["third", "3rd"], explain: "Bẫy tầng 2 là group discussions; quiet rooms ở third floor." },
        { id: "q4", prompt: "4. Required item to enter: student __________", answers: ["card"], explain: "Paraphrase & phủ định: không nhận paper forms, cần student card." }
      ]
    },
    {
      id: "lab3",
      title: "Lab 3 (Part 1): Đăng ký Hội thảo Công nghệ",
      level: "Mức 5.0 · Bẫy paraphrase & chính tả",
      instruction: "Điền KHÔNG QUÁ 2 TỪ VÀ/HOẶC 1 CON SỐ.",
      dialogue: [
        { speaker: "F", text: "Hello, I would like to sign up for Saturday's AI Coding Workshop." },
        { speaker: "M", text: "Sorry, Saturday is already full, so we opened an extra session on Sunday morning at 9:30." },
        { speaker: "F", text: "Sunday at 9:30 works for me. Do I need to bring my own charger or laptop?" },
        { speaker: "M", text: "The lab computers have everything installed, though you should bring a notebook for quick sketches. And to cover snacks, there is a small deposit of 20 dollars, paid at the reception desk." }
      ],
      questions: [
        { id: "q1", prompt: "1. Day of the available session: __________", answers: ["sunday"], explain: "Bẫy Saturday đã đầy (full), chuyển sang Sunday." },
        { id: "q2", prompt: "2. Start time: __________", answers: ["9:30", "9.30"], explain: "Nghe chính xác giờ bắt đầu 9:30." },
        { id: "q3", prompt: "3. Item participants should bring: a __________", answers: ["notebook"], explain: "Paraphrase: không cần laptop/charger, nên mang 'a notebook'." },
        { id: "q4", prompt: "4. Snack deposit: $__________", answers: ["20", "twenty"], explain: "Ký hiệu $ đã đứng trước chỗ trống nên chỉ điền số 20." }
      ]
    },
    {
      id: "lab4",
      title: "Lab 4 (Part 2): Giới thiệu Khu Sáng tạo Campus",
      level: "Mức 5.5 · Bẫy độc thoại & Paraphrase vị trí",
      instruction: "Điền ĐÚNG 1 TỪ cho mỗi chỗ trống (ONE WORD ONLY).",
      dialogue: [
        { speaker: "M", text: "Good afternoon everyone, and welcome to our new Campus Innovation Hub. Before we go inside, let me give you a quick tour." },
        { speaker: "M", text: "On your left, right beside the main entrance, is the coffee counter—students often grab a drink there before heading to the labs. Directly opposite the entrance, you will see a glass wall leading into our Robotics Room, where engineering teams test prototypes." },
        { speaker: "M", text: "Earlier this year, we planned to put the 3D printers upstairs, but because the machines are quite heavy, they are now located in the basement. Finally, remember that eating is strictly forbidden inside the computer labs, though water bottles with caps are permitted." }
      ],
      questions: [
        { id: "q1", prompt: "1. Next to the main entrance on the left: the __________ counter", answers: ["coffee"], explain: "Paraphrase 'right beside' = next to." },
        { id: "q2", prompt: "2. Across from the entrance: the __________ Room", answers: ["robotics"], explain: "Paraphrase 'Directly opposite' = Across from." },
        { id: "q3", prompt: "3. Current location of 3D printers: in the __________", answers: ["basement"], explain: "Bẫy kế hoạch cũ (upstairs), hiện tại đặt ở basement." },
        { id: "q4", prompt: "4. Allowed inside computer labs: capped __________ bottles", answers: ["water"], explain: "Eating bị cấm, chỉ water bottles with caps được phép." }
      ]
    }
  ],

  vocabCards: [
    // Tuần 1 — Band 4.5 (10)
    { id: "v01", band: "4.5", topic: "Education", term: "major in (something)", headword: "major", gap: "I __________ Information Technology at VKU.", ipa: "/ˈmeɪ.dʒər ɪn/", meaning: "học chuyên ngành gì (không nói 'study major')", example: "I am majoring in Software Engineering at VKU.", usage: "Speaking Part 1 (Work/Study)" },
    { id: "v02", band: "4.5", topic: "Education", term: "keep up with (deadlines)", headword: "deadline", gap: "It is hard to __________ heavy assignments before finals.", ipa: "/kiːp ʌp wɪð/", meaning: "theo kịp tiến độ, bài vở", example: "I make a daily checklist to keep up with university deadlines.", usage: "Speaking Part 1–2 & Writing T2" },
    { id: "v03", band: "4.5", topic: "Education", term: "concentrate on (doing sth)", headword: "concentrate", gap: "Loud cafes make it difficult to __________ reading passages.", ipa: "/ˈkɒn.sən.treɪt ɒn/", meaning: "tập trung vào (bắt buộc giới từ ON)", example: "Turning off notifications helps me concentrate on my Java project.", usage: "Speaking Part 1 (Crowded places)" },
    { id: "v04", band: "4.5", topic: "Education", term: "prepare for (an exam)", headword: "prepare", gap: "We have two weeks left to __________ the final test.", ipa: "/prɪˈpeər fɔːr/", meaning: "chuẩn bị cho (bắt buộc giới từ FOR)", example: "Students need quiet spaces to prepare for upcoming exams.", usage: "Speaking & Writing (tránh 'prepare the exam')" },
    { id: "v05", band: "4.5", topic: "Education", term: "take notes by hand", headword: "handwriting", gap: "Many learners remember lectures better when they __________.", ipa: "/teɪk nəʊts baɪ hænd/", meaning: "ghi chép bằng tay", example: "Although typing is faster, I still take notes by hand during math class.", usage: "Speaking Part 1 (Typing vs Handwriting)" },
    { id: "v06", band: "4.5", topic: "Technology", term: "rely on (something)", headword: "rely", gap: "Many students __________ smartphones for quick translation.", ipa: "/rɪˈlaɪ ɒn/", meaning: "phụ thuộc / dựa vào (giới từ ON)", example: "Learners should not rely on machine translation all the time.", usage: "Writing Task 2 & Speaking Part 1–3" },
    { id: "v07", band: "4.5", topic: "Technology", term: "search for information", headword: "information", gap: "Online databases make it much faster to __________.", ipa: "/sɜːtʃ fɔːr ˌɪn.fəˈmeɪ.ʃən/", meaning: "tìm kiếm thông tin (information KHÔNG có -s)", example: "Engineers often search for information in official documentation.", usage: "Speaking & Writing" },
    { id: "v08", band: "4.5", topic: "Technology", term: "run into a technical issue", headword: "technical", gap: "Last week I __________ while submitting my project online.", ipa: "/rʌn ˈɪn.tuː ə ˈtek.nɪ.kəl ˈɪʃ.uː/", meaning: "gặp sự cố kỹ thuật", example: "I ran into a technical issue when my laptop froze before the deadline.", usage: "Speaking Part 2 (Computer problem)" },
    { id: "v09", band: "4.5", topic: "Technology", term: "save a great deal of time", headword: "keyboard", gap: "Keyboard shortcuts help programmers __________.", ipa: "/seɪv ə ɡreɪt diːl ɒv taɪm/", meaning: "tiết kiệm rất nhiều thời gian", example: "Typing essays on a laptop helps students save a great deal of time.", usage: "Speaking Part 1–3 & Writing T2" },
    { id: "v10", band: "4.5", topic: "Technology", term: "get distracted by", headword: "distract", gap: "Young users easily __________ social media alerts.", ipa: "/ɡet dɪˈstræk.tɪd baɪ/", meaning: "bị xao nhãng bởi", example: "I often get distracted by phone notifications while studying.", usage: "Speaking Part 1–3 & Writing T2" },
    // Tuần 2 — Band 4.5 (10)
    { id: "v31", band: "4.5", topic: "Daily", term: "commute to school / work", headword: "commute", gap: "It takes me 20 minutes to __________ every morning.", ipa: "/kəˈmjuːt tuː/", meaning: "đi lại hằng ngày giữa nhà và trường/chỗ làm", example: "Many students commute to campus by motorbike or bus.", usage: "Speaking Part 1 (Daily routine / Hometown)" },
    { id: "v32", band: "4.5", topic: "Daily", term: "hang out with friends", headword: "friends", gap: "On weekends, I like to __________ at a quiet cafe.", ipa: "/hæŋ aʊt wɪð/", meaning: "đi chơi, tụ tập cùng bạn bè", example: "I prefer to hang out with close friends rather than go to noisy parties.", usage: "Speaking Part 1 (Crowded places)" },
    { id: "v33", band: "4.5", topic: "Daily", term: "run errands", headword: "errand", gap: "Saturday morning is when I usually __________ for my family.", ipa: "/rʌn ˈer.əndz/", meaning: "đi làm việc vặt (mua đồ, gửi đồ)", example: "Before studying, I had to run a few errands near my house.", usage: "Speaking Part 1–2 (Daily life)" },
    { id: "v34", band: "4.5", topic: "Daily", term: "take a short break", headword: "break", gap: "After coding for two hours, I always __________ to rest my eyes.", ipa: "/teɪk ə ʃɔːt breɪk/", meaning: "nghỉ giải lao ngắn", example: "It helps to take a short break between Pomodoro sessions.", usage: "Speaking Part 1 (Daily routine)" },
    { id: "v35", band: "4.5", topic: "Daily", term: "feel exhausted after", headword: "exhausted", gap: "I often __________ a whole day of classes and lab work.", ipa: "/fiːl ɪɡˈzɔː.stɪd/", meaning: "cảm thấy kiệt sức sau (thay cho 'very tired')", example: "I usually feel exhausted after back-to-back lectures.", usage: "Speaking Part 1–2" },
    { id: "v36", band: "4.5", topic: "Work_IT", term: "apply for an internship", headword: "internship", gap: "Next summer, I plan to __________ at a local software company.", ipa: "/əˈplaɪ fɔːr ən ˈɪn.tɜːn.ʃɪp/", meaning: "nộp đơn xin thực tập (giới từ FOR)", example: "Learning English early helps me apply for an internship with confidence.", usage: "Speaking Part 1 & Tech Career" },
    { id: "v37", band: "4.5", topic: "Work_IT", term: "work under pressure", headword: "pressure", gap: "Developers often have to __________ when a release deadline is close.", ipa: "/wɜːk ˈʌn.dər ˈpreʃ.ər/", meaning: "làm việc dưới áp lực (giới từ UNDER)", example: "Group projects taught me how to work under pressure calmly.", usage: "Speaking & Phỏng vấn IT" },
    { id: "v38", band: "4.5", topic: "Work_IT", term: "fix a software bug", headword: "software", gap: "I spent two hours trying to __________ in my Java database code.", ipa: "/fɪks ə ˈsɒft.weər bʌɡ/", meaning: "sửa lỗi phần mềm", example: "Reading the error log carefully makes it faster to fix a software bug.", usage: "Speaking Part 2 (Computer problem)" },
    { id: "v39", band: "4.5", topic: "Work_IT", term: "collaborate with teammates", headword: "collaborate", gap: "Git makes it easier to __________ on the same codebase.", ipa: "/kəˈlæb.ə.reɪt wɪð/", meaning: "phối hợp làm việc cùng đồng đội", example: "In university labs, we learn to collaborate with teammates effectively.", usage: "Speaking Part 1–3 & Work" },
    { id: "v40", band: "4.5", topic: "Work_IT", term: "gain working experience", headword: "experience", gap: "Part-time jobs help students __________ before graduation.", ipa: "/ɡeɪn ˈwɜː.kɪŋ ɪkˈspɪə.ri.əns/", meaning: "tích lũy kinh nghiệm làm việc (không có -s)", example: "Volunteering is another way to gain working experience.", usage: "Writing Task 2 & Speaking Part 3" },
    // Tuần 1 — Band 5.5 (10)
    { id: "v11", band: "5.5", topic: "Education", term: "academic performance", headword: "academic", gap: "Poor sleep can negatively affect a student's __________.", ipa: "/ˌæk.əˈdem.ɪk pəˈfɔː.məns/", meaning: "kết quả / thành tích học tập", example: "Overusing AI shortcuts may weaken students' long-term academic performance.", usage: "Writing Task 2 & Reading Cam" },
    { id: "v12", band: "5.5", topic: "Education", term: "critical thinking skills", headword: "critical", gap: "Copying ready-made answers prevents learners from building __________.", ipa: "/ˈkrɪt.ɪ.kəl ˈθɪŋ.kɪŋ skɪlz/", meaning: "kỹ năng tư duy phản biện", example: "Group discussions play a key role in developing critical thinking skills.", usage: "Writing Task 2 & Speaking Part 3" },
    { id: "v13", band: "5.5", topic: "Education", term: "bridge the gap between A and B", headword: "bridge", gap: "Coding projects help __________ classroom theory and real practice.", ipa: "/brɪdʒ ðə ɡæp/", meaning: "thu hẹp khoảng cách giữa A và B", example: "Internships help undergraduates bridge the gap between theory and workplace skills.", usage: "Writing Task 2 & Speaking Part 2–3" },
    { id: "v14", band: "5.5", topic: "Education", term: "curriculum / syllabus", headword: "curriculum", gap: "Schools should update the __________ to include digital literacy.", ipa: "/kəˈrɪk.jə.ləm/", meaning: "chương trình học / đề cương môn học", example: "Practical AI literacy should be added to the university curriculum.", usage: "Reading Paraphrase & Writing Task 2" },
    { id: "v15", band: "5.5", topic: "Education", term: "self-directed learning", headword: "learning", gap: "Online platforms encourage __________ outside the classroom.", ipa: "/ˌself.daɪˈrek.tɪd ˈlɜː.nɪŋ/", meaning: "việc tự học chủ động", example: "Consistency is the hardest part of self-directed learning.", usage: "Reading & Writing Task 2" },
    { id: "v16", band: "5.5", topic: "Technology", term: "a double-edged sword", headword: "sword", gap: "Generative AI is often considered __________ for learners.", ipa: "/ə ˌdʌb.əl.edʒd ˈsɔːd/", meaning: "con dao hai lưỡi (vừa lợi vừa hại)", example: "Automated coding assistants are a double-edged sword for beginners.", usage: "Speaking Part 3 & Writing Task 2" },
    { id: "v17", band: "5.5", topic: "Technology", term: "keep pace with (changes)", headword: "pace", gap: "Teachers must adapt quickly to __________ modern technology.", ipa: "/kiːp peɪs wɪð/", meaning: "theo kịp tốc độ phát triển của", example: "IT students have to read constantly to keep pace with new frameworks.", usage: "Reading Cam & Phỏng vấn IT" },
    { id: "v18", band: "5.5", topic: "Technology", term: "pose a threat to", headword: "threat", gap: "Unverified apps can __________ personal data security.", ipa: "/pəʊz ə θret tuː/", meaning: "gây ra mối đe dọa đối với", example: "Weak passwords pose a serious threat to user privacy.", usage: "Writing Task 2 & Speaking Part 3" },
    { id: "v19", band: "5.5", topic: "Technology", term: "narrow down (options)", headword: "narrow", gap: "Checking error logs helped me __________ the root cause quickly.", ipa: "/ˈnær.əʊ daʊn/", meaning: "thu hẹp phạm vi (lựa chọn / nguyên nhân)", example: "Underlining keywords helps you narrow down the answer in Reading.", usage: "Speaking Part 2 & Reading" },
    { id: "v20", band: "5.5", topic: "Technology", term: "drawbacks outweigh the benefits", headword: "drawback", gap: "When students stop thinking, the __________ of automation.", ipa: "/ˈdrɔː.bæks ˌaʊtˈweɪ/", meaning: "mặt hại lớn hơn mặt lợi", example: "Some teachers argue that the drawbacks outweigh the benefits if AI writes full essays.", usage: "Writing Task 2" },
    // Tuần 2 — Band 5.5 (10)
    { id: "v41", band: "5.5", topic: "Daily", term: "stick to a daily routine", headword: "routine", gap: "It takes strong discipline to __________ at 10 a.m. every day.", ipa: "/stɪk tuː ə ˈdeɪ.li ruːˈtiːn/", meaning: "bám sát lịch sinh hoạt hằng ngày", example: "When I stick to a daily routine, my listening improves noticeably.", usage: "Speaking Part 1–2 & Writing T2" },
    { id: "v42", band: "5.5", topic: "Daily", term: "work-life balance", headword: "balance", gap: "Long commuting hours can easily ruin a person's __________.", ipa: "/ˌwɜːk.laɪf ˈbæl.əns/", meaning: "sự cân bằng giữa công việc và cuộc sống", example: "Remote work allows many engineers to maintain a healthier work-life balance.", usage: "Writing Task 2 & Speaking Part 3" },
    { id: "v43", band: "5.5", topic: "Daily", term: "hectic schedule", headword: "hectic", gap: "Despite my __________, I still spare 90 minutes for English.", ipa: "/ˈhek.tɪk ˈʃed.juːl/", meaning: "lịch trình bận rộn, dày đặc (thay cho 'very busy')", example: "Students with a hectic schedule need clear daily priorities.", usage: "Speaking Part 1–2" },
    { id: "v44", band: "5.5", topic: "Daily", term: "a sense of belonging", headword: "belonging", gap: "Local clubs give freshmen __________ at a new university.", ipa: "/ə sens ɒv bɪˈlɒŋ.ɪŋ/", meaning: "cảm giác gắn kết, thuộc về một tập thể", example: "Living in a friendly neighborhood creates a sense of belonging.", usage: "Speaking Part 2–3 & Reading Cam" },
    { id: "v45", band: "5.5", topic: "Daily", term: "cost of living", headword: "cost", gap: "The __________ in Da Nang is much lower than in Ho Chi Minh City.", ipa: "/kɒst ɒv ˈlɪv.ɪŋ/", meaning: "chi phí sinh hoạt", example: "Rising cost of living forces many young people to share apartments.", usage: "Speaking Part 1 & Writing T2" },
    { id: "v46", band: "5.5", topic: "Work_IT", term: "career prospects", headword: "prospect", gap: "Fluent English significantly boosts a graduate's __________.", ipa: "/kəˈrɪər ˈprɒs.pekts/", meaning: "triển vọng nghề nghiệp", example: "Internships and real projects open up better career prospects.", usage: "Writing Task 2 & Speaking Part 3" },
    { id: "v47", band: "5.5", topic: "Work_IT", term: "meet tight deadlines", headword: "tight", gap: "Good planning helped our team __________ without burning out.", ipa: "/miːt taɪt ˈded.laɪnz/", meaning: "hoàn thành đúng hạn chót gấp gáp", example: "Software developers frequently have to meet tight deadlines.", usage: "Speaking Part 2–3 & Phỏng vấn IT" },
    { id: "v48", band: "5.5", topic: "Work_IT", term: "high-demand skill", headword: "demand", gap: "Data analysis has become a __________ across many industries.", ipa: "/haɪ dɪˈmɑːnd skɪl/", meaning: "kỹ năng đang được săn đón cao", example: "Problem-solving remains a high-demand skill even in the AI era.", usage: "Writing Task 2 & Career" },
    { id: "v49", band: "5.5", topic: "Work_IT", term: "troubleshoot an error", headword: "troubleshoot", gap: "My mentor taught me how to __________ step by step.", ipa: "/ˈtrʌb.əl.ʃuːt ən ˈer.ər/", meaning: "dò tìm và xử lý lỗi kỹ thuật", example: "Learning to read stack traces helps you troubleshoot an error faster.", usage: "Speaking Part 2 & Phỏng vấn IT" },
    { id: "v50", band: "5.5", topic: "Work_IT", term: "job satisfaction", headword: "satisfaction", gap: "A supportive team often matters more for __________ than salary alone.", ipa: "/dʒɒb ˌsæt.ɪsˈfæk.ʃən/", meaning: "sự hài lòng trong công việc", example: "Seeing users benefit from my app gives me real job satisfaction.", usage: "Writing Task 2 & Speaking Part 3" },
    // Tuần 1 — Band 6.0 (10)
    { id: "v21", band: "6.0", topic: "Education", term: "foster independent inquiry", headword: "foster", gap: "Good mentors __________ rather than giving away answers.", ipa: "/ˈfɒs.tər ˌɪn.dɪˈpen.dənt ˈɪn.kwə.ri/", meaning: "nuôi dưỡng khả năng tự tìm tòi độc lập", example: "Well-designed assignments foster independent inquiry among university students.", usage: "Writing Task 2 & Reading Cam 19–20" },
    { id: "v22", band: "6.0", topic: "Education", term: "rote memorization", headword: "memorization", gap: "Modern exams are moving away from __________ toward problem-solving.", ipa: "/rəʊt ˌmem.ə.raɪˈzeɪ.ʃən/", meaning: "việc học vẹt máy móc", example: "Learning vocabulary in real contexts beats rote memorization.", usage: "Writing Task 2 & Speaking Part 3" },
    { id: "v23", band: "6.0", topic: "Education", term: "cognitive overload", headword: "cognitive", gap: "Switching between ten browser tabs causes __________.", ipa: "/ˈkɒɡ.nə.tɪv ˈəʊ.və.ləʊd/", meaning: "quá tải nhận thức / quá tải đầu óc", example: "Cramming all skills into one night leads to cognitive overload.", usage: "Reading Cam 19–20 & Writing T2" },
    { id: "v24", band: "6.0", topic: "Education", term: "pedagogical approach", headword: "pedagogical", gap: "Interactive labs represent a more effective __________.", ipa: "/ˌped.əˈɡɒdʒ.ɪ.kəl əˈprəʊtʃ/", meaning: "phương pháp sư phạm / cách giảng dạy", example: "Combining theory with live coding is a practical pedagogical approach.", usage: "Reading Passage 2–3 & Writing T2" },
    { id: "v25", band: "6.0", topic: "Education", term: "gain practical exposure to", headword: "exposure", gap: "Side projects allow students to __________ real software workflows.", ipa: "/ɡeɪn ˈpræk.tɪ.kəl ɪkˈspəʊ.ʒər/", meaning: "được tiếp xúc, cọ xát thực tế với", example: "Building a Java desktop app gave me practical exposure to database design.", usage: "Speaking & Phỏng vấn thực tập IT" },
    { id: "v26", band: "6.0", topic: "Technology", term: "be widely adopted across", headword: "adopt", gap: "Automated testing tools have __________ software companies.", ipa: "/ˈwaɪd.li əˈdɒp.tɪd/", meaning: "được áp dụng rộng rãi khắp", example: "Cloud services are widely adopted across both startups and universities.", usage: "Reading Paraphrase & Writing T2" },
    { id: "v27", band: "6.0", topic: "Technology", term: "mitigate the risk of", headword: "mitigate", gap: "Daily backups help __________ permanent data loss.", ipa: "/ˈmɪt.ɪ.ɡeɪt ðə rɪsk ɒv/", meaning: "giảm thiểu nguy cơ của", example: "Setting clear rules helps schools mitigate the risk of academic cheating.", usage: "Writing T2 & Tech communication" },
    { id: "v28", band: "6.0", topic: "Technology", term: "streamline (a workflow)", headword: "streamline", gap: "Using keyboard shortcuts can __________ your daily coding tasks.", ipa: "/ˈstriːm.laɪn/", meaning: "tinh gọn, làm mượt quy trình", example: "Version control tools streamline team collaboration on large projects.", usage: "Speaking Part 2–3 & Giao tiếp IT" },
    { id: "v29", band: "6.0", topic: "Technology", term: "render (a skill) obsolete", headword: "obsolete", gap: "Over-reliance on spellcheckers may __________ manual proofreading __________.", ipa: "/ˈren.dər ... ˌɒb.səlˈiːt/", meaning: "khiến một kỹ năng trở nên lỗi thời", example: "Calculators did not render basic math obsolete, and neither will AI.", usage: "Writing T2 & Reading Cam 19–20" },
    { id: "v30", band: "6.0", topic: "Technology", term: "in the foreseeable future", headword: "foreseeable", gap: "AI is unlikely to replace senior engineers completely __________.", ipa: "/fɔːˈsiː.ə.bəl ˈfjuː.tʃər/", meaning: "trong tương lai gần có thể dự đoán được", example: "Human judgment will remain vital in the foreseeable future.", usage: "Reading T/F/NG & Writing T2 Conclusion" },
    // Tuần 2 — Band 6.0 (10)
    { id: "v51", band: "6.0", topic: "Daily", term: "sedentary lifestyle", headword: "sedentary", gap: "Sitting in front of a screen for ten hours leads to a __________.", ipa: "/ˈsed.ən.tər.i ˈlaɪf.staɪl/", meaning: "lối sống ít vận động", example: "Programmers should exercise regularly to counter a sedentary lifestyle.", usage: "Writing Task 2 & Reading Cam" },
    { id: "v52", band: "6.0", topic: "Daily", term: "unprecedented pace of life", headword: "unprecedented", gap: "Modern cities are known for their __________.", ipa: "/ʌnˈpres.ɪ.den.tɪd peɪs/", meaning: "nhịp sống nhanh chưa từng có", example: "Despite the unprecedented pace of life, people still value quiet parks.", usage: "Writing Task 2 & Reading Cam 19–20" },
    { id: "v53", band: "6.0", topic: "Daily", term: "alleviate daily stress", headword: "alleviate", gap: "Evening walks along the river help __________.", ipa: "/əˈliː.vi.eɪt ˈdeɪ.li stres/", meaning: "làm dịu bớt căng thẳng hằng ngày", example: "Listening to calm podcasts can alleviate daily stress.", usage: "Writing Task 2 & Speaking Part 3" },
    { id: "v54", band: "6.0", topic: "Daily", term: "urban infrastructure", headword: "infrastructure", gap: "Growing populations put heavy pressure on __________.", ipa: "/ˈɜː.bən ˈɪn.frə.strʌk.tʃər/", meaning: "cơ sở hạ tầng đô thị", example: "Electric vehicle charging stations are becoming part of urban infrastructure.", usage: "Writing Task 2 & Reading Cam" },
    { id: "v55", band: "6.0", topic: "Daily", term: "enhance overall well-being", headword: "enhance", gap: "Quality sleep and balanced meals __________.", ipa: "/ɪnˈhɑːns ˈəʊ.vər.ɔːl ˌwelˈbiː.ɪŋ/", meaning: "nâng cao sức khỏe thể chất & tinh thần tổng thể", example: "Green spaces in cities enhance residents' overall well-being.", usage: "Writing Task 2 & Reading Cam 19–20" },
    { id: "v56", band: "6.0", topic: "Work_IT", term: "automate repetitive tasks", headword: "automate", gap: "Python scripts allow engineers to __________ reliably.", ipa: "/ˈɔː.tə.meɪt rɪˈpet.ə.tɪv tɑːsks/", meaning: "tự động hóa các tác vụ lặp đi lặp lại", example: "AI tools can automate repetitive tasks, freeing humans for creative design.", usage: "Writing T2 & Phỏng vấn IT" },
    { id: "v57", band: "6.0", topic: "Work_IT", term: "scalable architecture", headword: "architecture", gap: "Our team aimed to design a __________ for future growth.", ipa: "/ˈskeɪ.lə.bəl ˈɑː.kɪ.tek.tʃər/", meaning: "kiến trúc hệ thống có khả năng mở rộng", example: "Clean separation between data and UI creates a scalable architecture.", usage: "Phỏng vấn & Giao tiếp kỹ thuật IT" },
    { id: "v58", band: "6.0", topic: "Work_IT", term: "competitive job market", headword: "competitive", gap: "Graduates today enter an increasingly __________.", ipa: "/kəmˈpet.ɪ.tɪv dʒɒb ˈmɑː.kɪt/", meaning: "thị trường việc làm cạnh tranh khốc liệt", example: "Practical portfolios help students stand out in a competitive job market.", usage: "Writing Task 2 & Speaking Part 3" },
    { id: "v59", band: "6.0", topic: "Work_IT", term: "deploy a production build", headword: "deploy", gap: "We ran final checks before trying to __________.", ipa: "/dɪˈplɔɪ ə prəˈdʌk.ʃən bɪld/", meaning: "triển khai bản chạy chính thức lên hệ thống", example: "Writing unit tests prevents crashes when you deploy a production build.", usage: "Giao tiếp thực chiến ngành CNTT" },
    { id: "v60", band: "6.0", topic: "Work_IT", term: "upward mobility", headword: "mobility", gap: "Higher education and language skills remain key drivers of __________.", ipa: "/ˈʌp.wəd məʊˈbɪl.ə.ti/", meaning: "cơ hội thăng tiến lên vị trí cao hơn", example: "Lifelong learning supports long-term upward mobility in tech careers.", usage: "Reading Cam 19–20 & Writing Task 2" }
  ],

  introGuides: {
    listening: {
      title: "Giải mã IELTS Listening cho người mới (40 câu · ~30 phút nghe 1 lần)",
      parts: [
        { name: "Part 1", desc: "Hội thoại đời sống 2 người (đăng ký, đặt phòng) — điền phiếu.", target: "8–9/10 (Ăn chắc!)" },
        { name: "Part 2", desc: "Độc thoại giới thiệu địa điểm/sự kiện — Trắc nghiệm, nối Map.", target: "7/10" },
        { name: "Part 3", desc: "Thảo luận học thuật 2–3 sinh viên & giảng viên — bẫy đồng ý/phản đối.", target: "4–5/10" },
        { name: "Part 4", desc: "Bài giảng đại học 1 người — điền 1 từ vào tóm tắt (Note completion).", target: "5/10" }
      ],
      rules: [
        "Đọc kỹ giới hạn từ: ONE WORD ONLY mà viết 'a laptop' (2 từ) → 0 điểm.",
        "Thiếu -s số nhiều hoặc sai chính tả (nhất là tên đánh vần) → 0 điểm.",
        "Bẫy tự sửa lời: câu đầu tiên người nói đưa ra gần như luôn là bẫy.",
        "Bẫy -teen vs -ty (15 vs 50) & Paraphrase (cost of entrance ↔ pay to get in).",
        "Lỡ 1 câu → bỏ qua ngay sang câu tiếp theo, không đứng lại tiếc làm trôi cả đoạn."
      ]
    },
    writing: {
      title: "Giải mã IELTS Writing cho người mới (60 phút · 2 Task)",
      tasks: [
        { name: "Task 1 (20p · ≥ 150 chữ · 1/3 điểm)", desc: "Mô tả khách quan biểu đồ (Line, Bar, Table, Pie), Map hoặc Process. Tuyệt đối KHÔNG viết 'I think / In my opinion'. Bắt buộc có Overview nêu 2 ý tổng quan không kèm số." },
        { name: "Task 2 (40p · ≥ 250 chữ · 2/3 điểm)", desc: "Bài luận học thuật 4 đoạn (Intro – Body 1 PEEL – Body 2 PEEL – Conclusion). Tập trung đúng trọng tâm câu hỏi, không cần từ vựng C2 hoa mỹ." }
      ],
      rules: [
        "Cấm viết tắt (don't, can't, won't, it's) → viết đủ do not, cannot, will not, it is.",
        "Cấm viết 1 khối dính liền — bắt buộc tách rõ 4 đoạn.",
        "Tuần 1 viết câu số liệu → Overview → đoạn PEEL; Tuần 2 ghép đủ Task 1 & Task 2.",
        "Viết sai thì, S-V agreement, mạo từ phải tự sửa lại câu mới tính hoàn thành."
      ]
    }
  },

  resources: [
    {
      group: "Đề thi thật & Sách nền tảng",
      items: [
        { name: "Study4 — Kho đề Cambridge 10–20 online", badge: "Miễn phí · Có Audio", url: "https://study4.com" },
        { name: "DailyDictation — Mục IELTS Listening", badge: "Miễn phí · Chép từng câu", url: "https://dailydictation.com" },
        { name: "Write & Improve by Cambridge", badge: "Chính chủ Cambridge", url: "https://writeandimprove.com" }
      ]
    },
    {
      group: "Nghe & Đọc nâng cấp hằng ngày",
      items: [
        { name: "BBC Learning English — 6 Minute English", badge: "Chính chủ BBC", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english" },
        { name: "British Council LearnEnglish (A2–B2)", badge: "Chính chủ đề thi", url: "https://learnenglish.britishcouncil.org" },
        { name: "Breaking News English (Level 4–6)", badge: "Đọc thời sự có Audio", url: "https://breakingnewsenglish.com" },
        { name: "Mini-IELTS — Luyện lẻ từng Part/Passage", badge: "Miễn phí", url: "https://mini-ielts.com" }
      ]
    },
    {
      group: "Phát âm, Nói & Viết mẫu 5.5–6.5",
      items: [
        { name: "Cambridge Dictionary (IPA Anh-Anh / Anh-Mỹ)", badge: "Chính chủ", url: "https://dictionary.cambridge.org" },
        { name: "YouGlish (Nghe người thật nói trong ngữ cảnh)", badge: "Miễn phí", url: "https://youglish.com" },
        { name: "IELTS Liz (Hướng dẫn từng dạng Reading/Writing)", badge: "Chuyên gia uy tín", url: "https://ieltsliz.com" },
        { name: "Gemini Live (Nói giọng thật với 4 Prompt)", badge: "Miễn phí", url: "https://gemini.google.com" }
      ]
    }
  ],

  gates: [
    { name: "Cổng 1: 4.0 → 4.5", week: "Cuối Tuần 5", req: "L ≥ 15/40 (P1 ≥ 7/10) · R ≥ 16/40 · W 1 Overview + 1 PEEL (≤ 3 lỗi nền) · S Audio rõ âm cuối · Anki ≥ 85% Band 4.5" },
    { name: "Cổng 2: 4.5 → 5.0", week: "Cuối Tuần 11", req: "L ≥ 18/40 · R ≥ 20/40 · W Full Task 1+2 đủ 4 đoạn · S Audio Part 2 ≥ 1p45s rõ trọng âm · Anki ≥ 85% Band 4.5–5.5" },
    { name: "Cổng 3: 5.0 → 5.5", week: "Cuối Tuần 18", req: "L ≥ 22/40 (Cam 15–17) · R ≥ 24/40 · W chấm gắt ≥ 5.5 · S Audio 3 Part chấm gắt ≥ 5.5" },
    { name: "Cổng 4: 5.5 → 6.0+", week: "Cuối Tuần 24", req: "2 Full Test Cam 18–20 liên tiếp đạt L ≥ 24/40 · R ≥ 27/40 · W ≥ 5.5 · S ≥ 5.5 (Tuần 25–26 giữ nhịp & Mock thật)" }
  ],

  strictRules: [
    "Khung giờ vàng cố định: 10:00 – 11:30 (90 phút/ngày), 4 block nối tiếp không lướt mạng giữa giờ.",
    "Tick Đạt KPI ngày: hoàn thành tối thiểu 3/4 block (bắt buộc có Anki + Giọng/Nghe) và đạt KPI sàn.",
    "Đóng băng (Freeze): tối đa 1 ngày/tuần khi kẹt thi/đồ án gấp, nhưng vẫn phải quẹt xong Anki.",
    "Đứt chuỗi (Reset): bỏ 2 ngày liên tiếp hoặc vượt 1 Freeze/tuần → Reset Streak về 0 + làm Bài phạt mở chuỗi.",
    "Chấm gắt hơn thi thật 0.5 band; bài Writing/Audio còn lỗi nền bắt buộc tự sửa/thu lại mới tính đạt."
  ]
};
