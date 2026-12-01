/* ==========================================================================
   Ngân hàng bổ sung +90 câu Trắc nghiệm Java OOP (+10 câu/chương × 9 chương)
   Nâng tổng ngân hàng OOP lên 270 câu (30 câu/chương) bám sát 100% 9 file PDF
   ========================================================================== */

window.OOP_Q_EXTRA_90 = [
  // ==================== CHƯƠNG 1 (+10 CÂU -> 30 CÂU) ====================
  {
    id: "c1_21", ch: 1, kind: "theory", diff: "easy",
    prompt: "Theo Slide 5 Chương 1, phân hệ Java SE và Java EE lần lượt hỗ trợ chủ yếu cho mục đích nào?",
    options: [
      "Java SE cho lập trình ứng dụng chuẩn (Standard Edition); Java EE cho lập trình ứng dụng doanh nghiệp/web (Enterprise Edition)",
      "Java SE cho điện thoại di động; Java EE cho máy tính nhúng",
      "Java SE chỉ chạy bytecode; Java EE chỉ biên dịch file .java",
      "Hai phân hệ giống hệt nhau, chỉ khác năm phát hành"
    ],
    answer: 0,
    explain: "Slide 5 Chương 1: Java SE (Standard Edition) hỗ trợ lập trình ứng dụng; Java EE (Enterprise Edition) hỗ trợ lập trình web/doanh nghiệp.",
    ref: "Chương 1 · Lịch sử & Phân hệ Java (Slide 5)"
  },
  {
    id: "c1_22", ch: 1, kind: "theory", diff: "easy",
    prompt: "Tên gọi ban đầu của ngôn ngữ Java khi nhóm Green Team (James Gosling) khởi xướng năm 1990 lần lượt là:",
    options: ["C-- rồi Oak", "Green Talk rồi Oak", "Coffee rồi SunScript", "Pascal++ rồi Oak"],
    answer: 1,
    explain: "Slide 5 Chương 1: Năm 1990 có tên ban đầu là 'Green Talk', sau đổi thành 'Oak', rồi chính thức đổi thành 'Java' năm 1995 (JDK 1.0 ra mắt năm 1996).",
    ref: "Chương 1 · Lịch sử Java (Slide 5)"
  },
  {
    id: "c1_23", ch: 1, kind: "theory", diff: "medium",
    prompt: "Theo bảng so sánh các phương pháp lập trình (Slide 4 Chương 1), nhược điểm chính của Lập trình thủ tục (Pascal, C) so với OOP là gì?",
    options: [
      "Không viết được chương trình lớn",
      "Khó mô tả thế giới thực, thiếu tự nhiên và khả năng bảo mật/che giấu dữ liệu kém",
      "Không có cấu trúc rẽ nhánh if-else",
      "Không chạy được trên Windows"
    ],
    answer: 1,
    explain: "Slide 4 Chương 1: Lập trình thủ tục viết được chương trình lớn nhưng khó mô tả thế giới thực, thiếu tự nhiên và bảo mật kém; OOP khắc phục nhờ đóng gói, tái sử dụng và dễ nâng cấp.",
    ref: "Chương 1 · So sánh OOP vs Thủ tục (Slide 4)"
  },
  {
    id: "c1_24", ch: 1, kind: "theory", diff: "medium",
    prompt: "Công cụ nào sau đây thuộc bộ JDK (Slide 9) dùng để tạo tài liệu HTML tự động từ chú thích trong mã nguồn Java?",
    options: ["javac", "javap", "javadoc", "jconsole"],
    answer: 2,
    explain: "Trong JDK: `javac` biên dịch, `java` chạy, `javadoc` sinh tài liệu, `jar` đóng gói, `javap` dịch ngược bytecode, `jconsole` giám sát JVM.",
    ref: "Chương 1 · Thành phần JDK (Slide 7, 9)"
  },
  {
    id: "c1_25", ch: 1, kind: "code", diff: "hard",
    prompt: "Bẫy ép kiểu tường minh (Narrowing): Đoạn code sau in ra giá trị nào?",
    code: `double d = 9.99;
int n = (int) d;
System.out.println(n);`,
    options: ["10", "9", "9.99", "Lỗi biên dịch"],
    answer: 1,
    explain: "Ép kiểu từ double sang int CẮT BỎ hoàn toàn phần thập phân (truncation), KHÔNG làm tròn -> (int) 9.99 == 9!",
    ref: "Chương 1 · Ép kiểu tường minh"
  },
  {
    id: "c1_26", ch: 1, kind: "code", diff: "hard",
    prompt: "Bẫy số thực chính xác dấu phẩy động & hằng số kiểu long: Dòng nào sau đây bị LỖI BIÊN DỊCH?",
    options: [
      "long big = 3000000000L;",
      "long big = 3000000000;",
      "double x = 100;",
      "float y = 5;"
    ],
    answer: 1,
    explain: "Hằng số nguyên mặc định là `int` (tối đa ~2.147 tỷ). Số `3000000000` vượt quá miền int mà thiếu hậu tố `L` sẽ bị lỗi biên dịch `integer number too large`!",
    ref: "Chương 1 · Kiểu int vs long"
  },
  {
    id: "c1_27", ch: 1, kind: "code", diff: "medium",
    prompt: "Kết quả in ra của câu lệnh trên Slide 20 Chương 1 (`System.out.println(\"Xin chao\\n ban\");`) là gì?",
    options: [
      "Xin chao\\n ban (trên 1 dòng)",
      "Dòng 1: 'Xin chao', Dòng 2: ' ban' (có 1 dấu cách đầu dòng 2)",
      "Lỗi biên dịch vì có ký tự \\n",
      "Xin chaoban"
    ],
    answer: 1,
    explain: "Slide 20: Ký tự thoát `\\n` ngắt xuống dòng mới; sau `\\n` còn có một khoảng trắng trước chữ 'ban'.",
    ref: "Chương 1 · Ký tự thoát & chú thích (Slide 20)"
  },
  {
    id: "c1_28", ch: 1, kind: "code", diff: "hard",
    prompt: "Bẫy chú thích nhiều dòng lồng nhau (`/* ... */`): Đoạn code sau có biên dịch được không?",
    code: `/* Ngoai /* Trong */ Con lai */
int x = 1;`,
    options: [
      "Biên dịch bình thường, x = 1",
      "LỖI BIÊN DỊCH vì Java không cho lồng chú thích /* */ — dấu */ đầu tiên đã đóng comment làm 'Con lai */' thành lỗi cú pháp!",
      "Chỉ bỏ qua chữ 'Trong'",
      "Ném RuntimeException"
    ],
    answer: 1,
    explain: "Chú thích `/* ... */` trong Java KHÔNG hỗ trợ lồng nhau! Gặp `*/` đầu tiên là kết thúc comment ngay, phần `Con lai */` phía sau gây lỗi biên dịch!",
    ref: "Chương 1 · Chú thích trong Java (Slide 20)"
  },
  {
    id: "c1_29", ch: 1, kind: "code", diff: "hard",
    prompt: "Bẫy độ ưu tiên toán tử giữa `==`, `+` và `&&`: Đoạn code sau in ra gì?",
    code: `int a = 2, b = 3, c = 5;
System.out.println(a + b == c && c - b != a);`,
    options: ["true", "false", "5", "Lỗi biên dịch"],
    answer: 1,
    explain: "Ưu tiên: `+`/`-` trước `==`/`!=` trước `&&`. (2+3 == 5) là true; (5-3 != 2) là (2 != 2) -> false. `true && false` -> `false`!",
    ref: "Chương 1 · Thứ tự ưu tiên toán tử (Slide 17)"
  },
  {
    id: "c1_30", ch: 1, kind: "code", diff: "hard",
    prompt: "Bẫy phép dịch phải không dấu (`>>>`) trên số âm vs dịch phải có dấu (`>>`): Khẳng định nào ĐÚNG?",
    code: `int a = -8;
System.out.println((a >> 1) < 0);
System.out.println((a >>> 1) > 0);`,
    options: ["true và true", "true và false", "false và true", "false và false"],
    answer: 0,
    explain: "`-8 >> 1` giữ dấu âm (= -4 < 0 -> true). `-8 >>> 1` điền bit 0 vào vị trí dấu cao nhất nên biến thành số nguyên dương rất lớn (> 0 -> true)!",
    ref: "Chương 1 · Toán tử dịch bit >> và >>> (Slide 17–18)"
  },

  // ==================== CHƯƠNG 2 (+10 CÂU -> 30 CÂU) ====================
  {
    id: "c2_21", ch: 2, kind: "theory", diff: "easy",
    prompt: "Phương thức định dạng dữ liệu đầu ra `System.out.printf()` được hỗ trợ chính thức từ phiên bản Java nào (Slide 6 Chương 2)?",
    options: ["JDK 1.0", "Java SE 5", "Java SE 8", "Java SE 17"],
    answer: 1,
    explain: "Slide 6 Chương 2 nêu rõ: định dạng dữ liệu ra với `printf` được hỗ trợ từ phiên bản Java SE 5.",
    ref: "Chương 2 · Định dạng printf (Slide 6)"
  },
  {
    id: "c2_22", ch: 2, kind: "code", diff: "medium",
    prompt: "Theo ví dụ gốc trên Slide 6 Chương 2, hai lệnh dưới đây in ra kết quả nào?",
    code: `double x = 10000.0 / 3.0;
System.out.printf("%8.2f", x);`,
    options: ["3333.33 (có 1 dấu cách ở đầu để đủ 8 ký tự)", "3333.33333333", "03333.33", "3,333.33"],
    answer: 0,
    explain: "Chuỗi \"3333.33\" dài 7 ký tự (tính cả dấu chấm). Định dạng `%8.2f` yêu cầu tối thiểu 8 vị trí (căn phải mặc định) -> thêm 1 khoảng trắng ở đầu!",
    ref: "Chương 2 · Ví dụ printf (Slide 6)"
  },
  {
    id: "c2_23", ch: 2, kind: "code", diff: "medium",
    prompt: "Ký tự cờ `(` trong `System.out.printf(\"%(d\", -250);` (Slide 6 Chương 2) có tác dụng gì?",
    options: [
      "Báo lỗi cú pháp",
      "Bọc số âm trong cặp dấu ngoặc đơn: (250)",
      "Đổi số âm thành số dương 250",
      "In ra dấu cộng +250"
    ],
    answer: 1,
    explain: "Slide 6 liệt kê 4 cờ điều khiển của printf: `+` (luôn in dấu), `0` (đệm số 0), `(` (bọc số âm trong ngoặc như kế toán), `,` (phân cách hàng nghìn).",
    ref: "Chương 2 · Cờ điều khiển printf (Slide 6)"
  },
  {
    id: "c2_24", ch: 2, kind: "code", diff: "medium",
    prompt: "Khi đọc dữ liệu số từ bàn phím bằng `Scanner`, nếu người dùng nhập chữ \"abc\" thay vì số cho lệnh `sc.nextInt()`, ngoại lệ nào xảy ra?",
    options: ["NumberFormatException", "InputMismatchException", "IOException", "NullPointerException"],
    answer: 1,
    explain: "Bẫy hay nhầm! `Integer.parseInt(\"abc\")` ném `NumberFormatException`, nhưng `Scanner.nextInt()` đọc sai kiểu ném `java.util.InputMismatchException`!",
    ref: "Chương 2 · Lớp Scanner (Slide 5)"
  },
  {
    id: "c2_25", ch: 2, kind: "theory", diff: "medium",
    prompt: "Để ghi dữ liệu văn bản có tiếng Việt (UTF-8) ra tập tin `myfile.txt` theo đúng Slide 7 Chương 2, ta dùng lớp nào?",
    options: [
      "new PrintWriter(\"myfile.txt\", \"UTF-8\")",
      "new Scanner(\"myfile.txt\", \"UTF-8\")",
      "new Console(\"myfile.txt\")",
      "System.out.writeFile(\"myfile.txt\")"
    ],
    answer: 0,
    explain: "Slide 7 Chương 2: Đọc tập tin dùng `new Scanner(Paths.get(\"myfile.txt\"), \"UTF-8\")`; Ghi tập tin dùng `new PrintWriter(\"myfile.txt\", \"UTF-8\")`.",
    ref: "Chương 2 · Đọc & Ghi tập tin (Slide 7)"
  },
  {
    id: "c2_26", ch: 2, kind: "code", diff: "hard",
    prompt: "Giải phương trình bậc nhất `ax + b = 0` (Slide 11 Chương 2): Nếu `a == 0` và `b == 0`, kết luận đúng là gì?",
    options: ["Phương trình vô nghiệm", "Phương trình có nghiệm duy nhất x = 0", "Phương trình có vô số nghiệm", "Chia cho 0 gây lỗi"],
    answer: 2,
    explain: "Bài toán giải PT bậc 1 dùng if lồng nhau trên Slide 11: a == 0 && b == 0 -> vô số nghiệm; a == 0 && b != 0 -> vô nghiệm; a != 0 -> x = -b / a.",
    ref: "Chương 2 · Bài toán PT bậc 1 (Slide 11)"
  },
  {
    id: "c2_27", ch: 2, kind: "code", diff: "hard",
    prompt: "Bẫy hằng số `final` trong nhãn `case`: Đoạn code sau có biên dịch và chạy được không?",
    code: `final int A = 1;
final int B;
B = 2;
int x = 1;
switch (x) {
    case A: System.out.print("OK"); break;
    case B: System.out.print("NO"); break;
}`,
    options: [
      "Chạy bình thường và in OK",
      "LỖI BIÊN DỊCH ở 'case B' vì B không được khởi tạo ngay lúc khai báo nên không phải hằng số biên dịch (compile-time constant)!",
      "Lỗi biên dịch ở cả case A và case B",
      "In ra OKNO"
    ],
    answer: 1,
    explain: "Siêu đánh đố Java! `final int A = 1;` là hằng biên dịch (hợp lệ cho case), còn `final int B; B = 2;` (blank final) không phải compile-time constant -> `case B:` lỗi biên dịch!",
    ref: "Chương 2 · Hằng số biên dịch trong switch"
  },
  {
    id: "c2_28", ch: 2, kind: "code", diff: "hard",
    prompt: "Bẫy `switch` với ký tự `char` và mã ASCII: Đoạn code sau in ra gì?",
    code: `char ch = 'A'; // mã 65
switch (ch) {
    case 65: System.out.print("Match!"); break;
    default: System.out.print("Miss");
}`,
    options: ["Match!", "Miss", "Lỗi biên dịch vì khác kiểu char và int", "Ném ClassCastException"],
    answer: 0,
    explain: "Kiểu `char` có thể tự động tương thích với hằng số nguyên nằm trong miền `0..65535`. Vì mã ASCII của 'A' là 65 -> khớp ngay `case 65:` và in \"Match!\"!",
    ref: "Chương 2 · switch với kiểu char"
  },
  {
    id: "c2_29", ch: 2, kind: "code", diff: "medium",
    prompt: "Trong câu lệnh `if (cond) a = 1; b = 2;` (KHÔNG có ngoặc nhọn `{}`), điều gì xảy ra khi `cond` là `false`?",
    options: [
      "Cả a = 1 và b = 2 đều bị bỏ qua",
      "Chỉ bỏ qua a = 1; lệnh b = 2 VẪN ĐƯỢC THỰC THI",
      "Lỗi biên dịch vì thiếu ngoặc nhọn",
      "Chỉ chạy a = 1"
    ],
    answer: 1,
    explain: "Không có khối lệnh `{}`, câu lệnh `if` chỉ chi phối ĐÚNG 1 câu lệnh đơn ngay sau nó (`a = 1;`). Lệnh `b = 2;` nằm ngoài `if` nên luôn chạy!",
    ref: "Chương 2 · Lệnh và khối lệnh (Slide 8–10)"
  },
  {
    id: "c2_30", ch: 2, kind: "code", diff: "hard",
    prompt: "Bẫy biểu thức điều kiện với `printf` sai kiểu: Chạy lệnh `System.out.printf(\"%d\", 3.14);` sẽ gây ra chuyện gì?",
    options: [
      "In ra 3 (tự cắt phần thập phân)",
      "In ra 3.14",
      "Lỗi biên dịch",
      "Biên dịch qua nhưng ném IllegalFormatConversionException lúc chạy"
    ],
    answer: 3,
    explain: "`%d` chỉ dành cho số nguyên (byte/short/int/long). Truyền `double` (3.14) vào `%d` không bị lỗi biên dịch nhưng ném `IllegalFormatConversionException` lúc runtime!",
    ref: "Chương 2 · Quy định kiểu trong printf (Slide 6)"
  },

  // ==================== CHƯƠNG 3 (+10 CÂU -> 30 CÂU) ====================
  {
    id: "c3_21", ch: 3, kind: "code", diff: "medium",
    prompt: "Theo ví dụ vòng lặp lồng nhau Slide 13 Chương 3, đoạn code dưới đây in ra TỔNG CỘNG bao nhiêu dòng?",
    code: `for (int n1 = 1; n1 <= 3; n1++) {
    for (int n2 = 1; n2 <= 2; n2++) {
        System.out.println("n1=" + n1 + ", n2=" + n2);
    }
}`,
    options: ["5 dòng", "6 dòng", "3 dòng", "9 dòng"],
    answer: 1,
    explain: "Slide 13: Vòng ngoài chạy 3 lần × vòng trong chạy 2 lần = 6 dòng kết quả.",
    ref: "Chương 3 · Vòng lặp lồng nhau (Slide 13)"
  },
  {
    id: "c3_22", ch: 3, kind: "code", diff: "medium",
    prompt: "Trong đoạn code in các số KHÔNG PHẢI SỐ NGUYÊN TỐ từ 1 đến 100 (Slide 17 Chương 3), vì sao tác giả phải viết riêng nhánh `if (number == 1) { println(1); continue; }`?",
    options: [
      "Vì 1 là số nguyên tố đặc biệt",
      "Vì nếu để number = 1 chạy xuống vòng for (j = 2; j <= sqrt(1)), vòng for không chạy nên isPrime vẫn là true và sẽ bị bỏ qua không in!",
      "Vì Math.sqrt(1) ném ngoại lệ",
      "Để vòng lặp dừng ở số 1"
    ],
    answer: 1,
    explain: "Slide 17: Số 1 không phải số nguyên tố. Nhưng với `j = 2; j <= Math.sqrt(1)`, vòng lặp trong chạy 0 lần khiến `isPrime` giữ nguyên `true` -> cần xử lý riêng `number == 1`!",
    ref: "Chương 3 · Lệnh continue & Số nguyên tố (Slide 17)"
  },
  {
    id: "c3_23", ch: 3, kind: "code", diff: "hard",
    prompt: "Bẫy biến vòng lặp trong `for` có điều kiện thay đổi bên trong thân: Đoạn code sau in ra mấy số?",
    code: `for (int i = 0; i < 10; i++) {
    System.out.print(i + " ");
    i += 2;
}`,
    options: ["10 số", "4 số (0 3 6 9)", "3 số (0 3 6)", "5 số (0 2 4 6 8)"],
    answer: 1,
    explain: "Mỗi lượt, thân cộng thêm 2 và bước update của `for` cộng thêm 1 => tổng tăng 3 mỗi lượt: i = 0, 3, 6, 9 (tới 12 dừng) -> in 4 số: \"0 3 6 9 \".",
    ref: "Chương 3 · Vòng lặp for"
  },
  {
    id: "c3_24", ch: 3, kind: "code", diff: "hard",
    prompt: "Bẫy dấu ngoặc đơn/dấu phẩy trong vòng `for`: Đoạn code nào sau đây bị LỖI BIÊN DỊCH?",
    options: [
      "for (int i = 0, j = 10; i < j; i++, j--) {}",
      "for (int i = 0, long j = 10; i < j; i++) {}",
      "for (int i = 0; i < 5; System.out.print(i++)) {}",
      "for (; ; ) { break; }"
    ],
    answer: 1,
    explain: "Trong phần khởi tạo của `for`, chỉ được khai báo các biến CÙNG MỘT KIỂU DỮ LIỆU! Viết `int i = 0, long j = 10` gây lỗi biên dịch ngay!",
    ref: "Chương 3 · Cú pháp phần khởi tạo for"
  },
  {
    id: "c3_25", ch: 3, kind: "code", diff: "hard",
    prompt: "Bẫy lệnh `break` trong `switch` đặt BÊN TRONG vòng lặp `for`: Đoạn code sau in ra gì?",
    code: `for (int i = 1; i <= 3; i++) {
    switch (i) {
        case 2: System.out.print("X"); break;
        default: System.out.print(i);
    }
}`,
    options: ["1X", "1X3", "123", "1X23"],
    answer: 1,
    explain: "Lệnh `break;` nằm trong `switch` CHỈ thoát khỏi `switch`, KHÔNG thoát khỏi vòng `for` bao ngoài! Nên i=1 in 1, i=2 in X (thoát switch), i=3 in 3 -> \"1X3\".",
    ref: "Chương 3 + Chương 2 · break trong switch lồng trong for"
  },
  {
    id: "c3_26", ch: 3, kind: "code", diff: "hard",
    prompt: "Điều gì xảy ra nếu ta đặt `break loop;` bên trong một `switch` nằm trong vòng lặp `loop: for (...)`?",
    code: `loop:
for (int i = 1; i <= 3; i++) {
    switch (i) {
        case 2: System.out.print("X"); break loop;
        default: System.out.print(i);
    }
}`,
    options: ["In ra 1X3", "In ra 1X (thoát hẳn khỏi vòng for gắn nhãn loop!)", "Lỗi biên dịch", "In ra 1"],
    answer: 1,
    explain: "Có nhãn `loop`, lệnh `break loop;` phá vỡ thẳng vòng lặp `for` bên ngoài -> khi i=2 in 'X' xong thoát hẳn, không chạy i=3 -> \"1X\"!",
    ref: "Chương 3 · break label (Slide 18–19)"
  },
  {
    id: "c3_27", ch: 3, kind: "code", diff: "medium",
    prompt: "Vòng lặp `for-each` trên Slide 8 (`String[] cars = {\"Volvo\", \"BMW\", \"Ford\", \"Mazda\"};`): Khi nào KHÔNG NÊN dùng `for-each`?",
    options: [
      "Khi chỉ cần đọc và in lần lượt các phần tử",
      "Khi cần biết chỉ số (index) hiện tại, duyệt ngược từ cuối về đầu, hoặc xóa/sửa trực tiếp phần tử mảng nguyên thủy",
      "Khi duyệt ArrayList",
      "Khi duyệt mảng String"
    ],
    answer: 1,
    explain: "`for-each` chỉ duyệt xuôi từ đầu đến cuối, không cung cấp index và không thay đổi được phần tử mảng nguyên thủy (và xóa phần tử trong ArrayList khi đang for-each còn gây ConcurrentModificationException!).",
    ref: "Chương 3 · Phạm vi sử dụng for-each (Slide 8)"
  },
  {
    id: "c3_28", ch: 3, kind: "code", diff: "hard",
    prompt: "Truy vết vòng `do-while` có biến giảm: Đoạn code sau in ra kết quả nào?",
    code: `int n = 5;
do {
    n -= 2;
    System.out.print(n + " ");
} while (n > 0);`,
    options: ["5 3 1 ", "3 1 -1 ", "3 1 ", "5 3 1 -1 "],
    answer: 1,
    explain: "Lượt 1: n=3, in 3 (3>0 true). Lượt 2: n=1, in 1 (1>0 true). Lượt 3: n=-1, in -1 (-1>0 false -> dừng!). Kết quả: \"3 1 -1 \".",
    ref: "Chương 3 · Truy vết do-while (Slide 11–12)"
  },
  {
    id: "c3_29", ch: 3, kind: "code", diff: "hard",
    prompt: "Bẫy câu lệnh sau `break;` trong cùng khối: Đoạn code sau biên dịch ra sao?",
    code: `for (int i = 0; i < 5; i++) {
    break;
    System.out.println(i);
}`,
    options: ["Không in ra gì, biên dịch thành công", "Lỗi biên dịch: unreachable statement tại dòng println", "In ra 0", "Ném RuntimeException"],
    answer: 1,
    explain: "Dòng `System.out.println(i);` đứng ngay sau lệnh `break;` vô điều kiện nên không bao giờ thực thi được -> lỗi biên dịch `unreachable statement`!",
    ref: "Chương 3 · Luồng lệnh break"
  },
  {
    id: "c3_30", ch: 3, kind: "code", diff: "medium",
    prompt: "Đoạn code dưới đây dùng `while` với phép gán và tiền tố: Giá trị in ra cuối cùng là bao nhiêu?",
    code: `int i = 0, sum = 0;
while (++i <= 4) {
    sum += i;
}
System.out.println(sum);`,
    options: ["6", "10", "15", "4"],
    answer: 1,
    explain: "++i tăng trước khi so sánh: 1<=4 (sum=1), 2<=4 (sum=3), 3<=4 (sum=6), 4<=4 (sum=10), 5<=4 (false -> dừng). Tổng sum = 10.",
    ref: "Chương 3 · Vòng lặp while"
  },

  // ==================== CHƯƠNG 4 (+10 CÂU -> 30 CÂU) ====================
  {
    id: "c4_21", ch: 4, kind: "theory", diff: "easy",
    prompt: "Theo ví dụ so sánh 3 mảng trên Slide 4 Chương 4: `A = {1, 8, 6, 4, 9}`, `B = {1, 8, 6}`, `C = {1, 6, 8}`. Vì sao `B != C`?",
    options: [
      "Vì khác nhau về kiểu dữ liệu",
      "Vì khác nhau về độ dài",
      "Vì khác nhau về thứ tự các phần tử trong mảng",
      "Thực tế B và C bằng nhau"
    ],
    answer: 2,
    explain: "Slide 4 Chương 4: A != B vì khác độ dài; B != C vì dù cùng tập giá trị nhưng khác thứ tự các phần tử!",
    ref: "Chương 4 · Khái niệm & So sánh mảng (Slide 4)"
  },
  {
    id: "c4_22", ch: 4, kind: "code", diff: "medium",
    prompt: "Dựa vào ma trận 3×4 trên Slide 10 Chương 4: Giá trị của `a[2][1]` và `a[0][3]` lần lượt là:",
    code: `int[][] a = {
    {7, 2, 9, 0},
    {9, 5, 4, 1},
    {8, 0, 3, 6}
};`,
    options: ["0 và 0", "5 và 9", "3 và 0", "0 và 9"],
    answer: 0,
    explain: "Hàng 2 là {8, 0, 3, 6} -> cột 1 là 0. Hàng 0 là {7, 2, 9, 0} -> cột 3 là 0. Kết quả: 0 và 0.",
    ref: "Chương 4 · Mảng 2 chiều (Slide 10)"
  },
  {
    id: "c4_23", ch: 4, kind: "code", diff: "hard",
    prompt: "Bẫy khai báo mảng 2 chiều thiếu kích thước chiều 1 vs chiều 2: Dòng nào sau đây bị LỖI BIÊN DỊCH?",
    options: [
      "int[][] a = new int[3][5];",
      "int[][] b = new int[3][];",
      "int[][] c = new int[][5];",
      "int[][] d = { {1}, {2, 3} };"
    ],
    answer: 2,
    explain: "Khi cấp phát mảng đa chiều bằng `new`, BẮT BUỘC phải ghi kích thước chiều đầu tiên (số hàng). Được phép bỏ trống số cột (`new int[3][]`), nhưng CẤM `new int[][5]`!",
    ref: "Chương 4 · Cấp phát mảng đa chiều"
  },
  {
    id: "c4_24", ch: 4, kind: "code", diff: "hard",
    prompt: "Điều gì xảy ra nếu ta truy cập `b[0][0]` ngay sau khi khai báo `int[][] b = new int[3][];`?",
    options: [
      "Trả về 0",
      "Ném NullPointerException vì các hàng b[0], b[1], b[2] hiện đang là null (chưa được cấp phát mảng con)",
      "Ném ArrayIndexOutOfBoundsException",
      "Lỗi biên dịch"
    ],
    answer: 1,
    explain: "`new int[3][]` chỉ cấp phát mảng 3 tham chiếu hàng (mỗi hàng đều là `null`). Chưa gán `b[0] = new int[...]` mà đọc `b[0][0]` sẽ ném `NullPointerException`!",
    ref: "Chương 4 · Bản chất mảng của mảng (Slide 9)"
  },
  {
    id: "c4_25", ch: 4, kind: "code", diff: "hard",
    prompt: "Bẫy `Arrays.binarySearch(a, start, end, v)` (Slide 8): Biết mảng `a = {2, 4, 6, 8, 10}`, lệnh `Arrays.binarySearch(a, 1, 3, 8)` trả về số dương hay số âm?",
    options: [
      "Trả về 3 (tìm thấy số 8 ở index 3)",
      "Trả về số âm (-4) vì phạm vi tìm kiếm chỉ từ start=1 đến end-1=2 (chỉ xét {4, 6}, KHÔNG xét index 3!)",
      "Trả về 0",
      "Ném ArrayIndexOutOfBoundsException"
    ],
    answer: 1,
    explain: "Slide 8 nêu rõ: `binarySearch(a, start, end, v)` chỉ tìm từ `start` đến **`end - 1`** (tức index 1 và 2: {4, 6}), không bao gồm index 3 -> không thấy 8, trả về `-3 - 1 = -4`!",
    ref: "Chương 4 · Arrays.binarySearch phạm vi (Slide 8)"
  },
  {
    id: "c4_26", ch: 4, kind: "code", diff: "medium",
    prompt: "Đoạn code duyệt mảng 2 chiều bằng 2 vòng `for-each` lồng nhau (Slide 11) sau đây tính tổng bằng bao nhiêu?",
    code: `int[][] m = { {1, 2}, {3, 4, 5} };
int sum = 0;
for (int[] row : m) {
    for (int val : row) sum += val;
}
System.out.println(sum);`,
    options: ["10", "15", "6", "Lỗi biên dịch vì 2 dòng khác độ dài"],
    answer: 1,
    explain: "1 + 2 + 3 + 4 + 5 = 15. `for-each` duyệt mảng răng cưa cực gọn và an toàn!",
    ref: "Chương 4 · Duyệt mảng 2 chiều (Slide 11)"
  },
  {
    id: "c4_27", ch: 4, kind: "code", diff: "hard",
    prompt: "Bẫy xóa phần tử trong vòng `for` xuôi trên `ArrayList`: Đoạn code sau in ra danh sách nào?",
    code: `ArrayList<Integer> list = new ArrayList<>();
list.add(2); list.add(2); list.add(3);
for (int i = 0; i < list.size(); i++) {
    if (list.get(i) == 2) list.remove(i);
}
System.out.println(list);`,
    options: ["[3]", "[2, 3]", "[]", "Ném IndexOutOfBoundsException"],
    answer: 1,
    explain: "Bẫy kinh điển! Khi i=0 xóa số 2 đầu tiên, số 2 thứ hai dồn về index 0 ([2, 3]); vòng for tăng i lên 1 -> kiểm tra phần tử ở index 1 (là số 3) nên BỎ SÓT số 2 thứ hai -> kết quả [2, 3]!",
    ref: "Chương 4 · ArrayList.remove dời chỉ số (Slide 13)"
  },
  {
    id: "c4_28", ch: 4, kind: "code", diff: "hard",
    prompt: "Bẫy kích thước mảng bằng 0 hoặc số âm: Hai lệnh dưới đây chạy ra sao?",
    code: `int[] a = new int[0];   // (1)
int[] b = new int[-3];  // (2)`,
    options: [
      "Cả (1) và (2) đều lỗi biên dịch",
      "(1) hợp lệ (mảng rỗng độ dài 0); (2) biên dịch qua nhưng ném NegativeArraySizeException lúc chạy!",
      "Cả (1) và (2) đều chạy bình thường",
      "(1) ném ngoại lệ; (2) hợp lệ"
    ],
    answer: 1,
    explain: "Java cho phép tạo mảng độ dài 0 (`new int[0]`). Còn kích thước âm không bị bắt lúc biên dịch nhưng sẽ ném `NegativeArraySizeException` lúc runtime!",
    ref: "Chương 4 · Cấp phát bộ nhớ mảng"
  },
  {
    id: "c4_29", ch: 4, kind: "theory", diff: "medium",
    prompt: "Trong Slide 15 Chương 4, hai phương thức chuyển đổi tường minh giữa `int` và `Integer` (trước khi có Autoboxing/Unboxing) là gì?",
    options: [
      "Integer.valueOf(a) và a.intValue()",
      "Integer.toString(a) và a.toInt()",
      "Integer.box(a) và a.unbox()",
      "Integer.newInt(a) và a.getInt()"
    ],
    answer: 0,
    explain: "Slide 15 Chương 4: Đóng gói tường minh dùng `Integer.valueOf(a)` và mở gói tường minh dùng `a.intValue()`.",
    ref: "Chương 4 · Autoboxing & Unboxing (Slide 15)"
  },
  {
    id: "c4_30", ch: 4, kind: "code", diff: "hard",
    prompt: "Bẫy khởi tạo mảng nặc danh (anonymous array) truyền vào `Arrays.equals`: Đoạn code sau in ra gì?",
    code: `int[] a = {3, 1, 2};
Arrays.sort(a);
System.out.println(Arrays.equals(a, new int[]{1, 2, 3}));`,
    options: ["true", "false", "Lỗi biên dịch", "Ném NullPointerException"],
    answer: 0,
    explain: "Sau `Arrays.sort(a)`, mảng a trở thành `{1, 2, 3}`. So sánh với mảng nặc danh `new int[]{1, 2, 3}` bằng `Arrays.equals` trả về `true`!",
    ref: "Chương 4 · Arrays.sort & Arrays.equals (Slide 8)"
  },

  // ==================== CHƯƠNG 5 (+10 CÂU -> 30 CÂU) ====================
  {
    id: "c5_21", ch: 5, kind: "code", diff: "easy",
    prompt: "Theo ví dụ trên Slide 6 Chương 5, đoạn code chuyển mảng `char` sang `String` sau in ra chuỗi nào?",
    code: `char[] ch = {'s', 't', 'r', 'i', 'n', 'g', 's'};
String s = new String(ch);
System.out.println(s);`,
    options: ["strings", "[s, t, r, i, n, g, s]", "Lỗi biên dịch", "7"],
    answer: 0,
    explain: "Slide 6 Chương 5: Constructor `new String(char[])` ghép toàn bộ ký tự trong mảng thành chuỗi \"strings\".",
    ref: "Chương 5 · Khởi tạo String từ mảng char (Slide 6)"
  },
  {
    id: "c5_22", ch: 5, kind: "code", diff: "medium",
    prompt: "Phân biệt `replace(char, char)` và `replace(CharSequence, CharSequence)` (Slide 10 Chương 5): Đoạn code sau in ra gì?",
    code: `String s = "java is fun, java is cool";
System.out.println(s.replace("java", "OOP"));`,
    options: ["OOP is fun, java is cool", "OOP is fun, OOP is cool", "java is fun, OOP is cool", "Lỗi biên dịch"],
    answer: 1,
    explain: "Slide 10: `replace()` thay thế TẤT CẢ các lần xuất hiện của chuỗi cũ bằng chuỗi mới (khác với `replaceFirst()` chỉ thay lần đầu) -> \"OOP is fun, OOP is cool\".",
    ref: "Chương 5 · Phương thức replace (Slide 10)"
  },
  {
    id: "c5_23", ch: 5, kind: "code", diff: "hard",
    prompt: "Bẫy phương thức `contains()` và phân biệt hoa/thường: Đoạn code sau in ra gì?",
    code: `String s = "Da Nang VKU";
System.out.println(s.contains("vku") + " " + s.toLowerCase().contains("vku"));`,
    options: ["true true", "false true", "true false", "false false"],
    answer: 1,
    explain: "`contains()` phân biệt chữ hoa/thường: \"Da Nang VKU\" không chứa \"vku\" (false); sau khi chuyển về chữ thường `.toLowerCase()` thì chứa \"vku\" (true)!",
    ref: "Chương 5 · contains & toLowerCase (Slide 10–11)"
  },
  {
    id: "c5_24", ch: 5, kind: "code", diff: "hard",
    prompt: "Bẫy phương thức `intern()` đưa chuỗi từ Heap về String Constant Pool: Đoạn code sau in ra gì?",
    code: `String s1 = "Welcome";
String s2 = new String("Welcome").intern();
System.out.println(s1 == s2);`,
    options: ["false", "true", "Lỗi biên dịch", "Ném NullPointerException"],
    answer: 1,
    explain: "`intern()` trả về tham chiếu của chuỗi tương ứng nằm trong String Constant Pool -> s1 và s2 trỏ về CÙNG 1 đối tượng trong Pool -> `s1 == s2` là `true`!",
    ref: "Chương 5 · String Constant Pool (Slide 5–6)"
  },
  {
    id: "c5_25", ch: 5, kind: "code", diff: "hard",
    prompt: "Bẫy `substring(start, end)` khi `start == end` và khi `start > end`: Điều gì xảy ra?",
    code: `String s = "Hello";
System.out.println("[" + s.substring(2, 2) + "]"); // (1)
System.out.println(s.substring(3, 1));             // (2)`,
    options: [
      "(1) in [] (chuỗi rỗng); (2) ném StringIndexOutOfBoundsException",
      "(1) in [l]; (2) in [el]",
      "Cả (1) và (2) đều in []",
      "Cả (1) và (2) đều lỗi biên dịch"
    ],
    answer: 0,
    explain: "Khi `start == end` (và hợp lệ <= length), `substring(2, 2)` trả về chuỗi rỗng \"\". Khi `start > end`, Java ném `StringIndexOutOfBoundsException`!",
    ref: "Chương 5 · Phương thức substring (Slide 9)"
  },
  {
    id: "c5_26", ch: 5, kind: "code", diff: "hard",
    prompt: "Bẫy nối chuỗi với `null`: Khác biệt giữa toán tử `+` và phương thức `concat()` trên giá trị `null`?",
    code: `String a = "Hi ";
String b = null;
System.out.println(a + b);        // (1)
System.out.println(a.concat(b));  // (2)`,
    options: [
      "(1) in 'Hi null'; (2) ném NullPointerException!",
      "Cả (1) và (2) đều in 'Hi null'",
      "Cả (1) và (2) đều ném NullPointerException",
      "(1) in 'Hi '; (2) in 'Hi null'"
    ],
    answer: 0,
    explain: "Cực đánh đố! Toán tử `+` tự chuyển `null` thành chuỗi \"null\" -> in \"Hi null\". Còn `a.concat(null)` gọi `b.length()` bên trong -> ném `NullPointerException`!",
    ref: "Chương 5 · Toán tử + vs concat() (Slide 8)"
  },
  {
    id: "c5_27", ch: 5, kind: "code", diff: "medium",
    prompt: "Đoạn code `String.join()` và `String.format()` (Slide 8) sau in ra chuỗi nào?",
    code: `String res = String.join("-", "2026", "12", "01");
System.out.println(res);`,
    options: ["20261201", "2026-12-01", "-2026-12-01-", "Lỗi biên dịch"],
    answer: 1,
    explain: "`String.join(delimiter, elements...)` nối các chuỗi con với dấu phân cách nằm giữa chúng -> \"2026-12-01\".",
    ref: "Chương 5 · Các phương thức nối chuỗi (Slide 8)"
  },
  {
    id: "c5_28", ch: 5, kind: "code", diff: "hard",
    prompt: "Bẫy `capacity()` vs `length()` của `StringBuilder` (Slide 13): Đoạn code sau in ra gì?",
    code: `StringBuilder sb = new StringBuilder("Java");
System.out.println(sb.length() + " " + sb.capacity());`,
    options: ["4 4", "4 16", "4 20", "16 20"],
    answer: 2,
    explain: "Khi khởi tạo `new StringBuilder(\"Java\")`, độ dài `length()` là 4, còn `capacity()` được cấp mặc định bằng `16 + str.length() = 16 + 4 = 20`!",
    ref: "Chương 5 · Constructor StringBuilder (Slide 13)"
  },
  {
    id: "c5_29", ch: 5, kind: "code", diff: "medium",
    prompt: "Biểu thức Regex kiểm tra định dạng ngày sinh `dd/MM/yyyy` (Slide 16): Mẫu nào sau đây khớp với \"01/12/2026\"?",
    options: [
      "\"\\\\d{2}/\\\\d{2}/\\\\d{4}\"",
      "\"\\\\d{4}/\\\\d{2}/\\\\d{2}\"",
      "\"[a-z]{2}/[a-z]{2}/[0-9]{4}\"",
      "\"\\\\d{2}-\\\\d{2}-\\\\d{4}\""
    ],
    answer: 0,
    explain: "Đúng 2 chữ số (`\\d{2}`), dấu `/`, đúng 2 chữ số (`\\d{2}`), dấu `/`, đúng 4 chữ số (`\\d{4}`).",
    ref: "Chương 5 · Bài thực hành Regex (Slide 16)"
  },
  {
    id: "c5_30", ch: 5, kind: "code", diff: "hard",
    prompt: "Bẫy `PatternSyntaxException` trong gói `java.util.regex` (Slide 15): Khi nào ngoại lệ này bị ném ra?",
    options: [
      "Khi chuỗi đầu vào không khớp với biểu thức chính quy",
      "Khi cú pháp biểu thức chính quy truyền vào `Pattern.compile(regex)` bị sai (ví dụ thiếu dấu đóng ngoặc `\"[0-9\"`)",
      "Khi chuỗi đầu vào bằng null",
      "Khi dùng `StringBuilder`"
    ],
    answer: 1,
    explain: "Nếu chuỗi không khớp, `matcher.matches()` chỉ trả về `false`. Chỉ khi bản thân chuỗi mẫu Regex sai cú pháp (vd `\"[a-z\"`) thì `Pattern.compile()` mới ném `PatternSyntaxException`!",
    ref: "Chương 5 · PatternSyntaxException (Slide 15)"
  },

  // ==================== CHƯƠNG 6 (+10 CÂU -> 30 CÂU) ====================
  {
    id: "c6_21", ch: 6, kind: "theory", diff: "easy",
    prompt: "Theo Slide 4 Chương 6, ví dụ nào sau đây minh họa cho một đối tượng mang tính chất LOGIC (không phải vật lý)?",
    options: ["Cây bút chì", "Quả táo", "Cuốn sách", "Ngân hàng (BANK)"],
    answer: 3,
    explain: "Slide 4 Chương 6 phân biệt đối tượng vật lý (bút chì, quả táo, cuốn sách) và đối tượng logic (Ngân hàng / BANK).",
    ref: "Chương 6 · Đối tượng vật lý & logic (Slide 4)"
  },
  {
    id: "c6_22", ch: 6, kind: "code", diff: "hard",
    prompt: "Bẫy giá trị mặc định của thuộc tính (instance variable) vs biến tham chiếu chưa khởi tạo: Đoạn code sau in ra gì?",
    code: `class Person {
    String name;
    int age;
    boolean active;
}
// main: Person p = new Person();
// System.out.println(p.name + "-" + p.age + "-" + p.active);`,
    options: ["null-0-false", "\"\"-0-false", "null-0-true", "Lỗi biên dịch vì chưa gán giá trị"],
    answer: 0,
    explain: "Thuộc tính (instance fields) luôn tự nhận giá trị mặc định: String/Object -> `null`, int -> `0`, boolean -> `false`.",
    ref: "Chương 6 · Constructor mặc định & fields (Slide 8)"
  },
  {
    id: "c6_23", ch: 6, kind: "code", diff: "hard",
    prompt: "Bẫy gọi thuộc tính trên biến đối tượng chưa `new`: Điều gì xảy ra với đoạn code sau?",
    code: `class Student { String name; }
public class Test {
    public static void main(String[] args) {
        Student s;
        System.out.println(s.name);
    }
}`,
    options: [
      "In ra null",
      "Lỗi biên dịch vì biến local 's' chưa được khởi tạo (not initialized)",
      "Ném NullPointerException lúc chạy",
      "Tự động gọi new Student()"
    ],
    answer: 1,
    explain: "Phân biệt rõ: Nếu viết `Student s = null; s.name` -> ném `NullPointerException` lúc chạy. Nhưng viết `Student s;` (chưa gán gì cả trong main) -> LỖI BIÊN DỊCH!",
    ref: "Chương 6 + Chương 1 · Biến local vs NullPointerException"
  },
  {
    id: "c6_24", ch: 6, kind: "code", diff: "hard",
    prompt: "Bẫy so sánh 2 đối tượng cùng nội dung bằng toán tử `==`: Đoạn code sau in ra gì?",
    code: `class Point {
    int x;
    Point(int x) { this.x = x; }
}
// main:
// Point p1 = new Point(5);
// Point p2 = new Point(5);
// System.out.println((p1 == p2) + " " + p1.equals(p2));`,
    options: ["false true", "true true", "false false", "true false"],
    answer: 2,
    explain: "Cực đánh đố! `p1` và `p2` là 2 đối tượng riêng biệt trên Heap -> `p1 == p2` là `false`. Lớp `Point` CHƯA override `equals()` của `Object` nên `p1.equals(p2)` cũng so sánh địa chỉ -> `false` luôn!",
    ref: "Chương 6 · Định danh (Identity) của Object"
  },
  {
    id: "c6_25", ch: 6, kind: "code", diff: "medium",
    prompt: "Khởi tạo dữ liệu đối tượng qua 3 cách (Slide 6): Đoạn code nào khởi tạo dữ liệu qua PHƯƠNG THỨC (method)?",
    options: [
      "s.name = \"An\";",
      "s.setName(\"An\");",
      "Student s = new Student(\"An\");",
      "static String name = \"An\";"
    ],
    answer: 1,
    explain: "Slide 6: 3 cách khởi tạo gồm (1) qua biến tham chiếu `s.name = ...`, (2) qua phương thức `s.setName(...)`, (3) qua hàm dựng `new Student(...)`.",
    ref: "Chương 6 · 3 cách khởi tạo đối tượng (Slide 6)"
  },
  {
    id: "c6_26", ch: 6, kind: "code", diff: "hard",
    prompt: "Bẫy biến `static` trong lớp bị sửa từ 1 đối tượng: Đoạn code sau in ra gì?",
    code: `class Config {
    static int rate = 10;
}
// main:
// Config c1 = new Config();
// Config c2 = new Config();
// c1.rate = 25;
// System.out.println(c2.rate + " " + Config.rate);`,
    options: ["10 10", "10 25", "25 25", "Lỗi biên dịch vì không được sửa biến static qua c1"],
    answer: 2,
    explain: "Biến `static` chỉ có 1 bản duy nhất cho toàn lớp. Sửa qua `c1.rate = 25` làm thay đổi giá trị chung của cả `c2.rate` và `Config.rate` -> \"25 25\".",
    ref: "Chương 6 · Biến static (Slide 9)"
  },
  {
    id: "c6_27", ch: 6, kind: "code", diff: "hard",
    prompt: "Bẫy `final` trên biến tham chiếu đối tượng: Đoạn code sau biên dịch ra sao?",
    code: `class Box { int v = 1; }
// main:
// final Box b = new Box();
// b.v = 99;           // (1)
// b = new Box();      // (2)`,
    options: [
      "Cả (1) và (2) đều lỗi biên dịch",
      "(1) HỢP LỆ (được sửa thuộc tính bên trong đối tượng), còn (2) LỖI BIÊN DỊCH (không được trỏ biến final sang đối tượng mới!)",
      "(1) lỗi biên dịch; (2) hợp lệ",
      "Cả (1) và (2) đều hợp lệ"
    ],
    answer: 1,
    explain: "Siêu hay! `final` trên biến tham chiếu chỉ khóa ĐỊA CHỈ mà biến `b` trỏ tới (cấm gán `b = ...`), KHÔNG làm bất biến các thuộc tính bên trong đối tượng `b.v`!",
    ref: "Chương 6 · Biến tham chiếu final"
  },
  {
    id: "c6_28", ch: 6, kind: "code", diff: "medium",
    prompt: "Đoạn code nạp chồng Constructor phân biệt theo kiểu tham số sau in ra gì?",
    code: `class A {
    A(int x)    { System.out.print("int "); }
    A(double x) { System.out.print("double "); }
}
// main: new A(5); new A(5.0);`,
    options: ["int double ", "double double ", "int int ", "Lỗi biên dịch"],
    answer: 0,
    explain: "`5` là `int` gọi `A(int)`; `5.0` là `double` gọi `A(double)` -> in \"int double \".",
    ref: "Chương 6 · Nạp chồng Constructor (Slide 8)"
  },
  {
    id: "c6_29", ch: 6, kind: "code", diff: "hard",
    prompt: "Đoạn code trả về `this` để gọi chuỗi phương thức (Method Chaining): Kết quả in ra là bao nhiêu?",
    code: `class Calc {
    int val = 1;
    Calc add(int x) { this.val += x; return this; }
    Calc mul(int x) { this.val *= x; return this; }
}
// main: System.out.println(new Calc().add(3).mul(2).val);`,
    options: ["7", "8", "6", "Lỗi biên dịch"],
    answer: 1,
    explain: "Ban đầu val=1 -> add(3) thành 4 và trả về chính đối tượng đó -> mul(2) thành 8 -> in ra 8!",
    ref: "Chương 6 · Từ khóa this"
  },
  {
    id: "c6_30", ch: 6, kind: "theory", diff: "medium",
    prompt: "Trong một lớp Java, nếu viết `public class A { static int x = 1; }` thì biến `x` được khởi tạo vào thời điểm nào (Slide 9)?",
    options: [
      "Mỗi lần gọi từ khóa new A()",
      "Một lần duy nhất khi lớp A được JVM nạp vào bộ nhớ (class loading)",
      "Chỉ khi gọi hàm setter cho x",
      "Sau khi hàm main() kết thúc"
    ],
    answer: 1,
    explain: "Slide 9 Chương 6: Biến static chỉ được khởi tạo 1 lần duy nhất trong bộ nhớ khi chương trình nạp lớp.",
    ref: "Chương 6 · Biến static (Slide 9)"
  },

  // ==================== CHƯƠNG 7 (+10 CÂU -> 30 CÂU) ====================
  {
    id: "c7_21", ch: 7, kind: "code", diff: "medium",
    prompt: "Theo ví dụ trên Slide 8 Chương 7 (`double x = 0.1`), kết quả in ra của `NumberFormat.getCurrencyInstance().format(x)` và `NumberFormat.getPercentInstance().format(x)` (Locale US) là:",
    options: ["$0.10 và 10%", "0.1$ và 0.1%", "$10 và 100%", "0.10 và 10"],
    answer: 0,
    explain: "Slide 8 Chương 7 trích nguyên văn ví dụ Factory method: `currencyFormatter.format(0.1)` in `$0.10` và `percentFormatter.format(0.1)` in `10%`.",
    ref: "Chương 7 · Factory Method (Slide 8)"
  },
  {
    id: "c7_22", ch: 7, kind: "theory", diff: "easy",
    prompt: "Theo sơ đồ cây Package trên Slide 10 Chương 7, các lớp `System`, `ArrayList`, `Button` lần lượt thuộc 3 gói con nào của `java`?",
    options: [
      "java.lang, java.util, java.awt",
      "java.util, java.lang, java.sql",
      "java.io, java.util, java.net",
      "java.lang, java.io, java.swing"
    ],
    answer: 0,
    explain: "Slide 10 Chương 7: `java.lang` (System, String), `java.util` (ArrayList, Map), `java.awt` (Button).",
    ref: "Chương 7 · Cây Package chuẩn Java (Slide 10)"
  },
  {
    id: "c7_23", ch: 7, kind: "theory", diff: "easy",
    prompt: "Quy tắc đặt tên phương thức theo chuẩn Java trên Slide 4 Chương 7 là gì?",
    options: [
      "Đặt bằng danh từ, viết HOA toàn bộ",
      "Đặt bằng động từ, viết thường chữ cái đầu (camelCase)",
      "Phải trùng hoàn toàn với tên lớp",
      "Bắt đầu bằng chữ số"
    ],
    answer: 1,
    explain: "Slide 4 Chương 7: Phương thức được đặt tên bằng động từ, viết thường chữ cái đầu tiên (vd: `raiseSalary`, `getName`).",
    ref: "Chương 7 · Quy tắc đặt tên phương thức (Slide 4)"
  },
  {
    id: "c7_24", ch: 7, kind: "code", diff: "hard",
    prompt: "Lớp A nằm trong `package p1` có thuộc tính `int x = 10;` (phạm vi `default`). Lớp B nằm trong `package p2` kế thừa A (`class B extends A`). Bên trong B có truy cập được `x` không?",
    options: [
      "Có, vì B là lớp con của A",
      "KHÔNG — LỖI BIÊN DỊCH! Phạm vi default chỉ cho phép truy cập trong CÙNG package, dù là lớp con ở package khác vẫn bị chặn!",
      "Có, nếu gọi qua super.x",
      "Chỉ lỗi lúc chạy"
    ],
    answer: 1,
    explain: "Phân biệt sống còn giữa `default` và `protected`: Lớp con ở package khác truy cập được `protected`, nhưng TUYỆT ĐỐI KHÔNG truy cập được `default`!",
    ref: "Chương 7 · Bảng 4 Access Specifiers"
  },
  {
    id: "c7_25", ch: 7, kind: "code", diff: "hard",
    prompt: "Bẫy `LocalDate` là lớp BẤT BIẾN (immutable, Slide 12 Chương 7): Đoạn code sau in ra ngày nào?",
    code: `LocalDate d = LocalDate.of(2026, 12, 1);
d.plusDays(5);
System.out.println(d.getDayOfMonth());`,
    options: ["6", "1", "5", "Lỗi biên dịch"],
    answer: 1,
    explain: "Giống `String`, `LocalDate` là bất biến! `d.plusDays(5)` trả về đối tượng `LocalDate` mới (ngày 6) nhưng KHÔNG gán lại cho `d`, nên `d.getDayOfMonth()` vẫn là `1`!",
    ref: "Chương 7 · LocalDate (Slide 12)"
  },
  {
    id: "c7_26", ch: 7, kind: "code", diff: "hard",
    prompt: "Bẫy truyền mảng vào phương thức: Đoạn code sau in ra gì?",
    code: `static void modify(int[] arr) {
    arr[0] = 99;
    arr = new int[]{1, 2};
}
// main:
// int[] a = {5, 6};
// modify(a);
// System.out.println(a[0]);`,
    options: ["5", "99", "1", "0"],
    answer: 1,
    explain: "Pass-by-value of reference: `arr[0] = 99` sửa trực tiếp mảng `a` trên Heap -> 99. Lệnh `arr = new int[]{1, 2}` chỉ đổi biến tham chiếu cục bộ `arr`, không đổi `a` -> in ra 99!",
    ref: "Chương 7 · Truyền mảng vào phương thức"
  },
  {
    id: "c7_27", ch: 7, kind: "code", diff: "hard",
    prompt: "Bẫy Overload mơ hồ (Ambiguous method call): Chuyện gì xảy ra khi gọi `test(1, 2)`?",
    code: `static void test(int a, double b) { System.out.print("1"); }
static void test(double a, int b) { System.out.print("2"); }
// main: test(1, 2);`,
    options: ["In ra 1", "In ra 2", "Lỗi biên dịch: reference to test is ambiguous", "In ra 12"],
    answer: 2,
    explain: "Cả hai đối số (1, 2) đều là `int` và đều cần ép kiểu 1 lần sang `double` cho cả 2 hàm (độ khớp ngang nhau) -> trình biên dịch không chọn được -> lỗi `ambiguous`!",
    ref: "Chương 7 · Quy tắc chọn hàm Overload"
  },
  {
    id: "c7_28", ch: 7, kind: "code", diff: "medium",
    prompt: "Khi sử dụng tên đầy đủ (Fully Qualified Name — Slide 11) như `java.time.LocalDate.now()`, ta có cần viết lệnh `import java.time.LocalDate;` ở đầu file không?",
    options: [
      "Không cần viết lệnh import",
      "Vẫn bắt buộc phải viết import",
      "Chỉ không cần nếu đang ở gói java.lang",
      "Gây lỗi biên dịch"
    ],
    answer: 0,
    explain: "Slide 11 Chương 7: Cách thứ 3 để truy cập lớp từ package bên ngoài là dùng tên đầy đủ, không cần lệnh `import`.",
    ref: "Chương 7 · 3 cách truy cập Package (Slide 11)"
  },
  {
    id: "c7_29", ch: 7, kind: "code", diff: "hard",
    prompt: "Đệ quy cơ bản (liên hệ QuickSort & Method Call Stack): Hàm `f(4)` dưới đây trả về bao nhiêu?",
    code: `static int f(int n) {
    if (n <= 1) return 1;
    return n + f(n - 2);
}`,
    options: ["10", "7", "6", "StackOverflowError"],
    answer: 1,
    explain: "f(4) = 4 + f(2) = 4 + (2 + f(0)) = 4 + 2 + 1 = 7! (Chú ý điều kiện dừng `n <= 1` nên f(0) trả về 1, không bị lặp vô hạn).",
    ref: "Chương 7 · Gọi phương thức đệ quy"
  },
  {
    id: "c7_30", ch: 7, kind: "code", diff: "hard",
    prompt: "Một phương thức `void` có được phép chứa câu lệnh `return;` bên trong không?",
    code: `static void check(int x) {
    if (x < 0) return;
    System.out.print(x);
}`,
    options: [
      "Lỗi biên dịch vì hàm void không được dùng return",
      "Hợp lệ — dùng 'return;' trống để thoát sớm khỏi phương thức void",
      "Chỉ hợp lệ nếu viết 'return null;'",
      "Ném RuntimeException khi x < 0"
    ],
    answer: 1,
    explain: "Hàm `void` cấm trả về giá trị (`return 0;` lỗi), nhưng HOÀN TOÀN ĐƯỢC PHÉP dùng `return;` trống để kết thúc sớm phương thức!",
    ref: "Chương 7 · Lệnh return trong phương thức void"
  },

  // ==================== CHƯƠNG 8 (+10 CÂU -> 30 CÂU) ====================
  {
    id: "c8_21", ch: 8, kind: "theory", diff: "easy",
    prompt: "Theo sơ đồ phân cấp lớp trừu tượng trên Slide 14 Chương 8, mối quan hệ kế thừa nào là ĐÚNG?",
    options: [
      "Person (abstract) là cha của Employee và Student; Manager kế thừa Employee",
      "Manager là cha của Employee và Person",
      "Student kế thừa trực tiếp từ Manager",
      "Employee là interface còn Person là lớp final"
    ],
    answer: 0,
    explain: "Slide 14 Chương 8 vẽ rõ cây phân cấp: `Person` (abstract) -> `Employee`, `Student`; và `Employee` -> `Manager`.",
    ref: "Chương 8 · Sơ đồ phân cấp trừu tượng (Slide 14)"
  },
  {
    id: "c8_22", ch: 8, kind: "code", diff: "medium",
    prompt: "Theo bài thực hành cuối Chương 8 (Slide 19), lớp `Manager` kế thừa `Employee` có thêm hệ số `rate` và ghi đè `getSalary()` theo công thức `salary + salary * rate`. Nếu `salary = 1000`, `rate = 0.2`, gọi `Employee e = new Manager(..., 1000, 0.2); e.getSalary()` trả về:",
    options: ["1000.0", "1200.0", "200.0", "Lỗi biên dịch"],
    answer: 1,
    explain: "Nhờ Dynamic Binding (đa hình lúc chạy), `e.getSalary()` gọi bản ghi đè ở `Manager`: 1000 + 1000 * 0.2 = 1200.0!",
    ref: "Chương 8 · Bài thực hành Employee/Manager (Slide 19)"
  },
  {
    id: "c8_23", ch: 8, kind: "code", diff: "medium",
    prompt: "Theo mô hình Write-only class trên Slide 18 Chương 8 (chỉ có `setUniversity`, KHÔNG có `getUniversity`), câu lệnh nào gây LỖI BIÊN DỊCH?",
    code: `public class Student {
    private String university = "ABC";
    public void setUniversity(String u) { this.university = u; }
}
// Student a = new Student();
// a.setUniversity("VKU");                 // (1)
// System.out.println(a.getUniversity());  // (2)`,
    options: ["Chỉ (1)", "Chỉ (2) — Compile Time Error vì lớp chỉ ghi không có getter", "Cả (1) và (2)", "Không lỗi dòng nào"],
    answer: 1,
    explain: "Slide 18 Chương 8 minh họa 2 ví dụ song song: Read-only (chỉ getter -> gọi setter lỗi) và Write-only (chỉ setter -> gọi getter lỗi).",
    ref: "Chương 8 · Đóng gói Write-only (Slide 18)"
  },
  {
    id: "c8_24", ch: 8, kind: "code", diff: "hard",
    prompt: "Bẫy dùng cả `this(...)` và `super(...)` trong cùng một constructor lớp con: Đoạn code sau biên dịch ra sao?",
    code: `class A { A(int x) {} }
class B extends A {
    B() {
        super(1);
        this(2);
    }
    B(int y) { super(y); }
}`,
    options: [
      "Hợp lệ, chạy super(1) rồi this(2)",
      "LỖI BIÊN DỊCH vì cả super(...) và this(...) đều bắt buộc phải là câu lệnh đầu tiên -> không thể cùng có mặt trong 1 constructor!",
      "Chỉ lỗi lúc chạy",
      "Chạy được nếu đổi ngược thứ tự this(2) trước super(1)"
    ],
    answer: 1,
    explain: "Một constructor chỉ được chứa TỐI ĐA một lời gọi `super(...)` HOẶC `this(...)`, và nó bắt buộc đứng ở dòng đầu tiên!",
    ref: "Chương 8 · Quy tắc super() & this()"
  },
  {
    id: "c8_25", ch: 8, kind: "code", diff: "hard",
    prompt: "Bẫy ghi đè phương thức `private` của lớp cha: Đoạn code sau in ra gì?",
    code: `class P {
    private void secret() { System.out.print("P"); }
    void call() { secret(); }
}
class C extends P {
    public void secret() { System.out.print("C"); }
}
// main: P obj = new C(); obj.call();`,
    options: ["C", "P", "Lỗi biên dịch", "PC"],
    answer: 1,
    explain: "Siêu đánh đố! Phương thức `private` của lớp cha KHÔNG bao giờ được kế thừa và KHÔNG thể bị override. Hàm `secret()` ở C là một hàm hoàn toàn mới, nên `call()` trong P vẫn gọi `P.secret()` -> in \"P\"!",
    ref: "Chương 8 · Quy tắc Overriding với private"
  },
  {
    id: "c8_26", ch: 8, kind: "code", diff: "hard",
    prompt: "Bẫy gọi phương thức bị override ngay BÊN TRONG Constructor của lớp cha: Đoạn code sau in ra gì?",
    code: `class P {
    P() { show(); }
    void show() { System.out.print("P"); }
}
class C extends P {
    int x = 10;
    void show() { System.out.print(x); }
}
// main: new C();`,
    options: ["P", "10", "0", "Lỗi biên dịch"],
    answer: 2,
    explain: "Đỉnh cao đánh đố Java OOP! Constructor `P()` chạy TRƯỚC KHI `int x = 10` của `C` được gán giá trị (lúc này `x` mới là mặc định `0`). Nhờ Dynamic Binding, `show()` gọi bản của `C` và in ra `0`!",
    ref: "Chương 8 · Thứ tự khởi tạo & Dynamic Binding"
  },
  {
    id: "c8_27", ch: 8, kind: "code", diff: "hard",
    prompt: "Bẫy `Shape` Interface trên Slide 16 Chương 8: Khai báo nào sau đây là HỢP LỆ?",
    code: `// interface Shape { double area(); }
// class Circle implements Shape { public double area() { return 1; } }`,
    options: [
      "Shape s = new Shape();",
      "Shape s = new Circle();",
      "Circle c = new Shape();",
      "class MyShape extends Shape {}"
    ],
    answer: 1,
    explain: "Không thể `new Shape()` (interface không khởi tạo trực tiếp được), nhưng biến tham chiếu kiểu Interface (`Shape s`) hoàn toàn có thể trỏ tới đối tượng của lớp cài đặt nó (`new Circle()`)!",
    ref: "Chương 8 · Đa hình với Interface (Slide 15–16)"
  },
  {
    id: "c8_28", ch: 8, kind: "code", diff: "hard",
    prompt: "Bẫy Covariant Return Type (kiểu trả về đồng biến) khi Overriding: Đoạn code sau có biên dịch được không?",
    code: `class A {
    Object get() { return "A"; }
}
class B extends A {
    @Override
    String get() { return "B"; }
}`,
    options: [
      "Lỗi biên dịch vì khác kiểu trả về (Object vs String)",
      "HỢP LỆ — khi Overriding, lớp con được phép trả về kiểu LỚP CON của kiểu trả về ở lớp cha (String là con của Object)!",
      "Chỉ hợp lệ nếu String là lớp cha của Object",
      "Đây là Overloading"
    ],
    answer: 1,
    explain: "Từ Java 5+, Overriding hỗ trợ Covariant Return Type: kiểu trả về ở lớp con có thể là kiểu con (subclass) của kiểu trả về ở lớp cha (không áp dụng cho kiểu nguyên thủy!).",
    ref: "Chương 8 · Quy tắc nâng cao Overriding"
  },
  {
    id: "c8_29", ch: 8, kind: "code", diff: "medium",
    prompt: "Bẫy một lớp vừa `extends` một lớp vừa `implements` nhiều interface: Thứ tự từ khóa nào ĐÚNG?",
    options: [
      "class C implements I1, I2 extends A {}",
      "class C extends A implements I1, I2 {}",
      "class C extends A, I1, I2 {}",
      "class C implements A extends I1 {}"
    ],
    answer: 1,
    explain: "Trong khai báo lớp Java, `extends <1 lớp cha>` BẮT BUỘC phải viết TRƯỚC `implements <danh sách interface>`!",
    ref: "Chương 8 · Kế thừa kết hợp Interface (Slide 17)"
  },
  {
    id: "c8_30", ch: 8, kind: "code", diff: "hard",
    prompt: "Bẫy `super.super`: Nếu `C extends B` và `B extends A`, trong lớp `C` có thể viết `super.super.method()` để gọi thẳng hàm của ông nội `A` không?",
    options: [
      "Có, hoàn toàn hợp lệ",
      "KHÔNG — LỖI BIÊN DỊCH! Java không hỗ trợ cú pháp `super.super` vì vi phạm tính đóng gói",
      "Chỉ hợp lệ nếu method() là public",
      "Chỉ hợp lệ trong constructor"
    ],
    answer: 1,
    explain: "Java chỉ cho phép dùng `super` 1 cấp lên cha trực tiếp (`B`). Viết `super.super` là lỗi cú pháp biên dịch!",
    ref: "Chương 8 · Giới hạn từ khóa super"
  },

  // ==================== CHƯƠNG 9 (+10 CÂU -> 30 CÂU) ====================
  {
    id: "c9_21", ch: 9, kind: "theory", diff: "easy",
    prompt: "Theo sơ đồ khối trên Slide 9 Chương 9, điều gì xảy ra nếu một ngoại lệ bị ném ra trong `try` nhưng KHÔNG được xử lý (`is handled? = no`)?",
    options: [
      "Chương trình tự động bỏ qua và chạy tiếp dòng sau try",
      "In ra mô tả ngoại lệ, in stack trace và kết thúc đột ngột chương trình (sau khi chạy finally nếu có)",
      "Biến ngoại lệ thành null",
      "Khởi động lại hàm main()"
    ],
    answer: 1,
    explain: "Slide 9 Chương 9: Nếu ngoại lệ không được xử lý (`no`), JVM in thông tin ngoại lệ + stack trace và chấm dứt chương trình.",
    ref: "Chương 9 · Luồng xử lý ngoại lệ (Slide 9)"
  },
  {
    id: "c9_22", ch: 9, kind: "theory", diff: "medium",
    prompt: "Trong 4 ngoại lệ sau đây (Slide 5 Chương 9), ngoại lệ nào là Checked Exception (trình biên dịch ép phải xử lý)?",
    options: [
      "CloneNotSupportedException",
      "NumberFormatException",
      "NullPointerException",
      "ArithmeticException"
    ],
    answer: 0,
    explain: "Slide 5 Chương 9 liệt kê `CloneNotSupportedException` cùng với `IOException`, `SQLException`, `ClassNotFoundException` trong nhóm Checked Exception!",
    ref: "Chương 9 · Phân loại Exception (Slide 5)"
  },
  {
    id: "c9_23", ch: 9, kind: "code", diff: "medium",
    prompt: "Đọc thông báo lỗi trích từ Slide 4 Chương 9: `Exception in thread \"main\" java.lang.ArithmeticException: / by zero at chuong9.Exception.main(Exception.java:6)`. Con số `6` có ý nghĩa gì?",
    options: [
      "Giá trị bị chia là 6",
      "Số dòng (line 6) trong file Exception.java nơi phát sinh ngoại lệ",
      "Chương trình chạy được 6 giây",
      "Có 6 ngoại lệ cùng xảy ra"
    ],
    answer: 1,
    explain: "Trong Stack Trace của Java, `(Exception.java:6)` cho biết chính xác tên file và số dòng lệnh (dòng 6) gây ra ngoại lệ để lập trình viên debug.",
    ref: "Chương 9 · Đọc Stack Trace (Slide 4)"
  },
  {
    id: "c9_24", ch: 9, kind: "code", diff: "hard",
    prompt: "Bẫy ném ngoại lệ mới BÊN TRONG khối `catch` hoặc `finally`: Đoạn code sau in ra gì?",
    code: `try {
    throw new ArithmeticException("E1");
} catch (ArithmeticException e) {
    System.out.print("C ");
    throw new NullPointerException("E2");
} finally {
    System.out.print("F ");
}`,
    options: [
      "Chỉ in 'C ' rồi sập với E2",
      "In 'C F ' rồi mới ném ra NullPointerException (E2)!",
      "In 'C F ' và kết thúc êm đẹp không có lỗi",
      "Lỗi biên dịch"
    ],
    answer: 1,
    explain: "Dù khối `catch` ném tiếp một ngoại lệ mới (E2), khối `finally` VẪN chạy trước khi E2 thoát ra ngoài -> in \"C F \" rồi mới ném E2!",
    ref: "Chương 9 · Khối finally khi catch ném lỗi"
  },
  {
    id: "c9_25", ch: 9, kind: "code", diff: "hard",
    prompt: "Bẫy `throw null;`: Điều gì xảy ra khi thực thi câu lệnh `throw null;`?",
    code: `try {
    throw null;
} catch (NullPointerException e) {
    System.out.println("Caught NPE");
}`,
    options: [
      "Lỗi biên dịch vì không thể throw null",
      "Biên dịch qua và ném ra NullPointerException -> in \"Caught NPE\"!",
      "Không có ngoại lệ nào xảy ra",
      "Ném ArithmeticException"
    ],
    answer: 1,
    explain: "Siêu đánh đố! Theo đặc tả Java, biểu thức `throw e;` nếu `e` đánh giá ra `null` thì JVM sẽ ném `NullPointerException` -> bị catch bắt và in \"Caught NPE\"!",
    ref: "Chương 9 · Từ khóa throw"
  },
  {
    id: "c9_26", ch: 9, kind: "code", diff: "hard",
    prompt: "Bẫy quy tắc Overriding kết hợp `throws` Checked Exception: Lớp con ghi đè phương thức không có `throws` ở lớp cha thì có được `throws IOException` không?",
    code: `class P { void read() {} }
class C extends P {
    @Override
    void read() throws java.io.IOException {}
}`,
    options: [
      "Hợp lệ",
      "LỖI BIÊN DỊCH! Phương thức ghi đè ở lớp con KHÔNG ĐƯỢC khai báo thêm Checked Exception mới hoặc rộng hơn lớp cha!",
      "Chỉ lỗi lúc chạy",
      "Hợp lệ nếu dùng public"
    ],
    answer: 1,
    explain: "Quy tắc kinh điển OOP + Exception: Khi Override, lớp con không được ném Checked Exception mới/rộng hơn lớp cha (nhưng ĐƯỢC ném Unchecked Exception như `RuntimeException` thoải mái!).",
    ref: "Chương 9 + Chương 8 · Overriding với throws"
  },
  {
    id: "c9_27", ch: 9, kind: "code", diff: "hard",
    prompt: "Tiếp nối câu trên: Nếu lớp con ghi đè và thêm `throws NullPointerException` (Unchecked) trong khi lớp cha không khai báo `throws`, có biên dịch được không?",
    code: `class P { void work() {} }
class C extends P {
    @Override
    void work() throws NullPointerException {}
}`,
    options: [
      "Lỗi biên dịch giống IOException",
      "HỢP LỆ hoàn toàn vì NullPointerException là Unchecked Exception!",
      "Chỉ hợp lệ nếu P là abstract",
      "Ném lỗi lúc chạy"
    ],
    answer: 1,
    explain: "Hạn chế của Overriding với `throws` CHỈ áp dụng cho Checked Exception; lớp con được quyền khai báo bất kỳ Unchecked Exception (`RuntimeException`) nào!",
    ref: "Chương 9 + Chương 8 · Overriding & Unchecked Exception"
  },
  {
    id: "c9_28", ch: 9, kind: "code", diff: "medium",
    prompt: "Truy vết kịch bản 2 (Slide 12 Chương 9): Khi lỗi xảy ra ở dòng 1 và ĐƯỢC bắt ở `catch`, đoạn code sau in ra chuỗi nào?",
    code: `try {
    System.out.print("1");
    int x = 10 / 0;
    System.out.print("2");
} catch (ArithmeticException e) {
    System.out.print("3");
} finally {
    System.out.print("4");
}
System.out.print("5");`,
    options: ["12345", "1345", "134", "145"],
    answer: 1,
    explain: "In 1 -> lỗi 10/0 (bỏ qua 2) -> vào catch in 3 -> vào finally in 4 -> chạy tiếp sau khối in 5 -> \"1345\".",
    ref: "Chương 9 · 3 kịch bản try-catch-finally (Slide 12)"
  },
  {
    id: "c9_29", ch: 9, kind: "code", diff: "hard",
    prompt: "Bẫy biến `e` trong cú pháp Multi-catch gộp `catch (A | B e)`: Bên trong khối catch đó có được gán lại `e = new ...` không?",
    code: `try {
    int a = 1 / 0;
} catch (ArithmeticException | NullPointerException e) {
    e = new ArithmeticException(); // Dòng này có hợp lệ?
}`,
    options: [
      "Hợp lệ bình thường",
      "LỖI BIÊN DỊCH! Trong multi-catch gộp `|`, tham số `e` mặc định là `final` (effectively final) nên không được gán lại!",
      "Chỉ lỗi lúc chạy",
      "Hợp lệ nếu bỏ từ khóa new"
    ],
    answer: 1,
    explain: "Khác với `catch` đơn thông thường, biến `e` trong multi-catch `catch (A | B e)` ngầm định là `final` -> gán lại `e = ...` bị trình biên dịch báo lỗi!",
    ref: "Chương 9 · Multi-catch nâng cao"
  },
  {
    id: "c9_30", ch: 9, kind: "code", diff: "medium",
    prompt: "Để tạo một lớp ngoại lệ tự định nghĩa `InformationException` (Slide 15 Chương 9) là **Unchecked Exception** (không bắt buộc `throws` ở mọi nơi gọi), lớp đó phải kế thừa từ đâu?",
    options: ["extends Exception", "extends RuntimeException", "extends Throwable", "extends Error"],
    answer: 1,
    explain: "Kế thừa `Exception` tạo Checked Exception; kế thừa `RuntimeException` tạo Unchecked Exception!",
    ref: "Chương 9 · Custom Exception (Slide 5, 15)"
  }
];
