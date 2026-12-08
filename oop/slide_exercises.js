/* ==========================================================================
   Java OOP Exam Studio — Bài Tập Cuối Chương Slide Thầy Nguyễn Sĩ Thìn (Ch 1–9)
   Trích nguyên văn từ 9 file PDF slide trên NotebookLM + Lời giải Java chuẩn
   ========================================================================== */

window.OOP_SLIDE_EXERCISES = [
  {
    ch: 1,
    slideRef: "BG_Java_Chuong01_Tong_quan_new.pdf · Slide 21/22",
    title: "Bài thực hành Chương 1 — Cài đặt JDK, cấu hình PATH & Hello World",
    examTag: "Nền tảng · JVM/JDK",
    prompt: [
      "1. Tìm và tải phần mềm JDK 14 (hoặc JDK LTS 17/21 mới hơn) về máy tính.",
      "2. Cài đặt JDK vào máy tính.",
      "3. Thiết lập đường dẫn PATH của thư mục jdk/bin trong Environment Variables.",
      "4. Tìm và tải phần mềm Eclipse IDE (hoặc Apache NetBeans IDE).",
      "5. Cài đặt Eclipse IDE.",
      "6. Soạn 1 chương trình đơn giản nhất trong Eclipse.",
      "7. Chạy chương trình xem kết quả."
    ],
    hints: [
      "Kiểm tra cấu hình PATH thành công bằng cửa sổ CMD/PowerShell: gõ `javac -version` và `java -version`.",
      "Tên file `.java` bắt buộc trùng khít (phân biệt chữ hoa/thường) với tên `public class`."
    ],
    solutionTitle: "Hướng dẫn thiết lập & Chương trình HelloWorld.java chuẩn",
    code: `// File: HelloWorld.java (tên file PHẢI trùng tên public class)
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Xin chao Java OOP - VKU!");
        System.out.println("Java version: " + System.getProperty("java.version"));
    }
}

/* --- CÁC BƯỚC CÀI ĐẶT & KIỂM TRA TRÊN WINDOWS ---
1. Tải & cài đặt JDK (ví dụ: C:\\Program Files\\Java\\jdk-21\\)
2. Mở System Properties -> Environment Variables -> System variables:
   - Thêm JAVA_HOME = C:\\Program Files\\Java\\jdk-21
   - Sửa biến Path -> New -> %JAVA_HOME%\\bin
3. Mở CMD mới (phải mở lại CMD sau khi sửa Path) và chạy:
   javac -version   // Kiểm tra trình biên dịch (Compiler)
   java -version    // Kiểm tra máy ảo JVM chạy bytecode
4. Biên dịch & chạy thử bằng dòng lệnh (hoặc bấm Run trong Eclipse):
   javac HelloWorld.java   -> sinh ra file HelloWorld.class (Bytecode)
   java HelloWorld         -> KHÔNG gõ đuôi .class khi chạy!
*/`,
    explanation: [
      "<strong>JDK vs JRE vs JVM:</strong> JDK chứa cả <code>javac</code> (trình biên dịch) + JRE; JRE chứa JVM + thư viện lõi. Phải trỏ <code>PATH</code> vào <code>jdk/bin</code> để Windows nhận lệnh <code>javac</code> và <code>java</code> ở mọi thư mục.",
      "<strong>Quy trình 2 bước của Java:</strong> <code>javac HelloWorld.java</code> dịch mã nguồn thành Bytecode (<code>HelloWorld.class</code>); <code>java HelloWorld</code> nạp Bytecode lên JVM thực thi (Write Once, Run Anywhere).",
      "<strong>Bẫy thi trắc nghiệm:</strong> Chữ ký hàm <code>main</code> bắt buộc là <code>public static void main(String[] args)</code>; quên <code>static</code> thì biên dịch vẫn qua nhưng chạy báo lỗi không tìm thấy điểm vào (<code>main</code>)."
    ],
    bonus: []
  },
  {
    ch: 2,
    slideRef: "BG_Java_Chuong02_Nhap_Xuat_Cau_truc_dieu_khien_new.pdf · Slide 15/16",
    title: "Bài thực hành Chương 2 — Quản lý sinh viên (Person / Student + Sắp xếp tăng dần)",
    examTag: "Nhập xuất · Kế thừa cơ bản",
    prompt: [
      "Anh/Chị hãy viết chương trình quản lý sinh viên gồm các chức năng sau:",
      "- Cho phép nhập vào danh sách sinh viên.",
      "- Hiển thị danh sách sinh viên.",
      "- Sắp xếp sinh viên theo điểm trung bình tăng dần.",
      "Biết rằng lớp Student được kế thừa từ lớp cha Person:",
      "+ Lớp Person gồm các thuộc tính: name, age.",
      "+ Lớp Student kế thừa lớp Person gồm các thuộc tính bổ sung: ID (Mã sinh viên), average (điểm trung bình)."
    ],
    hints: [
      "Ở phạm vi Chương 2, dùng <code>Scanner</code> nhập liệu, lưu danh sách bằng mảng cố định <code>Student[]</code> và sắp xếp bằng 2 vòng <code>for</code> lồng nhau (Interchange Sort).",
      "Lưu ý: Đề bài này sẽ được nâng cấp lại ở Chương 4 bằng <code>ArrayList&lt;Student&gt;</code> và <code>Comparable</code> (xem mục Chương 4 bên dưới)."
    ],
    solutionTitle: "Lời giải Java chuẩn Chương 2 (Scanner + Mảng Student[] + Interchange Sort)",
    code: `import java.util.Scanner;

class Person {
    protected String name;
    protected int age;

    public Person() {}

    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }
}

class Student extends Person {
    private String id;
    private double average;

    public Student() {}

    public Student(String id, String name, int age, double average) {
        super(name, age); // Gọi constructor lớp cha Person
        this.id = id;
        this.average = average;
    }

    public String getId() { return id; }
    public double getAverage() { return average; }

    public void display() {
        System.out.printf("%-10s | %-20s | %3d | %5.2f%n", id, name, age, average);
    }
}

public class StudentManagerCh2 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Nhap so luong sinh vien n = ");
        int n = Integer.parseInt(sc.nextLine().trim());
        Student[] list = new Student[n];

        // 1. Nhập danh sách sinh viên
        for (int i = 0; i < n; i++) {
            System.out.println("--- Nhap sinh vien thu " + (i + 1) + " ---");
            System.out.print("Ma SV (ID): ");
            String id = sc.nextLine();
            System.out.print("Ho ten: ");
            String name = sc.nextLine();
            System.out.print("Tuoi: ");
            int age = Integer.parseInt(sc.nextLine().trim());
            System.out.print("Diem TB: ");
            double avg = Double.parseDouble(sc.nextLine().trim());

            list[i] = new Student(id, name, age, avg);
        }

        // 2. Hiển thị danh sách ban đầu
        System.out.println("\\n=== DANH SACH SINH VIEN ===");
        for (Student s : list) {
            s.display();
        }

        // 3. Sắp xếp tăng dần theo average (Interchange Sort)
        for (int i = 0; i < n - 1; i++) {
            for (int j = i + 1; j < n; j++) {
                if (list[i].getAverage() > list[j].getAverage()) {
                    Student temp = list[i];
                    list[i] = list[j];
                    list[j] = temp;
                }
            }
        }

        System.out.println("\\n=== SAU KHI SAP XEP TANG DAN THEO DIEM TB ===");
        for (Student s : list) {
            s.display();
        }
        sc.close();
    }
}`,
    explanation: [
      "<strong>Tránh bẫy trôi lệnh <code>Scanner</code>:</strong> Thay vì gọi <code>sc.nextInt()</code> rồi <code>sc.nextLine()</code> (dễ nuốt mất ký tự xuống dòng <code>\\n</code>), dùng <code>Integer.parseInt(sc.nextLine().trim())</code> giúp đọc sạch cả dòng không bao giờ bị trôi.",
      "<strong>Kế thừa <code>super(name, age)</code>:</strong> Phải đặt ở dòng đầu tiên trong constructor của <code>Student</code> để khởi tạo thuộc tính thừa hưởng từ <code>Person</code>.",
      "<strong>Hoán đổi 2 đối tượng trong mảng:</strong> <code>Student temp = list[i];</code> chỉ hoán đổi biến tham chiếu trỏ tới đối tượng trên Heap, rất nhanh và không sao chép dữ liệu đối tượng."
    ],
    bonus: [
      {
        title: "Bài tập nhỏ trên Slide 10–14 Chương 2 (Tam giác, ax + b = 0, switch-case 1..3)",
        code: `// 1. Điều kiện 3 cạnh tam giác (Slide 11 - nguyên văn công thức thầy):
if ((a > 0) && (b > 0) && (c > 0) && (a < b + c) && (b < a + c) && (c < a + b)) {
    System.out.println("La 3 canh cua mot tam giac");
}

// 2. Giải phương trình bậc nhất ax + b = 0 (Slide 11):
if (a == 0) {
    if (b == 0) System.out.println("Vo so nghiem");
    else        System.out.println("Vo nghiem");
} else {
    System.out.printf("Nghiem x = %.2f%n", -b / a); // a, b kiểu double
}

// 3. Đọc số 1..3 bằng switch-case (Slide 14 - nhớ có break!):
switch (n) {
    case 1: System.out.println("Mot"); break;
    case 2: System.out.println("Hai"); break;
    case 3: System.out.println("Ba");  break;
    default: System.out.println("Ngoai pham vi 1..3");
}`
      }
    ]
  },
  {
    ch: 3,
    slideRef: "BG_Java_Chuong03_Vong_Lap_new.pdf · Slide 21/22",
    title: "Bài thực hành Chương 3 — In dãy số nguyên tố từ 1 đến 1000",
    examTag: "Vòng lặp for + break",
    prompt: [
      "Đề bài: Anh/Chị hãy viết chương trình in ra dãy số nguyên tố từ 1 đến 1000."
    ],
    hints: [
      "Sử dụng vòng lặp <code>for</code> kết hợp lệnh <code>break;</code>.",
      "Kiểm tra một số nguyên tố bằng cách thực hiện phép chia hết của chính số đó cho tất cả các số từ 2 đến căn bậc hai số đó (<code>Math.sqrt(n)</code>). Nếu có một trường hợp chia hết thì số đó không phải là số nguyên tố."
    ],
    solutionTitle: "Lời giải chuẩn dùng for + Math.sqrt(n) + break",
    code: `public class PrimeNumbers1To1000 {
    public static void main(String[] args) {
        int count = 0;
        System.out.println("Cac so nguyen to tu 1 den 1000:");

        // Bắt đầu từ 2 vì số 1 KHÔNG phải là số nguyên tố!
        for (int n = 2; n <= 1000; n++) {
            boolean isPrime = true;
            int limit = (int) Math.sqrt(n);

            for (int i = 2; i <= limit; i++) {
                if (n % i == 0) {
                    isPrime = false;
                    break; // Tìm thấy ước -> dừng vòng lặp trong ngay lập tức
                }
            }

            if (isPrime) {
                System.out.printf("%4d", n);
                count++;
                if (count % 10 == 0) {
                    System.out.println(); // Xuống dòng sau mỗi 10 số cho dễ nhìn
                }
            }
        }
        System.out.println("\\nTong cong co: " + count + " so nguyen to."); // 168 số
    }
}`,
    explanation: [
      "<strong>Bẫy kinh điển số 1:</strong> Số <code>1</code> <strong>không phải</strong> số nguyên tố (chỉ có 1 ước dương). Nếu chạy <code>for (int n = 1; ...)</code> mà không kiểm tra <code>n &lt; 2</code>, vòng trong <code>i = 2; i &lt;= 1</code> không chạy nên in nhầm số 1!",
      "<strong>Tại sao chỉ duyệt tới <code>Math.sqrt(n)</code>?</strong> Nếu <code>n = a * b</code> thì ít nhất một trong hai thừa số phải <code>&lt;= √n</code>. Nhờ vậy giảm độ phức tạp từ O(n) xuống O(√n) cho mỗi số.",
      "<strong>Tác dụng của <code>break;</code>:</strong> Chỉ thoát vòng <code>for (int i...)</code> bên trong ngay khi phát hiện ước đầu tiên, không làm dừng vòng <code>for (int n...)</code> bên ngoài.",
      "<strong>Kết quả kiểm chứng:</strong> Từ 1 đến 1000 có đúng <strong>168</strong> số nguyên tố (số đầu là <code>2</code>, số cuối là <code>997</code>)."
    ],
    bonus: [
      {
        title: "Các bài tập trên Slide 4, 14, 17 Chương 3 (Tổng lẻ 1..99, Mật khẩu while, Không nguyên tố 1..100)",
        code: `// 1. Tổng các số lẻ từ 1 đến 99 (Slide 4-5) -> Kết quả = 2500
int sum = 0;
for (int i = 1; i <= 99; i += 2) sum += i;

// 2. Bài toán kiểm tra mật khẩu người dùng (Slide 14):
// Đáp án slide: Dùng vòng lặp while (vì chưa biết trước số lần nhập sai).

// 3. In các số KHÔNG PHẢI số nguyên tố từ 1..100 dùng continue (Slide 17):
for (int n = 1; n <= 100; n++) {
    if (n == 1) { System.out.print(n + " "); continue; } // 1 không phải SNT!
    boolean isPrime = true;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) { isPrime = false; break; }
    }
    if (isPrime) continue; // Bỏ qua SNT, chỉ in hợp số & số 1
    System.out.print(n + " ");
}`
      }
    ]
  },
  {
    ch: 4,
    slideRef: "BG_Java_Chuong04_Mang_new.pdf.pdf · Slide 16/17",
    title: "Bài thực hành cuối Chương 4 — Quản lý sinh viên nâng cấp (ArrayList + Comparable)",
    examTag: "Ra nhiều · ArrayList + Comparable",
    prompt: [
      "Anh/Chị hãy viết chương trình quản lý sinh viên gồm các chức năng sau:",
      "- Cho phép nhập vào danh sách sinh viên.",
      "- Hiển thị danh sách sinh viên.",
      "- Sắp xếp sinh viên theo điểm trung bình tăng dần.",
      "Biết rằng lớp Student được kế thừa từ lớp cha Person:",
      "+ Lớp Person gồm các thuộc tính: name, age.",
      "+ Lớp Student kế thừa lớp Person gồm các thuộc tính bổ sung: ID (Mã sinh viên), average (điểm trung bình)."
    ],
    hints: [
      "Slide Chương 4 lặp lại bài toán sinh viên để sinh viên áp dụng <strong>Mảng động <code>ArrayList&lt;Student&gt;</code></strong> (hoặc <code>Vector&lt;Student&gt;</code>) thay cho mảng tĩnh.",
      "Kết hợp cài đặt interface <code>Comparable&lt;Student&gt;</code> (phần thầy nhấn mạnh ở Note buổi giảng!) để gọi <code>Collections.sort(list)</code>."
    ],
    solutionTitle: "Lời giải chuẩn OOP 10 điểm (ArrayList + Comparable + Double.compare)",
    code: `import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

class Person {
    private String name;
    private int age;

    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public String getName() { return name; }
    public int getAge() { return age; }
}

// Cài đặt Comparable<Student> để sắp xếp tăng dần theo average
class Student extends Person implements Comparable<Student> {
    private String id;
    private double average;

    public Student(String id, String name, int age, double average) {
        super(name, age);
        this.id = id;
        this.average = average;
    }

    public String getId() { return id; }
    public double getAverage() { return average; }

    @Override
    public int compareTo(Student other) {
        // LUÔN dùng Double.compare thay vì (int)(this.average - other.average)
        // vì (int)(8.7 - 8.2) = (int)(0.5) = 0 -> SAI thứ tự!
        return Double.compare(this.average, other.average);
    }

    @Override
    public String toString() {
        return String.format("%-10s | %-20s | %3d | %5.2f", id, getName(), getAge(), average);
    }
}

public class StudentManagerCh4 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Student> list = new ArrayList<>();

        System.out.print("Nhap so luong sinh vien: ");
        int n = Integer.parseInt(sc.nextLine().trim());

        for (int i = 0; i < n; i++) {
            System.out.println("--- Sinh vien " + (i + 1) + " ---");
            System.out.print("ID: ");
            String id = sc.nextLine();
            System.out.print("Name: ");
            String name = sc.nextLine();
            System.out.print("Age: ");
            int age = Integer.parseInt(sc.nextLine().trim());
            System.out.print("Average: ");
            double avg = Double.parseDouble(sc.nextLine().trim());
            list.add(new Student(id, name, age, avg));
        }

        System.out.println("\\n=== DANH SACH BAN DAU ===");
        for (Student s : list) System.out.println(s);

        // Sắp xếp tự động dựa vào compareTo() đã ghi đè
        Collections.sort(list);

        System.out.println("\\n=== SAP XEP TANG DAN THEO AVERAGE ===");
        for (Student s : list) System.out.println(s);
        sc.close();
    }
}`,
    explanation: [
      "<strong>Bẫy 10 điểm ở <code>compareTo()</code>:</strong> Tuyệt đối không viết <code>return (int)(this.average - other.average);</code> vì <code>8.7 - 8.2 = 0.5</code> ép sang <code>int</code> thành <code>0</code> (bằng nhau -> sai hoàn toàn!). Luôn dùng <code>Double.compare(this.average, other.average)</code>.",
      "<strong>Đóng gói tốt hơn Chương 2:</strong> Thuộc tính <code>name, age</code> trong <code>Person</code> để <code>private</code> và lớp con truy xuất qua <code>getName()</code>, <code>getAge()</code>.",
      "<strong>Lợi thế <code>ArrayList&lt;Student&gt;</code>:</strong> Tự co giãn kích thước (<code>add()</code>, <code>size()</code>), kết hợp trực tiếp với <code>Collections.sort(list)</code>."
    ],
    bonus: [
      {
        title: "Câu hỏi tương tác Slide 4 Chương 4 (So sánh 2 mảng A, B, C)",
        code: `// Dữ liệu trên Slide 4:
// A = {1, 8, 6, 4, 9},  B = {1, 8, 6},  C = {1, 6, 8}
// -> A != B (khác độ dài / số lượng phần tử)
// -> B != C (cùng độ dài và phần tử nhưng KHÁC THỨ TỰ)
// Lưu ý trong Java: So sánh nội dung 2 mảng phải dùng Arrays.equals(b, c),
// KHÔNG dùng b == c (vì == chỉ so sánh địa chỉ tham chiếu trên Heap!).`
      }
    ]
  },
  {
    ch: 5,
    slideRef: "BG_Java_Chuong05_Chuoi_va_Bieu_thuc_new.pdf · Slide 16/16",
    title: "Bài thực hành Chương 5 — Kiểm tra SĐT, Email & Ngày sinh bằng Regex (Pattern)",
    examTag: "Regex · Pattern & Matcher",
    prompt: [
      "Đề bài: Anh/Chị hãy viết chương trình yêu cầu người dùng nhập thông tin số điện thoại, email, ngày tháng năm sinh và kiểm tra yêu cầu định dạng."
    ],
    hints: [
      "Sử dụng <code>Pattern</code> và quy định định dạng như sau:",
      "+ SĐT: <code>0xxx-xxx-xxx</code>",
      "+ Email: <code>abc@xxx.xxx.xx</code>",
      "+ Ngày tháng năm sinh: <code>dd/MM/yyyy</code>"
    ],
    solutionTitle: "Lời giải chuẩn dùng java.util.regex.Pattern & Matcher",
    code: `import java.util.Scanner;
import java.util.regex.Pattern;

public class RegexValidationCh5 {
    // 1. SĐT: 0xxx-xxx-xxx (bắt đầu bằng 0, 3 số, dấu -, 3 số, dấu -, 3 số)
    private static final Pattern PHONE_PATTERN =
            Pattern.compile("^0\\\\d{3}-\\\\d{3}-\\\\d{3}$");

    // 2. Email theo mẫu slide abc@xxx.xxx.xx (cho phép 1 hoặc nhiều bậc tên miền con)
    // Nếu bắt cứng đúng 2 dấu chấm như abc@xxx.xxx.xx thì dùng:
    // "^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\\\\.[A-Za-z0-9-]+\\\\.[A-Za-z]{2,}$"
    private static final Pattern EMAIL_PATTERN =
            Pattern.compile("^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\\\\.[A-Za-z0-9-]+)+$");

    // 3. Ngày sinh: dd/MM/yyyy (ngày 01-31, tháng 01-12, năm 4 chữ số)
    private static final Pattern DOB_PATTERN =
            Pattern.compile("^(0[1-9]|[12]\\\\d|3[01])/(0[1-9]|1[0-2])/\\\\d{4}$");

    public static String inputValid(Scanner sc, String label, Pattern pattern, String example) {
        while (true) {
            System.out.print("Nhap " + label + " (VD: " + example + "): ");
            String value = sc.nextLine().trim();
            if (pattern.matcher(value).matches()) {
                return value;
            }
            System.out.println("  -> Sai dinh dang! Vui long nhap lai theo mau " + example);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String phone = inputValid(sc, "So dien thoai", PHONE_PATTERN, "0905-123-456");
        String email = inputValid(sc, "Email", EMAIL_PATTERN, "triet@vku.udn.vn");
        String dob   = inputValid(sc, "Ngay sinh", DOB_PATTERN, "29/12/2005");

        System.out.println("\\n=== THONG TIN HOP LE ===");
        System.out.println("SDT      : " + phone);
        System.out.println("Email    : " + email);
        System.out.println("Ngay sinh: " + dob);
        sc.close();
    }
}`,
    explanation: [
      "<strong>Bẫy dấu gạch chéo ngược <code>\\\\</code> trong chuỗi Java:</strong> Trong Regex ký hiệu chữ số là <code>\\d</code> và dấu chấm thật là <code>\\.</code>, nhưng khi viết trong chuỗi Java <code>\"...\"</code> phải thoát ký tự thành <code>\\\\d</code> và <code>\\\\.</code>!",
      "<strong>Tại sao không viết dấu chấm trần <code>.</code> trong Email?</strong> Vì trong Regex, dấu <code>.</code> khớp với <em>mọi ký tự bất kỳ</em> (kể cả khoảng trắng hay ký tự đặc biệt), nên phải viết <code>\\\\.</code>.",
      "<strong><code>matches()</code> vs <code>find()</code>:</strong> <code>matcher.matches()</code> kiểm tra <strong>toàn bộ chuỗi</strong> có khớp hay không; còn <code>matcher.find()</code> chỉ tìm chuỗi con khớp bên trong. Dùng thêm <code>^...$</code> giúp rõ ràng ý đồ khớp từ đầu tới cuối.",
      "<strong>Lưu ý ngày thực tế:</strong> Regex <code>DOB_PATTERN</code> kiểm tra định dạng <code>dd/MM/yyyy</code> (cả 31/02 vẫn qua Regex); nếu muốn kiểm tra cả năm nhuận thực tế, parse thêm bằng <code>LocalDate.parse(dob, DateTimeFormatter.ofPattern(\"dd/MM/uuuu\").withResolverStyle(ResolverStyle.STRICT))</code>."
    ],
    bonus: []
  },
  {
    ch: 6,
    slideRef: "BG_Java_Chuong06_Lop_va_Doi_Tuong_new.pdf.pdf · Slide 10/11",
    title: "Bài thực hành cuối Chương 6 — Thuật toán QuickSort theo hướng đối tượng (OOP)",
    examTag: "Lớp & Đối tượng · Đệ quy",
    prompt: [
      "Đề bài: Anh/Chị hãy viết chương trình sắp xếp mảng bằng thuật toán QuickSort theo phương pháp lập trình hướng đối tượng."
    ],
    hints: [
      "QuickSort (sắp xếp kiểu phân chia — Part Sort) chọn một phần tử chốt (<code>pivot</code>), chia mảng thành 2 phần: các phần tử <code>&lt;= pivot</code> ở bên trái và <code>&gt; pivot</code> ở bên phải.",
      "Lặp lại đệ quy trên hai mảng con cho đến khi độ dài mảng con bằng 1 (<code>low &gt;= high</code>)."
    ],
    solutionTitle: "Lời giải chuẩn OOP — Đóng gói dữ liệu & thuật toán trong lớp QuickSorter",
    code: `import java.util.Arrays;

class QuickSorter {
    private int[] arr; // Đóng gói dữ liệu mảng bên trong đối tượng

    // Constructor khởi tạo mảng (sao chép để tránh bị sửa ngoài ý muốn)
    public QuickSorter(int[] input) {
        this.arr = Arrays.copyOf(input, input.length);
    }

    // Phương thức công khai cho người dùng gọi (ẩn chi tiết low, high)
    public void sort() {
        if (arr == null || arr.length <= 1) return;
        quickSort(0, arr.length - 1);
    }

    // Đệ quy chia để trị (private - chỉ dùng nội bộ lớp)
    private void quickSort(int low, int high) {
        if (low < high) {
            int pivotIndex = partition(low, high);
            quickSort(low, pivotIndex - 1);  // Sắp xếp mảng con trái
            quickSort(pivotIndex + 1, high); // Sắp xếp mảng con phải
        }
    }

    // Phân hoạch Lomuto: chọn arr[high] làm phần tử chốt (pivot)
    private int partition(int low, int high) {
        int pivot = arr[high];
        int i = low - 1; // Chỉ số biên của vùng phần tử <= pivot

        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                swap(i, j);
            }
        }
        swap(i + 1, high); // Đưa pivot vào đúng vị trí chốt cuối cùng
        return i + 1;
    }

    private void swap(int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }

    public int[] getSortedArray() {
        return Arrays.copyOf(arr, arr.length);
    }

    public void print(String label) {
        System.out.println(label + ": " + Arrays.toString(arr));
    }
}

public class QuickSortOOPCh6 {
    public static void main(String[] args) {
        int[] data = {34, 7, 23, 32, 5, 62, 18, 7};
        QuickSorter sorter = new QuickSorter(data);

        sorter.print("Truoc khi sap xep");
        sorter.sort();
        sorter.print("Sau khi QuickSort");
    }
}`,
    explanation: [
      "<strong>Tư duy OOP đúng chuẩn Chương 6:</strong> Đóng gói mảng <code>private int[] arr</code> làm thuộc tính của đối tượng <code>QuickSorter</code>; chỉ mở <code>public void sort()</code>, còn <code>quickSort()</code>, <code>partition()</code>, <code>swap()</code> để <code>private</code> (che giấu cài đặt — Encapsulation).",
      "<strong>Điều kiện dừng đệ quy:</strong> <code>if (low &lt; high)</code> đảm bảo khi mảng con chỉ còn 0 hoặc 1 phần tử thì dừng lại, không gây <code>StackOverflowError</code>.",
      "<strong>Độ phức tạp QuickSort:</strong> Trung bình <code>O(n log n)</code>, trường hợp xấu nhất (mảng đã sắp sẵn và luôn chọn chốt cuối) là <code>O(n²)</code>."
    ],
    bonus: []
  },
  {
    ch: 7,
    slideRef: "BG_Java_Chuong07_PhuongThuc_va_Package_new.pdf · Slide 12",
    title: "Bài thực hành cuối Chương 7 — In lịch tháng hiện tại bằng LocalDate (đánh dấu * hôm nay)",
    examTag: "LocalDate · Phương thức tĩnh",
    prompt: [
      "Đề bài: Anh/Chị hãy viết chương trình in ra lịch hiện tại của hệ thống."
    ],
    hints: [
      "Sử dụng các phương thức của lớp <code>java.time.LocalDate</code> như: <code>now()</code> (lấy ngày hiện tại), <code>minusDays()</code> / <code>plusDays()</code> (lùi và tiến ngày), <code>getMonthValue()</code>, <code>getDayOfMonth()</code>, <code>getDayOfWeek().getValue()</code>.",
      "Ngày hiện tại thì thêm dấu <code>*</code> để phân biệt với các ngày còn lại của tháng.",
      "Lưu ý lỗi gõ nhỏ trên slide: slide ghi <code>minusDay()</code> (thiếu chữ s), tên phương thức thật trong Java API là <code>minusDays(long)</code>!"
    ],
    solutionTitle: "Lời giải chuẩn dùng java.time.LocalDate (đúng bài kinh điển Core Java)",
    code: `import java.time.DayOfWeek;
import java.time.LocalDate;

public class SystemCalendarCh7 {
    public static void main(String[] args) {
        // 1. Lấy ngày hiện tại của hệ thống (static factory method)
        LocalDate date = LocalDate.now();
        int month = date.getMonthValue();
        int today = date.getDayOfMonth();

        // 2. Lùi về ngày đầu tiên của tháng (ngày 1)
        // CHÚ Ý: Tên hàm thật là minusDays (có 's'), KHÔNG phải minusDay!
        date = date.minusDays(today - 1);

        DayOfWeek weekday = date.getDayOfWeek();
        int value = weekday.getValue(); // 1 = Monday, ..., 7 = Sunday

        System.out.printf("   === LICH THANG %02d/%d ===%n", month, date.getYear());
        System.out.println(" Mon Tue Wed Thu Fri Sat Sun");

        // 3. In khoảng trắng thụt đầu dòng cho ngày mùng 1
        for (int i = 1; i < value; i++) {
            System.out.print("    "); // 4 dấu cách khớp với "%3d "
        }

        // 4. Duyệt từng ngày cho đến hết tháng hiện tại
        while (date.getMonthValue() == month) {
            System.out.printf("%3d", date.getDayOfMonth());
            if (date.getDayOfMonth() == today) {
                System.out.print("*"); // Đánh dấu ngày hiện tại
            } else {
                System.out.print(" ");
            }

            // Tiến sang ngày tiếp theo (LocalDate là immutable -> phải gán lại!)
            date = date.plusDays(1);

            // Nếu ngày mới rơi vào Thứ 2 thì xuống dòng
            if (date.getDayOfWeek().getValue() == 1) {
                System.out.println();
            }
        }

        // Xuống dòng cuối nếu tháng chưa kết thúc ở Chủ nhật
        if (date.getDayOfWeek().getValue() != 1) {
            System.out.println();
        }
    }
}`,
    explanation: [
      "<strong>Bắt lỗi slide <code>minusDay()</code>:</strong> Slide 12 gõ thiếu chữ <code>s</code>. Nếu gõ <code>date.minusDay(today - 1)</code> sẽ <strong>lỗi biên dịch</strong>; tên đúng là <code>date.minusDays(today - 1)</code>.",
      "<strong>Bẫy bất biến (Immutable) của <code>LocalDate</code>:</strong> Gọi <code>date.plusDays(1);</code> mà <strong>không gán lại</strong> <code>date = date.plusDays(1);</code> sẽ gây vòng lặp vô hạn vì <code>LocalDate</code> không tự sửa đối tượng gốc!",
      "<strong>Tại sao không tạo bằng <code>new LocalDate()</code>?</strong> Constructor của <code>LocalDate</code> là <code>private</code>; Java bắt buộc khởi tạo qua static factory method <code>LocalDate.now()</code> hoặc <code>LocalDate.of(y, m, d)</code>."
    ],
    bonus: [
      {
        title: "Câu hỏi bẫy Slide 6 Chương 7 — raiseSalary(double byPercent) có mấy tham số?",
        code: `public void raiseSalary(double byPercent) {
    double raise = salary * byPercent / 100;
    salary += raise;
}
// Câu hỏi thầy trên Slide 6: Phương thức raiseSalary() có bao nhiêu tham số?
// -> ĐÁP ÁN: 2 THAM SỐ!
//    (1) Tham số tường minh (explicit): byPercent
//    (2) Tham số ẩn (implicit): chính đối tượng đang gọi hàm (this - kiểu Employee)
// Ví dụ a.raiseSalary(5) -> this chính là a!`
      }
    ]
  },
  {
    ch: 8,
    slideRef: "BG_Java_Chuong08_KeThuaDaHinhTruuTuongDongGoi_new.pdf · Slide 19",
    title: "Bài thực hành cuối Chương 8 — Kế thừa & Ghi đè getSalary() (Employee / Manager)",
    examTag: "Ra nhiều · Override + super",
    prompt: [
      "Anh/Chị hãy viết chương trình tạo lớp Employee gồm 3 thuộc tính: name, age, salary. Các phương thức getters, setters tương ứng trong đó có phương thức getSalary() trả về salary của đối tượng.",
      "Tạo lớp Manager kế thừa lớp Employee và bổ sung thêm thuộc tính rate.",
      "Viết lại (Override) hàm getSalary(). Biết rằng salary bằng salary cộng thêm tỉ lệ phần trăm tăng thêm rate.",
      "Ở hàm main tạo ra 2 đối tượng kiểu Employee và Manager và in ra thông tin 2 đối tượng này."
    ],
    hints: [
      "Trong <code>Manager.getSalary()</code>, bắt buộc gọi <code>super.getSalary()</code> để lấy lương gốc từ lớp cha (tránh truy cập trực tiếp biến <code>private salary</code> và tránh gọi lại <code>getSalary()</code> gây đệ quy vô hạn!).",
      "Chú ý đơn vị của <code>rate</code>: nếu nhập theo phần trăm (VD: <code>20</code> nghĩa là tăng 20%) thì công thức là <code>base + base * rate / 100.0</code>; nếu nhập dạng hệ số thập phân (VD: <code>0.2</code>) thì là <code>base + base * rate</code>."
    ],
    solutionTitle: "Lời giải chuẩn OOP — Employee & Manager với @Override + super + Đa hình",
    code: `class Employee {
    private String name;
    private int age;
    private double salary;

    public Employee(String name, int age, double salary) {
        this.name = name;
        this.age = age;
        this.salary = salary;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }

    public double getSalary() { return salary; }
    public void setSalary(double salary) { this.salary = salary; }

    @Override
    public String toString() {
        return String.format("Employee[name=%s, age=%d, salary=%.2f]",
                name, age, getSalary());
    }
}

class Manager extends Employee {
    private double rate; // Tỉ lệ % tăng thêm (VD: 20 nghĩa là +20%)

    public Manager(String name, int age, double salary, double rate) {
        super(name, age, salary); // Gọi constructor lớp cha Employee
        this.rate = rate;
    }

    public double getRate() { return rate; }
    public void setRate(double rate) { this.rate = rate; }

    @Override
    public double getSalary() {
        double baseSalary = super.getSalary(); // PHẢI dùng super.getSalary()!
        return baseSalary + (baseSalary * rate / 100.0);
    }

    @Override
    public String toString() {
        return String.format("Manager[name=%s, age=%d, base=%.2f, rate=+%.1f%%, totalSalary=%.2f]",
                getName(), getAge(), super.getSalary(), rate, getSalary());
    }
}

public class EmployeeManagerCh8 {
    public static void main(String[] args) {
        Employee emp = new Employee("Nguyen Van A", 25, 10_000_000);
        Manager mgr  = new Manager("Tran Tan Triet", 30, 15_000_000, 20); // +20% -> 18,000,000

        System.out.println(emp);
        System.out.println(mgr);

        // Minh họa thêm Tính Đa hình (Polymorphism - thầy dặn rất hay ra thi!):
        // Kiểu tham chiếu: Employee | Kiểu đối tượng thực tế (sau new): Manager
        Employee poly = new Manager("Le Thi B", 28, 12_000_000, 15);
        System.out.printf("Da hinh poly.getSalary() = %.2f%n", poly.getSalary()); // Gọi hàm của Manager!
    }
}`,
    explanation: [
      "<strong>Bẫy <code>StackOverflowError</code> kinh điển:</strong> Trong <code>Manager.getSalary()</code>, nếu lỡ viết <code>return getSalary() + getSalary() * rate / 100;</code> (quên từ khóa <code>super.</code>), hàm sẽ tự gọi lại chính nó vô hạn lần cho đến khi tràn ngăn xếp Stack!",
      "<strong>Bẫy <code>private</code> khi kế thừa:</strong> <code>salary</code> là <code>private</code> trong <code>Employee</code> nên <code>Manager</code> không đọc trực tiếp <code>this.salary</code> được mà phải gọi qua <code>super.getSalary()</code>.",
      "<strong>Tính đa hình (Runtime Polymorphism):</strong> Với <code>Employee poly = new Manager(...)</code>, khi chạy <code>poly.getSalary()</code>, JVM gọi bản <code>getSalary()</code> của <code>Manager</code> (dựa theo kiểu đối tượng thật sau <code>new</code>) -> ra <code>13,800,000</code>."
    ],
    bonus: []
  },
  {
    ch: 9,
    slideRef: "BG_Java_Chuong09. Xu_ly_ngoai_le_new.pdf · Slide 15",
    title: "Bài thực hành cuối Chương 9 — Ngoại lệ tự định nghĩa InformationException (SĐT & Email)",
    examTag: "Ra nhiều · Custom Exception + try-catch",
    prompt: [
      "Viết chương trình xây dựng lớp InformationExecption (tên chuẩn tiếng Anh: InformationException) để biểu diễn lỗi định dạng số điện thoại và email đăng nhập không hợp lệ.",
      "Viết chương trình nhập thông tin gồm số điện thoại và email, kiểm tra nếu không đúng định dạng thì ném ngoại lệ và thông báo lỗi."
    ],
    hints: [
      "Kế thừa lớp <code>Exception</code> để tạo <strong>Checked Exception</strong> (bắt buộc khai báo <code>throws</code> hoặc bọc <code>try-catch</code>).",
      "Lưu ý chính tả trên slide: Slide 15 ghi <code>InformationExecption</code> (đảo chữ c và e). Khi đi thi viết đúng chính tả đề bài yêu cầu; ngoài thực tế chuẩn tiếng Anh là <code>InformationException</code>."
    ],
    solutionTitle: "Lời giải chuẩn — Custom Checked Exception + throw/throws + try-catch",
    code: `import java.util.Scanner;
import java.util.regex.Pattern;

// 1. Xây dựng lớp ngoại lệ tự định nghĩa (Checked Exception kế thừa Exception)
// (Ghi chú: Slide 15 gõ là InformationExecption; bản chuẩn là InformationException)
class InformationException extends Exception {
    public InformationException(String message) {
        super(message); // Truyền thông báo lỗi lên lớp cha Exception
    }
}

public class UserRegistrationCh9 {
    private static final Pattern PHONE_REGEX = Pattern.compile("^0\\\\d{9}$");
    private static final Pattern EMAIL_REGEX =
            Pattern.compile("^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\\\\.[A-Za-z0-9-]+)+$");

    // 2. Hàm kiểm tra: dùng 'throws' ở chữ ký hàm và 'throw new ...' khi sai định dạng
    public static void validateInfo(String phone, String email) throws InformationException {
        if (phone == null || !PHONE_REGEX.matcher(phone).matches()) {
            throw new InformationException(
                "Loi SDT: '" + phone + "' khong hop le (phai gom 10 chu so bat dau bang 0).");
        }
        if (email == null || !EMAIL_REGEX.matcher(email).matches()) {
            throw new InformationException(
                "Loi Email: '" + email + "' khong dung dinh dang email dang nhap.");
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        while (true) {
            try {
                System.out.print("Nhap so dien thoai (10 so, bat dau 0): ");
                String phone = sc.nextLine().trim();

                System.out.print("Nhap email dang nhap: ");
                String email = sc.nextLine().trim();

                // Gọi hàm có thể ném Checked Exception
                validateInfo(phone, email);

                System.out.println("Dang ky thanh cong! SDT=" + phone + ", Email=" + email);
                break; // Hợp lệ thì thoát vòng lặp
            } catch (InformationException e) {
                // Bắt ngoại lệ con (cụ thể) trước
                System.out.println("[LOI DINH DANG] " + e.getMessage());
                System.out.println("Vui long nhap lai!\\n");
            } catch (Exception e) {
                // Bắt ngoại lệ cha tổng quát ở sau (đúng thứ tự con -> cha!)
                System.out.println("[LOI HE THONG] " + e.getMessage());
            }
        }
        sc.close();
    }
}`,
    explanation: [
      "<strong>Phân biệt <code>throw</code> vs <code>throws</code> (rất hay ra thi!):</strong> <code>throw new InformationException(...)</code> đặt <em>trong thân hàm</em> để ném ra đúng 1 đối tượng ngoại lệ; <code>throws InformationException</code> đặt ở <em>chữ ký hàm</em> để báo cho nơi gọi phải xử lý.",
      "<strong>Checked vs Unchecked Exception:</strong> Kế thừa <code>Exception</code> tạo Checked Exception (trình biên dịch bắt buộc <code>try-catch</code> hoặc <code>throws</code>). Nếu kế thừa <code>RuntimeException</code> sẽ thành Unchecked Exception.",
      "<strong>Thứ tự nhiều khối <code>catch</code>:</strong> Trong 1 khối <code>try</code> có nhiều <code>catch</code>, bắt buộc đặt <strong>lớp con trước (<code>InformationException</code>), lớp cha sau (<code>Exception</code>)</strong> — đặt ngược lại bị lỗi biên dịch <code>unreachable catch block</code>!"
    ],
    bonus: []
  },
  {
    ch: 10,
    slideRef: "BG_Java_Chuong10_LapTrinhGiaoDien_new.pdf · Slide 18/19",
    title: "Bài thực hành cuối Chương 10 — Máy tính điện tử đơn giản (+, −, ×, ÷) bằng Swing",
    examTag: "GUI Swing · Layout & ActionListener",
    prompt: [
      "Đề bài: Viết chương trình tạo một máy tính điện tử đơn giản gồm 4 phép toán cộng, trừ, nhân, chia."
    ],
    hints: [
      "Sử dụng các button đại diện cho các nút số từ 1 đến 9 (và 0, C, =).",
      "Sử dụng các button đại diện cho 4 phép toán (+, -, *, /).",
      "Sử dụng một <code>JTextField</code> để hiển thị kết quả và <strong>không cho phép chỉnh sửa</strong> (<code>setEditable(false)</code>).",
      "Gắn ống nghe (<code>ActionListener</code>) cho tất cả các nút."
    ],
    solutionTitle: "Lời giải Java Swing chuẩn (BorderLayout + GridLayout + ActionListener)",
    code: `import javax.swing.*;
import java.awt.*;
import java.awt.event.*;

public class SimpleCalculatorCh10 extends JFrame implements ActionListener {
    private final JTextField txtDisplay = new JTextField();
    private double firstNum = 0;
    private String operator = "";
    private boolean startNew = true;

    public SimpleCalculatorCh10() {
        setTitle("May tinh don gian - Chuong 10");
        setLayout(new BorderLayout(6, 6));

        // 1. Ô hiển thị kết quả: không cho chỉnh sửa bằng bàn phím
        txtDisplay.setEditable(false);
        txtDisplay.setHorizontalAlignment(JTextField.RIGHT);
        txtDisplay.setFont(new Font("SansSerif", Font.BOLD, 22));
        add(txtDisplay, BorderLayout.NORTH);

        // 2. Lưới 4x4 chứa các nút số 0-9, 4 phép toán, C và =
        JPanel panel = new JPanel(new GridLayout(4, 4, 5, 5));
        String[] keys = {
            "7", "8", "9", "/",
            "4", "5", "6", "*",
            "1", "2", "3", "-",
            "C", "0", "=", "+"
        };
        for (String k : keys) {
            JButton btn = new JButton(k);
            btn.setFont(new Font("SansSerif", Font.BOLD, 16));
            btn.addActionListener(this); // Gắn ống nghe cho tất cả các nút
            panel.add(btn);
        }
        add(panel, BorderLayout.CENTER);

        setSize(300, 340);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);
        setVisible(true);
    }

    @Override
    public void actionPerformed(ActionEvent e) {
        String cmd = e.getActionCommand();
        if (cmd.matches("[0-9]")) {
            if (startNew) {
                txtDisplay.setText(cmd);
                startNew = false;
            } else {
                txtDisplay.setText(txtDisplay.getText() + cmd);
            }
        } else if (cmd.equals("C")) {
            txtDisplay.setText("");
            firstNum = 0;
            operator = "";
            startNew = true;
        } else if (cmd.equals("=")) {
            if (operator.isEmpty() || txtDisplay.getText().isEmpty()) return;
            double secondNum = Double.parseDouble(txtDisplay.getText());
            double result = 0;
            switch (operator) {
                case "+": result = firstNum + secondNum; break;
                case "-": result = firstNum - secondNum; break;
                case "*": result = firstNum * secondNum; break;
                case "/":
                    if (secondNum == 0) {
                        txtDisplay.setText("Loi chia 0");
                        operator = "";
                        startNew = true;
                        return;
                    }
                    result = firstNum / secondNum;
                    break;
            }
            txtDisplay.setText(String.valueOf(result));
            operator = "";
            startNew = true;
        } else { // Phép toán +, -, *, /
            if (!txtDisplay.getText().isEmpty()) {
                firstNum = Double.parseDouble(txtDisplay.getText());
                operator = cmd;
                startNew = true;
            }
        }
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(SimpleCalculatorCh10::new);
    }
}`,
    explanation: [
      "<strong>Phối hợp Layout Managers chuẩn:</strong> Dùng <code>BorderLayout</code> cho <code>JFrame</code> (đặt <code>txtDisplay</code> ở <code>NORTH</code>, lưới phím ở <code>CENTER</code>) và <code>GridLayout(4, 4, 5, 5)</code> cho <code>JPanel</code> chứa 16 nút đều nhau.",
      "<strong>Khóa chỉnh sửa ô kết quả:</strong> <code>txtDisplay.setEditable(false)</code> đáp ứng đúng gợi ý 'không cho phép chỉnh sửa' trên slide mà vẫn giữ chữ rõ nét (khác <code>setEnabled(false)</code> bị mờ xám).",
      "<strong>Gắn chung 1 <code>ActionListener</code>:</strong> Dùng <code>e.getActionCommand()</code> để biết người dùng vừa bấm nút số hay phép toán nào, gọn hơn nhiều so với tạo 16 lớp listener rời."
    ],
    bonus: [
      {
        title: "Ví dụ Slide 17 (Swing Counter: bấm JButton tăng JTextField từ 0 lên +1)",
        code: `JTextField txt = new JTextField("0", 8);
JButton btn = new JButton("Click +1");
btn.addActionListener(e -> {
    int n = Integer.parseInt(txt.getText());
    txt.setText(String.valueOf(n + 1));
});`
      }
    ]
  },
  {
    ch: 11,
    slideRef: "BG_Java_Chuong11_Lap_trinh_JDBC_new.pdf · Slide 14/15",
    title: "Bài thực hành cuối Chương 11 — Quản lý bảng students bằng GUI Swing + JDBC (INSERT, EDIT, DELETE)",
    examTag: "Ra nhiều · Khó (JDBC CRUD)",
    prompt: [
      "Tạo cơ sở dữ liệu trên HQTCSDL (MySQL hoặc SQL Server...) chứa bảng 'students' gồm các cột: ID, Name, Java, GhiChu và tạo sẵn 3 dòng thông tin.",
      "Viết chương trình quản lý sinh viên sử dụng GUI (kết nối CSDL trên) gồm các chức năng cơ bản:",
      "- Xem danh sách sinh viên.",
      "- Thêm, sửa, xóa sinh viên khỏi danh sách thông qua các nút: 'INSERT', 'EDIT', 'DELETE' tương ứng."
    ],
    hints: [
      "Thêm tệp JAR Driver (VD: <code>mysql-connector-j-8.4.0.jar</code>) vào Libraries của project trước khi chạy.",
      "Dùng <code>PreparedStatement</code> (<code>conn.prepareStatement(sql)</code> — lưu ý Slide 11 gõ nhầm là <code>createPreparedStatement()</code>!) với <code>executeQuery()</code> cho SELECT và <code>executeUpdate()</code> cho INSERT/UPDATE/DELETE.",
      "Nhớ đánh chỉ số tham số <code>?</code> bắt đầu từ <code>1</code> và luôn bọc trong <code>try-with-resources</code> để đóng <code>Connection</code>, <code>PreparedStatement</code>, <code>ResultSet</code> an toàn."
    ],
    solutionTitle: "Script SQL tạo bảng + Ứng dụng Swing JTable & JDBC CRUD hoàn chỉnh",
    code: `/* --- PHẦN 1: TẠO BẢNG & 3 DÒNG MẪU TRÊN MYSQL (XAMPP) ---
CREATE DATABASE IF NOT EXISTS student_db;
USE student_db;
CREATE TABLE students (
    ID VARCHAR(10) PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Java DOUBLE,
    GhiChu VARCHAR(255)
);
INSERT INTO students VALUES
('SV01', 'Tran Tan Triet', 9.5, 'Gioi'),
('SV02', 'Nguyen Van An', 8.0, 'Kha'),
('SV03', 'Le Thi Binh', 7.5, 'Dat');
*/

// --- PHẦN 2: CHƯƠNG TRÌNH JAVA SWING + JDBC (StudentJdbcGuiCh11.java) ---
import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;
import java.sql.*;

public class StudentJdbcGuiCh11 extends JFrame {
    private static final String URL  = "jdbc:mysql://localhost:3306/student_db";
    private static final String USER = "root";
    private static final String PASS = "";

    private final JTextField txtId = new JTextField(10);
    private final JTextField txtName = new JTextField(15);
    private final JTextField txtJava = new JTextField(8);
    private final JTextField txtNote = new JTextField(15);
    private final DefaultTableModel model = new DefaultTableModel(
            new String[]{"ID", "Name", "Java", "GhiChu"}, 0);
    private final JTable table = new JTable(model);

    public StudentJdbcGuiCh11() {
        setTitle("Quan ly Sinh vien - JDBC Chuong 11");
        setLayout(new BorderLayout(8, 8));

        // Form nhập liệu phía trên
        JPanel form = new JPanel(new GridLayout(2, 4, 6, 6));
        form.add(new JLabel("ID:"));      form.add(txtId);
        form.add(new JLabel("Name:"));    form.add(txtName);
        form.add(new JLabel("Java:"));    form.add(txtJava);
        form.add(new JLabel("GhiChu:"));  form.add(txtNote);
        add(form, BorderLayout.NORTH);

        // Bảng danh sách ở giữa
        add(new JScrollPane(table), BorderLayout.CENTER);
        table.getSelectionModel().addListSelectionListener(e -> {
            int row = table.getSelectedRow();
            if (row >= 0) {
                txtId.setText(model.getValueAt(row, 0).toString());
                txtName.setText(model.getValueAt(row, 1).toString());
                txtJava.setText(model.getValueAt(row, 2).toString());
                txtNote.setText(String.valueOf(model.getValueAt(row, 3)));
            }
        });

        // 3 nút CRUD phía dưới
        JPanel actions = new JPanel(new FlowLayout());
        JButton btnInsert = new JButton("INSERT");
        JButton btnEdit   = new JButton("EDIT");
        JButton btnDelete = new JButton("DELETE");
        btnInsert.addActionListener(e -> insertStudent());
        btnEdit.addActionListener(e -> editStudent());
        btnDelete.addActionListener(e -> deleteStudent());
        actions.add(btnInsert); actions.add(btnEdit); actions.add(btnDelete);
        add(actions, BorderLayout.SOUTH);

        loadStudents(); // Xem danh sách ngay khi mở form
        setSize(680, 400);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);
        setVisible(true);
    }

    private Connection getConnection() throws SQLException {
        return DriverManager.getConnection(URL, USER, PASS);
    }

    private void loadStudents() {
        model.setRowCount(0);
        String sql = "SELECT ID, Name, Java, GhiChu FROM students";
        try (Connection conn = getConnection();
             Statement st = conn.createStatement();
             ResultSet rs = st.executeQuery(sql)) {
            while (rs.next()) {
                model.addRow(new Object[]{
                    rs.getString(1), rs.getString(2), rs.getDouble(3), rs.getString(4)
                });
            }
        } catch (SQLException ex) {
            JOptionPane.showMessageDialog(this, "Loi tai du lieu: " + ex.getMessage());
        }
    }

    private void insertStudent() {
        String sql = "INSERT INTO students(ID, Name, Java, GhiChu) VALUES (?, ?, ?, ?)";
        try (Connection conn = getConnection();
             PreparedStatement pst = conn.prepareStatement(sql)) {
            pst.setString(1, txtId.getText().trim());
            pst.setString(2, txtName.getText().trim());
            pst.setDouble(3, Double.parseDouble(txtJava.getText().trim()));
            pst.setString(4, txtNote.getText().trim());
            pst.executeUpdate();
            loadStudents();
        } catch (Exception ex) {
            JOptionPane.showMessageDialog(this, "Loi INSERT: " + ex.getMessage());
        }
    }

    private void editStudent() {
        String sql = "UPDATE students SET Name = ?, Java = ?, GhiChu = ? WHERE ID = ?";
        try (Connection conn = getConnection();
             PreparedStatement pst = conn.prepareStatement(sql)) {
            pst.setString(1, txtName.getText().trim());
            pst.setDouble(2, Double.parseDouble(txtJava.getText().trim()));
            pst.setString(3, txtNote.getText().trim());
            pst.setString(4, txtId.getText().trim());
            int rows = pst.executeUpdate();
            if (rows == 0) JOptionPane.showMessageDialog(this, "Khong tim thay ID de sua!");
            loadStudents();
        } catch (Exception ex) {
            JOptionPane.showMessageDialog(this, "Loi EDIT: " + ex.getMessage());
        }
    }

    private void deleteStudent() {
        String sql = "DELETE FROM students WHERE ID = ?";
        try (Connection conn = getConnection();
             PreparedStatement pst = conn.prepareStatement(sql)) {
            pst.setString(1, txtId.getText().trim());
            pst.executeUpdate();
            loadStudents();
        } catch (SQLException ex) {
            JOptionPane.showMessageDialog(this, "Loi DELETE: " + ex.getMessage());
        }
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(StudentJdbcGuiCh11::new);
    }
}`,
    explanation: [
      "<strong>Cảnh báo lỗi Slide 11:</strong> Slide ghi <code>conn.createPreparedStatement()</code> là <strong>lỗi gõ trên slide</strong>; tên phương thức thật trong <code>java.sql.Connection</code> là <code>conn.prepareStatement(sql)</code>!",
      "<strong>Chống SQL Injection & Đúng hàm thực thi:</strong> Dùng <code>PreparedStatement</code> với <code>?</code> (đánh số từ <code>1</code>) cho <code>INSERT/UPDATE/DELETE</code> và gọi <code>pst.executeUpdate()</code> (trả về số dòng bị tác động <code>int</code>), còn <code>SELECT</code> gọi <code>executeQuery()</code> (trả về <code>ResultSet</code>).",
      "<strong>Tự động đóng tài nguyên:</strong> Khối <code>try (Connection ...; PreparedStatement ...)</code> đảm bảo tự gọi <code>close()</code> theo đúng thứ tự ngược lại dù có ném <code>SQLException</code> hay không."
    ],
    bonus: []
  }
];
