/* ==========================================================================
   Ngân hàng 60 câu Trắc nghiệm Java OOP — Chương 4, Chương 5, Chương 6 (20 câu/chương)
   ========================================================================== */

window.OOP_Q_CH4_6 = [
  // ==================== CHƯƠNG 4: MẢNG, ARRAYLIST & WRAPPER (20 CÂU) ====================
  {
    id: "c4_01", ch: 4, kind: "theory", diff: "easy",
    prompt: "Trong Java, cách lấy số lượng phần tử/ký tự ĐÚNG lần lượt cho Mảng (a), Chuỗi (s) và ArrayList (list) là:",
    options: ["a.length(), s.length, list.size()", "a.length, s.length(), list.size()", "a.size(), s.length(), list.length", "a.length, s.size(), list.length()"],
    answer: 1,
    explain: "Mảng dùng thuộc tính a.length (không có ngoặc); String dùng phương thức s.length(); ArrayList dùng phương thức list.size().",
    ref: "Chương 4 · Mảng & ArrayList (Slide 4, 13)"
  },
  {
    id: "c4_02", ch: 4, kind: "theory", diff: "easy",
    prompt: "Khai báo mảng nào sau đây là SAI cú pháp trong Java?",
    options: ["int[] a = new int[5];", "int a[] = new int[5];", "int []a = {1, 2, 3};", "int[5] a = new int[];"],
    answer: 3,
    explain: "Slide 5 Chương 4: 3 cách khai báo hợp lệ là int[] a, int []a, int a[]. TUYỆT ĐỐI không được ghi kích thước [5] ở phần khai báo kiểu bên trái!",
    ref: "Chương 4 · Khai báo mảng 1 chiều (Slide 5)"
  },
  {
    id: "c4_03", ch: 4, kind: "code", diff: "medium",
    prompt: "Giá trị mặc định của các phần tử sau khi cấp phát mảng dưới đây là gì?",
    code: `int[] a = new int[2];
boolean[] b = new boolean[2];
String[] s = new String[2];
System.out.println(a[0] + " " + b[0] + " " + s[0]);`,
    options: ["0 false null", "0 true \"\"", "null false null", "Lỗi biên dịch vì chưa khởi tạo phần tử"],
    answer: 0,
    explain: "Khác biến local, phần tử mảng cấp phát bằng 'new' luôn có giá trị mặc định: số nguyên -> 0, boolean -> false, kiểu đối tượng (String) -> null.",
    ref: "Chương 4 · Cấp phát mảng bằng new"
  },
  {
    id: "c4_04", ch: 4, kind: "code", diff: "medium",
    prompt: "Bẫy gán tham chiếu mảng (Slide 7): Đoạn code sau in ra kết quả nào?",
    code: `int[] a = {1, 8, 6, 4, 9};
int[] b = a;
b[2] = 100;
System.out.println(a[2] + " " + b[2]);`,
    options: ["6 100", "100 100", "6 6", "Lỗi biên dịch"],
    answer: 1,
    explain: "Phép gán 'b = a' chỉ sao chép địa chỉ tham chiếu, cả a và b trỏ chung 1 mảng trên Heap -> sửa b[2] làm đổi luôn a[2] thành 100!",
    ref: "Chương 4 · Gán mảng vs Arrays.copyOf (Slide 7)"
  },
  {
    id: "c4_05", ch: 4, kind: "code", diff: "hard",
    prompt: "Bẫy so sánh 2 mảng có cùng nội dung: Đoạn code sau in ra gì?",
    code: `int[] a = {1, 2, 3};
int[] b = {1, 2, 3};
System.out.println((a == b) + " " + a.equals(b) + " " + Arrays.equals(a, b));`,
    options: ["false true true", "false false true", "true true true", "false false false"],
    answer: 1,
    explain: "Cực đánh đố! Mảng trong Java KHÔNG override Object.equals(), nên cả 'a == b' LẪN 'a.equals(b)' đều so sánh địa chỉ (-> false)! Chỉ có Arrays.equals(a, b) mới so sánh nội dung (-> true)!",
    ref: "Chương 4 · Arrays.equals (Slide 8)"
  },
  {
    id: "c4_06", ch: 4, kind: "code", diff: "hard",
    prompt: "Đoạn code dùng Arrays.copyOf với độ dài LỚN HƠN mảng gốc in ra chuỗi nào?",
    code: `int[] a = {5, 9};
int[] b = Arrays.copyOf(a, 4);
System.out.println(Arrays.toString(b));`,
    options: ["[5, 9]", "[5, 9, 0, 0]", "[5, 9, null, null]", "Ném ArrayIndexOutOfBoundsException"],
    answer: 1,
    explain: "Arrays.copyOf(a, 4) tạo mảng mới độ dài 4, chép {5, 9} vào đầu và tự điền giá trị mặc định 0 vào các ô dư -> \"[5, 9, 0, 0]\".",
    ref: "Chương 4 · Arrays.copyOf (Slide 7–8)"
  },
  {
    id: "c4_07", ch: 4, kind: "code", diff: "medium",
    prompt: "Đoạn code dùng Arrays.copyOfRange(a, 1, 4) in ra mảng nào?",
    code: `int[] a = {10, 20, 30, 40, 50};
int[] c = Arrays.copyOfRange(a, 1, 4);
System.out.println(Arrays.toString(c));`,
    options: ["[20, 30, 40]", "[20, 30, 40, 50]", "[10, 20, 30, 40]", "[20, 30]"],
    answer: 0,
    explain: "copyOfRange(a, start, end) lấy từ chỉ số start (1) đến end - 1 (3) -> {20, 30, 40}.",
    ref: "Chương 4 · Arrays.copyOfRange (Slide 8)"
  },
  {
    id: "c4_08", ch: 4, kind: "theory", diff: "medium",
    prompt: "Điều kiện BẮT BUỘC trước khi gọi Arrays.binarySearch(a, value) để đảm bảo kết quả chính xác là gì?",
    options: [
      "Mảng a không được chứa số 0",
      "Mảng a phải được sắp xếp tăng dần trước (ví dụ bằng Arrays.sort(a))",
      "Mảng a phải có độ dài là số chẵn",
      "Mảng a phải chuyển sang ArrayList trước"
    ],
    answer: 1,
    explain: "Slide 8 Chương 4 nêu rõ: binarySearch tìm vị trí giá trị v trong mảng ĐÃ ĐƯỢC SẮP XẾP. Nếu mảng chưa sắp xếp, kết quả trả về không xác định!",
    ref: "Chương 4 · Arrays.binarySearch (Slide 8)"
  },
  {
    id: "c4_09", ch: 4, kind: "code", diff: "hard",
    prompt: "Kết quả của Arrays.binarySearch trên mảng đã sắp xếp khi phần tử KHÔNG TỒN TẠI: Đoạn code sau in ra dấu gì?",
    code: `int[] a = {10, 20, 30, 40};
int idx = Arrays.binarySearch(a, 25);
System.out.println(idx);`,
    options: ["2", "-1", "-3", "Ném ngoại lệ"],
    answer: 2,
    explain: "Khi không tìm thấy, Arrays.binarySearch trả về '-(điểm_chèn) - 1'. Số 25 sẽ chèn vào vị trí index 2 (giữa 20 và 30) -> -(2) - 1 = -3!",
    ref: "Chương 4 · Arrays.binarySearch (Slide 8)"
  },
  {
    id: "c4_10", ch: 4, kind: "code", diff: "medium",
    prompt: "Khác biệt giữa Arrays.toString(m) và Arrays.deepToString(m) trên mảng 2 chiều là gì?",
    options: [
      "Arrays.toString(m) in ra địa chỉ hash của từng mảng con (vd: [[I@..., [I@...]); Arrays.deepToString(m) in toàn bộ giá trị phần tử",
      "Cả hai in ra kết quả giống hệt nhau",
      "Arrays.deepToString chỉ dùng cho mảng 1 chiều",
      "Arrays.toString gây lỗi biên dịch trên mảng 2 chiều"
    ],
    answer: 0,
    explain: "Slide 11 Chương 4: Mảng 2 chiều là mảng của các mảng nên phải dùng Arrays.deepToString(m) mới hiển thị đầy đủ giá trị bên trong.",
    ref: "Chương 4 · Mảng 2 chiều & deepToString (Slide 9–11)"
  },
  {
    id: "c4_11", ch: 4, kind: "code", diff: "hard",
    prompt: "Bẫy mảng 2 chiều răng cưa (Jagged Array): Đoạn code sau in ra giá trị nào?",
    code: `int[][] m = { {1, 2}, {3, 4, 5, 6}, {7} };
System.out.println(m.length + " " + m[1].length + " " + m[2].length);`,
    options: ["3 4 1", "3 2 1", "7 4 1", "Lỗi biên dịch vì các dòng không cùng số cột"],
    answer: 0,
    explain: "Slide 9: Mảng 2 chiều trong Java thực chất là mảng 1 chiều chứa các mảng con có độ dài độc lập (mảng răng cưa). m.length = 3 dòng; m[1].length = 4; m[2].length = 1.",
    ref: "Chương 4 · Bản chất mảng đa chiều (Slide 9)"
  },
  {
    id: "c4_12", ch: 4, kind: "code", diff: "easy",
    prompt: "Dòng khai báo nào sau đây bị LỖI BIÊN DỊCH?",
    options: [
      "ArrayList<Integer> a = new ArrayList<>();",
      "ArrayList<Double> b = new ArrayList<>(10);",
      "ArrayList<char> c = new ArrayList<>();",
      "ArrayList<Boolean> d = new ArrayList<>();"
    ],
    answer: 2,
    explain: "Slide 12 & 14: Kiểu phần tử của ArrayList KHÔNG được là kiểu nguyên thủy (char) -> phải dùng lớp Wrapper Character!",
    ref: "Chương 4 · ArrayList & Wrapper Class (Slide 12, 14)"
  },
  {
    id: "c4_13", ch: 4, kind: "code", diff: "hard",
    prompt: "Bẫy Constructor ArrayList(int capacity): Đoạn code sau in ra bao nhiêu?",
    code: `ArrayList<Integer> list = new ArrayList<>(10);
list.add(5);
System.out.println(list.size());`,
    options: ["10", "11", "1", "0"],
    answer: 2,
    explain: "Số 10 trong new ArrayList<>(10) chỉ là dung lượng bộ nhớ dự trữ ban đầu (initial capacity), KHÔNG tạo phần tử nào! Sau khi add(5), list.size() = 1!",
    ref: "Chương 4 · Constructor ArrayList(int d) (Slide 13)"
  },
  {
    id: "c4_14", ch: 4, kind: "code", diff: "hard",
    prompt: "Bẫy CỰC ĐỘC khi gọi remove() trên ArrayList<Integer>: Đoạn code sau in ra gì?",
    code: `ArrayList<Integer> list = new ArrayList<>();
list.add(10); list.add(1); list.add(20);
list.remove(1);
System.out.println(list);`,
    options: ["[10, 20]", "[1, 20]", "[10, 1]", "Lỗi biên dịch"],
    answer: 0,
    explain: "list.remove(1) gọi bản remove(int index) -> xóa phần tử tại CHỈ SỐ 1 (tình cờ cũng có giá trị là 1) -> còn [10, 20]. Nếu ban đầu là [1, 10, 20], gọi remove(1) sẽ xóa số 10 (index 1) chứ KHÔNG xóa số 1!",
    ref: "Chương 4 · ArrayList.remove(int index) (Slide 13)"
  },
  {
    id: "c4_15", ch: 4, kind: "code", diff: "hard",
    prompt: "Kiểm tra lại bẫy remove(int) vs remove(Object) trên ArrayList<Integer>: Đoạn code sau in ra gì?",
    code: `ArrayList<Integer> list = new ArrayList<>();
list.add(1); list.add(2); list.add(3);
list.remove(1);
list.remove(Integer.valueOf(1));
System.out.println(list);`,
    options: ["[3]", "[2, 3]", "[1, 3]", "Ném IndexOutOfBoundsException"],
    answer: 0,
    explain: "Ban đầu [1, 2, 3]. list.remove(1) xóa ở INDEX 1 (số 2) -> còn [1, 3]. Tiếp theo list.remove(Integer.valueOf(1)) xóa ĐỐI TƯỢNG có giá trị 1 -> còn [3]!",
    ref: "Chương 4 · ArrayList.remove & Wrapper Integer"
  },
  {
    id: "c4_16", ch: 4, kind: "code", diff: "hard",
    prompt: "Bẫy Unboxing trên đối tượng Wrapper đang là null: Điều gì xảy ra?",
    code: `Integer x = null;
int y = x;
System.out.println(y);`,
    options: ["In ra 0", "In ra null", "Lỗi biên dịch", "Biên dịch qua nhưng ném NullPointerException lúc chạy"],
    answer: 3,
    explain: "Java tự dịch 'int y = x;' thành 'int y = x.intValue();' (Unboxing). Vì x là null nên gọi x.intValue() ném NullPointerException lúc runtime!",
    ref: "Chương 4 · Autoboxing & Unboxing (Slide 15)"
  },
  {
    id: "c4_17", ch: 4, kind: "code", diff: "hard",
    prompt: "Bẫy Integer Cache (-128 đến 127) khi so sánh bằng '==': Đoạn code sau in ra gì?",
    code: `Integer a = 100, b = 100;
Integer c = 200, d = 200;
System.out.println((a == b) + " " + (c == d));`,
    options: ["true true", "true false", "false false", "false true"],
    answer: 1,
    explain: "Siêu đánh đố Java! Autoboxing gọi Integer.valueOf(), có cache sẵn các đối tượng Integer trong khoảng [-128..127] nên a == b là true; ngoài khoảng đó (200) tạo 2 đối tượng mới nên c == d là false! Luôn dùng .equals()!",
    ref: "Chương 4 · Integer.valueOf & Autoboxing"
  },
  {
    id: "c4_18", ch: 4, kind: "code", diff: "medium",
    prompt: "Đoạn code chèn và thay thế phần tử ArrayList sau in ra danh sách nào?",
    code: `ArrayList<String> list = new ArrayList<>();
list.add("X"); list.add("Y");
list.add(1, "Z");
list.set(2, "W");
System.out.println(list);`,
    options: ["[X, Z, W]", "[X, W, Y]", "[Z, X, W]", "[X, Z, Y, W]"],
    answer: 0,
    explain: "[X, Y] -> add(1, \"Z\") chèn Z vào vị trí 1, đẩy Y sang vị trí 2 -> [X, Z, Y] -> set(2, \"W\") thay Y bằng W -> [X, Z, W].",
    ref: "Chương 4 · add(index, obj) & set(index, obj) (Slide 13)"
  },
  {
    id: "c4_19", ch: 4, kind: "code", diff: "medium",
    prompt: "Đoạn code dùng Arrays.fill và Arrays.sort sau in ra gì?",
    code: `int[] a = {4, 1, 3, 2};
Arrays.fill(a, 5);
a[0] = 9;
Arrays.sort(a);
System.out.println(Arrays.toString(a));`,
    options: ["[5, 5, 5, 9]", "[9, 5, 5, 5]", "[1, 2, 3, 9]", "[5, 5, 5, 5]"],
    answer: 0,
    explain: "fill gán cả mảng thành [5, 5, 5, 5] -> a[0]=9 thành [9, 5, 5, 5] -> sort sắp tăng dần thành [5, 5, 5, 9].",
    ref: "Chương 4 · Arrays.fill & Arrays.sort (Slide 8)"
  },
  {
    id: "c4_20", ch: 4, kind: "theory", diff: "easy",
    prompt: "Tên lớp Wrapper tương ứng với hai kiểu nguyên thủy 'int' và 'char' lần lượt là:",
    options: ["Int và Char", "Integer và Char", "Integer và Character", "Int và Character"],
    answer: 2,
    explain: "Slide 14 Chương 4: 6 kiểu nguyên thủy còn lại chỉ viết hoa chữ đầu, riêng int -> Integer và char -> Character.",
    ref: "Chương 4 · Bảng Wrapper Class (Slide 14)"
  },

  // ==================== CHƯƠNG 5: CHUỖI & REGEX (20 CÂU) ====================
  {
    id: "c5_01", ch: 5, kind: "theory", diff: "easy",
    prompt: "Theo Slide 4 Chương 5, lớp java.lang.String thực thi (implements) 3 interface nào?",
    options: [
      "Serializable, Comparable, CharSequence",
      "Cloneable, Iterable, CharSequence",
      "Serializable, List, Comparable",
      "Comparable, Runnable, CharSequence"
    ],
    answer: 0,
    explain: "Slide 4 Chương 5 ghi rõ 3 interface mà lớp String implements: Serializable, Comparable và CharSequence.",
    ref: "Chương 5 · Bản chất lớp String (Slide 4)"
  },
  {
    id: "c5_02", ch: 5, kind: "theory", diff: "medium",
    prompt: "Theo Slide 6 Chương 5, câu lệnh `String s = new String(\"Welcome\");` (khi \"Welcome\" chưa có trong pool) tạo ra bao nhiêu đối tượng String?",
    options: [
      "1 đối tượng String duy nhất",
      "2 đối tượng String (1 trong String Constant Pool và 1 trong Heap) cùng 1 biến tham chiếu s",
      "3 biến tham chiếu",
      "0 đối tượng vì chưa gọi phương thức nào"
    ],
    answer: 1,
    explain: "Slide 6 Chương 5 ghi nguyên văn: tạo ra 2 đối tượng String (hằng chuỗi \"Welcome\" trong String Constant Pool + đối tượng mới trong Heap từ new) và 1 biến tham chiếu s.",
    ref: "Chương 5 · Toán tử new String (Slide 6)"
  },
  {
    id: "c5_03", ch: 5, kind: "code", diff: "medium",
    prompt: "Đoạn code so sánh String Constant Pool và Heap sau in ra kết quả nào?",
    code: `String s1 = "Java";
String s2 = "Java";
String s3 = new String("Java");
String s4 = "Ja" + "va";
System.out.println((s1 == s2) + " " + (s1 == s3) + " " + (s1 == s4));`,
    options: ["true false false", "true false true", "true true true", "false false true"],
    answer: 1,
    explain: "Cực hay! s1 và s2 chung Pool (true); s3 nằm ngoài Pool nhờ 'new' (false); riêng \"Ja\" + \"va\" là ghép 2 hằng số lúc biên dịch nên compiler tối ưu thành literal \"Java\" trong Pool -> s1 == s4 là true!",
    ref: "Chương 5 · String Constant Pool (Slide 5–7)"
  },
  {
    id: "c5_04", ch: 5, kind: "code", diff: "hard",
    prompt: "Bẫy ghép chuỗi có BIẾN lúc chạy (runtime concatenation): Đoạn code sau in ra gì?",
    code: `String s1 = "Java";
String p = "Ja";
String s2 = p + "va";
System.out.println((s1 == s2) + " " + s1.equals(s2));`,
    options: ["true true", "false true", "false false", "true false"],
    answer: 1,
    explain: "Vì 'p' là biến thường (không phải final constant), phép 'p + \"va\"' tạo đối tượng String MỚI trên Heap lúc runtime -> s1 == s2 là false, còn s1.equals(s2) là true!",
    ref: "Chương 5 · == vs equals (Slide 7)"
  },
  {
    id: "c5_05", ch: 5, kind: "code", diff: "hard",
    prompt: "Ví dụ chuẩn Slide 8 Chương 5: Đoạn nối chuỗi sau in ra gì?",
    code: `String s = 50 + 30 + "Sachin" + 40 + 40;
System.out.println(s);`,
    options: ["5030Sachin4040", "80Sachin80", "80Sachin4040", "5030Sachin80"],
    answer: 2,
    explain: "Slide 8: Tính trái sang phải: 50+30 = 80; sau khi nối \"Sachin\" thành chuỗi thì mọi dấu '+' phía sau đều là nối chuỗi -> \"80Sachin4040\".",
    ref: "Chương 5 · Toán tử + nối chuỗi (Slide 8)"
  },
  {
    id: "c5_06", ch: 5, kind: "code", diff: "medium",
    prompt: "Bẫy bất biến (immutable): Đoạn code sau in ra gì?",
    code: `String s = "  hello  ";
s.trim();
s.toUpperCase();
System.out.println("[" + s + "]");`,
    options: ["[HELLO]", "[  HELLO  ]", "[  hello  ]", "[hello]"],
    answer: 2,
    explain: "String là bất biến! Cả s.trim() và s.toUpperCase() đều trả về chuỗi mới nhưng KHÔNG được gán lại cho s -> s giữ nguyên \"  hello  \"!",
    ref: "Chương 5 · Tính bất biến của String (Slide 4, 10–11)"
  },
  {
    id: "c5_07", ch: 5, kind: "code", diff: "medium",
    prompt: "Giá trị trả về của \"apple\".compareTo(\"banana\") và \"Java\".equalsIgnoreCase(\"jAvA\") lần lượt là:",
    options: ["Số dương và true", "Số âm và true", "0 và false", "Số âm và false"],
    answer: 1,
    explain: "'a' đứng trước 'b' trong bảng mã Unicode nên compareTo trả số âm ('a' - 'b' = -1); equalsIgnoreCase bỏ qua hoa/thường -> true.",
    ref: "Chương 5 · compareTo & equalsIgnoreCase (Slide 7)"
  },
  {
    id: "c5_08", ch: 5, kind: "code", diff: "easy",
    prompt: "Kết quả của \"abcdef\".substring(2, 5) và \"abcdef\".substring(4) lần lượt là:",
    options: ["\"cde\" và \"ef\"", "\"cdef\" và \"ef\"", "\"bcd\" và \"def\"", "\"cde\" và \"def\""],
    answer: 0,
    explain: "Slide 9: substring(2, 5) lấy từ index 2 đến 5-1=4 -> \"cde\"; substring(4) lấy từ index 4 đến hết -> \"ef\".",
    ref: "Chương 5 · Phương thức substring (Slide 9)"
  },
  {
    id: "c5_09", ch: 5, kind: "code", diff: "hard",
    prompt: "Bẫy indexOf với fromIndex và ký tự không tồn tại: Đoạn code sau in ra gì?",
    code: `String s = "banana";
System.out.println(s.indexOf('a', 2) + " " + s.indexOf('z'));`,
    options: ["1 -1", "3 -1", "3 0", "5 -1"],
    answer: 1,
    explain: "b(0) a(1) n(2) a(3) n(4) a(5). Tìm 'a' bắt đầu TỪ chỉ số 2 trở đi gặp ở vị trí 3; không thấy 'z' trả về -1 -> \"3 -1\".",
    ref: "Chương 5 · Phương thức indexOf (Slide 11)"
  },
  {
    id: "c5_10", ch: 5, kind: "code", diff: "medium",
    prompt: "Phân biệt isEmpty() và trim().isEmpty(): Đoạn code sau in ra gì?",
    code: `String s = "   ";
System.out.println(s.isEmpty() + " " + s.trim().isEmpty());`,
    options: ["true true", "false true", "false false", "true false"],
    answer: 1,
    explain: "s có độ dài 3 (3 dấu cách) nên s.isEmpty() là false; sau khi s.trim() cắt hết khoảng trắng đầu/cuối thành \"\" (độ dài 0) -> true!",
    ref: "Chương 5 · isEmpty & trim (Slide 10)"
  },
  {
    id: "c5_11", ch: 5, kind: "code", diff: "hard",
    prompt: "Bẫy kinh điển StringBuilder.equals() (Slide 12): Đoạn code sau in ra gì?",
    code: `StringBuilder sb1 = new StringBuilder("OOP");
StringBuilder sb2 = new StringBuilder("OOP");
System.out.println(sb1.equals(sb2) + " " + sb1.toString().equals(sb2.toString()));`,
    options: ["true true", "false true", "false false", "true false"],
    answer: 1,
    explain: "Slide 12 nhấn mạnh: StringBuilder KHÔNG có phương thức equals() ghi đè nên sb1.equals(sb2) so sánh địa chỉ (-> false). Chuyển sang String bằng toString().equals(...) mới so sánh nội dung (-> true)!",
    ref: "Chương 5 · StringBuilder vs String (Slide 12)"
  },
  {
    id: "c5_12", ch: 5, kind: "theory", diff: "medium",
    prompt: "Theo Slide 13 Chương 5, hàm dựng mặc định `new StringBuilder()` tạo một đối tượng trống có sức chứa (capacity) mặc định bằng bao nhiêu?",
    options: ["0", "8", "16", "32"],
    answer: 2,
    explain: "Slide 13 Chương 5 ghi rõ: StringBuilder() tạo đối tượng mới trống với khả năng chứa mặc định là 16 ký tự.",
    ref: "Chương 5 · Constructor StringBuilder (Slide 13)"
  },
  {
    id: "c5_13", ch: 5, kind: "code", diff: "hard",
    prompt: "Truy vết chuỗi lệnh thay đổi tại chỗ (mutable) trên StringBuilder: Kết quả in ra là gì?",
    code: `StringBuilder sb = new StringBuilder("Hello");
sb.append("Java").insert(5, "-").delete(0, 2).reverse();
System.out.println(sb);`,
    options: ["avaJ-oll", "avaJ-olleH", "llo-Java", "avaJ-ol"],
    answer: 0,
    explain: "\"Hello\" -> append(\"Java\"): \"HelloJava\" -> insert(5, \"-\"): \"Hello-Java\" -> delete(0, 2) xóa index 0,1 ('H','e'): \"llo-Java\" -> reverse(): \"avaJ-oll\"!",
    ref: "Chương 5 · Các phương thức StringBuilder (Slide 14)"
  },
  {
    id: "c5_14", ch: 5, kind: "theory", diff: "easy",
    prompt: "Điểm khác biệt chính giữa StringBuilder và StringBuffer (Slide 12) là gì?",
    options: [
      "StringBuilder bất biến còn StringBuffer thay đổi được",
      "StringBuilder không có tính đồng bộ (non-synchronized) nên nhanh hơn StringBuffer",
      "StringBuilder dùng String Constant Pool",
      "StringBuffer không implements CharSequence"
    ],
    answer: 1,
    explain: "Slide 12: StringBuilder tương tự StringBuffer nhưng không đồng bộ (non-synchronized) -> tốc độ thực thi nhanh hơn trong môi trường đơn luồng.",
    ref: "Chương 5 · Đặc điểm StringBuilder (Slide 12)"
  },
  {
    id: "c5_15", ch: 5, kind: "theory", diff: "medium",
    prompt: "Theo Slide 15 Chương 5, gói thư viện `java.util.regex` gồm những thành phần nào?",
    options: [
      "1 interface (MatchResult) và 3 class (Matcher, Pattern, PatternSyntaxException)",
      "Chỉ có 1 class duy nhất là Regex",
      "2 class là String và StringBuilder",
      "3 interface và 1 class"
    ],
    answer: 0,
    explain: "Slide 15 Chương 5 liệt kê chính xác: gói java.util.regex gồm 01 interface (MatchResult/MatcherResult) và 03 class (Matcher, Pattern, PatternSyntaxException).",
    ref: "Chương 5 · Gói java.util.regex (Slide 15)"
  },
  {
    id: "c5_16", ch: 5, kind: "code", diff: "hard",
    prompt: "Bẫy String.split() dùng Regex với ký tự dấu chấm '.': Đoạn code sau in ra độ dài mảng bằng bao nhiêu?",
    code: `String ip = "192.168.1.1";
String[] parts = ip.split(".");
System.out.println(parts.length);`,
    options: ["4", "0", "1", "11"],
    answer: 1,
    explain: "Cực đánh đố! split() nhận vào một REGEX, mà trong Regex dấu '.' khớp MỌI KÝ TỰ! Do đó mọi ký tự đều bị coi là dấu phân cách và các chuỗi rỗng ở cuối bị loại bỏ -> parts.length == 0! Muốn tách dấu chấm phải viết ip.split(\"\\\\.\")!",
    ref: "Chương 5 · split() & Regex metacharacter '.'"
  },
  {
    id: "c5_17", ch: 5, kind: "code", diff: "hard",
    prompt: "Biểu thức chính quy nào khớp ĐÚNG định dạng số điện thoại '0xxx-xxx-xxx' (Slide 16)?",
    options: [
      "\"0\\\\d{3}-\\\\d{3}-\\\\d{3}\"",
      "\"0\\\\w{3}-\\\\w{3}-\\\\w{3}\"",
      "\"0[a-z]{3}-[0-9]{3}-[0-9]{3}\"",
      "\"0\\\\d+-\\\\d+\""
    ],
    answer: 0,
    explain: "Bắt đầu bằng số '0', theo sau đúng 3 chữ số (\\d{3}), dấu '-', 3 chữ số, dấu '-', 3 chữ số. Trong chuỗi Java phải viết đôi thành \\\\d.",
    ref: "Chương 5 · Regex kiểm tra SĐT (Slide 16)"
  },
  {
    id: "c5_18", ch: 5, kind: "code", diff: "medium",
    prompt: "Phân biệt 'String.valueOf(int)' và 'replace': Đoạn code sau in ra chuỗi nào?",
    code: `String s = String.valueOf(1020).replace('0', '9');
System.out.println(s);`,
    options: ["1920", "1929", "1020", "Lỗi biên dịch"],
    answer: 1,
    explain: "String.valueOf(1020) chuyển thành \"1020\"; replace('0', '9') thay TẤT CẢ ký tự '0' bằng '9' -> \"1929\".",
    ref: "Chương 5 · valueOf & replace (Slide 10)"
  },
  {
    id: "c5_19", ch: 5, kind: "code", diff: "hard",
    prompt: "Hậu quả khi gọi charAt() vượt chỉ số chuỗi: Đoạn code sau ném ngoại lệ nào?",
    code: `String s = "VKU";
System.out.println(s.charAt(3));`,
    options: ["In ra ký tự rỗng", "ArrayIndexOutOfBoundsException", "StringIndexOutOfBoundsException", "NullPointerException"],
    answer: 2,
    explain: "Chuỗi \"VKU\" có chỉ số hợp lệ 0, 1, 2. Gọi s.charAt(3) ném StringIndexOutOfBoundsException (cùng họ IndexOutOfBoundsException nhưng là lớp riêng cho String).",
    ref: "Chương 5 · charAt (Slide 10)"
  },
  {
    id: "c5_20", ch: 5, kind: "code", diff: "hard",
    prompt: "Biểu thức Regex `\"^[A-Za-z]+\\\\d{2}$\"` khớp với chuỗi nào sau đây?",
    options: ["\"Java2026\"", "\"12Java\"", "\"OOP26\"", "\"OOP_26\""],
    answer: 2,
    explain: "^ bắt đầu bằng 1 hoặc nhiều chữ cái ([A-Za-z]+), kết thúc ($) bằng đúng 2 chữ số (\\d{2}). Chỉ có \"OOP26\" thỏa mãn (\"OOP_26\" dính dấu '_'; \"Java2026\" có 4 số).",
    ref: "Chương 5 · Ký hiệu Regex"
  },

  // ==================== CHƯƠNG 6: LỚP & ĐỐI TƯỢNG (20 CÂU) ====================
  {
    id: "c6_01", ch: 6, kind: "theory", diff: "easy",
    prompt: "Theo Slide 4 Chương 6, ba tính chất cốt lõi của một Đối tượng (Object) là gì?",
    options: [
      "Trạng thái (State), Hành vi (Behaviour), Định danh (Identity)",
      "Kế thừa, Đa hình, Trừu tượng",
      "Public, Private, Protected",
      "Field, Static, Final"
    ],
    answer: 0,
    explain: "Slide 4 Chương 6: Mọi đối tượng (vật lý như bút chì, hay logic như BANK) đều có 3 đặc trưng: State, Behaviour và Identity.",
    ref: "Chương 6 · Khái niệm Đối tượng (Slide 4)"
  },
  {
    id: "c6_02", ch: 6, kind: "theory", diff: "easy",
    prompt: "Theo Slide 5 Chương 6, một lớp (Class) có thể chứa 5 thành phần nào sau đây?",
    options: [
      "Thuộc tính, Phương thức, Hàm dựng, Khối lệnh (block), Lớp lồng nhau/Interface",
      "Chỉ gồm Thuộc tính và Phương thức",
      "Chỉ gồm hàm main() và biến static",
      "Biến local, vòng lặp và mảng"
    ],
    answer: 0,
    explain: "Slide 5 Chương 6 liệt kê đầy đủ 5 thành phần của lớp: fields, methods, constructor, blocks, và nested classes/interfaces.",
    ref: "Chương 6 · Thành phần của lớp (Slide 5)"
  },
  {
    id: "c6_03", ch: 6, kind: "theory", diff: "easy",
    prompt: "Theo Slide 6 Chương 6, có 3 cách nào để khởi tạo/lưu trữ dữ liệu cho đối tượng?",
    options: [
      "Qua biến tham chiếu (field), qua phương thức (method), qua hàm dựng (constructor)",
      "Qua vòng lặp, qua switch, qua Scanner",
      "Qua package, qua import, qua interface",
      "Chỉ có duy nhất 1 cách là dùng constructor"
    ],
    answer: 0,
    explain: "Slide 6 Chương 6: Khởi tạo giá trị cho đối tượng được thực hiện qua 3 cách: biến tham chiếu, phương thức và hàm dựng.",
    ref: "Chương 6 · Khởi tạo đối tượng (Slide 6)"
  },
  {
    id: "c6_04", ch: 6, kind: "theory", diff: "easy",
    prompt: "Bốn từ khóa nào sau đây KHÔNG ĐƯỢC PHÉP khai báo cùng Hàm dựng (Constructor) theo Slide 7?",
    options: [
      "public, private, protected, default",
      "abstract, static, final, synchronized",
      "int, double, boolean, String",
      "new, this, super, return"
    ],
    answer: 1,
    explain: "Slide 7 Chương 6 nêu rõ: Constructor không có kiểu trả về và không được khai báo với abstract, static, final, synchronized.",
    ref: "Chương 6 · Quy tắc Constructor (Slide 7)"
  },
  {
    id: "c6_05", ch: 6, kind: "code", diff: "medium",
    prompt: "Nhìn kỹ lớp Book dưới đây. Khi chạy `new Book()` trong main(), kết quả in ra là gì?",
    code: `class Book {
    public void Book() {
        System.out.println("Created!");
    }
}
// Trong main: Book b = new Book();`,
    options: ["Created!", "Không in ra gì cả", "Lỗi biên dịch vì constructor không được có void", "Ném NullPointerException"],
    answer: 1,
    explain: "Cực bẫy! 'public void Book()' có kiểu trả về 'void' nên Java coi đó là MỘT PHƯƠNG THỨC BÌNH THƯỜNG (không phải constructor). Trình biên dịch tự sinh constructor mặc định rỗng -> new Book() không in gì cả!",
    ref: "Chương 6 · Constructor không có kiểu trả về (Slide 7)"
  },
  {
    id: "c6_06", ch: 6, kind: "code", diff: "hard",
    prompt: "Bẫy mất Constructor mặc định (Slide 8): Đoạn code sau biên dịch ra sao?",
    code: `class Car {
    String model;
    Car(String m) { model = m; }
}
public class Main {
    public static void main(String[] args) {
        Car c = new Car();
    }
}`,
    options: ["c.model mang giá trị null", "Lỗi biên dịch vì lớp Car không còn constructor mặc định Car()", "c.model mang giá trị \"\"", "Ném RuntimeException"],
    answer: 1,
    explain: "Slide 8 nhấn mạnh: Khi đã định nghĩa constructor có tham số Car(String m), trình biên dịch KHÔNG tự tạo Car() nữa -> new Car() lỗi biên dịch!",
    ref: "Chương 6 · Constructor mặc định (Slide 8)"
  },
  {
    id: "c6_07", ch: 6, kind: "code", diff: "hard",
    prompt: "Bẫy quên từ khóa 'this' khi tham số trùng tên thuộc tính: Đoạn code sau in ra gì?",
    code: `class Student {
    String name = "Default";
    Student(String name) {
        name = name;
    }
}
// Trong main: System.out.println(new Student("Triet").name);`,
    options: ["Triet", "Default", "null", "Lỗi biên dịch"],
    answer: 1,
    explain: "Trong constructor, 'name = name;' chỉ gán tham số local cho chính nó (biến che khuất - shadowing), không hề đụng vào thuộc tính this.name -> s.name vẫn là \"Default\"!",
    ref: "Chương 6 · Từ khóa this & Shadowing"
  },
  {
    id: "c6_08", ch: 6, kind: "code", diff: "hard",
    prompt: "Quy tắc gọi constructor khác cùng lớp bằng this(...): Đoạn code sau có hợp lệ không?",
    code: `class Point {
    int x, y;
    Point() {
        System.out.println("Init");
        this(0, 0);
    }
    Point(int x, int y) { this.x = x; this.y = y; }
}`,
    options: [
      "Hợp lệ, in ra Init rồi gán x=0, y=0",
      "Lỗi biên dịch vì câu lệnh this(...) bắt buộc phải là dòng lệnh ĐẦU TIÊN trong constructor",
      "Lỗi biên dịch vì không được nạp chồng constructor",
      "Chỉ lỗi lúc chạy"
    ],
    answer: 1,
    explain: "Lời gọi this(...) để xâu chuỗi constructor (constructor chaining) BẮT BUỘC phải là câu lệnh đầu tiên trong thân constructor!",
    ref: "Chương 6 · Nạp chồng Constructor & this()"
  },
  {
    id: "c6_09", ch: 6, kind: "code", diff: "medium",
    prompt: "Phân biệt biến static và biến instance: Đoạn code sau in ra gì?",
    code: `class Item {
    static int s = 0;
    int i = 0;
    Item() { s++; i++; }
}
// Trong main:
// Item a = new Item();
// Item b = new Item();
// System.out.println(b.s + " " + b.i);`,
    options: ["2 2", "1 1", "2 1", "1 2"],
    answer: 2,
    explain: "Biến static 's' dùng chung nên sau 2 lần new có giá trị 2. Biến instance 'i' tạo mới riêng cho từng đối tượng nên b.i = 1 -> in ra \"2 1\".",
    ref: "Chương 6 · Biến tĩnh static (Slide 9)"
  },
  {
    id: "c6_10", ch: 6, kind: "code", diff: "hard",
    prompt: "Bẫy biến static truy xuất qua biến tham chiếu đang mang giá trị NULL: Điều gì xảy ra?",
    code: `class App {
    static int version = 2;
}
// Trong main:
// App a = null;
// System.out.println(a.version);`,
    options: ["Ném NullPointerException", "In ra 2 (KHÔNG ném lỗi!)", "Lỗi biên dịch", "In ra 0"],
    answer: 1,
    explain: "Cực đánh đố! Biến static thuộc về LỚP (App), không thuộc đối tượng. Trình biên dịch tự chuyển 'a.version' thành 'App.version' lúc biên dịch nên KHÔNG hề kiểm tra null -> in ra 2 bình thường!",
    ref: "Chương 6 · Cơ chế biến static"
  },
  {
    id: "c6_11", ch: 6, kind: "code", diff: "hard",
    prompt: "Thứ tự thực thi giữa khối static block, instance block và constructor: Đoạn code sau in ra chuỗi nào?",
    code: `class Demo {
    static { System.out.print("S"); }
    { System.out.print("I"); }
    Demo() { System.out.print("C"); }
}
// Trong main: new Demo(); new Demo();`,
    options: ["SIC SIC", "SICIC", "SSICIC", "ISCSIC"],
    answer: 1,
    explain: "Khối static chỉ chạy ĐÚNG 1 LẦN khi nạp lớp ('S'). Mỗi lần 'new Demo()' chạy instance block ('I') trước rồi mới chạy constructor ('C'). 2 lần new -> \"SICIC\"!",
    ref: "Chương 6 · Khối lệnh (block) & static (Slide 5, 9)"
  },
  {
    id: "c6_12", ch: 6, kind: "code", diff: "medium",
    prompt: "Bẫy hai biến tham chiếu cùng trỏ tới một đối tượng: Đoạn code sau in ra gì?",
    code: `class Box { int v; }
// Trong main:
// Box b1 = new Box(); b1.v = 10;
// Box b2 = b1;
// b2.v = 25;
// System.out.println(b1.v + " " + (b1 == b2));`,
    options: ["10 false", "25 true", "10 true", "25 false"],
    answer: 1,
    explain: "b2 = b1 gán cùng địa chỉ tham chiếu -> b1 và b2 trỏ cùng 1 đối tượng Box trên Heap -> sửa b2.v làm đổi b1.v thành 25, và b1 == b2 là true.",
    ref: "Chương 6 · Biến tham chiếu đối tượng"
  },
  {
    id: "c6_13", ch: 6, kind: "code", diff: "hard",
    prompt: "Điều gì xảy ra nếu khai báo một Constructor là `private` (ví dụ: `private Singleton() {}`)?",
    options: [
      "Lỗi biên dịch vì constructor bắt buộc phải là public",
      "Hợp lệ — ngăn không cho các lớp bên ngoài gọi trực tiếp new Singleton(), chỉ tạo được từ bên trong chính lớp đó",
      "Java tự động chuyển private thành public",
      "Không thể tạo đối tượng ở bất kỳ đâu, kể cả trong chính lớp đó"
    ],
    answer: 1,
    explain: "Constructor hoàn toàn có thể mang phạm vi private (đây là nền tảng của mẫu thiết kế Singleton và các lớp tiện ích chỉ chứa hàm static như java.lang.Math!).",
    ref: "Chương 6 · Phạm vi truy cập của Constructor"
  },
  {
    id: "c6_14", ch: 6, kind: "code", diff: "hard",
    prompt: "Một biến `final` thuộc tính (blank final field) được khai báo không gán ngay: `final int ID;`. Nó CÓ THỂ được gán giá trị ở đâu?",
    options: [
      "Ở bất kỳ phương thức setter nào",
      "Bên trong constructor (hoặc instance initializer block) trước khi hoàn tất tạo đối tượng",
      "Không được phép khai báo blank final — luôn lỗi biên dịch",
      "Gán lại bao nhiêu lần tùy thích trong constructor"
    ],
    answer: 1,
    explain: "Biến instance final chưa khởi tạo ngay (blank final) bắt buộc phải được gán ĐÚNG 1 LẦN trong mọi constructor (hoặc instance block) của lớp đó.",
    ref: "Chương 6 · Từ khóa final"
  },
  {
    id: "c6_15", ch: 6, kind: "code", diff: "medium",
    prompt: "Đoạn code nạp chồng constructor kết hợp `this(...)` sau in ra kết quả nào?",
    code: `class Rect {
    int w, h;
    Rect() { this(5); }
    Rect(int s) { this(s, s); }
    Rect(int w, int h) { this.w = w; this.h = h; }
}
// Trong main: Rect r = new Rect(); System.out.println(r.w * r.h);`,
    options: ["0", "5", "25", "Lỗi biên dịch"],
    answer: 2,
    explain: "new Rect() gọi this(5) -> gọi tiếp this(5, 5) -> gán w=5, h=5 -> r.w * r.h = 25.",
    ref: "Chương 6 · Constructor Overloading (Slide 8)"
  },
  {
    id: "c6_16", ch: 6, kind: "code", diff: "hard",
    prompt: "Bẫy đệ quy constructor: Đoạn code sau bị lỗi gì?",
    code: `class Loop {
    Loop() { this(1); }
    Loop(int x) { this(); }
}`,
    options: [
      "Chạy bình thường",
      "Lỗi biên dịch: recursive constructor invocation",
      "Ném StackOverflowError lúc chạy",
      "Tạo đối tượng mặc định"
    ],
    answer: 1,
    explain: "Trình biên dịch Java phát hiện chu trình gọi đệ quy giữa các constructor (Loop() -> Loop(int) -> Loop()) và báo LỖI BIÊN DỊCH ngay lập tức!",
    ref: "Chương 6 · Constructor chaining"
  },
  {
    id: "c6_17", ch: 6, kind: "code", diff: "medium",
    prompt: "Đoạn code khởi tạo trường trực tiếp và trong constructor sau in ra giá trị nào?",
    code: `class A {
    int x = 10;
    A() { x = 20; }
    A(int v) { x += v; }
}
// Trong main: System.out.println(new A().x + " " + new A(5).x);`,
    options: ["20 5", "20 15", "10 15", "20 25"],
    answer: 1,
    explain: "Khởi tạo trường 'int x = 10' luôn chạy TRƯỚC thân constructor. new A() gán đè x=20; new A(5) lấy x=10 cộng 5 thành 15 -> \"20 15\".",
    ref: "Chương 6 · Thứ tự khởi tạo đối tượng"
  },
  {
    id: "c6_18", ch: 6, kind: "theory", diff: "medium",
    prompt: "Khi một đối tượng trên Heap không còn bất kỳ biến tham chiếu nào trỏ tới nữa (ví dụ `s = null;`), chuyện gì xảy ra trong Java?",
    options: [
      "Chương trình lập tức bị lỗi NullPointerException",
      "Đối tượng đó trở thành ứng viên để Bộ thu gom rác (Garbage Collector) tự động thu hồi bộ nhớ",
      "Lập trình viên bắt buộc phải gọi lệnh delete(s) giống C++",
      "Đối tượng đó chuyển thành biến static"
    ],
    answer: 1,
    explain: "Java tự quản lý bộ nhớ bằng Garbage Collector (GC) trên Heap: đối tượng không còn tham chiếu sẽ được GC thu hồi tự động.",
    ref: "Chương 6 · Vùng nhớ đối tượng & GC"
  },
  {
    id: "c6_19", ch: 6, kind: "code", diff: "hard",
    prompt: "Bẫy câu lệnh `return;` bên trong Constructor: Đoạn code sau có biên dịch được không?",
    code: `class User {
    String name;
    User(String name) {
        if (name == null) return;
        this.name = name;
    }
}`,
    options: [
      "Lỗi biên dịch vì constructor tuyệt đối không được chứa từ khóa return",
      "Hợp lệ — được phép dùng 'return;' (không kèm giá trị) để thoát sớm khỏi constructor",
      "Lỗi biên dịch nếu không trả về 'this'",
      "Chỉ hợp lệ trong static block"
    ],
    answer: 1,
    explain: "Đánh đố cực tinh tế! Constructor không có kiểu trả về nên CẤM 'return value;', nhưng ĐƯỢC PHÉP dùng 'return;' trống để kết thúc sớm luồng khởi tạo!",
    ref: "Chương 6 · Cú pháp Constructor"
  },
  {
    id: "c6_20", ch: 6, kind: "theory", diff: "easy",
    prompt: "Theo Slide 10 Chương 6, thuật toán sắp xếp QuickSort (Part Sort) hoạt động theo cơ chế nào?",
    options: [
      "Phân chia mảng thành các mảng con bằng cách so sánh với phần tử chốt (pivot) và sử dụng đệ quy cho đến khi độ dài mảng con bằng 1",
      "Luôn đổi chỗ hai phần tử liền kề nhau",
      "Chỉ chạy được trên ArrayList",
      "Không cần so sánh phần tử"
    ],
    answer: 0,
    explain: "Slide 10 Chương 6 nêu rõ cơ chế QuickSort (Part Sort): chọn phần tử chốt để phân chia mảng và đệ quy đến khi mảng con có độ dài bằng 1.",
    ref: "Chương 6 · Bài thực hành QuickSort (Slide 10)"
  }
];
