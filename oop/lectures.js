/* ==========================================================================
   Java OOP Exam Studio — Bài giảng đầy đủ 9 Chương (Ngắn gọn, Sâu, Đủ bẫy)
   Trích xuất toàn bộ 9 file slide TS. Nguyễn Sĩ Thìn + Bổ sung chuẩn Java
   ========================================================================== */

window.OOP_LECTURES = [
  {
    id: 1,
    short: "Tổng quan Java",
    title: "Chương 1: Giới thiệu tổng quan, Kiểu dữ liệu & Toán tử",
    source: "BG_Java_Chuong01_Tong_quan_new.pdf (22 slides) + Chuẩn Java",
    sections: [
      {
        heading: "1. Triết lý Java, 5 bước chạy & Bộ ba JVM – JRE – JDK",
        bullets: [
          "Java ra đời năm <strong>1995</strong> (Sun Microsystems, James Gosling; tiền thân <em>Green Talk → Oak</em>) với triết lý <strong>\"Write Once, Run Anywhere!\"</strong>.",
          "Quy trình: mã nguồn <code>.java</code> → trình biên dịch <code>javac</code> → mã <strong>bytecode (<code>.class</code>)</strong> → <strong>JVM</strong> thực thi theo HĐH.",
          "5 bước thực hiện: Cài JDK & IDE → Cấu hình biến môi trường <code>Path</code> trỏ tới <code>jdk/bin</code> → Viết code → Biên dịch → Chạy."
        ],
        table: {
          headers: ["Thành phần", "Cấu tạo bên trong", "Chức năng & Giới hạn"],
          rows: [
            ["JVM", "Máy ảo thực thi bytecode", "Dịch file .class sang mã máy từng HĐH (Windows, Linux, macOS)"],
            ["JRE", "JVM + Thư viện chuẩn (rt.jar...)", "CHỈ để chạy ứng dụng Java — KHÔNG có trình biên dịch javac"],
            ["JDK", "JRE + Công cụ (javac, java, jar, javadoc, javap)", "Dùng cho lập trình viên: viết, biên dịch, debug và chạy"]
          ]
        }
      },
      {
        heading: "2. 8 Kiểu nguyên thủy, Ép kiểu & 3 loại Biến",
        bullets: [
          "<strong>Ép kiểu tự động (Widening):</strong> <code>byte → short → int → long → float → double</code> (và <code>char → int</code>). Từ lớn về nhỏ phải ép tường minh <code>(int) 3.9</code> → cắt phần lẻ thành <code>3</code>.",
          "<strong>3 loại biến:</strong> <code>local</code> (trong hàm/khối — <strong>không có giá trị mặc định</strong>), <code>instance</code> (thuộc đối tượng), <code>static</code> (thuộc lớp, dùng chung).",
          "<strong>Đặt tên biến:</strong> Bắt đầu bằng <strong>chữ cái, <code>_</code> hoặc <code>$</code></strong>; cấm bắt đầu bằng chữ số; không khoảng trắng; phân biệt hoa/thường."
        ],
        table: {
          headers: ["Kiểu", "Kích thước", "Mặc định (field)", "Lưu ý hay bẫy"],
          rows: [
            ["byte / short", "1B / 2B", "0", "byte: -128..127; cộng 2 byte tự nâng thành int!"],
            ["int / long", "4B / 8B", "0 / 0L", "Số nguyên mặc định là int; long thêm hậu tố L"],
            ["float / double", "4B / 8B", "0.0f / 0.0d", "Số thực mặc định là double; float BẮT BUỘC thêm f"],
            ["char / boolean", "2B / logic", "'\\u0000' / false", "char là Unicode không âm (0..65535); boolean chỉ true/false"]
          ]
        }
      },
      {
        heading: "3. Thứ tự ưu tiên Toán tử & Toán tử Bit (Slide 17–19)",
        bullets: [
          "<strong>Ưu tiên cao → thấp:</strong> Hậu tố (<code>a++</code>) → Tiền tố (<code>++a, ~, !</code>) → <code>* / %</code> → <code>+ -</code> → Dịch bit (<code>&lt;&lt;, &gt;&gt;, &gt;&gt;&gt;</code>) → Quan hệ (<code>&lt;, &gt;, instanceof</code>) → <code>==, !=</code> → Bit (<code>&amp;</code> → <code>^</code> → <code>|</code>) → Logic (<code>&amp;&amp;</code> → <code>||</code>) → 3 ngôi (<code>?:</code>) → Gán (<code>=</code>).",
          "<strong>Toán tử Bit:</strong> <code>~</code> (đảo bit, <code>~n = -(n+1)</code>), <code>&amp;</code> (AND), <code>|</code> (OR), <code>^</code> (XOR: khác nhau ra 1), <code>&gt;&gt;</code> (dịch phải <strong>giữ dấu số âm</strong>), <code>&gt;&gt;&gt;</code> (dịch phải <strong>không dấu</strong>, luôn điền 0)."
        ],
        code: `int x = 10, y = 10;
boolean r1 = (x > 20) && (++x > 5); // && ngắn mạch -> bỏ qua ++x -> x = 10
boolean r2 = (y > 20) &  (++y > 5); // &  chạy cả 2 vế -> y tăng lên 11!
int a = 5;
int b = a++ + ++a;                  // 5 + 7 = 12, a cuối cùng = 7`
      }
    ],
    traps: [
      "<code>float f = 3.14;</code> → <strong>Lỗi biên dịch</strong> (thiếu <code>f</code>). <code>byte c = a + b;</code> → <strong>Lỗi biên dịch</strong> (kết quả là <code>int</code>).",
      "Biến <strong>local</strong> chưa gán giá trị mà dùng → <strong>Lỗi biên dịch</strong>; biến <code>instance</code>/<code>static</code> tự có giá trị mặc định.",
      "Phép chia 2 số nguyên cắt phần thập phân (<code>7 / 2 == 3</code>); số âm chia dư giữ dấu số bị chia (<code>-7 % 3 == -1</code>)."
    ]
  },
  {
    id: 2,
    short: "Nhập xuất & Điều khiển",
    title: "Chương 2: Nhập xuất (Scanner, printf, File) & Rẽ nhánh",
    source: "BG_Java_Chuong02_Nhap_Xuat_Cau_truc_dieu_khien_new.pdf (16 slides)",
    sections: [
      {
        heading: "1. Scanner, Console, printf & File I/O (Slide 4–7)",
        bullets: [
          "<strong>7 phương thức <code>Scanner</code> trên slide:</strong> <code>nextLine()</code> (cả dòng), <code>next()</code> (1 từ dừng ở khoảng trắng), <code>nextInt()</code>, <code>nextDouble()</code>, <code>hasNext()</code>, <code>hasNextInt()</code>, <code>hasNextDouble()</code>.",
          "<strong>Nhập mật khẩu:</strong> dùng <code>Console.readPassword()</code> để không lộ ký tự ra màn hình.",
          "<strong><code>printf</code> (từ Java SE5):</strong> <code>%d</code> (nguyên), <code>%f</code> (thực), <code>%s</code> (chuỗi), <code>%c</code> (ký tự), <code>%b</code> (boolean). Cờ: <code>+</code>, <code>0</code>, <code>(</code>, <code>,</code>.",
          "<strong>Đọc/ghi tập tin:</strong> <code>new Scanner(Paths.get(\"myfile.txt\"), \"UTF-8\")</code> và <code>new PrintWriter(\"myfile.txt\", \"UTF-8\")</code> — cả hai đều <strong>bắt buộc bắt Checked Exception</strong>!"
        ],
        code: `Scanner sc = new Scanner(System.in);
int age = sc.nextInt();
sc.nextLine(); // BẮT BUỘC dọn ký tự '\\n' tránh trôi lệnh!
String fullName = sc.nextLine();
System.out.printf("%8.2f", 10000.0 / 3.0); // " 3333.33"`
      },
      {
        heading: "2. Lệnh rẽ nhánh if-else & switch-case (Slide 8–14)",
        bullets: [
          "<strong><code>if (điều_kiện)</code>:</strong> điều kiện đặt trong <code>()</code> và <strong>bắt buộc có kiểu <code>boolean</code></strong> (khác C/C++).",
          "<strong><code>switch (expr)</code>:</strong> Chỉ hỗ trợ <code>byte</code>, <code>short</code>, <code>int</code>, <code>char</code>, <code>String</code>, <code>enum</code>. Giá trị nhãn <code>case</code> phải là <strong>hằng số biên dịch</strong> và không trùng lặp."
        ],
        code: `int n = 2;
switch (n) {
    case 1: System.out.print("A");
    case 2: System.out.print("B"); // Không có break -> trôi xuống case 3!
    case 3: System.out.print("C"); break;
    default: System.out.print("D");
} // In ra: BC`
      }
    ],
    traps: [
      "<strong>Trôi lệnh Scanner:</strong> <code>nextLine()</code> ngay sau <code>nextInt()</code>/<code>nextDouble()</code> trả về chuỗi rỗng <code>\"\"</code>.",
      "<code>int x = 1; if (x)</code> hay <code>if (x = 2)</code> → <strong>Lỗi biên dịch</strong> (nhưng <code>boolean b; if (b = true)</code> lại biên dịch bình thường!).",
      "<strong>Dangling else:</strong> Thiếu dấu <code>{}</code> thì <code>else</code> luôn bám vào <code>if</code> gần nhất chưa có <code>else</code>.",
      "<code>switch</code> trên <code>double</code>, <code>float</code>, <code>long</code>, <code>boolean</code> → <strong>Lỗi biên dịch</strong>. Thiếu <code>break</code> → <strong>Fall-through</strong>."
    ]
  },
  {
    id: 3,
    short: "Vòng lặp & Nhãn",
    title: "Chương 3: Vòng lặp (for, while, do-while) & Lệnh nhảy Label",
    source: "BG_Java_Chuong03_Vong_Lap_new.pdf (22 slides)",
    sections: [
      {
        heading: "1. So sánh 4 loại vòng lặp (Slide 5–14)",
        table: {
          headers: ["Vòng lặp", "Thời điểm kiểm tra", "Số lần tối thiểu", "Lưu ý quan trọng"],
          rows: [
            ["for", "Trước khi chạy thân", "0 lần", "Biết trước số lần; for(;;) là lặp vô hạn hợp lệ"],
            ["for-each", "Duyệt mảng/Collection", "0 lần (nếu rỗng)", "Gán lại biến lặp KHÔNG sửa được mảng nguyên thủy"],
            ["while", "Trước khi chạy thân", "0 lần", "Thích hợp bài toán nhập mật khẩu (Slide 14)"],
            ["do-while", "SAU khi chạy thân", "Ít nhất 1 lần", "Bắt buộc có dấu chấm phẩy ';' ở cuối while(...);"]
          ]
        }
      },
      {
        heading: "2. break, continue & Vòng lặp gắn nhãn (Slide 15–20)",
        bullets: [
          "<code>break;</code> thoát ngay vòng lặp gần nhất; <code>continue;</code> bỏ phần còn lại lượt hiện tại sang lượt kế tiếp.",
          "<code>break label1;</code> thoát hẳn vòng lặp mang nhãn <code>label1</code> (Slide 19).",
          "<code>continue label1;</code> dừng vòng con và nhảy sang lượt tiếp theo của vòng <code>label1</code> (Slide 20)."
        ],
        code: `// Ví dụ chuẩn Slide 20 (continue label):
int i = 0;
label1: while (i < 5) {
    System.out.println("outer i= " + i);
    i++;
    label2: for (int j = 0; j < 3; j++) {
        if (j > 0) continue label2;
        if (i > 1) continue label1;
        System.out.println("inner i= " + i + ", j= " + j);
    }
} // Chỉ in "inner i= 1, j= 0" đúng 1 lần, các lần sau đều nhảy continue label1!`
      }
    ],
    traps: [
      "<strong>Bẫy Slide 17:</strong> Trong <code>while</code>/<code>do-while</code>, đặt <code>i++</code> phía sau <code>continue;</code> gây <strong>lặp vô tận</strong>!",
      "Dấu <code>;</code> thừa sau <code>for (int i=0; i&lt;5; i++);</code> tạo thân rỗng, không lặp câu lệnh phía sau.",
      "Trong <code>for-each</code>: <code>for (int x : a) x = 99;</code> → mảng <code>a</code> <strong>không hề bị thay đổi</strong>."
    ]
  },
  {
    id: 4,
    short: "Mảng & ArrayList",
    title: "Chương 4: Mảng 1D/2D, Arrays, ArrayList & Wrapper Class",
    source: "BG_Java_Chuong04_Mang_new.pdf.pdf (17 slides)",
    sections: [
      {
        heading: "1. Mảng tĩnh 1D/2D & 8 phương thức java.util.Arrays (Slide 4–11)",
        bullets: [
          "<strong>3 cách khai báo:</strong> <code>int[] a</code>, <code>int []a</code>, <code>int a[]</code>. Chỉ số <code>0 .. a.length - 1</code>. Khởi tạo mặc định: số = <code>0</code>, boolean = <code>false</code>, đối tượng = <code>null</code>.",
          "<strong>So sánh mảng:</strong> <code>A={1,8,6}</code> khác <code>C={1,6,8}</code> (thứ tự khác). Dùng <code>Arrays.equals(a, b)</code> để so nội dung (<code>a == b</code> và <code>a.equals(b)</code> đều so sánh địa chỉ!).",
          "<strong>8 hàm <code>Arrays</code> (Slide 8):</strong> <code>toString(a)</code>, <code>copyOf(a, len)</code>, <code>copyOfRange(a, s, e)</code>, <code>sort(a)</code>, <code>binarySearch(a, v)</code> *(mảng phải sort trước!)*, <code>binarySearch(a, s, e, v)</code>, <code>fill(a, v)</code>, <code>equals(a, b)</code>.",
          "<strong>Mảng 2 chiều:</strong> mảng của các mảng (<code>a.length</code> = số hàng, <code>a[i].length</code> = số cột hàng <code>i</code>). In toàn bộ bằng <code>Arrays.deepToString(a)</code>."
        ]
      },
      {
        heading: "2. ArrayList<T> (8 hàm) & 8 Wrapper Class (Slide 12–15)",
        table: {
          headers: ["Tiêu chí", "Mảng tĩnh (Array)", "ArrayList<T> (java.util.ArrayList)"],
          rows: [
            ["Kích thước", "Cố định khi cấp phát", "Mảng động co giãn; new ArrayList<>(10) vẫn có size() == 0"],
            ["Kiểu phần tử", "Cả nguyên thủy & đối tượng", "CHỈ kiểu đối tượng (bắt buộc Wrapper: Integer, Double...)"],
            ["Lấy số phần tử", "a.length (thuộc tính)", "list.size() (phương thức)"],
            ["Thao tác chính", "Truy xuất qua a[i]", "add(o), add(i,o), get(i), set(i,o), remove(i)"]
          ]
        },
        code: `// 8 Wrapper: Boolean, Character, Byte, Short, Integer, Long, Float, Double
int a = 20;
Integer i = Integer.valueOf(a); // Đóng gói tường minh
Integer j = a;                  // Autoboxing (tự động)
int k = j;                      // Unboxing (tự động) — nếu j == null -> NullPointerException!`
      }
    ],
    traps: [
      "Phân biệt 3 cú pháp độ dài: Mảng <code>a.length</code> · Chuỗi <code>s.length()</code> · ArrayList <code>list.size()</code>.",
      "<code>ArrayList&lt;int&gt;</code> → <strong>Lỗi biên dịch</strong>. <code>int[] b = a;</code> chỉ gán tham chiếu (sửa <code>b</code> làm đổi <code>a</code>!).",
      "Trong <code>ArrayList&lt;Integer&gt;</code>: <code>list.remove(1)</code> xóa theo <strong>chỉ số index 1</strong>, KHÔNG xóa giá trị số 1 (muốn xóa số 1 viết <code>list.remove(Integer.valueOf(1))</code>).",
      "Unboxing một đối tượng <code>Integer</code> đang bằng <code>null</code> → ném <code>NullPointerException</code> lúc chạy!"
    ]
  },
  {
    id: 5,
    short: "Chuỗi & Regex",
    title: "Chương 5: String, StringBuilder & Biểu thức chính quy (Regex)",
    source: "BG_Java_Chuong05_Chuoi_va_Bieu_thuc_new.pdf (16 slides) + Chuẩn Regex",
    sections: [
      {
        heading: "1. String bất biến, String Constant Pool & 16 phương thức (Slide 4–11)",
        bullets: [
          "Thuộc <code>java.lang.String</code>, <strong>không phải mảng ký tự</strong>, mang tính <strong>bất biến (immutable)</strong>, implements <strong>3 interface</strong>: <code>Serializable</code>, <code>Comparable</code>, <code>CharSequence</code>.",
          "<code>String s1 = \"Welcome\"; String s2 = \"Welcome\";</code> → trỏ chung 1 đối tượng trong <strong>String Constant Pool</strong> (<code>s1 == s2</code> là <code>true</code>).",
          "<code>String s = new String(\"Welcome\");</code> → tạo <strong>2 đối tượng String</strong> (1 trong Pool + 1 trong Heap) và 1 biến tham chiếu <code>s</code>.",
          "<strong>16 hàm trên slide:</strong> <code>charAt(i)</code>, <code>length()</code>, <code>contains(s)</code>, <code>isEmpty()</code>, <code>replace(old, new)</code>, <code>trim()</code>, <code>static valueOf(int)</code>, <code>indexOf(...)</code> (4 dạng, trả <code>-1</code> nếu không thấy), <code>toLowerCase()</code>, <code>toUpperCase()</code> + <code>substring(s, e)</code> (tới <code>e-1</code>), <code>split()</code>, <code>concat()</code>, <code>compareTo()</code>."
        ],
        code: `String s = 50 + 30 + "Sachin" + 40 + 40; // "80Sachin4040"
String a = "Hello";
a.concat(" World");                      // Không gán lại -> a vẫn là "Hello"!`
      },
      {
        heading: "2. StringBuilder & Regex java.util.regex (Slide 12–16)",
        bullets: [
          "<strong><code>StringBuilder</code>:</strong> Chuỗi <strong>mutable</strong>, implements <code>CharSequence</code>, <strong>không đồng bộ</strong> (nhanh hơn <code>StringBuffer</code>). 3 constructor: <code>StringBuilder()</code> (<strong>capacity mặc định = 16</strong>), <code>StringBuilder(String)</code>, <code>StringBuilder(int)</code>. Hàm: <code>append</code>, <code>insert</code>, <code>delete(s, e)</code>, <code>reverse</code>.",
          "<strong><code>java.util.regex</code>:</strong> gồm <strong>1 interface</strong> (<code>MatchResult</code>) và <strong>3 class</strong> (<code>Pattern</code>, <code>Matcher</code>, <code>PatternSyntaxException</code>).",
          "<strong>Ký hiệu Regex hay thi:</strong> <code>\\d</code> (số 0-9), <code>\\w</code> (chữ/số/_), <code>\\s</code> (khoảng trắng), <code>.</code> (mọi ký tự trừ \\n), <code>^</code> (đầu), <code>$</code> (cuối), <code>?</code> (0-1), <code>*</code> (0-nhiều), <code>+</code> (1-nhiều), <code>{n,m}</code> (từ n đến m lần)."
        ]
      }
    ],
    traps: [
      "<strong>Bẫy chí mạng:</strong> <code>StringBuilder</code> <strong>KHÔNG override <code>equals()</code></strong> và không dùng Pool → <code>sb1.equals(sb2)</code> so sánh địa chỉ nên luôn <code>false</code> với 2 đối tượng khác nhau!",
      "<code>substring(start, end)</code> và <code>delete(start, end)</code> chỉ tính đến <strong><code>end - 1</code></strong>.",
      "<code>trim()</code> chỉ xóa khoảng trắng ở đầu và cuối, KHÔNG xóa khoảng trắng giữa các từ.",
      "Trong chuỗi Java, ký tự backslash Regex phải viết đôi: <code>\"\\\\d{3}\"</code>."
    ]
  },
  {
    id: 6,
    short: "Lớp & Đối tượng",
    title: "Chương 6: Đối tượng, Lớp, Constructor & Biến static",
    source: "BG_Java_Chuong06_Lop_va_Doi_Tuong_new.pdf.pdf (11 slides)",
    sections: [
      {
        heading: "1. Object, Class & 3 cách khởi tạo dữ liệu (Slide 4–6)",
        bullets: [
          "<strong>Đối tượng (Object):</strong> Thực thể vật lý (bút chì, sách) hoặc logic (<strong>BANK</strong>). Có <strong>3 tính chất cốt lõi</strong>: <strong>State</strong> (trạng thái), <strong>Behaviour</strong> (hành vi), <strong>Identity</strong> (định danh).",
          "<strong>Lớp (Class):</strong> Khuôn mẫu gồm <strong>5 thành phần</strong>: thuộc tính (fields), phương thức (methods), hàm dựng (constructor), khối lệnh (block), lớp lồng nhau / interface.",
          "<strong>3 cách khởi tạo dữ liệu cho đối tượng:</strong> (1) qua biến tham chiếu (field), (2) qua phương thức (method), (3) qua hàm dựng (constructor)."
        ]
      },
      {
        heading: "2. Constructor, từ khóa this & Biến static (Slide 7–9)",
        bullets: [
          "<strong>3 luật sắt của Constructor:</strong> (1) Trùng hoàn toàn tên lớp; (2) <strong>Không có kiểu trả về</strong> (kể cả <code>void</code>); (3) <strong>Cấm</strong> gắn <code>abstract</code>, <code>static</code>, <code>final</code>, <code>synchronized</code>.",
          "<strong>Nạp chồng Constructor:</strong> Có thể viết nhiều constructor khác danh sách tham số. Dùng <code>this(...)</code> ở dòng đầu để gọi constructor khác trong cùng lớp.",
          "<strong>Biến <code>static</code>:</strong> Cấp phát <strong>1 lần duy nhất</strong> khi nạp lớp, dùng chung cho mọi đối tượng, gọi qua <code>TenLop.tenBien</code>."
        ],
        code: `public class Student {
    static String school = "VKU"; // Dùng chung cho mọi đối tượng Student
    String name;
    public Student(String name) { this.name = name; }
    // Mất constructor mặc định Student() vì đã tự định nghĩa constructor có tham số!
}`
      }
    ],
    traps: [
      "Tự viết 1 constructor có tham số → <strong>mất constructor mặc định</strong> → gọi <code>new Student()</code> gây <strong>Lỗi biên dịch</strong>!",
      "<code>public void Student()</code> có <code>void</code> nên là <strong>phương thức bình thường</strong>, KHÔNG phải constructor.",
      "Không thể vừa gọi <code>this(...)</code> vừa gọi <code>super(...)</code> trong cùng một constructor."
    ]
  },
  {
    id: 7,
    short: "Phương thức & Package",
    title: "Chương 7: Phương thức, Phạm vi truy cập & Package",
    source: "BG_Java_Chuong07_PhuongThuc_va_Package_new.pdf (13 slides)",
    sections: [
      {
        heading: "1. Method Signature, Static Method, Tham số ẩn & Factory Method (Slide 4–9)",
        bullets: [
          "<strong>Method Header:</strong> <code>Access ReturnType Name(Params)</code>. <strong>Method Signature:</strong> CHỈ gồm <strong><code>Name(Params)</code></strong>.",
          "<strong>Static Method:</strong> Chạy không cần đối tượng → <strong>KHÔNG truy cập trực tiếp biến non-static</strong>, không dùng <code>this</code>/<code>super</code>.",
          "<strong>Tham số ẩn (Slide 6):</strong> <code>a.raiseSalary(5)</code> thực chất có <strong>2 tham số</strong>: <code>5</code> (tường minh) và đối tượng <code>a</code> (tham số ẩn).",
          "<strong>Accessor (<code>get</code>) / Mutator (<code>set</code>) & Factory Method:</strong> <code>NumberFormat.getCurrencyInstance()</code> đặt nhiều tên rõ nghĩa và trả về đối tượng phù hợp."
        ]
      },
      {
        heading: "2. Bảng 4 Phạm vi truy cập & Quy tắc Package / Import (Slide 4, 10–12)",
        table: {
          headers: ["Modifier", "Cùng lớp", "Cùng package", "Lớp con ngoài pkg", "Toàn cục"],
          rows: [
            ["public", "Có", "Có", "Có", "Có"],
            ["protected", "Có", "Có", "Có", "Không"],
            ["default (trống)", "Có", "Có", "Không", "Không"],
            ["private", "Có", "Không", "Không", "Không"]
          ]
        },
        code: `import java.util.*;
import java.sql.*;
import java.util.Date; // Giải quyết xung đột khi cả util và sql đều có Date!
// Chú ý: import java.util.* KHÔNG tự import gói con java.util.regex!`
      }
    ],
    traps: [
      "Xung đột tên lớp khi dùng 2 lệnh wildcard <code>*</code> (vd: <code>java.util.*</code> + <code>java.sql.*</code> với <code>Date</code>) → <strong>Lỗi biên dịch</strong>.",
      "<code>import package.*;</code> <strong>KHÔNG</strong> bao gồm các subpackage bên trong.",
      "Java <strong>100% truyền tham trị (Pass-by-Value)</strong>: gán lại tham chiếu <code>obj = new Obj()</code> trong hàm không làm đổi biến bên ngoài!",
      "Chỉ có gói <code>java.lang</code> được tự động import mặc định."
    ]
  },
  {
    id: 8,
    short: "4 Trụ cột OOP",
    title: "Chương 8: Kế thừa, Đa hình, Trừu tượng & Đóng gói",
    source: "BG_Java_Chuong08_KeThuaDaHinhTruuTuongDongGoi_new.pdf (20 slides)",
    sections: [
      {
        heading: "1. Kế thừa (extends, super) & Đa hình (Overloading vs Overriding)",
        bullets: [
          "<strong>Kế thừa (IS-A):</strong> Hỗ trợ Single, Multilevel, Hierarchical; <strong>KHÔNG đa kế thừa lớp</strong>. Constructor cha luôn chạy trước constructor con; <code>super(...)</code> bắt buộc là dòng đầu tiên.",
          "<strong>Upcasting (Slide 8–9):</strong> <code>Employee e = new Manager(\"Nam\", 600, 50);</code> → <code>e.getSalary()</code> chạy bản ghi đè của <code>Manager</code> (<code>650.0</code> — Dynamic Binding), nhưng <code>e.setBonus(100)</code> bị <strong>Lỗi biên dịch</strong> (phải Downcast <code>((Manager) e).setBonus(100)</code>)."
        ],
        table: {
          headers: ["Tiêu chí", "Method Overloading", "Method Overriding"],
          rows: [
            ["Vị trí", "Trong cùng một lớp", "Giữa lớp cha và lớp con (kế thừa)"],
            ["Tham số", "Bắt buộc KHÁC (số lượng hoặc kiểu)", "Bắt buộc GIỐNG hệt nhau"],
            ["Quyền truy cập", "Tự do", "KHÔNG được hẹp hơn lớp cha"],
            ["Thời điểm", "Compile-time polymorphism", "Run-time polymorphism (Dynamic Binding)"]
          ]
        }
      },
      {
        heading: "2. Trừu tượng (abstract class vs interface) & Đóng gói (Slide 13–18)",
        table: {
          headers: ["Tiêu chí", "abstract class", "interface"],
          rows: [
            ["Khởi tạo new", "Không thể new trực tiếp", "Không thể new trực tiếp"],
            ["Đa kế thừa", "Không (chỉ extends 1 lớp)", "Có (implements I1, I2; interface extends I1, I2)"],
            ["Phương thức", "Có cả abstract và hàm thường", "Mặc định là public (và abstract nếu không thân)"],
            ["Biến / Thuộc tính", "Bất kỳ modifier nào", "Mặc định là hằng số public static final"]
          ]
        },
        bullets: [
          "<strong>Đóng gói (Slide 18):</strong> Thuộc tính <code>private</code> + <code>public</code> getter/setter. Chỉ getter = <strong>Read-only</strong>; chỉ setter = <strong>Write-only</strong>.",
          "<strong>Từ khóa <code>final</code>:</strong> <code>final class</code> không thể kế thừa; <code>final method</code> không thể override; <code>final</code> biến không thể gán lại."
        ]
      }
    ],
    traps: [
      "Slide 6: Lớp con viết <code>return salary + bonus;</code> (khi <code>salary</code> là <code>private</code> ở cha) → <strong>Lỗi biên dịch</strong>; viết <code>return getSalary() + bonus;</code> (quên <code>super.</code>) → <strong><code>StackOverflowError</code></strong>!",
      "Cài đặt hàm của <code>interface</code> mà <strong>quên từ khóa <code>public</code></strong> → <strong>Lỗi biên dịch</strong> (hạ quyền xuống default).",
      "Ép kiểu Downcast sai kiểu đối tượng thật → ném <strong><code>ClassCastException</code></strong> lúc chạy.",
      "Phương thức <code>static</code> / <code>private</code> / <code>final</code> <strong>không thể override</strong>."
    ]
  },
  {
    id: 9,
    short: "Xử lý Ngoại lệ",
    title: "Chương 9: Xử lý Ngoại lệ (Exception Handling)",
    source: "BG_Java_Chuong09. Xu_ly_ngoai_le_new.pdf (17 slides)",
    sections: [
      {
        heading: "1. Cây phân cấp Throwable: Error vs Checked vs Unchecked (Slide 4–6)",
        bullets: [
          "Gốc là <strong><code>Throwable</code></strong> → chia làm <code>Error</code> (lỗi hệ thống không khắc phục bằng code: <code>OutOfMemoryError</code>, <code>StackOverflowError</code>) và <code>Exception</code>.",
          "<strong>Checked Exception</strong> (kiểm tra lúc biên dịch, bắt buộc xử lý): <code>IOException</code>, <code>SQLException</code>, <code>ClassNotFoundException</code>, <code>CloneNotSupportedException</code>.",
          "<strong>4 Unchecked Exception (<code>RuntimeException</code>) kinh điển Slide 6:</strong> <code>ArithmeticException</code> (<code>50/0</code>), <code>NullPointerException</code> (<code>s.length()</code> khi <code>s==null</code>), <code>NumberFormatException</code> (<code>Integer.parseInt(\"abc\")</code>), <code>ArrayIndexOutOfBoundsException</code>."
        ]
      },
      {
        heading: "2. try-catch-finally, Multi-catch, Propagation & throw vs throws (Slide 7–15)",
        table: {
          headers: ["Kịch bản khối try-catch-finally (Slide 12)", "Thứ tự dòng thực thi"],
          rows: [
            ["1. Không có ngoại lệ xảy ra", "try (1, 2) → finally (5) → lệnh sau khối (6)"],
            ["2. Có ngoại lệ & ĐƯỢC bắt ở catch", "try (1) → catch (3, 4) → finally (5) → lệnh sau khối (6)"],
            ["3. Có ngoại lệ & KHÔNG bắt được", "try (1) → bỏ catch → VẪN chạy finally (5) → sập (KHÔNG chạy 6!)"]
          ]
        },
        bullets: [
          "<strong>Multi-catch (Slide 10):</strong> Bắt buộc xếp <strong>lớp CON trước, lớp CHA sau</strong> (vd: <code>ArithmeticException</code> trước <code>Exception</code>).",
          "<strong>Propagation (Slide 13):</strong> Unchecked Exception tự truyền ngược theo Call Stack (<code>m() → n() → p()</code>) đến nơi có <code>try-catch</code>.",
          "<strong><code>throw</code></strong> (trong thân hàm, ném 1 đối tượng lỗi) vs <strong><code>throws</code></strong> (ở tiêu đề hàm, khai báo danh sách Checked Exception).",
          "<strong>Custom Exception (Slide 15):</strong> <code>class InformationException extends Exception { InformationException(String msg) { super(msg); } }</code>."
        ]
      }
    ],
    traps: [
      "Đặt <code>catch (Exception e)</code> trước <code>catch (ArithmeticException e)</code> → <strong>Lỗi biên dịch</strong> (unreachable).",
      "Khối <code>finally</code> <strong>chỉ KHÔNG chạy khi gặp <code>System.exit(0)</code></strong> (nếu có <code>return</code> trong <code>try</code>, <code>finally</code> vẫn chạy trước!).",
      "<code>50 / 0</code> (số nguyên) ném <code>ArithmeticException</code>, nhưng <code>50.0 / 0</code> (số thực) trả về <code>Infinity</code>, KHÔNG ném lỗi!",
      "Khối <code>try</code> đứng một mình (không có <code>catch</code> và không có <code>finally</code>) → <strong>Lỗi biên dịch</strong>."
    ]
  }
];
