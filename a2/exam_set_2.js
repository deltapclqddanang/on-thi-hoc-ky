/* ==========================================================================
   UDN Tiếng Anh A2.2 — ĐỀ SỐ 2 (Chuẩn Đề 1 Cô Giáo · Viết P1 Trắc Nghiệm A/B/C)
   - Listening (15 câu · 1.5đ): P1 5 MCQ · P2 5 Note Gap (1 word/number) · P3 5 True/False
   - Vocab & Grammar (12 câu · 2.4đ): Q16–27 (A/B/C, Unit 7–12)
   - Reading (18 câu · 3.6đ): P2 5 Note Gap (Tin nhắn + Lịch chiếu/show) · P3 6 True/False · P4 7 MCQ
   - Writing (2.5đ): P1 Q46–50 Trắc nghiệm viết câu A/B/C (1.0đ) · P2 Q51 Email >= 50 từ (1.5đ)
   ========================================================================== */

window.A2_EXAM_2 = {
  id: "exam2",
  shortLabel: "Đề 2 · Viết MCQ",
  title: "Đề Thi Thử Số 2 — Format Trắc Nghiệm Viết Câu (Chuẩn Đề 1 Cô Giáo)",
  subtitle: "Nghe 3 phần MP3 giọng Anh-Anh/Mỹ · TV-NP 12 câu · Đọc 3 bài chuẩn đề cô · Viết P1 trắc nghiệm A/B/C + Email Q51",
  writingPart1Type: "mcq",
  writingPart1Title: "WRITING · Part 1 · Questions 46–50 (5 × 0.2 = 1.0 điểm · Trắc nghiệm A/B/C)",
  writingPart1Rule: "Q46, 47, 48 & 50: chọn câu đúng ngữ pháp VÀ cùng nghĩa. Q49: chọn câu ghép đúng từ các từ cho sẵn (giống Đề 1 của cô).",
  listening: [
    {
      id: "e2_L1",
      audioFile: "audio/e2_L1.mp3",
      title: "LISTENING · Part 1 · Questions 1–5 (5 × 0.1 = 0.5đ · A, B, C)",
      rule: "You will hear five short recordings. You will hear each recording TWICE. Choose the correct answer.",
      type: "mcq",
      script:
        "Question 1.\n" +
        "Man: Good afternoon. I'd like two tickets for the Cham Museum, please.\n" +
        "Cashier: Certainly, sir. Adult tickets are sixty thousand dong each, so that's one hundred and twenty thousand.\n" +
        "Man: Oh, wait — my daughter is a university student. Here's her student card!\n" +
        "Cashier: In that case, her ticket is half price — just thirty thousand. So your total is ninety thousand dong.\n\n" +
        "Question 2.\n" +
        "Man: Have you met our new English teacher yet, Hoa?\n" +
        "Hoa: Yes! He came into the library this morning. I expected an older man with a beard, like Mr Brown, but he's quite young. He's got curly brown hair and wears round glasses.\n\n" +
        "Question 3.\n" +
        "Boy: Hey Mai, are you still going to the cinema with us on Sunday afternoon?\n" +
        "Mai: I'm really sorry, Minh, I can't make it. I wanted to see that new comedy, and I don't have to study for any tests this weekend, but my cousins from Quang Ngai are visiting, so I'm going to stay home and cook lunch with my mum.\n\n" +
        "Question 4.\n" +
        "Woman: You're very sporty, David! Have you ever tried water sports in Vietnam?\n" +
        "David: Well, I went snorkelling on Cham Island last summer and I've been kayaking on the Han River twice. I'd love to try surfing at My Khe Beach next month, because I've never done that before!\n\n" +
        "Question 5.\n" +
        "Announcement: Attention all university library users. You don't have to pay any fee to borrow books, and you can keep them for two weeks. Remember that you can't bring hot food into the reading rooms. All students have to scan their student card at the front gate when entering and leaving.",
      questions: [
        {
          id: "e2_l1_q1",
          unit: 7,
          trap: true,
          prompt: "1. How much does the man pay for the museum tickets?",
          options: ["120,000 dong", "90,000 dong", "60,000 dong"],
          answer: 1,
          explain: "Bẫy giảm giá sinh viên: ban đầu tính 120,000đ, nhưng con gái có thẻ sinh viên giảm nửa giá còn 30,000đ → tổng là 'ninety thousand dong' (90,000 dong).",
          ref: "Listening P1 · Prices & Numbers"
        },
        {
          id: "e2_l1_q2",
          unit: 8,
          trap: true,
          prompt: "2. What does the new English teacher look like?",
          options: [
            "curly brown hair and glasses",
            "short grey hair and a beard",
            "curly brown hair and a beard"
          ],
          answer: 0,
          explain: "Hoa chỉ tưởng thầy có râu giống Mr Brown; thực tế thầy còn trẻ: 'He's got curly brown hair and wears round glasses'.",
          ref: "Listening P1 · Unit 8 (Appearance)"
        },
        {
          id: "e2_l1_q3",
          unit: 9,
          trap: true,
          prompt: "3. What is Mai going to do on Sunday?",
          options: [
            "go to the cinema",
            "study for a test",
            "stay at home and cook with her mum"
          ],
          answer: 2,
          explain: "Không đi xem phim ('can't make it'), không phải ôn thi ('don't have to study'), mà ở nhà nấu ăn vì anh chị họ đến chơi.",
          ref: "Listening P1 · Unit 9 (be going to)"
        },
        {
          id: "e2_l1_q4",
          unit: 10,
          trap: true,
          prompt: "4. Which sport has David never tried?",
          options: ["snorkelling", "kayaking", "surfing"],
          answer: 2,
          explain: "David đã lặn ống thở ('went snorkelling') và chèo kayak 2 lần ('been kayaking twice'), còn lướt sóng thì chưa từng thử ('try surfing ... never done that before').",
          ref: "Listening P1 · Unit 10 (Present Perfect + never)"
        },
        {
          id: "e2_l1_q5",
          unit: 11,
          trap: true,
          prompt: "5. What do students have to do at the library?",
          options: [
            "pay a small fee to borrow books",
            "scan their student card at the gate",
            "return books after one week"
          ],
          answer: 1,
          explain: "Không phải trả phí ('don't have to pay'), được giữ 2 tuần; điều bắt buộc là: 'All students have to scan their student card at the front gate'.",
          ref: "Listening P1 · Unit 11 (have to / don't have to)"
        }
      ]
    },
    {
      id: "e2_L2",
      audioFile: "audio/e2_L2.mp3",
      title: "LISTENING · Part 2 · Questions 6–10 (5 × 0.1 = 0.5đ · Note Completion)",
      rule: "Listen to a message from a cooking school. Write ONE WORD or A NUMBER for each answer.",
      type: "gap",
      script:
        "Hello! You've reached Fresh Kitchen Cooking School. Here is the information about our popular Summer Cooking Course for beginners.\n" +
        "We normally open classes on the seventh of June, but because of the holiday, this summer's course starts on the fourteenth of June.\n" +
        "Classes run twice a week, on Monday and Thursday evenings, starting at six o'clock.\n" +
        "Each lesson lasts ninety minutes, and you get to taste everything you cook at the end!\n" +
        "The standard price is sixty pounds, but if you show a student card when you book, you only pay forty-five pounds — and all ingredients are included.\n" +
        "Your teacher will be our head chef, Ms Turner. That's spelt T - U - R - N - E - R. Please call back between nine and five to reserve your place!",
      questions: [
        {
          id: "e2_l2_q1",
          unit: 10,
          trap: true,
          prompt: "6. SUMMER COOKING COURSE — Starts on: ……… June (number only)",
          accepted: ["14", "14th"],
          displayAnswer: "14",
          explain: "Bẫy ngày thường lệ (7th) vs mùa hè năm nay ('starts on the fourteenth of June' → 14).",
          ref: "Listening P2 · Dates"
        },
        {
          id: "e2_l2_q2",
          unit: 7,
          trap: false,
          prompt: "7. Classes are on Monday and ………",
          accepted: ["thursday"],
          displayAnswer: "Thursday",
          explain: "Nghe trực tiếp: 'on Monday and Thursday evenings'.",
          ref: "Listening P2 · Days of the week"
        },
        {
          id: "e2_l2_q3",
          unit: 7,
          trap: false,
          prompt: "8. Each lesson lasts: ……… minutes (number only)",
          accepted: ["90", "ninety"],
          displayAnswer: "90",
          explain: "Nghe trực tiếp: 'Each lesson lasts ninety minutes'.",
          ref: "Listening P2 · Duration"
        },
        {
          id: "e2_l2_q4",
          unit: 7,
          trap: true,
          prompt: "9. Price for students: £ ……… (number only)",
          accepted: ["45", "£45"],
          displayAnswer: "45",
          explain: "£60 là giá thường; giá sinh viên chỉ còn 'forty-five pounds' (45).",
          ref: "Listening P2 · Discounts"
        },
        {
          id: "e2_l2_q5",
          unit: 10,
          trap: false,
          prompt: "10. Chef's surname: Ms ………",
          accepted: ["turner"],
          displayAnswer: "Turner",
          explain: "Đánh vần từng chữ cái: T-U-R-N-E-R → Turner.",
          ref: "Listening P2 · Spelling names"
        }
      ]
    },
    {
      id: "e2_L3",
      audioFile: "audio/e2_L3.mp3",
      title: "LISTENING · Part 3 · Questions 11–15 (5 × 0.1 = 0.5đ · True / False)",
      rule: "Listen to Ben and Thao talking about her holiday on Phu Quoc Island. Are the sentences True or False?",
      type: "tf",
      script:
        "Ben: Hey Thao! I heard you just came back from Phu Quoc Island. How was the weather?\n" +
        "Thao: Well, it's September, so I expected heavy rain all day! Actually, it was much sunnier than I thought — we only had one short shower on the last afternoon.\n" +
        "Ben: Lucky you! Did you take the ferry from the mainland?\n" +
        "Thao: No, my parents didn't want to spend hours on a bus and a boat, so we flew straight from Da Nang. The flight took under two hours and was super comfortable.\n" +
        "Ben: What was the best part of the trip?\n" +
        "Thao: Definitely the night market! We tried grilled squid and fresh sea urchin. Everything tasted amazing, though the prices were a bit higher than in Da Nang.\n" +
        "Ben: Did you go diving to see the coral reefs?\n" +
        "Thao: My brother did, and he loved it, but I've never tried diving — I'm a little nervous underwater! So I stayed on the boat and took photos instead.\n" +
        "Ben: Would you like to go back one day?\n" +
        "Thao: Yes! Next time I want to visit in February during the dry season, when the sea is even clearer.",
      questions: [
        {
          id: "e2_l3_q1",
          unit: 12,
          trap: true,
          prompt: "11. The weather on Phu Quoc Island was sunnier than Thao expected.",
          options: ["True", "False"],
          answer: 0,
          explain: "True — Thảo tưởng sẽ mưa cả ngày nhưng thực tế 'it was much sunnier than I thought'.",
          ref: "Listening P3 · Weather & Comparatives"
        },
        {
          id: "e2_l3_q2",
          unit: 7,
          trap: true,
          prompt: "12. Thao and her parents travelled to the island by ferry.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — Họ không đi phà/xe buýt mà bay thẳng từ Đà Nẵng ('we flew straight from Da Nang').",
          ref: "Listening P3 · Unit 7 (Transport)"
        },
        {
          id: "e2_l3_q3",
          unit: 7,
          trap: true,
          prompt: "13. Food at the night market was cheaper than in Da Nang.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — Thảo nói giá đắt hơn một chút so với Đà Nẵng ('the prices were a bit higher than in Da Nang').",
          ref: "Listening P3 · Comparatives"
        },
        {
          id: "e2_l3_q4",
          unit: 10,
          trap: true,
          prompt: "14. Thao went diving to see the coral reefs.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — Bẫy người khác làm: anh/em trai mới đi lặn ('My brother did'), còn Thảo chưa bao giờ lặn ('I've never tried diving') và chỉ ngồi trên thuyền.",
          ref: "Listening P3 · Unit 10 (Present Perfect)"
        },
        {
          id: "e2_l3_q5",
          unit: 12,
          trap: false,
          prompt: "15. Thao hopes to visit Phu Quoc again in a different season.",
          options: ["True", "False"],
          answer: 0,
          explain: "True — 'Next time I want to visit in February during the dry season'.",
          ref: "Listening P3 · Future wishes & Seasons"
        }
      ]
    }
  ],

  grammar: [
    {
      id: "e2_g_q1",
      unit: 10,
      trap: true,
      prompt: "16. He ______ to Korea in 2021, and he ______ there three times since then.",
      options: ["went / went", "went / has been", "has gone / went"],
      answer: 1,
      explain: "'in 2021' (mốc quá khứ đóng) → Past Simple ('went'); 'three times since then' (từ đó tới nay) → Present Perfect ('has been').",
      ref: "Unit 10 · Past Simple vs Present Perfect"
    },
    {
      id: "e2_g_q2",
      unit: 9,
      trap: true,
      prompt: "17. Those freshly baked cookies smell ______. Can I try one?",
      options: ["delicious", "deliciously", "like delicious"],
      answer: 0,
      explain: "Sense verb 'smell' + TÍNH TỪ ('smell delicious'). Chỉ dùng 'smell like' trước DANH TỪ.",
      ref: "Unit 9 · Sense verbs + Adj"
    },
    {
      id: "e2_g_q3",
      unit: 12,
      trap: false,
      prompt: "18. Look at those black clouds and the strong wind! It ______ soon.",
      options: ["rains", "will to rain", "'s going to rain"],
      answer: 2,
      explain: "Dự đoán có bằng chứng nhìn thấy ngay trước mắt (mây đen + gió lớn) → dùng 'be going to'.",
      ref: "Unit 9 & 12 · be going to for predictions"
    },
    {
      id: "e2_g_q4",
      unit: 7,
      trap: false,
      prompt: "19. This is ______ café on the street, and it's also ______ than the big chains.",
      options: [
        "the friendliest / quieter",
        "the friendliest / more quieter",
        "the friendlier / quieter"
      ],
      answer: 0,
      explain: "So sánh nhất của 'friendly' là 'the friendliest'; so sánh hơn của 'quiet' là 'quieter' (không ghép 'more quieter').",
      ref: "Unit 7–8 · Comparatives & Superlatives"
    },
    {
      id: "e2_g_q5",
      unit: 11,
      trap: true,
      prompt: "20. Visitors ______ pay to enter the park, but they ______ put their rubbish in the bins.",
      options: [
        "don't have to / have to",
        "mustn't / have to",
        "don't have to / don't have to"
      ],
      answer: 0,
      explain: "Không bắt buộc trả tiền ('don't have to pay'), nhưng bắt buộc bỏ rác vào thùng ('have to put').",
      ref: "Unit 11 · don't have to vs have to"
    },
    {
      id: "e2_g_q6",
      unit: 11,
      trap: true,
      prompt: "21. Nobody ______ the strange noise outside, so everyone kept sleeping.",
      options: ["didn't hear", "don't hear", "heard"],
      answer: 2,
      explain: "Bẫy phủ định kép: 'Nobody' tự nó đã mang nghĩa phủ định nên động từ theo sau PHẢI chia khẳng định ('Nobody heard').",
      ref: "Unit 11 · Indefinite pronouns (Nobody + V+)"
    },
    {
      id: "e2_g_q7",
      unit: 11,
      trap: true,
      prompt: "22. Could you ______ me your charger for ten minutes? My battery is almost dead.",
      options: ["borrow", "lend", "take"],
      answer: 1,
      explain: "'lend + người + vật' = cho ai mượn cái gì (khác 'borrow + vật + from + người' = mượn từ ai).",
      ref: "Unit 11 · lend vs borrow"
    },
    {
      id: "e2_g_q8",
      unit: 12,
      trap: true,
      prompt: "23. Which sentence is correct?",
      options: [
        "They sailed down Amazon River and visited the Lake Victoria.",
        "They sailed down the Amazon River and visited Lake Victoria.",
        "They sailed down the Amazon River and visited the Lake Victoria."
      ],
      answer: 1,
      explain: "Tên sông BẮT BUỘC có 'the' ('the Amazon River'); tên hồ đơn KHÔNG có 'the' ('Lake Victoria').",
      ref: "Unit 12 · Geography & Articles"
    },
    {
      id: "e2_g_q9",
      unit: 12,
      trap: true,
      prompt: "24. I don't think it ______ cold tonight, so you ______ bring a heavy jacket.",
      options: [
        "will be / have to",
        "won't be / don't have to",
        "will be / don't have to"
      ],
      answer: 2,
      explain: "'I don't think it will be cold' (không lặp 'won't') + hệ quả 'so you don't have to bring a heavy jacket'.",
      ref: "Unit 12 · I don't think + will"
    },
    {
      id: "e2_g_q10",
      unit: 7,
      trap: false,
      prompt: "25. \"How ______ does the flight to Bangkok take?\" \"About an hour and a half.\"",
      options: ["much", "long", "far"],
      answer: 1,
      explain: "Hỏi thời lượng chuyến đi dùng 'How long does ... take?'.",
      ref: "Unit 7 · Travel questions"
    },
    {
      id: "e2_g_q11",
      unit: 10,
      trap: false,
      prompt: "26. Trang has known her best friend ______ primary school, and they've studied together ______ eight years.",
      options: ["for / since", "since / for", "since / since"],
      answer: 1,
      explain: "'since + mốc thời gian' ('since primary school'), 'for + khoảng thời gian' ('for eight years').",
      ref: "Unit 10 · since vs for"
    },
    {
      id: "e2_g_q12",
      unit: 10,
      trap: true,
      prompt: "27. We ______ booked our hotel room ______, so we don't need to worry.",
      options: ["have / already", "already / yet", "have / yet"],
      answer: 0,
      explain: "Câu khẳng định nói việc đã xong rồi dùng 'have ... already' (tuyệt đối không dùng 'yet' trong câu khẳng định).",
      ref: "Unit 10 · already vs yet"
    }
  ],

  reading: [
    {
      id: "e2_R2",
      title: "READING · Part 2 · Questions 28–32 (5 × 0.2 = 1.0đ · Message & Timetable)",
      rule: "Read Nam's message and the Ocean World timetable. Complete Trang's notes. Write ONE or TWO WORDS or A NUMBER for each answer.",
      type: "gap",
      passageTitle: "Nam's message & Ocean World Park Timetable",
      paragraphs: [
        "Hi Trang,\nLet's go to Ocean World Park on Saturday afternoon! I don't want to watch the shark feeding — sharks scare me a bit! I know you love sea lions, but I've already seen Sea Lion Fun last month. I finish my English class at 1.30, and the bus to the park takes twenty minutes, so let's catch the first show after I arrive. We're both university students, so bring your student card. You buy both tickets at the gate, and I'll pay for our drinks!\nNam",
        "OCEAN WORLD PARK · SATURDAY SHOWS\n1.30 p.m. Sea Lion Fun (sea lions) · 1.45 p.m. Shark Tank (sharks) · 2.15 p.m. Blue Dolphins (dolphins) · 2.30 p.m. Penguin Parade (penguins) · 4.00 p.m. Blue Dolphins (dolphins)\nTickets: adults 110,000 dong · students 85,000 dong"
      ],
      questions: [
        {
          id: "e2_r2_q1",
          unit: 9,
          trap: true,
          prompt: "28. Show: Blue ………",
          accepted: ["dolphins", "blue dolphins"],
          displayAnswer: "Dolphins",
          explain: "Không xem Shark Tank, đã xem Sea Lion Fun; Nam tới lúc 1.50 p.m. → suất đầu tiên sau 1.50 là '2.15 p.m. Blue Dolphins'.",
          ref: "Reading P2 · Elimination & Time matching"
        },
        {
          id: "e2_r2_q2",
          unit: 7,
          trap: true,
          prompt: "29. The show starts at: ……… p.m. (e.g. 9.45)",
          accepted: ["2.15", "2:15"],
          displayAnswer: "2.15",
          explain: "Suất 'Blue Dolphins' đầu tiên sau khi Nam đến lúc 1.50 là 2.15 p.m. (không phải 4.00 p.m.).",
          ref: "Reading P2 · Timetable scanning"
        },
        {
          id: "e2_r2_q3",
          unit: 7,
          trap: true,
          prompt: "30. I pay for the tickets: ……… dong (numbers only, no dots or commas)",
          accepted: ["170000", "170,000", "170.000"],
          displayAnswer: "170000",
          explain: "Cả hai đều là sinh viên (85,000đ × 2 vé = 170000 dong).",
          ref: "Reading P2 · Student ticket calculation"
        },
        {
          id: "e2_r2_q4",
          unit: 9,
          trap: false,
          prompt: "31. Nam is going to buy the ………",
          accepted: ["drinks"],
          displayAnswer: "drinks",
          explain: "Cuối tin nhắn: 'and I'll pay for our drinks!'.",
          ref: "Reading P2 · Detail scanning"
        },
        {
          id: "e2_r2_q5",
          unit: 7,
          trap: true,
          prompt: "32. Nam gets to the park at about: ……… p.m. (e.g. 9.45)",
          accepted: ["1.50", "1:50"],
          displayAnswer: "1.50",
          explain: "Lớp tiếng Anh xong lúc 1.30 + đi xe buýt 20 phút = 1.50 p.m.",
          ref: "Reading P2 · Time calculation"
        }
      ]
    },
    {
      id: "e2_R3",
      title: "READING · Part 3 · Questions 33–38 (6 × 0.2 = 1.2đ · True / False)",
      rule: "Read the text (185 words). Are the sentences True or False?",
      type: "tf",
      passageTitle: "From Office Worker to Baker",
      paragraphs: [
        "Four years ago, Pham Thi Hanh worked as an accountant in a large company in Hanoi. Her salary was higher than most of her classmates', but she was always stressed and rarely had time to cook. \"I sat at a desk for nine hours every day,\" she says. \"I bought nice clothes, yet I never felt excited about Monday mornings.\"",
        "In 2022, Hanh decided to leave her job and move back to her hometown in Hue. She opened a tiny bread and cake shop with her younger sister. The first six months were really tough. Few people knew about the shop, and Hanh had to borrow money from her aunt to buy a better oven.",
        "Since then, business has improved a lot. Tourists and local students now queue outside every morning for her warm banana cakes and herbal tea. Hanh and her sister have already paid their aunt back. \"I earn less money than I did in Hanoi,\" Hanh admits, \"but I finish work at three and walk by the river. I'm much happier now.\"",
        "Next year, Hanh is going to teach weekend baking classes for teenagers. \"Many young people buy cakes every week, but they've never made bread with their own hands!\""
      ],
      questions: [
        {
          id: "e2_r3_q1",
          unit: 7,
          trap: false,
          prompt: "33. Hanh earned more than most of her former classmates when she lived in Hanoi.",
          options: ["True", "False"],
          answer: 0,
          explain: "True — 'Her salary was higher than most of her classmates''.",
          ref: "Reading P3 · Paragraph 1"
        },
        {
          id: "e2_r3_q2",
          unit: 10,
          trap: true,
          prompt: "34. Hanh moved back to Hue because the company closed down.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — Cô chủ động xin nghỉ việc ('decided to leave her job'), không phải công ty đóng cửa.",
          ref: "Reading P3 · Paragraph 2"
        },
        {
          id: "e2_r3_q3",
          unit: 11,
          trap: false,
          prompt: "35. Hanh needed financial help from a relative during her first year.",
          options: ["True", "False"],
          answer: 0,
          explain: "True — 'Hanh had to borrow money from her aunt to buy a better oven' (aunt = a relative).",
          ref: "Reading P3 · Paragraph 2"
        },
        {
          id: "e2_r3_q4",
          unit: 10,
          trap: true,
          prompt: "36. Hanh still hasn't returned the money to her aunt.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — Họ đã trả hết tiền cho dì rồi ('have already paid their aunt back').",
          ref: "Reading P3 · Paragraph 3"
        },
        {
          id: "e2_r3_q5",
          unit: 7,
          trap: true,
          prompt: "37. Hanh makes more money from her bakery than she did as an accountant.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — Hạnh thừa nhận kiếm ít hơn ('I earn less money than I did in Hanoi').",
          ref: "Reading P3 · Paragraph 3"
        },
        {
          id: "e2_r3_q6",
          unit: 10,
          trap: false,
          prompt: "38. Hanh believes many teenagers have little experience of baking bread themselves.",
          options: ["True", "False"],
          answer: 0,
          explain: "True — 'Many young people buy cakes every week, but they've never made bread with their own hands!'.",
          ref: "Reading P3 · Paragraph 4"
        }
      ]
    },
    {
      id: "e2_R4",
      title: "READING · Part 4 · Questions 39–45 (7 × 0.2 = 1.4đ · Multiple Choice A, B, C)",
      rule: "Read the text (210 words). Choose the correct answer.",
      type: "mcq",
      passageTitle: "The Town Without Cars",
      paragraphs: [
        "Bramley is a small historic town in Wales with around 4,000 residents. Ten years ago, its narrow central streets were always blocked with cars and delivery vans. The air smelled of petrol, pavements were crowded, and parents were afraid to let their children walk to school alone.",
        "In 2019, the town council introduced a bold plan. Drivers can't take private cars into the town centre between 8 a.m. and 6 p.m. Instead, visitors have to leave their cars in a large car park outside the town and take a free electric shuttle bus, or walk ten minutes along the river.",
        "At first, many shopkeepers were angry. \"We thought customers would stop coming,\" says Owen Davies, who runs a family bookshop on the High Street. \"Instead, people walk slowly, look in shop windows and stay for coffee. I've actually sold more books since 2019 than ever before!\"",
        "Not everyone agrees. A few older residents say carrying heavy shopping bags to the bus stop is harder than before. Still, most people feel Bramley is cleaner, safer and friendlier now. \"Streets are for people, not for metal boxes,\" Owen smiles."
      ],
      questions: [
        {
          id: "e2_r4_q1",
          unit: 7,
          trap: false,
          prompt: "39. What was a problem in Bramley ten years ago?",
          options: [
            "There were too many vehicles in the narrow streets.",
            "There were no schools in the town centre.",
            "The electric buses were always late."
          ],
          answer: 0,
          explain: "Đoạn 1: 'narrow central streets were always blocked with cars and delivery vans'.",
          ref: "Reading P4 · Paragraph 1"
        },
        {
          id: "e2_r4_q2",
          unit: 11,
          trap: false,
          prompt: "40. What do visitors who drive to Bramley have to do during the day?",
          options: [
            "pay an expensive entry fee in the town centre",
            "park outside the centre and walk or use a shuttle bus",
            "visit the town only after 6 p.m."
          ],
          answer: 1,
          explain: "Đoạn 2: 'leave their cars in a large car park outside the town and take a free electric shuttle bus, or walk'.",
          ref: "Reading P4 · Paragraph 2"
        },
        {
          id: "e2_r4_q3",
          unit: 10,
          trap: false,
          prompt: "41. Why was Owen worried when the new rules started?",
          options: [
            "He thought he would lose customers.",
            "He didn't know how to drive the shuttle bus.",
            "He wanted to move his bookshop out of town."
          ],
          answer: 0,
          explain: "Đoạn 3: 'We thought customers would stop coming'.",
          ref: "Reading P4 · Paragraph 3"
        },
        {
          id: "e2_r4_q4",
          unit: 10,
          trap: false,
          prompt: "42. What has happened to Owen's bookshop since 2019?",
          options: [
            "It has closed on weekdays.",
            "It has done better business than before.",
            "It has changed into a coffee shop."
          ],
          answer: 1,
          explain: "Đoạn 3: 'I've actually sold more books since 2019 than ever before!'.",
          ref: "Reading P4 · Paragraph 3"
        },
        {
          id: "e2_r4_q5",
          unit: 7,
          trap: false,
          prompt: "43. Why are shops on the High Street busier now?",
          options: [
            "Prices in Bramley are half what they used to be.",
            "People on foot take more time to look around.",
            "The town now has 40,000 residents."
          ],
          answer: 1,
          explain: "Đoạn 3: 'people walk slowly, look in shop windows and stay for coffee'.",
          ref: "Reading P4 · Paragraph 3"
        },
        {
          id: "e2_r4_q6",
          unit: 11,
          trap: true,
          prompt: "44. Who finds the new rules difficult?",
          options: [
            "all the shopkeepers on the High Street",
            "most parents of schoolchildren",
            "some older people carrying heavy bags"
          ],
          answer: 2,
          explain: "Đoạn 4: 'A few older residents say carrying heavy shopping bags to the bus stop is harder than before'.",
          ref: "Reading P4 · Paragraph 4"
        },
        {
          id: "e2_r4_q7",
          unit: 12,
          trap: false,
          prompt: "45. What does Owen mean by 'Streets are for people, not for metal boxes'?",
          options: [
            "Town centres should be pleasant for people rather than full of cars.",
            "The council should remove all rubbish bins from the High Street.",
            "Delivery vans should use cardboard boxes instead of metal ones."
          ],
          answer: 0,
          explain: "'metal boxes' ẩn dụ cho ô tô — ý Owen là đường phố nên dành cho con người chứ không phải chật cứng xe hơi.",
          ref: "Reading P4 · Figurative meaning"
        }
      ]
    }
  ],

  writingPart1: [
    {
      id: "e2_w1_q1",
      unit: 10,
      format: "transformation",
      trap: true,
      prompt: "46. The last time I visited my aunt was two years ago.",
      options: [
        "I haven't visited my aunt for two years.",
        "I haven't visited my aunt since two years.",
        "I didn't visit my aunt for two years."
      ],
      answer: 0,
      explain: "'The last time I + V2 ... was [khoảng thời gian] ago' = 'I haven't + V3 ... for [khoảng thời gian]'. (Tuyệt đối không dùng 'since two years').",
      ref: "Writing P1 · Unit 10 (Present Perfect + for)"
    },
    {
      id: "e2_w1_q2",
      unit: 7,
      format: "transformation",
      trap: true,
      prompt: "47. My laptop is heavier than yours.",
      options: [
        "Your laptop is lighter than my.",
        "Your laptop is lighter than mine.",
        "Your laptop is heavier than mine."
      ],
      answer: 1,
      explain: "Đảo ngược so sánh ('heavier' ↔ 'lighter') và dùng đại từ sở hữu 'mine' (= my laptop), không đứng trơ 'my' ở cuối câu.",
      ref: "Writing P1 · Unit 7 (Comparatives & Possessive pronouns)"
    },
    {
      id: "e2_w1_q3",
      unit: 11,
      format: "transformation",
      trap: true,
      prompt: "48. It isn't necessary to bring your own helmet.",
      options: [
        "You can't bring your own helmet.",
        "You shouldn't bring your own helmet.",
        "You don't have to bring your own helmet."
      ],
      answer: 2,
      explain: "'It isn't necessary to V' đồng nghĩa 100% với 'You don't have to V' (không bắt buộc).",
      ref: "Writing P1 · Unit 11 (don't have to)"
    },
    {
      id: "e2_w1_q4",
      unit: 10,
      format: "building",
      trap: true,
      prompt: "49. Choose the correct sentence: She / never / eat / Korean food / but / she / want / try / it / next week",
      options: [
        "She has never eaten Korean food, but she wants trying it next week.",
        "She has never eat Korean food, but she wants to try it next week.",
        "She has never eaten Korean food, but she wants to try it next week."
      ],
      answer: 2,
      explain: "Present Perfect cần V3 bất quy tắc 'eaten' (eat–ate–eaten), và sau 'want' bắt buộc dùng 'to + V' ('wants to try').",
      ref: "Writing P1 · Unit 9–10 (V3 & want to V)"
    },
    {
      id: "e2_w1_q5",
      unit: 11,
      format: "transformation",
      trap: true,
      prompt: "50. Let's not walk to the station. It is raining heavily today.",
      options: [
        "We shouldn't walk to the station because it is raining heavily today.",
        "We shouldn't walk to the station, so it is raining heavily today.",
        "We don't have to walk to the station because it is raining heavily today."
      ],
      answer: 0,
      explain: "'Let's not...' (khuyên không nên) → 'We shouldn't...', nối nguyên nhân bằng 'because' (không dùng 'so' vì sẽ ngược nguyên nhân–kết quả).",
      ref: "Writing P1 · Unit 11 (shouldn't + because)"
    }
  ],

  writingPart2: {
    id: "e2_w2_trip",
    title: "Q51 · Email kể về một chuyến đi mới về (chuẩn Đề 2 của cô)",
    instruction:
      "You have just come back from a trip. Write an email to your friend Sam of at least 50 words.\n" +
      "In your email:\n" +
      "– say where you went and how you travelled\n" +
      "– say one thing you did on this trip that you have never done before\n" +
      "– compare the place with your city\n" +
      "– say what you are going to do next holiday\n\n" +
      "Start with Hi / Hello / Dear Sam, and finish with Best wishes / See you soon / Love … Write full sentences with full stops.",
    rubric: [
      { id: "len", label: "Đạt tối thiểu 50 từ (khuyên viết 65–85 từ)", check: (t, wc) => wc >= 50 },
      { id: "frame", label: "Đủ khung Email: Mở đầu (Hi/Hello/Dear) & Kết (Best wishes/See you soon/Love)", check: (t) => /\b(hi|hello|dear)\b/i.test(t) && /\b(best wishes|see you soon|love|best|regards)\b/i.test(t) },
      { id: "past", label: "Ý 1: Nêu địa điểm & phương tiện bằng Past Simple (went / travelled / took / flew)", check: (t) => /\b(went|travelled|traveled|took|flew|drove|rode)\b/i.test(t) && /\b(train|bus|plane|car|motorbike|boat|coach|bike)\b/i.test(t) },
      { id: "never", label: "Ý 2: Trải nghiệm lần đầu (never ... before / first time)", check: (t) => /\b(never|first time)\b/i.test(t) },
      { id: "comp_plan", label: "Ý 3 & 4: So sánh với thành phố mình VÀ kế hoạch kỳ nghỉ tới (going to)", check: (t) => /\b(more|quieter|cooler|cleaner|bigger|smaller|cheaper|better|warmer|busier|than)\b/i.test(t) && /\bgoing to\b/i.test(t) }
    ],
    sample:
      "Dear Sam,\n\nI have just come back from a wonderful weekend trip to Da Lat with my classmates! We travelled there by night coach because it was cheaper than flying. On Saturday morning, I went kayaking on Tuyen Lam Lake — I had never tried kayaking before, and it was amazing! Da Lat is much cooler and quieter than Da Nang, and the pine forests look beautiful. Next holiday, I am going to visit Phu Quoc Island with my family.\n\nBest wishes,\nTriet",
    sampleNotes:
      "81 từ · Đủ trọn 4 gạch đầu dòng đề cô: Past Simple + phương tiện ('travelled by night coach'), trải nghiệm lần đầu ('never tried kayaking before'), so sánh ('much cooler and quieter than Da Nang'), và kế hoạch ('am going to visit').",
    template: [
      "Mở đầu: Dear Sam,",
      "Ý 1 (Past Simple + Transport): I just came back from a trip to [địa điểm]. We travelled there by [train/bus/plane].",
      "Ý 2 (First time / never): On the trip, I [hoạt động] — I have never done that before!",
      "Ý 3 (So sánh): [Địa điểm] is much [cooler / quieter / more crowded] than my city.",
      "Ý 4 (Going to) + Kết: Next holiday, I am going to [dự định]. Best wishes, [Tên]."
    ],
    keyVocab: ["travelled by", "never ... before", "much cooler / quieter than", "am going to visit"]
  }
};
