/* ==========================================================================
   Java OOP — Bộ 60 Câu Lý Thuyết Tổng Hợp Toàn Bộ 11 Chương (Slide Ch 1 → 11)
   Thuần lý thuyết (kind: "theory", pack: "theory60") giúp thuộc lòng mọi định nghĩa,
   quy tắc, bảng so sánh & chi tiết quan trọng của cả 11 bộ slide TS. Nguyễn Sĩ Thìn.
   ========================================================================== */

window.OOP_Q_THEORY_60 = [
  /* ===================== CHƯƠNG 1 (5 câu: th01–th05) ===================== */
  {
    id: "th01",
    ch: 1,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Theo bảng so sánh các phương pháp lập trình ở Chương 1, đâu là nhược điểm của lập trình Thủ tục (Procedural: C, Pascal) và ưu điểm nổi bật của Lập trình Hướng đối tượng (OOP: Java, C++, C#)?",
    options: [
      "Thủ tục khó mô tả thế giới thực, thiếu tự nhiên, bảo mật kém; OOP loại bỏ dư thừa/lặp, dễ bảo trì nâng cấp và bảo mật tốt",
      "Thủ tục chỉ viết được bằng Assembly; OOP chạy nhanh hơn mã máy nên không cần trình biên dịch",
      "Thủ tục hoàn toàn không quản lý được chương trình lớn; OOP không sử dụng lớp hay đối tượng",
      "Thủ tục có bảo mật tốt nhất; OOP chỉ dùng để viết mã không có cấu trúc"
    ],
    answer: 0,
    explain: "Slide Chương 1 so sánh 3 phương pháp: Không có cấu trúc (Assembly: viết nhanh nhưng khó bảo trì, lặp nhiều), Thủ tục (Pascal, C: quản lý được chương trình lớn nhưng khó mô tả thế giới thực, thiếu tự nhiên, bảo mật kém), và OOP (C++, C#, Java: loại bỏ dư thừa, dễ bảo trì nâng cấp, bảo mật tốt; trung tâm là class và object).",
    ref: "Chương 1 · Bảng so sánh 3 phương pháp lập trình"
  },
  {
    id: "th02",
    ch: 1,
    kind: "theory",
    diff: "easy",
    pack: "theory60",
    prompt: "Về lịch sử và phân hệ Java trong Slide Chương 1, phát biểu nào sau đây là ĐÚNG?",
    options: [
      "Java ra đời năm 1998 bởi Microsoft với tên ban đầu là C-Web; Java SE chuyên lập trình Web còn Java EE lập trình nhúng",
      "Nhóm Green Team (Sun Microsystems) khởi xướng năm 1990 với tên 'Green Talk' → 'Oak' → năm 1995 đổi thành 'Java'; Java SE hỗ trợ lập trình ứng dụng, Java EE hỗ trợ lập trình web",
      "JDK 1.0 phát hành năm 1990 và Java SE 17 phát hành năm 2015",
      "Java EE là phiên bản thu gọn của Java SE và không chứa công cụ làm web"
    ],
    answer: 1,
    explain: "Slide lịch sử Java Chương 1: năm 1990 nhóm Green Team (James Gosling, Mike Sheridan, Patrick Naughton) thuộc Sun Microsystems khởi xướng dự án 'Green Talk' → 'Oak' → năm 1995 đổi thành 'Java' → năm 1996 ra mắt JDK 1.0 → 2021 là Java SE 17. Java SE (Standard Edition) hỗ trợ lập trình ứng dụng, còn Java EE (Enterprise Edition) hỗ trợ lập trình web.",
    ref: "Chương 1 · Lịch sử & Phân hệ Java"
  },
  {
    id: "th03",
    ch: 1,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Phân biệt chính xác mối quan hệ bao hàm và nhiệm vụ của JVM, JRE và JDK theo Slide Chương 1:",
    options: [
      "JVM chứa JDK và JRE; JRE dùng để biên dịch mã nguồn .java sang .class",
      "JRE bao hàm JDK; JDK chỉ dùng để chạy ứng dụng Java trên máy người dùng cuối",
      "JDK chứa JRE + công cụ phát triển (javac, java, javadoc, jar...) để biên dịch/gỡ lỗi/chạy; JRE chứa JVM + thư viện (rt.jar) và chỉ dùng để chạy; JVM thông dịch/thực thi bytecode (.class) ra mã máy",
      "JDK, JRE và JVM là 3 công cụ hoàn toàn độc lập không chứa lẫn nhau"
    ],
    answer: 2,
    explain: "Sơ đồ kiến trúc Chương 1: JDK ⊃ JRE ⊃ JVM. Cụ thể: JDK = JRE + Development tools (biên dịch, debug, chạy); JRE = JVM + Set of libraries (rt.jar) + Other files (chỉ tạo môi trường chạy ứng dụng Java); JVM thực thi mã bytecode (.class) ra mã máy trên từng HĐH ('Write Once, Run Anywhere').",
    ref: "Chương 1 · Kiến trúc JVM, JRE & JDK"
  },
  {
    id: "th04",
    ch: 1,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Theo Slide Chương 1, Java phân loại biến thành 3 kiểu nào và quy tắc đặt tên biến nào là ĐÚNG?",
    options: [
      "Biến toàn cục, biến con trỏ, biến macro; tên biến có thể bắt đầu bằng chữ số và chứa khoảng trắng",
      "Biến public, biến private, biến protected; tên biến không phân biệt chữ hoa chữ thường",
      "Biến primitive, biến array, biến void; tên biến được phép trùng từ khóa miễn là viết thường",
      "Biến local (địa phương), biến instance và biến static (tĩnh); tên biến bắt đầu bằng chữ cái, '_' hoặc '$', không chứa khoảng trắng, không trùng từ khóa và có phân biệt hoa/thường"
    ],
    answer: 3,
    explain: "Slide Biến trong Java Chương 1 liệt kê 3 kiểu biến: local (khai báo trong phương thức), instance (thuộc đối tượng), static (tĩnh ở cấp lớp). Tên biến chỉ bắt đầu bằng chữ cái, '_' hoặc '$', không có khoảng trắng, không trùng từ khóa Java, và phân biệt chữ hoa – chữ thường.",
    ref: "Chương 1 · Phân loại biến & 5 quy tắc đặt tên"
  },
  {
    id: "th05",
    ch: 1,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "Về bảng 8 nhóm toán tử & thứ tự ưu tiên (cao → thấp) ở Chương 1, nhận định nào sau đây là ĐÚNG?",
    options: [
      "Thứ tự ưu tiên: Toán tử đơn → Toán học (*,/,% trước +,-) → Dịch chuyển (<<,>>,>>>) → Quan hệ → Bit (& trước ^ trước |) → Logic (&& trước ||) → 3 ngôi (?:) → Gán (=, +=...)",
      "Toán tử gán (=) có độ ưu tiên cao nhất, còn toán tử đơn (++, --, !) có độ ưu tiên thấp nhất",
      "Toán tử Logic (&&, ||) có độ ưu tiên cao hơn Toán tử Quan hệ (<, >, ==) và Toán tử Bit (&, ^, |)",
      "Toán tử dịch bit << và >> luôn đổi dấu số âm thành dương; toán tử quan hệ trả về kiểu int (0 hoặc 1)"
    ],
    answer: 0,
    explain: "Bảng độ ưu tiên 8 nhóm Chương 1 (cao → thấp): (1) Đơn → (2) Toán học → (3) Dịch bit → (4) Quan hệ (luôn trả về boolean true/false) → (5) Bit (& → ^ → |) → (6) Logic (&& → ||) → (7) 3 ngôi (?:) → (8) Gán. Slide 18 cũng nêu rõ << và >> giữ nguyên dấu của số âm.",
    ref: "Chương 1 · Bảng 8 nhóm toán tử & Toán tử bit/quan hệ"
  },

  /* ===================== CHƯƠNG 2 (5 câu: th06–th10) ===================== */
  {
    id: "th06",
    ch: 2,
    kind: "theory",
    diff: "easy",
    pack: "theory60",
    prompt: "Theo Slide Chương 2 về Nhập xuất chuẩn trong Java, cách nhập dữ liệu bàn phím và cách nhập mật khẩu an toàn được dùng lần lượt là gì?",
    options: [
      "Dùng luồng System.out với lớp PrintWriter cho bàn phím; dùng Scanner.nextPassword() cho mật khẩu",
      "Dùng luồng vào System.in với lớp java.util.Scanner; đọc mật khẩu bằng phương thức readPassword() của lớp Console",
      "Dùng java.lang.Input cho bàn phím; đọc mật khẩu bằng System.in.readLine()",
      "Dùng javax.swing.Scanner cho bàn phím; Java không có phương thức đọc mật khẩu"
    ],
    answer: 1,
    explain: "Slide Chương 2: Nhập dữ liệu chuẩn dùng giao diện Console, luồng vào System.in và đối tượng Scanner thuộc gói java.util.* (Scanner in = new Scanner(System.in);). Để đọc mật khẩu an toàn không hiện ký tự, dùng phương thức readPassword() của lớp Console.",
    ref: "Chương 2 · Nhập xuất chuẩn & Lớp Console"
  },
  {
    id: "th07",
    ch: 2,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Trong 7 phương thức cơ bản của lớp java.util.Scanner ở Chương 2, cặp phương thức nào phân biệt đúng giữa 'đọc cả dòng' và 'đọc một từ', cùng nhóm phương thức kiểm tra dữ liệu kế tiếp?",
    options: [
      "next() đọc cả dòng, nextLine() đọc một từ; nhóm kiểm tra là isNext(), isNextInt(), isNextDouble()",
      "readLine() đọc cả dòng, readWord() đọc một từ; nhóm kiểm tra là checkInt(), checkDouble()",
      "nextLine() đọc một dòng, next() đọc một từ; nhóm kiểm tra là hasNext(), hasNextInt(), hasNextDouble() (trả về boolean)",
      "nextLine() chỉ đọc số nguyên, next() chỉ đọc số thực; hasNext() tự động xóa bộ đệm bàn phím"
    ],
    answer: 2,
    explain: "7 phương thức của Scanner trong Slide Chương 2: nextLine() (đọc 1 dòng), next() (đọc 1 từ), nextInt() (đọc số nguyên int), nextDouble() (đọc số thực double), và 3 hàm kiểm tra trả về boolean: hasNext(), hasNextInt(), hasNextDouble().",
    ref: "Chương 2 · 7 phương thức lớp Scanner"
  },
  {
    id: "th08",
    ch: 2,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Về định dạng dữ liệu ra printf và thao tác tập tin (File I/O) trong Slide Chương 2, phát biểu nào là CHÍNH XÁC?",
    options: [
      "printf có từ JDK 1.0, bắt đầu bằng ký tự '#'; đọc/ghi file bằng Scanner và PrintWriter không cần xử lý ngoại lệ",
      "printf dùng 2 ký tự đại diện duy nhất là %i và %t; ghi file dùng Scanner và đọc file dùng PrintWriter",
      "printf chỉ hoạt động trên file, không dùng được với System.out",
      "printf xuất hiện từ Java SE 5, bắt đầu bằng '%' và kết thúc bằng ký tự kiểu (d, f, s, c, b), hỗ trợ cờ (+, 0, (, ,); đọc file dùng Scanner(Paths.get(...), \"UTF-8\") và ghi file dùng PrintWriter(..., \"UTF-8\") đều bắt buộc bắt ngoại lệ"
    ],
    answer: 3,
    explain: "Slide Chương 2: printf ra mắt từ Java SE 5, định dạng bắt đầu bằng '%' và kết thúc bằng ký tự kiểu (d, f, s, c, b), kết hợp cờ điều khiển (+, 0, (, ,). Khi đọc file bằng Scanner(Paths.get(\"myfile.txt\"), \"UTF-8\") hoặc ghi file bằng PrintWriter(\"myfile.txt\", \"UTF-8\"), đều bắt buộc xử lý ngoại lệ (throws IOException / try-catch).",
    ref: "Chương 2 · Định dạng printf & Tập tin vào/ra"
  },
  {
    id: "th09",
    ch: 2,
    kind: "theory",
    diff: "easy",
    pack: "theory60",
    prompt: "Theo Slide Chương 2 về Cấu trúc điều khiển và câu lệnh if, phát biểu nào sau đây là ĐÚNG?",
    options: [
      "Cấu trúc điều khiển gồm 2 nhóm: rẽ nhánh (if-else, switch) và vòng lặp (for, for-each, while, do-while, break, continue); một cấu trúc điều khiển được xem như 1 lệnh, và điều kiện của if bắt buộc đặt trong cặp ngoặc đơn ()",
      "Cấu trúc điều khiển chỉ gồm if và else; không bao giờ được lồng các lệnh if vào nhau",
      "Điều kiện trong lệnh if không cần dấu ngoặc đơn () nếu chỉ có một phép so sánh",
      "Dạng if khuyết (không có else) sẽ báo lỗi biên dịch nếu điều kiện nhận giá trị false"
    ],
    answer: 0,
    explain: "Slide Chương 2 chia cấu trúc điều khiển thành 2 nhóm: rẽ nhánh (if-else, switch) và vòng lặp (do-while, while, for, for-each; break, continue). Một cấu trúc điều khiển được xem là 1 lệnh; if có 3 dạng (đầy đủ if-else, khuyết if, bậc thang else if) và điều kiện luôn đặt trong cặp dấu ngoặc đơn ( ).",
    ref: "Chương 2 · Phân loại cấu trúc điều khiển & Câu lệnh if"
  },
  {
    id: "th10",
    ch: 2,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Về cấu trúc switch...case trong Slide Chương 2, nhãn case hỗ trợ những loại dữ liệu nào và điều gì xảy ra nếu thiếu lệnh break; ở một nhánh case?",
    options: [
      "Nhãn case hỗ trợ số thực float/double và boolean; thiếu break sẽ báo lỗi biên dịch ngay",
      "Nhãn case gồm kiểu số nguyên (byte/short/int/char), String và Enumeration; nếu thiếu break thì sau khi khớp nhãn n_i, chương trình tiếp tục thực thi xuyên xuống nhánh n_{i+1} (fall-through)",
      "Nhãn case chỉ hỗ trợ duy nhất kiểu int; nếu thiếu break thì chương trình tự nhảy sang default rồi thoát",
      "Nhãn case chấp nhận mọi đối tượng Object bất kỳ; nhánh default bắt buộc phải viết ở đầu khối switch"
    ],
    answer: 1,
    explain: "Slide Chương 2: switch...case duyệt từ trên xuống; nếu không khớp nhãn nào thì chạy default. Nhãn case chấp nhận số nguyên (và char), String, Enumeration (KHÔNG dùng float/double/boolean). Nếu không có break;, khi khớp nhãn n_i chương trình sẽ tiếp tục chạy luôn các lệnh của nhãn kế tiếp n_{i+1}.",
    ref: "Chương 2 · Cấu trúc switch...case & Cơ chế break"
  },

  /* ===================== CHƯƠNG 3 (5 câu: th11–th15) ===================== */
  {
    id: "th11",
    ch: 3,
    kind: "theory",
    diff: "easy",
    pack: "theory60",
    prompt: "Vòng lặp for trong Slide Chương 3 dùng khi nào và thứ tự thực thi 3 biểu thức (1: khởi tạo, 2: điều kiện, 3: cập nhật) diễn ra như thế nào?",
    options: [
      "Dùng khi không biết số lần lặp; chạy 3 → 2 → thân vòng lặp → 1",
      "Dùng khi số lần lặp chưa xác định; chạy thân vòng lặp trước rồi mới kiểm tra 1 và 2",
      "Dùng khi số lần lặp xác định; chạy biểu thức 1 (một lần đầu) → kiểm tra biểu thức 2 (đúng thì chạy thân) → chạy biểu thức 3 (tăng/giảm biến chạy) → quay lại kiểm tra biểu thức 2",
      "Biểu thức 1 chạy lại ở mọi vòng lặp, còn biểu thức 3 chỉ chạy một lần duy nhất sau khi thoát vòng lặp"
    ],
    answer: 2,
    explain: "Slide Chương 3: Vòng lặp for dùng để lặp khối lệnh với số lần lặp xác định. Chu trình: (1) Khởi tạo biến chạy → (2) Kiểm tra điều kiện tiếp tục (nếu đúng thì thực thi thân vòng lặp) → (3) Cập nhật biến chạy → quay lại bước (2).",
    ref: "Chương 3 · Vòng lặp for"
  },
  {
    id: "th12",
    ch: 3,
    kind: "theory",
    diff: "easy",
    pack: "theory60",
    prompt: "Theo Slide Chương 3, vòng lặp for-each (`for (type var : collection)`) được áp dụng cho những cấu trúc dữ liệu nào và hoạt động ra sao?",
    options: [
      "Chỉ áp dụng cho kiểu nguyên thủy int và double; cho phép duyệt ngược từ cuối về đầu",
      "Áp dụng cho mọi câu lệnh if-else; luôn phải khai báo chỉ số i và bước nhảy i++",
      "Chỉ áp dụng cho mảng 1 chiều; không dùng được với ArrayList hay Collections",
      "Áp dụng cho các kiểu dữ liệu tập hợp như mảng, ArrayList và Collections; tự động duyệt tuần tự từ phần tử đầu tiên đến phần tử cuối cùng"
    ],
    answer: 3,
    explain: "Slide Chương 3: for-each (enhanced for loop) được thiết kế cho mảng, ArrayList và các collections, tự động duyệt tuần tự từ phần tử đầu đến phần tử cuối mà không cần biến chỉ số hay điều kiện dừng.",
    ref: "Chương 3 · Vòng lặp for-each"
  },
  {
    id: "th13",
    ch: 3,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Theo bảng so sánh các loại vòng lặp ở Slide 14 Chương 3, điểm khác biệt cốt lõi giữa `while / for` và `do...while` là gì, và slide khuyến nghị dùng vòng lặp nào cho bài toán kiểm tra mật khẩu?",
    options: [
      "while/for kiểm tra điều kiện TRƯỚC (sai từ đầu → chạy 0 lần); do...while thực thi thân TRƯỚC rồi mới kiểm tra (sai từ đầu → vẫn chạy ít nhất 1 lần); bài toán kiểm tra mật khẩu slide khuyến nghị dùng while",
      "while luôn chạy ít nhất 1 lần còn do...while có thể chạy 0 lần; kiểm tra mật khẩu dùng for-each",
      "for và do...while giống hệt nhau về số lần chạy tối thiểu; kiểm tra mật khẩu dùng switch",
      "do...while không cần dấu chấm phẩy ';' sau while(điều_kiện); while kiểm tra điều kiện sau khi chạy thân"
    ],
    answer: 0,
    explain: "Bảng so sánh Slide 14 Chương 3: while/for kiểm tra điều kiện trước khi chạy thân (nếu điều kiện sai ngay từ đầu thì không thực thi lần nào); do...while thực thi thân trước rồi kiểm tra điều kiện sau (luôn chạy ít nhất 1 lần, kết thúc bằng dấu ';'). Với bài toán kiểm tra mật khẩu người dùng, slide khuyến nghị dùng vòng lặp while.",
    ref: "Chương 3 · Slide 14: So sánh while/for và do...while"
  },
  {
    id: "th14",
    ch: 3,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "Phân biệt `break` và `continue` trong Slide Chương 3, và nêu đúng bẫy vòng lặp vô tận liên quan đến `continue`:",
    options: [
      "break bỏ qua 1 lần lặp còn continue dừng hẳn vòng lặp; vòng lặp for luôn bị vô tận khi dùng continue",
      "break dừng hẳn vòng lặp chứa nó ngay lập tức; continue bỏ qua các lệnh còn lại của chu trình hiện tại để sang chu trình mới (không dừng vòng lặp); trong while/do-while, nếu lệnh cập nhật biến đếm nằm SAU continue thì sẽ gây vòng lặp vô tận",
      "break và continue có tác dụng y hệt nhau trong vòng lặp while",
      "continue thoát khỏi toàn bộ phương thức main(), còn break chỉ thoát khỏi lệnh if gần nhất"
    ],
    answer: 1,
    explain: "Slide Chương 3 phân biệt rõ: break phá vỡ/dừng ngay vòng lặp chứa nó; continue bỏ qua phần còn lại trong thân để chuyển sang vòng lặp kế tiếp. Đặc biệt trong while và do-while, nếu câu lệnh tăng/giảm biến đếm đặt SAU continue thì biến đếm không bao giờ đổi → vòng lặp vô tận!",
    ref: "Chương 3 · Lệnh break, continue & Bẫy vòng lặp vô tận"
  },
  {
    id: "th15",
    ch: 3,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Trong các vòng lặp lồng nhau (Chương 3), sự khác nhau giữa `break;`, `break labelX;` và `continue labelX;` là gì?",
    options: [
      "break; thoát tất cả vòng lặp đang lồng nhau; break labelX; chỉ dùng trong switch",
      "continue labelX; dừng hẳn vòng lặp được dán nhãn labelX giống như return",
      "break; chỉ thoát vòng lặp gần nhất chứa nó; break labelX; thoát hẳn khỏi vòng lặp được dán nhãn labelX; continue labelX; bỏ qua phần còn lại và nhảy sang chu trình kế tiếp của vòng lặp dán nhãn labelX",
      "Java không hỗ trợ dán nhãn (label) cho vòng lặp"
    ],
    answer: 2,
    explain: "Slide Chương 3 liệt kê 4 lệnh nhảy: break, continue, break label, continue label. Trong vòng lặp lồng nhau, break; chỉ dừng vòng trong cùng, còn break labelX; phá vỡ luôn vòng ngoài mang nhãn labelX; continue labelX; bỏ qua phần còn lại và tiếp tục lượt lặp kế tiếp của vòng ngoài mang nhãn labelX.",
    ref: "Chương 3 · Labeled break & Labeled continue"
  },

  /* ===================== CHƯƠNG 4 (5 câu: th16–th20) ===================== */
  {
    id: "th16",
    ch: 4,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Theo Slide Chương 4, đặc điểm bản chất của Mảng (Array) trong Java và cơ chế sao chép mảng nào sau đây là ĐÚNG?",
    options: [
      "Mảng chứa các phần tử khác kiểu nhau, tự động co giãn kích thước; gán int[] b = a sẽ tự tạo bản sao độc lập",
      "Mảng đánh chỉ số từ 1 đến length; hai mảng {1,8,6} và {1,6,8} được coi là bằng nhau vì cùng phần tử",
      "Mảng chỉ lưu trữ được kiểu nguyên thủy, không thể lưu trữ đối tượng",
      "Mảng lưu tập phần tử cùng kiểu liền kề nhau, độ dài cố định (length), chỉ số từ 0, có tính thứ tự ({1,8,6} ≠ {1,6,8}); gán b = a chỉ sao chép tham chiếu (cùng trỏ 1 vùng nhớ), muốn copy độc lập phải dùng Arrays.copyOf(a, a.length)"
    ],
    answer: 3,
    explain: "Slide Chương 4: Mảng có độ dài cố định, các phần tử cùng kiểu, đánh chỉ số từ 0 và phân biệt thứ tự ({1,8,6} ≠ {1,6,8}). Gán int[] b = a khiến a và b cùng trỏ vào một mảng trong bộ nhớ (sửa a[1] làm b[1] đổi theo); phải dùng Arrays.copyOf(a, a.length) để tạo bản sao độc lập.",
    ref: "Chương 4 · Khái niệm mảng & Bẫy sao chép tham chiếu"
  },
  {
    id: "th17",
    ch: 4,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Trong 8 phương thức tĩnh của lớp `java.util.Arrays` ở Slide Chương 4, phát biểu nào mô tả CHÍNH XÁC chức năng và điều kiện sử dụng của chúng?",
    options: [
      "toString() chuyển mảng 1 chiều thành chuỗi; copyOf/copyOfRange sao chép mảng; sort() sắp xếp; binarySearch() tìm kiếm nhị phân (đòi hỏi mảng ĐÃ được sắp xếp); fill() điền cùng giá trị; equals() so sánh 2 mảng cùng độ dài và cùng phần tử",
      "binarySearch() hoạt động chính xác trên mọi mảng chưa sắp xếp; fill() dùng để xóa mảng về độ dài 0",
      "equals() của lớp Arrays chỉ so sánh địa chỉ tham chiếu giống toán tử ==",
      "sort() chỉ sắp xếp được mảng String, không sắp xếp được mảng số nguyên int[]"
    ],
    answer: 0,
    explain: "Bảng 8 phương thức tĩnh của java.util.Arrays (Chương 4): toString(a), copyOf(a, newLen), copyOfRange(a, start, end), sort(a), binarySearch(a, v), binarySearch(a, start, end, v) — bắt buộc mảng đã sắp xếp, fill(a, v), và equals(a, b) (true nếu cùng độ dài và từng cặp phần tử bằng nhau).",
    ref: "Chương 4 · 8 phương thức của lớp java.util.Arrays"
  },
  {
    id: "th18",
    ch: 4,
    kind: "theory",
    diff: "easy",
    pack: "theory60",
    prompt: "Về Mảng hai chiều (đa chiều) trong Slide Chương 4, cú pháp khai báo, bản chất và cách in toàn bộ phần tử nào là ĐÚNG?",
    options: [
      "Chỉ có duy nhất 1 cách khai báo là int a[][]; in toàn bộ bằng Arrays.toString(a)",
      "Thực chất là mảng 1 chiều mà mỗi phần tử là một mảng; có 3 cách khai báo (int[][] a, int [][]a, int a[][]), truy xuất qua M[dòng][cột], duyệt bằng 2 vòng for-each lồng nhau và in toàn bộ bằng Arrays.deepToString(a)",
      "Cấp phát new int[8][2] nghĩa là 8 cột và 2 dòng; không thể dùng for-each với mảng 2 chiều",
      "System.out.println(a) sẽ tự động in ra dạng ma trận đẹp của mảng 2 chiều"
    ],
    answer: 1,
    explain: "Slide Chương 4: Mảng đa chiều (≥ 2 chiều) thực chất là mảng của các mảng; mảng 2 chiều truy xuất qua M[chỉ số dòng][chỉ số cột], cấp phát new int[số hàng][số cột]. Ba cách khai báo đều hợp lệ (int[][] a; int [][]a; int a[][];). In toàn bộ mảng đa chiều dùng Arrays.deepToString(a) (còn Arrays.toString chỉ in địa chỉ từng hàng).",
    ref: "Chương 4 · Mảng hai chiều & Arrays.deepToString()"
  },
  {
    id: "th19",
    ch: 4,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "So sánh `ArrayList<T>` với mảng truyền thống và nắm 8 phương thức `ArrayList` trong Slide Chương 4 — phát biểu nào sau đây ĐÚNG?",
    options: [
      "ArrayList có kích thước cố định giống mảng; dùng thuộc tính .length để lấy số phần tử",
      "ArrayList cho phép khai báo trực tiếp kiểu nguyên thủy như ArrayList<int>; remove(index) chỉ gán phần tử thành null mà không dời vị trí",
      "ArrayList là mảng động thuộc Collections, khắc phục nhược điểm kích thước cố định của mảng; kiểu T KHÔNG được là kiểu nguyên thủy; dùng size() lấy số phần tử, add/set/get để thêm-gán-lấy, và remove(index) xóa phần tử rồi dời các phần tử sau xuống 1 vị trí",
      "ArrayList chỉ có hàm dựng mặc định không tham số, không thể truyền sức chứa ban đầu ArrayList(int d)"
    ],
    answer: 2,
    explain: "Slide Chương 4: Mảng có nhược điểm kích thước cố định; ArrayList (thuộc Collections cùng Vector) là mảng động linh hoạt nhưng kiểu phần tử T không được là kiểu nguyên thủy. 8 hàm dựng/phương thức: ArrayList(), ArrayList(int d), add(T), add(index, T), size(), set(index, T), get(index), và remove(index) (xóa và dời các phần tử còn lại xuống 1 vị trí).",
    ref: "Chương 4 · ArrayList<T> & 8 phương thức cơ bản"
  },
  {
    id: "th20",
    ch: 4,
    kind: "theory",
    diff: "easy",
    pack: "theory60",
    prompt: "Về Lớp Wrapper, Autoboxing và Unboxing trong Slide Chương 4, cặp nào viết đúng tên Wrapper class và định nghĩa chính xác 2 cơ chế chuyển đổi tự động?",
    options: [
      "int → Int, char → Char; Autoboxing chuyển Wrapper sang primitive, Unboxing chuyển primitive sang Wrapper",
      "Tất cả 8 kiểu nguyên thủy đều viết hoa chữ đầu để thành Wrapper (Int, Char, Boolean...)",
      "Wrapper class chỉ dùng được cho số nguyên, không có Wrapper cho boolean và char",
      "8 cặp Wrapper (đặc biệt int → Integer, char → Character; 6 kiểu còn lại viết hoa chữ đầu); Autoboxing tự động chuyển nguyên thủy → Wrapper (tường minh: Integer.valueOf(a)), Unboxing tự động chuyển Wrapper → nguyên thủy (tường minh: a.intValue())"
    ],
    answer: 3,
    explain: "Bảng 8 cặp Primitive ↔ Wrapper (Chương 4): boolean–Boolean, char–Character, byte–Byte, short–Short, int–Integer, long–Long, float–Float, double–Double (nhớ kỹ 2 trường hợp viết đủ tên là Integer và Character). Autoboxing = nguyên thủy → Wrapper; Unboxing = Wrapper → nguyên thủy.",
    ref: "Chương 4 · 8 Lớp Wrapper, Autoboxing & Unboxing"
  },

  /* ===================== CHƯƠNG 5 (5 câu: th21–th25) ===================== */
  {
    id: "th21",
    ch: 5,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Theo Slide Chương 5, bản chất của lớp `java.lang.String` và 3 interface mà `String` thực thi (`implements`) là gì?",
    options: [
      "String là một đối tượng lưu xâu ký tự (KHÔNG phải mảng ký tự), có tính bất biến (immutable), và thực thi 3 interface: Serializable, Comparable, CharSequence",
      "String là một mảng char[] có thể thay đổi trực tiếp từng ký tự, chỉ thực thi duy nhất Cloneable",
      "String thuộc gói java.util, là kiểu nguyên thủy giống int và boolean",
      "String có tính khả biến (mutable) và kế thừa trực tiếp từ lớp StringBuilder"
    ],
    answer: 0,
    explain: "Slide Chương 5 khẳng định rõ: String thuộc java.lang.String, là một đối tượng (không phải mảng các ký tự), có tính bất biến (immutable — không thể sửa nội dung chuỗi đã tạo) và thực thi 3 interface: Serializable, Comparable, CharSequence.",
    ref: "Chương 5 · Đặc điểm lớp String & Cây thực thi"
  },
  {
    id: "th22",
    ch: 5,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "So sánh 2 cách khởi tạo chuỗi trong Slide Chương 5: dùng hằng chuỗi (`String s1 = \"Welcome\"; String s2 = \"Welcome\";`) và dùng toán tử `new` (`String s = new String(\"Welcome\");`):",
    options: [
      "Cả 2 cách đều tạo đối tượng trong Stack và không liên quan đến Heap",
      "Hằng chuỗi lưu trong String constant pool (nằm trong Heap) nên s1 và s2 cùng trỏ 1 đối tượng không tạo mới; còn new String(\"Welcome\") tạo đối tượng mới ngoài pool (slide ghi tạo 2 đối tượng String và 1 biến tham chiếu s)",
      "Dùng hằng chuỗi luôn tốn bộ nhớ gấp đôi so với dùng toán tử new",
      "Không thể khởi tạo đối tượng String từ một mảng ký tự char[]"
    ],
    answer: 1,
    explain: "Slide Chương 5: Hằng chuỗi (string literal) được lưu trong vùng String constant pool nằm trong Heap — khi khai báo s1 và s2 cùng giá trị \"Welcome\", JVM tái sử dụng hằng trong pool (không tạo mới). Khi dùng new String(\"Welcome\") (khi \"Welcome\" chưa có trong pool), hệ thống tạo 2 đối tượng String (1 trong pool, 1 trong heap) và 1 biến tham chiếu s. Ngoài ra có thể tạo String từ mảng char[] bằng new String(ch).",
    ref: "Chương 5 · String Constant Pool vs toán tử new"
  },
  {
    id: "th23",
    ch: 5,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Về so sánh, nối chuỗi và cắt chuỗi con của `String` trong Slide Chương 5, phát biểu nào sau đây là ĐÚNG?",
    options: [
      "Toán tử == so sánh nội dung ký tự của 2 chuỗi; equals() so sánh địa chỉ bộ nhớ",
      "compareTo() trả về kiểu boolean (true/false); substring(startIndex, endIndex) lấy từ startIndex đến đúng endIndex (bao gồm endIndex)",
      "equals()/equalsIgnoreCase() so sánh giá trị chuỗi, toán tử == so sánh tham chiếu, compareTo() trả về 0/dương/âm; với phép '+', sau một hằng chuỗi thì các toán hạng sau đều trở thành phép nối chuỗi (50+30+\"Sachin\"+40+40 → \"80Sachin4040\"); substring(start, end) lấy đến endIndex - 1",
      "Phép nối '+' không thể kết hợp chuỗi với các giá trị kiểu nguyên thủy"
    ],
    answer: 2,
    explain: "Slide Chương 5: == so sánh tham chiếu (địa chỉ), equals/equalsIgnoreCase so sánh giá trị, compareTo trả về số nguyên (0 nếu bằng, >0 nếu lớn hơn, <0 nếu nhỏ hơn). Toán tử '+' tính từ trái sang phải (50+30=80, gặp \"Sachin\" thành nối chuỗi → \"80Sachin4040\"). substring(startIndex, endIndex) lấy từ startIndex đến endIndex - 1.",
    ref: "Chương 5 · So sánh, Nối chuỗi & substring()"
  },
  {
    id: "th24",
    ch: 5,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "So sánh `StringBuilder`, `StringBuffer` và `String` theo Slide Chương 5 — phát biểu nào sau đây là CHÍNH XÁC?",
    options: [
      "StringBuilder có tính đồng bộ (synchronized), lưu trong String constant pool và ghi đè sẵn phương thức equals()",
      "StringBuilder() tạo bộ đệm trống với khả năng chứa mặc định là 32 ký tự và không có phương thức reverse()",
      "String, StringBuffer và StringBuilder không chia sẻ chung interface nào",
      "Cả 3 lớp đều thực thi CharSequence; StringBuilder tạo chuỗi có thể chỉnh sửa (mutable), giống StringBuffer nhưng KHÔNG đồng bộ, KHÔNG có equals() so sánh nội dung, KHÔNG dùng String constant pool, hàm dựng rỗng có sức chứa mặc định là 16, và hỗ trợ append(), insert(), delete(), reverse()"
    ],
    answer: 3,
    explain: "Slide Chương 5: Cả String, StringBuffer, StringBuilder đều implements CharSequence. StringBuilder khắc phục tính bất biến của String; nó giống StringBuffer nhưng không đồng bộ (nhanh hơn ở đơn luồng), không có phương thức equals() riêng, không dùng String constant pool. 3 constructor: StringBuilder() (mặc định chứa 16), StringBuilder(String), StringBuilder(int length); 4 phương thức: append, insert, delete, reverse.",
    ref: "Chương 5 · StringBuilder vs StringBuffer vs String"
  },
  {
    id: "th25",
    ch: 5,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Theo Slide Chương 5 về Biểu thức chính quy (Java Regex), gói nào chứa API Regex và gồm những interface/class nào được liệt kê trên slide?",
    options: [
      "Gói java.util.regex gồm 1 interface (MatchResult / slide ghi MatcherResult) và 3 class: Pattern, Matcher, PatternSyntaxException",
      "Gói java.lang.regex gồm 2 interface (Regex, Pattern) và 1 class (StringMatcher)",
      "Gói java.io.regex gồm 4 class: Scanner, Formatter, Pattern, StringTokenizer",
      "Java không có gói chuẩn cho Regex mà phải tải thư viện ngoài"
    ],
    answer: 0,
    explain: "Slide Chương 5: Biểu thức chính quy là chuỗi mẫu quy định dạng thức của chuỗi (ứng dụng kiểm tra SĐT, Email, Ngày sinh). Gói java.util.regex được liệt kê gồm 1 interface (MatchResult — slide viết MatcherResult) và 3 class: Matcher, Pattern, PatternSyntaxException.",
    ref: "Chương 5 · Java Regex (java.util.regex)"
  },

  /* ===================== CHƯƠNG 6 (6 câu: th26–th31) ===================== */
  {
    id: "th26",
    ch: 6,
    kind: "theory",
    diff: "easy",
    pack: "theory60",
    prompt: "Theo Slide Chương 6, Đối tượng (Object) có thể mang những tính chất tồn tại nào và gồm 3 đặc trưng cốt lõi nào?",
    options: [
      "Chỉ tồn tại dạng vật lý hữu hình; gồm 3 đặc trưng: Tên lớp, Gói và Phương thức main",
      "Mang tính vật lý (bút chì, sách...) hoặc logic (ngân hàng BANK); gồm 3 đặc trưng: Trạng thái (State), Hành vi (Behavior) và Xác định/Định danh (Identity)",
      "Chỉ mang tính logic trừu tượng; gồm 3 đặc trưng: Kế thừa, Đa hình và Đóng gói",
      "Mang tính tĩnh (static); gồm 3 đặc trưng: Biến cục bộ, Khối lệnh và Chú thích"
    ],
    answer: 1,
    explain: "Slide Chương 6: Đối tượng (Object) là thực thể có trạng thái và hành vi, mang tính vật lý (bút chì, quả táo, quyển sách) hoặc logic (ngân hàng BANK). Mọi đối tượng có 3 tính chất: State (trạng thái), Behavior (hành vi) và Identity (xác định/định danh).",
    ref: "Chương 6 · Khái niệm & 3 tính chất của Đối tượng"
  },
  {
    id: "th27",
    ch: 6,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Theo Slide Chương 6, Lớp (Class) đóng vai trò là gì và có thể chứa đầy đủ 5 thành phần nào bên trong?",
    options: [
      "Lớp là một vùng nhớ trên Stack; chỉ chứa 2 thành phần là biến và hàm main()",
      "Lớp là một bản sao cụ thể của đối tượng; chứa 3 thành phần: import, package và comment",
      "Lớp là khuôn mẫu (blueprint) đại diện cho nhóm đối tượng có chung tính chất; bên trong có 5 thành phần: Thuộc tính (fields), Phương thức (methods), Hàm dựng (constructors), Khối lệnh (blocks) và Lớp lồng nhau/Interface (nested classes/interfaces)",
      "Lớp là một tập hợp các file .jar; không được chứa block hay lớp lồng nhau"
    ],
    answer: 2,
    explain: "Slide Chương 6 định nghĩa Class là khuôn mẫu tạo ra các đối tượng cụ thể, chứa 5 thành phần: (1) Fields / instance variables, (2) Methods, (3) Constructors, (4) Blocks, và (5) Nested classes / interfaces.",
    ref: "Chương 6 · Khái niệm Lớp & 5 thành phần của Lớp"
  },
  {
    id: "th28",
    ch: 6,
    kind: "theory",
    diff: "easy",
    pack: "theory60",
    prompt: "Slide Chương 6 liệt kê 3 cách để khởi tạo / lưu trữ dữ liệu cho một đối tượng trong Java là gì?",
    options: [
      "Thông qua gói package, thông qua lệnh import, và thông qua từ khóa return",
      "Thông qua mảng 1 chiều, thông qua mảng 2 chiều, và thông qua ArrayList",
      "Thông qua câu lệnh if, thông qua vòng lặp for, và thông qua switch-case",
      "Thông qua biến tham chiếu (fields / instance variables), thông qua phương thức (methods), và thông qua hàm dựng (constructor)"
    ],
    answer: 3,
    explain: "Slide Chương 6 liệt kê rõ 3 cách khởi tạo giá trị cho đối tượng: (1) Gán trực tiếp qua biến tham chiếu (obj.field = ...), (2) Thông qua phương thức (obj.setInfo(...)), và (3) Thông qua hàm dựng (new Student(...)).",
    ref: "Chương 6 · 3 cách khởi tạo dữ liệu cho đối tượng"
  },
  {
    id: "th29",
    ch: 6,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "Theo Slide Chương 6, Hàm dựng (Constructor) bắt buộc phải tuân theo 3 quy tắc nào?",
    options: [
      "Tên phải trùng tên lớp; KHÔNG có kiểu giá trị trả về (kể cả void); và KHÔNG được khai báo với các từ khóa abstract, static, final, synchronized",
      "Tên phải khác tên lớp; bắt buộc khai báo kiểu trả về void; luôn phải có từ khóa static",
      "Tên trùng tên lớp; kiểu trả về phải là chính tên lớp đó; bắt buộc khai báo final",
      "Tên trùng tên package; chỉ có thể để phạm vi public và luôn dùng abstract"
    ],
    answer: 0,
    explain: "Slide Chương 6 nêu đúng 3 quy tắc bắt buộc của Constructor: (1) Tên trùng tên lớp, (2) Không có kiểu trả về (nếu viết void sẽ trở thành phương thức thường!), (3) Không được khai báo với 4 từ khóa: abstract, static, final, synchronized.",
    ref: "Chương 6 · 3 quy tắc bắt buộc của Hàm dựng"
  },
  {
    id: "th30",
    ch: 6,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "Về Hàm dựng mặc định và Hàm dựng có tham số ở Slide Chương 6, quy tắc nào sau đây dễ gây bẫy biên dịch nhất khi đi thi?",
    options: [
      "Mỗi lớp chỉ được phép có tối đa 1 hàm dựng duy nhất, không được nạp chồng hàm dựng",
      "Nếu lớp không viết hàm dựng nào thì Java tự tạo hàm dựng mặc định không tham số; nhưng một khi đã tự định nghĩa hàm dựng có tham số thì Java KHÔNG tự tạo hàm dựng mặc định nữa — muốn dùng `new ClassName()` phải tự định nghĩa thêm hàm dựng không tham số",
      "Java luôn tự động sinh hàm dựng không tham số ngay cả khi bạn đã viết nhiều hàm dựng có tham số",
      "Hàm dựng có tham số không thể khởi tạo các giá trị khác nhau cho các đối tượng khác nhau"
    ],
    answer: 1,
    explain: "Slide Chương 6 nhấn mạnh 3 lưu ý vàng: (1) Không có constructor nào → trình biên dịch tự cấp default constructor; (2) Có thể overloading nhiều constructor trong cùng lớp; (3) Đã định nghĩa constructor có tham số → bắt buộc phải tự viết thêm constructor không tham số nếu muốn gọi new TenLop().",
    ref: "Chương 6 · Phân loại & 3 lưu ý của Hàm dựng"
  },
  {
    id: "th31",
    ch: 6,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Theo Slide Chương 6, Biến tĩnh (`static variable`) có 2 đặc điểm cốt lõi nào?",
    options: [
      "Được cấp phát bản sao riêng cho từng đối tượng mỗi lần gọi new; bắt buộc truy cập qua biến đối tượng",
      "Chỉ tồn tại bên trong thân phương thức; tự động bị xóa ngay khi kết thúc câu lệnh",
      "Chỉ được khởi tạo MỘT LẦN duy nhất trong bộ nhớ khi lớp được nạp (khởi chạy lớp), và có thể được gọi trực tiếp qua tên lớp mà KHÔNG cần tạo bất kỳ đối tượng nào",
      "Không thể thay đổi giá trị sau lần gán đầu tiên giống như hằng số final"
    ],
    answer: 2,
    explain: "Slide Chương 6 nêu 2 đặc điểm của static variable: (1) Chỉ khởi tạo một lần duy nhất trong bộ nhớ khi chương trình khởi chạy lớp (dùng chung cho mọi đối tượng của lớp), và (2) Được gọi mà không cần thông qua bất kỳ đối tượng nào (ClassName.staticVar).",
    ref: "Chương 6 · 2 đặc điểm của Biến tĩnh (static)"
  },

  /* ===================== CHƯƠNG 7 (5 câu: th32–th36) ===================== */
  {
    id: "th32",
    ch: 7,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "Theo Slide 4 Chương 7, phân biệt chính xác `Method Header` và `Method Signature` của khai báo `public int sum(int a, int b)`, cùng quy tắc đặt tên phương thức:",
    options: [
      "Method Signature gồm cả Access Specifier, Return Type, Method Name và Parameter List; Method Header chỉ gồm thân hàm {}",
      "Method Header chỉ gồm tên phương thức; Method Signature chỉ gồm kiểu trả về và phạm vi truy cập",
      "Method Header và Method Signature là hai tên gọi hoàn toàn giống nhau; tên phương thức phải đặt bằng danh từ viết hoa chữ đầu",
      "Method Header gồm đầy đủ Access Specifier + Return Type + Method Name + Parameter List; Method Signature CHỈ gồm Method Name + Parameter List (`sum(int a, int b)`); tên phương thức đặt bằng động từ viết thường chữ đầu"
    ],
    answer: 3,
    explain: "Chi tiết rất dễ bẫy ở Slide 4 Chương 7: Method Header = Access Specifier (`public`) + Return Type (`int`) + Method Name (`sum`) + Parameter List (`(int a, int b)`). Còn Method Signature CHỈ gồm Method Name + Parameter List (`sum(int a, int b)`). Quy tắc đặt tên: động từ, viết thường chữ đầu; 4 mức truy cập liệt kê là public, private, protected, default.",
    ref: "Chương 7 · Slide 4: Method Header vs Method Signature"
  },
  {
    id: "th33",
    ch: 7,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Theo Slide 5–6 Chương 7 về Phương thức tĩnh (`static method`) và phương thức Built-in / User-defined, phát biểu nào là ĐÚNG?",
    options: [
      "Phương thức static thực thi không cần đối tượng, KHÔNG được truy cập biến non-static (instance) của lớp và KHÔNG tác động đến đối tượng; phương thức Built-in dùng bằng cách import lớp hoặc ghi tên đầy đủ package.Class",
      "Phương thức static truy cập tự do vào mọi biến instance non-static mà không cần tạo đối tượng",
      "Phương thức Built-in bắt buộc phải được lập trình viên tự viết lại thân hàm trước khi gọi",
      "Phương thức main() không phải là phương thức static và ít quan trọng nhất trong Java"
    ],
    answer: 0,
    explain: "Slide 5–6 Chương 7: Phương thức quan trọng nhất là main(). Built-in methods nằm sẵn trong thư viện Java (dùng bằng import hoặc viết đầy đủ như java.time.LocalDate.now()). Phương thức static được gọi không cần đối tượng, KHÔNG truy cập được biến không phải static và KHÔNG tác động đến đối tượng.",
    ref: "Chương 7 · Slide 5–6: Built-in & Static Method"
  },
  {
    id: "th34",
    ch: 7,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "Theo Slide 6–8 Chương 7 về tham số ẩn/tường minh, Accessor, Mutator và Factory Method, nhận định nào là CHÍNH XÁC?",
    options: [
      "Phương thức instance `raiseSalary(double byPercent)` chỉ có 1 tham số duy nhất; Accessor dùng để sửa thuộc tính (set...), Mutator dùng để đọc (get...)",
      "`raiseSalary(double byPercent)` thực tế có 2 tham số (1 tường minh `byPercent` + 1 tham số ẩn là đối tượng `Employee`); Accessor (`get...`) đọc thuộc tính, Mutator (`set...`) thay đổi thuộc tính (đều `public`); Factory Method là dạng accessor trả về đối tượng của lớp với tên/kiểu linh hoạt (VD: `NumberFormat.getCurrencyInstance()`)",
      "Factory Method là hàm dựng private không bao giờ trả về đối tượng; Accessor và Mutator phải để private",
      "Tham số ẩn chỉ tồn tại trong phương thức static, không có trong phương thức instance"
    ],
    answer: 1,
    explain: "Slide 6–8 Chương 7: Phương thức instance `a.raiseSalary(5)` có 2 tham số: tham số tường minh `byPercent` và tham số ẩn là đối tượng `a` của lớp `Employee`. Accessor (`get...()`, public) đọc giá trị; Mutator (`set...()`, public) sửa giá trị; Factory method là một dạng accessor trả về đối tượng của lớp (cho phép dùng tên khác nhau, trả về kiểu con khác nhau như `NumberFormat.getCurrencyInstance()` / `getPercentInstance()`).",
    ref: "Chương 7 · Slide 6–8: Tham số ẩn, Accessor, Mutator & Factory"
  },
  {
    id: "th35",
    ch: 7,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Theo bảng so sánh 4 tiêu chí giữa Phương thức (Method) và Hàm dựng (Constructor) ở Slide 9 Chương 7, dòng nào mô tả ĐÚNG cả 4 tiêu chí?",
    options: [
      "Phương thức khởi tạo thuộc tính, không có kiểu trả về, được tạo mặc định, trùng tên lớp",
      "Hàm dựng thực hiện hành vi, có kiểu trả về, không được tạo mặc định, tên phải khác tên lớp",
      "Phương thức: thực hiện hành vi, có kiểu trả về hoặc không (void), KHÔNG tạo mặc định, tên khác tên lớp — Hàm dựng: khởi tạo giá trị ban đầu thuộc tính, KHÔNG có kiểu trả về, ĐƯỢC tạo mặc định nếu chưa định nghĩa, tên PHẢI trùng tên lớp",
      "Cả phương thức và hàm dựng đều được Java tự động tạo mặc định nếu lớp trống"
    ],
    answer: 2,
    explain: "Bảng so sánh 4 điểm ở Slide 9 Chương 7: (1) Mục đích: hành vi vs khởi tạo thuộc tính; (2) Kiểu trả về: có hoặc không vs không có; (3) Tạo mặc định: không hỗ trợ vs tự tạo khi chưa định nghĩa hàm dựng nào; (4) Tên: phải khác tên lớp vs phải trùng tên lớp.",
    ref: "Chương 7 · Slide 9: Bảng so sánh Phương thức vs Hàm dựng"
  },
  {
    id: "th36",
    ch: 7,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "Về Package và 3 cách truy cập package bên ngoài ở Slide 5, 10, 11 Chương 7, phát biểu nào là CHÍNH XÁC?",
    options: [
      "`import package.*;` tự động import toàn bộ các subpackage con nằm bên trong nó",
      "Khi import cả `java.util.*` và `java.sql.*`, khai báo `Date today;` sẽ tự động ưu tiên `java.util.Date` mà không cần xử lý gì",
      "Package chỉ có loại do Java dựng sẵn, lập trình viên không thể tự tạo package riêng",
      "Package nhóm các lớp để tránh xung đột tên (có sẵn: lang, awt, javax, swing, net, io, util, sql và tự thiết kế); `import package.*` truy cập các lớp/interface trong package NHƯNG KHÔNG gồm subpackage; khi xung đột tên `Date` giữa `java.util.*` và `java.sql.*`, cần chỉ định rõ `import java.util.Date;` hoặc viết tên đầy đủ"
    ],
    answer: 3,
    explain: "Slide 5, 10, 11 Chương 7: 3 cách truy cập package ngoài là (1) `import package.*;` (không bao gồm subpackage!), (2) `import package.classname;`, (3) dùng tên đầy đủ không cần import. Khi import cả `java.util.*` và `java.sql.*`, dùng `Date` sẽ lỗi xung đột → phải chỉ định rõ `import java.util.Date;` (hoặc dùng tên đầy đủ).",
    ref: "Chương 7 · Slide 5, 10–11: Package & Quy tắc import"
  },

  /* ===================== CHƯƠNG 8 (7 câu: th37–th43) ===================== */
  {
    id: "th37",
    ch: 8,
    kind: "theory",
    diff: "easy",
    pack: "theory60",
    prompt: "Theo Slide 4–5 Chương 8, Tính kế thừa (Inheritance) thể hiện mối quan hệ nào, mục đích là gì, và 3 kiểu kế thừa lớp được minh họa trong Java là gì?",
    options: [
      "Quan hệ IS-A (`class Sub extends Super`), mục đích tái sử dụng code và ghi đè phương thức (Method Overriding); 3 kiểu kế thừa lớp: Đơn (Single), Đa cấp (Multilevel) và Phân cấp (Hierarchical)",
      "Quan hệ HAS-A (`class Sub implements Super`); Java hỗ trợ đa kế thừa trực tiếp giữa nhiều lớp cha bằng `extends A, B`",
      "Quan hệ IS-A; Java chỉ hỗ trợ duy nhất kế thừa đơn, không hỗ trợ kế thừa đa cấp hay phân cấp",
      "Mục đích duy nhất của kế thừa là che giấu dữ liệu private, không cho phép ghi đè phương thức"
    ],
    answer: 0,
    explain: "Slide 4–5 Chương 8: Kế thừa dùng từ khóa `extends`, thể hiện quan hệ IS-A (Manager IS-A Employee), nhằm tái sử dụng code và Method Overriding. Slide minh họa 3 kiểu kế thừa lớp: Single (A←B), Multilevel (A←B←C), và Hierarchical (A←B, A←C). Lớp Java không hỗ trợ đa kế thừa (Multiple inheritance).",
    ref: "Chương 8 · Slide 4–5: Kế thừa & 3 kiểu kế thừa"
  },
  {
    id: "th38",
    ch: 8,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "Về từ khóa `super` ở Slide 6 Chương 8 (ví dụ `Manager extends Employee`), tại sao ở `Manager.getSalary()` viết `return salary + bonus;` hoặc `return getSalary() + bonus;` đều bị lỗi?",
    options: [
      "Vì lớp con không bao giờ được gọi phương thức của lớp cha; phải viết lại toàn bộ code từ đầu",
      "Vì `salary` khai báo `private` ở `Employee` nên lớp con không truy cập trực tiếp được, còn gọi `getSalary()` thiếu `super.` sẽ tự gọi đệ quy chính nó; phải dùng `super.getSalary() + bonus` (và gọi hàm dựng cha bằng `super(name, salary)`)",
      "Vì từ khóa `super` chỉ dùng để trỏ đến đối tượng của lớp con, không gọi được phương thức cha",
      "Vì `super` chỉ dùng được trong Interface chứ không dùng được trong Class"
    ],
    answer: 1,
    explain: "Slide 6 Chương 8: `super` là biến trỏ đến đối tượng lớp cha, dùng để gọi biến/phương thức lớp cha (`super.getSalary()`) và gọi hàm dựng lớp cha (`super(name, salary)`). Trong `Manager`, `salary` là `private` nên không gọi thẳng được, còn viết `getSalary()` không có `super.` sẽ gọi lại chính `Manager.getSalary()` (chưa gọi cha).",
    ref: "Chương 8 · Slide 6: Từ khóa super"
  },
  {
    id: "th39",
    ch: 8,
    kind: "theory",
    diff: "easy",
    pack: "theory60",
    prompt: "Theo Slide 7 Chương 8, Tính đa hình (Polymorphism) được định nghĩa thế nào và có 3 cách sử dụng nào trong Java?",
    options: [
      "Ẩn chi tiết bên trong; gồm 3 cách: private, protected, public",
      "Nhóm các lớp vào thư mục; gồm 3 cách: Single, Multilevel, Hierarchical",
      "Cùng một nhiệm vụ nhưng thực hiện theo các cách khác nhau tùy tình huống; gồm 3 cách: (1) Biến đối tượng (object variable), (2) Runtime polymorphism (Method Overriding), và (3) Compile-time polymorphism (Method Overloading)",
      "Tạo nhiều bản sao dữ liệu giống nhau; chỉ thực hiện được duy nhất bằng Interface"
    ],
    answer: 2,
    explain: "Slide 7 Chương 8 định nghĩa Polymorphism là cùng một nhiệm vụ được thực hiện theo những cách khác nhau tùy tình huống cụ thể, thể hiện qua 3 cách: (1) Biến đối tượng, (2) Runtime polymorphism — Ghi đè phương thức (Method Overriding), (3) Compile-time polymorphism — Nạp chồng phương thức (Method Overloading).",
    ref: "Chương 8 · Slide 7: Định nghĩa & 3 cách dùng Đa hình"
  },
  {
    id: "th40",
    ch: 8,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "Theo quy tắc Biến đối tượng (Slide 8–9 Chương 8): cho `Manager extends Employee`, `Manager m = new Manager(...)`, và mảng `Employee[] staff` có `staff[0] = m;`. Phát biểu nào sau đây là ĐÚNG?",
    options: [
      "Gán `staff[0] = m;` bị lỗi biên dịch vì biến kiểu cha không thể chứa đối tượng lớp con",
      "Có thể gán ngược `Manager m2 = new Employee(...);` một cách tự động mà không lỗi",
      "Gọi `staff[0].setBonus(50)` hoàn toàn hợp lệ vì đối tượng thật bên trong là Manager; còn `staff[0].getSalary()` luôn chạy phiên bản của Employee",
      "Biến kiểu cha `T` có thể trỏ tới đối tượng bất kỳ lớp con nào của `T` (ngược lại thì KHÔNG); gọi `staff[0].setBonus()` bị lỗi biên dịch vì kiểu tham chiếu `Employee` không có phương thức này, còn `staff[0].getSalary()` tự động gọi phiên bản ghi đè của `Manager` lúc chạy"
    ],
    answer: 3,
    explain: "Slide 8–9 Chương 8 (chỗ thầy dặn 'Nắm chắc nhé'): Biến kiểu T chứa được đối tượng của lớp con (upcasting), chiều ngược lại bị lỗi. Tại thời điểm biên dịch, trình biên dịch chỉ kiểm tra các phương thức có ở kiểu tham chiếu (`Employee`) nên `staff[0].setBonus()` báo lỗi dù đối tượng là `Manager`. Nhưng khi chạy, `e.getSalary()` áp dụng đa hình động → gọi đúng `Manager.getSalary()` (650.0).",
    ref: "Chương 8 · Slide 8–9: Biến đối tượng & Đa hình động"
  },
  {
    id: "th41",
    ch: 8,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Theo bảng so sánh chuẩn ở Slide 12 Chương 8 giữa Ghi đè (Method Overriding) và Nạp chồng (Method Overloading), phát biểu nào là CHÍNH XÁC?",
    options: [
      "Cả hai đều cùng tên phương thức; Overriding thực hiện ở các lớp có quan hệ cha-con, tham số PHẢI giống nhau, là Runtime polymorphism; Overloading thực hiện trong CÙNG một lớp, tham số PHẢI khác nhau (số lượng hoặc kiểu), là Compile-time polymorphism",
      "Overriding thực hiện trong cùng một lớp và là Compile-time polymorphism; Overloading thực hiện giữa cha và con và là Runtime polymorphism",
      "Overriding yêu cầu khác danh sách tham số; Overloading yêu cầu giống hệt danh sách tham số và chỉ khác kiểu trả về",
      "Overriding và Overloading đều yêu cầu tên phương thức phải khác nhau"
    ],
    answer: 0,
    explain: "Bảng 4 tiêu chí Slide 12 Chương 8 (ra thi rất nhiều!): (0) Cả hai cùng tên; (1) Vị trí: cha-con (kế thừa) vs cùng một lớp; (2) Tham số: giống hệt nhau vs khác nhau (về số lượng hoặc kiểu dữ liệu); (3) Thời điểm đa hình: Runtime polymorphism vs Compile-time polymorphism.",
    ref: "Chương 8 · Slide 12: Bảng so sánh Overriding vs Overloading"
  },
  {
    id: "th42",
    ch: 8,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Theo Slide 13–14 Chương 8 về Tính trừu tượng (Abstraction) và Lớp trừu tượng (`abstract class`), khẳng định nào là ĐÚNG?",
    options: [
      "Trừu tượng tập trung vào 'cách đối tượng làm' từng chi tiết bên trong; có thể khởi tạo trực tiếp lớp abstract bằng toán tử new",
      "Trừu tượng ẩn chi tiết bên trong, chỉ đưa ra chức năng bên ngoài ('điều đối tượng làm' thay vì 'cách làm'); lớp abstract KHÔNG thể khởi tạo trực tiếp, phương thức abstract không có thân hàm và phải được lớp con cài đặt, và bất kỳ lớp nào chứa phương thức abstract bắt buộc phải là lớp abstract",
      "Một lớp thông thường (không khai báo abstract) vẫn được phép chứa phương thức abstract không có thân",
      "Lớp abstract không được phép có thuộc tính hay phương thức thông thường có thân hàm"
    ],
    answer: 1,
    explain: "Slide 13–14 Chương 8: Tính trừu tượng ẩn chi tiết thực thi, chỉ thể hiện điều đối tượng làm (VD: điều khiển tivi). Lớp abstract không thể khởi tạo bằng `new`; phương thức abstract không có thân hàm và bắt buộc lớp con kế thừa phải định nghĩa lại; quy tắc bắt buộc: lớp chứa phương thức abstract thì bản thân lớp đó phải là abstract.",
    ref: "Chương 8 · Slide 13–14: Tính trừu tượng & Abstract Class"
  },
  {
    id: "th43",
    ch: 8,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "Tổng hợp quy tắc của **Interface** (Slide 15–17) và **Đóng gói / Encapsulation** (Slide 18) ở Chương 8 — phát biểu nào sau đây là ĐÚNG?",
    options: [
      "Biến trong Interface mặc định là private; class `extends` Interface còn Interface `implements` Interface; lớp chỉ có setter vẫn gọi được getter",
      "Có thể tạo đối tượng trực tiếp từ Interface bằng `new InterfaceName()`; thuộc tính trong Encapsulation luôn để `public`",
      "Trong Interface: mọi phương thức mặc định `public`, mọi biến mặc định `public static final`, không thể khởi tạo; `class extends class`, `class implements Interface` (hỗ trợ nhiều Interface), `Interface extends Interface` (hỗ trợ nhiều Interface). Trong Đóng gói: thuộc tính để `private`, getter/setter để `public` (lớp chỉ có getter gọi setter sẽ lỗi biên dịch và ngược lại)",
      "Interface không hỗ trợ đa kế thừa trong Java giống như Class"
    ],
    answer: 2,
    explain: "Slide 15–18 Chương 8: Interface mặc định phương thức là `public` và biến là `public static final`, không thể khởi tạo trực tiếp. Quy tắc từ khóa: `class extends class`, `class implements Interface(s)`, `Interface extends Interface(s)` (Interface hỗ trợ đa kế thừa). Đóng gói: che giấu thuộc tính bằng `private`, mở truy cập qua `public` getter/setter; lớp read-only (chỉ có getter) gọi setter gây compile-time error và lớp write-only (chỉ có setter) gọi getter gây compile-time error.",
    ref: "Chương 8 · Slide 15–18: Interface & Tính đóng gói"
  },

  /* ===================== CHƯƠNG 9 (6 câu: th44–th49) ===================== */
  {
    id: "th44",
    ch: 9,
    kind: "theory",
    diff: "easy",
    pack: "theory60",
    prompt: "Theo cây phân cấp ngoại lệ ở Slide Chương 9, lớp gốc cao nhất của mọi lỗi/ngoại lệ trong Java là gì và nó chia trực tiếp thành 2 nhánh nào?",
    options: [
      "Lớp gốc là `Exception`, chia thành `Checked` và `Unchecked`",
      "Lớp gốc là `Error`, chia thành `RuntimeException` và `IOException`",
      "Lớp gốc là `Object`, chia trực tiếp thành `Try` và `Catch`",
      "Lớp gốc là `Throwable`, chia trực tiếp thành 2 nhánh là `Error` (lỗi nghiêm trọng không thể tự khắc phục như `OutOfMemoryError`) và `Exception` (gồm Checked và Unchecked)"
    ],
    answer: 3,
    explain: "Slide Chương 9: Ngoại lệ là sự kiện/lỗi làm gián đoạn luồng chương trình; xử lý ngoại lệ giúp chương trình tiếp tục hoặc kết thúc an toàn. Mọi lớp ngoại lệ/lỗi đều kế thừa từ lớp gốc `Throwable`, chia thành 2 nhánh trực tiếp: `Error` (không thể tự khắc phục, VD: `OutOfMemoryError`) và `Exception`.",
    ref: "Chương 9 · Cây phân cấp Throwable"
  },
  {
    id: "th45",
    ch: 9,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Phân biệt chính xác **Checked Exception** và **Unchecked Exception** cùng các ví dụ tiêu biểu trong Slide Chương 9:",
    options: [
      "Checked Exception kiểm tra lúc biên dịch (`IOException`, `SQLException`, `ClassNotFoundException`, `CloneNotSupportedException`); Unchecked Exception kế thừa `RuntimeException`, xảy ra lúc chạy — 4 ví dụ slide: `ArithmeticException`, `NullPointerException`, `NumberFormatException`, `ArrayIndexOutOfBoundsException`",
      "Checked Exception xảy ra lúc chạy (runtime) còn Unchecked Exception bị bắt buộc kiểm tra lúc biên dịch",
      "`NullPointerException` và `ArithmeticException` là Checked Exception; `IOException` và `SQLException` là Unchecked Exception",
      "`OutOfMemoryError` thuộc nhóm Checked Exception và bắt buộc phải bọc try-catch"
    ],
    answer: 0,
    explain: "Slide Chương 9 phân 3 nhóm: (1) Checked Exception — đưa ra lúc biên dịch (`IOException`, `SQLException`, `ClassNotFoundException`, `CloneNotSupportedException`); (2) Unchecked Exception — nhánh `RuntimeException`, xảy ra lúc runtime, gồm 4 trường hợp tiêu biểu trên slide: phép toán (`ArithmeticException`), con trỏ null (`NullPointerException`), định dạng số (`NumberFormatException`), chỉ số mảng (`ArrayIndexOutOfBoundsException`); (3) Error.",
    ref: "Chương 9 · Checked vs Unchecked Exception"
  },
  {
    id: "th46",
    ch: 9,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Theo sơ đồ luồng xử lý `try / catch` ở Slide Chương 9, điều gì xảy ra khi một dòng lệnh bên trong khối `try` phát sinh ngoại lệ?",
    options: [
      "Các câu lệnh còn lại bên trong khối `try` vẫn chạy hết trước khi nhảy sang `catch`",
      "Các câu lệnh còn lại bên trong khối `try` bị BỎ QUA; nếu `catch` bắt được ngoại lệ tương ứng thì xử lý xong sẽ chạy tiếp phần code sau khối `try/catch`; nếu KHÔNG được bắt thì JVM in mô tả + stack trace và dừng chương trình đột ngột",
      "Khối `catch` có thể nhận nhiều tham số cách nhau bởi dấu phẩy như `catch(Exception a, int b)`",
      "Khi ngoại lệ được xử lý xong trong `catch`, chương trình luôn tự động dừng ngay lập tức"
    ],
    answer: 1,
    explain: "Slide Chương 9: Khi ngoại lệ ném ra trong `try`, mọi lệnh tiếp theo trong `try` đều bị bỏ qua. Khối `catch` nhận 1 tham số đối tượng ngoại lệ. Theo sơ đồ luồng: `is handled? = yes` → chạy tiếp `rest of the code`; `no` → in mô tả ngoại lệ, stack trace và `terminates the program`.",
    ref: "Chương 9 · Luồng xử lý try / catch"
  },
  {
    id: "th47",
    ch: 9,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "Khi viết nhiều khối `catch` (Multi-catch) theo sau một khối `try` ở Slide Chương 9, quy tắc thứ tự BẮT BUỘC là gì?",
    options: [
      "Phải đặt lớp cha tổng quát (`Exception`) lên đầu tiên rồi mới đến các lớp con cụ thể",
      "Thứ tự các khối `catch` hoàn toàn tùy ý, không ảnh hưởng biên dịch",
      "Phải sắp xếp theo thứ tự từ lớp ngoại lệ CON (cụ thể) đến lớp ngoại lệ CHA (tổng quát) — ví dụ `catch (ArithmeticException e)` phải đứng TRƯỚC `catch (Exception e)`",
      "Một khối `try` chỉ được phép đi kèm tối đa 2 khối `catch`"
    ],
    answer: 2,
    explain: "Slide Chương 9: Với nhiều khối `catch` sau một khối `try`, bắt buộc viết theo thứ tự từ lớp con đến lớp cha (VD: `ArithmeticException` trước `Exception`). Nếu đặt `Exception` lên trước, các nhánh con phía sau sẽ không bao giờ tới được (unreachable) và gây lỗi biên dịch.",
    ref: "Chương 9 · Quy tắc thứ tự Multi-catch"
  },
  {
    id: "th48",
    ch: 9,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "Xét cấu trúc `try` (dòng 1, 2) – `catch` (dòng 3, 4) – `finally` (dòng 5) – code sau đó (dòng 6) trong Slide Chương 9. Khi phát sinh ngoại lệ ở dòng 1 và KHÔNG có khối `catch` nào khớp để xử lý, những dòng nào được thực thi?",
    options: [
      "Chạy dòng 1, 2, 5, 6",
      "Chạy dòng 1, 3, 4, 5, 6",
      "Chỉ chạy dòng 1 rồi dừng ngay, không chạy khối `finally`",
      "Chạy dòng 1 rồi vẫn chạy khối `finally` (dòng 5), sau đó dừng chương trình (dòng 6 KHÔNG chạy)"
    ],
    answer: 3,
    explain: "3 kịch bản kinh điển của `finally` ở Slide Chương 9: (1) Không lỗi → `1, 2, 5, 6`; (2) Có lỗi và được `catch` xử lý → `1, 3, 4, 5, 6`; (3) Có lỗi nhưng KHÔNG được `catch` xử lý → `1, 5` (khối `finally` LUÔN chạy để đóng kết nối như `in.close()`, rồi dừng chương trình nên dòng 6 không chạy).",
    ref: "Chương 9 · Khối finally & 3 kịch bản thực thi"
  },
  {
    id: "th49",
    ch: 9,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Phân biệt chính xác cơ chế Truy hồi ngoại lệ (Exception Propagation) và 2 từ khóa `throw` vs `throws` theo Slide Chương 9:",
    options: [
      "Ngoại lệ chưa được bắt ở hàm con sẽ truyền ngược lên chuỗi hàm gọi cho tới khi gặp `try/catch`; `throw` đặt trong thân hàm để ném tường minh 1 đối tượng ngoại lệ (`throw new ...`), còn `throws` đặt ở tiêu đề phương thức để khai báo ngoại lệ có thể phát sinh (nên dùng với Checked Exception)",
      "`throw` đặt ở tiêu đề phương thức và nhận nhiều tên lớp; `throws` đặt trong thân hàm để tạo đối tượng bằng `new`",
      "`throws` chỉ dùng cho Unchecked Exception; Java không hỗ trợ truyền ngược ngoại lệ qua các hàm",
      "`throw` và `throws` có thể thay thế hoàn toàn cho nhau ở mọi vị trí"
    ],
    answer: 0,
    explain: "Slide Chương 9: Exception Propagation truyền ngoại lệ ngược theo call stack (`m() → n() → p()`). `throw` dùng trong thân hàm để ném ra một đối tượng ngoại lệ cụ thể (`throw new IOException(...)`); `throws` đặt ở tiêu đề phương thức để khai báo ngoại lệ có thể phát sinh, và slide nhấn mạnh chỉ nên khai báo với Checked Exception.",
    ref: "Chương 9 · Exception Propagation, throw vs throws"
  },

  /* ===================== CHƯƠNG 10 (5 câu: th50–th54) ===================== */
  {
    id: "th50",
    ch: 10,
    kind: "theory",
    diff: "easy",
    pack: "theory60",
    prompt: "So sánh **AWT** và **Swing** theo Slide Chương 10 (Lập trình Giao diện) — phát biểu nào sau đây là ĐÚNG?",
    options: [
      "Swing ra đời để thay thế hoàn toàn và xóa bỏ AWT; Swing phụ thuộc hệ điều hành còn AWT độc lập hệ điều hành",
      "AWT (`java.awt`) gồm 6 nhóm thành phần và phụ thuộc hệ điều hành; Swing (`javax.swing`, thuộc JFC) phát triển BỔ SUNG (không thay thế) AWT, độc lập hệ điều hành và cung cấp nhiều thành phần hơn (`JButton`, `JLabel`, `JTextField`...)",
      "AWT nằm trong gói `javax.awt`, còn Swing nằm trong gói `java.swing`",
      "AWT cung cấp nhiều thành phần GUI hơn Swing và có giao diện giống hệt nhau trên mọi hệ điều hành"
    ],
    answer: 1,
    explain: "Slide Chương 10: AWT (Abstract Window Toolkit, gói `java.awt`) phụ thuộc hệ điều hành, hỗ trợ 6 nhóm: Containers, Components, Layout managers, Graphics/drawing, Fonts, Events. Swing (gói `javax.swing`, thuộc JFC — Java Foundation Classes) phát triển bổ sung chứ KHÔNG thay thế AWT, độc lập hệ điều hành và có nhiều thành phần phong phú hơn.",
    ref: "Chương 10 · AWT vs Swing (JFC)"
  },
  {
    id: "th51",
    ch: 10,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "Theo sơ đồ cây phân cấp lớp AWT ở Slide Chương 10, nhánh kế thừa nào sau đây là ĐÚNG?",
    options: [
      "`Object → Container → Component → Button / Label`; `Frame` kế thừa trực tiếp từ `Panel`",
      "`Object → Window → Component → Panel → Dialog`; `Applet` kế thừa trực tiếp từ `Frame`",
      "`Object → Component` (gồm 6 lớp con trực tiếp: `Button`, `Label`, `Checkbox`, `Choice`, `List`, `Container`); từ `Container` chia 2 nhánh: `Window` (`Frame`, `Dialog`) và `Panel` (`Applet`)",
      "`Component` kế thừa từ `Window`, còn `Button` và `Label` kế thừa trực tiếp từ `Dialog`"
    ],
    answer: 2,
    explain: "Biểu đồ phân cấp AWT Chương 10: `Object → Component`. Dưới `Component` có 6 nhánh: `Button`, `Label`, `Checkbox`, `Choice`, `List`, và `Container`. Dưới `Container` chia 2 nhánh: `Window` (gồm `Frame` và `Dialog`) và `Panel` (gồm `Applet`).",
    ref: "Chương 10 · Biểu đồ phân cấp lớp AWT"
  },
  {
    id: "th52",
    ch: 10,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Về các Controls và Containers cơ bản của AWT ở Slide Chương 10, đặc điểm nào sau đây là CHÍNH XÁC?",
    options: [
      "`Label` cho phép người dùng gõ sửa trực tiếp và luôn phát sinh sự kiện khi click; `Panel` có đường biên và thanh tiêu đề",
      "`TextField` dùng để nhập nhiều dòng văn bản; `Button` có 4 hàm dựng; `Dialog` không có đường biên và tiêu đề",
      "`Choice` tạo thanh trượt ngang/dọc; `Scrollbar` tạo ô danh sách sổ xuống",
      "`Button` (2 constructor) phát sinh sự kiện khi nhấn; `Label` (3 constructor) chỉ đọc và KHÔNG tạo sự kiện; `TextField` (4 constructor) nhập/sửa 1 dòng; `Panel` KHÔNG có đường biên và title, còn `Dialog` CÓ đường biên và tiêu đề"
    ],
    answer: 3,
    explain: "Slide Chương 10: `Button` (2 hàm dựng: `Button()`, `Button(String)`) tạo sự kiện khi nhấn; `Label` (3 hàm dựng) chỉ đọc, không phát sự kiện; `TextField` (4 hàm dựng) nhập 1 dòng có thể chỉnh sửa; `Panel` chứa thành phần khác nhưng không có đường biên & tiêu đề; `Dialog` là cửa sổ có đường biên & tiêu đề; `Checkbox`, `Choice`, `List`, `Scrollbar` thực hiện chọn/trượt tương ứng.",
    ref: "Chương 10 · Các Controls & Containers AWT"
  },
  {
    id: "th53",
    ch: 10,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "Tổng hợp chính xác đặc trưng & giá trị mặc định của 4 Layout Managers trong `java.awt` theo Slide Chương 10:",
    options: [
      "`BorderLayout`: 5 vùng (N/S/E/W/Center), layout mặc định (của Frame/Window), mỗi vùng 1 đối tượng; `GridLayout`: theo hàng×cột (trái→phải, trên→dưới), mặc định 1×1; `FlowLayout`: theo dòng trái→phải, mặc định của `Panel`, căn giữa với gap mặc định = 5; `CardLayout`: chồng lên nhau (mỗi lúc hiện 1), gap mặc định = 0, chuyển bằng `next(Container)`",
      "`FlowLayout` là mặc định của `Frame` với gap = 0; `BorderLayout` là mặc định của `Panel` với 4 vùng",
      "`CardLayout` hiển thị tất cả các thẻ cùng lúc cạnh nhau; `GridLayout()` mặc định 2 hàng 2 cột",
      "`BorderLayout` cho phép đặt vô số đối tượng trực tiếp vào cùng 1 vùng mà không cần Panel lồng"
    ],
    answer: 0,
    explain: "Bốn Layout Managers ở Slide Chương 10 cần thuộc lòng: (1) `BorderLayout` (5 vùng, mặc định của Frame/Window, 1 đối tượng/vùng); (2) `GridLayout` (lưới hàng×cột, trái→phải trên→dưới, `GridLayout()` mặc định 1 hàng 1 cột); (3) `FlowLayout` (mặc định của `Panel`, `FlowLayout()` căn giữa, hgap=vgap=5); (4) `CardLayout` (chồng thẻ, hiện cái chèn trước, gap=0, gọi tiếp bằng `next(Container)`).",
    ref: "Chương 10 · 4 Layout Managers (java.awt)"
  },
  {
    id: "th54",
    ch: 10,
    kind: "theory",
    diff: "easy",
    pack: "theory60",
    prompt: "Theo mô hình xử lý sự kiện (Event Handling) trong Slide Chương 10, gói nào chứa các đối tượng sự kiện và quan hệ giữa `Event source`, `Event listener` và `Listener interface` là gì?",
    options: [
      "Thuộc gói `java.sql.event`; mỗi `Event source` chỉ được gắn tối đa 1 `Event listener` và không cần interface",
      "Sự kiện là sự thay đổi trạng thái của đối tượng (như click/rê chuột), nằm trong gói `java.awt.event`; `Event source` liên kết kết tập (`1..*`) với tập một hoặc nhiều `Event listener`, và `Event listener` thực thi (`implements`) `Listener interface`",
      "Sự kiện nằm trong gói `java.lang.event`; `Event source` kế thừa trực tiếp từ `Event listener`",
      "Trong Java GUI, sự kiện chỉ xảy ra khi đóng cửa sổ ứng dụng, không có sự kiện chuột hay nút bấm"
    ],
    answer: 1,
    explain: "Slide Chương 10: Sự kiện là sự thay đổi trạng thái của một đối tượng (click chuột, rê chuột...). Các lớp/interface sự kiện nằm trong gói `java.awt.event`. Theo sơ đồ UML trên slide: `Event source` kết tập (`1..*`, set of one or more) với `Event listener`, còn `Event listener` `<<implements>>` `Listener interface`.",
    ref: "Chương 10 · Mô hình xử lý sự kiện (java.awt.event)"
  },

  /* ===================== CHƯƠNG 11 (6 câu: th55–th60) ===================== */
  {
    id: "th55",
    ch: 11,
    kind: "theory",
    diff: "easy",
    pack: "theory60",
    prompt: "Theo sơ đồ kiến trúc JDBC ở Slide Chương 11, thứ tự các tầng từ trên xuống và vai trò của `JDBC Driver` vs `DriverManager` là gì?",
    options: [
      "`DBMS → JDBC API → Java Application → DriverManager`; DriverManager trực tiếp viết lệnh SQL thay lập trình viên",
      "`Java Application → DBMS → JDBC Driver → JDBC API`; không cần thành phần quản lý driver",
      "`Java Application → JDBC API → JDBC Driver Manager → các JDBC Driver → CSDL (Oracle, SQL Server, MySQL, ODBC...)`; trong đó `JDBC Driver` xử lý giao tiếp giữa ứng dụng và CSDL, còn `DriverManager` quản lý các driver của CSDL",
      "JDBC là tên một hệ quản trị cơ sở dữ liệu giống MySQL chứ không phải bộ API"
    ],
    answer: 2,
    explain: "Slide Chương 11: JDBC (Java Database Connectivity) cung cấp API kết nối CSDL trong Java. Kiến trúc từ trên xuống: Java Application → JDBC API → JDBC Driver Manager (quản lý driver) → JDBC Driver (xử lý giao tiếp giữa ứng dụng và CSDL) → các HQTCSDL (Oracle, SQL Server, MySQL, ODBC...).",
    ref: "Chương 11 · Kiến trúc JDBC & DriverManager"
  },
  {
    id: "th56",
    ch: 11,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "Theo bảng thành phần gói `java.sql` ở Slide 4 Chương 11 (9 Interface và 4 Class), nhóm nào liệt kê ĐÚNG toàn bộ **4 Class** trong `java.sql`?",
    options: [
      "`Connection`, `Statement`, `PreparedStatement`, `ResultSet`",
      "`Driver`, `CallableStatement`, `ResultSetMetaData`, `DatabaseMetaData`",
      "`DriverManager`, `Connection`, `Statement`, `RowSet`",
      "`DriverManager`, `Blob`, `Clob`, `Types` (còn 9 Interface là: `Driver`, `Connection`, `Statement`, `PreparedStatement`, `CallableStatement`, `ResultSet`, `ResultSetMetaData`, `DatabaseMetaData`, `RowSet`)"
    ],
    answer: 3,
    explain: "Rất dễ bẫy thi! Trong gói `java.sql` (Slide 4 Chương 11): 9 Interface gồm `Driver`, `Connection`, `Statement`, `PreparedStatement`, `CallableStatement`, `ResultSet`, `ResultSetMetaData`, `DatabaseMetaData`, `RowSet`; còn 4 Class là `DriverManager`, `Blob`, `Clob`, `Types` (lưu ý: `Connection`, `Statement`, `ResultSet` đều là INTERFACE!).",
    ref: "Chương 11 · Slide 4: 9 Interface & 4 Class gói java.sql"
  },
  {
    id: "th57",
    ch: 11,
    kind: "theory",
    diff: "medium",
    pack: "theory60",
    prompt: "Đâu là thứ tự ĐÚNG của **4 bước kết nối và thao tác CSDL với JDBC** (Slide Chương 11) cùng chuỗi URL MySQL và bảng 7 DBMS – tệp JAR?",
    options: [
      "B1: Nạp driver (`Class.forName(...)`) → B2: Thiết lập kết nối (`DriverManager.getConnection(url, user, pass)`, MySQL: `jdbc:mysql://localhost:3306/DB_Name`) → B3: Thực thi truy vấn (`Statement`/`PreparedStatement`) → B4: Xử lý kết quả (`ResultSet`); VD driver JAR: MySQL (`mysql-connector-java`), SQL Server (`sqljdbc`), Oracle (`ojdbc`), SQLite (`sqlite-jdbc`), Access (`ucanaccess`)",
      "B1: Tạo `ResultSet` → B2: Tạo `Statement` → B3: Gọi `DriverManager.getConnection()` → B4: Gọi `Class.forName()`",
      "MySQL dùng cổng mặc định 1433 và driver `ojdbc8.jar`; Oracle dùng `ucanaccess.jar`",
      "Trong JDBC chỉ cần 2 bước: nạp JAR vào thư mục máy và viết thẳng câu SQL trong hàm `main()` không cần `Connection`"
    ],
    answer: 0,
    explain: "Quy trình 4 bước JDBC Chương 11: (1) Nạp driver (`Class.forName(\"com.mysql.jdbc.Driver\")`), (2) Thiết lập `Connection` qua `DriverManager.getConnection(url, username, password)` với URL MySQL cổng 3306 (`jdbc:mysql://localhost:3306/DB_Name`), (3) Thực thi truy vấn qua `Statement`/`PreparedStatement`, (4) Xử lý kết quả trả về qua `ResultSet`. Slide 8 liệt kê 7 DBMS: MySQL, SQL Server, Oracle, PostgreSQL, Apache Derby, SQLite, Microsoft Access.",
    ref: "Chương 11 · Quy trình 4 bước JDBC & 7 DBMS"
  },
  {
    id: "th58",
    ch: 11,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "So sánh các phương thức thực thi của `Statement` (4 hàm) và `PreparedStatement` (6 hàm) theo Slide Chương 11 — phát biểu nào sau đây là ĐÚNG?",
    options: [
      "`executeQuery(sql)` dùng cho `INSERT/UPDATE/DELETE` trả về `int`; `executeUpdate(sql)` dùng cho `SELECT` trả về `ResultSet`",
      "`Statement` (`conn.createStatement()`) có: `executeQuery(sql)` (cho `SELECT` → `ResultSet`), `executeUpdate(sql)` (cho `create/drop/insert/update/delete` → `int`), `execute(sql)` (nhiều kết quả → `boolean`), `executeBatch()` (nhóm lệnh → `int[]`); `PreparedStatement` (`conn.prepareStatement(sql)`) dùng cho SQL có tham số `?` với `setInt/setString/setFloat/setDouble` (chỉ số bắt đầu từ 1) cùng `executeUpdate()`/`executeQuery()`",
      "`PreparedStatement` đánh chỉ số tham số `?` bắt đầu từ 0 và chỉ chạy được câu lệnh `SELECT`",
      "`executeBatch()` trả về kiểu `ResultSet`, còn `execute()` luôn trả về kiểu `void`"
    ],
    answer: 1,
    explain: "Slide Chương 11: `Statement` có 4 hàm: `executeQuery(sql)` → `ResultSet` (dùng cho SELECT); `executeUpdate(sql)` → `int` (dùng cho CREATE, DROP, INSERT, UPDATE, DELETE); `execute(sql)` → `boolean` (nhiều kết quả); `executeBatch()` → `int[]` (lô lệnh). `PreparedStatement` dùng cho SQL có tham số `?` với `setInt/setString/setFloat/setDouble(paramIndex, val)` (chỉ số tính từ **1**!), và lưu ý API chuẩn Java là `conn.prepareStatement(sql)` (slide 11 gõ nhầm `createPreparedStatement()`).",
    ref: "Chương 11 · Statement (4 hàm) & PreparedStatement (6 hàm)"
  },
  {
    id: "th59",
    ch: 11,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "Về `ResultSet` (di chuyển con trỏ & hỗ trợ cuộn) trong Slide Chương 11, phát biểu nào là CHÍNH XÁC?",
    options: [
      "`ResultSet` chỉ có duy nhất 1 phương thức là `next()` và không bao giờ di chuyển ngược lại được",
      "`relative(int row)` chỉ nhận số nguyên dương; `first()` đưa con trỏ về trước dòng đầu tiên",
      "`ResultSet` chứa các dòng dữ liệu trả về; có 6 hàm di chuyển con trỏ: `next()`, `previous()`, `first()`, `last()`, `absolute(int row)`, `relative(int row)` (nhận số dương hoặc âm); để cuộn 2 chiều cần tạo Statement với `ResultSet.TYPE_SCROLL_INSENSITIVE` hoặc `TYPE_SCROLL_SENSITIVE`",
      "Chỉ số cột khi đọc từ `ResultSet` (`getString(index)`) bắt đầu từ 0 giống mảng Java"
    ],
    answer: 2,
    explain: "Slide Chương 11: `ResultSet` có 6 phương thức di chuyển con trỏ: `next()`, `previous()`, `first()`, `last()`, `absolute(int row)`, và `relative(int row)` (tham số `row` có thể dương để tiến hoặc âm để lùi). Để hỗ trợ cuộn (scrollable), khởi tạo `createStatement(type, concurrency)` với `ResultSet.TYPE_SCROLL_INSENSITIVE` hoặc `ResultSet.TYPE_SCROLL_SENSITIVE`. Mọi chỉ số cột trong JDBC đều bắt đầu từ 1.",
    ref: "Chương 11 · ResultSet & 6 hàm di chuyển con trỏ"
  },
  {
    id: "th60",
    ch: 11,
    kind: "theory",
    diff: "hard",
    pack: "theory60",
    prompt: "Về `ResultSetMetaData` và cơ chế chuỗi ngoại lệ `SQLException` trong Slide Chương 11, phát biểu nào sau đây là ĐÚNG?",
    options: [
      "`ResultSetMetaData` lấy từ `conn.getMetaData()` và dùng để chỉnh sửa dữ liệu trong bảng; mỗi `SQLException` chỉ chứa tối đa 1 lỗi duy nhất",
      "`ResultSetMetaData` có phương thức `getRowCount()` để đếm tổng số dòng của bảng",
      "`SQLException` là Unchecked Exception nên không cần dùng `try-catch` hay `throws`",
      "`ResultSetMetaData` lấy qua `rs.getMetaData()` gồm 4 phương thức: `getColumnCount()`, `getColumnName(i)`, `getColumnTypeName(i)`, `getTableName(i)`; mỗi `SQLException` có thể liên kết nhiều `SQLException` khác lấy qua `getNextException()`, và từ Java SE 6 có thể duyệt qua vòng lặp `for (Throwable t : sqlException)` nhờ `Iterable<Throwable>`"
    ],
    answer: 3,
    explain: "Slide Chương 11: `ResultSetMetaData` lấy qua `rs.getMetaData()`, cung cấp 4 phương thức: `getColumnCount()` (tổng số cột), `getColumnName(int index)` (tên cột), `getColumnTypeName(int index)` (kiểu dữ liệu cột), `getTableName(int index)` (tên bảng). Về `SQLException` (Checked Exception): có thể xâu chuỗi nhiều `SQLException` lấy qua `getNextException()`, và từ Java SE 6 thực thi `Iterable<Throwable>` nên duyệt được bằng for-each `for (Throwable t : sqlException)`.",
    ref: "Chương 11 · ResultSetMetaData & SQLException chaining"
  }
];
