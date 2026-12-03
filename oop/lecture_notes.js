/* ==========================================================================
   Java OOP Exam Studio — Tab "Note buổi giảng" (Chắt lọc từ OneNote + Đính chính
   + Lý thuyết mở rộng + 10 Bài tập thực hành Tìm lỗi logic & Truy vết Output)
   ========================================================================== */

window.OOP_LECTURE_NOTES = {
  title: "Note Buổi Giảng Thầy Dặn — Lý Thuyết Chuẩn Hóa & Bài Tập 10 Điểm",
  subtitle: "Chắt lọc 100% ghi chú OneNote trên lớp, đính chính 6 lỗi dễ khoanh nhầm khi thi tiếng Anh, bổ sung lý thuyết sâu & 10 bài tập đọc code / tìm lỗi logic có lời giải chi tiết.",
  corrections: [
    [
      "Nạp chồng = Overriding (khác class) / Ghi đè = Overloading (1 class)",
      "NGƯỢC LẠI! Nạp chồng = Overloading (cùng 1 class, khác tham số, hàm cũ vẫn còn); Ghi đè = Overriding (khác class cha–con, cùng signature, thay hành vi lúc chạy)",
      "OVER-LOAD = chất thêm tải cùng 1 lớp; OVER-RIDE = đè lên lớp cha!"
    ],
    [
      "Dùng Entry từ lớp Math để duyệt Hashtable",
      "Là Map.Entry<K, V> (từ interface java.util.Map qua ht.entrySet()), KHÔNG phải lớp Math! (Thầy đọc 'Map' nghe giống 'Math'; còn Math chỉ chứa hàm toán static)",
      "for (Map.Entry<K,V> e : ht.entrySet()) { e.getKey(); e.getValue(); }"
    ],
    [
      "Lớp cha gọi super(), lớp con gọi sup()",
      "Java CHỈ có từ khóa super() (gọi constructor cha) và this() (gọi constructor cùng lớp). KHÔNG có từ khóa sup()!",
      "Subclass là tên gọi lớp con; gọi constructor cùng lớp dùng this()."
    ],
    [
      "Lớp con kế thừa toàn bộ thuộc tính, phương thức và hàm khởi tạo",
      "Lớp con kế thừa thành viên non-private; Constructor KHÔNG ĐƯỢC KẾ THỪA (chỉ được GỌI qua super(...))!",
      "Đề EN hay hỏi: 'Constructors are NOT inherited in Java.'"
    ],
    [
      "Interface không có thuộc tính",
      "Interface KHÔNG có biến thực thể (instance field) và KHÔNG có constructor, nhưng CÓ THỂ chứa hằng số (mặc định public static final)",
      "int MAX = 10; trong interface là hằng số public static final!"
    ],
    [
      "Chuỗi là mảng ký tự",
      "Bên trong String lưu mảng ký tự, nhưng String là OBJECT bất biến: lấy ký tự bằng s.charAt(i) và độ dài s.length() — CẤM viết s[i]!",
      "Mảng: a[i], a.length  |  Chuỗi: s.charAt(i), s.length()"
    ]
  ],
  theoryBlocks: [
    {
      badge: "RA NHIỀU",
      heading: "1. Cấu trúc Class, Method (return vs void), từ khóa this & Bộ nhớ Stack / Heap",
      bullets: [
        "<strong>3 thành phần chính của Class:</strong> (1) <em>Attribute / Field</em> (thuộc tính/biến của lớp), (2) <em>Constructor</em> (hàm khởi tạo trùng tên lớp, không kiểu trả về), (3) <em>Method</em> gồm 2 loại: <strong>hàm trả về giá trị (<code>return</code>)</strong> và <strong>hàm không trả về (<code>void</code>)</strong>.",
        "<strong>Phân biệt biến lớp &amp; biến cục bộ (dùng <code>this</code>):</strong> Trong IDE, thuộc tính của lớp (instance variable — lưu trên Heap) thường hiện màu khác với tham số cục bộ (local variable — lưu trên Stack) như <code>width</code>, <code>height</code>. Khi trùng tên, bắt buộc viết <strong><code>this.width = width;</code></strong> nếu không biến thuộc tính sẽ KHÔNG được cập nhật (lỗi logic <em>Variable Shadowing</em>).",
        "<strong>Bộ nhớ Stack vs. Heap (Bài <code>Point3D</code> trên lớp):</strong> Khi viết <code>Point3D point1, point2;</code> → mới chỉ khai báo 2 <strong>biến tham chiếu trên STACK</strong> (chưa có đối tượng nào trên Heap!). Chỉ khi gặp từ khóa <strong><code>new Point3D(2, 3, 4)</code></strong> thì JVM mới cấp phát đối tượng và các thuộc tính bên trong trên <strong>HEAP</strong>.",
        "<strong>Đóng gói (Getter / Setter):</strong> Đặt thuộc tính là <code>private</code>, cung cấp <code>get...()</code> (Accessor) để đọc và <code>set...()</code> (Mutator) để kiểm tra dữ liệu hợp lệ trước khi gán."
      ],
      code: `public class Rectangle {
    private int width, height;          // Thuộc tính lớp -> nằm trong Object trên HEAP
    public Rectangle(int width, int height) { // Tham số cục bộ -> nằm trên STACK
        this.width = width;             // Dùng 'this' để tránh che khuất biến!
        this.height = height;
    }
    public int getArea() { return width * height; } // Method có return
    public void printInfo() { System.out.println(width + "x" + height); } // Method void
}
// Trong main():
Point3D p1, p2;                 // p1, p2 trên STACK (chưa có object)
p1 = new Point3D(2, 3, 4);      // Đối tượng Point3D lưu trên HEAP`
    },
    {
      badge: "CÓ THI · KHÓ",
      heading: "2. Vector vs. ArrayList, Enumeration & Nhược điểm của for-each (Bài 7)",
      bullets: [
        "<strong><code>Vector</code> giống <code>ArrayList</code> nhưng khác 3 điểm lớn:</strong> (1) <strong>Đồng bộ hóa (<code>synchronized</code>)</strong> nên xử lý đa luồng an toàn hơn <code>ArrayList</code>; (2) Khi đầy, <code>Vector</code> tăng dung lượng gấp đôi (<strong>+100% / 2×</strong>), còn <code>ArrayList</code> tăng ~50% (1.5×); (3) <code>Vector</code> hỗ trợ duyệt bằng cả <strong><code>Enumeration</code></strong> (<code>v.elements()</code>) lẫn <code>Iterator</code>, còn <code>ArrayList</code> chỉ có <code>Iterator</code> / <code>ListIterator</code>.",
        "<strong>Nhớ kỹ <code>Enumeration</code> của <code>Vector</code>:</strong> Lấy qua <code>Enumeration&lt;E&gt; en = v.elements();</code>, kiểm tra bằng <code>en.hasMoreElements()</code> và lấy phần tử bằng <code>en.nextElement()</code>. <code>Enumeration</code> chỉ đọc (<strong>không có hàm <code>remove()</code></strong>).",
        "<strong><code>for-each</code> — Ưu &amp; Nhược điểm (có thi giữa kỳ &amp; cuối kỳ):</strong> <em>Ưu điểm:</em> cú pháp gọn, không cần biến đếm/điều kiện dừng, tránh lỗi vượt chỉ số. <em>Nhược điểm chết người:</em> (1) Không biết chỉ số <code>index</code> hiện tại, không duyệt ngược được; (2) Gán lại biến lặp <strong>không sửa được phần tử mảng nguyên thủy</strong>; (3) Gọi <code>list.remove()</code> trực tiếp trong <code>for-each</code> ném ngay <strong><code>ConcurrentModificationException</code></strong>!"
      ],
      code: `Vector<String> v = new Vector<>();
v.add("OOP"); v.add("Java"); v.add("10pt");

// 1) Duyệt Vector bằng Enumeration (chỉ đọc):
Enumeration<String> en = v.elements();
while (en.hasMoreElements()) {
    System.out.print(en.nextElement() + " ");
}

// 2) Muốn vừa duyệt vừa xóa an toàn -> dùng Iterator (KHÔNG xóa trong for-each!):
Iterator<String> it = v.iterator();
while (it.hasNext()) {
    if (it.next().equals("Java")) it.remove();
}`
    },
    {
      badge: "RA NHIỀU",
      heading: "3. Hashtable (Bảng băm Key–Value), Map.Entry & Interface Comparable",
      bullets: [
        "<strong><code>Hashtable&lt;K, V&gt;</code> (cao hơn <code>Vector</code>):</strong> Tổ chức dữ liệu theo cặp <strong>Key – Value</strong> (giống cuốn từ điển: tra từ khóa ra định nghĩa). Thêm/cập nhật bằng <strong><code>put(key, value)</code></strong> (nếu trùng key sẽ ghi đè value mới và trả về value cũ!).",
        "<strong>Ràng buộc sống còn của <code>Hashtable</code>:</strong> Có <code>synchronized</code> (thread-safe) và <strong>CẤM tuyệt đối <code>null</code> key lẫn <code>null</code> value</strong> — truyền <code>null</code> vào <code>put()</code> ném ngay <strong><code>NullPointerException</code></strong>.",
        "<strong>Duyệt <code>Hashtable</code> chuẩn bằng <code>for-each</code> &amp; <code>Map.Entry</code>:</strong> Bắt buộc gọi <code>ht.entrySet()</code> và dùng <strong><code>Map.Entry&lt;K, V&gt;</code></strong> (<code>entry.getKey()</code>, <code>entry.getValue()</code>) — tuyệt đối không nhầm thành <code>Math</code> và không viết <code>for (... : ht)</code> thiếu <code>.entrySet()</code>!",
        "<strong><code>Comparable&lt;T&gt;</code> (Sắp xếp đối tượng từ nhỏ tới lớn):</strong> Lớp tự tạo thực thi <code>implements Comparable&lt;TenLop&gt;</code> và ghi đè <code>public int compareTo(TenLop o)</code>, rồi gọi <code>Collections.sort(list)</code> hoặc <code>Arrays.sort(arr)</code>. Luôn dùng <code>Double.compare(this.x, o.x)</code> / <code>Integer.compare(...)</code> để tránh bẫy cắt phần thập phân hoặc tràn số!"
      ],
      code: `Hashtable<String, Integer> dict = new Hashtable<>();
dict.put("An", 9);
dict.put("Binh", 10);
for (Map.Entry<String, Integer> e : dict.entrySet()) {
    System.out.println(e.getKey() + ": " + e.getValue());
}

class Student implements Comparable<Student> {
    String name; double gpa;
    public int compareTo(Student o) {
        return Double.compare(this.gpa, o.gpa); // Tăng dần: nhỏ -> lớn
    }
}`
    },
    {
      badge: "RA RẤT NHIỀU",
      heading: "4. Bốn trụ cột OOP, Reference vs. Object Type, Abstract vs. Interface & Multi-catch",
      bullets: [
        "<strong>Kế thừa (Inheritance):</strong> 1 lớp con chỉ <code>extends</code> tối đa <strong>1 lớp cha</strong> (đơn kế thừa lớp — không đa kế thừa lớp), nhưng 1 lớp cha có thể có nhiều lớp con. Một lớp con có thể <code>implements</code> <strong>nhiều <code>interface</code></strong> cùng lúc (đa kế thừa hành vi).",
        "<strong>Đa hình (Polymorphism) — Kiểu tham chiếu vs. Kiểu đối tượng:</strong> Trong <code>Animal a = new Dog();</code> → <strong>Kiểu tham chiếu (Reference Type)</strong> là <code>Animal</code> (đứng trước tên biến, quyết định <em>gọi được hàm nào lúc compile</em>); <strong>Kiểu đối tượng (Object Type)</strong> là <code>Dog</code> (sau chữ <code>new</code>, quyết định <em>hàm Override nào chạy lúc runtime — Dynamic Binding</em>).",
        "<strong>Tính trừu tượng (Abstraction) &amp; 3 chức năng:</strong> (1) Ẩn chi tiết cài đặt, (2) Chuẩn hóa giao diện/hợp đồng thiết kế, (3) <strong>Khả năng mở rộng code (Extensibility)</strong> — thêm lớp mới không sửa code cũ.",
        "<strong>So sánh nhanh <code>abstract class</code> vs. <code>interface</code>:</strong> Cả hai đều <strong>không <code>new</code> trực tiếp được</strong>. <code>abstract class</code> có thuộc tính, constructor, hàm thường + hàm <code>abstract</code> (chỉ kế thừa 1 lớp). <code>interface</code> không có constructor, không có instance field (chỉ có hằng <code>public static final</code>), 1 lớp được <code>implements</code> nhiều interface và bắt buộc override đủ mọi hàm trừu tượng của chúng (nhớ ghi <code>public</code>!).",
        "<strong><code>try-catch</code> nhiều <code>catch</code>:</strong> 1 khối <code>try</code> có thể đi kèm nhiều <code>catch</code> nhưng <strong>luôn xếp lớp CON trước, lớp CHA sau</strong> (vd: <code>ArithmeticException</code> trước <code>Exception</code>)."
      ]
    }
  ],
  exercises: [
    {
      id: "ex01",
      tag: "Tìm lỗi logic · Class & this",
      title: "Bài 1: Lỗi che khuất thuộc tính (Variable Shadowing) trong Constructor",
      question: "Đoạn code dưới đây biên dịch bình thường nhưng in ra diện tích sai (`0`). Hãy chỉ ra lỗi logic ở đâu và sửa lại cho đúng?",
      code: `class Box {
    private int width, height;
    public Box(int width, int height) {
        width = width;
        height = height;
    }
    public int area() { return width * height; }
}
// main: System.out.println(new Box(4, 5).area());`,
      answer: "Lỗi logic: Trong constructor, tham số cục bộ `width, height` (trên Stack) trùng tên và che khuất thuộc tính lớp (trên Heap). Lệnh `width = width;` chỉ tự gán tham số cho chính nó nên thuộc tính `this.width`, `this.height` vẫn giữ mặc định `0` ⇒ `area()` trả về `0`.\nCách sửa: Viết `this.width = width; this.height = height;` ⇒ in ra `20`."
    },
    {
      id: "ex02",
      tag: "Truy vết Bộ nhớ · Stack vs Heap",
      title: "Bài 2: Truy vết tham chiếu Point3D trên Stack và Heap",
      question: "Đoạn code dưới đây in ra kết quả gì và sau dòng (4) có bao nhiêu đối tượng `Point3D` còn sống trên Heap?",
      code: `Point3D p1 = new Point3D(2, 3, 4); // (1)
Point3D p2 = new Point3D(3, 7, 8); // (2)
p2 = p1;                           // (3)
p2.x = 99;                         // (4)
System.out.println(p1.x + " " + p2.x);`,
      answer: "Kết quả in ra: `99 99`.\nGiải thích: Dòng (3) gán địa chỉ của `p1` cho `p2` nên cả hai biến trên Stack cùng trỏ vào đối tượng `(2, 3, 4)` trên Heap. Đối tượng `(3, 7, 8)` bị mất tham chiếu (chờ GC thu hồi). Sửa `p2.x = 99` làm đổi luôn `p1.x`. Chỉ còn **1 đối tượng sống** trên Heap."
    },
    {
      id: "ex03",
      tag: "Đọc code · Vector & Enumeration",
      title: "Bài 3: Truy vết capacity() và Enumeration trên Vector",
      question: "Đoạn code dùng `Vector` dưới đây in ra gì? Tại sao không thể gọi `en.remove()` trong vòng `while`?",
      code: `Vector<Integer> v = new Vector<>(3);
v.add(10); v.add(20); v.add(30); v.add(40);
System.out.print(v.size() + "/" + v.capacity() + ":");
Enumeration<Integer> en = v.elements();
while (en.hasMoreElements()) {
    System.out.print(en.nextElement() + " ");
}`,
      answer: "Kết quả in ra: `4/6:10 20 30 40 `.\nGiải thích: Khởi tạo `initialCapacity = 3`, thêm phần tử thứ 4 vượt quá 3 nên `Vector` nhân đôi dung lượng từ `3` lên `6` (`size = 4`). `Enumeration` chỉ là giao diện đọc tuần tự (`hasMoreElements`, `nextElement`), không định nghĩa phương thức `remove()` (muốn xóa phải dùng `Iterator`)."
    },
    {
      id: "ex04",
      tag: "Tìm lỗi biên dịch & runtime · Hashtable",
      title: "Bài 4: Tìm 2 lỗi trong đoạn code dùng Hashtable & Map.Entry",
      question: "Đoạn code dưới đây có **1 lỗi biên dịch** và **1 lỗi runtime (khi sửa xong lỗi biên dịch)**. Hãy chỉ rõ cả 2 lỗi!",
      code: `Hashtable<String, Integer> ht = new Hashtable<>();
ht.put("OOP", 10);
ht.put("ED", null);                      // Dòng A
for (Map.Entry<String, Integer> e : ht)  // Dòng B
    System.out.println(e.getKey() + "=" + e.getValue());`,
      answer: "1) Lỗi biên dịch tại Dòng B: `Hashtable` không implements `Iterable` nên không thể viết `for (... : ht)` trực tiếp — phải sửa thành `for (Map.Entry<String, Integer> e : ht.entrySet())`.\n2) Lỗi runtime tại Dòng A: `Hashtable` TUYỆT ĐỐI CẤM `null` key và `null` value ⇒ `ht.put(\"ED\", null)` ném ngay `NullPointerException`!"
    },
    {
      id: "ex05",
      tag: "Tìm lỗi logic · Comparable",
      title: "Bài 5: Lỗi logic sắp xếp điểm GPA với Comparable<T>",
      question: "Hàm `compareTo` dưới đây có lỗi logic gì khi sắp xếp 3 sinh viên có GPA `8.9`, `8.2`, `8.5`? Sửa như thế nào để chạy chuẩn?",
      code: `class SV implements Comparable<SV> {
    String name; double gpa;
    public int compareTo(SV o) {
        return (int)(this.gpa - o.gpa);
    }
}`,
      answer: "Lỗi logic: Hiệu `8.9 - 8.2 = 0.7`, `8.5 - 8.2 = 0.3` khi ép `(int)` đều bị cắt cụt về `0` ⇒ Java coi cả 3 sinh viên bằng điểm nhau và KHÔNG sắp xếp!\nCách sửa chuẩn: `return Double.compare(this.gpa, o.gpa);` (tăng dần) hoặc `Double.compare(o.gpa, this.gpa)` (giảm dần)."
    },
    {
      id: "ex06",
      tag: "Bẫy 10đ · Overloading vs Overriding",
      title: "Bài 6: Kết hợp Overloading (Compile-time) và Overriding (Runtime)",
      question: "Đoạn code dưới đây in ra kết quả chính xác là gì? Giải thích từng bước!",
      code: `class A { void f() { System.out.print("A"); } }
class B extends A { void f() { System.out.print("B"); } }
class Runner {
    void go(A x) { System.out.print("1"); x.f(); }
    void go(B x) { System.out.print("2"); x.f(); }
}
// main:
A obj = new B();
new Runner().go(obj);`,
      answer: "Kết quả in ra: `1B`.\nGiải thích: (1) `go(A)` vs `go(B)` là **Overloading** → chọn lúc **biên dịch** theo **Reference Type** của `obj` là `A` ⇒ chạy `go(A)` in `1`. (2) Bên trong `go(A)`, lệnh `x.f()` là **Overriding** → chọn lúc **chạy (Dynamic Binding)** theo **Object Type** thật là `B` ⇒ chạy `B.f()` in `B`."
    },
    {
      id: "ex07",
      tag: "Bẫy 10đ · Reference vs Object Type",
      title: "Bài 7: Phân biệt Field, Static Method và Instance Method khi Upcasting",
      question: "Đoạn code dưới đây in ra chuỗi gì? Dòng nào bị lỗi nếu bỏ chú thích?",
      code: `class Parent {
    int x = 10;
    static void s() { System.out.print("P"); }
    void m() { System.out.print("p"); }
}
class Child extends Parent {
    int x = 20;
    static void s() { System.out.print("C"); }
    void m() { System.out.print("c"); }
    void extra() {}
}
Parent ref = new Child();
System.out.print(ref.x); ref.s(); ref.m();
// ref.extra();`,
      answer: "Kết quả in ra: `10Pc`.\nGiải thích: Biến `ref.x` (Field) và hàm `ref.s()` (Static — Method Hiding) luôn gắn theo **Reference Type `Parent`** (`10` và `P`). Chỉ instance method `ref.m()` chạy đa hình theo **Object Type `Child`** (`c`). Nếu bỏ chú thích `ref.extra();` sẽ **Lỗi biên dịch** vì `Parent` không có `extra()` (phải ép kiểu `((Child) ref).extra()`)."
    },
    {
      id: "ex08",
      tag: "Tìm lỗi biên dịch · Abstract vs Interface",
      title: "Bài 8: Tìm 3 lỗi biên dịch khi cài đặt Interface & Abstract Class",
      question: "Tìm đủ **3 lỗi biên dịch** trong đoạn code sau:",
      code: `interface Flyable {
    int MAX = 100;
    void fly();
}
class Bird implements Flyable {
    void fly() {            // Lỗi 1
        MAX = 200;          // Lỗi 2
    }
}
Flyable f = new Flyable();  // Lỗi 3`,
      answer: "1) Lỗi 1: Mọi phương thức trừu tượng trong interface mặc định là `public abstract` → trong `Bird` viết `void fly()` (default) đã hạ quyền truy cập ⇒ phải viết `public void fly()`.\n2) Lỗi 2: `int MAX = 100;` trong interface mặc định là hằng `public static final` ⇒ cấm gán lại `MAX = 200`.\n3) Lỗi 3: Không thể khởi tạo trực tiếp interface bằng `new Flyable()` (phải viết `Flyable f = new Bird();`)."
    },
    {
      id: "ex09",
      tag: "Tìm lỗi logic · for-each & Xóa phần tử",
      title: "Bài 9: Hai lỗi kinh điển khi xóa phần tử trong ArrayList / Vector",
      question: "Vì sao Cách 1 bị lỗi runtime còn Cách 2 lại xóa SÓT phần tử khi muốn xóa tất cả số chẵn trong `[2, 4, 5, 6]`?",
      code: `// Cách 1 (for-each):
for (Integer n : list) { if (n % 2 == 0) list.remove(n); }

// Cách 2 (for xuôi):
for (int i = 0; i < list.size(); i++) {
    if (list.get(i) % 2 == 0) list.remove(i);
}`,
      answer: "- Cách 1 ném **`ConcurrentModificationException`** lúc chạy vì `for-each` dùng fail-fast `Iterator` ngầm.\n- Cách 2 bị **lỗi logic trượt chỉ số**: khi xóa `2` ở `i = 0`, số `4` tụt xuống index `0`, nhưng `i++` nhảy lên `1` (gặp số `5`) nên bỏ sót số `4` ⇒ kết quả sai thành `[4, 5]`!\n- Cách đúng 100%: dùng `Iterator.remove()`, duyệt ngược từ cuối về đầu, hoặc `list.removeIf(n -> n % 2 == 0)`."
    },
    {
      id: "ex10",
      tag: "Truy vết sâu · Multi-catch & finally",
      title: "Bài 10: Truy vết `try-catch-finally` lồng nhau kết hợp `continue`",
      question: "Đoạn code dưới đây in ra chính xác chuỗi nào?",
      code: `String[] arr = {"5", "x", "0"};
for (String s : arr) {
    try {
        System.out.print(10 / Integer.parseInt(s));
    } catch (NumberFormatException e) {
        System.out.print("N");
        continue;
    } catch (ArithmeticException e) {
        System.out.print("A");
    } finally {
        System.out.print("F");
    }
}`,
      answer: "Kết quả in ra: `2FNF AF` (liền nhau: **`2FNFAF`**).\nTruy vết:\n- `s = \"5\"`: `10 / 5 = 2` → `finally` in `F` ⇒ `2F`.\n- `s = \"x\"`: `NumberFormatException` → `catch` in `N`, gặp `continue` VẪN chạy `finally` in `F` ⇒ `NF`.\n- `s = \"0\"`: `10 / 0` → `ArithmeticException` → `catch` in `A` → `finally` in `F` ⇒ `AF`.\nGhép lại: `2FNFAF`!"
    }
  ]
};
