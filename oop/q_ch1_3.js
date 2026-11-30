/* ==========================================================================
   Ngân hàng 60 câu Trắc nghiệm Java OOP — Chương 1, Chương 2, Chương 3 (20 câu/chương)
   ========================================================================== */

window.OOP_Q_CH1_3 = [
  // ==================== CHƯƠNG 1: TỔNG QUAN JAVA (20 CÂU) ====================
  {
    id: "c1_01", ch: 1, kind: "theory", diff: "easy",
    prompt: "Bộ phận nào sau đây CHỈ cung cấp môi trường để chạy ứng dụng Java (không chứa trình biên dịch javac)?",
    options: ["JDK", "JRE", "JVM", "Eclipse IDE"],
    answer: 1,
    explain: "JRE (Java Runtime Environment) = JVM + Thư viện chuẩn (rt.jar...), chỉ dùng để chạy file .class. Trình biên dịch javac nằm trong JDK.",
    ref: "Chương 1 · JVM, JRE, JDK (Slide 7–11)"
  },
  {
    id: "c1_02", ch: 1, kind: "theory", diff: "easy",
    prompt: "Khẩu hiệu \"Write Once, Run Anywhere!\" của Java đạt được nhờ cơ chế nào?",
    options: [
      "Biên dịch trực tiếp từ .java ra mã máy Windows",
      "Biên dịch .java thành mã bytecode (.class) và thực thi qua JVM trên từng hệ điều hành",
      "Chạy trực tiếp mã nguồn .java không cần biên dịch",
      "Chỉ hỗ trợ chạy trên trình duyệt web"
    ],
    answer: 1,
    explain: "Trình biên dịch javac tạo file bytecode (.class) độc lập nền tảng, sau đó JVM trên từng HĐH (Windows, Linux, macOS...) sẽ thông dịch và thực thi.",
    ref: "Chương 1 · Nguyên lý JVM (Slide 10)"
  },
  {
    id: "c1_03", ch: 1, kind: "theory", diff: "easy",
    prompt: "Trong các tên biến (identifier) sau, tên nào KHÔNG HỢP LỆ trong Java?",
    options: ["_total", "$price_2", "className", "1stValue"],
    answer: 3,
    explain: "Tên biến chỉ được bắt đầu bằng chữ cái, dấu gạch dưới (_) hoặc ký tự $. Tên '1stValue' bắt đầu bằng chữ số nên lỗi biên dịch.",
    ref: "Chương 1 · Quy tắc đặt tên biến (Slide 16)"
  },
  {
    id: "c1_04", ch: 1, kind: "code", diff: "hard",
    prompt: "Điều gì xảy ra khi biên dịch dòng khai báo sau trong Java?",
    code: `float f = 3.14;
System.out.println(f);`,
    options: ["In ra 3.14", "In ra 3.140000", "Lỗi biên dịch (possible lossy conversion from double to float)", "In ra 3"],
    answer: 2,
    explain: "Mọi hằng số thập phân như 3.14 trong Java mặc định có kiểu double (8 byte). Gán trực tiếp cho float (4 byte) mà không thêm hậu tố 'f' (3.14f) sẽ gây lỗi biên dịch!",
    ref: "Chương 1 · Kiểu nguyên thủy float vs double"
  },
  {
    id: "c1_05", ch: 1, kind: "code", diff: "hard",
    prompt: "Đoạn code cộng hai biến kiểu byte sau đây biên dịch ra sao?",
    code: `byte a = 10;
byte b = 20;
byte c = a + b;
System.out.println(c);`,
    options: ["In ra 30", "Lỗi biên dịch vì kết quả phép (a + b) tự nâng lên kiểu int", "In ra 0", "Ném ngoại lệ lúc chạy"],
    answer: 1,
    explain: "Bẫy kinh điển Java: Mọi phép toán số học trên byte, short hoặc char đều tự động nâng kiểu lên int! Do đó (a + b) có kiểu int, không thể gán thẳng vào byte c nếu không ép kiểu (byte)(a + b).",
    ref: "Chương 1 · Nâng kiểu số học (Numeric Promotion)"
  },
  {
    id: "c1_06", ch: 1, kind: "code", diff: "hard",
    prompt: "Khác biệt tinh vi giữa phép gán thường và toán tử gán kết hợp (+=): Đoạn code sau cho kết quả nào?",
    code: `byte b = 10;
b += 5;
System.out.println(b);`,
    options: ["Lỗi biên dịch giống như b = b + 5", "In ra 15", "In ra 10", "Ném ArithmeticException"],
    answer: 1,
    explain: "Cực đánh đố! Trong khi 'b = b + 5;' gây lỗi biên dịch, toán tử gán kết hợp 'b += 5;' được Java tự động ép kiểu ngầm thành 'b = (byte)(b + 5);' -> biên dịch hợp lệ và in ra 15!",
    ref: "Chương 1 · Toán tử gán kết hợp (+=)"
  },
  {
    id: "c1_07", ch: 1, kind: "code", diff: "medium",
    prompt: "Đoạn code toán tử tiền tố / hậu tố sau in ra giá trị nào?",
    code: `int a = 5;
int b = a++ + ++a + a--;
System.out.println(a + " " + b);`,
    options: ["6 19", "6 18", "7 19", "5 17"],
    answer: 0,
    explain: "Trái -> phải: a++ trả 5 (a=6); ++a tăng a=7 trả 7; a-- trả 7 (a=6). Vậy b = 5 + 7 + 7 = 19, và a cuối cùng = 6.",
    ref: "Chương 1 · Tiền tố & Hậu tố (Slide 17)"
  },
  {
    id: "c1_08", ch: 1, kind: "code", diff: "hard",
    prompt: "Bẫy toán tử ngắn mạch (&&) vs toán tử bit (&): Kết quả in ra là gì?",
    code: `int x = 5, y = 5;
boolean b1 = (x > 10) && (++x > 0);
boolean b2 = (y > 10) &  (++y > 0);
System.out.println(x + " " + y);`,
    options: ["5 5", "6 6", "5 6", "6 5"],
    answer: 2,
    explain: "Với '&&', vế trái (5 > 10) là false nên Java dừng ngay, bỏ qua ++x (x giữ nguyên 5). Với '&', cả hai vế đều được tính nên ++y chạy -> y = 6.",
    ref: "Chương 1 · Toán tử Logic vs Bit (Slide 17–18)"
  },
  {
    id: "c1_09", ch: 1, kind: "code", diff: "hard",
    prompt: "Tương tự với toán tử || và |: Đoạn code sau in ra giá trị nào?",
    code: `int x = 1, y = 1;
boolean b1 = (x == 1) || (++x == 2);
boolean b2 = (y == 1) |  (++y == 2);
System.out.println(x + " " + y);`,
    options: ["1 2", "2 2", "1 1", "2 1"],
    answer: 0,
    explain: "Với '||', vế trái (x == 1) đã là true nên bỏ qua vế phải (x = 1). Với '|', vế phải vẫn thực thi nên y tăng lên 2.",
    ref: "Chương 1 · Toán tử ngắn mạch || vs |"
  },
  {
    id: "c1_10", ch: 1, kind: "code", diff: "hard",
    prompt: "Biến local chưa khởi tạo vs biến instance: Đoạn code sau sẽ chạy ra sao?",
    code: `public class Test {
    int a;
    public static void main(String[] args) {
        int b;
        Test t = new Test();
        System.out.println(t.a + b);
    }
}`,
    options: ["In ra 0", "Lỗi biên dịch vì biến local 'b' chưa được khởi tạo", "Lỗi biên dịch vì biến 'a' chưa được khởi tạo", "In ra null"],
    answer: 1,
    explain: "Biến instance (t.a) có giá trị mặc định là 0, nhưng biến local (b) bên trong main() KHÔNG có giá trị mặc định -> dùng trước khi gán bị lỗi biên dịch!",
    ref: "Chương 1 · Biến local vs instance (Slide 15)"
  },
  {
    id: "c1_11", ch: 1, kind: "code", diff: "hard",
    prompt: "Kết quả của phép toán bit sau là bao nhiêu?",
    code: `int a = 5;  // 0101
int b = 3;  // 0011
System.out.println((a & b) + " " + (a | b) + " " + (a ^ b));`,
    options: ["1 7 6", "1 6 7", "0 7 6", "3 5 2"],
    answer: 0,
    explain: "5 = 0101, 3 = 0011. AND (a & b) = 0001 (1); OR (a | b) = 0111 (7); XOR (a ^ b) = 0110 (6).",
    ref: "Chương 1 · Toán tử Bit (Slide 18)"
  },
  {
    id: "c1_12", ch: 1, kind: "code", diff: "hard",
    prompt: "Kết quả của toán tử đảo bit (~) trên số nguyên int: System.out.println(~5); in ra bao nhiêu?",
    options: ["-5", "-6", "5", "4"],
    answer: 1,
    explain: "Theo biểu diễn bù 2 (two's complement) trong Java, công thức nhanh của đảo bit là ~n = -(n + 1). Do đó ~5 = -(5 + 1) = -6.",
    ref: "Chương 1 · Toán tử Bit ~ (Slide 18)"
  },
  {
    id: "c1_13", ch: 1, kind: "code", diff: "medium",
    prompt: "Kết quả của phép dịch bit trái và dịch bit phải có dấu sau là gì?",
    code: `System.out.println((4 << 2) + " " + (-8 >> 1));`,
    options: ["16 -4", "8 -4", "16 4", "16 -16"],
    answer: 0,
    explain: "4 << 2 tương đương 4 * 2^2 = 16. Phép >> là dịch phải GIỮ NGUYÊN DẤU số âm: -8 >> 1 = -4.",
    ref: "Chương 1 · Dịch chuyển bit << và >> (Slide 18)"
  },
  {
    id: "c1_14", ch: 1, kind: "theory", diff: "medium",
    prompt: "Khác biệt giữa toán tử dịch phải '>>' và '>>>' trong Java là gì?",
    options: [
      "Không có gì khác nhau",
      "'>>' giữ nguyên bit dấu (số âm vẫn âm); '>>>' luôn điền bit 0 vào bên trái (không dấu)",
      "'>>>' chỉ dùng cho kiểu double",
      "'>>' dịch sang trái còn '>>>' dịch sang phải"
    ],
    answer: 1,
    explain: "'>>' là signed right shift (giữ nguyên dấu số âm), còn '>>>' là unsigned right shift (luôn chèn 0 ở bit cao nhất, biến số âm thành số dương rất lớn).",
    ref: "Chương 1 · Bảng toán tử dịch chuyển (Slide 17–18)"
  },
  {
    id: "c1_15", ch: 1, kind: "code", diff: "medium",
    prompt: "Phép chia nguyên và chia lấy dư số âm trong Java: Đoạn code sau in ra gì?",
    code: `System.out.println((-7 / 2) + " " + (-7 % 2));`,
    options: ["-3 -1", "-4 1", "-3 1", "-4 -1"],
    answer: 0,
    explain: "Chia nguyên trong Java cắt về phía 0: -7 / 2 = -3. Phép % giữ dấu của số bị chia (vế trái): -7 % 2 = -1.",
    ref: "Chương 1 · Toán tử toán học"
  },
  {
    id: "c1_16", ch: 1, kind: "code", diff: "hard",
    prompt: "Bẫy ép kiểu số học với kiểu char: Đoạn code sau in ra kết quả nào?",
    code: `char c = 'A'; // mã Unicode 65
System.out.println(c + 1);
System.out.println((char)(c + 1));`,
    options: ["B và B", "66 và B", "A1 và B", "Lỗi biên dịch"],
    answer: 1,
    explain: "'A' là char (mã 65), khi cộng với 1 (int) thì char tự nâng lên int -> 65 + 1 = 66. Khi ép ngược về (char)66 thì in ra ký tự 'B'.",
    ref: "Chương 1 · Ép kiểu char & int"
  },
  {
    id: "c1_17", ch: 1, kind: "code", diff: "hard",
    prompt: "Bẫy tràn số (Integer Overflow) của kiểu byte (-128 đến 127): Đoạn code sau in ra gì?",
    code: `byte b = 127;
b++;
System.out.println(b);`,
    options: ["128", "-128", "0", "Ném ngoại lệ OverflowException"],
    answer: 1,
    explain: "Java không ném lỗi khi tràn số nguyên. Giá trị tối đa của byte là 127 (0111 1111); tăng thêm 1 sẽ vòng về giá trị nhỏ nhất là -128 (1000 0000)!",
    ref: "Chương 1 · Miền giá trị kiểu byte"
  },
  {
    id: "c1_18", ch: 1, kind: "theory", diff: "medium",
    prompt: "Theo bảng thứ tự ưu tiên toán tử (Slide 17), nhóm toán tử nào có độ ưu tiên CAO HƠN?",
    options: [
      "Toán tử gán (=) cao hơn toán tử 3 ngôi (?:)",
      "Toán tử logic (&&) cao hơn toán tử bit (&)",
      "Toán tử dịch bit (<<, >>) cao hơn toán tử quan hệ (<, >)",
      "Toán tử cộng (+) cao hơn toán tử nhân (*)"
    ],
    answer: 2,
    explain: "Thứ tự ưu tiên chuẩn: Hậu tố > Tiền tố > (* / %) > (+ -) > Dịch bit (<< >> >>>) > Quan hệ (< > <= >=) > (== !=) > Bit (& ^ |) > Logic (&& ||) > (?:) > Gán.",
    ref: "Chương 1 · Thứ tự ưu tiên toán tử (Slide 17)"
  },
  {
    id: "c1_19", ch: 1, kind: "code", diff: "medium",
    prompt: "Bẫy độ ưu tiên giữa phép cộng và toán tử 3 ngôi (?:): Kết quả in ra là gì?",
    code: `int a = 5;
System.out.println("KQ: " + (a > 3 ? a < 10 ? 1 : 2 : 3));`,
    options: ["KQ: 1", "KQ: 2", "KQ: 3", "Lỗi biên dịch"],
    answer: 0,
    explain: "Toán tử 3 ngôi lồng nhau kết hợp phải-sang-trái: a > 3 là true -> xét nhánh (a < 10 ? 1 : 2) -> 5 < 10 là true -> trả về 1.",
    ref: "Chương 1 · Toán tử 3 ngôi lồng nhau"
  },
  {
    id: "c1_20", ch: 1, kind: "theory", diff: "easy",
    prompt: "Để chạy lệnh 'javac' ở bất kỳ thư mục nào trong Command Prompt/PowerShell, cần cấu hình biến môi trường Path trỏ vào đâu?",
    options: ["Thư mục jdk/lib", "Thư mục jdk/bin", "Thư mục chứa file .java", "Thư mục gốc ổ C:"],
    answer: 1,
    explain: "Slide 12 & 21 Chương 1 nêu rõ: thiết lập biến môi trường Path trỏ đến thư mục jdk/bin (nơi chứa javac.exe và java.exe).",
    ref: "Chương 1 · 5 bước thực hiện chương trình Java (Slide 12)"
  },

  // ==================== CHƯƠNG 2: NHẬP XUẤT & ĐIỀU KHIỂN (20 CÂU) ====================
  {
    id: "c2_01", ch: 2, kind: "theory", diff: "easy",
    prompt: "Để đọc mật khẩu từ bàn phím mà không hiển thị ký tự ra màn hình (Slide 4), bài giảng khuyến nghị dùng lớp/phương thức nào?",
    options: ["Scanner.nextPassword()", "Console.readPassword()", "System.in.readSecret()", "PrintWriter.read()"],
    answer: 1,
    explain: "Slide 4 Chương 2 nêu rõ: Sử dụng phương thức readPassword() của lớp Console khi cần đọc mật khẩu.",
    ref: "Chương 2 · Nhập xuất Console (Slide 4)"
  },
  {
    id: "c2_02", ch: 2, kind: "theory", diff: "easy",
    prompt: "Sự khác biệt giữa Scanner.next() và Scanner.nextLine() là gì?",
    options: [
      "next() chỉ đọc một từ (dừng khi gặp khoảng trắng); nextLine() đọc trọn vẹn cả một dòng",
      "next() đọc số nguyên; nextLine() đọc số thực",
      "next() đọc cả dòng; nextLine() chỉ đọc 1 ký tự",
      "Hai phương thức hoạt động giống hệt nhau"
    ],
    answer: 0,
    explain: "Slide 5 Chương 2: next() đọc 1 token/từ cho đến khoảng trắng, còn nextLine() đọc toàn bộ dòng cho đến ký tự xuống dòng.",
    ref: "Chương 2 · Các phương thức Scanner (Slide 5)"
  },
  {
    id: "c2_03", ch: 2, kind: "code", diff: "medium",
    prompt: "Người dùng nhập \"18\" rồi nhấn Enter, sau đó nhập \"Tran Triet\". Đoạn code sau in ra gì?",
    code: `Scanner sc = new Scanner(System.in);
int age = sc.nextInt();
String name = sc.nextLine();
System.out.println(age + "-" + name);`,
    options: ["18-Tran Triet", "18-", "18-Tran", "Lỗi RuntimeException"],
    answer: 1,
    explain: "Bẫy trôi lệnh Scanner: nextInt() để lại ký tự '\\n' trong bộ đệm; nextLine() đọc ngay '\\n' đó và trả về chuỗi rỗng \"\" -> in ra \"18-\".",
    ref: "Chương 2 · Bẫy trôi lệnh Scanner"
  },
  {
    id: "c2_04", ch: 2, kind: "code", diff: "medium",
    prompt: "Người dùng gõ \"VKU Da Nang\" rồi Enter. Đoạn code sau in ra gì?",
    code: `Scanner sc = new Scanner(System.in);
String a = sc.next();
String b = sc.nextLine();
System.out.println("[" + a + "][" + b + "]");`,
    options: ["[VKU][Da Nang]", "[VKU][ Da Nang]", "[VKU Da Nang][]", "[VKU][Da]"],
    answer: 1,
    explain: "Cực tinh vi! sc.next() đọc \"VKU\" và DỪNG NGAY TRƯỚC dấu cách! Do đó sc.nextLine() đọc phần còn lại tính cả dấu cách đầu tiên -> \" Da Nang\".",
    ref: "Chương 2 · Scanner next() vs nextLine()"
  },
  {
    id: "c2_05", ch: 2, kind: "theory", diff: "medium",
    prompt: "Khi mở tập tin bằng new Scanner(Paths.get(\"myfile.txt\"), \"UTF-8\") hoặc new PrintWriter(\"myfile.txt\", \"UTF-8\"), trình biên dịch yêu cầu điều gì?",
    options: [
      "Không cần xử lý gì thêm",
      "Bắt buộc phải xử lý ngoại lệ (try-catch hoặc throws IOException/FileNotFoundException)",
      "Phải đặt trong vòng lặp while",
      "Chỉ chạy được trên Linux"
    ],
    answer: 1,
    explain: "Slide 7 Chương 2 nhấn mạnh: Đọc và ghi tập tin bằng Scanner(Paths.get(...)) và PrintWriter đều bắt buộc phải bắt lỗi ngoại lệ (Checked Exception).",
    ref: "Chương 2 · Đọc ghi tập tin (Slide 7)"
  },
  {
    id: "c2_06", ch: 2, kind: "code", diff: "easy",
    prompt: "Câu lệnh System.out.printf(\"%05d\", 42); in ra chuỗi nào?",
    options: ["42000", "00042", "   42", "42.000"],
    answer: 1,
    explain: "Cờ '0' trong %05d đệm các chữ số 0 vào bên trái cho đủ độ rộng 5 ký tự -> \"00042\".",
    ref: "Chương 2 · Định dạng printf (Slide 6)"
  },
  {
    id: "c2_07", ch: 2, kind: "code", diff: "medium",
    prompt: "Câu lệnh System.out.printf(\"%,.2f\", 12345.678); in ra kết quả nào (theo Locale US/chuẩn slide)?",
    options: ["12345.67", "12,345.68", "12,345.67", "12345.68"],
    answer: 1,
    explain: "Cờ ',' thêm dấu phân cách hàng nghìn, và '.2f' làm tròn 2 chữ số thập phân (678 -> 68) -> \"12,345.68\".",
    ref: "Chương 2 · Các cờ định dạng printf (Slide 6)"
  },
  {
    id: "c2_08", ch: 2, kind: "code", diff: "hard",
    prompt: "Bẫy điều kiện if với phép gán: Đoạn code nào sau đây BIÊN DỊCH THÀNH CÔNG trong Java?",
    code: `// (1) int x = 0; if (x = 1) {}
// (2) boolean b = false; if (b = true) {}
// (3) int y = 5; if (y) {}`,
    options: ["Chỉ (1)", "Chỉ (2)", "Cả (1) và (2)", "Cả (2) và (3)"],
    answer: 1,
    explain: "Cực đánh đố! (1) và (3) lỗi biên dịch vì biểu thức trả về int. Riêng (2) 'b = true' gán true cho b VÀ bản thân biểu thức gán trả về kiểu boolean (true) nên biên dịch hợp lệ!",
    ref: "Chương 2 · Điều kiện boolean trong if"
  },
  {
    id: "c2_09", ch: 2, kind: "code", diff: "hard",
    prompt: "Bẫy Dangling else (thiếu dấu ngoặc nhọn {}): Đoạn code sau in ra gì?",
    code: `int x = 5, y = 10;
if (x > 10)
    if (y > 5)
        System.out.println("A");
else
    System.out.println("B");`,
    options: ["B", "A", "Không in ra gì", "Lỗi biên dịch"],
    answer: 2,
    explain: "Bẫy kinh điển! Dù 'else' được thụt lề thẳng hàng với 'if (x > 10)', trình biên dịch Java LUÔN ghép 'else' với 'if' gần nhất chưa có else (là 'if (y > 5)'). Vì x > 10 là false nên toàn bộ khối bên trong bị bỏ qua -> không in gì!",
    ref: "Chương 2 · if lồng nhau & khối lệnh"
  },
  {
    id: "c2_10", ch: 2, kind: "code", diff: "hard",
    prompt: "Bẫy dấu chấm phẩy ';' sau lệnh if: Đoạn code sau in ra gì?",
    code: `int a = 3;
if (a > 10); {
    System.out.println("Hello");
}`,
    options: ["Không in ra gì", "Hello", "Lỗi biên dịch", "In ra 3"],
    answer: 1,
    explain: "Dấu ';' ngay sau if (a > 10) tạo ra một câu lệnh rỗng! Khối { System.out.println(\"Hello\"); } trở thành một khối lệnh độc lập phía sau if nên LUÔN được thực thi -> in ra Hello!",
    ref: "Chương 2 · Câu lệnh và khối lệnh (Slide 8–10)"
  },
  {
    id: "c2_11", ch: 2, kind: "theory", diff: "easy",
    prompt: "Tập hợp các kiểu dữ liệu nào sau đây ĐỀU hợp lệ cho biểu thức của câu lệnh switch-case trong Java?",
    options: [
      "int, char, String, enum",
      "int, long, float, double",
      "boolean, byte, short, char",
      "double, String, boolean, int"
    ],
    answer: 0,
    explain: "Slide 14 Chương 2: switch hỗ trợ số nguyên (byte, short, int, char), String và enum. Cấm double, float, long, boolean.",
    ref: "Chương 2 · Kiểu dữ liệu trong switch (Slide 14)"
  },
  {
    id: "c2_12", ch: 2, kind: "code", diff: "hard",
    prompt: "Bẫy Fall-through khi default nằm ở GIỮA switch: Đoạn code sau in ra gì?",
    code: `int k = 5;
switch (k) {
    case 1: System.out.print("1"); break;
    default: System.out.print("D");
    case 2: System.out.print("2");
    case 3: System.out.print("3"); break;
}`,
    options: ["D", "D23", "Lỗi biên dịch vì default phải đặt ở cuối cùng", "Không in gì"],
    answer: 1,
    explain: "Trong Java, default có thể đặt ở bất kỳ đâu trong switch! Vì k=5 không khớp case nào nên nhảy vào default in 'D', không có break nên trôi tiếp qua case 2 ('2') và case 3 ('3') rồi mới gặp break -> \"D23\".",
    ref: "Chương 2 · switch-case & default"
  },
  {
    id: "c2_13", ch: 2, kind: "code", diff: "hard",
    prompt: "Đoạn switch-case sau có biên dịch được không?",
    code: `int x = 2;
int y = 2;
switch (x) {
    case 1: System.out.println("One"); break;
    case y: System.out.println("Two"); break;
}`,
    options: [
      "Biên dịch thành công và in ra Two",
      "Lỗi biên dịch vì nhãn 'case y' không phải là hằng số biên dịch (final constant)",
      "Không in ra gì",
      "Ném RuntimeException"
    ],
    answer: 1,
    explain: "Nhãn sau 'case' BẮT BUỘC phải là hằng số biết ngay lúc biên dịch (như literal 2 hoặc 'final int y = 2;'). Biến thường 'int y = 2;' gây lỗi biên dịch!",
    ref: "Chương 2 · Quy tắc nhãn case trong switch"
  },
  {
    id: "c2_14", ch: 2, kind: "code", diff: "hard",
    prompt: "Điều gì xảy ra khi biến String trong switch bị null?",
    code: `String s = null;
switch (s) {
    case "A": System.out.println("A"); break;
    default: System.out.println("Default");
}`,
    options: ["In ra Default", "Lỗi biên dịch", "Ném NullPointerException lúc chạy", "Không in gì"],
    answer: 2,
    explain: "Bẫy cực hay! switch trên String gọi ngầm s.hashCode() và s.equals(), nên nếu s là null sẽ ném NullPointerException lúc chạy (KHÔNG nhảy vào default!).",
    ref: "Chương 2 · switch với String"
  },
  {
    id: "c2_15", ch: 2, kind: "code", diff: "medium",
    prompt: "Biểu thức điều kiện thang else-if sau in ra kết quả nào khi score = 8.5?",
    code: `double score = 8.5;
if (score >= 5.0) System.out.print("TB");
else if (score >= 7.0) System.out.print("Kha");
else if (score >= 8.0) System.out.print("Gioi");`,
    options: ["Gioi", "TBKhaGioi", "TB", "Kha"],
    answer: 2,
    explain: "Bẫy thứ tự điều kiện! Thang else-if dừng ngay ở nhánh ĐẦU TIÊN đúng. Vì 8.5 >= 5.0 đúng ngay nhánh đầu tiên -> in \"TB\" và bỏ qua mọi nhánh sau!",
    ref: "Chương 2 · Thang else-if (Slide 12)"
  },
  {
    id: "c2_16", ch: 2, kind: "theory", diff: "medium",
    prompt: "Phương thức nào của lớp Scanner dùng để kiểm tra xem đầu vào tiếp theo có phải là một số nguyên hợp lệ hay không trước khi đọc?",
    options: ["isInt()", "checkInt()", "hasNextInt()", "nextIntValid()"],
    answer: 2,
    explain: "Slide 5 Chương 2 liệt kê 3 hàm kiểm tra: hasNext(), hasNextInt(), hasNextDouble() giúp tránh InputMismatchException khi nhập sai kiểu.",
    ref: "Chương 2 · Các phương thức Scanner (Slide 5)"
  },
  {
    id: "c2_17", ch: 2, kind: "code", diff: "hard",
    prompt: "Đoạn code switch dùng kiểu byte sau bị lỗi ở đâu?",
    code: `byte b = 10;
switch (b) {
    case 10: System.out.println("Ten"); break;
    case 130: System.out.println("Big"); break;
}`,
    options: [
      "Không có lỗi, in ra Ten",
      "Lỗi biên dịch ở 'case 130' vì 130 vượt quá miền giá trị của kiểu byte (-128..127)",
      "Lỗi biên dịch vì switch không hỗ trợ byte",
      "Ném ArithmeticException"
    ],
    answer: 1,
    explain: "Mọi nhãn case phải nằm gọn trong miền giá trị của kiểu biến trong switch. Vì b là byte (-128..127), nhãn 130 vượt miền -> lỗi biên dịch!",
    ref: "Chương 2 · Miền giá trị nhãn case"
  },
  {
    id: "c2_18", ch: 2, kind: "code", diff: "medium",
    prompt: "Với x = 2, đoạn code sau in ra kết quả nào?",
    code: `int x = 2;
switch (x) {
    case 1:
    case 2:
    case 3: System.out.print("Low"); break;
    default: System.out.print("High");
}`,
    options: ["Low", "High", "Lỗi biên dịch vì case 1 và case 2 rỗng", "Không in gì"],
    answer: 0,
    explain: "Gộp nhiều case chung một xử lý bằng fall-through hoàn toàn hợp lệ: x=2 nhảy vào case 2, trôi xuống case 3 in \"Low\" rồi gặp break.",
    ref: "Chương 2 · Ứng dụng Fall-through trong switch"
  },
  {
    id: "c2_19", ch: 2, kind: "code", diff: "hard",
    prompt: "Điều kiện kiểm tra 3 cạnh tam giác hợp lệ trên Slide 11 Chương 2 là biểu thức nào?",
    options: [
      "(a > 0) || (b > 0) || (c > 0)",
      "(a > 0) && (b > 0) && (c > 0) && (a < b + c) && (b < a + c) && (c < a + b)",
      "(a + b > c) || (a + c > b)",
      "(a == b) && (b == c)"
    ],
    answer: 1,
    explain: "Slide 11 Chương 2 trích rõ: cả 3 cạnh dương và tổng 2 cạnh bất kỳ phải lớn hơn cạnh còn lại, nối bằng &&.",
    ref: "Chương 2 · Biểu thức điều kiện phức hợp (Slide 11)"
  },
  {
    id: "c2_20", ch: 2, kind: "code", diff: "hard",
    prompt: "Đoạn code dưới đây biên dịch và chạy ra sao?",
    code: `int a = 1, b = 2;
switch (a + b) {
    case 1 + 2: System.out.print("A"); break;
    case 3: System.out.print("B"); break;
}`,
    options: ["In ra A", "In ra B", "In ra AB", "Lỗi biên dịch do trùng giá trị nhãn case (duplicate case label 3)"],
    answer: 3,
    explain: "Trình biên dịch tính sẵn hằng biểu thức '1 + 2' thành 3 -> trùng với 'case 3:' bên dưới -> lỗi biên dịch duplicate case label!",
    ref: "Chương 2 · Quy tắc không trùng nhãn case"
  },

  // ==================== CHƯƠNG 3: VÒNG LẶP & NHÃN (20 CÂU) ====================
  {
    id: "c3_01", ch: 3, kind: "theory", diff: "easy",
    prompt: "Vòng lặp nào trong Java đảm bảo thân vòng lặp LUÔN được thực thi ít nhất 1 lần?",
    options: ["for", "while", "do-while", "for-each"],
    answer: 2,
    explain: "do-while thực thi khối lệnh trước rồi mới kiểm tra điều kiện ở cuối -> luôn chạy tối thiểu 1 lần.",
    ref: "Chương 3 · So sánh vòng lặp (Slide 14)"
  },
  {
    id: "c3_02", ch: 3, kind: "code", diff: "easy",
    prompt: "Vòng lặp for chuẩn Slide 6 tính tổng các số lẻ từ 1 đến 99: Giá trị biến sum là bao nhiêu?",
    code: `int sum = 0;
for (int i = 1; i < 100; i += 2) {
    sum += i;
}
System.out.println(sum);`,
    options: ["2450", "2500", "2550", "5050"],
    answer: 1,
    explain: "Slide 4–6 Chương 3: Tổng 50 số lẻ đầu tiên từ 1 đến 99 bằng 50^2 = 2500.",
    ref: "Chương 3 · Vòng lặp for (Slide 4–6)"
  },
  {
    id: "c3_03", ch: 3, kind: "code", diff: "hard",
    prompt: "Bẫy dấu chấm phẩy ';' sau for & phạm vi biến (scope): Điều gì xảy ra với đoạn code sau?",
    code: `for (int i = 0; i < 5; i++);
System.out.println(i);`,
    options: ["In ra 5", "In ra 4", "Lỗi biên dịch vì biến i không tồn tại ngoài vòng lặp for", "In ra 0 1 2 3 4"],
    answer: 2,
    explain: "Dấu ';' kết thúc ngay vòng lặp for. Biến 'i' được khai báo trong đầu for chỉ có phạm vi bên trong vòng lặp đó -> dòng println(i) bên ngoài báo lỗi cannot find symbol!",
    ref: "Chương 3 · Phạm vi biến trong for"
  },
  {
    id: "c3_04", ch: 3, kind: "code", diff: "hard",
    prompt: "Bẫy tương tự nhưng biến i khai báo BÊN NGOÀI for: Đoạn code sau in ra gì?",
    code: `int i;
for (i = 0; i < 5; i++);
System.out.println(i);`,
    options: ["4", "5", "0", "Lỗi biên dịch"],
    answer: 1,
    explain: "Vòng for chạy rỗng với i = 0, 1, 2, 3, 4; khi i tăng lên 5 thì (5 < 5) là false nên thoát vòng lặp -> dòng sau in ra 5!",
    ref: "Chương 3 · Bước cập nhật vòng lặp for"
  },
  {
    id: "c3_05", ch: 3, kind: "code", diff: "hard",
    prompt: "Bẫy sửa giá trị phần tử mảng bằng for-each: Đoạn code sau in ra gì?",
    code: `int[] arr = {1, 2, 3};
for (int x : arr) {
    x = x * 10;
}
System.out.println(arr[0] + " " + arr[2]);`,
    options: ["10 30", "1 3", "10 3", "Lỗi biên dịch"],
    answer: 1,
    explain: "Biến lặp 'x' trong for-each chỉ là bản sao giá trị của từng phần tử mảng nguyên thủy. Gán lại x = x * 10 KHÔNG làm thay đổi mảng gốc arr -> vẫn in \"1 3\"!",
    ref: "Chương 3 · Hạn chế của vòng lặp for-each"
  },
  {
    id: "c3_06", ch: 3, kind: "code", diff: "hard",
    prompt: "Bẫy Slide 17 (continue trong while): Đoạn code sau cho kết quả nào?",
    code: `int i = 0;
while (i < 5) {
    if (i == 3) continue;
    System.out.print(i);
    i++;
}`,
    options: ["0124", "01234", "In ra 012 rồi lặp vô tận", "Lỗi biên dịch"],
    answer: 2,
    explain: "Slide 17 cảnh báo rõ: khi i == 3, lệnh continue bỏ qua dòng i++ bên dưới -> i mãi bằng 3 -> vòng lặp while treo vô tận!",
    ref: "Chương 3 · Bẫy continue trong while (Slide 17)"
  },
  {
    id: "c3_07", ch: 3, kind: "code", diff: "medium",
    prompt: "Nếu chuyển chính logic câu trên sang vòng lặp FOR, kết quả in ra là gì?",
    code: `for (int i = 0; i < 5; i++) {
    if (i == 3) continue;
    System.out.print(i);
}`,
    options: ["0124", "012 rồi lặp vô tận", "012", "01234"],
    answer: 0,
    explain: "Trong vòng 'for', lệnh continue vẫn nhảy thẳng tới biểu thức cập nhật 'i++' nên KHÔNG bị lặp vô tận -> bỏ qua số 3 và in \"0124\".",
    ref: "Chương 3 · continue trong for vs while"
  },
  {
    id: "c3_08", ch: 3, kind: "code", diff: "hard",
    prompt: "Truy vết ĐÚNG ví dụ break label1 trên Slide 19 Chương 3: Chương trình in ra mấy dòng có mũi tên '-->'?",
    code: `int i = 0;
label1: while (i < 5) {
    i++;
    label2: for (int j = 0; j < 3; j++) {
        System.out.println("--> " + j);
        if (j > 0) break label1;
    }
}`,
    options: ["1 dòng (--> 0)", "2 dòng (--> 0 và --> 1)", "3 dòng", "10 dòng"],
    answer: 1,
    explain: "Đúng Slide 19: i=0 -> i++ (1). Vòng for: j=0 in '--> 0' (0>0 false); j=1 in '--> 1' (1>0 true -> break label1 thoát hẳn khỏi while!). Tổng cộng đúng 2 dòng.",
    ref: "Chương 3 · break label (Slide 19)"
  },
  {
    id: "c3_09", ch: 3, kind: "code", diff: "hard",
    prompt: "Truy vết ĐÚNG ví dụ continue label trên Slide 20 Chương 3: Dòng 'inner ...' được in ra bao nhiêu lần?",
    code: `int i = 0;
label1: while (i < 5) {
    i++;
    label2: for (int j = 0; j < 3; j++) {
        if (j > 0) continue label2;
        if (i > 1) continue label1;
        System.out.println("inner i=" + i + ", j=" + j);
    }
}`,
    options: ["0 lần", "1 lần (chỉ khi i=1, j=0)", "3 lần", "5 lần"],
    answer: 1,
    explain: "Đúng Slide 20: Khi i ban đầu 0 -> tăng lên 1: j=0 chạy qua cả 2 if và in 'inner i=1, j=0'; j=1,2 gặp continue label2. Từ lượt sau (i=2,3,4,5), ngay tại j=0 đã dính (i > 1) -> continue label1! Chỉ in ĐÚNG 1 lần!",
    ref: "Chương 3 · continue label (Slide 20)"
  },
  {
    id: "c3_10", ch: 3, kind: "code", diff: "medium",
    prompt: "Đoạn vòng lặp do-while sau biên dịch ra sao?",
    code: `do {
    int x = 1;
    x++;
} while (x < 5);`,
    options: ["Chạy 4 lần", "Chạy 1 lần", "Lỗi biên dịch vì biến x khai báo trong khối do không thấy được ở điều kiện while", "Lặp vô tận"],
    answer: 2,
    explain: "Bẫy scope rất ác! Biến x khai báo BÊN TRONG khối { ... } của do sẽ hết phạm vi khi gặp dấu '}', nên điều kiện while (x < 5) bên ngoài không nhìn thấy x -> lỗi biên dịch!",
    ref: "Chương 3 · Phạm vi biến trong do-while"
  },
  {
    id: "c3_11", ch: 3, kind: "code", diff: "medium",
    prompt: "Trong vòng lặp for, câu lệnh nào sau đây là vòng lặp vô tận HỢP LỆ trong Java?",
    options: ["for (;;)", "for (true)", "for (int i = 0; ; ) { break; }", "while ()"],
    answer: 0,
    explain: "Vòng for cho phép bỏ trống cả 3 biểu thức: for (;;) mặc định điều kiện là true -> lặp vô tận hợp lệ. (while () rỗng và for (true) là lỗi cú pháp).",
    ref: "Chương 3 · Cú pháp for"
  },
  {
    id: "c3_12", ch: 3, kind: "code", diff: "hard",
    prompt: "Đoạn code có 2 biến chạy trong vòng for sau in ra kết quả nào?",
    code: `int s = 0;
for (int i = 1, j = 5; i < j; i++, j--) {
    s += i + j;
}
System.out.println(s);`,
    options: ["6", "12", "18", "Lỗi biên dịch"],
    answer: 1,
    explain: "Lượt 1: i=1, j=5 (1<5) -> s=6; cập nhật i=2, j=4. Lượt 2: i=2, j=4 (2<4) -> s=12; cập nhật i=3, j=3. Lượt 3: 3<3 false -> dừng. In ra 12.",
    ref: "Chương 3 · Vòng for nhiều biến chạy"
  },
  {
    id: "c3_13", ch: 3, kind: "code", diff: "hard",
    prompt: "Bẫy unreachable statement (mã không bao giờ chạm tới): Đoạn code nào bị LỖI BIÊN DỊCH?",
    code: `// (1) while (false) { System.out.println("A"); }
// (2) do { System.out.println("B"); } while (false);`,
    options: ["Cả (1) và (2) đều lỗi", "Chỉ (1) lỗi biên dịch, (2) hợp lệ và in ra B", "Chỉ (2) lỗi biên dịch", "Cả hai đều hợp lệ"],
    answer: 1,
    explain: "Trình biên dịch phát hiện thân của while(false) không bao giờ chạy được -> lỗi unreachable statement! Ngược lại, do { ... } while (false); luôn chạy thân 1 lần (Slide 12) nên hoàn toàn hợp lệ!",
    ref: "Chương 3 · while(false) vs do-while(false) (Slide 12)"
  },
  {
    id: "c3_14", ch: 3, kind: "code", diff: "medium",
    prompt: "Trong vòng lặp lồng nhau kiểm tra số nguyên tố (Slide 16), tại sao chỉ cần cho j chạy tới Math.sqrt(number)?",
    options: [
      "Để vòng lặp chạy ít nhất 1 lần",
      "Vì nếu number có ước lớn hơn √number thì chắc chắn đã có một ước tương ứng nhỏ hơn hoặc bằng √number",
      "Vì Math.sqrt trả về kiểu boolean",
      "Để tránh lỗi chia cho 0"
    ],
    answer: 1,
    explain: "Tối ưu thuật toán kiểm tra số nguyên tố trên Slide 16 & 21: giảm độ phức tạp từ O(n) xuống O(√n) cho mỗi số.",
    ref: "Chương 3 · Thuật toán số nguyên tố (Slide 16, 21)"
  },
  {
    id: "c3_15", ch: 3, kind: "code", diff: "medium",
    prompt: "Đoạn vòng lặp lồng nhau sau in ra tổng cộng bao nhiêu lần chữ '*'?",
    code: `for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print("*");
    }
}`,
    options: ["4", "8", "10", "16"],
    answer: 2,
    explain: "Số lần in '*' = 1 + 2 + 3 + 4 = 10 lần.",
    ref: "Chương 3 · Vòng lặp lồng nhau (Slide 13)"
  },
  {
    id: "c3_16", ch: 3, kind: "code", diff: "hard",
    prompt: "Kết quả của biến sum sau khi chạy vòng lặp có cả break và continue là bao nhiêu?",
    code: `int sum = 0;
for (int i = 1; i <= 6; i++) {
    if (i % 2 == 0) continue;
    if (i == 5) break;
    sum += i;
}
System.out.println(sum);`,
    options: ["4", "9", "1", "15"],
    answer: 0,
    explain: "i=1 -> sum=1; i=2 (chẵn -> continue); i=3 -> sum=4; i=4 (chẵn -> continue); i=5 -> break thoát hẳn vòng lặp! Kết quả sum = 4.",
    ref: "Chương 3 · Kết hợp break & continue"
  },
  {
    id: "c3_17", ch: 3, kind: "code", diff: "hard",
    prompt: "Bẫy biến vòng lặp kiểu byte trong while: Vòng lặp sau chạy bao nhiêu lần?",
    code: `byte i = 1;
while (i > 0) {
    i++;
}
System.out.println(i);`,
    options: ["Lặp vô tận", "Chạy 127 lần rồi in ra -128", "Chạy 128 lần rồi in ra 0", "Lỗi biên dịch"],
    answer: 1,
    explain: "Đánh đố đỉnh cao! i chạy từ 1 đến 127 (127 lần tăng), khi 127++ bị tràn byte về -128 -> điều kiện (-128 > 0) sai -> dừng vòng lặp và in ra -128!",
    ref: "Chương 3 + Chương 1 · Tràn số trong vòng lặp"
  },
  {
    id: "c3_18", ch: 3, kind: "code", diff: "medium",
    prompt: "Đoạn code sau in ra giá trị nào?",
    code: `int x = 1;
while (x++ < 4) {
    System.out.print(x + " ");
}`,
    options: ["1 2 3 ", "2 3 4 ", "1 2 3 4 ", "2 3 4 5 "],
    answer: 1,
    explain: "Lượt 1: so sánh 1<4 (true) rồi x tăng lên 2 -> in 2. Lượt 2: 2<4 -> x=3 -> in 3. Lượt 3: 3<4 -> x=4 -> in 4. Lượt 4: 4<4 (false) -> x=5 và dừng. Kết quả: \"2 3 4 \".",
    ref: "Chương 3 · Kết hợp while và toán tử ++"
  },
  {
    id: "c3_19", ch: 3, kind: "theory", diff: "easy",
    prompt: "Theo Slide 14 Chương 3, khi giải bài toán kiểm tra người dùng nhập mật khẩu (nếu đúng ngay thì không cần bắt nhập lại), nên ưu tiên dùng vòng lặp nào?",
    options: ["do-while", "while", "for-each", "switch"],
    answer: 1,
    explain: "Slide 14 Chương 3 đưa ví dụ kiểm tra mật khẩu: khuyên dùng 'while' vì cần kiểm tra điều kiện trước khi yêu cầu lặp lại.",
    ref: "Chương 3 · So sánh while và do-while (Slide 14)"
  },
  {
    id: "c3_20", ch: 3, kind: "code", diff: "hard",
    prompt: "Đoạn code dùng break KHÔNG có nhãn bên trong vòng lặp lồng nhau sau in ra kết quả nào?",
    code: `int count = 0;
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        if (j == 1) break;
        count++;
    }
}
System.out.println(count);`,
    options: ["1", "3", "6", "9"],
    answer: 1,
    explain: "Lệnh 'break;' không nhãn CHỈ thoát vòng lặp con (j), không thoát vòng ngoài (i). Mỗi lượt i (0, 1, 2), j=0 tăng count lên 1 rồi j=1 thoát vòng con -> count = 3.",
    ref: "Chương 3 · break thường vs break label (Slide 18)"
  }
];
