/* ==========================================================================
   Database Systems — 65 Questions: Topic 7 (Chapter 4 SQL & Practice Lab)
   65 câu (db_c7_01..65) · DDL, DML, SELECT, JOIN, GROUP BY, Subqueries, Views
   ========================================================================== */

window.DB_Q_CH4 = [
  {
    id: "db_c7_01", ch: 7, kind: "theory", diff: "easy", hot: false,
    promptEn: "What kind of language is SQL (Structured Query Language) according to Chapter 4 Session 1?",
    promptVi: "Theo Chương 4 Session 1, SQL thuộc loại ngôn ngữ gì?",
    optionsEn: ["Procedural language (step-by-step)", "Nonprocedural language (specifies WHAT, not HOW)", "Assembly machine language", "Markup presentation language"],
    optionsVi: ["Ngôn ngữ thủ tục", "Ngôn ngữ phi thủ tục (Nonprocedural — mô tả cần lấy gì thay vì từng bước duyệt đĩa)", "Ngôn ngữ máy", "Ngôn ngữ đánh dấu trình bày"],
    answer: 1,
    explain: "Slide 3 Chapter 4 Session 1: 'SQL is a nonprocedural language.'",
    ref: "Chapter4_session1.pdf · Slide 3"
  },
  {
    id: "db_c7_02", ch: 7, kind: "theory", diff: "easy", hot: true,
    promptEn: "Which category of SQL commands includes `CREATE`, `ALTER`, `DROP`, and `TRUNCATE`?",
    promptVi: "Nhóm lệnh SQL nào bao gồm `CREATE`, `ALTER`, `DROP`, và `TRUNCATE`?",
    optionsEn: ["DML (Data Manipulation Language)", "DCL (Data Control Language)", "DDL (Data Definition Language)", "TCL (Transaction Control only)"],
    optionsVi: ["DML (Ngôn ngữ thao tác dữ liệu)", "DCL (Ngôn ngữ kiểm soát quyền)", "DDL (Ngôn ngữ định nghĩa dữ liệu)", "Chỉ TCL"],
    answer: 2,
    explain: "Slide 6 & 54 Chapter 4 Session 1: CREATE, ALTER, DROP và TRUNCATE thuộc nhóm DDL.",
    ref: "Chapter4_session1.pdf · Slide 6, 54"
  },
  {
    id: "db_c7_03", ch: 7, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which SQL commands belong to DCL (Data Control Language)?",
    promptVi: "Những lệnh nào thuộc nhóm DCL (Data Control Language)?",
    optionsEn: ["INSERT and UPDATE", "SELECT and WHERE", "CREATE TABLE and ALTER TABLE", "GRANT and REVOKE"],
    optionsVi: ["INSERT và UPDATE", "SELECT và WHERE", "CREATE TABLE và ALTER TABLE", "GRANT (cấp quyền) và REVOKE (thu hồi quyền)"],
    answer: 3,
    explain: "Slide 6: DCL kiểm soát truy cập CSDL thông qua GRANT và REVOKE.",
    ref: "Chapter4_session1.pdf · Slide 6"
  },
  {
    id: "db_c7_04", ch: 7, kind: "theory", diff: "easy", hot: false,
    promptEn: "In SQL Server (Slide 9–10), creating a database generates which two physical files on disk?",
    promptVi: "Trong SQL Server (Slide 9–10), khi tạo một CSDL (`CREATE DATABASE`), 2 tập tin vật lý nào được sinh ra?",
    optionsEn: [
      ".MDF (primary data file) and .LDF (transaction log file)",
      ".SQL and .TXT",
      ".CSV and .XML",
      ".CLASS and .JAR"
    ],
    optionsVi: [
      ".MDF (tệp dữ liệu chính) và .LDF (tệp nhật ký giao dịch để phục hồi)",
      ".SQL và .TXT",
      ".CSV và .XML",
      ".CLASS và .JAR"
    ],
    answer: 0,
    explain: "Slide 9–10: `.MDF` chứa dữ liệu thực tế; `.LDF` chứa transaction log để rollback/phục hồi.",
    ref: "Chapter4_session1.pdf · Slide 9–10"
  },
  {
    id: "db_c7_05", ch: 7, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which statement accurately compares `DELETE` and `TRUNCATE` (Slide 54)?",
    promptVi: "Phát biểu nào so sánh ĐÚNG giữa `DELETE` và `TRUNCATE` (Slide 54)?",
    optionsEn: [
      "`TRUNCATE` supports a `WHERE` clause and can always be rolled back easily",
      "`DELETE` is DML (supports `WHERE` and `ROLLBACK`), whereas `TRUNCATE` is DDL (removes all rows faster, cannot use `WHERE`, cannot rollback)",
      "`DELETE` drops the table structure completely like `DROP TABLE`",
      "`TRUNCATE` is slower than `DELETE` because it logs every single deleted row"
    ],
    optionsVi: [
      "`TRUNCATE` hỗ trợ `WHERE` và luôn `ROLLBACK` được",
      "`DELETE` là DML (dùng được `WHERE` và `ROLLBACK`), còn `TRUNCATE` là DDL (xóa sạch nhanh hơn, không có `WHERE`, không `ROLLBACK`)",
      "`DELETE` xóa luôn cấu trúc bảng như `DROP`",
      "`TRUNCATE` chạy chậm hơn `DELETE`"
    ],
    answer: 1,
    explain: "Slide 54 Session 1 liệt kê đủ 4 điểm so sánh: DELETE (DML, có WHERE, rollback được, chậm hơn) vs TRUNCATE (DDL, không WHERE, không rollback, nhanh hơn).",
    ref: "Chapter4_session1.pdf · Slide 54"
  },
  {
    id: "db_c7_06", ch: 7, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which SQL constraint specifically enforces 'Domain Integrity' (checking valid range/values entered into a column)?",
    promptVi: "Ràng buộc SQL nào dùng để đảm bảo 'Toàn vẹn miền giá trị' (Domain Integrity — kiểm tra điều kiện giá trị hợp lệ nhập vào cột)?",
    optionsEn: ["PRIMARY KEY", "FOREIGN KEY", "CHECK", "IDENTITY"],
    optionsVi: ["PRIMARY KEY", "FOREIGN KEY", "CHECK (VD: CHECK (P_Price > 0))", "IDENTITY"],
    answer: 2,
    explain: "Slide 22–23 Session 1: PRIMARY KEY -> Entity Integrity; FOREIGN KEY -> Referential Integrity; CHECK -> Domain Integrity!",
    ref: "Chapter4_session1.pdf · Slide 19–23"
  },
  {
    id: "db_c7_07", ch: 7, kind: "theory", diff: "easy", hot: true,
    promptEn: "How many `PRIMARY KEY` constraints vs `UNIQUE` constraints can a single SQL table have?",
    promptVi: "Một bảng SQL được phép có tối đa bao nhiêu ràng buộc `PRIMARY KEY` và bao nhiêu ràng buộc `UNIQUE`?",
    optionsEn: [
      "Multiple PRIMARY KEYs, but only 1 UNIQUE",
      "Only 1 PRIMARY KEY and only 1 UNIQUE",
      "Unlimited PRIMARY KEYs and unlimited UNIQUEs",
      "At most 1 PRIMARY KEY, but MULTIPLE UNIQUE constraints per table"
    ],
    optionsVi: [
      "Nhiều PRIMARY KEY nhưng chỉ 1 UNIQUE",
      "Chỉ 1 PRIMARY KEY và chỉ 1 UNIQUE",
      "Vô hạn cả hai",
      "Tối đa 1 PRIMARY KEY, nhưng có thể có NHIỀU ràng buộc UNIQUE trên một bảng"
    ],
    answer: 3,
    explain: "Slide 21–22 Session 1: 'Only 1 primary key per table' còn 'More than one UNIQUE constraint can exist per table'.",
    ref: "Chapter4_session1.pdf · Slide 21–22"
  },
  {
    id: "db_c7_08", ch: 7, kind: "theory", diff: "medium", hot: true,
    promptEn: "What does `ON DELETE CASCADE` on a Foreign Key constraint do when a referenced parent row is deleted?",
    promptVi: "Tùy chọn `ON DELETE CASCADE` trên Khóa ngoại làm gì khi một dòng ở bảng cha bị xóa?",
    optionsEn: [
      "Automatically deletes all related referencing rows in the child table",
      "Rejects the deletion with an error",
      "Sets the child's FK column to NULL",
      "Sets the child's FK column to its DEFAULT value"
    ],
    optionsVi: [
      "Tự động xóa dây chuyền tất cả các dòng liên quan ở bảng con đang tham chiếu tới dòng cha đó",
      "Từ chối xóa và báo lỗi (đó là NO ACTION)",
      "Đặt FK bảng con về NULL (đó là SET NULL)",
      "Đặt FK bảng con về DEFAULT (đó là SET DEFAULT)"
    ],
    answer: 0,
    explain: "Slide 27–28 Session 1: CASCADE tự động xóa/sửa bảng con; NO ACTION (mặc định) báo lỗi từ chối; SET NULL chuyển FK con về NULL.",
    ref: "Chapter4_session1.pdf · Slide 27–28"
  },
  {
    id: "db_c7_09", ch: 7, kind: "theory", diff: "medium", hot: true,
    promptEn: "What is the DEFAULT `ON DELETE` / `ON UPDATE` action in SQL Server if you do not specify CASCADE or SET NULL?",
    promptVi: "Hành vi MẶC ĐỊNH cho `ON DELETE` / `ON UPDATE` trên Khóa ngoại nếu không khai báo gì thêm là gì?",
    optionsEn: ["CASCADE", "NO ACTION (raises error and rejects if child rows reference it)", "SET NULL", "SET DEFAULT"],
    optionsVi: ["CASCADE", "NO ACTION (báo lỗi và từ chối thao tác nếu đang bị bảng con tham chiếu)", "SET NULL", "SET DEFAULT"],
    answer: 1,
    explain: "Slide 28 Session 1: NO ACTION là mặc định.",
    ref: "Chapter4_session1.pdf · Slide 28"
  },
  {
    id: "db_c7_10", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "What happens if you run `UPDATE Employees SET salary = 5000;` WITHOUT a `WHERE` clause?",
    promptVi: "Điều gì xảy ra khi chạy `UPDATE Employees SET salary = 5000;` mà QUÊN mệnh đề `WHERE`?",
    optionsEn: [
      "Only the first row is updated",
      "SQL throws a syntax error because WHERE is mandatory",
      "EVERY row in the Employees table gets `salary` updated to 5000",
      "Nothing changes"
    ],
    optionsVi: [
      "Chỉ cập nhật dòng đầu tiên",
      "SQL báo lỗi cú pháp",
      "TOÀN BỘ các dòng trong bảng Employees đều bị sửa salary thành 5000!",
      "Không có gì thay đổi"
    ],
    answer: 2,
    explain: "Slide 49–50 & 52–53 Session 1: Cả UPDATE và DELETE thiếu WHERE đều tác động lên TẤT CẢ các bản ghi trong bảng!",
    ref: "Chapter4_session1.pdf · Slide 49–53"
  },
  {
    id: "db_c7_11", ch: 7, kind: "theory", diff: "medium", hot: false,
    promptEn: "To which group of SQL statements do `COMMIT` and `ROLLBACK` apply (Slide 51)?",
    promptVi: "Hai lệnh `COMMIT` và `ROLLBACK` chỉ áp dụng cho nhóm lệnh SQL nào (Slide 51)?",
    optionsEn: ["DDL statements only", "DCL statements only", "Database creation commands only", "DML statements (`INSERT`, `UPDATE`, `DELETE`) within a transaction"],
    optionsVi: ["Chỉ DDL", "Chỉ DCL", "Chỉ lệnh tạo CSDL", "Nhóm lệnh DML (`INSERT`, `UPDATE`, `DELETE`) trong giao dịch (`BEGIN TRANSACTION`)"],
    answer: 3,
    explain: "Slide 51: 'COMMIT and ROLLBACK only apply to DML statements' (cần BEGIN TRANSACTION trước để có thể rollback).",
    ref: "Chapter4_session1.pdf · Slide 51"
  },
  {
    id: "db_c7_12", ch: 7, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which SQL Server string data types support Unicode (e.g., Vietnamese characters) up to 4000 characters?",
    promptVi: "Trong SQL Server (Slide 14–16), kiểu chuỗi nào hỗ trợ ký tự Unicode (gõ tiếng Việt có dấu) với độ dài tối đa 4000 ký tự?",
    optionsEn: ["nchar and nvarchar", "char and varchar", "int and bigint", "bit and tinyint"],
    optionsVi: ["nchar và nvarchar", "char và varchar (chỉ ASCII/non-Unicode, tới 8000)", "int và bigint", "bit và tinyint"],
    answer: 0,
    explain: "Slide 15–16: Tiền tố `n` (`nchar`, `nvarchar`) lưu chuỗi Unicode (2 bytes/ký tự nên tối đa 4000 ký tự).",
    ref: "Chapter4_session1.pdf · Slide 15–16"
  },
  {
    id: "db_c7_13", ch: 7, kind: "code", diff: "easy", hot: true,
    promptEn: "How do you correctly filter rows where `V_Code` has no supplier assigned (NULL)?",
    promptVi: "Cách viết đúng để lọc các sản phẩm có cột `V_Code` đang mang giá trị NULL là gì?",
    optionsEn: ["WHERE V_Code = NULL", "WHERE V_Code IS NULL", "WHERE V_Code == NULL", "WHERE V_Code LIKE NULL"],
    optionsVi: ["WHERE V_Code = NULL", "WHERE V_Code IS NULL", "WHERE V_Code == NULL", "WHERE V_Code LIKE NULL"],
    answer: 1,
    explain: "Slide 15 Session 2: Tuyệt đối không dùng dấu `=` với NULL; phải dùng `IS NULL` hoặc `IS NOT NULL`!",
    ref: "Chapter4_session2.pdf · Slide 15"
  },
  {
    id: "db_c7_14", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "In SQL `LIKE` pattern matching, what do the wildcards `%` and `_` represent respectively?",
    promptVi: "Trong toán tử `LIKE`, hai ký tự đại diện `%` và `_` lần lượt khớp với gì?",
    optionsEn: [
      "`%` matches 1 digit; `_` matches 1 letter",
      "`%` matches only spaces; `_` matches zero or more characters",
      "`%` matches any sequence of zero or more characters; `_` matches exactly ONE single character",
      "Both match exactly 1 character"
    ],
    optionsVi: [
      "`%` khớp 1 chữ số; `_` khớp 1 chữ cái",
      "`%` khớp dấu cách; `_` khớp chuỗi bất kỳ",
      "`%` khớp chuỗi con bất kỳ (≥ 0 ký tự); `_` khớp đúng DUY NHẤT 1 ký tự",
      "Cả hai đều khớp đúng 1 ký tự"
    ],
    answer: 2,
    explain: "Slide 16 Session 2: `'Smith%'` khớp mọi chuỗi bắt đầu bằng Smith; `'_a%'` khớp chuỗi có chữ cái thứ 2 là `'a'`.",
    ref: "Chapter4_session2.pdf · Slide 16–17"
  },
  {
    id: "db_c7_15", ch: 7, kind: "code", diff: "easy", hot: false,
    promptEn: "Is `WHERE P_Price BETWEEN 50.00 AND 100.00` inclusive or exclusive of 50.00 and 100.00?",
    promptVi: "Biểu thức `WHERE P_Price BETWEEN 50.00 AND 100.00` có bao gồm cả hai giá trị biên 50.00 và 100.00 không?",
    optionsEn: [
      "Exclusive of both 50.00 and 100.00",
      "Includes 50.00 only",
      "Includes 100.00 only",
      "Inclusive of both endpoints (`P_Price >= 50.00 AND P_Price <= 100.00`)"
    ],
    optionsVi: [
      "Loại trừ cả 50.00 và 100.00",
      "Chỉ lấy 50.00",
      "Chỉ lấy 100.00",
      "Bao gồm cả hai đầu mút (tương đương `>= 50.00 AND <= 100.00`)"
    ],
    answer: 3,
    explain: "Slide 13 Session 2: `BETWEEN a AND b` luôn tương đương `>= a AND <= b` (lấy cả hai biên!).",
    ref: "Chapter4_session2.pdf · Slide 13–14"
  },
  {
    id: "db_c7_16", ch: 7, kind: "theory", diff: "medium", hot: true,
    promptEn: "Suppose table `Product` has 16 rows total, of which 2 rows have `V_Code = NULL`. What do `SELECT COUNT(*)` and `SELECT COUNT(V_Code)` return respectively?",
    promptVi: "Bảng `Product` có 16 dòng, trong đó có 2 dòng có `V_Code = NULL`. Lần lượt `COUNT(*)` và `COUNT(V_Code)` trả về bao nhiêu?",
    optionsEn: [
      "`COUNT(*) = 16`, `COUNT(V_Code) = 14` (COUNT(*) counts NULLs; COUNT(col) ignores NULLs)",
      "`COUNT(*) = 14`, `COUNT(V_Code) = 16`",
      "Both return 16",
      "Both return 14"
    ],
    optionsVi: [
      "`COUNT(*) = 16`, `COUNT(V_Code) = 14` (`COUNT(*)` đếm cả dòng có NULL; `COUNT(cột)` bỏ qua giá trị NULL)",
      "`COUNT(*) = 14`, `COUNT(V_Code) = 16`",
      "Cả hai trả về 16",
      "Cả hai trả về 14"
    ],
    answer: 0,
    explain: "Slide 26–28 Session 2 ghi rõ: 'COUNT(*) returns total rows including rows that contain nulls', còn COUNT(col), AVG, SUM, MIN, MAX đều bỏ qua NULL!",
    ref: "Chapter4_session2.pdf · Slide 26–28"
  },
  {
    id: "db_c7_17", ch: 7, kind: "theory", diff: "medium", hot: true,
    promptEn: "What is the key difference between the `WHERE` clause and the `HAVING` clause in a `SELECT` query?",
    promptVi: "Khác biệt cốt lõi giữa mệnh đề `WHERE` và mệnh đề `HAVING` trong câu lệnh `SELECT` là gì?",
    optionsEn: [
      "`WHERE` filters groups; `HAVING` filters individual rows",
      "`WHERE` restricts individual rows BEFORE grouping; `HAVING` filters groups AFTER `GROUP BY`",
      "They are identical and interchangeable",
      "`HAVING` can be used without `GROUP BY` to rename columns"
    ],
    optionsVi: [
      "`WHERE` lọc nhóm; `HAVING` lọc từng dòng",
      "`WHERE` lọc từng dòng TRƯỚC khi gom nhóm; `HAVING` lọc các nhóm SAU khi đã `GROUP BY` (dùng được với COUNT/SUM/AVG)",
      "Hai mệnh đề giống hệt nhau",
      "`HAVING` dùng để đổi tên cột"
    ],
    answer: 1,
    explain: "Slide 33–35 Session 2: WHERE -> restrict rows; HAVING -> restrict groups.",
    ref: "Chapter4_session2.pdf · Slide 33–35"
  },
  {
    id: "db_c7_18", ch: 7, kind: "theory", diff: "hard", hot: true,
    promptEn: "What is the logical SQL query processing order (Slide 34 Session 2)?",
    promptVi: "Thứ tự thực thi logic đúng của một câu truy vấn `SELECT` trong SQL là gì?",
    optionsEn: [
      "SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY",
      "ORDER BY → FROM → WHERE → SELECT → GROUP BY",
      "FROM (JOIN) → WHERE → GROUP BY → HAVING → SELECT (DISTINCT) → ORDER BY",
      "WHERE → HAVING → GROUP BY → FROM → SELECT"
    ],
    optionsVi: [
      "SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY",
      "ORDER BY → FROM → WHERE → SELECT → GROUP BY",
      "FROM (JOIN) → WHERE → GROUP BY → HAVING → SELECT (DISTINCT) → ORDER BY",
      "WHERE → HAVING → GROUP BY → FROM → SELECT"
    ],
    answer: 2,
    explain: "Slide 34 Session 2: FROM chạy đầu tiên -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY luôn chạy sau cùng!",
    ref: "Chapter4_session2.pdf · Slide 34"
  },
  {
    id: "db_c7_19", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "Look at the query: `SELECT V_Code, P_Code FROM Product GROUP BY V_Code;`. Why does this cause an error (Slide 32)?",
    promptVi: "Xét câu lệnh: `SELECT V_Code, P_Code FROM Product GROUP BY V_Code;`. Vì sao SQL báo lỗi (Slide 32)?",
    optionsEn: [
      "`V_Code` must appear in `ORDER BY`",
      "`Product` cannot be queried with `GROUP BY`",
      "`GROUP BY` only works on numeric columns",
      "In a `GROUP BY` query, any column in `SELECT` that is NOT in `GROUP BY` (like `P_Code`) must be inside an aggregate function (e.g., `COUNT(P_Code)`)"
    ],
    optionsVi: [
      "`V_Code` phải đứng ở `ORDER BY`",
      "Bảng `Product` không dùng được `GROUP BY`",
      "`GROUP BY` chỉ chạy trên cột số",
      "Cột `P_Code` nằm ở `SELECT` nhưng không nằm trong `GROUP BY` và cũng không được bọc trong hàm tổng hợp (`COUNT`, `MAX`, `SUM`...)"
    ],
    answer: 3,
    explain: "Slide 32 Session 2 chỉ thẳng lỗi này: Phải viết `SELECT V_Code, COUNT(P_Code) AS Quantity FROM Product GROUP BY V_Code;`.",
    ref: "Chapter4_session2.pdf · Slide 32"
  },
  {
    id: "db_c7_20", ch: 7, kind: "theory", diff: "easy", hot: false,
    promptEn: "Where MUST the `ORDER BY` clause be placed in a `SELECT` command sequence, and what is its default sort direction?",
    promptVi: "Mệnh đề `ORDER BY` bắt buộc nằm ở vị trí nào trong câu `SELECT` và thứ tự mặc định của nó là gì?",
    optionsEn: [
      "Always listed LAST in the `SELECT` sequence; default is `ASC` (ascending)",
      "Always right after `FROM`; default is `DESC`",
      "Right before `WHERE`; default is random",
      "Inside `GROUP BY`; default is `DESC`"
    ],
    optionsVi: [
      "Luôn đứng CUỐI CÙNG trong câu lệnh `SELECT`; thứ tự mặc định là `ASC` (tăng dần)",
      "Luôn ngay sau `FROM`; mặc định `DESC`",
      "Ngay trước `WHERE`; mặc định ngẫu nhiên",
      "Bên trong `GROUP BY`; mặc định `DESC`"
    ],
    answer: 0,
    explain: "Slide 20 Session 2: 'The ORDER BY clause must always be listed last... default order is ascending (ASC).'",
    ref: "Chapter4_session2.pdf · Slide 20"
  },
  {
    id: "db_c7_21", ch: 7, kind: "theory", diff: "medium", hot: true,
    promptEn: "What happens when a View is defined with `WITH CHECK OPTION` (Slide 41–42 Session 2)?",
    promptVi: "Khi một `VIEW` được tạo kèm từ khóa `WITH CHECK OPTION` (Slide 41–42 Session 2), điều gì xảy ra?",
    optionsEn: [
      "The View becomes read-only for SELECT queries",
      "Any `INSERT` or `UPDATE` through that View that would cause rows to fall outside (fail) the View's `WHERE` condition is REJECTED with an error",
      "The View automatically drops the base table",
      "All NULL values in the View are converted to 0"
    ],
    optionsVi: [
      "View không cho chạy SELECT",
      "Mọi lệnh `INSERT` hoặc `UPDATE` qua View mà làm dòng dữ liệu vi phạm điều kiện `WHERE` (bị rơi ra khỏi View) sẽ bị TỪ CHỐI VÀ BÁO LỖI",
      "View tự xóa bảng gốc",
      "Mọi giá trị NULL tự đổi thành 0"
    ],
    answer: 1,
    explain: "Slide 41–42 minh họa View `Price50` (`P_Price >= 50`) với `WITH CHECK OPTION`: chạy `UPDATE Price50 SET P_Price = 20.5` bị báo lỗi ngay!",
    ref: "Chapter4_session2.pdf · Slide 41–42"
  },
  {
    id: "db_c7_22", ch: 7, kind: "theory", diff: "medium", hot: true,
    promptEn: "According to Chapter 4 Session 3 (Slide 3–5), which two rules MUST a subquery follow in T-SQL?",
    promptVi: "Theo Slide 3–5 Chapter 4 Session 3, câu truy vấn con (Subquery) phải tuân theo quy tắc nào?",
    optionsEn: [
      "Subqueries cannot be used inside `WHERE`",
      "Subqueries must always end with `ORDER BY`",
      "A subquery MUST be enclosed in parentheses `( )`, and (per slide rules) its `SELECT` should NOT include `DISTINCT` or `ORDER BY`",
      "A subquery can only be used inside `DELETE`, never inside `SELECT`"
    ],
    optionsVi: [
      "Subquery không được đặt trong `WHERE`",
      "Subquery bắt buộc kết thúc bằng `ORDER BY`",
      "Subquery BẮT BUỘC đặt trong ngoặc đơn `( )`, và trong `SELECT` của subquery không dùng `DISTINCT` hay `ORDER BY` (theo quy chuẩn trên slide)",
      "Chỉ dùng trong `DELETE`"
    ],
    answer: 2,
    explain: "Slide 3, 5 Session 3 nêu nguyên văn hai quy tắc này.",
    ref: "Chapter4_session3.pdf · Slide 3, 5"
  },
  {
    id: "db_c7_23", ch: 7, kind: "theory", diff: "medium", hot: true,
    promptEn: "How does a 'Correlated Subquery' differ from a 'Noncorrelated (Self-contained) Subquery' (Slide 4 Session 3)?",
    promptVi: "'Truy vấn con tương quan' (Correlated Subquery) khác 'Truy vấn con độc lập' (Noncorrelated) như thế nào?",
    optionsEn: [
      "Correlated runs only once before the outer query",
      "Noncorrelated always uses `EXISTS`",
      "Correlated cannot return Boolean values",
      "Noncorrelated executes ONCE independently; Correlated depends on values from the outer query and executes REPEATEDLY for each outer row"
    ],
    optionsVi: [
      "Correlated chỉ chạy đúng 1 lần trước truy vấn ngoài",
      "Noncorrelated luôn dùng `EXISTS`",
      "Correlated không trả về Boolean",
      "Noncorrelated độc lập chỉ chạy 1 lần duy nhất; Correlated tham chiếu cột của truy vấn ngoài nên chạy LẶP LẠI cho từng dòng ngoài"
    ],
    answer: 3,
    explain: "Slide 4 Session 3: Noncorrelated thực thi 1 lần; Correlated thực thi lặp theo từng dòng ngoài (hay dùng với EXISTS).",
    ref: "Chapter4_session3.pdf · Slide 4"
  },
  {
    id: "db_c7_24", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "What happens if you use a scalar comparison operator (`=`, `>`) with a subquery `WHERE department_id = (SELECT department_id FROM departments WHERE location_id = 1700)` and the subquery returns 4 rows (Slide 12, 16)?",
    promptVi: "Chuyện gì xảy ra nếu viết `WHERE department_id = (SELECT department_id FROM ...)` mà truy vấn con trả về tới 4 dòng?",
    optionsEn: [
      "The DBMS raises a runtime error (because scalar `=` expects at most 1 value; must use `IN` instead)",
      "It automatically matches any of the 4 rows",
      "It compares against the sum of the 4 rows",
      "It picks the last row silently"
    ],
    optionsVi: [
      "Hệ thống BÁO LỖI vì phép `=` chỉ nhận 1 giá trị đơn (Scalar); trường hợp nhiều dòng bắt buộc phải dùng `IN`",
      "Tự động khớp cả 4 dòng",
      "Lấy tổng 4 dòng",
      "Âm thầm chọn dòng cuối"
    ],
    answer: 0,
    explain: "Slide 12, 16 Session 3: Dùng `=` khi subquery trả về >1 giá trị là lỗi phổ biến — phải đổi sang `IN`, `ANY` hoặc `ALL`.",
    ref: "Chapter4_session3.pdf · Slide 12, 16"
  },
  {
    id: "db_c7_25", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "Suppose employees in Department 10 have salaries `{4400, 8200, 12000}`. What does `salary > ALL (SELECT salary FROM employees WHERE department_id = 10)` mean?",
    promptVi: "Giả sử lương nhân viên phòng 10 là `{4400, 8200, 12000}`. Điều kiện `salary > ALL (...)` có nghĩa là gì?",
    optionsEn: [
      "`salary > 4400` (greater than the minimum)",
      "`salary > 12000` (greater than EVERY value in the list — i.e., greater than the maximum)",
      "`salary >= 8200`",
      "`salary = 4400` or `salary = 12000`"
    ],
    optionsVi: [
      "`salary > 4400`",
      "`salary > 12000` (lớn hơn MỌI giá trị trong danh sách, tức lớn hơn giá trị lớn nhất)",
      "`salary >= 8200`",
      "Bằng 4400 hoặc 12000"
    ],
    answer: 1,
    explain: "Slide 19 Session 3: `> ALL` nghĩa là lớn hơn tất cả phần tử (> MAX), còn `> ANY` là lớn hơn ít nhất 1 phần tử (> MIN = 4400).",
    ref: "Chapter4_session3.pdf · Slide 19–21"
  },
  {
    id: "db_c7_26", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "Using the same salaries `{4400, 8200, 12000}`, when is `salary > ANY (...)` TRUE?",
    promptVi: "Cũng với tập lương phòng 10 `{4400, 8200, 12000}`, điều kiện `salary > ANY (...)` đúng khi nào?",
    optionsEn: [
      "`salary > 12000` only",
      "`salary < 4400`",
      "`salary > 4400` (greater than AT LEAST ONE value in the list — i.e., greater than the minimum)",
      "`salary = 8200` only"
    ],
    optionsVi: [
      "Chỉ khi `salary > 12000`",
      "Khi `salary < 4400`",
      "Khi `salary > 4400` (chỉ cần lớn hơn ít nhất 1 phần tử trong danh sách, tức lớn hơn giá trị nhỏ nhất)",
      "Chỉ khi `salary = 8200`"
    ],
    answer: 2,
    explain: "Slide 21 Session 3: `> ANY` trả về TRUE nếu đúng với ít nhất một giá trị (> MIN).",
    ref: "Chapter4_session3.pdf · Slide 21"
  },
  {
    id: "db_c7_27", ch: 7, kind: "theory", diff: "medium", hot: true,
    promptEn: "What does the `EXISTS (subquery)` operator return?",
    promptVi: "Toán tử `EXISTS (subquery)` trả về kết quả gì?",
    optionsEn: [
      "All columns of the subquery",
      "The integer count of matching rows",
      "Always NULL",
      "TRUE if the subquery returns 1 or more rows; FALSE if the subquery returns zero rows"
    ],
    optionsVi: [
      "Toàn bộ các cột của subquery",
      "Số nguyên đếm số dòng",
      "Luôn trả về NULL",
      "TRUE nếu subquery trả về từ 1 dòng trở lên; FALSE nếu subquery trả về rỗng (không có dòng nào)"
    ],
    answer: 3,
    explain: "Slide 23–25 Session 3: EXISTS chỉ kiểm tra tồn tại (TRUE/FALSE), bên trong thường viết `SELECT *`.",
    ref: "Chapter4_session3.pdf · Slide 23–25"
  },
  {
    id: "db_c7_28", ch: 7, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which keyword removes duplicate rows from the result of a `SELECT` query?",
    promptVi: "Từ khóa nào loại bỏ các dòng trùng lặp trong kết quả truy vấn `SELECT`?",
    optionsEn: ["DISTINCT", "UNIQUE", "GROUP", "CHECK"],
    optionsVi: ["DISTINCT", "UNIQUE", "GROUP", "CHECK"],
    answer: 0,
    explain: "Slide 19 Session 2: `SELECT DISTINCT V_Code FROM Product;`.",
    ref: "Chapter4_session2.pdf · Slide 19"
  },
  {
    id: "db_c7_29", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "Which SQL query finds students whose surname starts with 'Ngô' (in Vietnamese lab exercises)?",
    promptVi: "Câu truy vấn SQL nào tìm sinh viên có họ bắt đầu bằng `'Ngô'` (trong bài thực hành VKU)?",
    optionsEn: [
      "SELECT * FROM SINHVIEN WHERE HoTen = 'Ngô*'",
      "SELECT * FROM SINHVIEN WHERE HoTen LIKE N'Ngô%'",
      "SELECT * FROM SINHVIEN WHERE HoTen BETWEEN 'Ngô' AND 'Z'",
      "SELECT * FROM SINHVIEN WHERE HoTen IN ('Ngô')"
    ],
    optionsVi: [
      "SELECT * FROM SINHVIEN WHERE HoTen = 'Ngô*'",
      "SELECT * FROM SINHVIEN WHERE HoTen LIKE N'Ngô%'",
      "SELECT * FROM SINHVIEN WHERE HoTen BETWEEN 'Ngô' AND 'Z'",
      "SELECT * FROM SINHVIEN WHERE HoTen IN ('Ngô')"
    ],
    answer: 1,
    explain: "Dùng `LIKE N'Ngô%'` (ký tự `%` khớp phần tên phía sau và tiền tố `N` cho chuỗi Unicode tiếng Việt trong SQL Server).",
    ref: "Chuong 4 Bai tap thuc hanh VKU & Session 2"
  },
  {
    id: "db_c7_30", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "In VKU Practice Lab 2 (`QLDIEM`), which query lists ALL classes (`LOP`) INCLUDING classes that currently have 0 students?",
    promptVi: "Trong Bài thực hành 2 (`QLDIEM`), câu lệnh nào liệt kê TẤT CẢ các lớp (`LOP`), KỂ CẢ lớp chưa có sinh viên nào?",
    optionsEn: [
      "SELECT * FROM LOP INNER JOIN SINHVIEN ON LOP.MaLop = SINHVIEN.MaLop",
      "SELECT * FROM LOP CROSS JOIN SINHVIEN",
      "SELECT * FROM LOP LEFT JOIN SINHVIEN ON LOP.MaLop = SINHVIEN.MaLop",
      "SELECT * FROM LOP WHERE MaLop IN (SELECT MaLop FROM SINHVIEN)"
    ],
    optionsVi: [
      "SELECT * FROM LOP INNER JOIN SINHVIEN ON ...",
      "SELECT * FROM LOP CROSS JOIN SINHVIEN",
      "SELECT * FROM LOP LEFT JOIN SINHVIEN ON LOP.MaLop = SINHVIEN.MaLop",
      "SELECT * FROM LOP WHERE MaLop IN (SELECT MaLop FROM SINHVIEN)"
    ],
    answer: 2,
    explain: "INNER JOIN hoặc IN sẽ làm mất các lớp chưa có sinh viên; LEFT JOIN giữ toàn bộ bảng bên trái (LOP)!",
    ref: "Chuong 4 Bai tap thuc hanh VKU · PracticeDB / QLDIEM"
  },
  {
    id: "db_c7_31", ch: 7, kind: "theory", diff: "medium", hot: false,
    promptEn: "What is the difference between `UNION` and `UNION ALL` in SQL?",
    promptVi: "`UNION` và `UNION ALL` trong SQL khác nhau ở điểm nào?",
    optionsEn: [
      "`UNION ALL` removes duplicates; `UNION` keeps duplicates",
      "`UNION` joins columns horizontally; `UNION ALL` filters rows",
      "`UNION ALL` requires different numbers of columns",
      "`UNION` removes duplicate rows (slower due to sort/distinct); `UNION ALL` keeps all rows including duplicates (faster)"
    ],
    optionsVi: [
      "`UNION ALL` xóa trùng; `UNION` giữ trùng",
      "`UNION` nối cột ngang; `UNION ALL` lọc dòng",
      "`UNION ALL` cho phép khác số cột",
      "`UNION` tự loại bỏ dòng trùng lặp; `UNION ALL` giữ nguyên mọi dòng kể cả trùng lặp (chạy nhanh hơn)"
    ],
    answer: 3,
    explain: "UNION tương đương hợp tập hợp (loại trùng); UNION ALL giữ nguyên bản sao.",
    ref: "Chapter4_session3.pdf · Set Operations"
  },
  {
    id: "db_c7_32", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "In Practice Lab 2 (`QLDIEM`), which query finds classes having MORE THAN 2 students?",
    promptVi: "Trong Bài thực hành 2 (`QLDIEM`), câu SQL nào tìm các lớp có nhiều hơn 2 sinh viên?",
    optionsEn: [
      "SELECT MaLop, COUNT(*) AS SoSV FROM SINHVIEN GROUP BY MaLop HAVING COUNT(*) > 2",
      "SELECT MaLop, COUNT(*) FROM SINHVIEN WHERE COUNT(*) > 2 GROUP BY MaLop",
      "SELECT MaLop FROM SINHVIEN WHERE SoSV > 2",
      "SELECT DISTINCT MaLop FROM SINHVIEN HAVING COUNT(*) > 2"
    ],
    optionsVi: [
      "SELECT MaLop, COUNT(*) AS SoSV FROM SINHVIEN GROUP BY MaLop HAVING COUNT(*) > 2",
      "SELECT MaLop, COUNT(*) FROM SINHVIEN WHERE COUNT(*) > 2 GROUP BY MaLop",
      "SELECT MaLop FROM SINHVIEN WHERE SoSV > 2",
      "SELECT DISTINCT MaLop FROM SINHVIEN HAVING COUNT(*) > 2"
    ],
    answer: 0,
    explain: "Không được đặt COUNT(*) > 2 ở WHERE; phải gom nhóm `GROUP BY MaLop` rồi lọc nhóm bằng `HAVING COUNT(*) > 2`.",
    ref: "Chuong 4 Bai tap thuc hanh VKU · Lab 2"
  },
  {
    id: "db_c7_33", ch: 7, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which DDL command adds a new column `Email VARCHAR(100)` to an existing table `Customer`?",
    promptVi: "Lệnh DDL nào dùng để thêm cột mới `Email VARCHAR(100)` vào bảng `Customer` đang tồn tại (Slide 35 Session 1)?",
    optionsEn: [
      "UPDATE Customer ADD Email VARCHAR(100)",
      "ALTER TABLE Customer ADD Email VARCHAR(100)",
      "MODIFY TABLE Customer INSERT Email VARCHAR(100)",
      "CREATE COLUMN Email VARCHAR(100) ON Customer"
    ],
    optionsVi: [
      "UPDATE Customer ADD Email VARCHAR(100)",
      "ALTER TABLE Customer ADD Email VARCHAR(100)",
      "MODIFY TABLE Customer INSERT Email VARCHAR(100)",
      "CREATE COLUMN Email VARCHAR(100) ON Customer"
    ],
    answer: 1,
    explain: "Slide 35 Session 1: `ALTER TABLE table_name ADD column_name datatype`.",
    ref: "Chapter4_session1.pdf · Slide 35"
  },
  {
    id: "db_c7_34", ch: 7, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which statement is TRUE about creating tables with Foreign Keys in SQL (Slide 27)?",
    promptVi: "Điều nào ĐÚNG khi tạo các bảng có liên kết Khóa ngoại trong SQL?",
    optionsEn: [
      "The child table must be created before the parent table",
      "Order of table creation never matters",
      "The referenced (parent) table MUST be created BEFORE the referencing (child) table",
      "Both tables must share the same table name"
    ],
    optionsVi: [
      "Phải tạo bảng con trước bảng cha",
      "Thứ tự tạo bảng không quan trọng",
      "Bảng cha (chứa PK được tham chiếu) BẮT BUỘC phải được tạo TRƯỚC bảng con (chứa FK)",
      "Hai bảng phải trùng tên"
    ],
    answer: 2,
    explain: "Slide 27 Session 1: 'Parent table must be created before child table' (nếu không câu CREATE TABLE bảng con sẽ báo lỗi không tìm thấy bảng cha).",
    ref: "Chapter4_session1.pdf · Slide 27"
  },
  {
    id: "db_c7_35", ch: 7, kind: "code", diff: "hard", hot: true,
    promptEn: "In `Product(P_Code, P_Price, V_Code)`, if `V_Code` is NULL for some rows, what happens with `WHERE P_Price > 50 OR V_Code = 21344` vs `WHERE V_Code NOT IN (21344, 24288)`?",
    promptVi: "Khi cột `V_Code` có chứa giá trị `NULL`, kết quả của `WHERE V_Code NOT IN (21344, 24288)` có lấy các dòng `V_Code IS NULL` không?",
    optionsEn: [
      "Yes, NULL is automatically treated as 'not in the list'",
      "SQL returns an error",
      "It returns ONLY rows where V_Code is NULL",
      "No — comparing NULL with `<>` yields UNKNOWN (not TRUE), so NULL rows are NOT returned unless `OR V_Code IS NULL` is added"
    ],
    optionsVi: [
      "Có, NULL tự động được tính là 'không nằm trong danh sách'",
      "SQL báo lỗi",
      "Chỉ trả về các dòng NULL",
      "Không! Mọi phép so sánh với NULL đều ra UNKNOWN (không phải TRUE), nên dòng NULL bị bỏ qua trừ khi viết thêm `OR V_Code IS NULL`"
    ],
    answer: 3,
    explain: "Bẫy kinh điển Three-Valued Logic trong SQL: `NULL != 21344` là `UNKNOWN` -> không lọt qua `WHERE`!",
    ref: "Chapter4_session2.pdf · IS NULL & Logic"
  },
  {
    id: "db_c7_36", ch: 7, kind: "theory", diff: "medium", hot: false,
    promptEn: "What is a 'Virtual Table' created with `CREATE VIEW` (Slide 37–39 Session 2)?",
    promptVi: "'View' được tạo bằng `CREATE VIEW` (Slide 37–39 Session 2) thực chất là gì?",
    optionsEn: [
      "A logical table based on a SELECT query that exists virtually/dynamically without permanently duplicating table data on disk (unless materialized)",
      "A full physical copy of every table stored in an .MDF file",
      "A backup archive .BAK file",
      "An index file for sorting"
    ],
    optionsVi: [
      "Một bảng ảo (logical table) định nghĩa từ câu lệnh SELECT, có thể dùng như bảng thật để truy vấn và kiểm soát phân quyền truy cập",
      "Một bản sao vật lý nhân đôi dữ liệu",
      "Tệp sao lưu .BAK",
      "Chỉ mục sắp xếp"
    ],
    answer: 0,
    explain: "Slide 37–39 Session 2: View provides users controlled access; logical table based on a SELECT query.",
    ref: "Chapter4_session2.pdf · Slide 37–39"
  },
  {
    id: "db_c7_37", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "In `Line(INV_Number, LINE_Number, P_Code)`, the schema on Slide 34 defines `CONSTRAINT UQ_Line UNIQUE(INV_Number, P_Code)`. What business rule does this enforce?",
    promptVi: "Trên Slide 34 Session 1, bảng `Line` có thêm `CONSTRAINT UQ_Line UNIQUE(INV_Number, P_Code)`. Ràng buộc này nhằm mục đích nghiệp vụ gì?",
    optionsEn: [
      "An invoice can have only 1 product total",
      "The same product (`P_Code`) cannot appear twice as separate lines within the SAME invoice (`INV_Number`)",
      "A product can only ever be sold on 1 invoice in history",
      "Line numbers can be duplicated"
    ],
    optionsVi: [
      "Mỗi hóa đơn chỉ được mua đúng 1 sản phẩm",
      "Ngăn không cho đặt trùng cùng một sản phẩm (`P_Code`) nhiều dòng trên cùng một hóa đơn (`INV_Number`)",
      "Một sản phẩm cả đời chỉ bán trên đúng 1 hóa đơn",
      "Cho phép trùng số dòng"
    ],
    answer: 1,
    explain: "Slide 34 Session 1 giải thích rõ: UQ_Line(INV_Number, P_Code) giúp không nhập trùng mã hàng trong cùng 1 hóa đơn.",
    ref: "Chapter4_session1.pdf · Slide 34"
  },
  {
    id: "db_c7_38", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "Which SQL command copies BOTH structure and matching rows of `SINHVIEN` in class `'DL01'` into a brand-new table `LOPDL01` in SQL Server (Practice Lab 3)?",
    promptVi: "Trong Bài thực hành 3 SQL Server, lệnh nào tạo bảng mới `LOPDL01` có cấu trúc giống `SINHVIEN` và chép luôn sinh viên lớp `'DL01'` sang?",
    optionsEn: [
      "INSERT INTO LOPDL01 FROM SINHVIEN WHERE MaLop = 'DL01'",
      "CREATE TABLE LOPDL01 = SELECT * FROM SINHVIEN",
      "SELECT * INTO LOPDL01 FROM SINHVIEN WHERE MaLop = 'DL01'",
      "COPY SINHVIEN TO LOPDL01"
    ],
    optionsVi: [
      "INSERT INTO LOPDL01 FROM SINHVIEN WHERE MaLop = 'DL01'",
      "CREATE TABLE LOPDL01 = SELECT * FROM SINHVIEN",
      "SELECT * INTO LOPDL01 FROM SINHVIEN WHERE MaLop = 'DL01'",
      "COPY SINHVIEN TO LOPDL01"
    ],
    answer: 2,
    explain: "Cú pháp T-SQL trong Lab 3 VKU: `SELECT * INTO NewTable FROM OldTable WHERE ...` tạo và chép dữ liệu luôn trong 1 lệnh!",
    ref: "Chuong 4 Bai tap thuc hanh VKU · Lab 3"
  },
  {
    id: "db_c7_39", ch: 7, kind: "theory", diff: "medium", hot: false,
    promptEn: "In SQL Server DML Triggers (Practice Lab 4 — `Order_Management`), how can a single trigger on `T_ORDER_LINE` detect whether the firing event was an `INSERT` (and not UPDATE or DELETE)?",
    promptVi: "Trong bài Trigger trên bảng `T_ORDER_LINE` (Lab 4 VKU), làm sao kiểm tra hành động kích hoạt trigger chính là `INSERT`?",
    optionsEn: [
      "`EVENT_NAME() = 'UPDATE'`",
      "`EXISTS (SELECT * FROM deleted) AND EXISTS (SELECT * FROM inserted)`",
      "`NOT EXISTS (SELECT * FROM inserted)`",
      "`EXISTS (SELECT * FROM inserted) AND NOT EXISTS (SELECT * FROM deleted)`"
    ],
    optionsVi: [
      "`EVENT_NAME() = 'UPDATE'`",
      "Cả hai bảng `inserted` và `deleted` đều có dữ liệu (đó là UPDATE)",
      "Không tồn tại bảng `inserted` (đó là DELETE)",
      "Bảng `inserted` có dòng và `NOT EXISTS (SELECT * FROM deleted)` (đúng hướng dẫn Lab 4!)"
    ],
    answer: 3,
    explain: "Hướng dẫn nguyên văn trong Lab 4 VKU: `not exists (select * from deleted)` khi trigger chạy (kèm inserted có dòng) nghĩa là hành động INSERT đã thực thi.",
    ref: "Chuong 4 Bai tap thuc hanh VKU · Lab 4"
  },
  {
    id: "db_c7_40", ch: 7, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which SQL command permanently removes the entire table definition, its data, and its constraints from the database?",
    promptVi: "Lệnh nào xóa vĩnh viễn cả cấu trúc bảng, dữ liệu lẫn mọi ràng buộc khỏi CSDL?",
    optionsEn: ["DROP TABLE", "TRUNCATE TABLE", "DELETE FROM", "ALTER TABLE"],
    optionsVi: ["DROP TABLE", "TRUNCATE TABLE", "DELETE FROM", "ALTER TABLE"],
    answer: 0,
    explain: "DELETE/TRUNCATE chỉ xóa dữ liệu (giữ lại vỏ bảng); DROP TABLE xóa bay cả bảng khỏi CSDL.",
    ref: "Chapter4_session1.pdf · Slide 37, 54"
  },
  {
    id: "db_c7_41", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "Look at: `SELECT employee_id, first_name, salary FROM Employees WHERE salary > (SELECT AVG(salary) FROM Employees) ORDER BY salary;` What type of subquery is `(SELECT AVG(salary) FROM Employees)`?",
    promptVi: "Trong câu SQL Slide 13 Session 3: `WHERE salary > (SELECT AVG(salary) FROM Employees)`, truy vấn con đó thuộc loại nào?",
    optionsEn: [
      "Correlated Multi-valued Subquery",
      "Noncorrelated Scalar Subquery (returns 1 single value: 1 row, 1 column)",
      "Virtual Table Subquery",
      "Self-Join Subquery"
    ],
    optionsVi: [
      "Truy vấn con tương quan đa giá trị",
      "Truy vấn con độc lập đơn giá trị (Noncorrelated Scalar Subquery — trả về đúng 1 ô duy nhất)",
      "Bảng ảo",
      "Tự kết nối"
    ],
    answer: 1,
    explain: "Slide 5, 13 Session 3: `AVG(salary)` trả về đúng 1 giá trị đơn và không phụ thuộc truy vấn ngoài -> Noncorrelated Scalar Subquery.",
    ref: "Chapter4_session3.pdf · Slide 5, 13"
  },
  {
    id: "db_c7_42", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "What does `SELECT * FROM Product WHERE V_Code IN (21344, 24288)` return compared to `V_Code = 21344 OR V_Code = 24288` (Slide 17 Session 2)?",
    promptVi: "So sánh `WHERE V_Code IN (21344, 24288)` và `WHERE V_Code = 21344 OR V_Code = 24288` (Slide 17 Session 2):",
    optionsEn: [
      "`IN` returns the intersection (empty set)",
      "`IN` sorts the rows automatically while `OR` does not",
      "They are logically equivalent and return the exact same result set (provided values in the list share compatible data types)",
      "`IN` only works with text strings"
    ],
    optionsVi: [
      "`IN` trả về phần giao (tập rỗng)",
      "`IN` tự sắp xếp còn `OR` thì không",
      "Hai biểu thức hoàn toàn tương đương logic và cho ra cùng tập kết quả (các phần tử trong IN phải cùng kiểu dữ liệu)",
      "`IN` chỉ chạy với chuỗi chữ"
    ],
    answer: 2,
    explain: "Slide 17 Session 2 đối chiếu song song hai câu lệnh này là tương đương nhau.",
    ref: "Chapter4_session2.pdf · Slide 17"
  },
  {
    id: "db_c7_43", ch: 7, kind: "theory", diff: "easy", hot: false,
    promptEn: "What happens if an `INSERT INTO` statement omits a column that was declared `DEFAULT '615'` and is not specified in the column list (Slide 46)?",
    promptVi: "Khi chạy lệnh `INSERT INTO` mà bỏ qua một cột đã khai báo `DEFAULT '615'` trong bảng (Slide 46 Session 1), SQL sẽ điền gì vào cột đó?",
    optionsEn: ["Throws a runtime error", "Always fills 0", "Always leaves it NULL", "Automatically assigns the defined `DEFAULT` value ('615')"],
    optionsVi: ["Báo lỗi ngay", "Luôn điền 0", "Luôn để NULL", "Tự động gán giá trị `DEFAULT` đã định nghĩa là `'615'`"],
    answer: 3,
    explain: "Slide 46 Session 1: Nếu không liệt kê trong INSERT, SQL gán: next IDENTITY -> hoặc DEFAULT -> hoặc NULL -> hoặc computed value.",
    ref: "Chapter4_session1.pdf · Slide 46"
  },
  {
    id: "db_c7_44", ch: 7, kind: "code", diff: "hard", hot: true,
    promptEn: "Why is `WHERE salary > (SELECT salary FROM employees WHERE dept_id = 10)` INVALID while `WHERE salary > ALL (SELECT salary FROM employees WHERE dept_id = 10)` works when dept 10 has 3 employees?",
    promptVi: "Vì sao câu `WHERE salary > (SELECT salary FROM employees WHERE dept_id = 10)` bị LỖI khi phòng 10 có 3 nhân viên, còn thêm `ALL` thì chạy đúng?",
    optionsEn: [
      "Because `>` alone expects a single scalar value, whereas `> ALL` accepts a multi-valued list",
      "Because `SELECT salary` requires `ORDER BY`",
      "Because `dept_id = 10` cannot be used in a subquery",
      "Because `ALL` turns `salary` into an integer"
    ],
    optionsVi: [
      "Vì toán tử `>` đứng một mình chỉ so sánh được với 1 giá trị đơn (Scalar), còn `> ALL` so sánh được với một danh sách nhiều dòng",
      "Vì bắt buộc có `ORDER BY`",
      "Vì không được lọc `dept_id = 10` trong subquery",
      "Vì `ALL` ép kiểu lương"
    ],
    answer: 0,
    explain: "Slide 16, 19 Session 3: So sánh đơn `=, >, <` bị lỗi khi subquery trả nhiều dòng -> phải dùng `IN`, `ANY` hoặc `ALL`.",
    ref: "Chapter4_session3.pdf · Slide 16–21"
  },
  {
    id: "db_c7_45", ch: 7, kind: "theory", diff: "medium", hot: false,
    promptEn: "What is a 'Self Join' in SQL?",
    promptVi: "'Self Join' trong SQL là gì?",
    optionsEn: [
      "Joining two databases on different servers",
      "Joining a table with ITSELF (using two distinct table aliases, e.g., finding an employee's manager from the same `Employees` table)",
      "Joining a table with a View without an ON condition",
      "Joining only NULL columns"
    ],
    optionsVi: [
      "Nối hai CSDL trên 2 máy chủ",
      "Kết nối một bảng với CHÍNH NÓ bằng cách đặt hai bí danh (aliases) khác nhau — VD: tìm tên sếp từ cột `manager_id` trên cùng bảng `Employees`",
      "Nối bảng với View không cần điều kiện ON",
      "Chỉ nối các cột NULL"
    ],
    answer: 1,
    explain: "Self Join là ứng dụng của quan hệ đệ quy Step 6 trong SQL: đặt `FROM Employees e JOIN Employees m ON e.manager_id = m.emp_id`.",
    ref: "Chapter4_session3.pdf"
  },
  {
    id: "db_c7_46", ch: 7, kind: "theory", diff: "medium", hot: false,
    promptEn: "In SQL, what does a `CROSS JOIN` between Table A (m rows) and Table B (n rows) produce?",
    promptVi: "Phép `CROSS JOIN` giữa bảng A (m dòng) và bảng B (n dòng) trong SQL tạo ra kết quả gì?",
    optionsEn: [
      "Only matching rows",
      "m + n rows",
      "The Cartesian product containing m × n rows (every row of A paired with every row of B)",
      "Only NULL rows"
    ],
    optionsVi: [
      "Chỉ các dòng khớp",
      "m + n dòng",
      "Tích Descartes gồm m × n dòng (mỗi dòng của A ghép với mọi dòng của B)",
      "Chỉ các dòng NULL"
    ],
    answer: 2,
    explain: "CROSS JOIN trong SQL tương đương phép tích Descartes (×) ở Đại số quan hệ.",
    ref: "Chapter4_session2–3"
  },
  {
    id: "db_c7_47", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "Look at: `SELECT DeptID, AVG(Salary) AS AvgSal FROM Emp WHERE AvgSal > 5000 GROUP BY DeptID;` — Identify ALL SQL errors in this query!",
    promptVi: "Xét câu lệnh: `SELECT DeptID, AVG(Salary) AS AvgSal FROM Emp WHERE AvgSal > 5000 GROUP BY DeptID;`. Câu lệnh này mắc những lỗi nào?",
    optionsEn: [
      "Only missing semicolon",
      "AVG() cannot be used with GROUP BY",
      "`GROUP BY` must come before `FROM`",
      "Two errors: (1) Filtering group aggregate must be in `HAVING`, not `WHERE`; (2) `WHERE` runs before `SELECT` so alias `AvgSal` is unknown in `WHERE` — must write `HAVING AVG(Salary) > 5000`"
    ],
    optionsVi: [
      "Chỉ thiếu dấu chấm phẩy",
      "AVG() không dùng được với GROUP BY",
      "`GROUP BY` phải đứng trước `FROM`",
      "Mắc 2 lỗi lớn: (1) Lọc điều kiện hàm gộp phải dùng `HAVING`, không dùng `WHERE`; (2) `WHERE` chạy trước `SELECT` nên chưa hiểu bí danh `AvgSal` — sửa đúng là `HAVING AVG(Salary) > 5000`"
    ],
    answer: 3,
    explain: "Kiểm tra đồng thời 2 nguyên tắc vàng SQL Slide 33–35 Session 2!",
    ref: "Chapter4_session2.pdf · Slide 33–35"
  },
  {
    id: "db_c7_48", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "In SQL `LIKE`, which pattern matches a 5-character code where the 2nd character is `'A'` and the code ends with `'9'`?",
    promptVi: "Trong `LIKE`, mẫu nào khớp đúng mã sản phẩm dài đúng 5 ký tự, ký tự thứ 2 là `'A'` và kết thúc bằng `'9'`?",
    optionsEn: ["`LIKE '_A__9'`", "`LIKE '%A%9'`", "`LIKE 'A___9'`", "`LIKE '_A%9_'`"],
    optionsVi: ["`LIKE '_A__9'`", "`LIKE '%A%9'`", "`LIKE 'A___9'`", "`LIKE '_A%9_'`"],
    answer: 0,
    explain: "Mỗi dấu gạch dưới `_` đại diện đúng 1 ký tự: `_` (vị trí 1) + `A` (vị trí 2) + `__` (vị trí 3, 4) + `9` (vị trí 5) = 5 ký tự!",
    ref: "Chapter4_session2.pdf · Slide 16"
  },
  {
    id: "db_c7_49", ch: 7, kind: "theory", diff: "easy", hot: false,
    promptEn: "According to Chapter 4 Session 1, what was SQL originally called when created at IBM Research Lab (1974–1979)?",
    promptVi: "Theo Slide 4 Chapter 4 Session 1, tiền thân của ngôn ngữ SQL tại phòng nghiên cứu IBM (1974–1979) có tên là gì?",
    optionsEn: ["JavaQL", "Sequel (later renamed SQL)", "MongoQuery", "NoSQL"],
    optionsVi: ["JavaQL", "Sequel (sau này đổi tên thành SQL)", "MongoQuery", "NoSQL"],
    answer: 1,
    explain: "Slide 3–4 Session 1: E.F. Codd đề xuất CSDL quan hệ (1970); System R và ngôn ngữ Sequel tại IBM Research Lab (1974–1979).",
    ref: "Chapter4_session1.pdf · Slide 3–4"
  },
  {
    id: "db_c7_50", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "What does `SELECT MAX(P_Price), MIN(P_Price) FROM Product;` return if all `P_Price` values are positive except one row with `P_Price = NULL`?",
    promptVi: "Hàm `MAX(P_Price)` và `MIN(P_Price)` xử lý thế nào nếu trong bảng `Product` có một dòng có `P_Price = NULL`?",
    optionsEn: [
      "`MIN` returns NULL",
      "`MAX` and `MIN` both return 0",
      "Both `MAX` and `MIN` ignore the NULL value and compute over non-NULL values only",
      "SQL throws a NullPointerException"
    ],
    optionsVi: [
      "`MIN` trả về NULL",
      "Cả hai trả về 0",
      "Tất cả hàm tổng hợp (`MIN, MAX, SUM, AVG, COUNT(col)`) đều bỏ qua giá trị `NULL` (ngoại trừ `COUNT(*)`)",
      "SQL ném lỗi"
    ],
    answer: 2,
    explain: "Slide 26–30 Session 2: Mọi aggregate function trừ `COUNT(*)` đều bỏ qua NULL.",
    ref: "Chapter4_session2.pdf · Slide 26–30"
  },
  {
    id: "db_c7_51", ch: 7, kind: "theory", diff: "medium", hot: false,
    promptEn: "In SQL Server date comparisons (Slide 9 Session 2), what is the standard unambiguous date string format used on the slide (`P_InDate >= '2018-01-20'`)?",
    promptVi: "Trong so sánh ngày tháng SQL (Slide 9 Session 2), định dạng chuỗi ngày chuẩn được dùng trên slide là gì?",
    optionsEn: ["`dd-mm-yy`", "`mm/yyyy/dd`", "`dd.mm.yyyy`", "`yyyy-mm-dd` (ISO format, e.g., `'2018-01-20'`)"],
    optionsVi: ["`dd-mm-yy`", "`mm/yyyy/dd`", "`dd.mm.yyyy`", "`yyyy-mm-dd` (VD: `'2018-01-20'`)"],
    answer: 3,
    explain: "Slide 9 Session 2: `WHERE P_InDate >= '2018-01-20'`.",
    ref: "Chapter4_session2.pdf · Slide 9"
  },
  {
    id: "db_c7_52", ch: 7, kind: "theory", diff: "medium", hot: false,
    promptEn: "Which SQL statement adds a Primary Key constraint named `pk_emp` on `EmpID` to an existing `Employee` table?",
    promptVi: "Câu lệnh nào thêm ràng buộc Khóa chính tên `pk_emp` trên cột `EmpID` cho một bảng `Employee` đã có sẵn?",
    optionsEn: [
      "ALTER TABLE Employee ADD CONSTRAINT pk_emp PRIMARY KEY (EmpID);",
      "UPDATE TABLE Employee SET PRIMARY KEY = EmpID;",
      "INSERT CONSTRAINT pk_emp INTO Employee;",
      "CREATE PRIMARY KEY ON Employee(EmpID);"
    ],
    optionsVi: [
      "ALTER TABLE Employee ADD CONSTRAINT pk_emp PRIMARY KEY (EmpID);",
      "UPDATE TABLE Employee SET PRIMARY KEY = EmpID;",
      "INSERT CONSTRAINT pk_emp INTO Employee;",
      "CREATE PRIMARY KEY ON Employee(EmpID);"
    ],
    answer: 0,
    explain: "Dùng `ALTER TABLE ... ADD CONSTRAINT ... PRIMARY KEY (...)`.",
    ref: "Chapter4_session1.pdf · Slide 25, 35–36"
  },
  {
    id: "db_c7_53", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "In `Product` (`P_InDate`, `V_Code`), which query sorts results first by `V_Code` ascending, and within the same `V_Code`, by `P_Price` descending (Slide 23–25)?",
    promptVi: "Câu lệnh nào sắp xếp danh sách sản phẩm tăng dần theo `V_Code`, nếu trùng `V_Code` thì sắp giảm dần theo `P_Price` (Cascading ORDER BY — Slide 24)?",
    optionsEn: [
      "ORDER BY V_Code, P_Price ASC",
      "ORDER BY V_Code ASC, P_Price DESC",
      "ORDER BY V_Code DESC, P_Price ASC",
      "GROUP BY V_Code, P_Price DESC"
    ],
    optionsVi: [
      "ORDER BY V_Code, P_Price ASC",
      "ORDER BY V_Code ASC, P_Price DESC",
      "ORDER BY V_Code DESC, P_Price ASC",
      "GROUP BY V_Code, P_Price DESC"
    ],
    answer: 1,
    explain: "Slide 24–25 Session 2: Cascading ORDER BY chỉ định chiều ASC/DESC riêng cho từng cột cách nhau bằng dấu phẩy.",
    ref: "Chapter4_session2.pdf · Slide 23–25"
  },
  {
    id: "db_c7_54", ch: 7, kind: "code", diff: "hard", hot: true,
    promptEn: "What is the key difference between `WHERE col NOT IN (SELECT x FROM T)` and `WHERE NOT EXISTS (SELECT * FROM T WHERE T.x = Outer.col)` when `T.x` can contain `NULL`?",
    promptVi: "Điểm khác biệt nguy hiểm giữa `NOT IN (SELECT x FROM T)` và `NOT EXISTS (...)` khi cột `T.x` có chứa giá trị `NULL` là gì?",
    optionsEn: [
      "No difference at all",
      "`NOT EXISTS` always returns 0 rows when any NULL exists in T",
      "If `T.x` contains even ONE `NULL`, `NOT IN` evaluates to UNKNOWN and returns ZERO rows; `NOT EXISTS` handles NULLs safely and still returns unmatched rows!",
      "`NOT IN` runs faster because it skips NULLs"
    ],
    optionsVi: [
      "Không khác nhau",
      "`NOT EXISTS` luôn trả về 0 dòng khi có NULL",
      "Nếu tập con của `NOT IN` chứa dù chỉ 1 giá trị `NULL`, cả `NOT IN` trả về rỗng (0 dòng!); còn `NOT EXISTS` kiểm tra tồn tại an toàn và vẫn trả kết quả đúng!",
      "`NOT IN` nhanh hơn"
    ],
    answer: 2,
    explain: "Bẫy kinh điển SQL: `v NOT IN (1, 2, NULL)` ⇔ `v!=1 AND v!=2 AND v!=NULL` ⇔ `UNKNOWN` -> cả câu `WHERE` trống trơn!",
    ref: "Chapter4_session3.pdf · Subqueries & NULL trap"
  },
  {
    id: "db_c7_55", ch: 7, kind: "theory", diff: "easy", hot: false,
    promptEn: "In SQL Server Practice Lab 5 (Security & Administration), what file extension is created when backing up database `QLDIEM`?",
    promptVi: "Trong Bài thực hành 5 (Bảo mật & Sao lưu CSDL `QLDIEM`), tập tin backup chuẩn của SQL Server có phần mở rộng là gì?",
    optionsEn: [".MDF", ".LDF", ".SQL", ".BAK (e.g., BK_QLDIEM.bak)"],
    optionsVi: [".MDF", ".LDF", ".SQL", ".BAK (VD: BK_QLDIEM.bak)"],
    answer: 3,
    explain: "Lab 5 Nội dung 7: Thực hiện backup CSDL QLDIEM lưu vào tập tin `BK_QLDIEM.bak`.",
    ref: "Chuong 4 Bai tap thuc hanh VKU · Lab 5"
  },
  {
    id: "db_c7_56", ch: 7, kind: "theory", diff: "medium", hot: false,
    promptEn: "In SQL Server Practice Lab 4, what is a key difference between a Stored Procedure and a User-Defined Function (UDF)?",
    promptVi: "Trong Bài thực hành 4 T-SQL, khác biệt chính giữa Stored Procedure và Hàm do người dùng định nghĩa (Function) là gì?",
    optionsEn: [
      "A Function must return a value and can be called directly inside `SELECT`, whereas a Stored Procedure is invoked via `EXEC` and can use `OUTPUT` parameters / perform DML",
      "A Stored Procedure cannot accept parameters",
      "A Function cannot accept parameters",
      "Functions can drop databases while Procedures cannot"
    ],
    optionsVi: [
      "Function bắt buộc có `RETURN` giá trị và nhúng được trực tiếp trong `SELECT`; còn Stored Procedure gọi bằng `EXEC`, có thể dùng tham số `OUTPUT` và làm thay đổi dữ liệu (INSERT/UPDATE/DELETE)",
      "Procedure không nhận tham số",
      "Function không nhận tham số",
      "Function xóa được CSDL còn Procedure thì không"
    ],
    answer: 0,
    explain: "Đúng phân biệt chức năng 2 nhóm bài tập Stored Procedure và Function trong Lab 4 VKU.",
    ref: "Chuong 4 Bai tap thuc hanh VKU · Lab 4"
  },
  {
    id: "db_c7_57", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "In `Invoice(INV_Number, CUS_Code, INV_Date)` (Slide 33 Session 1), `INV_Date DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL` means:",
    promptVi: "Trong bảng `Invoice` (Slide 33 Session 1), khai báo `INV_Date DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL` có ý nghĩa gì?",
    optionsEn: [
      "The invoice date can be left NULL",
      "If omitted on `INSERT`, SQL automatically fills the current system date/time, and NULL is disallowed",
      "Only dates before 1900 are allowed",
      "All invoices share the same fixed date '2000-01-01'"
    ],
    optionsVi: [
      "Ngày hóa đơn được phép NULL",
      "Nếu không nhập khi `INSERT`, hệ thống tự động điền ngày giờ hiện tại (`CURRENT_TIMESTAMP`) và không cho phép để NULL",
      "Chỉ nhận ngày trước năm 1900",
      "Mọi hóa đơn cùng ngày '2000-01-01'"
    ],
    answer: 1,
    explain: "Slide 33 Session 1 minh họa rõ `CURRENT_TIMESTAMP` làm giá trị mặc định cho cột ngày hóa đơn.",
    ref: "Chapter4_session1.pdf · Slide 33"
  },
  {
    id: "db_c7_58", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "Look at: `SELECT ... FROM Employees WHERE department_id IN (SELECT department_id FROM departments WHERE location_id = 1700);`. Which `JOIN` query produces the equivalent rows?",
    promptVi: "Câu `SELECT` dùng `IN (SELECT department_id FROM departments WHERE location_id = 1700)` cho cùng kết quả tương đương với câu `JOIN` nào?",
    optionsEn: [
      "LEFT JOIN departments ON location_id = 1700",
      "CROSS JOIN departments",
      "INNER JOIN departments d ON e.department_id = d.department_id WHERE d.location_id = 1700",
      "RIGHT JOIN departments ON e.employee_id = d.department_id"
    ],
    optionsVi: [
      "LEFT JOIN departments ON location_id = 1700",
      "CROSS JOIN departments",
      "INNER JOIN departments d ON e.department_id = d.department_id WHERE d.location_id = 1700",
      "RIGHT JOIN departments"
    ],
    answer: 2,
    explain: "Do department_id là PK của bảng departments (nên mỗi nhân viên khớp tối đa 1 phòng ban), INNER JOIN + WHERE d.location_id = 1700 cho kết quả tương đương hoàn toàn!",
    ref: "Chapter4_session3.pdf · Slide 17 & Joins"
  },
  {
    id: "db_c7_59", ch: 7, kind: "theory", diff: "medium", hot: false,
    promptEn: "What does `ON DELETE SET NULL` require on the child table's Foreign Key column?",
    promptVi: "Khi đặt `ON DELETE SET NULL` cho Khóa ngoại ở bảng con, cột Khóa ngoại đó BẮT BUỘC phải thỏa điều kiện gì?",
    optionsEn: [
      "It must be the table's Primary Key",
      "It must have a CHECK (col > 0) constraint",
      "It must be declared NOT NULL",
      "It must ALLOW NULL values (cannot be declared NOT NULL or part of a Primary Key)"
    ],
    optionsVi: [
      "Phải là Khóa chính bảng con",
      "Phải có ràng buộc CHECK (> 0)",
      "Phải khai báo NOT NULL",
      "Cột FK ở bảng con PHẢI cho phép NULL (không được khai báo NOT NULL hay nằm trong PK)"
    ],
    answer: 3,
    explain: "Slide 28 Session 1: Nếu FK mang NOT NULL hoặc là một phần của PK, đặt SET NULL sẽ mâu thuẫn ràng buộc khi cha bị xóa!",
    ref: "Chapter4_session1.pdf · Slide 28"
  },
  {
    id: "db_c7_60", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "In Lab 2 (`QLDIEM`), which SQL statement finds the student(s) with the HIGHEST grade in a specific course `'CSDL'` (even if multiple students tie for top score)?",
    promptVi: "Trong Lab 2 (`QLDIEM`), câu SQL nào tìm TẤT CẢ sinh viên có điểm môn `'CSDL'` CAO NHẤT (kể cả khi nhiều bạn đồng điểm cao nhất)?",
    optionsEn: [
      "`WHERE MaHP = 'CSDL' AND Diem = (SELECT MAX(Diem) FROM KETQUA WHERE MaHP = 'CSDL')`",
      "`WHERE MaHP = 'CSDL' AND ROWNUM = 1` without sorting",
      "`WHERE Diem > (SELECT MAX(Diem) FROM KETQUA)`",
      "`SELECT TOP 1` (if there's a tie without WITH TIES, it misses other tied students!)"
    ],
    optionsVi: [
      "`WHERE MaHP = 'CSDL' AND Diem = (SELECT MAX(Diem) FROM KETQUA WHERE MaHP = 'CSDL')`",
      "Không sắp xếp mà lấy dòng 1",
      "`Diem > MAX(Diem)`",
      "Chỉ `SELECT TOP 1` (sẽ làm rớt các sinh viên bằng điểm cao nhất khác)"
    ],
    answer: 0,
    explain: "Dùng Scalar Subquery `= (SELECT MAX(Diem) ...)` là chuẩn nhất để lấy đủ mọi sinh viên đạt điểm cao nhất (kể cả đồng hạng)!",
    ref: "Chuong 4 Bai tap thuc hanh VKU · Lab 2"
  },
  {
    id: "db_c7_61", ch: 7, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which SQL command is used to insert two new rows into table `Vendor` in a single statement (Slide 45 Session 1)?",
    promptVi: "Cách viết hợp lệ để chèn 2 dòng mới vào bảng `Vendor` trong cùng 1 câu lệnh `INSERT` (Slide 45 Session 1) là gì?",
    optionsEn: [
      "INSERT Vendor ROW1(...) ROW2(...)",
      "INSERT INTO Vendor VALUES (21226, ...), (21231, ...);",
      "ADD INTO Vendor VALUES (21226, ...) AND (21231, ...);",
      "UPDATE Vendor INSERT VALUES (...), (...);"
    ],
    optionsVi: [
      "INSERT Vendor ROW1(...) ROW2(...)",
      "INSERT INTO Vendor VALUES (21226, ...), (21231, ...);",
      "ADD INTO Vendor ...",
      "UPDATE Vendor INSERT ..."
    ],
    answer: 1,
    explain: "Slide 45 Session 1: Ngăn cách nhiều bộ dữ liệu sau `VALUES` bằng dấu phẩy `,`.",
    ref: "Chapter4_session1.pdf · Slide 45"
  },
  {
    id: "db_c7_62", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "In Lab 2 (`QLDIEM`), how do you find students who scored `< 5` on their 1st attempt (`LanThi = 1`) and have NOT retaken the 2nd attempt (`LanThi = 2`)?",
    promptVi: "Trong Lab 2 (`QLDIEM`), cách chuẩn để tìm sinh viên thi lần 1 (`LanThi = 1`) dưới 5 điểm mà CHƯA thi lại lần 2 (`LanThi = 2`) cùng học phần đó là gì?",
    optionsEn: [
      "WHERE LanThi = 1 AND Diem < 5 AND LanThi <> 2",
      "WHERE Diem < 5 GROUP BY MaSV",
      "Filter `LanThi = 1 AND Diem < 5` AND `NOT EXISTS (SELECT * FROM KETQUA k2 WHERE k2.MaSV = k1.MaSV AND k2.MaHP = k1.MaHP AND k2.LanThi = 2)`",
      "WHERE Diem < 5 OR LanThi = 2"
    ],
    optionsVi: [
      "Chỉ viết `LanThi = 1 AND Diem < 5 AND LanThi <> 2` (vô nghĩa trên cùng 1 dòng!)",
      "Chỉ `GROUP BY MaSV`",
      "Lọc dòng `k1` có `LanThi = 1 AND Diem < 5` kết hợp `NOT EXISTS (SELECT * FROM KETQUA k2 WHERE k2.MaSV = k1.MaSV AND k2.MaHP = k1.MaHP AND k2.LanThi = 2)`",
      "Dùng `OR LanThi = 2`"
    ],
    answer: 2,
    explain: "Cùng nguyên lý câu Boats (đệ quy/tương quan dòng): không thể kiểm tra vừa =1 vừa =2 trên cùng 1 dòng k1 -> dùng Correlated Subquery `NOT EXISTS`!",
    ref: "Chuong 4 Bai tap thuc hanh VKU · Lab 2"
  },
  {
    id: "db_c7_63", ch: 7, kind: "theory", diff: "easy", hot: false,
    promptEn: "What is the exact byte storage / precision difference between `DECIMAL(p, s)` (exact numeric) and `FLOAT(n)` / `REAL` (approximate numeric) on Slide 12 Session 1?",
    promptVi: "Theo Slide 12–13 Session 1, khi lưu tiền tệ hoặc số chính xác tuyệt đối nên chọn nhóm kiểu nào?",
    optionsEn: [
      "FLOAT or REAL only",
      "VARCHAR(50)",
      "BIT or TINYINT",
      "Exact numerics (`DECIMAL`, `NUMERIC`, or `MONEY`) rather than approximate floating-point (`FLOAT`, `REAL`)"
    ],
    optionsVi: [
      "Chỉ dùng FLOAT hoặc REAL",
      "VARCHAR(50)",
      "BIT hoặc TINYINT",
      "Nhóm số học chính xác Exact numerics (`DECIMAL`, `NUMERIC`, `MONEY`) thay vì nhóm xấp xỉ (`FLOAT`, `REAL`)"
    ],
    answer: 3,
    explain: "Slide 12–13 chia Exact numerics (int, decimal, numeric, money) và Approximate numerics (float, real dùng cho khoa học).",
    ref: "Chapter4_session1.pdf · Slide 12–13"
  },
  {
    id: "db_c7_64", ch: 7, kind: "code", diff: "medium", hot: true,
    promptEn: "Look at `CREATE TABLE Customer (..., CUS_Balance DECIMAL DEFAULT 0.00, CONSTRAINT CHECK_Area CHECK (CUS_AreaCode IN ('615','713','931')))` (Slide 32). Which `INSERT` fails?",
    promptVi: "Cho `CHECK (CUS_AreaCode IN ('615', '713', '931'))` (Slide 32). Lệnh `INSERT` nào bị từ chối bởi ràng buộc CHECK?",
    optionsEn: [
      "Inserting CUS_AreaCode = '840'",
      "Inserting CUS_AreaCode = '615' and omitting CUS_Balance",
      "Inserting CUS_AreaCode = '713' with CUS_Balance = 150.00",
      "Inserting CUS_AreaCode = '931'"
    ],
    optionsVi: [
      "Chèn `CUS_AreaCode = '840'`",
      "Chèn `'615'` và bỏ trống `CUS_Balance` (sẽ tự lấy DEFAULT 0.00)",
      "Chèn `'713'` với `CUS_Balance = 150.00`",
      "Chèn `'931'`"
    ],
    answer: 0,
    explain: "Giá trị `'840'` không nằm trong danh sách cho phép `('615', '713', '931')` của ràng buộc Domain CHECK.",
    ref: "Chapter4_session1.pdf · Slide 32"
  },
  {
    id: "db_c7_65", ch: 7, kind: "theory", diff: "medium", hot: false,
    promptEn: "What is the purpose of `BEGIN TRANSACTION` before running `UPDATE` or `DELETE` during testing (Slide 51)?",
    promptVi: "Việc viết `BEGIN TRANSACTION` trước khi chạy `UPDATE` / `DELETE` trên SQL Server (Slide 51 Session 1) nhằm mục đích gì?",
    optionsEn: [
      "To permanently delete the .LDF log file",
      "To allow `ROLLBACK;` to undo the DML changes back to the prior consistent state if a mistake occurred before `COMMIT;`",
      "To bypass Primary Key constraints",
      "To turn off `WHERE` filtering"
    ],
    optionsVi: [
      "Để xóa vĩnh viễn file .LDF",
      "Để có thể chạy `ROLLBACK;` hoàn tác lại trạng thái trước đó nếu lỡ sửa/xóa nhầm khi chưa gọi `COMMIT;`",
      "Để bỏ qua ràng buộc khóa chính",
      "Để tắt điều kiện WHERE"
    ],
    answer: 1,
    explain: "Slide 51: Mở đầu bằng `BEGIN TRANSACTION` giúp hoàn tác lệnh DML bằng `ROLLBACK` trước khi xác nhận `COMMIT`.",
    ref: "Chapter4_session1.pdf · Slide 47, 51"
  }
];
