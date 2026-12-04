/* ==========================================================================
   Database Systems — 90 Questions: Topics 1, 2, 3 (Ch 1 & Ch 2 s1-s2)
   90 câu (C1: 20, C2: 30, C3: 40) · Chuẩn đề EN + dịch VI + Giải thích
   ========================================================================== */

window.DB_Q_CH1_2 = [
  // ==================== CHUYÊN ĐỀ 1 (20 CÂU: C1 Introduction) ====================
  {
    id: "db_c1_01", ch: 1, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which level of data abstraction is the lowest level and describes HOW the data are actually stored?",
    promptVi: "Mức trừu tượng dữ liệu nào là mức thấp nhất và mô tả dữ liệu thực sự được lưu trữ NHƯ THẾ NÀO?",
    optionsEn: ["Physical level", "Logical level", "View level", "Conceptual view"],
    optionsVi: ["Mức vật lý (Physical level)", "Mức logic (Logical level)", "Mức khung nhìn (View level)", "Khung nhìn khái niệm"],
    answer: 0,
    explain: "Theo Slide 20-21 Chapter 1: Physical level là mức thấp nhất mô tả HOW data are stored; Logical level mô tả WHAT data are stored; View level là mức cao nhất.",
    ref: "Chapter1_Introduction.pdf · Slide 20–21"
  },
  {
    id: "db_c1_02", ch: 1, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which level of data abstraction describes WHAT data are stored in the database and what relationships exist among those data?",
    promptVi: "Mức trừu tượng dữ liệu nào mô tả DỮ LIỆU GÌ được lưu trữ trong CSDL và mối quan hệ giữa các dữ liệu đó?",
    optionsEn: ["Physical level", "Logical level", "View level", "Storage level"],
    optionsVi: ["Mức vật lý", "Mức logic (Logical level)", "Mức khung nhìn", "Mức lưu trữ"],
    answer: 1,
    explain: "Logical level mô tả 'what data are stored' và quan hệ giữa chúng (ví dụ khai báo record instructor gồm 4 trường).",
    ref: "Chapter1_Introduction.pdf · Slide 20–21"
  },
  {
    id: "db_c1_03", ch: 1, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which level of data abstraction can hide sensitive information (such as an employee's salary) for security purposes?",
    promptVi: "Mức trừu tượng nào có thể ẩn thông tin nhạy cảm (như lương nhân viên) vì mục đích bảo mật?",
    optionsEn: ["Physical level", "Logical level", "View level", "File system level"],
    optionsVi: ["Mức vật lý", "Mức logic", "Mức khung nhìn (View level)", "Mức hệ thống tập tin"],
    answer: 2,
    explain: "View level là mức cao nhất, chỉ cho phép nhìn thấy một phần CSDL và giúp ẩn dữ liệu nhạy cảm như salary.",
    ref: "Chapter1_Introduction.pdf · Slide 21"
  },
  {
    id: "db_c1_04", ch: 1, kind: "theory", diff: "easy", hot: false,
    promptEn: "In the early days, storing information in multiple file formats leading to duplication of information in different files is known as:",
    promptVi: "Thời kỳ đầu, việc lưu thông tin ở nhiều định dạng tập tin khác nhau gây trùng lặp dữ liệu giữa các file được gọi là:",
    optionsEn: ["Atomicity of updates", "Concurrent access", "Data abstraction", "Data redundancy and inconsistency"],
    optionsVi: ["Tính nguyên tố khi cập nhật", "Truy cập đồng thời", "Trừu tượng hóa dữ liệu", "Dư thừa và không nhất quán dữ liệu"],
    answer: 3,
    explain: "Data redundancy & inconsistency là nhược điểm đầu tiên của file-based system khi dữ liệu trùng lặp ở nhiều định dạng file.",
    ref: "Chapter1_Introduction.pdf · Slide 13"
  },
  {
    id: "db_c1_05", ch: 1, kind: "theory", diff: "medium", hot: false,
    promptEn: "In a traditional file-based system, why is it hard to add or change integrity constraints such as 'account balance > 0'?",
    promptVi: "Trong hệ thống hướng tập tin truyền thống, vì sao khó thêm mới hoặc sửa đổi các ràng buộc toàn vẹn như 'account balance > 0'?",
    optionsEn: [
      "Constraints become buried in program code rather than stated explicitly",
      "Files do not allow numeric values",
      "The operating system automatically deletes constraints",
      "Only one user can open a file at a time"
    ],
    optionsVi: [
      "Các ràng buộc bị 'chôn' (buried) cứng bên trong mã nguồn chương trình thay vì khai báo tường minh",
      "Tập tin không cho phép lưu giá trị số",
      "Hệ điều hành tự động xóa các ràng buộc",
      "Mỗi lần chỉ một người dùng mở được file"
    ],
    answer: 0,
    explain: "Slide 13 ghi rõ: Integrity constraints become 'buried' in program code rather than being stated explicitly.",
    ref: "Chapter1_Introduction.pdf · Slide 13"
  },
  {
    id: "db_c1_06", ch: 1, kind: "theory", diff: "medium", hot: false,
    promptEn: "A bank funds transfer failing halfway—deducting money from one account without crediting the other—violates which database property?",
    promptVi: "Giao dịch chuyển tiền ngân hàng bị lỗi giữa chừng — trừ tiền tài khoản này nhưng chưa cộng sang tài khoản kia — vi phạm tính chất nào?",
    optionsEn: ["Data isolation", "Atomicity of updates", "Data abstraction", "Hierarchical modeling"],
    optionsVi: ["Cô lập dữ liệu", "Tính nguyên tố của thao tác cập nhật (Atomicity of updates)", "Trừu tượng hóa dữ liệu", "Mô hình phân cấp"],
    answer: 1,
    explain: "Atomicity of updates: một cập nhật lớn phải hoàn tất toàn bộ hoặc không xảy ra gì cả (either complete or not happen at all).",
    ref: "Chapter1_Introduction.pdf · Slide 14"
  },
  {
    id: "db_c1_07", ch: 1, kind: "theory", diff: "medium", hot: false,
    promptEn: "Two people reading the same balance ($100) and withdrawing $50 each at the exact same time, leaving an incorrect final balance, illustrates:",
    promptVi: "Hai người cùng lúc đọc số dư $100 và rút mỗi người $50 dẫn đến số dư cuối sai lệch minh họa cho vấn đề nào?",
    optionsEn: ["Data isolation", "Difficulty in accessing data", "Uncontrolled concurrent access", "Logical data abstraction"],
    optionsVi: ["Cô lập dữ liệu", "Khó khăn khi truy cập dữ liệu", "Truy cập đồng thời không được kiểm soát", "Trừu tượng mức logic"],
    answer: 2,
    explain: "Slide 14 dùng đúng ví dụ hai người cùng rút $50 từ số dư $100 để minh họa lỗi Uncontrolled concurrent accesses.",
    ref: "Chapter1_Introduction.pdf · Slide 14"
  },
  {
    id: "db_c1_08", ch: 1, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which data model uses a collection of tables to represent both data and the relationships among those data?",
    promptVi: "Mô hình dữ liệu nào sử dụng tập hợp các bảng để biểu diễn cả dữ liệu lẫn mối quan hệ giữa chúng?",
    optionsEn: ["Hierarchical model", "Network model", "Semi-structured (XML) model", "Relational model"],
    optionsVi: ["Mô hình phân cấp", "Mô hình mạng", "Mô hình bán cấu trúc (XML)", "Mô hình quan hệ (Relational model)"],
    answer: 3,
    explain: "Relational model biểu diễn dữ liệu và quan hệ bằng tập hợp các bảng (tables / relations).",
    ref: "Chapter1_Introduction.pdf · Slide 18–19"
  },
  {
    id: "db_c1_09", ch: 1, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which data model is noted in Chapter 1 as being used 'mainly for database design'?",
    promptVi: "Mô hình dữ liệu nào được ghi chú trong Chương 1 là dùng 'chủ yếu cho thiết kế cơ sở dữ liệu'?",
    optionsEn: ["Entity-Relationship (ER) data model", "Network model", "Hierarchical model", "Object-oriented model"],
    optionsVi: ["Mô hình Thực thể – Mối quan hệ (ER)", "Mô hình mạng", "Mô hình phân cấp", "Mô hình hướng đối tượng"],
    answer: 0,
    explain: "Slide 17 ghi: 'Entity-Relationship data model (mainly for database design)'.",
    ref: "Chapter1_Introduction.pdf · Slide 17"
  },
  {
    id: "db_c1_10", ch: 1, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which two older data models are mentioned in Chapter 1 slides as predecessors before the relational model?",
    promptVi: "Hai mô hình dữ liệu cũ nào được nhắc tới trong slide Chương 1?",
    optionsEn: ["XML and JSON models", "Network model and Hierarchical model", "ER and UML models", "Object and Document models"],
    optionsVi: ["Mô hình XML và JSON", "Mô hình mạng (Network) và Mô hình phân cấp (Hierarchical)", "Mô hình ER và UML", "Mô hình đối tượng và tài liệu"],
    answer: 1,
    explain: "Slide 17 liệt kê mục 'Other older models: Network model, Hierarchical model'.",
    ref: "Chapter1_Introduction.pdf · Slide 17"
  },
  {
    id: "db_c1_11", ch: 1, kind: "theory", diff: "easy", hot: false,
    promptEn: "In Chapter 1, XML is given as an example of which type of data model?",
    promptVi: "Trong Chương 1, XML được đưa ra làm ví dụ cho loại mô hình dữ liệu nào?",
    optionsEn: ["Relational data model", "Object-based data model", "Semi-structured data model", "Hierarchical model"],
    optionsVi: ["Mô hình quan hệ", "Mô hình hướng đối tượng", "Mô hình dữ liệu bán cấu trúc (Semi-structured)", "Mô hình phân cấp"],
    answer: 2,
    explain: "Slide 17 ghi rõ: 'Semi-structured data model (XML)'.",
    ref: "Chapter1_Introduction.pdf · Slide 17"
  },
  {
    id: "db_c1_12", ch: 1, kind: "theory", diff: "easy", hot: false,
    promptEn: "What is a DBMS (Database Management System)?",
    promptVi: "DBMS (Hệ quản trị cơ sở dữ liệu) là gì?",
    optionsEn: [
      "A hardware device used to format hard drives",
      "A single static spreadsheet saved on disk",
      "A network router linking client machines",
      "A special software application that interacts with the user, other applications, and the database itself to capture and analyze data"
    ],
    optionsVi: [
      "Thiết bị phần cứng dùng để định dạng ổ cứng",
      "Một bảng tính tĩnh duy nhất lưu trên đĩa",
      "Bộ định tuyến mạng kết nối máy khách",
      "Phần mềm đặc biệt tương tác với người dùng, ứng dụng khác và chính CSDL để thu thập và phân tích dữ liệu"
    ],
    answer: 3,
    explain: "Định nghĩa nguyên văn từ Slide 7 Chapter 1 về DBMS.",
    ref: "Chapter1_Introduction.pdf · Slide 7"
  },
  {
    id: "db_c1_13", ch: 1, kind: "theory", diff: "medium", hot: false,
    promptEn: "Which of the following is NOT listed as an advantage/purpose of a DBMS in Chapter 1?",
    promptVi: "Điều nào sau đây KHÔNG phải mục đích/ưu điểm của DBMS được nêu ở Chương 1?",
    optionsEn: [
      "Guaranteed zero need for database design",
      "Provides simultaneous access to multiple users",
      "Delimits access for different users",
      "Prevents data from loss and stores data properly"
    ],
    optionsVi: [
      "Đảm bảo không cần bước thiết kế CSDL",
      "Cung cấp khả năng truy cập đồng thời cho nhiều người dùng",
      "Giới hạn/phân quyền truy cập cho từng người dùng",
      "Ngăn ngừa mất mát dữ liệu và lưu trữ đúng cách"
    ],
    answer: 0,
    explain: "DBMS giúp lưu đúng cách, truy cập đồng thời, giới hạn quyền, chống mất dữ liệu — vẫn rất cần thiết kế CSDL bài bản.",
    ref: "Chapter1_Introduction.pdf · Slide 8–9"
  },
  {
    id: "db_c1_14", ch: 1, kind: "theory", diff: "easy", hot: false,
    promptEn: "In the Relational Model shown in Chapter 1, what are 'tables' also called?",
    promptVi: "Trong Mô hình Quan hệ ở Chương 1, các 'bảng' (tables) còn được gọi là gì?",
    optionsEn: ["Tuples", "Relations", "Domains", "Schemas"],
    optionsVi: ["Bộ (Tuples)", "Quan hệ (Relations)", "Miền giá trị (Domains)", "Lược đồ (Schemas)"],
    answer: 1,
    explain: "Slide 19 ghi: 'Tables are also known as relations.'",
    ref: "Chapter1_Introduction.pdf · Slide 19"
  },
  {
    id: "db_c1_15", ch: 1, kind: "theory", diff: "medium", hot: false,
    promptEn: "In a file-based system, what does 'Data isolation' mean?",
    promptVi: "Trong hệ thống tập tin, 'Data isolation' (sự cô lập dữ liệu) có nghĩa là gì?",
    optionsEn: [
      "Every file is encrypted with a separate key",
      "The database cannot run offline",
      "Data are scattered across multiple files in various formats, making it hard to write programs to retrieve them",
      "Only administrators can edit records"
    ],
    optionsVi: [
      "Mỗi file được mã hóa bằng khóa riêng",
      "CSDL không thể chạy ngoại tuyến",
      "Dữ liệu nằm rải rác trong nhiều tập tin với nhiều định dạng khác nhau, khó tổng hợp truy xuất",
      "Chỉ quản trị viên mới được sửa bản ghi"
    ],
    answer: 2,
    explain: "Data isolation = Multiple files and formats scattered across the system (Slide 13).",
    ref: "Chapter1_Introduction.pdf · Slide 13"
  },
  {
    id: "db_c1_16", ch: 1, kind: "theory", diff: "medium", hot: false,
    promptEn: "In a file-based system, if management requests a brand-new report that was not anticipated earlier, what happens?",
    promptVi: "Trong hệ thống hướng tập tin, nếu quản lý yêu cầu một thống kê mới chưa có sẵn từ trước, điều gì xảy ra?",
    optionsEn: [
      "Any user can generate it instantly without coding",
      "The file system converts it into XML automatically",
      "The operating system caches it in a View level",
      "A programmer must write a new application program to carry out that new task (Difficulty in accessing data)"
    ],
    optionsVi: [
      "Mọi người dùng đều tự tạo được ngay không cần code",
      "Hệ thống tập tin tự chuyển sang XML",
      "Hệ điều hành tự tạo View level",
      "Lập trình viên phải viết thêm một chương trình ứng dụng mới cho tác vụ mới đó (Difficulty in accessing data)"
    ],
    answer: 3,
    explain: "Slide 13 mục Difficulty in accessing data: 'Need to write a new program to carry out each new task'.",
    ref: "Chapter1_Introduction.pdf · Slide 13"
  },
  {
    id: "db_c1_17", ch: 1, kind: "theory", diff: "easy", hot: false,
    promptEn: "What is a 'data model' according to Chapter 1?",
    promptVi: "Theo Chương 1, 'mô hình dữ liệu' (data model) là gì?",
    optionsEn: [
      "A collection of conceptual tools for describing data, data relationships, data semantics, and consistency constraints",
      "A physical hard drive partition layout",
      "A client GUI tool for typing SQL",
      "A backup archive file (.bak)"
    ],
    optionsVi: [
      "Tập hợp các công cụ khái niệm để mô tả dữ liệu, mối quan hệ dữ liệu, ngữ nghĩa và các ràng buộc nhất quán",
      "Bố cục phân vùng ổ đĩa cứng vật lý",
      "Giao diện máy khách để gõ SQL",
      "Tập tin sao lưu dự phòng (.bak)"
    ],
    answer: 0,
    explain: "Slide 16: 'Data model: a collection of conceptual tools for describing data, data relationships, data semantics, consistency constraints.'",
    ref: "Chapter1_Introduction.pdf · Slide 16"
  },
  {
    id: "db_c1_18", ch: 1, kind: "theory", diff: "medium", hot: false,
    promptEn: "In the RDBMS architecture demo in Chapter 1, Microsoft SQL Server 2014 Express acts as the _____, while SSMS acts as the _____.",
    promptVi: "Trong phần cài đặt RDBMS minh họa ở Chương 1, SQL Server 2014 Express đóng vai trò _____, còn SSMS đóng vai trò _____.",
    optionsEn: ["Client; Server", "RDBMS Server; Client application for querying data", "View level; Physical level", "File system; Operating system"],
    optionsVi: ["Client; Server", "RDBMS Server; Ứng dụng Client để truy vấn dữ liệu", "View level; Physical level", "Hệ thống tập tin; Hệ điều hành"],
    answer: 1,
    explain: "Slide 23: Install RDBMS Server (MS SQL Server 2014 Express) & Install client application for querying data (MS SQL Server Management Studio - SSMS).",
    ref: "Chapter1_Introduction.pdf · Slide 23"
  },
  {
    id: "db_c1_19", ch: 1, kind: "theory", diff: "medium", hot: false,
    promptEn: "Which statement is TRUE regarding the three levels of data abstraction?",
    promptVi: "Phát biểu nào ĐÚNG về 3 mức trừu tượng dữ liệu?",
    optionsEn: [
      "A database can have only one View level schema",
      "Physical level is the highest level of abstraction",
      "A database system may provide many views for the same underlying database",
      "Logical level exposes raw disk block addresses to end users"
    ],
    optionsVi: [
      "Một CSDL chỉ có duy nhất một khung nhìn (View)",
      "Physical level là mức trừu tượng cao nhất",
      "Hệ thống có thể cung cấp nhiều View khác nhau cho cùng một CSDL",
      "Logical level hiển thị địa chỉ block ổ đĩa cho người dùng cuối"
    ],
    answer: 2,
    explain: "Slide 21: 'The system may provide many views for the same database.'",
    ref: "Chapter1_Introduction.pdf · Slide 21"
  },
  {
    id: "db_c1_20", ch: 1, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which of the following is NOT one of the DBMS software examples mentioned in Chapter 1?",
    promptVi: "Phần mềm nào sau đây KHÔNG nằm trong danh sách ví dụ DBMS phổ biến ở Chương 1 (hay chỉ là tên công cụ/ngôn ngữ)?",
    optionsEn: ["MySQL", "PostgreSQL", "MongoDB", "HTML5"],
    optionsVi: ["MySQL", "PostgreSQL", "MongoDB", "HTML5"],
    answer: 3,
    explain: "Slide 7–9 liệt kê Oracle, MySQL, MongoDB, SQL Server, MariaDB, PostgreSQL, MS Access, IBM DB2; không có HTML5.",
    ref: "Chapter1_Introduction.pdf · Slide 7–9"
  },

  // ==================== CHUYÊN ĐỀ 2 (30 CÂU: ER & EER Model) ====================
  {
    id: "db_c2_01", ch: 2, kind: "theory", diff: "easy", hot: false,
    promptEn: "During which phase of database design is the Entity-Relationship Model (ERM) created, independent of any specific DBMS?",
    promptVi: "Trong quy trình thiết kế CSDL, mô hình Thực thể – Quan hệ (ERM) được tạo ra ở pha nào (độc lập với DBMS cụ thể)?",
    optionsEn: ["Conceptual database design (High-level design)", "Logical database design", "Physical database design", "SQL indexing phase"],
    optionsVi: ["Thiết kế mức khái niệm (Conceptual / High-level design)", "Thiết kế mức logic", "Thiết kế mức vật lý", "Pha đánh chỉ mục SQL"],
    answer: 0,
    explain: "Conceptual design xây dựng mô hình ER độc lập hoàn toàn với phần mềm DBMS cụ thể nào sẽ chọn sau này.",
    ref: "Chapter2_session1.pdf · Slide 3–4"
  },
  {
    id: "db_c2_02", ch: 2, kind: "theory", diff: "medium", hot: false,
    promptEn: "Mapping the ER diagram to relational schemas and applying Normalization belong to which phase of database design?",
    promptVi: "Chuyển đổi sơ đồ ER sang lược đồ quan hệ và thực hiện Chuẩn hóa (Normalization) thuộc pha nào?",
    optionsEn: ["Requirements collection", "Logical design (Low-level design)", "Conceptual design", "Physical disk formatting"],
    optionsVi: ["Thu thập yêu cầu", "Thiết kế logic (Logical design)", "Thiết kế khái niệm", "Định dạng đĩa vật lý"],
    answer: 1,
    explain: "Slide 4–5: Low-level design gồm Logical design (chọn DBMS, map ER sang Relational, chuẩn hóa) và Physical design.",
    ref: "Chapter2_session1.pdf · Slide 4–5"
  },
  {
    id: "db_c2_03", ch: 2, kind: "theory", diff: "easy", hot: true,
    promptEn: "Which type of entity depends on another entity (its identifying owner) for its existence and has no complete primary identifier of its own?",
    promptVi: "Loại thực thể nào có sự tồn tại phụ thuộc vào một thực thể chủ khác và không có định danh đầy đủ riêng?",
    optionsEn: ["Strong entity", "Regular entity", "Weak entity", "Associative supertype"],
    optionsVi: ["Thực thể mạnh (Strong entity)", "Thực thể thông thường", "Thực thể yếu (Weak entity)", "Siêu kiểu liên kết"],
    answer: 2,
    explain: "Weak entity phụ thuộc thực thể chủ (Identifying owner) và chỉ có khóa bộ phận (Partial identifier).",
    ref: "Chapter2_session1.pdf · Slide 7–10"
  },
  {
    id: "db_c2_04", ch: 2, kind: "theory", diff: "medium", hot: true,
    promptEn: "In an ER diagram, how are a weak entity's partial identifier and its identifying relationship typically drawn?",
    promptVi: "Trong sơ đồ ER, khóa bộ phận (partial identifier) của thực thể yếu và quan hệ xác định (identifying relationship) được vẽ thế nào?",
    optionsEn: [
      "Dotted underline and dashed line",
      "Solid single underline and single line",
      "No underline and arrow",
      "Double underline (partial identifier) and double-lined diamond/line (identifying relationship)"
    ],
    optionsVi: [
      "Gạch chân đứt nét và đường nét đứt",
      "Gạch chân đơn và đường nét đơn",
      "Không gạch chân và mũi tên",
      "Gạch chân kép (khóa bộ phận) và hình thoi/đường nét đôi (quan hệ xác định)"
    ],
    answer: 3,
    explain: "Slide 7–9: Thực thể yếu có partial identifier gạch chân kép (double underline) và quan hệ xác định vẽ nét đôi.",
    ref: "Chapter2_session1.pdf · Slide 7–10"
  },
  {
    id: "db_c2_05", ch: 2, kind: "theory", diff: "easy", hot: true,
    promptEn: "Which attribute type can hold MORE THAN ONE value simultaneously for a single entity instance (e.g., Foreign Languages, Phone Numbers, Authors)?",
    promptVi: "Loại thuộc tính nào có thể chứa NHIỀU HƠN MỘT giá trị cùng lúc cho một thực thể (VD: Ngoại ngữ, SĐT, Tác giả)?",
    optionsEn: ["Multivalued attribute", "Derived attribute", "Composite attribute", "Simple identifier"],
    optionsVi: ["Thuộc tính đa trị (Multivalued attribute)", "Thuộc tính suy diễn", "Thuộc tính phức hợp", "Định danh đơn"],
    answer: 0,
    explain: "Multivalued attribute (ký hiệu { } hoặc hoa thị * trong Note) cho phép 1 thực thể có nhiều giá trị — rất hay thi!",
    ref: "Chapter2_session1.pdf · Slide 11–18 & Note"
  },
  {
    id: "db_c2_06", ch: 2, kind: "theory", diff: "easy", hot: true,
    promptEn: "An attribute such as 'Address' (Street, City, State) or 'FullName' (First, Middle, Last) that can be subdivided into smaller components is called:",
    promptVi: "Thuộc tính như 'Address' (Đường, Thành phố, Bang) hoặc 'Họ tên' có thể tách thành các thành phần nhỏ hơn gọi là:",
    optionsEn: ["Derived attribute", "Composite attribute", "Multivalued attribute", "Optional attribute"],
    optionsVi: ["Thuộc tính suy diễn", "Thuộc tính phức hợp (Composite attribute)", "Thuộc tính đa trị", "Thuộc tính tùy chọn"],
    answer: 1,
    explain: "Composite attribute tách nhỏ được thành các Simple attributes; Note 16/10 dặn sang RD cần tách họ tên để sắp xếp được.",
    ref: "Chapter2_session1.pdf · Slide 12–14 & Note 16/10"
  },
  {
    id: "db_c2_07", ch: 2, kind: "theory", diff: "easy", hot: false,
    promptEn: "An attribute like 'Age' or 'YearsEmployed' whose value is computed from 'DateOfBirth' or 'DateHired' is called:",
    promptVi: "Thuộc tính như 'Tuổi' hay 'Số năm công tác' được tính toán từ 'Ngày sinh' hoặc 'Ngày vào làm' gọi là:",
    optionsEn: ["Composite attribute", "Multivalued attribute", "Derived attribute", "Required identifier"],
    optionsVi: ["Thuộc tính phức hợp", "Thuộc tính đa trị", "Thuộc tính suy diễn (Derived attribute)", "Định danh bắt buộc"],
    answer: 2,
    explain: "Derived attribute (vẽ hình elip nét đứt) có giá trị suy ra từ thuộc tính khác đã lưu (Stored attribute).",
    ref: "Chapter2_session1.pdf · Slide 18–20"
  },
  {
    id: "db_c2_08", ch: 2, kind: "theory", diff: "medium", hot: true,
    promptEn: "According to the lecturer's note (16/10), why should a composite attribute like 'FullName' be split into FirstName and LastName when moving to the Relational Model?",
    promptVi: "Theo ghi chú buổi giảng 16/10, vì sao thuộc tính phức hợp 'Họ tên' dù chấp nhận ở ERD nhưng sang Mô hình Quan hệ (RD) nên tách ra?",
    optionsEn: [
      "Relational databases forbid storing spaces in strings",
      "FullName is always a primary key",
      "SQL cannot query single string columns",
      "To enable accurate sorting and searching by first/last name"
    ],
    optionsVi: [
      "CSDL quan hệ cấm dấu cách trong chuỗi",
      "Họ tên luôn là khóa chính",
      "SQL không truy vấn được cột chuỗi đơn",
      "Để dễ dàng sắp xếp (sort) và tìm kiếm chính xác theo tên hoặc họ"
    ],
    answer: 3,
    explain: "Note 16/10: 'Phải tách họ tên để sắp xếp được, mô hình ERD còn chấp nhận được nhưng sang RD phải tách ra.'",
    ref: "Note buổi 16/10 & Chapter2_session1"
  },
  {
    id: "db_c2_09", ch: 2, kind: "theory", diff: "easy", hot: false,
    promptEn: "What is the 'degree' of a relationship in an ER Model?",
    promptVi: "'Bậc' (Degree) của một mối quan hệ trong mô hình ER là gì?",
    optionsEn: [
      "The number of entity types that participate in the relationship",
      "The number of rows in a table",
      "The number of attributes of an entity",
      "The maximum cardinality"
    ],
    optionsVi: [
      "Số lượng tập thực thể tham gia vào mối quan hệ đó (Unary=1, Binary=2, Ternary=3)",
      "Số dòng trong một bảng",
      "Số thuộc tính của thực thể",
      "Bản số tối đa"
    ],
    answer: 0,
    explain: "Phân biệt: Degree của relationship trong ER = số thực thể tham gia; còn Degree của Relation (bảng) trong RD = số cột!",
    ref: "Chapter2_session1.pdf · Slide 24–25"
  },
  {
    id: "db_c2_10", ch: 2, kind: "theory", diff: "easy", hot: false,
    promptEn: "A relationship between instances of a SINGLE entity type (such as 'EMPLOYEE manages EMPLOYEE') is called:",
    promptVi: "Mối quan hệ xảy ra giữa các cá thể trong CÙNG MỘT tập thực thể (VD: 'NHÂN VIÊN quản lý NHÂN VIÊN') gọi là:",
    optionsEn: ["Binary relationship", "Unary (Recursive) relationship", "Ternary relationship", "Weak relationship"],
    optionsVi: ["Quan hệ nhị phân", "Quan hệ đơn phân / đệ quy (Unary / Recursive)", "Quan hệ tam phân", "Quan hệ yếu"],
    answer: 1,
    explain: "Unary / Recursive relationship có bậc = 1 (liên kết trên cùng một tập thực thể).",
    ref: "Chapter2_session1.pdf · Slide 25"
  },
  {
    id: "db_c2_11", ch: 2, kind: "theory", diff: "medium", hot: true,
    promptEn: "In participation/optionality constraints, what does 'Mandatory participation' (minimum cardinality = 1) mean?",
    promptVi: "Trong ràng buộc tham gia, 'Mandatory participation' (bản số tối thiểu = 1) có nghĩa là gì?",
    optionsEn: [
      "An entity instance can exist without participating in the relationship",
      "An entity can connect to at most one instance",
      "Every instance of the entity MUST participate in at least one relationship instance",
      "The relationship must be M:N"
    ],
    optionsVi: [
      "Thực thể có thể tồn tại mà không cần tham gia quan hệ",
      "Thực thể chỉ nối tối đa 1 cá thể",
      "Mỗi cá thể của thực thể BẮT BUỘC phải tham gia ít nhất 1 liên kết trong mối quan hệ",
      "Mối quan hệ bắt buộc là M:N"
    ],
    answer: 2,
    explain: "Mandatory = min cardinality ≥ 1 (không cho phép NULL nếu dùng FK cho mối quan hệ đó); Optional = min cardinality = 0.",
    ref: "Chapter2_session1.pdf · Slide 28–31"
  },
  {
    id: "db_c2_12", ch: 2, kind: "theory", diff: "medium", hot: true,
    promptEn: "In an EER diagram, what does the 'Disjoint (d)' constraint mean for a Supertype/Subtype hierarchy?",
    promptVi: "Trong sơ đồ EER, ràng buộc 'Disjoint (d)' cho phân cấp Supertype/Subtype có nghĩa là gì?",
    optionsEn: [
      "Each supertype instance can belong to multiple subtypes at once",
      "A supertype cannot have any attributes",
      "All subtypes are optional entities",
      "Each entity instance of the supertype can appear in AT MOST ONE of the subtypes"
    ],
    optionsVi: [
      "Mỗi cá thể cha có thể thuộc nhiều lớp con cùng lúc",
      "Lớp cha không được có thuộc tính",
      "Mọi lớp con đều là thực thể tùy chọn",
      "Mỗi cá thể của lớp cha chỉ có thể thuộc TỐI ĐA MỘT lớp con (không giao nhau)"
    ],
    answer: 3,
    explain: "Disjoint ('d') = không chồng lấn (nonoverlapping): mỗi thực thể cha thuộc tối đa 1 subtype; đối lập là Overlapping ('o').",
    ref: "Chapter2_session1.pdf · Slide EER Constraints"
  },
  {
    id: "db_c2_13", ch: 2, kind: "theory", diff: "medium", hot: true,
    promptEn: "A university tracks PERSON who can belong to one, two, or all three of: EMPLOYEE, ALUMNUS, STUDENT. Which EER constraint applies here?",
    promptVi: "Một trường đại học quản lý PERSON sao cho một người có thể vừa là EMPLOYEE, vừa là ALUMNUS, vừa là STUDENT. Ràng buộc EER nào áp dụng?",
    optionsEn: ["Overlapping (o)", "Disjoint (d)", "Mandatory unary", "Partial non-inheritance"],
    optionsVi: ["Chồng lấn — Overlapping (o)", "Rời rạc — Disjoint (d)", "Đệ quy bắt buộc", "Không kế thừa từng phần"],
    answer: 0,
    explain: "Một thực thể cha thuộc nhiều hơn 1 lớp con cùng lúc -> ký hiệu Overlapping ('o').",
    ref: "Chapter2_session1.pdf · Slide EER Disjoint & Overlapping"
  },
  {
    id: "db_c2_14", ch: 2, kind: "theory", diff: "medium", hot: true,
    promptEn: "What is the difference between Total Specialization and Partial Specialization in EER?",
    promptVi: "Sự khác biệt giữa Total Specialization và Partial Specialization trong EER là gì?",
    optionsEn: [
      "Total allows zero subtypes; Partial requires at least two",
      "Total (double line) requires every supertype instance to belong to at least one subtype; Partial (single line) allows a supertype instance to belong to no subtype",
      "Total means Overlapping; Partial means Disjoint",
      "There is no difference"
    ],
    optionsVi: [
      "Total cho phép 0 lớp con; Partial yêu cầu ít nhất 2",
      "Total (nét đôi) bắt mọi cá thể cha phải thuộc ít nhất 1 lớp con; Partial (nét đơn) cho phép cá thể cha không thuộc lớp con nào",
      "Total là Overlapping; Partial là Disjoint",
      "Không có sự khác nhau"
    ],
    answer: 1,
    explain: "Slide EER Completeness: Total (PATIENT phải là Outpatient hoặc Resident) dùng nét đôi; Partial (VEHICLE có thể chẳng phải Car hay Truck) dùng nét đơn.",
    ref: "Chapter2_session1.pdf · Slide Completeness Constraints"
  },
  {
    id: "db_c2_15", ch: 2, kind: "theory", diff: "medium", hot: true,
    promptEn: "In an EER Supertype/Subtype model, what is a 'Subtype Discriminator'?",
    promptVi: "Trong mô hình Supertype/Subtype, 'Subtype Discriminator' là gì?",
    optionsEn: [
      "A relationship between two weak entities",
      "A derived attribute in the subtype",
      "An attribute in the supertype entity whose value determines the target subtype(s)",
      "A foreign key in the associative entity"
    ],
    optionsVi: [
      "Mối quan hệ giữa hai thực thể yếu",
      "Thuộc tính suy diễn ở lớp con",
      "Thuộc tính nằm trong thực thể cha (supertype) mà giá trị của nó xác định thực thể thuộc lớp con nào",
      "Khóa ngoại trong bảng trung gian"
    ],
    answer: 2,
    explain: "VD: thuộc tính Employee_Type ('H', 'S', 'C') trong EMPLOYEE xác định nhân viên thuộc HOURLY, SALARIED hay CONSULTANT.",
    ref: "Chapter2_session1.pdf · Slide Subtype Discriminator"
  },
  {
    id: "db_c2_16", ch: 2, kind: "theory", diff: "hard", hot: true,
    promptEn: "How is a Subtype Discriminator typically structured when the specialization rule is OVERLAPPING (e.g., PART can be both Manufactured and Purchased)?",
    promptVi: "Khi quy tắc phân loại là OVERLAPPING (VD: PART vừa có thể tự sản xuất vừa mua ngoài), Subtype Discriminator thường được thiết kế thế nào?",
    optionsEn: [
      "As a single string holding only one subtype name",
      "As a derived integer",
      "It is strictly forbidden to have a discriminator",
      "As a composite attribute with separate Boolean components (e.g., Manufactured? = Y/N, Purchased? = Y/N)"
    ],
    optionsVi: [
      "Dùng một chuỗi đơn chỉ chứa tên 1 lớp con",
      "Dùng một số nguyên suy diễn",
      "Bị cấm tuyệt đối không được dùng discriminator",
      "Dùng thuộc tính phức hợp gồm các thành phần Boolean riêng cho từng lớp con (VD: Manufactured? Y/N, Purchased? Y/N)"
    ],
    answer: 3,
    explain: "Slide Subtype discriminator (overlap rule) minh họa PART có Part Type gồm 2 thành phần Boolean độc lập Y/N.",
    ref: "Chapter2_session1.pdf · Slide Overlap Discriminator"
  },
  {
    id: "db_c2_17", ch: 2, kind: "theory", diff: "easy", hot: false,
    promptEn: "In EER, which statement about property inheritance is TRUE?",
    promptVi: "Trong mô hình EER, phát biểu nào sau đây về tính kế thừa là ĐÚNG?",
    optionsEn: [
      "An entity subtype inherits all attributes and relationships of its supertype",
      "A supertype inherits all unique attributes of its subtypes",
      "Subtypes cannot participate in relationships of their own",
      "Only strong attributes are inherited, not relationships"
    ],
    optionsVi: [
      "Mỗi thực thể con (subtype) kế thừa toàn bộ thuộc tính và mối quan hệ của thực thể cha (supertype)",
      "Thực thể cha kế thừa mọi thuộc tính riêng của con",
      "Thực thể con không thể có mối quan hệ riêng",
      "Chỉ kế thừa thuộc tính, không kế thừa mối quan hệ"
    ],
    answer: 0,
    explain: "Slide Supertype/Subtype: Subtype kế thừa cả thuộc tính lẫn quan hệ mức supertype, đồng thời có thể có thuộc tính & quan hệ riêng.",
    ref: "Chapter2_session1.pdf · Slide Supertype/Subtype"
  },
  {
    id: "db_c2_18", ch: 2, kind: "theory", diff: "easy", hot: false,
    promptEn: "When an EER diagram becomes too complex with many entities and relationships, what solution is recommended in Chapter 2 Session 1?",
    promptVi: "Khi sơ đồ EER quá lớn và rối với nhiều thực thể, giải pháp nào được đề xuất ở Chương 2 Session 1?",
    optionsEn: ["Delete half of the relationships", "Group related entities and relationships into Entity Clusters", "Merge all tables into 1NF", "Convert all binary relationships to unary"],
    optionsVi: ["Xóa bớt một nửa mối quan hệ", "Gom nhóm các thực thể và quan hệ liên quan thành Entity Clusters (Cụm thực thể)", "Gộp hết thành 1 bảng", "Đổi hết sang quan hệ đệ quy"],
    answer: 1,
    explain: "Entity Cluster gom một tập các entity type và relationship liên quan thành 1 thực thể trừu tượng cho sơ đồ dễ đọc hơn.",
    ref: "Chapter2_session1.pdf · Slide Entity Clusters"
  },
  {
    id: "db_c2_19", ch: 2, kind: "theory", diff: "easy", hot: false,
    promptEn: "In ERD naming conventions shown in Chapter 2 Session 1, an entity name is typically a _____, whereas a relationship name is typically a _____.",
    promptVi: "Theo quy ước đặt tên ERD trong Chương 2 Session 1, tên thực thể thường là _____, còn tên mối quan hệ thường là _____.",
    optionsEn: ["Verb; Noun", "Adjective; Adverb", "Noun; Verb / Verb phrase", "Number; Identifier"],
    optionsVi: ["Động từ; Danh từ", "Tính từ; Trạng từ", "Danh từ (Noun); Động từ (Verb)", "Số; Định danh"],
    answer: 2,
    explain: "Slide 8: Tên của entity là danh từ (Student, Movie, Course); tên relationship là động từ diễn tả hành động (teaches, manages, carries).",
    ref: "Chapter2_session1.pdf · Slide 8"
  },
  {
    id: "db_c2_20", ch: 2, kind: "theory", diff: "medium", hot: false,
    promptEn: "Which of the following is an example of a Ternary (degree = 3) relationship from the slides?",
    promptVi: "Ví dụ nào sau đây là mối quan hệ Tam phân (Ternary, bậc = 3) trên slide?",
    optionsEn: [
      "EMPLOYEE manages EMPLOYEE",
      "DEPARTMENT has EMPLOYEE",
      "EMPLOYEE works_on PROJECT",
      "VENDOR supplies PART to WAREHOUSE"
    ],
    optionsVi: [
      "NHÂN VIÊN quản lý NHÂN VIÊN",
      "PHÒNG BAN có NHÂN VIÊN",
      "NHÂN VIÊN làm việc trên DỰ ÁN",
      "NHÀ CUNG CẤP cung ứng PHỤ TÙNG tới KHO HÀNG (Vendor – Part – Warehouse)"
    ],
    answer: 3,
    explain: "Vendor – Part – Warehouse có 3 tập thực thể cùng tham gia 1 mối quan hệ (Ternary / n-ary); Employee-Employee là Unary.",
    ref: "Chapter2_session1 & session2 · Step 8"
  },
  {
    id: "db_c2_21", ch: 2, kind: "theory", diff: "medium", hot: true,
    promptEn: "A 'relationship attribute' (associative attribute) like 'Hours' or 'DateAssigned' typically belongs to which type of relationship in ERD?",
    promptVi: "Một thuộc tính gắn trên mối quan hệ (như 'Số giờ làm Hours' giữa Employee và Project) đặc trưng nhất cho loại quan hệ nào?",
    optionsEn: ["M:N (Many-to-Many) or n-ary relationships", "1:1 relationships only", "Unary 1:1 only", "Derived attributes only"],
    optionsVi: ["Quan hệ nhiều–nhiều (M:N) hoặc n-ngôi", "Chỉ quan hệ 1:1", "Chỉ đệ quy 1:1", "Chỉ thuộc tính suy diễn"],
    answer: 0,
    explain: "Thuộc tính mô tả chính sự kết hợp (VD Hours, DateCompleted) gắn trên M:N (sau này xuống bảng trung gian) hoặc 1:N (nhét vào bên N).",
    ref: "Chapter2_session1.pdf & Note 16/10"
  },
  {
    id: "db_c2_22", ch: 2, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which ERD notation is described in Chapter 2 Session 1 as best suited for conceptual design, and which one is implementation-oriented?",
    promptVi: "Hệ ký hiệu ERD nào phù hợp cho thiết kế khái niệm, và hệ nào thiên về cài đặt (implementation-oriented)?",
    optionsEn: [
      "Crow's Foot for conceptual; Chen for implementation",
      "Chen's original notation for conceptual design; Crow's Foot for implementation-oriented design",
      "SQL for conceptual; Python for implementation",
      "Both Chen and UML cannot model relationships"
    ],
    optionsVi: [
      "Crow's Foot cho khái niệm; Chen cho cài đặt",
      "Ký hiệu Chen cho thiết kế khái niệm; Crow's Foot thiên về cài đặt (Cài đặt CSDL)",
      "SQL cho khái niệm; Python cho cài đặt",
      "Cả Chen và UML đều không vẽ được quan hệ"
    ],
    answer: 1,
    explain: "Slide 6: Chen notation (conceptual), Crow's Foot notation (implementation-oriented), UML (used for both).",
    ref: "Chapter2_session1.pdf · Slide 6"
  },
  {
    id: "db_c2_23", ch: 2, kind: "theory", diff: "medium", hot: true,
    promptEn: "Consider: 'A patient MUST have recorded at least one history, and can have many; a patient history is recorded for one and only one patient.' What are the cardinalities and optionality?",
    promptVi: "Xét phát biểu trên slide: 'Một bệnh nhân PHẢI có ít nhất 1 lịch sử khám và có thể có nhiều; mỗi lịch sử khám thuộc về duy nhất 1 bệnh nhân.' Quan hệ là gì?",
    optionsEn: [
      "1:1 mandatory both sides",
      "M:N optional both sides",
      "1:N — Mandatory on Patient History side (each patient ≥1 history), Mandatory on Patient side (each history = 1 patient)",
      "0:1 optional on both sides"
    ],
    optionsVi: [
      "1:1 bắt buộc 2 đầu",
      "M:N tùy chọn 2 đầu",
      "1:N — Bắt buộc (Mandatory) ở cả hai phía (1..N từ Patient tới History, 1..1 ngược lại)",
      "0:1 tùy chọn 2 đầu"
    ],
    answer: 2,
    explain: "Ví dụ Ex1 trong slide Optional and Mandatory Participation: 'one and only one' (1..1) & 'at least one, can have many' (1..N).",
    ref: "Chapter2_session1.pdf · Slide Optional/Mandatory Ex1"
  },
  {
    id: "db_c2_24", ch: 2, kind: "theory", diff: "medium", hot: false,
    promptEn: "Consider Ex2 in the slides: 'A person is married to at most one other person, or may not be married at all.' What relationship is this?",
    promptVi: "Xét Ex2 trên slide: 'Một người kết hôn với tối đa một người khác, hoặc có thể chưa kết hôn.' Đây là quan hệ gì?",
    optionsEn: ["Mandatory 1:N binary", "Mandatory M:N ternary", "Weak entity identifying", "Optional 1:1 unary (recursive)"],
    optionsVi: ["Nhị phân 1:N bắt buộc", "Tam phân M:N bắt buộc", "Xác định thực thể yếu", "Đệ quy (Unary) 1:1 tùy chọn (Optional)"],
    answer: 3,
    explain: "Kết hôn trong cùng tập PERSON nên là Unary; 'tối đa 1 hoặc không có ai' là Optional 1:1 (0..1).",
    ref: "Chapter2_session1.pdf · Slide Optional/Mandatory Ex2"
  },
  {
    id: "db_c2_25", ch: 2, kind: "theory", diff: "medium", hot: true,
    promptEn: "According to Note 9/10 & 16/10, in a book management system where each book can have multiple authors (TacGia*), why is separating AUTHOR as its own entity better than storing 'TacGia*' as a multivalued attribute?",
    promptVi: "Theo Note 9/10 & 16/10, khi sách có nhiều tác giả (TacGia*), vì sao tách Tác giả thành một Thực thể độc lập liên kết M:N lại tốt hơn?",
    optionsEn: [
      "Avoids duplicating author info, keeps consistent naming/lookup, and handles extra author attributes cleanly without NULL/repeating groups",
      "Because ER diagrams forbid 2 entities",
      "So that authors become a weak entity with no name",
      "Because SQL cannot sort integers"
    ],
    optionsVi: [
      "Tránh trùng lặp dữ liệu, đồng bộ thống nhất thông tin tác giả và lưu được thêm thuộc tính riêng của tác giả mà không bị nhóm lặp/NULL",
      "Vì sơ đồ ER cấm có 2 thực thể",
      "Để biến tác giả thành thực thể yếu không có tên",
      "Vì SQL không sắp xếp được số nguyên"
    ],
    answer: 0,
    explain: "Thầy vẽ 3 cách trên bảng: Cách 3 tách thành thực thể riêng (TacGia / NgoaiNgu) liên kết M:N qua bảng trung gian là chuẩn nhất!",
    ref: "Note 9/10 & 16/10 (Ảnh bảng thầy chữa)"
  },
  {
    id: "db_c2_26", ch: 2, kind: "theory", diff: "easy", hot: false,
    promptEn: "What is the main difference between an 'Entity' and an 'Entity Type / Entity Set'?",
    promptVi: "Khác biệt chính giữa 'Entity' (Thực thể) và 'Entity Type / Entity Set' (Kiểu / Tập thực thể) là gì?",
    optionsEn: [
      "An Entity is a relationship; an Entity Type is an attribute",
      "An Entity Type is a collection of entities sharing common attributes, whereas an Entity is a single distinguishable instance",
      "Entity Types exist only in SQL; Entities exist only in Excel",
      "They are exact synonyms with no distinction"
    ],
    optionsVi: [
      "Entity là mối quan hệ; Entity Type là thuộc tính",
      "Entity Type là tập hợp các thực thể chung thuộc tính/đặc điểm; Entity là một cá thể cụ thể riêng biệt",
      "Entity Type chỉ có ở SQL; Entity chỉ có ở Excel",
      "Hai khái niệm giống hệt nhau"
    ],
    answer: 1,
    explain: "Slide 8: Entity = single person/place/object/event; Entity Type = collection of entities sharing common properties.",
    ref: "Chapter2_session1.pdf · Slide 8"
  },
  {
    id: "db_c2_27", ch: 2, kind: "theory", diff: "medium", hot: false,
    promptEn: "In EER, 'A vehicle could be a car, a truck, or neither' exemplifies which completeness rule?",
    promptVi: "Trong EER, câu 'Một phương tiện (Vehicle) có thể là Ô tô, Xe tải, hoặc không thuộc loại nào trong hai loại trên' minh họa quy tắc nào?",
    optionsEn: ["Total specialization", "Total overlapping", "Partial specialization", "Weak entity identification"],
    optionsVi: ["Chuyên biệt hóa toàn phần (Total)", "Chồng lấn toàn phần", "Chuyên biệt hóa bán phần (Partial specialization)", "Xác định thực thể yếu"],
    answer: 2,
    explain: "'or neither' (có thể không thuộc lớp con nào) là định nghĩa của Partial specialization (vẽ đường đơn từ supertype tới vòng tròn).",
    ref: "Chapter2_session1.pdf · Slide Completeness Constraints"
  },
  {
    id: "db_c2_28", ch: 2, kind: "theory", diff: "medium", hot: false,
    promptEn: "What is an 'Optional attribute' in an Entity Type?",
    promptVi: "'Optional attribute' (thuộc tính tùy chọn) trong một tập thực thể nghĩa là gì?",
    optionsEn: [
      "It is always the primary key",
      "It must be calculated from other attributes",
      "It can hold multiple comma-separated values",
      "An entity instance does not need to have a value for it (it may be NULL)"
    ],
    optionsVi: [
      "Nó luôn là khóa chính",
      "Nó bắt buộc phải tính từ cột khác",
      "Nó được chứa nhiều giá trị cách nhau bởi dấu phẩy",
      "Một cá thể thực thể không bắt buộc phải có giá trị cho thuộc tính này (có thể để NULL)"
    ],
    answer: 3,
    explain: "Required attribute bắt buộc có giá trị; Optional attribute được phép bỏ trống (NULL).",
    ref: "Chapter2_session1.pdf · Slide 11–12"
  },
  {
    id: "db_c2_29", ch: 2, kind: "theory", diff: "hard", hot: true,
    promptEn: "In the Weak Entity example `EMPLOYEE —<carries>— DEPENDENT`, which attribute of DEPENDENT is the partial identifier?",
    promptVi: "Trong ví dụ thực thể yếu `EMPLOYEE —<carries>— DEPENDENT`, thuộc tính nào của DEPENDENT đóng vai trò khóa bộ phận (partial identifier)?",
    optionsEn: ["Dependent Name / DependentID", "Employee ID", "Employee Salary", "Department Name"],
    optionsVi: ["Dependent Name / DependentID", "Employee ID", "Lương nhân viên", "Tên phòng ban"],
    answer: 0,
    explain: "Employee ID là PK của chủ (EMPLOYEE); Dependent Name / DependentID là partial identifier của DEPENDENT.",
    ref: "Chapter2_session1 & session2 · Step 2"
  },
  {
    id: "db_c2_30", ch: 2, kind: "theory", diff: "medium", hot: false,
    promptEn: "What are the 3 outputs/deliverables produced across Requirements Analysis, Conceptual Design, and Logical Design in order?",
    promptVi: "Ba đầu ra tạo thành theo đúng thứ tự của Phân tích yêu cầu → Thiết kế khái niệm → Thiết kế logic là gì?",
    optionsEn: [
      "SQL Tables → Requirements → ERD",
      "User Requirements Specification → ER/EER Diagram → Normalized Relational Schemas",
      "Physical Files → ER Diagram → Java Classes",
      "Normalized Schemas → User Requirements → Binary Data"
    ],
    optionsVi: [
      "Bảng SQL → Yêu cầu → ERD",
      "Đặc tả yêu cầu → Sơ đồ ER/EER → Lược đồ quan hệ đã chuẩn hóa",
      "Tập tin vật lý → Sơ đồ ER → Lớp Java",
      "Lược đồ chuẩn hóa → Yêu cầu → Dữ liệu nhị phân"
    ],
    answer: 1,
    explain: "Đúng thứ tự quy trình thiết kế CSDL trên Slide 2–5 Chapter 2 Session 1.",
    ref: "Chapter2_session1.pdf · Slide 2–5"
  },

  // ==================== CHUYÊN ĐỀ 3 (40 CÂU: Keys & 9-Step Mapping - RA RẤT NHIỀU) ====================
  {
    id: "db_c3_01", ch: 3, kind: "theory", diff: "easy", hot: true,
    promptEn: "In the Relational Model, what is a 'Candidate Key'?",
    promptVi: "Trong Mô hình Quan hệ, 'Candidate Key' (Khóa ứng viên) là gì?",
    optionsEn: [
      "Any set of attributes containing redundant columns",
      "An attribute referencing another table",
      "A minimal superkey — no proper subset of it is itself a superkey",
      "A key that allows NULL values"
    ],
    optionsVi: [
      "Tập thuộc tính bất kỳ có thể chứa cột thừa",
      "Thuộc tính tham chiếu sang bảng khác",
      "Một siêu khóa tối thiểu — không chứa bất kỳ tập con thực sự nào là siêu khóa (bỏ 1 cột là mất tính duy nhất)",
      "Khóa cho phép mang giá trị NULL"
    ],
    answer: 2,
    explain: "Định nghĩa chuẩn Slide 15 & Note 9/10: Candidate key là minimal superkey.",
    ref: "Chapter2_session2.pdf · Slide 15 & Note 9/10"
  },
  {
    id: "db_c3_02", ch: 3, kind: "theory", diff: "easy", hot: true,
    promptEn: "Which key is defined as any Candidate Key that was NOT chosen to be the Primary Key?",
    promptVi: "Loại khóa nào được định nghĩa là các Khóa ứng viên còn lại KHÔNG được chọn làm Khóa chính?",
    optionsEn: ["Superkey", "Foreign Key", "Composite Key", "Alternate Key (Secondary Key)"],
    optionsVi: ["Siêu khóa (Superkey)", "Khóa ngoại (Foreign Key)", "Khóa phức hợp (Composite Key)", "Khóa thay thế (Alternate Key / Secondary Key)"],
    answer: 3,
    explain: "Slide 16 & Note 9/10: Candidate Key = Primary Key + Alternate Key.",
    ref: "Chapter2_session2.pdf · Slide 16 & Note 9/10"
  },
  {
    id: "db_c3_03", ch: 3, kind: "code", diff: "medium", hot: true,
    promptEn: "Given `Student(StudentID, CCCD, Email, FullName, Major)` where `StudentID`, `CCCD`, and `Email` are each individually unique for every student. After picking `StudentID` as Primary Key, what is `{StudentID, FullName}`?",
    promptVi: "Cho bảng `Student(StudentID, CCCD, Email, FullName, Major)` với `StudentID`, `CCCD`, `Email` đều duy nhất cho từng SV. Nếu chọn `StudentID` làm Primary Key, thì `{StudentID, FullName}` là gì?",
    optionsEn: [
      "A Superkey (but NOT a Candidate Key)",
      "A Candidate Key",
      "An Alternate Key",
      "A Foreign Key"
    ],
    optionsVi: [
      "Một Siêu khóa (Superkey), KHÔNG phải Khóa ứng viên",
      "Một Khóa ứng viên (Candidate Key)",
      "Một Khóa thay thế (Alternate Key)",
      "Một Khóa ngoại (Foreign Key)"
    ],
    answer: 0,
    explain: "Bỏ FullName ra thì {StudentID} vẫn định danh duy nhất -> {StudentID, FullName} không tối thiểu -> chỉ là Superkey ('ổ khóa + dây thép' thầy ví dụ!).",
    ref: "Chapter2_session2.pdf · Slide 14–15 & Note 9/10"
  },
  {
    id: "db_c3_04", ch: 3, kind: "code", diff: "medium", hot: true,
    promptEn: "In the same `Student(StudentID, CCCD, Email, FullName, Major)` table with `StudentID` selected as Primary Key, what are `{CCCD}` and `{Email}` called?",
    promptVi: "Cũng trong bảng `Student` đó khi `StudentID` đã được chọn làm Primary Key, `{CCCD}` và `{Email}` được gọi là gì?",
    optionsEn: ["Composite Keys", "Alternate Keys", "Foreign Keys", "Non-unique Superkeys"],
    optionsVi: ["Khóa phức hợp", "Khóa thay thế (Alternate Keys)", "Khóa ngoại", "Siêu khóa không duy nhất"],
    answer: 1,
    explain: "Cả {CCCD} và {Email} đều là Candidate Key không được chọn làm PK -> trở thành Alternate Keys (thường đánh Index để tra cứu nhanh).",
    ref: "Chapter2_session2.pdf · Slide 16 & Note 9/10"
  },
  {
    id: "db_c3_05", ch: 3, kind: "theory", diff: "easy", hot: true,
    promptEn: "What is the relationship between Superkeys and Candidate Keys?",
    promptVi: "Mối quan hệ đúng giữa Tập Siêu khóa (Superkey) và Tập Khóa ứng viên (Candidate Key) là gì?",
    optionsEn: [
      "Every Superkey is a Candidate Key",
      "Candidate Keys and Superkeys are disjoint sets",
      "Every Candidate Key is a Superkey, but not every Superkey is a Candidate Key",
      "A table can have only one Superkey"
    ],
    optionsVi: [
      "Mọi Siêu khóa đều là Khóa ứng viên",
      "Khóa ứng viên và Siêu khóa tách rời nhau",
      "Mọi Khóa ứng viên đều là Siêu khóa (Candidate Key ⊆ Superkey), nhưng ngược lại không đúng",
      "Mỗi bảng chỉ có đúng 1 Siêu khóa"
    ],
    answer: 2,
    explain: "Superkey ⊃ Candidate Key = Primary Key + Alternate Key (Note 9/10).",
    ref: "Note 9/10 & Chapter2_session2.pdf · Slide 14–15"
  },
  {
    id: "db_c3_06", ch: 3, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which rule defines 'Entity Integrity' in a relational database?",
    promptVi: "Quy tắc nào định nghĩa 'Toàn vẹn thực thể' (Entity Integrity) trong CSDL quan hệ?",
    optionsEn: [
      "Foreign keys must never be NULL",
      "No table may have more than 5 columns",
      "Every column in a table must be unique",
      "In a base relation, no attribute of a Primary Key can be NULL (and PK values must be unique)"
    ],
    optionsVi: [
      "Khóa ngoại không bao giờ được NULL",
      "Không bảng nào quá 5 cột",
      "Mọi cột trong bảng đều phải duy nhất",
      "Không thuộc tính thành phần nào của Khóa chính (Primary Key) được phép mang giá trị NULL, và giá trị PK phải duy nhất"
    ],
    answer: 3,
    explain: "Slide 21–22: Entity Integrity yêu cầu PK phải duy nhất và kể cả khóa chính tổ hợp (OrderNo, ProductNo) cũng không phần nào được NULL.",
    ref: "Chapter2_session2.pdf · Slide 21–22"
  },
  {
    id: "db_c3_07", ch: 3, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which statement accurately defines 'Referential Integrity'?",
    promptVi: "Phát biểu nào định nghĩa chính xác 'Toàn vẹn tham chiếu' (Referential Integrity)?",
    optionsEn: [
      "If a Foreign Key exists in a relation, either its value must match a Primary Key value of a tuple in its home relation, OR it must be wholly NULL",
      "A Foreign Key can reference any random number even if it does not exist in the parent table",
      "A Foreign Key can never be NULL under any circumstance",
      "Every Primary Key must also be a Foreign Key"
    ],
    optionsVi: [
      "Mọi giá trị Foreign Key nếu khác NULL thì phải khớp với một giá trị Primary Key đang tồn tại ở bảng cha, HOẶC mang giá trị NULL hoàn toàn",
      "Khóa ngoại có thể chứa giá trị ngẫu nhiên chưa có ở bảng cha",
      "Khóa ngoại không bao giờ được NULL trong mọi tình huống",
      "Mọi Khóa chính đều bắt buộc là Khóa ngoại"
    ],
    answer: 0,
    explain: "Slide 23–26: FK không được trỏ 'mồ côi' tới bản ghi không tồn tại; nhưng được phép NULL nếu là quan hệ optional (như nhân viên chưa phân chi nhánh).",
    ref: "Chapter2_session2.pdf · Slide 23–26"
  },
  {
    id: "db_c3_08", ch: 3, kind: "theory", diff: "easy", hot: true,
    promptEn: "In the Relational Model, what do 'Degree' and 'Cardinality' of a relation mean?",
    promptVi: "Trong Mô hình Quan hệ, 'Degree' và 'Cardinality' của một bảng (relation) có nghĩa là gì?",
    optionsEn: [
      "Degree = number of rows; Cardinality = number of columns",
      "Degree = number of attributes (columns); Cardinality = number of tuples (rows)",
      "Degree = number of foreign keys; Cardinality = number of primary keys",
      "Both always equal 1"
    ],
    optionsVi: [
      "Degree = số dòng; Cardinality = số cột",
      "Degree = số thuộc tính (cột); Cardinality = số bộ (dòng dữ liệu)",
      "Degree = số khóa ngoại; Cardinality = số khóa chính",
      "Cả hai luôn bằng 1"
    ],
    answer: 1,
    explain: "Slide 25: Branch có 4 cột -> Degree = 4; có 5 dòng -> Cardinality = 5. Rất dễ nhớ nhầm ngược!",
    ref: "Chapter2_session2.pdf · Slide 25"
  },
  {
    id: "db_c3_09", ch: 3, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which of the following is NOT a property of a Relation in the Relational Model?",
    promptVi: "Điều nào sau đây KHÔNG phải tính chất của một Quan hệ (Relation)?",
    optionsEn: [
      "Each cell contains exactly one atomic value",
      "There are no duplicate tuples",
      "The ordering of tuples (rows) from top to bottom is strictly significant",
      "The ordering of attributes (columns) is insignificant"
    ],
    optionsVi: [
      "Mỗi ô chứa đúng một giá trị nguyên tử (atomic)",
      "Không có hai dòng (tuple) trùng nhau hoàn toàn",
      "Thứ tự các dòng từ trên xuống dưới mang ý nghĩa bắt buộc",
      "Thứ tự các cột không có ý nghĩa"
    ],
    answer: 2,
    explain: "Slide 3, 9: Thứ tự dòng (tuples) VÀ thứ tự cột (attributes) trong Relation đều KHÔNG quan trọng (insignificant).",
    ref: "Chapter2_session2.pdf · Slide 3, 9"
  },
  {
    id: "db_c3_10", ch: 3, kind: "theory", diff: "easy", hot: false,
    promptEn: "What does a 'NULL' value represent in a relational table?",
    promptVi: "Giá trị 'NULL' trong bảng quan hệ biểu thị điều gì?",
    optionsEn: ["Numeric zero (0)", "An empty string '' of length 0", "A syntax error in SQL", "A value that is currently unknown or does not apply / does not exist"],
    optionsVi: ["Số 0", "Chuỗi rỗng '' dài 0 ký tự", "Lỗi cú pháp SQL", "Giá trị chưa biết (unknown) hoặc không tồn tại / không áp dụng (does not exist)"],
    answer: 3,
    explain: "Slide 4: NULL ≠ 0 và NULL ≠ chuỗi rỗng; nó biểu thị unknown hoặc does not exist.",
    ref: "Chapter2_session2.pdf · Slide 4"
  },
  {
    id: "db_c3_11", ch: 3, kind: "theory", diff: "medium", hot: true,
    promptEn: "When selecting a Primary Key among multiple Candidate Keys, which criterion is strongly recommended by the slides and lecturer?",
    promptVi: "Khi chọn một Khóa chính từ các Khóa ứng viên, tiêu chí nào được slide và thầy nhấn mạnh nên chọn?",
    optionsEn: [
      "Choose an attribute whose value rarely or never changes (e.g., StudentID, SSN rather than address or mobile)",
      "Choose the column with the longest string value",
      "Choose a column that changes every week",
      "Choose a column that allows NULLs"
    ],
    optionsVi: [
      "Chọn thuộc tính có giá trị cố định hoặc cực kỳ ít thay đổi (VD: StudentID, SSN; tránh chọn address, mobile)",
      "Chọn cột có chuỗi dài nhất",
      "Chọn cột thay đổi mỗi tuần",
      "Chọn cột cho phép NULL"
    ],
    answer: 0,
    explain: "Slide 17 & Note 9/10: Chọn thuộc tính ổn định không/rất ít thay đổi (tránh mobile, address).",
    ref: "Chapter2_session2.pdf · Slide 17 & Note 9/10"
  },
  {
    id: "db_c3_12", ch: 3, kind: "theory", diff: "medium", hot: true,
    promptEn: "Step 2 (Weak Entity Mapping): How is the Primary Key of the relation created for a Weak Entity formed?",
    promptVi: "Step 2 (Mapping thực thể yếu): Khóa chính của bảng tạo ra cho thực thể yếu được hình thành như thế nào?",
    optionsEn: [
      "Only the partial key of the weak entity",
      "Combination of the Primary Key of the owner (strong) entity AND the partial key of the weak entity",
      "Only the owner entity's primary key without the partial key",
      "A new random integer independent of the owner"
    ],
    optionsVi: [
      "Chỉ lấy khóa bộ phận của thực thể yếu",
      "Kết hợp Khóa chính của thực thể chủ (strong owner) VÀ Khóa bộ phận (partial key) của thực thể yếu",
      "Chỉ lấy khóa chính của thực thể chủ mà bỏ qua khóa bộ phận",
      "Một số nguyên ngẫu nhiên không liên quan thực thể chủ"
    ],
    answer: 1,
    explain: "Slide 39–40 & Note: PK bảng yếu = (PK thực thể mạnh + Partial key), trong đó PK thực thể mạnh đồng thời là FK.",
    ref: "Chapter2_session2.pdf · Slide 39–40"
  },
  {
    id: "db_c3_13", ch: 3, kind: "code", diff: "hard", hot: true,
    promptEn: "Step 3 (Binary 1:1 Mapping — Case 2, Slide 46–47): Given `Employee` (mandatory participation) and `Contract` (optional participation, 0..1), following the slide rule 'Take the primary key from the mandatory end and add it to the optional end as a foreign key', where is the Foreign Key placed?",
    promptVi: "Step 3 (Quan hệ 1:1 — TH2, Slide 46–47): Quy tắc chuẩn ghi: 'Lấy khóa chính từ phía BẮT BUỘC (mandatory end) thêm vào phía TÙY CHỌN (optional end) làm khóa ngoại'. Trong ví dụ Slide 47 (`Employee` là mandatory, `Contract` là optional), khóa ngoại đặt ở đâu?",
    optionsEn: [
      "Always combine both tables into Contract",
      "Add ContractID* into Employee",
      "Add EmployeeID* as a Foreign Key inside Contract (the optional end)",
      "Create a 3rd associative table"
    ],
    optionsVi: [
      "Luôn gộp cả hai thành một bảng Contract",
      "Đem ContractID* bỏ vào bảng Employee",
      "Đem EmployeeID* (từ bên Mandatory) bỏ vào bảng Contract (bên Optional) làm Khóa ngoại",
      "Tạo thêm bảng thứ 3"
    ],
    answer: 2,
    explain: "Đúng nguyên văn Slide 46–47: 'Take the primary key from the mandatory end and add it to the optional end as a FK' -> Contract(..., EmployeeID*). Tuyệt đối không gộp ngược tránh sinh NULL.",
    ref: "Chapter2_session2.pdf · Slide 46–47 & Note 16/10"
  },
  {
    id: "db_c3_14", ch: 3, kind: "theory", diff: "hard", hot: true,
    promptEn: "Step 3 (Binary 1:1 Mapping — Case 3): When BOTH ends of a 1:1 relationship are OPTIONAL (e.g., Employee leases Car, 0..1 to 0..1), which rule applies according to Slide 48–49?",
    promptVi: "Step 3 (Quan hệ 1:1 — TH3): Khi CẢ HAI ĐẦU của quan hệ 1:1 đều TÙY CHỌN (Optional at both ends, VD Employee thuê Car), quy tắc chuẩn Slide 48–49 là gì?",
    optionsEn: [
      "Must combine both entities into a single table",
      "Create an M:N bridge table with composite key",
      "Delete one of the entities",
      "CANNOT combine the two entities into one; keep two separate relations and use a Foreign Key in one of them"
    ],
    optionsVi: [
      "Bắt buộc gộp hai thực thể thành một bảng",
      "Tạo bảng trung gian M:N",
      "Xóa bớt một thực thể",
      "KHÔNG ĐƯỢC gộp thành một bảng; phải giữ 2 bảng và đặt Khóa ngoại ở một trong hai bảng"
    ],
    answer: 3,
    explain: "Slide 48–49 & Note 16/10: Both optional -> 'Can not combine two entity into one', dùng FK (như Car(..., EmployeeID*)).",
    ref: "Chapter2_session2.pdf · Slide 48–49 & Note 16/10"
  },
  {
    id: "db_c3_15", ch: 3, kind: "theory", diff: "medium", hot: true,
    promptEn: "Step 3 (Binary 1:1 — Case 1): When BOTH ends are MANDATORY, you may combine them into 1 table. Which is a valid reason NOT to combine them?",
    promptVi: "Step 3 (1:1 — TH1): Khi cả hai đầu đều Mandatory, có thể gộp thành 1 bảng. Lý do hợp lệ để KHÔNG gộp (tách 2 bảng dùng FK) là gì?",
    optionsEn: [
      "They represent distinct real-world objects, participate in different relationships, or have very different update frequencies/performance needs",
      "Mandatory 1:1 relationships are forbidden in SQL",
      "Combining reduces the number of NULLs",
      "Combining creates an M:N relationship"
    ],
    optionsVi: [
      "Hai thực thể đại diện cho đối tượng khác nhau, có các mối quan hệ khác nhau hoặc tần suất cập nhật/yêu cầu hiệu năng khác nhau",
      "Quan hệ 1:1 bắt buộc bị cấm trong SQL",
      "Gộp làm giảm số giá trị NULL",
      "Gộp sẽ sinh ra quan hệ M:N"
    ],
    answer: 0,
    explain: "Slide 43 liệt kê đúng 3 lý do không nên gộp: different real-world things, different other relationships, performance/update differences.",
    ref: "Chapter2_session2.pdf · Slide 43"
  },
  {
    id: "db_c3_16", ch: 3, kind: "theory", diff: "easy", hot: true,
    promptEn: "Step 4 (Binary 1:N Mapping): Suppose `Department` (1) has `Employee` (N), and the relationship `has` has an attribute `StartDate`. How is this mapped?",
    promptVi: "Step 4 (Quan hệ 1:N): Giả sử `Department` (1) — `Employee` (N) qua `has` có thuộc tính `StartDate`. Mapping chuẩn như thế nào?",
    optionsEn: [
      "Put EmployeeID as FK inside Department",
      "Put DepartmentID (PK of the 1-side) AND StartDate (relationship attribute) into Employee (the N-side)",
      "Always create a separate 3rd table",
      "Drop StartDate because 1:N relationships cannot have attributes"
    ],
    optionsVi: [
      "Đưa EmployeeID làm FK vào Department",
      "Đưa DepartmentID (PK bên 1) VÀ thuộc tính quan hệ StartDate vào bảng Employee (bên N)",
      "Luôn phải tạo bảng thứ 3",
      "Bỏ StartDate vì 1:N không có thuộc tính"
    ],
    answer: 1,
    explain: "Step 4 & Note cuối buổi 16/10: Lấy khóa bên 1 bỏ sang bên N, và 'thuộc tính của mối quan hệ 1-N sẽ nhét luôn vô bên nhiều'.",
    ref: "Chapter2_session2.pdf · Slide 50 & Note 16/10"
  },
  {
    id: "db_c3_17", ch: 3, kind: "code", diff: "medium", hot: true,
    promptEn: "Parallel Relationships (Step 4, Slide 51): Between `Employee` and `Department`, there are TWO 1:N relationships: (1) Department HAS Employees (1:N); (2) Employee MANAGES Department (1:1 or 1:N). How are the foreign keys mapped?",
    promptVi: "Quan hệ song song (Slide 51): Giữa `Employee` và `Department` có 2 quan hệ cùng lúc: (1) Phòng ban CÓ nhân viên; (2) Nhân viên QUẢN LÝ phòng ban. Khóa ngoại đặt thế nào?",
    optionsEn: [
      "Merge them into a single table with no FK",
      "Only keep one of the relationships",
      "Include DepartmentID* in Employee (for 'belongs to') AND ManagerID* in Department (for 'manages', referencing EmployeeID) with distinct role names",
      "Use two M:N bridge tables"
    ],
    optionsVi: [
      "Gộp thành 1 bảng không cần FK",
      "Chỉ giữ lại 1 trong 2 mối quan hệ",
      "Đặt DepartmentID* trong Employee và đặt ManagerID* trong Department (tham chiếu EmployeeID) với tên vai trò phân biệt",
      "Dùng hai bảng trung gian M:N"
    ],
    answer: 2,
    explain: "Slide 51 & Note 16/10: Parallel relationships chỉ cần làm từng thằng một, đặt tên cột FK khác nhau theo đúng vai trò.",
    ref: "Chapter2_session2.pdf · Slide 51"
  },
  {
    id: "db_c3_18", ch: 3, kind: "theory", diff: "easy", hot: true,
    promptEn: "Step 5 (Binary M:N Mapping): In a relational model, how is an M:N relationship (`Employee works_on Project` with attribute `Hours`) mapped?",
    promptVi: "Step 5 (Quan hệ M:N): Trong mô hình quan hệ, quan hệ `Employee works_on Project` (có thuộc tính `Hours`) được chuyển đổi thế nào?",
    optionsEn: [
      "Put ProjectID directly inside Employee",
      "Keep M:N directly without creating a new table",
      "Combine Employee and Project into 1 single table",
      "Create a new linking relation `Works_On(EmployeeID, ProjectID, Hours)` whose Composite PK is `{EmployeeID, ProjectID}`"
    ],
    optionsVi: [
      "Đưa ProjectID thẳng vào bảng Employee",
      "Giữ nguyên quan hệ M:N không cần bảng mới",
      "Gộp Employee và Project thành 1 bảng",
      "Tạo bảng trung gian mới `Works_On(EmployeeID, ProjectID, Hours)` với Khóa chính tổng hợp `{EmployeeID, ProjectID}`"
    ],
    answer: 3,
    explain: "Mô hình quan hệ KHÔNG có M:N! Tạo bảng trung gian chứa PK 2 bên làm Composite PK (+ thuộc tính quan hệ nếu có).",
    ref: "Chapter2_session2.pdf · Slide 52–53 & Note 9/10"
  },
  {
    id: "db_c3_19", ch: 3, kind: "code", diff: "medium", hot: true,
    promptEn: "Step 6 (Unary 1:1 / 1:N): How do you map the recursive 1:N relationship 'EMPLOYEE manages EMPLOYEE'?",
    promptVi: "Step 6 (Quan hệ đệ quy): Chuyển đổi quan hệ đệ quy 1:N 'EMPLOYEE manages EMPLOYEE' sang lược đồ quan hệ như thế nào?",
    optionsEn: [
      "Keep 1 table Employee and add a Foreign Key column (e.g., `Emp_Manager`) referencing the PK of the SAME table with a different column name",
      "Create 2 separate Employee tables",
      "Create 3 tables including a Manager bridge table",
      "Store all subordinate IDs in a comma-separated list"
    ],
    optionsVi: [
      "Giữ 1 bảng Employee duy nhất và thêm 1 cột Khóa ngoại (VD: `Emp_Manager`) trỏ về PK của CHÍNH bảng đó nhưng đổi tên cột",
      "Tạo 2 bảng Employee tách biệt",
      "Tạo 3 bảng",
      "Lưu danh sách mã nhân viên cách nhau dấu phẩy"
    ],
    answer: 0,
    explain: "Slide 55–56 & Note 16/10: Đệ quy 1:1 và 1:N đều giữ 1 bảng + thêm 1 cột FK tự trỏ đổi tên (Emp_Spouse / Emp_Manager).",
    ref: "Chapter2_session2.pdf · Slide 55–56"
  },
  {
    id: "db_c3_20", ch: 3, kind: "code", diff: "hard", hot: true,
    promptEn: "Step 6 (Unary M:N): How many relations (tables) result from mapping the recursive M:N relationship 'COURSE requires COURSE' (prerequisites)?",
    promptVi: "Step 6 (Đệ quy M:N): Khi chuyển đổi quan hệ đệ quy M:N 'COURSE requires COURSE' (môn học tiên quyết) thì tạo thành mấy bảng?",
    optionsEn: [
      "1 table only (`Course`)",
      "2 tables: `Course(Crs_code, ...)` and an associative table `PreReq(Crs_code, Pre_Take)` with 2 FKs pointing back to `Course`",
      "3 tables",
      "0 tables (not mappable)"
    ],
    optionsVi: [
      "Chỉ 1 bảng (`Course`)",
      "2 bảng: bảng gốc `Course(Crs_code, ...)` và bảng trung gian `PreReq(Crs_code, Pre_Take)` chứa 2 khóa ngoại cùng trỏ về `Course`",
      "3 bảng",
      "Không chuyển đổi được"
    ],
    answer: 1,
    explain: "Slide 57 & Note 16/10: Đệ quy M:N cần 1 bảng chính + 1 bảng trung gian (tổng = 2 bảng) với 2 cột FK đổi tên theo 2 vai trò.",
    ref: "Chapter2_session2.pdf · Slide 57 & Note 16/10"
  },
  {
    id: "db_c3_21", ch: 3, kind: "code", diff: "medium", hot: true,
    promptEn: "Step 7 (Multivalued Attribute): An `Employee(EmployeeID, FirstName, LastName, Gender)` has a multivalued attribute `{Phone}` (plus attribute `type`). After mapping, what is the schema and Primary Key of the `Phone` relation?",
    promptVi: "Step 7 (Thuộc tính đa trị): `Employee(EmployeeID, FirstName, LastName, Gender)` có thuộc tính đa trị `{Phone}` (kèm `type`). Sau khi mapping, bảng `Phone` có cấu trúc và Khóa chính là gì?",
    optionsEn: [
      "Phone(PhoneNumber, type) with PK = PhoneNumber",
      "Keep Phone1, Phone2 inside Employee",
      "Phone(EmployeeID, PhoneNumber, type) with Composite PK = {EmployeeID, PhoneNumber}",
      "Phone(EmployeeID, type) with PK = EmployeeID"
    ],
    optionsVi: [
      "Phone(PhoneNumber, type), PK = PhoneNumber",
      "Giữ Phone1, Phone2 ngay trong bảng Employee",
      "Phone(EmployeeID, PhoneNumber, type), Khóa chính tổng hợp = {EmployeeID, PhoneNumber}",
      "Phone(EmployeeID, type), PK = EmployeeID"
    ],
    answer: 2,
    explain: "Slide 58: Tạo bảng R gồm (PK gốc + thuộc tính đa trị) làm Composite PK, đồng thời bỏ thuộc tính đa trị khỏi Employee.",
    ref: "Chapter2_session2.pdf · Slide 58"
  },
  {
    id: "db_c3_22", ch: 3, kind: "code", diff: "medium", hot: true,
    promptEn: "Step 8 (n-ary Relationship): If an n-ary (e.g., ternary n = 3) relationship connects `Vendor`, `Warehouse`, and `Part` via `Supply(shippingMode, UnitCost)`, how many total relations are generated?",
    promptVi: "Step 8 (Quan hệ n-ngôi): Với quan hệ 3 ngôi (`n = 3`) giữa `Vendor`, `Warehouse`, `Part` thông qua `Supply(shippingMode, UnitCost)`, tổng cộng có bao nhiêu bảng được tạo ra?",
    optionsEn: ["3 tables", "2 tables", "5 tables", "4 tables (n + 1: 3 entity tables + 1 associative table `Supply`)"],
    optionsVi: ["3 bảng", "2 bảng", "5 bảng", "4 bảng (theo công thức n + 1 = 3 bảng thực thể + 1 bảng liên kết `Supply`)"],
    answer: 3,
    explain: "Slide 61–63 & Note 16/10: Công thức 'Số bảng tạo ra = n bảng thực thể ban đầu + 1 bảng liên kết trung gian'.",
    ref: "Chapter2_session2.pdf · Slide 61–63 & Note 16/10"
  },
  {
    id: "db_c3_23", ch: 3, kind: "theory", diff: "medium", hot: true,
    promptEn: "In Step 8 (Ternary mapping `Supply(VendorID, WareHouseID, PartID, shippingMode, UnitCode)`), what is the Primary Key of `Supply`?",
    promptVi: "Ở Step 8 (`Supply(VendorID, WareHouseID, PartID, shippingMode, UnitCode)`), Khóa chính của bảng liên kết `Supply` là gì?",
    optionsEn: [
      "The composite of ALL participating entity PKs: {VendorID, WareHouseID, PartID}",
      "Only shippingMode",
      "Only VendorID",
      "UnitCode alone"
    ],
    optionsVi: [
      "Tổ hợp TẤT CẢ các khóa chính của n thực thể tham gia: {VendorID, WareHouseID, PartID}",
      "Chỉ cột shippingMode",
      "Chỉ VendorID",
      "Chỉ UnitCode"
    ],
    answer: 0,
    explain: "Note 16/10 & Slide 61–62: Bảng liên kết chứa tất cả PK của n thực thể làm FK và tổ hợp chúng làm PK của bảng liên kết.",
    ref: "Chapter2_session2.pdf · Slide 61–62"
  },
  {
    id: "db_c3_24", ch: 3, kind: "theory", diff: "medium", hot: true,
    promptEn: "Step 9 (Supertype/Subtype Mapping): How is the Primary Key of each Subtype relation (e.g., `HOURLY_EMPLOYEE`, `SALARIED_EMPLOYEE`) determined?",
    promptVi: "Step 9 (Supertype/Subtype): Khóa chính của từng bảng con (VD: `HOURLY_EMPLOYEE`, `SALARIED_EMPLOYEE`) được xác định thế nào?",
    optionsEn: [
      "Each subtype invents a completely unrelated primary key",
      "The Primary Key of the Supertype relation becomes BOTH the Primary Key and a Foreign Key in each Subtype relation (1:1)",
      "Subtypes have no primary keys",
      "The subtype discriminator is the primary key of every subtype"
    ],
    optionsVi: [
      "Mỗi bảng con tự sinh khóa chính hoàn toàn mới không liên quan bảng cha",
      "Khóa chính của bảng Supertype được đưa xuống làm VỪA LÀ Khóa chính VỪA LÀ Khóa ngoại ở mỗi bảng con (quan hệ 1:1)",
      "Bảng con không cần khóa chính",
      "Thuộc tính phân loại discriminator là khóa chính bảng con"
    ],
    answer: 1,
    explain: "Slide 64–66 & Note 16/10: HEmployeeNumber, SEmployeeNumber, CEmployeeNumber vừa là PK vừa là FK trỏ về EmployeeNumber của EMPLOYEE.",
    ref: "Chapter2_session2.pdf · Slide 64–66"
  },
  {
    id: "db_c3_25", ch: 3, kind: "code", diff: "hard", hot: true,
    promptEn: "An EER diagram has 1 Supertype `EMPLOYEE` with 3 Subtypes (`HOURLY`, `SALARIED`, `CONSULTANT`). Under Step 9 mapping, how many tables are created in total for this hierarchy?",
    promptVi: "Một sơ đồ EER có 1 Supertype `EMPLOYEE` và 3 Subtypes (`HOURLY`, `SALARIED`, `CONSULTANT`). Theo Step 9, phân cấp này tạo ra tổng cộng mấy bảng?",
    optionsEn: ["1 table", "3 tables", "4 tables (1 Supertype table + 3 Subtype tables)", "6 tables"],
    optionsVi: ["1 bảng", "3 bảng", "4 bảng (1 bảng Cha + 3 bảng Con)", "6 bảng"],
    answer: 2,
    explain: "Step 9: Tạo 1 bảng cho Supertype + 1 bảng riêng cho mỗi Subtype => 1 + 3 = 4 bảng (đúng ví dụ Slide 65–66).",
    ref: "Chapter2_session2.pdf · Slide 65–66"
  },
  {
    id: "db_c3_26", ch: 3, kind: "code", diff: "hard", hot: true,
    promptEn: "In an ERD, `Student(StudentID, Name)` takes `Course(CourseID, Title)` (M:N with `Grade`), and `Department(DeptID)` advises `Student` (1:N), while `Student` also has multivalued `Phone*`. How many relations result after complete mapping?",
    promptVi: "Một ERD gồm: `Student` học `Course` (M:N có `Grade`), `Department` cố vấn `Student` (1:N), và `Student` có thuộc tính đa trị `Phone*`. Chuyển sang Mô hình Quan hệ thu được bao nhiêu bảng?",
    optionsEn: ["3 tables", "4 tables", "6 tables", "5 tables (Student, Course, Department, Takes/Enroll, Student_Phone)"],
    optionsVi: ["3 bảng", "4 bảng", "6 bảng", "5 bảng (Student, Course, Department, Bảng trung gian Enroll, Student_Phone)"],
    answer: 3,
    explain: "3 thực thể chính (Student, Course, Department) + 1 bảng trung gian cho M:N (Enroll) + 1 bảng cho đa trị Phone* (Step 7) = 5 bảng (1:N không tạo thêm bảng mới).",
    ref: "Tổng hợp Step 1, 4, 5, 7 (Câu thầy dặn cuối buổi)"
  },
  {
    id: "db_c3_27", ch: 3, kind: "theory", diff: "easy", hot: true,
    promptEn: "Why are Many-to-Many (M:N) relationships NOT directly supported between two tables in the Relational Model?",
    promptVi: "Vì sao trong Mô hình Quan hệ KHÔNG tồn tại trực tiếp quan hệ M:N giữa hai bảng?",
    optionsEn: [
      "Because each cell in a relation must be atomic (single-valued) — a single FK column cannot store multiple IDs from the other table, so an associative table is required",
      "Because SQL Server limits databases to 2 tables",
      "Because Primary Keys cannot be integers",
      "Because M:N is converted to 1:1 by deleting half the rows"
    ],
    optionsVi: [
      "Vì mỗi ô chỉ chứa 1 giá trị nguyên tử (1NF) — 1 cột FK không thể chứa danh sách nhiều khóa từ bảng kia nên bắt buộc tách bảng trung gian",
      "Vì SQL Server giới hạn tối đa 2 bảng",
      "Vì Khóa chính không thể là số nguyên",
      "Vì M:N biến thành 1:1 bằng cách xóa bớt dòng"
    ],
    answer: 0,
    explain: "Note 9/10 & 16/10: ERD có N:N nhưng Relational Model không có N:N; phải phân rã qua bảng liên kết thành hai quan hệ 1:N.",
    ref: "Note 9/10 & 16/10"
  },
  {
    id: "db_c3_28", ch: 3, kind: "theory", diff: "medium", hot: true,
    promptEn: "According to Slide 26, if table `Branch` has `branchNo` (PK) and `Staff` has `branchNo` (FK), can you insert a new `Staff` tuple with `branchNo = NULL`?",
    promptVi: "Theo Slide 26, nếu `Branch(branchNo)` là cha và `Staff(..., branchNo*)` là con, có thể thêm một nhân viên mới với `branchNo = NULL` không?",
    optionsEn: [
      "No, Referential Integrity strictly forbids NULL in all Foreign Keys",
      "Yes, Referential Integrity allows a Foreign Key to be NULL (e.g., a new employee not yet assigned to any branch) unless constrained by NOT NULL",
      "Yes, and you can also enter branchNo = 'B999' even if B999 does not exist in Branch",
      "No, Entity Integrity rejects NULL in Staff.branchNo"
    ],
    optionsVi: [
      "Không, Toàn vẹn tham chiếu cấm tuyệt đối NULL trong mọi Khóa ngoại",
      "Có, Toàn vẹn tham chiếu cho phép FK bằng NULL (VD: nhân viên mới chưa phân công chi nhánh) nếu quan hệ là tùy chọn",
      "Có, và cũng nhập được 'B999' dù bảng Branch chưa có B999",
      "Không, Toàn vẹn thực thể cấm NULL ở FK"
    ],
    answer: 1,
    explain: "Slide 24–26 dùng chính ví dụ Branch & Staff để nhấn mạnh: 'B025 không tồn tại -> cấm', nhưng 'branchNo = NULL' vẫn hợp lệ nếu nhân viên chưa gán chi nhánh.",
    ref: "Chapter2_session2.pdf · Slide 24–26"
  },
  {
    id: "db_c3_29", ch: 3, kind: "theory", diff: "medium", hot: false,
    promptEn: "What is a 'Composite Key'?",
    promptVi: "'Composite Key' (Khóa phức hợp / tổng hợp) là gì?",
    optionsEn: [
      "Any single column containing text and numbers",
      "A superkey with at least 1 redundant column",
      "A Candidate Key (or Primary Key) that consists of two or more attributes together",
      "Two separate tables merged into one"
    ],
    optionsVi: [
      "Một cột đơn chứa cả chữ và số",
      "Siêu khóa có ít nhất 1 cột thừa",
      "Một Khóa ứng viên (hoặc Khóa chính) gồm từ hai thuộc tính trở lên kết hợp lại",
      "Hai bảng gộp lại thành một"
    ],
    answer: 2,
    explain: "Slide 15 & Note 9/10: Khi không có thuộc tính đơn nào duy nhất, phải gộp >= 2 cột thành Candidate Key (VD: {MaSV, MaMonHoc}).",
    ref: "Chapter2_session2.pdf · Slide 15 & Note 9/10"
  },
  {
    id: "db_c3_30", ch: 3, kind: "theory", diff: "easy", hot: false,
    promptEn: "What is a 'Relation Instance' (Slide 12)?",
    promptVi: "'Relation Instance' (Thể hiện của quan hệ — Slide 12) là gì?",
    optionsEn: [
      "The permanent list of column names and domains",
      "A diagram drawn in Crow's Foot notation",
      "The SQL Server database log file (.LDF)",
      "The current set of tuples (rows) in a relation at a specific point in time, which changes on insert/update/delete"
    ],
    optionsVi: [
      "Danh sách cố định tên cột và miền giá trị",
      "Một sơ đồ vẽ bằng ký hiệu Crow's Foot",
      "Tệp log của SQL Server (.LDF)",
      "Tập các bộ dữ liệu (dòng) hiện có trong bảng tại một thời điểm cụ thể, thay đổi khi thêm/sửa/xóa"
    ],
    answer: 3,
    explain: "Slide 12 phân biệt Relation Schema (cấu trúc tĩnh) với Relation Instance (dữ liệu hiện tại biến động theo thời gian).",
    ref: "Chapter2_session2.pdf · Slide 12"
  },
  {
    id: "db_c3_31", ch: 3, kind: "code", diff: "medium", hot: true,
    promptEn: "Given `Relation: OrderDetail(OrderNo, ProductNo, Quantity)` where `(OrderNo, ProductNo)` is the Composite Primary Key. Which insertion MUST be rejected by Entity Integrity?",
    promptVi: "Cho bảng `OrderDetail(OrderNo, ProductNo, Quantity)` có Khóa chính tổng hợp `(OrderNo, ProductNo)`. Lệnh thêm dòng nào BẮT BUỘC bị từ chối bởi Toàn vẹn thực thể?",
    optionsEn: [
      "(101, NULL, 5) — because part of the Primary Key is NULL",
      "(101, 'P01', NULL) — because Quantity is NULL",
      "(101, 'P02', 5) when (101, 'P01', 3) exists",
      "(102, 'P01', 3) when (101, 'P01', 3) exists"
    ],
    optionsVi: [
      "(101, NULL, 5) — vì một thành phần của Khóa chính bị NULL",
      "(101, 'P01', NULL) — vì Quantity bằng NULL",
      "(101, 'P02', 5) khi đã có (101, 'P01', 3)",
      "(102, 'P01', 3) khi đã có (101, 'P01', 3)"
    ],
    answer: 0,
    explain: "Slide 21–22 lấy đúng ví dụ OrderDetail: Không một phần nào của PK tổ hợp được phép NULL!",
    ref: "Chapter2_session2.pdf · Slide 21–22"
  },
  {
    id: "db_c3_32", ch: 3, kind: "code", diff: "medium", hot: true,
    promptEn: "In Step 7 (Slide 59–60), `Employee` has skill info modeled as an independent entity `Skill(SkillCode, SkillTitle, SkillType)` with an M:N `Possesses` relationship. How many tables result?",
    promptVi: "Ở Step 7 (Slide 59–60), thay vì để `Skill` làm cột đa trị đơn thuần, ta mô hình `Skill(SkillCode, SkillTitle, SkillType)` thành thực thể riêng nối M:N với `Employee`. Sau mapping thu được mấy bảng?",
    optionsEn: [
      "2 tables: Employee and Skill",
      "3 tables: Employee, Skill, and Possesses(EmployeeID, SkillCode)",
      "1 table: Employee",
      "4 tables"
    ],
    optionsVi: [
      "2 bảng: Employee và Skill",
      "3 bảng: Employee, Skill, và bảng trung gian Possesses(EmployeeID, SkillCode)",
      "1 bảng: Employee",
      "4 bảng"
    ],
    answer: 1,
    explain: "Slide 59–60 & Note 16/10: Do Skill thành thực thể + quan hệ M:N nên xuất hiện thêm bảng Possesses -> 3 bảng!",
    ref: "Chapter2_session2.pdf · Slide 59–60 & Note 16/10"
  },
  {
    id: "db_c3_33", ch: 3, kind: "theory", diff: "medium", hot: false,
    promptEn: "How does Step 1 handle a Composite Attribute inside a Regular (Strong) Entity?",
    promptVi: "Step 1 (Mapping thực thể mạnh) xử lý một Thuộc tính phức hợp (Composite Attribute) như thế nào?",
    optionsEn: [
      "Create a separate table for every composite attribute",
      "Delete the composite attribute",
      "Flatten it by including only its simple component attributes as columns in the same table",
      "Keep it as an XML string"
    ],
    optionsVi: [
      "Tạo bảng riêng cho mọi thuộc tính phức hợp",
      "Xóa bỏ thuộc tính phức hợp",
      "Tách phẳng nó ra: chỉ đưa các thuộc tính đơn thành phần vào làm các cột trong chính bảng đó",
      "Lưu dưới dạng XML"
    ],
    answer: 2,
    explain: "Slide 37–38 & Note 9/10: Với Composite (như Address, Name), tách thành các cột đơn giản trong cùng bảng (KHÔNG tách bảng riêng — tách bảng riêng chỉ dành cho Multivalued!).",
    ref: "Chapter2_session2.pdf · Slide 37–38"
  },
  {
    id: "db_c3_34", ch: 3, kind: "theory", diff: "medium", hot: false,
    promptEn: "In a relational schema `Relation(PK, Att1, Att2, FK*)`, what does the standard notation in the slides use to denote Primary Keys vs Foreign Keys?",
    promptVi: "Trong ký hiệu chuẩn lược đồ quan hệ trên slide, Khóa chính và Khóa ngoại được ký hiệu phân biệt ra sao?",
    optionsEn: [
      "PK is italicized; FK is bolded",
      "Both are underlined with no difference",
      "PK has a `#` symbol; FK is omitted",
      "PK is underlined (and partial key has dashed/double underline in ERD); FK is marked with an asterisk `*` or dashed underline"
    ],
    optionsVi: [
      "PK in nghiêng; FK in đậm",
      "Cả hai gạch chân giống nhau",
      "PK dùng dấu `#`; FK bỏ qua",
      "PK được gạch chân liền; FK thường gắn dấu hoa thị `*` (hoặc gạch chân đứt)"
    ],
    answer: 3,
    explain: "Slide 45–66: PK gạch chân liền; FK đánh dấu sao `*` (VD: EmployeeID*).",
    ref: "Chapter2_session2.pdf · Slide 45–66"
  },
  {
    id: "db_c3_35", ch: 3, kind: "code", diff: "hard", hot: true,
    promptEn: "What is the key difference in stored DATA between a 1:1 Recursive table `Employee(EmpNum, Emp_Lname, Emp_Spouse*)` and a 1:N Recursive table `Employee(Emp_Code, Emp_Lname, Emp_Manager*)`?",
    promptVi: "Sự khác biệt cốt lõi về DỮ LIỆU thực tế giữa bảng Đệ quy 1:1 `Employee(..., Emp_Spouse*)` và Đệ quy 1:N `Employee(..., Emp_Manager*)` là gì?",
    optionsEn: [
      "In 1:1 (`Emp_Spouse`), each referenced ID can appear at most ONCE across other rows; in 1:N (`Emp_Manager`), one manager's ID can repeat across MULTIPLE subordinate rows",
      "In 1:1 the column must be NULL; in 1:N it cannot be NULL",
      "1:1 creates 2 tables while 1:N creates 1 table",
      "There is no difference in schema or data constraints"
    ],
    optionsVi: [
      "Ở 1:1 (`Emp_Spouse`), mỗi mã được tham chiếu chỉ xuất hiện TỐI ĐA 1 lần; ở 1:N (`Emp_Manager`), mã một trưởng phòng có thể lặp lại ở NHIỀU dòng nhân viên dưới quyền",
      "Ở 1:1 cột đó phải luôn NULL; ở 1:N không được NULL",
      "1:1 tạo 2 bảng còn 1:N tạo 1 bảng",
      "Không khác nhau về ràng buộc dữ liệu"
    ],
    answer: 0,
    explain: "Đúng giải thích chi tiết trong Note 16/10 về 2 bảng Employee ví dụ Louise (347) và Sếp (102)!",
    ref: "Note 16/10 & Chapter2_session2.pdf · Slide 55–56"
  },
  {
    id: "db_c3_36", ch: 3, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which term in the Relational Database Model corresponds to a single row/record in a table?",
    promptVi: "Thuật ngữ nào trong Mô hình CSDL Quan hệ tương ứng với một dòng / bản ghi trong bảng?",
    optionsEn: ["Domain", "Tuple", "Attribute", "Schema"],
    optionsVi: ["Domain", "Tuple (Bộ)", "Attribute (Thuộc tính)", "Schema (Lược đồ)"],
    answer: 1,
    explain: "Note 9/10 & Slide 3: Relation = Table; Attribute = Column; Tuple = Row = Record.",
    ref: "Chapter2_session2.pdf · Slide 3"
  },
  {
    id: "db_c3_37", ch: 3, kind: "theory", diff: "easy", hot: false,
    promptEn: "What is the 'Domain' of an attribute?",
    promptVi: "'Domain' (Miền giá trị) của một thuộc tính là gì?",
    optionsEn: [
      "The total number of rows in the relation",
      "The primary key of a parent table",
      "The set of allowable values for that attribute",
      "A web URL hosting the database"
    ],
    optionsVi: [
      "Tổng số dòng trong bảng",
      "Khóa chính của bảng cha",
      "Tập hợp các giá trị hợp lệ được phép gán cho thuộc tính đó",
      "Địa chỉ web lưu trữ CSDL"
    ],
    answer: 2,
    explain: "Slide 4 & Note 9/10: Domain = set of allowable values for each attribute.",
    ref: "Chapter2_session2.pdf · Slide 4"
  },
  {
    id: "db_c3_38", ch: 3, kind: "code", diff: "hard", hot: true,
    promptEn: "A relation `R(A, B, C, D)` has exactly TWO candidate keys: `{A, B}` and `{C}`. Which set is a valid Superkey?",
    promptVi: "Một quan hệ `R(A, B, C, D)` có đúng HAI khóa ứng viên là `{A, B}` và `{C}`. Tập nào sau đây là một Siêu khóa hợp lệ?",
    optionsEn: ["{A}", "{B, D}", "{A, D}", "{C, D}"],
    optionsVi: ["{A}", "{B, D}", "{A, D}", "{C, D}"],
    answer: 3,
    explain: "Một tập là Superkey khi nó chứa ÍT NHẤT một Candidate Key. Chỉ có {C, D} chứa Candidate Key {C}!",
    ref: "Chapter2_session2.pdf · Slide 14–15"
  },
  {
    id: "db_c3_39", ch: 3, kind: "theory", diff: "medium", hot: true,
    promptEn: "Why should a 'Derived Attribute' (like `Age` computed from `DOB`) usually NOT be stored as a regular column during basic ER-to-Relational Mapping?",
    promptVi: "Vì sao 'Thuộc tính suy diễn' (Derived Attribute như `Age` tính từ `DOB`) thường KHÔNG cần lưu thành cột vật lý khi mapping chuẩn?",
    optionsEn: [
      "Because it can be computed dynamically from stored attributes (saving space and avoiding stale/inconsistent data)",
      "Because SQL cannot perform arithmetic subtraction on dates",
      "Because derived attributes are always primary keys",
      "Because Step 7 splits derived attributes into 3 tables"
    ],
    optionsVi: [
      "Vì có thể tính động từ thuộc tính gốc đang lưu (tránh dư thừa và tránh dữ liệu bị cũ/sai lệch theo thời gian)",
      "Vì SQL không trừ được ngày tháng",
      "Vì thuộc tính suy diễn luôn là khóa chính",
      "Vì Step 7 tách nó thành 3 bảng"
    ],
    answer: 0,
    explain: "Thuộc tính suy diễn nếu lưu cứng sẽ dễ sai lệch khi thời gian trôi qua (tuổi tăng hàng năm) — chỉ tính khi truy vấn.",
    ref: "Chapter2_session1–2"
  },
  {
    id: "db_c3_40", ch: 3, kind: "code", diff: "hard", hot: true,
    promptEn: "In Step 9 mapping of `EMPLOYEE` (PK: `EmployeeNumber`, Discriminator: `EmployeeType`) and `CONSULTANT` (`ContractNumber`, `BillingRate`), which attribute appears in the `CONSULTANT` table?",
    promptVi: "Khi mapping theo Step 9 từ cha `EMPLOYEE(EmployeeNumber, Name, EmployeeType)` sang con `CONSULTANT(ContractNumber, BillingRate)`, bảng `CONSULTANT` chứa những cột nào?",
    optionsEn: [
      "Only ContractNumber and BillingRate",
      "CEmployeeNumber* (PK & FK referencing EmployeeNumber), ContractNumber, BillingRate",
      "All columns of Employee copied plus ContractNumber and BillingRate",
      "EmployeeType and BillingRate only"
    ],
    optionsVi: [
      "Chỉ ContractNumber và BillingRate",
      "CEmployeeNumber* (vừa là PK vừa là FK trỏ về EmployeeNumber), ContractNumber, BillingRate",
      "Sao chép toàn bộ cột của Employee sang CONSULTANT",
      "Chỉ EmployeeType và BillingRate"
    ],
    answer: 1,
    explain: "Slide 65–66: Các thuộc tính chung nằm ở EMPLOYEE; bảng con CONSULTANT chỉ chứa PK/FK (CEmployeeNumber*) + thuộc tính riêng của nó!",
    ref: "Chapter2_session2.pdf · Slide 65–66"
  }
];
