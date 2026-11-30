/* ==========================================================================
   UDN Tiếng Anh A2.2 (2026) — Ngân hàng đề "Bẫy Sâu" bám sát Life 2E (Unit 7–12)
   Nguồn trích xuất qua NotebookLM: SACHA2.pdf (tr. 81–190)
   ========================================================================== */

window.EXAM_DATA = {
  listening: [
    {
      id: "L1",
      title: "Part 1: Hội thoại ngắn (5 câu · Trắc nghiệm A/B/C)",
      rule: "Nghe kỹ các chi tiết tự đính chính (self-correction) — đáp án đầu tiên thường là bẫy!",
      type: "mcq",
      script:
        "Conversation 1. Tourist: Excuse me, can I change 200 dollars into euros? Clerk: Sure, the rate is good today. Tourist: Actually, wait — I still have some cash in my hotel safe, so could I change 150 dollars instead? And can I pay the service fee by credit card? Clerk: I'm afraid we only take cash for the fee, sir. " +
        "Conversation 2. Anna: Are you free tonight? There is a documentary at the Tallgrass Cinema at seven fifteen. Ben: I'd love to, but I'm working until seven thirty. Is there a later show? Anna: Let me check... Yes, there is a comedy at eight forty-five, or a thriller at eight fifteen. Ben: Let's watch the thriller at eight fifteen — I can take a taxi straight from the office. " +
        "Conversation 3. Receptionist: Good morning, Encasa Hotel. Did you say your email is d-a-v-i-d dot l-e at mail dot com? Caller: Almost! It's not E for England at the end of my surname — it's A for apple, so L-A, not L-E. Receptionist: Got it, thank you. " +
        "Conversation 4. Traveller: Do I have to book a tour guide to visit the national park? Officer: No, you don't have to book a guide — independent visitors are welcome. However, you can't camp overnight inside the forest without a special permit. " +
        "Conversation 5. Linh: How are you getting to Hoi An tomorrow? Are you going by motorbike? Nam: I planned to cycle there to save money, but the weather forecast says it will be 38 degrees Celsius, so I'm taking the early bus instead.",
      questions: [
        {
          id: "l1_q1",
          unit: 7,
          trap: true,
          prompt: "1. How much money does the tourist finally decide to change?",
          options: ["$200", "$150", "$50"],
          answer: 1,
          explain: "Bẫy tự sửa thông tin: Ban đầu khách hỏi đổi $200, nhưng ngay sau đó nói 'Actually, wait... could I change 150 dollars instead?'.",
          ref: "Unit 7 · Travel money (SACHA2.pdf, tr. 88)"
        },
        {
          id: "l1_q2",
          unit: 9,
          trap: true,
          prompt: "2. Which film are Anna and Ben going to see tonight?",
          options: ["A documentary at 7:15", "A comedy at 8:45", "A thriller at 8:15"],
          answer: 2,
          explain: "Ben làm việc tới 7:30 nên lỡ suất 7:15; giữa hai suất muộn hơn (comedy 8:45 và thriller 8:15), Ben chốt 'Let's watch the thriller at eight fifteen'.",
          ref: "Unit 9 · Inviting & arrangements (SACHA2.pdf, tr. 106, 112)"
        },
        {
          id: "l1_q3",
          unit: 10,
          trap: true,
          prompt: "3. What is the caller's correct email address?",
          options: ["david.le@mail.com", "david.la@mail.com", "david-la@mail.com"],
          answer: 1,
          explain: "Bẫy kỹ thuật nhấn giọng tương phản (contrastive stress): Người gọi đính chính 'not E for England... it's A for apple, so L-A' và vẫn giữ dấu chấm (dot).",
          ref: "Unit 10 · Checking & clarifying (SACHA2.pdf, tr. 124–125)"
        },
        {
          id: "l1_q4",
          unit: 11,
          trap: true,
          prompt: "4. According to the officer, what is NOT allowed in the national park?",
          options: [
            "Visiting the park without a tour guide",
            "Camping overnight without a special permit",
            "Entering the forest as an independent visitor"
          ],
          answer: 1,
          explain: "Bẫy kinh điển don't have to ≠ can't: 'don't have to book a guide' = không bắt buộc (vẫn được đi tự túc); 'can't camp overnight without a permit' = bị cấm (not allowed).",
          ref: "Unit 11 · have to vs can't (SACHA2.pdf, tr. 130–131)"
        },
        {
          id: "l1_q5",
          unit: 12,
          trap: false,
          prompt: "5. How is Nam going to travel to Hoi An tomorrow?",
          options: ["By motorbike", "By bicycle", "By bus"],
          answer: 2,
          explain: "Nam định đạp xe để tiết kiệm tiền, nhưng dự báo nhiệt độ 38°C nên đổi sang 'taking the early bus instead'.",
          ref: "Unit 7 & 12 · Transport & Weather predictions (SACHA2.pdf, tr. 84, 142)"
        }
      ]
    },
    {
      id: "L2",
      title: "Part 2: Điền phiếu thông tin (5 câu · Gap-Fill)",
      rule: "Điền KHÔNG QUÁ 3 TỪ và/hoặc 1 CON SỐ (NO MORE THAN 3 WORDS and/or A NUMBER).",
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
          id: "l2_q1",
          unit: 12,
          trap: true,
          prompt: "6. Event date this year: ________________",
          accepted: ["april 22", "april 22nd", "22 april", "22nd april"],
          displayAnswer: "April 22nd (hoặc April 22)",
          explain: "Bẫy mốc thời gian cũ: 'Last year... April 20th, but this year it's on April 22nd'.",
          ref: "Unit 12 · Earth Day announcement (SACHA2.pdf, tr. 148–149)"
        },
        {
          id: "l2_q2",
          unit: 12,
          trap: false,
          prompt: "7. Morning activity: Volunteers will plant ________________ along the coast.",
          accepted: ["120 trees", "one hundred twenty trees"],
          displayAnswer: "120 trees",
          explain: "Lời thoại nêu rõ: 'volunteers will plant 120 trees along the coast'.",
          ref: "Unit 12 · Earth Day activities (SACHA2.pdf, tr. 149)"
        },
        {
          id: "l2_q3",
          unit: 12,
          trap: false,
          prompt: "8. Total length of the cycling route: ________________",
          accepted: ["18 kilometres", "18 km", "18 kilometers", "18"],
          displayAnswer: "18 kilometres (hoặc 18 km)",
          explain: "Kết hợp từ vựng đo lường (length / kilometres): 'The total length of the route is 18 kilometres'.",
          ref: "Unit 12 · Measurements & word forms (SACHA2.pdf, tr. 142)"
        },
        {
          id: "l2_q4",
          unit: 11,
          trap: true,
          prompt: "9. Entrance cost: ________________",
          accepted: ["free", "completely free", "0", "nothing"],
          displayAnswer: "free (hoặc completely free)",
          explain: "Lời thoại nhấn mạnh: 'entrance is completely free! You don't have to pay anything'.",
          ref: "Unit 11 & 12 · Free entrance / don't have to (SACHA2.pdf, tr. 149)"
        },
        {
          id: "l2_q5",
          unit: 11,
          trap: false,
          prompt: "10. Item participants should bring: a ________________",
          accepted: ["reusable bottle", "bottle"],
          displayAnswer: "reusable bottle",
          explain: "Lời khuyên với should: 'you should bring a reusable bottle because we won't give out plastic cups'.",
          ref: "Unit 11 · should / shouldn't (SACHA2.pdf, tr. 132)"
        }
      ]
    },
    {
      id: "L3",
      title: "Part 3: Phỏng vấn về thói quen học ngoại ngữ (5 câu · True / False)",
      rule: "Chọn True (Đúng) hoặc False (Sai). Cẩn thận bẫy đổi thì và từ cực đoan!",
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
          id: "l3_q1",
          unit: 10,
          trap: true,
          prompt: "11. Minh has visited Japan once before to practise speaking Japanese.",
          options: ["True", "False"],
          answer: 1,
          explain: "False. Minh khẳng định bằng Present Perfect: 'Actually, no — I've never been to Japan!'.",
          ref: "Unit 10 · Present Perfect ever/never (SACHA2.pdf, tr. 118–119)"
        },
        {
          id: "l3_q2",
          unit: 9,
          trap: false,
          prompt: "12. Minh began studying Japanese to understand animated films without subtitles.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. Minh nói 'I started studying Japanese three years ago because I wanted to understand my favourite animations without subtitles'.",
          ref: "Unit 9 & 10 · Infinitive of purpose & Past Simple (SACHA2.pdf, tr. 108, 120)"
        },
        {
          id: "l3_q3",
          unit: 10,
          trap: true,
          prompt: "13. Minh usually studied for three hours once a week.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — bẫy 'Instead of': Minh nói 'Instead of studying for three hours once a week, I practised for just twenty minutes every single morning'.",
          ref: "Unit 10 · Good learning habits (SACHA2.pdf, tr. 122–123)"
        },
        {
          id: "l3_q4",
          unit: 10,
          trap: false,
          prompt: "14. Minh found that memorizing isolated word lists did not work well for him.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. Minh nói 'Never! When I memorized isolated lists, I forgot them immediately'.",
          ref: "Unit 10 · Memory & learning (SACHA2.pdf, tr. 120, 126)"
        },
        {
          id: "l3_q5",
          unit: 9,
          trap: false,
          prompt: "15. Minh already has a definite plan to travel to Tokyo in August.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. Minh nói 'I'm flying to Tokyo this August to attend a summer exchange programme'.",
          ref: "Unit 9 · Future plans (SACHA2.pdf, tr. 106–107)"
        }
      ]
    }
  ],

  grammar: [
    {
      id: "g1",
      unit: 7,
      trap: true,
      prompt: "16. The bus ride across the Himalayas was much ______ than I expected, and the mountain road was ______ in the whole region.",
      options: [
        "more dangerous / the most bad",
        "more dangerous / the worst",
        "dangerouser / the worst"
      ],
      answer: 1,
      explain: "'dangerous' là tính từ dài -> 'more dangerous'; 'bad' là tính từ bất quy tắc -> so sánh nhất phải là 'the worst' (tuyệt đối không dùng 'the most bad').",
      ref: "Unit 7 · Comparative & Superlative (SACHA2.pdf, tr. 82–85, 170)"
    },
    {
      id: "g2",
      unit: 7,
      trap: true,
      prompt: "17. Excuse me, I left my wallet at the hostel. Could you ______ me 200,000 VND until tomorrow? I promise I'll ______ money from the ATM tonight.",
      options: [
        "borrow / take out",
        "lend / take out",
        "lend / pay by"
      ],
      answer: 1,
      explain: "Bẫy borrow vs lend: 'lend + sb + money' (cho ai mượn), còn 'borrow' là mượn từ ai (borrow money from sb). 'take out money from a cash machine/ATM' = rút tiền.",
      ref: "Unit 7 · Travel money collocations (SACHA2.pdf, tr. 88)"
    },
    {
      id: "g3",
      unit: 7,
      trap: true,
      prompt: "18. To ______ time during rush hour in Da Nang, we decided to ______ the early shuttle bus instead of going by taxi.",
      options: [
        "save / take",
        "spend / go by",
        "save / take by"
      ],
      answer: 0,
      explain: "Collocation chuẩn: 'save time' (tiết kiệm thời gian) và 'take + a/the + phương tiện' (take the bus). Tuyệt đối không dùng 'take by' hay 'go by the bus'.",
      ref: "Unit 7 · Transport & time collocations (SACHA2.pdf, tr. 84, 86)"
    },
    {
      id: "g4",
      unit: 8,
      trap: true,
      prompt: "19. Look at that street fashion designer over there! She ______ a recycled jacket today, and I ______ her brand very well because my sister works there.",
      options: [
        "wears / am knowing",
        "is wearing / am knowing",
        "is wearing / know"
      ],
      answer: 2,
      explain: "Bẫy State verb cực nặng: Hành động tạm thời hôm nay ('today') dùng Present Continuous ('is wearing'), nhưng 'know' là động từ trạng thái (state verb) -> KHÔNG BAO GIỜ chia tiếp diễn, phải dùng 'know'!",
      ref: "Unit 8 · Present Simple vs Continuous & State verbs (SACHA2.pdf, tr. 95, 172)"
    },
    {
      id: "g5",
      unit: 8,
      trap: true,
      prompt: "20. My grandfather ______ a long beard when he was in his twenties, and even now he ______ very thick white hair.",
      options: [
        "had got / 's got",
        "had / 's got",
        "has got / had"
      ],
      answer: 1,
      explain: "Bẫy 'have got' ở quá khứ: Tuyệt đối KHÔNG dùng 'had got' để kể quá khứ ('when he was in his twenties') -> phải dùng 'had'. Hiện tại dùng ''s got' (= has got).",
      ref: "Unit 8 · have got in past tense (SACHA2.pdf, tr. 96, 173)"
    },
    {
      id: "g6",
      unit: 8,
      trap: false,
      prompt: "21. In Jeongmee Yoon's photo project, boys' rooms were full of blue objects ______ robots, dinosaurs and toy cars.",
      options: ["similar", "like", "as"],
      answer: 1,
      explain: "Word focus 'like' mang nghĩa 'such as / for example' (ví dụ như) khi đứng trước danh sách liệt kê.",
      ref: "Unit 8 · Word focus: like (SACHA2.pdf, tr. 98)"
    },
    {
      id: "g7",
      unit: 9,
      trap: true,
      prompt: "22. Why did the wildlife filmmaker hide six camera traps in the rainforest? — ______ rare animals without disturbing them.",
      options: [
        "For filming",
        "To film",
        "For film"
      ],
      answer: 1,
      explain: "Bẫy Infinitive of purpose: Trả lời cho câu hỏi 'Why' hoặc chỉ mục đích hành động luôn dùng 'to + V-bare' ('To film'), không dùng 'for + V-ing' hay 'for + V'.",
      ref: "Unit 9 · Infinitive of purpose (SACHA2.pdf, tr. 108–109, 175)"
    },
    {
      id: "g8",
      unit: 9,
      trap: true,
      prompt: "23. The seafood noodles at that night market looked ______ and tasted ______, so we left a five-star review.",
      options: [
        "amazingly / deliciously",
        "amazing / delicious",
        "amazed / deliciously"
      ],
      answer: 1,
      explain: "Bẫy động từ giác quan (Sense verbs): Sau 'look, feel, sound, taste, smell' BẮT BUỘC dùng TÍNH TỪ (amazing, delicious), KHÔNG dùng trạng từ đuôi -ly!",
      ref: "Unit 9 · Sense verbs + Adjective (SACHA2.pdf, tr. 113)"
    },
    {
      id: "g9",
      unit: 9,
      trap: true,
      prompt: "24. Which sentence sounds the MOST natural in English for a definite plan later today?",
      options: [
        "I'm going to go to the art exhibition after class.",
        "I'm going to the art exhibition after class.",
        "I go to the art exhibition after class tonight."
      ],
      answer: 1,
      explain: "Lưu ý ngữ phong quan trọng trong sách: Người bản xứ tránh lặp 'going to go to', mà dùng thẳng Present Continuous 'I'm going to + địa điểm'.",
      ref: "Unit 9 · be going to vs going to go (SACHA2.pdf, tr. 174)"
    },
    {
      id: "g10",
      unit: 10,
      trap: true,
      prompt: "25. A: '______ you ever ______ a memory competition?' — B: 'Yes, I ______. I ______ my first medal in 2024.'",
      options: [
        "Did / enter / did / have won",
        "Have / entered / have / won",
        "Have / entered / have / have won"
      ],
      answer: 1,
      explain: "Bẫy chuyển thì trong hội thoại: Hỏi trải nghiệm chung ('ever') dùng Present Perfect ('Have you ever entered' -> 'Yes, I have'), nhưng khi kể chi tiết có mốc thời gian cụ thể ('in 2024') phải lập tức chuyển sang Past Simple ('won')!",
      ref: "Unit 10 · Present Perfect vs Past Simple (SACHA2.pdf, tr. 120–121, 176)"
    },
    {
      id: "g11",
      unit: 10,
      trap: true,
      prompt: "26. Scientists ______ a new planet outside our solar system last year, and engineers have recently ______ a smarter telescope to observe it.",
      options: [
        "invented / discovered",
        "discovered / invented",
        "have discovered / invented"
      ],
      answer: 1,
      explain: "Bẫy kép từ vựng + thì: (1) 'last year' -> Past Simple; (2) 'discover' = phát hiện thứ đã có sẵn trong tự nhiên (hành tinh), 'invent' = sáng chế công cụ mới (kính thiên văn).",
      ref: "Unit 10 · discover vs invent & Past Simple (SACHA2.pdf, tr. 118–119)"
    },
    {
      id: "g12",
      unit: 10,
      trap: true,
      prompt: "27. I ______ three English essays this week, and I'm determined not to ______ my daily reading habit before the final exam.",
      options: [
        "wrote / wake up",
        "have written / give up",
        "have written / go up"
      ],
      answer: 1,
      explain: "'this week' là khoảng thời gian chưa kết thúc -> dùng Present Perfect ('have written'). Phrasal verb 'give up' = từ bỏ một thói quen.",
      ref: "Unit 10 · Unfinished time & Word focus: up (SACHA2.pdf, tr. 122, 176)"
    },
    {
      id: "g13",
      unit: 11,
      trap: true,
      prompt: "28. Look at the official sign at the museum entrance: 'Flash photography is forbidden.' That means visitors ______ take flash photos inside.",
      options: [
        "don't have to",
        "can't",
        "shouldn't have to"
      ],
      answer: 1,
      explain: "Bẫy kinh điển nhất Unit 11: 'forbidden' = bị cấm (not allowed) -> BẮT BUỘC dùng 'can't'. Nếu dùng 'don't have to' sẽ sai nghĩa thành 'không cần chụp nhưng chụp vẫn được'!",
      ref: "Unit 11 · can't vs don't have to (SACHA2.pdf, tr. 130–131, 178)"
    },
    {
      id: "g14",
      unit: 11,
      trap: true,
      prompt: "29. We searched the whole campsite after the storm, but there was ______ left in our tent, and ______ knew where our backpacks had gone.",
      options: [
        "anything / anybody",
        "nothing / nobody",
        "nothing / anybody"
      ],
      answer: 1,
      explain: "Bẫy phủ định kép: Động từ 'was' và 'knew' đều đang ở thể KHẲNG ĐỊNH -> phải dùng đại từ gốc 'no-' ('nothing', 'nobody'). Không dùng 'any-' khi động từ không có 'not'.",
      ref: "Unit 11 · Indefinite pronouns (SACHA2.pdf, tr. 134, 179)"
    },
    {
      id: "g15",
      unit: 11,
      trap: false,
      prompt: "30. Eco-______ is growing rapidly in Central Vietnam, and every ______ is advised to ______ a reusable bag when visiting local markets.",
      options: [
        "tourist / tourism / go",
        "tourism / tourist / take",
        "tour / traveller / bring by"
      ],
      answer: 1,
      explain: "Word family chuẩn: 'tourism' (ngành du lịch), 'tourist' (du khách), và collocation 'take + an object' ('take a reusable bag / an umbrella').",
      ref: "Unit 11 · Word families & Word focus: take (SACHA2.pdf, tr. 132–133)"
    },
    {
      id: "g16",
      unit: 12,
      trap: true,
      prompt: "31. Which prediction about next weekend's weather is written in the MOST grammatically natural way?",
      options: [
        "I think the typhoon won't hit the coast this weekend.",
        "I don't think the typhoon will hit the coast this weekend.",
        "I don't think the typhoon won't hit the coast this weekend."
      ],
      answer: 1,
      explain: "Bẫy phủ định với 'think': Tiếng Anh chuẩn KHÔNG nói 'I think + won't', mà chuyển phủ định lên mệnh đề chính: 'I don't think + S + will + V'.",
      ref: "Unit 12 · will / won't predictions (SACHA2.pdf, tr. 142–143, 180)"
    },
    {
      id: "g17",
      unit: 12,
      trap: true,
      prompt: "32. During his expedition, the explorer crossed ______ Sahara Desert, sailed across ______ Lake Victoria, and finally climbed ______ Mount Kilimanjaro.",
      options: [
        "the / Ø (no article) / Ø (no article)",
        "the / the / Ø (no article)",
        "Ø (no article) / the / the"
      ],
      answer: 0,
      explain: "Bẫy mạo từ địa lý siêu kinh điển: Sa mạc dùng 'the' (the Sahara Desert); Hồ đơn lẻ KHÔNG dùng 'the' (Lake Victoria); Đỉnh núi đơn lẻ có 'Mount' KHÔNG dùng 'the' (Mount Kilimanjaro)!",
      ref: "Unit 12 · Articles with geographical names (SACHA2.pdf, tr. 144–145, 180)"
    },
    {
      id: "g18",
      unit: 12,
      trap: true,
      prompt: "33. Do you know the exact ______ of the Mariana Trench, and how much does a deep-sea submarine ______?",
      options: [
        "deep / weight",
        "depth / weigh",
        "depth / weight"
      ],
      answer: 1,
      explain: "Bẫy biến đổi từ loại (Word forms): Sau 'the exact' cần DANH TỪ -> 'depth' (độ sâu); sau trợ động từ 'does ...' cần ĐỘNG TỪ nguyên mẫu -> 'weigh' (cân nặng).",
      ref: "Unit 12 · Wordbuilding: weigh/weight, deep/depth (SACHA2.pdf, tr. 142)"
    }
  ],

  reading: [
    {
      id: "R1",
      title: "Part 1: Đọc hướng dẫn du lịch & Điền phiếu (5 câu · Gap-Fill)",
      rule: "Điền KHÔNG QUÁ 2 TỪ và/hoặc 1 CON SỐ lấy từ bài đọc.",
      type: "gap",
      passageTitle: "Visitors' Information: Cham Islands Biosphere Reserve (Cu Lao Cham)",
      paragraphs: [
        "Located about 15 kilometres off the coast of Hoi An in the East Sea, the Cham Islands are one of the most popular eco-tourism destinations in Central Vietnam. Most visitors take a high-speed boat from Cua Dai Pier, which takes only 20 minutes. If you prefer a cheaper and slower journey, you can travel by wooden ferry, though it takes nearly 90 minutes.",
        "Because the islands are a protected marine area, there are strict environmental rules. First, visitors can't bring any single-use plastic bags onto the island — officers check luggage at the pier. Second, you don't have to hire a tour guide to explore the fishing villages, but you should book a certified local guide if you want to go snorkelling around the coral reefs.",
        "The best time to visit is between March and August, when the sea is calm and average temperatures stay around 29°C. From October to January, rough waves often cancel boat services, so travellers should always check the weather forecast before buying tickets."
      ],
      questions: [
        {
          id: "r1_q1",
          unit: 12,
          trap: false,
          prompt: "34. Distance from the Hoi An coast: about ________________",
          accepted: ["15 kilometres", "15 km", "15 kilometers"],
          displayAnswer: "15 kilometres",
          explain: "Đoạn 1: 'Located about 15 kilometres off the coast of Hoi An'.",
          ref: "Unit 12 · Measurements (SACHA2.pdf, tr. 142)"
        },
        {
          id: "r1_q2",
          unit: 7,
          trap: true,
          prompt: "35. Journey time by wooden ferry: nearly ________________",
          accepted: ["90 minutes", "90 mins"],
          displayAnswer: "90 minutes",
          explain: "Bẫy chọn nhầm 20 minutes: 20 phút là tàu cao tốc (high-speed boat), còn phà gỗ (wooden ferry) mất 'nearly 90 minutes'.",
          ref: "Unit 7 · Comparing transport (SACHA2.pdf, tr. 84)"
        },
        {
          id: "r1_q3",
          unit: 11,
          trap: true,
          prompt: "36. Item strictly forbidden at the pier: ________________ bags",
          accepted: ["single-use plastic", "plastic"],
          displayAnswer: "single-use plastic (hoặc plastic)",
          explain: "Đoạn 2: 'visitors can't bring any single-use plastic bags onto the island'.",
          ref: "Unit 11 · Rules & can't (SACHA2.pdf, tr. 130)"
        },
        {
          id: "r1_q4",
          unit: 11,
          trap: false,
          prompt: "37. Activity where a certified local guide is recommended: ________________",
          accepted: ["snorkelling", "snorkeling"],
          displayAnswer: "snorkelling",
          explain: "Đoạn 2: 'you should book a certified local guide if you want to go snorkelling around the coral reefs'.",
          ref: "Unit 11 · Advice with should (SACHA2.pdf, tr. 132)"
        },
        {
          id: "r1_q5",
          unit: 12,
          trap: false,
          prompt: "38. Months when boat services are often cancelled: ________________",
          accepted: ["october to january", "october-january"],
          displayAnswer: "October to January",
          explain: "Đoạn 3: 'From October to January, rough waves often cancel boat services'.",
          ref: "Unit 11 & 12 · Climate & Tourism (SACHA2.pdf, tr. 130, 142)"
        }
      ]
    },
    {
      id: "R2",
      title: "Part 2: Đọc hiểu True / False có bẫy Paraphrase (5 câu)",
      rule: "Đọc kỹ câu hỏi — nhiều câu đổi cách diễn đạt (paraphrase) hoặc gài từ tuyệt đối (only, always, everyone).",
      type: "tf",
      passageTitle: "The 66-Day Myth? What Science Really Says About Learning Habits",
      paragraphs: [
        "Have you ever promised yourself to study English for an hour every night, only to give up after ten days? You are not alone. Many self-help books claim that it takes exactly 21 days to build a new habit, so learners often feel disappointed when studying still feels hard in week four.",
        "However, researchers at University College London studied 96 adults who tried to form a daily habit — from running for 15 minutes to drinking water with lunch. They discovered that on average, a behaviour became automatic after 66 days, not 21. Even more importantly, the results varied widely: for simple actions it took only 18 days, while complex habits needed up to 254 days.",
        "The study also revealed one encouraging fact: missing a single day did not destroy the habit. Students who skipped one evening because of an exam still succeeded as long as they returned to their routine the next morning. In short, consistency matters far more than perfection."
      ],
      questions: [
        {
          id: "r2_q1",
          unit: 10,
          trap: true,
          prompt: "39. According to the passage, 21 days is the scientifically proven average time to form a habit.",
          options: ["True", "False"],
          answer: 1,
          explain: "False. Con số 21 ngày chỉ do sách self-help nói; nghiên cứu khoa học tại UCL phát hiện trung bình là 66 ngày ('after 66 days, not 21').",
          ref: "Unit 10 · Good learning habits (SACHA2.pdf, tr. 122–123)"
        },
        {
          id: "r2_q2",
          unit: 10,
          trap: true,
          prompt: "40. Every participant in the London study needed exactly 66 days to make their habit automatic.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — bẫy từ tuyệt đối 'Every' & 'exactly': 66 ngày chỉ là mức trung bình ('on average'); thực tế dao động từ 18 đến 254 ngày.",
          ref: "Unit 10 · Reading detail & paraphrase (SACHA2.pdf, tr. 123)"
        },
        {
          id: "r2_q3",
          unit: 10,
          trap: false,
          prompt: "41. More difficult routines generally take longer to become automatic than simple ones.",
          options: ["True", "False"],
          answer: 0,
          explain: "True — paraphrase chuẩn: 'simple actions... only 18 days, while complex habits needed up to 254 days'.",
          ref: "Unit 10 · Paraphrase comprehension"
        },
        {
          id: "r2_q4",
          unit: 10,
          trap: true,
          prompt: "42. If you miss one day of practice, you have to start counting from day one again.",
          options: ["True", "False"],
          answer: 1,
          explain: "False. Đoạn 3 khẳng định: 'missing a single day did not destroy the habit... as long as they returned to their routine the next morning'.",
          ref: "Unit 10 · Reading inference"
        },
        {
          id: "r2_q5",
          unit: 10,
          trap: false,
          prompt: "43. The writer believes returning regularly to a habit is more useful than trying to be perfect.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. Câu kết bài: 'consistency matters far more than perfection'.",
          ref: "Unit 10 · Main idea"
        }
      ]
    },
    {
      id: "R3",
      title: "Part 3: Đọc hiểu Trắc nghiệm ý chính & suy luận (5 câu · A/B/C)",
      rule: "Chọn đáp án chính xác nhất A, B hoặc C. Chú ý câu hỏi suy luận và nghĩa từ trong ngữ cảnh.",
      type: "mcq",
      passageTitle: "Looking for a New Earth — Or Saving the One We Have?",
      paragraphs: [
        "For decades, astronomers have searched the night sky to discover a planet similar to Earth. In 2010, a team announced Gliese 581g, a rocky world orbiting a star about 20 light years away. Because it sits at the right distance from its star, scientists thought it might have liquid water and temperatures between -31°C and -12°C — cold, yet possibly suitable for life.",
        "However, reaching even the nearest Earth-like planet is currently impossible. With today's fastest spacecraft, a journey to Gliese 581g would take hundreds of thousands of years. Most astronomers don't think humans will travel to another solar system anytime soon.",
        "Meanwhile, climate data from the last 30 years shows that our own planet is changing faster than before. Sea levels are rising, and extreme heatwaves are becoming more common in Asia, Europe and Africa. As Dr. Elena Vance recently explained during an Earth Day presentation, 'Studying distant planets is exciting because it helps us understand the universe. Still, we shouldn't treat space as a backup home — there is nowhere else we can realistically move to.'"
      ],
      questions: [
        {
          id: "r3_q1",
          unit: 12,
          trap: false,
          prompt: "44. Why were scientists interested in Gliese 581g?",
          options: [
            "Because it is warmer than Earth all year round",
            "Because its position might allow liquid water to exist",
            "Because humans can reach it within 20 years"
          ],
          answer: 1,
          explain: "Đoạn 1: 'Because it sits at the right distance from its star, scientists thought it might have liquid water'. (20 light years là khoảng cách ánh sáng, không phải 20 năm bay!).",
          ref: "Unit 12 · Looking for a new Earth (SACHA2.pdf, tr. 146–147)"
        },
        {
          id: "r3_q2",
          unit: 12,
          trap: true,
          prompt: "45. What do most astronomers predict about human travel to another solar system?",
          options: [
            "It will probably happen in the next 30 years.",
            "It won't happen in the near future.",
            "It is only possible with reusable rockets."
          ],
          answer: 1,
          explain: "Paraphrase cấu trúc 'don't think ... will': 'Most astronomers don't think humans will travel to another solar system anytime soon' = won't happen in the near future.",
          ref: "Unit 12 · I don't think ... will (SACHA2.pdf, tr. 142–143)"
        },
        {
          id: "r3_q3",
          unit: 8,
          trap: false,
          prompt: "46. In paragraph 3, why does the author use the Present Continuous ('is changing', 'are rising', 'are becoming')?",
          options: [
            "To describe habits that never change",
            "To describe ongoing, changing situations around now",
            "To describe finished events from 30 years ago"
          ],
          answer: 1,
          explain: "Kiến thức giao thoa Unit 8 + Unit 12: Hiện tại tiếp diễn dùng để diễn tả tình huống đang biến đổi dần (a changing situation).",
          ref: "Unit 8 · Present Continuous for changing situations (SACHA2.pdf, tr. 94, 172)"
        },
        {
          id: "r3_q4",
          unit: 11,
          trap: true,
          prompt: "47. What does the phrase 'a backup home' in Dr. Vance's quote mean?",
          options: [
            "A second planet humans can move to if Earth is damaged",
            "A museum built to remember Earth's history",
            "A space station orbiting the Moon"
          ],
          answer: 0,
          explain: "Ngữ cảnh câu ngay sau giải thích trực tiếp: 'there is nowhere else we can realistically move to' -> 'backup home' là ngôi nhà dự phòng để dời sang.",
          ref: "Unit 12 · Vocabulary in context"
        },
        {
          id: "r3_q5",
          unit: 12,
          trap: true,
          prompt: "48. What is the BEST overall message of the passage?",
          options: [
            "Governments should stop funding astronomy immediately.",
            "Exploring space is valuable, but protecting Earth must remain our priority.",
            "Gliese 581g is the safest place for future generations."
          ],
          answer: 1,
          explain: "Bẫy suy diễn quá đà ở đáp án A (bài nói 'Studying distant planets is exciting', KHÔNG kêu dừng tài trợ); thông điệp cân bằng đúng nhất là B.",
          ref: "Unit 12 · Main idea & tone"
        }
      ]
    }
  ],

  writingPart1: [
    {
      id: "w1",
      unit: 7,
      kind: "Sentence Building (Hoàn thành câu từ gợi ý — giữ đúng trật tự từ)",
      cue: "Travelling / train / be / comfortable / than / go / bus.",
      accepted: [
        "travelling by train is more comfortable than going by bus",
        "traveling by train is more comfortable than going by bus"
      ],
      displayAnswer: "Travelling by train is more comfortable than going by bus.",
      explain: "Kết hợp 3 điểm Unit 7: 'by train' / 'going by bus' (V-ing song song với Travelling), 'is' (chủ ngữ V-ing chia số ít), và so sánh hơn tính từ dài 'more comfortable than'.",
      ref: "Unit 7 · Comparative + Transport (SACHA2.pdf, tr. 82, 84)"
    },
    {
      id: "w2",
      unit: 9,
      kind: "Sentence Building",
      cue: "She / call / the cinema / yesterday / book / two tickets / the documentary.",
      accepted: [
        "she called the cinema yesterday to book two tickets for the documentary",
        "she called the cinema yesterday to book two tickets to the documentary"
      ],
      displayAnswer: "She called the cinema yesterday to book two tickets for the documentary.",
      explain: "'yesterday' -> Past Simple ('called'); mục đích dùng Infinitive of purpose ('to book'); 'tickets for the documentary'.",
      ref: "Unit 9 · Infinitive of purpose (SACHA2.pdf, tr. 108)"
    },
    {
      id: "w3",
      unit: 10,
      kind: "Sentence Building",
      cue: "You / ever / forget / a friend's birthday / ?",
      accepted: [
        "have you ever forgotten a friend's birthday",
        "have you ever forgotten a friends birthday"
      ],
      displayAnswer: "Have you ever forgotten a friend's birthday?",
      explain: "Câu hỏi trải nghiệm dùng Present Perfect: 'Have you ever + V3 (forgotten)?'. Bẫy hay sai: quên chia cột 3 của 'forget' (forget - forgot - forgotten).",
      ref: "Unit 10 · Present Perfect & Irregular verbs (SACHA2.pdf, tr. 118, 182)"
    },
    {
      id: "w4",
      unit: 12,
      kind: "Sentence Building",
      cue: "Amazon River / be / long / than / River Thames.",
      accepted: [
        "the amazon river is longer than the river thames"
      ],
      displayAnswer: "The Amazon River is longer than the River Thames.",
      explain: "Bẫy kép: Cả hai đều là TÊN SÔNG -> BẮT BUỘC thêm mạo từ 'The' trước cả 'The Amazon River' và 'the River Thames', cộng so sánh hơn 'longer than'.",
      ref: "Unit 7 & 12 · Rivers with 'the' (SACHA2.pdf, tr. 145, 180)"
    },
    {
      id: "w5",
      unit: 11,
      kind: "Sentence Transformation (Viết lại câu không đổi nghĩa)",
      cue: "Gốc: Tourists are not allowed to touch the coral reefs.\n→ Viết lại bắt đầu bằng: Tourists ________________________",
      accepted: [
        "tourists can't touch the coral reefs",
        "tourists cannot touch the coral reefs"
      ],
      displayAnswer: "Tourists can't touch the coral reefs.",
      explain: "'are not allowed to' = bị cấm -> đổi sang 'can't + V-bare' (tuyệt đối KHÔNG đổi sang 'don't have to'!).",
      ref: "Unit 11 · can't for prohibition (SACHA2.pdf, tr. 130, 178)"
    },
    {
      id: "w6",
      unit: 11,
      kind: "Sentence Transformation",
      cue: "Gốc: There isn't anything interesting to buy at that airport shop.\n→ Viết lại dùng 'nothing': There ________________________",
      accepted: [
        "there is nothing interesting to buy at that airport shop",
        "there's nothing interesting to buy at that airport shop"
      ],
      displayAnswer: "There is nothing interesting to buy at that airport shop.",
      explain: "Bẫy phủ định kép: Đổi 'isn't anything' -> 'is nothing' (chuyển động từ sang khẳng định!).",
      ref: "Unit 11 · Indefinite pronouns (SACHA2.pdf, tr. 134, 179)"
    },
    {
      id: "w7",
      unit: 12,
      kind: "Sentence Transformation",
      cue: "Gốc: How deep is Lake Baikal?\n→ Viết lại dùng danh từ 'depth': What ________________________",
      accepted: [
        "what is the depth of lake baikal",
        "what's the depth of lake baikal"
      ],
      displayAnswer: "What is the depth of Lake Baikal?",
      explain: "Đổi tính từ 'deep' -> danh từ 'the depth of', đồng thời KHÔNG thêm 'the' trước 'Lake Baikal' (hồ đơn lẻ).",
      ref: "Unit 12 · Word forms & Lakes (SACHA2.pdf, tr. 142, 145)"
    },
    {
      id: "w8",
      unit: 7,
      kind: "Sentence Transformation",
      cue: "Gốc: The flight was delayed for three hours, so we missed the last train.\n→ Viết lại dùng 'because': We ________________________",
      accepted: [
        "we missed the last train because the flight was delayed for three hours"
      ],
      displayAnswer: "We missed the last train because the flight was delayed for three hours.",
      explain: "Đổi quan hệ nguyên nhân–kết quả 'so' ↔ 'because': vế kết quả ('We missed the last train') đưa lên trước 'because', bỏ dấu phẩy và bỏ 'so'.",
      ref: "Unit 7 · Conjunctions so & because (SACHA2.pdf, tr. 89)"
    }
  ],

  writingPart2: [
    {
      id: "essay_a",
      title: "Đề A: Email tư vấn du lịch Đà Nẵng (Unit 7, 10, 11)",
      instruction:
        "Your foreign friend Alex is going to visit Da Nang for four days next month. Write an email (at least 80 words) to Alex. Include: (1) the best way to travel around the city and why (so/because), (2) one place you have visited and a detail about when you went there (Present Perfect + Past Simple), and (3) two pieces of advice/rules (should/shouldn't, have to/can't).",
      rubric: [
        { id: "len", label: "Đạt tối thiểu 80 từ (chuẩn ĐHĐN)", check: (t, wc) => wc >= 80 },
        { id: "greet", label: "Có lời chào & kết thư Email (Hi/Dear ... Best/Cheers)", check: (t) => /(dear|hi|hello)\s+\w+/i.test(t) && /(best|cheers|see you|regards|love)/i.test(t) },
        { id: "conj", label: "Có liên từ nguyên nhân–kết quả (because / so)", check: (t) => /\b(because|so)\b/i.test(t) },
        { id: "modal", label: "Có cấu trúc khuyên/quy định (should / shouldn't / have to / can't)", check: (t) => /\b(should|shouldn't|have to|don't have to|can't|cannot)\b/i.test(t) },
        { id: "tense", label: "Có Present Perfect (have/has + V3) hoặc so sánh (-er/more/the best)", check: (t) => /\b(have|has|'ve|'s)\s+\w+(ed|en|been|gone|seen|visited|eaten)\b|\b(the best|the most|better than|faster than|cheaper than)\b/i.test(t) }
      ],
      sample:
        "Hi Alex,\n\nI'm so excited that you're coming to Da Nang next month! To save time, you should travel around the city by motorbike taxi or GrabCar because the local buses are slower than taxis.\n\nI've visited the Cham Islands twice, and it's the most beautiful place near here. Last summer, I took a high-speed boat there with my classmates and went snorkelling. Remember that you can't bring plastic bags onto the island, so you should take a reusable water bottle. Also, you don't have to book a tour guide for My Khe Beach.\n\nCan't wait to see you!\nBest,\nTriet",
      sampleNotes:
        "Phân tích điểm 9.5–10 (106 từ): Dùng gọn 'save time' (U7), so sánh hơn 'slower than' & nhất 'the most beautiful' (U7), chuyển thì mượt 'I've visited... Last summer, I took...' (U10), phân biệt chuẩn 'can't' vs 'don't have to' + 'should take' (U11), và kết nối 'because / so' tự nhiên."
    },
    {
      id: "essay_b",
      title: "Đề B: Review sự kiện / bộ phim & Dự đoán tương lai (Unit 9, 12)",
      instruction:
        "Write a short review (at least 80 words) for a student blog about a film you watched OR an environmental event (like Earth Day) you joined recently. Include: (1) why you went there (infinitive of purpose: to + V), (2) how it looked, sounded, or felt (sense verbs + adjectives), and (3) what you predict will happen next time (will / I don't think ... will).",
      rubric: [
        { id: "len", label: "Đạt tối thiểu 80 từ (chuẩn ĐHĐN)", check: (t, wc) => wc >= 80 },
        { id: "purpose", label: "Có Infinitive of purpose (to + động từ chỉ mục đích)", check: (t) => /\bto\s+(watch|see|learn|plant|join|protect|meet|help|enjoy|support|celebrate)\b/i.test(t) },
        { id: "sense", label: "Có động từ giác quan (look/sound/feel/taste/smell)", check: (t) => /\b(look|looks|looked|sound|sounds|sounded|feel|feels|felt|taste|tasted|smell|smelled)\b/i.test(t) },
        { id: "will", label: "Có dự đoán tương lai (will / won't / don't think ... will)", check: (t) => /\b(will|won't|'ll)\b/i.test(t) },
        { id: "conj", label: "Có liên kết mạch ý (because / so / however / but)", check: (t) => /\b(because|so|however|but)\b/i.test(t) }
      ],
      sample:
        "Last Sunday, I went to East Sea Park to join our university's Earth Day event. At first, I felt a bit tired because we had to wake up at 6 a.m., but the atmosphere looked amazing! Hundreds of students worked together to plant trees and clean the beach. The live acoustic music sounded wonderful, and the vegetarian food tasted delicious.\n\nAlthough the weather was hotter than usual, nobody gave up early. I think more students will join the event next year, and I don't think people will forget how important it is to protect the East Sea.",
      sampleNotes:
        "Phân tích điểm 9.5–10 (98 từ): Dùng chuẩn Infinitive of purpose ('to join', 'to plant'), 4 động từ giác quan + tính từ ('felt tired', 'looked amazing', 'sounded wonderful', 'tasted delicious' — U9), phrasal verb 'gave up' + 'nobody' (U10–11), và cấu trúc vàng 'I don't think ... will' + 'the East Sea' (U12)."
    }
  ],

  guideUnits: [
    {
      unit: 7,
      title: "Unit 7: Journeys (tr. 81–92, Grammar tr. 170–171)",
      grammar: [
        "<strong>So sánh hơn:</strong> <code>short adj-er / more + long adj + than</code>. Đuôi <code>-y → -ier</code> (easy → easier); C-V-C gấp đôi phụ âm (hot → hotter, big → bigger).",
        "<strong>So sánh nhất:</strong> luôn có <code>the</code> (<code>the -est / the most + adj</code>). Có thể bỏ danh từ sau so sánh nhất khi ngữ cảnh rõ (<em>Titanic is the best</em>).",
        "<strong>Bất quy tắc:</strong> <code>good → better → the best</code>; <code>bad → worse → the worst</code>."
      ],
      vocab: [
        "<strong>Phương tiện:</strong> <code>go / travel by + N</code> (by train, by car) KHÁC <code>take + a/the + N</code> (take a taxi, take the bus). Không dùng <em>take by</em>.",
        "<strong>Tiền bạc:</strong> <code>borrow money from sb</code> (mượn) ≠ <code>lend sb money</code> (cho mượn); <code>pay by credit card</code> vs <code>pay cash</code>; <code>take out money</code> (rút tiền ATM); <code>change $100 into euros</code>.",
        "<strong>Time & Liên từ:</strong> <code>save time, spend time, have a good time</code>; <code>because</code> (nguyên nhân) ↔ <code>so</code> (kết quả)."
      ],
      trap: "Bẫy hay rớt điểm: Nhầm <code>borrow/lend</code>; quên <code>the</code> trước so sánh nhất; viết <code>more better</code> hoặc <code>faster as</code>."
    },
    {
      unit: 8,
      title: "Unit 8: Appearance (tr. 93–104, Grammar tr. 172–173)",
      grammar: [
        "<strong>Present Simple vs Continuous:</strong> Simple cho sự thật/thói quen (<em>always, usually</em>); Continuous cho hành động đang diễn ra, tạm thời (<em>today, this week</em>) hoặc tình huống đang biến đổi (<em>are becoming</em>).",
        "<strong>have got:</strong> dùng cho ngoại hình, sở hữu, gia đình (<em>'s got = has got</em>)."
      ],
      vocab: [
        "<strong>Đa nghĩa từ <code>like</code> (tr. 98):</strong> (1) yêu thích (<em>enjoy</em>), (2) giống như (<em>similar to</em>), (3) ví dụ như (<em>such as</em>).",
        "<strong>Miêu tả ảnh (tr. 100):</strong> <em>on the left/right, in the middle, at the front/back, She looks nervous</em>.",
        "<strong>Tin nhắn KISS (tr. 101):</strong> Keep It Short & Simple — dùng số thay chữ, lược đại từ/trợ động từ (<em>See you at 2</em>)."
      ],
      trap: "Bẫy kinh điển: (1) <strong>State verbs</strong> (<code>like, love, hate, know, want</code>) KHÔNG BAO GIỜ chia tiếp diễn; (2) Quá khứ của <code>have got</code> là <code>had / didn't have</code> — TUYỆT ĐỐI KHÔNG dùng <code>had got</code>!"
    },
    {
      unit: 9,
      title: "Unit 9: Entertainment (tr. 105–116, Grammar tr. 174–175)",
      grammar: [
        "<strong>be going to + V-bare:</strong> kế hoạch/dự định đã quyết trước (<em>tonight, this weekend, next year</em>).",
        "<strong>Infinitive of purpose:</strong> <code>to + V-bare</code> chỉ mục đích hoặc trả lời trực tiếp câu hỏi <em>Why?</em> (<em>I called the cinema to buy tickets</em>)."
      ],
      vocab: [
        "<strong>see vs watch (tr. 106):</strong> <code>see a film at the cinema</code> (đi rạp như 1 sự kiện) vs <code>watch films/TV at home</code>.",
        "<strong>Sense verbs + ADJ (tr. 113):</strong> <code>look, feel, sound, taste, smell + Tính từ</code> (<em>tastes delicious, sounds terrible</em>).",
        "<strong>Mời & Hẹn (tr. 112):</strong> <em>Would you like to come? — I'd love to, but... / Let's meet at 7.</em>"
      ],
      trap: "Bẫy kinh điển: (1) Tránh lặp <code>going to go to</code> → dùng <code>I'm going to the shops</code>; (2) Không dùng <code>for + V-ing</code> chỉ mục đích hành động; (3) Không dùng trạng từ <code>-ly</code> sau động từ giác quan!"
    },
    {
      unit: 10,
      title: "Unit 10: Learning (tr. 117–128, Grammar tr. 176–177)",
      grammar: [
        "<strong>Present Perfect (<code>have/has + V3</code>):</strong> trải nghiệm suốt đời (<code>ever / never</code>), thời điểm không rõ, kết quả còn ở hiện tại, hoặc khoảng thời gian chưa kết thúc (<code>today, this week, this month</code>).",
        "<strong>Past Simple (<code>V2/ed</code>):</strong> bắt buộc khi có mốc thời gian cụ thể đã kết thúc (<code>yesterday, last week, in 2024, ago</code>)."
      ],
      vocab: [
        "<strong>Cặp dễ nhầm (tr. 118–119):</strong> <code>discover</code> (tìm ra thứ có sẵn: hành tinh) ≠ <code>invent</code> (sáng chế: kính thiên văn); <code>learn</code> (học kỹ năng) vs <code>study</code> (học môn/ôn thi); <code>pass ≠ fail</code>.",
        "<strong>Phrasal verbs với <code>up</code> (tr. 122):</strong> <code>wake up</code> (tỉnh mắt), <code>get up</code> (rời giường), <code>give up</code> (từ bỏ), <code>dress up</code> (ăn diện), <code>go up</code> (tăng lên).",
        "<strong>Email & Điện thoại (tr. 124–125):</strong> <code>@ = at</code>, <code>. = dot</code>, <code>/ = slash</code>, <code>- = dash/hyphen</code>; ghi lời nhắn dùng câu mệnh lệnh (<em>Call Jim back</em>)."
      ],
      trap: "Bẫy chuyển thì hội thoại: Mở đầu hỏi trải nghiệm dùng <strong>Present Perfect</strong> (<em>Have you ever lost...?</em>), nhưng câu trả lời kể chi tiết lập tức chuyển sang <strong>Past Simple</strong> (<em>Yes, I have. Last year I left...</em>)."
    },
    {
      unit: 11,
      title: "Unit 11: Tourism (tr. 129–140, Grammar tr. 178–179)",
      grammar: [
        "<strong>Modals:</strong> <code>have to</code> (bắt buộc) · <code>don't have to</code> (không cần thiết, tùy ý) · <code>can</code> (được phép) · <code>can't</code> (BỊ CẤM / không thể) · <code>should/shouldn't</code> (lời khuyên).",
        "<strong>Indefinite pronouns (tr. 134):</strong> <code>some-</code> (khẳng định), <code>any-</code> (phủ định & hỏi), <code>no-</code> (đi với động từ KHẲNG ĐỊNH)."
      ],
      vocab: [
        "<strong>Word families (tr. 132–133):</strong> <code>tour → tourist → tourism → tour guide</code>; <code>travel → traveller</code>; <code>visit → visitor</code>.",
        "<strong>Collocations với <code>take</code> (tr. 133):</strong> <code>take a break / holiday</code>, <code>take a taxi / boat</code>, <code>take an umbrella / camera</code>.",
        "<strong>Gợi ý (tr. 136):</strong> <em>How about + V-ing? / Why don't you + V? / The advantage/disadvantage is that...</em>"
      ],
      trap: "2 Bẫy nặng nhất Unit 11: (1) TUYỆT ĐỐI không dùng <code>don't have to</code> thay cho <code>can't</code> khi nói về luật cấm; (2) Không dùng phủ định kép: nói <code>There's nothing</code> hoặc <code>There isn't anything</code>, cấm <em>isn't nothing</em>!"
    },
    {
      unit: 12,
      title: "Unit 12: The Earth (tr. 141–152, Grammar tr. 180–181)",
      grammar: [
        "<strong>will / won't:</strong> dự đoán tương lai dựa trên suy nghĩ (<em>I think, I don't think, probably</em>) — khác với <em>be going to</em> (kế hoạch đã định).",
        "<strong>Dùng <code>the</code>:</strong> Sa mạc (<em>the Sahara</em>), Biển/Đại dương (<em>the Pacific Ocean</em>), Sông (<em>the Nile</em>), Tên số nhiều/Dãy núi (<em>the Alps, the Philippines</em>), nước có <em>Kingdom/Republic/States</em> (<em>the UK, the USA</em>), phương hướng (<em>the north of Italy</em>).",
        "<strong>KHÔNG dùng <code>the</code>:</strong> Châu lục (<em>Asia</em>), Nước đơn (<em>Vietnam, France</em>), Thành phố (<em>Rome</em>), Đường phố (<em>Oxford Street</em>), <strong>Hồ đơn lẻ</strong> (<em>Lake Victoria</em>), <strong>Đỉnh núi đơn lẻ</strong> (<em>Mount Everest</em>)."
      ],
      vocab: [
        "<strong>Word forms (tr. 142):</strong> <code>weigh (v) → weight (n)</code>; <code>high → height</code>; <code>long → length</code>; <code>deep → depth</code>.",
        "<strong>Đo lường:</strong> <code>% (percentage), °C (degrees Celsius), km (kilometres), l (litres), m² (square metres), kg (kilograms)</code>.",
        "<strong>How questions (tr. 146):</strong> <code>How far</code> (khoảng cách), <code>How long</code> (thời gian/độ dài), <code>How many/much</code>."
      ],
      trap: "2 Bẫy chí mạng Unit 12: (1) Phủ định dự đoán phải viết <code>I don't think + S + will</code> (cấm <em>I think ... won't</em>); (2) Phân biệt <code>the Alps</code> (dãy núi) vs <code>Mount Everest</code> (đỉnh đơn) và <code>the Nile</code> (sông) vs <code>Lake Victoria</code> (hồ)."
    }
  ]
};
