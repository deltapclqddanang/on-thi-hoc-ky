window.ED_LECTURES = [
  /* ========================================================================
     CHAPTER 4: BIPOLAR JUNCTION TRANSISTORS (BJT)
     ======================================================================== */
  {
    id: 4,
    short: "BJT: Cấu tạo, DC & AC",
    shortEn: "BJT: Structure, DC & AC",
    title: "Chương 4: Transistor Lưỡng Cực (BJT) — Cấu Tạo, Phân Cực DC & Khuếch Đại AC",
    titleEn: "Chapter 4: Bipolar Junction Transistors (BJT) — Structure, DC Biasing & AC Analysis",
    source: "Slide Chapter 4 BJT (1–3) · Floyd Ch 4, 5, 6",
    enSummary: [
      "<strong>Bipolar device:</strong> Both majority and minority carriers (free electrons and holes) participate in conduction; <strong>current-controlled</strong> (I_C = β_DC · I_B).",
      "<strong>Doping profile:</strong> Emitter = heavily doped; Base = very thin & lightly doped; Collector = moderately doped with largest physical area for heat dissipation.",
      "<strong>4 Operating Modes:</strong> Forward-Active (BE fwd, BC rev → amplifier), Saturation (BE fwd, BC fwd → closed switch ON), Cutoff (BE rev, BC rev → open switch OFF), Reverse-Active (BE rev, BC fwd).",
      "<strong>Stiff Voltage-Divider Bias:</strong> When β_DC · R_E ≥ 10 · R_2, Q-point is nearly independent of β_DC variations.",
      "<strong>AC Small-Signal Models:</strong> r_e' ≈ 25 mV / I_E; CE = high A_v (180° phase inversion); CC (Emitter-Follower) = A_v ≈ 1, high Z_in, low Z_out (buffer); CB = low Z_in, high A_v (0° phase, RF)."
    ],
    sections: [
      {
        heading: "1. Cấu tạo vật lý, nồng độ pha tạp & ký hiệu",
        headingEn: "BJT Structure, Doping Profile & Schematic Symbols",
        bullets: [
          "<strong>Bản chất lưỡng cực (Bipolar):</strong> Dòng điện bên trong có sự tham gia đồng thời của cả hai loại hạt tải là <strong>điện tử tự do (free electrons)</strong> và <strong>lỗ trống (holes)</strong>.",
          "<strong>3 miền bán dẫn & 2 tiếp giáp pn:</strong> Gồm tiếp giáp <strong>Base-Emitter (BE)</strong> và tiếp giáp <strong>Base-Collector (BC)</strong>, tạo ra 2 loại cấu trúc <strong>NPN</strong> (hạt đa số chính là electron) và <strong>PNP</strong> (hạt đa số chính là lỗ trống).",
          "<strong>Cực phát (Emitter – E):</strong> Pha tạp <strong>rất đậm (heavily doped)</strong>, kích thước trung bình, nhiệm vụ tiêm hạt dẫn đa số vào miền Base.",
          "<strong>Cực gốc (Base – B):</strong> Pha tạp <strong>rất nhẹ (lightly doped)</strong> và có bề rộng hình học <strong>cực mỏng (very thin)</strong> để hầu hết hạt dẫn đi xuyên qua tới Collector mà ít bị tái hợp.",
          "<strong>Cực thu (Collector – C):</strong> Pha tạp <strong>trung bình (moderately doped)</strong> nhưng có <strong>diện tích vật lý lớn nhất (largest area)</strong> để tản nhiệt khi thu dòng hạt dẫn.",
          "<strong>Ký hiệu mũi tên ở cực Emitter:</strong> Chỉ chiều dòng điện quy ước — <strong>NPN</strong> mũi tên hướng <strong>ra ngoài</strong> (<em>Not Pointing iN</em>), <strong>PNP</strong> mũi tên hướng <strong>vào trong</strong> (<em>Pointing iN</em>)."
        ]
      },
      {
        heading: "2. Bốn chế độ hoạt động theo phân cực 2 tiếp giáp",
        headingEn: "Four Operating Modes (Junction Biasing)",
        table: {
          headers: ["Chế độ (Operating Mode)", "Tiếp giáp BE", "Tiếp giáp BC", "Đặc điểm & Ứng dụng"],
          rows: [
            ["Forward-Active (Tích cực thuận / Tuyến tính)", "Phân cực thuận (Forward-biased)", "Phân cực ngược (Reverse-biased)", "I_C = β·I_B. Dùng làm bộ khuếch đại tuyến tính (Linear Amplifier)."],
            ["Saturation (Bão hòa)", "Phân cực thuận (Forward-biased)", "Phân cực thuận (Forward-biased)", "I_C đạt cực đại, V_CE(sat) ≈ 0.2 V. Đóng vai trò khóa đóng (Closed Switch / ON)."],
            ["Cutoff (Ngắt / Khóa)", "Phân cực ngược (Reverse-biased)", "Phân cực ngược (Reverse-biased)", "I_B = 0, I_C ≈ 0, V_CE ≈ V_CC. Đóng vai trò khóa hở (Open Switch / OFF)."],
            ["Reverse-Active (Tích cực ngược)", "Phân cực ngược (Reverse-biased)", "Phân cực thuận (Forward-biased)", "Đảo vai trò E và C; hệ số β rất nhỏ do pha tạp bất đối xứng, ít dùng."]
          ]
        }
      },
      {
        heading: "3. Cơ chế dòng điện, dòng rò & các hệ số α, β, γ, α_T",
        headingEn: "Carrier Transport, Leakage Currents & Gain Parameters",
        bullets: [
          "Ở chế độ <strong>Forward-Active</strong> (NPN): electron từ Emitter <strong>khuếch tán (diffuse)</strong> qua BE vào Base; chỉ ~1–2% tái hợp tại Base tạo dòng <strong>I_B</strong>; 98–99% còn lại tới bờ tiếp giáp BC và bị điện trường ngược <strong>cuốn/trôi (swept/drift)</strong> sang Collector tạo dòng <strong>I_C</strong>.",
          "<strong>Dòng rò (Leakage Currents):</strong> <strong>I_CBO</strong> (hay I_CO) là dòng rò qua tiếp giáp C–B khi hở cực E (I_E = 0); <strong>I_CEO</strong> là dòng rò C–E khi hở cực B (I_B = 0), bị khuếch đại lên cỡ β lần so với I_CBO.",
          "<strong>Hiệu suất tiêm (Emitter Injection Efficiency – γ):</strong> Tỷ lệ dòng hạt đa số tiêm từ E vào B trên tổng dòng E (pha tạp E càng đậm hơn B thì γ → 1).",
          "<strong>Hệ số vận chuyển Base (Base Transport Factor – α_T):</strong> Tỷ lệ hạt đi tới tiếp giáp BC mà không tái hợp trong Base (Base càng mỏng thì α_T → 1)."
        ],
        formula: "I_E = I_C + I_B   (I_E lớn nhất, I_B nhỏ nhất cỡ µA)\nα_DC = I_C / I_E = γ · α_T   (0.90 – 0.998 < 1)\nβ_DC = h_FE = I_C / I_B      (điển hình 20 – 300)\nα = β / (β + 1)   ⇔   β = α / (1 - α)\nI_CEO = I_CBO / (1 - α_DC) ≈ (β_DC + 1) · I_CBO\nI_C = α_DC · I_E + I_CBO = β_DC · I_B + I_CEO"
      },
      {
        heading: "4. Đặc tuyến V–I, Hiệu ứng Early & Hiện tượng đánh thủng",
        headingEn: "I–V Characteristics, Early Effect & Breakdown",
        bullets: [
          "<strong>Đặc tuyến ngõ vào (Input Characteristics – CE):</strong> Đồ thị I_B theo V_BE giống đặc tuyến thuận diode Si (ngưỡng mở V_BE ≈ 0.7 V).",
          "<strong>Đặc tuyến ngõ ra (Collector Characteristics – CE):</strong> Họ đường cong I_C theo V_CE ứng với từng mức I_B, chia 3 vùng rõ rệt: <em>Saturation</em> (V_CE < 0.7 V), <em>Active</em> (gần nằm ngang), và <em>Cutoff</em> (I_B = 0).",
          "<strong>Hiệu ứng Early (Early Effect / Base-Width Modulation):</strong> Khi tăng V_CE (tăng phân cực ngược BC), vùng nghèo BC mở rộng lấn sâu vào miền Base → giảm bề rộng hiệu dụng miền Base (W_B) → giảm tái hợp → I_C và β tăng nhẹ (đường cong hơi dốc lên). Kéo dài về trục hoành âm hội tụ tại <strong>-V_A</strong> (Early Voltage).",
          "<strong>Đánh thủng thác lũ (Avalanche Breakdown):</strong> Điện áp ngược BC quá cao gây va chạm ion hóa làm dòng I_C tăng vọt mất kiểm soát.",
          "<strong>Xuyên thủng (Punch-Through):</strong> Vùng nghèo BC nở rộng chạm hẳn vào vùng nghèo BE, phá hủy hàng rào miền Base khiến transistor mất điều khiển."
        ],
        formula: "r_o = (∂I_C / ∂V_CE)^(-1) ≈ (V_A + V_CEQ) / I_CQ ≈ V_A / I_CQ"
      },
      {
        heading: "5. Các mạch phân cực DC, Đường tải DC & Khóa chuyển mạch",
        headingEn: "DC Biasing Circuits, DC Load Line & BJT Switch",
        bullets: [
          "<strong>Phân cực cố định (Fixed-Bias / Base-Bias):</strong> Chỉ dùng 1 điện trở R_B nối V_CC vào Base. Điểm Q trôi mạnh khi β hoặc nhiệt độ thay đổi — chủ yếu dùng cho mạch khóa chuyển mạch.",
          "<strong>Phân cực ổn định Emitter (Emitter-Stabilized Bias):</strong> Thêm R_E tạo hồi tiếp âm dòng DC (nhiệt tăng → I_C tăng → V_E tăng → V_BE giảm → kéo I_B và I_C giảm lại).",
          "<strong>Phân cực cầu phân áp (Voltage-Divider Bias):</strong> Ổn định điểm Q tốt nhất và phổ biến nhất. Khi thỏa <strong>điều kiện cầu phân áp cứng (Stiff Voltage Divider): R_in(base) = β_DC · R_E ≥ 10 · R_2</strong>, có thể tính nhanh V_B độc lập với β_DC; nếu không thỏa thì dùng mạch tương đương <strong>Thevenin (V_TH, R_TH)</strong>.",
          "<strong>Đường tải DC (DC Load Line):</strong> Nối điểm cắt trục tung (Saturation: I_C(sat) = V_CC / (R_C + R_E)) và trục hoành (Cutoff: V_CE(cutoff) = V_CC). Để biên độ ra đối xứng cực đại không bị xén (<em>unclipped swing</em>), đặt điểm Q tại <strong>chính giữa đường tải</strong>.",
          "<strong>Khóa chuyển mạch (BJT as a Switch):</strong> OFF ở Cutoff (V_CE ≈ V_CC); ON ở Saturation khi ép dòng <strong>I_B ≥ I_B(min) = I_C(sat) / β_DC</strong>. Thời gian đóng <strong>t_on = t_d + t_r</strong> (delay + rise); thời gian ngắt <strong>t_off = t_s + t_f</strong> (storage + fall)."
        ],
        formula: "Fixed-Bias:   I_B = (V_CC - V_BE) / R_B ;  V_CE = V_CC - I_C·R_C\nEmitter-Bias: I_B = (V_CC - V_BE) / [R_B + (β_DC + 1)·R_E]\nStiff Divider (β_DC·R_E ≥ 10·R_2):\n  V_B = [R_2 / (R_1 + R_2)] · V_CC\n  V_E = V_B - 0.7 V ;   I_C ≈ I_E = V_E / R_E\n  V_C = V_CC - I_C·R_C ;  V_CE = V_C - V_E\nThevenin (non-stiff): I_E = (V_TH - V_BE) / (R_E + R_TH / β_DC)",
        example: {
          title: "Ví dụ chuẩn (Floyd Ch 5): Phân tích Voltage-Divider Bias",
          problem: "Cho mạch BJT NPN cầu phân áp: V_CC = 10 V, R_1 = 10 kΩ, R_2 = 5.6 kΩ, R_C = 1.0 kΩ, R_E = 560 Ω, β_DC = 100. Tìm I_C và V_CE.",
          solution: "1) Kiểm tra Stiff: R_in(base) = β_DC·R_E = 100 × 560 Ω = 56 kΩ ≥ 10·R_2 (56 kΩ) → ĐẠT.\n2) V_B = (5.6 / 15.6) × 10 V = 3.59 V\n3) V_E = 3.59 - 0.7 = 2.89 V  ⇒  I_C ≈ I_E = 2.89 V / 560 Ω = 5.16 mA\n4) V_C = 10 - (5.16 mA)(1.0 kΩ) = 4.84 V  ⇒  V_CE = 4.84 - 2.89 = 1.95 V (vùng Active)."
        }
      },
      {
        heading: "6. Mô hình tín hiệu nhỏ AC (r_e & h-parameters) & So sánh CE, CC, CB",
        headingEn: "Small-Signal AC Models & CE / CC / CB Comparison",
        bullets: [
          "<strong>Điện trở xoay chiều nội tại cực Emitter (r_e' hay r_e):</strong> Tại nhiệt độ phòng (V_T ≈ 25 mV), <strong>r_e' = 25 mV / I_E</strong>. Trở kháng vào nhìn từ cực Base là <strong>R_in(base) = β_ac · r_e'</strong> (tương ứng r_π hoặc h_ie).",
          "<strong>Tham số lai (Hybrid h-parameters):</strong> h_ie = β_ac · r_e' (trở kháng vào ngắn mạch ngõ ra), h_fe = β_ac (độ lợi dòng AC), h_oe = 1/r_o (điện dẫn ra), h_re (hệ số hồi tiếp áp ngược ≈ 0).",
          "<strong>Ảnh hưởng của tụ Bypass C_E (Mắc CE):</strong> Có tụ C_E nối tắt R_E xuống AC ground → A_v ≈ -(R_C || R_L) / r_e' (rất lớn). Bỏ tụ C_E (unbypassed / swamped) → A_v ≈ -(R_C || R_L) / (r_e' + R_E) (giảm độ lợi nhưng ổn định và tăng Z_in)."
        ],
        table: {
          headers: ["Thông số", "Common-Emitter (CE)", "Common-Collector (CC / Emitter-Follower)", "Common-Base (CB)"],
          rows: [
            ["Vào / Ra (In / Out)", "Base → Collector", "Base → Emitter", "Emitter → Collector"],
            ["Độ lợi áp (A_v)", "Cao: -(R_C || R_L) / r_e'", "Xấp xỉ 1 (A_v < 1)", "Cao: +(R_C || R_L) / r_e'"],
            ["Độ lợi dòng (A_i)", "Cao (≈ β)", "Cao nhất (≈ β + 1)", "Nhỏ hơn 1 (≈ α < 1)"],
            ["Độ lợi công suất (A_p)", "Lớn nhất", "Trung bình", "Trung bình / Thấp"],
            ["Trở kháng vào (Z_in)", "Trung bình (vài kΩ)", "Rất cao (≈ β·R_E)", "Rất thấp (≈ r_e')"],
            ["Trở kháng ra (Z_out)", "Trung bình / Cao (≈ R_C)", "Rất thấp (≈ r_e' || R_E)", "Rất cao (≈ R_C)"],
            ["Lệch pha (Phase shift)", "Đảo pha 180°", "Đồng pha 0°", "Đồng pha 0°"],
            ["Ứng dụng chính", "Khuếch đại điện áp / âm tần", "Mạch đệm (Buffer), phối hợp trở kháng", "Khuếch đại cao tần (RF), nguồn dòng"]
          ]
        }
      }
    ],
    glossary: [
      ["Forward-Active Region", "Vùng tích cực thuận (tuyến tính)", "BE thuận + BC ngược. Không nhầm với Saturation!"],
      ["Saturation Region (BJT)", "Vùng bão hòa (khóa ON)", "Cả BE và BC đều phân cực thuận; I_C KHÔNG còn bằng β·I_B."],
      ["Cutoff Region", "Vùng ngắt (khóa OFF)", "Cả BE và BC phân cực ngược; V_CE ≈ V_CC."],
      ["Early Effect (Base-Width Modulation)", "Hiệu ứng Early (điều chế bề rộng Base)", "V_CE tăng → vùng nghèo BC nở → W_B giảm → r_o hữu hạn = V_A / I_CQ."],
      ["Punch-Through", "Hiện tượng xuyên thủng", "Vùng nghèo BC chạm tới vùng nghèo BE khi V_CB quá cao."],
      ["Stiff Voltage Divider", "Cầu phân áp cứng", "Điều kiện β_DC·R_E ≥ 10·R_2 để bỏ qua dòng I_B khi tính V_B."],
      ["Emitter-Follower (CC)", "Mạch lặp cực phát (cực thu chung)", "A_v ≈ 1, đồng pha 0°, Z_in rất lớn, Z_out rất nhỏ."],
      ["Storage Time (t_s)", "Thời gian lưu trữ khi ngắt khóa", "Giai đoạn lớn nhất trong t_off = t_s + t_f khi kéo BJT ra khỏi bão hòa sâu."]
    ],
    traps: [
      "<strong>Bẫy I_C = β·I_B ở vùng Saturation:</strong> Công thức I_C = β_DC·I_B <strong>chỉ đúng trong vùng Active</strong>. Khi transistor đã vào bão hòa, tăng I_B thêm nữa dòng I_C vẫn bị chặn trần tại I_C(sat) = (V_CC - V_CE(sat))/R_C.",
      "<strong>Bẫy ký hiệu β_DC vs β_ac và h_FE vs h_fe:</strong> Chữ hoa (<strong>h_FE = β_DC</strong>) là tỷ số DC (I_C/I_B); chữ thường (<strong>h_fe = β_ac</strong>) là tỷ số xoay chiều (ΔI_C/ΔI_B).",
      "<strong>Bẫy lệch pha 180°:</strong> Trong 3 cấu hình BJT, <strong>chỉ có Common-Emitter (CE)</strong> gây đảo pha 180° giữa tín hiệu vào và ra; cả CC và CB đều đồng pha 0°.",
      "<strong>Bẫy điều kiện Stiff Divider:</strong> Nếu β_DC·R_E < 10·R_2 mà vẫn dùng công thức gần đúng V_B = V_CC·R_2/(R_1+R_2) sẽ bị sai số lớn — bắt buộc phải chuyển sang Thevenin.",
      "<strong>Bẫy nhiệt độ (Thermal Instability):</strong> Khi nhiệt độ tăng, V_BE giảm (~ -2 mV/°C), I_CBO tăng gấp đôi mỗi 10°C, và β tăng → dễ đẩy điểm Q trôi về phía Saturation nếu không có điện trở R_E ổn định."
    ]
  },

  /* ========================================================================
     CHAPTER 5: FIELD-EFFECT TRANSISTORS (FET, JFET, MOSFET & IGBT)
     ======================================================================== */
  {
    id: 5,
    short: "FET, MOSFET & IGBT",
    shortEn: "FET, MOSFET & IGBT",
    title: "Chương 5: Transistor Hiệu Ứng Trường (JFET, D-MOSFET, E-MOSFET) & IGBT",
    titleEn: "Chapter 5: Field-Effect Transistors (JFET, MOSFET, CMOS) & IGBT",
    source: "Slide Chapter 5 FET (1–3) · Floyd Ch 8 & Ch 9",
    enSummary: [
      "<strong>Unipolar & Voltage-Controlled:</strong> Current flows via only one majority carrier type; I_D is controlled by gate-source voltage V_GS with extremely high input impedance (I_G ≈ 0 A).",
      "<strong>JFET & D-MOSFET:</strong> Follow <strong>Shockley's Equation</strong> I_D = I_DSS · (1 - V_GS / V_GS(off))^2 in saturation. JFET works only in depletion mode (reverse-biased PN gate); D-MOSFET works in both depletion and enhancement modes (supports Zero-Bias V_GS = 0 → I_D = I_DSS).",
      "<strong>E-MOSFET:</strong> No built-in physical channel (broken-line symbol); requires V_GS > V_GS(th) to form an <strong>inversion layer (induced channel)</strong>; follows Square-Law I_D = k·(V_GS - V_GS(th))^2.",
      "<strong>MOS Capacitor regimes (NMOS):</strong> Accumulation (V_GS < 0) → Depletion (0 < V_GS < V_T) → Inversion (V_GS ≥ V_T). Body effect (V_SB > 0) increases |V_T|.",
      "<strong>IGBT (Insulated-Gate Bipolar Transistor):</strong> Combines MOSFET voltage-driven high-Z gate with BJT low-V_CE(sat) high-current output; watch out for parasitic p-n-p-n <strong>latch-up</strong>."
    ],
    sections: [
      {
        heading: "1. So sánh cốt lõi: BJT vs. FET",
        headingEn: "BJT vs. FET Comparison",
        table: {
          headers: ["Đặc tính (Characteristic)", "BJT (Bipolar Junction Transistor)", "FET (Field-Effect Transistor)"],
          rows: [
            ["Hạt tải (Carrier type)", "Lưỡng cực (Bipolar: electron & lỗ trống)", "Đơn cực (Unipolar: chỉ 1 loại hạt đa số)"],
            ["Cơ chế điều khiển", "Điều khiển bằng dòng (Current-controlled: I_B)", "Điều khiển bằng áp (Voltage-controlled: V_GS)"],
            ["Trở kháng vào (Z_in)", "Thấp – Trung bình (vài kΩ – vài chục kΩ)", "Cực cao (10^8 – 10^12 Ω, I_G ≈ 0 A)"],
            ["Hệ số nhiệt (Temp. coeff.)", "Âm → dễ trôi nhiệt (Thermal runaway)", "Dương → tự hạn dòng, không trôi nhiệt"],
            ["Độ nhạy tĩnh điện (ESD)", "Ít nhạy hơn", "Rất nhạy ESD (đặc biệt lớp oxit SiO_2 MOSFET)"],
            ["Độ lợi áp & Méo", "Độ lợi áp cao hơn, tuyến tính hơn", "Độ lợi áp thấp hơn, méo bậc 2 cao hơn"],
            ["Ứng dụng chủ đạo", "Khuếch đại analog/âm tần tuyến tính", "IC số CMOS, khóa chuyển mạch, mạch Z_in cao"]
          ]
        }
      },
      {
        heading: "2. Phân loại & Cấu tạo: JFET, D-MOSFET, E-MOSFET & MOSFET công suất",
        headingEn: "Device Structures: JFET, D-MOSFET, E-MOSFET & Power MOSFETs",
        bullets: [
          "<strong>JFET (Junction FET):</strong> Tiếp giáp p-n giữa Gate và kênh dẫn <strong>luôn phân cực ngược (reverse-biased)</strong>. Khi |V_GS| tăng, vùng suy giảm (<em>depletion region</em>) nở rộng bóp hẹp tiết diện kênh dẫn làm giảm I_D. Mũi tên cực Gate: <strong>hướng vào = n-channel</strong>, <strong>hướng ra = p-channel</strong>.",
          "<strong>D-MOSFET (Depletion-type MOSFET):</strong> Có lớp cách điện <strong>SiO_2</strong> và có sẵn <strong>kênh dẫn vật lý (solid line symbol)</strong>. Hoạt động được ở cả 2 chế độ: <em>Depletion mode</em> (V_GS < 0, I_D < I_DSS) và <em>Enhancement mode</em> (V_GS > 0, I_D > I_DSS với kênh n).",
          "<strong>E-MOSFET (Enhancement-type MOSFET):</strong> <strong>Không có kênh dẫn vật lý chế tạo sẵn</strong> (ký hiệu <strong>3 đoạn đứt rời – broken line</strong>). Tại V_GS = 0 V thì I_D ≈ 0 A. Cần đặt V_GS ≥ V_GS(th) để tạo <strong>kênh cảm ứng (induced channel / inversion layer)</strong>.",
          "<strong>MOSFET công suất kênh ngắn / đứng:</strong> <strong>LDMOSFET</strong> (khuếch tán bên tạo kênh ngắn), <strong>VMOSFET</strong> (xẻ rãnh chữ V, dòng chảy thẳng đứng hai thành V giảm mạnh R_DS(on), tản nhiệt tốt), <strong>TMOSFET</strong> (cực Gate chôn dạng lưới, mật độ đóng gói cao hơn VMOSFET).",
          "<strong>Dual-Gate MOSFET:</strong> Có 2 cực cổng nối tiếp giúp giảm mạnh điện dung hồi tiếp vào–ra cho mạch RF và cấp tín hiệu điều khiển độ lợi tự động (AGC)."
        ]
      },
      {
        heading: "3. Cơ chế tụ MOS, Điện áp ngưỡng V_T, Body Effect & Thắt kênh (Pinch-Off)",
        headingEn: "MOS Capacitor Physics, Threshold Voltage, Body Effect & Pinch-Off",
        bullets: [
          "<strong>3 trạng thái tụ MOS (xét nền p – NMOS):</strong> (1) <strong>Tích tụ (Accumulation, V_GS < 0):</strong> lỗ trống bị hút lên sát lớp oxit; (2) <strong>Suy giảm (Depletion, 0 < V_GS < V_T):</strong> lỗ trống bị đẩy xuống để lại ion âm cố định; (3) <strong>Đảo ngược (Inversion, V_GS ≥ V_T):</strong> electron bị hút tích tụ sát mặt SiO_2 vượt mật độ lỗ trống nền, hình thành kênh dẫn loại n.",
          "<strong>Hiệu ứng thân (Body Effect):</strong> Khi chân đế (Body/Substrate) phân cực ngược so với Source (V_SB > 0 ở NMOS), vùng suy giảm nở rộng làm <strong>điện áp ngưỡng |V_T| tăng lên</strong>.",
          "<strong>Hiện tượng thắt kênh (Pinch-Off):</strong> Khi tăng V_DS, điện áp ngược tại đầu Drain lớn hơn đầu Source nên vùng suy giảm phình to nhất ở đầu Drain. Khi V_DS đạt <strong>V_P (Pinch-off Voltage)</strong> ở JFET (hay V_DS = V_GS - V_GS(th) ở E-MOSFET), kênh thắt tại Drain nhưng <strong>dòng I_D KHÔNG về 0</strong> mà giữ ổn định bão hòa nhờ điện trường mạnh kéo hạt tải phóng qua đoạn thắt. Lưu ý quy ước: <strong>|V_P| = |V_GS(off)|</strong> nhưng trái dấu (n-channel: V_GS(off) < 0, V_P > 0).",
          "<strong>Điều chế độ dài kênh (Channel-Length Modulation – λ):</strong> Khi V_DS tăng vượt V_DS(sat), điểm thắt kênh lùi dần về Source làm giảm chiều dài kênh hiệu dụng L' < L → dòng I_D tăng dốc nhẹ (tương tự hiệu ứng Early ở BJT), tạo điện trở ra <strong>r_d = 1 / (λ·I_D0) = 1 / |y_os|</strong>."
        ]
      },
      {
        heading: "4. Ba vùng hoạt động & Phương trình dòng điện I_D",
        headingEn: "Operating Regions & Drain Current Equations",
        table: {
          headers: ["Vùng hoạt động (Region)", "JFET & D-MOSFET (n-channel)", "E-MOSFET (n-channel)"],
          rows: [
            ["Cutoff (Ngắt)", "V_GS ≤ V_GS(off)  ⇒  I_D = 0 A", "V_GS < V_GS(th)  ⇒  I_D = 0 A"],
            ["Ohmic / Linear / Triode (Thuần trở)", "0 ≤ V_DS < V_GS - V_GS(off); đóng vai trò điện trở biến thiên r_ds điều khiển bởi V_GS", "V_GS ≥ V_GS(th) và V_DS < V_GS - V_GS(th); khóa đóng có R_DS(on) nhỏ"],
            ["Saturation / Active (Bão hòa / Khuếch đại)", "V_DS ≥ V_GS - V_GS(off); Shockley: I_D = I_DSS·(1 - V_GS / V_GS(off))^2", "V_DS ≥ V_GS - V_GS(th); Square-Law: I_D = k·(V_GS - V_GS(th))^2"]
          ]
        },
        formula: "Shockley (JFET & D-MOSFET): I_D = I_DSS · (1 - V_GS / V_GS(off))^2\nSquare-Law (E-MOSFET):      I_D = k · (V_GS - V_GS(th))^2\n  với k = I_D(on) / (V_GS(on) - V_GS(th))^2   [vật lý: k = (1/2)·μ_n·C_ox·(W/L)]\nĐiều chế độ dài kênh:       I_D = I_D0 · (1 + λ·V_DS) ;  r_d = 1 / (λ·I_D0) = 1 / |y_os|"
      },
      {
        heading: "5. Phân cực DC, Thông số tín hiệu nhỏ g_m & 3 cấu hình CS, CD, CG",
        headingEn: "DC Biasing, Transconductance g_m & CS / CD / CG Amplifiers",
        bullets: [
          "<strong>Tự phân cực (Self-Bias – JFET/D-MOSFET):</strong> V_G = 0 V → V_GS = -I_D · R_S. Phân cực điểm giữa (Midpoint bias): I_DQ ≈ I_DSS / 2 khi V_GSQ ≈ V_GS(off) / 3.4.",
          "<strong>Phân cực 0 V (Zero-Bias – chỉ D-MOSFET):</strong> V_GS = 0 V → I_DQ = I_DSS, tín hiệu AC dao động đối xứng qua lại giữa Depletion và Enhancement.",
          "<strong>Phân cực hồi tiếp Drain (Drain-Feedback – E-MOSFET):</strong> Nối R_G giữa Drain và Gate; vì I_G = 0 nên <strong>V_GS = V_DS</strong> → luôn đảm bảo hoạt động trong vùng bão hòa!",
          "<strong>Phân cực cầu phân áp (Voltage-Divider):</strong> Dùng cho mọi loại FET; V_G = V_DD · R_2 / (R_1 + R_2), V_GS = V_G - I_D · R_S."
        ],
        formula: "Độ hỗ dẫn (Transconductance g_m = ΔI_D / ΔV_GS):\n  JFET / D-MOSFET: g_m0 = 2·I_DSS / |V_GS(off)| ;  g_m = g_m0·(1 - V_GS / V_GS(off)) = g_m0·√(I_D/I_DSS)\n  E-MOSFET:        g_m  = 2·k·(V_GS - V_GS(th)) = 2·√(k·I_D)\nMạch Switched-Capacitor: R_eq = 1 / (f · C)",
        table: {
          headers: ["Thông số", "Common-Source (CS)", "Common-Drain (CD / Source-Follower)", "Common-Gate (CG)"],
          rows: [
            ["Vào / Ra", "Gate → Drain", "Gate → Source", "Source → Drain"],
            ["Trở kháng vào Z_i", "Rất cao (≈ R_G)", "Rất cao (≈ R_G)", "Rất thấp: (1/g_m) || R_S"],
            ["Trở kháng ra Z_o", "R_D || r_d ≈ R_D", "Thấp: R_S || (1/g_m)", "R_D || r_d ≈ R_D"],
            ["Độ lợi áp A_v", "Lớn: -g_m·(R_D || R_L || r_d) (unbypassed: chia 1+g_m·R_S)", "Nhỏ hơn 1: (g_m·R_S)/(1 + g_m·R_S)", "Lớn: +g_m·(R_D || R_L)"],
            ["Độ lệch pha", "Đảo pha 180°", "Đồng pha 0°", "Đồng pha 0°"]
          ]
        },
        example: {
          title: "Ví dụ chuẩn (Floyd Ch 8): E-MOSFET Voltage-Divider Bias",
          problem: "E-MOSFET có V_DD = 24 V, R_1 = 100 kΩ, R_2 = 15 kΩ, R_D = 200 Ω, R_S = 0 Ω. Biết V_GS(th) = 2 V và I_D(on) = 200 mA tại V_GS = 4 V. Tính V_GS, I_D, V_DS và kiểm tra vùng hoạt động.",
          solution: "1) V_GS = (15 / 115) × 24 V = 3.13 V (> V_GS(th) = 2 V → kênh đã mở)\n2) k = 200 mA / (4 - 2)^2 = 50 mA/V²\n3) I_D = 50 × (3.13 - 2)^2 = 63.85 mA\n4) V_DS = 24 - (63.85 mA)(0.2 kΩ) = 11.23 V\n5) Kiểm tra bão hòa: V_DS = 11.23 V ≥ V_GS - V_GS(th) = 1.13 V → Thỏa vùng Saturation!"
        }
      },
      {
        heading: "6. Cổng đảo CMOS, Class D & Transistor IGBT",
        headingEn: "CMOS Inverter, Class D & Insulated-Gate Bipolar Transistor (IGBT)",
        bullets: [
          "<strong>Cổng đảo CMOS (Complementary MOS Inverter):</strong> Mắc nối tiếp 1 PMOS kéo lên (Pull-up) và 1 NMOS kéo xuống (Pull-down). Ở trạng thái tĩnh (Low hoặc High), luôn có 1 transistor tắt hoàn toàn → <strong>công suất tiêu thụ tĩnh xấp xỉ 0 (Zero Quiescent Power)</strong>; dòng chỉ chảy tích tắc lúc chuyển trạng thái.",
          "<strong>Khuếch đại công suất Class D (Floyd Ch 9):</strong> Dùng PWM (điều chế độ rộng xung) lái cặp MOSFET đóng/ngắt hoàn toàn rồi qua lọc thông thấp (LPF) → hiệu suất tiệm cận <strong>100%</strong>.",
          "<strong>IGBT (Insulated-Gate Bipolar Transistor):</strong> Có 3 cực <strong>Gate (G), Collector (C), Emitter (E)</strong>. Kết hợp <strong>ngõ vào điều khiển điện áp trở kháng siêu cao của MOSFET</strong> với <strong>ngõ ra chịu điện áp/dòng cao và sụt áp bão hòa thấp của BJT</strong>.",
          "<strong>Hiện tượng chốt (Latch-up) ở IGBT:</strong> Cấu trúc 4 lớp p-n-p-n nội tại tạo thành thyristor ký sinh. Khi quá dòng hoặc dv/dt quá lớn, thyristor ký sinh bật dẫn làm <strong>cực Gate mất hoàn toàn khả năng ngắt IGBT</strong>."
        ],
        table: {
          headers: ["Tiêu chí", "Power MOSFET", "IGBT", "Power BJT"],
          rows: [
            ["Điều khiển ngõ vào", "Điện áp (Voltage, I_G ≈ 0)", "Điện áp (Voltage, I_G ≈ 0)", "Dòng điện (Current, I_B)"],
            ["Tốc độ đóng cắt / Tần số", "Nhanh nhất (ns) / Cao", "Trung bình", "Chậm nhất (ms) / Thấp"],
            ["Sụt áp dẫn (V_sat / R_DS(on))", "Cao ở điện áp lớn", "Thấp", "Thấp"],
            ["Ứng dụng tiêu biểu", "Nguồn xung tần số rất cao", "Biến tần, xe điện, công suất lớn (> 200 V)", "Khuếch đại tuyến tính cổ điển"]
          ]
        }
      }
    ],
    glossary: [
      ["Unipolar Device", "Linh kiện đơn cực", "Chỉ dùng 1 loại hạt tải đa số (electron hoặc lỗ trống) — ngược với BJT (Bipolar)."],
      ["Pinch-Off Voltage (V_P)", "Điện áp thắt kênh", "Giá trị V_DS tại đó dòng I_D bão hòa thành hằng số (= I_DSS khi V_GS=0). |V_P| = |V_GS(off)|."],
      ["Threshold Voltage (V_GS(th) / V_T)", "Điện áp ngưỡng (E-MOSFET)", "Mức V_GS tối thiểu để hình thành lớp đảo (inversion layer) mở kênh dẫn."],
      ["Transconductance (g_m / y_fs)", "Độ hỗ dẫn (đơn vị S hoặc mS)", "g_m = ΔI_D / ΔV_GS; càng lớn thì độ lợi áp A_v càng cao."],
      ["Ohmic / Triode / Linear Region", "Vùng thuần trở / tuyến tính", "V_DS < V_GS - V_T; FET như điện trở điều khiển bằng áp (KHÔNG dùng để khuếch đại tuyến tính!)."],
      ["Saturation Region (FET)", "Vùng bão hòa (vùng khuếch đại!)", "Cẩn thận ngược tên với BJT: FET khuếch đại ở vùng Saturation, còn BJT khuếch đại ở Active!"],
      ["Channel-Length Modulation (λ)", "Điều chế độ dài kênh", "Tương tự hiệu ứng Early ở BJT; làm r_d = 1/(λ·I_D) hữu hạn."],
      ["Body Effect (Substrate Bias)", "Hiệu ứng thân", "V_SB > 0 (phân cực ngược đế–nguồn) làm TĂNG điện áp ngưỡng |V_T|."],
      ["Latch-up (IGBT)", "Hiện tượng chốt tự duy trì", "Thyristor ký sinh p-n-p-n bật dẫn khiến cực Gate mất quyền tắt IGBT."]
    ],
    traps: [
      "<strong>BẪY KINH ĐIỂN NHẤT — Đảo tên vùng hoạt động BJT vs FET:</strong> Ở BJT, mạch khuếch đại làm việc ở <strong>Active region</strong> còn khóa đóng ở <strong>Saturation</strong>. Ngược lại ở FET/MOSFET, mạch khuếch đại tuyến tính làm việc ở <strong>Saturation (Pinch-off) region</strong>, còn khóa đóng (R_DS(on) nhỏ) nằm ở <strong>Ohmic / Triode region</strong>!",
      "<strong>Bẫy áp dụng nhầm Shockley cho E-MOSFET:</strong> E-MOSFET <strong>KHÔNG có I_DSS</strong> và tuyệt đối không dùng công thức Shockley; chỉ JFET và D-MOSFET mới dùng Shockley.",
      "<strong>Bẫy dấu V_GS(off) và V_P:</strong> Với n-channel JFET, V_GS(off) mang dấu <strong>âm</strong> còn V_P (trên trục V_DS) mang dấu <strong>dương</strong>. Đừng bỏ nhầm dấu trừ trong (1 - V_GS / V_GS(off))^2.",
      "<strong>Bẫy Drain-Feedback Bias (E-MOSFET):</strong> Do I_G = 0 A nên sụt áp qua điện trở hồi tiếp R_G bằng <strong>0 V</strong> bất kể R_G lớn cỡ MΩ → suy ra ngay <strong>V_GS = V_DS</strong>.",
      "<strong>Bẫy Switched-Capacitor:</strong> R_eq = 1 / (f · C) → khi tăng tần số đóng cắt f, điện trở tương đương <strong>giảm xuống</strong>."
    ]
  },

  /* ========================================================================
     CHAPTER 6: OPTOELECTRONIC DEVICES
     ======================================================================== */
  {
    id: 6,
    short: "Quang điện tử (Opto)",
    shortEn: "Optoelectronic Devices",
    title: "Chương 6: Linh Kiện Quang Điện Tử (LED, Photodiode, Solar Cell, Laser & CCD)",
    titleEn: "Chapter 6: Optoelectronic Devices (LED, Photodiode, Solar Cell, Laser, Optocoupler)",
    source: "Slide Chapter 6 OPTOELECTRON.pptx · Floyd Ch 3–4 & Ch 4–6",
    enSummary: [
      "<strong>Direct vs. Indirect Bandgap:</strong> Direct bandgap compounds (GaAs, GaN, InP, InGaAsP) emit photons efficiently without phonons → LED & Laser. Indirect bandgap elements (Si, Ge) dissipate energy mainly as heat (phonons) → unsuitable for efficient LEDs/Lasers.",
      "<strong>Photon Energy & Wavelength:</strong> E = h·ν = h·c/λ  ⇒  λ(µm) = 1.24 / E_g(eV)  ⇔  λ(nm) = 1240 / E_g(eV).",
      "<strong>LED vs. Laser Diode:</strong> Both are forward-biased; LED uses <strong>spontaneous emission</strong> (incoherent, broad spectrum Δλ ≈ 30–50 nm); Laser uses <strong>stimulated emission</strong> above threshold current I_th with population inversion & Fabry-Pérot cavity (coherent, monochromatic).",
      "<strong>Photodiode Modes:</strong> <strong>Photoconductive (reverse-biased)</strong> → wide depletion, low C_j, fast speed, has dark current; <strong>Photovoltaic (zero-biased)</strong> → no dark current, generates voltage (Solar Cell).",
      "<strong>Specialized Detectors & Isolators:</strong> PIN Photodiode (fast, GHz bandwidth via intrinsic layer); APD (highest sensitivity via avalanche multiplication M); Phototransistor (I_C = β_DC·I_λ, high current gain, slower); Optocoupler (CTR = ΔI_C/ΔI_F × 100%, galvanic isolation)."
    ],
    sections: [
      {
        heading: "1. Vật lý quang bán dẫn: Vùng cấm trực tiếp vs. gián tiếp & Năng lượng Photon",
        headingEn: "Direct vs. Indirect Bandgap & Photon Energy",
        bullets: [
          "<strong>Optoelectronics (Quang điện tử):</strong> Nhánh con của <strong>Photonics (Quang tử học)</strong>, chuyển đổi qua lại giữa năng lượng quang (photon) và năng lượng điện (electron).",
          "<strong>Vùng cấm trực tiếp (Direct Bandgap):</strong> Đáy vùng dẫn và đỉnh vùng hóa trị nằm ở <strong>cùng vectơ sóng k</strong>. Electron tái hợp trực tiếp với lỗ trống và phát ngay photon E ≈ E_g mà không cần phonon. Vật liệu hợp chất III–V / II–VI: <strong>GaAs, InP, GaN, InGaAsP</strong> → lý tưởng làm <strong>LED & Laser Diode</strong>.",
          "<strong>Vùng cấm gián tiếp (Indirect Bandgap):</strong> Đáy vùng dẫn và đỉnh vùng hóa trị lệch nhau về động lượng k → tái hợp bắt buộc phải trao đổi <strong>phonon (nhiệt)</strong> với mạng tinh thể. Vật liệu nguyên tố nhóm IV: <strong>Si (1.12 eV), Ge (0.67 eV)</strong> → phát quang rất kém (không làm LED/Laser), nhưng vẫn làm tốt cảm biến quang và pin mặt trời.",
          "<strong>Phổ quang học ứng dụng:</strong> Ánh sáng nhìn thấy (Visible): <strong>380 – 780 nm</strong> (tím ~400 nm → đỏ ~700 nm). Cận hồng ngoại cáp quang (NIR): <strong>850 nm, 1300 nm (1.3 µm), 1550 nm (1.55 µm)</strong> dùng AlGaAs, InGaAsP vì suy hao cực tiểu."
        ],
        formula: "E = h·ν = h·c / λ   (h = 6.626×10^-34 J·s ; c = 3×10^8 m/s)\nBước sóng ngưỡng:  λ(µm) = 1.24 / E_g(eV)   ⇔   λ(nm) = 1240 / E_g(eV)"
      },
      {
        heading: "2. Diode phát quang (LED), OLED & Quantum Dots",
        headingEn: "Light-Emitting Diode (LED), OLED & Quantum Dots",
        bullets: [
          "<strong>Cơ chế phát quang điện (Electroluminescence):</strong> LED luôn hoạt động ở chế độ <strong>phân cực thuận (Forward Bias)</strong>. Electron từ miền n khuếch tán sang miền p tái hợp với lỗ trống và giải phóng photon có bước sóng quyết định bởi E_g.",
          "<strong>Vật liệu & Màu sắc:</strong> <strong>GaAs</strong> → hồng ngoại (870–940 nm); <strong>GaAsP</strong> → đỏ/cam; <strong>GaP</strong> → đỏ/xanh lá mạ; <strong>InGaAlP</strong> → siêu sáng đỏ/vàng/xanh lục; <strong>GaN / InGaN / SiC</strong> → xanh lam (blue); <strong>LED trắng (White LED)</strong> = chip GaN xanh lam phủ lớp phosphor vàng.",
          "<strong>Thông số điện bắt buộc nhớ:</strong> Điện áp thuận <strong>V_F = 1.2 V – 3.4 V</strong> (lớn hơn hẳn 0.7 V của diode Si!); điện áp đánh thủng ngược <strong>V_BR rất thấp (chỉ 3 – 10 V)</strong>. Công suất quang tỷ lệ tuyến tính với dòng thuận I_F = (V_BIAS - V_F) / R_LIMIT.",
          "<strong>Hiệu suất lượng tử (Quantum Efficiency):</strong> Nội <strong>η_int = R_rad / (R_rad + R_non-rad)</strong>; Ngoại <strong>η_ext = η_int · η_extraction</strong> (thấp hơn nội do phản xạ nội toàn phần tại mặt bán dẫn–không khí).",
          "<strong>OLED & Quantum Dots:</strong> OLED dùng vật liệu hữu cơ (electrophosphorescence); Quantum Dots (1–12 nm) có giam cầm lượng tử: <strong>hạt càng nhỏ → E_g càng lớn → phát ánh sáng xanh lam</strong>; hạt lớn phát màu đỏ."
        ]
      },
      {
        heading: "3. Diode quang (Photodiode), PIN & Avalanche Photodiode (APD)",
        headingEn: "Photodiode Modes, Responsivity, PIN & APD",
        bullets: [
          "<strong>Nguyên lý:</strong> Photon có hν ≥ E_g chiếu vào vùng nghèo bứt ra cặp electron–lỗ trống quang sinh; điện trường vùng nghèo quét hạt tải tạo dòng quang sinh <strong>I_λ (hay I_ph)</strong>.",
          "<strong>Dòng tối (Dark Current – I_dark):</strong> Dòng rò ngược sinh ra do nhiệt khi không có ánh sáng chiếu vào (E = 0). Điện trở ngược tương đương giảm mạnh khi chiếu sáng: <strong>R_R = V_R / I_λ</strong>.",
          "<strong>PIN Photodiode:</strong> Chèn lớp bán dẫn thuần <strong>Intrinsic (i)</strong> giữa p+ và n+ → mở rộng vùng hấp thụ photon và <strong>giảm cực nhỏ điện dung tiếp giáp C_j</strong> → tốc độ cực nhanh, băng thông đạt hàng <strong>GHz</strong>.",
          "<strong>APD (Avalanche Photodiode):</strong> Phân cực ngược rất lớn gần ngưỡng đánh thủng thác lũ → va chạm ion hóa nhân dòng với hệ số <strong>M ≫ 1</strong> → độ nhạy siêu cao thu tín hiệu quang cực yếu cự ly xa."
        ],
        formula: "Độ nhạy quang phổ (Responsivity):  R = I_ph / P_opt = (η·q·λ) / (h·c) ≈ η · λ(µm) / 1.24  (A/W)",
        table: {
          headers: ["Đặc tính", "Photoconductive Mode (Dẫn quang)", "Photovoltaic Mode (Quang điện)"],
          rows: [
            ["Phân cực (Bias)", "Phân cực ngược (Reverse Bias, V_R > 0)", "Không phân cực (Zero Bias, V = 0)"],
            ["Vùng nghèo & C_j", "Rộng → C_j nhỏ → Tốc độ rất nhanh (ns)", "Hẹp → C_j lớn → Tốc độ chậm hơn"],
            ["Dòng tối (Dark Current)", "Có dòng tối I_dark do nhiệt", "Không có dòng tối (I_dark ≈ 0)"],
            ["Độ tuyến tính & Ứng dụng", "Rất tuyến tính → Thu cáp quang, cảm biến xung nhanh", "Logarit → Pin mặt trời (Solar Cell), đo sáng chính xác"]
          ]
        }
      },
      {
        heading: "4. Pin mặt trời (Solar Cell) & MPPT",
        headingEn: "Solar Cell (Photovoltaic Cell), Fill Factor & MPPT",
        bullets: [
          "<strong>Cấu tạo:</strong> Tiếp giáp pn diện tích lớn (lớp n trên cùng rất mỏng + lớp chống phản xạ + lưới điện cực răng lược), hoạt động ở chế độ <strong>Photovoltaic</strong> biến quang năng thành nguồn phát điện áp (Si đơn tinh thể: V_oc ≈ 0.5 – 0.6 V ở 25°C).",
          "<strong>I_sc (Short-Circuit Current):</strong> Dòng cực đại khi nối tắt (V = 0), tỷ lệ thuận với cường độ bức xạ tới.",
          "<strong>V_oc (Open-Circuit Voltage):</strong> Điện áp cực đại khi hở mạch (I = 0). <strong>Khi nhiệt độ tăng</strong>, V_oc giảm mạnh (~ -2 mV/°C) → công suất P_max và hiệu suất η <strong>giảm</strong>.",
          "<strong>MPP & MPPT:</strong> Điểm công suất cực đại (<em>Maximum Power Point</em>) nằm tại góc khuỷu đường cong I–V (P_max = V_mp · I_mp). Mạch <strong>MPPT</strong> (DC–DC) tự động bám điểm này khi nắng/nhiệt thay đổi.",
          "<strong>Ghép cell:</strong> Ghép <strong>nối tiếp</strong> tăng điện áp (N·V_cell); ghép <strong>song song</strong> tăng dòng điện (M·I_cell)."
        ],
        formula: "I = I_ph - I_0 · (exp(qV / nkT) - 1)\nFill Factor (hệ số điền đầy):   FF = P_max / (V_oc · I_sc) = (V_mp · I_mp) / (V_oc · I_sc)  (0.7 – 0.85)\nHiệu suất chuyển đổi (η):        η = P_max / (P_opt · A) = (FF · V_oc · I_sc) / (P_opt · A)",
        example: {
          title: "Ví dụ chuẩn: Tính điện trở hạn dòng LED & Fill Factor của Solar Cell",
          problem: "(a) LED đỏ V_F = 1.8 V, I_F = 20 mA, nguồn V_BIAS = 12 V → tính R_LIMIT. (b) Tấm pin có V_oc = 21.6 V, I_sc = 6.2 A, V_mp = 17.5 V, I_mp = 5.5 A → tính P_max và FF.",
          solution: "(a) R_LIMIT = (12 - 1.8) / 0.02 = 510 Ω\n(b) P_max = 17.5 × 5.5 = 96.25 W\n    FF = 96.25 / (21.6 × 6.2) = 96.25 / 133.92 = 0.7187 (71.87%)"
        }
      },
      {
        heading: "5. Diode Laser (Laser Diode) & So sánh LED vs. Laser",
        headingEn: "Laser Diode Physics & LED vs. Laser Comparison",
        bullets: [
          "<strong>LASER:</strong> <em>Light Amplification by Stimulated Emission of Radiation</em> (Khuếch đại ánh sáng bằng bức xạ kích thích).",
          "<strong>3 điều kiện tạo tia Laser:</strong> (1) <strong>Nghịch đảo mật độ (Population Inversion, N_2 > N_1)</strong> bằng dòng bơm lớn; (2) <strong>Bức xạ kích thích (Stimulated Emission)</strong> sinh photon thứ 2 đồng nhất năng lượng, bước sóng, hướng truyền và pha; (3) <strong>Hộp cộng hưởng quang (Fabry-Pérot Optical Cavity)</strong> gồm 2 mặt gương song song (1 phản xạ 100%, 1 phản xạ bán phần ~90–95%).",
          "<strong>Dòng ngưỡng (Threshold Current – I_th):</strong> Khi <strong>I_F < I_th</strong>, Laser Diode hoạt động như một <strong>LED bình thường</strong> (phát xạ tự phát không kết hợp). Khi <strong>I_F ≥ I_th</strong>, phát xạ kích thích chiếm ưu thế, công suất quang tăng vọt thành chùm laser kết hợp."
        ],
        table: {
          headers: ["Tiêu chí", "LED", "Laser Diode"],
          rows: [
            ["Cơ chế phát xạ", "Phát xạ tự phát (Spontaneous emission)", "Phát xạ kích thích (Stimulated emission)"],
            ["Tính kết hợp (Coherence)", "Không kết hợp (Incoherent)", "Kết hợp pha hoàn hảo (Coherent)"],
            ["Độ rộng phổ (Spectral width)", "Rộng (Δλ ≈ 30 – 50 nm)", "Cực hẹp, đơn sắc (Δλ ≈ 0.1 – 2 nm)"],
            ["Dòng ngưỡng (I_th)", "Không có dòng ngưỡng", "Bắt buộc I_F ≥ I_th"],
            ["Băng thông điều chế", "Trung bình (~100 MHz)", "Rất cao (hàng chục GHz)"]
          ]
        }
      },
      {
        heading: "6. Phototransistor, Optocoupler, Sợi quang, CCD & LASCR",
        headingEn: "Phototransistor, Optocoupler, Optical Fiber, CCD & LASCR",
        bullets: [
          "<strong>Phototransistor:</strong> Tiếp giáp C–B lớn tiếp nhận ánh sáng tạo dòng Base quang sinh I_λ, được khuếch đại nội tại thành <strong>I_C = β_DC · I_λ</strong>. Nhạy hơn Photodiode hàng trăm lần nhưng <strong>tốc độ đáp ứng chậm hơn nhiều</strong> (do C_cb lớn và hiệu ứng Miller).",
          "<strong>Optocoupler / Optoisolator (Bộ cách ly quang):</strong> Gồm IR LED ghép quang học với Photodiode/Phototransistor qua môi trường cách điện để <strong>cách ly điện hoàn toàn (Galvanic Isolation)</strong> giữa mạch vi xử lý và mạch công suất/y tế. Thông số quan trọng: <strong>CTR = (ΔI_C / ΔI_F) × 100%</strong> (thường 50% đến >110%).",
          "<strong>Cáp quang (Optical Fiber):</strong> Dẫn sáng bằng hiện tượng <strong>phản xạ toàn phần (Total Internal Reflection)</strong> giữa lõi (<strong>Core, chiết suất n_1</strong>) và vỏ quang (<strong>Cladding, chiết suất n_2</strong>) với điều kiện <strong>n_1 > n_2</strong>.",
          "<strong>CCD (Charge-Coupled Device):</strong> Mảng cảm biến ảnh 2D gồm hàng triệu tụ MOS lưu gói điện tích quang sinh trong giếng thế và dịch chuyển dây chuyền theo xung đồng hồ nhiều pha để đọc khung hình.",
          "<strong>LASCR (Light-Activated SCR):</strong> Thyristor 4 lớp p-n-p-n kích dẫn chốt (latching) bằng ánh sáng; độ nhạy quang lớn nhất khi chân Gate để hở."
        ]
      }
    ],
    glossary: [
      ["Direct / Indirect Bandgap", "Vùng cấm trực tiếp / gián tiếp", "Direct (GaAs, GaN) làm LED/Laser; Indirect (Si, Ge) tạo phonon nhiệt."],
      ["Electroluminescence", "Phát quang điện", "Cơ chế phát photon khi tái hợp hạt tải dưới phân cực thuận ở LED."],
      ["Photoconductive / Photovoltaic", "Chế độ dẫn quang / quang điện", "Photoconductive = phân cực ngược (nhanh, có dark current); Photovoltaic = không phân cực (Solar cell)."],
      ["Dark Current (I_dark)", "Dòng tối", "Dòng rò ngược do nhiệt khi KHÔNG có ánh sáng (E = 0)."],
      ["Responsivity (R, A/W)", "Độ nhạy quang phổ", "Tỷ số dòng quang sinh trên công suất quang tới: I_ph / P_opt."],
      ["Fill Factor (FF)", "Hệ số điền đầy (Solar Cell)", "FF = P_max / (V_oc · I_sc); đo độ vuông và chất lượng đường cong I–V."],
      ["Stimulated Emission", "Bức xạ kích thích", "Nguyên lý cốt lõi của Laser tạo photon đồng pha, đơn sắc (Coherent)."],
      ["Population Inversion", "Nghịch đảo mật độ", "Số hạt ở mức năng lượng cao N_2 lớn hơn mức thấp N_1 — điều kiện để Laser phát xạ."],
      ["Current Transfer Ratio (CTR)", "Tỷ số truyền đạt dòng (Optocoupler)", "CTR = (I_out / I_in) × 100% = (ΔI_C / ΔI_F) × 100%."]
    ],
    traps: [
      "<strong>Bẫy V_F = 0.7 V cho LED:</strong> LED làm từ hợp chất vùng cấm rộng nên V_F nằm trong <strong>1.5 V – 3.4 V</strong> (tùy màu), KHÔNG phải 0.7 V như diode Silicon!",
      "<strong>Bẫy phân cực ngược LED vs Photodiode:</strong> LED phải <strong>phân cực thuận</strong> (ngược quá 3–10 V sẽ hỏng), còn Photodiode tốc độ cao lại hoạt động ở <strong>phân cực ngược</strong>.",
      "<strong>Bẫy Laser dưới ngưỡng I_th:</strong> Khi I_F < I_th, Laser Diode <strong>không tắt hẳn</strong> mà phát ánh sáng không kết hợp giống một LED thường.",
      "<strong>Bẫy nhiệt độ Solar Cell:</strong> Trời càng nóng, I_sc chỉ tăng rất nhẹ nhưng <strong>V_oc sụt mạnh</strong> làm <strong>P_max và hiệu suất η giảm</strong>.",
      "<strong>Bẫy tốc độ Phototransistor vs PIN Photodiode:</strong> Phototransistor cho dòng lớn hơn (nhờ β_DC) nhưng chậm; cần tốc độ hàng GHz phải chọn <strong>PIN Photodiode</strong>; cần độ nhạy thu tín hiệu cực yếu chọn <strong>APD</strong>."
    ]
  },

  /* ========================================================================
     CHAPTER 7: POWER AMPLIFIERS (CLASS A, B, AB, C & TROUBLESHOOTING)
     ======================================================================== */
  {
    id: 7,
    short: "Khuếch đại công suất",
    shortEn: "Power Amplifiers (A/B/AB/C)",
    title: "Chương 7: Mạch Khuếch Đại Công Suất (Class A, B, AB, C & Xử Lý Sự Cố)",
    titleEn: "Chapter 7: Power Amplifiers (Class A, B, AB, C & Troubleshooting)",
    source: "Floyd 9th Ed — Chapter 7 (Sections 7–1 to 7–4)",
    enSummary: [
      "<strong>Class A:</strong> Conducts for full <strong>360°</strong>; Q-point centered on AC load line for maximum unclipped swing. Max transistor dissipation P_DQ = I_CQ·V_CEQ occurs at <strong>no input signal</strong>. Max theoretical efficiency (capacitively coupled) = <strong>25%</strong>.",
      "<strong>Class B Push-Pull:</strong> Biased at <strong>cutoff (180° conduction)</strong> using complementary NPN/PNP pair. Max theoretical efficiency = <strong>π/4 ≈ 78.5% (~79%)</strong>, but suffers from <strong>Crossover Distortion</strong> due to ±0.7 V V_BE dead zone.",
      "<strong>Class AB Push-Pull:</strong> Biased slightly above cutoff (>180°) with a <strong>current-mirror diode bias</strong> (2 diodes for standard pair, <strong>4 diodes for Darlington pair</strong>) thermally coupled to transistors to prevent <strong>Thermal Runaway</strong> while eliminating crossover distortion.",
      "<strong>Class C (Tuned RF):</strong> Biased deep below cutoff (≪180°) driving a parallel <strong>LC tank circuit</strong> (f_r = 1 / [2π√(LC)]). Output peak-to-peak swing ≈ <strong>2·V_CC</strong>; efficiency approaches <strong>100%</strong>; used in RF & frequency multipliers (not linear audio)."
    ],
    sections: [
      {
        heading: "1. Bộ khuếch đại công suất chế độ A (Class A Power Amplifier)",
        headingEn: "Class A Power Amplifier",
        bullets: [
          "<strong>Nguyên lý:</strong> Phân cực sao cho transistor hoạt động trong vùng tuyến tính suốt <strong>toàn bộ chu kỳ 360°</strong>. Tản nhiệt (<em>Heat Sink</em>) rất quan trọng vì dòng tĩnh lớn; cực Collector thường gắn liền vỏ kim loại (<em>case</em>).",
          "<strong>Điểm tĩnh Q chính giữa (Centered Q-Point):</strong> Đặt Q tại đúng trung điểm <strong>đường tải xoay chiều (AC Load Line)</strong> để đạt biên độ ra không xén cực đại (V_c(max) = V_CEQ, I_c(max) = I_CQ). Nếu Q lệch gần Cutoff → xén ở vùng ngắt (<em>clipping at cutoff</em>); lệch gần Saturation → xén ở vùng bão hòa (<em>clipping at saturation</em>).",
          "<strong>Công suất tiêu tán cực đại:</strong> Xảy ra ngay khi <strong>chưa có tín hiệu vào (quiescent)</strong>: P_DQ = I_CQ · V_CEQ. Khi có tín hiệu ra tải, công suất tỏa nhiệt trên transistor thực tế còn giảm đi!",
          "<strong>Hiệu suất lý thuyết cực đại (ghép tụ):</strong> Chỉ đạt <strong>25%</strong> (thực tế thường ~10%)."
        ],
        formula: "Power Gain:     A_p = P_L / P_in = A_v² · (R_in / R_L)   [với CC: A_p ≈ R_in / R_L]\nQuiescent P:    P_DQ = I_CQ · V_CEQ   (cực đại khi không có tín hiệu)\nMax AC Output:  P_out(max) = (0.707·V_CEQ)(0.707·I_CQ) = 0.5 · I_CQ · V_CEQ\nDC Supply P:    P_DC = I_CC · V_CC = I_CQ · (2·V_CEQ) = 2 · I_CQ · V_CEQ\nMax Efficiency: η_max = P_out(max) / P_DC = 0.5 / 2 = 0.25 (25%)"
      },
      {
        heading: "2. Chế độ B & AB Đẩy–Kéo (Class B / AB Push-Pull Amplifiers)",
        headingEn: "Class B & Class AB Push-Pull, Crossover Distortion & Current Mirror",
        bullets: [
          "<strong>Class B:</strong> Phân cực ngay tại <strong>điểm ngắt (Cutoff: I_CQ = 0)</strong>, mỗi transistor chỉ dẫn nửa chu kỳ (<strong>180°</strong>). Dùng cặp <strong>đối xứng bổ túc (Complementary Symmetry: 1 NPN + 1 PNP)</strong> hoặc biến áp có điểm giữa (<em>center-tapped transformer</em>) chạy chế độ <strong>Đẩy–Kéo (Push-Pull)</strong> để ghép thành chu kỳ 360°.",
          "<strong>Méo xuyên tâm (Crossover Distortion):</strong> Nhược điểm đặc trưng của Class B thuần — khi tín hiệu vào nằm trong khoảng <strong>-0.7 V < V_in < +0.7 V</strong>, cả NPN lẫn PNP đều chưa đủ ngưỡng V_BE để dẫn nên ngõ ra bị bẹp/đứt đoạn quanh trục 0 V.",
          "<strong>Class AB & Gương dòng điện (Current-Mirror Diode Bias):</strong> Nâng điểm Q lên nhỉnh hơn điểm ngắt một chút (góc dẫn hơi > 180°, dòng tĩnh I_CQ rất nhỏ) để <strong>triệt tiêu hoàn toàn méo xuyên tâm</strong>. Dùng 2 diode D_1, D_2 ghép nối tiếp giữa 2 cực Base (khi đặc tính trùng khớp B–E: I_CQ ≈ I_diode = (V_CC - 0.7 V) / R_1).",
          "<strong>Chống trôi nhiệt (Thermal Runaway):</strong> Gắn 2 diode <strong>tiếp xúc nhiệt</strong> cùng tấm tản nhiệt với transistor (nhiệt tăng → V_D giảm bù đúng mức giảm của V_BE) và thêm điện trở nhỏ ở cực Emitter.",
          "<strong>Cấu hình nâng cao:</strong> <em>Single-Supply Push-Pull</em> (định thiên điểm giữa tại V_CC/2, ghép tải qua tụ lớn); <strong>Darlington Class AB</strong> (cần <strong>4 diode</strong> phân cực vì mỗi cặp Darlington có 2 tiếp giáp B–E ≈ 1.4 V); <strong>Cặp Sziklai (Complementary Darlington)</strong> cho phép dùng 2 transistor công suất đầu ra cùng loại NPN."
        ],
        formula: "Nguồn đối xứng ±V_CC: I_c(sat) = V_CC / R_L ;  Nguồn đơn V_CC: I_c(sat) = (V_CC/2) / R_L\nMax AC Output (nguồn đơn): P_out(max) = 0.25 · I_c(sat) · V_CC = V_CC² / (8 · R_L)\nDC Input Power:            I_CC = I_c(sat) / π   ⇒   P_DC = I_c(sat) · V_CC / π\nMax Efficiency (Class B):  η_max = 0.25 / (1/π) = π / 4 ≈ 0.785 (78.5% ≈ 79%)\nTrở kháng vào Push-Pull:   R_in = β_ac · (r_e' + R_L) || R_1 || R_2",
        example: {
          title: "Ví dụ chuẩn (Floyd Ch 7): Tính công suất & hiệu suất Class B nguồn đơn",
          problem: "Mạch đẩy–kéo Class B cấp nguồn đơn V_CC = 20 V, tải loa R_L = 8 Ω. Tính I_c(sat), P_out(max), P_DC và hiệu suất lý thuyết η_max.",
          solution: "1) I_c(sat) = (V_CC / 2) / R_L = 10 V / 8 Ω = 1.25 A\n2) P_out(max) = V_CC² / (8·R_L) = 400 / 64 = 6.25 W\n3) P_DC = (I_c(sat) · V_CC) / π = (1.25 × 20) / 3.1416 = 7.96 W\n4) η_max = 6.25 / 7.96 = 78.5% (≈ 79%)"
        }
      },
      {
        heading: "3. Bộ khuếch đại công suất chế độ C (Class C Tuned RF Amplifier)",
        headingEn: "Class C Tuned Amplifier, LC Tank & Clamper Bias",
        bullets: [
          "<strong>Nguyên lý:</strong> Phân cực <strong>sâu dưới điểm ngắt</strong> (dùng -V_BB hoặc <strong>mạch ghim áp Clamper Bias R_1C_1</strong> tự tạo áp âm ≈ -V_p với R_1C_1 ≫ T). Transistor chỉ dẫn thành xung dòng cực nhọn ở đỉnh dương tín hiệu (t_on ≪ T, góc dẫn ≪ 180°).",
          "<strong>Khung cộng hưởng song song LC (Parallel LC Tank Circuit):</strong> Mắc tại cực Collector; mỗi xung dòng I_c kích nạp năng lượng định kỳ giúp khung LC dao động tái tạo sóng sin sạch ở tần số cộng hưởng <strong>f_r = 1 / (2π√(LC))</strong>.",
          "<strong>Ứng dụng:</strong> Chỉ dùng cho <strong>cao tần (RF)</strong>, bộ điều chế (<em>modulators</em>) và <strong>mạch nhân tần số (Frequency Multiplier)</strong> (chỉnh khung LC cộng hưởng tại 2f_in hoặc 3f_in). Không dùng cho âm thanh tuyến tính vì độ méo cực lớn.",
          "<strong>Biên độ ngõ ra & Hiệu suất:</strong> Nhờ năng lượng từ trường cuộn cảm nạp ngược, điện áp đỉnh–đỉnh trên khung cộng hưởng đạt <strong>V_pp ≈ 2·V_CC</strong> (V_rms = 0.707·V_CC), còn tổn hao trung bình P_D(avg) cực nhỏ nên hiệu suất tiệm cận <strong>100%</strong>."
        ],
        formula: "Tần số cộng hưởng LC:   f_r = 1 / (2π · √(L · C))\nTổn hao transistor TB:  P_D(avg) = (t_on / T) · I_c(sat) · V_ce(sat)\nCông suất ra cực đại:   P_out(max) = 0.5 · V_CC² / R_c\nHiệu suất Class C:      η = P_out / (P_out + P_D(avg))  →  tiệm cận 100%"
      },
      {
        heading: "4. Bảng so sánh 4 chế độ & Xử lý sự cố (Troubleshooting)",
        headingEn: "4-Class Summary Table & Oscilloscope Troubleshooting",
        table: {
          headers: ["Đặc tính", "Class A", "Class B", "Class AB", "Class C"],
          rows: [
            ["Góc dẫn (Conduction angle)", "360°", "180°", "Hơi > 180°", "≪ 180°"],
            ["Vị trí điểm Q", "Giữa đường tải AC", "Tại Cutoff (I_CQ=0)", "Ngay trên Cutoff", "Sâu dưới Cutoff"],
            ["Hiệu suất cực đại η_max", "25% (ghép tụ)", "78.5% (≈ 79%)", "Gần 78.5% (nhỏ hơn B chút)", "Tiệm cận 100%"],
            ["Méo đặc trưng", "Xén đỉnh/đáy nếu Q lệch", "Méo xuyên tâm (Crossover)", "Triệt tiêu méo xuyên tâm", "Phi tuyến rất mạnh"],
            ["Tải & Ứng dụng", "Tải trở / Tiền khuếch đại", "Loa (Push-Pull)", "Loa Hi-Fi / PA System", "Khung LC / RF / Nhân tần"]
          ]
        },
        bullets: [
          "<strong>Lỗi Class A trên máy hiện sóng:</strong> Ngõ ra phẳng tại mức V_CC → transistor ngắt hoàn toàn (hở BE hoặc đứt R_E); sóng chỉ còn nửa đỉnh dương, mất phần dưới → Q trôi về Cutoff (đứt R_1); bẹp đáy bão hòa → Q trôi về Saturation (đứt R_2).",
          "<strong>Lỗi Class AB Push-Pull:</strong> Ngõ ra mất hẳn bán kỳ âm (chỉ còn dương) → đứt diode D_1 hoặc hở tiếp giáp BE của Q_2 (PNP); xuất hiện méo xuyên tâm tại 0 V → <strong>ngắn mạch (shorted) 1 hoặc cả 2 diode phân cực</strong>."
        ]
      }
    ],
    glossary: [
      ["Conduction Angle", "Góc dẫn dòng (trong 1 chu kỳ 360°)", "Class A = 360°, Class B = 180°, Class AB > 180°, Class C ≪ 180°."],
      ["Centered Q-Point", "Điểm tĩnh Q chính giữa đường tải AC", "Điều kiện để Class A đạt biên độ ra không xén cực đại."],
      ["Quiescent Power (P_DQ)", "Công suất tiêu tán tĩnh", "P_DQ = I_CQ · V_CEQ; ở Class A đây là mức nóng NHẤT (lúc không có tín hiệu)."],
      ["Complementary Symmetry", "Cặp đối xứng bổ túc (NPN + PNP)", "Dùng trong mạch Push-Pull không cần biến áp đảo pha."],
      ["Crossover Distortion", "Méo xuyên tâm", "Vùng chết ±0.7 V của Class B; khắc phục bằng phân cực diode Class AB."],
      ["Current-Mirror Bias", "Phân cực gương dòng điện", "2 diode tạo I_CQ ≈ I_diode và tự bù nhiệt khi gắn sát vỏ transistor."],
      ["Thermal Runaway", "Hiện tượng trôi nhiệt (thoát nhiệt)", "Nhiệt tăng → V_BE giảm → I_C tăng → càng nóng thêm tới khi hỏng."],
      ["Parallel LC Tank Circuit", "Khung cộng hưởng song song LC", "Tải của Class C tái tạo sóng sin tại f_r = 1 / (2π√LC)."],
      ["Clamper Bias", "Phân cực ghim áp (Class C)", "Mạch R_1C_1 ở Base tự tạo áp phân cực âm ≈ -V_p thay cho nguồn -V_BB."]
    ],
    traps: [
      "<strong>Bẫy thời điểm nóng nhất của Class A:</strong> Transistor Class A tiêu tán nhiệt <strong>nhiều nhất khi KHÔNG có tín hiệu vào</strong> (P_DQ = I_CQ·V_CEQ), không phải lúc mở loa to nhất!",
      "<strong>Bẫy công thức hiệu suất 25% Class A:</strong> Công suất nguồn DC là P_DC = V_CC·I_CQ = <strong>2·V_CEQ·I_CQ</strong> (vì V_CEQ = V_CC/2), nên η = 0.5 / 2 = 25%.",
      "<strong>Bẫy số lượng diode trong Darlington Class AB:</strong> Cặp Darlington có 2 tiếp giáp B–E nối tiếp (1.4 V) mỗi nhánh → bắt buộc dùng <strong>4 diode</strong> phân cực chứ không phải 2 diode!",
      "<strong>Bẫy biên độ sóng ra Class C:</strong> Trên khung cộng hưởng LC, biên độ đỉnh–đỉnh đạt tới <strong>V_pp ≈ 2·V_CC</strong> (đỉnh dương vọt lên gần 2·V_CC) nhờ sức điện động tự cảm của cuộn dây.",
      "<strong>Bẫy lỗi ngắn mạch diode trong Class AB:</strong> Nếu 1 hoặc cả 2 diode phân cực bị <strong>ngắn mạch (shorted)</strong>, mạch Class AB tụt về Class B và xuất hiện ngay <strong>Crossover Distortion</strong>."
    ]
  },

  /* ========================================================================
     CHAPTER 8: FINFET & MODERN SHORT-CHANNEL SCALING
     ======================================================================== */
  {
    id: 8,
    short: "FinFET & Kênh ngắn",
    shortEn: "FinFET & Short-Channel",
    title: "Chương 8: FinFET (Multi-Gate 3D) & Hiệu Ứng Kênh Ngắn (Short-Channel Effects)",
    titleEn: "Chapter 8: FinFET (3D Tri-Gate) & Short-Channel MOSFET Scaling",
    source: "Floyd p. 414 (FinFET FYI) · Lý thuyết chuẩn FinFET & SCE",
    sourceNote: "<strong>Lưu ý minh bạch nguồn dữ liệu:</strong> Tệp <code>Chapter 8 FINFET.pptx</code> trên NotebookLM hiện vẫn đang bị kẹt trạng thái xử lý (<code>status: 1</code>) nên NotebookLM chưa đọc được nội dung bên trong slide. Chương này tổng hợp đầy đủ phần <strong>FinFET & Short-Channel Power MOSFET trong giáo trình Floyd (tr. 414)</strong> kết hợp <strong>kiến thức chuẩn môn Cấu kiện Điện tử về FinFET & Short-Channel Effects</strong>. Nếu cần đối chiếu sát từng slide Chương 8, bạn có thể xuất slide sang PDF rồi tải lại lên NotebookLM để mình cập nhật bổ sung.",
    enSummary: [
      "<strong>Why Planar MOSFET fails below ~22 nm:</strong> Severe <strong>Short-Channel Effects (SCE)</strong> — DIBL (Drain-Induced Barrier Lowering), V_T roll-off, high subthreshold leakage (I_off), poor subthreshold swing (SS > 60 mV/dec), and gate oxide tunneling.",
      "<strong>FinFET 3D Tri-Gate Structure (Floyd p. 414 & standard CMOS):</strong> A vertical thin semiconductor <strong>fin</strong> (Si or high-mobility <strong>InGaAs</strong>) wrapped by the gate on <strong>3 sides</strong> (top + left + right sidewalls), providing superior electrostatic control over the channel.",
      "<strong>Effective Channel Width & Width Quantization:</strong> W_eff = 2·H_fin + T_fin (Tri-Gate); total width scales in discrete integer multiples of fins (N_fin · W_eff).",
      "<strong>Subthreshold Swing (SS):</strong> Minimum theoretical limit at 300 K is <strong>60 mV/decade</strong> (ln(10)·kT/q); FinFET achieves near-ideal SS (~65–70 mV/dec) vs. planar (~90–110 mV/dec).",
      "<strong>High-κ Metal Gate (HKMG) & Scaling Roadmap:</strong> Replacing SiO_2 with HfO_2 (high-κ) reduces gate leakage at small EOT; roadmap evolves from Planar MOSFET → <strong>FinFET (Tri-Gate)</strong> → <strong>GAA / Nanosheet (Gate-All-Around)</strong>."
    ],
    sections: [
      {
        heading: "1. Giới hạn của MOSFET phẳng & Các hiệu ứng kênh ngắn (Short-Channel Effects)",
        headingEn: "Planar MOSFET Scaling Limits & Short-Channel Effects (SCE)",
        bullets: [
          "<strong>Định luật Moore & Thu nhỏ (Dennard Scaling):</strong> Khi chiều dài kênh dẫn L thu nhỏ xuống dưới ~22–32 nm, cực Drain nằm quá gần cực Source khiến cực Gate mất dần quyền kiểm soát tĩnh điện lên kênh dẫn, gây bùng phát <strong>Short-Channel Effects (SCE)</strong>.",
          "<strong>DIBL (Drain-Induced Barrier Lowering – Hạ rào thế do cực Máng):</strong> Điện trường mạnh từ cực Drain vươn sang kéo tụt hàng rào thế năng ở cực Source → làm <strong>giảm điện áp ngưỡng V_T</strong> khi tăng V_DS, khiến dòng rò lúc tắt (I_off) tăng vọt.",
          "<strong>V_T Roll-off (Sụt giảm điện áp ngưỡng theo L):</strong> Do vùng nghèo của Source và Drain chiếm tỷ lệ lớn dọc kênh (hiện tượng chia sẻ điện tích – <em>Charge Sharing</em>), L càng ngắn thì V_T càng tụt giảm mạnh.",
          "<strong>Độ dốc dưới ngưỡng (Subthreshold Swing – SS):</strong> Số mV thay đổi ở V_GS cần thiết để dòng rò dưới ngưỡng tăng/giảm 10 lần (1 decade). Giới hạn nhiệt động ở 300 K là <strong>60 mV/dec</strong>. SS càng gần 60 mV/dec thì công tắc chuyển ON/OFF càng sắc nét và ít rò điện.",
          "<strong>Hạt tải nóng (Hot-Carrier Injection – HCI) & Bão hòa vận tốc (Velocity Saturation):</strong> Điện trường dọc quá lớn làm vận tốc hạt tải bão hòa (I_D tuyến tính theo V_GS - V_T thay vì bậc 2) và bắn electron năng lượng cao vào lớp oxit gây lão hóa linh kiện.",
          "<strong>Dòng rò xuyên hầm cực cổng (Gate Oxide Tunneling):</strong> Khi lớp SiO_2 mỏng dưới ~1.5 nm, electron xuyên hầm lượng tử trực tiếp qua lớp cách điện → khắc phục bằng <strong>High-κ Metal Gate (HKMG, như HfO_2)</strong> cho phép lớp điện môi dày hơn về vật lý nhưng vẫn giữ điện dung lớn (EOT nhỏ)."
        ],
        formula: "Subthreshold Swing:   SS = d(V_GS) / d(log_10 I_D) = (kT / q)·ln(10)·(1 + C_d / C_ox)\nGiới hạn lý thuyết tại T = 300 K:   SS_min ≈ 60 mV/decade   (khi C_d / C_ox → 0)\nDIBL = - ΔV_T / ΔV_DS   (đơn vị mV/V; FinFET có DIBL rất thấp)"
      },
      {
        heading: "2. Cấu trúc 3D FinFET (Tri-Gate) & Vật liệu (Floyd tr. 414 + CMOS chuẩn)",
        headingEn: "3D FinFET Architecture, Materials & Effective Width",
        bullets: [
          "<strong>Khái niệm FinFET (Floyd tr. 414):</strong> Thay thế kênh dẫn silicon phẳng truyền thống bằng một <strong>vây bán dẫn dựng đứng 3D (fin-like structure)</strong>. Trong giáo trình Floyd nhấn mạnh vật liệu triển vọng <strong>InGaAs (Indium Gallium Arsenide)</strong> có độ linh động electron siêu cao giúp chip nhỏ hơn và tốc độ đóng cắt nhanh hơn nhiều lần.",
          "<strong>Cấu trúc Tri-Gate (Cổng bao 3 mặt):</strong> Cực cổng (Gate) ôm bọc lấy vây bán dẫn trên <strong>3 mặt</strong> (mặt đỉnh và 2 thành bên trái/phải), khóa chặt điện trường từ cả 3 phía → dập tắt dòng rò ngầm dưới thân (<em>sub-fin leakage</em>), giảm mạnh DIBL và kéo SS xuống gần ngưỡng lý tưởng 60 mV/dec.",
          "<strong>Bề rộng kênh hiệu dụng (Effective Width – W_eff):</strong> Đối với Tri-Gate FinFET có chiều cao vây <strong>H_fin</strong> và độ dày vây <strong>T_fin</strong>, bề rộng kênh bằng chu vi tiếp xúc cổng trên 3 mặt. Do độ dày vây mỏng (<strong>T_fin ≤ L_g / 2</strong>) nên kênh bị suy giảm hoàn toàn (<em>Fully Depleted</em>).",
          "<strong>Lượng tử hóa bề rộng (Width Quantization):</strong> Không giống MOSFET phẳng chỉnh W tùy ý liên tục, thiết kế FinFET chỉ tăng dòng dẫn bằng cách ghép song song <strong>số nguyên N_fin vây giống nhau</strong> (W_total = N_fin · W_eff)."
        ],
        formula: "Tri-Gate FinFET:    W_eff = 2·H_fin + T_fin\nDouble-Gate FinFET: W_eff = 2·H_fin   (khi mặt đỉnh có lớp mũ cách điện dày)\nTổng độ rộng kênh:  W_total = N_fin · W_eff   (Width Quantization)\nĐiều kiện triệt SCE: T_fin ≲ (1/2 ÷ 2/3) · L_g"
      },
      {
        heading: "3. So sánh Bulk FinFET vs. SOI FinFET & Lộ trình Planar → FinFET → GAA",
        headingEn: "Bulk vs. SOI FinFET & Transistor Scaling Roadmap",
        table: {
          headers: ["Tiêu chí so sánh", "Planar MOSFET (Phẳng)", "FinFET (3D Tri-Gate)", "GAA / Nanosheet (Gate-All-Around)"],
          rows: [
            ["Số mặt cổng bao kênh", "1 mặt (chỉ mặt trên)", "3 mặt (trên + 2 bên vây)", "4 mặt (bao kín hoàn toàn 360°)"],
            ["Kiểm soát SCE & DIBL", "Kém dưới 22 nm", "Rất tốt (nút 22 nm → 3 nm)", "Tối ưu nhất (nút ≤ 3 nm / 2 nm)"],
            ["Độ dốc dưới ngưỡng SS", "Kém (~90–110 mV/dec)", "Gần lý tưởng (~65–70 mV/dec)", "Tiệm cận 60–65 mV/dec"],
            ["Chỉnh độ rộng kênh W", "Liên tục (tùy chọn W)", "Rời rạc theo số vây (Width Quantization)", "Linh hoạt hơn (chỉnh độ rộng tấm nanosheet)"],
            ["Điện dung ký sinh & tự nhiệt", "Thấp", "Tự nhiệt (Self-heating) & C ký sinh cao hơn", "Cần tối ưu tản nhiệt & quy trình phức tạp"]
          ]
        },
        bullets: [
          "<strong>SOI FinFET (Silicon-On-Insulator):</strong> Vây dựng trên lớp oxit chôn (<strong>BOX – Buried Oxide</strong>) → cách ly tuyệt đối khỏi đế nền, không có dòng rò đáy vây (sub-fin leakage), điện dung ký sinh thấp, nhưng <strong>giá wafer đắt và tản nhiệt kém hơn</strong> (hiệu ứng Self-Heating mạnh).",
          "<strong>Bulk FinFET:</strong> Chế tạo trực tiếp trên đế Silicon thông thường → <strong>chi phí thấp và tản nhiệt tốt hơn</strong>, được ứng dụng rộng rãi nhất (Intel, TSMC, Samsung), nhưng cần cấy ion chống xuyên thủng (<em>Punch-Through Stopper – PTS</em>) ở chân vây để chặn dòng rò đáy.",
          "<strong>Lợi thế giảm pha tạp kênh (Undoped / Lightly-Doped Channel):</strong> Nhờ kiểm soát tĩnh điện bằng hình học vây mỏng (T_fin nhỏ) thay vì pha tạp nặng kênh như MOSFET phẳng, FinFET giảm mạnh <strong>Random Dopant Fluctuation (RDF – dao động ngẫu nhiên nguyên tử tạp)</strong> và tăng độ linh động hạt tải."
        ],
        example: {
          title: "Ví dụ chuẩn tính W_eff của Tri-Gate FinFET",
          problem: "Một Tri-Gate FinFET có chiều cao vây H_fin = 32 nm, độ dày vây T_fin = 8 nm, thiết kế gồm N_fin = 4 vây song song. Tính bề rộng kênh hiệu dụng của 1 vây và tổng bề rộng kênh dẫn.",
          solution: "1) W_eff (1 vây) = 2·H_fin + T_fin = 2(32) + 8 = 72 nm\n2) W_total (4 vây) = N_fin · W_eff = 4 × 72 = 288 nm"
        }
      }
    ],
    glossary: [
      ["Short-Channel Effects (SCE)", "Các hiệu ứng kênh ngắn", "Loạt suy giảm khi L quá nhỏ: DIBL, V_T roll-off, rò dưới ngưỡng, velocity saturation."],
      ["DIBL (Drain-Induced Barrier Lowering)", "Hạ rào thế do cực Máng", "Tăng V_DS làm giảm V_T và tăng vọt dòng rò I_off ở transistor kênh ngắn."],
      ["Subthreshold Swing (SS)", "Độ dốc dưới ngưỡng (mV/dec)", "Giá trị càng NHỎ càng tốt; giới hạn nhiệt động ở 300 K là 60 mV/decade."],
      ["Tri-Gate / Multi-Gate FinFET", "FinFET cổng 3 mặt / đa cổng", "Cổng ôm 3 mặt vây 3D để tăng kiểm soát tĩnh điện lên kênh dẫn."],
      ["Width Quantization", "Lượng tử hóa bề rộng kênh", "W_total chỉ thay đổi theo bội số nguyên của số vây N_fin (N_fin · W_eff)."],
      ["High-κ Metal Gate (HKMG)", "Điện môi hằng số cao & Cổng kim loại", "Dùng HfO_2 thay SiO_2 để giảm dòng rò xuyên hầm cực cổng."],
      ["SOI vs. Bulk FinFET", "FinFET trên đế cách điện vs. đế khối", "SOI cách ly tốt (BOX) nhưng đắt & khó tản nhiệt; Bulk rẻ hơn & tản nhiệt tốt hơn."],
      ["Random Dopant Fluctuation (RDF)", "Biến thiên tạp chất ngẫu nhiên", "Giảm mạnh ở FinFET vì không cần pha tạp đậm kênh dẫn."],
      ["GAA (Gate-All-Around / Nanosheet)", "Cổng bao quanh hoàn toàn (4 mặt)", "Thế hệ kế nhiệm FinFET ở tiến trình ≤ 3 nm."]
    ],
    traps: [
      "<strong>Bẫy giá trị Subthreshold Swing (SS):</strong> Sinh viên hay tưởng SS càng lớn càng tốt — <strong>SAI!</strong> SS (mV/decade) càng <strong>nhỏ</strong> (tiệm cận 60 mV/dec ở 300 K) thì linh kiện chuyển mạch càng gắt và dòng rò I_off càng thấp.",
      "<strong>Bẫy công thức W_eff của Tri-Gate vs Double-Gate:</strong> Tri-Gate dẫn cả mặt đỉnh nên <strong>W_eff = 2·H_fin + T_fin</strong>; chỉ Double-Gate (có lớp mũ oxit dày ở đỉnh) mới là 2·H_fin.",
      "<strong>Bẫy vật liệu InGaAs trong Floyd tr. 414:</strong> Đề thi trích từ sách Floyd có thể hỏi vật liệu bán dẫn thay thế Silicon trong mục FinFET FYI → đáp án đúng là <strong>Indium Gallium Arsenide (InGaAs)</strong>.",
      "<strong>Bẫy SOI vs Bulk về tản nhiệt (Self-Heating):</strong> Lớp BOX (SiO_2) của SOI dẫn nhiệt kém hơn Silicon khối nên <strong>SOI FinFET dễ bị Self-Heating hơn Bulk FinFET</strong>.",
      "<strong>Bẫy Width Quantization:</strong> Trên FinFET không thể vẽ kích thước W lẻ bất kỳ như MOSFET phẳng mà phải dùng số nguyên vây N_fin."
    ]
  }
];
