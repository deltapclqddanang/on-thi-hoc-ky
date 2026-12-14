/* ==========================================================================
   IELTS 6.0 Exam Studio — Giáo án 4 Tuần Đầu (28 ngày · 10:00–11:30), Cổng Band & Nguồn
   ========================================================================== */

window.IELTS_CORE = {
  meta: {
    totalWeeks: 26,
    examTargetDate: "2027-06-14",
    dailyWindow: "10:00 – 11:30 (90 phút/ngày)",
    currentGate: "Cổng 1: 4.0 → 4.5 (Sát hạch cuối Tuần 5)"
  },

  weeks: [
    {
      id: "w1",
      weekNumber: 1,
      title: "Tuần 1 · 14/12 – 20/12/2026",
      subtitle: "Voice Reset + Nhập môn 4 kỹ năng · Chủ đề: Education & Technology (30 thẻ)",
      days: [
        {
          id: "w1_d1", dayLabel: "Thứ 2 · Ngày 1", date: "14/12",
          theme: "Voice Reset Bài 1 (Âm cuối) + Nghe Lab 1 + Đọc Passage 1",
          kpiSummary: "Nghe Lab 1 ≥ 3/4 · Đọc câu 1–5 ≥ 4/5",
          blocks: [
            { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "10 thẻ Band 4.5 (Education & Tech)", detail: "Vào Anki (Ielts::01_Band_4.5) hoặc tab Từ vựng học 10 cụm đầu tiên + nghe giọng thật.", tab: "vocab" },
            { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Voice Reset Bài 1 (/s/ /z/ /t/ /d/) + Bộ đề 1 (Part 1)", detail: "Đọc câu mẫu kiểm âm Xanh/Đỏ bằng Mic + trả lời Part 1 Typing vs Handwriting.", tab: "speaking" },
            { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Listening Lab 1 (Part 1 VKU Club) + DailyDictation", detail: "Nghe Lab 1 ngay trên web (chế độ Thi Thật 1 lần) + chép 2 bài DailyDictation.", tab: "listening" },
            { id: "rw", time: "11:05–11:30", skill: "Reading", title: "Passage 1 (Vertical Farming): Câu 1–5 (T/F/NG)", detail: "Dùng chuột bôi vàng Highlight từ khóa trực tiếp trên đề đọc, làm 5 câu đầu.", tab: "reading" }
          ]
        },
        {
          id: "w1_d2", dayLabel: "Thứ 3 · Ngày 2", date: "15/12",
          theme: "Trọng âm từ + Nghe Lab 2 + Viết Task 1 (Câu số liệu)",
          kpiSummary: "Nghe Lab 2 ≥ 3/4 · Viết ≥ 80 chữ câu mô tả xu hướng",
          blocks: [
            { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Ôn 10 thẻ Band 4.5 + đặt 5 câu miệng", detail: "Kiểm tra lại giới từ (major in, concentrate on, prepare for, rely on).", tab: "vocab" },
            { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Voice Reset Bài 2 (Word Stress) + Part 1 Teachers", detail: "Tập nhấn cao-to-dài (im-POR-tant, tech-NO-lo-gy) + thu âm Bộ đề 2.", tab: "speaking" },
            { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Listening Lab 2 (Library) + Cam 12 T1 P1 (Study4)", detail: "Làm Lab 2 trên web soi bẫy số nhiều -s, sau đó mở Study4 làm Cam 12 T1 Part 1.", tab: "listening" },
            { id: "rw", time: "11:05–11:30", skill: "Writing", title: "Writing Task 1 (Đề 1: Biểu đồ AI): Viết Intro + Overview", detail: "Tự gõ vào phòng Writing, bấm Chấm sơ bộ & Copy gửi Thầy AI sửa gắt.", tab: "writing" }
          ]
        },
        {
          id: "w1_d3", dayLabel: "Thứ 4 · Ngày 3", date: "16/12",
          theme: "Nguyên âm ngắn/dài + Nghe Lab 3 + Đọc trọn Passage 1",
          kpiSummary: "Passage 1 ≥ 7/10 · Rút 6 cặp Paraphrase",
          blocks: [
            { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Mở 10 thẻ Band 5.5 (Education & Tech)", detail: "Nạp academic performance, critical thinking skills, a double-edged sword.", tab: "vocab" },
            { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Voice Reset Bài 3 (/ɪ/–/iː/, /æ/–/e/) + Bộ đề 1 Part 2", detail: "Kiểm âm live vs leave bằng Mic + thử bấm giờ 1p nháp Cue Card.", tab: "speaking" },
            { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Listening Lab 3 (Tech Workshop) + DailyDictation", detail: "Làm Lab 3 soi bẫy 'used to' & chính tả + chép 2 bài nối âm.", tab: "listening" },
            { id: "rw", time: "11:05–11:30", skill: "Reading", title: "Nộp trọn Passage 1 (10 câu) & Học Bảng Paraphrase", detail: "Làm nốt câu 6–10 (ONE WORD ONLY), nộp chấm & đọc kỹ Bảng Paraphrase.", tab: "reading" }
          ]
        },
        {
          id: "w1_d4", dayLabel: "Thứ 5 · Ngày 4", date: "17/12",
          theme: "4 Phụ âm gió + Nghe Cam 12 T2 P1 + Viết PEEL Task 2",
          kpiSummary: "Cam 12 T2 P1 ≥ 7/10 · Đoạn PEEL ≥ 95 chữ",
          blocks: [
            { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Ôn 20 thẻ (Band 4.5 + 5.5)", detail: "Lọc các cụm hay quên ra học lại cho thuộc mặt chữ và IPA.", tab: "vocab" },
            { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Voice Reset Bài 4 (/θ/ /ð/ /ʃ/ /tʃ/) + Bộ đề 6 (Tech IT)", detail: "Luyện âm gió qua Mic + kể về đồ án phần mềm Java OOP.", tab: "speaking" },
            { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Study4: Cam 12 – Test 2 – Listening Part 1", detail: "Nghe 1 lần duy nhất, đối chiếu Transcript sửa từng lỗi.", tab: "listening" },
            { id: "rw", time: "11:05–11:30", skill: "Writing", title: "Writing Task 2 (Đề 1: AI & Work): Viết 1 đoạn Body PEEL", detail: "Gõ trong phòng Writing (tắt kiểm tra chính tả), dùng ≥ 2 cụm Band 5.5 rồi gửi AI.", tab: "writing" }
          ]
        },
        {
          id: "w1_d5", dayLabel: "Thứ 6 · Ngày 5", date: "18/12",
          theme: "Ngữ điệu lên/xuống + Nghe Part 2 Lab 4 + Đọc Passage 2 (1–5)",
          kpiSummary: "Lab 4 ≥ 3/4 · Passage 2 (1–5) ≥ 3/5",
          blocks: [
            { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Mở 10 thẻ Band 6.0 (Education & Tech)", detail: "Nạp foster independent inquiry, cognitive overload, mitigate the risk of.", tab: "vocab" },
            { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Voice Reset Bài 5 (Intonation & Chunking)", detail: "Đọc ngắt cụm 3–5 từ, thu âm kiểm WPM đạt ≥ 105 từ/phút.", tab: "speaking" },
            { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Listening Lab 4 (Part 2 Innovation Hub) + Lab 5 (Eco Park)", detail: "Làm quen dạng độc thoại Part 2 & paraphrase chỉ đường.", tab: "listening" },
            { id: "rw", time: "11:05–11:30", skill: "Reading", title: "Passage 2 (Procrastination & Stress): Câu 1–5", detail: "Đọc nửa đầu bài đọc Cam 20, bôi vàng các từ khóa cảm xúc/nghiên cứu.", tab: "reading" }
          ]
        },
        {
          id: "w1_d6", dayLabel: "Thứ 7 · Ngày 6", date: "19/12",
          theme: "Nối âm + BBC 6 Min + Ghép Full Task 1 (Đề 1)",
          kpiSummary: "Task 1 ≥ 150 chữ, đủ Intro + Overview + 2 Body",
          blocks: [
            { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Ôn tổng lực 30 thẻ Tuần 1", detail: "Đảm bảo nhớ ≥ 25/30 cụm.", tab: "vocab" },
            { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Voice Reset Bài 6 (Linking) + Bộ đề 1 Part 2 (2 phút)", detail: "Bấm chế độ Phòng thi thật 1p chuẩn bị + 2p nói liên tục không ngắt.", tab: "speaking" },
            { id: "listen", time: "10:40–11:05", skill: "Listening", title: "BBC 6 Minute English tập mới nhất + chép 60s", detail: "Nghe hiểu ý chính + chép 60 giây giữa bài.", tab: "listening" },
            { id: "rw", time: "11:05–11:30", skill: "Writing", title: "Hoàn thiện Full Writing Task 1 (Đề 1: AI Usage)", detail: "Đạt ≥ 155 chữ trong 25p, bấm Chấm sơ bộ kiểm 0 lỗi viết tắt.", tab: "writing" }
          ]
        },
        {
          id: "w1_d7", dayLabel: "Chủ nhật · Ngày 7", date: "20/12",
          theme: "Sát hạch Tuần 1 — Thu âm gửi AI + Chấm bài Writing",
          kpiSummary: "Gửi trọn Bộ Audio + Task 1 vào Antigravity",
          blocks: [
            { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Kiểm tra Anki ≥ 85% thẻ Tuần 1", detail: "Rà sạch các thẻ đánh dấu đỏ trong Anki.", tab: "vocab" },
            { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "THU ÂM PHÒNG THI (Part 1 + Part 2) gửi Thầy AI", detail: "Bấm thu trong tab Speaking, tải file + Copy Gói Chấm AI gửi Antigravity.", tab: "speaking" },
            { id: "listen", time: "10:40–11:05", skill: "Reading", title: "Hoàn thành Passage 2 (câu 6–10) & Ôn Paraphrase", detail: "Nộp trọn Passage 2 xem đáp án & bảng từ đồng nghĩa.", tab: "reading" },
            { id: "rw", time: "11:05–11:30", skill: "Writing", title: "Đóng gói Task 1 + Đoạn PEEL gửi Antigravity chấm gắt", detail: "Nhận xét gắt 0.5 band và sửa lại các câu lỗi ngay trong ngày.", tab: "writing" }
          ]
        }
      ]
    },
    {
      id: "w2",
      weekNumber: 2,
      title: "Tuần 2 · 21/12 – 27/12/2026",
      subtitle: "Khóa Listening Part 1 + Ghép Full Task 2 · Chủ đề: Daily Life & Work/IT (30 thẻ)",
      days: [
        {
          id: "w2_d1", dayLabel: "Thứ 2 · Ngày 8", date: "21/12",
          theme: "Nạp 10 thẻ Daily/Work + Nghe Lab 5 + Reading Passage 3 (1–5)",
          kpiSummary: "Lab 5 ≥ 3/4 · Passage 3 (1–5) ≥ 3/5",
          blocks: [
            { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "10 thẻ Band 4.5 (Daily & Work_IT)", detail: "Mở Anki deck 01 hoặc lọc Tuần 2 trên web.", tab: "vocab" },
            { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Phòng thi Bộ đề 3 (Daily Routine & Hometown)", detail: "Trả lời đủ 3 Part bằng Mic, chú ý phát âm ending sounds.", tab: "speaking" },
            { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Listening Lab 5 (Eco Park) + DailyDictation", detail: "Luyện nghe nối chỉ đường Part 2 và chép 2 bài DailyDictation.", tab: "listening" },
            { id: "rw", time: "11:05–11:30", skill: "Reading", title: "Passage 3 (Ecological Restoration): Câu 1–5", detail: "Bài đọc chuẩn Cam 19–20, luyện đọc ý chính từng đoạn.", tab: "reading" }
          ]
        },
        {
          id: "w2_d2", dayLabel: "Thứ 3 · Ngày 9", date: "22/12",
          theme: "Nghe Lab 6 + Task 1 Bar Chart (Phương tiện ĐN/HN)",
          kpiSummary: "Lab 6 ≥ 3/4 · Task 1 ≥ 155 chữ",
          blocks: [
            { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Ôn 10 thẻ Band 4.5 Tuần 2", detail: "Đặt 5 câu thật về thực tập và giao thông.", tab: "vocab" },
            { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Luyện phản xạ Part 3 Bộ đề 3 (O.R.E.C)", detail: "Thu âm đo WPM mục tiêu ≥ 110 từ/phút.", tab: "speaking" },
            { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Listening Lab 6 (Tình nguyện) + Study4 Cam 12 T3 P1", detail: "Mục tiêu Part 1 đạt ≥ 8/10.", tab: "listening" },
            { id: "rw", time: "11:05–11:30", skill: "Writing", title: "Writing Task 1 (Đề 2: Bar Chart Đà Nẵng & Hà Nội)", detail: "Gõ trọn bài so sánh 2 thành phố, bấm Chấm sơ bộ.", tab: "writing" }
          ]
        },
        {
          id: "w2_d3", dayLabel: "Thứ 4 · Ngày 10", date: "23/12",
          theme: "Mở 10 thẻ Band 5.5 + Làm quen Part 3 (Lab 7) + Nộp Passage 3",
          kpiSummary: "Lab 7 ≥ 2/4 · Passage 3 ≥ 6/10",
          blocks: [
            { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Mở 10 thẻ Band 5.5 (Daily & Work_IT)", detail: "Nạp work-life balance, career prospects, meet tight deadlines.", tab: "vocab" },
            { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Kiểm âm Bài 4–5 + Bộ đề 6 (IT Interview)", detail: "Tập nói mượt với nâng cấp từ yếu tự động.", tab: "speaking" },
            { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Listening Lab 7 (Part 3: Thảo luận đồ án App AI)", detail: "Làm quen bẫy 2 người tranh luận đồng ý/phản đối.", tab: "listening" },
            { id: "rw", time: "11:05–11:30", skill: "Reading", title: "Hoàn thành Passage 3 (Câu 6–10) & Học Paraphrase", detail: "Nộp bài và ghi nhớ các cặp đồng nghĩa sinh thái.", tab: "reading" }
          ]
        },
        {
          id: "w2_d4", dayLabel: "Thứ 5 · Ngày 11", date: "24/12",
          theme: "Ghép Full Writing Task 2 đầu tiên (250+ chữ)",
          kpiSummary: "Task 2 ≥ 250 chữ, đủ 4 đoạn",
          blocks: [
            { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Ôn 20 thẻ Tuần 2", detail: "Rà các cụm sai nghĩa hoặc sai giới từ.", tab: "vocab" },
            { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Gemini Live Prompt 4 (Tech & Career) 15p + ELSA 10p", detail: "Thực chiến nói chuyện như phỏng vấn công ty phần mềm.", tab: "speaking" },
            { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Study4: Cam 12 – Test 3 – Part 2", detail: "Mục tiêu ≥ 6/10, đọc kỹ Transcript câu sai.", tab: "listening" },
            { id: "rw", time: "11:05–11:30", skill: "Writing", title: "Writing Task 2 (Đề 2: Social skills vs Qualifications)", detail: "Gõ Intro + 2 Body PEEL + Conclusion trong 35–40p rồi gửi AI chấm.", tab: "writing" }
          ]
        },
        {
          id: "w2_d5", dayLabel: "Thứ 6 · Ngày 12", date: "25/12",
          theme: "Mở 10 thẻ Band 6.0 + Nghe Part 3 Lab 8",
          kpiSummary: "Lab 8 ≥ 3/4 · Study4 Cam 12 T4 P1 ≥ 8/10",
          blocks: [
            { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Mở 10 thẻ Band 6.0 (Daily & Work_IT)", detail: "Nạp sedentary lifestyle, automate repetitive tasks, scalable architecture.", tab: "vocab" },
            { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Phòng thi Bộ đề 4 (Invention & Technology)", detail: "Ghi nháp 1 phút + nói liền 2 phút Part 2.", tab: "speaking" },
            { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Listening Lab 8 (Part 3: Nghiên cứu Vi nhựa) + Cam 12 T4 P1", detail: "Tập bắt ý đồng thuận giữa hai sinh viên.", tab: "listening" },
            { id: "rw", time: "11:05–11:30", skill: "Reading", title: "Study4: Cam 13 – Test 1 – Passage 1 (20p)", detail: "Bấm giờ 20p trực tiếp trên web, mục tiêu ≥ 9/13.", tab: "reading" }
          ]
        },
        {
          id: "w2_d6", dayLabel: "Thứ 7 · Ngày 13", date: "26/12",
          theme: "Nghe Lab 10 (Part 4 Bài giảng ĐH) + Sửa lỗi Writing",
          kpiSummary: "Lab 10 ≥ 2/4 · Sửa sạch lỗi Task 2",
          blocks: [
            { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Ôn đủ 60 thẻ (Tuần 1 + Tuần 2)", detail: "Phân loại thẻ thuộc và thẻ hay nhầm.", tab: "vocab" },
            { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Nghe lại Bài mẫu Band 6.0 & Shadowing", detail: "Chọn Bộ đề 1 hoặc 3, nhại theo bài mẫu Band 6.0.", tab: "speaking" },
            { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Listening Lab 10 (Part 4: Đổi pin & Giao thông) + Lab 9", detail: "Làm quen từ dẫn hướng bài giảng học thuật Part 4.", tab: "listening" },
            { id: "rw", time: "11:05–11:30", skill: "Writing", title: "Viết lại sạch các câu lỗi trong Task 2 (Đề 2)", detail: "Đọc bài mẫu đối chiếu cấu trúc câu nối tự nhiên.", tab: "writing" }
          ]
        },
        {
          id: "w2_d7", dayLabel: "Chủ nhật · Ngày 14", date: "27/12",
          theme: "Tổng kết 14 ngày + Nộp Audio Tuần 2 & Full Task 2",
          kpiSummary: "60 thẻ ≥ 85% + Có Audio Tuần 2",
          blocks: [
            { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Kiểm tra Anki ≥ 85% (60 thẻ đầu)", detail: "Chốt hoàn thành Tuần 1–2.", tab: "vocab" },
            { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "THU ÂM MOCK 3 PART (Bộ đề 3 hoặc 4)", detail: "Tải file + Copy Gói Chấm AI Speaking nộp Antigravity.", tab: "speaking" },
            { id: "listen", time: "10:40–11:05", skill: "Listening", title: "BBC 6 Minute English mới nhất + chép 60s", detail: "Giữ tai nghe mượt mỗi cuối tuần.", tab: "listening" },
            { id: "rw", time: "11:05–11:30", skill: "Writing", title: "Nộp trọn Bộ Tuần 2 vào Antigravity", detail: "Đo tiến bộ WPM & giảm lỗi ngữ pháp so với Tuần 1.", tab: "writing" }
          ]
        }
      ]
    },
    {
      id: "w3",
      weekNumber: 3,
      title: "Tuần 3 · 28/12 – 03/01/2027",
      subtitle: "Khóa Reading T/F/NG & Listening Part 2 · Chủ đề: Health & Psychology (30 thẻ)",
      days: [
        { id: "w3_d1", dayLabel: "Thứ 2 · Ngày 15", date: "28/12", theme: "Nạp 10 thẻ Health/Psychology + Study4 Cam 13 T1 P1", kpiSummary: "Nghe P1 ≥ 8/10 · Đọc ≥ 9/13", blocks: [
          { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "10 thẻ Band 4.5 (Health & Psychology)", detail: "Học suffer from, sleep deprivation, put off, pay attention to.", tab: "vocab" },
          { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Bộ đề 2 (Health, Sports & Stress) — Part 1 & 2", detail: "Luyện kể trải nghiệm giữ sức khỏe mùa đồ án.", tab: "speaking" },
          { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Study4: Cam 13 – Test 1 – Part 1 & 2", detail: "Bắt buộc Part 1 ≥ 8/10.", tab: "listening" },
          { id: "rw", time: "11:05–11:30", skill: "Reading", title: "Study4: Cam 13 – Test 1 – Passage 1 (20p)", detail: "Tập trung ăn trọn điểm dạng T/F/NG và Gap-fill.", tab: "reading" }
        ]},
        { id: "w3_d2", dayLabel: "Thứ 3 · Ngày 16", date: "29/12", theme: "Task 1 Table + Luyện phát âm từ ghép", kpiSummary: "Task 1 Đề 3 ≥ 155 chữ", blocks: [
          { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Ôn 10 thẻ Band 4.5 Tuần 3", detail: "Đặt 5 câu thật về giấc ngủ và trì hoãn.", tab: "vocab" },
          { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Gemini Live Prompt 1 & 3 (Stress & Study)", detail: "Nói 15p kết hợp cụm coping mechanism.", tab: "speaking" },
          { id: "listen", time: "10:40–11:05", skill: "Listening", title: "DailyDictation IELTS: 2 bài tốc độ chuẩn", detail: "Chú ý nối âm và thì quá khứ -ed.", tab: "listening" },
          { id: "rw", time: "11:05–11:30", skill: "Writing", title: "Writing Task 1 (Đề 3: Bảng giờ tự học & điểm)", detail: "Luyện nhóm số liệu cao nhất/thấp nhất trong Table.", tab: "writing" }
        ]},
        { id: "w3_d3", dayLabel: "Thứ 4 · Ngày 17", date: "30/12", theme: "Mở 10 thẻ Band 5.5 + Cam 13 T2 P2", kpiSummary: "Đọc Passage 2 ≥ 8/13", blocks: [
          { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Mở 10 thẻ Band 5.5 (Health & Psychology)", detail: "Nạp procrastination, impair decision-making, social isolation.", tab: "vocab" },
          { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Bộ đề 5 (Living Alone & Mental Well-being)", detail: "Thu âm trả lời đủ 3 câu Part 3 theo khung O.R.E.C.", tab: "speaking" },
          { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Study4: Cam 13 – Test 2 – Part 1 & 2", detail: "Chú ý bẫy Map & chuyển đổi từ đồng nghĩa.", tab: "listening" },
          { id: "rw", time: "11:05–11:30", skill: "Reading", title: "Study4: Cam 13 – Test 2 – Passage 2 (22p)", detail: "Ghi tối thiểu 6 cặp Paraphrase vào sổ sai.", tab: "reading" }
        ]},
        { id: "w3_d4", dayLabel: "Thứ 5 · Ngày 18", date: "31/12", theme: "Task 2 Causes–Solutions (Sedentary Lifestyle)", kpiSummary: "Task 2 Đề 4 ≥ 250 chữ", blocks: [
          { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Ôn 20 thẻ Tuần 3", detail: "Chú ý trọng âm pro-cras-ti-NA-tion.", tab: "vocab" },
          { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Luyện giọng lại Bài 1–3 + ELSA 10p", detail: "Chữa triệt để lỗi thiếu -s/-ed.", tab: "speaking" },
          { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Làm lại Lab 7–10 (Part 3–4) trên web", detail: "Mục tiêu đạt 100% câu đúng sau khi đã hiểu bẫy.", tab: "listening" },
          { id: "rw", time: "11:05–11:30", skill: "Writing", title: "Writing Task 2 (Đề 4: Sedentary Lifestyle & Stress)", detail: "Gõ đủ 4 đoạn gửi AI chấm gắt.", tab: "writing" }
        ]},
        { id: "w3_d5", dayLabel: "Thứ 6 · Ngày 19", date: "01/01", theme: "Mở 10 thẻ Band 6.0 + Reading Cam 13 T3 P1–2", kpiSummary: "Đọc 2 Passage (38p) ≥ 16/26", blocks: [
          { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Mở 10 thẻ Band 6.0 (Health & Psychology)", detail: "Nạp cognitive bias, acute anxiety, detrimental to health.", tab: "vocab" },
          { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Gemini Live Prompt 2 (Cue Card)", detail: "Nói 2 phút không nhìn giấy.", tab: "speaking" },
          { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Study4: Cam 13 – Test 3 – Part 1 & 2", detail: "Nghe liền mạch 20 câu, mục tiêu ≥ 14/20.", tab: "listening" },
          { id: "rw", time: "11:05–11:30", skill: "Reading", title: "Study4: Cam 13 – Test 3 – Passage 1 (18p)", detail: "Giữ tốc độ dưới 20p/Passage 1.", tab: "reading" }
        ]},
        { id: "w3_d6", dayLabel: "Thứ 7 · Ngày 20", date: "02/01", theme: "Luyện Nghe Part 3 Study4 + Nâng cấp từ yếu Writing", kpiSummary: "Cam 13 T1 P3 ≥ 5/10", blocks: [
          { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Ôn 30 thẻ Tuần 3", detail: "Tỷ lệ nhớ ≥ 85%.", tab: "vocab" },
          { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Shadowing bài mẫu Bộ đề 5", detail: "Tập ngữ điệu lên xuống tự nhiên.", tab: "speaking" },
          { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Study4: Cam 13 – Test 1 – Listening Part 3", detail: "Đọc Transcript phân tích ai là người phản đối.", tab: "listening" },
          { id: "rw", time: "11:05–11:30", skill: "Writing", title: "Chữa & Viết lại Task 2 Đề 4", detail: "Thay toàn bộ từ đơn giản lặp lại bằng collocation Band 5.5–6.0.", tab: "writing" }
        ]},
        { id: "w3_d7", dayLabel: "Chủ nhật · Ngày 21", date: "03/01", theme: "Kiểm tra giữa chặng 1 (Thu âm + Chấm AI)", kpiSummary: "WPM ≥ 115 · Audio rõ âm cuối", blocks: [
          { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Tổng rà 90 thẻ (Tuần 1–3)", detail: "Kiểm tra Anki sạch thẻ đến hạn.", tab: "vocab" },
          { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "THU ÂM BỘ ĐỀ 5 (3 Part đầy đủ)", detail: "Tải file gửi Antigravity đánh giá tiến bộ sau 21 ngày.", tab: "speaking" },
          { id: "listen", time: "10:40–11:05", skill: "Listening", title: "BBC 6 Minute English + TED-Ed 5 phút", detail: "Nghe chủ đề tâm lý/sức khỏe.", tab: "listening" },
          { id: "rw", time: "11:05–11:30", skill: "Writing", title: "Gửi toàn bộ bài viết & điểm Study4 Tuần 3", detail: "Chốt đánh giá chuẩn bị Tuần 4.", tab: "writing" }
        ]}
      ]
    },
    {
      id: "w4",
      weekNumber: 4,
      title: "Tuần 4 · 04/01 – 10/01/2027",
      subtitle: "Bấm giờ chuẩn bị Cổng 1 · Chủ đề: Environment & Urbanization (30 thẻ)",
      days: [
        { id: "w4_d1", dayLabel: "Thứ 2 · Ngày 22", date: "04/01", theme: "Nạp 10 thẻ Environment/Urban + Cam 14 T1", kpiSummary: "Nghe P1+P2 ≥ 15/20", blocks: [
          { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "10 thẻ Band 4.5 (Environment & Urban)", detail: "Học traffic congestion, public transport, crowded places, plastic waste.", tab: "vocab" },
          { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Bộ đề Forecast: Crowded Places & City Living", detail: "Thu âm luyện ngắt cụm mượt mà.", tab: "speaking" },
          { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Study4: Cam 14 – Test 1 – Part 1 & 2", detail: "Làm liên tiếp 20 câu, mục tiêu ≥ 15/20.", tab: "listening" },
          { id: "rw", time: "11:05–11:30", skill: "Reading", title: "Study4: Cam 14 – Test 1 – Passage 1 (18p)", detail: "Luyện tăng tốc độ scan từ khóa.", tab: "reading" }
        ]},
        { id: "w4_d2", dayLabel: "Thứ 3 · Ngày 23", date: "05/01", theme: "Task 1 Đề 4 (Nguồn điện 2000–2025) + Nghe Part 4", kpiSummary: "Task 1 ≥ 160 chữ trong 20p", blocks: [
          { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Ôn 10 thẻ Band 4.5 Tuần 4", detail: "Kiểm tra phát âm congestion /kənˈdʒes.tʃən/.", tab: "vocab" },
          { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Gemini Live Prompt 3 (Environment & Cities)", detail: "Thảo luận O.R.E.C 15p.", tab: "speaking" },
          { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Study4: Cam 14 – Test 1 – Part 4", detail: "Tập nghe từ khóa dẫn đường trong bài giảng.", tab: "listening" },
          { id: "rw", time: "11:05–11:30", skill: "Writing", title: "Writing Task 1 (Đề 4: Nguồn điện 2000 vs 2025)", detail: "Bấm đúng 20p gõ trọn bài.", tab: "writing" }
        ]},
        { id: "w4_d3", dayLabel: "Thứ 4 · Ngày 24", date: "06/01", theme: "Mở 10 thẻ Band 5.5 + Reading Cam 14 T2 P1–2", kpiSummary: "Đọc Passage 2 ≥ 9/13", blocks: [
          { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Mở 10 thẻ Band 5.5 (Environment & Urban)", detail: "Nạp endangered species, carbon footprint, urban sprawl, affordable housing.", tab: "vocab" },
          { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Mock Part 2 (2 phút không ngắt) — Urban Park", detail: "Thu âm đo độ trôi chảy & số từ ngập ngừng ≤ 2.", tab: "speaking" },
          { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Study4: Cam 14 – Test 2 – Part 1 & 2", detail: "Mục tiêu ≥ 15/20.", tab: "listening" },
          { id: "rw", time: "11:05–11:30", skill: "Reading", title: "Study4: Cam 14 – Test 2 – Passage 2 (20p)", detail: "Luyện Matching Headings không đọc lan man.", tab: "reading" }
        ]},
        { id: "w4_d4", dayLabel: "Thứ 5 · Ngày 25", date: "07/01", theme: "Task 2 Đề 3 (Living alone in cities) bấm 40p", kpiSummary: "Task 2 ≥ 260 chữ đúng 40p", blocks: [
          { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Ôn 20 thẻ Tuần 4", detail: "Thuộc chắc nghĩa và ví dụ.", tab: "vocab" },
          { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Gemini Live Prompt 1 & 2 (Forecast 2026)", detail: "Trả lời nhanh dưới 3 giây suy nghĩ.", tab: "speaking" },
          { id: "listen", time: "10:40–11:05", skill: "Listening", title: "DailyDictation IELTS: 2 bài dài", detail: "Chép không tua lại quá 2 lần.", tab: "listening" },
          { id: "rw", time: "11:05–11:30", skill: "Writing", title: "Writing Task 2 (Đề 3: Living alone in cities)", detail: "Bấm đúng đồng hồ 40p gửi AI chấm gắt.", tab: "writing" }
        ]},
        { id: "w4_d5", dayLabel: "Thứ 6 · Ngày 26", date: "08/01", theme: "Mở 10 thẻ Band 6.0 + Reading Cam 14 T3", kpiSummary: "Đọc P1+P2 ≥ 17/26", blocks: [
          { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Mở 10 thẻ Band 6.0 (Environment & Urban)", detail: "Nạp habitat fragmentation, ecological restoration, spatial layout.", tab: "vocab" },
          { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Luyện phát âm cụm khó & Shadowing Bài 6", detail: "Kiểm tra lại tốc độ nói tự nhiên.", tab: "speaking" },
          { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Study4: Cam 14 – Test 3 – Part 3 & 4", detail: "Làm quen tốc độ nửa sau đề thi.", tab: "listening" },
          { id: "rw", time: "11:05–11:30", skill: "Reading", title: "Study4: Cam 14 – Test 3 – Passage 1 (18p)", detail: "Chốt tốc độ chuẩn bị sát hạch.", tab: "reading" }
        ]},
        { id: "w4_d6", dayLabel: "Thứ 7 · Ngày 27", date: "09/01", theme: "Thi thử Mini Full-Test (Listening + Reading)", kpiSummary: "Listening ≥ 16/40 · Reading ≥ 17/40", blocks: [
          { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Ôn tổng 120 thẻ Tuần 1–4", detail: "Tập trung vào 60 thẻ Band 4.5.", tab: "vocab" },
          { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "Ôn 6 Bộ đề chuẩn bị Cổng 1", detail: "Rà các từ hay phát âm sai.", tab: "speaking" },
          { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Study4: Cam 14 – Test 4 – Full 40 câu (30p)", detail: "Chấm điểm thô thật xem đã chạm ≥ 16/40 chưa.", tab: "listening" },
          { id: "rw", time: "11:05–11:30", skill: "Reading", title: "Study4: Cam 14 – Test 4 – Passage 1 & 2 (35p)", detail: "Chấm điểm thật chuẩn bị thi Cổng 1 vào Tuần 5.", tab: "reading" }
        ]},
        { id: "w4_d7", dayLabel: "Chủ nhật · Ngày 28", date: "10/01", theme: "Tổng duyệt trước Cổng Sát Hạch 1 (Tuần 5)", kpiSummary: "Nộp đủ 4 kỹ năng chấm Cổng 1", blocks: [
          { id: "anki", time: "10:00–10:15", skill: "Từ vựng", title: "Kiểm tra Anki Band 4.5 đạt ≥ 85%", detail: "Điều kiện bắt buộc qua Cổng 1.", tab: "vocab" },
          { id: "speak", time: "10:15–10:40", skill: "Speaking", title: "THU ÂM MOCK TEST CỔNG 1 (3 Part)", detail: "Gửi Antigravity chấm gắt cả 4 tiêu chí.", tab: "speaking" },
          { id: "listen", time: "10:40–11:05", skill: "Listening", title: "Mổ toàn bộ lỗi Cam 14 Test 4", detail: "Cập nhật sổ lỗi sai.", tab: "listening" },
          { id: "rw", time: "11:05–11:30", skill: "Writing", title: "Nộp kết quả thi thử 4 kỹ năng vào Antigravity", detail: "Xác nhận vượt Cổng 1 (4.0 → 4.5) hoặc gia cố thêm 1 tuần.", tab: "writing" }
        ]}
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
    "Khung giờ vàng cố định: 10:00 – 11:30 (90 phút/ngày), chia đều 4 kỹ năng + từ vựng mỗi ngày.",
    "Tick Đạt KPI ngày: hoàn thành tối thiểu 3/4 block (bắt buộc có Anki + Giọng/Nghe) và đạt KPI sàn.",
    "Đóng băng (Freeze): tối đa 1 ngày/tuần khi kẹt thi/đồ án gấp, nhưng vẫn phải quẹt xong Anki.",
    "Đứt chuỗi (Reset): bỏ 2 ngày liên tiếp hoặc vượt 1 Freeze/tuần → Reset Streak về 0 + làm Bài phạt mở chuỗi.",
    "Chấm gắt hơn thi thật 0.5 band; bài Writing/Audio còn lỗi nền bắt buộc tự sửa/thu lại mới tính đạt."
  ],

  resources: [
    {
      group: "Kho Đề Thi & Luyện Chuyên Sâu",
      items: [
        { name: "Study4 — Đề Cambridge 10–20 (Audio + Transcript)", badge: "Miễn phí", url: "https://study4.com" },
        { name: "DailyDictation — Mục IELTS Listening", badge: "Chép từng câu", url: "https://dailydictation.com" },
        { name: "Write & Improve by Cambridge", badge: "Chính chủ Cambridge", url: "https://writeandimprove.com" },
        { name: "Mini-IELTS — Tách lẻ từng Part/Passage", badge: "Miễn phí", url: "https://mini-ielts.com" }
      ]
    },
    {
      group: "Nghe, Đọc & Phát Âm Chuẩn Bản Xứ",
      items: [
        { name: "BBC Learning English — 6 Minute English", badge: "Chính chủ BBC", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english" },
        { name: "British Council LearnEnglish (A2–B2)", badge: "Chính chủ đề thi", url: "https://learnenglish.britishcouncil.org" },
        { name: "Breaking News English (Level 4–6)", badge: "Thời sự + Audio", url: "https://breakingnewsenglish.com" },
        { name: "YouGlish (Nghe phát âm thật trong ngữ cảnh)", badge: "Miễn phí", url: "https://youglish.com" }
      ]
    },
    {
      group: "Chiến Thuật Đạt 5.5–6.5 & Giao Tiếp Giọng Thật",
      items: [
        { name: "IELTS Liz (Mẹo từng dạng bài)", badge: "Chuyên gia uy tín", url: "https://ieltsliz.com" },
        { name: "Cambridge Dictionary (IPA Anh-Anh / Anh-Mỹ)", badge: "Chính chủ", url: "https://dictionary.cambridge.org" },
        { name: "Gemini Live (Nói giọng thật với 4 Prompt)", badge: "Miễn phí", url: "https://gemini.google.com" }
      ]
    }
  ]
};
