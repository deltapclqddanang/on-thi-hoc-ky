window.ED_Q_CH6_8 = [
  {
    "id": "ed6_01",
    "ch": 6,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "Why are Silicon (Si) and Germanium (Ge) NOT used to manufacture high-efficiency LEDs or Laser Diodes?",
    "promptVi": "Tại sao Silicon (Si) và Germanium (Ge) KHÔNG được dùng để chế tạo LED hoặc Diode Laser hiệu suất cao?",
    "optionsEn": [
      "They are insulators with zero free electrons",
      "They have an indirect bandgap, so recombination releases energy mostly as heat (phonons) rather than photons",
      "Their forward voltage is above 50 V",
      "They cannot form a pn junction"
    ],
    "optionsVi": [
      "Chúng là chất cách điện không có electron tự do",
      "Chúng là bán dẫn vùng cấm gián tiếp (indirect bandgap), nên tái hợp giải phóng năng lượng chủ yếu thành nhiệt (phonon) thay vì photon",
      "Điện áp thuận của chúng lớn hơn 50 V",
      "Chúng không thể tạo tiếp giáp pn"
    ],
    "answer": 1,
    "explain": "Si và Ge thuộc nhóm IV có vùng cấm gián tiếp (cực tiểu vùng dẫn lệch động lượng k so với cực đại vùng hóa trị), bắt buộc cần phonon khi tái hợp nên hiệu suất phát quang rất kém. LED/Laser phải dùng bán dẫn vùng cấm trực tiếp như GaAs, GaN, InP.",
    "terms": "Indirect Bandgap (Si, Ge) · Phonon · Direct Bandgap (GaAs, GaN, InP)",
    "ref": "Slide Ch 6 OPTOELECTRON · Floyd Ch 3–4"
  },
  {
    "id": "ed6_02",
    "ch": 6,
    "kind": "calc",
    "diff": "easy",
    "promptEn": "A compound semiconductor has a direct bandgap energy E_g = 2.0 eV. What is the approximate wavelength λ of the emitted photons?",
    "promptVi": "Một bán dẫn hợp chất vùng cấm trực tiếp có độ rộng vùng cấm E_g = 2.0 eV. Bước sóng λ của photon phát ra xấp xỉ bằng bao nhiêu?",
    "optionsEn": [
      "310 nm (UV)",
      "620 nm (Red-Orange)",
      "1240 nm (IR)",
      "2480 nm (Mid-IR)"
    ],
    "optionsVi": [
      "310 nm (Tử ngoại)",
      "620 nm (Đỏ–Cam)",
      "1240 nm (Hồng ngoại)",
      "2480 nm (Trung hồng ngoại)"
    ],
    "answer": 1,
    "explain": "Dùng công thức chuẩn: λ(nm) = 1240 / E_g(eV) = 1240 / 2.0 = 620 nm (nằm trong phổ nhìn thấy 380–780 nm, màu đỏ–cam).",
    "terms": "λ(nm) = 1240 / E_g(eV) · Visible spectrum (380–780 nm)",
    "ref": "Slide Ch 6 OPTOELECTRON"
  },
  {
    "id": "ed6_03",
    "ch": 6,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "What is the physical process by which a forward-biased LED emits photons when electrons recombine with holes?",
    "promptVi": "Quá trình vật lý trong đó LED phân cực thuận phát ra photon khi electron tái hợp với lỗ trống được gọi là gì?",
    "optionsEn": [
      "Electroluminescence",
      "Photovoltaic effect",
      "Avalanche multiplication",
      "Thermionic emission"
    ],
    "optionsVi": [
      "Phát quang điện (Electroluminescence)",
      "Hiệu ứng quang điện",
      "Nhân dòng thác lũ",
      "Phát xạ nhiệt điện tử"
    ],
    "answer": 0,
    "explain": "Electroluminescence (phát quang điện) là quá trình giải phóng photon khi electron từ vùng dẫn rơi xuống tái hợp với lỗ trống ở vùng hóa trị dưới tác dụng của dòng phân cực thuận.",
    "terms": "Electroluminescence · Forward-biased LED · Recombination",
    "ref": "Floyd Ch 3–4"
  },
  {
    "id": "ed6_04",
    "ch": 6,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "How are most modern commercial White LEDs constructed?",
    "promptVi": "Hầu hết các đèn LED trắng (White LED) thương mại hiện nay được chế tạo theo nguyên lý nào?",
    "optionsEn": [
      "Using pure Silicon doped with Boron",
      "A reverse-biased Zener diode emitting white noise",
      "A blue GaN/InGaN LED chip coated with a yellow phosphor layer",
      "An infrared GaAs LED paired with a red plastic lens"
    ],
    "optionsVi": [
      "Dùng Silicon tinh khiết pha tạp Bo",
      "Một diode Zener phân cực ngược phát nhiễu trắng",
      "Một chip LED GaN/InGaN phát ánh sáng xanh lam phủ lớp bột huỳnh quang (phosphor) màu vàng",
      "Một LED hồng ngoại GaAs gắn thấu kính đỏ"
    ],
    "answer": 2,
    "explain": "Ánh sáng xanh lam từ chip GaN kích thích lớp phosphor vàng phát sáng; sự pha trộn ánh sáng xanh lam + vàng tạo cảm giác ánh sáng trắng đối với mắt người.",
    "terms": "White LED · Blue GaN chip · Yellow phosphor",
    "ref": "Floyd Ch 3–4 · Slide Ch 6 OPTOELECTRON"
  },
  {
    "id": "ed6_05",
    "ch": 6,
    "kind": "calc",
    "diff": "easy",
    "promptEn": "A blue LED has V_F = 3.2 V at I_F = 20 mA and is powered from a 12 V DC supply. What current-limiting resistor R_LIMIT is required?",
    "promptVi": "Một LED xanh lam có V_F = 3.2 V tại I_F = 20 mA, cấp nguồn 12 V DC. Cần mắc điện trở hạn dòng R_LIMIT bằng bao nhiêu?",
    "optionsEn": [
      "160 Ω",
      "565 Ω",
      "440 Ω",
      "600 Ω"
    ],
    "optionsVi": [
      "160 Ω",
      "565 Ω",
      "440 Ω",
      "600 Ω"
    ],
    "answer": 2,
    "explain": "R_LIMIT = (V_BIAS - V_F) / I_F = (12 - 3.2) / 0.020 = 8.8 / 0.020 = 440 Ω. (Lưu ý bẫy: KHÔNG dùng V_F = 0.7 V! Nếu dùng 0.7 V sẽ ra sai 565 Ω).",
    "terms": "LED Forward Voltage V_F (1.2–3.4 V) · R_LIMIT = (V_BIAS - V_F) / I_F",
    "ref": "Floyd Ch 3–4"
  },
  {
    "id": "ed6_06",
    "ch": 6,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "Why is the external quantum efficiency (η_ext) of an LED always lower than its internal quantum efficiency (η_int)?",
    "promptVi": "Tại sao hiệu suất lượng tử ngoại (η_ext) của LED luôn nhỏ hơn hiệu suất lượng tử nội (η_int)?",
    "optionsEn": [
      "Because electrons are reflected back into the power supply",
      "Because η_ext is defined only for infrared light",
      "Because LEDs operate under reverse bias",
      "Because many internally generated photons suffer total internal reflection at the semiconductor-air interface and self-absorption"
    ],
    "optionsVi": [
      "Vì các electron bị phản xạ ngược về nguồn điện",
      "Vì η_ext chỉ áp dụng cho tia hồng ngoại",
      "Vì LED hoạt động ở chế độ phân cực ngược",
      "Vì nhiều photon sinh ra bên trong bị phản xạ nội toàn phần tại mặt tiếp giáp bán dẫn–không khí và bị hấp thụ ngược"
    ],
    "answer": 3,
    "explain": "Chiết suất của bán dẫn (n ≈ 3.5) lớn hơn nhiều so với không khí (n = 1) nên góc tới hạn nhỏ; phần lớn photon đập vào mặt biên bị phản xạ nội toàn phần và tự hấp thụ → η_ext = η_int · η_extraction < η_int.",
    "terms": "Internal vs External Quantum Efficiency · Total internal reflection",
    "ref": "Slide Ch 6 OPTOELECTRON"
  },
  {
    "id": "ed6_07",
    "ch": 6,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "In Quantum Dots (1–12 nm semiconductor nanocrystals), how does particle size affect the emitted light color?",
    "promptVi": "Ở chấm lượng tử (Quantum Dots kích thước 1–12 nm), kích thước hạt ảnh hưởng thế nào đến màu ánh sáng phát ra?",
    "optionsEn": [
      "Smaller dots have a wider bandgap and emit shorter-wavelength (blue) light; larger dots emit red light",
      "Larger dots emit blue light and smaller dots emit infrared",
      "Color depends only on forward current, not particle size",
      "All quantum dots emit only green light"
    ],
    "optionsVi": [
      "Hạt càng nhỏ thì vùng cấm càng rộng, phát ánh sáng bước sóng ngắn (xanh lam); hạt lớn phát màu đỏ",
      "Hạt lớn phát màu xanh lam còn hạt nhỏ phát hồng ngoại",
      "Màu sắc chỉ phụ thuộc dòng thuận, không phụ thuộc kích thước hạt",
      "Mọi chấm lượng tử đều chỉ phát màu xanh lục"
    ],
    "answer": 0,
    "explain": "Hiệu ứng giam cầm lượng tử (quantum confinement): hạt càng nhỏ → khoảng cách mức năng lượng E_g càng rộng → bước sóng λ = 1240/E_g càng ngắn (dịch về phía xanh lam/tím).",
    "terms": "Quantum Dots · Quantum Confinement · Smaller = Blue, Larger = Red",
    "ref": "Floyd Ch 3–4"
  },
  {
    "id": "ed6_08",
    "ch": 6,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "In which biasing mode does a high-speed photodiode operate for fiber-optic receivers, and why?",
    "promptVi": "Photodiode tốc độ cao dùng trong đầu thu cáp quang hoạt động ở chế độ phân cực nào và tại sao?",
    "optionsEn": [
      "Forward-biased to maximize recombination",
      "Photovoltaic mode (zero-biased) to maximize junction capacitance",
      "Photoconductive mode (reverse-biased) to widen the depletion region, reduce junction capacitance C_j, and maximize speed & linearity",
      "Breakdown mode with zero external load"
    ],
    "optionsVi": [
      "Phân cực thuận để tối đa hóa tái hợp",
      "Chế độ quang điện (không phân cực) để tăng điện dung tiếp giáp",
      "Chế độ dẫn quang (Photoconductive — phân cực ngược) giúp mở rộng vùng nghèo, giảm điện dung C_j, tăng tốc độ và độ tuyến tính",
      "Chế độ đánh thủng không tải ngoài"
    ],
    "answer": 2,
    "explain": "Chế độ Photoconductive (phân cực ngược) mở rộng vùng nghèo → giảm C_j → hằng số thời gian RC rất nhỏ (tốc độ cỡ ns) và tuyến tính cao theo cường độ sáng.",
    "terms": "Photoconductive Mode · Reverse Bias · Low C_j · High speed",
    "ref": "Floyd Ch 3–4 · Slide Ch 6 OPTOELECTRON"
  },
  {
    "id": "ed6_09",
    "ch": 6,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "What is 'Dark Current' (I_dark) in a reverse-biased photodiode?",
    "promptVi": "'Dòng tối' (Dark Current – I_dark) trong photodiode phân cực ngược là gì?",
    "optionsEn": [
      "The maximum photocurrent under bright sunlight",
      "The small thermally generated reverse leakage current when no light strikes the junction (E = 0)",
      "The forward current required to turn on an LED",
      "The current that flows only when illuminated by infrared light"
    ],
    "optionsVi": [
      "Dòng quang cực đại dưới ánh nắng mạnh",
      "Dòng rò ngược rất nhỏ sinh ra do nhiệt khi KHÔNG có ánh sáng chiếu vào tiếp giáp (E = 0)",
      "Dòng thuận cần để bật sáng LED",
      "Dòng chỉ chảy khi chiếu tia hồng ngoại"
    ],
    "answer": 1,
    "explain": "Khi không có ánh sáng chiếu vào (E = 0), vẫn có một dòng rò ngược rất nhỏ do các cặp hạt tải thiểu số sinh ra bởi nhiệt độ — gọi là Dark Current.",
    "terms": "Dark Current (I_dark) · Reverse leakage · Zero irradiance",
    "ref": "Floyd Ch 3–4"
  },
  {
    "id": "ed6_10",
    "ch": 6,
    "kind": "calc",
    "diff": "medium",
    "promptEn": "A reverse-biased photodiode has V_R = 10 V. In the dark, I_dark = 2 nA; under illumination, I_λ = 25 µA. What are its dark resistance and illuminated resistance?",
    "promptVi": "Một photodiode phân cực ngược V_R = 10 V. Trong tối I_dark = 2 nA; khi chiếu sáng I_λ = 25 µA. Điện trở tối và điện trở khi chiếu sáng là bao nhiêu?",
    "optionsEn": [
      "R_dark = 5 MΩ, R_light = 400 Ω",
      "R_dark = 5 GΩ, R_light = 400 kΩ",
      "R_dark = 500 MΩ, R_light = 40 kΩ",
      "R_dark = 2 GΩ, R_light = 250 kΩ"
    ],
    "optionsVi": [
      "R_dark = 5 MΩ, R_light = 400 Ω",
      "R_dark = 5 GΩ, R_light = 400 kΩ",
      "R_dark = 500 MΩ, R_light = 40 kΩ",
      "R_dark = 2 GΩ, R_light = 250 kΩ"
    ],
    "answer": 1,
    "explain": "R_dark = V_R / I_dark = 10 / (2×10⁻⁹) = 5×10⁹ Ω = 5 GΩ. R_light = V_R / I_λ = 10 / (25×10⁻⁶) = 4×10⁵ Ω = 400 kΩ. Khi chiếu sáng, điện trở ngược giảm mạnh!",
    "terms": "Reverse resistance R_R = V_R / I_λ · Dark resistance",
    "ref": "Floyd Ch 3–4"
  },
  {
    "id": "ed6_11",
    "ch": 6,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "What is the purpose of the Intrinsic (i) layer sandwiched between p+ and n+ in a PIN Photodiode?",
    "promptVi": "Mục đích của lớp bán dẫn thuần Intrinsic (i) kẹp giữa lớp p+ và n+ trong PIN Photodiode là gì?",
    "optionsEn": [
      "To expand the photon absorption region and drastically reduce junction capacitance C_j for GHz-level bandwidth",
      "To produce internal avalanche current gain M ≫ 1",
      "To allow the diode to emit coherent laser light",
      "To increase dark current intentionally"
    ],
    "optionsVi": [
      "Để mở rộng thể tích hấp thụ photon và giảm cực nhỏ điện dung tiếp giáp C_j nhằm đạt băng thông hàng GHz",
      "Để tạo hệ số nhân dòng thác lũ nội tại M ≫ 1",
      "Để diode phát ra tia laser kết hợp",
      "Để cố tình tăng dòng tối"
    ],
    "answer": 0,
    "explain": "Lớp i (Intrinsic) mở rộng vùng nghèo ra toàn bộ bề dày lớp i → tăng xác suất hấp thụ photon đồng thời tăng khoảng cách hai bản tụ tiếp giáp nên C_j giảm rất nhỏ → tốc độ chuyển mạch hàng GHz.",
    "terms": "PIN Photodiode · Intrinsic (i) layer · Ultra-low C_j · GHz bandwidth",
    "ref": "Slide Ch 6 OPTOELECTRON · Floyd Ch 3–4"
  },
  {
    "id": "ed6_12",
    "ch": 6,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "Which photodetector offers the highest internal sensitivity for detecting extremely weak long-haul optical signals via impact ionization?",
    "promptVi": "Linh kiện tách sóng quang nào cho độ nhạy nội tại cao nhất để thu tín hiệu quang cực yếu cự ly xa nhờ cơ chế va chạm ion hóa?",
    "optionsEn": [
      "Avalanche Photodiode (APD)",
      "PIN Photodiode",
      "Standard pn Solar Cell",
      "Organic LED (OLED)"
    ],
    "optionsVi": [
      "Diode quang thác lũ (APD – Avalanche Photodiode)",
      "PIN Photodiode",
      "Pin mặt trời pn thông thường",
      "OLED"
    ],
    "answer": 0,
    "explain": "APD phân cực ngược rất cao sát ngưỡng đánh thủng thác lũ → hạt tải quang sinh va chạm ion hóa tạo hệ số nhân dòng nội tại M ≫ 1, đạt độ nhạy cao nhất trong các loại photodiode.",
    "terms": "Avalanche Photodiode (APD) · Impact ionization · Multiplication factor M",
    "ref": "Slide Ch 6 OPTOELECTRON"
  },
  {
    "id": "ed6_13",
    "ch": 6,
    "kind": "calc",
    "diff": "medium",
    "promptEn": "A photodiode receives optical power P_opt = 0.5 mW at λ = 850 nm (0.85 µm) with quantum efficiency η = 80%. What are its responsivity R and photocurrent I_ph?",
    "promptVi": "Một photodiode nhận công suất quang tới P_opt = 0.5 mW ở bước sóng λ = 850 nm (0.85 µm) với hiệu suất lượng tử η = 80%. Độ nhạy quang R và dòng quang sinh I_ph bằng bao nhiêu?",
    "optionsEn": [
      "R ≈ 1.17 A/W, I_ph ≈ 585 µA",
      "R ≈ 0.548 A/W, I_ph ≈ 274 µA",
      "R ≈ 0.274 A/W, I_ph ≈ 137 µA",
      "R ≈ 0.80 A/W, I_ph ≈ 400 µA"
    ],
    "optionsVi": [
      "R ≈ 1.17 A/W, I_ph ≈ 585 µA",
      "R ≈ 0.548 A/W, I_ph ≈ 274 µA",
      "R ≈ 0.274 A/W, I_ph ≈ 137 µA",
      "R ≈ 0.80 A/W, I_ph ≈ 400 µA"
    ],
    "answer": 1,
    "explain": "R ≈ η · λ(µm) / 1.24 = 0.80 × 0.85 / 1.24 ≈ 0.548 A/W. Suy ra I_ph = R · P_opt = 0.548 × 0.5 mW = 0.274 mA = 274 µA.",
    "terms": "Responsivity R ≈ η·λ(µm)/1.24 · I_ph = R · P_opt",
    "ref": "Slide Ch 6 OPTOELECTRON"
  },
  {
    "id": "ed6_14",
    "ch": 6,
    "kind": "calc",
    "diff": "medium",
    "promptEn": "A solar panel has V_oc = 20 V, I_sc = 5 A, V_mp = 16 V, and I_mp = 4.5 A. What is its Fill Factor (FF)?",
    "promptVi": "Một tấm pin mặt trời có V_oc = 20 V, I_sc = 5 A, V_mp = 16 V và I_mp = 4.5 A. Hệ số điền đầy (Fill Factor – FF) bằng bao nhiêu?",
    "optionsEn": [
      "0.64 (64%)",
      "0.72 (72%)",
      "0.80 (80%)",
      "0.90 (90%)"
    ],
    "optionsVi": [
      "0.64 (64%)",
      "0.72 (72%)",
      "0.80 (80%)",
      "0.90 (90%)"
    ],
    "answer": 1,
    "explain": "P_max = V_mp · I_mp = 16 × 4.5 = 72 W. FF = P_max / (V_oc · I_sc) = 72 / (20 × 5) = 72 / 100 = 0.72 (72%).",
    "terms": "Fill Factor FF = (V_mp · I_mp) / (V_oc · I_sc) · Maximum Power Point (MPP)",
    "ref": "Slide Ch 6 OPTOELECTRON · Floyd GreenTech"
  },
  {
    "id": "ed6_15",
    "ch": 6,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "When the operating temperature of a crystalline Silicon solar cell increases significantly on a very hot day, what happens to V_oc, P_max, and efficiency η?",
    "promptVi": "Khi nhiệt độ hoạt động của pin mặt trời Silicon tăng cao vào ngày nắng gắt, điều gì xảy ra với V_oc, công suất cực đại P_max và hiệu suất η?",
    "optionsEn": [
      "V_oc increases sharply and efficiency doubles",
      "I_sc rises slightly, but V_oc drops significantly (~ -2 mV/°C), causing overall P_max and efficiency η to DECREASE",
      "Both V_oc and I_sc stay completely unaffected by temperature",
      "I_sc drops to zero while V_oc rises to 5 V"
    ],
    "optionsVi": [
      "V_oc tăng mạnh và hiệu suất tăng gấp đôi",
      "I_sc chỉ tăng rất nhẹ nhưng V_oc sụt giảm mạnh (~ -2 mV/°C), làm tổng công suất P_max và hiệu suất η GIẢM",
      "Cả V_oc và I_sc hoàn toàn không bị ảnh hưởng bởi nhiệt độ",
      "I_sc tụt về 0 còn V_oc tăng lên 5 V"
    ],
    "answer": 1,
    "explain": "Bẫy thi kinh điển về Solar Cell: Pin mặt trời cần ánh sáng mạnh nhưng KHÔNG thích nhiệt độ cao! Nhiệt tăng làm dòng bão hòa ngược I_0 tăng vọt → V_oc sụt mạnh → P_max và η giảm rõ rệt.",
    "terms": "Solar Cell temperature effect · V_oc drops · Efficiency decreases",
    "ref": "Floyd GreenTech · Slide Ch 6 OPTOELECTRON"
  },
  {
    "id": "ed6_16",
    "ch": 6,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "How should individual solar cells be connected in a panel to increase output VOLTAGE while keeping current unchanged?",
    "promptVi": "Để tăng ĐIỆN ÁP đầu ra mà giữ nguyên dòng điện của tấm pin mặt trời, cần ghép các tế bào quang điện (solar cells) theo kiểu nào?",
    "optionsEn": [
      "In parallel",
      "Short-circuited",
      "Reverse-biased in series",
      "In series"
    ],
    "optionsVi": [
      "Ghép song song",
      "Nối ngắn mạch",
      "Ghép nối tiếp ngược cực",
      "Ghép nối tiếp"
    ],
    "answer": 3,
    "explain": "Ghép nối tiếp (Series) cộng dồn điện áp (V_out = N·V_cell, dòng giữ nguyên); ghép song song (Parallel) cộng dồn dòng điện (I_out = M·I_cell, áp giữ nguyên).",
    "terms": "Series connection (adds voltage) · Parallel connection (adds current)",
    "ref": "Floyd GreenTech"
  },
  {
    "id": "ed6_17",
    "ch": 6,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "What is the fundamental physical difference between light emitted by a Laser Diode and light emitted by an LED?",
    "promptVi": "Khác biệt vật lý căn bản giữa ánh sáng phát ra từ Diode Laser và ánh sáng từ LED là gì?",
    "optionsEn": [
      "Laser emits incoherent broad-spectrum light via spontaneous emission; LED emits coherent light",
      "Both emit identical coherent light with the same spectral width",
      "Laser works only under reverse bias; LED works under forward bias",
      "Laser emits coherent, monochromatic light via stimulated emission; LED emits incoherent, broader-spectrum light via spontaneous emission"
    ],
    "optionsVi": [
      "Laser phát sáng không kết hợp phổ rộng bằng phát xạ tự phát; LED phát sáng kết hợp",
      "Cả hai phát sáng kết hợp hoàn toàn giống nhau",
      "Laser chỉ làm việc phân cực ngược; LED làm việc phân cực thuận",
      "Laser phát sáng kết hợp, đơn sắc (coherent, monochromatic) bằng bức xạ kích thích; LED phát sáng không kết hợp phổ rộng hơn bằng phát xạ tự phát"
    ],
    "answer": 3,
    "explain": "LED dựa trên phát xạ tự phát (spontaneous emission → incoherent, Δλ ~ 30–50 nm); Laser Diode dựa trên bức xạ kích thích (stimulated emission → coherent, monochromatic, Δλ ~ 0.1–2 nm).",
    "terms": "Stimulated Emission · Coherent · Monochromatic · Spontaneous Emission · Incoherent",
    "ref": "Floyd Ch 3–4 · Slide Ch 6 OPTOELECTRON"
  },
  {
    "id": "ed6_18",
    "ch": 6,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "How does a Laser Diode behave when its forward current I_F is positive but BELOW the threshold current (0 < I_F < I_th)?",
    "promptVi": "Diode Laser hoạt động như thế nào khi dòng phân cực thuận dương nhưng còn DƯỚI dòng ngưỡng (0 < I_F < I_th)?",
    "optionsEn": [
      "It operates like an ordinary LED, emitting incoherent spontaneous light",
      "It emits absolutely zero photons (completely dark)",
      "It immediately suffers avalanche breakdown",
      "It emits its maximum coherent laser beam"
    ],
    "optionsVi": [
      "Nó hoạt động giống một LED thông thường, phát ánh sáng không kết hợp do phát xạ tự phát",
      "Hoàn toàn không phát ra bất kỳ photon nào (tối đen)",
      "Nó lập tức bị đánh thủng thác lũ",
      "Nó phát chùm laser kết hợp mạnh nhất"
    ],
    "answer": 0,
    "explain": "Bẫy thi rất hay gặp: Dưới ngưỡng I_th, sự phát xạ tự phát vẫn xảy ra nên Laser Diode phát sáng như LED thường (incoherent). Chỉ khi I_F ≥ I_th (đạt nghịch đảo mật độ vượt suy hao hộp cộng hưởng) mới phát tia laser kết hợp.",
    "terms": "Threshold Current (I_th) · Below I_th acts as LED · Population Inversion",
    "ref": "Floyd Ch 3–4 · Slide Ch 6 OPTOELECTRON"
  },
  {
    "id": "ed6_19",
    "ch": 6,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "What is 'Population Inversion' in a Laser Diode?",
    "promptVi": "Trạng thái 'Nghịch đảo mật độ' (Population Inversion) trong Diode Laser là gì?",
    "optionsEn": [
      "Reversing the anode and cathode leads",
      "Having more electrons in the higher excited energy state (N_2) than in the lower energy state (N_1)",
      "Converting an n-type wafer into a p-type wafer",
      "Making the depletion region wider than the optical cavity"
    ],
    "optionsVi": [
      "Đảo ngược hai cực Anode và Cathode",
      "Trạng thái số điện tử ở mức năng lượng kích thích cao (N_2) nhiều hơn ở mức thấp (N_1)",
      "Biến phiến bán dẫn loại n thành loại p",
      "Làm vùng nghèo rộng hơn hộp cộng hưởng quang"
    ],
    "answer": 1,
    "explain": "Để bức xạ kích thích thắng được sự hấp thụ, số hạt ở trạng thái kích thích cao phải vượt trạng thái thấp (N_2 > N_1) — gọi là nghịch đảo mật độ (Population Inversion), tạo ra bằng dòng bơm thuận lớn.",
    "terms": "Population Inversion (N_2 > N_1) · Optical Resonant Cavity",
    "ref": "Slide Ch 6 OPTOELECTRON"
  },
  {
    "id": "ed6_20",
    "ch": 6,
    "kind": "calc",
    "diff": "medium",
    "promptEn": "A phototransistor with β_DC = 150 receives light that generates a base photocurrent I_λ = 20 µA. What is the collector output current I_C, and how does its switching speed compare to a photodiode?",
    "promptVi": "Một phototransistor có β_DC = 150 nhận ánh sáng sinh ra dòng cực gốc quang sinh I_λ = 20 µA. Dòng ngõ ra I_C bằng bao nhiêu và tốc độ đóng cắt của nó so với photodiode ra sao?",
    "optionsEn": [
      "I_C = 20 µA; identical speed to a photodiode",
      "I_C = 3.0 mA; much faster switching speed than a PIN photodiode",
      "I_C = 3.0 mA; slower switching speed than a photodiode",
      "I_C = 0.13 µA; faster than an APD"
    ],
    "optionsVi": [
      "I_C = 20 µA; tốc độ giống hệt photodiode",
      "I_C = 3.0 mA; tốc độ đóng cắt nhanh hơn nhiều so với PIN photodiode",
      "I_C = 3.0 mA; tốc độ đóng cắt chậm hơn photodiode",
      "I_C = 0.13 µA; nhanh hơn APD"
    ],
    "answer": 2,
    "explain": "I_C = β_DC · I_λ = 150 × 20 µA = 3000 µA = 3.0 mA. Nhờ khuếch đại β_DC, Phototransistor cho dòng lớn hơn Photodiode hàng trăm lần nhưng điện dung C_cb lớn + hiệu ứng Miller khiến tốc độ đáp ứng CHẬM hơn nhiều.",
    "terms": "Phototransistor · I_C = β_DC · I_λ · Higher sensitivity, slower speed",
    "ref": "Floyd Ch 4–6 · Slide Ch 6 OPTOELECTRON"
  },
  {
    "id": "ed6_21",
    "ch": 6,
    "kind": "calc",
    "diff": "medium",
    "promptEn": "An optocoupler (optoisolator) produces an output collector current change ΔI_C = 12 mA when the input IR LED forward current changes by ΔI_F = 15 mA. What is its Current Transfer Ratio (CTR) and primary circuit purpose?",
    "promptVi": "Một bộ cách ly quang (optocoupler) tạo độ biến thiên dòng ra ΔI_C = 12 mA khi dòng vào IR LED thay đổi ΔI_F = 15 mA. Tỷ số truyền đạt dòng (CTR) và mục đích chính của nó là gì?",
    "optionsEn": [
      "CTR = 20%; storing digital images",
      "CTR = 125%; increasing supply voltage from 5 V to 220 V",
      "CTR = 180%; acting as a solar power generator",
      "CTR = 80%; electrical (galvanic) isolation between low-voltage control and high-voltage/noisy circuits"
    ],
    "optionsVi": [
      "CTR = 20%; lưu trữ hình ảnh số",
      "CTR = 125%; tăng điện áp nguồn từ 5 V lên 220 V",
      "CTR = 180%; phát điện năng lượng mặt trời",
      "CTR = 80%; cách ly điện hoàn toàn (galvanic isolation) giữa mạch điều khiển áp thấp và mạch công suất/nhiễu cao"
    ],
    "answer": 3,
    "explain": "CTR = (ΔI_C / ΔI_F) × 100% = (12 / 15) × 100% = 80%. Optocoupler truyền tín hiệu bằng tia sáng bên trong vỏ kín để cách ly điện hoàn toàn (galvanic isolation), chống vòng lặp mass và bảo vệ thiết bị y tế/vi điều khiển.",
    "terms": "Optocoupler / Optoisolator · CTR = (ΔI_C / ΔI_F)×100% · Galvanic Isolation",
    "ref": "Floyd Ch 4–6 · Slide Ch 6 OPTOELECTRON"
  },
  {
    "id": "ed6_22",
    "ch": 6,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "What refractive-index condition between Core (n_1) and Cladding (n_2) enables Total Internal Reflection inside an optical fiber?",
    "promptVi": "Điều kiện chiết suất giữa lõi (Core – n_1) và lớp vỏ phản xạ (Cladding – n_2) để xảy ra phản xạ toàn phần trong sợi cáp quang là gì?",
    "optionsEn": [
      "n_1 < n_2",
      "n_1 = n_2",
      "n_2 = 0",
      "n_1 > n_2"
    ],
    "optionsVi": [
      "n_1 < n_2",
      "n_1 = n_2",
      "n_2 = 0",
      "n_1 > n_2"
    ],
    "answer": 3,
    "explain": "Ánh sáng truyền trong lõi sợi quang (Core) chỉ phản xạ toàn phần (Total Internal Reflection) khi chiết suất lõi lớn hơn chiết suất lớp vỏ phản xạ: n_1 > n_2.",
    "terms": "Optical Fiber · Core (n_1) > Cladding (n_2) · Total Internal Reflection",
    "ref": "Slide Ch 6 OPTOELECTRON"
  },
  {
    "id": "ed6_23",
    "ch": 6,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "Which semiconductor alloy and wavelength window are widely used for low-loss fiber-optic communication?",
    "promptVi": "Hợp chất bán dẫn và cửa sổ bước sóng nào được dùng rộng rãi trong truyền thông cáp quang suy hao thấp?",
    "optionsEn": [
      "Pure Silicon at 400 nm",
      "Germanium at 200 nm (deep UV)",
      "InGaAsP / InGaAs at near-infrared wavelengths ~1.3 µm (1300 nm) and 1.55 µm (1550 nm)",
      "GaP at 550 nm (green)"
    ],
    "optionsVi": [
      "Silicon tinh khiết ở 400 nm",
      "Germanium ở 200 nm (tử ngoại sâu)",
      "Hợp chất InGaAsP / InGaAs ở vùng cận hồng ngoại ~1.3 µm (1300 nm) và 1.55 µm (1550 nm)",
      "GaP ở 550 nm (xanh lục)"
    ],
    "answer": 2,
    "explain": "Theo slide Chương 6, các hợp chất AlGaAs, InGaAs và InGaAsP chế tạo LED/Laser ở cửa sổ cận hồng ngoại ~1.3 µm và 1.55 µm nơi sợi quang thủy tinh có suy hao và tán sắc nhỏ nhất.",
    "terms": "InGaAsP · Fiber-optic windows (1.3 µm, 1.55 µm)",
    "ref": "Slide Ch 6 OPTOELECTRON"
  },
  {
    "id": "ed6_24",
    "ch": 6,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "How does a CCD (Charge-Coupled Device) capture and read out an optical image?",
    "promptVi": "Linh kiện ghép điện tích CCD (Charge-Coupled Device) ghi nhận và đọc dữ liệu hình ảnh quang học như thế nào?",
    "optionsEn": [
      "An array of MOS capacitors stores photo-generated charge packets in potential wells and shifts them sequentially via multi-phase clocks to an output readout circuit",
      "It emits laser pulses onto photographic film",
      "It uses mechanical mirrors to scan a single photodiode",
      "It amplifies thermal dark current with a Darlington pair"
    ],
    "optionsVi": [
      "Một mảng tụ MOS lưu các gói điện tích quang sinh trong giếng thế rồi dịch chuyển tuần tự theo xung đồng hồ nhiều pha ra mạch đọc",
      "Nó bắn tia laser lên phim ảnh",
      "Nó dùng gương cơ khí quét qua một photodiode duy nhất",
      "Nó khuếch đại dòng tối bằng cặp Darlington"
    ],
    "answer": 0,
    "explain": "CCD là mảng 2D các tụ MOS: photon tạo gói điện tích tỷ lệ độ sáng từng pixel, lưu trong giếng thế và truyền nối tiếp (charge transfer) dưới xung nhịp nhiều pha đến mạch đọc đầu ra.",
    "terms": "CCD (Charge-Coupled Device) · MOS capacitor array · Charge transfer",
    "ref": "Slide Ch 6 OPTOELECTRON"
  },
  {
    "id": "ed6_25",
    "ch": 6,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "What is an LASCR (Light-Activated SCR), and when is its light sensitivity maximized?",
    "promptVi": "LASCR (Light-Activated SCR) là gì và độ nhạy sáng của nó đạt cực đại khi nào?",
    "optionsEn": [
      "A 2-layer diode; maximized when reverse-biased at 1 V",
      "A type of solar cell; maximized in complete darkness",
      "A voltage regulator; maximized when Gate is shorted to Anode",
      "A 4-layer p-n-p-n latching thyristor triggered into conduction by incident light; sensitivity is maximized when the Gate terminal is left open"
    ],
    "optionsVi": [
      "Diode 2 lớp; đạt cực đại khi phân cực ngược 1 V",
      "Một loại pin mặt trời; đạt cực đại trong bóng tối",
      "Bộ ổn áp; đạt cực đại khi nối tắt Gate với Anode",
      "Thyristor chốt 4 lớp p-n-p-n kích dẫn bằng ánh sáng; độ nhạy quang cực đại khi chân Gate để hở"
    ],
    "answer": 3,
    "explain": "LASCR là SCR kích dẫn bằng photon; gắn điện trở R_G giữa Gate–Cathode làm giảm độ nhạy quang, nên độ nhạy sáng đạt cực đại khi chân Gate để hở (open).",
    "terms": "LASCR (Light-Activated SCR) · 4-layer p-n-p-n · Open Gate = max sensitivity",
    "ref": "Floyd Ch 11 / Slide Ch 6 OPTOELECTRON"
  },
  {
    "id": "ed7_01",
    "ch": 7,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "For what portion of the input signal cycle does the transistor conduct in a Class A power amplifier?",
    "promptVi": "Trong bộ khuếch đại công suất chế độ A (Class A), transistor dẫn dòng trong bao nhiêu độ của chu kỳ tín hiệu vào?",
    "optionsEn": [
      "Less than 180°",
      "Exactly 180°",
      "The full 360°",
      "Slightly more than 180°"
    ],
    "optionsVi": [
      "Nhỏ hơn nhiều so với 180°",
      "Đúng 180°",
      "Toàn bộ chu kỳ 360°",
      "Hơi lớn hơn 180°"
    ],
    "answer": 2,
    "explain": "Góc dẫn dòng (Conduction Angle): Class A = 360°, Class B = 180°, Class AB > 180°, Class C ≪ 180°.",
    "terms": "Class A · 360° Conduction Angle",
    "ref": "Floyd Ch 7–1"
  },
  {
    "id": "ed7_02",
    "ch": 7,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "Where must the Q-point be placed on the AC load line of a Class A amplifier to achieve maximum unclipped output swing?",
    "promptVi": "Điểm làm việc tĩnh Q phải được đặt ở đâu trên đường tải xoay chiều (AC load line) của mạch Class A để đạt biên độ ra không xén cực đại?",
    "optionsEn": [
      "At cutoff (I_CQ = 0)",
      "At the exact center (midpoint) of the AC load line",
      "At saturation (V_CEQ = 0)",
      "Deep below cutoff"
    ],
    "optionsVi": [
      "Tại điểm ngắt (I_CQ = 0)",
      "Chính giữa (trung điểm) của đường tải xoay chiều (AC load line)",
      "Tại điểm bão hòa (V_CEQ = 0)",
      "Sâu dưới điểm ngắt"
    ],
    "answer": 1,
    "explain": "Đặt điểm Q chính giữa đường tải AC (Centered Q-point) cho phép bán kỳ dương và âm dao động đối xứng cực đại mà không bị xén ở vùng ngắt hay vùng bão hòa.",
    "terms": "Centered Q-Point · AC Load Line · Maximum unclipped swing",
    "ref": "Floyd Ch 7–1"
  },
  {
    "id": "ed7_03",
    "ch": 7,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "When does a Class A power transistor dissipate the MAXIMUM heat power?",
    "promptVi": "Transistor công suất trong mạch Class A tiêu tán nhiệt công suất LỚN NHẤT vào lúc nào?",
    "optionsEn": [
      "At maximum full-volume output signal",
      "Only during short negative peaks",
      "When there is NO input signal (quiescent condition, P_DQ = I_CQ · V_CEQ)",
      "When the power supply V_CC is turned off"
    ],
    "optionsVi": [
      "Khi mở tín hiệu ngõ ra ở biên độ cực đại",
      "Chỉ trong các đỉnh âm ngắn",
      "Khi KHÔNG có tín hiệu ngõ vào (trạng thái tĩnh: P_DQ = I_CQ · V_CEQ)",
      "Khi tắt nguồn cấp V_CC"
    ],
    "answer": 2,
    "explain": "Bẫy thi kinh điển của Floyd Ch 7: Ở Class A, công suất lấy từ nguồn DC gần như cố định. Khi có tín hiệu, một phần công suất được chuyển ra tải loa nên công suất tỏa nhiệt trên transistor GIẢM xuống; nóng nhất là lúc KHÔNG có tín hiệu!",
    "terms": "Class A Quiescent Power P_DQ = I_CQ·V_CEQ · Max dissipation at zero signal",
    "ref": "Floyd Ch 7–1"
  },
  {
    "id": "ed7_04",
    "ch": 7,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "What is the maximum theoretical efficiency of a capacitively coupled Class A power amplifier?",
    "promptVi": "Hiệu suất lý thuyết cực đại của mạch khuếch đại công suất Class A ghép tụ là bao nhiêu?",
    "optionsEn": [
      "10%",
      "25%",
      "78.5% (~79%)",
      "Nearly 100%"
    ],
    "optionsVi": [
      "10%",
      "25%",
      "78.5% (~79%)",
      "Tiệm cận 100%"
    ],
    "answer": 1,
    "explain": "P_out(max) = 0.5·I_CQ·V_CEQ, còn P_DC = I_CQ·V_CC = 2·I_CQ·V_CEQ ⇒ η_max = 0.5 / 2 = 0.25 = 25% (thực tế thường chỉ khoảng 10%).",
    "terms": "Class A Maximum Efficiency · 25% (capacitively coupled)",
    "ref": "Floyd Ch 7–1"
  },
  {
    "id": "ed7_05",
    "ch": 7,
    "kind": "calc",
    "diff": "medium",
    "promptEn": "A centered Class A amplifier operates at V_CEQ = 8 V and I_CQ = 0.5 A. What are its quiescent power dissipation P_DQ and maximum AC output power P_out(max)?",
    "promptVi": "Một mạch Class A có điểm Q chính giữa tại V_CEQ = 8 V và I_CQ = 0.5 A. Công suất tiêu tán tĩnh P_DQ và công suất xoay chiều cực đại ra tải P_out(max) là bao nhiêu?",
    "optionsEn": [
      "P_DQ = 2 W, P_out(max) = 1 W",
      "P_DQ = 4 W, P_out(max) = 4 W",
      "P_DQ = 4 W, P_out(max) = 2 W",
      "P_DQ = 8 W, P_out(max) = 2 W"
    ],
    "optionsVi": [
      "P_DQ = 2 W, P_out(max) = 1 W",
      "P_DQ = 4 W, P_out(max) = 4 W",
      "P_DQ = 4 W, P_out(max) = 2 W",
      "P_DQ = 8 W, P_out(max) = 2 W"
    ],
    "answer": 2,
    "explain": "P_DQ = I_CQ · V_CEQ = 0.5 × 8 = 4 W. Công suất AC cực đại (sóng sin không xén): P_out(max) = 0.5 · I_CQ · V_CEQ = 0.5 × 4 = 2 W.",
    "terms": "P_DQ = I_CQ·V_CEQ · P_out(max) = 0.5·I_CQ·V_CEQ",
    "ref": "Floyd Ch 7–1"
  },
  {
    "id": "ed7_06",
    "ch": 7,
    "kind": "calc",
    "diff": "medium",
    "promptEn": "A Common-Collector (Emitter-Follower) Class A power stage has R_in = 1.6 kΩ and drives an 8 Ω speaker load (A_v ≈ 1). What is its approximate power gain A_p?",
    "promptVi": "Tầng công suất Class A mắc cực thu chung (CC, A_v ≈ 1) có trở kháng vào R_in = 1.6 kΩ kéo tải loa 8 Ω. Độ lợi công suất A_p xấp xỉ bằng bao nhiêu?",
    "optionsEn": [
      "1",
      "20",
      "12,800",
      "200"
    ],
    "optionsVi": [
      "1",
      "20",
      "12,800",
      "200"
    ],
    "answer": 3,
    "explain": "A_p = A_v² · (R_in / R_L). Với mạch CC có A_v ≈ 1: A_p ≈ R_in / R_L = 1600 / 8 = 200.",
    "terms": "Power Gain A_p = A_v²·(R_in / R_L) · CC stage A_p ≈ R_in / R_L",
    "ref": "Floyd Ch 7–1"
  },
  {
    "id": "ed7_07",
    "ch": 7,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "How is a Class B power amplifier biased, and what is its conduction angle per transistor?",
    "promptVi": "Mạch khuếch đại công suất Class B được phân cực tại đâu và góc dẫn dòng của mỗi transistor là bao nhiêu?",
    "optionsEn": [
      "Midpoint of load line; 360°",
      "At cutoff (I_CQ = 0); 180° (half cycle)",
      "Slightly above cutoff; 200°",
      "At saturation; 90°"
    ],
    "optionsVi": [
      "Giữa đường tải; 360°",
      "Ngay tại điểm ngắt (I_CQ = 0); 180° (nửa chu kỳ)",
      "Ngay trên điểm ngắt; 200°",
      "Tại bão hòa; 90°"
    ],
    "answer": 1,
    "explain": "Class B phân cực ngay tại điểm ngắt (Cutoff), mỗi transistor trong cặp đẩy–kéo (Push-Pull) dẫn đúng 1 nửa chu kỳ (180°).",
    "terms": "Class B · Biased at Cutoff · 180° conduction · Push-Pull",
    "ref": "Floyd Ch 7–2"
  },
  {
    "id": "ed7_08",
    "ch": 7,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "What causes Crossover Distortion in a pure Class B push-pull amplifier?",
    "promptVi": "Nguyên nhân gây ra hiện tượng Méo xuyên tâm (Crossover Distortion) trong mạch đẩy–kéo Class B thuần là gì?",
    "optionsEn": [
      "The output load resistance R_L is too large",
      "Both transistors remain OFF while the input signal is between -0.7 V and +0.7 V (below the V_BE barrier potential)",
      "The power supply frequency is 60 Hz",
      "The LC tank circuit is out of tune"
    ],
    "optionsVi": [
      "Điện trở tải R_L quá lớn",
      "Cả hai transistor đều tắt khi tín hiệu vào nằm trong vùng chết từ -0.7 V đến +0.7 V (chưa vượt ngưỡng V_BE)",
      "Tần số nguồn điện là 60 Hz",
      "Khung cộng hưởng LC bị lệch tần"
    ],
    "answer": 1,
    "explain": "Vì V_B = 0 V, tín hiệu phải vượt ngưỡng ±0.7 V để mở tiếp giáp B–E của NPN hoặc PNP → gây ra khoảng chết (dead zone) đứt gãy ngay trục 0 V gọi là Crossover Distortion.",
    "terms": "Crossover Distortion · ±0.7 V V_BE dead zone · Class B",
    "ref": "Floyd Ch 7–2"
  },
  {
    "id": "ed7_09",
    "ch": 7,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "How is Crossover Distortion eliminated in a push-pull amplifier?",
    "promptVi": "Làm thế nào để triệt tiêu hoàn toàn hiện tượng Méo xuyên tâm trong mạch đẩy–kéo?",
    "optionsEn": [
      "Bias both transistors slightly into conduction above cutoff using compensating diodes (Class AB operation)",
      "Convert it to Class C with an LC tank",
      "Remove the PNP transistor",
      "Increase the supply voltage to 100 V"
    ],
    "optionsVi": [
      "Phân cực nhẹ cả hai transistor lên ngay trên điểm ngắt bằng các diode bù áp (chế độ Class AB)",
      "Chuyển sang Class C có khung cộng hưởng LC",
      "Tháo bỏ transistor PNP",
      "Tăng điện áp nguồn lên 100 V"
    ],
    "answer": 0,
    "explain": "Chế độ Class AB dùng 2 diode phân cực tạo điện áp tĩnh ≈ 0.7 V trên mỗi tiếp giáp B–E, cho dòng tĩnh I_CQ rất nhỏ (góc dẫn hơi > 180°) xóa sạch vùng chết ±0.7 V.",
    "terms": "Class AB · Diode Biasing · Eliminates Crossover Distortion",
    "ref": "Floyd Ch 7–2"
  },
  {
    "id": "ed7_10",
    "ch": 7,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "What is the maximum theoretical efficiency of a Class B push-pull amplifier?",
    "promptVi": "Hiệu suất lý thuyết cực đại của bộ khuếch đại đẩy–kéo Class B là bao nhiêu?",
    "optionsEn": [
      "25%",
      "50%",
      "π/4 ≈ 78.5% (≈ 79%)",
      "99.9%"
    ],
    "optionsVi": [
      "25%",
      "50%",
      "π/4 ≈ 78.5% (≈ 79%)",
      "99.9%"
    ],
    "answer": 2,
    "explain": "P_out(max) = 0.25·I_c(sat)·V_CC; P_DC = I_c(sat)·V_CC / π ⇒ η_max = 0.25·π = π/4 ≈ 0.785 (78.5%, trong sách Floyd thường làm tròn 79%).",
    "terms": "Class B Maximum Efficiency · π/4 ≈ 78.5% (~79%)",
    "ref": "Floyd Ch 7–2"
  },
  {
    "id": "ed7_11",
    "ch": 7,
    "kind": "calc",
    "diff": "medium",
    "promptEn": "A single-supply Class B push-pull amplifier operates with V_CC = 24 V driving an 8 Ω speaker. What is the maximum ideal AC output power P_out(max)?",
    "promptVi": "Một mạch đẩy–kéo Class B cấp nguồn đơn V_CC = 24 V kéo tải loa 8 Ω. Công suất xoay chiều cực đại lý tưởng ra tải P_out(max) bằng bao nhiêu?",
    "optionsEn": [
      "4.5 W",
      "36.0 W",
      "18.0 W",
      "9.0 W"
    ],
    "optionsVi": [
      "4.5 W",
      "36.0 W",
      "18.0 W",
      "9.0 W"
    ],
    "answer": 3,
    "explain": "Với nguồn đơn V_CC: biên độ đỉnh V_out(peak) = V_CC/2 = 12 V, I_c(sat) = 12/8 = 1.5 A ⇒ P_out(max) = V_CC² / (8·R_L) = 24² / (8 × 8) = 576 / 64 = 9.0 W.",
    "terms": "Single-Supply Push-Pull · P_out(max) = V_CC² / (8·R_L)",
    "ref": "Floyd Ch 7–2"
  },
  {
    "id": "ed7_12",
    "ch": 7,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "In a Class AB current-mirror diode bias circuit, why must the biasing diodes be mounted in thermal contact with the output transistors?",
    "promptVi": "Trong mạch phân cực gương dòng điện bằng diode của Class AB, tại sao các diode phân cực phải được gắn tiếp xúc nhiệt với transistor công suất?",
    "optionsEn": [
      "To prevent Thermal Runaway: as temperature rises, diode forward voltage drops at the same rate as V_BE, stabilizing I_CQ",
      "To increase crossover distortion",
      "To double the output voltage swing",
      "To reduce input impedance"
    ],
    "optionsVi": [
      "Để chống Trôi nhiệt (Thermal Runaway): khi nóng lên, sụt áp trên diode giảm đúng mức giảm của V_BE giúp giữ ổn định dòng tĩnh I_CQ",
      "Để tăng méo xuyên tâm",
      "Để tăng gấp đôi biên độ áp ra",
      "Để giảm trở kháng vào"
    ],
    "answer": 0,
    "explain": "Nếu dùng điện trở phân cực thường, khi transistor nóng lên V_BE giảm → I_CQ tăng vọt → sinh thêm nhiệt gây Thermal Runaway. Diode gắn cùng tản nhiệt sẽ giảm V_D đồng bộ với V_BE để bù trừ nhiệt.",
    "terms": "Current-Mirror Diode Bias · Thermal Runaway · Thermal tracking",
    "ref": "Floyd Ch 7–2"
  },
  {
    "id": "ed7_13",
    "ch": 7,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "How many biasing diodes are required in a Class AB push-pull amplifier that uses Darlington pairs for both the upper and lower output stages?",
    "promptVi": "Cần bao nhiêu diode phân cực nối tiếp trong mạch đẩy–kéo Class AB dùng cặp Darlington cho cả tầng công suất trên và dưới?",
    "optionsEn": [
      "1 diode",
      "2 diodes",
      "4 diodes",
      "8 diodes"
    ],
    "optionsVi": [
      "1 diode",
      "2 diodes",
      "4 diodes",
      "8 diodes"
    ],
    "answer": 2,
    "explain": "Bẫy thi rất hay gặp trong Floyd Ch 7: Mỗi cặp Darlington gồm 2 tiếp giáp B–E nối tiếp (≈ 1.4 V), nên 2 nhánh trên–dưới có tổng cộng 4 tiếp giáp B–E (≈ 2.8 V) ⇒ bắt buộc cần 4 diode phân cực!",
    "terms": "Darlington Class AB · 4 biasing diodes · 2 × 1.4 V",
    "ref": "Floyd Ch 7–2"
  },
  {
    "id": "ed7_14",
    "ch": 7,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "What is the key advantage of combining a standard Darlington upper stage with a complementary Darlington (Sziklai pair) lower stage in a Class AB amplifier?",
    "promptVi": "Ưu điểm chính khi kết hợp cặp Darlington chuẩn ở nhánh trên với cặp Darlington bổ túc (Sziklai pair) ở nhánh dưới trong mạch Class AB là gì?",
    "optionsEn": [
      "It allows using TWO identical NPN power output transistors (avoiding hard-to-match high-power PNP devices)",
      "It eliminates the need for a power supply",
      "It turns the amplifier into a Class C oscillator",
      "It lowers β_ac to 1"
    ],
    "optionsVi": [
      "Cho phép dùng HAI transistor công suất đầu ra cùng loại NPN giống hệt nhau (dễ đồng bộ thông số hơn cặp NPN–PNP công suất lớn)",
      "Không cần dùng nguồn cấp",
      "Biến mạch khuếch đại thành mạch dao động Class C",
      "Giảm hệ số β_ac xuống bằng 1"
    ],
    "answer": 0,
    "explain": "Cặp Sziklai (1 PNP nhỏ lái 1 NPN công suất) hành xử như 1 PNP công suất, cho phép dùng hai transistor công suất đầu ra đều là NPN rất dễ ghép cặp đối xứng.",
    "terms": "Sziklai Pair (Complementary Darlington) · Dual NPN power outputs",
    "ref": "Floyd Ch 7–2"
  },
  {
    "id": "ed7_15",
    "ch": 7,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "Why can a Class C amplifier NOT be used for linear audio amplification, and what are its main applications?",
    "promptVi": "Tại sao bộ khuếch đại Class C KHÔNG dùng cho khuếch đại âm thanh tuyến tính, và ứng dụng chính của nó là gì?",
    "optionsEn": [
      "Because the transistor conducts in narrow non-linear current pulses (≪180°); used in tuned RF amplifiers, modulators, and frequency multipliers",
      "Because its efficiency is only 25%; used for DC regulators",
      "Because it produces too much crossover distortion at 1 kHz",
      "Because it requires two complementary PNP transistors"
    ],
    "optionsVi": [
      "Vì transistor chỉ dẫn thành các xung dòng nhọn cực kỳ phi tuyến (góc dẫn ≪180°); chỉ dùng cho khuếch đại cao tần (RF), bộ điều chế và mạch nhân tần",
      "Vì hiệu suất của nó chỉ đạt 25%; dùng cho mạch ổn áp DC",
      "Vì nó tạo méo xuyên tâm ở 1 kHz",
      "Vì nó cần hai transistor PNP bổ túc"
    ],
    "answer": 0,
    "explain": "Class C phân cực sâu dưới điểm ngắt, chỉ tạo xung dòng nhọn kích nạp định kỳ cho khung cộng hưởng LC → chỉ tái tạo được sóng sin ở 1 tần số cộng hưởng (hoặc bội số hài), dùng cho RF và nhân tần.",
    "terms": "Class C · Conduction angle ≪ 180° · Tuned RF · Frequency Multiplier",
    "ref": "Floyd Ch 7–3"
  },
  {
    "id": "ed7_16",
    "ch": 7,
    "kind": "calc",
    "diff": "medium",
    "promptEn": "A Class C amplifier uses a parallel LC tank circuit with L = 100 µH and C = 253 pF. What is its resonant frequency f_r?",
    "promptVi": "Một mạch khuếch đại Class C sử dụng khung cộng hưởng song song LC có L = 100 µH và C = 253 pF. Tần số cộng hưởng f_r bằng bao nhiêu?",
    "optionsEn": [
      "100 kHz",
      "1.0 MHz",
      "500 kHz",
      "10 MHz"
    ],
    "optionsVi": [
      "100 kHz",
      "1.0 MHz",
      "500 kHz",
      "10 MHz"
    ],
    "answer": 1,
    "explain": "f_r = 1 / (2π√(LC)) = 1 / (2π√(100×10⁻⁶ × 253×10⁻¹²)) = 1 / (2π × 1.591×10⁻⁷) ≈ 1.00 MHz.",
    "terms": "Parallel LC Tank Circuit · f_r = 1 / (2π√LC)",
    "ref": "Floyd Ch 7–3"
  },
  {
    "id": "ed7_17",
    "ch": 7,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "In a tuned Class C amplifier with supply voltage V_CC, what is the approximate peak-to-peak output voltage swing (V_pp) across the LC tank circuit?",
    "promptVi": "Trong mạch khuếch đại Class C có khung cộng hưởng LC với nguồn cấp V_CC, biên độ điện áp đỉnh–đỉnh (V_pp) ngõ ra đạt xấp xỉ bao nhiêu?",
    "optionsEn": [
      "2.0 · V_CC",
      "1.0 · V_CC",
      "0.5 · V_CC",
      "4.0 · V_CC"
    ],
    "optionsVi": [
      "2.0 · V_CC",
      "1.0 · V_CC",
      "0.5 · V_CC",
      "4.0 · V_CC"
    ],
    "answer": 0,
    "explain": "Bẫy thi cực hay: Nhờ năng lượng từ trường tích trữ trong cuộn cảm L nạp ngược lại cho tụ, điện áp trên khung cộng hưởng dao động quanh mức V_CC từ ~0 V lên tới ~2·V_CC, tức V_pp ≈ 2·V_CC (V_rms ≈ 0.707·V_CC)!",
    "terms": "Class C Tank Swing · V_pp ≈ 2·V_CC · P_out(max) = 0.5·V_CC²/R_c",
    "ref": "Floyd Ch 7–3"
  },
  {
    "id": "ed7_18",
    "ch": 7,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "How does Clamper Bias (an R_1C_1 network at the base) replace a negative -V_BB power supply in a Class C amplifier?",
    "promptVi": "Mạch phân cực ghim áp (Clamper Bias dùng R_1C_1 tại cực Base) thay thế nguồn âm -V_BB trong mạch Class C bằng cách nào?",
    "optionsEn": [
      "R_1 acts as a negative voltage battery",
      "R_1 and C_1 resonate at 60 Hz to boost V_CC",
      "C_1 shorts the base directly to V_CC",
      "The BE junction acts as a peak-charging diode that charges C_1 to create a negative average DC bias ≈ -V_p (requiring R_1C_1 ≫ T)"
    ],
    "optionsVi": [
      "R_1 đóng vai trò như một viên pin áp âm",
      "R_1 và C_1 cộng hưởng ở 60 Hz để nâng V_CC",
      "C_1 nối tắt cực Base thẳng lên V_CC",
      "Tiếp giáp B–E đóng vai trò diode nạp đỉnh cho tụ C_1 tự động tạo áp phân cực ngược âm trung bình ≈ -V_p (với R_1C_1 ≫ T)"
    ],
    "answer": 3,
    "explain": "Ở đỉnh dương đầu tiên, tiếp giáp BE dẫn nạp cho C_1 cực tính âm về phía Base; với hằng số thời gian R_1C_1 ≫ T, tụ xả rất chậm nên tự duy trì mức phân cực âm ≈ -V_p.",
    "terms": "Clamper Bias · R_1C_1 ≫ T · Self-generated negative base bias",
    "ref": "Floyd Ch 7–3"
  },
  {
    "id": "ed7_19",
    "ch": 7,
    "kind": "calc",
    "diff": "medium",
    "promptEn": "A Class C amplifier conducts for t_on = 1 µs out of a period T = 20 µs, with I_c(sat) = 200 mA and V_ce(sat) = 0.2 V. If P_out = 100 mW, what are P_D(avg) and efficiency η?",
    "promptVi": "Một mạch Class C dẫn trong t_on = 1 µs trên chu kỳ T = 20 µs, với I_c(sat) = 200 mA và V_ce(sat) = 0.2 V. Nếu P_out = 100 mW, tính P_D(avg) và hiệu suất η?",
    "optionsEn": [
      "P_D(avg) = 0.2 mW, η = 99.8%",
      "P_D(avg) = 40 mW, η = 71.4%",
      "P_D(avg) = 20 mW, η = 83.3%",
      "P_D(avg) = 2 mW, η = 98.0%"
    ],
    "optionsVi": [
      "P_D(avg) = 0.2 mW, η = 99.8%",
      "P_D(avg) = 40 mW, η = 71.4%",
      "P_D(avg) = 20 mW, η = 83.3%",
      "P_D(avg) = 2 mW, η = 98.0%"
    ],
    "answer": 3,
    "explain": "P_D(avg) = (t_on / T) · I_c(sat) · V_ce(sat) = (1/20) × 0.2 A × 0.2 V = 0.002 W = 2 mW. Hiệu suất: η = P_out / (P_out + P_D(avg)) = 100 / (100 + 2) = 98.04% ≈ 98%.",
    "terms": "P_D(avg) = (t_on/T)·I_c(sat)·V_ce(sat) · η = P_out / (P_out + P_D(avg))",
    "ref": "Floyd Ch 7–3"
  },
  {
    "id": "ed7_20",
    "ch": 7,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "How can a tuned Class C amplifier be configured as a Frequency Doubler (×2 frequency multiplier)?",
    "promptVi": "Làm thế nào để cấu hình một mạch khuếch đại Class C thành Mạch nhân đôi tần số (Frequency Doubler)?",
    "optionsEn": [
      "Double the supply voltage V_CC",
      "Use two Class A stages in parallel",
      "Tune the parallel LC tank circuit to resonate at twice the input frequency (f_r = 2·f_in)",
      "Short the inductor L"
    ],
    "optionsVi": [
      "Tăng gấp đôi điện áp nguồn V_CC",
      "Mắc song song hai tầng Class A",
      "Chỉnh khung cộng hưởng song song LC cộng hưởng đúng bằng 2 lần tần số tín hiệu vào (f_r = 2·f_in)",
      "Nối tắt cuộn cảm L"
    ],
    "answer": 2,
    "explain": "Các xung dòng nhọn của Class C giàu sóng hài bậc cao (2f_in, 3f_in,...). Khi chỉnh khung LC cộng hưởng tại 2f_in, cứ 2 chu kỳ dao động của khung LC lại nhận 1 xung kích nạp → ngõ ra là sóng sin tần số 2f_in.",
    "terms": "Frequency Multiplier · Harmonic tuning · f_r = 2·f_in",
    "ref": "Floyd Ch 7–3"
  },
  {
    "id": "ed7_21",
    "ch": 7,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "Troubleshooting Class AB Push-Pull: On an oscilloscope, the output waveform suddenly shows severe Crossover Distortion around 0 V (both positive and negative peaks still exist). What is the most likely fault?",
    "promptVi": "Chẩn đoán lỗi Class AB Đẩy–Kéo: Trên máy hiện sóng, dạng sóng ra vẫn đủ hai bán kỳ nhưng đột ngột xuất hiện Méo xuyên tâm (Crossover Distortion) quanh trục 0 V. Lỗi khả dĩ nhất là gì?",
    "optionsEn": [
      "The PNP output transistor Q_2 is open",
      "The speaker load is open-circuited",
      "One or both biasing diodes (D_1, D_2) are SHORTED",
      "The input coupling capacitor is open"
    ],
    "optionsVi": [
      "Transistor công suất PNP Q_2 bị đứt hở",
      "Loa tải bị hở mạch",
      "Một hoặc cả hai diode phân cực (D_1, D_2) bị NGẮN MẠCH (shorted)",
      "Tụ nối tầng đầu vào bị đứt"
    ],
    "answer": 2,
    "explain": "Khi diode phân cực bị ngắn mạch (shorted), điện áp định thiên ±0.7 V biến mất khiến mạch Class AB tụt về Class B thuần → xuất hiện ngay méo xuyên tâm tại trục 0 V!",
    "terms": "Troubleshooting Class AB · Shorted biasing diode → Crossover Distortion",
    "ref": "Floyd Ch 7–4"
  },
  {
    "id": "ed7_22",
    "ch": 7,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "Troubleshooting Class AB Push-Pull: Only the POSITIVE half-cycles appear at the output, while the negative half-cycles are completely missing (flat at 0 V). Which fault explains this?",
    "promptVi": "Chẩn đoán lỗi Class AB Đẩy–Kéo: Ngõ ra chỉ còn bán kỳ DƯƠNG, mất hoàn toàn bán kỳ âm (nằm phẳng ở 0 V). Lỗi nào gây ra hiện tượng này?",
    "optionsEn": [
      "The PNP transistor Q_2 (BE junction) is open, or the lower bias path is open",
      "The NPN transistor Q_1 is open",
      "Both biasing diodes are shorted",
      "R_L is too large"
    ],
    "optionsVi": [
      "Tiếp giáp BE của transistor PNP Q_2 bị đứt hở (không dẫn ở bán kỳ âm)",
      "Transistor NPN Q_1 bị đứt hở",
      "Cả hai diode phân cực đều ngắn mạch",
      "Điện trở tải R_L quá lớn"
    ],
    "answer": 0,
    "explain": "NPN (Q_1) phụ trách bán kỳ dương, PNP (Q_2) phụ trách bán kỳ âm. Mất hoàn toàn bán kỳ âm chứng tỏ nhánh Q_2 (PNP) không hoạt động (hở BE hoặc mất nguồn âm).",
    "terms": "Troubleshooting Push-Pull · Open PNP Q_2 → Missing negative half-cycle",
    "ref": "Floyd Ch 7–4"
  },
  {
    "id": "ed7_23",
    "ch": 7,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "Troubleshooting Class A: The collector voltage is stuck at a flat DC line equal to V_CC with zero AC output signal. What is the most likely fault?",
    "promptVi": "Chẩn đoán lỗi Class A: Điện áp tại cực Collector là đường thẳng phẳng ở đúng mức V_CC và không có tín hiệu AC ra. Lỗi khả dĩ nhất là gì?",
    "optionsEn": [
      "Transistor is completely cut off (open BE junction or open emitter resistor R_E)",
      "Transistor is shorted collector-to-emitter",
      "Upper voltage-divider resistor R_1 is shorted",
      "Bypass capacitor C_E is shorted"
    ],
    "optionsVi": [
      "Transistor bị ngắt hoàn toàn (hở tiếp giáp BE hoặc đứt điện trở R_E)",
      "Transistor bị chập C–E",
      "Điện trở phân áp trên R_1 bị ngắn mạch",
      "Tụ bypass C_E bị ngắn mạch"
    ],
    "answer": 0,
    "explain": "V_C = V_CC chứng tỏ I_C = 0 A (không có sụt áp trên R_C) → transistor đang ngắt hoàn toàn (đứt BE hoặc đứt R_E). Nếu chập C–E thì V_C sẽ tụt thấp chứ không lên V_CC.",
    "terms": "Troubleshooting Class A · V_C = V_CC → Transistor cutoff (open BE / open R_E)",
    "ref": "Floyd Ch 7–4"
  },
  {
    "id": "ed7_24",
    "ch": 7,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "In a single-supply Class AB push-pull amplifier, what DC voltage must appear at the common emitter junction (before the output coupling capacitor)?",
    "promptVi": "Trong mạch đẩy–kéo Class AB cấp nguồn đơn V_CC, điện áp DC tại điểm nối chung hai cực Emitter (trước tụ nối tải) phải bằng bao nhiêu?",
    "optionsEn": [
      "0 V",
      "0.7 V",
      "V_CC / 2",
      "V_CC"
    ],
    "optionsVi": [
      "0 V",
      "0.7 V",
      "V_CC / 2",
      "V_CC"
    ],
    "answer": 2,
    "explain": "Định thiên điểm giữa tại V_CC / 2 giúp điện áp AC dao động đối xứng tối đa ±(V_CC/2) qua tụ ghép tải lớn (ngăn thành phần DC chạy qua loa).",
    "terms": "Single-Supply Push-Pull · Common emitter DC level = V_CC / 2",
    "ref": "Floyd Ch 7–2"
  },
  {
    "id": "ed7_25",
    "ch": 7,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "Why is the collector terminal of many power transistors internally connected to the metal case?",
    "promptVi": "Tại sao cực Collector của nhiều transistor công suất được nối trực tiếp với vỏ kim loại (case) của linh kiện?",
    "optionsEn": [
      "To act as an RF antenna",
      "To increase input resistance",
      "To provide efficient heat conduction from the collector-base junction to an external heat sink",
      "To lower the threshold voltage"
    ],
    "optionsVi": [
      "Để làm anten thu sóng RF",
      "Để tăng trở kháng đầu vào",
      "Để dẫn nhiệt hiệu quả từ tiếp giáp Collector–Base (nơi tỏa nhiệt chính) ra tấm tản nhiệt (heat sink) bên ngoài",
      "Để hạ điện áp ngưỡng"
    ],
    "answer": 2,
    "explain": "Tiếp giáp B–C phân cực ngược chịu điện áp cao và dòng lớn nên là nơi sinh nhiệt chủ yếu; nối thẳng Collector ra vỏ kim loại giúp tản nhiệt tối đa ra heat sink.",
    "terms": "Heat Sink · Collector connected to metal case · Heat dissipation",
    "ref": "Floyd Ch 7–1"
  },
  {
    "id": "ed8_01",
    "ch": 8,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "According to Floyd's textbook (p. 414) and modern CMOS technology, what is the defining geometric feature of a FinFET?",
    "promptVi": "Theo giáo trình Floyd (tr. 414) và công nghệ CMOS hiện đại, đặc điểm hình học định danh của FinFET là gì?",
    "optionsEn": [
      "A circular vacuum tube filament",
      "A 4-layer p-n-p-n thyristor stack",
      "A completely flat 2D silicon channel with only a bottom gate",
      "A 3D vertical fin-like semiconductor channel wrapped by the gate on multiple sides (Tri-Gate)"
    ],
    "optionsVi": [
      "Sợi đốt hình tròn trong đèn chân không",
      "Chồng 4 lớp bán dẫn p-n-p-n của thyristor",
      "Kênh silicon phẳng 2D chỉ có 1 cổng đáy",
      "Kênh dẫn bán dẫn dựng đứng 3D dạng vây cá (fin-like structure) được cực cổng ôm bọc nhiều mặt (Tri-Gate)"
    ],
    "answer": 3,
    "explain": "FinFET thay kênh phẳng bằng vây bán dẫn 3D dựng đứng, cực cổng ôm 3 mặt (đỉnh + 2 sườn bên) để tăng vượt trội khả năng kiểm soát tĩnh điện và mật độ tích hợp.",
    "terms": "FinFET · 3D Fin-like Structure · Tri-Gate / Multi-Gate",
    "ref": "Floyd Ch 8 p. 414 · Ch 8 FinFET"
  },
  {
    "id": "ed8_02",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "In the FinFET technical highlight box of Floyd's textbook (p. 414), which compound semiconductor material is specifically mentioned as an alternative to Silicon for making much smaller, faster FinFETs?",
    "promptVi": "Trong khung thông tin kỹ thuật về FinFET của giáo trình Floyd (tr. 414), vật liệu bán dẫn hợp chất nào được nêu đích danh thay thế Silicon để chế tạo FinFET nhỏ hơn và nhanh hơn nhiều lần?",
    "optionsEn": [
      "Germanium Sulfide (GeS)",
      "Lead Telluride (PbTe)",
      "Silicon Carbide (SiC)",
      "Indium Gallium Arsenide (InGaAs)"
    ],
    "optionsVi": [
      "Germanium Sulfide (GeS)",
      "Lead Telluride (PbTe)",
      "Silicon Carbide (SiC)",
      "Indium Gallium Arsenide (InGaAs)"
    ],
    "answer": 3,
    "explain": "Floyd (9th Ed, Ch 8, tr. 414) nêu đích danh Indium Gallium Arsenide (InGaAs) — bán dẫn nhóm III–V có độ linh động electron cực cao giúp tăng tốc độ đóng cắt vượt trội Silicon thuần.",
    "terms": "InGaAs (Indium Gallium Arsenide) · High electron mobility · Floyd p. 414",
    "ref": "Floyd Ch 8–5 p. 414"
  },
  {
    "id": "ed8_03",
    "ch": 8,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "Why did the semiconductor industry transition from planar MOSFETs to 3D FinFETs below the ~22 nm node?",
    "promptVi": "Tại sao ngành công nghiệp bán dẫn phải chuyển từ MOSFET phẳng sang 3D FinFET từ tiến trình ~22 nm trở xuống?",
    "optionsEn": [
      "Planar MOSFETs suffered severe Short-Channel Effects (DIBL, high off-state leakage, poor subthreshold swing) due to weak 1-sided gate control",
      "Planar MOSFETs could not operate with DC power",
      "FinFETs use no gate dielectric at all",
      "Planar MOSFETs had zero capacitance"
    ],
    "optionsVi": [
      "MOSFET phẳng bị hiệu ứng kênh ngắn nghiêm trọng (DIBL, dòng rò I_off quá lớn, SS kém) do cổng 1 mặt mất kiểm soát kênh dẫn",
      "MOSFET phẳng không chạy được bằng nguồn DC",
      "FinFET không cần lớp điện môi cực cổng",
      "MOSFET phẳng có điện dung bằng 0"
    ],
    "answer": 0,
    "explain": "Khi L < 22 nm, cổng 1 mặt của MOSFET phẳng không còn kìm được điện trường từ Drain → dòng rò lúc tắt tăng vọt. FinFET ôm 3 mặt vây giải quyết triệt để bài toán kiểm soát tĩnh điện.",
    "terms": "Short-Channel Effects (SCE) · Electrostatic Gate Control · 22 nm node",
    "ref": "Ch 8 FinFET & SCE"
  },
  {
    "id": "ed8_04",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "What is DIBL (Drain-Induced Barrier Lowering) in a short-channel MOSFET?",
    "promptVi": "Hiệu ứng DIBL (Drain-Induced Barrier Lowering) trong MOSFET kênh ngắn là gì?",
    "optionsEn": [
      "Increasing channel length L lowers V_T",
      "Increasing V_GS raises the barrier so the transistor never turns on",
      "Lowering V_DS causes avalanche breakdown at the gate",
      "Increasing V_DS lowers the source-to-channel potential barrier, reducing V_T and sharply increasing off-state leakage current"
    ],
    "optionsVi": [
      "Tăng chiều dài kênh L làm giảm V_T",
      "Tăng V_GS làm nâng hàng rào thế khiến transistor không bao giờ mở",
      "Giảm V_DS gây đánh thủng thác lũ ở cổng",
      "Tăng điện áp V_DS làm hạ thấp hàng rào thế năng ở phía Source, kéo giảm V_T và làm tăng vọt dòng rò lúc tắt"
    ],
    "answer": 3,
    "explain": "Trong kênh ngắn, cực Drain ở quá gần Source nên điện trường Drain (V_DS) kéo tụt hàng rào thế ở Source → giảm V_T (DIBL = -ΔV_T / ΔV_DS) → rò điện mạnh dù V_GS = 0.",
    "terms": "DIBL (Drain-Induced Barrier Lowering) · V_T drop with V_DS · Off-state leakage",
    "ref": "Ch 8 FinFET & SCE"
  },
  {
    "id": "ed8_05",
    "ch": 8,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "What is the theoretical minimum Subthreshold Swing (SS) of a conventional MOSFET / FinFET at room temperature (T = 300 K), and is a SMALLER or LARGER SS better?",
    "promptVi": "Giới hạn lý thuyết nhỏ nhất của Độ dốc dưới ngưỡng (Subthreshold Swing – SS) ở nhiệt độ phòng (300 K) là bao nhiêu, và giá trị SS NHỎ hơn hay LỚN hơn là tốt hơn?",
    "optionsEn": [
      "10 mV/decade; smaller is worse",
      "60 mV/decade; a LARGER SS (e.g., 150 mV/dec) is BETTER",
      "120 mV/decade; larger is better",
      "60 mV/decade; a SMALLER SS (closer to 60 mV/dec) is BETTER (sharper turn-off, lower leakage)"
    ],
    "optionsVi": [
      "10 mV/decade; càng nhỏ càng tệ",
      "60 mV/decade; giá trị SS càng LỚN (VD 150 mV/dec) càng TỐT",
      "120 mV/decade; càng lớn càng tốt",
      "60 mV/decade; giá trị SS càng NHỎ (càng sát 60 mV/dec) càng TỐT (chuyển mạch gắt, dòng rò thấp)"
    ],
    "answer": 3,
    "explain": "Bẫy rất hay nhầm! SS = (kT/q)·ln(10)·(1 + C_d/C_ox). Ở 300 K, (kT/q)·ln(10) ≈ 59.6 ≈ 60 mV/dec. SS đo số mV cần đổi trên V_GS để dòng giảm 10 lần → SS càng NHỎ càng tốt (FinFET đạt ~65–70 mV/dec).",
    "terms": "Subthreshold Swing (SS) · 60 mV/decade Boltzmann limit · Smaller is better",
    "ref": "Ch 8 FinFET & SCE"
  },
  {
    "id": "ed8_06",
    "ch": 8,
    "kind": "calc",
    "diff": "medium",
    "promptEn": "A Tri-Gate FinFET has fin height H_fin = 35 nm and fin thickness T_fin = 10 nm. What is the effective channel width W_eff of ONE fin, and total width for N_fin = 3 parallel fins?",
    "promptVi": "Một Tri-Gate FinFET có chiều cao vây H_fin = 35 nm và độ dày vây T_fin = 10 nm. Bề rộng kênh hiệu dụng W_eff của 1 vây và tổng bề rộng với N_fin = 3 vây song song là bao nhiêu?",
    "optionsEn": [
      "W_eff = 70 nm, W_total = 210 nm",
      "W_eff = 45 nm, W_total = 135 nm",
      "W_eff = 80 nm, W_total = 240 nm",
      "W_eff = 55 nm, W_total = 165 nm"
    ],
    "optionsVi": [
      "W_eff = 70 nm, W_total = 210 nm",
      "W_eff = 45 nm, W_total = 135 nm",
      "W_eff = 80 nm, W_total = 240 nm",
      "W_eff = 55 nm, W_total = 165 nm"
    ],
    "answer": 2,
    "explain": "Với Tri-Gate FinFET (cổng bọc 2 thành bên + 1 mặt đỉnh): W_eff = 2·H_fin + T_fin = 2(35) + 10 = 80 nm. Với 3 vây: W_total = 3 × 80 = 240 nm.",
    "terms": "Tri-Gate W_eff = 2·H_fin + T_fin · W_total = N_fin · W_eff",
    "ref": "Ch 8 FinFET"
  },
  {
    "id": "ed8_07",
    "ch": 8,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "How does the effective width formula W_eff differ for a Double-Gate FinFET (with a thick hard-mask oxide cap on top of the fin) compared to a Tri-Gate FinFET?",
    "promptVi": "Công thức bề rộng kênh hiệu dụng W_eff của Double-Gate FinFET (có lớp mũ oxit dày trên đỉnh vây) khác gì với Tri-Gate FinFET?",
    "optionsEn": [
      "Both have identical W_eff = H_fin + T_fin",
      "Double-Gate has W_eff = 4·H_fin",
      "Double-Gate has W_eff = T_fin only",
      "Double-Gate has W_eff = 2·H_fin (only the two sidewalls conduct), whereas Tri-Gate has W_eff = 2·H_fin + T_fin"
    ],
    "optionsVi": [
      "Cả hai đều có W_eff = H_fin + T_fin",
      "Double-Gate có W_eff = 4·H_fin",
      "Double-Gate chỉ có W_eff = T_fin",
      "Double-Gate có W_eff = 2·H_fin (chỉ 2 thành bên dẫn điện), còn Tri-Gate có W_eff = 2·H_fin + T_fin"
    ],
    "answer": 3,
    "explain": "Khi mặt đỉnh vây có lớp mũ cách điện dày (hard mask), chỉ 2 thành bên đóng góp vào kênh dẫn → Double-Gate có W_eff = 2·H_fin; Tri-Gate bỏ lớp mũ dày để mặt đỉnh cũng dẫn điện → 2·H_fin + T_fin.",
    "terms": "Double-Gate (2·H_fin) vs Tri-Gate (2·H_fin + T_fin)",
    "ref": "Ch 8 FinFET"
  },
  {
    "id": "ed8_08",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "What is 'Width Quantization' in FinFET circuit design?",
    "promptVi": "'Lượng tử hóa bề rộng kênh' (Width Quantization) trong thiết kế vi mạch FinFET là gì?",
    "optionsEn": [
      "Transistor width can be chosen as any arbitrary fractional number in nanometers",
      "Electrons stop moving when fin height exceeds 10 nm",
      "The gate voltage can only take values of 0 V and 5 V",
      "Total effective channel width can only be increased in discrete integer multiples of identical fins (N_fin · W_eff)"
    ],
    "optionsVi": [
      "Có thể chọn bề rộng transistor bằng bất kỳ số lẻ liên tục nào theo nanomet",
      "Electron ngừng chuyển động khi vây cao hơn 10 nm",
      "Điện áp cổng chỉ nhận đúng hai giá trị 0 V và 5 V",
      "Tổng bề rộng kênh chỉ có thể tăng theo bội số nguyên rời rạc của số vây giống nhau (N_fin · W_eff)"
    ],
    "answer": 3,
    "explain": "Trong quy trình chế tạo FinFET, mọi vây trên wafer có chiều cao H_fin và độ dày T_fin cố định → muốn tăng dòng lái chỉ có thể ghép thêm số nguyên vây song song (1, 2, 3, ... fins).",
    "terms": "Width Quantization · Discrete integer number of fins (N_fin)",
    "ref": "Ch 8 FinFET"
  },
  {
    "id": "ed8_09",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "Why must the fin thickness T_fin be kept very small (typically T_fin ≲ L_g / 2) in a FinFET?",
    "promptVi": "Tại sao độ dày vây T_fin trong FinFET phải được chế tạo rất mỏng (thường T_fin ≲ L_g / 2)?",
    "optionsEn": [
      "To increase series resistance",
      "To convert the device into a BJT",
      "To allow thermal runaway",
      "To ensure the channel is fully depleted so the gate controls the entire fin volume and suppresses SCE/DIBL"
    ],
    "optionsVi": [
      "Để tăng điện trở nối tiếp",
      "Để biến linh kiện thành BJT",
      "Để tạo hiện tượng trôi nhiệt",
      "Để kênh dẫn bị suy giảm hoàn toàn (fully depleted), giúp điện trường từ các mặt cổng kiểm soát trọn khối vây và triệt tiêu SCE/DIBL"
    ],
    "answer": 3,
    "explain": "Nếu vây quá dày, phần lõi giữa vây nằm xa cực cổng vẫn bị điện trường Drain chi phối gây rò dòng ngầm. Giữ T_fin ≤ L_g/2 đảm bảo kiểm soát tĩnh điện xuyên suốt toàn bộ bề dày vây.",
    "terms": "Thin Fin (T_fin ≲ L_g/2) · Fully Depleted channel · SCE suppression",
    "ref": "Ch 8 FinFET"
  },
  {
    "id": "ed8_10",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "Why did modern CMOS/FinFET processes replace SiO_2 gate dielectric with High-κ Metal Gate (HKMG, such as HfO_2)?",
    "promptVi": "Tại sao các tiến trình CMOS/FinFET hiện đại thay thế lớp oxit cổng SiO_2 bằng High-κ Metal Gate (HKMG, như HfO_2)?",
    "optionsEn": [
      "To make the threshold voltage 10 times higher",
      "Because SiO_2 conducts electricity like copper",
      "To drastically reduce quantum-mechanical gate tunneling leakage current while maintaining high gate capacitance (small EOT)",
      "Because HfO_2 emits visible blue light"
    ],
    "optionsVi": [
      "Để tăng điện áp ngưỡng lên gấp 10 lần",
      "Vì SiO_2 dẫn điện tốt như đồng",
      "Để giảm mạnh dòng rò xuyên hầm lượng tử qua cực cổng trong khi vẫn giữ được điện dung cổng lớn (EOT nhỏ)",
      "Vì HfO_2 phát ra ánh sáng xanh lam"
    ],
    "answer": 2,
    "explain": "Khi SiO_2 mỏng < 1.5 nm, electron xuyên hầm lượng tử gây rò cổng khổng lồ. Dùng vật liệu hằng số điện môi cao (High-κ như HfO_2) cho phép lớp điện môi dày hơn về mặt vật lý (chặn xuyên hầm) mà vẫn giữ C_ox lớn.",
    "terms": "High-κ Metal Gate (HKMG) · HfO_2 · Gate Oxide Tunneling · EOT",
    "ref": "Ch 8 FinFET & SCE"
  },
  {
    "id": "ed8_11",
    "ch": 8,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "How do Bulk FinFET and SOI (Silicon-On-Insulator) FinFET compare in wafer cost and self-heating?",
    "promptVi": "So sánh Bulk FinFET và SOI (Silicon-On-Insulator) FinFET về chi phí tấm nền (wafer) và hiệu ứng tự gia nhiệt (self-heating)?",
    "optionsEn": [
      "SOI FinFET is cheaper and dissipates heat better than Bulk FinFET",
      "Bulk FinFET has lower wafer cost and better heat dissipation; SOI FinFET has superior electrical isolation (BOX) but higher wafer cost and worse self-heating",
      "Both use a Buried Oxide (BOX) layer and have identical thermal resistance",
      "Bulk FinFET cannot be used in commercial CPUs"
    ],
    "optionsVi": [
      "SOI FinFET rẻ hơn và tản nhiệt tốt hơn Bulk FinFET",
      "Bulk FinFET có giá wafer rẻ hơn và tản nhiệt tốt hơn; SOI FinFET cách ly điện tốt hơn nhờ lớp BOX nhưng wafer đắt hơn và tự gia nhiệt (self-heating) nặng hơn",
      "Cả hai đều có lớp BOX nên tản nhiệt y hệt nhau",
      "Bulk FinFET không thể dùng trong CPU thương mại"
    ],
    "answer": 1,
    "explain": "Lớp oxit chôn (BOX – SiO_2) của SOI cách ly điện tuyệt vời khỏi nền nhưng dẫn nhiệt rất kém → gây Self-Heating nặng và giá wafer đắt; Bulk FinFET tản nhiệt thẳng xuống nền Si tốt hơn và rẻ hơn (nên được Intel/TSMC/Samsung dùng chủ đạo).",
    "terms": "Bulk FinFET vs SOI FinFET · Buried Oxide (BOX) · Self-Heating",
    "ref": "Ch 8 FinFET"
  },
  {
    "id": "ed8_12",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "Why do Bulk FinFETs typically require a Punch-Through Stopper (PTS) implant at the bottom of the fin?",
    "promptVi": "Tại sao Bulk FinFET thường cần lớp cấy ion chống xuyên thủng (Punch-Through Stopper – PTS) ở chân đáy vây?",
    "optionsEn": [
      "To boost optical emission",
      "To suppress sub-fin leakage current flowing underneath the gate-controlled region through the bulk substrate",
      "To increase gate-to-drain capacitance",
      "To double the fin height"
    ],
    "optionsVi": [
      "Để tăng khả năng phát sáng",
      "Để chặn dòng rò đáy vây (sub-fin leakage) chảy luồn qua đế Silicon bên dưới vùng kiểm soát của cực cổng",
      "Để tăng điện dung giữa Gate và Drain",
      "Để tăng gấp đôi chiều cao vây"
    ],
    "answer": 1,
    "explain": "Không giống SOI có lớp BOX cách ly đáy, Bulk FinFET nối liền với đế Silicon nên cần cấy lớp pha tạp PTS (Punch-Through Stopper) ngay chân vây để chặn dòng rò đáy.",
    "terms": "Bulk FinFET · Punch-Through Stopper (PTS) · Sub-fin leakage",
    "ref": "Ch 8 FinFET"
  },
  {
    "id": "ed8_13",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "How does using an undoped (or lightly doped) fin channel benefit FinFET performance?",
    "promptVi": "Việc sử dụng vây kênh dẫn không pha tạp (hoặc pha tạp rất nhẹ) mang lại lợi ích gì cho FinFET?",
    "optionsEn": [
      "It eliminates the need for Source and Drain regions",
      "It reduces Random Dopant Fluctuation (RDF) in V_T and increases carrier mobility due to less impurity scattering",
      "It makes V_T equal to 10 V",
      "It increases Coulomb scattering"
    ],
    "optionsVi": [
      "Không cần tạo vùng Source và Drain nữa",
      "Giảm mạnh biến thiên tạp chất ngẫu nhiên (RDF) làm ổn định V_T và tăng độ linh động hạt tải do giảm tán xạ tạp chất",
      "Làm V_T tăng lên 10 V",
      "Làm tăng tán xạ Coulomb"
    ],
    "answer": 1,
    "explain": "MOSFET phẳng phải pha tạp kênh rất đậm để chống SCE → gây tán xạ làm giảm độ linh động và gây lệch V_T ngẫu nhiên (RDF). FinFET kiểm soát bằng hình học 3D nên giữ kênh gần thuần, giảm RDF và tăng tốc độ hạt tải.",
    "terms": "Undoped Fin Channel · Random Dopant Fluctuation (RDF) · Higher Mobility",
    "ref": "Ch 8 FinFET"
  },
  {
    "id": "ed8_14",
    "ch": 8,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "What is the next-generation transistor architecture that succeeds FinFET at advanced nodes (≤ 3 nm / 2 nm) by wrapping the gate around all FOUR sides of stacked horizontal channels?",
    "promptVi": "Kiến trúc transistor thế hệ kế nhiệm FinFET ở các tiến trình siêu nhỏ (≤ 3 nm / 2 nm) với cực cổng bao bọc cả 4 mặt của các tấm kênh xếp chồng ngang là gì?",
    "optionsEn": [
      "Planar JFET",
      "Vacuum Triode",
      "GAA (Gate-All-Around) / Nanosheet (MBCFET)",
      "Point-Contact BJT"
    ],
    "optionsVi": [
      "JFET phẳng",
      "Đèn điện tử 3 cực chân không",
      "GAA (Gate-All-Around) / Nanosheet (MBCFET)",
      "BJT tiếp điểm"
    ],
    "answer": 2,
    "explain": "Lộ trình tiến hóa kiểm soát tĩnh điện: Planar (1 mặt) → FinFET Tri-Gate (3 mặt) → GAA / Nanosheet (4 mặt — bao quanh 360°), đồng thời cho phép chỉnh linh hoạt độ rộng tấm nanosheet để khắc phục nhược điểm Width Quantization.",
    "terms": "GAA (Gate-All-Around) · Nanosheet · 4-sided gate control",
    "ref": "Ch 8 FinFET Roadmap"
  },
  {
    "id": "ed8_15",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "What is 'V_T Roll-off' in short-channel MOSFETs?",
    "promptVi": "Hiện tượng 'V_T Roll-off' (sụt giảm điện áp ngưỡng) trong MOSFET kênh ngắn là gì?",
    "optionsEn": [
      "Threshold voltage V_T drops rapidly as channel length L becomes very short due to charge sharing by Source/Drain depletion regions",
      "Threshold voltage V_T increases exponentially as L shrinks",
      "Supply voltage V_DD drops to zero at high frequency",
      "Output voltage rolls off at -20 dB/decade"
    ],
    "optionsVi": [
      "Điện áp ngưỡng V_T tụt giảm nhanh khi chiều dài kênh L quá ngắn do vùng nghèo Source/Drain chiếm phần lớn điện tích suy giảm (charge sharing)",
      "Điện áp ngưỡng V_T tăng theo hàm mũ khi L nhỏ đi",
      "Điện áp nguồn V_DD giảm về 0 ở tần số cao",
      "Điện áp ra suy giảm ở độ dốc -20 dB/decade"
    ],
    "answer": 0,
    "explain": "Khi L rất ngắn, hai vùng nghèo Source và Drain gánh hộ một phần lớn điện tích suy giảm dưới cổng → cổng chỉ cần V_GS nhỏ hơn đã mở được kênh → V_T tụt nhanh (V_T roll-off).",
    "terms": "V_T Roll-off · Charge Sharing · Short-Channel Effects",
    "ref": "Ch 8 FinFET & SCE"
  },
  {
    "id": "ed8_16",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "How does Velocity Saturation affect the saturation drain current I_D of a short-channel MOSFET compared to the classic long-channel square-law equation?",
    "promptVi": "Hiện tượng Bão hòa vận tốc (Velocity Saturation) ảnh hưởng thế nào đến dòng bão hòa I_D của MOSFET kênh ngắn so với phương trình bậc 2 cổ điển của kênh dài?",
    "optionsEn": [
      "I_D becomes proportional to (V_GS - V_T) linearly instead of (V_GS - V_T)^2",
      "I_D becomes proportional to (V_GS - V_T)^4",
      "I_D drops strictly to zero",
      "I_D becomes independent of V_GS"
    ],
    "optionsVi": [
      "I_D tăng tuyến tính theo (V_GS - V_T) thay vì theo bậc hai (V_GS - V_T)²",
      "I_D tăng theo lũy thừa bậc 4 của (V_GS - V_T)",
      "I_D giảm hẳn về 0",
      "I_D không còn phụ thuộc V_GS"
    ],
    "answer": 0,
    "explain": "Khi điện trường dọc kênh quá lớn, vận tốc trôi hạt tải chạm trần v_sat không tăng thêm được nữa → dòng bão hòa chuyển từ quan hệ bậc hai (V_GS - V_T)² sang tuyến tính theo (V_GS - V_T).",
    "terms": "Velocity Saturation · Linear I_D vs (V_GS - V_T) · v_sat",
    "ref": "Ch 8 FinFET & SCE"
  },
  {
    "id": "ed8_17",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "What is Hot-Carrier Injection (HCI) in scaled short-channel transistors?",
    "promptVi": "Hiện tượng Tiêm hạt tải nóng (Hot-Carrier Injection – HCI) trong transistor kênh ngắn là gì?",
    "optionsEn": [
      "Injecting holes from the emitter of a BJT",
      "Cooling the chip with liquid nitrogen",
      "Carriers accelerated by intense drain electric fields gain enough kinetic energy to enter the gate oxide, causing permanent V_T drift and reliability degradation",
      "Photon absorption in a solar cell"
    ],
    "optionsVi": [
      "Tiêm lỗ trống từ cực phát BJT",
      "Làm mát chip bằng nitơ lỏng",
      "Hạt tải bị gia tốc bởi điện trường cực mạnh gần Drain đạt động năng lớn bắn xuyên vào lớp oxit cổng, gây trôi V_T vĩnh viễn và lão hóa linh kiện",
      "Hấp thụ photon trong pin mặt trời"
    ],
    "answer": 2,
    "explain": "Điện trường cực lớn gần đầu Drain truyền động năng rất cao cho electron ('hot carriers'), khiến chúng vượt rào thế kẹt vào lớp oxit cổng → tạo bẫy điện tích gây trôi V_T và giảm độ bền chip.",
    "terms": "Hot-Carrier Injection (HCI) · Oxide trapping · Reliability degradation",
    "ref": "Ch 8 FinFET & SCE"
  },
  {
    "id": "ed8_18",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "Compared to a planar MOSFET of equivalent layout footprint, why can a FinFET deliver higher drive current (I_on) per unit silicon area?",
    "promptVi": "So với MOSFET phẳng có cùng diện tích chiếm chỗ trên chip (footprint), tại sao FinFET lại cung cấp dòng lái (I_on) trên một đơn vị diện tích cao hơn?",
    "optionsEn": [
      "Because it uses the vertical dimension (2·H_fin sidewalls) to pack larger effective channel width W_eff into a narrow horizontal footprint",
      "Because it runs at 10× higher supply voltage V_DD",
      "Because it removes the drain terminal",
      "Because it has higher gate leakage"
    ],
    "optionsVi": [
      "Vì nó tận dụng chiều thẳng đứng (2 thành bên 2·H_fin) để nhồi bề rộng kênh hiệu dụng W_eff lớn hơn vào cùng diện tích mặt bằng hẹp",
      "Vì nó chạy nguồn V_DD cao gấp 10 lần",
      "Vì nó bỏ cực Drain",
      "Vì dòng rò cực cổng cao hơn"
    ],
    "answer": 0,
    "explain": "Dựng vây cao theo chiều đứng 3D giúp W_eff = 2·H_fin + T_fin lớn hơn hẳn bề rộng chiếm chỗ ngang T_fin trên mặt chip → tăng mạnh mật độ dòng lái I_on trên mỗi đơn vị diện tích.",
    "terms": "Vertical 3D Footprint · Higher I_on per unit area",
    "ref": "Ch 8 FinFET"
  },
  {
    "id": "ed8_19",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "How does FinFET affect the Body Effect coefficient compared to a bulk planar MOSFET?",
    "promptVi": "Cấu trúc FinFET ảnh hưởng thế nào đến Hiệu ứng thân (Body Effect) so với MOSFET phẳng trên đế khối?",
    "optionsEn": [
      "It amplifies the body effect tenfold",
      "It strongly reduces (nearly eliminates) the body effect because the thin fin is fully depleted and dominated by the 3-sided gate",
      "It makes body effect infinite",
      "It has no effect on substrate coupling"
    ],
    "optionsVi": [
      "Nó khuếch đại hiệu ứng thân lên 10 lần",
      "Nó làm giảm mạnh (gần như triệt tiêu) hiệu ứng thân vì vây mỏng suy giảm hoàn toàn và bị chi phối bởi cổng 3 mặt",
      "Nó làm hiệu ứng thân tăng lên vô cùng",
      "Nó không ảnh hưởng gì tới ghép đế nền"
    ],
    "answer": 1,
    "explain": "Do cực cổng ôm 3 mặt vây cực mỏng nên ảnh hưởng tĩnh điện từ đế nền (Body) lên kênh dẫn giảm đi rất nhiều → giảm mạnh Body Effect và giúp SS tiệm cận 60 mV/dec.",
    "terms": "Reduced Body Effect · Fully depleted thin fin",
    "ref": "Ch 8 FinFET"
  },
  {
    "id": "ed8_20",
    "ch": 8,
    "kind": "calc",
    "diff": "hard",
    "promptEn": "A FinFET shows V_T = 0.35 V at V_DS = 0.05 V and V_T = 0.32 V at V_DS = 0.80 V. What is its DIBL parameter in mV/V?",
    "promptVi": "Một FinFET đo được V_T = 0.35 V tại V_DS = 0.05 V và V_T = 0.32 V tại V_DS = 0.80 V. Thông số DIBL (tính bằng mV/V) của linh kiện là bao nhiêu?",
    "optionsEn": [
      "20 mV/V",
      "60 mV/V",
      "40 mV/V",
      "80 mV/V"
    ],
    "optionsVi": [
      "20 mV/V",
      "60 mV/V",
      "40 mV/V",
      "80 mV/V"
    ],
    "answer": 2,
    "explain": "DIBL = -ΔV_T / ΔV_DS = (0.35 - 0.32) V / (0.80 - 0.05) V = 30 mV / 0.75 V = 40 mV/V (mức rất tốt điển hình cho FinFET; MOSFET phẳng kênh ngắn thường >100 mV/V).",
    "terms": "DIBL = -ΔV_T / ΔV_DS (mV/V)",
    "ref": "Ch 8 FinFET & SCE"
  },
  {
    "id": "ed8_21",
    "ch": 8,
    "kind": "calc",
    "diff": "hard",
    "promptEn": "A FinFET has a Subthreshold Swing SS = 65 mV/decade. By approximately how many orders of magnitude does its subthreshold leakage current I_D drop when V_GS is reduced by 195 mV below V_T?",
    "promptVi": "Một FinFET có độ dốc dưới ngưỡng SS = 65 mV/decade. Khi giảm V_GS xuống thêm 195 mV dưới ngưỡng V_T, dòng rò dưới ngưỡng I_D giảm đi khoảng bao nhiêu bậc độ lớn (lần 10^n)?",
    "optionsEn": [
      "3 orders of magnitude (1,000×)",
      "2 orders of magnitude (100×)",
      "1 order of magnitude (10×)",
      "6 orders of magnitude (1,000,000×)"
    ],
    "optionsVi": [
      "3 bậc (giảm 1.000 lần)",
      "2 bậc (giảm 100 lần)",
      "1 bậc (giảm 10 lần)",
      "6 bậc (giảm 1.000.000 lần)"
    ],
    "answer": 0,
    "explain": "Số decade giảm = ΔV_GS / SS = 195 mV / 65 mV/dec = 3 decades ⇒ dòng rò giảm 10³ = 1.000 lần!",
    "terms": "Subthreshold Swing (SS) · Decades = ΔV_GS / SS",
    "ref": "Ch 8 FinFET & SCE"
  },
  {
    "id": "ed8_22",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "In FinFETs, why does a 'Metal Gate' replace traditional heavily-doped Polysilicon gates alongside High-κ dielectrics?",
    "promptVi": "Trong FinFET, tại sao 'Cổng kim loại' (Metal Gate) được dùng thay cho cổng Polysilicon truyền thống đi kèm lớp điện môi High-κ?",
    "optionsEn": [
      "To eliminate poly-depletion effect, lower gate resistance, and tune threshold voltage V_T via metal work-function engineering",
      "Because Polysilicon melts at room temperature",
      "To make the gate transparent to visible light",
      "To eliminate the need for Source and Drain contacts"
    ],
    "optionsVi": [
      "Để loại bỏ hiệu ứng suy giảm poly (poly-depletion), giảm điện trở cổng và điều chỉnh V_T bằng công thoát (work function) của kim loại",
      "Vì Polysilicon nóng chảy ở nhiệt độ phòng",
      "Để cổng trong suốt với ánh sáng nhìn thấy",
      "Để bỏ chân tiếp xúc Source và Drain"
    ],
    "answer": 0,
    "explain": "Vì vây FinFET pha tạp rất nhẹ (undoped channel), việc chỉnh V_T cho NMOS và PMOS dựa chủ yếu vào công thoát (Work Function) của cổng kim loại, đồng thời bỏ được hiệu ứng poly-depletion và giảm điện trở cổng.",
    "terms": "Metal Gate · Work-Function Engineering · Poly-depletion elimination",
    "ref": "Ch 8 FinFET"
  },
  {
    "id": "ed8_23",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "What is one notable electrical drawback (parasitic trade-off) of 3D FinFETs compared to planar MOSFETs?",
    "promptVi": "Một nhược điểm ký sinh đáng chú ý về mặt điện của 3D FinFET so với MOSFET phẳng là gì?",
    "optionsEn": [
      "Inability to switch faster than 1 kHz",
      "Higher parasitic gate-to-source/drain capacitance (fringing capacitance) and higher source/drain series resistance in very narrow fins",
      "Complete loss of saturation region",
      "Zero subthreshold swing"
    ],
    "optionsVi": [
      "Không thể chuyển mạch nhanh hơn 1 kHz",
      "Điện dung ký sinh giữa cổng với nguồn/máng (fringing capacitance) và điện trở nối tiếp Source/Drain lớn hơn trên các vây rất mảnh",
      "Mất hoàn toàn vùng bão hòa",
      "Độ dốc dưới ngưỡng bằng 0"
    ],
    "answer": 1,
    "explain": "Cấu trúc 3D vây dựng đứng tạo diện tích mặt bên sát nhau lớn → điện dung ký sinh (fringing capacitance) cao hơn và vây quá mảnh làm tăng điện trở nối tiếp S/D (khắc phục bằng kỹ thuật Epitaxial raised S/D).",
    "terms": "Parasitic Fringing Capacitance · Series S/D Resistance · Raised S/D",
    "ref": "Ch 8 FinFET"
  },
  {
    "id": "ed8_24",
    "ch": 8,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "Which sequence correctly orders modern CMOS transistor structures from WEAKEST to STRONGEST electrostatic gate control over the channel?",
    "promptVi": "Thứ tự nào sắp xếp đúng các cấu trúc transistor CMOS từ khả năng kiểm soát tĩnh điện YẾU NHẤT đến MẠNH NHẤT?",
    "optionsEn": [
      "GAA Nanosheet → FinFET → Planar MOSFET",
      "Planar MOSFET → GAA Nanosheet → FinFET",
      "FinFET → Planar MOSFET → GAA Nanosheet",
      "Planar MOSFET (1-sided) → FinFET Tri-Gate (3-sided) → GAA Nanosheet (4-sided)"
    ],
    "optionsVi": [
      "GAA Nanosheet → FinFET → MOSFET phẳng",
      "MOSFET phẳng → GAA Nanosheet → FinFET",
      "FinFET → MOSFET phẳng → GAA Nanosheet",
      "MOSFET phẳng (1 mặt) → FinFET Tri-Gate (3 mặt) → GAA Nanosheet (4 mặt)"
    ],
    "answer": 3,
    "explain": "Càng nhiều mặt cực cổng ôm quanh kênh dẫn thì kiểm soát tĩnh điện càng mạnh và chống hiệu ứng kênh ngắn (SCE) càng tốt: Planar (1) < FinFET (3) < GAA (4).",
    "terms": "Scaling Roadmap · Planar (1) → FinFET (3) → GAA (4)",
    "ref": "Ch 8 FinFET Roadmap"
  },
  {
    "id": "ed8_25",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "How does GAA (Gate-All-Around / Nanosheet) overcome the 'Width Quantization' limitation of FinFET?",
    "promptVi": "Công nghệ GAA (Gate-All-Around / Nanosheet) khắc phục hạn chế 'Lượng tử hóa bề rộng' (Width Quantization) của FinFET bằng cách nào?",
    "optionsEn": [
      "By removing the gate dielectric",
      "By allowing designers to continuously vary the horizontal width of the stacked nanosheets within a transistor",
      "By reverting back to 1-sided planar gates",
      "By doubling the threshold voltage"
    ],
    "optionsVi": [
      "Bằng cách bỏ lớp điện môi cổng",
      "Bằng cách cho phép người thiết kế thay đổi linh hoạt bề rộng ngang của các tấm nanosheet xếp chồng trong cùng một transistor",
      "Bằng cách quay lại dùng cổng phẳng 1 mặt",
      "Bằng cách tăng gấp đôi điện áp ngưỡng"
    ],
    "answer": 1,
    "explain": "Trong GAA Nanosheet, chiều rộng ngang của từng lá bán dẫn xếp chồng có thể điều chỉnh liên tục theo nhu cầu dòng lái (khác với FinFET bị khóa cứng theo bội số nguyên của số vây).",
    "terms": "GAA Nanosheet · Continuous Sheet Width · Overcomes Width Quantization",
    "ref": "Ch 8 FinFET Roadmap"
  }
];
