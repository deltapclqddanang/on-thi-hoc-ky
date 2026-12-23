/* ==========================================================================
   UDN Tiếng Anh A2.2 — ĐỀ SỐ 3 (Tổng Ôn Điểm 10 · Chuẩn Đề Cô · 65 phút · 51 câu)
   - Listening (15 câu · 1.5đ): P1 5 MCQ · P2 5 Note Gap (1 word/number) · P3 5 True/False
   - Vocab & Grammar (12 câu · 2.4đ): Q16–27 (A/B/C, Unit 7–12 bẫy sâu)
   - Reading (18 câu · 3.6đ): P2 5 Note Gap (Tin nhắn + Bảng giá công viên) · P3 6 T/F · P4 7 MCQ
   - Writing (2.5đ): P1 Q46–50 Tự luận hỗn hợp 3 dạng (1.0đ) · P2 Q51 Email >= 50 từ (1.5đ)
   ========================================================================== */

window.A2_EXAM_3 = {
  id: "exam3",
  shortLabel: "Đề 3 · Bứt Phá 10đ",
  title: "Đề Thi Thử Số 3 — Tổng Ôn Bẫy Sâu Unit 7–12 (Chuẩn Cấu Trúc Đề Cô)",
  subtitle: "Nghe 3 phần MP3 đa giọng Anh-Úc-Mỹ · TV-NP 12 bẫy dễ sai nhất · Đọc 3 bài mới · Viết tự luận 3 dạng + Email Q51",
  writingPart1Type: "gap",
  writingPart1Title: "WRITING · Part 1 · Questions 46–50 (5 × 0.2 = 1.0 điểm · Tự luận hỗn hợp 3 dạng)",
  writingPart1Rule: "Mỗi câu viết MỘT câu hoàn chỉnh đúng theo yêu cầu dưới từng câu (Rewrite, Building, Reordering).",
  listening: [
    {
      id: "e3_L1",
      audioFile: "audio/e3_L1.mp3",
      title: "LISTENING · Part 1 · Questions 1–5 (5 × 0.1 = 0.5đ · A, B, C)",
      rule: "You will hear five short recordings. You will hear each recording TWICE. Choose the correct answer.",
      type: "mcq",
      script:
        "Question 1.\n" +
        "Woman: Excuse me, does the tour bus to Ba Na Hills pick us up at seven thirty?\n" +
        "Receptionist: Usually yes, madam, at seven thirty. However, tomorrow is a national holiday and the roads will be busy, so the driver is coming earlier — at seven fifteen. Breakfast opens at six thirty, so you'll still have plenty of time.\n\n" +
        "Question 2.\n" +
        "Man: I can't find your cousin Vy in this crowd! Is she wearing her red coat?\n" +
        "Woman: No, it's way too warm for a coat today! She thought about wearing jeans, but she's actually wearing a yellow dress and white trainers. Look — she's waving near the coffee stall!\n\n" +
        "Question 3.\n" +
        "Woman: You know so much about this hospital, Peter. Have you worked here for a long time?\n" +
        "Peter: Well, I spent two years working at a small clinic in my hometown after medical school, and then I moved here four years ago. I really enjoy working with the nurses on this floor.\n\n" +
        "Question 4.\n" +
        "Man: Have you booked a hotel in Hoi An for next weekend, Thu?\n" +
        "Thu: All the hotels in the Old Town were either full or way too expensive! My sister suggested camping, which sounded uncomfortable, so in the end I booked a lovely homestay near the beach.\n\n" +
        "Question 5.\n" +
        "Announcement: Welcome aboard our island boat tour! You don't have to bring life jackets — there are plenty under every seat. Feel free to bring your own snacks and fruit. However, for everyone's safety on the deck, passengers can't bring glass bottles onto the boat. Thank you!",
      questions: [
        {
          id: "e3_l1_q1",
          unit: 7,
          trap: true,
          prompt: "1. What time will the tour bus pick the woman up tomorrow?",
          options: ["at 6.30", "at 7.15", "at 7.30"],
          answer: 1,
          explain: "Thường ngày 7.30, bữa sáng 6.30, nhưng ngày mai lễ đông xe nên tài xế đón sớm hơn lúc 'seven fifteen' (7.15).",
          ref: "Listening P1 · Time & Self-correction"
        },
        {
          id: "e3_l1_q2",
          unit: 8,
          trap: true,
          prompt: "2. What is Vy wearing today?",
          options: [
            "a red coat and jeans",
            "a yellow dress and white trainers",
            "jeans and white trainers"
          ],
          answer: 1,
          explain: "Trời nóng nên không mặc áo khoác đỏ, chỉ định mặc quần jeans thôi; thực tế cô ấy đang mặc 'a yellow dress and white trainers'.",
          ref: "Listening P1 · Unit 8 (Clothes)"
        },
        {
          id: "e3_l1_q3",
          unit: 10,
          trap: true,
          prompt: "3. How long has Peter worked at this hospital?",
          options: ["for two years", "for four years", "for six years"],
          answer: 1,
          explain: "2 năm là ở phòng khám cũ ở quê; ở bệnh viện NÀY anh ấy mới chuyển đến 4 năm trước ('moved here four years ago').",
          ref: "Listening P1 · Unit 10 (for / ago)"
        },
        {
          id: "e3_l1_q4",
          unit: 9,
          trap: true,
          prompt: "4. Where is Thu going to stay in Hoi An?",
          options: [
            "at a hotel in the Old Town",
            "at a campsite",
            "at a homestay near the beach"
          ],
          answer: 2,
          explain: "Khách sạn phố cổ hết phòng/đắt, cắm trại không thoải mái → chốt cuối cùng: 'booked a lovely homestay near the beach'.",
          ref: "Listening P1 · Accommodation choices"
        },
        {
          id: "e3_l1_q5",
          unit: 11,
          trap: true,
          prompt: "5. What are passengers NOT allowed to bring onto the boat?",
          options: ["snacks and fruit", "glass bottles", "life jackets"],
          answer: 1,
          explain: "Đồ ăn nhẹ được mang, áo phao không cần mang ('don't have to bring'), còn thứ BỊ CẤM là 'glass bottles' ('passengers can't bring glass bottles').",
          ref: "Listening P1 · Unit 11 (can't vs don't have to)"
        }
      ]
    },
    {
      id: "e3_L2",
      audioFile: "audio/e3_L2.mp3",
      title: "LISTENING · Part 2 · Questions 6–10 (5 × 0.1 = 0.5đ · Note Completion)",
      rule: "Listen to a message about a weekend photography workshop. Write ONE WORD or A NUMBER for each answer.",
      type: "gap",
      script:
        "Hi everyone! Thanks for your interest in our Weekend Street Photography Workshop.\n" +
        "We originally planned the workshop for the eighteenth of August, but because of the lantern festival, it will now be on Saturday the twenty-fifth of August.\n" +
        "Please arrive by eight forty-five. Our meeting place is outside the city gallery — not the main museum, which is under repair.\n" +
        "You should bring a camera, or even a smartphone with a full battery, and please also bring a notebook so you can write down lighting tips during the walk.\n" +
        "Last summer we took twenty students, which felt a little crowded. This year we are keeping the group smaller, with a maximum of sixteen students.\n" +
        "Your instructor will be Mr Wilson. That's spelt W - I - L - S - O - N. Email us soon before all the places go!",
      questions: [
        {
          id: "e3_l2_q1",
          unit: 10,
          trap: true,
          prompt: "6. PHOTOGRAPHY WORKSHOP — Date: ……… August (number only)",
          accepted: ["25", "25th"],
          displayAnswer: "25",
          explain: "Ban đầu dự kiến 18/8 nhưng dời sang thứ Bảy ngày 25/8 ('on Saturday the twenty-fifth of August').",
          ref: "Listening P2 · Dates & Correction"
        },
        {
          id: "e3_l2_q2",
          unit: 9,
          trap: true,
          prompt: "7. Meeting place: the city ………",
          accepted: ["gallery"],
          displayAnswer: "gallery",
          explain: "Không phải museum (đang sửa), điểm hẹn là 'the city gallery'.",
          ref: "Listening P2 · City places"
        },
        {
          id: "e3_l2_q3",
          unit: 11,
          trap: false,
          prompt: "8. Bring: a camera and a ………",
          accepted: ["notebook"],
          displayAnswer: "notebook",
          explain: "Nghe trực tiếp: 'please also bring a notebook'.",
          ref: "Listening P2 · Objects"
        },
        {
          id: "e3_l2_q4",
          unit: 7,
          trap: true,
          prompt: "9. Maximum number of students this year: ……… (number only)",
          accepted: ["16", "sixteen"],
          displayAnswer: "16",
          explain: "Năm ngoái 20 học viên; năm nay giảm còn tối đa 16 ('a maximum of sixteen students').",
          ref: "Listening P2 · Numbers & Distractors"
        },
        {
          id: "e3_l2_q5",
          unit: 10,
          trap: false,
          prompt: "10. Instructor's surname: Mr ………",
          accepted: ["wilson"],
          displayAnswer: "Wilson",
          explain: "Đánh vần từng chữ cái: W-I-L-S-O-N → Wilson.",
          ref: "Listening P2 · Spelling names"
        }
      ]
    },
    {
      id: "e3_L3",
      audioFile: "audio/e3_L3.mp3",
      title: "LISTENING · Part 3 · Questions 11–15 (5 × 0.1 = 0.5đ · True / False)",
      rule: "Listen to Hannah and Khanh talking about his summer part-time job. Are the sentences True or False?",
      type: "tf",
      script:
        "Hannah: Hi Khanh! I haven't seen you all summer. How's the part-time job at the beach café?\n" +
        "Khanh: Hey Hannah! It's been great, though honestly the first week was much harder than I expected. Remembering all the drink orders when the café got busy was really stressful!\n" +
        "Hannah: What hours do you work?\n" +
        "Khanh: I chose the morning shift, from six thirty to eleven thirty. It's early, I know, but that leaves my afternoons free for swimming and studying.\n" +
        "Hannah: That sounds smart. Do you get to speak much English there?\n" +
        "Khanh: Loads! Almost half our customers are tourists from Europe and Australia. Talking to them every day has made me much more confident than I was in class.\n" +
        "Hannah: Have you saved enough money to buy that new laptop yet?\n" +
        "Khanh: Almost! I've saved about eighty percent of the price, so I haven't bought it yet — probably after my next paycheque at the end of the month.\n" +
        "Hannah: Are you going to keep working there when the new semester starts?\n" +
        "Khanh: Only on Saturdays and Sundays. During the week I have to focus on my classes, and I'm also going to take a short coffee-making course in October.",
      questions: [
        {
          id: "e3_l3_q1",
          unit: 7,
          trap: true,
          prompt: "11. Khanh found his first week at the café easier than he expected.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — Tuần đầu khó hơn nhiều so với dự đoán ('much harder than I expected').",
          ref: "Listening P3 · Comparatives"
        },
        {
          id: "e3_l3_q2",
          unit: 7,
          trap: false,
          prompt: "12. Khanh works at the café in the mornings.",
          options: ["True", "False"],
          answer: 0,
          explain: "True — 'I chose the morning shift, from six thirty to eleven thirty'.",
          ref: "Listening P3 · Work schedule"
        },
        {
          id: "e3_l3_q3",
          unit: 10,
          trap: false,
          prompt: "13. Talking to foreign customers has improved Khanh's confidence in English.",
          options: ["True", "False"],
          answer: 0,
          explain: "True — 'Talking to them every day has made me much more confident than I was in class'.",
          ref: "Listening P3 · Present Perfect"
        },
        {
          id: "e3_l3_q4",
          unit: 10,
          trap: true,
          prompt: "14. Khanh has already bought his new laptop.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — Mới tiết kiệm được 80%, chưa mua ('I haven't bought it yet').",
          ref: "Listening P3 · Unit 10 (yet / already)"
        },
        {
          id: "e3_l3_q5",
          unit: 9,
          trap: true,
          prompt: "15. Khanh plans to work at the café every weekday next semester.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — Sang học kỳ mới Khanh chỉ làm thứ Bảy và Chủ nhật ('Only on Saturdays and Sundays'), ngày thường tập trung học.",
          ref: "Listening P3 · Plans & Weekdays vs Weekends"
        }
      ]
    }
  ],

  grammar: [
    {
      id: "e3_g_q1",
      unit: 7,
      trap: true,
      prompt: "16. We ______ at 6 a.m. to avoid the heavy traffic on the highway.",
      options: ["set off", "gave up", "took up"],
      answer: 0,
      explain: "'set off' = khởi hành chuyến đi (Unit 7 Travel). 'give up' = từ bỏ; 'take up' = bắt đầu sở thích.",
      ref: "Unit 7 · Travel phrasal verbs"
    },
    {
      id: "e3_g_q2",
      unit: 11,
      trap: true,
      prompt: "17. You look exhausted. You ______ stay up so late playing games before an exam.",
      options: ["don't have to", "shouldn't", "have to"],
      answer: 1,
      explain: "Đưa lời khuyên không nên làm gì → dùng 'shouldn't'.",
      ref: "Unit 11 · should / shouldn't"
    },
    {
      id: "e3_g_q3",
      unit: 12,
      trap: false,
      prompt: "18. The river is nearly 500 metres ______ at this point, so we have to cross by ferry.",
      options: ["width", "wide", "widely"],
      answer: 1,
      explain: "Số đo + đơn vị + TÍNH TỪ ('500 metres wide').",
      ref: "Unit 12 · Measurements (wide / high / deep / long)"
    },
    {
      id: "e3_g_q4",
      unit: 10,
      trap: true,
      prompt: "19. \"______ you ever ______ a motorbike along Hai Van Pass?\" \"Yes, I rode there last month.\"",
      options: ["Did / ride", "Have / rode", "Have / ridden"],
      answer: 2,
      explain: "Câu hỏi trải nghiệm có 'ever' dùng Present Perfect: 'Have + S + ever + V3'. V3 của 'ride' là 'ridden' (ride–rode–ridden)!",
      ref: "Unit 10 · Irregular V3 (ride–rode–ridden)"
    },
    {
      id: "e3_g_q5",
      unit: 9,
      trap: false,
      prompt: "20. After walking twenty kilometres in the hills, everybody felt really ______.",
      options: ["tired", "tiredly", "tiringly"],
      answer: 0,
      explain: "Động từ 'feel' + tính từ chỉ cảm giác của người ('felt tired').",
      ref: "Unit 9 · feel + Adjective"
    },
    {
      id: "e3_g_q6",
      unit: 10,
      trap: true,
      prompt: "21. My parents ______ that old motorbike since 2014, and it still works well.",
      options: ["have", "have had", "had"],
      answer: 1,
      explain: "Bẫy 'have had': có 'since 2014' nên phải chia Present Perfect của động từ 'have' → 'have had' (trợ động từ have + V3 had).",
      ref: "Unit 10 · Present Perfect of 'have'"
    },
    {
      id: "e3_g_q7",
      unit: 12,
      trap: true,
      prompt: "22. I don't think the museum ______ open on Sunday evening, so we ______ check the website first.",
      options: [
        "won't be / should",
        "will be / should",
        "will be / can't"
      ],
      answer: 1,
      explain: "Sau 'I don't think' dùng 'will be' (không phủ định 2 lần) + lời khuyên 'should check'.",
      ref: "Unit 12 · I don't think + will"
    },
    {
      id: "e3_g_q8",
      unit: 12,
      trap: false,
      prompt: "23. \"How ______ is Fansipan Mountain?\" \"It's 3,143 metres.\"",
      options: ["long", "far", "high"],
      answer: 2,
      explain: "Hỏi chiều cao của ngọn núi dùng 'How high is...?' (cao 3,143 mét).",
      ref: "Unit 12 · Measurements"
    },
    {
      id: "e3_g_q9",
      unit: 9,
      trap: false,
      prompt: "24. Look at my suitcase! I ______ to Nha Trang for five days tomorrow morning.",
      options: ["'m going to fly", "flew", "have flown"],
      answer: 0,
      explain: "Kế hoạch đã chuẩn bị sẵn (đã xếp vali cho sáng mai) → dùng 'be going to'.",
      ref: "Unit 9 · be going to"
    },
    {
      id: "e3_g_q10",
      unit: 12,
      trap: true,
      prompt: "25. She dreams of trekking in ______ Himalayas and seeing ______ Mount Everest.",
      options: ["– / the", "the / the", "the / –"],
      answer: 2,
      explain: "Dãy núi số nhiều DÙNG 'the' ('the Himalayas'); đỉnh núi đơn lẻ KHÔNG dùng 'the' ('Mount Everest').",
      ref: "Unit 12 · Definite article 'the' with mountains"
    },
    {
      id: "e3_g_q11",
      unit: 11,
      trap: true,
      prompt: "26. Which sentence is correct?",
      options: [
        "Can I lend your umbrella? I forgot mine at home.",
        "Can I borrow your umbrella? I forgot mine at home.",
        "Can you borrow me your umbrella? I forgot mine at home."
      ],
      answer: 1,
      explain: "'Can I borrow your umbrella?' = Tôi mượn ô của bạn được không? ('borrow' = mượn vào; 'lend' = cho mượn ra).",
      ref: "Unit 11 · borrow vs lend"
    },
    {
      id: "e3_g_q12",
      unit: 7,
      trap: true,
      prompt: "27. Travelling by train isn't ______ flying, but it is ______ than taking a bus.",
      options: [
        "as fast as / much more comfortable",
        "so faster as / much more comfortable",
        "as fast as / more comfortabler"
      ],
      answer: 0,
      explain: "So sánh bằng phủ định 'isn't as + adj + as' ('as fast as') + so sánh hơn tính từ dài 'much more comfortable than'.",
      ref: "Unit 7 · as ... as & Comparatives"
    }
  ],

  reading: [
    {
      id: "e3_R2",
      title: "READING · Part 2 · Questions 28–32 (5 × 0.2 = 1.0đ · Message & Price List)",
      rule: "Read Long's message and the adventure park price list. Complete Chi's notes. Write ONE WORD or A NUMBER for each answer.",
      type: "gap",
      passageTitle: "Long's message & Green Hills Adventure Park",
      paragraphs: [
        "Hi Chi,\nLet's spend Sunday morning at Green Hills Adventure Park! My cousin is coming with us too — she's fifteen. The park opens at 8.00, but I have to wait until her drawing class finishes at 9.15. The taxi from her art studio to the park takes fifteen minutes. Standard passes are cheaper, but you have to walk up a steep hill and my cousin hurt her ankle last month, so let's get the other pass with the cable car. We'll buy the half-day pass. Can you book three passes online? I'll pay you back on Sunday.\nLong",
        "GREEN HILLS ADVENTURE PARK · OPEN 8.00 a.m. – 6.00 p.m.\nStandard pass (walking trails only): half day (3 hours) 100,000 dong · full day 160,000 dong\nPremium pass (includes cable car): half day (3 hours) 200,000 dong · full day 320,000 dong\nUnder 16: half price · Park maps: free"
      ],
      questions: [
        {
          id: "e3_r2_q1",
          unit: 7,
          trap: true,
          prompt: "28. Type of pass: ………",
          accepted: ["premium", "premium pass"],
          displayAnswer: "Premium",
          explain: "Không mua Standard vì phải đi bộ leo dốc; chọn loại còn lại có cáp treo ('the other pass with the cable car') → 'Premium'.",
          ref: "Reading P2 · Choosing correct option"
        },
        {
          id: "e3_r2_q2",
          unit: 7,
          trap: true,
          prompt: "29. We arrive at the park at about: ……… a.m. (e.g. 9.45)",
          accepted: ["9.30", "9:30"],
          displayAnswer: "9.30",
          explain: "Lớp vẽ xong lúc 9.15 + 15 phút taxi = 9.30 a.m.",
          ref: "Reading P2 · Time calculation"
        },
        {
          id: "e3_r2_q3",
          unit: 7,
          trap: true,
          prompt: "30. We leave the park at: ……… p.m. (e.g. 9.45)",
          accepted: ["12.30", "12:30"],
          displayAnswer: "12.30",
          explain: "Vào công viên lúc 9.30 + vé half day (3 hours) = 12.30 p.m.",
          ref: "Reading P2 · Duration calculation"
        },
        {
          id: "e3_r2_q4",
          unit: 7,
          trap: true,
          prompt: "31. Total price for the three passes: ……… dong (numbers only, no dots or commas)",
          accepted: ["500000", "500,000", "500.000"],
          displayAnswer: "500000",
          explain: "Premium half-day = 200,000đ. 2 người lớn (Long & Chi) = 400,000đ + 1 em họ 15 tuổi (Under 16: half price = 100,000đ) → Tổng = 500000 dong!",
          ref: "Reading P2 · Total price + Under 16 discount"
        },
        {
          id: "e3_r2_q5",
          unit: 11,
          trap: false,
          prompt: "32. Something we don't have to pay for: park ………",
          accepted: ["maps", "park maps"],
          displayAnswer: "maps (hoặc park maps)",
          explain: "Cuối bảng giá ghi: 'Park maps: free'.",
          ref: "Reading P2 · Scanning for 'free'"
        }
      ]
    },
    {
      id: "e3_R3",
      title: "READING · Part 3 · Questions 33–38 (6 × 0.2 = 1.2đ · True / False)",
      rule: "Read the text (185 words). Are the sentences True or False?",
      type: "tf",
      passageTitle: "The Night Study Room of Can Tho",
      paragraphs: [
        "Three years ago, Vo Minh Tu was studying medicine in Can Tho. Every night on his way home from the library, he saw teenage market workers trying to do their school homework under dim street lamps because their rented rooms were too noisy and hot. \"I had a quiet desk at home,\" Tu says. \"I realised how lucky I was.\"",
        "The following week, Tu and three classmates rented a small empty room above a noodle shop. They put in two second-hand fans, six wooden tables and a box of textbooks. They opened it every evening from 7 p.m. to 10 p.m. for free. At first, only five teenagers came, because some thought it was a paid tutoring class.",
        "Since then, the idea has spread quickly. More than eighty university volunteers now help students with maths and English every night, and local residents have donated over 2,000 books and twenty new desk lamps. The group has even opened a second room near the bus station.",
        "Tu is starting his full-time hospital training next month. \"I won't have time to manage both rooms,\" he explains, \"so my younger brother Dat is going to take over.\""
      ],
      questions: [
        {
          id: "e3_r3_q1",
          unit: 10,
          trap: false,
          prompt: "33. Three years ago, Tu saw young workers studying outside at night.",
          options: ["True", "False"],
          answer: 0,
          explain: "True — 'he saw teenage market workers trying to do their school homework under dim street lamps'.",
          ref: "Reading P3 · Paragraph 1"
        },
        {
          id: "e3_r3_q2",
          unit: 11,
          trap: true,
          prompt: "34. Teenagers had to pay a small fee to use Tu's study room.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — Phòng học mở miễn phí ('opened it every evening ... for free'); vài bạn chỉ TƯỞNG là lớp học thêm thu phí thôi.",
          ref: "Reading P3 · Paragraph 2"
        },
        {
          id: "e3_r3_q3",
          unit: 10,
          trap: true,
          prompt: "35. Tu set up the first study room completely by himself.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — Tú làm cùng ba bạn cùng lớp ('Tu and three classmates rented a small empty room').",
          ref: "Reading P3 · Paragraph 2"
        },
        {
          id: "e3_r3_q4",
          unit: 10,
          trap: false,
          prompt: "36. Local people have given books and lamps to support the project.",
          options: ["True", "False"],
          answer: 0,
          explain: "True — 'local residents have donated over 2,000 books and twenty new desk lamps'.",
          ref: "Reading P3 · Paragraph 3"
        },
        {
          id: "e3_r3_q5",
          unit: 10,
          trap: false,
          prompt: "37. There is now more than one study room in Can Tho.",
          options: ["True", "False"],
          answer: 0,
          explain: "True — 'The group has even opened a second room near the bus station'.",
          ref: "Reading P3 · Paragraph 3"
        },
        {
          id: "e3_r3_q6",
          unit: 9,
          trap: true,
          prompt: "38. Tu is going to continue managing both rooms while working at the hospital.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — 'I won't have time to manage both rooms ... so my younger brother Dat is going to take over'.",
          ref: "Reading P3 · Paragraph 4"
        }
      ]
    },
    {
      id: "e3_R4",
      title: "READING · Part 4 · Questions 39–45 (7 × 0.2 = 1.4đ · Multiple Choice A, B, C)",
      rule: "Read the text (215 words). Choose the correct answer.",
      type: "mcq",
      passageTitle: "Cycling the Length of Vietnam",
      paragraphs: [
        "Last spring, Daniel Reed from Melbourne decided to travel from Hanoi to Ho Chi Minh City. A direct flight takes just two hours, and the Reunification Express train takes about thirty-five hours. Daniel chose neither: he bought a sturdy bicycle in Hanoi and cycled nearly 1,900 kilometres in thirty-four days.",
        "\"Friends asked if I was trying to save money,\" Daniel laughs. \"Actually, a domestic plane ticket is much cheaper than five weeks of hotels and meals! I simply wanted to see small coastal villages and mountain passes instead of airports.\"",
        "The ride wasn't always easy. Near Hue, heavy rain poured down for two straight days, and Daniel had to stay in a tiny guesthouse drying his shoes with a hairdryer. Crossing Hai Van Pass was exhausting, too — his legs ached for hours.",
        "Still, Daniel calls it the greatest adventure of his life. \"Every time I stopped to fix my chain, local people offered me iced tea and fruit without asking for a dong,\" he remembers. Next winter, Daniel is going to cycle around the Mekong Delta, though this time he plans to bring a lighter tent and a friend."
      ],
      questions: [
        {
          id: "e3_r4_q1",
          unit: 7,
          trap: false,
          prompt: "39. How long did Daniel's bicycle journey take?",
          options: [
            "two hours",
            "thirty-five hours",
            "just over a month"
          ],
          answer: 2,
          explain: "34 ngày ('thirty-four days') = hơn một tháng một chút ('just over a month'). 2 tiếng là máy bay, 35 tiếng là tàu hỏa.",
          ref: "Reading P4 · Paragraph 1"
        },
        {
          id: "e3_r4_q2",
          unit: 7,
          trap: true,
          prompt: "40. Why did Daniel decide to cycle instead of flying?",
          options: [
            "He wanted to spend less money than a plane ticket.",
            "He wanted to experience small villages and scenery along the way.",
            "He was afraid of taking domestic flights."
          ],
          answer: 1,
          explain: "Đoạn 2: vé máy bay rẻ hơn nhiều; lý do thật là 'wanted to see small coastal villages and mountain passes instead of airports'.",
          ref: "Reading P4 · Paragraph 2"
        },
        {
          id: "e3_r4_q3",
          unit: 7,
          trap: false,
          prompt: "41. What does Daniel say about the cost of his trip?",
          options: [
            "Cycling cost more than flying.",
            "Flying cost more than cycling.",
            "Both cost about the same."
          ],
          answer: 0,
          explain: "Đoạn 2: 'a domestic plane ticket is much cheaper than five weeks of hotels and meals!' → đạp xe tốn hơn bay.",
          ref: "Reading P4 · Paragraph 2"
        },
        {
          id: "e3_r4_q4",
          unit: 12,
          trap: false,
          prompt: "42. What happened to Daniel near Hue?",
          options: [
            "He lost his bicycle.",
            "Bad weather forced him to wait indoors for two days.",
            "He caught a train over Hai Van Pass."
          ],
          answer: 1,
          explain: "Đoạn 3: 'heavy rain poured down for two straight days, and Daniel had to stay in a tiny guesthouse'.",
          ref: "Reading P4 · Paragraph 3"
        },
        {
          id: "e3_r4_q5",
          unit: 10,
          trap: false,
          prompt: "43. What did Daniel enjoy most about meeting local people?",
          options: [
            "They repaired his bicycle for a small fee.",
            "They were kind and gave him drinks and fruit for free.",
            "They invited him to stay in their hotels."
          ],
          answer: 1,
          explain: "Đoạn 4: 'local people offered me iced tea and fruit without asking for a dong'.",
          ref: "Reading P4 · Paragraph 4"
        },
        {
          id: "e3_r4_q6",
          unit: 9,
          trap: false,
          prompt: "44. What is Daniel going to do differently on his next cycling trip?",
          options: [
            "travel alone in spring",
            "travel with someone else and pack lighter camping gear",
            "cycle from Ho Chi Minh City back to Hanoi"
          ],
          answer: 1,
          explain: "Đoạn 4: 'this time he plans to bring a lighter tent and a friend'.",
          ref: "Reading P4 · Paragraph 4"
        },
        {
          id: "e3_r4_q7",
          unit: 7,
          trap: false,
          prompt: "45. What is the writer's main purpose in this text?",
          options: [
            "to warn tourists not to cycle in bad weather",
            "to describe an unusual and memorable journey across Vietnam",
            "to compare ticket prices on Vietnamese trains and planes"
          ],
          answer: 1,
          explain: "Toàn bài mô tả một hành trình đạp xe xuyên Việt khác biệt và đáng nhớ của Daniel.",
          ref: "Reading P4 · Writer's main purpose"
        }
      ]
    }
  ],

  writingPart1: [
    {
      id: "e3_w1_q1",
      unit: 7,
      format: "transformation",
      kind: "Rewrite (bắt đầu bằng từ cho sẵn)",
      cue: "My sister's bag is heavier than mine.  →  My bag is ………\n(Rewrite the sentence so it means the same as the first one. Write the WHOLE sentence.)",
      accepted: [
        "my bag is lighter than my sister's",
        "my bag is lighter than my sister's bag",
        "my bag is lighter than hers",
        "my bag is not as heavy as my sister's",
        "my bag isn't as heavy as my sister's",
        "my bag is not as heavy as my sister's bag"
      ],
      displayAnswer: "My bag is lighter than my sister's. (hoặc My bag is lighter than my sister's bag.)",
      explain: "Đảo ngược so sánh hơn: 'heavier than' ↔ 'lighter than' (hoặc 'not as heavy as'). Chú ý sở hữu cách 'my sister's'.",
      ref: "Writing P1 · Unit 7 (Comparatives)"
    },
    {
      id: "e3_w1_q2",
      unit: 10,
      format: "transformation",
      kind: "Rewrite (bắt đầu bằng từ cho sẵn)",
      cue: "We moved to Da Nang in 2020.  →  We have ………\n(Rewrite the sentence so it means the same as the first one. Write the WHOLE sentence.)",
      accepted: [
        "we have lived in da nang since 2020",
        "we've lived in da nang since 2020",
        "we have been in da nang since 2020"
      ],
      displayAnswer: "We have lived in Da Nang since 2020.",
      explain: "'moved to X in [năm]' đổi sang Present Perfect: 'have lived in X since [năm]'.",
      ref: "Writing P1 · Unit 10 (Present Perfect + since)"
    },
    {
      id: "e3_w1_q3",
      unit: 11,
      format: "building",
      kind: "Sentence Building (giữ nguyên trật tự từ)",
      cue: "she / not have to / work / on Sunday / so / she / can / relax / at home\n(Write ONE complete sentence. Do not change the order of the words.)",
      accepted: [
        "she doesn't have to work on sunday, so she can relax at home",
        "she does not have to work on sunday, so she can relax at home",
        "she doesn't have to work on sunday so she can relax at home",
        "she does not have to work on sunday so she can relax at home"
      ],
      displayAnswer: "She doesn't have to work on Sunday, so she can relax at home.",
      explain: "Chú ý bẫy ngôi thứ 3 số ít: 'she' đi với 'doesn't have to' (KHÔNG phải 'don't have to'!).",
      ref: "Writing P1 · Unit 11 (doesn't have to)"
    },
    {
      id: "e3_w1_q4",
      unit: 10,
      format: "reordering",
      kind: "Word Reordering (sắp xếp câu hỏi)",
      cue: "ever / have / climbed / a / you / mountain / high\n(Put the words in the correct order to make a question.)",
      accepted: [
        "have you ever climbed a high mountain",
        "have you ever climbed a high mountain?"
      ],
      displayAnswer: "Have you ever climbed a high mountain?",
      explain: "Câu hỏi Present Perfect: Have + S (you) + ever + V3 (climbed) + O (a high mountain)?",
      ref: "Writing P1 · Unit 10 (Have you ever + V3)"
    },
    {
      id: "e3_w1_q5",
      unit: 7,
      format: "transformation",
      kind: "Rewrite (dùng từ trong ngoặc)",
      cue: "No restaurant in this city is better than this one.  (BEST)\n(Rewrite the sentence using the word in brackets. Keep the same meaning.)",
      accepted: [
        "this is the best restaurant in this city",
        "this restaurant is the best in this city",
        "this one is the best restaurant in this city",
        "this is the best restaurant in the city"
      ],
      displayAnswer: "This is the best restaurant in this city.",
      explain: "'No X ... better than Y' → 'Y is the best X in...' (nhớ dùng 'the best').",
      ref: "Writing P1 · Unit 7 (Superlatives)"
    }
  ],

  writingPart2: {
    id: "e3_w2_habit",
    title: "Q51 · Email kể về kỹ năng / thói quen mới (chuẩn đề cô)",
    instruction:
      "You started a new healthy habit or skill (for example cooking, swimming or jogging) three months ago. Write an email to your friend Jamie of at least 50 words.\n" +
      "In your email:\n" +
      "– say what habit or skill you started and one result you have achieved\n" +
      "– say one thing beginners should or don't have to do\n" +
      "– compare your life now with three months ago\n" +
      "– say what goal you are going to try next month\n\n" +
      "Start with Hi / Hello / Dear Jamie, and finish with Best wishes / See you soon / Love … Write full sentences with full stops.",
    rubric: [
      { id: "len", label: "Đạt tối thiểu 50 từ (khuyên viết 65–85 từ)", check: (t, wc) => wc >= 50 },
      { id: "frame", label: "Đủ khung Email: Mở đầu (Hi/Hello/Dear) & Kết (Best wishes/See you soon/Love)", check: (t) => /\b(hi|hello|dear)\b/i.test(t) && /\b(best wishes|see you soon|love|best|regards)\b/i.test(t) },
      { id: "perf", label: "Ý 1: Dùng Present Perfect nêu kết quả đã đạt (have lost / run / cooked / learned / felt)", check: (t) => /\b(have|'ve)\s+(lost|run|cooked|learned|learnt|felt|improved|swum|completed|made|saved)\b/i.test(t) },
      { id: "modal", label: "Ý 2: Dùng lời khuyên / quy định (should / shouldn't / don't have to / have to)", check: (t) => /\b(should|shouldn't|don't have to|do not have to|have to)\b/i.test(t) },
      { id: "comp_plan", label: "Ý 3 & 4: Có so sánh hơn VÀ kế hoạch tháng tới (going to)", check: (t) => /\b(healthier|stronger|happier|better|more energetic|less stressed|fitter|easier|than)\b/i.test(t) && /\bgoing to\b/i.test(t) }
    ],
    sample:
      "Hello Jamie,\n\nThree months ago, I started jogging by the beach every morning before class. Since then, I have run more than 100 kilometres and I have lost three kilos! Beginners don't have to buy expensive running shoes, but they should stretch for five minutes before starting. I feel much healthier and more energetic now than I did three months ago. Next month, I am going to join a 5-kilometre charity run in Da Nang.\n\nLove,\nTriet",
    sampleNotes:
      "78 từ · Khớp đủ 4 gạch đầu dòng: Past Simple + Present Perfect ('started ... have run / have lost'), 'don't have to / should', so sánh hơn ('much healthier and more energetic ... than'), và mục tiêu 'am going to join'.",
    template: [
      "Mở đầu: Hello Jamie,",
      "Ý 1 (Past Simple + Present Perfect): Three months ago, I started [kỹ năng/thói quen]. Since then, I have [kết quả đạt được].",
      "Ý 2 (Modals): Beginners don't have to [không cần], but they should [nên làm].",
      "Ý 3 (So sánh): I feel much [healthier / happier / less stressed] now than I did before.",
      "Ý 4 (Going to) + Kết: Next month, I am going to [mục tiêu mới]. Love, [Tên]."
    ],
    keyVocab: ["Three months ago, I started", "Since then, I have", "don't have to / should", "much healthier ... than", "am going to"]
  }
};
