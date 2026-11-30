/* ==========================================================================
   Ngân hàng 60 câu Trắc nghiệm Java OOP — Chương 7, Chương 8, Chương 9 (20 câu/chương)
   ========================================================================== */

window.OOP_Q_CH7_9 = [
  // ==================== CHƯƠNG 7: PHƯƠNG THỨC & PACKAGE (20 CÂU) ====================
  {
    id: "c7_01", ch: 7, kind: "theory", diff: "easy",
    prompt: "Theo Slide 4 Chương 7, Chữ ký phương thức (Method Signature) chỉ bao gồm những thành phần nào?",
    options: [
      "Tên phương thức + Danh sách tham số",
      "Phạm vi truy cập + Kiểu trả về + Tên phương thức",
      "Kiểu trả về + Tên phương thức + Danh sách tham số",
      "Toàn bộ Method Header"
    ],
    answer: 0,
    explain: "Slide 4 Chương 7 phân biệt rõ: Method Header gồm cả Access Specifier & Return Type, còn Method Signature CHỈ gồm Method Name + Parameter List.",
    ref: "Chương 7 · Method Header vs Signature (Slide 4)"
  },
  {
    id: "c7_02", ch: 7, kind: "code", diff: "medium",
    prompt: "Theo câu hỏi trực tiếp trên Slide 6 Chương 7: Phương thức `public void raiseSalary(double byPercent)` của lớp Employee thực chất có bao nhiêu tham số?",
    code: `public void raiseSalary(double byPercent) {
    double raise = salary * byPercent / 100;
    salary += raise;
}`,
    options: [
      "1 tham số (byPercent)",
      "2 tham số: tham số tường minh byPercent và tham số ẩn là đối tượng gọi hàm (this)",
      "0 tham số vì kiểu trả về là void",
      "3 tham số (byPercent, raise, salary)"
    ],
    answer: 1,
    explain: "Slide 6 Chương 7 nhấn mạnh: Một instance method luôn có thêm 1 tham số ẩn chính là đối tượng gọi phương thức (khi gọi a.raiseSalary(5), tham số ẩn là a).",
    ref: "Chương 7 · Tham số ẩn & tường minh (Slide 6)"
  },
  {
    id: "c7_03", ch: 7, kind: "code", diff: "medium",
    prompt: "Điều gì xảy ra khi biên dịch lớp dưới đây?",
    code: `class Test {
    int count = 5;
    static void printCount() {
        System.out.println(count);
    }
}`,
    options: [
      "In ra 5",
      "Lỗi biên dịch: non-static variable count cannot be referenced from a static context",
      "In ra 0",
      "Chạy được nếu thêm từ khóa final trước int count"
    ],
    answer: 1,
    explain: "Slide 6 Chương 7: Phương thức tĩnh (static) KHÔNG được truy cập trực tiếp vào các biến không tĩnh (instance variables) của lớp.",
    ref: "Chương 7 · Static Method (Slide 6)"
  },
  {
    id: "c7_04", ch: 7, kind: "code", diff: "hard",
    prompt: "Bẫy ngược lại: Một phương thức KHÔNG TĨNH (instance method) có được phép truy cập biến `static` và gọi phương thức `static` không?",
    code: `class Test {
    static int s = 10;
    void display() {
        System.out.println(s);
    }
}`,
    options: [
      "Có — hoàn toàn hợp lệ, in ra 10",
      "Lỗi biên dịch vì instance method không thấy biến static",
      "Chỉ hợp lệ nếu display() là private",
      "Ném NullPointerException"
    ],
    answer: 0,
    explain: "Chiều ngược lại HOÀN TOÀN HỢP LỆ! Biến/hàm static đã tồn tại từ lúc nạp lớp, nên mọi instance method đều gọi được static. Chỉ cấm chiều static gọi trực tiếp non-static!",
    ref: "Chương 7 · Static vs Non-static"
  },
  {
    id: "c7_05", ch: 7, kind: "theory", diff: "easy",
    prompt: "Trong Slide 7 Chương 7, phương thức `get...()` và `set...()` lần lượt có tên gọi chuyên môn là gì?",
    options: [
      "Accessor method (đọc) và Mutator method (điều chỉnh)",
      "Mutator method (đọc) và Accessor method (điều chỉnh)",
      "Constructor và Destructor",
      "Factory và Static"
    ],
    answer: 0,
    explain: "Slide 7: Accessor method (get...) dùng để truy cập/đọc giá trị thuộc tính; Mutator method (set...) dùng để thay đổi/cập nhật giá trị thuộc tính.",
    ref: "Chương 7 · Accessor & Mutator (Slide 7)"
  },
  {
    id: "c7_06", ch: 7, kind: "theory", diff: "medium",
    prompt: "Theo Slide 8 Chương 7, `NumberFormat.getCurrencyInstance()` và `NumberFormat.getPercentInstance()` là ví dụ cho loại phương thức nào?",
    options: ["Mutator method", "Factory method (trả về đối tượng của lớp)", "Constructor mặc định", "Abstract method"],
    answer: 1,
    explain: "Slide 8: Factory method là một dạng accessor trả về đối tượng của lớp, cho phép đặt nhiều tên có ý nghĩa và trả về các kiểu đối tượng khác nhau.",
    ref: "Chương 7 · Factory Method (Slide 8)"
  },
  {
    id: "c7_07", ch: 7, kind: "code", diff: "hard",
    prompt: "Bẫy xung đột import wildcard '*' (Slide 5 Chương 7): Đoạn code nào khắc phục ĐÚNG lỗi biên dịch cho lớp `Date`?",
    code: `import java.util.*;
import java.sql.*;
// Dòng khai báo: Date today; -> LỖI BIÊN DỊCH!`,
    options: [
      "Đổi thứ tự hai dòng import",
      "Thêm dòng tường minh `import java.util.Date;` hoặc viết tên đầy đủ `java.util.Date today;`",
      "Xóa dấu '*' và viết `import java.*;`",
      "Thêm từ khóa static trước Date today;"
    ],
    answer: 1,
    explain: "Slide 5: Import đích danh một lớp (`import java.util.Date;`) luôn có độ ưu tiên cao hơn import wildcard (`*`), giúp giải quyết triệt để xung đột tên!",
    ref: "Chương 7 · Xung đột import (Slide 5)"
  },
  {
    id: "c7_08", ch: 7, kind: "theory", diff: "hard",
    prompt: "Khẳng định nào ĐÚNG về câu lệnh `import java.util.*;` (Slide 11)?",
    options: [
      "Import tất cả các lớp, interface trong java.util VÀ cả mọi gói con (subpackage) như java.util.regex",
      "Chỉ import các lớp và interface trực thuộc java.util, KHÔNG tự động import các subpackage",
      "Làm chương trình chạy chậm hơn vì chép toàn bộ bytecode của thư viện vào file .class",
      "Gây lỗi biên dịch nếu không dùng hết các lớp trong java.util"
    ],
    answer: 1,
    explain: "Slide 11 Chương 7 nhấn mạnh: `import package.*;` cho phép truy cập các lớp/interface trực thuộc package đó, nhưng KHÔNG tự động truy cập các subpackage!",
    ref: "Chương 7 · 3 cách truy cập Package (Slide 11)"
  },
  {
    id: "c7_09", ch: 7, kind: "theory", diff: "medium",
    prompt: "Gói (package) nào trong Java được trình biên dịch TỰ ĐỘNG import mặc định vào mọi file .java mà không cần viết lệnh import?",
    options: ["java.util", "java.io", "java.lang", "java.time"],
    answer: 2,
    explain: "Gói java.lang (chứa String, System, Math, Integer, Exception, Object...) luôn được import tự động.",
    ref: "Chương 7 · Các package chuẩn của Java (Slide 10)"
  },
  {
    id: "c7_10", ch: 7, kind: "theory", diff: "hard",
    prompt: "Điểm khác biệt duy nhất giữa phạm vi truy cập `protected` và `default` (không ghi từ khóa) là gì?",
    options: [
      "protected cho phép truy cập từ mọi nơi giống public",
      "protected cho phép LỚP CON nằm ở PACKAGE KHÁC truy cập thông qua kế thừa; còn default thì KHÔNG",
      "default chỉ truy cập được trong cùng lớp giống private",
      "protected không truy cập được trong cùng package"
    ],
    answer: 1,
    explain: "Cả protected và default đều truy cập được trong cùng lớp và cùng package. Khác biệt cốt lõi: lớp con ở khác package truy cập được protected, nhưng KHÔNG truy cập được default!",
    ref: "Chương 7 · Bảng 4 Phạm vi truy cập"
  },
  {
    id: "c7_11", ch: 7, kind: "code", diff: "hard",
    prompt: "Bẫy truyền tham số (Pass-by-Value) trong Java với kiểu nguyên thủy: Đoạn code sau in ra gì?",
    code: `static void change(int x) { x = 99; }
// Trong main:
// int a = 10;
// change(a);
// System.out.println(a);`,
    options: ["99", "10", "0", "Lỗi biên dịch"],
    answer: 1,
    explain: "Java truyền tham trị (copy giá trị 10 vào tham số x). Mọi thay đổi trên x bên trong hàm change() hoàn toàn không ảnh hưởng tới biến a bên ngoài -> vẫn in 10.",
    ref: "Chương 7 · Cơ chế truyền tham số"
  },
  {
    id: "c7_12", ch: 7, kind: "code", diff: "hard",
    prompt: "Bẫy ĐÁNH ĐỐ truyền tham chiếu đối tượng (Pass-by-Value of Reference): Đoạn code sau in ra gì?",
    code: `class Dog { String name; Dog(String n) { name = n; } }
static void rename(Dog d) {
    d.name = "Max";
    d = new Dog("Buddy");
}
// Trong main:
// Dog myDog = new Dog("Rex");
// rename(myDog);
// System.out.println(myDog.name);`,
    options: ["Rex", "Max", "Buddy", "null"],
    answer: 1,
    explain: "Siêu kinh điển! Dòng 'd.name = \"Max\"' sửa trực tiếp đối tượng trên Heap mà myDog đang trỏ -> đổi thành \"Max\". Dòng 'd = new Dog(\"Buddy\")' chỉ đổi bản sao biến tham chiếu local d, KHÔNG đổi myDog! Kết quả: \"Max\"!",
    ref: "Chương 7 · Truyền tham chiếu đối tượng trong Java"
  },
  {
    id: "c7_13", ch: 7, kind: "code", diff: "hard",
    prompt: "Bẫy gọi `this` trong phương thức static: Đoạn code sau biên dịch ra sao?",
    code: `class Demo {
    static int x = 5;
    static void reset() {
        this.x = 0;
    }
}`,
    options: [
      "Hợp lệ, gán x = 0",
      "Lỗi biên dịch vì không được phép dùng từ khóa 'this' trong phương thức static",
      "Chỉ lỗi lúc chạy",
      "Gán x = 5"
    ],
    answer: 1,
    explain: "Phương thức static không gắn với bất kỳ đối tượng nào nên KHÔNG có tham số ẩn 'this' -> viết 'this.x' bên trong hàm static lập tức gây lỗi biên dịch (phải viết Demo.x = 0)!",
    ref: "Chương 7 · Static Method & this (Slide 6)"
  },
  {
    id: "c7_14", ch: 7, kind: "code", diff: "medium",
    prompt: "Bẫy thứ tự lệnh `package` và `import` trong một file .java: Thứ tự nào là BẮT BUỘC?",
    options: [
      "import trước -> package sau -> class",
      "package đầu tiên (nếu có) -> import -> định nghĩa class/interface",
      "Viết thứ tự nào cũng được",
      "class trước -> package sau"
    ],
    answer: 1,
    explain: "Quy tắc cú pháp bắt buộc của file nguồn Java: dòng 'package ...;' phải nằm trên cùng (chỉ sau chú thích), tiếp theo là các lệnh 'import', cuối cùng là khai báo class/interface.",
    ref: "Chương 7 · Cấu trúc file với Package"
  },
  {
    id: "c7_15", ch: 7, kind: "code", diff: "hard",
    prompt: "Một file `Test.java` có thể chứa bao nhiêu lớp `public` ở cấp cao nhất (top-level)?",
    options: [
      "Bao nhiêu lớp public cũng được",
      "Tối đa 1 lớp public và tên lớp đó PHẢI trùng khít với tên file (Test.java)",
      "Bắt buộc phải có ít nhất 1 lớp public",
      "Không được phép có lớp nào khác ngoài lớp public"
    ],
    answer: 1,
    explain: "Một file .java có thể chứa nhiều top-level class (các lớp còn lại để phạm vi default), nhưng chỉ có TỐI ĐA 1 lớp public và tên phải trùng tên file!",
    ref: "Chương 7 · Quy tắc tổ chức lớp & file"
  },
  {
    id: "c7_16", ch: 7, kind: "code", diff: "medium",
    prompt: "Bẫy phương thức có kiểu trả về khác `void` nhưng thiếu nhánh `return`: Đoạn code sau biên dịch ra sao?",
    code: `int sign(int x) {
    if (x > 0) return 1;
    else if (x < 0) return -1;
}`,
    options: [
      "Trả về 0 khi x == 0",
      "Lỗi biên dịch: missing return statement (thiếu return cho trường hợp x == 0)",
      "Trả về null khi x == 0",
      "Chỉ lỗi lúc chạy nếu truyền x = 0"
    ],
    answer: 1,
    explain: "Trình biên dịch kiểm tra mọi nhánh thực thi của hàm khác void: khi x == 0 không đi qua lệnh return nào -> lỗi biên dịch missing return statement!",
    ref: "Chương 7 · Kiểu trả về phương thức"
  },
  {
    id: "c7_17", ch: 7, kind: "theory", diff: "easy",
    prompt: "Theo bảng so sánh Method vs Constructor (Slide 9 Chương 7), phát biểu nào SAI?",
    options: [
      "Constructor dùng để khởi tạo giá trị ban đầu; Method dùng thực hiện hành vi",
      "Constructor được tạo mặc định nếu chưa khai báo; Method thì không",
      "Cả Method và Constructor đều có thể trả về kiểu int",
      "Tên Constructor bắt buộc trùng tên lớp"
    ],
    answer: 2,
    explain: "Slide 9: Constructor KHÔNG có kiểu trả về (cả void cũng không), nên nói cả hai đều có thể trả về int là SAI.",
    ref: "Chương 7 · So sánh Method và Constructor (Slide 9)"
  },
  {
    id: "c7_18", ch: 7, kind: "code", diff: "medium",
    prompt: "Theo bài thực hành cuối Chương 7 (Slide 12), các phương thức `LocalDate.now()`, `plusDays(1)`, `getMonthValue()` thuộc gói nào?",
    options: ["java.util", "java.sql", "java.time", "java.lang"],
    answer: 2,
    explain: "Slide 5 & 12 Chương 7 trích rõ: `java.time.LocalDate today = java.time.LocalDate.now();` — lớp LocalDate thuộc gói `java.time`.",
    ref: "Chương 7 · Lớp LocalDate (Slide 5, 12)"
  },
  {
    id: "c7_19", ch: 7, kind: "code", diff: "hard",
    prompt: "Bẫy phương thức `main` hợp lệ để JVM chạy chương trình: Khai báo nào sau đây JVM KHÔNG CHẠY ĐƯỢC?",
    options: [
      "public static void main(String[] args)",
      "public static void main(String args[])",
      "static public void main(String... args)",
      "public void main(String[] args)"
    ],
    answer: 3,
    explain: "JVM gọi main() mà không tạo đối tượng lớp, nên thiếu từ khóa 'static' (public void main) biên dịch vẫn qua nhưng khi chạy JVM sẽ báo lỗi không tìm thấy điểm vào chương trình!",
    ref: "Chương 7 · Phương thức main() (Slide 4)"
  },
  {
    id: "c7_20", ch: 7, kind: "code", diff: "hard",
    prompt: "Bẫy Overload khi gọi hàm với giá trị nguyên `5`: Phiên bản nào được chọn?",
    code: `static void f(long x)   { System.out.print("long"); }
static void f(Integer x){ System.out.print("Integer"); }
// Trong main: f(5);`,
    options: ["long", "Integer", "Lỗi biên dịch (ambiguous)", "Không in gì"],
    answer: 0,
    explain: "Quy tắc chọn hàm Overload cực hay: Java ưu tiên ép kiểu mở rộng nguyên thủy (Widening: int -> long) TRƯỚC Autoboxing (int -> Integer) -> in ra \"long\"!",
    ref: "Chương 7 · Độ ưu tiên chọn hàm Overload"
  },

  // ==================== CHƯƠNG 8: 4 TRỤ CỘT OOP (20 CÂU) ====================
  {
    id: "c8_01", ch: 8, kind: "theory", diff: "easy",
    prompt: "Quan hệ kế thừa giữa lớp con và lớp cha (ví dụ `Manager extends Employee`) được gọi là quan hệ gì?",
    options: ["HAS-A", "IS-A", "USES-A", "PART-OF"],
    answer: 1,
    explain: "Slide 4 Chương 8: Quan hệ kế thừa cha–con là quan hệ IS-A (Manager IS-A Employee).",
    ref: "Chương 8 · Tính kế thừa (Slide 4)"
  },
  {
    id: "c8_02", ch: 8, kind: "theory", diff: "easy",
    prompt: "Mô hình kế thừa nào sau đây KHÔNG ĐƯỢC Java hỗ trợ đối với CÁC LỚP (class)?",
    options: ["Kế thừa đơn (Single)", "Kế thừa đa cấp (Multilevel)", "Kế thừa phân cấp (Hierarchical)", "Đa kế thừa lớp (Multiple class inheritance)"],
    answer: 3,
    explain: "Slide 5 Chương 8: Java chỉ hỗ trợ Single, Multilevel, Hierarchical cho class; KHÔNG hỗ trợ 1 class extends nhiều class (chỉ đa kế thừa qua interface).",
    ref: "Chương 8 · Các kiểu kế thừa (Slide 5)"
  },
  {
    id: "c8_03", ch: 8, kind: "code", diff: "hard",
    prompt: "Bẫy Slide 6 Chương 8: Lớp Manager kế thừa Employee (có `private double salary`). Dòng nào trong Manager gây LỖI BIÊN DỊCH?",
    code: `public class Manager extends Employee {
    private double bonus;
    public double getSalary() {
        return salary + bonus; // Dòng A
    }
}`,
    options: [
      "Không lỗi vì Manager kế thừa salary từ Employee",
      "Lỗi biên dịch tại Dòng A vì salary khai báo private ở lớp cha — phải gọi super.getSalary()",
      "Chạy bình thường và trả về bonus",
      "Ném StackOverflowError"
    ],
    answer: 1,
    explain: "Slide 6 ghi chú trực tiếp: `(subclass) return: salary + bonus --> error` vì lớp con không được truy cập trực tiếp trường private của lớp cha!",
    ref: "Chương 8 · Kế thừa & private field (Slide 6)"
  },
  {
    id: "c8_04", ch: 8, kind: "code", diff: "hard",
    prompt: "Bẫy thứ 2 trên Slide 6 Chương 8: Nếu trong `Manager.getSalary()` viết `return getSalary() + bonus;` (quên `super.`), chuyện gì xảy ra?",
    options: [
      "Tự gọi getSalary() của lớp cha Employee",
      "Lỗi biên dịch",
      "Gây đệ quy vô tận và ném StackOverflowError lúc chạy",
      "Trả về 0"
    ],
    answer: 2,
    explain: "Slide 6 cảnh báo trực tiếp: bỏ quên 'super.' khiến hàm getSalary() tự gọi lại chính nó ở Manager vô hạn lần -> StackOverflowError!",
    ref: "Chương 8 · Từ khóa super (Slide 6)"
  },
  {
    id: "c8_05", ch: 8, kind: "code", diff: "hard",
    prompt: "Bẫy Upcasting chuẩn Slide 8 Chương 8 (`Employee[] staff` chứa `Manager m`): Phát biểu nào ĐÚNG?",
    code: `Manager m = new Manager("Nam", 600, 50);
Employee[] staff = new Employee[3];
staff[0] = m;
System.out.println(staff[0].getSalary()); // (1)
staff[0].setBonus(100);                   // (2)`,
    options: [
      "(1) in 600.0; (2) hợp lệ",
      "(1) in 650.0 (Dynamic Binding); (2) LỖI BIÊN DỊCH vì biến kiểu Employee không có hàm setBonus()",
      "(1) và (2) đều hợp lệ",
      "(1) lỗi biên dịch; (2) hợp lệ"
    ],
    answer: 1,
    explain: "Đúng ghi chú tay trên Slide 8: 'cũng là m nhưng gọi qua staff[0] lại không gọi được setBonus/getBonus'; còn staff[0].getSalary() nhảy vào bản override của Manager in 650.0!",
    ref: "Chương 8 · Biến đối tượng & Đa hình (Slide 8–9)"
  },
  {
    id: "c8_06", ch: 8, kind: "code", diff: "hard",
    prompt: "Bẫy Downcasting sai kiểu đối tượng thật: Đoạn code sau sẽ gặp lỗi vào lúc nào?",
    code: `Employee e = new Employee("Trung", 500);
Manager m = (Manager) e;`,
    options: [
      "Lỗi biên dịch (Compile-time error)",
      "Biên dịch thành công, nhưng ném ClassCastException lúc chạy (Runtime)",
      "Chạy bình thường với bonus = 0",
      "Ném NullPointerException"
    ],
    answer: 1,
    explain: "Vì Manager là con của Employee, trình biên dịch cho phép cú pháp ép kiểu `(Manager) e`. Nhưng lúc chạy, đối tượng thật trên Heap là Employee chứ không phải Manager -> ClassCastException!",
    ref: "Chương 8 · Downcasting & ClassCastException"
  },
  {
    id: "c8_07", ch: 8, kind: "code", diff: "hard",
    prompt: "Thứ tự gọi Constructor khi kế thừa đa cấp (A -> B -> C): Đoạn code sau in ra chuỗi nào?",
    code: `class A { A() { System.out.print("A"); } }
class B extends A { B() { System.out.print("B"); } }
class C extends B { C() { System.out.print("C"); } }
// Trong main: new C();`,
    options: ["CBA", "ABC", "C", "Lỗi biên dịch vì không ghi super()"],
    answer: 1,
    explain: "Java tự động chèn `super();` ở đầu mỗi constructor con -> luôn chạy từ lớp cha cao nhất xuống lớp con: A -> B -> C -> in \"ABC\".",
    ref: "Chương 8 · Thứ tự khởi tạo Constructor kế thừa"
  },
  {
    id: "c8_08", ch: 8, kind: "code", diff: "hard",
    prompt: "Bẫy lớp cha KHÔNG có constructor mặc định: Đoạn code sau biên dịch ra sao?",
    code: `class Parent {
    Parent(int x) { System.out.println(x); }
}
class Child extends Parent {
    Child() { System.out.println("Child"); }
}`,
    options: [
      "In ra 0 rồi Child",
      "Lỗi biên dịch vì Java tự chèn super() vào Child(), nhưng Parent không có constructor không tham số",
      "Chỉ in ra Child",
      "Ném RuntimeException"
    ],
    answer: 1,
    explain: "Cực hay ra thi! Vì Parent đã có Parent(int x) nên mất constructor rỗng Parent(). Child() không gọi tường minh `super(giá_trị)` nên Java chèn ngầm `super()` -> lỗi biên dịch!",
    ref: "Chương 8 + Chương 6 · Constructor cha-con"
  },
  {
    id: "c8_09", ch: 8, kind: "code", diff: "medium",
    prompt: "So sánh Overloading vs Overriding (Slide 12): Hai phương thức trong cùng một lớp có phải Overloading không?",
    code: `class MathUtil {
    int calc(int a, int b) { return a + b; }
    double calc(int a, int b) { return a + b; }
}`,
    options: [
      "Đúng — Overloading theo kiểu trả về",
      "Sai — LỖI BIÊN DỊCH vì Overloading bắt buộc phải khác danh sách tham số",
      "Đây là Method Overriding",
      "Hợp lệ nếu thêm static"
    ],
    answer: 1,
    explain: "Slide 11–12: Overloading bắt buộc KHÁC số lượng hoặc kiểu tham số. Chỉ đổi kiểu trả về gây lỗi biên dịch!",
    ref: "Chương 8 · Method Overloading (Slide 11–12)"
  },
  {
    id: "c8_10", ch: 8, kind: "code", diff: "hard",
    prompt: "Bẫy hạ thấp quyền truy cập khi Overriding: Đoạn code sau có biên dịch được không?",
    code: `class Animal {
    public void speak() { System.out.println("..."); }
}
class Dog extends Animal {
    protected void speak() { System.out.println("Woof"); }
}`,
    options: [
      "Hợp lệ và in ra Woof",
      "Lỗi biên dịch: cannot reduce visibility (không được hạ từ public xuống protected)",
      "Chỉ lỗi nếu Dog ở package khác",
      "Hợp lệ nếu thêm @Override"
    ],
    answer: 1,
    explain: "Quy tắc vàng Overriding: Quyền truy cập ở lớp con phải RỘNG HƠN HOẶC BẰNG lớp cha (public >= protected >= default). Hạ từ public xuống protected là lỗi biên dịch!",
    ref: "Chương 8 · Quy tắc quyền truy cập Overriding"
  },
  {
    id: "c8_11", ch: 8, kind: "code", diff: "hard",
    prompt: "Bẫy Method Hiding (phương thức `static` KHÔNG có đa hình runtime!): Đoạn code sau in ra gì?",
    code: `class P { static void show() { System.out.print("P"); } }
class C extends P { static void show() { System.out.print("C"); } }
// Trong main:
// P obj = new C();
// obj.show();`,
    options: ["C", "P", "PC", "Lỗi biên dịch"],
    answer: 1,
    explain: "Cực đánh đố! Phương thức `static` KHÔNG thể override — đây chỉ là Method Hiding, liên kết theo KIỂU KHAI BÁO lúc biên dịch (P) chứ không theo đối tượng thực tế (C) -> in ra \"P\"!",
    ref: "Chương 8 · Static Method Hiding vs Overriding"
  },
  {
    id: "c8_12", ch: 8, kind: "code", diff: "hard",
    prompt: "Bẫy tương tự đối với THUỘC TÍNH (Field không có đa hình!): Đoạn code sau in ra gì?",
    code: `class P { int x = 10; }
class C extends P { int x = 20; }
// Trong main:
// P obj = new C();
// System.out.println(obj.x);`,
    options: ["20", "10", "30", "Lỗi biên dịch"],
    answer: 1,
    explain: "Trong Java, chỉ có phương thức thực thể (instance method) mới có đa hình (Dynamic Binding). Thuộc tính (field) luôn truy cập theo KIỂU THAM CHIẾU KHAI BÁO (P) -> in ra 10!",
    ref: "Chương 8 · Field Hiding vs Polymorphism"
  },
  {
    id: "c8_13", ch: 8, kind: "code", diff: "hard",
    prompt: "Bẫy cài đặt Interface (Slide 15–16): Đoạn code sau bị lỗi biên dịch vì lý do gì?",
    code: `interface Shape {
    double area();
}
class Square implements Shape {
    double side = 4;
    double area() { return side * side; }
}`,
    options: [
      "Interface Shape thiếu từ khóa abstract",
      "Phương thức area() trong Square thiếu từ khóa 'public' (bị hạ quyền truy cập từ public xuống default)",
      "Square phải dùng extends thay cho implements",
      "Không có lỗi nào, trả về 16.0"
    ],
    answer: 1,
    explain: "Slide 15 Chương 8: Mọi phương thức trong interface mặc định là `public`. Lớp Square viết `double area()` mang quyền `default` (hẹp hơn `public`) -> LỖI BIÊN DỊCH!",
    ref: "Chương 8 · Quy tắc Interface (Slide 15–16)"
  },
  {
    id: "c8_14", ch: 8, kind: "code", diff: "hard",
    prompt: "Bẫy biến trong Interface mặc định là `public static final` (Slide 15): Đoạn code sau ra sao?",
    code: `interface Config {
    int MAX = 100;
}
class App implements Config {
    void update() { MAX = 200; }
}`,
    options: [
      "Hợp lệ, MAX đổi thành 200",
      "Lỗi biên dịch vì mọi biến trong interface mặc định là hằng số 'public static final', không thể gán lại",
      "Lỗi lúc chạy",
      "Hợp lệ nếu MAX được khai báo static"
    ],
    answer: 1,
    explain: "Slide 15: Mọi biến khai báo trong interface đều ngầm định là `public static final` -> hành vi gán lại `MAX = 200;` báo lỗi biên dịch ngay lập tức!",
    ref: "Chương 8 · Hằng số trong Interface (Slide 15)"
  },
  {
    id: "c8_15", ch: 8, kind: "theory", diff: "medium",
    prompt: "Khẳng định nào sau đây SAI về lớp trừu tượng (`abstract class`)?",
    options: [
      "Không thể khởi tạo trực tiếp đối tượng bằng toán tử new",
      "Một lớp có ít nhất 1 phương thức abstract thì bắt buộc lớp đó phải là abstract",
      "Lớp trừu tượng KHÔNG ĐƯỢC PHÉP có constructor",
      "Lớp trừu tượng có thể chứa cả phương thức abstract và phương thức bình thường"
    ],
    answer: 2,
    explain: "Lớp trừu tượng VẪN CÓ constructor bình thường (dùng để các lớp con gọi qua `super(...)` khởi tạo thuộc tính chung), chỉ là không thể gọi `new AbstractClass()` trực tiếp!",
    ref: "Chương 8 · Abstract Class (Slide 14)"
  },
  {
    id: "c8_16", ch: 8, kind: "code", diff: "medium",
    prompt: "Bẫy Đóng gói — Lớp chỉ đọc (Read-only class) trên Slide 18 Chương 8: Dòng nào gây LỖI BIÊN DỊCH?",
    code: `public class Student {
    private String university = "VKU";
    public String getUniversity() { return university; }
}
// Trong main:
// Student a = new Student();
// System.out.println(a.getUniversity()); // (1)
// a.setUniversity("UDN");                // (2)`,
    options: ["Chỉ (1)", "Chỉ (2) vì lớp chỉ đọc không cung cấp setter", "Cả (1) và (2)", "Không dòng nào lỗi"],
    answer: 1,
    explain: "Slide 18 Chương 8 minh họa rõ mô hình Read-only class (chỉ có getter, không có setter -> gọi setUniversity báo compile-time error).",
    ref: "Chương 8 · Đóng gói Read-only vs Write-only (Slide 18)"
  },
  {
    id: "c8_17", ch: 8, kind: "theory", diff: "easy",
    prompt: "Mối quan hệ từ khóa nào sau đây ĐÚNG theo Slide 17 Chương 8?",
    options: [
      "class implements class; interface extends class",
      "class extends class; class implements Interface; Interface extends Interface",
      "Interface implements Interface; class extends Interface",
      "class extends Interface1, Interface2"
    ],
    answer: 1,
    explain: "Slide 17 Chương 8: `class extends class`, `class implements Interface` (nhiều interface), `Interface extends Interface` (nhiều interface).",
    ref: "Chương 8 · Quan hệ extends & implements (Slide 17)"
  },
  {
    id: "c8_18", ch: 8, kind: "code", diff: "hard",
    prompt: "Từ khóa `final` kết hợp Kế thừa và Overriding: Khẳng định nào ĐÚNG?",
    options: [
      "Lớp `final` có thể bị kế thừa nhưng không thể override hàm",
      "Lớp `final` KHÔNG THỂ bị kế thừa; phương thức `final` KHÔNG THỂ bị override ở lớp con",
      "Phương thức `final` có thể được khai báo cùng từ khóa `abstract`",
      "Lớp `String` không phải là final class"
    ],
    answer: 1,
    explain: "`final class` cấm mọi lớp khác `extends` (vd: `String`, `Math`); `final method` cấm lớp con ghi đè; `abstract` và `final` hoàn toàn mâu thuẫn nhau nên không bao giờ đi chung!",
    ref: "Chương 8 · Từ khóa final trong OOP"
  },
  {
    id: "c8_19", ch: 8, kind: "code", diff: "medium",
    prompt: "Toán tử `instanceof` dùng để kiểm tra an toàn trước khi Downcast: Đoạn code sau in ra gì?",
    code: `Employee e = new Manager("Nam", 600, 50);
System.out.println((e instanceof Manager) + " " + (e instanceof Employee) + " " + (e instanceof Object));`,
    options: ["true false false", "true true false", "true true true", "false true true"],
    answer: 2,
    explain: "Đối tượng thật trên Heap là Manager, mà Manager kế thừa Employee, Employee kế thừa Object -> cả 3 phép kiểm tra instanceof đều trả về `true`!",
    ref: "Chương 8 · Toán tử instanceof"
  },
  {
    id: "c8_20", ch: 8, kind: "code", diff: "hard",
    prompt: "Một lớp con kế thừa từ một `abstract class` nhưng KHÔNG cài đặt hết tất cả các phương thức `abstract` của cha thì sao?",
    options: [
      "Java tự tạo thân rỗng cho các phương thức còn thiếu",
      "Lớp con đó bắt buộc cũng phải khai báo là `abstract class`, nếu không sẽ LỖI BIÊN DỊCH",
      "Chỉ báo lỗi khi gọi tới phương thức chưa cài đặt lúc chạy",
      "Tự động biến thành interface"
    ],
    answer: 1,
    explain: "Slide 14: Một lớp chỉ cần còn bất kỳ phương thức trừu tượng nào chưa cài đặt thì BẮT BUỘC phải là `abstract class`, nếu là lớp thường sẽ lỗi biên dịch!",
    ref: "Chương 8 · Lớp trừu tượng (Slide 14)"
  },

  // ==================== CHƯƠNG 9: XỬ LÝ NGOẠI LỆ (20 CÂU) ====================
  {
    id: "c9_01", ch: 9, kind: "theory", diff: "easy",
    prompt: "Theo Slide 5 Chương 9, lớp gốc cao nhất trong cây phân cấp ngoại lệ và lỗi của Java là lớp nào?",
    options: ["Exception", "RuntimeException", "Throwable", "Error"],
    answer: 2,
    explain: "Slide 5 Chương 9: Lớp `java.lang.Throwable` là cha của cả `Error` và `Exception`.",
    ref: "Chương 9 · Phân cấp Throwable (Slide 5)"
  },
  {
    id: "c9_02", ch: 9, kind: "theory", diff: "easy",
    prompt: "Nhóm nào sau đây chỉ toàn các Checked Exception (kiểm tra lúc biên dịch, Slide 5)?",
    options: [
      "IOException, SQLException, ClassNotFoundException",
      "NullPointerException, ArithmeticException, NumberFormatException",
      "OutOfMemoryError, StackOverflowError",
      "ArrayIndexOutOfBoundsException, IOException"
    ],
    answer: 0,
    explain: "Slide 5: Checked Exceptions gồm IOException, SQLException, ClassNotFoundException, CloneNotSupportedException.",
    ref: "Chương 9 · Checked vs Unchecked (Slide 5)"
  },
  {
    id: "c9_03", ch: 9, kind: "code", diff: "easy",
    prompt: "Đoạn code `String s = \"abc\"; int n = Integer.parseInt(s);` (Slide 6) ném ra ngoại lệ nào?",
    options: ["ArithmeticException", "NullPointerException", "NumberFormatException", "InputMismatchException"],
    answer: 2,
    explain: "Slide 6 Chương 9 liệt kê 4 Unchecked Exception kinh điển — chuyển chuỗi không phải số bằng Integer.parseInt(\"abc\") ném `NumberFormatException`.",
    ref: "Chương 9 · 4 Unchecked Exception (Slide 6)"
  },
  {
    id: "c9_04", ch: 9, kind: "code", diff: "hard",
    prompt: "Bẫy số nguyên chia 0 vs số thực chia 0: Đoạn code sau sẽ chạy ra sao?",
    code: `double a = 50.0 / 0;
System.out.println(a);`,
    options: [
      "Ném ArithmeticException: / by zero",
      "In ra Infinity (KHÔNG ném ngoại lệ!)",
      "In ra 0.0",
      "Lỗi biên dịch"
    ],
    answer: 1,
    explain: "Cực đánh đố! Phép chia 0 của SỐ NGUYÊN (`50 / 0`) mới ném ArithmeticException. Theo chuẩn IEEE 754 trong Java, chia 0 của số thực (`50.0 / 0`) trả về `Infinity` (và `0.0 / 0.0` trả về `NaN`), KHÔNG ném lỗi!",
    ref: "Chương 9 · ArithmeticException vs Floating-point"
  },
  {
    id: "c9_05", ch: 9, kind: "code", diff: "hard",
    prompt: "Bẫy thứ tự khối Multi-catch (Slide 10): Đoạn code sau biên dịch ra sao?",
    code: `try {
    int[] a = new int[2];
    a[5] = 10 / 0;
} catch (Exception e) {
    System.out.print("1");
} catch (ArithmeticException e) {
    System.out.print("2");
}`,
    options: [
      "In ra 1",
      "In ra 2",
      "Lỗi biên dịch vì khối catch(ArithmeticException) nằm sau lớp cha Exception (unreachable)",
      "Ném ArrayIndexOutOfBoundsException"
    ],
    answer: 2,
    explain: "Slide 10 Chương 9: Các khối catch BẮT BUỘC xếp từ lớp CON đến lớp CHA. Đặt `catch (Exception e)` lên trên làm các catch con bên dưới không bao giờ tới được -> lỗi biên dịch!",
    ref: "Chương 9 · Thứ tự Multi-catch (Slide 10)"
  },
  {
    id: "c9_06", ch: 9, kind: "code", diff: "hard",
    prompt: "Bẫy thứ tự đánh giá vế phải trước vế trái trong lệnh gán mảng: Nếu sửa thứ tự catch đúng, đoạn code sau in ra gì?",
    code: `try {
    int[] a = new int[2];
    a[5] = 10 / 0;
} catch (ArithmeticException e) {
    System.out.print("A");
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.print("B");
}`,
    options: ["A", "B", "AB", "Không in gì"],
    answer: 0,
    explain: "Trong `a[5] = 10 / 0`, Java tính biểu thức vế phải `10 / 0` trước khi ghi vào ô mảng -> ném `ArithmeticException` ngay lập tức -> nhảy vào catch đầu tiên và in \"A\"!",
    ref: "Chương 9 · Multi-catch & Luồng thực thi"
  },
  {
    id: "c9_07", ch: 9, kind: "code", diff: "medium",
    prompt: "Theo đúng 3 kịch bản dòng 1..6 trên Slide 12 Chương 9: Nếu có ngoại lệ xảy ra ở (1) nhưng KHÔNG khớp khối catch, thứ tự thực thi là:",
    code: `try { /* 1 */ throwError(); /* 2 */ }
catch (IOException e) { /* 3 */ /* 4 */ }
finally { /* 5 */ }
/* 6 */`,
    options: ["1 -> 2 -> 5 -> 6", "1 -> 3 -> 4 -> 5 -> 6", "1 -> 5 rồi chương trình dừng (KHÔNG chạy 6)", "Chỉ chạy 1 rồi dừng ngay"],
    answer: 2,
    explain: "Slide 12 (Trường hợp 3): Ngoại lệ không được catch -> bỏ qua 2, 3, 4 -> VẪN CHẠY finally (5) -> chương trình dừng đột ngột, không chạy dòng (6)!",
    ref: "Chương 9 · 3 kịch bản finally (Slide 12)"
  },
  {
    id: "c9_08", ch: 9, kind: "code", diff: "hard",
    prompt: "Bẫy `return` trong khối `try` đi kèm `finally`: Hàm `test()` dưới đây in gì và trả về bao nhiêu?",
    code: `static int test() {
    try {
        return 1;
    } finally {
        System.out.print("F ");
    }
}
// Trong main: System.out.print(test());`,
    options: ["Chỉ in 1 (bỏ qua finally)", "In 'F 1'", "In '1 F '", "Lỗi biên dịch"],
    answer: 1,
    explain: "Khối `finally` LUÔN chạy TRƯỚC KHI lệnh `return` thực sự trả quyền điều khiển về nơi gọi -> in \"F \" trước, rồi main nhận giá trị 1 và in \"1\" -> \"F 1\"!",
    ref: "Chương 9 · finally với return"
  },
  {
    id: "c9_09", ch: 9, kind: "code", diff: "hard",
    prompt: "Siêu đánh đố `return` trong CẢ `try` LẪN `finally`: Hàm `calc()` trả về giá trị nào?",
    code: `static int calc() {
    try {
        return 10;
    } catch (Exception e) {
        return 20;
    } finally {
        return 30;
    }
}`,
    options: ["10", "20", "30", "Lỗi biên dịch"],
    answer: 2,
    explain: "Vì khối `finally` luôn chạy sau cùng trước khi thoát hàm, lệnh `return 30;` trong `finally` sẽ GHI ĐÈ mọi lệnh `return` (và thậm chí nuốt luôn ngoại lệ) của `try`/`catch` -> trả về 30!",
    ref: "Chương 9 · Bẫy return trong finally"
  },
  {
    id: "c9_10", ch: 9, kind: "code", diff: "hard",
    prompt: "Khi nào khối lệnh `finally` KHÔNG BAO GIỜ được thực thi?",
    code: `try {
    System.out.print("A");
    System.exit(0);
} finally {
    System.out.print("B");
}`,
    options: [
      "Đoạn code trên in ra 'AB'",
      "Đoạn code trên chỉ in 'A' — System.exit(0) tắt ngay JVM nên khối finally KHÔNG chạy!",
      "Lỗi biên dịch",
      "Đoạn code trên chỉ in 'B'"
    ],
    answer: 1,
    explain: "`System.exit(0)` chấm dứt tiến trình JVM ngay lập tức -> là ngoại lệ kinh điển khiến khối `finally` không chạy!",
    ref: "Chương 9 · Khi nào finally không chạy"
  },
  {
    id: "c9_11", ch: 9, kind: "code", diff: "medium",
    prompt: "Cơ chế Exception Propagation chuẩn Slide 13 Chương 9: Đoạn code sau in ra gì?",
    code: `void m() { int d = 50 / 0; }
void n() { m(); }
void p() {
    try { n(); }
    catch (Exception e) { System.out.print("Caught "); }
}
// main: obj.p(); System.out.print("Done");`,
    options: ["Caught Done", "Chỉ in Caught rồi sập", "Sập tại m(), không in gì", "Lỗi biên dịch vì m() thiếu throws"],
    answer: 0,
    explain: "Slide 13: Unchecked Exception (`ArithmeticException`) tự động truyền ngược từ m() -> n() -> p() mà không cần khai báo `throws`, được bắt tại p() -> in \"Caught Done\".",
    ref: "Chương 9 · Exception Propagation (Slide 13)"
  },
  {
    id: "c9_12", ch: 9, kind: "code", diff: "hard",
    prompt: "Khác biệt Propagation giữa Checked và Unchecked Exception: Nếu trong `m()` viết `throw new java.io.IOException();` mà KHÔNG có `throws IOException`, chuyện gì xảy ra?",
    code: `void m() {
    throw new java.io.IOException("Disk error");
}`,
    options: [
      "Tự động truyền ngược lên hàm gọi giống ArithmeticException",
      "LỖI BIÊN DỊCH vì IOException là Checked Exception — bắt buộc phải bắt (try-catch) hoặc khai báo throws IOException",
      "Chạy bình thường nếu không gọi m()",
      "Ném NullPointerException"
    ],
    answer: 1,
    explain: "Chỉ Unchecked Exception mới tự truyền ngầm! Với Checked Exception như IOException, trình biên dịch BẮT BUỘC xử lý tại chỗ hoặc khai báo `throws` dọc toàn bộ chuỗi gọi hàm!",
    ref: "Chương 9 · Checked Exception Propagation"
  },
  {
    id: "c9_13", ch: 9, kind: "theory", diff: "easy",
    prompt: "Sự khác biệt đúng giữa `throw` và `throws` (Slide 14 Chương 9) là gì?",
    options: [
      "throw nằm ở tiêu đề hàm; throws nằm trong thân hàm",
      "throw nằm trong thân hàm để ném 1 đối tượng ngoại lệ; throws nằm ở tiêu đề hàm để khai báo danh sách ngoại lệ có thể phát sinh",
      "throw chỉ dùng cho Checked Exception; throws chỉ dùng cho Error",
      "Hai từ khóa có thể thay thế hoàn toàn cho nhau"
    ],
    answer: 1,
    explain: "Slide 14: `throw new IOException(...)` đặt trong thân hàm; `void f() throws IOException` đặt ở tiêu đề hàm (khuyến nghị dùng với Checked Exception).",
    ref: "Chương 9 · Phân biệt throw vs throws (Slide 14)"
  },
  {
    id: "c9_14", ch: 9, kind: "code", diff: "medium",
    prompt: "Cấu trúc khối `try` nào sau đây là LỖI BIÊN DỊCH trong Java?",
    options: [
      "try { ... } catch (Exception e) { ... }",
      "try { ... } finally { ... }",
      "try { ... } catch (Exception e) { ... } finally { ... }",
      "try { ... } (đứng một mình, không có catch và không có finally)"
    ],
    answer: 3,
    explain: "Khối `try` thông thường bắt buộc đi kèm ít nhất một khối `catch` HOẶC một khối `finally` (`try-finally` hoàn toàn hợp lệ, nhưng `try` đứng lẻ một mình thì lỗi biên dịch!).",
    ref: "Chương 9 · Cú pháp try-catch-finally (Slide 8, 11)"
  },
  {
    id: "c9_15", ch: 9, kind: "code", diff: "hard",
    prompt: "Nếu viết lệnh `System.out.println(\"After\");` ngay phía sau câu lệnh `throw new RuntimeException();` trong cùng một khối, trình biên dịch báo gì?",
    code: `void f() {
    throw new RuntimeException("Err");
    System.out.println("After");
}`,
    options: [
      "In ra After rồi ném lỗi",
      "Lỗi biên dịch: unreachable statement",
      "Bỏ qua dòng After lúc chạy",
      "In ra Err"
    ],
    answer: 1,
    explain: "Bất kỳ câu lệnh nào viết ngay sau lệnh `throw` (không có điều kiện if) đều không bao giờ thực thi được -> trình biên dịch báo `unreachable statement`!",
    ref: "Chương 9 · Luồng thực thi của throw"
  },
  {
    id: "c9_16", ch: 9, kind: "code", diff: "medium",
    prompt: "Theo bài thực hành Slide 15 Chương 9, để tự định nghĩa một Checked Exception tên `InformationException` nhận thông báo lỗi, cách viết nào chuẩn?",
    options: [
      "class InformationException extends Exception { public InformationException(String msg) { super(msg); } }",
      "class InformationException implements Exception { }",
      "class InformationException extends Error { }",
      "class InformationException extends String { }"
    ],
    answer: 0,
    explain: "Custom Checked Exception kế thừa từ `Exception` và gọi `super(msg)` trong constructor để lưu thông điệp lỗi (lấy lại qua `e.getMessage()`).",
    ref: "Chương 9 · Custom Exception (Slide 15)"
  },
  {
    id: "c9_17", ch: 9, kind: "code", diff: "hard",
    prompt: "Trong khối `try` lồng nhau (nested try-catch), đoạn code sau in ra kết quả nào?",
    code: `try {
    try {
        int x = 1 / 0;
    } catch (NullPointerException e) {
        System.out.print("Inner ");
    }
    System.out.print("Mid ");
} catch (ArithmeticException e) {
    System.out.print("Outer ");
}`,
    options: ["Inner Mid ", "Mid Outer ", "Outer ", "Chương trình sập, không in gì"],
    answer: 2,
    explain: "1/0 ném ArithmeticException -> khối catch bên trong chỉ bắt NullPointerException nên bỏ qua -> ngoại lệ thoát ra khỏi try trong (bỏ luôn 'Mid ') và được khối catch ngoài bắt -> in \"Outer \"!",
    ref: "Chương 9 · Nested try-catch"
  },
  {
    id: "c9_18", ch: 9, kind: "code", diff: "hard",
    prompt: "Bẫy Multi-catch gộp bằng dấu `|` (từ Java 7): Dòng catch nào sau đây LỖI BIÊN DỊCH?",
    options: [
      "catch (ArithmeticException | NullPointerException e)",
      "catch (NumberFormatException | ArrayIndexOutOfBoundsException e)",
      "catch (ArithmeticException | Exception e)",
      "catch (IOException | SQLException e)"
    ],
    answer: 2,
    explain: "Trong cú pháp gộp `catch (A | B e)`, hai lớp A và B KHÔNG ĐƯỢC có quan hệ cha-con trực tiếp! Vì ArithmeticException là con của Exception nên gây lỗi biên dịch!",
    ref: "Chương 9 · Quy tắc Multi-catch gộp |"
  },
  {
    id: "c9_19", ch: 9, kind: "code", diff: "hard",
    prompt: "Bẫy biến trong `try` sửa giá trị ở `finally`: Hàm `getVal()` dưới đây trả về bao nhiêu?",
    code: `static int getVal() {
    int x = 1;
    try {
        return x;
    } finally {
        x = 99;
    }
}`,
    options: ["99", "1", "0", "Lỗi biên dịch"],
    answer: 1,
    explain: "Siêu đánh đố Java! Khi chạy đến `return x;`, JVM đã LƯU BẢN SAO giá trị trả về (= 1) trước khi vào `finally`. Lệnh `x = 99;` trong `finally` đổi biến local x nhưng KHÔNG có lệnh `return` mới, nên hàm vẫn trả về 1!",
    ref: "Chương 9 · Cơ chế lưu giá trị return trước finally"
  },
  {
    id: "c9_20", ch: 9, kind: "theory", diff: "medium",
    prompt: "Vì sao chương trình Java KHÔNG NÊN (và thường không thể) cố bắt và phục hồi các lớp thuộc nhánh `Error` như `OutOfMemoryError`?",
    options: [
      "Vì Error không kế thừa Throwable",
      "Vì Error là các lỗi hệ thống/tài nguyên nghiêm trọng của JVM mà ứng dụng không thể tự khắc phục bằng logic code",
      "Vì Java cấm viết catch(Error e) lúc biên dịch",
      "Vì Error chỉ xảy ra lúc biên dịch"
    ],
    answer: 1,
    explain: "Slide 5 Chương 9: `Error` đại diện cho lỗi hệ thống/JVM nghiêm trọng (như hết bộ nhớ Heap `OutOfMemoryError`, tràn stack `StackOverflowError`) không thể tự khắc phục bằng code thông thường.",
    ref: "Chương 9 · Phân biệt Error và Exception (Slide 5)"
  }
];
