/* ==========================================================================
   Database Systems — 95 Questions: Topics 4, 5, 6 (Ch 2 s3 & Ch 3 s1-s2)
   95 câu (C4: 30, C5: 35, C6: 30) · Đại số QH · FD · Armstrong · 1NF→BCNF
   ========================================================================== */

window.DB_Q_CH3 = [
  // ==================== CHUYÊN ĐỀ 4 (30 CÂU: Relational Algebra) ====================
  {
    id: "db_c4_01", ch: 4, kind: "theory", diff: "easy", hot: true,
    promptEn: "Which three relational algebra operations are UNARY operations (operating on a single relation)?",
    promptVi: "Ba phép toán nào trong Đại số quan hệ là phép toán MỘT NGÔI (thao tác trên đúng 1 bảng)?",
    optionsEn: [
      "Selection (σ), Projection (π), Rename (ρ)",
      "Union (∪), Intersection (∩), Set Difference (−)",
      "Cartesian Product (×), Join (⋈), Division (÷)",
      "Left Outer Join, Right Outer Join, Full Outer Join"
    ],
    optionsVi: [
      "Chọn (σ), Chiếu (π), Đổi tên (ρ)",
      "Hợp (∪), Giao (∩), Hiệu (−)",
      "Tích Đề-các (×), Kết nối (⋈), Chia (÷)",
      "Outer Join Trái, Phải, Toàn phần"
    ],
    answer: 0,
    explain: "Slide 3 Chapter 2 Session 3: Unary operations gồm Select (σ), Project (π), Rename (ρ).",
    ref: "Chapter2_session3.pdf · Slide 3"
  },
  {
    id: "db_c4_02", ch: 4, kind: "theory", diff: "easy", hot: true,
    promptEn: "What is an essential property of the Projection operation π_{A1,...,Ak}(r)?",
    promptVi: "Tính chất cốt lõi của Phép chiếu π_{A1,...,Ak}(r) là gì?",
    optionsEn: [
      "It always keeps duplicate rows unless DISTINCT is written",
      "Duplicate rows are automatically eliminated from the result because a relation is a set",
      "It filters rows horizontally using WHERE predicates",
      "It doubles the number of columns"
    ],
    optionsVi: [
      "Luôn giữ nguyên các dòng trùng nhau trừ khi ghi thêm DISTINCT",
      "Các dòng trùng lặp tự động bị loại bỏ khỏi kết quả vì một quan hệ là một tập hợp (set)",
      "Nó lọc các dòng theo chiều ngang",
      "Nó nhân đôi số cột"
    ],
    answer: 1,
    explain: "Slide 11 & Note 13/11: Vì quan hệ là một Set, Projection (π) tự động khử dòng trùng (VD: π_dept_name(instructor)).",
    ref: "Chapter2_session3.pdf · Slide 11–13 & Note 13/11"
  },
  {
    id: "db_c4_03", ch: 4, kind: "code", diff: "medium", hot: true,
    promptEn: "Table `instructor(ID, name, dept_name, salary)` has 12 rows across 7 distinct departments (e.g., 3 instructors in 'Comp. Sci.', 2 in 'Physics'). How many rows and columns does `π_{dept_name}(instructor)` return?",
    promptVi: "Bảng `instructor(ID, name, dept_name, salary)` có 12 giảng viên thuộc 7 khoa phân biệt. Kết quả của `π_{dept_name}(instructor)` có bao nhiêu dòng và bao nhiêu cột?",
    optionsEn: ["12 rows, 4 columns", "12 rows, 1 column", "7 rows, 1 column", "7 rows, 4 columns"],
    optionsVi: ["12 dòng, 4 cột", "12 dòng, 1 cột", "7 dòng, 1 cột", "7 dòng, 4 cột"],
    answer: 2,
    explain: "Ví dụ thầy dặn ở Note 13/11: Chiếu lấy dept_name chỉ giữ lại 1 cột và gộp các dòng trùng nhau còn đúng 7 dòng (7 khoa)!",
    ref: "Chapter2_session3.pdf · Slide 12–13 & Note 13/11"
  },
  {
    id: "db_c4_04", ch: 4, kind: "theory", diff: "easy", hot: true,
    promptEn: "Which operation selects tuples (rows) horizontally that satisfy a given predicate p?",
    promptVi: "Phép toán nào chọn các bộ (dòng) theo chiều ngang thỏa mãn một điều kiện vị từ p cho trước?",
    optionsEn: ["Projection (π)", "Rename (ρ)", "Union (∪)", "Selection (σ)"],
    optionsVi: ["Phép chiếu (π)", "Phép đổi tên (ρ)", "Phép hợp (∪)", "Phép chọn (σ)"],
    answer: 3,
    explain: "Selection σ_p(r) lọc theo hàng ngang thỏa điều kiện p, giữ nguyên toàn bộ các cột.",
    ref: "Chapter2_session3.pdf · Slide 4–5"
  },
  {
    id: "db_c4_05", ch: 4, kind: "code", diff: "medium", hot: true,
    promptEn: "Which relational algebra expression finds all instructors in the 'Physics' department with `salary > 90000`?",
    promptVi: "Biểu thức đại số quan hệ nào tìm các giảng viên thuộc khoa 'Physics' có lương > 90000?",
    optionsEn: [
      "σ_{dept_name='Physics' ∧ salary>90000}(instructor)",
      "π_{dept_name='Physics' ∧ salary>90000}(instructor)",
      "σ_{dept_name='Physics' ∨ salary>90000}(instructor)",
      "instructor ÷ Physics"
    ],
    optionsVi: [
      "σ_{dept_name='Physics' ∧ salary>90000}(instructor)",
      "π_{dept_name='Physics' ∧ salary>90000}(instructor)",
      "σ_{dept_name='Physics' ∨ salary>90000}(instructor)",
      "instructor ÷ Physics"
    ],
    answer: 0,
    explain: "Slide 10: Dùng Selection σ với phép hội logic ∧ (AND).",
    ref: "Chapter2_session3.pdf · Slide 10"
  },
  {
    id: "db_c4_06", ch: 4, kind: "code", diff: "medium", hot: true,
    promptEn: "Relation R has 4 columns and 10 rows; Relation S has 3 columns and 5 rows. How many columns and rows does the Cartesian Product `R × S` contain?",
    promptVi: "Quan hệ R có 4 cột, 10 dòng; Quan hệ S có 3 cột, 5 dòng. Tích Descartes `R × S` có bao nhiêu cột và bao nhiêu dòng?",
    optionsEn: ["7 columns, 15 rows", "7 columns, 50 rows", "12 columns, 50 rows", "4 columns, 10 rows"],
    optionsVi: ["7 cột, 15 dòng", "7 cột, 50 dòng", "12 cột, 50 dòng", "4 cột, 10 dòng"],
    answer: 1,
    explain: "Tích Đề-các ghép mọi dòng với mọi dòng và nối các cột: số cột = 4 + 3 = 7; số dòng = 10 × 5 = 50.",
    ref: "Chapter2_session3.pdf · Slide 14–16"
  },
  {
    id: "db_c4_07", ch: 4, kind: "theory", diff: "medium", hot: true,
    promptEn: "According to the lecturer's note (13/11), what is a relational Join `R ⋈_{cond} S` essentially equivalent to?",
    promptVi: "Theo ghi chú buổi 13/11 và slide, phép Join `R ⋈_{cond} S` bản chất tương đương với biểu thức nào?",
    optionsEn: [
      "R ∪ S followed by Projection",
      "R − S",
      "Cartesian Product (R × S) followed by a Selection condition (σ_{cond}(R × S))",
      "Division R ÷ S"
    ],
    optionsVi: [
      "R ∪ S rồi Chiếu",
      "R − S",
      "Tích Descartes (R × S) kết hợp thêm phép Chọn điều kiện σ_{cond}(R × S) (thường là PK = FK)",
      "Phép chia R ÷ S"
    ],
    answer: 2,
    explain: "Note 13/11: 'Phép join là tích đề-các và thêm điều kiện (thường chọn khóa chính = khóa ngoại).' -> σ_{cond}(R × S).",
    ref: "Chapter2_session3.pdf · Slide 22 & Note 13/11"
  },
  {
    id: "db_c4_08", ch: 4, kind: "theory", diff: "easy", hot: true,
    promptEn: "Which three types together form the category of OUTER JOIN (Note 13/11 & Slide)?",
    promptVi: "Nhóm phép nối ngoài (OUTER JOIN) gồm đúng ba loại nào?",
    optionsEn: [
      "Inner Join, Left Outer Join, Cross Join",
      "Natural Join, Equi Join, Inner Join",
      "Self Join, Cross Join, Semi Join",
      "Left Outer Join, Right Outer Join, Full Outer Join"
    ],
    optionsVi: [
      "Inner Join, Left Outer Join, Cross Join",
      "Natural Join, Equi Join, Inner Join",
      "Self Join, Cross Join, Semi Join",
      "Left Outer Join, Right Outer Join, Full Outer Join (KHÔNG gồm Inner Join!)"
    ],
    answer: 3,
    explain: "Note 13/11 thầy dặn rõ: 'Sau này trắc nghiệm: Outer join gồm Left, Right, Full — không có Inner join nhé!'",
    ref: "Chapter2_session3.pdf · Slide 27–33 & Note 13/11"
  },
  {
    id: "db_c4_09", ch: 4, kind: "code", diff: "medium", hot: true,
    promptEn: "Given `Students(100 Fred PH, 200 Dave CM, 400 Peter EN)` and `Courses(PH Pharmacy, CM Computing, CH Chemistry)`. Under a LEFT OUTER JOIN on `course = course#`, what appears for `400 Peter EN` and `CH Chemistry`?",
    promptVi: "Cho `Students(100 Fred PH, 200 Dave CM, 400 Peter EN)` và `Courses(PH Pharmacy, CM Computing, CH Chemistry)`. Khi chạy LEFT OUTER JOIN (`Students ⟕ Courses`), kết quả ra sao?",
    optionsEn: [
      "`400 Peter EN` appears with NULL for Courses columns; `CH Chemistry` is omitted",
      "Both `400 Peter EN` and `CH Chemistry` are omitted",
      "Both `400 Peter EN` and `CH Chemistry` appear with NULL padding",
      "`CH Chemistry` appears with NULL for Students columns; `400 Peter EN` is omitted"
    ],
    optionsVi: [
      "`400 Peter EN` được giữ lại kèm NULL ở các cột Courses; `CH Chemistry` bị loại bỏ",
      "Cả `400 Peter EN` và `CH Chemistry` đều bị bỏ",
      "Cả hai đều được giữ lại với NULL",
      "`CH Chemistry` được giữ kèm NULL; `400 Peter EN` bị bỏ"
    ],
    answer: 0,
    explain: "Slide 27–33: Left Outer Join giữ MỌI dòng bảng trái (Students: 100, 200, 400), bên phải không khớp điền NULL, dòng dư bên phải (CH) bỏ.",
    ref: "Chapter2_session3.pdf · Slide 27–33"
  },
  {
    id: "db_c4_10", ch: 4, kind: "code", diff: "medium", hot: true,
    promptEn: "Using the same `Students` (100 PH, 200 CM, 400 EN) and `Courses` (PH, CM, CH), how many rows does `Students FULL OUTER JOIN Courses` return?",
    promptVi: "Vẫn hai bảng `Students` (100 PH, 200 CM, 400 EN) và `Courses` (PH, CM, CH), phép FULL OUTER JOIN (`Students ⟗ Courses`) trả về mấy dòng?",
    optionsEn: ["2 rows", "4 rows (100-PH, 200-CM, 400-NULL, NULL-CH)", "3 rows", "9 rows"],
    optionsVi: ["2 dòng", "4 dòng (100-PH, 200-CM, 400-NULL, NULL-CH)", "3 dòng", "9 dòng"],
    answer: 1,
    explain: "Full Outer Join giữ 2 dòng khớp (Fred-PH, Dave-CM), cộng dòng lẻ bảng trái (Peter + NULL) và dòng lẻ bảng phải (NULL + Chemistry) = 4 dòng!",
    ref: "Chapter2_session3.pdf · Slide 32–33"
  },
  {
    id: "db_c4_11", ch: 4, kind: "theory", diff: "medium", hot: true,
    promptEn: "What two conditions MUST hold for `r ∪ s`, `r ∩ s`, or `r − s` to be valid (Union-compatible)?",
    promptVi: "Hai điều kiện BẮT BUỘC để các phép toán tập hợp `r ∪ s`, `r ∩ s`, `r − s` hợp lệ (tương thích hợp) là gì?",
    optionsEn: [
      "r and s must have the same number of rows and identical names",
      "r must be a subset of s",
      "r and s must have the same arity (number of attributes) AND compatible attribute domains",
      "r and s must both have composite primary keys"
    ],
    optionsVi: [
      "r và s phải có cùng số dòng và tên bảng giống nhau",
      "r phải là tập con của s",
      "r và s phải có CÙNG SỐ THUỘC TÍNH (same arity) VÀ miền giá trị tương ứng tương thích (compatible domains)",
      "Cả hai phải có khóa chính tổng hợp"
    ],
    answer: 2,
    explain: "Slide 35, 37, 38: Same arity (cùng số cột) + Compatible domains (cột thứ i của r và s tương thích kiểu giá trị).",
    ref: "Chapter2_session3.pdf · Slide 35–39"
  },
  {
    id: "db_c4_12", ch: 4, kind: "code", diff: "hard", hot: true,
    promptEn: "Note 13/11 & Division (`r ÷ s`): Given `R(A, B, C, D, E)` and `S(D, E)`. After performing `k = R ÷ S`, how many columns does the resulting relation `k` have, and what holds true?",
    promptVi: "Note 13/11 về Phép chia (`r ÷ s`): Cho `R(A, B, C, D, E)` và `S(D, E)`. Kết quả `k = R ÷ S` có bao nhiêu cột và thỏa tính chất nào?",
    optionsEn: [
      "2 columns (D, E); k ⊆ S",
      "7 columns (A, B, C, D, E, D, E)",
      "5 columns; R ⊆ k × S",
      "3 columns (A, B, C = |R| − |S|); and k × S ⊆ R"
    ],
    optionsVi: [
      "2 cột (D, E); k ⊆ S",
      "7 cột",
      "5 cột; R ⊆ k × S",
      "3 cột (A, B, C, bằng |R| − |S|); và thỏa k × S ⊆ R"
    ],
    answer: 3,
    explain: "Đúng công thức Note 13/11: Số cột kết quả = số cột bảng bị chia (5) − số cột bảng chia (2) = 3 cột, và r ÷ s = k ⇒ k × s ⊆ r!",
    ref: "Note 13/11 & Chapter2_session3.pdf · Slide 44"
  },
  {
    id: "db_c4_13", ch: 4, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which type of natural-language query directly corresponds to the Relational Division operation (`÷`) in Slide 44 (`Sailors / Boats / Reserves`)?",
    promptVi: "Dạng câu hỏi ngôn ngữ tự nhiên nào tương ứng trực tiếp với Phép chia (`÷`) ở Bài tập 2 Slide 44 (`Sailors / Boats / Reserves`)?",
    optionsEn: [
      "Find the names of sailors who have reserved ALL boats",
      "Find sailors who have reserved at least one red boat",
      "Find sailors who have never reserved any boat",
      "Find the average age of sailors"
    ],
    optionsVi: [
      "Tìm tên các thủy thủ đã đặt TẤT CẢ các thuyền (từ khóa ALL)",
      "Tìm thủy thủ đã đặt ít nhất 1 thuyền đỏ",
      "Tìm thủy thủ chưa từng đặt thuyền nào",
      "Tính tuổi trung bình của thủy thủ"
    ],
    answer: 0,
    explain: "Slide 44 câu 5: 'Find the names of sailors who've reserved all boats' là bài toán kinh điển của phép chia (π_{sid,bid}(Reserves) ÷ π_{bid}(Boats)).",
    ref: "Chapter2_session3.pdf · Slide 44"
  },
  {
    id: "db_c4_14", ch: 4, kind: "code", diff: "medium", hot: false,
    promptEn: "Suppose Set `Fall2017 = {CS-101, CS-347, PHY-101}` and `Spring2018 = {CS-101, CS-315, HIS-351}`. What does `Fall2017 ∩ Spring2018` and `Fall2017 − Spring2018` return respectively?",
    promptVi: "Cho `Fall2017 = {CS-101, CS-347, PHY-101}` và `Spring2018 = {CS-101, CS-315, HIS-351}` (ví dụ Slide 36–39). Lần lượt `Fall2017 ∩ Spring2018` và `Fall2017 − Spring2018` ra gì?",
    optionsEn: [
      "{CS-347, PHY-101} and {CS-101}",
      "{CS-101} and {CS-347, PHY-101}",
      "{CS-101, CS-315, HIS-351} and {CS-347}",
      "Empty set and {CS-101}"
    ],
    optionsVi: [
      "{CS-347, PHY-101} và {CS-101}",
      "{CS-101} và {CS-347, PHY-101}",
      "{CS-101, CS-315, HIS-351} và {CS-347}",
      "Tập rỗng và {CS-101}"
    ],
    answer: 1,
    explain: "Slide 37–39: Giao (∩) lấy phần chung là {CS-101}; Hiệu (−) lấy môn dạy ở Fall2017 mà KHÔNG dạy ở Spring2018 là {CS-347, PHY-101}.",
    ref: "Chapter2_session3.pdf · Slide 36–39"
  },
  {
    id: "db_c4_15", ch: 4, kind: "theory", diff: "easy", hot: false,
    promptEn: "What is the purpose of the Rename operation `ρ_{x(A1, A2, ..., An)}(E)`?",
    promptVi: "Phép Đổi tên `ρ_{x(A1, A2, ..., An)}(E)` dùng để làm gì?",
    optionsEn: [
      "Delete columns A1..An from E",
      "Sort tuples in ascending order of A1",
      "Return the result of expression E under a new relation name x and renamed attributes A1..An",
      "Perform an Outer Join"
    ],
    optionsVi: [
      "Xóa các cột A1..An khỏi E",
      "Sắp xếp dòng tăng dần theo A1",
      "Gán tên mới x cho bảng kết quả của biểu thức E và đặt lại tên các thuộc tính thành A1..An",
      "Thực hiện Outer Join"
    ],
    answer: 2,
    explain: "Slide 40: Kết quả biểu thức Đại số quan hệ ban đầu chưa có tên để tham chiếu lại, nên ρ dùng để đặt tên quan hệ và tên cột.",
    ref: "Chapter2_session3.pdf · Slide 40"
  },
  {
    id: "db_c4_16", ch: 4, kind: "code", diff: "medium", hot: true,
    promptEn: "Which expression is EQUIVALENT to `σ_{dept_name='Physics'}(instructor ⋈_{instructor.ID = teaches.ID} teaches)` (Slide 42)?",
    promptVi: "Biểu thức nào TƯƠNG ĐƯƠNG kết quả với `σ_{dept_name='Physics'}(instructor ⋈_{instructor.ID = teaches.ID} teaches)` (Slide 42)?",
    optionsEn: [
      "instructor ⋈ (σ_{dept_name='Physics'}(teaches))",
      "π_{dept_name}(instructor) − teaches",
      "σ_{dept_name='Physics'}(instructor) ÷ teaches",
      "(σ_{dept_name='Physics'}(instructor)) ⋈_{instructor.ID = teaches.ID} teaches"
    ],
    optionsVi: [
      "instructor ⋈ (σ_{dept_name='Physics'}(teaches))",
      "π_{dept_name}(instructor) − teaches",
      "σ_{dept_name='Physics'}(instructor) ÷ teaches",
      "(σ_{dept_name='Physics'}(instructor)) ⋈_{instructor.ID = teaches.ID} teaches (đẩy phép chọn xuống sớm hơn)"
    ],
    answer: 3,
    explain: "Slide 42: Vì `dept_name` nằm trong `instructor`, lọc `σ` trên `instructor` trước rồi mới Join cho cùng kết quả và chạy nhanh hơn nhiều!",
    ref: "Chapter2_session3.pdf · Slide 42"
  },
  {
    id: "db_c4_17", ch: 4, kind: "code", diff: "medium", hot: false,
    promptEn: "Which relational algebra expression matches 'Sailors who have reserved a red OR a green boat' (Slide 44, Q3)?",
    promptVi: "Biểu thức nào biểu diễn 'Thủy thủ đã đặt thuyền màu đỏ HOẶC màu xanh lá' (Slide 44)?",
    optionsEn: [
      "π_{sid}(σ_{color='red' ∨ color='green'}(Boats) ⋈ Reserves)",
      "π_{sid}(σ_{color='red'}(Boats) ⋈ Reserves) − π_{sid}(σ_{color='green'}(Boats) ⋈ Reserves)",
      "π_{sid}(σ_{color='red' ∧ color='green'}(Boats) ⋈ Reserves)",
      "Sailors ÷ Boats"
    ],
    optionsVi: [
      "π_{sid}(σ_{color='red' ∨ color='green'}(Boats) ⋈ Reserves) — hoặc hợp (∪) 2 tập sid",
      "Lấy tập đỏ hiệu (−) tập xanh",
      "Dùng phép hội ∧ (vì 1 chiếc thuyền không thể vừa là 'red' vừa là 'green' cùng lúc ở 1 dòng!)",
      "Sailors ÷ Boats"
    ],
    answer: 0,
    explain: "OR là phép ∨ (hoặc dùng ∪ của 2 truy vấn). Bẫy: viết `color='red' ∧ color='green'` trong 1 dòng Boats sẽ ra RỖNG!",
    ref: "Chapter2_session3.pdf · Slide 44"
  },
  {
    id: "db_c4_18", ch: 4, kind: "code", diff: "hard", hot: true,
    promptEn: "Why is `σ_{color='red' ∧ color='green'}(Boats)` WRONG for finding sailors who reserved BOTH a red AND a green boat (Slide 44, Q4)?",
    promptVi: "Vì sao viết `σ_{color='red' ∧ color='green'}(Boats)` là SAI khi tìm thủy thủ đặt CẢ thuyền đỏ VÀ thuyền xanh (câu 4 Slide 44)?",
    optionsEn: [
      "Because Boats has only 1 row",
      "Because a single boat tuple cannot simultaneously have color='red' and color='green'; you must use Set Intersection (∩) on `sid`!",
      "Because Selection does not support AND",
      "Because Intersection requires different column counts"
    ],
    optionsVi: [
      "Vì Boats chỉ có 1 dòng",
      "Vì 1 chiếc thuyền đơn lẻ không thể có 2 màu cùng lúc; phải tìm tập `sid` đặt thuyền đỏ GIAO (∩) với tập `sid` đặt thuyền xanh!",
      "Vì σ không hỗ trợ toán tử AND",
      "Vì Giao yêu cầu khác số cột"
    ],
    answer: 1,
    explain: "Mỗi dòng Boat chỉ có 1 màu! Muốn tìm người đặt CẢ 2 thuyền khác nhau phải tính π_sid(thuyền đỏ) ∩ π_sid(thuyền xanh).",
    ref: "Chapter2_session3.pdf · Slide 44"
  },
  {
    id: "db_c4_19", ch: 4, kind: "theory", diff: "easy", hot: false,
    promptEn: "In Relational Algebra, what type is ALWAYS returned as the output of any operation?",
    promptVi: "Theo Note 13/11 & Slide 3, kết quả trả về của MỌI phép toán Đại số quan hệ luôn là gì?",
    optionsEn: ["A single integer", "A Boolean true/false value", "A new Relation (table)", "A file path"],
    optionsVi: ["Một số nguyên đơn", "Một giá trị Boolean", "Một Quan hệ (bảng) mới", "Một đường dẫn tập tin"],
    answer: 2,
    explain: "Tính đóng của Đại số quan hệ: nhận 1 hoặc 2 quan hệ vào và luôn trả về MỘT QUAN HỆ MỚI (có thể lồng phép toán liên tiếp).",
    ref: "Chapter2_session3.pdf · Slide 3 & Note 13/11"
  },
  {
    id: "db_c4_20", ch: 4, kind: "code", diff: "medium", hot: false,
    promptEn: "In `Customer(c_no, title, sname, inits, street, city, postc, cred_lim, balance)` (Slide 43), write the query for 'List customers whose cred_lim > £500 and lives in London':",
    promptVi: "Trên bảng `Customer` (Slide 43), biểu thức nào liệt kê khách hàng có `cred_lim > 500` và sống tại `'London'`?",
    optionsEn: [
      "π_{cred_lim > 500 ∧ city = 'London'}(Customer)",
      "Customer × London",
      "σ_{cred_lim > 500 ∨ city = 'London'}(Customer)",
      "σ_{cred_lim > 500 ∧ city = 'London'}(Customer)"
    ],
    optionsVi: [
      "π_{cred_lim > 500 ∧ city = 'London'}(Customer)",
      "Customer × London",
      "σ_{cred_lim > 500 ∨ city = 'London'}(Customer)",
      "σ_{cred_lim > 500 ∧ city = 'London'}(Customer)"
    ],
    answer: 3,
    explain: "Điều kiện lọc dòng luôn dùng Selection σ với phép ∧ (AND).",
    ref: "Chapter2_session3.pdf · Slide 43"
  },
  {
    id: "db_c4_21", ch: 4, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which join type retains ALL unmatched tuples from the RIGHT table and fills missing left-table attributes with NULL?",
    promptVi: "Phép Join nào giữ lại TẤT CẢ các dòng không khớp của bảng BÊN PHẢI và điền NULL vào các cột thiếu của bảng bên trái?",
    optionsEn: ["Right Outer Join (⟖)", "Left Outer Join (⟕)", "Inner Join (⋈)", "Cartesian Product (×)"],
    optionsVi: ["Right Outer Join (⟖)", "Left Outer Join (⟕)", "Inner Join (⋈)", "Tích Đề-các (×)"],
    answer: 0,
    explain: "Right Outer Join giữ trọn vẹn mọi tuple của bảng bên phải S.",
    ref: "Chapter2_session3.pdf · Slide 30–31"
  },
  {
    id: "db_c4_22", ch: 4, kind: "code", diff: "medium", hot: false,
    promptEn: "Suppose R has 5 rows (all match S) and S has 8 rows (3 do not match R), with 1-to-1 matching for the 5 matched rows. How many rows does `R INNER JOIN S` vs `R RIGHT OUTER JOIN S` return?",
    promptVi: "R có 5 dòng (khớp 1-1 với 5 dòng của S) và S có tổng 8 dòng (3 dòng không khớp). `R INNER JOIN S` và `R RIGHT OUTER JOIN S` lần lượt trả về mấy dòng?",
    optionsEn: ["8 rows and 5 rows", "5 rows and 8 rows", "5 rows and 13 rows", "40 rows and 8 rows"],
    optionsVi: ["8 dòng và 5 dòng", "5 dòng và 8 dòng", "5 dòng và 13 dòng", "40 dòng và 8 dòng"],
    answer: 1,
    explain: "Inner Join chỉ lấy 5 dòng khớp nhau; Right Outer Join giữ toàn bộ 8 dòng của S (5 khớp + 3 NULL bên R).",
    ref: "Chapter2_session3.pdf · Slide 22, 30–31"
  },
  {
    id: "db_c4_23", ch: 4, kind: "theory", diff: "easy", hot: false,
    promptEn: "Is Set Difference (`r − s`) commutative (i.e., is `r − s` equal to `s − r` in general)?",
    promptVi: "Phép hiệu (`r − s`) có tính chất giao hoán không (tức `r − s` có luôn bằng `s − r` không)?",
    optionsEn: [
      "Yes, always equal",
      "Yes, if r and s have primary keys",
      "No, `r − s` returns tuples in r not in s, which differs from `s − r` in general",
      "Only when r is empty and s is non-empty"
    ],
    optionsVi: [
      "Có, luôn bằng nhau",
      "Có, nếu cả hai có khóa chính",
      "Không, `r − s` là phần tử thuộc r nhưng không thuộc s, nói chung khác hẳn `s − r`",
      "Chỉ khi r rỗng còn s khác rỗng"
    ],
    answer: 2,
    explain: "Hợp (∪) và Giao (∩) giao hoán được, còn Hiệu (−) KHÔNG giao hoán (Fall − Spring ≠ Spring − Fall).",
    ref: "Chapter2_session3.pdf · Slide 38–39"
  },
  {
    id: "db_c4_24", ch: 4, kind: "code", diff: "hard", hot: false,
    promptEn: "Given `r(A, B) = {(1, 2), (1, 3), (2, 2)}` and `s(B) = {(2), (3)}`. What is the result of `r ÷ s`?",
    promptVi: "Cho `r(A, B) = {(1, 2), (1, 3), (2, 2)}` và `s(B) = {(2), (3)}`. Kết quả phép chia `r ÷ s` là gì?",
    optionsEn: ["{(1), (2)}", "{(2)}", "{(1, 2)}", "{(1)}"],
    optionsVi: ["{(1), (2)}", "{(2)}", "{(1, 2)}", "{(1)}"],
    answer: 3,
    explain: "Chỉ có A = 1 đi kèm được với TẤT CẢ giá trị trong s là 2 và 3: (1,2) ∈ r và (1,3) ∈ r. Còn A = 2 thiếu (2,3). Kết quả là {(1)}.",
    ref: "Chapter2_session3.pdf & Note 13/11"
  },
  {
    id: "db_c4_25", ch: 4, kind: "code", diff: "medium", hot: false,
    promptEn: "Given `r(A, B) = {(1, 10), (2, 10), (3, 20)}`. What does `π_B(r)` return?",
    promptVi: "Cho `r(A, B) = {(1, 10), (2, 10), (3, 20)}`. Kết quả `π_B(r)` là gì?",
    optionsEn: ["{(10), (20)} — 2 rows", "{(10), (10), (20)} — 3 rows", "{(1), (2), (3)}", "Empty relation"],
    optionsVi: ["{(10), (20)} — 2 dòng", "{(10), (10), (20)} — 3 dòng", "{(1), (2), (3)}", "Quan hệ rỗng"],
    answer: 0,
    explain: "Phép chiếu π tự động khử dòng trùng (10 xuất hiện 2 lần gộp còn 1 dòng) => {(10), (20)}.",
    ref: "Chapter2_session3.pdf · Slide 11–13"
  },
  {
    id: "db_c4_26", ch: 4, kind: "theory", diff: "medium", hot: false,
    promptEn: "Why do we need the Rename operator `ρ` before doing a self-Cartesian product like `instructor × instructor`?",
    promptVi: "Vì sao cần dùng Phép Đổi tên `ρ` trước khi thực hiện tích tự thân như `instructor × instructor`?",
    optionsEn: [
      "To delete half of the rows",
      "So that attributes from the two copies of the same table have distinct relation names to reference unambiguously",
      "Because Cartesian Product only accepts 1-column tables",
      "To enforce 3NF"
    ],
    optionsVi: [
      "Để xóa một nửa số dòng",
      "Để phân biệt tên bảng giữa hai bản sao cùng một quan hệ khi đặt điều kiện so sánh giữa chúng",
      "Vì tích Đề-các chỉ nhận bảng 1 cột",
      "Để đạt chuẩn 3NF"
    ],
    answer: 1,
    explain: "Nếu không đổi tên 1 bản thành tên khác (vd ρ_d(instructor)), biểu thức không phân biệt được 2 bản sao.",
    ref: "Chapter2_session3.pdf · Slide 15, 40"
  },
  {
    id: "db_c4_27", ch: 4, kind: "code", diff: "medium", hot: false,
    promptEn: "Can `R(ID, Name)` and `S(Name, ID)` with `(int, string)` vs `(string, int)` be directly combined via `R ∪ S` without reordering/projection?",
    promptVi: "Hai bảng `R(ID: int, Name: string)` và `S(Name: string, ID: int)` có thực hiện thẳng `R ∪ S` được không nếu không đổi thứ tự cột?",
    optionsEn: [
      "Yes, SQL/RA matches column names automatically",
      "Yes, because both have 2 columns",
      "No — even though arity is equal (2), the 1st column of R (int) is not compatible with the 1st column of S (string)",
      "Only for Set Difference, not Union"
    ],
    optionsVi: [
      "Có, hệ thống tự ghép theo tên cột",
      "Có, vì cùng có 2 cột",
      "Không — tuy cùng bậc 2 cột nhưng cột thứ 1 của R (int) không tương thích kiểu với cột thứ 1 của S (string)!",
      "Chỉ hợp lệ cho phép Hiệu"
    ],
    answer: 2,
    explain: "Slide 35: 'The attribute domains must be compatible (2nd column of r deals with the same type as 2nd column of s)' — xét theo VỊ TRÍ cột!",
    ref: "Chapter2_session3.pdf · Slide 35"
  },
  {
    id: "db_c4_28", ch: 4, kind: "theory", diff: "medium", hot: false,
    promptEn: "Which binary operation can actually be derived/expressed using only basic operations (`×`, `−`, `π`) rather than being strictly primitive?",
    promptVi: "Phép toán hai ngôi nào có thể được suy diễn/biểu diễn thông qua các phép toán cơ bản (`×`, `−`, `π`)?",
    optionsEn: [
      "Selection (σ)",
      "Cartesian Product (×)",
      "Set Difference (−)",
      "Division (÷) and Intersection (∩ = R − (R − S))"
    ],
    optionsVi: [
      "Selection (σ)",
      "Cartesian Product (×)",
      "Set Difference (−)",
      "Phép chia (÷) và Phép giao (∩ = R − (R − S))"
    ],
    answer: 3,
    explain: "R ∩ S = R − (R − S); và R ÷ S cũng biểu diễn được bằng π, ×, −.",
    ref: "Chapter2_session3.pdf"
  },
  {
    id: "db_c4_29", ch: 4, kind: "theory", diff: "easy", hot: false,
    promptEn: "What logical operators are allowed inside the predicate `p` of a Selection `σ_p(r)`?",
    promptVi: "Những toán tử logic nào được phép kết hợp trong vị từ chọn `p` của `σ_p(r)`?",
    optionsEn: [
      "∧ (AND), ∨ (OR), ¬ (NOT)",
      "Only = and +",
      "GROUP BY and HAVING",
      "CREATE and DROP"
    ],
    optionsVi: [
      "∧ (AND), ∨ (OR), ¬ (NOT) cùng với =, ≠, <, ≤, >, ≥",
      "Chỉ dấu = và +",
      "GROUP BY và HAVING",
      "CREATE và DROP"
    ],
    answer: 0,
    explain: "Slide 9: Cho phép =, ≠, <, ≤, >, ≥ kết hợp ∧ (AND), ∨ (OR), ¬ (NOT).",
    ref: "Chapter2_session3.pdf · Slide 9"
  },
  {
    id: "db_c4_30", ch: 4, kind: "code", diff: "medium", hot: false,
    promptEn: "Which query finds all attributes of `instructor` EXCEPT `dept_name` (having columns ID, name, salary)?",
    promptVi: "Biểu thức nào chỉ lấy 3 cột `ID, name, salary` (bỏ `dept_name`) từ bảng `instructor`?",
    optionsEn: [
      "σ_{ID, name, salary}(instructor)",
      "π_{ID, name, salary}(instructor)",
      "ρ_{dept_name}(instructor)",
      "instructor − dept_name"
    ],
    optionsVi: [
      "σ_{ID, name, salary}(instructor)",
      "π_{ID, name, salary}(instructor)",
      "ρ_{dept_name}(instructor)",
      "instructor − dept_name"
    ],
    answer: 1,
    explain: "Slide 12: Loại bỏ cột dùng Phép chiếu π liệt kê danh sách các cột muốn giữ lại.",
    ref: "Chapter2_session3.pdf · Slide 12"
  },

  // ==================== CHUYÊN ĐỀ 5 (35 CÂU: FD, Armstrong, Closure & Keys - RA RẤT NHIỀU) ====================
  {
    id: "db_c5_01", ch: 5, kind: "theory", diff: "easy", hot: false,
    promptEn: "What are the three types of 'Update Anomalies' caused by data redundancy in unnormalized relations (Slide 7)?",
    promptVi: "Ba loại 'Bất thường cập nhật' (Update Anomalies) sinh ra do dư thừa dữ liệu là gì?",
    optionsEn: [
      "Selection, Projection, and Join anomalies",
      "Primary, Candidate, and Foreign anomalies",
      "Insertion, Deletion, and Modification anomalies",
      "Syntax, Runtime, and Logical anomalies"
    ],
    optionsVi: [
      "Bất thường Chọn, Chiếu và Kết nối",
      "Bất thường Khóa chính, Ứng viên, Ngoại",
      "Bất thường Khi Chèn (Insertion), Khi Xóa (Deletion) và Khi Sửa (Modification)",
      "Lỗi Cú pháp, Thực thi và Logic"
    ],
    answer: 2,
    explain: "Slide 7–8 Chapter 3 Session 1: 3 anomalies gồm Insertion, Deletion và Modification anomalies.",
    ref: "Chapter3_session1.pdf · Slide 7–8"
  },
  {
    id: "db_c5_02", ch: 5, kind: "theory", diff: "medium", hot: true,
    promptEn: "In `EMPLOYEE2(Emp_ID, Name, Dept_Name, Salary, Course_Title, Date_Completed)`, deleting employee 140 also permanently erases the existence of course 'Tax Acc'. Which anomaly is this?",
    promptVi: "Trong `EMPLOYEE2(Emp_ID, Name, Dept_Name, Salary, Course_Title, Date_Completed)`, xóa nhân viên 140 làm mất luôn thông tin sự tồn tại của khóa học 'Tax Acc'. Đó là bất thường gì?",
    optionsEn: ["Insertion Anomaly", "Modification Anomaly", "Entity Integrity Anomaly", "Deletion Anomaly"],
    optionsVi: ["Bất thường chèn", "Bất thường sửa", "Lỗi toàn vẹn thực thể", "Bất thường khi xóa (Deletion Anomaly)"],
    answer: 3,
    explain: "Slide 9–10: Xóa dòng này làm mất thông tin cần thiết của thực thể khác -> Deletion Anomaly.",
    ref: "Chapter3_session1.pdf · Slide 9–10"
  },
  {
    id: "db_c5_03", ch: 5, kind: "theory", diff: "easy", hot: true,
    promptEn: "Given functional dependency `A → B`, what are `A` and `B` called respectively?",
    promptVi: "Trong phụ thuộc hàm `A → B`, `A` và `B` lần lượt được gọi là gì?",
    optionsEn: [
      "A is the Determinant; B is the Dependent attribute",
      "A is the Dependent; B is the Determinant",
      "A is Foreign Key; B is Superkey",
      "A is Tuple; B is Domain"
    ],
    optionsVi: [
      "A là Thuộc tính xác định (Determinant); B là Thuộc tính phụ thuộc (Dependent)",
      "A là Thuộc tính phụ thuộc; B là Thuộc tính xác định",
      "A là Khóa ngoại; B là Siêu khóa",
      "A là Bộ; B là Miền giá trị"
    ],
    answer: 0,
    explain: "Slide 12–13: Vế trái X gọi là Determinant; Vế phải Y gọi là Dependent.",
    ref: "Chapter3_session1.pdf · Slide 12–13"
  },
  {
    id: "db_c5_04", ch: 5, kind: "code", diff: "medium", hot: true,
    promptEn: "Consider the relation instance `r(A, B, C, D, E)` from Slide 14. Which functional dependency is VIOLATED (does NOT hold)?",
    promptVi: "Xét bảng dữ liệu mẫu `r(A, B, C, D, E)` ở Slide 14 (ảnh Note 23/10). Phụ thuộc hàm nào KHÔNG THỎA trên r?",
    code: `A  | B  | C  | D  | E
---+----+----+----+---
a1 | b1 | c1 | d1 | e1
a1 | b2 | c2 | d2 | e1
a2 | b1 | c3 | d3 | e1
a2 | b1 | c4 | d3 | e1
a3 | b2 | c3 | d1 | e1`,
    optionsEn: ["AB → D", "E → A", "A → E", "AB → E"],
    optionsVi: ["AB → D", "E → A", "A → E", "AB → E"],
    answer: 1,
    explain: "E → A KHÔNG thỏa vì mọi dòng đều có E = e1 nhưng A nhận tới 3 giá trị khác nhau (a1, a2, a3). Còn AB → D, A → E và AB → E đều thỏa trên mọi dòng!",
    ref: "Chapter3_session1.pdf · Slide 14 & Note 23/10"
  },
  {
    id: "db_c5_05", ch: 5, kind: "theory", diff: "easy", hot: true,
    promptEn: "What is a 'Partial Functional Dependency'?",
    promptVi: "'Phụ thuộc hàm bộ phận' (Partial Functional Dependency) là gì?",
    optionsEn: [
      "A non-key attribute determines another non-key attribute",
      "An attribute functionally depends on ONLY PART of a composite primary/candidate key",
      "Every attribute determines the entire key",
      "X → Y where Y ⊆ X"
    ],
    optionsVi: [
      "Một thuộc tính không khóa xác định thuộc tính không khóa khác",
      "Một thuộc tính chỉ phụ thuộc vào MỘT PHẦN của khóa chính/khóa ứng viên tổng hợp",
      "Mọi thuộc tính đều xác định toàn bộ khóa",
      "X → Y với Y ⊆ X"
    ],
    answer: 1,
    explain: "Slide 16–18 & Note 23/10: Muốn biết Tên SV chỉ cần MaSV trong khóa {MaSV, MaMonHoc} -> Partial FD.",
    ref: "Chapter3_session1.pdf · Slide 16–18"
  },
  {
    id: "db_c5_06", ch: 5, kind: "theory", diff: "easy", hot: true,
    promptEn: "In relation `StaffBranch`, we have `staffNo → branchNo` and `branchNo → bAddress` (`branchNo` is non-key). What kind of dependency is `staffNo → bAddress`?",
    promptVi: "Trong bảng `StaffBranch`, có `staffNo → branchNo` và `branchNo → bAddress` (`branchNo` không phải khóa). Phụ thuộc `staffNo → bAddress` là loại nào?",
    optionsEn: ["Full dependency", "Partial dependency", "Transitive dependency", "Trivial dependency"],
    optionsVi: ["Phụ thuộc đầy đủ", "Phụ thuộc bộ phận", "Phụ thuộc bắc cầu (Transitive FD)", "Phụ thuộc tầm thường"],
    answer: 2,
    explain: "Slide 17, 19: X → Y → Z (Y không phải khóa) tạo ra phụ thuộc hàm bắc cầu (Transitive FD) và làm bảng vi phạm 3NF.",
    ref: "Chapter3_session1.pdf · Slide 17, 19"
  },
  {
    id: "db_c5_07", ch: 5, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which three rules are the FUNDAMENTAL (Basic) rules of Armstrong's Axioms?",
    promptVi: "Ba quy tắc CƠ BẢN (Fundamental) trong Hệ tiên đề Armstrong gồm những quy tắc nào?",
    optionsEn: [
      "Union, Decomposition, Pseudo-transitivity",
      "Selection, Projection, Join",
      "Insertion, Deletion, Modification",
      "Reflexivity, Augmentation, Transitivity"
    ],
    optionsVi: [
      "Hợp (Union), Tách (Decomposition), Giả bắc cầu",
      "Chọn, Chiếu, Kết nối",
      "Chèn, Xóa, Sửa",
      "Phản xạ (Reflexivity), Tăng trưởng (Augmentation), Bắc cầu (Transitivity)"
    ],
    answer: 3,
    explain: "Slide 21: 3 tiên đề gốc là Reflexivity (Y⊆X ⇒ X→Y), Augmentation (X→Y ⇒ XZ→YZ), Transitivity (X→Y, Y→Z ⇒ X→Z).",
    ref: "Chapter3_session1.pdf · Slide 21"
  },
  {
    id: "db_c5_08", ch: 5, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which Armstrong rule states: 'If X → Y and YZ → W, then XZ → W'?",
    promptVi: "Luật nào trong Hệ tiên đề Armstrong phát biểu: 'Nếu X → Y và YZ → W, thì XZ → W'?",
    optionsEn: ["Pseudo-transitivity (Giả bắc cầu)", "Reflexivity", "Decomposition", "Union"],
    optionsVi: ["Luật Giả bắc cầu (Pseudo-transitivity)", "Luật Phản xạ", "Luật Tách (Decomposition)", "Luật Hợp (Union)"],
    answer: 0,
    explain: "Slide 22–23 & Note 23/10: X→Y, YZ→W ⇒ XZ→W là luật Pseudo-transitivity.",
    ref: "Chapter3_session1.pdf · Slide 22–23"
  },
  {
    id: "db_c5_09", ch: 5, kind: "theory", diff: "hard", hot: true,
    promptEn: "Given `AB → C`. Can we deduce `A → C` using Armstrong's Decomposition rule?",
    promptVi: "Cho `AB → C`. Ta có suy diễn ra được `A → C` bằng luật Tách (Decomposition) của Armstrong không?",
    optionsEn: [
      "Yes, Decomposition splits the left-hand side",
      "No! Decomposition only splits the RIGHT-hand side (`X → YZ ⇒ X → Y and X → Z`), NEVER the left-hand side!",
      "Yes, whenever B is non-prime",
      "Yes, by Augmentation"
    ],
    optionsVi: [
      "Có, luật Tách dùng để tách vế trái",
      "KHÔNG! Luật Tách chỉ tách được VẾ PHẢI (`X → YZ ⇒ X → Y, X → Z`), tuyệt đối KHÔNG tách được vế trái!",
      "Có, miễn B không phải khóa",
      "Có, nhờ luật Tăng trưởng"
    ],
    answer: 1,
    explain: "Bẫy kinh điển của Hệ Armstrong: Vế trái AB→C không tách được thành A→C hay B→C!",
    ref: "Chapter3_session1.pdf · Slide 22–23"
  },
  {
    id: "db_c5_10", ch: 5, kind: "code", diff: "medium", hot: true,
    promptEn: "Which Armstrong rule directly derives `WX → YZ` from `X → Y` and `W → Z` (Note 23/10 & Slide)?",
    promptVi: "Luật suy diễn nào rút trực tiếp `WX → YZ` từ `X → Y` và `W → Z` (có trong Note 23/10)?",
    optionsEn: ["Reflexivity rule", "Decomposition rule", "Extension rule (Luật mở rộng)", "Union rule"],
    optionsVi: ["Luật Phản xạ", "Luật Tách", "Luật Mở rộng (Extension rule)", "Luật Hợp"],
    answer: 2,
    explain: "Note 23/10 & Slide 23: 'Extension: X→Y, W→Z => WX→YZ'.",
    ref: "Chapter3_session1.pdf · Slide 23 & Note 23/10"
  },
  {
    id: "db_c5_11", ch: 5, kind: "code", diff: "medium", hot: true,
    promptEn: "Given `R(A, B, C, D, E)` and `F = {A → BC, CD → E, B → D, E → A}`. What is the attribute closure `(B)+`?",
    promptVi: "Cho `R(A, B, C, D, E)` và `F = {A → BC, CD → E, B → D, E → A}`. Bao đóng `(B)+` bằng bao nhiêu?",
    optionsEn: ["{B}", "{A, B, C, D, E}", "{B, C, D}", "{B, D}"],
    optionsVi: ["{B}", "{A, B, C, D, E}", "{B, C, D}", "{B, D}"],
    answer: 3,
    explain: "Xuất phát {B}. Dùng B → D thêm D được {B, D}. Không có vế trái nào nằm trong {B, D} nữa (CD cần C, E cần E, A cần A) => B+ = {B, D}.",
    ref: "Chapter3_session1.pdf · Slide 25–28"
  },
  {
    id: "db_c5_12", ch: 5, kind: "code", diff: "medium", hot: true,
    promptEn: "Using the same `F = {A → BC, CD → E, B → D, E → A}` on `R(A, B, C, D, E)`, what is the closure `(A)+`?",
    promptVi: "Vẫn với `F = {A → BC, CD → E, B → D, E → A}` trên `R(A, B, C, D, E)`, bao đóng `(A)+` là gì?",
    optionsEn: ["{A, B, C, D, E} (so A is a Candidate Key)", "{A, B, C}", "{A, B, C, D}", "{A, E}"],
    optionsVi: ["{A, B, C, D, E} (nên A là Khóa ứng viên)", "{A, B, C}", "{A, B, C, D}", "{A, E}"],
    answer: 0,
    explain: "A+ bắt đầu {A} -> thêm B,C (A→BC) -> thêm D (B→D) -> vì có C,D nên thêm E (CD→E) => A+ = {A, B, C, D, E} = R!",
    ref: "Chapter3_session1.pdf · Slide 25–29"
  },
  {
    id: "db_c5_13", ch: 5, kind: "code", diff: "hard", hot: true,
    promptEn: "Given `R(A, B, C, D)` and `F = {AB → C, C → B, C → D}` (Slide 33). Find ALL Candidate Keys of R.",
    promptVi: "Cho `R(A, B, C, D)` và `F = {AB → C, C → B, C → D}` (ví dụ 1 Slide 33). Tìm TẤT CẢ các Khóa ứng viên của R.",
    optionsEn: ["Only AB", "AB and AC", "Only C", "ABC and BCD"],
    optionsVi: ["Chỉ AB", "AB và AC", "Chỉ C", "ABC và BCD"],
    answer: 1,
    explain: "L = R − P = {A} (không ở vế phải), M = {B, C}, R_only = {D}. A+={A}; (AB)+ = {A,B,C,D} = R; (AC)+ = {A,C,B,D} = R => 2 khóa ứng viên: AB và AC!",
    ref: "Chapter3_session1.pdf · Slide 33"
  },
  {
    id: "db_c5_14", ch: 5, kind: "code", diff: "hard", hot: true,
    promptEn: "Given `R(A, B, C, D, E)` and `F = {A → C, C → BD, D → A}` (Slide 34). Find ALL Candidate Keys of R.",
    promptVi: "Cho `R(A, B, C, D, E)` và `F = {A → C, C → BD, D → A}` (ví dụ 2 Slide 34). Tìm TẤT CẢ các Khóa ứng viên của R.",
    optionsEn: ["A, C, D", "ABE, CDE", "AE, CE, DE", "Only AE"],
    optionsVi: ["A, C, D", "ABE, CDE", "AE, CE, DE", "Chỉ AE"],
    answer: 2,
    explain: "E không xuất hiện trong F -> L = {E}, M = {A, C, D}, R_only = {B}. E+ = {E}; ghép lần lượt: AE+ = R, CE+ = R, DE+ = R => 3 khóa: AE, CE, DE!",
    ref: "Chapter3_session1.pdf · Slide 34"
  },
  {
    id: "db_c5_15", ch: 5, kind: "theory", diff: "medium", hot: true,
    promptEn: "In the efficient key-finding algorithm (L, M, R partitioning), which attributes MUST belong to EVERY Candidate Key?",
    promptVi: "Trong thuật toán phân hoạch L, M, R (và Bổ đề Note 23/10) để tìm khóa, những thuộc tính nào BẮT BUỘC phải có mặt trong MỌI Khóa ứng viên?",
    optionsEn: [
      "Attributes appearing only on the right-hand side of FDs (R_only)",
      "Attributes appearing on both sides of FDs (M)",
      "All non-prime attributes",
      "Attributes in L = R − P (those that NEVER appear on the right-hand side of any FD)"
    ],
    optionsVi: [
      "Thuộc tính chỉ nằm ở vế phải",
      "Thuộc tính nằm ở cả 2 vế",
      "Mọi thuộc tính không khóa",
      "Thuộc tính thuộc L = R − P (KHÔNG bao giờ xuất hiện ở vế phải của bất kỳ FD nào)"
    ],
    answer: 3,
    explain: "Nếu một thuộc tính X không nằm ở vế phải của bất kỳ FD nào thì không có thuộc tính khác suy ra được X -> X bắt buộc nằm sẵn trong mọi khóa!",
    ref: "Chapter3_session1.pdf · Slide 31–32 & Note 23/10"
  },
  {
    id: "db_c5_16", ch: 5, kind: "code", diff: "medium", hot: true,
    promptEn: "Using the lemma `(R − P) ⊆ K`, if `L = R − P` already satisfies `L+ = R`, how many Candidate Keys does R have?",
    promptVi: "Áp dụng bổ đề `(R − P) ⊆ K`, nếu tập `L = R − P` có bao đóng `L+ = R` luôn ngay ở bước 1 thì R có mấy Khóa ứng viên?",
    optionsEn: [
      "L is the UNIQUE (only) Candidate Key of R",
      "At least 2 Candidate Keys",
      "0 Candidate Keys",
      "Cannot be determined"
    ],
    optionsVi: [
      "L chính là Khóa ứng viên DUY NHẤT của R (xong bài ngay!)",
      "Ít nhất 2 Khóa ứng viên",
      "0 Khóa ứng viên",
      "Không xác định được"
    ],
    answer: 0,
    explain: "Mọi khóa K đều phải chứa L. Mà L đã tự xác định được cả R rồi nên không tập lớn hơn L nào tối thiểu được nữa => L là khóa duy nhất!",
    ref: "Note 23/10 & Chapter3_session1.pdf · Slide 32"
  },
  {
    id: "db_c5_17", ch: 5, kind: "code", diff: "medium", hot: true,
    promptEn: "How do you use Attribute Closure `X+` to test whether a functional dependency `X → Y` is implied by `F`?",
    promptVi: "Làm sao dùng Bao đóng `X+` để kiểm tra xem phụ thuộc hàm `X → Y` có suy diễn được từ tập `F` hay không?",
    optionsEn: [
      "Check if X ⊆ Y+",
      "Compute X+ under F and check whether Y ⊆ X+",
      "Check if X+ equals the empty set",
      "Check if Y contains all attributes of R"
    ],
    optionsVi: [
      "Kiểm tra X ⊆ Y+",
      "Tính bao đóng X+ dưới F rồi kiểm tra xem Y ⊆ X+ hay không",
      "Kiểm tra X+ có rỗng không",
      "Kiểm tra Y có chứa hết R không"
    ],
    answer: 1,
    explain: "Slide 26–28: X → Y thuộc F+ khi và chỉ khi mọi thuộc tính của Y đều nằm trong X+ (Y ⊆ X+).",
    ref: "Chapter3_session1.pdf · Slide 26–28"
  },
  {
    id: "db_c5_18", ch: 5, kind: "theory", diff: "medium", hot: true,
    promptEn: "Given `AB+ = R`, `A+ ≠ R`, and `B+ ≠ R`. What can we conclude about `AB` (Note 23/10)?",
    promptVi: "Cho `AB+ = R`, đồng thời `A+ ≠ R` và `B+ ≠ R`. Ta kết luận được gì về tập `AB` (theo đúng phần Note 23/10)?",
    optionsEn: [
      "AB is a Superkey only, not a Candidate Key",
      "A and B are both Candidate Keys",
      "AB is BOTH a Superkey and a Candidate Key (minimal superkey)",
      "AB violates 1NF"
    ],
    optionsVi: [
      "AB chỉ là Siêu khóa, không phải Khóa ứng viên",
      "Cả A và B đều là Khóa ứng viên",
      "AB VỪA là Siêu khóa VỪA là Khóa ứng viên (tối thiểu vì A+ và B+ đều chưa bằng R)",
      "AB vi phạm 1NF"
    ],
    answer: 2,
    explain: "Đúng phần ghi chú thầy giảng ở Note 23/10: AB+ = R (là siêu khóa) và không tập con nào (A, B) có bao đóng bằng R -> AB là Candidate Key!",
    ref: "Note 23/10 · Superkey & Candidate key"
  },
  {
    id: "db_c5_19", ch: 5, kind: "code", diff: "hard", hot: true,
    promptEn: "Given `R(A, B, C, D)` and `F = {A → B, B → C, C → D, D → A}`. How many Candidate Keys does R have?",
    promptVi: "Cho `R(A, B, C, D)` và vòng phụ thuộc `F = {A → B, B → C, C → D, D → A}`. R có bao nhiêu Khóa ứng viên?",
    optionsEn: ["1 (only A)", "2 (A and C)", "3 (A, B, C)", "4 (A, B, C, and D)"],
    optionsVi: ["1 (chỉ A)", "2 (A và C)", "3 (A, B, C)", "4 khóa (A, B, C và D)"],
    answer: 3,
    explain: "Do A→B→C→D→A tạo thành vòng khép kín nên A+=R, B+=R, C+=R, D+=R -> cả 4 thuộc tính đơn đều là Candidate Key!",
    ref: "Chapter3_session1.pdf · Closure"
  },
  {
    id: "db_c5_20", ch: 5, kind: "code", diff: "medium", hot: true,
    promptEn: "In `R(A, B, C, D)` with `F = {A → B, B → C, A → D}`, which Armstrong rule directly produces `A → C`?",
    promptVi: "Trong `R(A, B, C, D)` với `F = {A → B, B → C, A → D}`, luật nào của Armstrong suy trực tiếp ra `A → C`?",
    optionsEn: ["Transitivity (Bắc cầu)", "Reflexivity (Phản xạ)", "Union (Hợp)", "Decomposition (Tách)"],
    optionsVi: ["Luật Bắc cầu (Transitivity)", "Luật Phản xạ", "Luật Hợp", "Luật Tách"],
    answer: 0,
    explain: "Từ A → B và B → C suy ra A → C chính là luật Bắc cầu (Transitivity).",
    ref: "Chapter3_session1.pdf · Slide 21"
  },
  {
    id: "db_c5_21", ch: 5, kind: "theory", diff: "medium", hot: false,
    promptEn: "Which of the following is ALWAYS a TRIVIAL functional dependency regardless of table data?",
    promptVi: "Phụ thuộc hàm nào sau đây LUÔN TẦM THƯỜNG (Trivial FD) bất kể dữ liệu bảng là gì?",
    optionsEn: ["A → B", "AB → A", "A → BC", "AB → CD"],
    optionsVi: ["A → B", "AB → A", "A → BC", "AB → CD"],
    answer: 1,
    explain: "Phụ thuộc tầm thường (Reflexivity) có dạng X → Y với Y ⊆ X. Ở đây {A} ⊆ {A, B} nên AB → A luôn đúng mọi lúc!",
    ref: "Chapter3_session1.pdf · Slide 21"
  },
  {
    id: "db_c5_22", ch: 5, kind: "theory", diff: "easy", hot: false,
    promptEn: "What is a 'Well-Structured Relation' (Slide 6)?",
    promptVi: "'Quan hệ có cấu trúc tốt' (Well-Structured Relation — Slide 6) là gì?",
    optionsEn: [
      "A single giant table storing everything",
      "A relation with at least 10 foreign keys",
      "A relation containing minimal data redundancy and allowing rows to be inserted, deleted, and updated without errors or inconsistencies",
      "A relation without any primary key"
    ],
    optionsVi: [
      "Một bảng khổng lồ chứa mọi thứ",
      "Bảng có ít nhất 10 khóa ngoại",
      "Quan hệ có mức dư thừa dữ liệu tối thiểu và cho phép thêm, xóa, sửa mà không gây bất thường hay mâu thuẫn dữ liệu",
      "Quan hệ không cần khóa chính"
    ],
    answer: 2,
    explain: "Slide 6: Well-structured relation = minimal redundancy + cho phép insert/delete/update không gây dư thừa/lỗi.",
    ref: "Chapter3_session1.pdf · Slide 6"
  },
  {
    id: "db_c5_23", ch: 5, kind: "code", diff: "hard", hot: true,
    promptEn: "Given `R(A, B, C, D)` and `F = {AB → C, C → D, D → A}`. Find ALL Candidate Keys of R.",
    promptVi: "Cho `R(A, B, C, D)` và `F = {AB → C, C → D, D → A}`. Tìm TẤT CẢ các Khóa ứng viên của R.",
    optionsEn: ["Only AB", "Only BC and BD", "Only AB and AC", "AB, BC, and BD"],
    optionsVi: ["Chỉ AB", "BC và BD", "AB và AC", "AB, BC và BD"],
    answer: 3,
    explain: "L = {B} (không ở vế phải), M = {A, C, D}. Kiểm tra: AB+ = ABC D = R; BC+ = BCD A = R; BD+ = BD A C = R -> 3 khóa: AB, BC, BD!",
    ref: "Chapter3_session1.pdf · Key-finding Algorithm"
  },
  {
    id: "db_c5_24", ch: 5, kind: "code", diff: "medium", hot: true,
    promptEn: "Given `r(A, B, C)`: row1 `(1, 1, 5)`, row2 `(1, 2, 5)`, row3 `(2, 1, 6)`. Which FD holds on `r`?",
    promptVi: "Cho bảng `r(A, B, C)` có 3 dòng: `(1, 1, 5)`, `(1, 2, 5)`, `(2, 1, 6)`. Phụ thuộc hàm nào THỎA trên `r`?",
    optionsEn: ["A → C (and C → A)", "A → B", "B → C", "B → A"],
    optionsVi: ["A → C (và C → A)", "A → B", "B → C", "B → A"],
    answer: 0,
    explain: "Kiểm tra: A=1 đều ra C=5 (dòng 1&2), A=2 ra C=6 -> A→C thỏa! A→B sai (1->1 và 1->2); B→C sai (B=1 cho C=5 và 6); B→A sai (B=1 cho A=1 và 2).",
    ref: "Chapter3_session1.pdf · Slide 14"
  },
  {
    id: "db_c5_25", ch: 5, kind: "theory", diff: "medium", hot: false,
    promptEn: "Which Armstrong rule states: 'If X → Y and X → Z, then X → YZ'?",
    promptVi: "Luật nào nói: 'Nếu X → Y và X → Z thì X → YZ'?",
    optionsEn: ["Decomposition", "Union (Luật Hợp)", "Augmentation", "Accumulation"],
    optionsVi: ["Luật Tách", "Luật Hợp (Union)", "Luật Tăng trưởng", "Luật Tích lũy"],
    answer: 1,
    explain: "Union rule gộp hai vế phải có chung vế trái X.",
    ref: "Chapter3_session1.pdf · Slide 22"
  },
  {
    id: "db_c5_26", ch: 5, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which of the following statements about Functional Dependencies (`A → B`) is TRUE (Slide 19)?",
    promptVi: "Phát biểu nào sau đây về Phụ thuộc hàm (`A → B`) là ĐÚNG (Slide 19)?",
    optionsEn: [
      "FDs are guessed randomly from a single sample row without knowing semantics",
      "A → B always implies B → A",
      "FDs are constraints representing real-world semantics that must hold for ALL time across all valid instances",
      "Left-hand side attributes cannot contain multiple attributes"
    ],
    optionsVi: [
      "Chỉ cần nhìn 1 dòng dữ liệu ví dụ là khẳng định chắc chắn FD đúng vĩnh viễn",
      "A → B luôn kéo theo B → A",
      "FD là ràng buộc ngữ nghĩa thế giới thực phải đúng ở MỌI thời điểm (hold for all time) trên mọi thể hiện hợp lệ",
      "Vế trái không thể chứa nhiều thuộc tính"
    ],
    answer: 2,
    explain: "Slide 19 (Main characteristics of FD): Hold for all time; nhìn dữ liệu mẫu chỉ bác bỏ được FD vi phạm chứ không tự chứng minh quy luật tổng quát nếu thiếu ngữ nghĩa.",
    ref: "Chapter3_session1.pdf · Slide 19"
  },
  {
    id: "db_c5_27", ch: 5, kind: "code", diff: "hard", hot: true,
    promptEn: "Given `R(A, B, C, D, E)` and `F = {A → B, BC → D, E → C, D → A}`. What is `(AE)+`?",
    promptVi: "Cho `R(A, B, C, D, E)` và `F = {A → B, BC → D, E → C, D → A}`. Bao đóng `(AE)+` bằng gì?",
    optionsEn: ["{A, E}", "{A, B, E}", "{A, B, C, E}", "{A, B, C, D, E}"],
    optionsVi: ["{A, E}", "{A, B, E}", "{A, B, C, E}", "{A, B, C, D, E}"],
    answer: 3,
    explain: "AE+ -> {A, E} -> A→B thêm B -> E→C thêm C -> có BC nên BC→D thêm D => {A, B, C, D, E}!",
    ref: "Chapter3_session1.pdf · Closure Algorithm"
  },
  {
    id: "db_c5_28", ch: 5, kind: "code", diff: "medium", hot: true,
    promptEn: "In `R(A, B, C, D)` with `F = {A → B, B → C, C → D}`, which attributes appear in `R_only` (only on the right-hand side of FDs) and can NEVER be part of any Candidate Key?",
    promptVi: "Trong `R(A, B, C, D)` với `F = {A → B, B → C, C → D}`, thuộc tính nào chỉ nằm ở vế phải (`R_only`) và KHÔNG BAO GIỜ có mặt trong bất kỳ Khóa ứng viên nào?",
    optionsEn: ["D", "A", "B", "C"],
    optionsVi: ["D", "A", "B", "C"],
    answer: 0,
    explain: "D chỉ nằm bên vế phải (không nằm vế trái nào), còn A là L={A} và A+=ABCD nên A là khóa duy nhất.",
    ref: "Chapter3_session1.pdf · Slide 31–32"
  },
  {
    id: "db_c5_29", ch: 5, kind: "theory", diff: "easy", hot: false,
    promptEn: "In `EMPLOYEE2`, changing the salary of employee 100 ('Margaret Simpson') requires updating multiple rows. Which anomaly is this?",
    promptVi: "Trong `EMPLOYEE2`, tăng lương cho nhân viên 100 ('Margaret Simpson') phải sửa ở nhiều dòng khác nhau, dễ gây sai sót không đồng bộ. Đây là bất thường gì?",
    optionsEn: ["Insertion Anomaly", "Modification (Update) Anomaly", "Deletion Anomaly", "Referential Anomaly"],
    optionsVi: ["Bất thường chèn", "Bất thường sửa đổi (Modification Anomaly)", "Bất thường xóa", "Lỗi tham chiếu"],
    answer: 1,
    explain: "Slide 9–10: Sửa cùng một thông tin lặp lại ở nhiều dòng -> Modification Anomaly.",
    ref: "Chapter3_session1.pdf · Slide 9–10"
  },
  {
    id: "db_c5_30", ch: 5, kind: "code", diff: "medium", hot: false,
    promptEn: "According to Note 23/10, in relation `Staff(staffNo, sName, position, salary, branchNo)` where `staffNo` is the single-attribute Primary Key, what kind of FD is `{staffNo, sName} → branchNo`?",
    promptVi: "Trên Slide 18, trong bảng `Staff(staffNo, sName, position, salary, branchNo)` với `staffNo → branchNo`, phụ thuộc `{staffNo, sName} → branchNo` KHÔNG phải phụ thuộc đầy đủ vì sao?",
    optionsEn: [
      "Because branchNo is a primary key",
      "Because sName determines staffNo",
      "Because `branchNo` already functionally depends on a proper subset `{staffNo}` alone",
      "Because staffNo is NULL"
    ],
    optionsVi: [
      "Vì branchNo là khóa chính",
      "Vì sName xác định staffNo",
      "Vì `branchNo` đã phụ thuộc vào tập con thực sự `{staffNo}` rồi (nên dư sName)",
      "Vì staffNo bị NULL"
    ],
    answer: 2,
    explain: "Slide 18: Full FD đòi hỏi B phụ thuộc vào toàn bộ A và KHÔNG phụ thuộc vào bất kỳ tập con thực sự nào của A.",
    ref: "Chapter3_session1.pdf · Slide 18"
  },
  {
    id: "db_c5_31", ch: 5, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which Armstrong rule is `X → YZ and Z → V ⇒ X → YZV`?",
    promptVi: "Công thức suy diễn nào là `X → YZ và Z → V ⇒ X → YZV` (có ghi trong Note 23/10)?",
    optionsEn: ["Reflexivity", "Extension", "Decomposition", "Accumulation"],
    optionsVi: ["Phản xạ", "Mở rộng", "Tách", "Tích lũy (Accumulation)"],
    answer: 3,
    explain: "Slide 23 & Note 23/10: Accumulation (Tích lũy): X→YZ, Z→V ⇒ X→YZV.",
    ref: "Chapter3_session1.pdf · Slide 23 & Note 23/10"
  },
  {
    id: "db_c5_32", ch: 5, kind: "code", diff: "hard", hot: true,
    promptEn: "Using the lemma `(R − P) ⊆ K ⊆ (R − P) ∪ (T ∩ P)` on `R(A, B, C, D, E, F)` with `F = {AB → C, C → D, D → E, E → F}`, what is the Candidate Key?",
    promptVi: "Áp dụng bổ đề tìm khóa cho `R(A, B, C, D, E, F)` với `F = {AB → C, C → D, D → E, E → F}`. Khóa ứng viên là gì?",
    optionsEn: ["AB (unique Candidate Key)", "A", "ABC", "AB and F"],
    optionsVi: ["AB (Khóa ứng viên duy nhất)", "A", "ABC", "AB và F"],
    answer: 0,
    explain: "Cả A và B đều không xuất hiện ở vế phải -> L = {A, B}. Tính (AB)+ = {A, B, C, D, E, F} = R -> AB là khóa duy nhất!",
    ref: "Chapter3_session1.pdf · Key-finding"
  },
  {
    id: "db_c5_33", ch: 5, kind: "code", diff: "hard", hot: true,
    promptEn: "Given `R(A, B, C)` and `F = {AB → C, C → B}`. Find ALL Candidate Keys of R.",
    promptVi: "Cho `R(A, B, C)` và `F = {AB → C, C → B}`. Tìm TẤT CẢ các Khóa ứng viên của R.",
    optionsEn: ["Only AB", "AB and AC", "Only AC", "A, B, and C"],
    optionsVi: ["Chỉ AB", "AB và AC", "Chỉ AC", "A, B và C"],
    answer: 1,
    explain: "L = {A}, M = {B, C}. A+ = {A}. (AB)+ = {A, B, C} = R; (AC)+ = {A, C, B} = R => 2 khóa ứng viên: AB và AC!",
    ref: "Chapter3_session1.pdf"
  },
  {
    id: "db_c5_34", ch: 5, kind: "theory", diff: "easy", hot: false,
    promptEn: "How is `Product2(ProductNo, Name, UnitPrice, SuppNo, SName, TelNo, ContactPerson)` fixed to eliminate supplier redundancy (Slide 10)?",
    promptVi: "Bảng `Product2(ProductNo, Name, UnitPrice, SuppNo, SName, TelNo, ContactPerson)` trên Slide 10 được sửa dư thừa bằng cách nào?",
    optionsEn: [
      "Delete SName and TelNo",
      "Convert Product2 into XML",
      "Decompose into `Product(ProductNo, Name, UnitPrice, SuppNo)` and `Supplier(SuppNo, SName, TelNo, ContactPerson)` linked by FK `SuppNo`",
      "Make ContactPerson the primary key"
    ],
    optionsVi: [
      "Xóa bỏ SName và TelNo",
      "Đổi sang XML",
      "Phân rã thành 2 bảng `Product(ProductNo, Name, UnitPrice, SuppNo)` và `Supplier(SuppNo, SName, TelNo, ContactPerson)` nối qua FK `SuppNo`",
      "Đặt ContactPerson làm khóa chính"
    ],
    answer: 2,
    explain: "Slide 10: Tách 2 chủ đề ra 2 bảng riêng Product và Supplier, giữ khóa ngoại SuppNo để liên kết.",
    ref: "Chapter3_session1.pdf · Slide 10"
  },
  {
    id: "db_c5_35", ch: 5, kind: "theory", diff: "medium", hot: false,
    promptEn: "If `X+` under `F` equals `{A, B, C, D, E}` for `R(A, B, C, D, E)`, then `X` is guaranteed to be:",
    promptVi: "Nếu bao đóng `X+` của một tập thuộc tính `X` chứa toàn bộ các thuộc tính của quan hệ `R`, thì `X` chắc chắn là:",
    optionsEn: [
      "An empty set",
      "A non-prime attribute",
      "Always a Foreign Key",
      "A Superkey of R (and a Candidate Key if no proper subset of X has closure = R)"
    ],
    optionsVi: [
      "Tập rỗng",
      "Thuộc tính không khóa",
      "Luôn là Khóa ngoại",
      "Một Siêu khóa của R (và là Khóa ứng viên nếu nó tối thiểu)"
    ],
    answer: 3,
    explain: "X+ = R ⇔ X xác định hàm toàn bộ thuộc tính của R ⇔ X là Superkey.",
    ref: "Chapter3_session1.pdf · Slide 29–30"
  },

  // ==================== CHUYÊN ĐỀ 6 (30 CÂU: Normalization 1NF-BCNF - RA RẤT NHIỀU) ====================
  {
    id: "db_c6_01", ch: 6, kind: "theory", diff: "easy", hot: true,
    promptEn: "According to Slide 3 (Chapter 3 Session 2), what level of normalization is considered sufficient 'for most purposes in business database design'?",
    promptVi: "Theo câu trích nguyên văn trên Slide 3 Chương 3 Session 2 (thầy dặn hay sửa thành trắc nghiệm), mức chuẩn hóa nào là đủ cho hầu hết thiết kế CSDL doanh nghiệp?",
    optionsEn: ["Third Normal Form (3NF)", "First Normal Form (1NF)", "Fifth Normal Form (5NF)", "Unnormalized Form (UNF)"],
    optionsVi: ["Dạng chuẩn 3 (3NF)", "Dạng chuẩn 1 (1NF)", "Dạng chuẩn 5 (5NF)", "Chưa chuẩn hóa (UNF)"],
    answer: 0,
    explain: "Slide 3 & Note 30/10: 'For most purposes in business database design, 3NF is as high as you need to go in the normalization process.'",
    ref: "Chapter3_session2.pdf · Slide 3 & Note 30/10"
  },
  {
    id: "db_c6_02", ch: 6, kind: "theory", diff: "easy", hot: true,
    promptEn: "A relation is in First Normal Form (1NF) if and only if:",
    promptVi: "Một quan hệ đạt Dạng chuẩn 1 (1NF) khi nào?",
    optionsEn: [
      "It has no transitive dependencies",
      "It contains NO multivalued attributes / repeating groups (all values are atomic) and has a defined primary key",
      "Every determinant is a candidate key",
      "It has no foreign keys"
    ],
    optionsVi: [
      "Không có phụ thuộc hàm bắc cầu",
      "Không chứa thuộc tính đa trị hay nhóm lặp (mọi ô chỉ chứa giá trị đơn nguyên tử) và đã xác định khóa chính",
      "Mọi vế trái đều là khóa ứng viên",
      "Không có khóa ngoại"
    ],
    answer: 1,
    explain: "1NF: Không đa trị/nhóm lặp + đã định nghĩa khóa chính (Note 30/10: bảng không tìm ra khóa -> chưa đạt 1NF).",
    ref: "Chapter3_session2.pdf · Slide 4–5 & Note 30/10"
  },
  {
    id: "db_c6_03", ch: 6, kind: "theory", diff: "medium", hot: true,
    promptEn: "When is a 1NF relation guaranteed to be AUTOMATICALLY in Second Normal Form (2NF)?",
    promptVi: "Khi nào một bảng đã đạt 1NF chắc chắn TỰ ĐỘNG đạt luôn Dạng chuẩn 2 (2NF)?",
    optionsEn: [
      "When it has 2 or more non-key attributes",
      "When it contains foreign keys",
      "When every candidate key consists of only a SINGLE attribute",
      "When all columns are strings"
    ],
    optionsVi: [
      "Khi có từ 2 thuộc tính không khóa trở lên",
      "Khi có chứa khóa ngoại",
      "Khi khóa chính / mọi khóa ứng viên đều chỉ gồm ĐÚNG 1 THUỘC TÍNH (không có tập con thực sự khác rỗng để gây phụ thuộc bộ phận)",
      "Khi mọi cột là chuỗi"
    ],
    answer: 2,
    explain: "Note 30/10: Khóa chỉ có 1 thuộc tính thì không thể có tập con thực sự khác rỗng -> không bao giờ có Partial FD -> tự động đạt 2NF!",
    ref: "Chapter3_session2.pdf & Note 30/10"
  },
  {
    id: "db_c6_04", ch: 6, kind: "theory", diff: "medium", hot: true,
    promptEn: "A 1NF relation is in Second Normal Form (2NF) if it has NO _____ dependencies (where a proper subset of any candidate key determines a non-prime attribute).",
    promptVi: "Một quan hệ 1NF đạt 2NF khi nó KHÔNG tồn tại phụ thuộc hàm _____ (tập con thực sự của khóa ứng viên xác định thuộc tính không khóa).",
    optionsEn: ["Transitive", "Trivial", "Multivalued", "Partial"],
    optionsVi: ["Bắc cầu (Transitive)", "Tầm thường (Trivial)", "Đa trị", "Bộ phận / Từng phần (Partial)"],
    answer: 3,
    explain: "Tiến trình Slide 4: 1NF --(loại Partial FD)--> 2NF --(loại Transitive FD)--> 3NF.",
    ref: "Chapter3_session2.pdf · Slide 4 & 2NF"
  },
  {
    id: "db_c6_05", ch: 6, kind: "code", diff: "hard", hot: true,
    promptEn: "Lecturer's Board Example (Note 30/10): Given `R(A, B, C, D)` with `F = {AB → CD, D → A}`. Find Candidate Keys and the highest Normal Form of R.",
    promptVi: "Ví dụ thầy giải trên bảng (Note 30/10): Cho `R(A, B, C, D)` với `F = {AB → CD, D → A}`. Tìm khóa ứng viên và dạng chuẩn cao nhất của R.",
    optionsEn: [
      "Keys: AB, BD; Highest NF = 3NF (NOT in BCNF because D → A has non-superkey D on left)",
      "Key: AB only; Highest NF = 1NF (fails 2NF because D → A)",
      "Keys: AB, BD; Highest NF = BCNF",
      "Keys: AB, AD; Highest NF = 2NF"
    ],
    optionsVi: [
      "Khóa: AB, BD; Chuẩn cao nhất = 3NF (A là thuộc tính khóa nên đạt 2NF & 3NF, chỉ vi phạm BCNF vì D không phải siêu khóa)",
      "Chỉ 1 khóa AB; Chuẩn cao nhất = 1NF (vi phạm 2NF vì D → A)",
      "Khóa: AB, BD; Đạt BCNF",
      "Khóa: AB, AD; Chuẩn 2NF"
    ],
    answer: 0,
    explain: "Bẫy kinh điển thầy nhấn ở buổi 30/10! Khóa là BA và BD -> Prime = {A, B, D}, Non-prime = {C}. D→A có A là Prime nên KHÔNG vi phạm 2NF/3NF -> Đạt 3NF, vi phạm BCNF!",
    ref: "Note 30/10 (Ảnh bảng thầy chữa Ví dụ 1)"
  },
  {
    id: "db_c6_06", ch: 6, kind: "code", diff: "medium", hot: true,
    promptEn: "Given `R(A, B, C, D, E)` with `F = {AC → BDE, C → D}`. Find the Candidate Key and determine if R is in 2NF.",
    promptVi: "Cho `R(A, B, C, D, E)` với `F = {AC → BDE, C → D}` (Ví dụ 2 trong Note 30/10). R có đạt 2NF không?",
    optionsEn: [
      "Yes, R is in 2NF",
      "No — Candidate Key is AC, and C → D is a Partial Dependency (subset C determines non-prime attribute D), so R is only in 1NF",
      "Yes, R is even in BCNF",
      "No — R is not in 1NF"
    ],
    optionsVi: [
      "Có, R đạt 2NF",
      "Không — Khóa là AC; C → D là phụ thuộc bộ phận (con C xác định thuộc tính không khóa D) nên R chỉ đạt 1NF!",
      "Có, R đạt BCNF",
      "Không — R chưa đạt 1NF"
    ],
    answer: 1,
    explain: "L={A, C} -> AC+ = ABCDE = R => AC là khóa duy nhất. Non-prime = {B, D, E}. Có C → D nên vi phạm 2NF -> cao nhất 1NF!",
    ref: "Note 30/10 (Ví dụ 2)"
  },
  {
    id: "db_c6_07", ch: 6, kind: "theory", diff: "easy", hot: true,
    promptEn: "A 2NF relation is in Third Normal Form (3NF) if there are NO _____ dependencies (a non-prime attribute determining another non-prime attribute).",
    promptVi: "Một bảng đã đạt 2NF sẽ đạt Dạng chuẩn 3 (3NF) nếu KHÔNG tồn tại phụ thuộc hàm _____ (thuộc tính không khóa xác định thuộc tính không khóa khác).",
    optionsEn: ["Partial", "Trivial", "Transitive", "Reflexive"],
    optionsVi: ["Bộ phận (Partial)", "Tầm thường", "Bắc cầu (Transitive)", "Phản xạ"],
    answer: 2,
    explain: "Note 30/10: 'Chuẩn 3: Đạt chuẩn 2 + 2 thuộc tính không khóa không được xác định nhau (không có bắc cầu).'",
    ref: "Chapter3_session2.pdf & Note 30/10"
  },
  {
    id: "db_c6_08", ch: 6, kind: "code", diff: "medium", hot: true,
    promptEn: "Given `R(A, B, C, D)` with `F = {AB → C, C → D}` (Slide Ex3). What is the Candidate Key and the highest Normal Form?",
    promptVi: "Cho `R(A, B, C, D)` với `F = {AB → C, C → D}` (Ex3 Slide 3NF & BCNF). Khóa ứng viên và dạng chuẩn cao nhất là gì?",
    optionsEn: [
      "Key: AB; Highest NF = 3NF",
      "Keys: AB, AC; Highest NF = BCNF",
      "Key: C; Highest NF = 2NF",
      "Key: AB; Highest NF = 2NF (violates 3NF because non-key C → non-key D)"
    ],
    optionsVi: [
      "Khóa: AB; Đạt 3NF",
      "Khóa: AB, AC; Đạt BCNF",
      "Khóa: C; Đạt 2NF",
      "Khóa: AB; Cao nhất = 2NF (vi phạm 3NF vì 2 thuộc tính không khóa C → D)"
    ],
    answer: 3,
    explain: "L = {A, B} -> (AB)+ = ABCD -> Khóa duy nhất là AB. Prime = {A, B}, Non-prime = {C, D}. Không có A→C/D hay B→C/D (đạt 2NF), nhưng có C → D (non-prime -> non-prime) -> Vi phạm 3NF -> Cao nhất 2NF!",
    ref: "Chapter3_session2.pdf · Ex3 & Ex4 BCNF"
  },
  {
    id: "db_c6_09", ch: 6, kind: "theory", diff: "medium", hot: true,
    promptEn: "What is the exact condition for a relation to be in Boyce-Codd Normal Form (BCNF)?",
    promptVi: "Điều kiện chính xác để một quan hệ đạt chuẩn Boyce-Codd (BCNF) là gì?",
    optionsEn: [
      "For every non-trivial FD `X → Y`, the determinant `X` must be a superkey (candidate key) of the relation",
      "No attribute may be NULL",
      "Every non-key attribute determines the primary key",
      "Every table must have at least two candidate keys"
    ],
    optionsVi: [
      "Với mọi phụ thuộc hàm không tầm thường `X → Y`, vế trái `X` (determinant) BẮT BUỘC phải là một siêu khóa / khóa ứng viên",
      "Không thuộc tính nào được NULL",
      "Mọi cột không khóa phải xác định được khóa chính",
      "Mỗi bảng phải có ít nhất 2 khóa ứng viên"
    ],
    answer: 0,
    explain: "Slide BCNF & Note 30/10: Mọi X → Y không tầm thường thì X phải là superkey (trên slide thầy ghi candidate key/superkey).",
    ref: "Chapter3_session2.pdf · Slide BCNF"
  },
  {
    id: "db_c6_10", ch: 6, kind: "theory", diff: "medium", hot: true,
    promptEn: "Under what condition are 3NF and BCNF strictly EQUIVALENT for a relation (Slide BCNF & Note 30/10)?",
    promptVi: "Khi nào Dạng chuẩn 3 (3NF) và chuẩn BCNF TƯƠNG ĐƯƠNG nhau (đạt 3NF chắc chắn đạt BCNF)?",
    optionsEn: [
      "When the table has composite foreign keys",
      "When the table contains ONLY ONE Candidate Key (BCNF can only be violated vs 3NF when there are > 1 overlapping candidate keys)",
      "When the table is in 1NF",
      "Never — BCNF is always impossible to reach with 1 key"
    ],
    optionsVi: [
      "Khi bảng có khóa ngoại tổng hợp",
      "Khi bảng chỉ có DUY NHẤT 1 Khóa ứng viên (bảng chỉ có khả năng đạt 3NF mà rớt BCNF khi chứa nhiều hơn 1 khóa ứng viên)",
      "Khi bảng ở 1NF",
      "Không bao giờ tương đương"
    ],
    answer: 1,
    explain: "Slide BCNF & Note 30/10: 'When a table contains only one candidate key, the 3NF and the BCNF are equivalent.'",
    ref: "Chapter3_session2.pdf · Slide BCNF & Note 30/10"
  },
  {
    id: "db_c6_11", ch: 6, kind: "code", diff: "hard", hot: true,
    promptEn: "Given `R(A, B, C, D)` with `F = {AB → CD, AC → BD, C → B}` (Slide BCNF Ex2). Which statement is TRUE?",
    promptVi: "Cho `R(A, B, C, D)` với `F = {AB → CD, AC → BD, C → B}` (Ex2 trên ảnh Slide Note 30/10). Phát biểu nào ĐÚNG?",
    optionsEn: [
      "R violates 2NF because C → B",
      "R is already in BCNF",
      "R is in 3NF (because C → B has prime attribute B on right), NOT in BCNF (because C is not a superkey); decompose into R1(A,C,D) and R2(C,B)",
      "R has only one candidate key AB"
    ],
    optionsVi: [
      "R vi phạm 2NF vì C → B",
      "R đã đạt BCNF",
      "R đạt 3NF (vì B trong C → B là thuộc tính khóa), nhưng VI PHẠM BCNF (C không phải siêu khóa); tách thành R1(A,C,D) và R2(C,B)",
      "R chỉ có 1 khóa ứng viên AB"
    ],
    answer: 2,
    explain: "Đúng nguyên văn Slide BCNF Ex2! 2 khóa ứng viên AB, AC -> C→B là prime→prime nên qua được 3NF, rớt BCNF!",
    ref: "Chapter3_session2.pdf · Slide BCNF Ex2"
  },
  {
    id: "db_c6_12", ch: 6, kind: "code", diff: "hard", hot: true,
    promptEn: "Given `R(A, B, C, D)` with `F = {A → BCD, BC → AD, D → B}` (Slide BCNF Ex1). How is R decomposed to reach BCNF?",
    promptVi: "Cho `R(A, B, C, D)` với `F = {A → BCD, BC → AD, D → B}` (Ex1 Slide BCNF). Phân rã chuẩn để đạt BCNF là gì?",
    optionsEn: [
      "R1(A, B) and R2(C, D)",
      "R already satisfies BCNF without decomposition",
      "R1(A, D) and R2(B, C)",
      "Decompose on violating FD `D → B` into `R1(A, C, D)` and `R2(D, B)`"
    ],
    optionsVi: [
      "R1(A, B) và R2(C, D)",
      "R đã đạt BCNF sẵn rồi",
      "R1(A, D) và R2(B, C)",
      "Tách theo FD vi phạm `D → B` thành `R1(A, C, D)` và `R2(D, B)`"
    ],
    answer: 3,
    explain: "2 khóa là A và BC -> D→B có D không phải siêu khóa -> tách bỏ B sang R2(D, B), còn lại R1(A, C, D).",
    ref: "Chapter3_session2.pdf · Slide BCNF Ex1"
  },
  {
    id: "db_c6_13", ch: 6, kind: "code", diff: "hard", hot: true,
    promptEn: "Given `Student(Stu_ID, Staff_ID, Class_Code, Enroll_Grade)` with `{Stu_ID, Staff_ID} → {Class_Code, Enroll_Grade}` and `Class_Code → Staff_ID` (Slide BCNF Ex3). Why does it violate BCNF?",
    promptVi: "Cho `Student(Stu_ID, Staff_ID, Class_Code, Enroll_Grade)` với `{Stu_ID, Staff_ID} → {Class_Code, Enroll_Grade}` và `Class_Code → Staff_ID` (Ex3 trên slide). Vì sao vi phạm BCNF?",
    optionsEn: [
      "Because `Class_Code` determines `Staff_ID`, yet `Class_Code` alone is NOT a candidate key (superkey)",
      "Because Enroll_Grade is a composite attribute",
      "Because it has only one candidate key",
      "Because Stu_ID is NULL"
    ],
    optionsVi: [
      "Vì `Class_Code → Staff_ID` có vế trái `Class_Code` KHÔNG phải khóa ứng viên / siêu khóa",
      "Vì Enroll_Grade là thuộc tính phức hợp",
      "Vì bảng chỉ có 1 khóa ứng viên",
      "Vì Stu_ID bị NULL"
    ],
    answer: 0,
    explain: "2 khóa là {Stu_ID, Staff_ID} và {Stu_ID, Class_Code}. Class_Code không phải siêu khóa mà xác định Staff_ID -> vi phạm BCNF -> tách Class(Class_Code, Staff_ID) & Student(Stu_ID, Class_Code, Enroll_Grade).",
    ref: "Chapter3_session2.pdf · Slide BCNF Ex3"
  },
  {
    id: "db_c6_14", ch: 6, kind: "code", diff: "medium", hot: true,
    promptEn: "In `CustomerOrder(OrderID, OrderDate, CustomerID, CustomerName, CustomerAddress)` where PK is `OrderID` and `CustomerID → CustomerName, CustomerAddress`, how is it normalized to 3NF (Slide)?",
    promptVi: "Trong `CustomerOrder(OrderID, OrderDate, CustomerID, CustomerName, CustomerAddress)` có PK là `OrderID` và `CustomerID → CustomerName, CustomerAddress`, chuẩn hóa lên 3NF thế nào?",
    optionsEn: [
      "Keep all columns in one table since PK is single",
      "Split into `Order(OrderID, OrderDate, CustomerID*)` and `Customer(CustomerID, CustomerName, CustomerAddress)`",
      "Delete CustomerID",
      "Make CustomerName the primary key of CustomerOrder"
    ],
    optionsVi: [
      "Giữ nguyên 1 bảng vì PK đơn",
      "Tách thành `Order(OrderID, OrderDate, CustomerID*)` và `Customer(CustomerID, CustomerName, CustomerAddress)` (nguyên tắc 'bác sĩ phẫu thuật')",
      "Xóa CustomerID",
      "Đổi CustomerName thành khóa chính"
    ],
    answer: 1,
    explain: "Slide 3NF: Bỏ phụ thuộc bắc cầu CustomerID → Name, Address bằng cách cắt sang bảng mới Customer(CustomerID, ...), để lại CustomerID làm FK ở Order.",
    ref: "Chapter3_session2.pdf · Slide 3NF"
  },
  {
    id: "db_c6_15", ch: 6, kind: "code", diff: "medium", hot: true,
    promptEn: "Given `R(A, B, C, D, E)` and `F = {AB → C, B → D, D → E}` (Slide Ex4). Find Candidate Key and highest Normal Form.",
    promptVi: "Cho `R(A, B, C, D, E)` và `F = {AB → C, B → D, D → E}` (Ex4 Slide 3NF). Tìm khóa và dạng chuẩn cao nhất.",
    optionsEn: [
      "Key: AB; Highest NF = 3NF",
      "Key: A; Highest NF = 2NF",
      "Key: AB; Highest NF = 1NF (violates 2NF because B → D, and B → E, are partial dependencies!)",
      "Keys: AB, BD; Highest NF = BCNF"
    ],
    optionsVi: [
      "Khóa: AB; Đạt 3NF",
      "Khóa: A; Đạt 2NF",
      "Khóa: AB; Cao nhất = 1NF (vi phạm 2NF vì B là tập con của khóa AB mà suy ra thuộc tính không khóa D và E!)",
      "Khóa: AB, BD; Đạt BCNF"
    ],
    answer: 2,
    explain: "L = {A, B} -> (AB)+ = ABCDE = R => AB là khóa duy nhất. Prime = {A, B}; Non-prime = {C, D, E}. B → D là con của khóa suy ra không khóa -> Rớt 2NF ngay lập tức (cao nhất = 1NF)!",
    ref: "Chapter3_session2.pdf · Ex4"
  },
  {
    id: "db_c6_16", ch: 6, kind: "theory", diff: "easy", hot: false,
    promptEn: "What anomaly/dependency is specifically eliminated when converting from 3NF to BCNF?",
    promptVi: "Khi nâng từ 3NF lên BCNF, loại bất thường/phụ thuộc nào bị loại bỏ?",
    optionsEn: [
      "Multivalued attributes",
      "Partial dependencies on composite keys",
      "Transitive dependencies between two non-key attributes",
      "Remaining anomalies caused by functional dependencies where a determinant is NOT a candidate key (typically with multiple overlapping candidate keys)"
    ],
    optionsVi: [
      "Thuộc tính đa trị",
      "Phụ thuộc bộ phận trên khóa tổng hợp",
      "Phụ thuộc bắc cầu giữa 2 thuộc tính không khóa",
      "Các phụ thuộc hàm mà vế trái không phải khóa ứng viên/siêu khóa (thường do có nhiều khóa ứng viên chồng lấn)"
    ],
    answer: 3,
    explain: "Slide 4 Normalization Diagram: 3NF -> BCNF loại bỏ các bất thường còn lại do nhiều khóa ứng viên có phần giao nhau.",
    ref: "Chapter3_session2.pdf · Slide 4"
  },
  {
    id: "db_c6_17", ch: 6, kind: "theory", diff: "medium", hot: true,
    promptEn: "According to Slide 3 ('Highest level of normalization is not always most desirable'), why do businesses sometimes avoid over-normalizing beyond 3NF?",
    promptVi: "Theo Slide 3 ('Highest level of normalization is not always most desirable'), vì sao doanh nghiệp không phải lúc nào cũng chuẩn hóa lên quá cao?",
    optionsEn: [
      "Higher normal forms split data into too many small tables, requiring excessive JOINs that slow down query performance",
      "Higher normal forms cause data redundancy to increase",
      "4NF allows duplicate primary keys",
      "DBMS software refuses to run tables in BCNF"
    ],
    optionsVi: [
      "Chuẩn quá cao sẽ chẻ dữ liệu thành quá nhiều bảng nhỏ, dẫn đến phải JOIN quá nhiều bảng làm chậm hiệu năng truy vấn",
      "Chuẩn quá cao làm tăng dư thừa dữ liệu",
      "4NF cho phép trùng khóa chính",
      "DBMS không chạy được bảng BCNF"
    ],
    answer: 0,
    explain: "Quá nhiều bảng nhỏ đồng nghĩa với nhiều phép JOIN đắt đỏ lúc đọc báo cáo/truy vấn -> thực tế 3NF là điểm cân bằng tốt nhất.",
    ref: "Chapter3_session2.pdf · Slide 3"
  },
  {
    id: "db_c6_18", ch: 6, kind: "code", diff: "medium", hot: true,
    promptEn: "Given `R(A, B, C, D)` with `F = {A → B, A → C, A → D}`. What is the highest Normal Form of R?",
    promptVi: "Cho `R(A, B, C, D)` với `F = {A → B, A → C, A → D}`. Dạng chuẩn cao nhất của R là gì?",
    optionsEn: ["Only 1NF", "BCNF (since A is the only Candidate Key and every determinant A is a superkey)", "2NF only", "3NF, but not BCNF"],
    optionsVi: ["Chỉ 1NF", "BCNF (vì A là khóa duy nhất và mọi vế trái đều là A)", "Chỉ 2NF", "Đạt 3NF nhưng chưa BCNF"],
    answer: 1,
    explain: "L = {A}, A+ = R => A là khóa duy nhất. Mọi FD đều có vế trái là A (siêu khóa) -> Đạt cả 2NF, 3NF và BCNF!",
    ref: "Chapter3_session2.pdf"
  },
  {
    id: "db_c6_19", ch: 6, kind: "code", diff: "hard", hot: true,
    promptEn: "Given `R(A, B, C, D)` with `F = {A → B, B → C, C → D}`. What is the highest Normal Form of R?",
    promptVi: "Cho `R(A, B, C, D)` với `F = {A → B, B → C, C → D}`. Dạng chuẩn cao nhất của R là gì?",
    optionsEn: ["1NF", "BCNF", "2NF (since A is single-attribute key -> 2NF holds, but B → C violates 3NF)", "3NF"],
    optionsVi: ["1NF", "BCNF", "2NF (vì khóa duy nhất A chỉ có 1 cột -> đạt 2NF; nhưng B→C và C→D là bắc cầu giữa non-prime nên rớt 3NF)", "3NF"],
    answer: 2,
    explain: "Khóa duy nhất là A (1 cột) => tự động đạt 2NF! Nhưng B, C, D đều non-prime và có B → C, C → D => rớt 3NF => cao nhất 2NF!",
    ref: "Chapter3_session2.pdf & Note 30/10"
  },
  {
    id: "db_c6_20", ch: 6, kind: "code", diff: "hard", hot: true,
    promptEn: "Given `R(A, B, C, D)` with `F = {AB → C, AB → D, C → A}`. What are the Candidate Keys and highest Normal Form?",
    promptVi: "Cho `R(A, B, C, D)` với `F = {AB → C, AB → D, C → A}`. Tìm khóa ứng viên và dạng chuẩn cao nhất?",
    optionsEn: [
      "Key: AB; Highest NF = 2NF",
      "Keys: AB, BC; Highest NF = BCNF",
      "Key: AB; Highest NF = 1NF",
      "Keys: AB, BC; Highest NF = 3NF (C → A has prime attribute A on right, violating BCNF because C is not a superkey)"
    ],
    optionsVi: [
      "Khóa: AB; Chuẩn 2NF",
      "Khóa: AB, BC; Chuẩn BCNF",
      "Khóa: AB; Chuẩn 1NF",
      "Khóa: AB, BC; Cao nhất = 3NF (C → A có A là thuộc tính khóa nên đạt 2NF & 3NF, rớt BCNF vì C không phải siêu khóa)"
    ],
    answer: 3,
    explain: "L = {B}, M = {A, C}. (AB)+ = R, (BC)+ = BCAD = R -> 2 khóa: AB và BC! Prime = {A, B, C}, Non-prime = {D}. Với C → A: A là Prime nên đạt 3NF; nhưng C+ = CA ≠ R nên rớt BCNF!",
    ref: "Chapter3_session2.pdf · BCNF & Note 30/10"
  },
  {
    id: "db_c6_21", ch: 6, kind: "theory", diff: "medium", hot: true,
    promptEn: "In the Slide definition of 3NF: every non-trivial FD `X → A` satisfies at least ONE of which two conditions?",
    promptVi: "Theo định nghĩa tổng quát 3NF, với mọi FD không tầm thường `X → A`, ít nhất một trong hai điều kiện nào phải đúng?",
    optionsEn: [
      "`X` is a superkey OR `A` is a prime (key) attribute",
      "`X` is NULL OR `A` is a foreign key",
      "`A` is a superkey AND `X` is non-prime",
      "Both `X` and `A` are non-prime attributes"
    ],
    optionsVi: [
      "`X` là siêu khóa HOẶC `A` là thuộc tính khóa (prime attribute)",
      "`X` là NULL HOẶC `A` là khóa ngoại",
      "`A` là siêu khóa VÀ `X` không khóa",
      "Cả `X` và `A` đều là thuộc tính không khóa"
    ],
    answer: 0,
    explain: "Đây chính là lý do `C → A` (với A thuộc một khóa ứng viên khác) vẫn đạt 3NF nhưng rớt BCNF (vì BCNF bỏ vế 'hoặc A là prime')!",
    ref: "Chapter3_session2.pdf · 3NF vs BCNF"
  },
  {
    id: "db_c6_22", ch: 6, kind: "theory", diff: "easy", hot: false,
    promptEn: "Which hierarchy of Normal Forms is strictly ordered from weakest (least strict) to strongest (most strict)?",
    promptVi: "Thứ tự chặt chẽ tăng dần đúng của các dạng chuẩn là gì?",
    optionsEn: [
      "BCNF ⇒ 3NF ⇒ 2NF ⇒ 1NF (BCNF is strictest; every BCNF table is also in 3NF, 2NF, and 1NF)",
      "1NF ⇒ 2NF ⇒ 3NF ⇒ BCNF (every 1NF table is automatically BCNF)",
      "3NF ⇒ BCNF ⇒ 1NF ⇒ 2NF",
      "2NF ⇒ 3NF ⇒ 1NF ⇒ BCNF"
    ],
    optionsVi: [
      "BCNF là chặt nhất: mọi bảng BCNF đều đạt 3NF, mọi bảng 3NF đều đạt 2NF, mọi bảng 2NF đều đạt 1NF (BCNF ⇒ 3NF ⇒ 2NF ⇒ 1NF)",
      "Mọi bảng 1NF đều đạt BCNF",
      "3NF ⇒ BCNF ⇒ 1NF ⇒ 2NF",
      "2NF ⇒ 3NF ⇒ 1NF ⇒ BCNF"
    ],
    answer: 0,
    explain: "Chuẩn sau kế thừa toàn bộ điều kiện chuẩn trước và thêm ràng buộc mới -> BCNF ⇒ 3NF ⇒ 2NF ⇒ 1NF.",
    ref: "Chapter3_session2.pdf · Slide 4"
  },
  {
    id: "db_c6_23", ch: 6, kind: "code", diff: "medium", hot: false,
    promptEn: "A table `ProjectStaff(ProjID, EmpID, EmpName, ProjName, Hours)` has PK `(ProjID, EmpID)`, with `ProjID → ProjName` and `EmpID → EmpName`. Why does it fail 2NF?",
    promptVi: "Bảng `ProjectStaff(ProjID, EmpID, EmpName, ProjName, Hours)` có PK `(ProjID, EmpID)`, kèm `ProjID → ProjName` và `EmpID → EmpName`. Vì sao bảng này vi phạm 2NF?",
    optionsEn: [
      "Because Hours is numeric",
      "Because `ProjName` depends only on `ProjID` and `EmpName` depends only on `EmpID` (Partial dependencies on parts of the composite PK)",
      "Because it has no primary key",
      "Because ProjName determines EmpName"
    ],
    optionsVi: [
      "Vì Hours là số",
      "Vì `ProjName` chỉ phụ thuộc `ProjID` và `EmpName` chỉ phụ thuộc `EmpID` (phụ thuộc hàm bộ phận vào 1 phần của khóa)",
      "Vì không có khóa chính",
      "Vì ProjName xác định EmpName"
    ],
    answer: 1,
    explain: "Chỉ cần ProjID đã biết ProjName, không cần cả cặp (ProjID, EmpID) -> Partial FD -> vi phạm 2NF.",
    ref: "Chapter3_session2.pdf · Slide 2NF"
  },
  {
    id: "db_c6_24", ch: 6, kind: "theory", diff: "medium", hot: true,
    promptEn: "According to the lecturer's note (30/10), if a table has NO discoverable Candidate Key at all, what is the first normal form it fails?",
    promptVi: "Theo câu thầy hỏi trên lớp (Note 30/10), khi một bảng không tìm ra được khóa (hoặc không có khóa định danh duy nhất), bảng đó không đạt chuẩn nào đầu tiên?",
    optionsEn: ["2NF", "3NF", "1NF (First Normal Form)", "BCNF"],
    optionsVi: ["2NF", "3NF", "1NF (Dạng chuẩn 1)", "BCNF"],
    answer: 2,
    explain: "Note 30/10: 'Cho bảng khi nào không tìm ra khóa -> lúc đó bảng đó không đạt được chuẩn 1 (Chuẩn 1: Không có đa trị & Khóa phải được định nghĩa).'",
    ref: "Note 30/10 · Chuẩn 1"
  },
  {
    id: "db_c6_25", ch: 6, kind: "code", diff: "hard", hot: true,
    promptEn: "Given `R(A, B, C, D)` with `F = {AB → C, C → D, D → B}`. Find ALL Candidate Keys and highest Normal Form.",
    promptVi: "Cho `R(A, B, C, D)` với `F = {AB → C, C → D, D → B}`. Tìm tất cả Khóa ứng viên và dạng chuẩn cao nhất.",
    optionsEn: [
      "Key: AB; Highest NF = 1NF",
      "Keys: AB, AC, AD; Highest NF = BCNF",
      "Keys: AB, AC; Highest NF = 2NF",
      "Keys: AB, AC, AD; Highest NF = 3NF (C → D and D → B only have prime attributes on the right, but C and D are not superkeys!)"
    ],
    optionsVi: [
      "Khóa: AB; Chuẩn 1NF",
      "Khóa: AB, AC, AD; Đạt BCNF",
      "Khóa: AB, AC; Chuẩn 2NF",
      "Khóa: AB, AC, AD; Cao nhất = 3NF (Prime = {A,B,C,D}, mọi cột đều là Prime nên chắc chắn đạt 2NF & 3NF, nhưng C, D không phải siêu khóa nên rớt BCNF!)"
    ],
    answer: 3,
    explain: "L={A}, M={B,C,D}. (AB)+=R, (AC)+=R, (AD)+=R -> 3 khóa: AB, AC, AD -> MỌI thuộc tính {A,B,C,D} đều là Prime! Vậy 0 có non-prime nào -> tự động đạt 2NF & 3NF; nhưng C+=CDB≠R nên rớt BCNF!",
    ref: "Chapter3_session2.pdf · BCNF"
  },
  {
    id: "db_c6_26", ch: 6, kind: "code", diff: "medium", hot: true,
    promptEn: "Given `R(A, B, C)` and `F = {A → B, C → B}`. First find the Candidate Key of R, then determine its highest Normal Form.",
    promptVi: "Cho `R(A, B, C)` và `F = {A → B, C → B}`. Tìm Khóa ứng viên và dạng chuẩn cao nhất của R.",
    optionsEn: [
      "Key: AC (single key); Highest NF = 1NF (violates 2NF because A → B and C → B are partial FDs!)",
      "Keys: A, C; Highest NF = 3NF",
      "Key: AC; Highest NF = 2NF",
      "Key: AC; Highest NF = BCNF"
    ],
    optionsVi: [
      "Khóa: AC (duy nhất); Cao nhất = 1NF (vì A → B và C → B là phụ thuộc bộ phận từ con của khóa AC tới non-prime B!)",
      "Khóa: A, C; Đạt 3NF",
      "Khóa: AC; Đạt 2NF",
      "Khóa: AC; Đạt BCNF"
    ],
    answer: 0,
    explain: "L = {A, C}, (AC)+ = {A, C, B} = R => AC là khóa duy nhất. Non-prime = {B}. Tập con A xác định B -> Rớt 2NF ngay -> Cao nhất 1NF!",
    ref: "Chapter3_session2.pdf"
  },
  {
    id: "db_c6_27", ch: 6, kind: "theory", diff: "easy", hot: false,
    promptEn: "In the normalization progression diagram (Slide 4), what must be removed to move from 3NF/BCNF to 4NF?",
    promptVi: "Theo sơ đồ tiến trình chuẩn hóa ở Slide 4, từ BCNF lên 4NF phải loại bỏ yếu tố nào?",
    optionsEn: ["Partial dependencies", "Multivalued dependencies (phụ thuộc đa trị)", "Transitive dependencies", "Foreign keys"],
    optionsVi: ["Phụ thuộc bộ phận", "Phụ thuộc đa trị (Multivalued dependencies)", "Phụ thuộc bắc cầu", "Khóa ngoại"],
    answer: 1,
    explain: "Slide 4: UNF -(repeating groups)-> 1NF -(partial)-> 2NF -(transitive)-> 3NF -(multi-key anomalies)-> BCNF -(multivalued dependencies)-> 4NF.",
    ref: "Chapter3_session2.pdf · Slide 4"
  },
  {
    id: "db_c6_28", ch: 6, kind: "code", diff: "medium", hot: true,
    promptEn: "Given `R(A, B, C, D)` with ONLY `F = {AB → CD}`. What is the Candidate Key and highest Normal Form of R?",
    promptVi: "Cho `R(A, B, C, D)` với duy nhất `F = {AB → CD}`. Khóa ứng viên và dạng chuẩn cao nhất của R là gì?",
    optionsEn: [
      "Key: A; 2NF",
      "Keys: AB, CD; 3NF only",
      "Key: AB; Highest NF = BCNF (only 1 FD whose determinant AB is the superkey)",
      "Key: ABCD; 1NF"
    ],
    optionsVi: [
      "Khóa: A; 2NF",
      "Khóa: AB, CD; chỉ 3NF",
      "Khóa: AB; Cao nhất = BCNF (chỉ có đúng 1 FD với vế trái AB chính là siêu khóa)",
      "Khóa: ABCD; 1NF"
    ],
    answer: 2,
    explain: "Khóa duy nhất AB, mọi FD đều có vế trái là AB (siêu khóa) -> Đạt BCNF!",
    ref: "Chapter3_session2.pdf"
  },
  {
    id: "db_c6_29", ch: 6, kind: "theory", diff: "medium", hot: false,
    promptEn: "What is a 'Prime (Key) attribute' vs a 'Non-prime (Non-key) attribute'?",
    promptVi: "'Thuộc tính khóa' (Prime attribute) khác 'Thuộc tính không khóa' (Non-prime attribute) ở điểm nào?",
    optionsEn: [
      "Prime means numeric; Non-prime means text",
      "Prime attributes are only Foreign Keys",
      "Only Primary Key attributes count as Prime, Alternate Keys are Non-prime",
      "A Prime attribute is part of AT LEAST ONE Candidate Key; a Non-prime attribute does not appear in any Candidate Key"
    ],
    optionsVi: [
      "Prime là kiểu số; Non-prime là kiểu chữ",
      "Prime chỉ là Khóa ngoại",
      "Chỉ cột Primary Key mới là Prime, Alternate Key là Non-prime",
      "Prime attribute là thuộc tính nằm trong ÍT NHẤT MỘT Khóa ứng viên bất kỳ; Non-prime không nằm trong bất kỳ khóa ứng viên nào"
    ],
    answer: 3,
    explain: "Nhắc lại từ Note 30/10: Khi R có 2 khóa {BA, BD}, tập Prime gồm cả {A, B, D} chứ không xét riêng mình BA!",
    ref: "Note 30/10 & Chapter3_session2.pdf"
  },
  {
    id: "db_c6_30", ch: 6, kind: "code", diff: "hard", hot: true,
    promptEn: "Given `R(A, B, C, D, E)` with `F = {A → BC, B → D, D → E}`. What is the Candidate Key and highest Normal Form?",
    promptVi: "Cho `R(A, B, C, D, E)` với `F = {A → BC, B → D, D → E}`. Tìm Khóa ứng viên và dạng chuẩn cao nhất?",
    optionsEn: [
      "Key: A (1 attribute -> 2NF holds); Highest NF = 2NF (violates 3NF due to B → D and D → E between non-prime attributes!)",
      "Key: A; Highest NF = BCNF",
      "Key: A; Highest NF = 1NF",
      "Keys: A, B; Highest NF = 3NF"
    ],
    optionsVi: [
      "Khóa: A (1 cột -> đạt 2NF); Cao nhất = 2NF (vi phạm 3NF vì B→D, D→E là phụ thuộc giữa các thuộc tính không khóa!)",
      "Khóa: A; Đạt BCNF",
      "Khóa: A; Chỉ 1NF",
      "Khóa: A, B; Đạt 3NF"
    ],
    answer: 0,
    explain: "L = {A}, A+ = ABCDE = R => A là khóa duy nhất (1 cột -> auto 2NF). Non-prime = {B, C, D, E}. Có B → D và D → E -> Rớt 3NF -> Cao nhất 2NF!",
    ref: "Chapter3_session2.pdf"
  }
];
