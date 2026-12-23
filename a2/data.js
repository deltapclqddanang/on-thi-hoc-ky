/* ==========================================================================
   UDN Tiếng Anh A2.2 (2026) — Aggregator, 5 Chủ đề Viết >=50 từ & Ma Trận 65 Phút
   Nguồn: Ma trận đề thi A2.2 ĐH Đà Nẵng (65 phút · 10đ) + Life 2E (Unit 7–12)
   ========================================================================== */

window.EXAM_DATA = {
  exams: [
    window.A2_EXAM_1,
    window.A2_EXAM_2,
    window.A2_EXAM_3
  ].filter(Boolean),

  writingExtra: window.A2_WRITING_EXTRA || [],

  theoryLessons: window.A2_THEORY_LESSONS || [],
  irregularVerbs: window.A2_IRREGULAR_VERBS || [],
  partPlaybooks: window.A2_PART_PLAYBOOKS || {},

  partTips: {
    l1: {
      title: "Nghe Phần 1 — 5 thông báo / hội thoại (A, B, C)",
      badge: "5 câu × 0.1 = 0.5đ",
      weight: "Nghe 2 lần · 15 câu tổng hợp từ 3 đề",
      tip: "Lần nghe 1: Đừng chọn vội đáp án đầu tiên nghe thấy! Các câu A2.2 thường có bẫy tự đính chính ('Actually, wait...', 'not E... it's A', 'Platform 2 → Platform 4', 'can't vs don't have to'). Lần nghe 2: Xác nhận lại phương án chốt cuối cùng."
    },
    l2: {
      title: "Nghe Phần 2 — Điền 5 chỗ trống vào biểu bảng (ONE WORD / NUMBER)",
      badge: "5 câu × 0.1 = 0.5đ",
      weight: "Nghe 2 lần · Audio MP3 chuẩn phòng thi · 15 chỗ trống",
      tip: "Đọc trước cả 5 dòng để đoán loại từ (ngày chỉ ghi số, địa điểm/ngày thứ, vật dụng 1 từ, giá tiền/số người, họ tên đánh vần từng chữ cái như B-A-R-K-E-R / T-U-R-N-E-R / W-I-L-S-O-N). Cẩn thận bẫy ngày/số năm ngoái vs năm nay!"
    },
    l3: {
      title: "Nghe Phần 3 — Hội thoại dài (True / False)",
      badge: "5 câu × 0.1 = 0.5đ",
      weight: "Nghe 2 lần · Audio MP3 đa giọng · 3 bài T/F (15 câu)",
      tip: "Cả 3 bài đều bám sát format đề cô giáo (hội thoại 2 người kể trải nghiệm du lịch/tình nguyện/làm thêm). Cảnh giác bẫy so sánh ngược ('cooler than I expected'), 'already / not yet' và 'người khác làm chứ không phải nhân vật chính'."
    },
    g1: {
      title: "Từ vựng & Ngữ pháp Phần 1 — Trắc nghiệm 3 lựa chọn (A, B, C)",
      badge: "12 câu × 0.2 = 2.4đ",
      weight: "156 câu (120 bẫy sách + 36 câu chuẩn đề cô trong 3 đề)",
      tip: "Mỗi câu ở phần này gấp ĐÔI điểm 1 câu Nghe! Ôn sạch 7 nhóm bẫy cô hay ra: (1) Present Perfect vs Past Simple ('yet/already/since/for/ever' vs 'in 2021/last year'), (2) Sense verbs + Adj ('looks/tastes/smells/sounds'), (3) lend vs borrow & give up/take up, (4) can't ≠ don't have to, (5) I don't think ... will (không dùng won't), (6) mạo từ 'the' địa danh (Mount vs Pacific Ocean/Amazon River/Himalayas), (7) Nobody + V khẳng định."
    },
    r2: {
      title: "Đọc Phần 2 — Tin nhắn + Bảng giá / Lịch trình (ONE WORD / NUMBER)",
      badge: "5 câu × 0.2 = 1.0đ",
      weight: "15 chỗ trống · Có tính giờ giấc & giảm giá sinh viên/dưới 16 tuổi",
      tip: "Đây là dạng đặc sản đề cô giáo! Đọc kỹ 3 phép tính: (1) giờ kết thúc hoạt động trước + thời gian di chuyển = giờ đến, (2) giờ đến + thời lượng gói half-day (3 tiếng) = giờ trả/về, (3) tổng tiền nhớ kiểm tra giảm nửa giá 'Under 16: half price' hoặc vé sinh viên 'students'!"
    },
    r3: {
      title: "Đọc Phần 3 — Bài đọc 150–200 từ (True / False)",
      badge: "6 câu × 0.2 = 1.2đ",
      weight: "18 câu Đúng/Sai từ 3 bài đọc chuẩn độ dài",
      tip: "Luôn tìm đúng câu dẫn chứng trong đoạn văn trước khi chọn True/False. Đề thi rất hay biến đổi từ đồng nghĩa (96 volunteers → nearly 100 people; costs nothing → don't have to pay) hoặc cài bẫy từ cực đoan (every, always, all year round)."
    },
    r4: {
      title: "Đọc Phần 4 — Bài đọc 150–200 từ (Trắc nghiệm A, B, C)",
      badge: "7 câu × 0.2 = 1.4đ",
      weight: "21 câu A/B/C từ 3 bài đọc chuẩn độ dài",
      tip: "Đọc câu hỏi trước để định vị đoạn văn. Với câu hỏi nghĩa từ vựng trong ngữ cảnh, đọc kỹ câu ngay trước và sau từ đó. Với câu hỏi ý chính (Main message), loại bỏ các đáp án cực đoan hoặc chỉ nhắc 1 chi tiết phụ."
    },
    w1: {
      title: "Viết Phần 1 — Đủ 3 Dạng Viết Câu (Building · Reordering · Transformation)",
      badge: "5 câu × 0.2 = 1.0đ",
      weight: "30 câu luyện chuyên sâu (10 câu mỗi dạng)",
      tip: "Phân biệt rõ 3 luật chơi để không mất điểm oan: (1) Sentence Building: giữ đúng trật tự từ, nhớ thêm mạo từ a/an/the, giới từ by/at/for/to và chia thì; (2) Word Reordering: xếp đủ toàn bộ từ cho sẵn, không tự thêm bớt; (3) Transformation: viết lại không đổi nghĩa, bắt buộc giữ đúng từ khóa trong ngoặc."
    },
    w2: {
      title: "Viết Phần 2 — Email / Đoạn văn >= 50 từ (5 Chủ đề Ma Trận)",
      badge: "1.5 điểm",
      weight: "5 chủ đề trọng tâm kèm Khung dàn ý 4 câu & Bài mẫu Band 10",
      tip: "Ma trận chỉ yêu cầu ít nhất 50 từ — mức an toàn điểm tối đa là 65–85 từ (5–6 câu gãy gọn). Dùng ngay Khung dàn ý 4 câu học thuộc bên dưới cho mỗi chủ đề và gài ít nhất 2 điểm ngữ pháp Unit 7–12 (so sánh, Present Perfect/Past Simple, should/can't, will/don't think)."
    }
  },

  writingPart2: [
    window.A2_EXAM_1 && window.A2_EXAM_1.writingPart2,
    window.A2_EXAM_2 && window.A2_EXAM_2.writingPart2,
    window.A2_EXAM_3 && window.A2_EXAM_3.writingPart2,
    {
      id: "essay_dest",
      title: "Chủ đề 1: Mô tả địa điểm du lịch (Unit 7, 11, 12)",
      instruction:
        "Write an email or short paragraph (at least 50 words) describing a tourist destination in Vietnam (for example: Da Nang, Hoi An, or Ha Long Bay). Include: (1) where it is and why it is special, (2) how tourists should travel there, and (3) what visitors can/can't or should do there.",
      rubric: [
        { id: "len", label: "Đạt tối thiểu 50 từ (chuẩn ma trận, khuyên 65–90 từ)", check: (t, wc) => wc >= 50 },
        { id: "place", label: "Có từ vựng địa điểm / so sánh (-er / more / the most / famous / beautiful)", check: (t) => /\b(famous|beautiful|popular|the most|the best|better|bigger|cleaner|safer|river|beach|sea|island|mountain|city|town)\b/i.test(t) },
        { id: "modal", label: "Có cấu trúc khuyên/luật lệ (should / shouldn't / have to / don't have to / can't)", check: (t) => /\b(should|shouldn't|have to|don't have to|can't|cannot|can)\b/i.test(t) },
        { id: "conj", label: "Có từ nối ý (because / so / and / but / however)", check: (t) => /\b(because|so|and|but|however|also)\b/i.test(t) }
      ],
      sample:
        "You should visit Hoi An Ancient Town in central Vietnam! It is one of the most famous and colourful places in the country, especially at night when hundreds of lanterns light up the river. From Da Nang, you can take a shuttle bus or travel by taxi in about 45 minutes. Tourists should walk around the Old Town, try local noodles and buy handmade souvenirs. Remember that you can't ride motorbikes in the walking streets, so bring comfortable trainers!",
      sampleNotes:
        "78 từ · Ăn trọn điểm Unit 7, 11, 12: so sánh nhất 'one of the most famous' (U7), colocation phương tiện 'take a shuttle bus / travel by taxi' (U7), 'the river / the Old Town' (U12), khuyên 'should walk / try' + luật cấm 'can't ride' (U11), liên từ 'so'.",
      keyVocab: ["most famous", "take a shuttle bus", "travel by taxi", "should walk/try", "can't ride", "so"],
      template: [
        "1. Giới thiệu + So sánh: You should visit [Tên địa điểm] in [khu vực]! It is one of the most famous and beautiful places in Vietnam.",
        "2. Cách đi lại (U7): From [nơi xuất phát], you can take a bus or travel by taxi because it is faster and more comfortable.",
        "3. Hoạt động nên làm (U11): Tourists should [hoạt động 1] and [hoạt động 2] to enjoy the local culture.",
        "4. Quy định cấm (U11): Remember that visitors can't [điều cấm], so you should [lời khuyên]!"
      ]
    },
    {
      id: "essay_trip",
      title: "Chủ đề 2: Kể về một chuyến đi đáng nhớ (Unit 7, 10)",
      instruction:
        "Write a short travel blog or email to a friend (at least 50 words) about a trip you took recently. Include: (1) where and when you went (Past Simple), (2) how you travelled and why (because / so), and (3) what you liked or experienced (Present Perfect / Past Simple).",
      rubric: [
        { id: "len", label: "Đạt tối thiểu 50 từ (chuẩn ma trận, khuyên 65–90 từ)", check: (t, wc) => wc >= 50 },
        { id: "past", label: "Dùng thì quá khứ đơn (went / took / visited / stayed / ate / had / was / were)", check: (t) => /\b(went|took|visited|stayed|ate|had|was|were|travelled|traveled|saw|bought)\b/i.test(t) },
        { id: "conj", label: "Có liên từ nguyên nhân–kết quả (because / so)", check: (t) => /\b(because|so)\b/i.test(t) },
        { id: "vocab", label: "Có từ vựng du lịch / cảm xúc (train / bus / boat / ticket / delicious / unforgettable / best)", check: (t) => /\b(train|bus|boat|plane|motorbike|ticket|delicious|amazing|wonderful|fun|exciting|relaxing|best|better|cheaper|faster)\b/i.test(t) }
      ],
      sample:
        "Hi Alex,\n\nLast month, I took an amazing weekend trip to Hue with two university friends. We travelled by train because it was cheaper and much more comfortable than going by motorbike. After arriving at 10 a.m., we visited the Imperial City and took lots of photos near the Perfume River. We also ate beef noodles at a busy night market, and they tasted delicious! I've never had a more relaxing short holiday.\n\nBest,\nTriet",
      sampleNotes:
        "77 từ · Ăn điểm Unit 7, 9, 10: Past Simple ('Last month, I took / travelled / visited / ate'), so sánh hơn ('cheaper and much more comfortable than'), 'because', sense verb 'tasted delicious' (U9), và Present Perfect 'I've never had...' (U10).",
      keyVocab: ["Last month", "travelled by train", "more comfortable than", "because", "tasted delicious", "I've never had"],
      template: [
        "1. Mở đầu + Thời gian (U10): Hi [Tên bạn], Last [month/summer], I took a memorable trip to [Địa điểm] with [ai].",
        "2. Phương tiện + Lý do (U7): We travelled by [train/bus/car] because it was cheaper and more comfortable than [phương tiện khác].",
        "3. Hoạt động + Cảm nhận (U9): We visited [nơi nào], took photos, and ate local food — it tasted delicious!",
        "4. Chốt trải nghiệm (U10): I've never had a more exciting holiday! Best, [Tên bạn]."
      ]
    },
    {
      id: "essay_fashion",
      title: "Chủ đề 3: Thời trang & Ngoại hình (Unit 8)",
      instruction:
        "Write a short paragraph or email (at least 50 words) describing the appearance and clothes of a friend, family member, or favourite singer/actor (using 'be', 'have got', and 'Present Continuous / Simple').",
      rubric: [
        { id: "len", label: "Đạt tối thiểu 50 từ (chuẩn ma trận, khuyên 65–90 từ)", check: (t, wc) => wc >= 50 },
        { id: "havegot", label: "Dùng 'have/has got' hoặc mô tả ngoại hình (tall / short / hair / eyes / beard)", check: (t) => /\b(has got|have got|'s got|'ve got|tall|short|curly|straight|hair|eyes|beard|young|slim)\b/i.test(t) },
        { id: "clothes", label: "Có ít nhất 2 từ vựng quần áo/phụ kiện (jacket, jeans, T-shirt, trainers, dress, scarf...)", check: (t) => /\b(jacket|jeans|t-shirt|shirt|dress|skirt|trousers|shorts|trainers|shoes|coat|scarf|hat|sunglasses|uniform|bag|suit)\b/i.test(t) },
        { id: "prescont", label: "Dùng Present Continuous ('is wearing / is carrying') hoặc trạng từ 'like'", check: (t) => /\b(am wearing|is wearing|are wearing|'s wearing|'re wearing|wearing|carrying|smiling|standing|like)\b/i.test(t) }
      ],
      sample:
        "My best friend Minh is tall and slim. He's got short curly black hair, dark brown eyes and a warm smile. He prefers simple, comfortable clothes like cotton T-shirts, blue jeans and white trainers. Today we are attending our university festival, so he is wearing a neat white shirt, dark trousers and a silver watch. Look at this photo on the left — he looks really confident and cheerful!",
      sampleNotes:
        "68 từ · Đúng chuẩn Unit 8: phân biệt 'is tall' vs 'has got short curly black hair', 'like' (= such as), Present Simple ('prefers') vs Present Continuous hôm nay ('Today... he is wearing'), vị trí ảnh 'on the left' và 'looks confident'.",
      keyVocab: ["is tall and slim", "has got / 's got", "clothes like ...", "is wearing", "on the left", "looks confident"],
      template: [
        "1. Chiều cao, dáng người (be): My [friend/sister] [Tên] is [tall/slim/young] and friendly.",
        "2. Tóc & mắt (have got — U8): He/She has got [long/short] [curly/straight] hair and [brown/dark] eyes.",
        "3. Phong cách thường ngày (Present Simple): He/She usually prefers comfortable clothes like [T-shirts, jeans and trainers].",
        "4. Trang phục hôm nay (Present Continuous + miêu tả ảnh): Today he/she is wearing [màu + áo/váy], and in this photo on the left, he/she looks happy!"
      ]
    },
    {
      id: "essay_ent",
      title: "Chủ đề 4: Hoạt động giải trí — Phim, Nhạc & Cuối tuần (Unit 9)",
      instruction:
        "Write an email or short review (at least 50 words) about your weekend entertainment plan OR a film/concert you saw recently. Use 'be going to' / 'to + V' (purpose) and sense verbs (look, sound, feel, taste).",
      rubric: [
        { id: "len", label: "Đạt tối thiểu 50 từ (chuẩn ma trận, khuyên 65–90 từ)", check: (t, wc) => wc >= 50 },
        { id: "future", label: "Dùng 'be going to' (hoặc kể đi rạp see a film / concert / exhibition)", check: (t) => /\b(going to|see a film|watch|cinema|concert|exhibition|comedy|thriller|documentary|music|show)\b/i.test(t) },
        { id: "purpose", label: "Có Infinitive of purpose (to + động từ chỉ mục đích)", check: (t) => /\bto\s+(watch|see|relax|enjoy|listen|buy|book|meet|celebrate|take|learn)\b/i.test(t) },
        { id: "sense", label: "Có động từ giác quan + tính từ (look / sound / feel / taste + adj)", check: (t) => /\b(look|looks|looked|sound|sounds|sounded|feel|feels|felt|taste|tastes|tasted|smell|smelled)\b/i.test(t) }
      ],
      sample:
        "Last Saturday night, I went to the city cinema to see a new sci-fi thriller with my classmates. The special effects looked amazing on the giant screen, and the background music sounded really exciting! After the film, we didn't want to go home early, so we ate hot pizza nearby and it tasted delicious. Next weekend, we are going to visit an outdoor acoustic concert to relax after our exams.",
      sampleNotes:
        "70 từ · Gói trọn điểm Unit 9: 'to see / to relax' (Infinitive of purpose), 3 động từ giác quan + tính từ ('looked amazing', 'sounded exciting', 'tasted delicious'), phân biệt 'see a film' và 'be going to visit' kế hoạch tuần tới.",
      keyVocab: ["to see a film", "looked amazing", "sounded exciting", "tasted delicious", "are going to visit", "to relax"],
      template: [
        "1. Mục đích đi xem (Infinitive of purpose — U9): Last weekend, I went to [the cinema/a concert] to [see a comedy / listen to live music] with my friends.",
        "2. Cảm nhận bằng giác quan (Sense verbs + Adj — U9): The visuals looked amazing and the music sounded wonderful.",
        "3. Hoạt động phụ + so/because: After the show, we felt hungry, so we tried street food and it tasted delicious!",
        "4. Kế hoạch tương lai (be going to — U9): Next month, we are going to attend another festival to relax together."
      ]
    },
    {
      id: "essay_learn",
      title: "Chủ đề 5: Thói quen học tập & Dự đoán tương lai / Môi trường (Unit 10 & 12)",
      instruction:
        "Write a short paragraph (at least 50 words) giving advice on how to study English effectively OR predicting how learning / our planet will change in the future (use 'should', 'Present Perfect', and 'will / I don't think ... will').",
      rubric: [
        { id: "len", label: "Đạt tối thiểu 50 từ (chuẩn ma trận, khuyên 65–90 từ)", check: (t, wc) => wc >= 50 },
        { id: "advice", label: "Có từ khuyên/cụm động từ (should / shouldn't / give up / wake up / go up)", check: (t) => /\b(should|shouldn't|give up|wake up|get up|go up|practise|practice|memorize|review)\b/i.test(t) },
        { id: "will", label: "Có dự đoán tương lai (will / won't / don't think ... will)", check: (t) => /\b(will|won't|'ll)\b/i.test(t) },
        { id: "perfect", label: "Có Present Perfect (have/has + V3) hoặc từ vựng học tập/môi trường", check: (t) => /\b(have|has|'ve|'s)\s+\w+(ed|en|been|learned|learnt|improved|done|used)\b|\b(vocabulary|english|language|technology|planet|earth|environment)\b/i.test(t) }
      ],
      sample:
        "I've studied English for three years, and I believe good daily habits make the biggest difference. Instead of memorizing long word lists once a week, students should review ten words every morning and use funny pictures to remember them. Also, we shouldn't give up when speaking feels difficult. In the future, AI apps will help learners practise faster, though I don't think computers will completely replace great teachers.",
      sampleNotes:
        "70 từ · Kết hợp nhuần nhuyễn Unit 10 + 12: Present Perfect 'I've studied', 'should review / shouldn't give up' (U10–11), 'to remember' (U9), 'will help' và mẫu vàng 'I don't think ... will' (U12).",
      keyVocab: ["I've studied", "should review", "shouldn't give up", "to remember", "will help", "I don't think ... will"],
      template: [
        "1. Kinh nghiệm bản thân (Present Perfect — U10): I've studied [English/IT] for [số năm] years, and daily habits are really important.",
        "2. Lời khuyên thói quen tốt (should / shouldn't — U10–11): Students should [hành động 1] every day to [mục đích], and shouldn't give up too quickly.",
        "3. Hành động xanh / tương lai (will — U12): In the future, technology will [giúp việc gì] and people will travel faster.",
        "4. Phủ định dự đoán (I don't think... will — U12): However, I don't think [điều gì] will replace human teachers."
      ]
    }
  ].filter(Boolean),

  matrixGuide: {
    summary: [
      {
        skill: "NGHE (Listening)",
        time: "10–13 phút",
        parts: "P1 (5 câu A/B/C) · P2 (5 câu điền bảng) · P3 (5 câu T/F hoặc Matching)",
        weight: "15 × 0.1 = 1.5 điểm",
        strategy: "Cả 3 phần đều NGHE 2 LẦN. Lần 1 nghe ý chính & gạch từ khóa bẫy tự sửa ('Actually, wait...'); Lần 2 chốt chính xác chữ/số. Nhớ quy tắc tối đa 3 từ và/hoặc 1 con số ở Gap-fill."
      },
      {
        skill: "TỪ VỰNG – NGỮ PHÁP",
        time: "10 phút",
        parts: "Phần 1: 12 câu trắc nghiệm riêng biệt A, B, C (Unit 7–12)",
        weight: "12 × 0.2 = 2.4 điểm",
        strategy: "Điểm ăn dễ nhất nhưng nhiều bẫy: chú ý State verbs (know/hate không -ing), had vs had got, lend/borrow, can't ≠ don't have to, nothing/anything, I don't think... will, mạo từ địa danh (the River / Lake)."
      },
      {
        skill: "ĐỌC HIỂU (Reading)",
        time: "15–20 phút",
        parts: "P2 (5 câu điền biểu mẫu) · P3 (6 câu T/F, bài 150–200 từ) · P4 (7 câu A/B/C, bài 150–200 từ)",
        weight: "18 × 0.2 = 3.6 điểm",
        strategy: "Gộp TV-NP + Đọc = 30 × 0.2 = 6.0 điểm (chiếm 60% toàn bài!). P2 kiểm tra kỹ đơn vị (VND, a.m., km, days). P3 cảnh giác từ cực đoan (every, all, always, never) và 'instead of'. P4 đối chiếu từ đồng nghĩa (paraphrase)."
      },
      {
        skill: "VIẾT (Writing)",
        time: "20–25 phút",
        parts: "P1: 5 câu (Building / Reordering / Transformation) · P2: Email / Đoạn văn >= 50 từ",
        weight: "1.0 + 1.5 = 2.5 điểm",
        strategy: "P1 đọc kỹ yêu cầu từng dạng (Building giữ nguyên trật tự từ; Reordering đủ từ không thêm bớt; Transformation đúng từ trong ngoặc). P2 nhắm viết 65–85 từ (~6–7 câu rõ ràng), rắc đủ 3 thì/cấu trúc của Unit 7–12."
      }
    ],
    roadmap: [
      {
        step: "Mục tiêu 1 · Khóa chặt 6.0đ phần TV-NP + Đọc hiểu (30 câu × 0.2)",
        detail: "Mỗi câu ở phần này trị giá gấp đôi 1 câu Nghe! Ôn kỹ hết 120 câu luyện bẫy theo Unit + 6 thẻ bẫy Unit 7–12 bên dưới để đạt tối thiểu 28–30/30 câu (5.6–6.0 điểm)."
      },
      {
        step: "Mục tiêu 2 · Ăn trọn 1.0đ Viết câu (P1) qua cả 3 dạng thức",
        detail: "Làm thuần thục cả 3 đề thi thử trên web: Đề 1 luyện Sentence Building (nhớ chia thì, thêm mạo từ a/an/the, giới từ by/for/to), Đề 2 luyện Word Reordering (để ý vị trí trạng từ & câu hỏi), Đề 3 luyện Transformation (can't, nothing, because, to-V, faster)."
      },
      {
        step: "Mục tiêu 3 · Chuẩn bị sẵn khung 5 chủ đề Viết P2 (>= 50 từ, 1.5đ)",
        detail: "Ma trận chỉ yêu cầu ít nhất 50 từ — viết gọn 65–85 từ là đẹp nhất để tránh sai chính tả/ngữ pháp. Học thuộc 5 khung câu mẫu của đúng 5 chủ đề trong ma trận (Địa điểm du lịch, Chuyến đi, Thời trang & Ngoại hình, Giải trí, Học tập & Tương lai)."
      },
      {
        step: "Mục tiêu 4 · Không mất oan 1.5đ Nghe (15 câu × 0.1)",
        detail: "Luyện cả 2 dạng của Phần 3: True/False (Đề 1 & 3) và Matching nối nhân vật (Đề 2). Khi làm gap-fill (Phần 2), kiểm tra chính tả số đếm, tháng, đơn vị (kilometres, dong, VND) và danh từ số ít/nhiều."
      }
    ]
  },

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
        "<strong>Tiền bạc:</strong> <code>borrow money from sb</code> (mượn) ≠ <code>lend sb money</code> (cho mượn); <code>pay by credit card</code> vs <code>pay in cash</code>; <code>take out money</code> (rút tiền ATM); <code>change $100 into euros</code>.",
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
        "<strong>Quần áo & Ngoại hình (tr. 94, 96):</strong> <em>jacket, jeans, scarf, trainers, uniform, curly hair, beard</em>."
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
        "<strong>see vs watch (tr. 106):</strong> <code>see a film at the cinema</code> (đi rạp như 1 sự kiện) vs <code>watch films / TV at home</code>.",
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
