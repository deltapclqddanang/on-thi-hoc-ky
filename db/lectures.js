/* ==========================================================================
   Database Systems Exam Studio — 7 Chuyên đề Bài giảng (Ch 1–4) + Glossary EN-VI
   Bám sát 10 slide PDF trên NotebookLM (VKU) & Note buổi giảng 9/10 – 13/11
   ========================================================================== */

window.DB_LECTURES = [
  {
    id: 1,
    badge: "C1",
    short: "Tổng quan CSDL & DBMS",
    examTag: "Ra ít · Nền tảng",
    title: "Chuyên đề 1: Giới thiệu Database, DBMS, File System & 3 Mức trừu tượng",
    source: "Chapter1_Introduction.pdf (24 slides)",
    teacherFocus: "Phần này thuộc chương mở đầu nên tỷ trọng câu hỏi ít hơn (khoảng 2–3 câu lý thuyết). Chỉ cần nắm chắc: 7 nhược điểm của File-based system, 4 nhóm Data Model và 3 mức Data Abstraction (Physical = how, Logical = what, View = highest/security).",
    sections: [
      {
        heading: "1. Database, DBMS, RDBMS & Môi trường Client–Server (Slide 3–12, 22–24)",
        low: "Ra ít · Nền tảng",
        bullets: [
          "<strong>Database (Cơ sở dữ liệu):</strong> Tập hợp dữ liệu có tổ chức (<em>organized collection of data</em>), chứa thông tin liên quan đến một doanh nghiệp/tổ chức để dễ dàng truy cập, quản lý và cập nhật.",
          "<strong>DBMS (Database Management System):</strong> Phần mềm chuyên biệt tương tác giữa người dùng (<em>User</em>), ứng dụng (<em>Application</em>) và CSDL để thu thập, phân tích dữ liệu (VD: SQL Server, Oracle, MySQL, PostgreSQL, MongoDB, MariaDB).",
          "<strong>5 Mục tiêu của DBMS:</strong> Lưu trữ dữ liệu chuẩn xác (<em>store properly</em>), hỗ trợ truy cập đồng thời (<em>simultaneous access</em>), phân quyền truy cập (<em>delimit access</em>), chống mất dữ liệu (<em>prevent data loss</em>), và cung cấp cách lưu trữ–truy xuất tiện lợi, hiệu quả.",
          "<strong>RDBMS (Relational DBMS — Hệ quản trị CSDL quan hệ):</strong> Quản trị CSDL dạng bảng — VD: <strong>SQL Server, Oracle, MySQL, PostgreSQL, SQLite, MariaDB, IBM DB2</strong>.",
          "<strong>NoSQL / Non-relational DBMS (Hệ quản trị CSDL phi quan hệ — Thầy dặn Ch 1):</strong> Lưu trữ linh hoạt không theo bảng cố định — VD: <strong>MongoDB</strong> (Document), <strong>Redis</strong> (Key-Value), <strong>Cassandra</strong> (Column-family), <strong>Neo4j</strong> (Graph)."
        ]
      },
      {
        heading: "2. 7 Nhược điểm của File-based System mà DBMS giải quyết (Slide 13–15)",
        bullets: [
          "Trước khi có DBMS, ứng dụng lưu trực tiếp trên hệ thống tập tin (<em>File Systems</em>) gây ra 7 vấn đề lớn rất hay hỏi trắc nghiệm lý thuyết:"
        ],
        table: {
          headers: ["Nhược điểm (English Term)", "Bản chất & Hậu quả"],
          rows: [
            ["Data redundancy & inconsistency", "Trùng lặp dữ liệu ở nhiều file khác định dạng; sửa 1 nơi không sửa nơi khác gây mất nhất quán"],
            ["Difficulty in accessing data", "Mỗi yêu cầu tra cứu mới phải viết lại một chương trình ứng dụng mới"],
            ["Data isolation", "Dữ liệu nằm rải rác ở nhiều file và nhiều định dạng khác nhau, khó gom lại"],
            ["Integrity problems", "Ràng buộc toàn vẹn (VD: balance > 0) bị 'chôn' (buried) cứng trong code, khó thêm/sửa"],
            ["Atomicity of updates", "Sự cố giữa chừng (VD: chuyển tiền trừ xong chưa cộng) để lại trạng thái lỗi nửa vời"],
            ["Concurrent access anomalies", "Nhiều người cùng đọc số dư 100 và rút 50 đồng thời làm sai lệch số dư cuối"],
            ["Security problems", "Khó cấp quyền xem chỉ một phần dữ liệu cho từng người dùng"]
          ]
        }
      },
      {
        heading: "3. Mô hình dữ liệu (Data Models) & 3 Mức trừu tượng (Data Abstraction) (Slide 16–21)",
        bullets: [
          "<strong>4 nhóm Data Model chính trên slide:</strong> (1) <strong>Relational model</strong> (mô hình quan hệ — dùng bảng, phổ biến nhất); (2) <strong>Entity-Relationship (ER) model</strong> (chủ yếu để thiết kế CSDL); (3) <strong>Object-based data models</strong> (Object-oriented / Object-relational); (4) <strong>Semi-structured data model</strong> (XML). Các mô hình cũ hơn: <em>Network</em> và <em>Hierarchical</em>.",
          "<strong>3 Mức trừu tượng dữ liệu (Data Abstraction):</strong> Giúp đơn giản hóa tương tác người dùng với hệ thống."
        ],
        table: {
          headers: ["Mức trừu tượng", "Từ khóa nhận diện trong đề EN", "Vai trò & Ví dụ"],
          rows: [
            ["Physical level", "Lowest level · HOW data are actually stored", "Mô tả cách dữ liệu thực sự được lưu vật lý (file, block, cấu trúc byte)"],
            ["Logical level", "WHAT data are stored & relationships", "Mô tả bảng/kiểu bản ghi nào được lưu và quan hệ giữa chúng (VD: record instructor 4 trường)"],
            ["View level", "Highest level · Part of DB · Security", "Chỉ hiện một phần CSDL cho nhóm user; có thể có nhiều view và ẩn cột nhạy cảm (salary)"]
          ]
        }
      }
    ],
    traps: [
      "Đừng nhầm <strong>Physical</strong> (<em>HOW</em> data are stored) với <strong>Logical</strong> (<em>WHAT</em> data are stored).",
      "<strong>View level</strong> là mức cao nhất (<em>highest level</em>) và giúp ẩn dữ liệu nhạy cảm vì bảo mật, trong khi <strong>Physical level</strong> là mức thấp nhất (<em>lowest level</em>).",
      "Slide Chương 1 chỉ nhắc <em>Hierarchical</em> và <em>Network</em> là các mô hình cũ (older models), còn mô hình ER dùng chủ yếu cho giai đoạn thiết kế (<em>mainly for database design</em>)."
    ]
  },
  {
    id: 2,
    badge: "C2",
    short: "Mô hình ER & EER",
    examTag: "Ra nhiều · ER/EER",
    title: "Chuyên đề 2: Mô hình Thực thể – Quan hệ (ER) & Mở rộng (EER)",
    source: "Chapter2_session1.pdf",
    teacherFocus: "Cần nắm thật chắc Strong vs Weak Entity (khóa bộ phận, đường nét đôi), 5 loại thuộc tính (đặc biệt Composite vs Simple và Multivalued {} hoặc *), Bậc quan hệ & Optionality (Mandatory vs Optional), và các ràng buộc Disjoint (d) / Overlapping (o), Total / Partial trong EER để làm tiền đề cho Mapping ở Chuyên đề 3.",
    sections: [
      {
        heading: "1. Quy trình thiết kế CSDL & Các loại Thực thể (Slide 2–10, 16)",
        bullets: [
          "<strong>3 Giai đoạn thiết kế:</strong> (1) Thu thập & phân tích yêu cầu → <em>User requirements specification</em>; (2) <strong>Thiết kế mức cao (Conceptual design)</strong> bằng mô hình ERM (độc lập DBMS); (3) <strong>Thiết kế mức thấp (Low-level)</strong> gồm <em>Logical design</em> (chuyển sang Relational + Normalization) và <em>Physical design</em>.",
          "<strong>3 ký hiệu vẽ ERD:</strong> <em>Chen</em> (thiết kế khái niệm), <em>Crow's Foot</em> (hướng cài đặt — hay gặp khi xét 0/1/N), và <em>UML</em>.",
          "<strong>Strong Entity (Thực thể mạnh):</strong> Tồn tại độc lập, có thuộc tính định danh riêng (<em>Identifier</em> gạch chân đơn).",
          "<strong>Weak Entity (Thực thể yếu):</strong> Sự tồn tại phụ thuộc vào thực thể chủ (<em>Identifying owner</em>). Không có định danh đầy đủ riêng mà chỉ có <strong>Định danh bộ phận (Partial identifier)</strong> gạch chân kép, nối qua <strong>Identifying relationship</strong> (nét đôi). Ví dụ: <code>EMPLOYEE</code> —<code>&lt;has&gt;</code>— <code>DEPENDENT(Dependent Name)</code>."
        ]
      },
      {
        heading: "2. 5 Phân loại Thuộc tính & Bẫy Note giảng (Slide 11–23)",
        hot: "Chú ý Đa trị * & Tách họ tên",
        bullets: [
          "<strong>1. Identifier / Candidate Identifier:</strong> Định danh duy nhất từng cá thể (VD: <code>Student ID</code>).",
          "<strong>2. Required vs Optional Attribute:</strong> Bắt buộc có giá trị vs có thể bỏ trống (NULL).",
          "<strong>3. Simple vs Composite Attribute:</strong> Đơn trị không tách được nữa vs thuộc tính phức hợp (VD: <code>Name</code> gồm <code>FirstName, MiddleName, LastName</code>; <code>Address</code> gồm Street, City, State). <em>Note buổi 16/10:</em> Trong ERD giữ <code>FullName</code> được nhưng sang mô hình quan hệ (RD) nên tách ra để sắp xếp theo tên.",
          "<strong>4. Single-valued vs Multivalued Attribute:</strong> Chỉ có 1 giá trị vs nhiều giá trị cho cùng 1 thực thể (ký hiệu dấu <code>{ }</code> hoặc hoa thị <code>*</code>). Ví dụ rất hay thi giữa kỳ/cuối kỳ: <code>Phone</code>, <code>Ngoại ngữ</code>, <code>Bằng cấp</code>, <code>Skill</code>, <code>Tác giả</code>.",
          "<strong>5. Stored vs Derived Attribute:</strong> Lưu trữ trực tiếp vs suy diễn tính từ thuộc tính khác (ký hiệu đường nét đứt, VD: <code>Age</code> / <code>Years Employed</code> tính từ <code>DOB</code> / <code>Date Hired</code>)."
        ]
      },
      {
        heading: "3. Bậc quan hệ, Cardinality & Optionality (Slide 24–33)",
        bullets: [
          "<strong>Degree of Relationship (Bậc quan hệ):</strong> Số tập thực thể tham gia: <strong>Unary / Recursive</strong> (1 thực thể, VD: Employee–Employee), <strong>Binary</strong> (2 thực thể — phổ biến nhất), <strong>Ternary / n-ary</strong> (3 thực thể trở lên, VD: Vendor–Warehouse–Part).",
          "<strong>Cardinality Constraints (Bản số):</strong> <code>1:1</code>, <code>1:N</code> (1:M), <code>M:N</code> (M:M).",
          "<strong>Participation / Optionality (Tính tùy chọn):</strong> <strong>Mandatory</strong> (bắt buộc — min cardinality = 1, gạch đứng <code>|</code> hoặc nét đôi) vs <strong>Optional</strong> (tùy chọn — min cardinality = 0, vòng tròn <code>O</code> hoặc nét đơn)."
        ]
      },
      {
        heading: "4. Enhanced ER (EER): Supertype / Subtype & Các ràng buộc",
        hot: "Total/Partial & Disjoint/Overlapping",
        bullets: [
          "<strong>Supertype & Subtype:</strong> Lớp cha chứa thuộc tính/quan hệ dùng chung (tất cả subtype kế thừa); mỗi subtype chứa thuộc tính/quan hệ riêng (VD: <code>EMPLOYEE</code> → <code>HOURLY_EMPLOYEE</code>, <code>SALARIED_EMPLOYEE</code>, <code>CONSULTANT</code>).",
          "<strong>Completeness Constraint (Ràng buộc đầy đủ):</strong> <strong>Total specialization</strong> (nét đôi — mọi thực thể cha BẮT BUỘC thuộc ít nhất 1 lớp con, VD: <code>PATIENT</code> phải là Outpatient hoặc Resident) vs <strong>Partial specialization</strong> (nét đơn — thực thể cha CÓ THỂ không thuộc lớp con nào, VD: Vehicle có thể không phải Car hay Truck).",
          "<strong>Disjointness Constraint:</strong> <strong>Disjoint (<code>d</code>)</strong> — mỗi thực thể cha thuộc tối đa <strong>1</strong> lớp con; <strong>Overlapping (<code>o</code>)</strong> — mỗi thực thể cha có thể thuộc <strong>nhiều</strong> lớp con cùng lúc (VD: <code>PERSON</code> vừa là Employee vừa là Student vừa là Alumnus).",
          "<strong>Subtype Discriminator:</strong> Thuộc tính nằm ở lớp cha giúp xác định thực thể thuộc lớp con nào (VD: <code>Employee_Type</code> cho rule Disjoint; <code>Part Type (Manufactured?, Purchased?)</code> cho rule Overlapping).",
          "<strong>Entity Cluster:</strong> Nhóm các thực thể và quan hệ liên quan thành 1 khối trừu tượng để sơ đồ EER lớn dễ đọc hơn."
        ]
      }
    ],
    traps: [
      "<strong>Weak Entity</strong> dùng <strong>partial identifier</strong> (gạch chân kép) và phụ thuộc hoàn toàn thực thể chủ để định danh — khi xóa thực thể chủ thì thực thể yếu không tồn tại độc lập.",
      "Đừng nhầm chữ <strong><code>d</code> (Disjoint — rời rạc, tối đa 1 con)</strong> và chữ <strong><code>o</code> (Overlapping — chồng lấn, có thể nhiều con)</strong>.",
      "<strong>Multivalued</strong> (nhiều giá trị trên 1 dòng: SĐT, Ngoại ngữ, Tác giả) là nguyên nhân vi phạm 1NF và luôn tách thành bảng riêng ở Step 7."
    ]
  },
  {
    id: 3,
    badge: "C3",
    short: "Khóa & Mapping 9 Bước",
    examTag: "Ra rất nhiều · Trọng tâm",
    title: "Chuyên đề 3: Mô hình Quan hệ, Các loại Khóa & 9 Bước ER → Relational Mapping",
    source: "Chapter2_session2.pdf (66 slides) + Note 9/10 & 16/10",
    teacherFocus: "CHƯƠNG ĐINH CỦA ĐỀ THI! Thầy nhấn mạnh rất kỹ: 1) Phân biệt Superkey / Candidate Key / Primary Key / Alternate Key / Foreign Key; 2) Entity Integrity & Referential Integrity; 3) Cả 9 bước ER-to-Relational Mapping (nhất là 3 TH của 1:1 ở Step 3, Đệ quy Step 6, Đa trị Step 7, Đếm số bảng sinh ra ở n-ary Step 8 & Supertype Step 9).",
    sections: [
      {
        heading: "1. Khái niệm Mô hình Quan hệ, Degree & Cardinality (Slide 3–12, 25)",
        bullets: [
          "<strong>Bảng đối chiếu thuật ngữ:</strong> <strong>Relation</strong> = Table; <strong>Attribute</strong> = Column; <strong>Tuple</strong> = Row = Record.",
          "<strong>Domain (Miền giá trị):</strong> Tập giá trị hợp lệ của mỗi thuộc tính. Giá trị mỗi ô phải mang tính <strong>nguyên tử (atomic)</strong>.",
          "<strong>NULL:</strong> Giá trị đặc biệt biểu thị dữ liệu <em>chưa biết (unknown)</em> hoặc <em>không tồn tại / không áp dụng (does not exist)</em>.",
          "<strong>Degree vs Cardinality (bẫy hay đảo ngược!):</strong> Trong bảng quan hệ, <strong>Degree = số cột (thuộc tính)</strong>, còn <strong>Cardinality = số dòng (tuple)</strong> hiện có trong bảng!",
          "<strong>Relation Schema vs Instance:</strong> Schema là cấu trúc tĩnh <code>Branch(<u>branchNo</u>, street, city, postcode)</code>; Instance là tập hợp các dòng dữ liệu tại một thời điểm (thay đổi khi Insert/Update/Delete).",
          "<strong>Tính chất của Relation:</strong> Tên quan hệ duy nhất; tên cột phân biệt; thứ tự cột và thứ tự dòng <strong>không quan trọng (insignificant)</strong>; không có 2 tuple trùng nhau hoàn toàn."
        ]
      },
      {
        heading: "2. Các loại Khóa (Relation Keys) & 2 Toàn vẹn (Integrity) (Slide 13–26)",
        hot: "Ra rất nhiều trắc nghiệm",
        bullets: [
          "Công thức vàng từ Note: <strong>Superkey ⊃ Candidate Key = Primary Key + Alternate Key</strong>.",
          "<strong>Entity Integrity (Toàn vẹn thực thể):</strong> Giá trị Primary Key phải duy nhất và <strong>KHÔNG một thuộc tính thành phần nào của PK được phép NULL</strong>.",
          "<strong>Referential Integrity (Toàn vẹn tham chiếu):</strong> Mọi giá trị Foreign Key ở bảng con nếu khác NULL thì bắt buộc phải <strong>tồn tại trong PK của bảng cha</strong>; cho phép FK = NULL nếu quan hệ là tùy chọn (VD: nhân viên mới chưa gán <code>branchNo</code>)."
        ],
        table: {
          headers: ["Loại khóa", "Định nghĩa chuẩn Slide", "Ví dụ & Lưu ý bẫy"],
          rows: [
            ["Superkey", "1 hoặc tập thuộc tính xác định duy nhất 1 tuple (có thể chứa thuộc tính thừa)", "VD: {MaSV}, {MaSV, HoTen}, {CCCD, Email, NamSinh}"],
            ["Candidate Key", "Minimal superkey — siêu khóa tối thiểu (bỏ 1 thuộc tính là mất tính duy nhất)", "1 bảng có thể có nhiều Candidate Key; >1 cột gọi là Composite Key"],
            ["Primary Key (PK)", "1 Candidate Key được chọn làm định danh chính thức cho bảng", "NOT NULL, UNIQUE, giá trị ít/không thay đổi (chọn MaSV, tránh Mobile/Address)"],
            ["Alternate Key", "Các Candidate Key còn lại KHÔNG được chọn làm Primary Key", "Còn gọi Secondary Key, hay được đánh index để tìm kiếm nhanh"],
            ["Foreign Key (FK)", "Thuộc tính ở bảng tham chiếu (child) khớp với PK của bảng được tham chiếu (parent)", "Không thể thêm SV có MaLop='L99' nếu LopHoc chưa có 'L99'"]
          ]
        }
      },
      {
        heading: "3. Toàn bộ 9 Bước ER-to-Relational Mapping (Slide 36–66)",
        hot: "Ra rất nhiều · Đếm bảng & Chọn cột",
        bullets: [
          "<strong>Nguyên tắc cốt lõi:</strong> Trong mô hình quan hệ <strong>KHÔNG có quan hệ M:N</strong> — mọi M:N đều phải tách qua bảng trung gian!"
        ],
        table: {
          headers: ["Bước", "Đối tượng chuyển đổi", "Quy tắc Mapping chuẩn Slide & Ví dụ"],
          rows: [
            ["Step 1", "Regular (Strong) Entity", "Tạo 1 bảng cho mỗi thực thể mạnh chứa các thuộc tính đơn; thuộc tính Composite tách thành các cột đơn (VD tách FullName)."],
            ["Step 2", "Weak Entity", "Tạo bảng cho thực thể yếu; PK mới = (PK của thực thể chủ + Partial Key của thực thể yếu). VD: Dependent(EmployeeID*, DependentID, ...)."],
            ["Step 3", "Binary 1:1 (3 TH)", "TH1 Mandatory 2 đầu: Gộp thành 1 bảng (hoặc giữ 2 bảng + FK). TH2 1 Mandatory / 1 Optional: Đưa PK bên Mandatory sang làm FK bên Optional (không gộp ngược để tránh NULL). TH3 Optional 2 đầu: KHÔNG ĐƯỢC gộp bảng, dùng FK!"],
            ["Step 4", "Binary 1:N & Parallel", "Lấy PK bên '1' bỏ sang bên 'N' làm FK (+ các thuộc tính của mối quan hệ nhét hết sang bên N). Quan hệ song song: đặt tên các FK khác nhau theo vai trò (VD: DepartmentID* và ManagerID*)."],
            ["Step 5", "Binary M:N", "Tạo 1 bảng trung gian chứa PK của cả 2 thực thể (gộp làm Composite PK) + thuộc tính quan hệ. VD: Works_On(EmployeeID, ProjectID, Hours)."],
            ["Step 6", "Unary / Recursive", "1:1 & 1:N: Giữ 1 bảng + thêm 1 cột FK tự trỏ PK cùng bảng (đổi tên vai trò: Emp_Spouse, Emp_Manager). M:N: Tạo thêm bảng thứ 2 chứa 2 FK cùng trỏ về bảng gốc: PreReq(Crs_code, Pre_Take)."],
            ["Step 7", "Multivalued Attribute", "Tạo bảng mới R gồm (PK gốc + thuộc tính đa trị) làm Composite PK. VD: Phone(EmployeeID, PhoneNumber, type). Nếu tách làm thực thể độc lập (Skill, Ngoại ngữ, Tác giả) liên kết M:N -> tạo bảng thực thể mới + bảng trung gian (3 bảng)."],
            ["Step 8", "n-ary / Ternary (n >= 3)", "Tạo n bảng cho n thực thể + 1 bảng liên kết chứa đủ n FK (gộp thành PK) + thuộc tính riêng => Tổng số bảng = n + 1. VD: Supply(VendorID, WareHouseID, PartID, shippingMode, UnitCode)."],
            ["Step 9", "Supertype / Subtype", "1 bảng Supertype (chứa PK + thuộc tính chung + Subtype Discriminator) + k bảng Subtype (chỉ chứa thuộc tính riêng). PK bảng cha đồng thời làm PK & FK ở mỗi bảng con (quan hệ 1:1)."]
          ]
        }
      }
    ],
    traps: [
      "<strong>Bẫy Step 3 (1:1):</strong> Chỉ được gộp bảng khi <strong>Both Mandatory</strong> (hoặc gộp optional vào mandatory), tuyệt đối <strong>KHÔNG được gộp</strong> khi <strong>Both Optional</strong>! Khi 1 bên Mandatory, 1 bên Optional → lấy PK bên Mandatory (1) đẩy sang bên Optional (0) làm FK.",
      "<strong>Bẫy Đệ quy M:N vs 1:N:</strong> Đệ quy 1:1 hoặc 1:N chỉ tạo <strong>1 bảng</strong>; đệ quy M:N phải tạo <strong>2 bảng</strong>.",
      "<strong>Bẫy Degree vs Cardinality:</strong> Degree = số cột, Cardinality = số dòng (tuple) của bảng."
    ]
  },
  {
    id: 4,
    badge: "C4",
    short: "Đại số Quan hệ",
    examTag: "Ra nhiều · Phép toán RA",
    title: "Chuyên đề 4: Đại số Quan hệ (Relational Algebra)",
    source: "Chapter2_session3.pdf (45 slides) + Note 13/11",
    teacherFocus: "Thầy nhấn mạnh (buổi 13/11): Mọi phép toán Đại số quan hệ đều trả về MỘT QUAN HỆ MỚI — đề hay hỏi kết quả có bao nhiêu dòng, bao nhiêu cột! Đặc biệt chú ý: Projection (π) tự loại dòng trùng, Outer Join chỉ có Left/Right/Full (không có Inner), và Phép chia r ÷ s (số cột = |R| - |S|).",
    sections: [
      {
        heading: "1. Phép toán một ngôi: Select (σ), Project (π) & Rename (ρ) (Slide 3–13, 40)",
        hot: "π tự loại dòng trùng!",
        bullets: [
          "<strong>Bản chất (Thầy dặn Ch 2.II):</strong> <em>Relational algebra is a <strong>procedural query language</strong></em> (ngôn ngữ truy vấn thủ tục — chỉ rõ trình tự các phép toán), khác SQL là <em>nonprocedural</em>! Trong phép chọn <code>σ_p(r)</code>, biểu thức <code>p</code> gọi là <strong>predicate (selection condition)</strong>.",
          "<strong>Thứ tự ưu tiên (Precedence):</strong> Các phép toán <strong>Unary</strong> (1 ngôi: <code>σ, π, ρ</code>) luôn có độ ưu tiên cao hơn các phép toán Binary (<code>×, ⋈, ∪, ∩, −</code>).",
          "<strong>Selection (σ_p(r) — Phép chọn):</strong> Cắt theo <strong>chiều ngang</strong> — giữ lại các <strong>dòng (tuples)</strong> thỏa điều kiện p (dùng =, ≠, <, ≤, >, ≥ và ∧, ∨, ¬). Số cột giữ nguyên.",
          "<strong>Projection (π_{A1..Ak}(r) — Phép chiếu):</strong> Cắt theo <strong>chiều dọc</strong> — chỉ lấy k cột chỉ định. <strong>CỰC QUAN TRỌNG:</strong> Do quan hệ là một tập hợp (Set), phép chiếu <strong>TỰ ĐỘNG LOẠI BỎ CÁC DÒNG TRÙNG LẶP</strong>! (Ví dụ Slide 13: chiếu <code>π_{dept_name}(instructor)</code> thu gọn nhiều giảng viên cùng khoa còn đúng mỗi khoa 1 dòng).",
          "<strong>Rename (ρ_x(E) hoặc ρ_{x(A1..An)}(E)):</strong> Đặt lại tên cho bảng kết quả và/hoặc các cột của biểu thức E."
        ]
      },
      {
        heading: "2. Tích Descartes (×), Join (⋈) & Các loại Outer Join (Slide 14–34)",
        hot: "Outer Join: Left/Right/Full",
        bullets: [
          "<strong>Cartesian Product (r × s):</strong> Ghép mọi dòng của r với mọi dòng của s. Nếu r có m dòng, c1 cột và s có n dòng, c2 cột → kết quả <code>r × s</code> có <strong><code>m × n</code> dòng</strong> và <strong><code>c1 + c2</code> cột</strong>. Nếu trùng tên cột phải ghi kèm tên bảng (<code>instructor.ID</code>).",
          "<strong>Inner Join / Conditional Join (R ⋈_{cond} S):</strong> Thực chất là tích Đề-các kèm điều kiện lọc: <code>R ⋈_{p} S ≡ σ_{p}(R × S)</code> (thường ghép PK = FK). Các dòng không khớp điều kiện bị loại bỏ.",
          "<strong>Outer Join (Kết nối ngoài):</strong> Dùng để giữ lại cả các dòng không tìm thấy cặp khớp, điền giá trị <code>NULL</code> cho phía thiếu. <strong>Lưu ý TN từ Note:</strong> Outer Join gồm đúng <strong>3 loại: Left (⟕), Right (⟖), Full (⟗)</strong> — KHÔNG có Inner Join trong nhóm Outer Join!"
        ],
        table: {
          headers: ["Phép Join", "Giữ lại dòng nào?", "Ví dụ Slide 27–33 (Students ⋈ Courses)"],
          rows: [
            ["Inner Join (⋈)", "CHỈ giữ cặp dòng khớp điều kiện ở cả R và S", "Chỉ giữ Fred (PH) và Dave (CM)"],
            ["Left Outer Join (⟕)", "Giữ TẤT CẢ dòng bảng trái R; S không khớp điền NULL", "Giữ thêm Peter (EN) với Courses = NULL"],
            ["Right Outer Join (⟖)", "Giữ TẤT CẢ dòng bảng phải S; R không khớp điền NULL", "Giữ thêm CH Chemistry với Students = NULL"],
            ["Full Outer Join (⟗)", "Giữ TẤT CẢ dòng của cả 2 bảng R và S", "Giữ cả Peter (trái) và Chemistry (phải)"]
          ]
        }
      },
      {
        heading: "3. Phép toán Tập hợp (∪, ∩, −) & Phép Chia (r ÷ s) (Slide 35–44)",
        hot: "Phép chia (Khó)",
        bullets: [
          "<strong>Set Operations (r ∪ s, r ∩ s, r − s):</strong> Yêu cầu bắt buộc hai quan hệ phải tương thích hợp (<strong>Union-compatible</strong>): (1) <strong>Cùng số cột (same arity)</strong>; (2) Miền giá trị từng cặp cột tương ứng phải tương thích (<strong>compatible domains</strong>).",
          "<strong>Equivalent Queries (Slide 41–42):</strong> Đẩy phép chọn xuống sát bảng gốc trước khi Join luôn tương đương về kết quả: <code>σ_p(R ⋈ S) ≡ (σ_p(R)) ⋈ S</code> (nếu p chỉ dùng thuộc tính của R) và giúp tối ưu tốc độ.",
          "<strong>Division Operation (r ÷ s — Phép chia, Slide 44 & Note 13/11):</strong> Dùng cho câu truy vấn có từ khóa <strong>ALL ('tất cả')</strong> — VD: <em>Find names of sailors who've reserved ALL boats</em>.",
          "<strong>Công thức phép chia từ Note:</strong> Nếu <code>r(R) ÷ s(S) = k</code> (với <code>S ⊆ R</code>) thì <code>k × s ⊆ r</code>. <strong>Số cột của bảng kết quả <code>k</code> = số cột bảng bị chia <code>R</code> − số cột bảng chia <code>S</code></strong> (tức thuộc tính chỉ có trong <code>R</code> mà không có trong <code>S</code>)."
        ]
      }
    ],
    traps: [
      "<strong>Bẫy Phép chiếu <code>π</code>:</strong> Quên loại dòng trùng! Ví dụ bảng <code>instructor</code> có 12 dòng, chiếu <code>π_{dept_name}(instructor)</code> chỉ còn tối đa 7 dòng (số khoa phân biệt).",
      "<strong>Bẫy Phép chia <code>r ÷ s</code>:</strong> Số cột kết quả là <code>|R| − |S|</code> (không phải <code>|S| − |R|</code>), và đòi hỏi thuộc tính của <code>S</code> phải là tập con của <code>R</code>.",
      "<strong>Bẫy điều kiện Tập hợp <code>∪, ∩, −</code>:</strong> Cần CẢ HAI điều kiện: <em>same arity</em> (cùng số cột) VÀ <em>compatible domains</em> (kiểu dữ liệu từng cặp cột tương ứng khớp nhau)."
    ]
  },
  {
    id: 5,
    badge: "C5",
    short: "FD, Armstrong & Tìm khóa",
    examTag: "Ra rất nhiều · Trọng tâm",
    title: "Chuyên đề 5: Phụ thuộc hàm (FD), Tiên đề Armstrong, Bao đóng & Tìm khóa",
    source: "Chapter3_session1.pdf (34 slides) + Note 23/10",
    teacherFocus: "CHƯƠNG RẤT QUAN TRỌNG CHO PHẦN CUỐI KỲ! Thầy dặn cực kỹ: 1) Kiểm tra FD A → B thỏa hay không trên bảng dữ liệu (có câu y hệt hình slide); 2) 3 loại FD (Full, Partial, Transitive); 3) Hệ tiên đề Armstrong (phần khó nhất); 4) Thuật toán tính bao đóng X+ và tìm tất cả Candidate Key theo phân hoạch L, M, R & Bổ đề.",
    sections: [
      {
        heading: "1. Dư thừa dữ liệu & 3 Bất thường cập nhật (Slide 3–10)",
        low: "Purpose of Norm · Tự đọc",
        bullets: [
          "<strong>4 Mục đích chuẩn hóa (Tự đọc):</strong> Giảm dư thừa dữ liệu; đơn giản hóa ràng buộc toàn vẹn tham chiếu; dễ bảo trì (insert/update/delete); thiết kế bám sát thực tế và dễ mở rộng.",
          "<strong>3 Update Anomalies (Bất thường cập nhật — do nhồi 2 chủ đề vào 1 bảng như EMPLOYEE2):</strong>",
          "• <strong>Insertion Anomaly:</strong> Không thêm được nhân viên mới khi chưa học khóa nào (hoặc buộc nhập trùng thông tin).",
          "• <strong>Deletion Anomaly:</strong> Xóa nhân viên 140 làm mất luôn thông tin khóa học Tax Acc.",
          "• <strong>Modification Anomaly:</strong> Tăng lương nhân viên 100 phải sửa lặp lại ở nhiều dòng dễ sót.",
          "→ Giải pháp: <strong>Phân rã (Decompose)</strong> thành các bảng nhỏ <em>well-structured</em> nối bằng FK."
        ]
      },
      {
        heading: "2. Phụ thuộc hàm (FD), Kiểm tra trên bảng & Phân loại (Slide 11–20)",
        hot: "Ra nhiều câu kiểm tra bảng FD",
        bullets: [
          "<strong>Định nghĩa <code>A → B</code>:</strong> Với 2 dòng bất kỳ <code>t1, t2</code> trong bảng, nếu <code>t1[A] = t2[A]</code> thì bắt buộc <code>t1[B] = t2[B]</code>. Vế trái <code>A</code> gọi là <strong>Determinant</strong> (thuộc tính xác định), vế phải <code>B</code> gọi là <strong>Dependent</strong>.",
          "<strong>Công thức xét nhanh <code>A → B</code> trên bảng dữ liệu (Note 23/10):</strong> (TH1) Mọi giá trị A khác nhau → <strong>Thỏa</strong>; (TH2) Có 2 dòng A bằng nhau → nếu B tương ứng bằng nhau thì <strong>Thỏa</strong>, nếu B khác nhau → <strong>KHÔNG thỏa</strong>!",
          "<strong>Ví dụ Slide 14 bảng <code>r(A,B,C,D,E)</code>:</strong> Có 2 dòng đầu <code>(a1, b1, c1, d1, e1)</code> và <code>(a1, b2, c2, d2, e1)</code> → <code>A → D</code> <strong>SAI</strong> (vì cùng a1 mà d1 ≠ d2), <code>AB → D</code> <strong>ĐÚNG</strong>, <code>E → A</code> <strong>SAI</strong>, <code>A → E</code> <strong>ĐÚNG</strong>.",
          "<strong>3 Loại FD:</strong> (1) <strong>Full FD:</strong> phụ thuộc vào toàn bộ PK, không phụ thuộc tập con; (2) <strong>Partial FD:</strong> chỉ cần 1 phần của khóa (VD: <code>(MaSV, MaMH) → TenSV</code> vì <code>MaSV → TenSV</code>); (3) <strong>Transitive FD:</strong> <code>X → Y</code> và <code>Y → Z</code> với Y là thuộc tính không khóa."
        ]
      },
      {
        heading: "3. Hệ tiên đề Armstrong (8 Luật) — Phần Khó Nhất (Slide 21–24)",
        hot: "Khó nhất · Cần thuộc tên & luật",
        table: {
          headers: ["Nhóm", "Tên tiên đề / luật", "Công thức"],
          rows: [
            ["Cơ bản 1", "Reflexivity (Phản xạ / Tầm thường)", "Nếu Y ⊆ X thì X → Y"],
            ["Cơ bản 2", "Augmentation (Tăng cường)", "Nếu X → Y thì XZ → YZ"],
            ["Cơ bản 3", "Transitivity (Bắc cầu)", "Nếu X → Y và Y → Z thì X → Z"],
            ["Suy diễn 4", "Union (Hợp)", "Nếu X → Y và X → Z thì X → YZ"],
            ["Suy diễn 5", "Decomposition (Tách)", "Nếu X → YZ thì X → Y và X → Z"],
            ["Suy diễn 6", "Pseudo-transitivity (Giả bắc cầu)", "Nếu X → Y và YZ → W thì XZ → W"],
            ["Suy diễn 7", "Accumulation (Tích lũy)", "Nếu X → YZ và Z → V thì X → YZV"],
            ["Suy diễn 8", "Extension (Mở rộng)", "Nếu X → Y và W → Z thì WX → YZ"]
          ]
        }
      },
      {
        heading: "4. Thuật toán Bao đóng X+ & Tìm Tất cả Khóa Ứng Viên (Slide 25–34)",
        hot: "Ra rất nhiều · Thi luôn có câu tìm khóa",
        bullets: [
          "<strong>Bao đóng <code>X+</code>:</strong> Xuất phát <code>X+ = X</code>. Lặp: với mỗi FD <code>Y → Z</code> trong F, nếu <code>Y ⊆ X+</code> thì thêm <code>Z</code> vào <code>X+</code> cho đến khi không thêm được gì nữa.",
          "<strong>Kiểm tra FD:</strong> <code>X → Y</code> suy diễn được từ F khi và chỉ khi <code>Y ⊆ X+</code>. X là <strong>Superkey</strong> khi <code>X+ = R</code>.",
          "<strong>Thuật toán tìm tất cả Candidate Key (Phân hoạch L, R, M / Bổ đề Note):</strong>",
          "• Tập nguồn <strong><code>L = R − P</code></strong>: Thuộc tính <strong>không nằm ở vế phải</strong> nào → BẮT BUỘC có mặt trong mọi khóa ứng viên!",
          "• Tập chỉ phải <strong><code>R_only</code></strong>: Chỉ nằm ở vế phải, không nằm vế trái → KHÔNG BAO GIỜ nằm trong khóa ứng viên.",
          "• Tập trung gian <strong><code>M = T ∩ P</code></strong>: Nằm ở cả 2 vế → Thử kết hợp L với tập con của M.",
          "• Tính <code>L+</code>: Nếu <code>L+ = R</code> thì <code>L</code> là khóa ứng viên <strong>duy nhất</strong>! Ngược lại ghép L lần lượt với 1, 2, ... phần tử của M, tìm các tập tối thiểu có bao đóng bằng R.",
          "<strong>Ví dụ Slide 33:</strong> <code>R(A,B,C,D), F={AB→C, C→B, C→D}</code> → L={A}, M={B,C}, R={D}. Thử: <code>A+={A}</code>, <code>(AB)+=ABCD</code>, <code>(AC)+=ACBD</code> → <strong>2 Khóa ứng viên: AB, AC</strong>.",
          "<strong>Ví dụ Slide 34:</strong> <code>R(A,B,C,D,E), F={A→C, C→BD, D→A}</code> → L={E}, M={A,C,D} → <strong>3 Khóa ứng viên: AE, CE, DE</strong>."
        ]
      }
    ],
    traps: [
      "<strong>Bẫy tách vế trái (Armstrong):</strong> Từ <code>AB → C</code> <strong>TUYỆT ĐỐI KHÔNG</strong> suy ra được <code>A → C</code> hay <code>B → C</code>! Luật Decomposition chỉ tách được <strong>vế phải</strong> (<code>X → YZ ⇒ X → Y, X → Z</code>).",
      "<strong>Bẫy tìm khóa thiếu tập M:</strong> Khi <code>L = R − P</code> rỗng (mọi thuộc tính đều xuất hiện ở vế phải), đừng kết luận vô nghiệm mà phải thử từ 1 phần tử trong M rồi tăng dần.",
      "<strong>Bẫy siêu khóa vs khóa ứng viên:</strong> Nếu cả <code>A+ = R</code> và <code>(AB)+ = R</code> thì <code>A</code> là Candidate Key còn <code>AB</code> CHỈ là Superkey (thừa B)."
    ]
  },
  {
    id: 6,
    badge: "C6",
    short: "Chuẩn hóa 1NF → BCNF",
    examTag: "Ra rất nhiều · Trọng tâm",
    title: "Chuyên đề 6: Chuẩn hóa Dữ liệu — 1NF, 2NF, 3NF & BCNF",
    source: "Chapter3_session2.pdf + Note 30/10",
    teacherFocus: "LUÔN CÓ TRONG ĐỀ THI (Thầy dặn buổi 30/10): Cho lược đồ R và tập phụ thuộc hàm F → a) Tìm tất cả khóa ứng viên; b) Xác định dạng chuẩn cao nhất (1NF / 2NF / 3NF / BCNF). Ghi nhớ câu slide doanh nghiệp: 'For most purposes in business database design, 3NF is as high as you need to go.'",
    sections: [
      {
        heading: "1. Quy trình chuẩn hóa & Nguyên tắc thực tế (Slide 3–4)",
        bullets: [
          "<strong>Tiến trình:</strong> Chứa đa trị → <strong>1NF</strong> (bỏ đa trị) → <strong>2NF</strong> (bỏ phụ thuộc bộ phận) → <strong>3NF</strong> (bỏ phụ thuộc bắc cầu) → <strong>BCNF</strong> (mọi vế trái là siêu khóa/khóa ứng viên) → 4NF → 5NF.",
          "<strong>2 Câu trích dẫn hay làm trắc nghiệm (Slide 3):</strong> <em>\"For most purposes in business database design, <strong>3NF</strong> is as high as you need to go in the normalization process\"</em> và <em>\"Highest level of normalization is not always most desirable\"</em>."
        ]
      },
      {
        heading: "2. Định nghĩa & Điều kiện 4 Dạng chuẩn cốt lõi (Quy tắc 30 chữ từ Note)",
        hot: "Ra rất nhiều · Học thuộc làu",
        table: {
          headers: ["Dạng chuẩn", "Điều kiện đạt chuẩn", "Mẹo kiểm tra nhanh & Bẫy"],
          rows: [
            ["1NF", "Không có thuộc tính đa trị (multivalued) / nhóm lặp; mọi ô nguyên tử; đã định nghĩa khóa chính.", "Nếu bảng chưa có khóa hoặc ô chứa danh sách nhiều giá trị -> chưa đạt 1NF."],
            ["2NF", "Đạt 1NF + Không có Partial FD (không có tập con thực sự của BẤT KỲ khóa ứng viên nào xác định thuộc tính KHÔNG KHÓA).", "Nếu mọi khóa ứng viên chỉ có 1 thuộc tính -> TỰ ĐỘNG đạt 2NF! Chú ý: con của khóa xác định thuộc tính KHÓA (prime) thì KHÔNG vi phạm 2NF!"],
            ["3NF", "Đạt 2NF + Không có Transitive FD (thuộc tính KHÔNG KHÓA xác định thuộc tính KHÔNG KHÓA khác).", "Kiểm tra nhanh mọi X → A (A ∉ X): X là siêu khóa HOẶC A là thuộc tính khóa (prime) -> đạt 3NF."],
            ["BCNF", "Đạt 3NF + Với mọi X → Y không tầm thường, X BẮT BUỘC là siêu khóa / khóa ứng viên.", "Bảng chỉ có 1 khóa ứng viên -> 3NF = BCNF! Chỉ vi phạm BCNF khi có >1 khóa ứng viên (VD: prime X xác định prime Y khác)."]
          ]
        }
      },
      {
        heading: "3. Giải mẫu 3 Ví dụ Bẫy kinh điển (Note 30/10 & Slide)",
        hot: "Bẫy Prime vs Non-prime",
        bullets: [
          "<strong>Ví dụ 1 (Note 30/10 — bảng thầy viết):</strong> <code>R(A,B,C,D), F = {AB → CD, D → A}</code>.",
          "• Tìm tất cả khóa ứng viên: L={B}, M={A,D}, R={C} → <code>(BA)+ = ABCD</code>, <code>(BD)+ = BDAC</code> → Có <strong>2 khóa ứng viên: BA và BD</strong>. Vậy tập thuộc tính khóa (Prime) = <code>{A, B, D}</code>; Thuộc tính không khóa (Non-prime) = <code>{C}</code>.",
          "• Xét 2NF: Chỉ có C là không khóa. Ta không có <code>B→C</code>, <code>A→C</code>, <code>D→C</code> → Không có phụ thuộc bộ phận → <strong>Đạt 2NF!</strong> (Thậm chí không có FD không khóa → không khóa → <strong>Đạt 3NF!</strong>). Nhưng <code>D → A</code> có vế trái D không phải siêu khóa → <strong>Vi phạm BCNF</strong>! Kết luận: Cao nhất là <strong>3NF</strong>.",
          "<strong>Ví dụ 2 (Slide 25 — BCNF Ex2):</strong> <code>R(A,B,C,D), F = {AB → CD, AC → BD, C → B}</code>. Khóa ứng viên: <code>AB, AC</code> (Prime = {A,B,C}, Non-prime = {D}). <code>C → B</code> là Prime → Prime nên vẫn đạt <strong>3NF</strong>, nhưng C không phải siêu khóa nên <strong>vi phạm BCNF</strong> → tách thành <code>R1(A,C,D)</code> và <code>R2(C,B)</code>.",
          "<strong>Ví dụ 3 (Slide Student BCNF):</strong> <code>Student(Stu_ID, Staff_ID, Class_Code, Enroll_Grade)</code> với <code>{Stu_ID, Staff_ID} → {Class_Code, Enroll_Grade}</code> và <code>Class_Code → Staff_ID</code> → có 2 khóa <code>{Stu_ID, Staff_ID}</code> & <code>{Stu_ID, Class_Code}</code>. Vì <code>Class_Code</code> không phải khóa nên vi phạm BCNF → tách <code>Student(Stu_ID, Class_Code, Enroll_Grade)</code> và <code>Class(Class_Code, Staff_ID)</code>."
        ]
      }
    ],
    traps: [
      "<strong>Bẫy lớn nhất 2NF/3NF:</strong> Luôn tìm <strong>TOÀN BỘ khóa ứng viên</strong> trước! Một thuộc tính nằm trong ít nhất 1 khóa ứng viên đã là <strong>Prime attribute</strong> (thuộc tính khóa) rồi!",
      "Đừng nhầm: <code>C → B</code> với B là thuộc tính khóa thì <strong>KHÔNG vi phạm 2NF và KHÔNG vi phạm 3NF</strong>, mà chỉ vi phạm <strong>BCNF</strong> (nếu C không phải siêu khóa).",
      "Nếu 1 bảng chỉ có <strong>duy nhất 1 khóa ứng viên</strong> và đã đạt 3NF thì nó <strong>chắc chắn đạt luôn BCNF</strong>."
    ]
  },
  {
    id: 7,
    badge: "C7",
    short: "SQL (DDL, DML, Query, View)",
    examTag: "Ra nhiều · SQL Tổng hợp",
    title: "Chuyên đề 7: Ngôn ngữ SQL — DDL, DML, SELECT, JOIN, GROUP BY, Subquery & View",
    source: "Chapter4_session1..3.pdf + Bai tap thuc hanh VKU",
    teacherFocus: "Phần truy vấn SQL (SELECT, DISTINCT, LIKE, BETWEEN, IS NULL, Aggregate COUNT(*)/COUNT(col), GROUP BY/HAVING vs WHERE, Thứ tự thực thi SQL, 4 loại JOIN, Subquery IN/ALL/ANY/EXISTS, View WITH CHECK OPTION, và DDL/DML như TRUNCATE vs DELETE, CASCADE/SET NULL) ra rất nhiều câu thực tế. Phần Stored Procedure/Trigger/Backup trong file lab đọc nắm khái niệm.",
    sections: [
      {
        heading: "1. Tổng quan SQL, DDL Constraints & DML (Chapter 4 Session 1)",
        hot: "TRUNCATE vs DELETE · ON DELETE · ALTER",
        bullets: [
          "<strong>SQL (Structured Query Language):</strong> Ngôn ngữ <strong>phi thủ tục (Nonprocedural)</strong> chia làm 3 nhóm: <strong>DDL</strong> (<code>CREATE, ALTER, DROP, TRUNCATE</code>), <strong>DML</strong> (<code>SELECT, INSERT, UPDATE, DELETE, COMMIT, ROLLBACK</code>), <strong>DCL</strong> (<code>GRANT, REVOKE</code>).",
          "<strong>Tạo CSDL, Kiểu dữ liệu & BLOB (Thầy dặn Ch 4):</strong> <code>CREATE DATABASE</code> sinh 2 file <code>.MDF</code> (dữ liệu chính) và <code>.LDF</code> (transaction log). Unicode dùng <code>nchar/nvarchar</code> (≤ 4000), ASCII dùng <code>char/varchar</code> (≤ 8000), số chính xác dùng <code>DECIMAL(p, s)</code>, tự tăng <code>IDENTITY(1, 1)</code>. Kiểu <strong><code>BLOB</code> (Binary Large Object)</strong> lưu dữ liệu nhị phân thô kích thước lớn (ảnh, âm thanh, video, PDF, dữ liệu mã hóa/serialize) — <strong>Lưu ý tô vàng: SQL Server KHÔNG dùng tên BLOB chuẩn</strong> mà dùng <code>VARBINARY(MAX)</code>!",
          "<strong>Referencing Relation vs Referenced Relation & Comment SQL:</strong> Bảng chứa <code>FOREIGN KEY</code> (bảng con) gọi là <strong>Referencing Relation</strong>; bảng chứa <code>PK / UNIQUE</code> được trỏ tới (bảng cha) gọi là <strong>Referenced Relation</strong>. Ghi chú (<strong>Comment in SQL</strong>): 1 dòng dùng <code>-- ...</code>, nhiều dòng dùng <code>/* ... */</code>.",
          "<strong><code>ALTER TABLE</code> & <code>DROP TABLE</code>:</strong> <code>ADD col type</code>, <code>ALTER COLUMN col type</code>, <code>DROP COLUMN col</code>, <code>ADD/DROP CONSTRAINT</code>; xem ràng buộc bằng <code>exec sp_helpconstraint 'table_name'</code>. Lệnh <code>DROP TABLE T [RESTRICT | CASCADE]</code>: mặc định <code>RESTRICT</code> chặn xóa nếu còn bảng/view phụ thuộc.",
          "<strong>6 Ràng buộc:</strong> <code>PRIMARY KEY</code> (Entity Integrity, tối đa 1/bảng), <code>FOREIGN KEY</code> (Referential Integrity — bảng cha tạo trước bảng con), <code>CHECK</code> (Domain Integrity), <code>UNIQUE</code> (nhiều ràng buộc/bảng), <code>NOT NULL</code>, <code>DEFAULT</code>.",
          "<strong>Hành vi FK <code>ON DELETE / ON UPDATE</code>:</strong> <code>NO ACTION</code> (mặc định, báo lỗi từ chối), <code>CASCADE</code> (xóa/sửa dây chuyền bảng con), <code>SET NULL</code> (gán FK con = NULL — cột FK phải cho phép NULL), <code>SET DEFAULT</code> (giá trị default phải tồn tại ở bảng cha).",
          "<strong><code>DELETE</code> (DML) vs <code>TRUNCATE</code> (DDL) vs <code>DROP</code> (DDL):</strong> <code>DELETE</code> có thể kèm <code>WHERE</code> và <code>ROLLBACK</code> được (khi bọc trong <code>BEGIN TRANSACTION</code> chưa <code>COMMIT</code>); <code>TRUNCATE</code> xóa sạch toàn bảng nhanh hơn, <strong>không dùng WHERE, không ROLLBACK và bị chặn nếu có FK tham chiếu tới</strong>; <code>DROP</code> xóa luôn cấu trúc bảng."
        ]
      },
      {
        heading: "2. SELECT, Toán tử lọc, Aggregate & Thứ tự thực thi SQL (Session 2)",
        hot: "WHERE vs HAVING · COUNT(*) vs COUNT(col)",
        bullets: [
          "<strong>Toán tử đặc biệt:</strong> <code>BETWEEN a AND b</code> (lấy cả hai đầu mút [a, b]); <code>IS NULL / IS NOT NULL</code> (TUYỆT ĐỐI không viết <code>= NULL</code>!); <code>LIKE</code> dùng <code>%</code> (chuỗi dài bất kỳ ≥ 0) và <code>_</code> (đúng 1 ký tự); <code>DISTINCT</code> loại dòng trùng; <code>ORDER BY</code> mặc định <code>ASC</code> và luôn đứng cuối câu <code>SELECT</code>.",
          "<strong>5 Hàm tổng hợp (Aggregate Functions):</strong> <code>COUNT, MIN, MAX, SUM, AVG</code> (không có <code>TOTAL</code> hay <code>AVERAGE</code>!). <code>COUNT(*)</code> đếm <strong>cả dòng trùng lẫn NULL</strong>; <code>COUNT(ALL col)</code> hay <code>COUNT(col)</code> đếm trùng nhưng <strong>bỏ qua NULL</strong>; <code>COUNT(DISTINCT col)</code> bỏ qua cả trùng lẫn NULL.",
          "<strong>Quy tắc <code>GROUP BY</code> (Msg 8120) & Dấu hiệu \"by each\":</strong> Khi đề tiếng Anh hỏi thống kê <em>\"by each ...\"</em> / <em>\"for each ...\"</em> → thường bắt buộc dùng <code>GROUP BY</code>. Mọi cột xuất hiện trong <code>SELECT</code> mà KHÔNG nằm trong hàm tổng hợp thì BẮT BUỘC phải có mặt trong mệnh đề <code>GROUP BY</code>.",
          "<strong>Các hàm SQL Server thầy dặn (Ch 4.9–10):</strong> <code>COALESCE(e1, e2, ..., eN)</code> trả về <strong>biểu thức đầu tiên khác NULL</strong>; <code>GETDATE()</code> trả về ngày giờ hệ thống hiện tại; <code>DATEADD(datepart, number, date)</code> cộng thêm khoảng ngày/tháng/năm vào ngày; <code>CAST(expr AS datatype)</code> ép kiểu dữ liệu tường minh.",
          "<strong><code>WHERE</code> vs <code>HAVING</code>:</strong> <code>WHERE</code> lọc từng dòng <em>trước khi</em> gom nhóm (KHÔNG được chứa SUM/COUNT/AVG); <code>HAVING</code> lọc từng nhóm <em>sau khi</em> đã <code>GROUP BY</code>.",
          "<strong>Thứ tự thực thi logic của SQL:</strong> <code>FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY</code>."
        ],
        code: `SELECT V_Code, COUNT(P_Code) AS Quantity
FROM Product
WHERE P_Price >= 50
GROUP BY V_Code
HAVING COUNT(P_Code) > 2
ORDER BY Quantity DESC;`
      },
      {
        heading: "3. Subqueries, Multiple Table Joins & View WITH CHECK OPTION (Session 2–3)",
        hot: "EXISTS · Correlated · JOIN · VIEW",
        bullets: [
          "<strong>Phân loại Subquery theo giá trị trả về:</strong> (1) <em>Scalar</em> (1 dòng × 1 cột, dùng <code>=, &lt;&gt;, &gt;, &lt;</code> — trả &gt;1 dòng sẽ lỗi, rỗng thành NULL); (2) <em>Multi-valued</em> (1 cột × N dòng, dùng <code>IN, NOT IN, ALL, ANY, EXISTS</code>); (3) <em>Virtual Table</em> (nhiều cột nhiều dòng, đặt được trong <code>FROM</code> để lồng hàm tổng hợp).",
          "<strong>Noncorrelated vs Correlated Subquery:</strong> <strong>Noncorrelated (Self-contained)</strong> độc lập, chạy <strong>1 lần duy nhất</strong> trước truy vấn ngoài; <strong>Correlated</strong> tham chiếu cột của truy vấn ngoài và chạy lặp lại <strong>1 lần cho mỗi dòng ngoài</strong> (rất hay đi cùng <code>EXISTS / NOT EXISTS</code>).",
          "<strong>Quy tắc Subquery trên Slide 3–5 (Session 3):</strong> Bắt buộc bọc trong ngoặc đơn <code>( )</code>; <code>SELECT</code> bên trong subquery không dùng <code>DISTINCT</code> hay <code>ORDER BY</code>.",
          "<strong>Multiple Table Joins:</strong> Kết nối <code>n</code> bảng cần tối thiểu <code>n − 1</code> điều kiện nối. Gồm 4 dạng: <code>INNER JOIN</code> (Equijoin — chỉ dòng khớp), <code>SELF JOIN</code> (Recursive Join — bảng tự nối chính nó bằng Alias như <code>EMP E JOIN EMP M ON E.EMP_MGR = M.EMP_Num</code>), <code>OUTER JOIN</code> (<code>LEFT, RIGHT, FULL</code> — giữ dòng không khớp, điền <code>NULL</code>), và <code>CROSS JOIN</code> (Tích Descartes).",
          "<strong><code>VIEW</code> & <code>WITH CHECK OPTION</code>:</strong> View là bảng ảo tồn tại logic trong bộ nhớ dựa trên câu <code>SELECT</code> (giúp bảo mật, đơn giản hóa truy vấn, độc lập vật lý; nhược điểm là tốn công tái tạo và có thể không cập nhật trực tiếp). Kèm <code>WITH CHECK OPTION</code> sẽ <strong>từ chối</strong> mọi <code>INSERT/UPDATE</code> qua View làm dòng bị loại khỏi điều kiện <code>WHERE</code> của View."
        ]
      },
      {
        heading: "4. Mở rộng Thực hành T-SQL VKU (SP, Function, Trigger, Index & Bảo mật)",
        low: "Thực hành VKU · Đọc nắm khái niệm",
        bullets: [
          "<strong>Stored Procedure (18 bài TH4) vs User-Defined Function (5 bài TH4):</strong> Procedure chạy bằng <code>EXEC</code>, hỗ trợ tham số <code>OUTPUT</code> và thực hiện DML (INSERT/UPDATE/DELETE); Function bắt buộc trả về giá trị (scalar/table) và nhúng trực tiếp vào <code>SELECT</code>.",
          "<strong>DML Trigger & DDL Trigger (8 bài TH4):</strong> DML Trigger tự chạy khi <code>INSERT / UPDATE / DELETE</code> nhờ 2 bảng ảo <code>inserted</code> (dòng mới) và <code>deleted</code> (dòng cũ) — VD cập nhật tồn kho <code>Quantity &gt;= 0</code> trên <code>Order_Management</code> hoặc đếm <code>SOLUONGSV</code>. DDL Trigger (như <code>Nomodify</code>) chặn thao tác <code>DROP/ALTER</code> trên đối tượng <code>View</code>.",
          "<strong>Transaction & Tính chất ACID (Thầy dặn Ch 4.12):</strong> Một <strong>Transaction</strong> là một đơn vị công việc logic (<code>BEGIN TRANSACTION ... COMMIT</code> lưu vĩnh viễn / <code>ROLLBACK</code> = <strong>undo</strong> hoàn tác). Đảm bảo 4 tính chất <strong>ACID</strong>: <strong>A</strong>tomicity (tất cả hoặc không gì cả), <strong>C</strong>onsistency (nhất quán trạng thái hợp lệ), <strong>I</strong>solation (cô lập giao dịch đồng thời), <strong>D</strong>urability (bền vững sau COMMIT dù mất điện).",
          "<strong>Index, Quản trị & Backup:</strong> Trong slide Ch 4, <code>INDEXES</code> được xếp vào nhóm đối tượng DDL. SQL Server dùng Mixed Mode (<em>SQL Server and Windows Authentication</em>), phân biệt Login (mức Server) vs DB User (mức CSDL), và Backup tạo tập tin <code>.bak</code>."
        ]
      }
    ],
    traps: [
      "<strong>Bẫy <code>UPDATE</code> / <code>DELETE</code> quên <code>WHERE</code>:</strong> Cập nhật hoặc xóa SẠCH toàn bộ dòng trong bảng!",
      "<strong>Bẫy <code>COUNT(*)</code> vs <code>COUNT(V_Code)</code>:</strong> Nếu bảng có 10 dòng và cột <code>V_Code</code> có 2 ô NULL → <code>COUNT(*) = 10</code> còn <code>COUNT(V_Code) = 8</code>.",
      "<strong>Bẫy <code>= (SELECT ...)</code>:</strong> Nếu subquery có thể trả nhiều hơn 1 dòng phải dùng <code>IN</code>, <code>> ALL</code>, <code>> ANY</code> thay vì <code>=</code>.",
      "<strong>Bẫy thứ tự thực thi:</strong> Viết alias ở <code>SELECT</code> không dùng được ở <code>WHERE</code> vì <code>WHERE</code> chạy trước <code>SELECT</code>!"
    ]
  }
];

window.DB_GLOSSARY = {
  0: [
    ["Superkey", "Siêu khóa", "Candidate key + 0..n thuộc tính thừa"],
    ["Candidate Key", "Khóa ứng viên (tối thiểu)", "Bỏ 1 thuộc tính là mất tính duy nhất"],
    ["Alternate Key", "Khóa thay thế", "Candidate key không được chọn làm PK"],
    ["Partial Identifier", "Khóa bộ phận (Thực thể yếu)", "Gạch chân kép trong ERD"],
    ["Mandatory vs Optional", "Bắt buộc vs Tùy chọn", "Step 3 (1:1) quyết định có được gộp bảng không"],
    ["Functional Dependency", "Phụ thuộc hàm (X → Y)", "X = Determinant; Y = Dependent"],
    ["Armstrong's Axioms", "Hệ tiên đề Armstrong", "Reflexivity, Augmentation, Transitivity"],
    ["Attribute Closure (X+)", "Bao đóng của tập thuộc tính X", "X+ = R ⇒ X là Superkey"]
  ],
  1: [
    ["DBMS / RDBMS", "Hệ quản trị CSDL (quan hệ)", "Phần mềm giữa User/App và Database"],
    ["Data Redundancy & Inconsistency", "Dư thừa & không nhất quán dữ liệu", "Nhược điểm số 1 của File-based system"],
    ["Data Isolation", "Sự cô lập dữ liệu", "Nhiều file, nhiều định dạng phân tán"],
    ["Atomicity of Updates", "Tính nguyên tố khi cập nhật", "Hoặc hoàn tất 100% hoặc không làm gì"],
    ["Physical / Logical / View Level", "Mức Vật lý / Logic / Khung nhìn", "Physical = HOW; Logical = WHAT; View = Security"]
  ],
  2: [
    ["Strong vs Weak Entity", "Thực thể mạnh vs Thực thể yếu", "Weak phụ thuộc Identifying Owner"],
    ["Simple vs Composite Attribute", "Thuộc tính đơn vs Phức hợp", "RD bắt tách Composite (VD họ tên)"],
    ["Multivalued Attribute", "Thuộc tính đa trị", "Ký hiệu { } hoặc * (Phone, Ngoại ngữ)"],
    ["Derived Attribute", "Thuộc tính suy diễn", "Nét đứt, tính từ cột khác (Age từ DOB)"],
    ["Total vs Partial Specialization", "Chuyên biệt hóa toàn phần vs bán phần", "Total = nét đôi; Partial = nét đơn"],
    ["Disjoint (d) vs Overlapping (o)", "Rời rạc vs Chồng lấn", "d = tối đa 1 subtype; o = nhiều subtype"]
  ],
  3: [
    ["Relation / Attribute / Tuple", "Bảng / Cột / Dòng (bản ghi)", "Thuật ngữ chuẩn đề thi tiếng Anh"],
    ["Domain", "Miền giá trị", "Tập giá trị hợp lệ, atomic cho cột"],
    ["Degree vs Cardinality", "Số cột vs Số dòng (của Relation)", "Rất hay bị hỏi ngược nhau!"],
    ["Entity Integrity", "Toàn vẹn thực thể", "PK không trùng & không được NULL bất kỳ phần nào"],
    ["Referential Integrity", "Toàn vẹn tham chiếu", "FK khớp PK cha hoặc NULL"],
    ["Associative Entity", "Thực thể liên kết (bảng trung gian)", "Dùng cho M:N (Step 5) và n-ary (Step 8)"]
  ],
  4: [
    ["Selection (σ) vs Projection (π)", "Phép chọn dòng vs Phép chiếu cột", "π TỰ ĐỘNG loại bỏ dòng trùng!"],
    ["Cartesian Product (×)", "Tích Đề-các", "Số dòng = m×n; số cột = c1+c2"],
    ["Natural / Theta / Outer Join", "Kết nối (trong & ngoài)", "Outer Join chỉ gồm Left, Right, Full"],
    ["Union-Compatible", "Tương thích hợp (∪, ∩, −)", "Same arity + Compatible domains"],
    ["Division (r ÷ s)", "Phép chia quan hệ", "Truy vấn 'ALL'; số cột = |R| − |S|"]
  ],
  5: [
    ["Update Anomalies", "Bất thường cập nhật", "Insertion, Deletion, Modification anomalies"],
    ["Determinant / Dependent", "Vế trái (xác định) / Vế phải (phụ thuộc)", "Trong X → Y"],
    ["Full / Partial / Transitive FD", "FD đầy đủ / bộ phận / bắc cầu", "Cơ sở định nghĩa 2NF và 3NF"],
    ["Trivial Dependency", "Phụ thuộc tầm thường", "X → Y với Y ⊆ X (luật Reflexivity)"],
    ["Pseudo-transitivity", "Luật giả bắc cầu", "X → Y, YZ → W ⇒ XZ → W"]
  ],
  6: [
    ["Well-Structured Relation", "Quan hệ có cấu trúc tốt", "Dư thừa tối thiểu, không anomalies"],
    ["Prime / Key Attribute", "Thuộc tính khóa", "Thuộc ÍT NHẤT 1 Candidate Key bất kỳ"],
    ["Non-prime Attribute", "Thuộc tính không khóa", "Không nằm trong bất kỳ Candidate Key nào"],
    ["1NF / 2NF / 3NF / BCNF", "Các dạng chuẩn hóa", "3NF đủ cho hầu hết CSDL doanh nghiệp"]
  ],
  7: [
    ["DDL / DML / DCL", "Định nghĩa / Thao tác / Kiểm soát dữ liệu", "TRUNCATE là DDL; DELETE là DML"],
    ["Domain Integrity", "Toàn vẹn miền giá trị", "Thực thi bằng CHECK constraint"],
    ["ON DELETE CASCADE / SET NULL", "Xóa dây chuyền / Đặt về NULL", "Xử lý bảng con khi xóa cha"],
    ["Aggregate Functions", "Hàm tổng hợp", "COUNT(*) đếm NULL; COUNT(col) bỏ NULL"],
    ["Correlated Subquery", "Truy vấn con tương quan", "Chạy theo từng dòng ngoài, hay dùng EXISTS"],
    ["WITH CHECK OPTION", "Kiểm tra điều kiện View", "Chặn INSERT/UPDATE thoát khỏi điều kiện View"]
  ]
};
