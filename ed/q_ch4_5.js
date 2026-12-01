window.ED_Q_CH4_5 = [
  {
    "id": "ed4_01",
    "ch": 4,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "Why is a BJT called a 'bipolar' device?",
    "promptVi": "Tại sao transistor BJT được gọi là linh kiện 'lưỡng cực' (bipolar)?",
    "optionsEn": [
      "It requires two separate DC power supplies",
      "It has two collector terminals",
      "It can only conduct current in two alternating directions",
      "Both free electrons and holes participate in current conduction"
    ],
    "optionsVi": [
      "Nó đòi hỏi hai nguồn điện áp một chiều độc lập",
      "Nó có hai cực thu (collector)",
      "Nó chỉ dẫn điện theo hai chiều xoay chiều",
      "Cả điện tử tự do và lỗ trống đều tham gia vào quá trình dẫn điện"
    ],
    "answer": 3,
    "explain": "Thuật ngữ 'bipolar' (lưỡng cực) xuất phát từ việc cả hai loại hạt mang điện — electron tự do (free electrons) và lỗ trống (holes) — đều tham gia dẫn điện bên trong BJT, khác với FET là linh kiện đơn cực (unipolar).",
    "terms": "Bipolar · Free electrons & Holes · Unipolar",
    "ref": "Floyd Ch 4–1 · Slide Ch 4 BJT"
  },
  {
    "id": "ed4_02",
    "ch": 4,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "Which doping profile accurately describes the three regions of a standard BJT?",
    "promptVi": "Phân bố nồng độ pha tạp nào mô tả chính xác 3 miền của một BJT tiêu chuẩn?",
    "optionsEn": [
      "Emitter heavily doped, Base lightly doped and very thin, Collector moderately doped with largest area",
      "Emitter lightly doped, Base heavily doped, Collector lightly doped",
      "All three regions are equally doped for symmetry",
      "Collector heavily doped, Base thick and moderately doped, Emitter smallest"
    ],
    "optionsVi": [
      "Emitter pha tạp rất đậm, Base pha tạp rất nhẹ và cực mỏng, Collector pha tạp trung bình và diện tích lớn nhất",
      "Emitter pha tạp nhẹ, Base pha tạp đậm, Collector pha tạp nhẹ",
      "Cả ba miền pha tạp bằng nhau để đối xứng",
      "Collector pha tạp đậm nhất, Base dày pha tạp trung bình, Emitter nhỏ nhất"
    ],
    "answer": 0,
    "explain": "Emitter pha tạp rất đậm để đạt hiệu suất tiêm hạt cao (γ → 1); Base rất mỏng & pha tạp nhẹ để giảm tái hợp (α_T → 1); Collector có diện tích lớn nhất để tản nhiệt tốt.",
    "terms": "Heavily doped Emitter · Thin lightly doped Base · Largest Collector area",
    "ref": "Floyd Ch 4–1 · Slide Ch 4 BJT"
  },
  {
    "id": "ed4_03",
    "ch": 4,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "For a BJT to operate in the forward-active (linear amplifier) region, how must its two pn junctions be biased?",
    "promptVi": "Để BJT hoạt động ở chế độ tích cực thuận (khuếch đại tuyến tính), hai tiếp giáp pn phải được phân cực như thế nào?",
    "optionsEn": [
      "BE reverse-biased and BC forward-biased",
      "Both BE and BC forward-biased",
      "BE forward-biased and BC reverse-biased",
      "Both BE and BC reverse-biased"
    ],
    "optionsVi": [
      "BE phân cực ngược và BC phân cực thuận",
      "Cả BE và BC đều phân cực thuận",
      "BE phân cực thuận và BC phân cực ngược",
      "Cả BE và BC đều phân cực ngược"
    ],
    "answer": 2,
    "explain": "Trong vùng tích cực thuận (Forward-Active), tiếp giáp Base-Emitter (BE) phân cực thuận để tiêm hạt tải vào Base, còn tiếp giáp Base-Collector (BC) phân cực ngược để cuốn hạt tải sang Collector.",
    "terms": "Forward-Active · Forward-biased BE · Reverse-biased BC",
    "ref": "Floyd Ch 4–2 · Slide Ch 4 BJT"
  },
  {
    "id": "ed4_04",
    "ch": 4,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "When a BJT is driven deep into saturation (closed switch ON), what is the biasing state of both pn junctions?",
    "promptVi": "Khi BJT bị đưa vào vùng bão hòa sâu (khóa đóng ON), trạng thái phân cực của cả hai tiếp giáp pn là gì?",
    "optionsEn": [
      "BE forward-biased, BC reverse-biased",
      "Both BE and BC are forward-biased",
      "Both BE and BC are reverse-biased",
      "BE reverse-biased, BC zero-biased"
    ],
    "optionsVi": [
      "BE phân cực thuận, BC phân cực ngược",
      "Cả tiếp giáp BE và BC đều phân cực thuận",
      "Cả tiếp giáp BE và BC đều phân cực ngược",
      "BE phân cực ngược, BC không phân cực"
    ],
    "answer": 1,
    "explain": "Ở vùng bão hòa (Saturation), điện áp V_CE giảm xuống thấp (~0.2 V < V_BE ≈ 0.7 V) khiến tiếp giáp BC cũng trở nên phân cực thuận giống BE.",
    "terms": "Saturation Region · Both junctions forward-biased · Closed switch",
    "ref": "Floyd Ch 4–5 · Slide Ch 4 BJT (2)"
  },
  {
    "id": "ed4_05",
    "ch": 4,
    "kind": "calc",
    "diff": "easy",
    "promptEn": "A BJT operating in the active region has I_B = 40 µA and β_DC = 120. What are I_C and I_E?",
    "promptVi": "Một BJT làm việc trong vùng tích cực có I_B = 40 µA và β_DC = 120. Giá trị I_C và I_E là bao nhiêu?",
    "optionsEn": [
      "I_C = 4.80 mA, I_E = 4.84 mA",
      "I_C = 4.84 mA, I_E = 4.80 mA",
      "I_C = 3.00 mA, I_E = 3.04 mA",
      "I_C = 4.80 mA, I_E = 4.76 mA"
    ],
    "optionsVi": [
      "I_C = 4.80 mA, I_E = 4.84 mA",
      "I_C = 4.84 mA, I_E = 4.80 mA",
      "I_C = 3.00 mA, I_E = 3.04 mA",
      "I_C = 4.80 mA, I_E = 4.76 mA"
    ],
    "answer": 0,
    "explain": "I_C = β_DC · I_B = 120 × 40 µA = 4800 µA = 4.80 mA. Theo KCL: I_E = I_C + I_B = 4.80 mA + 0.04 mA = 4.84 mA (I_E luôn lớn nhất).",
    "terms": "I_C = β_DC · I_B · I_E = I_C + I_B",
    "ref": "Floyd Ch 4–3"
  },
  {
    "id": "ed4_06",
    "ch": 4,
    "kind": "calc",
    "diff": "easy",
    "promptEn": "If a transistor has α_DC = 0.99, what is its DC current gain β_DC?",
    "promptVi": "Nếu một transistor có hệ số α_DC = 0.99, hệ số khuếch đại dòng một chiều β_DC bằng bao nhiêu?",
    "optionsEn": [
      "0.99",
      "9.9",
      "99",
      "100"
    ],
    "optionsVi": [
      "0.99",
      "9.9",
      "99",
      "100"
    ],
    "answer": 2,
    "explain": "Áp dụng công thức liên hệ: β_DC = α_DC / (1 - α_DC) = 0.99 / (1 - 0.99) = 0.99 / 0.01 = 99.",
    "terms": "Alpha (α_DC) · Beta (β_DC) · β = α / (1 - α)",
    "ref": "Slide Ch 4 BJT · Floyd Ch 4–3"
  },
  {
    "id": "ed4_07",
    "ch": 4,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "In an NPN BJT operating in the forward-active mode, how do electrons move across the base and then into the collector?",
    "promptVi": "Trong BJT NPN hoạt động ở chế độ tích cực thuận, các electron di chuyển qua miền Base rồi sang Collector bằng cơ chế nào?",
    "optionsEn": [
      "Drift through the base, then diffuse into the collector",
      "Diffuse across the thin base, then are swept (drift) by the reverse-biased BC electric field into the collector",
      "Tunnel directly from emitter to collector without entering the base",
      "Recombine 98% in the base and only 2% reach the collector"
    ],
    "optionsVi": [
      "Trôi (drift) qua miền Base, sau đó khuếch tán sang Collector",
      "Khuếch tán (diffuse) qua miền Base mỏng, rồi bị điện trường ngược của tiếp giáp BC cuốn/trôi (drift) sang Collector",
      "Xuyên hầm trực tiếp từ Emitter sang Collector mà không qua Base",
      "98% tái hợp tại Base và chỉ 2% sang được Collector"
    ],
    "answer": 1,
    "explain": "Electron tiêm từ E vào B sẽ khuếch tán (diffusion) do chênh lệch nồng độ qua miền Base rất mỏng (chỉ ~1–2% tái hợp thành I_B), rồi tới biên BC thì bị điện trường ngược mạnh cuốn/trôi (drift/swept) sang Collector.",
    "terms": "Diffusion across Base · Drift/Swept at BC junction",
    "ref": "Floyd Ch 4–2 · Slide Ch 4 BJT"
  },
  {
    "id": "ed4_08",
    "ch": 4,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "What is the relationship between collector-emitter leakage current I_CEO (base open) and collector-base leakage current I_CBO (emitter open)?",
    "promptVi": "Mối quan hệ giữa dòng rò C–E khi hở cực Base (I_CEO) và dòng rò C–B khi hở cực Emitter (I_CBO) là gì?",
    "optionsEn": [
      "I_CEO = I_CBO / β_DC",
      "I_CEO = I_CBO / (1 - α_DC) ≈ (β_DC + 1) · I_CBO",
      "I_CEO = I_CBO (they are identical)",
      "I_CEO = α_DC · I_CBO"
    ],
    "optionsVi": [
      "I_CEO = I_CBO / β_DC",
      "I_CEO = I_CBO / (1 - α_DC) ≈ (β_DC + 1) · I_CBO",
      "I_CEO = I_CBO (hoàn toàn bằng nhau)",
      "I_CEO = α_DC · I_CBO"
    ],
    "answer": 1,
    "explain": "Khi hở cực Base (I_B = 0), dòng rò I_CBO bị khuếch đại qua cơ chế transistor nên I_CEO = I_CBO / (1 - α_DC) ≈ (β_DC + 1)·I_CBO — lớn hơn I_CBO rất nhiều lần.",
    "terms": "Leakage Current · I_CBO · I_CEO",
    "ref": "Slide Ch 4 BJT"
  },
  {
    "id": "ed4_09",
    "ch": 4,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "What causes the Early Effect (Base-Width Modulation) on the CE collector characteristic curves?",
    "promptVi": "Nguyên nhân vật lý gây ra Hiệu ứng Early (điều chế bề rộng miền Base) trên họ đặc tuyến ngõ ra mắc CE là gì?",
    "optionsEn": [
      "Forward biasing the BC junction eliminates base recombination",
      "Increasing V_BE causes avalanche breakdown at the emitter junction",
      "Increasing temperature lowers β_DC toward zero",
      "Increasing V_CE widens the BC depletion region into the base, narrowing the effective base width W_B and slightly increasing I_C"
    ],
    "optionsVi": [
      "Phân cực thuận tiếp giáp BC triệt tiêu tái hợp tại Base",
      "Tăng V_BE gây đánh thủng thác lũ tại tiếp giáp Emitter",
      "Tăng nhiệt độ làm β_DC giảm về 0",
      "Tăng V_CE làm vùng nghèo BC mở rộng lấn vào Base, co hẹp bề rộng hiệu dụng W_B nên giảm tái hợp và làm I_C tăng nhẹ"
    ],
    "answer": 3,
    "explain": "Khi tăng V_CE, phân cực ngược tiếp giáp BC tăng làm vùng nghèo nở sâu vào miền Base → giảm bề rộng hiệu dụng W_B → I_C tăng dốc nhẹ thay vì nằm ngang tuyệt đối, tạo ra điện trở ra r_o ≈ V_A / I_CQ.",
    "terms": "Early Effect · Base-Width Modulation · Early Voltage V_A · Output resistance r_o",
    "ref": "Slide Ch 4 BJT (3) · Floyd Ch 4–3"
  },
  {
    "id": "ed4_10",
    "ch": 4,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "How does 'punch-through' differ from 'avalanche breakdown' in a BJT?",
    "promptVi": "Hiện tượng 'xuyên thủng' (punch-through) khác gì với 'đánh thủng thác lũ' (avalanche breakdown) ở BJT?",
    "optionsEn": [
      "Punch-through happens only in saturation, while avalanche happens in cutoff",
      "Avalanche breakdown only occurs in PNP transistors",
      "Punch-through is caused by excessive forward base current melting the bond wire",
      "Punch-through occurs when the widening BC depletion region reaches all the way through the base to touch the BE depletion region"
    ],
    "optionsVi": [
      "Punch-through chỉ xảy ra ở bão hòa, còn đánh thủng thác lũ xảy ra ở ngắt",
      "Đánh thủng thác lũ chỉ xảy ra ở transistor PNP",
      "Punch-through do dòng Base thuận quá lớn làm chảy dây nối chân",
      "Punch-through xảy ra khi vùng nghèo BC mở rộng xuyên hết miền Base chạm tới vùng nghèo BE làm mất rào cản điều khiển"
    ],
    "answer": 3,
    "explain": "Avalanche breakdown là do va chạm ion hóa hạt tải dưới điện trường ngược quá mạnh tại BC; còn Punch-through là do vùng nghèo BC phình rộng chạm thẳng sang vùng nghèo BE (khi Base quá mỏng và V_CB quá lớn).",
    "terms": "Punch-Through · Avalanche Breakdown · Depletion region",
    "ref": "Slide Ch 4 BJT · Floyd Ch 4–3"
  },
  {
    "id": "ed4_11",
    "ch": 4,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "Which condition defines a 'stiff' voltage-divider bias circuit so that base loading can be neglected?",
    "promptVi": "Điều kiện nào xác định mạch phân cực cầu phân áp 'cứng' (stiff voltage divider) để có thể bỏ qua tải dòng Base?",
    "optionsEn": [
      "R_1 ≥ 10 · R_2",
      "R_C ≥ 10 · R_E",
      "β_DC · R_E ≥ 10 · R_2",
      "β_DC · R_C ≤ 10 · R_1"
    ],
    "optionsVi": [
      "R_1 ≥ 10 · R_2",
      "R_C ≥ 10 · R_E",
      "β_DC · R_E ≥ 10 · R_2",
      "β_DC · R_C ≤ 10 · R_1"
    ],
    "answer": 2,
    "explain": "Điện trở vào DC nhìn từ cực Base là R_in(base) ≈ β_DC · R_E. Khi β_DC · R_E ≥ 10 · R_2, dòng rẽ vào Base rất nhỏ so với dòng qua R_2 nên V_B ≈ V_CC · R_2 / (R_1 + R_2) gần như độc lập với β_DC.",
    "terms": "Stiff Voltage Divider · R_in(base) = β_DC · R_E ≥ 10 · R_2",
    "ref": "Floyd Ch 5–2 · Slide Ch 4 BJT (2)"
  },
  {
    "id": "ed4_12",
    "ch": 4,
    "kind": "calc",
    "diff": "medium",
    "promptEn": "In a stiff voltage-divider BJT circuit with V_CC = 12 V, R_1 = 22 kΩ, R_2 = 6.8 kΩ, R_C = 1.5 kΩ, and R_E = 1.0 kΩ (V_BE = 0.7 V), what are V_B and I_E?",
    "promptVi": "Trong mạch cầu phân áp cứng có V_CC = 12 V, R_1 = 22 kΩ, R_2 = 6.8 kΩ, R_C = 1.5 kΩ, R_E = 1.0 kΩ (V_BE = 0.7 V), tính V_B và I_E?",
    "optionsEn": [
      "V_B = 9.17 V, I_E = 8.47 mA",
      "V_B = 2.83 V, I_E = 2.83 mA",
      "V_B = 3.71 V, I_E = 3.01 mA",
      "V_B = 2.83 V, I_E = 2.13 mA"
    ],
    "optionsVi": [
      "V_B = 9.17 V, I_E = 8.47 mA",
      "V_B = 2.83 V, I_E = 2.83 mA",
      "V_B = 3.71 V, I_E = 3.01 mA",
      "V_B = 2.83 V, I_E = 2.13 mA"
    ],
    "answer": 3,
    "explain": "V_B = 12 × 6.8 / (22 + 6.8) = 12 × 6.8 / 28.8 = 2.833 V. V_E = V_B - 0.7 = 2.133 V. Suy ra I_E = V_E / R_E = 2.133 V / 1.0 kΩ = 2.13 mA.",
    "terms": "Voltage-Divider Bias · V_B · V_E = V_B - 0.7 V",
    "ref": "Floyd Ch 5–2"
  },
  {
    "id": "ed4_13",
    "ch": 4,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "Why is fixed-bias (base-bias) rarely used for linear BJT amplifiers?",
    "promptVi": "Tại sao mạch phân cực cố định (fixed-bias / base-bias) ít được dùng cho mạch khuếch đại tuyến tính?",
    "optionsEn": [
      "Its Q-point is highly sensitive to variations in β_DC and temperature",
      "It requires too many resistors",
      "It cannot provide any voltage gain",
      "It always forces the transistor into cutoff"
    ],
    "optionsVi": [
      "Điểm làm việc tĩnh Q trôi dạt rất mạnh theo sự thay đổi của β_DC và nhiệt độ",
      "Nó đòi hỏi quá nhiều điện trở",
      "Nó không tạo được độ lợi điện áp",
      "Nó luôn ép transistor rơi vào vùng ngắt"
    ],
    "answer": 0,
    "explain": "Ở Fixed-Bias, I_B = (V_CC - V_BE)/R_B cố định nên I_C = β_DC·I_B tỷ lệ trực tiếp với β_DC; khi thay transistor hoặc nóng lên, β_DC thay đổi làm điểm Q trượt mạnh về bão hòa.",
    "terms": "Fixed-Bias · Q-point instability · β_DC dependence",
    "ref": "Floyd Ch 5–3 · Slide Ch 4 BJT (2)"
  },
  {
    "id": "ed4_14",
    "ch": 4,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "How does an emitter resistor R_E stabilize the DC operating point (Q-point) against rising temperature?",
    "promptVi": "Điện trở cực phát R_E ổn định điểm tĩnh Q như thế nào khi nhiệt độ tăng?",
    "optionsEn": [
      "R_E increases β_DC proportionally with temperature",
      "R_E increases its resistance to infinity when hot",
      "R_E shorts the collector to ground to dump excess current",
      "Rising I_C increases V_E = I_E·R_E, which reduces V_BE and I_B, opposing the increase in I_C (negative DC feedback)"
    ],
    "optionsVi": [
      "R_E làm tăng β_DC tỷ lệ thuận với nhiệt độ",
      "R_E tăng điện trở lên vô cùng khi nóng",
      "R_E nối tắt cực Collector xuống đất để xả dòng thừa",
      "I_C tăng làm V_E = I_E·R_E tăng → kéo V_BE và I_B giảm → kìm hãm sự tăng của I_C (hồi tiếp âm DC)"
    ],
    "answer": 3,
    "explain": "Chuỗi hồi tiếp âm ổn định nhiệt: Nhiệt ↑ → I_C ↑ → I_E ↑ → V_E = I_E·R_E ↑ → V_BE = V_B - V_E ↓ → I_B ↓ → kéo I_C giảm trở lại.",
    "terms": "Emitter-Stabilized Bias · Negative DC Feedback · Thermal stability",
    "ref": "Slide Ch 4 BJT (2) · Floyd Ch 5–3"
  },
  {
    "id": "ed4_15",
    "ch": 4,
    "kind": "calc",
    "diff": "hard",
    "promptEn": "A BJT switching circuit has V_CC = 10 V, R_C = 1 kΩ, V_CE(sat) ≈ 0 V, and β_DC = 50. What is the minimum base current I_B(min) required to guarantee saturation, and what happens to I_C if I_B is increased to 0.5 mA?",
    "promptVi": "Mạch khóa BJT có V_CC = 10 V, R_C = 1 kΩ, V_CE(sat) ≈ 0 V, β_DC = 50. Dòng Base tối thiểu I_B(min) để đạt bão hòa là bao nhiêu, và điều gì xảy ra với I_C nếu tăng I_B lên 0.5 mA?",
    "optionsEn": [
      "I_B(min) = 0.2 mA; at I_B = 0.5 mA, I_C jumps to 25 mA",
      "I_B(min) = 2.0 mA; I_C increases linearly to 100 mA",
      "I_B(min) = 0.5 mA; I_C drops to 0 mA",
      "I_B(min) = 0.2 mA; at I_B = 0.5 mA, I_C remains capped at I_C(sat) = 10 mA"
    ],
    "optionsVi": [
      "I_B(min) = 0.2 mA; khi I_B = 0.5 mA, I_C tăng vọt lên 25 mA",
      "I_B(min) = 2.0 mA; I_C tăng tuyến tính lên 100 mA",
      "I_B(min) = 0.5 mA; I_C tụt về 0 mA",
      "I_B(min) = 0.2 mA; khi I_B = 0.5 mA, I_C vẫn bị chặn trần tại I_C(sat) = 10 mA"
    ],
    "answer": 3,
    "explain": "Bẫy kinh điển! I_C(sat) = 10 V / 1 kΩ = 10 mA ⇒ I_B(min) = 10 mA / 50 = 0.2 mA. Khi đã vào bão hòa (I_B = 0.5 mA > 0.2 mA), công thức I_C = β·I_B KHÔNG còn đúng; dòng I_C bị giới hạn bởi mạch ngoài ở 10 mA.",
    "terms": "BJT as a Switch · I_C(sat) · I_B(min) = I_C(sat)/β_DC",
    "ref": "Floyd Ch 4–5 · Slide Ch 4 BJT (2)"
  },
  {
    "id": "ed4_16",
    "ch": 4,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "In BJT switching waveforms, what are the two components of turn-off time (t_off)?",
    "promptVi": "Trên dạng sóng chuyển mạch của BJT, hai thành phần tạo nên thời gian ngắt (t_off) là gì?",
    "optionsEn": [
      "Delay time (t_d) + Rise time (t_r)",
      "Storage time (t_s) + Fall time (t_f)",
      "Rise time (t_r) + Fall time (t_f)",
      "Delay time (t_d) + Storage time (t_s)"
    ],
    "optionsVi": [
      "Thời gian trễ (t_d) + Thời gian sườn tăng (t_r)",
      "Thời gian lưu trữ (t_s) + Thời gian sườn giảm (t_f)",
      "Thời gian sườn tăng (t_r) + Thời gian sườn giảm (t_f)",
      "Thời gian trễ (t_d) + Thời gian lưu trữ (t_s)"
    ],
    "answer": 1,
    "explain": "Thời gian đóng t_on = t_d + t_r; thời gian ngắt t_off = t_s + t_f, trong đó thời gian lưu trữ t_s (xả lượng hạt tải dư tích tụ trong Base khi bão hòa sâu) thường là nguyên nhân chính gây chậm ngắt.",
    "terms": "Turn-on time (t_d + t_r) · Turn-off time (t_s + t_f) · Storage time",
    "ref": "Slide Ch 4 BJT (2) · Floyd Ch 4–5"
  },
  {
    "id": "ed4_17",
    "ch": 4,
    "kind": "calc",
    "diff": "easy",
    "promptEn": "At room temperature, if a BJT is biased at I_E = 2.5 mA, what is its internal AC emitter resistance r_e'?",
    "promptVi": "Ở nhiệt độ phòng, nếu BJT được phân cực với I_E = 2.5 mA, điện trở xoay chiều nội tại cực phát r_e' bằng bao nhiêu?",
    "optionsEn": [
      "2.5 Ω",
      "25 Ω",
      "10 Ω",
      "100 Ω"
    ],
    "optionsVi": [
      "2.5 Ω",
      "25 Ω",
      "10 Ω",
      "100 Ω"
    ],
    "answer": 2,
    "explain": "Theo công thức chuẩn trong Floyd & Boylestad: r_e' ≈ 25 mV / I_E = 25 mV / 2.5 mA = 10 Ω.",
    "terms": "Internal AC emitter resistance r_e' = 25 mV / I_E",
    "ref": "Floyd Ch 6–2 · Slide Ch 4 BJT (3)"
  },
  {
    "id": "ed4_18",
    "ch": 4,
    "kind": "calc",
    "diff": "medium",
    "promptEn": "A Common-Emitter (CE) amplifier has r_e' = 12.5 Ω, R_C = 2.2 kΩ, R_L = 2.2 kΩ, and a fully bypassed emitter resistor R_E. Neglecting r_o, what is the AC voltage gain A_v?",
    "promptVi": "Mạch khuếch đại CE có r_e' = 12.5 Ω, R_C = 2.2 kΩ, R_L = 2.2 kΩ và điện trở R_E được nối tắt hoàn toàn bằng tụ bypass C_E. Bỏ qua r_o, độ lợi điện áp xoay chiều A_v bằng bao nhiêu?",
    "optionsEn": [
      "+88",
      "-1.0",
      "-176",
      "-88"
    ],
    "optionsVi": [
      "+88",
      "-1.0",
      "-176",
      "-88"
    ],
    "answer": 3,
    "explain": "Tổng trở tải AC: R_c = R_C || R_L = 2.2 kΩ || 2.2 kΩ = 1.1 kΩ = 1100 Ω. Độ lợi mạch CE đảo pha 180°: A_v = -R_c / r_e' = -1100 / 12.5 = -88.",
    "terms": "Common-Emitter · Bypass capacitor C_E · A_v = -(R_C || R_L) / r_e'",
    "ref": "Floyd Ch 6–3 · Slide Ch 4 BJT (3)"
  },
  {
    "id": "ed4_19",
    "ch": 4,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "Which BJT amplifier configuration is also called an 'Emitter-Follower' and is primarily used for impedance matching (buffering)?",
    "promptVi": "Cấu hình khuếch đại BJT nào còn được gọi là 'Mạch lặp cực phát' (Emitter-Follower) và dùng chủ yếu để phối hợp trở kháng (mạch đệm)?",
    "optionsEn": [
      "Common-Collector (CC)",
      "Common-Base (CB)",
      "Common-Emitter (CE)",
      "Differential Pair"
    ],
    "optionsVi": [
      "Cực thu chung (CC)",
      "Cực gốc chung (CB)",
      "Cực phát chung (CE)",
      "Cặp vi sai (Differential Pair)"
    ],
    "answer": 0,
    "explain": "Common-Collector (CC / Emitter-Follower) có độ lợi áp A_v ≈ 1 (đồng pha 0°), trở kháng vào rất cao (≈ β·R_E) và trở kháng ra rất thấp (≈ r_e' || R_E), lý tưởng làm tầng đệm (buffer).",
    "terms": "Common-Collector (CC) · Emitter-Follower · Buffer · High Z_in, Low Z_out",
    "ref": "Floyd Ch 6–4 · Slide Ch 4 BJT (3)"
  },
  {
    "id": "ed4_20",
    "ch": 4,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "Which BJT amplifier configuration produces a 180° phase inversion between the input and output signals?",
    "promptVi": "Cấu hình khuếch đại BJT nào gây ra sự đảo pha 180° giữa tín hiệu vào và tín hiệu ra?",
    "optionsEn": [
      "Common-Emitter (CE) only",
      "Common-Collector (CC) only",
      "Common-Base (CB) only",
      "Both CE and CB"
    ],
    "optionsVi": [
      "Chỉ cực phát chung (CE)",
      "Chỉ cực thu chung (CC)",
      "Chỉ cực gốc chung (CB)",
      "Cả CE và CB"
    ],
    "answer": 0,
    "explain": "Trong 3 cấu hình cơ bản của BJT, duy nhất Common-Emitter (CE) đảo pha 180° (A_v mang dấu âm); cả CC và CB đều đồng pha 0°.",
    "terms": "180° Phase Inversion · Common-Emitter (CE)",
    "ref": "Floyd Ch 6–3 to 6–5"
  },
  {
    "id": "ed4_21",
    "ch": 4,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "What are the distinguishing impedance and gain traits of a Common-Base (CB) amplifier?",
    "promptVi": "Đặc trưng nổi bật về trở kháng và độ lợi của mạch khuếch đại cực gốc chung (Common-Base – CB) là gì?",
    "optionsEn": [
      "Very low Z_in (≈ r_e'), high non-inverting A_v, and A_i ≈ α < 1",
      "Very high Z_in, A_v < 1, A_i ≈ β",
      "Very low Z_out, 180° phase shift, highest power gain",
      "Infinite Z_in and zero voltage gain"
    ],
    "optionsVi": [
      "Z_in rất thấp (≈ r_e'), độ lợi áp A_v cao đồng pha 0°, và độ lợi dòng A_i ≈ α < 1",
      "Z_in rất cao, A_v < 1, A_i ≈ β",
      "Z_out rất thấp, đảo pha 180°, độ lợi công suất cao nhất",
      "Z_in vô cùng và độ lợi áp bằng 0"
    ],
    "answer": 0,
    "explain": "Mắc CB đưa tín hiệu vào Emitter nên Z_in ≈ r_e' rất nhỏ, lấy ra ở Collector nên A_v ≈ +(R_C || R_L)/r_e' lớn và đồng pha 0°, độ lợi dòng A_i ≈ α < 1; rất thích hợp khuếch đại cao tần (RF).",
    "terms": "Common-Base (CB) · Low Z_in · High A_v · A_i < 1 · RF amplifier",
    "ref": "Floyd Ch 6–5 · Slide Ch 4 BJT (3)"
  },
  {
    "id": "ed4_22",
    "ch": 4,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "In the hybrid h-parameter model for a Common-Emitter BJT, what does h_ie represent?",
    "promptVi": "Trong mô hình tham số lai (h-parameters) mắc CE của BJT, tham số h_ie biểu thị đại lượng nào?",
    "optionsEn": [
      "AC forward current gain (β_ac)",
      "Input impedance with output shorted (β_ac · r_e')",
      "Output conductance (1 / r_o)",
      "DC current gain (β_DC)"
    ],
    "optionsVi": [
      "Hệ số khuếch đại dòng xoay chiều (β_ac)",
      "Trở kháng vào khi ngắn mạch ngõ ra (β_ac · r_e')",
      "Điện dẫn ngõ ra (1 / r_o)",
      "Hệ số khuếch đại dòng một chiều (β_DC)"
    ],
    "answer": 1,
    "explain": "Quy ước ký hiệu h-parameters (CE): h_ie = input impedance (= β_ac·r_e' = r_π); h_fe = AC forward current gain (= β_ac); h_FE = DC gain (= β_DC); h_oe = output admittance (= 1/r_o); h_re = reverse voltage feedback ratio.",
    "terms": "Hybrid h-parameters · h_ie = β_ac·r_e' · h_fe vs h_FE",
    "ref": "Slide Ch 4 BJT (3) · Floyd Ch 6–2"
  },
  {
    "id": "ed4_23",
    "ch": 4,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "What happens to the voltage gain A_v and input impedance Z_in of a CE amplifier if the emitter bypass capacitor C_E is removed (unbypassed R_E)?",
    "promptVi": "Điều gì xảy ra với độ lợi áp A_v và trở kháng vào Z_in của mạch khuếch đại CE nếu tháo bỏ tụ bypass C_E (để R_E không nối tắt AC)?",
    "optionsEn": [
      "A_v decreases significantly, while Z_in increases and gain stability improves",
      "Both A_v and Z_in increase",
      "A_v increases, while Z_in drops to zero",
      "Neither A_v nor Z_in changes because C_E only affects DC bias"
    ],
    "optionsVi": [
      "A_v giảm mạnh, đồng thời Z_in tăng lên và độ ổn định hệ số khuếch đại tốt hơn",
      "Cả A_v và Z_in đều tăng",
      "A_v tăng, còn Z_in giảm về 0",
      "Cả A_v và Z_in đều không đổi vì C_E chỉ ảnh hưởng phân cực DC"
    ],
    "answer": 0,
    "explain": "Khi bỏ C_E (emitter swamping / degeneration), R_E tham gia hồi tiếp âm AC: |A_v| giảm từ R_c/r_e' xuống R_c/(r_e' + R_E), nhưng Z_in(base) tăng mạnh từ β·r_e' lên β·(r_e' + R_E) và giảm méo phi tuyến.",
    "terms": "Unbypassed R_E · Emitter degeneration · Swamping",
    "ref": "Floyd Ch 6–3 · Slide Ch 4 BJT (3)"
  },
  {
    "id": "ed4_24",
    "ch": 4,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "In the schematic symbol of a BJT, which terminal carries the arrow and which way does it point for a PNP transistor?",
    "promptVi": "Trong ký hiệu sơ đồ mạch của BJT, mũi tên nằm ở cực nào và chỉ hướng nào đối với transistor PNP?",
    "optionsEn": [
      "On the Collector, pointing outward",
      "On the Emitter, pointing outward",
      "On the Base, pointing upward",
      "On the Emitter, pointing inward toward the base"
    ],
    "optionsVi": [
      "Ở cực Collector, hướng ra ngoài",
      "Ở cực Emitter, hướng ra ngoài",
      "Ở cực Base, hướng lên trên",
      "Ở cực Emitter, hướng vào trong về phía Base"
    ],
    "answer": 3,
    "explain": "Mũi tên luôn đặt tại cực Emitter theo chiều dòng điện quy ước: NPN chỉ ra ngoài (Not Pointing iN), còn PNP chỉ vào trong (Pointing iN).",
    "terms": "Schematic Symbol · Emitter Arrow · NPN vs PNP",
    "ref": "Floyd Ch 4–1"
  },
  {
    "id": "ed4_25",
    "ch": 4,
    "kind": "calc",
    "diff": "hard",
    "promptEn": "A BJT has an Early voltage V_A = 100 V and is biased at I_CQ = 2 mA. What is its approximate AC output resistance r_o?",
    "promptVi": "Một BJT có điện áp Early V_A = 100 V và được phân cực tại dòng tĩnh I_CQ = 2 mA. Điện trở ngõ ra xoay chiều nội tại r_o xấp xỉ bằng bao nhiêu?",
    "optionsEn": [
      "5 kΩ",
      "20 kΩ",
      "200 kΩ",
      "50 kΩ"
    ],
    "optionsVi": [
      "5 kΩ",
      "20 kΩ",
      "200 kΩ",
      "50 kΩ"
    ],
    "answer": 3,
    "explain": "Theo mô hình hiệu ứng Early: r_o ≈ V_A / I_CQ = 100 V / 2 mA = 50 kΩ.",
    "terms": "Early Voltage V_A · Output Resistance r_o ≈ V_A / I_CQ",
    "ref": "Slide Ch 4 BJT (3)"
  },
  {
    "id": "ed5_01",
    "ch": 5,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "How does a Field-Effect Transistor (FET) fundamentally differ from a BJT in carrier type and control mechanism?",
    "promptVi": "Transistor hiệu ứng trường (FET) khác căn bản với BJT ở bản chất hạt tải và cơ chế điều khiển như thế nào?",
    "optionsEn": [
      "FET is bipolar and current-controlled",
      "FET has much lower input impedance than BJT",
      "FET is unipolar (one majority carrier) and voltage-controlled (by V_GS)",
      "FET is controlled by gate current I_G in the mA range"
    ],
    "optionsVi": [
      "FET là linh kiện lưỡng cực và điều khiển bằng dòng điện",
      "FET có trở kháng vào thấp hơn BJT rất nhiều",
      "FET là linh kiện đơn cực (chỉ 1 loại hạt đa số) và điều khiển bằng điện áp (V_GS)",
      "FET được điều khiển bởi dòng cực cổng I_G cỡ mA"
    ],
    "answer": 2,
    "explain": "FET là linh kiện đơn cực (unipolar) điều khiển bằng điện áp V_GS, có trở kháng vào cực cao (I_G ≈ 0 A), hệ số nhiệt dương (không trôi nhiệt).",
    "terms": "Unipolar · Voltage-controlled device · High input impedance",
    "ref": "Floyd Ch 8–1 · Slide Ch 5 FET"
  },
  {
    "id": "ed5_02",
    "ch": 5,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "In normal operation, how must the gate-to-source pn junction of a JFET be biased?",
    "promptVi": "Trong chế độ làm việc bình thường, tiếp giáp pn giữa Gate và Source của JFET phải được phân cực thế nào?",
    "optionsEn": [
      "Forward-biased",
      "Driven into avalanche breakdown",
      "Reverse-biased",
      "Shorted to the drain"
    ],
    "optionsVi": [
      "Phân cực thuận",
      "Đưa vào vùng đánh thủng thác lũ",
      "Phân cực ngược",
      "Nối tắt sang cực Drain"
    ],
    "answer": 2,
    "explain": "JFET luôn hoạt động với tiếp giáp Gate–Source phân cực ngược (V_GS ≤ 0 với n-channel) để vùng nghèo nở rộng bóp kênh dẫn và giữ I_G ≈ 0 A (trở kháng vào rất cao).",
    "terms": "JFET · Reverse-biased Gate-Source junction · Depletion region",
    "ref": "Floyd Ch 8–1 · Slide Ch 5 FET"
  },
  {
    "id": "ed5_03",
    "ch": 5,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "Which operating region is used for linear amplification in a FET/MOSFET, and how does its name compare with a BJT?",
    "promptVi": "Vùng hoạt động nào được dùng để khuếch đại tuyến tính ở FET/MOSFET, và tên gọi này so với BJT khác nhau thế nào?",
    "optionsEn": [
      "Ohmic/Triode region — same name as BJT",
      "Cutoff region — same as BJT",
      "Saturation (Pinch-off) region — opposite to BJT where linear amplification occurs in the Active region",
      "Breakdown region — opposite to BJT"
    ],
    "optionsVi": [
      "Vùng Ohmic/Triode — trùng tên với BJT",
      "Vùng ngắt (Cutoff) — giống BJT",
      "Vùng bão hòa (Saturation / Pinch-off) — ngược tên với BJT (vốn khuếch đại ở vùng Active, còn bão hòa là khóa ON)",
      "Vùng đánh thủng — ngược với BJT"
    ],
    "answer": 2,
    "explain": "Bẫy thuật ngữ cực hay ra thi: FET khuếch đại tuyến tính ở vùng SATURATION (Pinch-off: dòng I_D gần hằng số theo V_DS) và đóng vai trò điện trở/khóa đóng ở vùng OHMIC/TRIODE. Ngược hẳn tên gọi với BJT!",
    "terms": "FET Saturation (Amplifier) vs BJT Active (Amplifier) · Ohmic/Triode region",
    "ref": "Floyd Ch 8–2 & 8–4 · Slide Ch 5 FET"
  },
  {
    "id": "ed5_04",
    "ch": 5,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "At pinch-off (V_DS = V_P with V_GS = 0 V) in an n-channel JFET, what happens to the drain current I_D as V_DS is increased further?",
    "promptVi": "Tại trạng thái thắt kênh (V_DS = V_P với V_GS = 0 V) của n-channel JFET, điều gì xảy ra với dòng I_D khi tiếp tục tăng V_DS?",
    "optionsEn": [
      "I_D immediately drops to 0 A because the channel is completely blocked",
      "I_D remains approximately constant at its maximum saturation value I_DSS",
      "I_D reverses direction toward the gate",
      "I_D drops linearly to half of I_DSS"
    ],
    "optionsVi": [
      "I_D lập tức rơi về 0 A vì kênh dẫn bị chặn kín hoàn toàn",
      "I_D giữ gần như không đổi ở giá trị bão hòa cực đại I_DSS",
      "I_D đảo chiều chạy vào cực Gate",
      "I_D giảm tuyến tính về một nửa I_DSS"
    ],
    "answer": 1,
    "explain": "Khi V_DS ≥ V_P, hai vùng nghèo ép sát tại đầu Drain nhưng không làm ngắt dòng về 0; điện trường mạnh ở điểm thắt kéo hạt tải phóng qua giữ dòng I_D bão hòa tại I_DSS (khi V_GS = 0 V).",
    "terms": "Pinch-Off Voltage (V_P) · I_DSS · Constant-current region",
    "ref": "Floyd Ch 8–2 · Slide Ch 5 FET"
  },
  {
    "id": "ed5_05",
    "ch": 5,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "How are the pinch-off voltage V_P and gate-source cutoff voltage V_GS(off) related for an n-channel JFET?",
    "promptVi": "Điện áp thắt kênh V_P và điện áp ngắt kênh V_GS(off) liên hệ với nhau như thế nào ở n-channel JFET?",
    "optionsEn": [
      "V_P is always twice V_GS(off)",
      "They are equal in magnitude and opposite in sign (e.g., V_GS(off) = -4 V ⇒ V_P = +4 V)",
      "Both are always negative for an n-channel JFET",
      "They are unrelated parameters"
    ],
    "optionsVi": [
      "V_P luôn gấp đôi V_GS(off)",
      "Bằng nhau về độ lớn nhưng trái dấu (VD: V_GS(off) = -4 V ⇒ V_P = +4 V)",
      "Cả hai đều luôn mang dấu âm với n-channel JFET",
      "Hai thông số hoàn toàn không liên quan nhau"
    ],
    "answer": 1,
    "explain": "Theo chuẩn Floyd: |V_P| = |V_GS(off)| nhưng ngược dấu (với n-channel: V_GS(off) < 0 trên trục V_GS, còn V_P > 0 trên trục V_DS).",
    "terms": "|V_P| = |V_GS(off)| · Opposite signs",
    "ref": "Floyd Ch 8–2"
  },
  {
    "id": "ed5_06",
    "ch": 5,
    "kind": "calc",
    "diff": "medium",
    "promptEn": "An n-channel JFET has I_DSS = 12 mA and V_GS(off) = -4 V. Using Shockley's equation, what is I_D at V_GS = -2 V (in saturation)?",
    "promptVi": "Một n-channel JFET có I_DSS = 12 mA và V_GS(off) = -4 V. Theo phương trình Shockley, dòng I_D tại V_GS = -2 V (vùng bão hòa) bằng bao nhiêu?",
    "optionsEn": [
      "6.0 mA",
      "3.0 mA",
      "9.0 mA",
      "1.5 mA"
    ],
    "optionsVi": [
      "6.0 mA",
      "3.0 mA",
      "9.0 mA",
      "1.5 mA"
    ],
    "answer": 1,
    "explain": "I_D = I_DSS · (1 - V_GS / V_GS(off))² = 12 mA · (1 - (-2)/(-4))² = 12 · (0.5)² = 12 × 0.25 = 3.0 mA. Nhớ mẹo nhanh: tại V_GS = 0.5·V_GS(off), I_D luôn bằng I_DSS / 4!",
    "terms": "Shockley's Equation · I_D = I_DSS(1 - V_GS/V_GS(off))^2",
    "ref": "Floyd Ch 8–2 · Slide Ch 5 FET"
  },
  {
    "id": "ed5_07",
    "ch": 5,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "Why does the schematic symbol of an Enhancement MOSFET (E-MOSFET) show a broken (3-segment) channel line?",
    "promptVi": "Tại sao ký hiệu sơ đồ mạch của E-MOSFET có vạch kênh dẫn gồm 3 đoạn đứt rời (broken line)?",
    "optionsEn": [
      "To show there is NO built-in physical channel at V_GS = 0 V",
      "To indicate it has three separate gates",
      "To represent high breakdown voltage",
      "To distinguish p-channel from n-channel"
    ],
    "optionsVi": [
      "Để biểu thị KHÔNG có kênh dẫn vật lý chế tạo sẵn khi V_GS = 0 V",
      "Để biểu thị linh kiện có ba cực cổng độc lập",
      "Để biểu thị điện áp đánh thủng cao",
      "Để phân biệt kênh p với kênh n"
    ],
    "answer": 0,
    "explain": "D-MOSFET có kênh dẫn vật lý chế tạo sẵn nên vạch kênh vẽ liền nét (solid line); E-MOSFET không có kênh sẵn (tại V_GS = 0 V thì I_D ≈ 0) nên vẽ 3 đoạn đứt rời (broken line).",
    "terms": "E-MOSFET · Broken channel line · Induced channel",
    "ref": "Floyd Ch 8–5 · Slide Ch 5 FET"
  },
  {
    "id": "ed5_08",
    "ch": 5,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "Which MOSFET type can operate in BOTH depletion mode (I_D < I_DSS) and enhancement mode (I_D > I_DSS), allowing simple Zero-Bias (V_GS = 0 V)?",
    "promptVi": "Loại MOSFET nào có thể hoạt động ở CẢ chế độ suy giảm (I_D < I_DSS) lẫn chế độ tăng cường (I_D > I_DSS), cho phép dùng mạch phân cực 0 V (Zero-Bias)?",
    "optionsEn": [
      "E-MOSFET only",
      "D-MOSFET (Depletion-type MOSFET)",
      "JFET only",
      "IGBT only"
    ],
    "optionsVi": [
      "Chỉ E-MOSFET",
      "D-MOSFET (MOSFET kênh sẵn / kiểu suy giảm)",
      "Chỉ JFET",
      "Chỉ IGBT"
    ],
    "answer": 1,
    "explain": "D-MOSFET có lớp oxit cách điện ở Gate (nên đặt được cả V_GS âm lẫn dương) và có kênh dẫn vật lý sẵn nên hoạt động ở V_GS = 0 V (I_D = I_DSS) và cả hai miền âm/dương.",
    "terms": "D-MOSFET · Depletion & Enhancement modes · Zero-Bias",
    "ref": "Floyd Ch 8–5 & 8–7"
  },
  {
    "id": "ed5_09",
    "ch": 5,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "In a p-substrate NMOS capacitor, what are the three surface regimes as V_GS increases from negative to above V_T?",
    "promptVi": "Trong tụ MOS nền bán dẫn loại p (NMOS), ba trạng thái bề mặt lần lượt xảy ra khi tăng V_GS từ âm lên vượt ngưỡng V_T là gì?",
    "optionsEn": [
      "Accumulation → Depletion → Inversion",
      "Inversion → Depletion → Accumulation",
      "Depletion → Accumulation → Breakdown",
      "Cutoff → Saturation → Accumulation"
    ],
    "optionsVi": [
      "Tích tụ (Accumulation) → Suy giảm (Depletion) → Đảo ngược (Inversion)",
      "Đảo ngược → Suy giảm → Tích tụ",
      "Suy giảm → Tích tụ → Đánh thủng",
      "Ngắt → Bão hòa → Tích tụ"
    ],
    "answer": 0,
    "explain": "V_GS < 0: lỗ trống hút sát mặt oxit (Accumulation); 0 < V_GS < V_T: đẩy lỗ trống tạo vùng ion âm cố định (Depletion); V_GS ≥ V_T: electron tích tụ vượt nồng độ lỗ trống tạo lớp đảo loại n (Inversion).",
    "terms": "MOS Capacitor · Accumulation · Depletion · Inversion",
    "ref": "Slide Ch 5 FET · Floyd Ch 8–5"
  },
  {
    "id": "ed5_10",
    "ch": 5,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "What is the consequence of the Body Effect (reverse-biasing the substrate-to-source junction, V_SB > 0) in an n-channel MOSFET?",
    "promptVi": "Hệ quả của Hiệu ứng thân (Body Effect — phân cực ngược chân đế so với Source, V_SB > 0) ở n-channel MOSFET là gì?",
    "optionsEn": [
      "Threshold voltage V_T decreases toward 0 V",
      "Channel resistance drops to zero",
      "Gate current I_G increases exponentially",
      "Threshold voltage |V_T| increases, requiring a larger V_GS to turn on the channel"
    ],
    "optionsVi": [
      "Điện áp ngưỡng V_T giảm về 0 V",
      "Điện trở kênh dẫn giảm về 0",
      "Dòng cực cổng I_G tăng theo hàm mũ",
      "Điện áp ngưỡng |V_T| tăng lên, đòi hỏi V_GS lớn hơn mới mở được kênh dẫn"
    ],
    "answer": 3,
    "explain": "Khi V_SB > 0, vùng suy giảm bên dưới kênh mở rộng, tăng lượng điện tích ion âm cố định phải bù đắp trước khi tạo được lớp đảo → điện áp ngưỡng |V_T| tăng lên.",
    "terms": "Body Effect · Substrate Bias (V_SB) · Increased |V_T|",
    "ref": "Slide Ch 5 FET"
  },
  {
    "id": "ed5_11",
    "ch": 5,
    "kind": "calc",
    "diff": "medium",
    "promptEn": "An n-channel E-MOSFET has V_GS(th) = 2 V and k = 0.5 mA/V². If V_GS = 6 V and V_DS = 10 V, which region is it in and what is I_D?",
    "promptVi": "Một n-channel E-MOSFET có V_GS(th) = 2 V và k = 0.5 mA/V². Nếu V_GS = 6 V và V_DS = 10 V, linh kiện đang ở vùng nào và I_D bằng bao nhiêu?",
    "optionsEn": [
      "Cutoff; I_D = 0 mA",
      "Ohmic/Triode; I_D = 18.0 mA",
      "Saturation; I_D = 8.0 mA",
      "Saturation; I_D = 4.0 mA"
    ],
    "optionsVi": [
      "Vùng ngắt; I_D = 0 mA",
      "Vùng Ohmic/Triode; I_D = 18.0 mA",
      "Vùng bão hòa; I_D = 8.0 mA",
      "Vùng bão hòa; I_D = 4.0 mA"
    ],
    "answer": 2,
    "explain": "Kiểm tra điều kiện: V_GS = 6 V > V_GS(th) = 2 V (mở kênh) và V_DS = 10 V ≥ V_GS - V_GS(th) = 4 V → vùng bão hòa (Saturation). Suy ra I_D = k·(V_GS - V_GS(th))² = 0.5 × (6 - 2)² = 0.5 × 16 = 8.0 mA.",
    "terms": "E-MOSFET Square-Law · I_D = k(V_GS - V_GS(th))^2 · V_DS ≥ V_GS - V_GS(th)",
    "ref": "Floyd Ch 8–6"
  },
  {
    "id": "ed5_12",
    "ch": 5,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "In a Drain-Feedback bias circuit for an E-MOSFET (resistor R_G connected from Drain to Gate), why is the MOSFET automatically guaranteed to operate in saturation?",
    "promptVi": "Trong mạch phân cực hồi tiếp cực Máng (Drain-Feedback Bias) cho E-MOSFET (điện trở R_G nối từ Drain sang Gate), tại sao MOSFET luôn tự động đảm bảo nằm trong vùng bão hòa?",
    "optionsEn": [
      "Because R_G drops half of V_DD",
      "Because it converts the E-MOSFET into a JFET",
      "Because Drain-Feedback uses a negative power supply",
      "Because I_G = 0 A forces V_GS = V_DS, which always satisfies V_DS > V_GS - V_GS(th) whenever V_GS > V_GS(th) > 0"
    ],
    "optionsVi": [
      "Vì R_G làm sụt một nửa điện áp nguồn V_DD",
      "Vì mạch biến E-MOSFET thành JFET",
      "Vì mạch dùng nguồn âm",
      "Vì I_G = 0 A làm sụt áp qua R_G bằng 0 ⇒ V_GS = V_DS, luôn thỏa mãn V_DS > V_GS - V_GS(th) khi mở kênh"
    ],
    "answer": 3,
    "explain": "Do I_G ≈ 0 A nên không có sụt áp qua R_G → V_GS = V_DS. Với n-channel E-MOSFET (V_GS(th) > 0), V_DS = V_GS luôn lớn hơn V_GS - V_GS(th), nên luôn nằm trong vùng Saturation.",
    "terms": "Drain-Feedback Bias · I_G = 0 · V_GS = V_DS",
    "ref": "Floyd Ch 8–7 · Slide Ch 5 FET (2)"
  },
  {
    "id": "ed5_13",
    "ch": 5,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "What is Channel-Length Modulation (λ) in a MOSFET, and what BJT phenomenon is it analogous to?",
    "promptVi": "Hiệu ứng điều chế độ dài kênh (Channel-Length Modulation – λ) ở MOSFET là gì và tương tự hiện tượng nào của BJT?",
    "optionsEn": [
      "Gate oxide thickness shrinks with V_GS; analogous to Punch-through",
      "Pinch-off point shifts toward Source as V_DS rises, shortening effective length L' and creating finite r_d = 1/(λ·I_D); analogous to the Early Effect in BJTs",
      "Threshold voltage drops to zero; analogous to Saturation",
      "Carrier mobility doubles with heat; analogous to Thermal Runaway"
    ],
    "optionsVi": [
      "Lớp oxit cổng mỏng đi theo V_GS; tương tự Punch-through",
      "Điểm thắt kênh dịch về phía Source khi tăng V_DS làm giảm độ dài hiệu dụng L', tạo r_d = 1/(λ·I_D); tương tự Hiệu ứng Early ở BJT",
      "Điện áp ngưỡng giảm về 0; tương tự Saturation",
      "Độ linh động tăng gấp đôi theo nhiệt; tương tự Thermal Runaway"
    ],
    "answer": 1,
    "explain": "Khi V_DS > V_DS(sat), điểm thắt kênh lùi về Source → giảm L' → I_D tăng dốc nhẹ theo (1 + λ·V_DS) với điện trở ra r_d = 1/(λ·I_D0) = 1/|y_os|, hoàn toàn tương đồng với Early Effect ở BJT.",
    "terms": "Channel-Length Modulation (λ) · Finite output resistance r_d · Early Effect",
    "ref": "Slide Ch 5 FET (3)"
  },
  {
    "id": "ed5_14",
    "ch": 5,
    "kind": "calc",
    "diff": "medium",
    "promptEn": "A JFET has I_DSS = 10 mA and V_GS(off) = -5 V. Calculate its maximum transconductance g_m0 (at V_GS = 0 V) and its g_m at V_GS = -2.5 V.",
    "promptVi": "Một JFET có I_DSS = 10 mA và V_GS(off) = -5 V. Tính độ hỗ dẫn cực đại g_m0 (tại V_GS = 0 V) và độ hỗ dẫn g_m tại V_GS = -2.5 V.",
    "optionsEn": [
      "g_m0 = 2 mS, g_m = 1 mS",
      "g_m0 = 4 mS, g_m = 1 mS",
      "g_m0 = 4 mS, g_m = 2 mS",
      "g_m0 = 5 mS, g_m = 2.5 mS"
    ],
    "optionsVi": [
      "g_m0 = 2 mS, g_m = 1 mS",
      "g_m0 = 4 mS, g_m = 1 mS",
      "g_m0 = 4 mS, g_m = 2 mS",
      "g_m0 = 5 mS, g_m = 2.5 mS"
    ],
    "answer": 2,
    "explain": "g_m0 = 2·I_DSS / |V_GS(off)| = 2(10 mA) / 5 V = 4 mS. Tại V_GS = -2.5 V: g_m = g_m0 · (1 - (-2.5)/(-5)) = 4 mS × 0.5 = 2 mS.",
    "terms": "Transconductance g_m0 = 2·I_DSS / |V_GS(off)| · g_m",
    "ref": "Floyd Ch 8–2 · Slide Ch 5 FET (3)"
  },
  {
    "id": "ed5_15",
    "ch": 5,
    "kind": "calc",
    "diff": "easy",
    "promptEn": "A Common-Source (CS) JFET amplifier has g_m = 3.5 mS, R_D = 2 kΩ (r_d ≫ R_D), and a bypassed source resistor. What is its unloaded voltage gain A_v?",
    "promptVi": "Mạch khuếch đại Common-Source (CS) dùng JFET có g_m = 3.5 mS, R_D = 2 kΩ (r_d ≫ R_D) và điện trở R_S có tụ bypass. Độ lợi điện áp không tải A_v bằng bao nhiêu?",
    "optionsEn": [
      "-7",
      "+7",
      "-1.75",
      "-0.7"
    ],
    "optionsVi": [
      "-7",
      "+7",
      "-1.75",
      "-0.7"
    ],
    "answer": 0,
    "explain": "Mạch Common-Source đảo pha 180° với độ lợi A_v = -g_m · R_D = -(3.5 mS)(2 kΩ) = -7.",
    "terms": "Common-Source (CS) · A_v = -g_m · R_D · 180° inversion",
    "ref": "Floyd Ch 9 · Slide Ch 5 FET (3)"
  },
  {
    "id": "ed5_16",
    "ch": 5,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "Compare the three basic FET amplifier configurations: which one has VERY LOW input impedance Z_i ≈ (1/g_m) || R_S and NO phase inversion?",
    "promptVi": "Trong 3 cấu hình khuếch đại FET cơ bản, cấu hình nào có trở kháng vào RẤT THẤP Z_i ≈ (1/g_m) || R_S và KHÔNG đảo pha (0°)?",
    "optionsEn": [
      "Common-Gate (CG)",
      "Common-Drain (CD / Source-Follower)",
      "Common-Source (CS)",
      "Zero-Bias MOSFET"
    ],
    "optionsVi": [
      "Cực cổng chung (CG)",
      "Cực máng chung (CD / Source-Follower)",
      "Cực nguồn chung (CS)",
      "MOSFET phân cực 0 V"
    ],
    "answer": 0,
    "explain": "Common-Gate (CG) nhận tín hiệu vào ở Source và lấy ra ở Drain nên có Z_i rất thấp (≈ 1/g_m || R_S), độ lợi áp lớn dương (đồng pha 0°), thường dùng tầng cao tần RF hoặc tầng trên mạch Cascode.",
    "terms": "Common-Gate (CG) · Low Z_i · Non-inverting · RF / Cascode",
    "ref": "Floyd Ch 9 · Slide Ch 5 FET (3)"
  },
  {
    "id": "ed5_17",
    "ch": 5,
    "kind": "theory",
    "diff": "easy",
    "promptEn": "What is the key power advantage of a CMOS Inverter (complementary PMOS + NMOS) in steady-state digital logic?",
    "promptVi": "Ưu điểm cốt lõi về công suất của cổng đảo CMOS (1 PMOS + 1 NMOS bổ túc) ở trạng thái logic tĩnh là gì?",
    "optionsEn": [
      "It amplifies analog audio with 25% efficiency",
      "It requires no gate oxide insulation",
      "Virtually zero quiescent (static) power dissipation because one MOSFET is always OFF in steady state",
      "Both transistors stay ON simultaneously to reduce resistance"
    ],
    "optionsVi": [
      "Nó khuếch đại âm thanh analog với hiệu suất 25%",
      "Nó không cần lớp oxit cách điện cổng",
      "Công suất tiêu thụ tĩnh gần như bằng 0 (Zero Quiescent Power) vì ở trạng thái xác lập luôn có 1 MOSFET tắt hoàn toàn",
      "Cả hai transistor luôn bật đồng thời để giảm điện trở"
    ],
    "answer": 2,
    "explain": "Khi V_in = Low → PMOS ON, NMOS OFF; khi V_in = High → PMOS OFF, NMOS ON. Luôn có 1 khóa hở giữa V_DD và GND nên dòng tĩnh ≈ 0; công suất chỉ tiêu tốn trong tích tắc chuyển trạng thái.",
    "terms": "CMOS Inverter · Zero Quiescent Power · Pull-up PMOS / Pull-down NMOS",
    "ref": "Floyd Ch 9"
  },
  {
    "id": "ed5_18",
    "ch": 5,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "Why are VMOSFET and TMOSFET structures preferred over standard planar E-MOSFETs for high-power switching?",
    "promptVi": "Tại sao cấu trúc VMOSFET và TMOSFET được ưu chuộng hơn E-MOSFET phẳng truyền thống cho chuyển mạch công suất lớn?",
    "optionsEn": [
      "They have a very long horizontal channel to increase resistance",
      "They use vertical short channels with wide area, yielding much lower R_DS(on), higher current/power handling, and faster switching",
      "They eliminate the need for a gate terminal",
      "They operate only in reverse breakdown"
    ],
    "optionsVi": [
      "Chúng có kênh nằm ngang rất dài để tăng điện trở",
      "Chúng dùng kênh đứng rất ngắn với tiết diện lớn, giúp giảm mạnh R_DS(on), chịu dòng/công suất cao và đóng cắt nhanh",
      "Chúng bỏ hẳn cực cổng Gate",
      "Chúng chỉ hoạt động ở vùng đánh thủng ngược"
    ],
    "answer": 1,
    "explain": "VMOSFET (rãnh chữ V) và TMOSFET (kênh đứng dạng lưới mật độ cao) rút ngắn chiều dài kênh theo phương thẳng đứng đồng thời tăng bề rộng dẫn và diện tích tản nhiệt đáy Drain.",
    "terms": "VMOSFET · TMOSFET · Vertical short channel · Low R_DS(on)",
    "ref": "Floyd Ch 8–5"
  },
  {
    "id": "ed5_19",
    "ch": 5,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "An IGBT (Insulated-Gate Bipolar Transistor) combines the best characteristics of which two devices?",
    "promptVi": "IGBT (Transistor lưỡng cực cổng cách ly) kết hợp ưu điểm tốt nhất của hai linh kiện nào?",
    "optionsEn": [
      "MOSFET voltage-controlled high-impedance gate input + BJT low-V_CE(sat) high-current/high-voltage output",
      "JFET input + Diode output",
      "BJT current-controlled base input + MOSFET high R_DS(on) output",
      "LED input + Photodiode output"
    ],
    "optionsVi": [
      "Ngõ vào điều khiển điện áp trở kháng siêu cao của MOSFET + ngõ ra chịu dòng/áp lớn, sụt áp bão hòa thấp của BJT",
      "Ngõ vào JFET + ngõ ra Diode",
      "Ngõ vào điều khiển dòng của BJT + ngõ ra R_DS(on) cao của MOSFET",
      "Ngõ vào LED + ngõ ra Photodiode"
    ],
    "answer": 0,
    "explain": "IGBT có 3 cực Gate (G), Collector (C), Emitter (E): lái cổng bằng áp V_GE với I_G ≈ 0 như MOSFET, còn đầu ra C–E dẫn dòng lớn, chịu áp hàng trăm–ngàn Volt với sụt áp thấp như BJT.",
    "terms": "IGBT · Gate-Collector-Emitter · Voltage-driven · Low V_CE(sat)",
    "ref": "Floyd Ch 8–8"
  },
  {
    "id": "ed5_20",
    "ch": 5,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "What happens during 'latch-up' in an IGBT?",
    "promptVi": "Điều gì xảy ra khi xuất hiện hiện tượng 'chốt' (latch-up) trong IGBT?",
    "optionsEn": [
      "The gate oxide automatically heals itself",
      "The IGBT switches at 10 times higher frequency",
      "A parasitic 4-layer p-n-p-n thyristor turns ON, causing the gate to lose all control to turn OFF the IGBT",
      "Collector current drops immediately to zero"
    ],
    "optionsVi": [
      "Lớp oxit cổng tự phục hồi",
      "IGBT chuyển mạch nhanh gấp 10 lần",
      "Cấu trúc thyristor ký sinh 4 lớp p-n-p-n bật dẫn, khiến cực cổng Gate mất hoàn toàn khả năng ngắt dòng IGBT",
      "Dòng cực thu lập tức giảm về 0"
    ],
    "answer": 2,
    "explain": "Do cấu trúc 4 lớp p-n-p-n nội tại, nếu quá dòng hoặc dv/dt quá lớn, thyristor ký sinh bật dẫn (latch-up) khóa cứng IGBT ở trạng thái ON; lúc này hạ V_GE không thể tắt được linh kiện nữa.",
    "terms": "IGBT Latch-up · Parasitic p-n-p-n thyristor · Loss of gate control",
    "ref": "Floyd Ch 8–8"
  },
  {
    "id": "ed5_21",
    "ch": 5,
    "kind": "calc",
    "diff": "hard",
    "promptEn": "In a MOSFET switched-capacitor circuit with C = 10 pF clocked at f = 100 kHz, what is the equivalent resistance R_eq, and what happens if f is doubled?",
    "promptVi": "Trong mạch điện dung chuyển mạch (switched-capacitor) dùng MOSFET có C = 10 pF, tần số xung nhịp f = 100 kHz, điện trở tương đương R_eq bằng bao nhiêu và thay đổi thế nào nếu tăng gấp đôi f?",
    "optionsEn": [
      "R_eq = 1 MΩ; doubling f cuts R_eq in half (500 kΩ)",
      "R_eq = 1 MΩ; doubling f doubles R_eq (2 MΩ)",
      "R_eq = 10 kΩ; R_eq is independent of f",
      "R_eq = 100 kΩ; doubling f quadruples R_eq"
    ],
    "optionsVi": [
      "R_eq = 1 MΩ; tăng gấp đôi f làm R_eq giảm đi một nửa (500 kΩ)",
      "R_eq = 1 MΩ; tăng gấp đôi f làm R_eq tăng gấp đôi (2 MΩ)",
      "R_eq = 10 kΩ; R_eq không phụ thuộc vào f",
      "R_eq = 100 kΩ; tăng gấp đôi f làm R_eq tăng 4 lần"
    ],
    "answer": 0,
    "explain": "Công thức: R_eq = 1 / (f · C) = 1 / (100×10³ × 10×10⁻¹²) = 10⁶ Ω = 1 MΩ. Vì R_eq tỷ lệ nghịch với tần số f nên tăng gấp đôi f sẽ làm R_eq giảm một nửa còn 500 kΩ.",
    "terms": "Switched-Capacitor Circuit · R_eq = 1 / (f · C)",
    "ref": "Floyd Ch 9"
  },
  {
    "id": "ed5_22",
    "ch": 5,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "How does a Class D MOSFET power amplifier achieve nearly 100% efficiency?",
    "promptVi": "Bộ khuếch đại công suất Class D dùng MOSFET đạt hiệu suất tiệm cận 100% bằng cách nào?",
    "optionsEn": [
      "By biasing MOSFETs at the midpoint of the DC load line",
      "By connecting an LC tank tuned to 100 Hz",
      "By converting the analog signal to PWM pulses so MOSFETs operate purely as ON/OFF switches, followed by a low-pass filter",
      "By running MOSFETs in the ohmic region continuously"
    ],
    "optionsVi": [
      "Bằng cách phân cực MOSFET tại chính giữa đường tải DC",
      "Bằng cách nối khung LC cộng hưởng tại 100 Hz",
      "Bằng cách chuyển tín hiệu analog thành xung PWM để MOSFET chỉ đóng/ngắt hoàn toàn, sau đó lọc lại qua mạch lọc thông thấp (LPF)",
      "Bằng cách cho MOSFET dẫn liên tục trong vùng Ohmic"
    ],
    "answer": 2,
    "explain": "Trong Class D, MOSFET chỉ ở trạng thái đóng (V_DS ≈ 0) hoặc ngắt (I_D = 0) theo xung PWM nên tích V·I tỏa nhiệt gần bằng 0; bộ lọc thông thấp đầu ra khôi phục lại tín hiệu analog gốc.",
    "terms": "Class D Amplifier · PWM (Pulse-Width Modulation) · Switching MOSFETs · LPF",
    "ref": "Floyd Ch 9"
  },
  {
    "id": "ed5_23",
    "ch": 5,
    "kind": "calc",
    "diff": "medium",
    "promptEn": "For midpoint self-bias of a JFET with I_DSS = 8 mA and V_GS(off) = -6.8 V (so I_DQ = 4 mA and V_GSQ ≈ V_GS(off)/3.4 = -2.0 V), what source resistor R_S is required?",
    "promptVi": "Để tự phân cực điểm giữa (midpoint self-bias) cho JFET có I_DSS = 8 mA, V_GS(off) = -6.8 V (tức I_DQ = 4 mA và V_GSQ ≈ V_GS(off)/3.4 = -2.0 V), cần chọn điện trở R_S bằng bao nhiêu?",
    "optionsEn": [
      "200 Ω",
      "500 Ω",
      "1.0 kΩ",
      "1.7 kΩ"
    ],
    "optionsVi": [
      "200 Ω",
      "500 Ω",
      "1.0 kΩ",
      "1.7 kΩ"
    ],
    "answer": 1,
    "explain": "Trong mạch Self-Bias: V_GS = -I_D · R_S ⇒ R_S = |V_GSQ| / I_DQ = 2.0 V / 4 mA = 500 Ω.",
    "terms": "Self-Bias · Midpoint Bias · R_S = |V_GS| / I_D",
    "ref": "Floyd Ch 8–3 · Slide Ch 5 FET (2)"
  },
  {
    "id": "ed5_24",
    "ch": 5,
    "kind": "theory",
    "diff": "medium",
    "promptEn": "What is the main precaution when handling discrete MOSFETs in the lab?",
    "promptVi": "Lưu ý bảo quản quan trọng nhất khi cầm nắm linh kiện MOSFET rời trong phòng thí nghiệm là gì?",
    "optionsEn": [
      "Keep them exposed to bright sunlight",
      "Immerse the gate lead in water",
      "Always forward-bias the gate with 50 V before installation",
      "Protect them from Electrostatic Discharge (ESD), which can permanently puncture the ultra-thin SiO_2 gate oxide"
    ],
    "optionsVi": [
      "Phơi chúng dưới ánh sáng mạnh",
      "Ngâm chân cổng trong nước",
      "Luôn phân cực thuận cực cổng 50 V trước khi lắp",
      "Chống phóng tĩnh điện (ESD) vì điện áp tĩnh dễ đánh thủng vĩnh viễn lớp oxit cổng SiO_2 cực mỏng"
    ],
    "answer": 3,
    "explain": "Lớp điện môi SiO_2 cách điện cực cổng của MOSFET cực kỳ mỏng và trở kháng vào cực lớn nên rất dễ bị điện tích tĩnh (ESD) đánh thủng không phục hồi được.",
    "terms": "ESD (Electrostatic Discharge) · SiO_2 Gate Oxide",
    "ref": "Floyd Ch 8–5 · Slide Ch 5 FET"
  },
  {
    "id": "ed5_25",
    "ch": 5,
    "kind": "theory",
    "diff": "hard",
    "promptEn": "If a CS FET amplifier has an UNBYPASSED source resistor R_S, how does the voltage gain formula change (assuming r_d ≫ R_D)?",
    "promptVi": "Nếu mạch khuếch đại CS dùng FET có điện trở cực nguồn R_S KHÔNG có tụ bypass C_S, công thức độ lợi điện áp A_v (giả sử r_d ≫ R_D) thay đổi thế nào?",
    "optionsEn": [
      "A_v = -g_m · (R_D + R_S)",
      "A_v = -g_m · R_D / (1 + g_m · R_S)",
      "A_v = +g_m · R_S / (1 + g_m · R_D)",
      "A_v = -1 / (g_m · R_S)"
    ],
    "optionsVi": [
      "A_v = -g_m · (R_D + R_S)",
      "A_v = -g_m · R_D / (1 + g_m · R_S)",
      "A_v = +g_m · R_S / (1 + g_m · R_D)",
      "A_v = -1 / (g_m · R_S)"
    ],
    "answer": 1,
    "explain": "Khi không có tụ bypass C_S, R_S tạo hồi tiếp âm AC làm giảm độ lợi theo hệ số (1 + g_m·R_S): A_v = -g_m·R_D / (1 + g_m·R_S).",
    "terms": "Unbypassed R_S · Common-Source gain · A_v = -g_m·R_D / (1 + g_m·R_S)",
    "ref": "Floyd Ch 9 · Slide Ch 5 FET (3)"
  }
];
