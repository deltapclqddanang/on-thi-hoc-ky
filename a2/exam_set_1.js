/* ==========================================================================
   UDN Tiếng Anh A2.2 — ĐỀ SỐ 1 (Chuẩn Ma Trận 65 phút · 10 điểm)
   Cấu trúc: Nghe 15 câu (1.5đ: P1 5 MCQ A/B/C · P2 5 Gap-fill · P3 5 True/False)
           + TV-NP 12 câu A/B/C + Đọc 18 câu (P2 5 Note Gap · P3 6 T/F · P4 7 MCQ) = 6.0đ
           + Viết P1 5 câu Sentence Building (1.0đ) + Viết P2 Email/Đoạn >=50 từ (1.5đ)
   ========================================================================== */

window.A2_EXAM_1 = {
  id: "exam1",
  shortLabel: "Đề 1 · Building & T/F",
  title: "Đề Thi Thử Số 1 — Tổng Hợp Unit 7–12 (Nghe T/F · Viết câu Từ khóa)",
  subtitle: "Nghe P3: True/False · Viết P1: Hoàn thành câu từ từ khóa (Sentence Building — giữ nguyên trật tự từ)",
  listening: [
    {
      id: "e1_L1",
      title: "Phần 1: 5 thông báo / hội thoại riêng biệt (5 câu × 0.1 = 0.5đ · Trắc nghiệm A, B, C)",
      rule: "NGHE HAI LẦN. Cẩn thận bẫy tự đính chính (self-correction) — đáp án nói đầu tiên thường là bẫy!",
      type: "mcq",
      script:
        "Number 1. Tourist: Excuse me, can I change 200 dollars into euros? Clerk: Sure, the rate is good today. Tourist: Actually, wait — I still have some cash in my hotel safe, so could I change 150 dollars instead? And can I pay the service fee by credit card? Clerk: I'm afraid we only take cash for the fee, sir. " +
        "Number 2. Anna: Are you free tonight? There is a documentary at the Tallgrass Cinema at seven fifteen. Ben: I'd love to, but I'm working until seven thirty. Is there a later show? Anna: Yes, there is a comedy at eight forty-five, or a thriller at eight fifteen. Ben: Let's watch the thriller at eight fifteen — I can take a taxi straight from the office. " +
        "Number 3. Receptionist: Good morning, Encasa Hotel. Did you say your email is d-a-v-i-d dot l-e at mail dot com? Caller: Almost! It's not E for England at the end of my surname — it's A for apple, so L-A, not L-E. Receptionist: Got it, thank you. " +
        "Number 4. Traveller: Do I have to book a tour guide to visit the national park? Officer: No, you don't have to book a guide — independent visitors are welcome. However, you can't camp overnight inside the forest without a special permit. " +
        "Number 5. Announcement at Da Nang Station: Attention passengers. The 8:15 express train to Hue will not leave from Platform 2 today because of track repairs. Please go to Platform 4. Boarding begins in ten minutes.",
      questions: [
        {
          id: "e1_l1_q1",
          unit: 7,
          trap: true,
          prompt: "1. How much money does the tourist finally decide to change?",
          options: ["$200", "$150", "$50"],
          answer: 1,
          explain: "Bẫy tự sửa: Khách hỏi đổi $200 nhưng ngay sau đó nói 'Actually, wait... could I change 150 dollars instead?'.",
          ref: "Unit 7 · Travel money (Life 2E, tr. 88)"
        },
        {
          id: "e1_l1_q2",
          unit: 9,
          trap: true,
          prompt: "2. Which film are Anna and Ben going to see tonight?",
          options: ["A documentary at 7:15", "A comedy at 8:45", "A thriller at 8:15"],
          answer: 2,
          explain: "Ben làm tới 7:30 nên bỏ suất 7:15; giữa comedy (8:45) và thriller (8:15), Ben chốt 'Let's watch the thriller at eight fifteen'.",
          ref: "Unit 9 · Inviting & arrangements (tr. 112)"
        },
        {
          id: "e1_l1_q3",
          unit: 10,
          trap: true,
          prompt: "3. What is the caller's correct email address?",
          options: ["david.le@mail.com", "david.la@mail.com", "david-la@mail.com"],
          answer: 1,
          explain: "Bẫy đánh vần: 'not E for England... it's A for apple, so L-A' và dấu chấm là 'dot'.",
          ref: "Unit 10 · Checking & clarifying (tr. 124–125)"
        },
        {
          id: "e1_l1_q4",
          unit: 11,
          trap: true,
          prompt: "4. What is NOT allowed inside the national park?",
          options: [
            "Visiting the park without a tour guide",
            "Camping overnight without a special permit",
            "Entering the forest independently"
          ],
          answer: 1,
          explain: "Bẫy don't have to ≠ can't: 'don't have to book a guide' (không bắt buộc) vs 'can't camp overnight without a permit' (bị cấm).",
          ref: "Unit 11 · have to vs can't (tr. 130–131)"
        },
        {
          id: "e1_l1_q5",
          unit: 7,
          trap: true,
          prompt: "5. Which platform will the 8:15 express train to Hue leave from?",
          options: ["Platform 2", "Platform 4", "Platform 10"],
          answer: 1,
          explain: "Thông báo đổi sân ga: 'will not leave from Platform 2 today... Please go to Platform 4'. (10 minutes là thời gian lên tàu).",
          ref: "Unit 7 · Travel announcements"
        }
      ]
    },
    {
      id: "e1_L2",
      title: "Phần 2: Điền 5 chỗ trống vào biểu bảng (5 câu × 0.1 = 0.5đ · Gap-Fill)",
      rule: "NGHE HAI LẦN. Điền KHÔNG QUÁ 3 TỪ và/hoặc 1 CON SỐ để hoàn thành biểu bảng.",
      type: "gap",
      script:
        "Host: Welcome to Da Nang Green Club! Are you calling about our Earth Day Celebration? " +
        "Student: Yes! When and where is it happening this year? " +
        "Host: Last year we held it on April 20th, but this year it's on April 22nd at East Sea Park. " +
        "Student: Great! What is the main morning activity? " +
        "Host: At 7:30 a.m., volunteers will plant 120 trees along the coast. After that, there is a cycling journey to Son Tra Peninsula. The total length of the route is 18 kilometres. " +
        "Student: Sounds amazing! How much is the entrance ticket? " +
        "Host: Good news — entrance is completely free! You don't have to pay anything, though you should bring a reusable bottle because we won't give out plastic cups. " +
        "Student: Thanks! Who should I contact if I have questions? " +
        "Host: Send an email to green dash club at udn dot vn.",
      questions: [
        {
          id: "e1_l2_q1",
          unit: 12,
          trap: true,
          prompt: "6. Event date this year: ________________",
          accepted: ["april 22", "april 22nd", "22 april", "22nd april"],
          displayAnswer: "April 22nd (hoặc April 22)",
          explain: "Bẫy năm ngoái vs năm nay: 'Last year... April 20th, but this year it's on April 22nd'.",
          ref: "Unit 12 · Earth Day announcement (tr. 149)"
        },
        {
          id: "e1_l2_q2",
          unit: 12,
          trap: false,
          prompt: "7. Morning activity (7:30 a.m.): plant ________________ along the coast",
          accepted: ["120 trees", "one hundred twenty trees"],
          displayAnswer: "120 trees",
          explain: "Nghe trực tiếp: 'volunteers will plant 120 trees along the coast'.",
          ref: "Unit 12 · Earth Day (tr. 149)"
        },
        {
          id: "e1_l2_q3",
          unit: 12,
          trap: false,
          prompt: "8. Length of the cycling route: ________________",
          accepted: ["18 kilometres", "18 km", "18 kilometers", "18"],
          displayAnswer: "18 kilometres (hoặc 18 km)",
          explain: "Nghe đơn vị đo lường Unit 12: 'The total length of the route is 18 kilometres'.",
          ref: "Unit 12 · Measurements (tr. 142)"
        },
        {
          id: "e1_l2_q4",
          unit: 11,
          trap: true,
          prompt: "9. Entrance ticket price: ________________",
          accepted: ["free", "completely free", "0", "nothing"],
          displayAnswer: "free (hoặc completely free)",
          explain: "'entrance is completely free! You don't have to pay anything'.",
          ref: "Unit 11 · don't have to"
        },
        {
          id: "e1_l2_q5",
          unit: 11,
          trap: false,
          prompt: "10. Item participants should bring: a ________________",
          accepted: ["reusable bottle", "bottle"],
          displayAnswer: "reusable bottle",
          explain: "'you should bring a reusable bottle because we won't give out plastic cups'.",
          ref: "Unit 11 · should / shouldn't (tr. 132)"
        }
      ]
    },
    {
      id: "e1_L3",
      title: "Phần 3: Bài phỏng vấn học ngoại ngữ (5 câu × 0.1 = 0.5đ · True / False)",
      rule: "NGHE HAI LẦN. Chọn True (Đúng) hoặc False (Sai). Để ý bẫy phủ định và 'instead of'.",
      type: "tf",
      script:
        "Interviewer: Today we're talking to Minh, a university student in Da Nang who has learned to speak Japanese and English fluently. Minh, have you ever lived in Japan? " +
        "Minh: Actually, no — I've never been to Japan! I started studying Japanese three years ago because I wanted to understand my favourite animations without subtitles. " +
        "Interviewer: Many students give up after two weeks. How did you keep going? " +
        "Minh: I read a study about the 66-day rule. Instead of studying for three hours once a week, I practised for just twenty minutes every single morning before breakfast. " +
        "Interviewer: Did you memorize long lists of words? " +
        "Minh: Never! When I memorized isolated lists, I forgot them immediately. I always linked new words to funny pictures and real sentences — just like memory champions do. " +
        "Interviewer: What are you going to do next? " +
        "Minh: I'm flying to Tokyo this August to attend a summer exchange programme, and I think it will be the most exciting trip of my life!",
      questions: [
        {
          id: "e1_l3_q1",
          unit: 10,
          trap: true,
          prompt: "11. Minh has visited Japan once before to practise speaking Japanese.",
          options: ["True", "False"],
          answer: 1,
          explain: "False. Minh nói rõ bằng Present Perfect: 'Actually, no — I've never been to Japan!'.",
          ref: "Unit 10 · Present Perfect ever/never (tr. 118)"
        },
        {
          id: "e1_l3_q2",
          unit: 9,
          trap: false,
          prompt: "12. Minh began studying Japanese to understand animated films without subtitles.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. 'because I wanted to understand my favourite animations without subtitles'.",
          ref: "Unit 9 · Infinitive of purpose (tr. 108)"
        },
        {
          id: "e1_l3_q3",
          unit: 10,
          trap: true,
          prompt: "13. Minh usually studied for three hours once a week.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — bẫy 'Instead of': 'Instead of studying for three hours once a week, I practised for just twenty minutes every single morning'.",
          ref: "Unit 10 · Good learning habits (tr. 122)"
        },
        {
          id: "e1_l3_q4",
          unit: 10,
          trap: false,
          prompt: "14. Minh found that memorizing isolated word lists did not work well for him.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. 'Never! When I memorized isolated lists, I forgot them immediately'.",
          ref: "Unit 10 · Memory & learning (tr. 120)"
        },
        {
          id: "e1_l3_q5",
          unit: 9,
          trap: false,
          prompt: "15. Minh already has a definite plan to travel to Tokyo in August.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. 'I'm flying to Tokyo this August to attend a summer exchange programme'.",
          ref: "Unit 9 · Future plans (tr. 106–107)"
        }
      ]
    }
  ],

  grammar: [
    {
      id: "e1_g1",
      unit: 7,
      trap: true,
      prompt: "16. The mountain road was much ______ than I expected, and the bus ride was ______ journey of my trip.",
      options: ["more dangerous / the worst", "dangerouser / the worst", "more dangerous / the most bad"],
      answer: 0,
      explain: "'dangerous' (tính từ dài) → 'more dangerous'; 'bad' (bất quy tắc) → so sánh nhất là 'the worst'.",
      ref: "Unit 7 · Comparative & Superlative (tr. 82–85, 170)"
    },
    {
      id: "e1_g2",
      unit: 7,
      trap: true,
      prompt: "17. Excuse me, I left my wallet at the hostel. Could you ______ me 200,000 VND until tomorrow?",
      options: ["borrow", "lend", "change"],
      answer: 1,
      explain: "Bẫy borrow vs lend: 'lend + sb + money' (cho ai mượn); còn 'borrow' là mượn từ ai (borrow money from sb).",
      ref: "Unit 7 · Travel money (tr. 88)"
    },
    {
      id: "e1_g3",
      unit: 8,
      trap: true,
      prompt: "18. She ______ a recycled jacket today, and I ______ her brand very well.",
      options: ["wears / am knowing", "is wearing / am knowing", "is wearing / know"],
      answer: 2,
      explain: "Hành động tạm thời ('today') dùng Present Continuous ('is wearing'), nhưng 'know' là state verb → KHÔNG chia tiếp diễn ('know').",
      ref: "Unit 8 · State verbs (tr. 95, 172)"
    },
    {
      id: "e1_g4",
      unit: 8,
      trap: true,
      prompt: "19. My grandfather ______ long dark hair when he was at university.",
      options: ["had got", "had", "has got"],
      answer: 1,
      explain: "Bẫy 'have got' quá khứ: Tuyệt đối KHÔNG dùng 'had got' cho thì quá khứ đơn ('when he was...'), phải dùng 'had'.",
      ref: "Unit 8 · have got in past tense (tr. 173)"
    },
    {
      id: "e1_g5",
      unit: 9,
      trap: true,
      prompt: "20. Why did the wildlife filmmaker hide camera traps in the rainforest? — ______ rare animals.",
      options: ["For filming", "To film", "Filming"],
      answer: 1,
      explain: "Infinitive of purpose: Trả lời cho 'Why?' luôn dùng 'to + V-bare' ('To film'), không dùng 'for + V-ing'.",
      ref: "Unit 9 · Infinitive of purpose (tr. 108, 175)"
    },
    {
      id: "e1_g6",
      unit: 9,
      trap: true,
      prompt: "21. The seafood noodles looked ______ and tasted ______!",
      options: ["amazingly / deliciously", "amazing / delicious", "amazed / deliciously"],
      answer: 1,
      explain: "Sau động từ giác quan (look, feel, sound, taste, smell) BẮT BUỘC dùng TÍNH TỪ (amazing, delicious), không dùng trạng từ -ly.",
      ref: "Unit 9 · Sense verbs + Adj (tr. 113)"
    },
    {
      id: "e1_g7",
      unit: 10,
      trap: true,
      prompt: "22. A: '______ you ever entered a competition?' — B: 'Yes, I ______ a medal in 2024.'",
      options: ["Have / won", "Did / have won", "Have / have won"],
      answer: 0,
      explain: "Hỏi trải nghiệm ('ever') dùng Present Perfect ('Have'); kể chi tiết có mốc quá khứ ('in 2024') bắt buộc chuyển sang Past Simple ('won').",
      ref: "Unit 10 · Present Perfect vs Past Simple (tr. 120–121)"
    },
    {
      id: "e1_g8",
      unit: 10,
      trap: true,
      prompt: "23. Alexander Fleming ______ penicillin by accident, whereas Tim Berners-Lee ______ the World Wide Web.",
      options: ["invented / discovered", "discovered / invented", "learned / invented"],
      answer: 1,
      explain: "'discover' = tìm ra thứ đã có sẵn trong tự nhiên (penicillin); 'invent' = sáng chế công nghệ mới (WWW).",
      ref: "Unit 10 · discover vs invent (tr. 118)"
    },
    {
      id: "e1_g9",
      unit: 11,
      trap: true,
      prompt: "24. With a 30-day tourist visa, you ______ work in this country — it is strictly against the law.",
      options: ["don't have to", "can't", "haven't to"],
      answer: 1,
      explain: "'strictly against the law' = bị cấm → dùng 'can't' (KHÔNG dùng 'don't have to' vì don't have to nghĩa là 'không cần thiết').",
      ref: "Unit 11 · can't vs don't have to (tr. 130, 178)"
    },
    {
      id: "e1_g10",
      unit: 11,
      trap: true,
      prompt: "25. There isn't ______ open after midnight, so we have ______ to eat right now.",
      options: ["anything / nothing", "nothing / anything", "something / nothing"],
      answer: 0,
      explain: "Câu phủ định ('isn't') dùng 'anything'; câu động từ khẳng định ('have') dùng 'nothing' (tránh phủ định kép).",
      ref: "Unit 11 · Indefinite pronouns (tr. 134, 179)"
    },
    {
      id: "e1_g11",
      unit: 12,
      trap: true,
      prompt: "26. Look at the dark storm clouds. ______ the boat tour will leave on time today.",
      options: ["I think not", "I don't think", "I think won't"],
      answer: 1,
      explain: "Bẫy Unit 12: Phủ định dự đoán với 'think' luôn chuyển 'don't' ra trước: 'I don't think + S + will...' (không viết 'I think ... won't').",
      ref: "Unit 12 · I don't think ... will (tr. 142, 180)"
    },
    {
      id: "e1_g12",
      unit: 12,
      trap: true,
      prompt: "27. We flew across ______ Pacific Ocean to visit ______ Lake Baikal in ______ Russia.",
      options: ["the / - / -", "the / the / -", "- / - / the"],
      answer: 0,
      explain: "Đại dương dùng 'the' (the Pacific Ocean); hồ đơn lẻ (Lake Baikal) và quốc gia đơn (Russia) KHÔNG dùng mạo từ.",
      ref: "Unit 12 · the vs zero article (tr. 145, 180–181)"
    }
  ],

  reading: [
    {
      id: "e1_R2",
      title: "Phần 2 (Đọc hiểu): Điền biểu mẫu dạng ghi chú (5 câu × 0.2 = 1.0đ · Gap-Fill)",
      rule: "Đọc thông báo tour du lịch dưới đây và điền KHÔNG QUÁ 3 TỪ và/hoặc 1 CON SỐ vào 5 chỗ trống.",
      type: "gap",
      passageTitle: "SON TRA & HOI AN ECO-TOUR — VISITOR INFORMATION",
      paragraphs: [
        "Join our one-day eco-tour every Tuesday and Saturday! Our electric shuttle bus leaves from Dragon Bridge Gate at 7:45 a.m. Please arrive 15 minutes earlier to check in with your guide.",
        "In the morning, we visit Son Tra Nature Reserve to observe red-shanked douc langurs in the wild. In the afternoon, we travel south to Hoi An Ancient Town for a traditional lantern-making workshop and a river boat ride.",
        "The tour costs 450,000 VND for adults and 300,000 VND for students with a valid ID card. The price includes lunch and all entrance tickets, so you don't have to pay extra fees. However, tourists must bring comfortable walking shoes and a hat, and you can't feed any wild monkeys in the reserve. Book online at least two days in advance at www.greenventures.vn."
      ],
      questions: [
        {
          id: "e1_r2_q1",
          unit: 7,
          trap: true,
          prompt: "28. Bus departure time: ________________",
          accepted: ["7:45 a.m.", "7:45 am", "7:45", "7.45 am", "7.45 a.m."],
          displayAnswer: "7:45 a.m.",
          explain: "Bẫy trừ 15 phút: Xe rời đi lúc 7:45 a.m. (đến sớm 15 phút là giờ check-in, không phải departure time).",
          ref: "Đọc Phần 2 · Biểu mẫu ghi chú"
        },
        {
          id: "e1_r2_q2",
          unit: 11,
          trap: false,
          prompt: "29. Afternoon activity in Hoi An: a lantern-making workshop and a ________________",
          accepted: ["river boat ride", "boat ride"],
          displayAnswer: "river boat ride",
          explain: "Đoạn 2: 'for a traditional lantern-making workshop and a river boat ride'.",
          ref: "Unit 11 · Tourism activities"
        },
        {
          id: "e1_r2_q3",
          unit: 7,
          trap: true,
          prompt: "30. Ticket price for university students: ________________",
          accepted: ["300,000 vnd", "300000 vnd", "300,000", "300000"],
          displayAnswer: "300,000 VND",
          explain: "Bẫy giá người lớn (450,000 VND) vs sinh viên ('300,000 VND for students with a valid ID card').",
          ref: "Unit 7 · Travel money"
        },
        {
          id: "e1_r2_q4",
          unit: 11,
          trap: false,
          prompt: "31. Rule in Son Tra Reserve: visitors cannot feed ________________",
          accepted: ["wild monkeys", "any wild monkeys", "monkeys"],
          displayAnswer: "wild monkeys",
          explain: "Đoạn 3: 'you can't feed any wild monkeys in the reserve'.",
          ref: "Unit 11 · Rules & prohibition"
        },
        {
          id: "e1_r2_q5",
          unit: 11,
          trap: false,
          prompt: "32. Booking deadline: at least ________________ in advance",
          accepted: ["two days", "2 days"],
          displayAnswer: "two days (hoặc 2 days)",
          explain: "Câu cuối: 'Book online at least two days in advance'.",
          ref: "Unit 11 · book in advance (tr. 132)"
        }
      ]
    },
    {
      id: "e1_R3",
      title: "Phần 3 (Đọc hiểu): Đọc đoạn văn 150–200 từ (6 câu × 0.2 = 1.2đ · True / False)",
      rule: "Đọc kỹ bài viết (~170 từ) và chọn True (Đúng) hoặc False (Sai). Để ý các câu diễn đạt lại (paraphrase).",
      type: "tf",
      passageTitle: "HOW THE 66-DAY RULE HELPS MEMORY AND LEARNING",
      paragraphs: [
        "Many university students believe that reading their notes for five hours the night before an exam is the best way to pass. However, memory researchers say that short, daily practice works much better. In a famous study in London, scientists asked 96 volunteers to build one new daily habit, such as drinking water at lunch or running for fifteen minutes.",
        "On average, the volunteers needed 66 days before the new habit felt automatic. Simple habits took only about 18 days, while harder routines needed more than two months. Interestingly, missing a single day did not stop their progress, as long as they returned to the routine the very next morning.",
        "Teachers now apply this rule to language learning. Instead of memorizing long vocabulary lists once a week, students should review ten words every day and connect each word to a funny image or a personal story. This method takes less time and helps learners remember vocabulary for years."
      ],
      questions: [
        {
          id: "e1_r3_q1",
          unit: 10,
          trap: true,
          prompt: "33. Memory researchers agree that studying for five hours the night before an exam is the most effective method.",
          options: ["True", "False"],
          answer: 1,
          explain: "False. Nhiều sinh viên tin vậy, NHƯNG các nhà nghiên cứu nói 'However, memory researchers say that short, daily practice works much better'.",
          ref: "Unit 10 · Learning & memory (tr. 122)"
        },
        {
          id: "e1_r3_q2",
          unit: 10,
          trap: false,
          prompt: "34. Nearly one hundred people took part in the habit study in London.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. '96 volunteers' = nearly one hundred people (paraphrase số liệu).",
          ref: "Đọc Phần 3 · Paraphrase"
        },
        {
          id: "e1_r3_q3",
          unit: 10,
          trap: true,
          prompt: "35. Every volunteer in the study needed exactly 66 days to build their new habit.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — bẫy từ cực đoan 'Every / exactly': 66 ngày chỉ là mức trung bình ('On average'); thói quen đơn giản chỉ mất 18 ngày, thói quen khó mất hơn 2 tháng.",
          ref: "Đọc Phần 3 · Extreme words trap"
        },
        {
          id: "e1_r3_q4",
          unit: 10,
          trap: false,
          prompt: "36. Skipping one day by mistake will not ruin a new habit if you continue the next day.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. 'missing a single day did not stop their progress, as long as they returned to the routine the very next morning'.",
          ref: "Unit 10 · Good habits (tr. 122)"
        },
        {
          id: "e1_r3_q5",
          unit: 10,
          trap: true,
          prompt: "37. Teachers recommend memorizing long lists of isolated words once a week.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — bẫy 'Instead of': Giáo viên khuyên 'Instead of memorizing long vocabulary lists once a week, students should review ten words every day'.",
          ref: "Unit 10 · Study habits"
        },
        {
          id: "e1_r3_q6",
          unit: 10,
          trap: false,
          prompt: "38. Linking new vocabulary to images or personal stories helps students keep words in mind longer.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. 'connect each word to a funny image or a personal story... helps learners remember vocabulary for years'.",
          ref: "Unit 10 · Memory champions (tr. 120)"
        }
      ]
    },
    {
      id: "e1_R4",
      title: "Phần 4 (Đọc hiểu): Đọc đoạn văn 150–200 từ (7 câu × 0.2 = 1.4đ · Trắc nghiệm A, B, C)",
      rule: "Đọc bài viết (~175 từ) và chọn 1 đáp án đúng nhất A, B hoặc C cho 7 câu hỏi.",
      type: "mcq",
      passageTitle: "LOOKING FOR A SECOND EARTH — OR PROTECTING OUR OWN?",
      paragraphs: [
        "For decades, astronomers have searched the night sky to discover a planet similar to Earth. In 2010, a team announced Gliese 581g, a rocky world orbiting a star about 20 light years away. Because it sits at the right distance from its star, scientists thought it might have liquid water and temperatures between -31°C and -12°C — cold, yet possibly suitable for life.",
        "However, reaching even the nearest Earth-like planet is currently impossible. With today's fastest spacecraft, a journey to Gliese 581g would take hundreds of thousands of years. Most astronomers don't think humans will travel to another solar system anytime soon.",
        "Meanwhile, climate data from the last 30 years shows that our own planet is changing faster than before. Sea levels are rising, and extreme heatwaves are becoming more common worldwide. As Dr. Elena Vance recently said during an Earth Day talk, 'Studying distant planets is exciting because it helps us understand the universe. Still, we shouldn't treat space as a backup home — there is nowhere else we can realistically move to.'"
      ],
      questions: [
        {
          id: "e1_r4_q1",
          unit: 12,
          trap: false,
          prompt: "39. When did astronomers announce the discovery of Gliese 581g?",
          options: ["30 years ago", "In 2010", "Last Earth Day"],
          answer: 1,
          explain: "Đoạn 1: 'In 2010, a team announced Gliese 581g'.",
          ref: "Unit 12 · Looking for a new Earth (tr. 146)"
        },
        {
          id: "e1_r4_q2",
          unit: 12,
          trap: true,
          prompt: "40. Why were scientists particularly interested in Gliese 581g?",
          options: [
            "Because it is warmer than Earth all year round",
            "Because its position might allow liquid water to exist",
            "Because spacecraft can reach it in 20 years"
          ],
          answer: 1,
          explain: "'Because it sits at the right distance from its star, scientists thought it might have liquid water'. (20 light years là khoảng cách, không phải 20 năm bay!).",
          ref: "Unit 12 · Space (tr. 146–147)"
        },
        {
          id: "e1_r4_q3",
          unit: 12,
          trap: false,
          prompt: "41. What is the temperature range scientists estimated on Gliese 581g?",
          options: ["Above 31°C", "Between -31°C and -12°C", "Exactly 0°C"],
          answer: 1,
          explain: "Đoạn 1 nêu rõ: 'temperatures between -31°C and -12°C — cold, yet possibly suitable for life'.",
          ref: "Unit 12 · Measurements °C (tr. 142)"
        },
        {
          id: "e1_r4_q4",
          unit: 12,
          trap: true,
          prompt: "42. What do most astronomers predict about human travel to another solar system?",
          options: [
            "It will happen within the next 30 years.",
            "It won't happen in the near future.",
            "It is already possible with today's fastest spacecraft."
          ],
          answer: 1,
          explain: "Paraphrase 'don't think ... will': 'Most astronomers don't think humans will travel to another solar system anytime soon' = won't happen in the near future.",
          ref: "Unit 12 · will / won't predictions (tr. 142–143)"
        },
        {
          id: "e1_r4_q5",
          unit: 12,
          trap: false,
          prompt: "43. According to paragraph 3, what does climate data from the last 30 years show?",
          options: [
            "Sea levels are falling rapidly.",
            "Extreme heatwaves are becoming rarer.",
            "Earth's climate is changing more quickly than before."
          ],
          answer: 2,
          explain: "Đoạn 3: 'climate data from the last 30 years shows that our own planet is changing faster than before. Sea levels are rising, and extreme heatwaves are becoming more common'.",
          ref: "Unit 8 & 12 · Changing situations"
        },
        {
          id: "e1_r4_q6",
          unit: 12,
          trap: true,
          prompt: "44. What does Dr. Vance mean by 'a backup home'?",
          options: [
            "Another planet humans can move to if Earth is damaged",
            "A museum about Earth's history",
            "An underground shelter for astronauts"
          ],
          answer: 0,
          explain: "Vế giải thích ngay sau dấu gạch ngang: 'there is nowhere else we can realistically move to'.",
          ref: "Đọc Phần 4 · Vocabulary in context"
        },
        {
          id: "e1_r4_q7",
          unit: 12,
          trap: true,
          prompt: "45. What is the BEST main message of the passage?",
          options: [
            "Scientists should stop studying distant planets.",
            "Space exploration is exciting, but protecting Earth must come first.",
            "Gliese 581g will soon replace Earth."
          ],
          answer: 1,
          explain: "Bẫy suy diễn quá đà ở A (tác giả nói 'Studying distant planets is exciting'); thông điệp chính xác nhất là B.",
          ref: "Đọc Phần 4 · Main idea"
        }
      ]
    }
  ],

  writingPart1Title: "Phần 1 (Viết câu — Dạng 1: Sentence Building · 5 câu × 0.2 = 1.0đ)",
  writingPart1Rule: "Hoàn thành 5 câu dựa vào từ khóa cho sẵn (tự thêm từ / chia động từ). KHÔNG thay đổi trật tự của các từ đã cho!",
  writingPart1: [
    {
      id: "e1_w1",
      unit: 7,
      kind: "Sentence Building (Giữ nguyên trật tự từ)",
      cue: "Travelling / train / be / comfortable / than / go / bus.",
      accepted: [
        "travelling by train is more comfortable than going by bus",
        "traveling by train is more comfortable than going by bus"
      ],
      displayAnswer: "Travelling by train is more comfortable than going by bus.",
      explain: "Unit 7: 'by train', chủ ngữ V-ing chia 'is', so sánh hơn tính từ dài 'more comfortable than', và 'going by bus' song song với 'Travelling'.",
      ref: "Unit 7 · Comparative + Transport (tr. 82, 84)"
    },
    {
      id: "e1_w2",
      unit: 8,
      kind: "Sentence Building (Giữ nguyên trật tự từ)",
      cue: "My sister / wear / blue dress / and / carry / small bag / today.",
      accepted: [
        "my sister is wearing a blue dress and carrying a small bag today",
        "my sister is wearing a blue dress and is carrying a small bag today"
      ],
      displayAnswer: "My sister is wearing a blue dress and carrying a small bag today.",
      explain: "Unit 8: Dấu hiệu 'today' → Present Continuous ('is wearing ... and carrying'); nhớ thêm mạo từ 'a' trước danh từ đếm được số ít ('a blue dress', 'a small bag').",
      ref: "Unit 8 · Present Continuous & Clothes (tr. 94–95)"
    },
    {
      id: "e1_w3",
      unit: 9,
      kind: "Sentence Building (Giữ nguyên trật tự từ)",
      cue: "She / call / the cinema / yesterday / book / two tickets / the comedy.",
      accepted: [
        "she called the cinema yesterday to book two tickets for the comedy",
        "she called the cinema yesterday to book two tickets to the comedy"
      ],
      displayAnswer: "She called the cinema yesterday to book two tickets for the comedy.",
      explain: "Unit 9: 'yesterday' → Past Simple ('called'); mục đích dùng Infinitive of purpose ('to book'); 'tickets for the comedy'.",
      ref: "Unit 9 · Infinitive of purpose (tr. 108)"
    },
    {
      id: "e1_w4",
      unit: 10,
      kind: "Sentence Building (Giữ nguyên trật tự từ)",
      cue: "You / ever / forget / a friend's birthday / ?",
      accepted: [
        "have you ever forgotten a friend's birthday",
        "have you ever forgotten a friends birthday"
      ],
      displayAnswer: "Have you ever forgotten a friend's birthday?",
      explain: "Unit 10: Hỏi trải nghiệm dùng Present Perfect 'Have you ever + V3?'; cột 3 của 'forget' là 'forgotten'.",
      ref: "Unit 10 · Present Perfect & Irregular verbs (tr. 118, 182)"
    },
    {
      id: "e1_w5",
      unit: 12,
      kind: "Sentence Building (Giữ nguyên trật tự từ)",
      cue: "Amazon River / be / long / than / River Thames.",
      accepted: [
        "the amazon river is longer than the river thames"
      ],
      displayAnswer: "The Amazon River is longer than the River Thames.",
      explain: "Unit 7 & 12: Tên sông BẮT BUỘC có mạo từ 'The' trước cả hai con sông ('The Amazon River', 'the River Thames') + so sánh hơn 'longer than'.",
      ref: "Unit 12 · Articles with rivers (tr. 145, 180)"
    }
  ]
};
