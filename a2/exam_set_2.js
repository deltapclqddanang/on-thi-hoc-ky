/* ==========================================================================
   UDN Tiếng Anh A2.2 — ĐỀ SỐ 2 (Chuẩn Ma Trận 65 phút · 10 điểm)
   Chủ điểm trọng tâm: Du lịch, Chuyến đi, Thời trang & Ngoại hình
   Nghe P3: Dạng NỐI NHÂN VẬT & THÔNG TIN (Matching) · Viết P1: Sắp xếp từ (Word Reordering)
   ========================================================================== */

window.A2_EXAM_2 = {
  id: "exam2",
  shortLabel: "Đề 2 · Matching & Reordering",
  title: "Đề Thi Thử Số 2 — Du Lịch, Thời Trang & Ngoại Hình (Nghe Matching · Sắp xếp từ)",
  subtitle: "Nghe P3: Nối 5 nhân vật với thông tin (Matching) · Viết P1: Sắp xếp lại các từ đúng trật tự (Word Reordering)",
  listening: [
    {
      id: "e2_L1",
      title: "Phần 1: 5 thông báo / hội thoại riêng biệt (5 câu × 0.1 = 0.5đ · Trắc nghiệm A, B, C)",
      rule: "NGHE HAI LẦN. Chú ý chi tiết về quần áo, ngoại hình, giá cả và kế hoạch chuyến đi.",
      type: "mcq",
      script:
        "Number 1. Shop assistant: Can I help you? Customer: Yes, I'm looking for a light cotton jacket for my trip to Da Lat. I liked the green one in the window, but it's too big. Do you have the navy blue one in medium? Shop assistant: Let me check... Yes, here is the medium navy blue jacket. Customer: Perfect, I'll take it! " +
        "Number 2. Airport announcement: Passengers flying to Singapore on Flight VN627, please note that check-in desks 12 to 15 are now closed. Late passengers with carry-on bags only should go straight to Gate 9 before 10:20. " +
        "Number 3. Mai: Have you seen our new tour guide, Tom? Huy: Is he the tall man with a short beard and sunglasses? Mai: No, that's the bus driver! Tom is shorter, he's got curly brown hair, and he's wearing a yellow T-shirt today. " +
        "Number 4. Tourist: Excuse me, how much is a return ticket to Ba Na Hills by shuttle bus? Clerk: A single ticket is 120,000 dong, and a return ticket is 200,000 dong. Tourist: Great, that saves 40,000 dong! I'll buy one return ticket, please. " +
        "Number 5. Friend 1: What are you going to do this Saturday evening? Friend 2: My brother wanted to watch a horror film, but I hate scary movies. We're going to the outdoor jazz concert by the Han River instead.",
      questions: [
        {
          id: "e2_l1_q1",
          unit: 8,
          trap: true,
          prompt: "1. Which jacket does the customer finally buy?",
          options: [
            "A green jacket in large",
            "A navy blue jacket in medium",
            "A cotton jacket from the window"
          ],
          answer: 1,
          explain: "Áo xanh lá ngoài cửa kính quá rộng; khách hỏi và mua 'the medium navy blue jacket'.",
          ref: "Unit 8 · Clothes & shopping (tr. 94)"
        },
        {
          id: "e2_l1_q2",
          unit: 11,
          trap: false,
          prompt: "2. Where should late passengers with carry-on bags go?",
          options: ["Desk 12", "Desk 15", "Gate 9"],
          answer: 2,
          explain: "Quầy 12–15 đã đóng; hành khách trễ chỉ có hành lý xách tay đi thẳng tới 'Gate 9'.",
          ref: "Unit 11 · Airport & carry-on bag (tr. 132)"
        },
        {
          id: "e2_l1_q3",
          unit: 8,
          trap: true,
          prompt: "3. What does Tom, the new tour guide, look like?",
          options: [
            "Tall with a short beard and sunglasses",
            "Shorter with curly brown hair and a yellow T-shirt",
            "Tall with straight hair and a uniform"
          ],
          answer: 1,
          explain: "Bẫy nhầm nhân vật: Người cao có râu và đeo kính râm là tài xế xe buýt; còn Tom thì 'shorter, he's got curly brown hair, and he's wearing a yellow T-shirt'.",
          ref: "Unit 8 · Describing appearance (tr. 96–97)"
        },
        {
          id: "e2_l1_q4",
          unit: 11,
          trap: true,
          prompt: "4. How much does the tourist pay for the return ticket?",
          options: ["120,000 dong", "200,000 dong", "240,000 dong"],
          answer: 1,
          explain: "Vé một chiều là 120,000đ, vé khứ hồi ('return ticket') là 200,000đ (tiết kiệm được 40,000đ).",
          ref: "Unit 11 · single vs return ticket (tr. 132)"
        },
        {
          id: "e2_l1_q5",
          unit: 9,
          trap: true,
          prompt: "5. What are they going to do on Saturday evening?",
          options: [
            "Watch a horror film at the cinema",
            "Go to an outdoor jazz concert",
            "Stay home and watch TV"
          ],
          answer: 1,
          explain: "Người anh muốn xem phim kinh dị nhưng người nói ghét phim đáng sợ → chốt 'going to the outdoor jazz concert'.",
          ref: "Unit 9 · Entertainment plans (tr. 106)"
        }
      ]
    },
    {
      id: "e2_L2",
      title: "Phần 2: Điền 5 chỗ trống vào biểu bảng (5 câu × 0.1 = 0.5đ · Gap-Fill)",
      rule: "NGHE HAI LẦN. Điền KHÔNG QUÁ 3 TỪ và/hoặc 1 CON SỐ để hoàn thành thông tin lễ hội thời trang.",
      type: "gap",
      script:
        "Presenter: Hello everyone! Today I'm telling you about the Annual Street Fashion Festival in Hoi An. " +
        "The festival takes place on Sunday, November 16th in the Central Square. " +
        "Local designers will show colourful eco-friendly outfits made from bamboo silk and recycled cotton. " +
        "Doors open at 5:30 p.m., and the main fashion parade starts at 6:15 p.m. " +
        "If you want a front-row seat, you should book online for 85,000 dong, or you can stand along the street for free. " +
        "After the parade, there will be a photography contest. The winner will receive a traditional tailor-made suit or dress. " +
        "For more details, visit our website at hoianfashion dot vn.",
      questions: [
        {
          id: "e2_l2_q1",
          unit: 8,
          trap: false,
          prompt: "6. Festival date: Sunday, ________________",
          accepted: ["november 16", "november 16th", "16 november", "16th november"],
          displayAnswer: "November 16th (hoặc November 16)",
          explain: "Nghe trực tiếp: 'on Sunday, November 16th'.",
          ref: "Unit 8 · Festival event"
        },
        {
          id: "e2_l2_q2",
          unit: 8,
          trap: false,
          prompt: "7. Location: the ________________",
          accepted: ["central square", "square"],
          displayAnswer: "Central Square",
          explain: "'in the Central Square'.",
          ref: "Unit 8 · Festival location"
        },
        {
          id: "e2_l2_q3",
          unit: 8,
          trap: true,
          prompt: "8. Time the main fashion parade starts: ________________",
          accepted: ["6:15 p.m.", "6:15 pm", "6:15", "6.15 pm", "6.15 p.m."],
          displayAnswer: "6:15 p.m.",
          explain: "Bẫy 2 mốc giờ: 5:30 p.m. là giờ mở cửa ('Doors open'), còn màn diễu hành chính bắt đầu lúc '6:15 p.m.'.",
          ref: "Unit 8 & 9 · Event timings"
        },
        {
          id: "e2_l2_q4",
          unit: 7,
          trap: true,
          prompt: "9. Price for a front-row seat: ________________",
          accepted: ["85,000 dong", "85000 dong", "85,000 vnd", "85000", "85,000"],
          displayAnswer: "85,000 dong",
          explain: "'book online for 85,000 dong' (đứng dọc phố mới miễn phí).",
          ref: "Unit 7 · Prices"
        },
        {
          id: "e2_l2_q5",
          unit: 8,
          trap: false,
          prompt: "10. Activity after the parade: a ________________",
          accepted: ["photography contest", "photo contest"],
          displayAnswer: "photography contest",
          explain: "'After the parade, there will be a photography contest'.",
          ref: "Unit 8 · Photos & festivals (tr. 100, 103)"
        }
      ]
    },
    {
      id: "e2_L3",
      title: "Phần 3: Nối nhân vật và hoạt động du lịch (5 câu × 0.1 = 0.5đ · Matching)",
      rule: "NGHE HAI LẦN. Nối mỗi nhân vật (11–15) với hoạt động / sở thích đúng (A–G). Có 2 phương án thừa!",
      type: "matching",
      matchOptions: [
        { code: "A", label: "Going snorkelling to see colourful fish" },
        { code: "B", label: "Visiting historical museums and ancient temples" },
        { code: "C", label: "Buying handmade souvenirs at the night market" },
        { code: "D", label: "Cycling along quiet country roads" },
        { code: "E", label: "Trying local street food and seafood noodles" },
        { code: "F", label: "Taking landscape photos at sunrise" },
        { code: "G", label: "Renting a car to drive across the mountains" }
      ],
      script:
        "Guide: Before we plan our three-day group holiday, let's hear what each of you enjoys most on a trip! " +
        "Lan: I'm not really into museums because I walk enough at work. My favourite thing is tasting street food — I can't wait to try local seafood noodles! " +
        "Nam: For me, the best part of travelling is waking up early with my camera to take landscape photos at sunrise. " +
        "Hoa: I've never been good at photography, and I don't like crowded markets. I love riding a bicycle slowly along quiet country roads to enjoy the fresh air. " +
        "Duc: I'm really interested in history, so I always want to visit ancient temples and old museums to learn about local culture. " +
        "Vy: My family loves gifts from every city I visit, so I always spend my last evening buying handmade souvenirs at the night market!",
      questions: [
        {
          id: "e2_l3_q1",
          unit: 11,
          trap: true,
          prompt: "11. Lan",
          answerCode: "E",
          explain: "Lan không thích bảo tàng ('not really into museums'); cô thích nhất là 'tasting street food — local seafood noodles' → E.",
          ref: "Unit 11 · Holiday preferences"
        },
        {
          id: "e2_l3_q2",
          unit: 9,
          trap: false,
          prompt: "12. Nam",
          answerCode: "F",
          explain: "Nam thích dậy sớm mang máy ảnh để 'take landscape photos at sunrise' → F.",
          ref: "Unit 8 & 9 · Landscape photography"
        },
        {
          id: "e2_l3_q3",
          unit: 7,
          trap: true,
          prompt: "13. Hoa",
          answerCode: "D",
          explain: "Hoa loại trừ chụp ảnh và chợ đông; cô thích 'riding a bicycle slowly along quiet country roads' → D.",
          ref: "Unit 7 · Cycling journeys"
        },
        {
          id: "e2_l3_q4",
          unit: 11,
          trap: false,
          prompt: "14. Duc",
          answerCode: "B",
          explain: "Duc mê lịch sử và luôn muốn 'visit ancient temples and old museums' → B.",
          ref: "Unit 11 · Sightseeing"
        },
        {
          id: "e2_l3_q5",
          unit: 11,
          trap: false,
          prompt: "15. Vy",
          answerCode: "C",
          explain: "Vy dành buổi tối cuối cùng 'buying handmade souvenirs at the night market' → C.",
          ref: "Unit 11 · Souvenirs (tr. 132)"
        }
      ]
    }
  ],

  grammar: [
    {
      id: "e2_g1",
      unit: 7,
      trap: true,
      prompt: "16. To ______ time during morning traffic, my uncle always ______ the metro to work.",
      options: ["save / takes", "spend / goes by", "save / takes by"],
      answer: 0,
      explain: "Collocation chuẩn Unit 7: 'save time' (tiết kiệm thời gian) + 'take the metro' (KHÔNG dùng 'take by' hay 'go by the metro').",
      ref: "Unit 7 · Time & transport collocations (tr. 84, 86)"
    },
    {
      id: "e2_g2",
      unit: 7,
      trap: false,
      prompt: "17. July is usually ______ month of the year in Central Vietnam.",
      options: ["the hotest", "the hottest", "the most hot"],
      answer: 1,
      explain: "Tính từ 1 âm tiết dạng phụ âm–nguyên âm–phụ âm ('hot') phải gấp đôi phụ âm cuối trước khi thêm '-est' → 'the hottest'.",
      ref: "Unit 7 · Superlative spelling (tr. 170)"
    },
    {
      id: "e2_g3",
      unit: 8,
      trap: true,
      prompt: "18. Look at that photo! Who is the woman standing ______ the left with the red scarf?",
      options: ["in", "on", "at"],
      answer: 1,
      explain: "Cụm cố định miêu tả ảnh Unit 8: 'on the left / on the right', 'in the middle', 'at the front / at the back'.",
      ref: "Unit 8 · Talking about photos (tr. 100)"
    },
    {
      id: "e2_g4",
      unit: 8,
      trap: true,
      prompt: "19. He ______ tall, and he ______ short curly hair and green eyes.",
      options: ["'s / 's got", "'s got / 's", "has / is got"],
      answer: 0,
      explain: "Phân biệt rút gọn `'s`: 'He's tall' (`'s = is` + tính từ) vs 'he's got short curly hair' (`'s = has` + got + danh từ).",
      ref: "Unit 8 · be vs have got (tr. 96, 173)"
    },
    {
      id: "e2_g5",
      unit: 8,
      trap: false,
      prompt: "20. In the festival parade, dancers wear bright accessories ______ gold masks, gloves and colourful scarves.",
      options: ["similar", "like", "same"],
      answer: 1,
      explain: "Word focus 'like' mang nghĩa 'such as / for example' (ví dụ như) trước một danh sách ví dụ.",
      ref: "Unit 8 · Word focus: like (tr. 98)"
    },
    {
      id: "e2_g6",
      unit: 9,
      trap: true,
      prompt: "21. I usually ______ documentaries on TV at home, but tonight I'm going to ______ a new thriller at the cinema.",
      options: ["watch / see", "see / watch", "look / watch"],
      answer: 0,
      explain: "Unit 9 phân biệt: 'watch TV/films at home' (xem tại nhà) vs 'see a film at the cinema' (đi xem rạp như 1 sự kiện).",
      ref: "Unit 9 · see vs watch (tr. 106)"
    },
    {
      id: "e2_g7",
      unit: 9,
      trap: true,
      prompt: "22. Which sentence is the MOST natural way to express a plan to visit the night market tonight?",
      options: [
        "We are going to go to the night market tonight.",
        "We are going to the night market tonight.",
        "We go to the night market tonight."
      ],
      answer: 1,
      explain: "Sách tr. 174 nhấn mạnh tránh lặp 'going to go to' → rút gọn thành Present Continuous 'are going to + địa điểm'.",
      ref: "Unit 9 · avoiding 'going to go' (tr. 174)"
    },
    {
      id: "e2_g8",
      unit: 10,
      trap: true,
      prompt: "23. My alarm rang at 6:00 a.m., so I ______ immediately, but I didn't ______ until 6:20!",
      options: ["got up / wake up", "woke up / get up", "gave up / wake up"],
      answer: 1,
      explain: "Bẫy phrasal verbs với 'up': 'wake up' = tỉnh giấc/mở mắt, 'get up' = rời khỏi giường.",
      ref: "Unit 10 · Phrasal verbs with up (tr. 122)"
    },
    {
      id: "e2_g9",
      unit: 11,
      trap: true,
      prompt: "24. How about ______ a boat tour to the Cham Islands tomorrow morning?",
      options: ["take", "to take", "taking"],
      answer: 2,
      explain: "Cấu trúc gợi ý Unit 11: 'How about + V-ing?' (taking), khác với 'Why don't you + V-bare?' và 'You should + V-bare'.",
      ref: "Unit 11 · Making suggestions (tr. 136)"
    },
    {
      id: "e2_g10",
      unit: 11,
      trap: true,
      prompt: "25. In this museum, admission is free on Sundays, so visitors ______ buy a ticket.",
      options: ["can't", "don't have to", "shouldn't"],
      answer: 1,
      explain: "Vào cửa miễn phí → không cần thiết phải mua vé = 'don't have to' (KHÔNG phải bị cấm 'can't').",
      ref: "Unit 11 · don't have to vs can't (tr. 130, 178)"
    },
    {
      id: "e2_g11",
      unit: 11,
      trap: false,
      prompt: "26. You should book your hotel room ______ during the summer holiday season.",
      options: ["in advance", "on advance", "by advance"],
      answer: 0,
      explain: "Collocation du lịch Unit 11: 'book in advance' = đặt trước.",
      ref: "Unit 11 · Tourism vocabulary (tr. 132)"
    },
    {
      id: "e2_g12",
      unit: 12,
      trap: true,
      prompt: "27. ______ Mount Fansipan is the highest mountain in Vietnam, and it is located in ______ north of the country.",
      options: ["The / the", "- / the", "- / -"],
      answer: 1,
      explain: "Đỉnh núi đơn lẻ ('Mount Fansipan') KHÔNG dùng 'the'; phương hướng trong một quốc gia ('the north of...') BẮT BUỘC dùng 'the'.",
      ref: "Unit 12 · Articles (tr. 145, 180–181)"
    }
  ],

  reading: [
    {
      id: "e2_R2",
      title: "Phần 2 (Đọc hiểu): Điền biểu mẫu dạng ghi chú (5 câu × 0.2 = 1.0đ · Gap-Fill)",
      rule: "Đọc email đặt phòng khách sạn dưới đây và điền KHÔNG QUÁ 3 TỪ và/hoặc 1 CON SỐ vào 5 chỗ trống.",
      type: "gap",
      passageTitle: "EMAIL — HOTEL BOOKING CONFIRMATION",
      paragraphs: [
        "Dear Ms. Tran, Thank you for choosing Seaside Boutique Hotel in Nha Trang! Your reservation is confirmed for three nights, checking in on Friday, July 10th and checking out on Monday, July 13th.",
        "You have booked one double room with a sea view on the fourth floor. The total cost is 2,400,000 VND, which includes a free buffet breakfast from 6:30 a.m. to 9:30 a.m. in the rooftop restaurant.",
        "Please remember that check-in starts at 2:00 p.m., and you have to show your passport or national ID card at reception. Guests can borrow free bicycles from the lobby to explore the beach road, but smoking is not allowed anywhere inside the rooms. If you need an airport taxi, call us at 0258-388-9021."
      ],
      questions: [
        {
          id: "e2_r2_q1",
          unit: 11,
          trap: false,
          prompt: "28. Length of stay: ________________",
          accepted: ["three nights", "3 nights"],
          displayAnswer: "three nights (hoặc 3 nights)",
          explain: "Đoạn 1: 'confirmed for three nights'.",
          ref: "Đọc Phần 2 · Biểu mẫu đặt phòng"
        },
        {
          id: "e2_r2_q2",
          unit: 11,
          trap: true,
          prompt: "29. Check-out date: Monday, ________________",
          accepted: ["july 13", "july 13th", "13 july", "13th july"],
          displayAnswer: "July 13th (hoặc July 13)",
          explain: "Bẫy check-in (July 10th) vs check-out ('checking out on Monday, July 13th').",
          ref: "Đọc Phần 2 · Dates"
        },
        {
          id: "e2_r2_q3",
          unit: 11,
          trap: false,
          prompt: "30. Free meal included: ________________ (6:30–9:30 a.m.)",
          accepted: ["buffet breakfast", "breakfast", "a buffet breakfast"],
          displayAnswer: "buffet breakfast (hoặc breakfast)",
          explain: "Đoạn 2: 'includes a free buffet breakfast from 6:30 a.m. to 9:30 a.m.'.",
          ref: "Unit 11 · Hotel services"
        },
        {
          id: "e2_r2_q4",
          unit: 11,
          trap: false,
          prompt: "31. Document required at reception: passport or ________________",
          accepted: ["national id card", "id card", "national id"],
          displayAnswer: "national ID card",
          explain: "Đoạn 3: 'you have to show your passport or national ID card at reception'.",
          ref: "Unit 11 · have to"
        },
        {
          id: "e2_r2_q5",
          unit: 7,
          trap: false,
          prompt: "32. Free transport guests can borrow: ________________",
          accepted: ["bicycles", "bikes", "free bicycles"],
          displayAnswer: "bicycles",
          explain: "Đoạn 3: 'Guests can borrow free bicycles from the lobby'.",
          ref: "Unit 7 · borrow & transport"
        }
      ]
    },
    {
      id: "e2_R3",
      title: "Phần 3 (Đọc hiểu): Đọc đoạn văn 150–200 từ (6 câu × 0.2 = 1.2đ · True / False)",
      rule: "Đọc bài viết về xu hướng thời trang bền vững (~170 từ) và chọn True (Đúng) hoặc False (Sai).",
      type: "tf",
      passageTitle: "WHY YOUNG PEOPLE ARE CHOOSING SECOND-HAND FASHION",
      paragraphs: [
        "Ten years ago, most teenagers preferred buying brand-new clothes from big shopping centres. Today, however, second-hand fashion is becoming much more popular among university students around the world. Vintage shops, weekend markets and online apps now make it easy to find unique jackets, jeans, coats and dresses at half the usual price.",
        "There are two main reasons for this exciting change. First, second-hand clothes help students save money while still creating an original personal style. Instead of wearing the exact same T-shirt as everyone else, young shoppers enjoy mixing old retro items with modern trainers, belts or colourful scarves.",
        "Second, young shoppers care deeply about protecting the environment. Producing one new pair of cotton jeans uses thousands of litres of water and creates harmful factory waste. By buying pre-loved clothes or swapping clean outfits with friends, people reduce rubbish and protect the planet. Fashion experts believe this green trend will keep growing quickly over the next decade."
      ],
      questions: [
        {
          id: "e2_r3_q1",
          unit: 8,
          trap: false,
          prompt: "33. Ten years ago, most teenagers liked buying new clothes from large shopping centres.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. Câu 1: 'Ten years ago, most teenagers preferred buying brand-new clothes from big shopping centres'.",
          ref: "Unit 8 · Fashion & trends"
        },
        {
          id: "e2_r3_q2",
          unit: 8,
          trap: true,
          prompt: "34. Second-hand clothes are usually more expensive than brand-new items.",
          options: ["True", "False"],
          answer: 1,
          explain: "False. Bài viết nói tìm đồ ở mức 'half the usual price' (chỉ bằng một nửa giá thường) và giúp 'save money'.",
          ref: "Unit 7 & 8 · Comparatives & shopping"
        },
        {
          id: "e2_r3_q3",
          unit: 8,
          trap: false,
          prompt: "35. Students can now buy vintage clothes both in physical shops and through online apps.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. 'Vintage shops and online apps now make it easy to find unique jackets, jeans and dresses'.",
          ref: "Đọc Phần 3 · Paraphrase"
        },
        {
          id: "e2_r3_q4",
          unit: 8,
          trap: true,
          prompt: "36. Second-hand shoppers refuse to wear modern items like trainers.",
          options: ["True", "False"],
          answer: 1,
          explain: "False. Ngược lại, họ thích phối đồ cũ với đồ hiện đại: 'enjoy mixing old retro items with modern trainers or colourful scarves'.",
          ref: "Unit 8 · Clothes vocabulary (tr. 94)"
        },
        {
          id: "e2_r3_q5",
          unit: 12,
          trap: false,
          prompt: "37. Making a single new pair of cotton jeans requires a huge amount of water.",
          options: ["True", "False"],
          answer: 0,
          explain: "True. 'Producing one new pair of cotton jeans uses thousands of litres of water'.",
          ref: "Unit 12 · Litres & environment"
        },
        {
          id: "e2_r3_q6",
          unit: 12,
          trap: true,
          prompt: "38. Fashion experts think the second-hand trend will disappear within a few years.",
          options: ["True", "False"],
          answer: 1,
          explain: "False. Câu cuối: 'Fashion experts believe this green trend will keep growing over the next decade'.",
          ref: "Unit 12 · Future predictions (will)"
        }
      ]
    },
    {
      id: "e2_R4",
      title: "Phần 4 (Đọc hiểu): Đọc đoạn văn 150–200 từ (7 câu × 0.2 = 1.4đ · Trắc nghiệm A, B, C)",
      rule: "Đọc nhật ký du lịch (~180 từ) và chọn đáp án đúng nhất A, B hoặc C cho 7 câu hỏi.",
      type: "mcq",
      passageTitle: "MY UNFORGETTABLE TRAIN JOURNEY THROUGH SWITZERLAND",
      paragraphs: [
        "Last winter, I took the Glacier Express across the Swiss Alps — often called the slowest express train in the world. The journey from Zermatt to St. Moritz is only 291 kilometres long, yet it takes almost eight hours because the train climbs slowly over high mountain passes and crosses 291 bridges.",
        "I had to book my panoramic seat two months in advance because winter tickets sell out quickly. On the morning of the trip, the temperature outside was minus eight degrees Celsius, so I wore a thick coat, a wool scarf and warm boots. Inside the carriage, however, it felt warm and comfortable.",
        "Through the huge glass windows, the snowy peaks, deep valleys and frozen lakes looked like scenes from a fantasy film. A friendly waiter served hot Swiss cheese fondue right at my table, and it tasted incredible. Although flying across Europe is much faster, I've never experienced a more relaxing journey. If you visit Switzerland, you should definitely take this train at least once!"
      ],
      questions: [
        {
          id: "e2_r4_q1",
          unit: 7,
          trap: false,
          prompt: "39. Why is the Glacier Express called 'the slowest express train in the world'?",
          options: [
            "Because it stops for repairs every hour",
            "Because it takes nearly eight hours to cover 291 kilometres through mountains",
            "Because it travels only at night"
          ],
          answer: 1,
          explain: "Đoạn 1: 'only 291 kilometres long, yet it takes almost eight hours because the train climbs slowly over high mountain passes'.",
          ref: "Unit 7 · Journeys"
        },
        {
          id: "e2_r4_q2",
          unit: 11,
          trap: true,
          prompt: "40. Why did the writer book a seat two months early?",
          options: [
            "To get a 50% student discount",
            "Because winter tickets run out fast",
            "Because the train runs only once a month"
          ],
          answer: 1,
          explain: "Đoạn 2: 'because winter tickets sell out quickly' (= run out fast).",
          ref: "Unit 11 · book in advance"
        },
        {
          id: "e2_r4_q3",
          unit: 12,
          trap: false,
          prompt: "41. What was the weather like outside on the morning of the trip?",
          options: ["Warm and sunny", "Below zero (-8°C)", "Rainy and windy"],
          answer: 1,
          explain: "Đoạn 2: 'the temperature outside was minus eight degrees Celsius'.",
          ref: "Unit 12 · Temperature"
        },
        {
          id: "e2_r4_q4",
          unit: 8,
          trap: true,
          prompt: "42. How did the writer feel inside the train carriage?",
          options: ["Freezing cold", "Warm and comfortable", "Crowded and noisy"],
          answer: 1,
          explain: "Bẫy tương phản 'however': Bên ngoài -8°C nhưng 'Inside the carriage, however, it felt warm and comfortable'.",
          ref: "Unit 9 · Sense verb feel + Adj"
        },
        {
          id: "e2_r4_q5",
          unit: 9,
          trap: false,
          prompt: "43. What did the writer compare the mountain scenery to?",
          options: [
            "A documentary about space",
            "Scenes from a fantasy film",
            "Paintings in a local museum"
          ],
          answer: 1,
          explain: "Đoạn 3: 'looked like scenes from a fantasy film'.",
          ref: "Unit 8 & 9 · look like + film genres"
        },
        {
          id: "e2_r4_q6",
          unit: 7,
          trap: false,
          prompt: "44. What does the writer say about flying compared with taking the Glacier Express?",
          options: [
            "Flying is much faster, but the train is the most relaxing journey.",
            "Flying is cheaper and more relaxing than the train.",
            "The train is faster than flying across Europe."
          ],
          answer: 0,
          explain: "Đoạn 3: 'Although flying across Europe is much faster, I've never experienced a more relaxing journey'.",
          ref: "Unit 7 & 10 · Comparatives & Present Perfect"
        },
        {
          id: "e2_r4_q7",
          unit: 11,
          trap: false,
          prompt: "45. What is the writer's final advice to readers?",
          options: [
            "Avoid travelling to Switzerland in winter.",
            "Try taking the Glacier Express at least once.",
            "Bring your own food instead of ordering on the train."
          ],
          answer: 1,
          explain: "Câu cuối: 'If you visit Switzerland, you should definitely take this train at least once!'.",
          ref: "Unit 11 · Tourist advice (should)"
        }
      ]
    }
  ],

  writingPart1Title: "Phần 1 (Viết câu — Dạng 2: Word Reordering · 5 câu × 0.2 = 1.0đ)",
  writingPart1Rule: "Sắp xếp lại tất cả các từ/cụm từ đã cho theo đúng trật tự ngữ pháp để tạo thành 5 câu hoàn chỉnh (KHÔNG thêm hoặc bỏ từ).",
  writingPart1: [
    {
      id: "e2_w1",
      unit: 7,
      kind: "Word Reordering (Sắp xếp từ)",
      cue: "by / is / than / Travelling / car / faster / cycling / .",
      accepted: [
        "travelling by car is faster than cycling",
        "cycling is faster than travelling by car"
      ],
      displayAnswer: "Travelling by car is faster than cycling.",
      explain: "Cấu trúc so sánh hơn Unit 7: S (Travelling by car) + is + faster + than + cycling.",
      ref: "Unit 7 · Comparatives (tr. 82)"
    },
    {
      id: "e2_w2",
      unit: 8,
      kind: "Word Reordering (Sắp xếp từ)",
      cue: "wearing / is / a / today / white / uniform / She / .",
      accepted: [
        "she is wearing a white uniform today",
        "today she is wearing a white uniform"
      ],
      displayAnswer: "She is wearing a white uniform today.",
      explain: "Unit 8: Hiện tại tiếp diễn (S + is wearing + a + adj + N + today).",
      ref: "Unit 8 · Present Continuous (tr. 94–95)"
    },
    {
      id: "e2_w3",
      unit: 9,
      kind: "Word Reordering (Sắp xếp từ)",
      cue: "are / tonight / going / We / see / a / comedy / to / .",
      accepted: [
        "we are going to see a comedy tonight",
        "tonight we are going to see a comedy"
      ],
      displayAnswer: "We are going to see a comedy tonight.",
      explain: "Unit 9: Cấu trúc 'be going to + V-bare' (We are going to see a comedy tonight).",
      ref: "Unit 9 · be going to (tr. 106–107)"
    },
    {
      id: "e2_w4",
      unit: 11,
      kind: "Word Reordering (Sắp xếp từ)",
      cue: "have / You / book / don't / to / guide / a / tour / .",
      accepted: [
        "you don't have to book a tour guide",
        "you do not have to book a tour guide"
      ],
      displayAnswer: "You don't have to book a tour guide.",
      explain: "Unit 11: Phủ định của 'have to' là 'don't have to + V-bare' (You don't have to book a tour guide).",
      ref: "Unit 11 · don't have to (tr. 130)"
    },
    {
      id: "e2_w5",
      unit: 12,
      kind: "Word Reordering (Sắp xếp từ)",
      cue: "think / I / will / it / don't / tomorrow / rain / .",
      accepted: [
        "i don't think it will rain tomorrow",
        "i do not think it will rain tomorrow"
      ],
      displayAnswer: "I don't think it will rain tomorrow.",
      explain: "Unit 12: Cấu trúc phủ định dự đoán chuẩn: 'I don't think + it will rain tomorrow'.",
      ref: "Unit 12 · I don't think ... will (tr. 142, 180)"
    }
  ]
};
