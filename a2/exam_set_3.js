/* ==========================================================================
   UDN Tiếng Anh A2.2 — ĐỀ SỐ 3 (Chuẩn Ma Trận 65 phút · 10 điểm)
   Chủ điểm trọng tâm: Giải trí, Học tập, Công nghệ & Thiên nhiên
   Nghe P3: True/False · Viết P1: Viết lại câu không đổi nghĩa (Sentence Transformation)
   ========================================================================== */

window.A2_EXAM_3 = {
  id: "exam3",
  shortLabel: "Đề 3 · Transformation",
  title: "Đề Thi Thử Số 3 — Giải Trí, Học Tập & Thiên Nhiên (Nghe T/F · Viết lại câu)",
  subtitle: "Nghe P3: True/False · Viết P1: Viết lại câu không đổi nghĩa dùng từ cho sẵn trong ngoặc (Sentence Transformation)",
  listening: [
    {
      id: "e3_L1",
      title: "Phần 1: 5 thông báo / hội thoại riêng biệt (5 câu × 0.1 = 0.5đ · Trắc nghiệm A, B, C)",
      rule: "NGHE HAI LẦN. Tập trung vào thông tin giờ giấc, thời tiết, lời nhắn điện thoại và gợi ý.",
      type: "mcq",
      script:
        "Number 1. Caller: Hi, I left my blue notebook in Room 204 after the physics lecture. Can you give a message to Mr. An? Receptionist: Sure, what's your phone number? Caller: It's 0905-412-789. Oh wait, that's my old number! My new number is 0905-412-879. " +
        "Number 2. Friend A: Shall we visit the Art Museum on Saturday morning? Friend B: Let's check the weather forecast first. It says heavy rain all morning, so how about watching a science-fiction film at the indoor cinema instead? Friend A: That's a great idea! " +
        "Number 3. Teacher: Attention students. Next week's guitar class won't be on Wednesday evening at seven because of a school concert. We are moving it to Thursday evening at half past six in Music Room 3. " +
        "Number 4. Weather presenter: Today in Central Vietnam, temperatures will stay warm at 28 degrees Celsius during the afternoon, though a light sea wind will arrive after 5 p.m. Tomorrow morning will be sunny and dry. " +
        "Number 5. Tourist: Excuse me, how much do I pay to get into the Modern Sculpture Gallery? Clerk: Tickets are 60,000 dong for adults, or 40,000 dong for students. Do you want to pay in cash? Tourist: No, I'll pay by credit card, please.",
      questions: [
        {
          id: "e3_l1_q1",
          unit: 10,
          trap: true,
          prompt: "1. What is the caller's NEW phone number?",
          options: ["0905-412-789", "0905-412-879", "0905-204-879"],
          answer: 1,
          explain: "Bẫy tự sửa số: 'Oh wait, that's my old number! My new number is 0905-412-879'.",
          ref: "Unit 10 · Telephone messages (tr. 124–125)"
        },
        {
          id: "e3_l1_q2",
          unit: 9,
          trap: true,
          prompt: "2. What do the two friends decide to do on Saturday morning?",
          options: [
            "Visit the Art Museum",
            "Watch a sci-fi film at the cinema",
            "Stay at home all day"
          ],
          answer: 1,
          explain: "Do dự báo mưa to cả sáng nên họ chốt 'watching a science-fiction film at the indoor cinema instead'.",
          ref: "Unit 9 & 11 · Suggestions & films (tr. 106, 136)"
        },
        {
          id: "e3_l1_q3",
          unit: 9,
          trap: true,
          prompt: "3. When will next week's guitar class take place?",
          options: [
            "Wednesday at 7:00 p.m.",
            "Thursday at 6:30 p.m.",
            "Thursday at 7:00 p.m."
          ],
          answer: 1,
          explain: "Lớp Guitar chuyển từ tối thứ Tư 7:00 sang 'Thursday evening at half past six (6:30 p.m.)'.",
          ref: "Unit 9 · Schedules & times"
        },
        {
          id: "e3_l1_q4",
          unit: 12,
          trap: false,
          prompt: "4. What will the temperature be this afternoon in Central Vietnam?",
          options: ["25 degrees Celsius", "28 degrees Celsius", "35 degrees Celsius"],
          answer: 1,
          explain: "'temperatures will stay warm at 28 degrees Celsius during the afternoon'.",
          ref: "Unit 12 · Weather & temperatures (tr. 142)"
        },
        {
          id: "e3_l1_q5",
          unit: 7,
          trap: false,
          prompt: "5. How does the tourist choose to pay for the gallery ticket?",
          options: ["In cash", "By credit card", "With a bank transfer"],
          answer: 1,
          explain: "Cuối hội thoại: 'No, I'll pay by credit card, please'.",
          ref: "Unit 7 · pay in cash / by credit card (tr. 88)"
        }
      ]
    },
    {
      id: "e3_L2",
      title: "Phần 2: Điền 5 chỗ trống vào biểu bảng (5 câu × 0.1 = 0.5đ · Gap-Fill)",
      rule: "NGHE HAI LẦN. Điền KHÔNG QUÁ 3 TỪ và/hoặc 1 CON SỐ để hoàn thành lịch chiếu phim cuối tuần.",
      type: "gap",
      script:
        "Announcer: Welcome to the City Film & Music Weekend! " +
        "This event runs on Saturday, October 25th at the Riverfront Cultural Centre. " +
        "At 4:00 p.m., we are showing an award-winning wildlife documentary about whales in the Pacific Ocean. " +
        "Then at 7:00 p.m., enjoy live acoustic music in the garden, where local food stalls will sell fresh fruit juice and vegetable noodles. " +
        "Normal tickets cost 90,000 dong, but university students pay only 50,000 dong. " +
        "To save your seat, please register online at least three days before the weekend.",
      questions: [
        {
          id: "e3_l2_q1",
          unit: 9,
          trap: false,
          prompt: "6. Event date: Saturday, ________________",
          accepted: ["october 25", "october 25th", "25 october", "25th october"],
          displayAnswer: "October 25th (hoặc October 25)",
          explain: "Nghe trực tiếp: 'on Saturday, October 25th'.",
          ref: "Unit 9 · Event announcement"
        },
        {
          id: "e3_l2_q2",
          unit: 9,
          trap: false,
          prompt: "7. Type of film at 4:00 p.m.: a ________________",
          accepted: ["wildlife documentary", "documentary"],
          displayAnswer: "wildlife documentary",
          explain: "'showing an award-winning wildlife documentary about whales'.",
          ref: "Unit 9 · Film & TV genres (tr. 106, 108)"
        },
        {
          id: "e3_l2_q3",
          unit: 12,
          trap: false,
          prompt: "8. Ocean featured in the film: the ________________",
          accepted: ["pacific ocean", "pacific"],
          displayAnswer: "Pacific Ocean",
          explain: "'about whales in the Pacific Ocean'.",
          ref: "Unit 12 · Oceans (tr. 145)"
        },
        {
          id: "e3_l2_q4",
          unit: 7,
          trap: true,
          prompt: "9. Student ticket price: ________________",
          accepted: ["50,000 dong", "50000 dong", "50,000 vnd", "50000", "50,000"],
          displayAnswer: "50,000 dong",
          explain: "Bẫy giá vé thường (90,000 dong) vs sinh viên ('university students pay only 50,000 dong').",
          ref: "Unit 7 · Money & prices"
        },
        {
          id: "e3_l2_q5",
          unit: 11,
          trap: false,
          prompt: "10. Register online at least ________________ early",
          accepted: ["three days", "3 days"],
          displayAnswer: "three days (hoặc 3 days)",
          explain: "'register online at least three days before the weekend'.",
          ref: "Unit 11 · Booking rules"
        }
      ]
    },
    {
      id: "e3_L3",
      title: "Phần 3: Hội thoại về thói quen công nghệ & bảo vệ Trái Đất (5 câu × 0.1 = 0.5đ · True / False)",
      rule: "NGHE HAI LẦN. Chọn True (Đúng) hoặc False (Sai). Để ý bẫy 'used to / give up' và 'don't think ... will'.",
      type: "tf",
      script:
        "Tuan: Hey Linh, you look really fresh today! Have you changed your evening routine? " +
        "Linh: Yes! Two months ago, I used to scroll on my smartphone until 1:00 a.m., so I always felt tired at school. Last month, I decided to give up using my phone after 10 p.m. " +
        "Tuan: Was it hard at first? " +
        "Linh: Very hard! For the first week, I missed chatting online. Now, however, I read a science book or listen to relaxing music before sleep, and my grades in physics and chemistry have gone up! " +
        "Tuan: That's awesome! By the way, are you going to the beach clean-up next Sunday? " +
        "Linh: Definitely! Our class team has already collected 40 reusable bags. I don't think plastic pollution will disappear overnight, but every small action helps.",
      questions: [
        {
          id: "e3_l3_q1",
          unit: 10,
          trap: false,
          prompt: "11. Two months ago, Linh often stayed awake using her smartphone until 1:00 a.m.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. Linh kể: 'Two months ago, I used to scroll on my smartphone until 1:00 a.m.'.",
          ref: "Unit 10 · Habits"
        },
        {
          id: "e3_l3_q2",
          unit: 10,
          trap: true,
          prompt: "12. Linh still spends time chatting online after 10 p.m. every night.",
          options: ["True", "False"],
          answer: 1,
          explain: "False. Cô đã bỏ thói quen đó: 'decided to give up using my phone after 10 p.m.' và hiện đọc sách hoặc nghe nhạc.",
          ref: "Unit 10 · give up (tr. 122)"
        },
        {
          id: "e3_l3_q3",
          unit: 10,
          trap: false,
          prompt: "13. Linh's school results in physics and chemistry have improved.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. Paraphrase 'gone up' = improved ('my grades in physics and chemistry have gone up').",
          ref: "Unit 10 · School subjects & phrasal verb go up (tr. 117, 122)"
        },
        {
          id: "e3_l3_q4",
          unit: 12,
          trap: false,
          prompt: "14. Linh plans to join a beach clean-up next Sunday.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. Khi được hỏi về beach clean-up Chủ nhật tới, Linh đáp 'Definitely!'.",
          ref: "Unit 9 & 12 · Plans & environment"
        },
        {
          id: "e3_l3_q5",
          unit: 12,
          trap: true,
          prompt: "15. Linh thinks plastic pollution will disappear completely overnight.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — bẫy 'I don't think ... will': 'I don't think plastic pollution will disappear overnight'.",
          ref: "Unit 12 · I don't think ... will (tr. 142)"
        }
      ]
    }
  ],

  grammar: [
    {
      id: "e3_g1",
      unit: 7,
      trap: true,
      prompt: "16. That five-star hotel is ______ than the guesthouse, so let's ______ cash if there's a discount.",
      options: ["more expensive / pay by", "more expensive / pay in", "expensiver / pay with"],
      answer: 1,
      explain: "'expensive' (tính từ dài) → 'more expensive'; tiền mặt luôn đi với 'pay in cash' (còn thẻ dùng 'pay by credit card').",
      ref: "Unit 7 · Comparatives & pay in cash (tr. 82, 88)"
    },
    {
      id: "e3_g2",
      unit: 8,
      trap: false,
      prompt: "17. Online short courses ______ more and more popular with busy university students nowadays.",
      options: ["become", "are becoming", "became"],
      answer: 1,
      explain: "Unit 8: Tình huống đang biến đổi dần ('more and more popular... nowadays') dùng Present Continuous ('are becoming').",
      ref: "Unit 8 · Present Continuous for changing situations (tr. 94, 172)"
    },
    {
      id: "e3_g3",
      unit: 8,
      trap: true,
      prompt: "18. My brother ______ waking up early on weekends, so he usually sleeps until 9 a.m.",
      options: ["is hating", "hates", "hate"],
      answer: 1,
      explain: "Bẫy State verb: 'hate' là động từ trạng thái (state verb) → KHÔNG chia tiếp diễn, ngôi thứ 3 số ít chia 'hates'.",
      ref: "Unit 8 · State verbs (tr. 95, 172)"
    },
    {
      id: "e3_g4",
      unit: 9,
      trap: true,
      prompt: "19. Did you leave the milk outside the fridge? It ______ terrible!",
      options: ["smells", "smells terribly", "is smelling terribly"],
      answer: 0,
      explain: "Động từ giác quan 'smell' + TÍNH TỪ ('smells terrible'), không dùng trạng từ 'terribly'.",
      ref: "Unit 9 · Sense verbs + Adj (tr. 113)"
    },
    {
      id: "e3_g5",
      unit: 9,
      trap: true,
      prompt: "20. I saved money for six months ______ a better camera for my nature photography class.",
      options: ["for buying", "to buy", "for buy"],
      answer: 1,
      explain: "Chỉ mục đích hành động dùng Infinitive of purpose 'to + V-bare' ('to buy'), không dùng 'for + V-ing'.",
      ref: "Unit 9 · Infinitive of purpose (tr. 108, 175)"
    },
    {
      id: "e3_g6",
      unit: 10,
      trap: true,
      prompt: "21. A: 'Have you ever ______ to Ha Long Bay?' — B: 'Yes, my family ______ there two years ago.'",
      options: ["gone / has gone", "been / went", "been / has been"],
      answer: 1,
      explain: "Kinh nghiệm sống ('đã từng đến và đã về') dùng 'been'; mốc thời gian rõ ở quá khứ ('two years ago') dùng Past Simple ('went').",
      ref: "Unit 10 · been vs went (tr. 118–121, 176)"
    },
    {
      id: "e3_g7",
      unit: 10,
      trap: false,
      prompt: "22. Nam studied really hard for the final exam, so he didn't ______ — he passed with an A!",
      options: ["fail", "pass", "forget"],
      answer: 0,
      explain: "Cặp trái nghĩa Unit 10: 'didn't fail — he passed'.",
      ref: "Unit 10 · pass vs fail (tr. 118–119)"
    },
    {
      id: "e3_g8",
      unit: 11,
      trap: true,
      prompt: "23. I knocked on the door twice, but ______ answered because the room was empty.",
      options: ["anybody", "nobody", "somebody"],
      answer: 1,
      explain: "Động từ 'answered' đang ở dạng KHẲNG ĐỊNH và nghĩa cả câu là không có ai ('the room was empty') → dùng 'nobody'.",
      ref: "Unit 11 · Indefinite pronouns (tr. 134, 179)"
    },
    {
      id: "e3_g9",
      unit: 11,
      trap: false,
      prompt: "24. You ______ drink tap water in some remote mountain villages; buy bottled water instead.",
      options: ["shouldn't", "don't have to", "haven't"],
      answer: 0,
      explain: "Đưa lời khuyên không nên làm gì (Unit 11) dùng 'shouldn't + V-bare'.",
      ref: "Unit 11 · Tourist advice should/shouldn't (tr. 132)"
    },
    {
      id: "e3_g10",
      unit: 12,
      trap: true,
      prompt: "25. What is the exact ______ of Son Doong Cave, and how much does a rescue backpack ______?",
      options: ["deep / weight", "depth / weigh", "depth / weight"],
      answer: 1,
      explain: "Bẫy Word forms Unit 12: Sau 'the exact' cần DANH TỪ ('depth' — từ tính từ 'deep'); sau 'does ...' cần ĐỘNG TỪ nguyên mẫu ('weigh').",
      ref: "Unit 12 · Word forms (tr. 142, 152)"
    },
    {
      id: "e3_g11",
      unit: 12,
      trap: true,
      prompt: "26. Next summer, our geography club hopes to visit ______ Alps in ______ France, and then fly to ______ United Kingdom.",
      options: ["the / - / the", "- / - / the", "the / the / -"],
      answer: 0,
      explain: "Dãy núi số nhiều dùng 'the' ('the Alps'); quốc gia đơn không dùng 'the' ('France'); nước có từ 'Kingdom' dùng 'the' ('the United Kingdom').",
      ref: "Unit 12 · Articles with geographical names (tr. 145, 180)"
    },
    {
      id: "e3_g12",
      unit: 12,
      trap: false,
      prompt: "27. ______ does it take to travel from Da Nang to Hue by train? — About two and a half hours.",
      options: ["How far", "How long", "How much"],
      answer: 1,
      explain: "Hỏi khoảng thời gian di chuyển ('About two and a half hours') dùng 'How long'; hỏi khoảng cách (km) mới dùng 'How far'.",
      ref: "Unit 12 · How questions (tr. 146)"
    }
  ],

  reading: [
    {
      id: "e3_R2",
      title: "Phần 2 (Đọc hiểu): Điền biểu mẫu dạng ghi chú (5 câu × 0.2 = 1.0đ · Gap-Fill)",
      rule: "Đọc thông báo câu lạc bộ nhiếp ảnh & đạp xe dưới đây và điền KHÔNG QUÁ 3 TỪ và/hoặc 1 CON SỐ vào 5 chỗ trống.",
      type: "gap",
      passageTitle: "DA NANG EVENING PHOTOGRAPHY & CYCLING CLUB",
      paragraphs: [
        "Want to improve your camera skills and stay healthy? Our club meets every Sunday morning at 5:45 a.m. in front of the Cham Museum. Note that during rainy November, we move the meeting indoors to the Student Union Hall at 8:00 a.m.",
        "This month's topic is 'Natural Colours of the City'. Every member receives a small photography guidebook, so you don't have to buy any textbooks. However, you must bring your own bicycle and a helmet for safety.",
        "Membership is completely free for first-year students, and 100,000 VND per semester for senior students. The best ten photos will appear in the December university exhibition. Contact our club leader Hoa at photo dot club at udn dot vn."
      ],
      questions: [
        {
          id: "e3_r2_q1",
          unit: 10,
          trap: false,
          prompt: "28. Regular meeting day: every ________________",
          accepted: ["sunday morning", "sunday"],
          displayAnswer: "Sunday morning (hoặc Sunday)",
          explain: "Đoạn 1: 'Our club meets every Sunday morning'.",
          ref: "Đọc Phần 2 · Thông báo CLB"
        },
        {
          id: "e3_r2_q2",
          unit: 11,
          trap: true,
          prompt: "29. Normal meeting place: in front of the ________________",
          accepted: ["cham museum", "museum"],
          displayAnswer: "Cham Museum",
          explain: "Bẫy nơi gặp ngày mưa (Student Union Hall) vs nơi gặp thường lệ ('in front of the Cham Museum').",
          ref: "Đọc Phần 2 · Location"
        },
        {
          id: "e3_r2_q3",
          unit: 8,
          trap: false,
          prompt: "30. Two safety/travel items members must bring: a bicycle and a ________________",
          accepted: ["helmet", "a helmet"],
          displayAnswer: "helmet",
          explain: "Đoạn 2: 'you must bring your own bicycle and a helmet for safety'.",
          ref: "Unit 11 · Rules (must / have to)"
        },
        {
          id: "e3_r2_q4",
          unit: 7,
          trap: true,
          prompt: "31. Membership fee for senior students: ________________ per semester",
          accepted: ["100,000 vnd", "100000 vnd", "100,000", "100000"],
          displayAnswer: "100,000 VND",
          explain: "Bẫy miễn phí cho năm nhất (first-year) vs năm trên ('100,000 VND per semester for senior students').",
          ref: "Unit 7 · Money"
        },
        {
          id: "e3_r2_q5",
          unit: 9,
          trap: false,
          prompt: "32. Month of the university photo exhibition: ________________",
          accepted: ["december", "in december"],
          displayAnswer: "December",
          explain: "Đoạn 3: 'The best ten photos will appear in the December university exhibition'.",
          ref: "Unit 9 · Exhibitions"
        }
      ]
    },
    {
      id: "e3_R3",
      title: "Phần 3 (Đọc hiểu): Đọc đoạn văn 150–200 từ (6 câu × 0.2 = 1.2đ · True / False)",
      rule: "Đọc bài viết về rạp chiếu phim ngoài trời (~175 từ) và chọn True (Đúng) hoặc False (Sai).",
      type: "tf",
      passageTitle: "OUTDOOR CINEMA NIGHTS UNDER THE CITY SKY",
      paragraphs: [
        "Every Friday night from June to August, Bien Dong Park turns into a lively outdoor cinema. Hundreds of students, families and tourists bring folding chairs and sit on the soft grass to see classic films on a giant ten-metre screen. Best of all, there is no entrance ticket — watching a movie here costs nothing!",
        "The programme usually offers a mix of entertaining genres, from funny animated films for children to exciting adventure documentaries. Before the main movie begins at 7:30 p.m., local bands play cheerful guitar music, and the evening air smells wonderful thanks to nearby stalls selling roasted corn and hot green tea.",
        "However, organizers have set two simple rules to protect the park. Visitors have to take all their rubbish home after the show, and nobody can bring glass bottles onto the grass. If heavy rain starts, the team immediately posts a message on social media to move the screening to Sunday evening instead."
      ],
      questions: [
        {
          id: "e3_r3_q1",
          unit: 9,
          trap: true,
          prompt: "33. Bien Dong Park hosts outdoor film screenings all year round.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — bẫy 'all year round': Rạp ngoài trời chỉ mở 'from June to August' (mùa hè), không phải quanh năm.",
          ref: "Unit 9 · Entertainment events"
        },
        {
          id: "e3_r3_q2",
          unit: 11,
          trap: false,
          prompt: "34. Visitors do not have to buy a ticket to watch films in the park.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. 'there is no entrance ticket — watching a movie here costs nothing!' (= don't have to buy a ticket).",
          ref: "Unit 11 · don't have to paraphrase"
        },
        {
          id: "e3_r3_q3",
          unit: 9,
          trap: true,
          prompt: "35. The main film starts as soon as local bands begin playing music at 7:30 p.m.",
          options: ["True", "False"],
          answer: 1,
          explain: "False — bẫy trình tự thời gian 'Before': Các ban nhạc chơi TRƯỚC 7:30 p.m. ('Before the main movie begins at 7:30 p.m., local bands play...').",
          ref: "Đọc Phần 3 · Time order"
        },
        {
          id: "e3_r3_q4",
          unit: 9,
          trap: false,
          prompt: "36. Food and drink stalls near the screen make the park smell pleasant.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. 'the evening air smells wonderful thanks to nearby stalls selling roasted corn and hot green tea'.",
          ref: "Unit 9 · Sense verbs (smells wonderful)"
        },
        {
          id: "e3_r3_q5",
          unit: 11,
          trap: false,
          prompt: "37. Bringing glass bottles onto the park grass is forbidden.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. 'nobody can bring glass bottles onto the grass' (= forbidden).",
          ref: "Unit 11 · Prohibition (can't / nobody can)"
        },
        {
          id: "e3_r3_q6",
          unit: 12,
          trap: false,
          prompt: "38. If it rains heavily on Friday, the organizers try to reschedule the film for Sunday evening.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. Câu cuối: 'If heavy rain starts, the team immediately posts a message on social media to move the screening to Sunday evening instead'.",
          ref: "Đọc Phần 3 · Weather backup plan"
        }
      ]
    },
    {
      id: "e3_R4",
      title: "Phần 4 (Đọc hiểu): Đọc đoạn văn 150–200 từ (7 câu × 0.2 = 1.4đ · Trắc nghiệm A, B, C)",
      rule: "Đọc bài viết về du lịch xanh (~175 từ) và chọn đáp án đúng nhất A, B hoặc C cho 7 câu hỏi.",
      type: "mcq",
      passageTitle: "HOW SMART TOURISTS PROTECT FRAGILE ISLANDS",
      paragraphs: [
        "Every year, millions of travellers take boats to small tropical islands in Southeast Asia to swim over colourful coral reefs. Tourism creates welcome jobs for local families, yet overcrowded beaches and plastic waste have damaged many fragile marine ecosystems over the last twenty years.",
        "Fortunately, simple choices by tourists can make a huge difference. First, visitors shouldn't touch living coral or feed wild fish, because human sunscreen and snacks harm underwater life. Second, travellers should carry a reusable water bottle instead of buying five small plastic bottles a day.",
        "Some islands have introduced strict new rules. On Koh Phi Phi and the Cham Islands, boats can't drop anchors directly onto coral beds, and tourist numbers are limited during peak months. Marine biologists say that when visitors respect these rules, damaged coral reefs recover much faster than people expected. Smart tourism allows everyone to enjoy nature while keeping the oceans healthy for future generations."
      ],
      questions: [
        {
          id: "e3_r4_q1",
          unit: 11,
          trap: false,
          prompt: "39. According to paragraph 1, what is one positive result of island tourism?",
          options: [
            "It reduces ocean plastic waste.",
            "It provides jobs for local families.",
            "It stops boats from reaching coral reefs."
          ],
          answer: 1,
          explain: "Đoạn 1: 'Tourism creates welcome jobs for local families'.",
          ref: "Unit 11 · Tourism benefits"
        },
        {
          id: "e3_r4_q2",
          unit: 12,
          trap: false,
          prompt: "40. What two problems have harmed tropical marine ecosystems over the past 20 years?",
          options: [
            "Cold winters and heavy snow",
            "Overcrowded beaches and plastic waste",
            "Too few boats and empty hotels"
          ],
          answer: 1,
          explain: "Đoạn 1: 'overcrowded beaches and plastic waste have damaged many fragile marine ecosystems'.",
          ref: "Unit 12 · Environment"
        },
        {
          id: "e3_r4_q3",
          unit: 11,
          trap: true,
          prompt: "41. Why shouldn't visitors touch coral reefs or feed wild fish?",
          options: [
            "Because fish will bite every tourist",
            "Because human sunscreen and snacks harm marine life",
            "Because coral is too deep to reach"
          ],
          answer: 1,
          explain: "Đoạn 2: 'because human sunscreen and snacks harm underwater life'.",
          ref: "Unit 11 · shouldn't advice"
        },
        {
          id: "e3_r4_q4",
          unit: 11,
          trap: false,
          prompt: "42. What does the article advise tourists to carry to reduce plastic waste?",
          options: [
            "Five small plastic bottles",
            "A reusable water bottle",
            "A handmade wooden box"
          ],
          answer: 1,
          explain: "Đoạn 2: 'travellers should carry a reusable water bottle instead of buying five small plastic bottles a day'.",
          ref: "Unit 11 & 12 · Eco-travel"
        },
        {
          id: "e3_r4_q5",
          unit: 11,
          trap: true,
          prompt: "43. Which rule applies to boats on the Cham Islands?",
          options: [
            "Boats don't have to stop for tourists.",
            "Boats must not drop anchors directly onto coral beds.",
            "Boats can enter only once a year."
          ],
          answer: 1,
          explain: "Paraphrase 'can't drop anchors' = 'must not drop anchors' (bị cấm thả neo trực tiếp lên san hô).",
          ref: "Unit 11 · Rules (can't)"
        },
        {
          id: "e3_r4_q6",
          unit: 7,
          trap: false,
          prompt: "44. What have marine biologists noticed when tourists follow the rules?",
          options: [
            "Damaged coral reefs recover faster than expected.",
            "Coral reefs completely disappear within two years.",
            "Tourist numbers drop to zero."
          ],
          answer: 0,
          explain: "Đoạn 3: 'when visitors respect these rules, damaged coral reefs recover much faster than people expected'.",
          ref: "Unit 7 · Comparative faster than"
        },
        {
          id: "e3_r4_q7",
          unit: 12,
          trap: true,
          prompt: "45. What is the BEST title/summary of the article?",
          options: [
            "Why all tropical islands must close to visitors forever",
            "Responsible tourism habits and rules help protect fragile ocean reefs",
            "Why plastic bottles are useful for island boats"
          ],
          answer: 1,
          explain: "Thông điệp toàn bài: Du lịch thông minh và quy định bảo vệ giúp tận hưởng thiên nhiên mà vẫn giữ đại dương khỏe mạnh → B.",
          ref: "Đọc Phần 4 · Main idea"
        }
      ]
    }
  ],

  writingPart1Title: "Phần 1 (Viết câu — Dạng 3: Sentence Transformation · 5 câu × 0.2 = 1.0đ)",
  writingPart1Rule: "Viết lại 5 câu sao cho KHÔNG ĐỔI NGHĨA theo cấu trúc tương đương hoặc sử dụng từ cho sẵn trong ngoặc.",
  writingPart1: [
    {
      id: "e3_w1",
      unit: 11,
      kind: "Sentence Transformation (Dùng từ trong ngoặc)",
      cue: "Gốc: Tourists are not allowed to touch the coral reefs. (can't)\n→ Tourists ________________________________________",
      accepted: [
        "tourists can't touch the coral reefs",
        "tourists cannot touch the coral reefs"
      ],
      displayAnswer: "Tourists can't touch the coral reefs.",
      explain: "Unit 11: 'are not allowed to' (bị cấm) đổi sang 'can't + V-bare' (KHÔNG dùng 'don't have to'!).",
      ref: "Unit 11 · can't for prohibition (tr. 130, 178)"
    },
    {
      id: "e3_w2",
      unit: 11,
      kind: "Sentence Transformation (Dùng từ trong ngoặc)",
      cue: "Gốc: There isn't anything interesting to buy at that shop. (nothing)\n→ There ________________________________________",
      accepted: [
        "there is nothing interesting to buy at that shop",
        "there's nothing interesting to buy at that shop"
      ],
      displayAnswer: "There is nothing interesting to buy at that shop.",
      explain: "Bẫy phủ định kép Unit 11: Đổi 'isn't anything' → 'is nothing' (động từ 'is' chuyển sang khẳng định).",
      ref: "Unit 11 · Indefinite pronouns (tr. 134, 179)"
    },
    {
      id: "e3_w3",
      unit: 7,
      kind: "Sentence Transformation (Dùng từ trong ngoặc)",
      cue: "Gốc: The flight was delayed, so we missed the last train. (because)\n→ We ________________________________________",
      accepted: [
        "we missed the last train because the flight was delayed"
      ],
      displayAnswer: "We missed the last train because the flight was delayed.",
      explain: "Đổi quan hệ kết quả–nguyên nhân 'so' ↔ 'because': đưa vế kết quả ('We missed the last train') lên trước 'because'.",
      ref: "Unit 7 · Conjunctions so & because (tr. 89)"
    },
    {
      id: "e3_w4",
      unit: 9,
      kind: "Sentence Transformation (Dùng từ trong ngoặc)",
      cue: "Gốc: I went to the bookstore. I wanted to buy an English dictionary. (to)\n→ I went to the bookstore ________________________________________",
      accepted: [
        "i went to the bookstore to buy an english dictionary"
      ],
      displayAnswer: "I went to the bookstore to buy an English dictionary.",
      explain: "Unit 9: Gộp câu chỉ mục đích bằng Infinitive of purpose 'to + V-bare' ('to buy an English dictionary').",
      ref: "Unit 9 · Infinitive of purpose (tr. 175)"
    },
    {
      id: "e3_w5",
      unit: 7,
      kind: "Sentence Transformation (Dùng từ trong ngoặc)",
      cue: "Gốc: A motorbike is slower than a high-speed train. (faster)\n→ A high-speed train ________________________________________",
      accepted: [
        "a high-speed train is faster than a motorbike",
        "a high speed train is faster than a motorbike"
      ],
      displayAnswer: "A high-speed train is faster than a motorbike.",
      explain: "Unit 7: Đảo 2 đối tượng so sánh và đổi tính từ trái nghĩa 'slower than' → 'faster than'.",
      ref: "Unit 7 · Comparatives (tr. 82–83)"
    }
  ]
};
