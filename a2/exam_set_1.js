/* ==========================================================================
   UDN Tiếng Anh A2.2 — ĐỀ SỐ 1 (Chuẩn Cấu Trúc Đề Cô Giáo · 65 phút · 51 câu)
   - Listening (15 câu · 1.5đ): P1 5 MCQ (A/B/C) · P2 5 Note Gap (1 word/number) · P3 5 True/False
   - Vocab & Grammar (12 câu · 2.4đ): Q16–27 (A/B/C, Unit 7–12)
   - Reading (18 câu · 3.6đ): P2 5 Note Gap (Tin nhắn + Bảng giá) · P3 6 True/False · P4 7 MCQ
   - Writing (2.5đ): P1 Q46–50 Tự luận hỗn hợp 3 dạng (1.0đ) · P2 Q51 Email >= 50 từ (1.5đ)
   ========================================================================== */

window.A2_EXAM_1 = {
  id: "exam1",
  shortLabel: "Đề 1 · Chuẩn Đề Cô",
  title: "Đề Thi Thử Số 1 — Chuẩn Cấu Trúc Đề Ôn Tập Cô Giáo (Unit 7–12)",
  subtitle: "Nghe 3 phần MP3 giọng Anh-Anh/Úc · TV-NP 12 câu · Đọc 3 bài (Tin nhắn+Bảng giá, T/F, MCQ) · Viết tự luận 3 dạng + Email Q51",
  writingPart1Type: "gap",
  writingPart1Title: "WRITING · Part 1 · Questions 46–50 (5 × 0.2 = 1.0 điểm · Tự luận hỗn hợp 3 dạng)",
  writingPart1Rule: "Mỗi câu viết MỘT câu hoàn chỉnh theo đúng hướng dẫn ngay bên dưới từng câu (giống Đề 2 của cô).",
  listening: [
    {
      id: "e1_L1",
      audioFile: "audio/e1_L1.mp3",
      title: "LISTENING · Part 1 · Questions 1–5 (5 × 0.1 = 0.5đ · A, B, C)",
      rule: "You will hear five short recordings. You will hear each recording TWICE. Choose the correct answer.",
      type: "mcq",
      script:
        "Question 1.\n" +
        "Man: Hi Lan! Are you ready for your trip to Hue tomorrow morning? Your coach leaves at nine fifteen, right?\n" +
        "Woman: That was the old timetable! The company texted me last night — because of roadworks, the coach now leaves at nine forty-five. I still want to get to the station by nine thirty so I don't have to rush.\n\n" +
        "Question 2.\n" +
        "Woman: Is that your brother in the photo, Anna? The boy with long dark hair?\n" +
        "Anna: Oh, that photo is two years old! He cut his hair very short last month. Look over there — he's just walked in wearing a green jacket. He's still got dark hair, of course, not fair like mine!\n\n" +
        "Question 3.\n" +
        "Woman: Have you ever been to Da Lat, Nam? I'm thinking of going there next holiday.\n" +
        "Nam: You'll love it! I first went there with my parents when I was ten, and since starting university I've been back twice with my classmates. It's much cooler than Da Nang.\n\n" +
        "Question 4.\n" +
        "Man: Congratulations on finishing your final year, Linh! Are you going to work in your father's bank?\n" +
        "Linh: Thanks! My dad really wanted me to study business and join him, and I thought about teaching English for a while. In the end, I've decided I'm going to study graphic design at a college in Ho Chi Minh City.\n\n" +
        "Question 5.\n" +
        "Announcement: Welcome to the City History Museum. Entry is free today, so you don't have to buy a ticket at the desk. You can take photos in most rooms, as long as you turn off the flash. Please remember that all visitors have to leave large backpacks in the free lockers near the entrance before going upstairs.",
      questions: [
        {
          id: "e1_l1_q1",
          unit: 7,
          trap: true,
          prompt: "1. What time does the woman's coach to Hue leave?",
          options: ["at 9.15", "at 9.30", "at 9.45"],
          answer: 2,
          explain: "Bẫy tự đính chính: 9.15 là lịch cũ ('old timetable'), 9.30 là giờ cô ấy muốn ra bến, còn xe chạy thật lúc 'nine forty-five' (9.45).",
          ref: "Listening P1 · Unit 7 (Travel timetable)"
        },
        {
          id: "e1_l1_q2",
          unit: 8,
          trap: true,
          prompt: "2. What does Anna's brother look like now?",
          options: [
            "long dark hair and a green jacket",
            "short dark hair and a green jacket",
            "short fair hair and a green jacket"
          ],
          answer: 1,
          explain: "Ảnh cũ mới để tóc dài; tháng trước anh ấy đã cắt ngắn ('cut his hair very short'), mặc áo khoác xanh lá ('wearing a green jacket') và vẫn tóc đen ('still got dark hair, not fair like mine').",
          ref: "Listening P1 · Unit 8 (Appearance & Clothes)"
        },
        {
          id: "e1_l1_q3",
          unit: 10,
          trap: true,
          prompt: "3. How many times has Nam been to Da Lat?",
          options: ["once", "twice", "three times"],
          answer: 2,
          explain: "Bẫy cộng dồn: đi 1 lần hồi 10 tuổi với bố mẹ + đi lại 2 lần ('been back twice') với bạn đại học = 3 lần (three times).",
          ref: "Listening P1 · Unit 10 (Present Perfect)"
        },
        {
          id: "e1_l1_q4",
          unit: 9,
          trap: true,
          prompt: "4. What is Linh going to do next?",
          options: [
            "study graphic design",
            "work in a bank",
            "teach English"
          ],
          answer: 0,
          explain: "Bố muốn Linh học kinh doanh/làm ngân hàng, từng nghĩ đến dạy tiếng Anh, nhưng quyết định cuối cùng: 'I'm going to study graphic design'.",
          ref: "Listening P1 · Unit 9 (be going to)"
        },
        {
          id: "e1_l1_q5",
          unit: 11,
          trap: true,
          prompt: "5. What do visitors have to do at the museum?",
          options: [
            "buy a ticket at the entrance desk",
            "leave large bags in the lockers",
            "avoid taking any photos inside"
          ],
          answer: 1,
          explain: "Không cần mua vé ('don't have to buy a ticket'), vẫn được chụp ảnh nếu tắt flash; điều bắt buộc là: 'all visitors have to leave large backpacks in the free lockers'.",
          ref: "Listening P1 · Unit 11 (have to / don't have to)"
        }
      ]
    },
    {
      id: "e1_L2",
      audioFile: "audio/e1_L2.mp3",
      title: "LISTENING · Part 2 · Questions 6–10 (5 × 0.1 = 0.5đ · Note Completion)",
      rule: "Listen to a message about a charity run. Write ONE WORD or A NUMBER for each answer.",
      type: "gap",
      script:
        "Hello! Thank you for calling the Da Nang Charity Run information line. Every year we raise money to buy books for village schools.\n" +
        "Last year our run took place on the eleventh of May, but this year we've moved it to Sunday the eighteenth of May so more university students can join.\n" +
        "Please meet at six thirty in the morning. We won't start inside the park this time — the starting place is next to the main bridge by the river.\n" +
        "You don't have to be a fast runner; you can jog or even walk the five kilometres. Remember to wear comfortable trainers and bring a bottle, because we have free water stations along the road and we don't use plastic cups.\n" +
        "The entry fee is one hundred thousand dong for adults, and for students it's fifty thousand dong.\n" +
        "If you'd like to help as a volunteer, please email our organiser, Mr Barker. That's spelt B - A - R - K - E - R. See you on Sunday!",
      questions: [
        {
          id: "e1_l2_q1",
          unit: 12,
          trap: true,
          prompt: "6. DA NANG CHARITY RUN — Date: ……… May (number only)",
          accepted: ["18", "18th"],
          displayAnswer: "18",
          explain: "Bẫy năm ngoái vs năm nay: năm ngoái ngày 11, năm nay dời sang Chủ nhật ngày 18 tháng 5 ('moved it to Sunday the eighteenth of May').",
          ref: "Listening P2 · Dates & Self-correction"
        },
        {
          id: "e1_l2_q2",
          unit: 7,
          trap: true,
          prompt: "7. Starting place: the main ………",
          accepted: ["bridge"],
          displayAnswer: "bridge",
          explain: "Loại bẫy 'park': 'We won't start inside the park this time — the starting place is next to the main bridge'.",
          ref: "Listening P2 · Places in a city"
        },
        {
          id: "e1_l2_q3",
          unit: 11,
          trap: false,
          prompt: "8. Bring: trainers and a ………",
          accepted: ["bottle"],
          displayAnswer: "bottle",
          explain: "Nghe trực tiếp: 'wear comfortable trainers and bring a bottle'. (Lưu ý chỉ viết ONE WORD).",
          ref: "Listening P2 · Everyday objects"
        },
        {
          id: "e1_l2_q4",
          unit: 7,
          trap: true,
          prompt: "9. Entry fee for students: ……… dong (number only)",
          accepted: ["50000", "50,000", "50.000"],
          displayAnswer: "50000",
          explain: "100,000 dong là vé người lớn; vé sinh viên là 'fifty thousand dong' (50000).",
          ref: "Listening P2 · Prices & Numbers"
        },
        {
          id: "e1_l2_q5",
          unit: 10,
          trap: false,
          prompt: "10. Organiser's surname: Mr ………",
          accepted: ["barker"],
          displayAnswer: "Barker",
          explain: "Đánh vần từng chữ cái: B-A-R-K-E-R → Barker.",
          ref: "Listening P2 · Spelling names"
        }
      ]
    },
    {
      id: "e1_L3",
      audioFile: "audio/e1_L3.mp3",
      title: "LISTENING · Part 3 · Questions 11–15 (5 × 0.1 = 0.5đ · True / False)",
      rule: "Listen to Lucy and Hoang talking about his volunteer trip to Thailand. Are the sentences True or False?",
      type: "tf",
      script:
        "Lucy: Welcome back, Hoang! How was your three-week volunteer trip in northern Thailand?\n" +
        "Hoang: It was unforgettable, Lucy! I thought it would be really hot like Da Nang in summer, because Thailand is famous for warm weather, right? Actually, we were up in the mountains, so it was much cooler than I expected, especially at night.\n" +
        "Lucy: Oh, nice! What did you do every day?\n" +
        "Hoang: In the mornings, I helped local teachers in a primary school — we played English games with the children. Then in the afternoons, all the volunteers worked together to paint the school library and build new bookshelves.\n" +
        "Lucy: Did you stay with a Thai family?\n" +
        "Hoang: I wanted to at first, but there weren't any host families near the school. So I stayed in a small wooden guesthouse with five other volunteers from Japan, Korea and Australia. It was still brilliant for my English because we spoke English all the time!\n" +
        "Lucy: Have you put your photos online yet? I'd love to see them.\n" +
        "Hoang: Not yet! I took more than four hundred photos, so I haven't had time to sort them out. I'm going to make a short video this weekend and send you the link.\n" +
        "Lucy: Would you go back next year?\n" +
        "Hoang: Definitely! Next July I'm going to return for a whole month, and my younger brother wants to come with me.",
      questions: [
        {
          id: "e1_l3_q1",
          unit: 12,
          trap: true,
          prompt: "11. The weather in northern Thailand was hotter than Hoang expected.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — Hoang tưởng sẽ nóng nhưng vì ở vùng núi nên mát hơn nhiều so với dự đoán ('much cooler than I expected').",
          ref: "Listening P3 · Unit 7 & 12 (Comparatives)"
        },
        {
          id: "e1_l3_q2",
          unit: 11,
          trap: false,
          prompt: "12. Hoang worked with other volunteers on the library in the afternoons.",
          options: ["True", "False"],
          answer: 0,
          explain: "True — 'in the afternoons, all the volunteers worked together to paint the school library and build new bookshelves'.",
          ref: "Listening P3 · Daily routine in Past Simple"
        },
        {
          id: "e1_l3_q3",
          unit: 10,
          trap: true,
          prompt: "13. Hoang stayed with a local Thai family during the trip.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — Anh ấy muốn ở với gia đình bản xứ nhưng không có nhà gần trường nên ở nhà khách gỗ với 5 tình nguyện viên khác ('stayed in a small wooden guesthouse').",
          ref: "Listening P3 · Distractor ('wanted to at first')"
        },
        {
          id: "e1_l3_q4",
          unit: 10,
          trap: true,
          prompt: "14. Hoang has already shared his photos online.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — Lucy hỏi 'Have you put your photos online yet?', Hoang đáp 'Not yet! ... I haven't had time to sort them out'.",
          ref: "Listening P3 · Unit 10 (yet / already)"
        },
        {
          id: "e1_l3_q5",
          unit: 9,
          trap: false,
          prompt: "15. Hoang plans to visit the same project again next summer.",
          options: ["True", "False"],
          answer: 0,
          explain: "True — 'Definitely! Next July I'm going to return for a whole month'.",
          ref: "Listening P3 · Unit 9 (be going to)"
        }
      ]
    }
  ],

  grammar: [
    {
      id: "e1_g_q1",
      unit: 10,
      trap: true,
      prompt: "16. My sister ______ photography last year, and now she takes amazing portraits.",
      options: ["gave up", "took up", "went up"],
      answer: 1,
      explain: "'take up' = bắt đầu một sở thích/môn thể thao mới (khác 'give up' = từ bỏ; 'go up' = tăng lên).",
      ref: "Unit 10–11 · Phrasal verbs"
    },
    {
      id: "e1_g_q2",
      unit: 11,
      trap: true,
      prompt: "17. You ______ use your mobile phone during the final exam. It's strictly against the rules.",
      options: ["don't have to", "can't", "should"],
      answer: 1,
      explain: "'against the rules' (phạm quy/bị cấm) → dùng 'can't'. 'don't have to' chỉ là không bắt buộc!",
      ref: "Unit 11 · can't vs don't have to"
    },
    {
      id: "e1_g_q3",
      unit: 12,
      trap: false,
      prompt: "18. Lake Baikal in Russia is more than 1,600 metres ______.",
      options: ["deep", "depth", "deeply"],
      answer: 0,
      explain: "Công thức đo lường Unit 12: số đo + đơn vị + TÍNH TỪ (1,600 metres deep / 8,850 metres high).",
      ref: "Unit 12 · Measurements (Life 2E, tr. 142)"
    },
    {
      id: "e1_g_q4",
      unit: 10,
      trap: true,
      prompt: "19. \"______ you ______ the new coffee shop near the river yet?\" \"Yes, I went there yesterday.\"",
      options: ["Did / visit", "Have / visited", "Have / visit"],
      answer: 1,
      explain: "Câu hỏi có 'yet' dùng Hiện tại hoàn thành: 'Have you visited ... yet?' (dù câu trả lời có 'yesterday' dùng Past Simple 'went').",
      ref: "Unit 10 · Present Perfect with yet"
    },
    {
      id: "e1_g_q5",
      unit: 9,
      trap: true,
      prompt: "20. That jazz music sounds ______. Who is playing the saxophone?",
      options: ["wonderfully", "wonder", "wonderful"],
      answer: 2,
      explain: "Động từ giác quan (look, sound, taste, smell, feel) + TÍNH TỪ ('sounds wonderful'), không dùng trạng từ '-ly'.",
      ref: "Unit 9 · Sense verbs + Adjective"
    },
    {
      id: "e1_g_q6",
      unit: 10,
      trap: false,
      prompt: "21. My uncle ______ in Da Nang since he finished university in 2016.",
      options: ["lived", "has lived", "is living"],
      answer: 1,
      explain: "Có 'since + mốc quá khứ' diễn tả hành động kéo dài tới hiện tại → dùng Present Perfect ('has lived').",
      ref: "Unit 10 · Present Perfect with since"
    },
    {
      id: "e1_g_q7",
      unit: 12,
      trap: true,
      prompt: "22. I don't think the train ______ on time, so we ______ bring some snacks.",
      options: ["won't arrive / should", "will arrive / don't have to", "will arrive / should"],
      answer: 2,
      explain: "Bẫy kinh điển Unit 12: đã có 'I don't think' ở mệnh đề chính nên vế sau dùng 'will' (không dùng 'won't') + lời khuyên 'should'.",
      ref: "Unit 12 · I don't think + will & Unit 11 should"
    },
    {
      id: "e1_g_q8",
      unit: 12,
      trap: false,
      prompt: "23. \"How ______ is it from Da Nang to Hoi An?\" \"About 30 kilometres.\"",
      options: ["far", "long", "much"],
      answer: 0,
      explain: "Hỏi khoảng cách từ A đến B dùng 'How far is it from... to...?' (còn 'How long' hỏi chiều dài vật hoặc thời lượng).",
      ref: "Unit 12 · How far vs How long"
    },
    {
      id: "e1_g_q9",
      unit: 9,
      trap: false,
      prompt: "24. Sorry, I can't play football this afternoon. I ______ my cousin at the airport. It's all arranged.",
      options: ["have met", "meet", "'m going to meet"],
      answer: 2,
      explain: "Dự định/kế hoạch đã sắp xếp sẵn ('It's all arranged') → dùng 'be going to' ('m going to meet).",
      ref: "Unit 9 · be going to for plans"
    },
    {
      id: "e1_g_q10",
      unit: 12,
      trap: true,
      prompt: "25. Last year we climbed ______ Mount Fuji and sailed across ______ Pacific Ocean.",
      options: ["the / the", "– / the", "the / –"],
      answer: 1,
      explain: "Đỉnh núi đơn lẻ KHÔNG dùng 'the' (Mount Fuji); đại dương BẮT BUỘC dùng 'the' (the Pacific Ocean).",
      ref: "Unit 12 · Definite article 'the' with geography"
    },
    {
      id: "e1_g_q11",
      unit: 10,
      trap: true,
      prompt: "26. Which sentence is correct?",
      options: [
        "I have never been to Singapore, but my brother has gone there last year.",
        "I never went to Singapore, but my brother has been there last year.",
        "I have never been to Singapore, but my brother went there last year."
      ],
      answer: 2,
      explain: "'never' (trải nghiệm cả đời) dùng Present Perfect ('have never been'); 'last year' (thời gian xác định đã qua) bắt buộc dùng Past Simple ('went').",
      ref: "Unit 10 · Present Perfect vs Past Simple"
    },
    {
      id: "e1_g_q12",
      unit: 7,
      trap: true,
      prompt: "27. That's ______ hotel I've ever stayed in, and the food was ______ than at the café outside.",
      options: [
        "the worst / much bad",
        "the worst / much worse",
        "the most bad / much worse"
      ],
      answer: 1,
      explain: "So sánh bất quy tắc của 'bad': so sánh hơn là 'worse' (nhấn mạnh: 'much worse'), so sánh nhất là 'the worst'.",
      ref: "Unit 7–8 · Irregular Comparatives & Superlatives"
    }
  ],

  reading: [
    {
      id: "e1_R2",
      title: "READING · Part 2 · Questions 28–32 (5 × 0.2 = 1.0đ · Message & Price List)",
      rule: "Read Khoa's message and the kayak centre price list. Complete Vy's notes. Write ONE WORD or A NUMBER for each answer.",
      type: "gap",
      passageTitle: "Khoa's message & Han River Kayak Centre",
      paragraphs: [
        "Hi Vy,\nLet's go kayaking on Sunday morning! My younger brother wants to join us too. He's fourteen. The centre opens at 7.00, but I have to drop him off at his swimming practice first. It finishes at 7.45, and the kayak centre is fifteen minutes from the pool. Standard tours are cheaper, but they don't include a guide and my brother has never been in a kayak before, so let's book the other tour. We'll do the half-day trip. Can you book three places for us? I'll transfer the money to you tonight.\nKhoa",
        "HAN RIVER KAYAK CENTRE · OPEN 7.00 a.m. – 5.30 p.m.\nStandard tour (no guide): 1 hour 50,000 dong · half day (3 hours) 120,000 dong · full day 200,000 dong\nGuided tour (with instructor): 1 hour 80,000 dong · half day (3 hours) 180,000 dong · full day 300,000 dong\nUnder 16: half price · Life jackets: free"
      ],
      questions: [
        {
          id: "e1_r2_q1",
          unit: 7,
          trap: true,
          prompt: "28. Type of tour: ………",
          accepted: ["guided", "guided tour"],
          displayAnswer: "Guided",
          explain: "Khoa nói 'Standard tours are cheaper, but they don't include a guide... so let's book the other tour' → loại còn lại là 'Guided'.",
          ref: "Reading P2 · Inference from message"
        },
        {
          id: "e1_r2_q2",
          unit: 7,
          trap: true,
          prompt: "29. We arrive at the centre at about: ……… a.m. (e.g. 9.45)",
          accepted: ["8.00", "8:00", "8", "800"],
          displayAnswer: "8.00",
          explain: "Bẫy cộng giờ: lớp bơi xong lúc 7.45 + 15 phút di chuyển = 8.00 a.m.",
          ref: "Reading P2 · Time calculation"
        },
        {
          id: "e1_r2_q3",
          unit: 7,
          trap: true,
          prompt: "30. The trip finishes at: ……… a.m. (e.g. 9.45)",
          accepted: ["11.00", "11:00", "11", "1100"],
          displayAnswer: "11.00",
          explain: "Bắt đầu lúc 8.00 + chuyến half-day kéo dài 3 tiếng (3 hours) = 11.00 a.m.",
          ref: "Reading P2 · Duration calculation"
        },
        {
          id: "e1_r2_q4",
          unit: 7,
          trap: true,
          prompt: "31. Total price for the three of us: ……… dong (numbers only, no dots or commas)",
          accepted: ["450000", "450,000", "450.000"],
          displayAnswer: "450000",
          explain: "Guided tour half-day = 180,000đ/người lớn. 2 người lớn (Khoa & Vy) = 360,000đ + 1 em trai 14 tuổi (Under 16: half price = 90,000đ) → Tổng = 450000 dong!",
          ref: "Reading P2 · Price calculation + Discount"
        },
        {
          id: "e1_r2_q5",
          unit: 11,
          trap: false,
          prompt: "32. Something we don't have to pay for: life ………",
          accepted: ["jackets", "life jackets"],
          displayAnswer: "jackets (hoặc life jackets)",
          explain: "Cuối bảng giá ghi: 'Life jackets: free' → không phải trả tiền cho áo phao ('jackets').",
          ref: "Reading P2 · Scanning for 'free'"
        }
      ]
    },
    {
      id: "e1_R3",
      title: "READING · Part 3 · Questions 33–38 (6 × 0.2 = 1.2đ · True / False)",
      rule: "Read the text (185 words). Are the sentences True or False?",
      type: "tf",
      passageTitle: "The Book Bike of Da Nang",
      paragraphs: [
        "Five years ago, when Le Minh Quan was a first-year university student in Da Nang, he noticed that many children near his rented room had no storybooks at home. They spent every evening watching videos on their parents' phones. \"I loved reading when I was their age,\" Quan says. \"I wanted to share that feeling with them.\"",
        "The next Sunday, Quan put forty second-hand comic books and picture books into a large basket on his old bicycle and rode to a quiet park. He spread a mat under a tree and waited. At first, only three children came over, and some parents looked surprised because he didn't ask for any money.",
        "Since then, the \"Book Bike\" has grown much bigger. More than 120 university students have joined Quan's project, and people across the city have donated over 3,000 books. Local cafés now let the group keep bookshelves inside when it rains.",
        "Quan has just finished university, and next month he is going to start a job in Ho Chi Minh City. \"I'm sad to leave,\" he says, \"but the Book Bike won't stop. My best friend Linh is going to run it.\""
      ],
      questions: [
        {
          id: "e1_r3_q1",
          unit: 10,
          trap: false,
          prompt: "33. Five years ago, Quan saw that local children near his room rarely read storybooks.",
          options: ["True", "False"],
          answer: 0,
          explain: "True — 'he noticed that many children near his rented room had no storybooks at home. They spent every evening watching videos'.",
          ref: "Reading P3 · Paragraph 1"
        },
        {
          id: "e1_r3_q2",
          unit: 7,
          trap: true,
          prompt: "34. On his first Sunday in the park, Quan sold forty second-hand books.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — Quan không bán sách; anh cho đọc miễn phí ('he didn't ask for any money').",
          ref: "Reading P3 · Paragraph 2"
        },
        {
          id: "e1_r3_q3",
          unit: 10,
          trap: true,
          prompt: "35. Dozens of children came to read books on Quan's very first day.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — Lúc đầu chỉ có 3 em nhỏ đến ('At first, only three children came over').",
          ref: "Reading P3 · Paragraph 2"
        },
        {
          id: "e1_r3_q4",
          unit: 10,
          trap: false,
          prompt: "36. People in Da Nang have given thousands of books to Quan's project.",
          options: ["True", "False"],
          answer: 0,
          explain: "True — 'people across the city have donated over 3,000 books' (donated = given; over 3,000 = thousands).",
          ref: "Reading P3 · Paragraph 3 (Paraphrase)"
        },
        {
          id: "e1_r3_q5",
          unit: 11,
          trap: false,
          prompt: "37. Local cafés have helped the group by offering indoor space in wet weather.",
          options: ["True", "False"],
          answer: 0,
          explain: "True — 'Local cafés now let the group keep bookshelves inside when it rains'.",
          ref: "Reading P3 · Paragraph 3"
        },
        {
          id: "e1_r3_q6",
          unit: 9,
          trap: true,
          prompt: "38. The Book Bike project will end when Quan moves to Ho Chi Minh City.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — 'the Book Bike won't stop. My best friend Linh is going to run it'.",
          ref: "Reading P3 · Paragraph 4"
        }
      ]
    },
    {
      id: "e1_R4",
      title: "READING · Part 4 · Questions 39–45 (7 × 0.2 = 1.4đ · Multiple Choice A, B, C)",
      rule: "Read the text (210 words). Choose the correct answer.",
      type: "mcq",
      passageTitle: "A Year Without Buying New Clothes",
      paragraphs: [
        "Two years ago, Claire Morris opened her wardrobe in Manchester and realised she had more than sixty T-shirts, jackets and dresses — yet she wore fewer than half of them. \"Every time I felt bored or stressed, I went online and ordered something cheap,\" she explains. \"Then it stayed in the cupboard with the price tag still on.\"",
        "So on 1st January last year, Claire made a promise: she wouldn't buy a single new item of clothing for twelve months. She wasn't short of money; she simply wanted to stop wasting things and help the planet.",
        "The first two months were the hardest. Whenever she walked past colourful shop windows, she wanted to go inside. Instead, she learned to repair small holes with a needle and thread, and she started a \"clothes swap\" evening with six friends. Everyone brought clothes they didn't wear any more and went home with something different for free.",
        "By December, Claire had saved over £900 — enough to pay for a three-week trip to Vietnam. \"My wardrobe is smaller now, but I love everything in it,\" she laughs. This year she can buy new clothes again, though she has decided to buy no more than five items."
      ],
      questions: [
        {
          id: "e1_r4_q1",
          unit: 8,
          trap: false,
          prompt: "39. What problem did Claire notice two years ago?",
          options: [
            "She didn't have enough clothes for work.",
            "She owned many clothes that she never wore.",
            "Her wardrobe was too small for her bedroom."
          ],
          answer: 1,
          explain: "Đoạn 1: cô có hơn 60 món đồ nhưng mặc chưa tới một nửa ('wore fewer than half of them', 'price tag still on').",
          ref: "Reading P4 · Paragraph 1"
        },
        {
          id: "e1_r4_q2",
          unit: 12,
          trap: true,
          prompt: "40. Why did Claire decide not to buy new clothes for a year?",
          options: [
            "She didn't have enough money.",
            "She wanted to create less waste and protect the environment.",
            "Her friends challenged her to do it."
          ],
          answer: 1,
          explain: "Đoạn 2: 'She wasn't short of money; she simply wanted to stop wasting things and help the planet'.",
          ref: "Reading P4 · Paragraph 2"
        },
        {
          id: "e1_r4_q3",
          unit: 8,
          trap: false,
          prompt: "41. When was the challenge most difficult for Claire?",
          options: [
            "at the beginning of the year",
            "during her holiday in Vietnam",
            "in December"
          ],
          answer: 0,
          explain: "Đoạn 3: 'The first two months were the hardest' = đầu năm (tháng 1–2).",
          ref: "Reading P4 · Paragraph 3"
        },
        {
          id: "e1_r4_q4",
          unit: 8,
          trap: false,
          prompt: "42. What happened at the 'clothes swap' evening?",
          options: [
            "Claire sold her old jackets to her friends.",
            "Friends exchanged clothes they no longer wanted without paying.",
            "Claire taught her friends how to make new dresses."
          ],
          answer: 1,
          explain: "Đoạn 3: 'Everyone brought clothes they didn't wear any more and went home with something different for free'.",
          ref: "Reading P4 · Paragraph 3"
        },
        {
          id: "e1_r4_q5",
          unit: 7,
          trap: false,
          prompt: "43. What did Claire do with the money she saved?",
          options: [
            "She bought a bigger wardrobe.",
            "She donated all of it to charity.",
            "She used it to travel to Vietnam."
          ],
          answer: 2,
          explain: "Đoạn 4: 'saved over £900 — enough to pay for a three-week trip to Vietnam'.",
          ref: "Reading P4 · Paragraph 4"
        },
        {
          id: "e1_r4_q6",
          unit: 9,
          trap: true,
          prompt: "44. What is Claire going to do about shopping this year?",
          options: [
            "buy only a very small number of new items",
            "never buy new clothes again",
            "go back to shopping online every week"
          ],
          answer: 0,
          explain: "Đoạn 4: 'she has decided to buy no more than five items' = chỉ mua một số lượng rất ít.",
          ref: "Reading P4 · Paragraph 4"
        },
        {
          id: "e1_r4_q7",
          unit: 12,
          trap: false,
          prompt: "45. What is the writer's main purpose in this text?",
          options: [
            "to advertise a cheap online clothes shop",
            "to describe one woman's experience of changing her shopping habits",
            "to explain how to travel cheaply around Manchester"
          ],
          answer: 1,
          explain: "Toàn bài kể lại trải nghiệm 1 năm thay đổi thói quen mua sắm quần áo của Claire và kết quả tích cực.",
          ref: "Reading P4 · Writer's main purpose"
        }
      ]
    }
  ],

  writingPart1: [
    {
      id: "e1_w1_q1",
      unit: 7,
      format: "transformation",
      kind: "Rewrite (bắt đầu bằng từ cho sẵn)",
      cue: "The hotel is more expensive than the hostel.  →  The hostel is ………\n(Rewrite the sentence so it means the same as the first one. Write the WHOLE sentence.)",
      accepted: [
        "the hostel is cheaper than the hotel",
        "the hostel is less expensive than the hotel",
        "the hostel is not as expensive as the hotel",
        "the hostel isn't as expensive as the hotel"
      ],
      displayAnswer: "The hostel is cheaper than the hotel.",
      explain: "Đảo ngược so sánh hơn: 'more expensive than' ↔ 'cheaper than' (hoặc 'less expensive than / not as expensive as').",
      ref: "Writing P1 · Unit 7 (Comparatives)"
    },
    {
      id: "e1_w1_q2",
      unit: 10,
      format: "transformation",
      kind: "Rewrite (bắt đầu bằng từ cho sẵn)",
      cue: "I started playing the guitar in 2021.  →  I have ………\n(Rewrite the sentence so it means the same as the first one. Write the WHOLE sentence.)",
      accepted: [
        "i have played the guitar since 2021",
        "i've played the guitar since 2021",
        "i have been playing the guitar since 2021"
      ],
      displayAnswer: "I have played the guitar since 2021.",
      explain: "'started + V-ing + in [năm]' chuyển sang Present Perfect: 'have + V3 + since [năm]' (chú ý 'in' đổi thành 'since').",
      ref: "Writing P1 · Unit 10 (Present Perfect + since)"
    },
    {
      id: "e1_w1_q3",
      unit: 11,
      format: "building",
      kind: "Sentence Building (giữ nguyên trật tự từ)",
      cue: "you / not have to / wear / a tie / but / you / should / wear / smart shoes\n(Write ONE complete sentence. Do not change the order of the words.)",
      accepted: [
        "you don't have to wear a tie, but you should wear smart shoes",
        "you do not have to wear a tie, but you should wear smart shoes",
        "you don't have to wear a tie but you should wear smart shoes",
        "you do not have to wear a tie but you should wear smart shoes"
      ],
      displayAnswer: "You don't have to wear a tie, but you should wear smart shoes.",
      explain: "Chia 'not have to' với chủ ngữ 'you' → 'don't have to' + V nguyên mẫu; giữ nguyên thứ tự các từ cho sẵn.",
      ref: "Writing P1 · Unit 11 (don't have to & should)"
    },
    {
      id: "e1_w1_q4",
      unit: 9,
      format: "reordering",
      kind: "Word Reordering (sắp xếp từ)",
      cue: "going / is / she / to / next / visit / aunt / her / month\n(Put the words in the correct order to make a sentence.)",
      accepted: [
        "she is going to visit her aunt next month",
        "next month she is going to visit her aunt"
      ],
      displayAnswer: "She is going to visit her aunt next month.",
      explain: "Cấu trúc 'be going to + V': S (She) + is going to + V (visit) + O (her aunt) + thời gian (next month).",
      ref: "Writing P1 · Unit 9 (be going to)"
    },
    {
      id: "e1_w1_q5",
      unit: 7,
      format: "transformation",
      kind: "Rewrite (dùng từ trong ngoặc)",
      cue: "Nobody in the team runs faster than Huy.  (FASTEST)\n(Rewrite the sentence using the word in brackets. Keep the same meaning.)",
      accepted: [
        "huy is the fastest runner in the team",
        "huy is the fastest in the team",
        "huy is the fastest person in the team",
        "huy is the fastest player in the team",
        "huy runs the fastest in the team"
      ],
      displayAnswer: "Huy is the fastest runner in the team. (hoặc Huy is the fastest in the team.)",
      explain: "'Nobody ... faster than X' = 'X is the fastest (runner) in...' — nhớ mạo từ 'the' trước so sánh nhất!",
      ref: "Writing P1 · Unit 7 (Superlatives)"
    }
  ],

  writingPart2: {
    id: "e1_w2_club",
    title: "Q51 · Email về một CLB mới tham gia (chuẩn Đề 1 của cô)",
    instruction:
      "You joined a club (for example a photography, running or English club) two months ago. Write an email to your friend Alex of at least 50 words.\n" +
      "In your email:\n" +
      "– say which club you joined and one thing you have learned there\n" +
      "– say one thing members have to or don't have to do\n" +
      "– compare the club with another hobby or activity\n" +
      "– say what you are going to do in the club next month\n\n" +
      "Start with Hi / Hello / Dear Alex, and finish with Best wishes / See you soon / Love … Write full sentences with full stops.",
    rubric: [
      { id: "len", label: "Đạt tối thiểu 50 từ (khuyên viết 65–85 từ)", check: (t, wc) => wc >= 50 },
      { id: "frame", label: "Đủ khung Email: Mở đầu (Hi/Hello/Dear) & Kết (Best wishes/See you soon/Love)", check: (t) => /\b(hi|hello|dear)\b/i.test(t) && /\b(best wishes|see you soon|love|best|regards)\b/i.test(t) },
      { id: "perf", label: "Ý 1: Dùng Present Perfect nêu điều đã học (have learned / learnt / made / improved)", check: (t) => /\b(have|'ve)\s+(learned|learnt|made|improved|taken|practised|practiced|met|tried|done)\b/i.test(t) },
      { id: "modal", label: "Ý 2: Dùng have to / don't have to / can't / should về quy định CLB", check: (t) => /\b(have to|don't have to|do not have to|can't|should)\b/i.test(t) },
      { id: "comp_plan", label: "Ý 3 & 4: Có so sánh (-er/more/better) VÀ dự định tháng tới (going to)", check: (t) => /\b(more|better|cheaper|funnier|easier|healthier|exciting|interesting|faster|than)\b/i.test(t) && /\bgoing to\b/i.test(t) }
    ],
    sample:
      "Hi Alex,\n\nI joined a university photography club two months ago, and I really love it! I have learned how to take much clearer portraits in natural light. Members don't have to own an expensive camera, because we can use our phones, but we have to share two photos every Friday. For me, photography is more relaxing and more creative than playing computer games. Next month, we are going to take a weekend trip to Hoi An to photograph the lanterns.\n\nSee you soon,\nTriet",
    sampleNotes:
      "84 từ · Khớp trọn 4 gạch đầu dòng & khung Email của cô: 'Hi Alex,' / 'See you soon,' + Present Perfect ('have learned'), 'don't have to / have to', so sánh hơn ('more relaxing and more creative than'), và tương lai 'are going to take'.",
    template: [
      "Mở đầu: Hi Alex,",
      "Ý 1 (Present Perfect): I joined a(n) [tên CLB] club two months ago. I have learned how to [điều đã học].",
      "Ý 2 (Modals): Members don't have to [không bắt buộc], but they have to [quy định bắt buộc].",
      "Ý 3 (So sánh): This club is much [more interesting / healthier] than [sở thích khác].",
      "Ý 4 (Going to) + Kết: Next month, we are going to [hoạt động tháng tới]. See you soon, [Tên]."
    ],
    keyVocab: ["joined ... two months ago", "have learned", "don't have to / have to", "more ... than", "are going to"]
  }
};
