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
    examTag: "Có thi",
    teacherFocus: "Thầy dặn có thi: vòng lặp for-each (ưu điểm không cần điều kiện/giá trị khởi đầu, và nhược điểm không sửa được phần tử nguyên thủy, không xóa trực tiếp được trong collection).",
    short: "Vòng lặp & Nhãn",
    title: "Chương 3: Vòng lặp (for, while, do-while) & Lệnh nhảy Label",
    source: "BG_Java_Chuong03_Vong_Lap_new.pdf (22 slides)",
    sections: [
      {
        heading: "1. So sánh 4 loại vòng lặp & Trọng tâm for-each (Slide 5–14)",
        hot: "Thầy dặn: Có thi (for-each)",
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
    examTag: "Có thi",
    teacherFocus: "Thầy hỏi kỹ trên lớp: Chuỗi (String) bên trong lưu mảng ký tự nhưng là Object bất biến → truy xuất ký tự bằng s.charAt(i) và s.length() (CẤM viết s[i]!).",
    short: "Chuỗi & Regex",
    title: "Chương 5: String, StringBuilder & Biểu thức chính quy (Regex)",
    source: "BG_Java_Chuong05_Chuoi_va_Bieu_thuc_new.pdf (16 slides) + Chuẩn Regex",
    sections: [
      {
        heading: "1. String bất biến, charAt(i), String Constant Pool & 16 phương thức (Slide 4–11)",
        hot: "Thầy dặn: charAt(i) & String",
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
    examTag: "Ra nhiều",
    teacherFocus: "Thầy dặn ra nhiều: Cấu trúc Class (attribute, constructor, method return vs void), dùng từ khóa this để phân biệt biến của lớp (Heap) với tham số cục bộ (Stack), và bộ nhớ Heap/Stack khi tạo đối tượng (Point3D).",
    short: "Lớp & Đối tượng",
    title: "Chương 6: Đối tượng, Lớp, Constructor & Biến static",
    source: "BG_Java_Chuong06_Lop_va_Doi_Tuong_new.pdf.pdf (11 slides)",
    sections: [
      {
        heading: "1. Object, Class, Stack vs. Heap & 3 cách khởi tạo dữ liệu (Slide 4–6)",
        hot: "Ra nhiều · Stack/Heap",
        bullets: [
          "<strong>Đối tượng (Object):</strong> Thực thể vật lý (bút chì, sách) hoặc logic (<strong>BANK</strong>). Có <strong>3 tính chất cốt lõi</strong>: <strong>State</strong> (trạng thái), <strong>Behaviour</strong> (hành vi), <strong>Identity</strong> (định danh).",
          "<strong>Lớp (Class):</strong> Khuôn mẫu gồm <strong>5 thành phần</strong>: thuộc tính (fields/attributes), phương thức (methods: loại có <code>return</code> và loại <code>void</code>), hàm dựng (constructor), khối lệnh (block), lớp lồng nhau / interface.",
          "<strong>Stack vs. Heap khi tạo đối tượng (Note thầy giảng):</strong> Khi viết <code>Point3D p1, p2; p1 = new Point3D(2, 3, 4);</code> → biến tham chiếu cục bộ <code>p1, p2</code> lưu trên <strong>STACK</strong> (ban đầu chưa trỏ đâu); đối tượng thực tạo bởi <code>new</code> và các thuộc tính <code>x, y, z</code> lưu trên <strong>HEAP</strong>.",
          "<strong>3 cách khởi tạo dữ liệu cho đối tượng:</strong> (1) qua biến tham chiếu (field), (2) qua phương thức (method / setter), (3) qua hàm dựng (constructor)."
        ]
      },
      {
        heading: "2. Constructor, từ khóa this (phân biệt biến lớp & cục bộ) & Biến static (Slide 7–9)",
        hot: "Ra nhiều · Từ khóa this",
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
    examTag: "Ra rất nhiều",
    teacherFocus: "CHƯƠNG TRỌNG TÂM SỐ 1 — Thầy dặn ra RẤT NHIỀU: 4 tính chất cơ bản OOP, Kế thừa (1 con 1 lớp cha, 1 cha nhiều con, 1 con nhiều interface), Nạp chồng (Overloading) vs Ghi đè (Overriding), Reference Type vs Object Type, 3 chức năng Tính trừu tượng (mở rộng code), và so sánh Abstract Class vs Interface!",
    short: "4 Trụ cột OOP",
    title: "Chương 8: Kế thừa, Đa hình, Trừu tượng & Đóng gói",
    source: "BG_Java_Chuong08_KeThuaDaHinhTruuTuongDongGoi_new.pdf (20 slides)",
    sections: [
      {
        heading: "1. Kế thừa (extends, super), Reference vs. Object Type & Overloading vs. Overriding",
        hot: "Ra rất nhiều · Cẩn thận bẫy EN",
        bullets: [
          "<strong>Kế thừa (IS-A):</strong> Hỗ trợ Single, Multilevel, Hierarchical; <strong>KHÔNG đa kế thừa lớp</strong> (1 con chỉ <code>extends</code> 1 lớp cha, nhưng 1 cha có thể có nhiều lớp con). <strong>Constructor KHÔNG được kế thừa</strong> mà chỉ được gọi qua <code>super(...)</code> ở dòng đầu tiên.",
          "<strong>Reference Type vs. Object Type (Kiểu tham chiếu vs. Kiểu đối tượng):</strong> Trong <code>Employee e = new Manager(\"Nam\", 600, 50);</code>: <strong>Reference Type</strong> là <code>Employee</code> (trước tên biến — quyết định <em>gọi được hàm nào lúc biên dịch</em>); <strong>Object Type</strong> là <code>Manager</code> (sau chữ <code>new</code> — quyết định <em>bản ghi đè nào chạy lúc runtime / Dynamic Binding</em>). Do đó <code>e.getSalary()</code> chạy của <code>Manager</code> (<code>650.0</code>), nhưng <code>e.setBonus(100)</code> gây <strong>Lỗi biên dịch</strong> (cần Downcast <code>((Manager) e).setBonus(100)</code>)."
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
        heading: "2. Trừu tượng (3 chức năng, abstract class vs. interface) & Đóng gói (Slide 13–18)",
        hot: "Ra rất nhiều · Abstract vs Interface",
        table: {
          headers: ["Tiêu chí", "abstract class", "interface"],
          rows: [
            ["Khởi tạo new", "Không thể new trực tiếp", "Không thể new trực tiếp"],
            ["Constructor", "CÓ constructor (gọi qua super() từ lớp con)", "KHÔNG có constructor"],
            ["Đa kế thừa", "Không (1 lớp chỉ extends 1 lớp)", "Có (implements I1, I2; interface extends I1, I2)"],
            ["Phương thức", "Có cả abstract và hàm thường (concrete)", "Mặc định public abstract (Java 8+ thêm default & static)"],
            ["Biến / Thuộc tính", "Có instance field với mọi modifier", "KHÔNG có instance field — chỉ có hằng public static final"]
          ]
        },
        bullets: [
          "<strong>3 chức năng chính của Tính trừu tượng (Abstraction):</strong> (1) Ẩn chi tiết cài đặt phức tạp, chỉ lộ hành vi cần thiết; (2) Tách biệt thiết kế khỏi cài đặt để giảm phụ thuộc (loose coupling); (3) <strong>Khả năng mở rộng code (Extensibility)</strong> — thêm lớp con mới không phải sửa code cũ.",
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
    examTag: "Ra nhiều",
    teacherFocus: "Thầy dặn dùng & ra nhiều: Cấu trúc try-catch có nhiều khối catch (nhớ xếp lớp CON trước, lớp CHA sau), khối finally và tìm lỗi logic trong khối bắt ngoại lệ.",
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
        hot: "Ra nhiều · 1 try nhiều catch",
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
  },
  {
    id: 10,
    badge: "C10",
    examTag: "Có thi · GUI AWT/Swing",
    teacherFocus: "Trọng tâm Slide Chương 10 (19 slides): Phân biệt AWT (java.awt, phụ thuộc HĐH) vs Swing (javax.swing, JFC, bổ sung KHÔNG thay thế AWT, độc lập HĐH); cây kế thừa Component → Container → Window/Panel; 4 Layout Managers (BorderLayout, GridLayout, FlowLayout, CardLayout) và mô hình Event Handling (java.awt.event).",
    short: "Lập trình Giao diện (GUI)",
    title: "Chương 10: Lập trình Giao diện — AWT, Swing, Layout Managers & Sự kiện",
    source: "BG_Java_Chuong10_LapTrinhGiaoDien_new.pdf (19 slides)",
    sections: [
      {
        heading: "1. Tổng quan AWT vs. Swing & 6 nhóm thành phần GUI (Slide 4, 17)",
        hot: "Phân biệt AWT vs Swing",
        bullets: [
          "<strong>AWT (Abstract Window Toolkit — gói <code>java.awt</code>):</strong> Tập các class (API) cho phép lập trình GUI trong Java. Các thành phần AWT <strong>phụ thuộc hệ điều hành</strong> (heavyweight: cùng <code>Button/TextField/Label</code> nhưng hiển thị khác nhau giữa Windows/macOS/Linux).",
          "<strong>6 nhóm thành phần hỗ trợ lập trình GUI (Slide 4):</strong> <code>Containers</code>, <code>Components</code>, <code>Layout managers</code>, <code>Graphics and drawing capabilities</code>, <code>Fonts</code>, <code>Events</code>.",
          "<strong>Swing (gói <code>javax.swing</code>):</strong> Là một phần của <strong>JFC (Java Foundation Classes)</strong> dùng xây dựng ứng dụng cửa sổ. Swing <strong>phát triển bổ sung (KHÔNG thay thế) AWT</strong>, khắc phục tính phụ thuộc bằng các thành phần <strong>độc lập nền tảng</strong> (lightweight) và phong phú hơn (<code>JButton</code>, <code>JLabel</code>, <code>JTextField</code>...)."
        ],
        table: {
          headers: ["Tiêu chí", "AWT (java.awt)", "Swing (javax.swing)"],
          rows: [
            ["Tính phụ thuộc HĐH", "Phụ thuộc HĐH (Platform-dependent / Heavyweight)", "Độc lập HĐH (Platform-independent / Lightweight)"],
            ["Quan hệ kế thừa", "Thư viện GUI gốc trong Java", "Thuộc JFC, phát triển bổ sung (KHÔNG thay thế AWT)"],
            ["Tên thành phần mẫu", "Button, Label, TextField, Frame, Panel", "JButton, JLabel, JTextField, JFrame, JPanel (thêm tiền tố J)"]
          ]
        }
      },
      {
        heading: "2. Cây phân cấp Container & Các Component AWT (Slide 5, 7–10)",
        bullets: [
          "<strong>Cây phân cấp AWT (Slide 5):</strong> <code>Object → Component → Container</code>. Từ <code>Container</code> chia 2 nhánh: (1) <strong><code>Window</code></strong> → <code>Frame</code> và <code>Dialog</code>; (2) <strong><code>Panel</code></strong> → <code>Applet</code>.",
          "<strong><code>Panel</code> vs. <code>Dialog</code> (Slide 10):</strong> <code>Panel</code> là khung chứa các thành phần khác <strong>không có đường biên và tiêu đề</strong>; <code>Dialog</code> (slide gõ nhầm <code>Diaglog</code>) là cửa sổ <strong>có đường biên và tiêu đề</strong>.",
          "<strong><code>Button</code> (Slide 7):</strong> 2 constructor: <code>Button()</code>, <code>Button(String text)</code> — tạo ra sự kiện khi nhấn.",
          "<strong><code>Label</code> (Slide 8):</strong> 3 constructor: <code>Label()</code>, <code>Label(String text)</code>, <code>Label(String text, int alignment)</code> — <strong>chỉ đọc (read-only) và KHÔNG tạo ra sự kiện khi bị tác động!</strong>",
          "<strong><code>TextField</code> (Slide 9):</strong> Cho phép nhập 1 dòng và chỉnh sửa được; 4 constructor: <code>TextField()</code>, <code>TextField(String text)</code>, <code>TextField(int columns)</code>, <code>TextField(String text, int columns)</code>.",
          "<strong>Các Component khác (Slide 10):</strong> <code>Checkbox</code>, <code>Choice</code> (danh sách thả xuống có sẵn), <code>List</code> (danh sách chọn), <code>Scrollbar</code> (thanh trượt ngang/dọc)."
        ]
      },
      {
        heading: "3. 4 Layout Managers trong java.awt (Slide 11–15)",
        hot: "Ra nhiều · Mặc định & Constructor",
        table: {
          headers: ["Layout Manager", "Cơ chế sắp xếp & Mặc định", "Constructors trên Slide"],
          rows: [
            ["BorderLayout (Slide 12)", "Chia 5 vùng: NORTH, SOUTH, EAST, WEST, CENTER. Mặc định của Frame/Window. Mỗi vùng CHỈ chứa 1 đối tượng!", "BorderLayout(); BorderLayout(int hgap, int vgap)"],
            ["GridLayout (Slide 13)", "Lưới hàng × cột đều nhau, chèn từ trái → phải, trên → dưới. Mỗi ô chứa 1 đối tượng.", "GridLayout() (1×1); GridLayout(rows, cols); GridLayout(rows, cols, hgap, vgap)"],
            ["FlowLayout (Slide 14)", "Xếp liên tiếp theo dòng từ trái → phải. Mặc định của Panel! Mặc định căn giữa, hgap = 5, vgap = 5.", "FlowLayout(); FlowLayout(int align); FlowLayout(int align, int hgap, int vgap)"],
            ["CardLayout (Slide 15)", "Chồng lên nhau, mỗi lúc chỉ hiện 1 thành phần (vào trước hiện trước). Chuyển trang bằng next(Container parent).", "CardLayout() (gap = 0); CardLayout(int hgap, int vgap)"]
          ]
        }
      },
      {
        heading: "4. Xử lý Sự kiện — Event Handling (Slide 16–17)",
        hot: "Event Source & Listener",
        bullets: [
          "<strong>Khái niệm:</strong> Thay đổi trạng thái của một đối tượng GUI (click chuột, rê chuột, gõ phím...) gọi là một <strong>Sự kiện (Event)</strong>.",
          "<strong>Gói sự kiện:</strong> <code>java.awt.event</code> (chứa các lớp Event Object và các Listener Interface như <code>ActionListener</code>, <code>MouseListener</code>, <code>KeyListener</code>...).",
          "<strong>Mô hình ủy quyền (Delegation Event Model — Slide 16):</strong> <code>Event source</code> liên kết kết tập <code>1..*</code> với các <code>Event listener</code>; mỗi <code>Event listener</code> cài đặt (<code>implements</code>) một <code>Listener interface</code> tương ứng."
        ],
        code: `import javax.swing.*;
import java.awt.*;
import java.awt.event.*;

// Ví dụ Slide 17: Bấm JButton tăng giá trị JTextField từ 0 lên +1
public class CounterSwing extends JFrame implements ActionListener {
    private JTextField txtCount = new JTextField("0", 10);
    private JButton btnInc = new JButton("Tang +1");

    public CounterSwing() {
        setTitle("Demo Swing Counter");
        setLayout(new FlowLayout()); // Xếp ngang, mặc định căn giữa gap = 5
        txtCount.setEditable(false); // Không cho gõ tay
        btnInc.addActionListener(this); // Đăng ký ống nghe cho nút bấm
        add(txtCount);
        add(btnInc);
        setSize(280, 120);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setVisible(true);
    }

    @Override
    public void actionPerformed(ActionEvent e) {
        int val = Integer.parseInt(txtCount.getText());
        txtCount.setText(String.valueOf(val + 1));
    }
}`
      }
    ],
    traps: [
      "<strong>Bẫy Swing vs AWT:</strong> Swing phát triển <strong>bổ sung (KHÔNG thay thế hoàn toàn)</strong> AWT và dùng chung gói sự kiện <code>java.awt.event</code> cùng các Layout của <code>java.awt</code>!",
      "<strong>Bẫy <code>Label</code>:</strong> <code>Label</code> là thành phần <strong>chỉ đọc</strong> và <strong>KHÔNG phát sinh sự kiện</strong> khi tương tác (cảnh báo Slide 9 in nhầm 2 dòng lưu ý này sang <code>TextField</code>!).",
      "<strong>Bẫy Layout mặc định:</strong> <code>BorderLayout</code> là mặc định của <strong>Frame / JFrame</strong> (5 vùng, thêm component thứ 2 vào cùng 1 vùng sẽ ghi đè component trước!); còn <code>FlowLayout</code> là mặc định của <strong>Panel / JPanel</strong> (khoảng cách mặc định = <strong>5</strong>, còn <code>CardLayout</code> mặc định = <strong>0</strong>).",
      "<strong>Bẫy chính tả trên slide:</strong> Slide có vài lỗi gõ nhỏ (<code>Jbutton</code>, <code>Diaglog</code>, <code>alignement</code>); khi viết code thật luôn dùng đúng <code>JButton</code>, <code>Dialog</code>."
    ]
  },
  {
    id: 11,
    badge: "C11",
    examTag: "Ra nhiều · Khó (JDBC)",
    teacherFocus: "PHẦN DATABASE TRONG JAVA OOP (KHÓ & RẤT NHIỀU BẪY CODE!): Nắm chắc 9 Interface vs 4 Class trong java.sql, 4 bước kết nối JDBC, phân biệt Statement vs PreparedStatement (bẫy slide createPreparedStatement() vs hàm thật prepareStatement(sql), tham số ? tính từ 1), kiểu trả về executeQuery/executeUpdate/execute/executeBatch, con trỏ ResultSet (beforeFirst, scrollable vs forward-only) và ResultSetMetaData!",
    short: "Database JDBC (Khó)",
    title: "Chương 11: Lập trình CSDL trong Java với JDBC (Database OOP)",
    source: "BG_Java_Chuong11_Lap_trinh_JDBC_new.pdf (15 slides)",
    sections: [
      {
        heading: "1. Kiến trúc JDBC, Gói java.sql (9 Interface & 4 Class) & SQLException (Slide 4–6)",
        hot: "Rất hay bẫy Interface vs Class!",
        bullets: [
          "<strong>JDBC (Java Database Connectivity):</strong> API chuẩn của Java dùng kết nối và thao tác với nhiều Hệ quản trị CSDL khác nhau (MySQL, SQL Server, Oracle, PostgreSQL, Derby, SQLite, MS Access...).",
          "<strong>Kiến trúc phân tầng (Slide 5):</strong> <code>Java Application → JDBC API → JDBC Driver Manager → JDBC Driver → Database</code>.",
          "<strong>Gói <code>java.sql</code> (Slide 4 — PHẢI THUỘC PHÂN LOẠI!):</strong>",
          "• <strong>9 Interface:</strong> <code>Driver</code>, <code>Connection</code>, <code>Statement</code>, <code>PreparedStatement</code>, <code>CallableStatement</code>, <code>ResultSet</code>, <code>ResultSetMetaData</code>, <code>DatabaseMetaData</code>, <code>RowSet</code>.",
          "• <strong>4 Class:</strong> <code>DriverManager</code>, <code>Blob</code>, <code>Clob</code>, <code>Types</code>.",
          "<strong><code>SQLException</code> (Slide 6):</strong> Là <strong>Checked Exception</strong> (bắt buộc <code>try-catch</code> hoặc <code>throws</code>). Một <code>SQLException</code> có thể nối chuỗi tới nhiều lỗi khác qua <strong><code>getNextException()</code></strong>; từ <strong>Java SE6</strong> triển khai <code>Iterable&lt;Throwable&gt;</code> nên duyệt được bằng <code>for (Throwable t : sqlException)</code>."
        ],
        table: {
          headers: ["DBMS", "Nhà cung cấp Driver", "Tên tệp JAR (Slide 8)"],
          rows: [
            ["MySQL", "Oracle Corporation", "mysql-connector-java-VERSION.jar"],
            ["SQL Server", "Microsoft Corporation", "sqljdbc41.jar, sqljdbc42.jar"],
            ["Oracle", "Oracle Corporation", "ojdbc6.jar, ojdbc7.jar, ojdbc8.jar"],
            ["PostgreSQL", "PostgreSQL Global Dev Group", "postgresql-VERSION.jar"],
            ["Apache Derby", "Apache Software Foundation", "derby.jar, derbyclient.jar"],
            ["SQLite", "Xerial.org", "sqlite-jdbc-VERSION.jar"],
            ["Microsoft Access", "UCanAccess.com", "ucanaccess-VERSION.jar"]
          ]
        }
      },
      {
        heading: "2. Quy trình 4 Bước kết nối & Statement vs. PreparedStatement (Slide 7–11)",
        hot: "Ra nhiều · Bẫy executeQuery vs executeUpdate",
        bullets: [
          "<strong>Bước 1 — Nạp Driver (Slide 8):</strong> <code>Class.forName(\"com.mysql.jdbc.Driver\");</code> (MySQL 8+ chuẩn là <code>com.mysql.cj.jdbc.Driver</code>; nếu thiếu JAR ném <code>ClassNotFoundException</code>).",
          "<strong>Bước 2 — Thiết lập kết nối (Slide 9):</strong> <code>Connection conn = DriverManager.getConnection(\"jdbc:mysql://localhost:3306/DB_Name\", \"root\", \"*****\");</code>",
          "<strong>Bước 3 — Tạo và thực thi truy vấn (Slide 10–11):</strong>",
          "• <strong><code>Statement</code></strong> (<code>conn.createStatement()</code>): thực thi câu SQL tĩnh không tham số.",
          "• <strong><code>PreparedStatement</code></strong> (<strong>Lưu ý lỗi Slide 11:</strong> slide ghi <code>conn.createPreparedStatement()</code> nhưng tên hàm THẬT trong Java là <strong><code>conn.prepareStatement(sql)</code></strong>!): dùng cho SQL <strong>có dấu <code>?</code> tham số</strong>, biên dịch sẵn (nhanh hơn khi chạy lặp) và <strong>chống SQL Injection</strong>!",
          "• Các hàm gán tham số <code>setInt(paramIndex, val)</code>, <code>setString</code>, <code>setFloat</code>, <code>setDouble</code> đánh số <strong><code>paramIndex</code> bắt đầu từ <code>1</code></strong> (KHÔNG phải <code>0</code>!). Khi gọi <code>pst.executeQuery()</code> / <code>pst.executeUpdate()</code> thì <strong>KHÔNG truyền chuỗi SQL</strong> vào nữa!"
        ],
        table: {
          headers: ["Phương thức thực thi (Slide 10–11)", "Kiểu trả về", "Dùng cho lệnh SQL nào?"],
          rows: [
            ["executeQuery(sql) / pst.executeQuery()", "ResultSet", "CHỈ dùng cho lệnh truy vấn dữ liệu SELECT"],
            ["executeUpdate(sql) / pst.executeUpdate()", "int", "INSERT, UPDATE, DELETE (trả về số dòng bị ảnh hưởng) & CREATE, DROP (trả về 0)"],
            ["execute(sql)", "boolean", "Lệnh SQL tổng quát / trả về nhiều kết quả (true nếu kết quả đầu là ResultSet)"],
            ["executeBatch()", "int[]", "Thực thi đồng loạt một lô (batch) nhiều câu lệnh SQL"]
          ]
        }
      },
      {
        heading: "3. Xử lý ResultSet (Con trỏ & Scrollable) & ResultSetMetaData (Slide 12–13)",
        hot: "Rất hay bẫy con trỏ & chỉ số cột 1-based",
        bullets: [
          "<strong><code>ResultSet</code> (Slide 12):</strong> Chứa toàn bộ các dòng kết quả do <code>SELECT</code> trả về. Ban đầu con trỏ đứng <strong>TRƯỚC dòng đầu tiên (beforeFirst)</strong> → BẮT BUỘC gọi <code>rs.next()</code> trước khi đọc dữ liệu (quên gọi ném <code>SQLException</code>!).",
          "<strong>6 hàm di chuyển con trỏ trên Slide 12 (đều trả về <code>boolean</code>):</strong> <code>next()</code> (tiến 1 dòng), <code>previous()</code> (lùi 1 dòng), <code>first()</code> (về dòng đầu), <code>last()</code> (tới dòng cuối), <code>absolute(int row)</code> (nhảy tới dòng thứ <code>row</code>; số âm tính từ cuối lên), <code>relative(int row)</code> (dịch tương đối <code>+row</code> tiến / <code>-row</code> lùi).",
          "<strong>Scrollable vs. Forward-Only (Slide 12):</strong> Mặc định <code>conn.createStatement()</code> là <code>TYPE_FORWARD_ONLY</code> (CHỈ đi tới bằng <code>next()</code>; gọi <code>previous()/first()/last()</code> sẽ ném <code>SQLException</code>!). Muốn cuộn 2 chiều phải truyền hằng số: <code>conn.createStatement(ResultSet.TYPE_SCROLL_INSENSITIVE, ResultSet.CONCUR_READ_ONLY)</code> (hoặc <code>TYPE_SCROLL_SENSITIVE</code>).",
          "<strong><code>ResultSetMetaData</code> (Slide 13):</strong> Lấy bằng <code>ResultSetMetaData rsmd = rs.getMetaData();</code> để đọc cấu trúc cột kết quả: <code>getColumnCount()</code> (tổng số cột), <code>getColumnName(int index)</code>, <code>getColumnTypeName(int index)</code>, <code>getTableName(int index)</code> — <strong>tất cả chỉ số cột đều bắt đầu từ <code>1</code>!</strong>"
        ],
        code: `String url = "jdbc:mysql://localhost:3306/student_db";
String sql = "SELECT ID, Name, Java FROM students WHERE Java >= ?";

// try-with-resources tự động đóng Connection, PreparedStatement, ResultSet!
try (Connection conn = DriverManager.getConnection(url, "root", "");
     PreparedStatement pst = conn.prepareStatement(sql)) {

    pst.setDouble(1, 8.0); // BẮT ĐẦU TỪ 1 (viết 0 -> SQLException!)
    try (ResultSet rs = pst.executeQuery()) { // KHÔNG truyền lại biến sql!
        ResultSetMetaData rsmd = rs.getMetaData();
        System.out.println("So cot: " + rsmd.getColumnCount());
        while (rs.next()) { // Bắt buộc gọi next() trước khi đọc cột!
            System.out.println(rs.getInt(1) + " - " + rs.getString("Name")
                + " - " + rs.getDouble("Java"));
        }
    }
} catch (SQLException e) {
    for (Throwable t : e) t.printStackTrace(); // Iterable<Throwable> từ Java SE6
}`
      }
    ],
    traps: [
      "<strong>Bẫy Interface vs. Class trong <code>java.sql</code>:</strong> <code>Connection</code>, <code>Statement</code>, <code>PreparedStatement</code>, <code>ResultSet</code>, <code>Driver</code> đều là <strong>Interface</strong> (KHÔNG thể dùng <code>new Connection()</code>!); còn <strong><code>DriverManager</code> là Class</strong> (gọi static <code>DriverManager.getConnection(...)</code>)!",
      "<strong>Bẫy Slide 11 <code>createPreparedStatement()</code>:</strong> Slide ghi nhầm <code>conn.createPreparedStatement()</code> — trong đề code Java chuẩn tên phương thức là <strong><code>conn.prepareStatement(String sql)</code></strong>!",
      "<strong>Bẫy chỉ số bắt đầu từ <code>1</code>:</strong> Cả tham số <code>?</code> trong <code>pst.setString(1, ...)</code>, cột trong <code>rs.getString(1)</code> lẫn <code>rsmd.getColumnName(1)</code> đều tính từ <strong><code>1</code></strong> — viết <code>0</code> sẽ ném <code>SQLException</code> lúc chạy!",
      "<strong>Bẫy <code>executeQuery()</code> vs. <code>executeUpdate()</code>:</strong> Dùng <code>executeQuery()</code> để chạy <code>INSERT/UPDATE/DELETE</code> hoặc dùng <code>executeUpdate()</code> để chạy <code>SELECT</code> đều ném <code>SQLException</code>!",
      "<strong>Bẫy quên <code>rs.next()</code> & <code>TYPE_FORWARD_ONLY</code>:</strong> Đọc <code>rs.getString(1)</code> ngay trước khi gọi <code>rs.next()</code>, hoặc gọi <code>rs.previous()</code> / <code>rs.last()</code> trên <code>Statement</code> tạo mặc định đều ném <code>SQLException</code>!"
    ]
  },
  {
    id: 12,
    badge: "C12",
    examTag: "Ra nhiều · Khó",
    teacherFocus: "CHUYÊN ĐỀ MỞ RỘNG ĂN ĐIỂM 9–10 — Thầy nhấn mạnh riêng trên lớp: Stack vs Heap (biến lưu ở đâu?), Vector (synchronized) & Enumeration (Bài 7 rất khó), Hashtable (Key–Value, put, duyệt bằng for-each + Map.Entry), và Comparable (sắp xếp nhỏ → lớn).",
    short: "Vector, Hashtable & Stack/Heap",
    title: "Chuyên đề 12 (Note giảng): Stack vs. Heap, Vector & Enumeration, Hashtable & Comparable",
    source: "Trọng tâm buổi giảng trên lớp (OneNote) + Chuẩn Java Collections & JVM Memory",
    sections: [
      {
        heading: "1. Bộ nhớ JVM: Stack vs. Heap vs. Method Area (Metaspace)",
        hot: "Ra nhiều · Biến lưu ở đâu?",
        bullets: [
          "<strong>Stack Memory (Ngăn xếp):</strong> Lưu <strong>lời gọi phương thức (stack frames)</strong>, <strong>biến cục bộ (local variables)</strong> kiểu nguyên thủy và <strong>biến tham chiếu (reference variables)</strong> trỏ tới đối tượng. Mỗi luồng (thread) có Stack riêng; đầy Stack ném <code>StackOverflowError</code>.",
          "<strong>Heap Memory (Vùng nhớ động):</strong> Lưu <strong>toàn bộ đối tượng được tạo bằng <code>new</code></strong> (bao gồm cả Mảng, <code>String</code> từ <code>new</code>, các <strong>thuộc tính instance</strong> nằm bên trong đối tượng). Dùng chung giữa các luồng và được Garbage Collector dọn dẹp; đầy Heap ném <code>OutOfMemoryError</code>.",
          "<strong>Method Area / Metaspace:</strong> Lưu metadata của lớp (bytecode, danh sách phương thức) và <strong>biến <code>static</code></strong> (cùng hằng số trong runtime constant pool)."
        ],
        code: `public static void main(String[] args) {
    int n = 10;                    // 'n' (primitive local) -> STACK
    Point3D p1, p2;                // 'p1', 'p2' (reference vars) -> STACK
    p1 = new Point3D(2, 3, 4);     // Object Point3D + fields (x,y,z) -> HEAP
    p2 = p1;                       // p2 trên STACK trỏ cùng 1 object trên HEAP với p1!
}`
      },
      {
        heading: "2. Vector vs. ArrayList & Duyệt phần tử bằng Enumeration vs. Iterator",
        hot: "Có thi · Khó (Enumeration)",
        bullets: [
          "<strong><code>Vector&lt;E&gt;</code> (<code>java.util.Vector</code>):</strong> Mảng động tương tự <code>ArrayList</code> nhưng các phương thức chính đều có từ khóa <strong><code>synchronized</code> (thread-safe)</strong> → xử lý đa luồng an toàn hơn, đổi lại chậm hơn <code>ArrayList</code> ở môi trường đơn luồng.",
          "<strong>Cơ chế mở rộng dung lượng (Capacity Growth):</strong> Khi đầy mảng bên trong, <code>Vector</code> tăng gấp đôi dung lượng (<strong>+100% / 2×</strong>, mặc định ban đầu là 10), còn <code>ArrayList</code> tăng khoảng <strong>+50% (1.5×)</strong>.",
          "<strong>Duyệt phần tử (Traversal):</strong> <code>Vector</code> hỗ trợ cả <strong><code>Enumeration</code></strong> (<code>v.elements()</code>) và <code>Iterator</code> (<code>v.iterator()</code>); <code>ArrayList</code> CHỈ hỗ trợ <code>Iterator</code> và <code>ListIterator</code> (KHÔNG có <code>Enumeration</code>)."
        ],
        table: {
          headers: ["Tiêu chí", "Vector", "ArrayList"],
          rows: [
            ["Đồng bộ hóa (Thread-safety)", "Synchronized (an toàn đa luồng)", "Non-synchronized (nhanh hơn ở đơn luồng)"],
            ["Tăng dung lượng khi đầy", "Tăng 100% (gấp đôi: 2×)", "Tăng ~50% (1.5×)"],
            ["Cách duyệt (Traversal)", "Hỗ trợ cả Enumeration & Iterator", "Chỉ hỗ trợ Iterator & ListIterator"],
            ["Tốc độ thực thi", "Chậm hơn do khóa synchronized", "Nhanh hơn"]
          ]
        },
        code: `Vector<String> v = new Vector<>();
v.add("Java"); v.add("OOP"); v.add("VKU");

// Cách duyệt đặc trưng của Vector bằng Enumeration (CHỈ ĐỌC, không có remove()):
Enumeration<String> en = v.elements();
while (en.hasMoreElements()) {
    System.out.println(en.nextElement());
}
// Phân biệt: Iterator dùng hasNext(), next(), và CÓ remove() (fail-fast)!`
      },
      {
        heading: "3. Hashtable vs. HashMap & Duyệt bằng Map.Entry",
        hot: "Ra nhiều · put & Map.Entry",
        bullets: [
          "<strong><code>Hashtable&lt;K, V&gt;</code>:</strong> Cấu trúc bảng băm lưu các cặp <strong>Key – Value</strong> (như cuốn từ điển). Thêm/cập nhật bằng <strong><code>put(key, value)</code></strong> (nếu trùng key sẽ ghi đè value cũ và trả về value cũ!), lấy bằng <code>get(key)</code>, xóa bằng <code>remove(key)</code>.",
          "<strong>Ràng buộc <code>null</code> cực gắt của <code>Hashtable</code>:</strong> <code>Hashtable</code> là <code>synchronized</code> và <strong>TUYỆT ĐỐI KHÔNG cho phép <code>null</code> key lẫn <code>null</code> value</strong> — gọi <code>ht.put(null, \"A\")</code> hoặc <code>ht.put(\"A\", null)</code> ném ngay <strong><code>NullPointerException</code></strong>! (Trong khi <code>HashMap</code> cho phép 1 <code>null</code> key và nhiều <code>null</code> value).",
          "<strong>Duyệt <code>Hashtable</code> bằng <code>for-each</code> &amp; <code>Map.Entry</code>:</strong> Dùng <code>for (Map.Entry&lt;K, V&gt; entry : ht.entrySet())</code> (lưu ý: từ interface <strong><code>java.util.Map</code></strong>, KHÔNG phải <code>Math</code>!), hoặc dùng <code>Enumeration</code> qua <code>ht.keys()</code> / <code>ht.elements()</code>."
        ],
        table: {
          headers: ["Tiêu chí", "Hashtable", "HashMap"],
          rows: [
            ["Đồng bộ hóa", "Synchronized (thread-safe)", "Non-synchronized (nhanh hơn)"],
            ["Null Key / Null Value", "CẤM CẢ HAI (ném NullPointerException)", "Cho phép 1 null key & nhiều null value"],
            ["Duyệt bằng Enumeration", "Có (keys() / elements())", "Không (chỉ dùng Iterator / for-each entrySet)"],
            ["Kế thừa lớp gốc", "extends Dictionary, implements Map", "extends AbstractMap, implements Map"]
          ]
        },
        code: `Hashtable<String, Integer> scores = new Hashtable<>();
scores.put("An", 9);
scores.put("Binh", 10);
scores.put("An", 10); // Trùng key "An" -> ghi đè 9 thành 10!

for (Map.Entry<String, Integer> entry : scores.entrySet()) {
    System.out.println(entry.getKey() + " -> " + entry.getValue());
}`
      },
      {
        heading: "4. Interface Comparable<T> (Sắp xếp đối tượng) & Bẫy compareTo",
        hot: "Ra nhiều · Sắp xếp tăng dần",
        bullets: [
          "<strong><code>Comparable&lt;T&gt;</code> (<code>java.lang.Comparable</code>):</strong> Interface định nghĩa thứ tự sắp xếp tự nhiên (<em>natural ordering</em>) cho lớp tự tạo, chỉ có 1 phương thức duy nhất: <strong><code>public int compareTo(T other)</code></strong>.",
          "<strong>Quy ước giá trị trả về của <code>a.compareTo(b)</code>:</strong> Trả về số <strong>âm (&lt; 0)</strong> nếu <code>a &lt; b</code> (đứng trước); trả về <strong><code>0</code></strong> nếu bằng nhau; trả về số <strong>dương (&gt; 0)</strong> nếu <code>a &gt; b</code> (đứng sau).",
          "<strong>Tăng dần vs. Giảm dần:</strong> Tăng dần dùng <code>Double.compare(this.gpa, o.gpa)</code> (hoặc <code>Integer.compare(this.age, o.age)</code>); giảm dần đảo ngược <code>Double.compare(o.gpa, this.gpa)</code>.",
          "<strong>So sánh <code>Comparable</code> vs. <code>Comparator</code>:</strong> <code>Comparable</code> (<code>java.lang</code>, hàm <code>compareTo(o)</code>) viết trực tiếp bên trong lớp (1 tiêu chí chính); <code>Comparator</code> (<code>java.util</code>, hàm <code>compare(o1, o2)</code>) tạo ngoài lớp để sắp xếp linh hoạt theo nhiều tiêu chí khác nhau."
        ],
        code: `class Student implements Comparable<Student> {
    String name;
    double gpa;
    Student(String n, double g) { name = n; gpa = g; }

    @Override
    public int compareTo(Student o) {
        // CHUẨN (tăng dần): tránh bẫy (int)(this.gpa - o.gpa) vì 8.5 - 8.1 = 0.4 ép int thành 0!
        return Double.compare(this.gpa, o.gpa);
    }
}`
      }
    ],
    traps: [
      "<strong>Bẫy <code>(int)(this.gpa - o.gpa)</code> trong <code>compareTo</code>:</strong> Với <code>gpa = 8.5</code> và <code>8.1</code>, hiệu <code>0.4</code> ép sang <code>int</code> bị cắt thành <code>0</code> (báo sai là bằng nhau!). Luôn dùng <code>Double.compare(...)</code> hoặc <code>Integer.compare(...)</code>!",
      "<strong>Bẫy <code>Hashtable</code> với <code>null</code>:</strong> <code>ht.put(\"k\", null)</code> hoặc <code>ht.put(null, 1)</code> đều biên dịch qua nhưng ném <strong><code>NullPointerException</code></strong> lúc chạy!",
      "<strong>Bẫy <code>Enumeration</code> vs <code>Iterator</code>:</strong> <code>Enumeration</code> <strong>KHÔNG có hàm <code>remove()</code></strong> và không ném <code>ConcurrentModificationException</code>; còn xóa trực tiếp trong <code>for-each</code> (vốn dùng <code>Iterator</code> ngầm) sẽ ném <strong><code>ConcurrentModificationException</code></strong>!",
      "<strong>Bẫy <code>Vector.capacity()</code> vs <code>size()</code>:</strong> <code>new Vector&lt;&gt;()</code> ban đầu có <code>size() = 0</code> nhưng <code>capacity() = 10</code>; khi thêm phần tử thứ 11, <code>capacity()</code> nhảy gấp đôi lên <strong>20</strong>!"
    ]
  }
];
