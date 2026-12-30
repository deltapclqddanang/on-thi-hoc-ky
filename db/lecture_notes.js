/* ==========================================================================
   Database Systems Exam Studio — Tab "Note buổi giảng"
   Chắt lọc toàn bộ OneNote + ảnh bảng thầy giảng (9/10 – 13/11) + 12 Bài tập
   ========================================================================== */

window.DB_LECTURE_NOTES = {
  title: "Thầy Dặn Dò — Đề Cương Ôn Tập 3 Trang + Note Buổi Giảng & 12 Bài Tập",
  subtitle: "Tổng hợp đầy đủ 100% file Đề cương Ôn tập thầy mới gửi (Ch 1–4 + mọi mục thầy tô vàng + 8 từ vựng tiếng Anh + SQL Server BLOB, COALESCE, DATEADD, CAST, GETDATE, Transaction) kèm Note buổi giảng 9/10–13/11, 4 đính chính và 12 bài tập tự giải.",
  reviewChecklist: [
    [
      "Ch 1 · RDBMS vs NoSQL",
      "Ra thi · Đề cương",
      "Nêu tên Hệ quản trị CSDL quan hệ (SQL Server, MySQL, Oracle, PostgreSQL) và Hệ quản trị CSDL phi quan hệ / NoSQL (MongoDB, Redis, Cassandra, Neo4j)."
    ],
    [
      "Ch 2 · Mô hình & Ký hiệu ERD (⭐ Tô vàng)",
      "Ra rất nhiều",
      "Design process (ERM = conceptual, Relational = logical); tuple=record=row, relation=TABLE, domain, schema; KÝ HIỆU ERD (Weak entity, double rectangle/diamond, double/dashed oval, Crow's foot | O <), Ternary, EERM, 5 loại thuộc tính (Multivalued, Derived, Composite, Required, Stored), đệ quy, bản số, tích Đề-các."
    ],
    [
      "Ch 2 · Relational Algebra (⭐ Tô vàng: NHIỀU CÂU HỎI)",
      "Ra rất nhiều",
      "Ký hiệu (σ, π, ρ, ⋈, ×, ÷, ⟕, ⟖, ⟗), Rename (ρ), Natural Join (⋈). Thuộc nguyên văn: 'Relational algebra is a procedural query language' & 'predicate (selection condition)'."
    ],
    [
      "Ch 3 · Armstrong, FD, Keys & 8 Từ vựng tiếng Anh",
      "Ra rất nhiều",
      "Armstrong (Reflexivity, Augmentation, Transitivity...); A→B (1 A chỉ có 1 B); PK(1), FK(n) tham chiếu Candidate Key hoặc UNIQUE key. Học thuộc 8 từ đề EN: Eliminate (loại bỏ), reduces (giảm), duplication (trùng lặp), redundant data (dữ liệu thừa), term (thuật ngữ), Unary (nhất nguyên), identical (giống hệt nhau), precedence (thứ tự ưu tiên)."
    ],
    [
      "Ch 3 · Tìm tất cả Khóa, Bao đóng & Dạng chuẩn (⭐ Tô vàng)",
      "Ra rất nhiều",
      "Bắt buộc tìm TẤT CẢ khóa bằng (R−P)+ = R (1 khóa) hoặc ghép (T∩P). Kiểm tra AB→EF bằng AB+ chứa EF. Ví dụ thầy cho: R(ABCDE), khóa AB, BC, có A→D ⇒ vi phạm 2NF. Chuẩn 3: X là siêu khóa HOẶC A là prime attribute. BCNF: X là candidate key."
    ],
    [
      "Ch 4 · SQL DDL/DML/DCL, BLOB, Comment, View & Hàm SQL Server (⭐ Tô vàng)",
      "Ra rất nhiều",
      "Nhớ rõ cú pháp DDL (ALTER TABLE thêm/xóa cột, CHECK, UNIQUE, PK, FK) & DML (INSERT, UPDATE, DELETE). BLOB lưu nhị phân lớn — SQL Server KHÔNG dùng tên BLOB chuẩn (dùng VARBINARY(MAX)). Referencing Relation (FK/con) vs Referenced Relation (PK/cha). Comment SQL (-- và /* */). TRUNCATE vs DELETE; ROLLBACK = undo; 'by each' → GROUP BY; lý thuyết VIEW + WITH CHECK OPTION; hàm COALESCE, DATEADD, CAST, GETDATE(); CASCADE; Transaction (ACID)."
    ]
  ],
  vocabHighlight: [
    ["Eliminate", "Loại bỏ hoàn toàn", "VD: Normalization eliminates update anomalies / duplicate data"],
    ["Reduces", "Giảm thiểu", "VD: Reduces data redundancy"],
    ["Duplication", "Sự trùng lặp", "VD: Duplication of rows / data"],
    ["Redundant data", "Dữ liệu dư thừa", "Nguyên nhân sinh 3 Update Anomalies"],
    ["Term", "Thuật ngữ", "VD: Relational term for a row is 'tuple'"],
    ["Unary", "Nhất nguyên (1 ngôi)", "Phép toán 1 bảng (σ, π, ρ) hoặc quan hệ đệ quy 1 thực thể"],
    ["Identical", "Giống hệt nhau", "VD: Two tuples with identical values on attribute X"],
    ["Precedence", "Thứ tự / Quyền ưu tiên", "Unary operators (σ, π, ρ) có precedence cao hơn Binary (×, ⋈, ∪)"]
  ],
  examMap: [
    ["Relation Keys (Super, Candidate, Primary, Alternate, Foreign)", "Ra rất nhiều", "Buổi 9/10: Phải hiểu rõ bản chất và làm nhuần nhuyễn bài tập xác định các loại khóa của bảng."],
    ["9 Bước ER → Relational Mapping (đặc biệt Step 3, 5, 6, 7, 8, 9)", "Ra rất nhiều", "Buổi 9/10 & 16/10: Hay hỏi mô hình ER này chuyển sang quan hệ tạo thành bao nhiêu bảng, thuộc tính đa trị Ngoại ngữ/Tác giả xử lý thế nào."],
    ["Phụ thuộc hàm (FD), Kiểm tra bảng r(A,B,C,D) & Tìm tất cả Khóa", "Ra rất nhiều", "Buổi 23/10 & 30/10: Cuối kỳ luôn có câu kiểm tra FD trên bảng, dùng bao đóng X+ tìm tất cả Candidate Key."],
    ["Chuẩn hóa Dữ liệu (1NF, 2NF, 3NF, BCNF)", "Ra rất nhiều", "Buổi 30/10: Đề luôn có dạng a) Tìm tất cả khóa; b) Xác định dạng chuẩn & câu lý thuyết '3NF là đủ cho thiết kế doanh nghiệp'."],
    ["Mô hình ER/EER (Strong/Weak, Đa trị {}, Total/Partial, Disjoint/Overlapping)", "Ra nhiều", "Nền tảng thiết kế & đọc sơ đồ trước khi chuyển bảng RD."],
    ["Đại số Quan hệ (σ, π loại trùng, Join, Outer Join L/R/F, Phép chia r÷s)", "Ra nhiều", "Buổi 13/11: Hỏi kết quả trả về là bảng có bao nhiêu dòng, bao nhiêu cột; phép chia là phần khó."],
    ["SQL (SELECT, JOIN, GROUP BY/HAVING, Subquery ALL/ANY/EXISTS, View, TRUNCATE)", "Ra nhiều", "Chương 4 Session 1–3: Rất hay bẫy thứ tự thực thi, COUNT(*) vs COUNT(col), WITH CHECK OPTION, CASCADE/SET NULL."],
    ["Hệ tiên đề Armstrong (8 luật cơ bản & suy diễn)", "Có thi · Khó nhất", "Buổi 23/10: Phần khó nhất để chứng minh FD; bẫy không được tách vế trái."],
    ["Chương 1 (Database/DBMS, File-based System, 3 mức Data Abstraction)", "Ra ít · Nền tảng", "Học nhẹ nhàng các từ khóa Physical (how), Logical (what), View (security) & 7 lỗi file system."],
    ["Purpose of Normalization, Set Ops & Thực hành T-SQL (SP/Trigger/Backup)", "Ra ít · Tự đọc", "Buổi 23/10 & 13/11 thầy bảo tự đọc, nhưng vẫn nhớ điều kiện Union-compatible và ý nghĩa giảm dư thừa."]
  ],
  corrections: [
    [
      "Gộp bảng cho mọi quan hệ 1:1 ở Step 3",
      "CHỈ được gộp khi Mandatory 2 đầu (hoặc gộp Optional vào Mandatory). Khi Optional 2 đầu (0..1 — 0..1) → Slide 48–49 ghi rõ: CANNOT combine two entities into one (dùng FK)!",
      "Step 3: Both Mandatory -> Gộp/FK; 1 Mandatory 1 Optional -> PK bên Mandatory qua Optional; Both Optional -> CẤM GỘP!"
    ],
    [
      "Số cột kết quả của phép chia r ÷ s là bảng chia trừ bảng bị chia",
      "Là: Số cột bảng BỊ CHIA (R) trừ số cột bảng CHIA (S), với điều kiện S ⊆ R. Ví dụ R(sid, bid) ÷ S(bid) cho kết quả 1 cột (sid).",
      "r ÷ s = k ⇒ k × s ⊆ r, nên tập thuộc tính của k = R − S."
    ],
    [
      "Nếu tồn tại con của khóa xác định thuộc tính TRONG khóa thì vi phạm 2NF",
      "VI PHẠM 2NF là khi tập con thực sự của khóa ứng viên xác định thuộc tính KHÔNG KHÓA (Non-prime). Nếu con của khóa xác định một thuộc tính KHÓA (Prime) như D → A trong {BA, BD} thì VẪN ĐẠT 2NF & 3NF (chỉ vi phạm BCNF)!",
      "2NF cấm: Tập con khóa → KHÔNG KHÓA. Còn X → Prime vẫn qua 2NF và 3NF!"
    ],
    [
      "Chỉ lấy 1 khóa chính để kiểm tra dạng chuẩn 2NF / 3NF",
      "PHẢI tìm TẤT CẢ Candidate Key trước! Vì thuộc tính nằm trong BẤT KỲ Candidate Key nào đều là thuộc tính khóa (Prime attribute).",
      "Bước 1 tìm hết khóa ứng viên → đánh dấu Prime → bước 2 mới xét 2NF/3NF/BCNF!"
    ]
  ],
  theoryBlocks: [
    {
      badge: "Ra rất nhiều",
      heading: "1. Siêu khóa 'Ổ khóa + Dây thép' & Các loại Khóa (Buổi 9/10)",
      bullets: [
        "<strong>Hình dung từ thầy:</strong> Một cánh cửa chỉ cần <strong>1 ổ khóa</strong> là khóa được rồi → đó là <strong>Candidate Key</strong> (tối thiểu). Nếu bạn cột thêm sợi dây thép, ổ khóa phụ... vào nữa thì thành <strong>Superkey</strong> (thừa vẫn khóa được!). Công thức: <code>Superkey = Candidate Key + 0..n attributes</code>.",
        "<strong>Chuỗi quan hệ bao hàm:</strong> <code>Superkey ⊃ Candidate Key = Primary Key + Alternate Key</code>.",
        "<strong>Chọn Primary Key:</strong> Phải <code>NOT NULL</code>, <code>UNIQUE</code>, và giá trị <strong>ít thay đổi nhất</strong> (chọn <code>MaSV</code>, <code>CCCD</code>; tránh chọn <code>SoDT</code>, <code>DiaChi</code>).",
        "<strong>Composite Key:</strong> Khi không có cột đơn nào duy nhất, phải ghép nhiều cột tạo thành Candidate Key (VD: bảng điểm dùng <code>{MaSV, MaMonHoc}</code>)."
      ]
    },
    {
      badge: "Ra rất nhiều",
      heading: "2. Xử lý Thuộc tính Đa trị (Ngoại ngữ, Tác giả*) & Step 1–9 Mapping (9/10 & 16/10)",
      bullets: [
        "<strong>Lưu ý sống còn từ Note:</strong> Trong mô hình quan hệ (RD) <strong>TUYỆT ĐỐI KHÔNG có quan hệ N–N</strong> và <strong>KHÔNG chứa thuộc tính đa trị</strong>! Phải tách họ tên ở RD để sắp xếp.",
        "<strong>Bài bảng thầy chữa về Đa trị (<code>TACGIA*</code>, <code>Ngoại ngữ</code>, <code>Skill</code>):</strong>",
        "• <em>Cách 1 (chưa tốt):</em> Nhồi nhiều giá trị hoặc tách cột <code>TG1, TG2</code> / <code>NN1, NN2</code> → gây dư thừa, lộn xộn thứ tiếng, khó tìm kiếm.",
        "• <em>Cách 2 (tốt hơn):</em> Tách bảng đa trị <code>Phone(EmployeeID, PhoneNumber, type)</code>.",
        "• <em>Cách 3 (chuẩn nhất khi đối tượng có thông tin riêng như Tác giả / Ngoại ngữ / Kỹ năng):</em> Xem <strong>Ngoại ngữ / Tác giả / Skill là một Thực thể riêng</strong> (bảng <code>Skill</code>, <code>TacGia</code>, <code>NgoaiNgu</code>), rồi liên kết <strong>M:N</strong> qua bảng trung gian (<code>Possesses(EmployeeID, SkillCode)</code>) → sinh ra <strong>3 bảng</strong>!",
        "<strong>Step 8 (n-ary):</strong> Số bảng tạo ra = <strong><code>n + 1</code></strong> (n thực thể + 1 bảng liên kết chứa n khóa ngoại làm PK)."
      ]
    },
    {
      badge: "Ra rất nhiều",
      heading: "3. Công thức Kiểm tra FD trên bảng & Bổ đề Tìm Khóa (Buổi 23/10)",
      bullets: [
        "<strong>Kiểm tra <code>A → B</code> trên bảng dữ liệu:</strong> (1) Mọi giá trị A đều khác nhau ⇒ luôn thỏa; (2) Có ≥ 2 dòng có cùng giá trị A: nếu B tương ứng giống hệt nhau ⇒ thỏa, nếu B khác nhau ⇒ <strong>KHÔNG thỏa</strong>!",
        "<strong>Bổ đề tìm tất cả khóa:</strong> <code>(R − P) ⊆ K ⊆ (R − P) ∪ (T ∩ P)</code> (với T = thuộc tính xuất hiện ở vế trái, P = thuộc tính xuất hiện ở vế phải).",
        "• <strong>Bước 1:</strong> Tìm tập nguồn bắt buộc <code>L = R − P</code> (các thuộc tính KHÔNG bao giờ nằm ở vế phải).",
        "• <strong>Bước 2:</strong> Tính <code>L+</code>. Nếu <code>L+ = R</code> → <code>L</code> là khóa ứng viên DUY NHẤT! Nếu <code>L+ ≠ R</code> → ghép L lần lượt với các phần tử thuộc tập trung gian <code>M = T ∩ P</code> rồi tính bao đóng cho đến khi phủ hết R (giữ lại các tập tối thiểu)."
      ]
    },
    {
      badge: "Ra rất nhiều",
      heading: "4. Quy tắc '30 chữ' Chuẩn hóa 1NF–BCNF & Đọc kết quả Đại số QH (30/10 & 13/11)",
      bullets: [
        "<strong>Chuẩn 1 (1NF):</strong> Không có thuộc tính đa trị, khóa chính đã được định nghĩa.",
        "<strong>Chuẩn 2 (2NF):</strong> Đạt 1NF + Con của khóa (tập con thực sự) <strong>không</strong> xác định thuộc tính <strong>không khóa</strong> (nhớ xét trên <strong>TẤT CẢ</strong> khóa ứng viên!). Mẹo: PK chỉ có 1 cột ⇒ tự động đạt 2NF.",
        "<strong>Chuẩn 3 (3NF):</strong> Đạt 2NF + 2 thuộc tính <strong>không khóa</strong> không được xác định nhau (nguyên tắc 'bác sĩ phẫu thuật': đau chỗ nào cắt tách ngay bảng ở đó!). <strong>Ghi nhớ doanh nghiệp:</strong> <em>3NF là mức đủ dùng trong thực tế</em>.",
        "<strong>BCNF:</strong> Mọi FD không tầm thường <code>X → Y</code> thì X phải là siêu khóa/khóa ứng viên. Bảng chỉ có <strong>1 khóa ứng viên</strong> thì <code>3NF ⇔ BCNF</code>; có ≥ 2 khóa ứng viên mới có thể vi phạm BCNF.",
        "<strong>Đại số quan hệ (13/11):</strong> Kết quả luôn là 1 bảng (hỏi số dòng, số cột). Nhớ: <code>π</code> tự lọc dòng trùng; <code>Outer Join</code> chỉ có <code>Left, Right, Full</code> (không có Inner); phép chia <code>r ÷ s</code> có số cột bằng <code>|R| − |S|</code>."
      ]
    }
  ],
  exercises: [
    {
      tag: "Keys · Buổi 9/10",
      title: "Bài 1: Xác định Superkey, Candidate Key, Primary Key & Alternate Key",
      question: "Cho bảng Employee(EmpID, CCCD, Email, FullName, DeptID) với quy định mỗi nhân viên có mã EmpID, số CCCD và Email công ty là duy nhất (không trùng ai), còn FullName và DeptID có thể trùng nhau. Hãy liệt kê Candidate Keys, chọn Primary Key, chỉ ra Alternate Keys và cho biết {EmpID, DeptID} là khóa gì?",
      code: "",
      answer: "• Candidate Keys (siêu khóa tối thiểu): {EmpID}, {CCCD}, {Email} (vì mỗi thuộc tính đơn này đã đủ định danh duy nhất 1 nhân viên).\n• Primary Key (chọn 1): Chọn {EmpID} (ổn định nhất, không bao giờ đổi, ngắn gọn).\n• Alternate Keys (các khóa ứng viên còn lại): {CCCD}, {Email}.\n• {EmpID, DeptID}: Là một SUPERKEY (không phải Candidate Key vì bỏ DeptID đi thì {EmpID} vẫn định danh duy nhất -> bị thừa thuộc tính)."
    },
    {
      tag: "Mapping · Step 3 (1:1)",
      title: "Bài 2: Chuyển đổi 3 trường hợp quan hệ 1:1 từ ERD sang Relational Schema",
      question: "Cho 2 thực thể A(a1, a2) và B(b1, b2) có quan hệ 1:1. Hãy viết lược đồ quan hệ chuẩn cho cả 3 trường hợp: (1) Cả A và B đều Mandatory; (2) A Optional, B Mandatory; (3) Cả A và B đều Optional.",
      code: "",
      answer: "1) Cả hai đầu đều Mandatory: Gộp thành 1 bảng A(a1, a2, b1, b2) (hoặc B tùy thực thể chính), hoặc tách 2 bảng dùng FK nếu khác ngữ cảnh/hiệu năng.\n2) A Optional (0..1), B Mandatory (1..1): Lấy khóa chính của bên Mandatory (b1 của B) bỏ sang làm Khóa ngoại ở bên Optional (A) -> B(b1, b2) và A(a1, a2, b1*). KHÔNG gộp ngược B vào A để tránh sinh dòng NULL.\n3) Cả hai đầu đều Optional: KHÔNG ĐƯỢC GỘP BẢNG! Bắt buộc giữ 2 bảng và đặt FK ở 1 trong 2 bảng -> A(a1, a2, b1*) và B(b1, b2) (hoặc ngược lại)."
    },
    {
      tag: "Mapping · Đa trị & Đệ quy",
      title: "Bài 3: Đếm số bảng sinh ra khi Mapping ERD tổng hợp (Câu hay hỏi cuối giờ)",
      question: "Một mô hình ERD gồm: thực thể SACH(MaSach, TenSach) có thuộc tính đa trị TacGia*; thực thể NHANVIEN(MaNV, TenNV) có quan hệ đệ quy 1:N 'quản lý' và quan hệ đệ quy M:N 'hỗ trợ' với chính NHANVIEN; và quan hệ 3 ngôi giữa NHA_CC(MaNCC), KHO(MaKho), SANPHAM(MaSP) qua CUNG_UNG(SoLuong). Hỏi khi chuyển sang mô hình quan hệ tạo ra tổng cộng bao nhiêu bảng (theo cách tách bảng chuẩn)?",
      code: "",
      answer: "• SACH + TacGia* (đa trị -> Step 7): tạo SACH và TacGia_Sach (hoặc TacGia + VietSach nếu tách thực thể độc lập = 3 bảng; theo Step 7 thuần = 2 bảng SACH & SACH_TACGIA).\n• NHANVIEN + đệ quy 1:N (Step 6): vẫn 1 bảng NHANVIEN (thêm cột MaNV_QuanLy*).\n• Đệ quy M:N 'hỗ trợ' trên NHANVIEN (Step 6): thêm 1 bảng HO_TRO(MaNV1, MaNV2).\n• Quan hệ 3 ngôi (n = 3 -> Step 8): 3 bảng thực thể (NHA_CC, KHO, SANPHAM) + 1 bảng liên kết CUNG_UNG = 4 bảng.\n=> Tổng cộng: 2 + 1 + 1 + 4 = 8 bảng (hoặc 9 bảng nếu tách TacGia làm thực thể độc lập rồi liên kết M:N với SACH)."
    },
    {
      tag: "Mapping · Step 9 EER",
      title: "Bài 4: Mapping Supertype / Subtype (Employee - Hourly/Salaried/Consultant)",
      question: "Thực thể cha EMPLOYEE(EmpNo, Name, DateHired, EmpType) chuyên biệt thành 3 thực thể con: HOURLY_EMP(HourlyRate), SALARIED_EMP(AnnualSalary, StockOption) và CONSULTANT(ContractNo, BillingRate). Hãy viết lược đồ các bảng sau khi mapping theo Step 9.",
      code: "",
      answer: "• EMPLOYEE(EmpNo, Name, DateHired, EmpType) — PK: EmpNo\n• HOURLY_EMP(HEmpNo*, HourlyRate) — PK & FK: HEmpNo tham chiếu EMPLOYEE(EmpNo)\n• SALARIED_EMP(SEmpNo*, AnnualSalary, StockOption) — PK & FK: SEmpNo tham chiếu EMPLOYEE(EmpNo)\n• CONSULTANT(CEmpNo*, ContractNo, BillingRate) — PK & FK: CEmpNo tham chiếu EMPLOYEE(EmpNo)\n(Tạo mối quan hệ 1:1 giữa bảng cha và từng bảng con)."
    },
    {
      tag: "Đại số QH · Buổi 13/11",
      title: "Bài 5: Xác định số cột & số dòng của phép Chiếu, Tích Đề-các và Phép Chia",
      question: "Cho bảng R(A, B, C, D) có 6 dòng (trong đó có 4 giá trị D phân biệt) và bảng S(C, D) có 3 dòng (với cột C, D trùng tên và domain với C, D của R). Cho biết:\n1) π_D(R) có tối đa bao nhiêu cột và bao nhiêu dòng?\n2) R × S có bao nhiêu cột và bao nhiêu dòng?\n3) R ÷ S có bao nhiêu cột?",
      code: "",
      answer: "1) π_D(R): Có 1 cột (D) và 4 dòng (vì phép chiếu Projection tự động loại bỏ các dòng trùng lặp!).\n2) R × S (Cartesian product): Có 4 + 2 = 6 cột (tên cột trùng viết thành R.C, S.C...) và 6 × 3 = 18 dòng.\n3) R ÷ S (Division): Số cột = |R| − |S| = 4 − 2 = 2 cột (là tập thuộc tính {A, B})."
    },
    {
      tag: "FD trên bảng · Buổi 23/10",
      title: "Bài 6: Kiểm tra các Phụ thuộc hàm thỏa mãn trên bảng dữ liệu r(A, B, C, D)",
      question: "Cho bảng r(A, B, C, D) gồm 4 dòng dưới đây. Xét các phụ thuộc hàm: (1) A → B; (2) B → D; (3) AB → C; (4) D → A. Những FD nào THỎA trên r?",
      code: `A  | B  | C  | D
---+----+----+---
a1 | b1 | c1 | d1
a1 | b2 | c1 | d2
a2 | b1 | c2 | d1
a3 | b2 | c3 | d2`,
      answer: "• (1) A → B: KHÔNG thỏa (dòng 1 và dòng 2 cùng A = a1 nhưng B khác nhau: b1 ≠ b2).\n• (2) B → D: THỎA (mỗi khi B = b1 thì D đều là d1 ở dòng 1 & 3; mỗi khi B = b2 thì D đều là d2 ở dòng 2 & 4).\n• (3) AB → C: THỎA (4 cặp (A, B) ở 4 dòng đều đôi một khác nhau hoàn toàn).\n• (4) D → A: KHÔNG thỏa (dòng 1 & 3 cùng D = d1 nhưng A khác nhau: a1 ≠ a2)."
    },
    {
      tag: "Bao đóng & Tìm khóa · Buổi 23/10",
      title: "Bài 7: Tìm tất cả Candidate Key theo Bổ đề (L, M, R)",
      question: "Cho lược đồ R(A, B, C, D, E) và tập phụ thuộc hàm F = {AB → C, C → D, D → B, D → E}. Hãy phân hoạch L, M, R và tìm tất cả Candidate Key của R.",
      code: "",
      answer: "• Vế trái xuất hiện: {A, B, C, D}; Vế phải xuất hiện: {B, C, D, E}.\n• L = R − P = {A} (không nằm ở vế phải -> BẮT BUỘC có trong mọi khóa).\n• R_only = {E} (chỉ ở vế phải -> KHÔNG nằm trong khóa nào).\n• M = T ∩ P = {B, C, D}.\n• Tính L+ = A+ = {A} ≠ R -> ghép L với từng phần tử của M:\n  - (AB)+ = {A, B, C, D, E} = R -> AB là Candidate Key.\n  - (AC)+ = {A, C, D, B, E} = R -> AC là Candidate Key.\n  - (AD)+ = {A, D, B, E, C} = R -> AD là Candidate Key.\n• Kết luận: R có 3 khóa ứng viên là AB, AC, AD."
    },
    {
      tag: "Chuẩn hóa · Đề thầy 30/10",
      title: "Bài 8: Bài thầy giải trên bảng R(A, B, C, D), F = {AB → CD, D → A}",
      question: "Cho lược đồ quan hệ R(A, B, C, D) thỏa mãn F = {AB → CD, D → A}. Hãy:\na) Tìm tất cả các khóa ứng viên của R.\nb) Xác định dạng chuẩn cao nhất (1NF, 2NF, 3NF, BCNF) của R?",
      code: "",
      answer: "a) Tìm tất cả khóa ứng viên:\n• Phân hoạch: L = {B}, M = {A, D}, R_only = {C}.\n• B+ = {B}. Thử ghép: (BA)+ = {B, A, C, D} = R; (BD)+ = {B, D, A, C} = R.\n=> Có 2 khóa ứng viên: BA và BD.\n=> Tập thuộc tính khóa (Prime) = {A, B, D}; Thuộc tính không khóa (Non-prime) = {C}.\n\nb) Xác định dạng chuẩn:\n• 1NF: Đạt (các thuộc tính đơn trị).\n• 2NF: Non-prime duy nhất là C. Không tồn tại B → C, A → C hay D → C trong F+ (còn D → A có A là Prime!) => KHÔNG có phụ thuộc bộ phận => Đạt 2NF.\n• 3NF: Không có thuộc tính không khóa nào xác định nhau (chỉ có duy nhất C là non-prime) => Đạt 3NF.\n• BCNF: Xét D → A: D không phải siêu khóa (D+ = {D, A} ≠ R) => Vi phạm BCNF!\n=> Kết luận: R đạt chuẩn cao nhất là 3NF (chưa đạt BCNF)."
    },
    {
      tag: "Chuẩn hóa · Slide BCNF",
      title: "Bài 9: Chuẩn hóa lược đồ Student lên BCNF",
      question: "Cho bảng Student(Stu_ID, Staff_ID, Class_Code, Enroll_Grade) với F = {{Stu_ID, Staff_ID} → {Class_Code, Enroll_Grade}, Class_Code → Staff_ID}. Hãy tìm khóa ứng viên, chỉ ra dạng chuẩn hiện tại và tách về BCNF.",
      code: "",
      answer: "• Phân hoạch: L = {Stu_ID}, M = {Staff_ID, Class_Code}, R_only = {Enroll_Grade}.\n• (Stu_ID, Staff_ID)+ = đủ 4 cột; (Stu_ID, Class_Code)+ = đủ 4 cột.\n=> Có 2 khóa ứng viên: {Stu_ID, Staff_ID} và {Stu_ID, Class_Code}.\n• Prime = {Stu_ID, Staff_ID, Class_Code}; Non-prime = {Enroll_Grade}.\n• Dạng chuẩn hiện tại: Đạt 3NF (vì Class_Code → Staff_ID có vế phải Staff_ID là Prime), nhưng VI PHẠM BCNF (Class_Code không phải siêu khóa).\n• Tách về BCNF: Class(Class_Code, Staff_ID) và Student(Stu_ID, Class_Code, Enroll_Grade)."
    },
    {
      tag: "Armstrong · Khó nhất",
      title: "Bài 10: Chứng minh phụ thuộc hàm bằng Hệ tiên đề Armstrong",
      question: "Cho F = {A → B, C → D}. Sử dụng các tiên đề và luật suy diễn Armstrong, chứng minh rằng AC → BD.",
      code: "",
      answer: "1. Có A → B ⇒ AC → BC (Luật Tăng cường - Augmentation với C).\n2. Có C → D ⇒ BC → BD (Luật Tăng cường - Augmentation với B).\n3. Từ AC → BC và BC → BD ⇒ AC → BD (Luật Bắc cầu - Transitivity).\n(Hoặc gộp bằng luật Extension: A → B và C → D ⇒ AC → BD — đúng nguyên văn Slide 23!)."
    },
    {
      tag: "SQL · GROUP BY / HAVING",
      title: "Bài 11: Truy vấn đếm, lọc nhóm và bẫy COUNT(*) vs WHERE/HAVING",
      question: "Cho bảng SINHVIEN(MaSV, HoTen, MaLop, DiemTB) gồm 10 dòng trong lớp 'L01' nhưng có 2 sinh viên chưa có điểm (DiemTB IS NULL). Viết câu truy vấn tìm các lớp có từ 5 sinh viên trở lên và tính điểm trung bình của từng lớp; đồng thời cho biết kết quả COUNT(*) so với COUNT(DiemTB) của lớp 'L01'.",
      code: "",
      answer: "• Câu SQL chuẩn:\nSELECT MaLop, COUNT(*) AS SoSV, AVG(DiemTB) AS DiemTB_Lop\nFROM SINHVIEN\nGROUP BY MaLop\nHAVING COUNT(*) >= 5;\n\n• Giải thích bẫy:\n- Phải dùng HAVING COUNT(*) >= 5 (KHÔNG được viết trong WHERE vì WHERE lọc dòng trước khi gom nhóm!).\n- Tại lớp 'L01': COUNT(*) trả về 10 (đếm cả dòng có DiemTB là NULL), còn COUNT(DiemTB) chỉ trả về 8 (bỏ qua giá trị NULL)."
    },
    {
      tag: "SQL · View & Subquery",
      title: "Bài 12: Hành vi WITH CHECK OPTION & Toán tử ALL / ANY / EXISTS",
      question: "Cho View: CREATE VIEW HighPrice AS SELECT P_Code, P_Price FROM Product WHERE P_Price >= 50 WITH CHECK OPTION. Nếu chạy lệnh UPDATE HighPrice SET P_Price = 20.5 WHERE P_Code = '11QER/31' thì chuyện gì xảy ra? So sánh ngắn gọn > ALL và > ANY.",
      code: "",
      answer: "• Khi chạy UPDATE ... SET P_Price = 20.5: Hệ thống TỪ CHỐI VÀ BÁO LỖI vì giá trị 20.5 làm dòng đó vi phạm điều kiện P_Price >= 50 của View (rơi ra khỏi View) trong khi đã gắn WITH CHECK OPTION (Slide 42 Session 2).\n• So sánh > ALL vs > ANY:\n  - x > ALL (subquery): x phải lớn hơn giá trị LỚN NHẤT trả về từ subquery (mọi phần tử).\n  - x > ANY (subquery): x chỉ cần lớn hơn giá trị NHỎ NHẤT trả về từ subquery (ít nhất 1 phần tử)."
    }
  ]
};
