/* ==========================================================================
   IELTS 6.0 Exam Studio — Ngân hàng 4 Kỹ năng Chuẩn Máy Tính (Cam 19–20 & Forecast 2026)
   - 10 Listening Labs (40 câu đủ Part 1–4)
   - 3 Academic Reading Passages (30 câu + Bảng Paraphrase)
   - 8 Writing Prompts (4 Task 1 SVG/Table + 4 Task 2 Forecast 2026 + Mẫu 6.0–6.5)
   - 6 Speaking 3-Part Exam Sets + 6 Voice Reset + Upgrade Map + 4 Gemini Prompts
   ========================================================================== */

window.IELTS_EXAMS = {
  listeningLabs: [
    {
      id: "lab1", part: "Part 1", title: "Lab 1 (P1): Đăng ký CLB Tiếng Anh VKU",
      level: "Mức 4.5 · Bẫy đánh vần, -teen/-ty & used to",
      instruction: "ONE WORD AND/OR A NUMBER",
      dialogue: [
        { speaker: "F", text: "Good morning, VKU English Club. Can I take your surname to register?" },
        { speaker: "M", text: "Sure, my name is Tran Minh Duc. Wait—some people add two Ns, so let me spell it: T-R-A-N." },
        { speaker: "F", text: "Got it, T-R-A-N. And is your phone number 0905 415 820?" },
        { speaker: "M", text: "Almost, it is 0905 450 820, not 415. Also, is the monthly fee still 50,000 dong?" },
        { speaker: "F", text: "It used to be 50,000, but this semester it is 35,000 dong for freshmen. We meet every Thursday evening in the main library." }
      ],
      questions: [
        { id: "q1", prompt: "1. Surname: __________", answers: ["tran"], explain: "Bẫy đánh vần: T-R-A-N (1 chữ N)." },
        { id: "q2", prompt: "2. Phone number: 0905 __________ 820", answers: ["450"], explain: "Bẫy tự sửa số -teen/-ty: '450, not 415'." },
        { id: "q3", prompt: "3. Current monthly fee: __________ dong", answers: ["35000", "35,000", "35.000"], explain: "Bẫy 'used to be 50,000', hiện tại là 35,000." },
        { id: "q4", prompt: "4. Meeting place: the main __________", answers: ["library"], explain: "Danh từ số ít đúng giới hạn 1 từ." }
      ]
    },
    {
      id: "lab2", part: "Part 1", title: "Lab 2 (P1): Hướng dẫn Thư viện Đại học",
      level: "Mức 4.5–5.0 · Bẫy số lượng & đuôi -s",
      instruction: "ONE WORD OR A NUMBER",
      dialogue: [
        { speaker: "M", text: "Welcome to the university library orientation. First-year students usually think they can only borrow 3 books, right?" },
        { speaker: "F", text: "Yes, isn't 3 the limit?" },
        { speaker: "M", text: "Actually, we increased the limit last month—undergraduates can now borrow 6 books for up to two weeks." },
        { speaker: "F", text: "Great! Are the quiet study rooms on the second floor?" },
        { speaker: "M", text: "Those are for group discussions. If you want total silence, go up to the third floor. Just remember to bring your student card, because we no longer accept paper forms." }
      ],
      questions: [
        { id: "q1", prompt: "1. Maximum books allowed: __________", answers: ["6", "six"], explain: "Số cũ là 3, mới tăng lên 6." },
        { id: "q2", prompt: "2. Loan period: two __________", answers: ["weeks"], explain: "Bắt buộc có -s số nhiều (weeks)." },
        { id: "q3", prompt: "3. Quiet study rooms: __________ floor", answers: ["third", "3rd"], explain: "Tầng 2 là thảo luận nhóm; tầng 3 mới yên tĩnh." },
        { id: "q4", prompt: "4. Required item: student __________", answers: ["card"], explain: "Không nhận paper forms, cần student card." }
      ]
    },
    {
      id: "lab3", part: "Part 1", title: "Lab 3 (P1): Đăng ký Hội thảo Công nghệ AI",
      level: "Mức 5.0 · Bẫy đổi ngày & paraphrase",
      instruction: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
      dialogue: [
        { speaker: "F", text: "Hello, I would like to sign up for Saturday's AI Coding Workshop." },
        { speaker: "M", text: "Sorry, Saturday is already full, so we opened an extra session on Sunday morning at 9:30." },
        { speaker: "F", text: "Sunday at 9:30 works for me. Do I need to bring my own charger or laptop?" },
        { speaker: "M", text: "The lab computers have everything installed, though you should bring a notebook for quick sketches. And to cover snacks, there is a small deposit of 20 dollars, paid at the reception desk." }
      ],
      questions: [
        { id: "q1", prompt: "1. Available day: __________", answers: ["sunday"], explain: "Saturday đã hết chỗ (full), mở thêm buổi Sunday." },
        { id: "q2", prompt: "2. Start time: __________", answers: ["9:30", "9.30"], explain: "Nghe chính xác giờ 9:30." },
        { id: "q3", prompt: "3. Bring: a __________", answers: ["notebook"], explain: "Không cần laptop, mang 'a notebook'." },
        { id: "q4", prompt: "4. Snack deposit: $__________", answers: ["20", "twenty"], explain: "Ký hiệu $ đã có sẵn." }
      ]
    },
    {
      id: "lab4", part: "Part 1", title: "Lab 4 (P1): Thuê Phòng Trọ Gần Trường",
      level: "Mức 5.0 · Bẫy tiền thuê bao gồm dịch vụ",
      instruction: "ONE WORD AND/OR A NUMBER",
      dialogue: [
        { speaker: "M", text: "Hi, I am calling about the studio apartment near VKU campus. Is the rent 3 million dong?" },
        { speaker: "F", text: "For a ground-floor unit it is 3 million, but the available room on the balcony side is 3.5 million, and that already includes high-speed internet." },
        { speaker: "M", text: "That sounds reasonable. Can I move in on the 15th of January?" },
        { speaker: "F", text: "The current tenant leaves on the 14th, and we need one day for cleaning, so you can move in on the 16th. Please email your passport copy before Friday." }
      ],
      questions: [
        { id: "q1", prompt: "1. Available room rent: __________ million dong", answers: ["3.5"], explain: "Phòng còn trống hướng ban công giá 3.5 triệu." },
        { id: "q2", prompt: "2. Included service: high-speed __________", answers: ["internet"], explain: "Tiền thuê đã bao gồm internet." },
        { id: "q3", prompt: "3. Move-in date: January __________", answers: ["16", "16th"], explain: "Khách cũ đi ngày 14, dọn 1 ngày -> chuyển vào 16th." },
        { id: "q4", prompt: "4. Document to email: __________ copy", answers: ["passport"], explain: "Yêu cầu gửi bản sao passport." }
      ]
    },
    {
      id: "lab5", part: "Part 2", title: "Lab 5 (P2): Giới thiệu Khu Sáng tạo Campus",
      level: "Mức 5.0–5.5 · Độc thoại & Paraphrase vị trí",
      instruction: "ONE WORD ONLY",
      dialogue: [
        { speaker: "M", text: "Good afternoon everyone, and welcome to our new Campus Innovation Hub. On your left, right beside the main entrance, is the coffee counter—students often grab a drink there before heading to the labs." },
        { speaker: "M", text: "Directly opposite the entrance, you will see a glass wall leading into our Robotics Room, where engineering teams test prototypes. Earlier this year, we planned to put the 3D printers upstairs, but because the machines are heavy, they are now located in the basement." },
        { speaker: "M", text: "Finally, remember that eating is strictly forbidden inside the computer labs, though water bottles with caps are permitted." }
      ],
      questions: [
        { id: "q1", prompt: "1. Next to the entrance on the left: __________ counter", answers: ["coffee"], explain: "Paraphrase 'right beside' = next to." },
        { id: "q2", prompt: "2. Across from entrance: __________ Room", answers: ["robotics"], explain: "Paraphrase 'Directly opposite' = Across from." },
        { id: "q3", prompt: "3. Current location of 3D printers: __________", answers: ["basement"], explain: "Bẫy kế hoạch cũ (upstairs), hiện đặt ở basement." },
        { id: "q4", prompt: "4. Allowed inside labs: capped __________ bottles", answers: ["water"], explain: "Chỉ water bottles có nắp được mang vào." }
      ]
    },
    {
      id: "lab6", part: "Part 2", title: "Lab 6 (P2): Chương trình Tình nguyện Mùa Hè (Cam 20 style)",
      level: "Mức 5.5 · Bẫy thông tin thay đổi",
      instruction: "ONE WORD AND/OR A NUMBER",
      dialogue: [
        { speaker: "F", text: "Thank you for joining the Coastal Clean-Up briefing. Last year we worked in three small groups, but because 90 volunteers signed up today, we are splitting into 5 teams." },
        { speaker: "F", text: "Your first task at 8 a.m. is collecting plastic bottles along the beach, before planting mangrove trees after lunch. Please note that the free bus leaves from the East Gate, not the Student Hall as printed on old posters." },
        { speaker: "F", text: "Also, wearing thick gloves is mandatory—we will provide them, along with free sunscreen." }
      ],
      questions: [
        { id: "q1", prompt: "1. Number of volunteer teams today: __________", answers: ["5", "five"], explain: "Năm ngoái chia 3 nhóm, hôm nay chia 5 teams." },
        { id: "q2", prompt: "2. Morning task: collecting __________ bottles", answers: ["plastic"], explain: "Sáng nhặt chai nhựa, chiều mới trồng cây." },
        { id: "q3", prompt: "3. Bus departure point: __________ Gate", answers: ["east"], explain: "Bẫy tờ rơi cũ ghi Student Hall; thực tế là East Gate." },
        { id: "q4", prompt: "4. Mandatory safety gear: thick __________", answers: ["gloves"], explain: "Bắt buộc đeo gloves (số nhiều có -s)." }
      ]
    },
    {
      id: "lab7", part: "Part 2", title: "Lab 7 (P2): Triển lãm Công nghệ & Xe Điện",
      level: "Mức 5.5 · Paraphrase tính năng & lịch trình",
      instruction: "ONE WORD ONLY",
      dialogue: [
        { speaker: "M", text: "Welcome to the Green Mobility Exhibition. Hall A showcases battery-swapping cabinets, which allow electric scooters to replace empty batteries in under ninety seconds." },
        { speaker: "M", text: "If you want a test ride, head to the outdoor track behind Hall B—just make sure you bring a valid licence. Our keynote talk on smart grids starts at noon, and lunch vouchers can be collected at the Information Desk." }
      ],
      questions: [
        { id: "q1", prompt: "1. Hall A features battery-swapping __________", answers: ["cabinets"], explain: "Nghe danh từ số nhiều cabinets." },
        { id: "q2", prompt: "2. Test-ride visitors must show a valid __________", answers: ["licence", "license"], explain: "Cả Anh-Anh (licence) và Anh-Mỹ (license) đều đúng." },
        { id: "q3", prompt: "3. Keynote talk starts at __________", answers: ["noon"], explain: "Paraphrase của 12:00 trưa = noon." },
        { id: "q4", prompt: "4. Collect lunch vouchers at the __________ Desk", answers: ["information"], explain: "Nơi nhận phiếu ăn trưa: Information Desk." }
      ]
    },
    {
      id: "lab8", part: "Part 3", title: "Lab 8 (P3): Thảo luận Đồ án App Học Tập AI",
      level: "Mức 5.5–6.0 · Hai sinh viên tranh luận đồng ý/phản đối",
      instruction: "ONE WORD ONLY",
      dialogue: [
        { speaker: "F", text: "Nam, our supervisor said the AI flashcard app needs fewer menus. What do you think?" },
        { speaker: "M", text: "I agree—users got lost in the settings page. Let's cut the extra animations and focus on a clean dashboard." },
        { speaker: "F", text: "Wait, shouldn't we add a leaderboard for daily streaks? Students love competing." },
        { speaker: "M", text: "Actually, last semester's survey showed leaderboards made weaker learners anxious. A private progress ring works much better." },
        { speaker: "F", text: "Good point, let's stick with the private tracker and run usability tests with ten freshmen on Wednesday." }
      ],
      questions: [
        { id: "q1", prompt: "1. Users felt confused on the __________ page.", answers: ["settings"], explain: "Cả 2 đồng ý người dùng bị rối ở settings page." },
        { id: "q2", prompt: "2. Both decide to remove extra __________.", answers: ["animations"], explain: "Cắt bớt animations (có -s)." },
        { id: "q3", prompt: "3. They reject leaderboards because they made learners __________.", answers: ["anxious"], explain: "Bẫy cô gái đề xuất leaderboard nhưng Nam bác bỏ bằng kết quả khảo sát." },
        { id: "q4", prompt: "4. Usability tests will be held on __________.", answers: ["wednesday"], explain: "Ngày kiểm thử: Wednesday." }
      ]
    },
    {
      id: "lab9", part: "Part 3", title: "Lab 9 (P3): Nghiên cứu Vi nhựa (Cam 19–20 style)",
      level: "Mức 6.0 · Thảo luận thí nghiệm khoa học",
      instruction: "ONE WORD ONLY",
      dialogue: [
        { speaker: "M", text: "Linh, why did our soil microplastics sample show lower numbers than expected?" },
        { speaker: "F", text: "I think our filter paper was too coarse, so tiny fibers slipped straight through. Dr. Minh suggested switching to glass filters." },
        { speaker: "M", text: "Should we collect fresh samples from the river bank?" },
        { speaker: "F", text: "No, our frozen samples from November are still fine. We just need to rewrite the methodology section before Friday's deadline." }
      ],
      questions: [
        { id: "q1", prompt: "1. Problem with old filter paper: too __________", answers: ["coarse"], explain: "Giấy lọc quá thô (coarse) làm sợi nhỏ lọt qua." },
        { id: "q2", prompt: "2. Dr. Minh recommends using __________ filters", answers: ["glass"], explain: "Đổi sang bộ lọc thủy tinh (glass filters)." },
        { id: "q3", prompt: "3. Existing samples from November are kept __________", answers: ["frozen"], explain: "Không lấy mẫu mới vì mẫu cũ vẫn đang frozen." },
        { id: "q4", prompt: "4. Section they must rewrite: __________", answers: ["methodology"], explain: "Phần cần viết lại trước thứ Sáu: methodology." }
      ]
    },
    {
      id: "lab10", part: "Part 4", title: "Lab 10 (P4): Bài giảng Giao thông Điện & Đô thị",
      level: "Mức 6.0 · Độc thoại học thuật + Signposting words",
      instruction: "ONE WORD ONLY",
      dialogue: [
        { speaker: "M", text: "Today's lecture examines how light electric vehicles are reshaping urban transport. Historically, narrow European streets favored bicycles; however, heavy lithium batteries made early electric scooters expensive and slow to recharge." },
        { speaker: "M", text: "Consequently, engineers introduced modular battery swapping. Instead of waiting four hours for a cable charge, riders exchange depleted packs at automated kiosks in under two minutes." },
        { speaker: "M", text: "Research shows this shift reduces delivery emissions significantly, although governments must still regulate street parking to avoid cluttering sidewalks." }
      ],
      questions: [
        { id: "q1", prompt: "1. Early electric scooters were slow to __________.", answers: ["recharge"], explain: "Nghe cụm 'slow to recharge' sau từ nối 'however'." },
        { id: "q2", prompt: "2. Riders swap empty batteries at automated __________.", answers: ["kiosks"], explain: "Danh từ số nhiều kiosks (có -s)." },
        { id: "q3", prompt: "3. Swapping significantly lowers delivery __________.", answers: ["emissions"], explain: "Từ khóa học thuật xuất hiện đều trong Cam 19–20: emissions." },
        { id: "q4", prompt: "4. Cities must regulate parking to keep __________ clear.", answers: ["sidewalks"], explain: "Tránh làm bừa bộn vỉa hè (sidewalks)." }
      ]
    }
  ],

  readingPassages: [
    {
      id: "rp1",
      title: "Passage 1 (Band 4.5–5.5): The Rise of Urban Vertical Farming",
      level: "Xu hướng Công nghệ & Đô thị · 10 câu (T/F/NG + ONE WORD ONLY)",
      paragraphs: [
        "A. Over the past decade, vertical farming—the practice of growing crops in vertically stacked layers indoors—has attracted growing attention from urban planners. Unlike traditional agriculture, which depends heavily on seasonal weather and vast stretches of rural farmland, indoor vertical farms control light, humidity, and temperature artificially. As a result, they can harvest fresh leafy greens year-round while using up to 90 percent less water than conventional fields.",
        "B. However, the industry still faces major economic hurdles. Because artificial LED lighting and climate-control systems demand substantial electricity, operating costs remain far higher than those of outdoor farming. Consequently, most commercial vertical farms focus on fast-growing, high-margin crops such as herbs and lettuce, rather than staple grains like rice or wheat, which require far more space and energy to cultivate.",
        "C. Beyond cost, critics point out that vertical farms contribute little to global calorie supply because they rarely grow protein-rich legumes or root vegetables. Supporters counter that placing farms inside vacant city warehouses cuts transport distances dramatically, meaning produce reaches supermarket shelves within hours of harvest and loses fewer nutrients during shipping.",
        "D. Looking ahead, researchers believe the technology will become more affordable as renewable energy prices fall and automated sensors reduce labor waste. Cities such as Singapore have already funded large-scale vertical projects to reduce their reliance on imported food, though experts agree that indoor farming is unlikely to replace traditional agriculture completely in the foreseeable future."
      ],
      questions: [
        { id: "q1", type: "tfng", prompt: "1. Vertical farms can only harvest crops during certain seasons.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: "FALSE", explain: "Đoạn A: 'harvest fresh leafy greens year-round' (quanh năm), trái ngược với 'only during certain seasons'." },
        { id: "q2", type: "tfng", prompt: "2. Indoor vertical farms consume significantly less water than traditional farms.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: "TRUE", explain: "Đoạn A: 'using up to 90 percent less water than conventional fields'." },
        { id: "q3", type: "tfng", prompt: "3. Running an indoor vertical farm is cheaper than outdoor farming.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: "FALSE", explain: "Đoạn B: 'operating costs remain far higher than those of outdoor farming'." },
        { id: "q4", type: "tfng", prompt: "4. Singapore currently produces over half of its vegetables in vertical farms.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: "NOT GIVEN", explain: "Đoạn D chỉ nói Singapore tài trợ dự án để giảm phụ thuộc nhập khẩu, không nhắc tỷ lệ 'over half'." },
        { id: "q5", type: "tfng", prompt: "5. Shorter transport routes help vertical-farm produce retain more nutrients.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: "TRUE", explain: "Đoạn C: 'cuts transport distances... loses fewer nutrients during shipping'." },
        { id: "q6", type: "gap", prompt: "6. High electricity demand comes mainly from climate control and LED __________. (ONE WORD)", answers: ["lighting"], explain: "Đoạn B: 'artificial LED lighting and climate-control systems'." },
        { id: "q7", type: "gap", prompt: "7. Staple foods like rice need too much space and __________ to grow indoors. (ONE WORD)", answers: ["energy"], explain: "Đoạn B: 'require far more space and energy to cultivate'." },
        { id: "q8", type: "gap", prompt: "8. Urban farms are sometimes built inside empty city __________. (ONE WORD)", answers: ["warehouses"], explain: "Đoạn C: 'vacant city warehouses' (empty = vacant)." },
        { id: "q9", type: "gap", prompt: "9. Cheaper __________ energy could lower future operating costs. (ONE WORD)", answers: ["renewable"], explain: "Đoạn D: 'as renewable energy prices fall'." },
        { id: "q10", type: "gap", prompt: "10. Experts believe vertical farming will not totally __________ outdoor farming soon. (ONE WORD)", answers: ["replace"], explain: "Đoạn D: 'unlikely to replace traditional agriculture completely'." }
      ],
      paraphraseTable: [
        { q: "traditional farms", text: "conventional fields / outdoor farming" },
        { q: "running costs", text: "operating costs" },
        { q: "empty", text: "vacant" },
        { q: "retain more nutrients", text: "loses fewer nutrients" },
        { q: "cheaper", text: "prices fall / more affordable" },
        { q: "soon", text: "in the foreseeable future" }
      ]
    },
    {
      id: "rp2",
      title: "Passage 2 (Band 5.0–6.0 · Cam 20 Trend): Procrastination & Stress",
      level: "Tâm lý học hành vi · 10 câu (Matching + T/F/NG + Gap-fill)",
      paragraphs: [
        "A. Procrastination is often misunderstood as simple laziness or poor time management. Psychological research over the past twenty years shows that delaying important tasks is primarily an emotional coping mechanism. When a student faces an intimidating assignment—such as writing an academic essay in a foreign language—the brain registers feelings of anxiety and self-doubt, prompting the person to seek immediate relief through distractions like short videos or tidying their desk.",
        "B. Paradoxically, this brief emotional relief carries a steep hidden cost. According to studies on stress and human judgment, leaving tasks until the final hours triggers acute anxiety and sleep deprivation. Exhausted brains lose impulse control and rely on subjective judgment rather than careful analysis, leading to careless errors in spelling, logic, and data interpretation.",
        "C. Researchers have also examined why digital environments worsen procrastination. Modern software platforms are engineered to deliver instant gratification—likes, alerts, and endless feeds—which compete directly with slow, demanding cognitive tasks. Switching between browser tabs repeatedly induces cognitive overload, making it far harder to re-enter deep concentration.",
        "D. Fortunately, practical behavioral interventions can break this cycle. Breaking a daunting task into tiny, non-threatening first steps—for example, committing to read just one paragraph or write for ten minutes—lowers the emotional barrier to starting. Once momentum begins, feelings of competence replace initial dread, gradually building long-term psychological resilience."
      ],
      questions: [
        { id: "q1", type: "mcq", prompt: "1. According to Paragraph A, procrastination is mainly caused by:", options: ["A. lack of intelligence", "B. difficulty managing negative emotions", "C. having too many hobbies"], answer: "B. difficulty managing negative emotions", explain: "Đoạn A khẳng định trì hoãn là 'emotional coping mechanism' để né lo âu/tự ti." },
        { id: "q2", type: "mcq", prompt: "2. What happens when students rush work at the last minute (Paragraph B)?", options: ["A. Their focus becomes sharper", "B. Stress impairs careful judgment", "C. They sleep longer afterward"], answer: "B. Stress impairs careful judgment", explain: "Đoạn B: mệt mỏi khiến mất kiểm soát và dựa vào đánh giá chủ quan thay vì phân tích kỹ." },
        { id: "q3", type: "mcq", prompt: "3. Which paragraph explains how phone notifications drain deep focus?", options: ["A. Paragraph A", "B. Paragraph B", "C. Paragraph C", "D. Paragraph D"], answer: "C. Paragraph C", explain: "Đoạn C phân tích 'instant gratification' và chuyển tab gây 'cognitive overload'." },
        { id: "q4", type: "mcq", prompt: "4. Which paragraph offers a concrete solution to overcome starting anxiety?", options: ["A. Paragraph A", "B. Paragraph B", "C. Paragraph C", "D. Paragraph D"], answer: "D. Paragraph D", explain: "Đoạn D gợi ý chia nhỏ bước bắt đầu 10 phút hoặc 1 đoạn." },
        { id: "q5", type: "tfng", prompt: "5. Procrastination happens purely because people do not know how to use a calendar.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: "FALSE", explain: "Đoạn A: coi đó là chỉ do quản lý thời gian kém là 'misunderstood'." },
        { id: "q6", type: "tfng", prompt: "6. Short-term distractions immediately eliminate all future exam stress.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: "FALSE", explain: "Đoạn B: nó chỉ giải tỏa tạm thời ('brief relief') và kéo theo hệ quả căng thẳng nặng hơn." },
        { id: "q7", type: "tfng", prompt: "7. Men procrastinate more frequently than women.", options: ["TRUE", "FALSE", "NOT GIVEN"], answer: "NOT GIVEN", explain: "Bài viết không hề so sánh giới tính nam và nữ." },
        { id: "q8", type: "gap", prompt: "8. Exhausted brains lose __________ control when making decisions. (ONE WORD)", answers: ["impulse"], explain: "Đoạn B: 'lose impulse control'." },
        { id: "q9", type: "gap", prompt: "9. Jumping rapidly across browser tabs produces __________ overload. (ONE WORD)", answers: ["cognitive"], explain: "Đoạn C: 'induces cognitive overload'." },
        { id: "q10", type: "gap", prompt: "10. Starting with ten minutes helps build psychological __________. (ONE WORD)", answers: ["resilience"], explain: "Đoạn D: 'building long-term psychological resilience'." }
      ],
      paraphraseTable: [
        { q: "negative emotions", text: "anxiety and self-doubt" },
        { q: "rush work at the last minute", text: "leaving tasks until the final hours" },
        { q: "drain deep focus", text: "harder to re-enter deep concentration" },
        { q: "purely", text: "simply / primarily" },
        { q: "eliminate", text: "brief relief (opposite)" },
        { q: "jumping rapidly", text: "switching repeatedly" }
      ]
    },
    {
      id: "rp3",
      title: "Passage 3 (Band 5.5–6.5 · Cam 19–20 Trend): Ecological Restoration",
      level: "Sinh thái & Bảo tồn · 10 câu (Y/N/NG + MCQ + Summary)",
      paragraphs: [
        "A. For centuries, conservation efforts focused almost exclusively on protecting untouched wilderness areas from human entry. In recent decades, however, ecologists have shifted toward active ecological restoration—deliberately repairing damaged habitats such as drained wetlands, overgrazed hillsides, and polluted river basins.",
        "B. One striking lesson from recent rewilding projects, including efforts to bring disease-resistant elm trees back to Britain and protect flightless kakapo parrots in New Zealand, is that single-species rescues rarely succeed in isolation. Plants, soil fungi, pollinators, and predators form tightly linked webs; restoring one missing link often triggers unexpected recovery across the entire food chain.",
        "C. Yet restoration carries fierce debates. Removing invasive species such as rats or non-native shrubs is expensive and sometimes unpopular with local residents who have grown accustomed to altered landscapes. Furthermore, climate shifts mean an ecosystem cannot always return to its exact historical baseline; scientists must sometimes select hardy native varieties capable of surviving hotter summers.",
        "D. Even with these constraints, empirical evidence confirms that restored coastal marshes absorb storm surges far more cheaply than concrete seawalls, while healthy forest floors prevent soil erosion and lock away atmospheric carbon. When local communities gain economic stakes through eco-tourism or sustainable forestry, ecological recovery becomes self-sustaining."
      ],
      questions: [
        { id: "q1", type: "tfng", prompt: "1. Modern conservation focuses solely on keeping humans out of pristine nature.", options: ["YES", "NO", "NOT GIVEN"], answer: "NO", explain: "Đoạn A: trước đây là vậy, nhưng gần đây đã chuyển sang 'active ecological restoration'." },
        { id: "q2", type: "tfng", prompt: "2. Protecting a single endangered species without its surrounding habitat often fails.", options: ["YES", "NO", "NOT GIVEN"], answer: "YES", explain: "Đoạn B: 'single-species rescues rarely succeed in isolation'." },
        { id: "q3", type: "tfng", prompt: "3. Local residents always welcome the removal of invasive plants and animals.", options: ["YES", "NO", "NOT GIVEN"], answer: "NO", explain: "Đoạn C: việc loại bỏ loài xâm lấn 'sometimes unpopular with local residents'." },
        { id: "q4", type: "tfng", prompt: "4. Restoring elm trees in Britain cost more than protecting New Zealand parrots.", options: ["YES", "NO", "NOT GIVEN"], answer: "NOT GIVEN", explain: "Bài có nhắc cả hai dự án nhưng không so sánh chi phí giữa chúng." },
        { id: "q5", type: "mcq", prompt: "5. Why can't damaged ecosystems always return to their exact past state (Paragraph C)?", options: ["A. Scientists lack historical maps", "B. Changing climate requires more heat-tolerant species", "C. Concrete walls block sunlight"], answer: "B. Changing climate requires more heat-tolerant species", explain: "Đoạn C: biến đổi khí hậu khiến phải chọn giống chịu nóng tốt hơn." },
        { id: "q6", type: "mcq", prompt: "6. According to Paragraph D, what makes ecological recovery last long-term?", options: ["A. Banning all tourists", "B. Giving local people economic benefits", "C. Replacing wetlands with highways"], answer: "B. Giving local people economic benefits", explain: "Đoạn D: khi cộng đồng có lợi ích kinh tế từ du lịch sinh thái/lâm nghiệp bền vững." },
        { id: "q7", type: "gap", prompt: "7. Insects and soil __________ are connected with plants in food webs. (ONE WORD)", answers: ["fungi"], explain: "Đoạn B: 'Plants, soil fungi, pollinators...'." },
        { id: "q8", type: "gap", prompt: "8. Restored coastal wetlands protect shores against storm __________. (ONE WORD)", answers: ["surges"], explain: "Đoạn D: 'absorb storm surges' (marshes = wetlands)." },
        { id: "q9", type: "gap", prompt: "9. Healthy forest ground helps prevent __________ erosion. (ONE WORD)", answers: ["soil"], explain: "Đoạn D: 'prevent soil erosion'." },
        { id: "q10", type: "gap", prompt: "10. Forests also absorb carbon from the atmosphere, supported by __________ evidence. (ONE WORD)", answers: ["empirical"], explain: "Đoạn D: 'empirical evidence confirms...'." }
      ],
      paraphraseTable: [
        { q: "keeping humans out", text: "protecting wilderness from human entry" },
        { q: "alone / without habitat", text: "in isolation" },
        { q: "always welcome", text: "sometimes unpopular (opposite)" },
        { q: "wetlands", text: "marshes" },
        { q: "economic benefits", text: "economic stakes" }
      ]
    }
  ],

  writingPrompts: [
    {
      id: "wt1", taskType: "Task 1", badge: "Line Graph · 20p · ≥ 150 chữ",
      title: "Tỷ lệ sinh viên dùng công cụ AI trong học tập (2018–2026)",
      prompt: "The line graph below shows the percentage of university students using AI study tools regularly across three majors (IT, Business, and Humanities) between 2018 and 2026. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
      visualType: "svg-line",
      chartTitle: "Students Using AI Study Tools (%) · 2018–2026",
      series: [
        { name: "IT Students", color: "#c2410c", values: [18, 26, 48, 74, 88] },
        { name: "Business", color: "#0369a1", values: [10, 15, 32, 54, 68] },
        { name: "Humanities", color: "#15803d", values: [5, 8, 18, 35, 49] }
      ],
      labels: ["2018", "2020", "2022", "2024", "2026"],
      targetVocab: ["upward trend", "skyrocket / surge", "overtake", "account for", "in contrast", "reach a peak of"],
      outline: [
        "Intro: Paraphrase đề (The line graph compares the proportion of undergraduates in three disciplines who regularly adopted AI tools from 2018 to 2026).",
        "Overview: Cả 3 ngành đều tăng mạnh (nhất là sau 2022); sinh viên IT luôn dẫn đầu ở mọi mốc năm.",
        "Body 1 (2018–2022): Nêu mốc khởi đầu 2018 (IT 18%, Business 10%, Humanities 5%) và đà tăng vừa tới 2022.",
        "Body 2 (2022–2026): Bước nhảy vọt lên 88% (IT), 68% (Business) và gần một nửa 49% (Humanities) vào 2026."
      ],
      sampleEssay: `The line graph compares the proportion of university students across three academic majors—IT, Business, and Humanities—who regularly used AI study tools between 2018 and 2026.\n\nOverall, AI adoption experienced a dramatic upward trend across all three groups over the eight-year period, particularly after 2022. Throughout the entire timeframe, IT students consistently recorded the highest usage rates.\n\nIn 2018, AI tools were relatively uncommon on campus, with only 18% of IT majors using them regularly, compared to 10% in Business and just 5% in Humanities. Usage grew moderately over the next four years, reaching nearly half of IT students (48%) and roughly a third of Business students (32%) by 2022, while Humanities rose to 18%.\n\nBetween 2022 and 2026, adoption accelerated sharply. The figure for IT learners surged to 74% in 2024 before peaking at 88% in 2026. Similarly, Business student usage more than doubled from 32% to 68%, while Humanities climbed steadily to nearly half (49%) by the end of the period.`
    },
    {
      id: "wt2", taskType: "Task 1", badge: "Bar Chart · 20p · ≥ 150 chữ",
      title: "Phương tiện đi lại của sinh viên tại Đà Nẵng & Hà Nội (2025)",
      prompt: "The bar chart compares the percentages of university commuters using four types of transport (Motorbike, Bus, Electric Bike, and Walking) in Da Nang and Hanoi in 2025. Summarize the main features and make comparisons.",
      visualType: "svg-bar",
      chartTitle: "Student Commute Share (%) · 2025",
      categories: ["Motorbike", "Bus", "Electric Bike", "Walking"],
      groups: [
        { name: "Đà Nẵng", color: "#c2410c", values: [54, 14, 22, 10] },
        { name: "Hà Nội", color: "#0369a1", values: [42, 34, 16, 8] }
      ],
      targetVocab: ["most popular mode", "account for", "more than double", "whereas / while", "least common"],
      outline: [
        "Intro: The bar chart illustrates the transport preferences of university commuters in Da Nang and Hanoi in 2025.",
        "Overview: Xe máy phổ biến nhất ở cả 2 thành phố; khác biệt lớn nhất là xe buýt ở Hà Nội cao hơn gấp đôi Đà Nẵng.",
        "Body 1: So sánh Motorbike (54% vs 42%) và Bus (14% vs 34%).",
        "Body 2: So sánh Electric Bike (22% vs 16%) và Walking (thấp nhất: 10% vs 8%)."
      ],
      sampleEssay: `The bar chart illustrates the proportion of university students using four modes of transport in Da Nang and Hanoi in 2025.\n\nOverall, motorbikes remained the dominant way to commute in both cities, whereas walking was the least common choice. Notably, public buses were far more popular in Hanoi than in Da Nang, while electric bikes had a larger share in Da Nang.\n\nMotorbikes accounted for over half of all student journeys in Da Nang at 54%, compared to 42% in Hanoi. In contrast, buses served 34% of Hanoi students—more than double the 14% recorded in Da Nang, likely reflecting Hanoi's denser transit network.\n\nRegarding greener alternatives, 22% of commuters in Da Nang chose electric bikes, noticeably higher than the 16% seen in Hanoi. Walking represented the smallest share in both locations, with just 10% in Da Nang and 8% in Hanoi.`
    },
    {
      id: "wt3", taskType: "Task 1", badge: "Table · 20p · ≥ 150 chữ",
      title: "Thời gian tự học tiếng Anh & Band điểm trung bình theo nhóm tuổi",
      prompt: "The table below shows weekly self-study hours, primary learning tools, and average IELTS band scores across four learner groups in 2025. Summarize the main features and make comparisons.",
      visualType: "table",
      headers: ["Nhóm học viên", "Giờ tự học/tuần", "Công cụ chính", "Band TB"],
      rows: [
        ["THPT (16–18)", "6.5 giờ", "Sách giấy + Lớp thêm", "5.0"],
        ["Sinh viên (19–22)", "10.5 giờ", "App + Đề Cambridge online", "6.0"],
        ["Người đi làm (23–30)", "5.0 giờ", "Podcast + Nói AI buổi tối", "5.5"],
        ["Trên 30 tuổi", "4.0 giờ", "Gia sư 1-1 cuối tuần", "5.5"]
      ],
      targetVocab: ["allocate time to", "achieve the highest score", "despite", "by contrast", "average"],
      outline: [
        "Intro: Paraphrase bảng số liệu về 4 nhóm tuổi, giờ tự học và band điểm.",
        "Overview: Nhóm sinh viên học nhiều giờ nhất (10.5h) và đạt band cao nhất (6.0); nhóm trên 30 tuổi học ít giờ nhất.",
        "Body 1: So sánh giờ học và điểm của Sinh viên (10.5h -> 6.0) với THPT (6.5h -> 5.0).",
        "Body 2: Nhóm đi làm (5h) và trên 30 tuổi (4h) cùng đạt 5.5 nhờ cách học tối ưu."
      ],
      sampleEssay: `The table compares four age groups of English learners in terms of weekly self-study hours, main study methods, and average IELTS band scores in 2025.\n\nOverall, university students dedicated the most time to self-study and achieved the highest average score. Interestingly, working adults and learners over 30 outperformed high schoolers despite studying fewer hours.\n\nUniversity learners aged 19 to 22 spent 10.5 hours per week using apps and online Cambridge tests, resulting in an average band of 6.0. By contrast, high school students studied 6.5 hours weekly with textbooks and extra classes, yet averaged only 5.0.\n\nMeanwhile, workers aged 23 to 30 allocated 5.0 hours per week to podcasts and evening AI speaking practice, matching the 5.5 band achieved by learners over 30 who studied 4.0 hours with weekend tutors.`
    },
    {
      id: "wt4", taskType: "Task 1", badge: "Bar Comparison · 20p · ≥ 150 chữ",
      title: "Nguồn sản xuất điện tại một quốc gia (2000 vs 2025)",
      prompt: "The chart compares electricity generation by source (Coal, Natural Gas, Hydropower, and Solar/Wind) in one country in 2000 and 2025. Summarize the main features.",
      visualType: "svg-bar",
      chartTitle: "Electricity Generation Share (%) · 2000 vs 2025",
      categories: ["Coal", "Natural Gas", "Hydro", "Solar/Wind"],
      groups: [
        { name: "Năm 2000", color: "#586170", values: [52, 24, 20, 4] },
        { name: "Năm 2025", color: "#15803d", values: [26, 28, 18, 28] }
      ],
      targetVocab: ["halve / drop by half", "remain relatively stable", "surge sevenfold", "fossil fuels", "renewable energy"],
      outline: [
        "Intro: So sánh tỷ trọng các nguồn điện năm 2000 và 2025.",
        "Overview: Than đá giảm một nửa, trong khi Năng lượng mặt trời/gió tăng vọt 7 lần ngang hàng với Khí tự nhiên.",
        "Body 1: Coal (52% -> 26%) và Hydropower ổn định nhẹ (20% -> 18%).",
        "Body 2: Solar/Wind bứt phá từ 4% lên 28%, đuổi kịp Natural Gas (24% -> 28%)."
      ],
      sampleEssay: `The bar chart compares the percentages of electricity produced from four sources in a country in 2000 and 2025.\n\nOverall, reliance on coal declined dramatically over the 25-year period, whereas solar and wind energy expanded rapidly to become a leading power source alongside natural gas.\n\nIn 2000, coal generated over half of the nation's electricity at 52%, but this figure halved to 26% by 2025. Over the same span, hydropower remained relatively stable, edging down slightly from 20% to 18%.\n\nConversely, renewable output from solar and wind experienced a sevenfold surge, climbing from a mere 4% in 2000 to 28% in 2025. Natural gas also saw modest growth, rising from 24% to 28% and tying with solar and wind at the top.`
    },
    {
      id: "wt5", taskType: "Task 2", badge: "Discuss Both Views · 40p · ≥ 250 chữ (Forecast 2026)",
      title: "AI thay đổi bản chất công việc (Technology & AI)",
      prompt: "Some people believe that artificial intelligence will fundamentally change the nature of work and replace many jobs. Others argue that its impact has been exaggerated. Discuss both views and give your own opinion.",
      targetVocab: ["a double-edged sword", "automate repetitive tasks", "labor displacement", "keep pace with", "in the foreseeable future"],
      outline: [
        "Intro: Paraphrase 2 luồng ý kiến + Nêu rõ quan điểm cân bằng (AI sẽ thay thế việc lặp lại, nhưng tạo việc mới và cần con người kiểm soát).",
        "Body 1 (Quan điểm 1 — AI thay đổi mạnh): Tự động hóa tác vụ lặp lại (nhập liệu, code mẫu), gây xáo trộn lao động trình độ thấp.",
        "Body 2 (Quan điểm 2 + Ý kiến cá nhân): Tác động bị thổi phồng ở các nghề đòi hỏi phán đoán, đồng cảm, kiến trúc hệ thống phức tạp; giải pháp là học kỹ năng mới.",
        "Conclusion: Tóm gọn 2 mặt và khẳng định AI là công cụ hỗ trợ con người."
      ],
      sampleEssay: `Artificial intelligence is rapidly entering modern workplaces, sparking debate over its long-term impact. While some argue that AI will completely transform employment and replace human workers, others believe these fears are overstated. In my view, AI will automate routine tasks rather than eliminate the need for human judgment.\n\nOn the one hand, there are valid reasons why many fear widespread labor displacement. AI tools can now automate repetitive tasks—such as data entry, basic translation, and simple coding—far faster and cheaper than humans. As businesses seek to cut costs and streamline workflows, entry-level positions that rely solely on routine procedures are genuinely at risk.\n\nOn the other hand, claims that AI will replace entire professions in the foreseeable future are somewhat exaggerated. Complex roles in healthcare, education, and software architecture demand empathy, ethical accountability, and creative problem-solving that algorithms lack. Instead of erasing work altogether, technological disruption historically shifts demand toward workers who know how to supervise and collaborate with new tools.\n\nIn conclusion, although AI is reshaping daily workflows and threatening repetitive jobs, its overall threat is often overstated. Employees who keep pace with emerging technology and develop critical thinking skills will remain indispensable.`
    },
    {
      id: "wt6", taskType: "Task 2", badge: "Agree / Disagree · 40p · ≥ 250 chữ (Forecast 2026)",
      title: "Kỹ năng xã hội quan trọng ngang bằng cấp (Work & Education)",
      prompt: "Many employers today believe that good social skills are as important as good academic qualifications to succeed in a job. To what extent do you agree or disagree?",
      targetVocab: ["academic performance", "soft skills", "collaborate with teammates", "bridge the gap between", "career prospects"],
      outline: [
        "Intro: Đồng ý hoàn toàn (strongly agree) rằng kỹ năng giao tiếp/làm nhóm quan trọng ngang bằng cấp.",
        "Body 1 (Vai trò bằng cấp): Chứng minh kiến thức nền và khả năng tự học kỷ luật để qua vòng lọc hồ sơ.",
        "Body 2 (Vai trò kỹ năng xã hội): Công việc thật đòi hỏi phối hợp nhóm, báo cáo khách hàng, giải quyết xung đột; thiếu kỹ năng mềm thì người giỏi chuyên môn vẫn khó thăng tiến.",
        "Conclusion: Khẳng định cần song hành cả hai để thành công bền vững."
      ],
      sampleEssay: `In a competitive job market, employers increasingly look beyond university transcripts when hiring graduates. I completely agree that strong social skills are just as vital for workplace success as formal academic qualifications.\n\nUndoubtedly, degrees and technical grades remain the foundation of many careers. Academic performance demonstrates that a candidate possesses core theoretical knowledge and the discipline to complete demanding coursework. In fields such as medicine or software engineering, employers cannot safely hire applicants who lack verified technical competence.\n\nHowever, qualifications alone rarely guarantee success once a person enters a real company. Modern projects require employees to collaborate with teammates, explain complex problems clearly to clients, and work calmly under pressure. A brilliant programmer who refuses to listen to feedback or communicate delays will quickly slow down an entire team, whereas a graduate with solid soft skills can bridge the gap between technical teams and users, significantly boosting their career prospects.\n\nIn conclusion, while academic credentials open the first door to employment, interpersonal skills determine how far a worker can grow. Universities should therefore combine rigorous technical study with teamwork and communication practice.`
    },
    {
      id: "wt7", taskType: "Task 2", badge: "Positive / Negative · 40p · ≥ 250 chữ (Forecast 2026)",
      title: "Sống một mình hoặc gia đình nhỏ ở đô thị (Society)",
      prompt: "In many cities today, people increasingly live alone or in small family units rather than in large extended families. Is this a positive or negative development?",
      targetVocab: ["extended family", "nuclear family", "live on one's own", "social isolation", "work-life balance"],
      outline: [
        "Intro: Xu hướng sống tách riêng mang lại cả mặt tích cực và tiêu cực, nhưng nhìn chung cân bằng (hoặc hơi nghiêng tích cực nếu biết giữ kết nối).",
        "Body 1 (Tích cực): Rèn tính tự lập tài chính, giảm xung đột thế hệ, linh hoạt theo cơ hội nghề nghiệp.",
        "Body 2 (Tiêu cực): Nguy cơ cô lập xã hội (social isolation), chi phí thuê nhà đắt đỏ (cost of living), thiếu hỗ trợ chăm sóc người già/trẻ nhỏ.",
        "Conclusion: Khẳng định cần tận dụng sự tự lập nhưng duy trì gắn kết gia đình."
      ],
      sampleEssay: `Across rapidly urbanizing cities, living alone or in small nuclear families has largely replaced the traditional extended family household. While this shift promotes personal independence, it also creates notable financial and emotional challenges.\n\nOn the positive side, living independently encourages self-reliance among young adults. Managing rent, cooking, and monthly bills teaches practical budgeting skills that students rarely learn while living with parents. Moreover, smaller households reduce daily friction caused by the generation gap, allowing young workers greater freedom to relocate for better career prospects.\n\nNevertheless, this trend carries clear drawbacks for both individuals and society. Without shared housing, rising living costs place heavy pressure on single earners, while busy schedules leave little time to care for aging relatives. More importantly, returning to an empty apartment every evening increases the risk of social isolation and acute stress when personal setbacks occur.\n\nIn summary, the rise of solo and small-family living offers valuable freedom but weakens traditional support networks. To make this trend truly positive, city dwellers must actively maintain civic engagement and regular contact with relatives.`
    },
    {
      id: "wt8", taskType: "Task 2", badge: "Causes & Solutions · 40p · ≥ 250 chữ (Health & Youth)",
      title: "Lối sống ít vận động & Căng thẳng ở người trẻ",
      prompt: "Many young adults today suffer from poor health due to sedentary lifestyles and high daily stress. What are the main causes of this problem, and what measures can be taken to solve it?",
      targetVocab: ["sedentary lifestyle", "hectic schedule", "detrimental to health", "alleviate daily stress", "public health campaign"],
      outline: [
        "Intro: Thực trạng người trẻ ngồi nhiều & stress cao đang báo động → Nêu sẽ phân tích 2 nguyên nhân và 2 giải pháp.",
        "Body 1 (Causes): (1) Học/làm việc gắn với màn hình máy tính 8–10 tiếng/ngày; (2) Nghiện giải trí tức thì (game/video ngắn) dẫn tới thiếu ngủ.",
        "Body 2 (Solutions): (1) Cá nhân đặt lịch nghỉ ngắn & đi bộ/thể thao 30p/ngày; (2) Trường học & thành phố mở rộng không gian xanh, sân thể thao miễn phí.",
        "Conclusion: Cần sự thay đổi từ cả thói quen cá nhân lẫn quy hoạch đô thị."
      ],
      sampleEssay: `In modern society, growing numbers of young people experience declining physical and mental well-being because of inactive routines and constant pressure. This essay will examine the key causes behind this issue and suggest practical ways to address it.\n\nTwo main factors explain why young adults are less active and more stressed than previous generations. First, university study and office work now require sitting in front of screens for hours, leaving little energy after a hectic schedule. Second, smartphones encourage instant gratification late at night, causing sleep deprivation that weakens both mood and impulse control the following day.\n\nSolving this problem requires action from both individuals and local authorities. At a personal level, students and workers should take short breaks every hour and allocate at least 30 minutes daily to outdoor exercise, which effectively alleviates stress. Meanwhile, governments and universities can invest in pedestrian-friendly campuses, free sports clubs, and public health campaigns to make active living convenient and affordable.\n\nIn conclusion, screen-heavy routines and poor sleep drive poor youth health, but combining disciplined daily habits with supportive urban green spaces can reverse this trend.`
    }
  ],

  speakingSets: [
    {
      id: "sp1", title: "Bộ đề 1: Typing vs Handwriting · Computer Problem · AI Study",
      p1: [
        "Do you prefer typing on a keyboard or writing by hand? Why?",
        "Did you write a lot by hand when you were at high school?",
        "Do you think handwriting will disappear completely in the future?"
      ],
      p2: "Describe a time when you had a problem using a computer or another electronic device. You should say: when it happened, what the problem was, how you fixed it, and how you felt about it.",
      p3: [
        "Why do some older people find it harder to adapt to modern technology?",
        "Do you think students rely too heavily on AI tools for their homework today?"
      ],
      sampleP2: `Last month, I ran into a frustrating technical issue right before submitting my Java software project at university. Around midnight, my laptop suddenly froze and refused to connect to the local database, even though the deadline was at eight the next morning. At first, I felt acute anxiety because I had not backed up my latest code. However, I took a short break to calm down, checked the error logs step by step, and narrowed down the root cause to a port conflict on my computer. After restarting the service and fixing the configuration, the program ran smoothly again. That experience taught me the importance of saving regular backups and staying calm under tight deadlines.`
    },
    {
      id: "sp2", title: "Bộ đề 2: Teachers · Childhood Dreams · Education Quality",
      p1: [
        "Do you have a favorite teacher from high school or university?",
        "Are you still in touch with any of your former teachers?",
        "What qualities do you think make a good teacher?"
      ],
      p2: "Describe a teacher who had a strong influence on your learning. You should say: who the teacher was, what subject they taught, what made their lessons special, and how they helped you.",
      p3: [
        "Can AI tutors ever completely replace human teachers in classrooms?",
        "Should universities focus more on practical skills or academic theory?"
      ],
      sampleP2: `I would like to talk about my object-oriented programming lecturer at VKU, who completely changed the way I approach studying. Instead of forcing us to rely on rote memorization from boring slides, he used a very practical pedagogical approach. Every week, he asked us to build small real-world applications and troubleshoot errors together in class. Whenever a student got stuck, he would foster independent inquiry by giving subtle hints rather than typing the answer for us. Thanks to his guidance, I gained practical exposure to real software workflows and stopped feeling afraid of complex bugs.`
    },
    {
      id: "sp3", title: "Bộ đề 3: Daily Routine & Crowded Places · Quiet Study Spot",
      p1: [
        "What does your typical weekday morning look like?",
        "Do you enjoy going to crowded places like shopping malls or markets?",
        "How do you usually unwind after a tiring day at school?"
      ],
      p2: "Describe a quiet place you like to go to study or relax. You should say: where it is, how often you go there, what you do there, and why you prefer it over crowded places.",
      p3: [
        "Why are green spaces becoming more important in overcrowded cities?",
        "Do people today have less work-life balance than in the past?"
      ],
      sampleP2: `One of my favorite quiet spots is the third-floor reading corner of our university library in Da Nang. Unlike noisy coffee shops or crowded streets downtown, the atmosphere there is calm and helps me concentrate on difficult English reading passages. I usually visit three times a week right after my morning lectures. When I sit by the large window overlooking the trees, I can stick to my daily routine without getting distracted by phone notifications or traffic congestion. Having a peaceful study environment truly alleviates my daily stress and boosts my productivity.`
    },
    {
      id: "sp4", title: "Bộ đề 4: Useful Invention · Technology & Society",
      p1: [
        "What piece of technology do you use most on a daily basis?",
        "Have you ever bought a gadget that you rarely used?",
        "How has technology changed the way you communicate with friends?"
      ],
      p2: "Describe a modern invention that has changed daily life in a positive way. You should say: what it is, how people use it, how it has improved life, and whether it has any downsides.",
      p3: [
        "Why do some new inventions quickly become widely adopted across society?",
        "Is technological disruption mostly positive or negative for young workers?"
      ],
      sampleP2: `I want to talk about cloud storage services, such as Google Drive, which have become an essential invention for university students. Instead of carrying heavy USB drives that easily break or get lost, learners can save notes, code, and documents online and open them from any laptop or phone. It has streamlined teamwork dramatically because teammates can edit the same report simultaneously from different places. Of course, it is a double-edged sword if users rely on weak passwords, which can pose a threat to privacy, yet overall its benefits clearly outweigh the drawbacks.`
    },
    {
      id: "sp5", title: "Bộ đề 5: Joint Decision · Living Independently & Society",
      p1: [
        "Do you prefer making big decisions alone or asking friends for advice?",
        "Who do you usually talk to when you feel stressed?",
        "Do you think young people today are more independent than before?"
      ],
      p2: "Describe an important joint decision you made with a friend or teammate. You should say: who you made it with, what the decision was, what difficulties you faced, and what the final outcome was.",
      p3: [
        "At what age should young adults start living on their own?",
        "How has online chatting affected face-to-face communication?"
      ],
      sampleP2: `A memorable joint decision I made was choosing the topic for our final Java programming project with my teammate last semester. Initially, we had two completely different ideas: I wanted to build a simple quiz tool, while he preferred a complex electric vehicle station manager. Rather than arguing, we had a calm face-to-face conversation to compare both options against our tight deadline. We eventually narrowed down the features and agreed to build the EV station manager with a clean, manageable scope. Making that joint decision taught us how to collaborate with teammates and compromise effectively.`
    },
    {
      id: "sp6", title: "Bộ đề 6: Tech & IT Internship Interview (Thực chiến CNTT)",
      p1: [
        "What are you majoring in, and why did you choose that field?",
        "What programming language or tool are you currently practicing?",
        "What are your career plans after graduating from university?"
      ],
      p2: "Describe a software project or technical problem you are proud of solving. You should say: what the project does, what tools you used, what bug or challenge you overcame, and what you learned.",
      p3: [
        "What matters more for a junior software developer: technical degrees or soft skills?",
        "How will AI change entry-level software engineering jobs in the next five years?"
      ],
      sampleP2: `Currently, I am building a desktop application called VKU EV Charging and Swap Manager using Java Swing and a MySQL database. The goal is to help station operators track battery swaps, calculate billing, and manage queues reliably. During development, my biggest challenge was separating the database queries from the user interface so the code would remain clean and scalable. When bugs appeared during testing, I checked the stack traces and worked step by step to troubleshoot the error. This project gave me hands-on experience and prepared me well to apply for an internship next year.`
    }
  ],

  voiceLessons: [
    {
      id: "v1", title: "Bài 1: Chữa nuốt âm cuối (Ending Sounds)",
      focus: "/s/ · /z/ · /t/ · /d/ · /ɪd/ · /k/ · /p/",
      rule: "Người Việt hay bỏ phụ âm cuối làm mất cả điểm Ngữ pháp lẫn Phát âm. Phải bật nhẹ hơi rõ ở cuối từ.",
      drills: [
        { text: "She works on three projects, fixes bugs, and helps students.", ipa: "/wɜːks/ · /ˈprɒdʒ.ekts/ · /ˈfɪk.sɪz/ · /helps/ · /ˈstjuː.dənts/", note: "Bật rõ -ks, -ts, -ɪz, -ps" },
        { text: "I worked late and needed a good laptop.", ipa: "/wɜːkt/ · /ˈniː.dɪd/ · /ɡʊd/ · /ˈlæp.tɒp/", note: "worked đọc /t/, needed đọc /ɪd/" }
      ]
    },
    {
      id: "v2", title: "Bài 2: Trọng âm từ (Word Stress)",
      focus: "Cao – To – Dài đúng âm tiết nhấn",
      rule: "Danh từ 2 âm tiết nhấn âm 1; động từ 2 âm tiết nhấn âm 2; -tion/-ic nhấn trước nó; -y/-gy/-ty nhấn âm 3 từ cuối.",
      drills: [
        { text: "University students need modern technology and useful information.", ipa: "/ˌjuː.nɪˈvɜː.sə.ti/ · /tekˈnɒl.ə.dʒi/ · /ˌɪn.fəˈmeɪ.ʃən/", note: "Nhấn mạnh VER, NOL, MA" },
        { text: "We should improve our daily project work.", ipa: "/ɪmˈpruːv/ · /ˈprɒdʒ.ekt/", note: "improve (V) nhấn 2; project (N) nhấn 1" }
      ]
    },
    {
      id: "v3", title: "Bài 3: Nguyên âm ngắn vs Nguyên âm dài",
      focus: "/ɪ/ vs /iː/ · /ʊ/ vs /uː/ · /æ/ vs /e/",
      rule: "Đọc sai độ dài nguyên âm làm người nghe nhầm sang từ khác (live vs leave, full vs fool, bad vs bed).",
      drills: [
        { text: "I live near the beach and leave early to eat.", ipa: "/lɪv/ vs /liːv/ · /biːtʃ/ · /iːt/", note: "live ngắn; leave và eat kéo dài" },
        { text: "That bad app crashed right before bedtime.", ipa: "/bæd/ · /æp/ vs /ˈbed.taɪm/", note: "bad/app mở rộng hàm lai a-e" }
      ]
    },
    {
      id: "v4", title: "Bài 4: Bốn phụ âm gió (/θ/ /ð/ /ʃ/ /tʃ/)",
      focus: "Đặt lưỡi giữa 2 răng & Chu môi thổi hơi",
      rule: "Không đọc /θ/ thành 'thờ' Việt và /ð/ thành 'dờ' Việt. Đưa nhẹ đầu lưỡi chạm mép răng trên rồi thổi hơi.",
      drills: [
        { text: "I think that this method helps both of them.", ipa: "/θɪŋk/ · /ðæt/ · /ðɪs/ · /ˈmeθ.əd/ · /bəʊθ/", note: "think/method/both không rung; that/this/them rung" },
        { text: "The teacher checked the information machine.", ipa: "/ˈtiː.tʃər/ · /tʃekt/ · /məˈʃiːn/", note: "Phân biệt /tʃ/ (teacher) và /ʃ/ (machine)" }
      ]
    },
    {
      id: "v5", title: "Bài 5: Ngữ điệu lên/xuống & Ngắt cụm",
      focus: "Đọc theo cụm 3–5 từ có nhịp thở",
      rule: "Hơi lên giọng cuối vế mở đầu và hạ giọng dứt khoát ở cuối câu khẳng định.",
      drills: [
        { text: "When I have free time, I usually listen to music, read tech blogs, and unwind.", ipa: "Ngắt: / time, / music, / blogs, /", note: "Lên nhẹ ở time, music, blogs; hạ giọng ở unwind" },
        { text: "To be honest, coding on a laptop is much faster than writing by hand.", ipa: "Ngắt: / honest, / laptop / hand.", note: "Nhấn vào faster và by hand" }
      ]
    },
    {
      id: "v6", title: "Bài 6: Nối âm cơ bản (Linking)",
      focus: "Phụ âm cuối + Nguyên âm đầu",
      rule: "Nối liền phụ âm cuối sang nguyên âm đầu từ tiếp theo để câu nói mượt và tăng điểm Fluency.",
      drills: [
        { text: "I ran into a technical issue while working on an app.", ipa: "ra-nin-tu-wə · wor-kin-on-ən-æp", note: "Nối ran_into_a và working_on_an_app" },
        { text: "Students rely on a lot of online tools.", ipa: "re-ly-o-nə · lɒ-təv", note: "Nối on_a và lot_of" }
      ]
    }
  ],

  upgradeMap: [
    { weak: "very good", better: "beneficial / effective / rewarding" },
    { weak: "very bad", better: "detrimental / harmful / counterproductive" },
    { weak: "very busy", better: "have a hectic schedule" },
    { weak: "very tired", better: "feel exhausted / drained" },
    { weak: "very important", better: "vital / crucial / play a key role" },
    { weak: "big problem", better: "major hurdle / pressing issue" },
    { weak: "a lot of", better: "a great deal of / numerous / countless" },
    { weak: "i think", better: "from my perspective / in my view" },
    { weak: "like to", better: "be keen on / be really into" }
  ],

  prompts: [
    {
      id: "p1", title: "Prompt 1: IELTS Speaking Part 1 Examiner (5–10p)", tag: "Ngắt ngắn dưới 60 từ",
      content: `Act as a strict IELTS Speaking Examiner. My current level is Band 4.0 and my target is Band 5.5–6.0.
Ask ONE Part 1 question at a time and wait for my spoken answer. Keep turns under 60 words.
After each answer: (1) point out 1 ending-sound or grammar error, (2) give 1 natural Band 6.0 version of my idea, (3) tell me to repeat it once. Start with Typing vs Handwriting.`
    },
    {
      id: "p2", title: "Prompt 2: IELTS Speaking Part 2 Cue Card (10p)", tag: "Nói liền 1.5–2 phút",
      content: `Let's practice IELTS Speaking Part 2. Give me ONE current 2026 Cue Card (e.g., computer problem or joint decision).
Say "Your 1-minute prep starts now" and wait until I say "Ready". Do NOT interrupt for 2 minutes until I say "I'm done".
Then grade strictly on Fluency, Vocabulary, Grammar, Pronunciation and rewrite a clean Band 6.0 version (~150 words) of my story.`
    },
    {
      id: "p3", title: "Prompt 3: IELTS Speaking Part 3 O.R.E.C (10p)", tag: "Tư duy phản biện",
      content: `Act as an IELTS Part 3 Examiner. Train me to answer with O.R.E.C (Opinion, Reason, Example, Contrast).
Ask ONE question about AI, urban life, or social skills. If my answer is under 3 sentences, push with "Why?". Correct my top 2 mistakes and show a 3-sentence Band 6.5 model.`
    },
    {
      id: "p4", title: "Prompt 4: Tech & Career Interview (Dân CNTT)", tag: "Phỏng vấn thực chiến",
      content: `Roleplay as a senior software engineer interviewing an IT student in Vietnam. Ask ONE question at a time about my Java OOP / MySQL project or debugging.
Keep turns under 50 words. Whenever I translate word-for-word from Vietnamese, pause briefly, give the natural workplace phrase, let me repeat it, and continue.`
    }
  ]
};
