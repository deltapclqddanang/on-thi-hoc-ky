/* Gói 110 câu OOP Mức 10 Điểm (Note buổi giảng + Ch 10 + Bẫy sâu OOP, Exception, Logic) */
window.OOP_Q_HARD_10PT = [
  {
    "id": "t10_01",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Quan sát đoạn khai báo trong hàm main() (theo Note thầy giảng về Stack và Heap): Sau 2 dòng code, biến `p1`, đối tượng `Point3D` và thuộc tính `x` bên trong nó lần lượt nằm ở vùng nhớ nào?",
    "code": "public static void main(String[] args) {\n    Point3D p1 = new Point3D(2, 3, 4);\n}",
    "options": [
      "Tất cả p1, đối tượng Point3D và x đều nằm trên Stack",
      "p1 và x nằm trên Stack; chỉ chữ new nằm trên Heap",
      "p1 nằm trên Stack; đối tượng Point3D và thuộc tính x nằm trên Heap",
      "p1 nằm trên Heap; đối tượng Point3D nằm trên Method Area"
    ],
    "answer": 2,
    "explain": "Biến tham chiếu cục bộ p1 nằm trên Stack (chứa địa chỉ trỏ tới vùng nhớ); đối tượng được tạo bởi new Point3D(...) cùng toàn bộ các thuộc tính instance (x, y, z) bên trong nó nằm trên Heap.",
    "ref": "Chuyên đề 12 · Stack vs. Heap (Note buổi giảng)"
  },
  {
    "id": "t10_02",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Xét đoạn code tạo hai đối tượng `Point3D` sau. Sau khi chạy xong dòng (4), có bao nhiêu đối tượng `Point3D` trên Heap đủ điều kiện bị Garbage Collector thu hồi?",
    "code": "Point3D p1, p2;               // (1)\np1 = new Point3D(2, 3, 4);    // (2)\np2 = new Point3D(3, 7, 8);    // (3)\np1 = p2;                      // (4)",
    "options": [
      "0 đối tượng",
      "Lỗi biên dịch vì p1, p2 chưa khởi tạo ở dòng (1)",
      "2 đối tượng",
      "1 đối tượng (đối tượng (2, 3, 4) không còn biến nào trỏ tới)"
    ],
    "answer": 3,
    "explain": "Ở dòng (4), p1 chép địa chỉ của p2 nên cả p1 và p2 trên Stack đều trỏ vào đối tượng (3, 7, 8). Đối tượng đầu tiên (2, 3, 4) trên Heap không còn bất kỳ tham chiếu nào trỏ tới nên trở thành rác chờ GC thu hồi.",
    "ref": "Chuyên đề 12 · Stack/Heap & Garbage Collection"
  },
  {
    "id": "t10_03",
    "ch": 12,
    "kind": "theory",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Khi chương trình chạy quá nhiều lời gọi đệ quy không có điểm dừng làm đầy bộ nhớ Stack, và khi tạo quá nhiều đối tượng làm đầy bộ nhớ Heap, JVM lần lượt ném ra 2 lỗi nào?",
    "options": [
      "StackOverflowError (tràn Stack) và OutOfMemoryError (tràn Heap)",
      "OutOfMemoryError (tràn Stack) và StackOverflowError (tràn Heap)",
      "NullPointerException và ArrayIndexOutOfBoundsException",
      "MemoryLeakException và HeapFullException"
    ],
    "answer": 0,
    "explain": "Đầy ngăn xếp lời gọi hàm (Stack frames) gây StackOverflowError; cấp phát new liên tục không giải phóng làm cạn kiệt Heap gây OutOfMemoryError (cả hai đều thuộc nhánh Error).",
    "ref": "Chuyên đề 12 · JVM Memory Errors"
  },
  {
    "id": "t10_04",
    "ch": 12,
    "kind": "theory",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Trong bộ nhớ JVM, biến `static` (thuộc về lớp, ví dụ `static int count = 0;`) được lưu trữ tại vùng nhớ nào?",
    "options": [
      "Stack của hàm main()",
      "Method Area / Metaspace (khu vực siêu dữ liệu lớp dùng chung, không nằm trên từng object)",
      "Bên trong từng đối tượng trên Heap",
      "Thanh ghi CPU"
    ],
    "answer": 1,
    "explain": "Biến static thuộc về bản thân Class (nạp 1 lần khi JVM load lớp) nên được lưu ở Method Area/Metaspace (cùng hằng số lớp), dùng chung cho mọi luồng và mọi đối tượng.",
    "ref": "Chuyên đề 12 · Stack, Heap & Method Area"
  },
  {
    "id": "t10_05",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Đoạn code truy vết tham chiếu giữa Stack và Heap dưới đây in ra kết quả nào?",
    "code": "class Box { int w; Box(int w) { this.w = w; } }\nBox a = new Box(10);\nBox b = a;\nb.w = 50;\nSystem.out.println(a.w + \"-\" + b.w);",
    "options": [
      "10-50",
      "10-10",
      "50-50",
      "Lỗi biên dịch"
    ],
    "answer": 2,
    "explain": "a và b là hai biến tham chiếu khác nhau trên Stack nhưng chứa CÙNG một địa chỉ trỏ tới 1 đối tượng Box duy nhất trên Heap. Sửa b.w = 50 chính là sửa vùng Heap chung đó ⇒ in ra 50-50.",
    "ref": "Chuyên đề 12 · Reference Aliasing trên Heap"
  },
  {
    "id": "t10_06",
    "ch": 12,
    "kind": "theory",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Điểm khác biệt cốt lõi nhất giữa `Vector` và `ArrayList` trong Java về xử lý đa luồng (Note thầy giảng) là gì?",
    "options": [
      "Vector không chứa được đối tượng tự tạo",
      "Các phương thức chính của Vector có đồng bộ hóa (synchronized / thread-safe), còn ArrayList thì không",
      "ArrayList an toàn đa luồng hơn Vector",
      "Vector có kích thước cố định không thể thêm bớt"
    ],
    "answer": 1,
    "explain": "Vector đồng bộ hóa (synchronized) các phương thức chính như add(), get(), remove() nên an toàn khi nhiều luồng truy cập đồng thời (nhưng chậm hơn ArrayList khi chạy 1 luồng).",
    "ref": "Chuyên đề 12 · Vector vs. ArrayList (Note buổi giảng)"
  },
  {
    "id": "t10_07",
    "ch": 12,
    "kind": "theory",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Khi mảng nội bộ bị đầy và cần mở rộng kích thước, `Vector` và `ArrayList` tăng dung lượng (capacity) thêm bao nhiêu?",
    "options": [
      "Vector tăng 100% (gấp đôi: 2x); ArrayList tăng khoảng 50% (1.5x)",
      "Vector tăng 50%; ArrayList tăng 100%",
      "Cả hai đều tăng đúng 10 phần tử mỗi lần",
      "Vector tăng 200%; ArrayList tăng 10%"
    ],
    "answer": 0,
    "explain": "Vector mặc định nhân đôi dung lượng (+100%, ví dụ 10 → 20 → 40) nếu không truyền capacityIncrement; ArrayList mở rộng theo công thức old + (old >> 1) tức tăng 50% (10 → 15 → 22).",
    "ref": "Chuyên đề 12 · Vector vs. ArrayList Capacity"
  },
  {
    "id": "t10_08",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Cho đoạn code dùng `Vector` với constructor mặc định. Kết quả in ra màn hình là gì?",
    "code": "Vector<Integer> v = new Vector<>();\nfor (int i = 1; i <= 11; i++) v.add(i);\nSystem.out.println(v.size() + \"-\" + v.capacity());",
    "options": [
      "11-11",
      "11-20",
      "11-15",
      "10-20"
    ],
    "answer": 1,
    "explain": "new Vector<>() có capacity ban đầu là 10. Khi thêm phần tử thứ 11 vượt quá 10, Vector nhân đôi dung lượng từ 10 lên 20, còn size() là 11 ⇒ in ra 11-20.",
    "ref": "Chuyên đề 12 · Vector size() vs. capacity()"
  },
  {
    "id": "t10_09",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Đoạn code duyệt `Vector` bằng `Enumeration` (bài giảng nhấn mạnh cực quan trọng): Kết quả in ra là gì?",
    "code": "Vector<String> v = new Vector<>();\nv.add(\"A\"); v.add(\"B\"); v.add(\"C\");\nEnumeration<String> en = v.elements();\nwhile (en.hasMoreElements()) {\n    System.out.print(en.nextElement());\n}",
    "options": [
      "ABC",
      "CBA",
      "Lỗi biên dịch vì Vector không có phương thức elements()",
      "Ném ConcurrentModificationException"
    ],
    "answer": 0,
    "explain": "Vector hỗ trợ phương thức elements() trả về Enumeration<E>. Vòng lặp dùng hasMoreElements() và nextElement() in lần lượt từ đầu đến cuối: ABC.",
    "ref": "Chuyên đề 12 · Vector & Enumeration"
  },
  {
    "id": "t10_10",
    "ch": 12,
    "kind": "theory",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Khác biệt quan trọng giữa `Enumeration` (của `Vector`) và `Iterator` (của `Vector` / `ArrayList`) là gì?",
    "options": [
      "Enumeration có hàm remove() để xóa phần tử đang duyệt; Iterator thì không",
      "Iterator có thêm hàm remove() và có tính chất fail-fast; Enumeration chỉ đọc (read-only), không có hàm remove()",
      "ArrayList hỗ trợ cả Enumeration lẫn Iterator",
      "Hai interface này giống hệt nhau, chỉ khác tên"
    ],
    "answer": 1,
    "explain": "Enumeration là bộ duyệt cũ (chỉ dùng cho Vector/Hashtable) với hasMoreElements() & nextElement(), KHÔNG hỗ trợ xóa phần tử. Iterator dùng hasNext(), next(), CÓ remove() và fail-fast. ArrayList KHÔNG có Enumeration.",
    "ref": "Chuyên đề 12 · Enumeration vs. Iterator"
  },
  {
    "id": "t10_11",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Điều gì xảy ra khi chạy đoạn code cố tình xóa phần tử bên trong vòng lặp `for-each` trên `Vector` (hoặc `ArrayList`)?",
    "code": "Vector<String> v = new Vector<>(Arrays.asList(\"Java\", \"OOP\", \"VKU\"));\nfor (String s : v) {\n    if (s.equals(\"OOP\")) v.remove(s);\n}",
    "options": [
      "Xóa sạch \"OOP\" và kết thúc bình thường",
      "In ra Java VKU rồi dừng",
      "Lỗi biên dịch vì for-each không được gọi remove()",
      "Ném ConcurrentModificationException lúc chạy (do vòng for-each dùng ngầm fail-fast Iterator)"
    ],
    "answer": 3,
    "explain": "Lỗi logic cực hay gặp trong đề 10 điểm! Vòng lặp for-each sử dụng ngầm một Iterator fail-fast: nếu gọi trực tiếp collection.remove(...) trong khi đang duyệt, phần tử tiếp theo kiểm tra sẽ ném ngay ConcurrentModificationException (phải dùng Iterator.remove()).",
    "ref": "Chuyên đề 12 · Lỗi ConcurrentModificationException trong for-each"
  },
  {
    "id": "t10_12",
    "ch": 12,
    "kind": "code",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Cho `Vector<Integer> v = new Vector<>(); v.add(10); v.add(20);`. Lệnh nào sau đây vừa duyệt vừa xóa ĐƯỢC phần tử an toàn mà không ném ngoại lệ?",
    "options": [
      "Dùng Iterator: Iterator<Integer> it = v.iterator(); while (it.hasNext()) { if (it.next() == 10) it.remove(); }",
      "Dùng vòng for-each: for (Integer x : v) v.remove(x);",
      "Dùng Enumeration: Enumeration<Integer> e = v.elements(); e.remove();",
      "Dùng Map.Entry duyệt Vector"
    ],
    "answer": 0,
    "explain": "Muốn xóa phần tử an toàn khi đang duyệt danh sách, cách chuẩn là gọi it.remove() qua Iterator (hoặc duyệt ngược bằng chỉ số, hoặc dùng removeIf từ Java 8).",
    "ref": "Chuyên đề 12 · Xóa phần tử an toàn với Iterator"
  },
  {
    "id": "t10_13",
    "ch": 12,
    "kind": "theory",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Một `Vector` được khởi tạo bằng `new Vector<>(5, 3)` (initialCapacity = 5, capacityIncrement = 3). Khi thêm đến phần tử thứ 6, `capacity()` mới bằng bao nhiêu?",
    "options": [
      "10",
      "15",
      "6",
      "8"
    ],
    "answer": 3,
    "explain": "Khi có tham số thứ hai capacityIncrement = 3, Vector sẽ tăng đúng 3 ô nhớ thay vì nhân đôi: 5 + 3 = 8.",
    "ref": "Chuyên đề 12 · Vector capacityIncrement"
  },
  {
    "id": "t10_14",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy `remove()` trên `Vector<Integer>` (giống `ArrayList<Integer>`): Kết quả in ra là gì?",
    "code": "Vector<Integer> v = new Vector<>();\nv.add(2); v.add(0); v.add(1);\nv.remove(1);\nSystem.out.println(v);",
    "options": [
      "[2, 0]",
      "[2, 1]",
      "[0, 1]",
      "Ném IndexOutOfBoundsException"
    ],
    "answer": 1,
    "explain": "Số 1 có kiểu nguyên thủy int nên Java chọn overload remove(int index) — xóa phần tử ở VỊ TRÍ index 1 (là số 0), chứ KHÔNG phải xóa giá trị 1! Danh sách còn [2, 1].",
    "ref": "Chuyên đề 12 · Vector.remove(int) vs remove(Object)"
  },
  {
    "id": "t10_15",
    "ch": 12,
    "kind": "theory",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Khi duyệt các phần tử của một `Hashtable<String, Integer>` bằng vòng lặp `for-each`, lớp/interface nào chứa `Entry` dùng để tham chiếu từng cặp Key–Value? (Đính chính từ Note buổi giảng!)",
    "options": [
      "Math.Entry (từ lớp java.lang.Math)",
      "Vector.Entry",
      "Map.Entry (từ interface java.util.Map, duyệt qua ht.entrySet())",
      "Collection.Entry"
    ],
    "answer": 2,
    "explain": "ĐÍNH CHÍNH QUAN TRỌNG: Trong Note ghi trên lớp dễ nghe nhầm chữ 'Map' thành 'Math'. Thực tế `Entry` là interface lồng bên trong `java.util.Map` (`Map.Entry<K, V>`) khi duyệt `ht.entrySet()`! Lớp `Math` chỉ chứa hàm toán học.",
    "ref": "Chương 10 & Note Đính Chính · Map.Entry vs Math"
  },
  {
    "id": "t10_16",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Đoạn code thao tác với `Hashtable` dưới đây sẽ chạy như thế nào?",
    "code": "Hashtable<String, String> dict = new Hashtable<>();\ndict.put(\"key1\", \"Java\");\ndict.put(\"key2\", null);\nSystem.out.println(dict.size());",
    "options": [
      "In ra 2",
      "Ném NullPointerException lúc chạy tại dòng put(\"key2\", null)",
      "In ra 1",
      "Lỗi biên dịch"
    ],
    "answer": 1,
    "explain": "Khác với HashMap (cho phép 1 null key và nhiều null value), Hashtable TUYỆT ĐỐI CẤM cả null key lẫn null value — đưa null vào put() ném ngay NullPointerException lúc runtime!",
    "ref": "Chuyên đề 12 · Hashtable cấm null key & null value"
  },
  {
    "id": "t10_17",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Giá trị trả về của phương thức `Hashtable.put(key, value)` khi key đã tồn tại trước đó: Đoạn code sau in ra gì?",
    "code": "Hashtable<String, Integer> ht = new Hashtable<>();\nInteger a = ht.put(\"Java\", 9);\nInteger b = ht.put(\"Java\", 10);\nSystem.out.println(a + \" \" + b + \" \" + ht.get(\"Java\"));",
    "options": [
      "null 9 10",
      "9 10 10",
      "null 10 10",
      "Ném NullPointerException"
    ],
    "answer": 0,
    "explain": "Lần put(\"Java\", 9) đầu tiên key chưa có nên trả về null. Lần put(\"Java\", 10) thứ hai ghi đè giá trị 9 bằng 10 và TRẢ VỀ giá trị CŨ là 9! Cuối cùng ht.get(\"Java\") là 10 ⇒ in ra: null 9 10.",
    "ref": "Chuyên đề 12 · Hashtable.put() return value"
  },
  {
    "id": "t10_18",
    "ch": 12,
    "kind": "code",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Nếu gọi `ht.get(\"Python\")` trên một `Hashtable` KHÔNG chứa key `\"Python\"`, phương thức trả về gì?",
    "options": [
      "Ném KeyNotFoundException",
      "Ném NullPointerException",
      "Trả về chuỗi rỗng \"\"",
      "Trả về null"
    ],
    "answer": 3,
    "explain": "Hashtable cấm LƯU null value, nhưng nếu gọi get(key) mà key không tồn tại trong bảng (và key != null), get() vẫn trả về null bình thường (cần cẩn thận nếu tự động unbox về int!).",
    "ref": "Chuyên đề 12 · Hashtable.get() với key không tồn tại"
  },
  {
    "id": "t10_19",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Kết hợp bẫy `Hashtable.get()` + Auto-Unboxing: Đoạn code sau gặp lỗi gì?",
    "code": "Hashtable<String, Integer> ht = new Hashtable<>();\nht.put(\"OOP\", 10);\nint x = ht.get(\"A2\");\nSystem.out.println(x);",
    "options": [
      "In ra 0",
      "In ra null",
      "Lỗi biên dịch vì khác kiểu Integer và int",
      "Ném NullPointerException khi gán vào biến nguyên thủy int x (do auto-unboxing từ null)"
    ],
    "answer": 3,
    "explain": "ht.get(\"A2\") trả về đối tượng Integer là null (vì chưa có key \"A2\"). Gán Integer null đó sang biến nguyên thủy int x buộc Java gọi ngầm ((Integer) null).intValue() → nổ NullPointerException!",
    "ref": "Chuyên đề 12 · Hashtable.get() + Auto-Unboxing trap"
  },
  {
    "id": "t10_20",
    "ch": 12,
    "kind": "theory",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "So sánh `Hashtable` và `HashMap`: Phát biểu nào sau đây ĐÚNG?",
    "options": [
      "Hashtable có synchronized và không nhận null key/value; HashMap không synchronized và cho phép 1 null key",
      "HashMap có synchronized nên chậm hơn Hashtable",
      "Cả Hashtable và HashMap đều duy trì đúng thứ tự thêm vào (insertion order)",
      "Hashtable kế thừa AbstractMap giống hệt HashMap"
    ],
    "answer": 0,
    "explain": "Hashtable là lớp cũ từ JDK 1.0 (extends Dictionary, synchronized, cấm null); HashMap (JDK 1.2, extends AbstractMap, non-synchronized, cho phép 1 null key và nhiều null value). Cả hai đều không đảm bảo thứ tự chèn.",
    "ref": "Chuyên đề 12 · Hashtable vs. HashMap"
  },
  {
    "id": "t10_21",
    "ch": 12,
    "kind": "code",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Trong `Hashtable`, ngoài `entrySet()` kết hợp `Map.Entry`, có thể dùng `Enumeration` để duyệt danh sách các key hoặc giá trị bằng 2 phương thức nào?",
    "options": [
      "listKeys() và listItems()",
      "getKeys() và getValues()",
      "keys() và elements()",
      "Hashtable không hỗ trợ Enumeration"
    ],
    "answer": 2,
    "explain": "Cả Vector và Hashtable đều là các collection cổ điển hỗ trợ Enumeration: ht.keys() trả về Enumeration của các Key, ht.elements() trả về Enumeration của các Value.",
    "ref": "Chuyên đề 12 · Hashtable.keys() & elements()"
  },
  {
    "id": "t10_22",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Quan sát đoạn code duyệt `Hashtable` dưới đây. Tại sao chương trình KHÔNG BIÊN DỊCH ĐƯỢC?",
    "code": "Hashtable<String, Integer> ht = new Hashtable<>();\nht.put(\"A\", 1);\nfor (Map.Entry<String, Integer> e : ht) {\n    System.out.println(e.getKey() + \"=\" + e.getValue());\n}",
    "options": [
      "Lỗi vì phải viết Math.Entry thay cho Map.Entry",
      "Lỗi vì Hashtable không hỗ trợ for-each trực tiếp lên `ht` — phải viết `ht.entrySet()`",
      "Lỗi vì phải gọi e.key() thay cho e.getKey()",
      "Biên dịch và chạy bình thường, in A=1"
    ],
    "answer": 1,
    "explain": "Lỗi code cực hay ra đề! `Hashtable` (cũng như `HashMap`) KHÔNG implements interface `Iterable`, nên không thể viết `for (... : ht)` trực tiếp — bắt buộc viết `for (Map.Entry<String, Integer> e : ht.entrySet())`.",
    "ref": "Chuyên đề 12 · Lỗi biên dịch for-each thiếu entrySet()"
  },
  {
    "id": "t10_23",
    "ch": 12,
    "kind": "theory",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Interface `Comparable<T>` nằm trong gói nào, và phương thức duy nhất bắt buộc phải cài đặt khi một lớp `implements Comparable<T>` là gì?",
    "options": [
      "Gói java.util; phương thức int compare(T a, T b)",
      "Gói java.io; phương thức void sort()",
      "Gói java.lang; phương thức boolean equals(T other)",
      "Gói java.lang; phương thức int compareTo(T other)"
    ],
    "answer": 3,
    "explain": "Comparable<T> nằm trong gói java.lang (tự động import), chỉ có 1 phương thức là `int compareTo(T other)` để định nghĩa thứ tự sắp xếp tự nhiên.",
    "ref": "Chuyên đề 12 · Comparable<T> Interface"
  },
  {
    "id": "t10_24",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Tìm LỖI LOGIC trong hàm `compareTo` dưới đây khi cần sắp xếp danh sách `Student` theo `gpa` TĂNG DẦN:",
    "code": "class Student implements Comparable<Student> {\n    String name; double gpa;\n    Student(String n, double g) { name = n; gpa = g; }\n    public int compareTo(Student o) {\n        return (int)(this.gpa - o.gpa);\n    }\n}",
    "options": [
      "Không có lỗi, chạy đúng với mọi gpa",
      "Lỗi logic mất phần thập phân: ví dụ 8.9 - 8.2 = 0.7 khi ép (int) bị cắt thành 0 (coi là bằng nhau nên KHÔNG sắp xếp đúng!)",
      "Lỗi biên dịch vì compareTo phải trả về double",
      "Đang sắp xếp theo thứ tự giảm dần"
    ],
    "answer": 1,
    "explain": "Bẫy logic 10 điểm kinh điển! Ép (int)(8.9 - 8.2) = (int)0.7 = 0 khiến hai sinh viên điểm khác nhau bị coi là bằng nhau. Cách đúng 100% là: `return Double.compare(this.gpa, o.gpa);`.",
    "ref": "Chuyên đề 12 · Lỗi logic trong Comparable.compareTo"
  },
  {
    "id": "t10_25",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Điều gì xảy ra nếu ta tạo mảng hoặc `ArrayList<Item>` (lớp `Item` KHÔNG cài đặt `Comparable`) rồi gọi `Collections.sort(list)` hoặc `Arrays.sort(arr)` (bản 1 tham số)?",
    "options": [
      "Với Collections.sort(list) báo Lỗi biên dịch; còn Arrays.sort(arr) biên dịch qua nhưng ném ClassCastException lúc chạy!",
      "Java tự động sắp xếp theo thứ tự bảng chữ cái tên thuộc tính đầu tiên",
      "Cả hai đều chạy bình thường không cần Comparable",
      "Chỉ lỗi khi danh sách có từ 10 phần tử trở lên"
    ],
    "answer": 0,
    "explain": "Collections.sort(List<T>) kiểm tra giới hạn generic `<T extends Comparable<? super T>>` ngay lúc BIÊN DỊCH → báo Compile Error. Còn Arrays.sort(Object[]) nhận mọi Object[] nên biên dịch qua nhưng khi chạy ép kiểu sang Comparable sẽ ném ClassCastException!",
    "ref": "Chuyên đề 12 · Thiếu Comparable trong sort()"
  },
  {
    "id": "t10_26",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Đoạn code sắp xếp dùng `Comparable` dưới đây in ra thứ tự tên sinh viên như thế nào?",
    "code": "class SV implements Comparable<SV> {\n    String name; int age;\n    SV(String n, int a) { name = n; age = a; }\n    public int compareTo(SV o) { return Integer.compare(o.age, this.age); }\n}\n// List gồm: An(20), Binh(22), Chi(19)\nCollections.sort(list);\nfor (SV s : list) System.out.print(s.name + \" \");",
    "options": [
      "Chi An Binh ",
      "Lỗi biên dịch vì compareTo đang đảo o.age và this.age",
      "An Binh Chi ",
      "Binh An Chi "
    ],
    "answer": 3,
    "explain": "Chú ý kỹ: `Integer.compare(o.age, this.age)` đảo ngược `o` đứng trước `this` ⇒ sắp xếp GIẢM DẦN theo tuổi (22 → 20 → 19), tức in ra: `Binh An Chi `.",
    "ref": "Chuyên đề 12 · Comparable sắp xếp tăng vs giảm"
  },
  {
    "id": "t10_27",
    "ch": 12,
    "kind": "theory",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Khi cần sắp xếp lớp `Product` theo nhiều tiêu chí linh hoạt lúc chạy (lúc theo giá tăng dần, lúc theo tên A–Z) mà không sửa mã nguồn lớp `Product`, ta nên dùng interface nào?",
    "options": [
      "Comparable (hàm compareTo)",
      "Comparator (hàm compare)",
      "Enumeration",
      "Serializable"
    ],
    "answer": 1,
    "explain": "Comparable định nghĩa 1 thứ tự tự nhiên duy nhất ngay bên trong lớp; còn Comparator (gói java.util, phương thức compare(T o1, T o2)) cho phép tạo nhiều bộ so sánh độc lập bên ngoài lớp.",
    "ref": "Chuyên đề 12 · Comparable vs. Comparator"
  },
  {
    "id": "t10_28",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy tràn số (Integer Overflow) trong `compareTo`: Với `id1 = -2_000_000_000` và `id2 = 2_000_000_000`, hàm `return this.id - o.id;` trả về dấu gì?",
    "options": [
      "Số âm như kỳ vọng (id1 < id2)",
      "Ném ArithmeticException",
      "Trả về 0",
      "Bị tràn số 32-bit thành SỐ DƯƠNG (294967296), làm sai hoàn toàn thứ tự sắp xếp!"
    ],
    "answer": 3,
    "explain": "Lấy hiệu 2 số int cực lớn/cực nhỏ gây tràn bit dấu (overflow): `-2e9 - 2e9 = -4e9` vượt quá `Integer.MIN_VALUE` và vòng sang số DƯƠNG! Do đó luôn phải dùng `Integer.compare(this.id, o.id)` thay cho phép trừ.",
    "ref": "Chuyên đề 12 · Bẫy tràn số trong compareTo"
  },
  {
    "id": "t10_29",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Nếu `Student` vừa cài đặt `Comparable<Student>` xếp theo `id`, vừa dùng `Comparator` xếp theo `gpa`, lệnh nào ưu tiên xếp theo `gpa`?",
    "code": "Collections.sort(list, (a, b) -> Double.compare(a.gpa, b.gpa));",
    "options": [
      "Xếp theo gpa vì truyền Comparator tường minh sẽ ghi đè thứ tự tự nhiên của Comparable",
      "Xếp theo id vì Comparable luôn thắng",
      "Lỗi biên dịch vì không thể dùng cả hai",
      "Sắp xếp theo cả id lẫn gpa cùng lúc"
    ],
    "answer": 0,
    "explain": "Phiên bản `Collections.sort(list, comparator)` (2 tham số) luôn sử dụng Comparator được truyền vào thay cho compareTo() mặc định.",
    "ref": "Chuyên đề 12 · Độ ưu tiên của Comparator"
  },
  {
    "id": "t10_30",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Trong một lớp thực thi `Comparable<Product>`, tại sao cách viết `public int compareTo(Product o)` dưới đây bị coi là sai hợp đồng sắp xếp (`equals` consistency / anti-symmetry) nếu thiếu nhánh trả về `0`?",
    "code": "public int compareTo(Product o) {\n    if (this.price >= o.price) return 1;\n    return -1;\n}",
    "options": [
      "Không sai gì cả, chạy tốt với mọi hàm sort",
      "Sai nghiêm trọng: khi hai phần tử có price BẰNG NHAU, a.compareTo(b) = +1 và b.compareTo(a) = +1 (vi phạm tính đối xứng ngược ⇒ có thể ném IllegalArgumentException trong TimSort!)",
      "Chỉ sai nếu price bằng 0",
      "Lỗi biên dịch vì thiếu else"
    ],
    "answer": 1,
    "explain": "Hợp đồng Comparable bắt buộc `sgn(x.compareTo(y)) == -sgn(y.compareTo(x))` và trả về 0 khi bằng nhau. Dùng `>=` trả về 1 cho trường hợp bằng nhau làm TimSort của `Collections.sort` vi phạm hợp đồng và có thể ném `IllegalArgumentException: Comparison method violates its general contract`!",
    "ref": "Chuyên đề 12 · Hợp đồng compareTo & Lỗi logic TimSort"
  },
  {
    "id": "t10_31",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Trong kỳ thi trắc nghiệm tiếng Anh, hai cặp khái niệm **Nạp chồng** và **Ghi đè** được gọi ĐÚNG là gì và khác nhau thế nào? (Đính chính lỗi rất hay ghi nhầm!)",
    "options": [
      "Nạp chồng = Overriding (khác class); Ghi đè = Overloading (1 class)",
      "Cả hai đều gọi là Overloading và chỉ dùng trong interface",
      "Nạp chồng = Method Overloading (cùng 1 class, khác tham số); Ghi đè = Method Overriding (lớp con viết lại hàm lớp cha, cùng chữ ký)",
      "Cả hai đều có thể khác danh sách tham số"
    ],
    "answer": 2,
    "explain": "GHI NHỚ TUYỆT ĐỐI: Overloading = NẠP CHỒNG (cùng 1 lớp, khác danh sách tham số, phương thức cũ vẫn còn). Overriding = GHI ĐÈ (giữa lớp cha–con, cùng tên + cùng tham số, thay thế hành vi khi gọi qua đối tượng con).",
    "ref": "Chương 8 & Note Đính Chính · Overloading vs. Overriding"
  },
  {
    "id": "t10_32",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy SIÊU ĐỘC giữa Overloading (compile-time) và Overriding (runtime) khi dùng `Animal a = new Dog();`: Đoạn code sau in ra gì?",
    "code": "class Animal { void eat() { System.out.print(\"A\"); } }\nclass Dog extends Animal { void eat() { System.out.print(\"D\"); } }\nclass Feeder {\n    void feed(Animal x) { System.out.print(\"1\"); x.eat(); }\n    void feed(Dog x)    { System.out.print(\"2\"); x.eat(); }\n}\n// Trong main:\nAnimal a = new Dog();\nnew Feeder().feed(a);",
    "options": [
      "2D",
      "1D (chọn feed(Animal) theo Reference Type lúc biên dịch, nhưng x.eat() gọi Dog.eat() theo Object Type lúc chạy!)",
      "1A",
      "2A"
    ],
    "answer": 1,
    "explain": "Đỉnh cao đa hình Java: (1) Việc chọn phiên bản OVERLOAD `feed(Animal)` vs `feed(Dog)` được quyết định TĨNH lúc BIÊN DỊCH dựa trên Reference Type của `a` là `Animal` → chọn `feed(Animal)` in `1`. (2) Bên trong `feed`, `x.eat()` là OVERRIDE nên dùng Dynamic Binding lúc CHẠY dựa trên Object Type thật là `Dog` → in `D`. Kết quả: `1D`!",
    "ref": "Chương 8 · Overload Resolution vs. Dynamic Binding"
  },
  {
    "id": "t10_33",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Phân biệt Reference Type (Kiểu tham chiếu) và Object Type (Kiểu đối tượng): Đoạn code sau có biên dịch và chạy được không?",
    "code": "class Parent { void show() { System.out.println(\"P\"); } }\nclass Child extends Parent {\n    void show() { System.out.println(\"C\"); }\n    void onlyChild() { System.out.println(\"Only\"); }\n}\nParent p = new Child(); // Reference Type = Parent, Object Type = Child\np.show();\np.onlyChild();",
    "options": [
      "Biên dịch qua, in ra C rồi Only",
      "Lỗi biên dịch tại `p.show()`",
      "Lỗi biên dịch tại dòng `p.onlyChild()` vì trình biên dịch kiểm tra theo Reference Type (Parent) vốn không có hàm onlyChild()",
      "Chạy được nhưng ném ClassCastException ở `p.onlyChild()`"
    ],
    "answer": 2,
    "explain": "Reference Type (Parent) quyết định BỘ PHƯƠNG THỨC ĐƯỢC PHÉP GỌI lúc biên dịch. `Parent` không khai báo `onlyChild()` nên `p.onlyChild()` báo lỗi biên dịch ngay (muốn gọi phải ép kiểu `((Child) p).onlyChild()`).",
    "ref": "Chương 8 · Reference Type vs. Object Type"
  },
  {
    "id": "t10_34",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Đoạn code 3 tầng kế thừa (`A → B → C`) kết hợp biến và phương thức dưới đây in ra kết quả nào?",
    "code": "class A { int x = 1; int getX() { return x; } }\nclass B extends A { int x = 2; int getX() { return x; } }\nclass C extends B { int x = 3; }\nA ref = new C();\nSystem.out.println(ref.x + \" \" + ref.getX());",
    "options": [
      "3 3",
      "1 2",
      "1 3",
      "2 2"
    ],
    "answer": 1,
    "explain": "Bẫy 2 tầng cực hay: Thuộc tính `ref.x` lấy theo Reference Type `A` ⇒ `1` (field không có đa hình!). Phương thức `ref.getX()` dùng Dynamic Binding từ lớp thật `C` ngược lên: `C` không override `getX()`, nên chạy bản `getX()` gần nhất ở `B`, trả về `B.x` = `2`! In ra: `1 2`.",
    "ref": "Chương 8 · Đa hình 3 tầng + Field Hiding"
  },
  {
    "id": "t10_35",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Theo Note bài giảng, trong câu lệnh gọi hàm dựng cha ở lớp con, Java có từ khóa `sup()` cho lớp con không? Phát biểu nào ĐÚNG về Constructor khi kế thừa?",
    "options": [
      "Có cả super() và sup(); lớp con kế thừa luôn constructor của lớp cha",
      "Lớp con tự động kế thừa mọi constructor có tham số của cha",
      "sup() dùng để gọi hàm của lớp ông nội",
      "KHÔNG có `sup()`; Java chỉ có `super(...)` (gọi constructor cha) và `this(...)` (gọi constructor cùng lớp). Constructor KHÔNG được kế thừa"
    ],
    "answer": 3,
    "explain": "ĐÍNH CHÍNH NOTE: Trong Java tuyệt đối KHÔNG tồn tại từ khóa `sup()`. Constructor cũng KHÔNG được kế thừa sang lớp con (chỉ được lớp con triệu gọi bằng `super(...)` ở dòng đầu tiên).",
    "ref": "Chương 8 & Note Đính Chính · super() & Constructor Inheritance"
  },
  {
    "id": "t10_36",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Theo Note bài giảng về Tính trừu tượng (Abstraction), chức năng thứ 3 quan trọng nhất mà thiết kế `abstract class` / `interface` mang lại cho hệ thống lớn là gì?",
    "options": [
      "Làm chương trình không cần dùng bộ nhớ Heap",
      "Khả năng mở rộng code (Extensibility) — dễ dàng thêm lớp con/cài đặt mới mà không phải sửa mã nguồn sử dụng giao diện chung",
      "Biến mọi thuộc tính thành private",
      "Cho phép bỏ qua xử lý ngoại lệ Checked"
    ],
    "answer": 1,
    "explain": "Tính trừu tượng giúp: (1) ẩn độ phức tạp cài đặt, (2) tách rời hợp đồng khỏi chi tiết thực thi, và (3) mở rộng hệ thống dễ dàng (ví dụ thêm lớp `MomoPayment implements Payment` mà không cần sửa giỏ hàng đang gọi `Payment`).",
    "ref": "Chương 8 · 3 Chức năng của Tính trừu tượng"
  },
  {
    "id": "t10_37",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy Java 8+ Diamond Conflict khi một lớp `implements` nhiều `interface` có phương thức `default` trùng chữ ký: Đoạn code sau biên dịch ra sao?",
    "code": "interface I1 { default void log() { System.out.print(\"I1\"); } }\ninterface I2 { default void log() { System.out.print(\"I2\"); } }\nclass App implements I1, I2 {}",
    "options": [
      "Chạy I1.log() theo thứ tự khai báo trước",
      "Interface không được phép có phương thức default",
      "Chạy cả I1 và I2",
      "Lỗi biên dịch vì App thừa hưởng hai hàm default log() xung đột — bắt buộc App phải tự override lại log()"
    ],
    "answer": 3,
    "explain": "Từ Java 8, interface có thể có `default` method với phần thân sẵn. Nếu một class implements 2 interface có cùng default method mà KHÔNG tự override lại (có thể chọn `I1.super.log()`), trình biên dịch báo lỗi xung đột ngay!",
    "ref": "Chương 8 · Interface Default Method Conflict"
  },
  {
    "id": "t10_38",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Nếu một `class` vừa `extends` một lớp cha `Base` có phương thức `public void run()`, vừa `implements Interface I` có `default void run()`, phiên bản nào được chọn?",
    "options": [
      "Quy tắc 'Class wins': phương thức từ lớp cha `Base` luôn thắng `default` method của interface!",
      "Lỗi biên dịch xung đột giống hai interface",
      "Interface I luôn thắng",
      "Ném AbstractMethodError lúc chạy"
    ],
    "answer": 0,
    "explain": "Quy tắc phân giải của Java: 'Class wins over interface default method' — phương thức cụ thể ở lớp cha (hoặc chính lớp đó) luôn có độ ưu tiên cao hơn `default` method trong interface.",
    "ref": "Chương 8 · Class Wins vs Interface Default"
  },
  {
    "id": "t10_39",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy phương thức `static` trong Interface (Java 8+): Đoạn code sau chạy như thế nào?",
    "code": "interface Helper { static void ping() { System.out.println(\"OK\"); } }\nclass Client implements Helper {\n    public static void main(String[] args) {\n        new Client().ping(); // Dòng A\n    }\n}",
    "options": [
      "In ra OK",
      "In ra Client",
      "Lỗi biên dịch tại Dòng A — phương thức static trong Interface KHÔNG được kế thừa sang lớp implements, chỉ gọi được qua Helper.ping()",
      "Ném NoSuchMethodError lúc chạy"
    ],
    "answer": 2,
    "explain": "Khác với class (cho phép gọi static qua biến/lớp con), phương thức `static` trong `interface` chỉ thuộc về chính interface đó (`Helper.ping()`), KHÔNG được truyền xuống lớp `implements`.",
    "ref": "Chương 8 · Interface Static Method Trap"
  },
  {
    "id": "t10_40",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Thứ tự thực thi đầy đủ `static block`, `instance initializer block`, và `constructor` trong quan hệ Cha–Con: Đoạn code sau in ra gì?",
    "code": "class P {\n    static { System.out.print(\"1\"); }\n    { System.out.print(\"3\"); }\n    P() { System.out.print(\"4\"); }\n}\nclass C extends P {\n    static { System.out.print(\"2\"); }\n    { System.out.print(\"5\"); }\n    C() { System.out.print(\"6\"); }\n}\n// main: new C();",
    "options": [
      "123456",
      "134256",
      "345612",
      "125634"
    ],
    "answer": 0,
    "explain": "Thứ tự chuẩn JVM: (1) Khối static Cha `1` → khối static Con `2` (khi nạp class). (2) Khi `new C()`: super() chạy trước → instance block Cha `3` → thân constructor Cha `4` → về C: instance block Con `5` → thân constructor Con `6`. Kết quả: `123456`!",
    "ref": "Chương 8 · Lifecycle Initialization Order Cha–Con"
  },
  {
    "id": "t10_41",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Gọi lại `new C()` lần THỨ HAI trong cùng hàm `main()` ở câu trên (`new C(); new C();`): Lần thứ 2 in thêm gì?",
    "options": [
      "123456",
      "46",
      "3456 (các khối static chỉ chạy MỘT lần duy nhất khi nạp lớp!)",
      "23456"
    ],
    "answer": 2,
    "explain": "Static blocks chạy duy nhất 1 lần khi JVM nạp class P và C lần đầu. Lần tạo đối tượng `new C()` thứ hai chỉ chạy lại instance block & constructor theo đúng thứ tự Cha rồi Con: `3456`.",
    "ref": "Chương 8 · Static block runs once"
  },
  {
    "id": "t10_42",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Truy vết lỗi tinh vi: Gọi phương thức đang bị override ngay BÊN TRONG constructor lớp Cha (khi biến ở lớp Con có giá trị khởi tạo `int val = 99;`): Kết quả in ra gì?",
    "code": "class Base {\n    Base() { print(); }\n    void print() { System.out.print(\"B\"); }\n}\nclass Sub extends Base {\n    int val = 99;\n    void print() { System.out.print(val); }\n}\n// main: new Sub();",
    "options": [
      "0 (vì Base() chạy xong trước khi 'val = 99' của Sub được gán!)",
      "B",
      "99",
      "Lỗi biên dịch"
    ],
    "answer": 0,
    "explain": "Bẫy 10 điểm siêu kinh điển: Khi `new Sub()`, vùng nhớ `Sub.val` mặc định bằng `0`. Constructor `Base()` chạy `super()` trước khi `int val = 99` của `Sub` thực thi; vì đối tượng thật là `Sub`, `print()` gọi tới `Sub.print()` và in ra giá trị chưa gán `0`!",
    "ref": "Chương 8 · Overridden method in Superclass Constructor"
  },
  {
    "id": "t10_43",
    "ch": 8,
    "kind": "code",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Quan sát `abstract class Shape` có hàm dựng và hàm trừu tượng. Đoạn code sau biên dịch và chạy ra sao?",
    "code": "abstract class Shape {\n    String color;\n    Shape(String c) { this.color = c; }\n    abstract double area();\n}\nclass Circle extends Shape {\n    Circle() { super(\"Red\"); }\n    double area() { return 3.14; }\n}\nShape s = new Circle();\nSystem.out.println(s.color + \" \" + s.area());",
    "options": [
      "Lỗi biên dịch vì abstract class không được có constructor",
      "Lỗi biên dịch vì không thể viết Shape s = ...",
      "Ném InstantiationException lúc chạy",
      "Chạy bình thường, in ra: Red 3.14"
    ],
    "answer": 3,
    "explain": "Abstract class ĐƯỢC PHÉP có constructor và instance fields! Tuy không thể viết `new Shape(...)` trực tiếp, nhưng vẫn khai báo Reference Type `Shape s` trỏ tới `new Circle()`, và `Circle()` gọi `super(\"Red\")` khởi tạo `color` bình thường.",
    "ref": "Chương 8 · Constructor trong Abstract Class"
  },
  {
    "id": "t10_44",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Tại sao một `abstract class` KHÔNG thể kết hợp đồng thời với từ khóa `final` (ví dụ: `public final abstract class Foo {}`), và một phương thức `abstract` KHÔNG thể gắn `private` hoặc `static`?",
    "options": [
      "Vì Java cấm viết quá 2 từ khóa cạnh nhau",
      "Chỉ cấm trên các lớp thuộc gói java.lang",
      "Vì abstract class tự động biến thành interface",
      "Vì chúng mâu thuẫn ngữ nghĩa hoàn toàn: abstract bắt buộc phải được kế thừa/override để cài đặt, còn final/private/static ngăn chặn việc kế thừa hoặc override"
    ],
    "answer": 3,
    "explain": "Mâu thuẫn định nghĩa: `abstract` đòi hỏi lớp con `extends` và ghi đè, trong khi `final` (cấm kế thừa/ghi đè), `private` (ẩn khỏi lớp con) và `static` (gắn với lớp chứ không phải đối tượng) lại triệt tiêu khả năng ghi đè.",
    "ref": "Chương 8 · Xung đột modifier với abstract"
  },
  {
    "id": "t10_45",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Xét quan hệ ép kiểu Downcasting trên cây `Object → Animal → Cat` (với `Dog extends Animal`): Đoạn code nào gây `ClassCastException` lúc chạy?",
    "code": "Animal a = new Dog();\nDog d = (Dog) a;           // (1)\nAnimal a2 = new Animal();\nCat c = (Cat) a2;          // (2)\nif (a instanceof Cat) { Cat c2 = (Cat) a; } // (3)",
    "options": [
      "Chỉ dòng (1)",
      "Lỗi biên dịch ở dòng (3)",
      "Cả (2) và (3)",
      "Chỉ dòng (2) (Object Type thật là Animal, không phải Cat!)"
    ],
    "answer": 3,
    "explain": "(1) đúng vì a trỏ tới Dog; (3) an toàn vì `a instanceof Cat` là false nên không vào khối if; (2) biên dịch qua vì Cat là con Animal, nhưng khi chạy đối tượng thật chỉ là Animal nên ném `ClassCastException`!",
    "ref": "Chương 8 · Downcasting & instanceof Safety"
  },
  {
    "id": "t10_46",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Kết quả của toán tử `instanceof` với giá trị `null` và với phân cấp kế thừa nhiều tầng: Đoạn code sau in ra gì?",
    "code": "class Animal {}\nclass Dog extends Animal {}\nDog d = null;\nAnimal a = new Dog();\nSystem.out.println((d instanceof Dog) + \" \" + (a instanceof Object));",
    "options": [
      "true true",
      "false true",
      "Ném NullPointerException ở (d instanceof Dog)",
      "false false"
    ],
    "answer": 1,
    "explain": "Trong Java, `null instanceof BatKyLopNao` LUÔN trả về `false` (KHÔNG bao giờ ném NullPointerException!). Còn `a` trỏ tới Dog → Dog là con Animal → mặc định kế thừa `java.lang.Object` nên `a instanceof Object` là `true`!",
    "ref": "Chương 8 · instanceof với null & Object"
  },
  {
    "id": "t10_47",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy kiểm tra kiểu ép không liên quan anh em họ (`Dog` và `Cat` đều `extends Animal`): Dòng nào LỖI BIÊN DỊCH?",
    "code": "Dog d = new Dog();\nAnimal a = d;          // (1)\nCat c = (Cat) a;       // (2)\nCat c2 = (Cat) d;      // (3)",
    "options": [
      "Dòng (2) lỗi biên dịch",
      "Cả (2) và (3) đều lỗi biên dịch",
      "Dòng (3) lỗi biên dịch (inconvertible types: Dog và Cat không nằm trên cùng nhánh cha–con!)",
      "Cả 3 dòng đều biên dịch được"
    ],
    "answer": 2,
    "explain": "Ở (2), trình biên dịch chỉ thấy `a` có kiểu `Animal` (có thể đang giữ `Cat`) nên cho qua biên dịch (lỗi lúc chạy). Còn ở (3), `d` có kiểu chắc chắn là `Dog` — anh em song song với `Cat` không thể biến thành nhau → trình biên dịch chặn lỗi ngay!",
    "ref": "Chương 8 · Inconvertible Types lúc biên dịch"
  },
  {
    "id": "t10_48",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Đoạn code kết hợp `super` gọi thuộc tính và phương thức khi ghi đè: Giá trị in ra là bao nhiêu?",
    "code": "class A {\n    int x = 10;\n    int calc() { return x * 2; }\n}\nclass B extends A {\n    int x = 5;\n    int calc() { return super.calc() + this.x; }\n}\nA obj = new B();\nSystem.out.println(obj.calc());",
    "options": [
      "25",
      "15",
      "20",
      "30"
    ],
    "answer": 0,
    "explain": "obj là `new B()` nên gọi `B.calc()`: `super.calc()` chạy `A.calc()` dùng `x` của `A` là `10 * 2 = 20`, cộng `this.x` của `B` là `5` ⇒ `25`.",
    "ref": "Chương 8 · Truy vết super.method() & field hiding"
  },
  {
    "id": "t10_49",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Trong đa hình với mảng đối tượng (tương tự bài Employee/Manager cuối Chương 8), tại sao đoạn code sau in ra kết quả khác nhau giữa hàm `m1()` và biến `v`?",
    "code": "class P { int v = 1; static void s() { System.out.print(\"P\"); } void m() { System.out.print(\"p\"); } }\nclass C extends P { int v = 2; static void s() { System.out.print(\"C\"); } void m() { System.out.print(\"c\"); } }\nP obj = new C();\nSystem.out.print(obj.v); obj.s(); obj.m();",
    "options": [
      "2Cc",
      "1Pc (Field và static method gắn chặt Reference Type P; chỉ instance method m() chạy đa hình theo Object Type C!)",
      "1Cc",
      "2Pc"
    ],
    "answer": 1,
    "explain": "Quy tắc vàng 10 điểm OOP: Biến (Field) + Phương thức `static` + `private` + `final` dùng Static Binding (gọi theo Reference Type `P` → `1` và `P`). Duy nhất instance method không final/private dùng Dynamic Binding (gọi theo Object Type `C` → `c`) ⇒ `1Pc`.",
    "ref": "Chương 8 · Static Binding vs. Dynamic Binding"
  },
  {
    "id": "t10_50",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Chữ ký phương thức và `@Override` Trap: Đoạn code sau bị lỗi ở đâu (tìm lỗi logic hoặc lỗi biên dịch)?",
    "code": "class Animal {\n    public void speak(Object o) { System.out.println(\"Animal\"); }\n}\nclass Dog extends Animal {\n    @Override\n    public void speak(String s) { System.out.println(\"Dog\"); }\n}",
    "options": [
      "Hợp lệ — Dog đã Override thành công phương thức speak",
      "Lỗi biên dịch tại @Override vì tham số String khác Object — đây là Overloading chứ KHÔNG phải Overriding!",
      "Chỉ lỗi nếu thiếu từ khóa super",
      "Hợp lệ vì String là lớp con của Object"
    ],
    "answer": 1,
    "explain": "Cẩn thận bẫy Covariant! Kiểu TRẢ VỀ (Return Type) được phép thu hẹp về lớp con (Covariant return type), nhưng DANH SÁCH THAM SỐ trong Overriding bắt buộc phải GIỐNG HỆT (`Object` ≠ `String`). Không có `@Override` nó biến âm thầm thành Overloading; có `@Override` trình biên dịch bắt lỗi ngay!",
    "ref": "Chương 8 · Lỗi nhầm Overload thành Override (@Override)"
  },
  {
    "id": "t10_51",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Nếu bỏ chú thích `@Override` ở câu trên, rồi chạy `Animal a = new Dog(); a.speak(\"Hi\");` thì in ra gì?",
    "code": "class Animal { public void speak(Object o) { System.out.println(\"Animal\"); } }\nclass Dog extends Animal { public void speak(String s) { System.out.println(\"Dog\"); } }\nAnimal a = new Dog();\na.speak(\"Hi\");",
    "options": [
      "Dog",
      "Lỗi biên dịch vì mơ hồ (ambiguous)",
      "Animal (vì speak(String) chỉ là overload mới riêng của Dog; Reference Type Animal chỉ biết speak(Object)!)",
      "Animal rồi Dog"
    ],
    "answer": 2,
    "explain": "Vì `Dog.speak(String)` KHÔNG ghi đè `Animal.speak(Object)`, biến tham chiếu `Animal a` chỉ có duy nhất phương thức `speak(Object)` nên luôn gọi `Animal.speak(Object)` và in ra `Animal`!",
    "ref": "Chương 8 · Lỗi logic quên Override đúng tham số"
  },
  {
    "id": "t10_52",
    "ch": 8,
    "kind": "code",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Một `interface` định nghĩa biến `int X = 10;`. Một lớp cài đặt muốn thay đổi giá trị `X = 20;` trong constructor. Điều gì xảy ra?",
    "options": [
      "Hợp lệ, X đổi thành 20",
      "Lỗi biên dịch vì biến trong interface mặc định là hằng số `public static final`, không được gán lại",
      "Hợp lệ nếu dùng từ khóa this.X = 20",
      "Ném UnsupportedOperationException lúc chạy"
    ],
    "answer": 1,
    "explain": "Mọi biến khai báo trong interface dù không viết modifier đều được trình biên dịch ngầm gắn `public static final`. Do đó không thể coi chúng là instance field để thay đổi giá trị.",
    "ref": "Chương 8 & Note Đính Chính · Hằng số trong Interface"
  },
  {
    "id": "t10_53",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Trong lập trình hướng đối tượng Java, tại sao thiết kế `private` cho các thuộc tính (Encapsulation) kết hợp Getter/Setter lại quan trọng hơn để `public`?",
    "options": [
      "Giúp kiểm soát dữ liệu hợp lệ trước khi gán (validation) trong setter, bảo vệ tính toàn vẹn trạng thái và dễ đổi cấu trúc bên trong mà không hỏng code gọi",
      "Giúp thuộc tính chuyển từ Heap sang Stack",
      "Làm chương trình không cần constructor",
      "Bắt buộc để dùng được vòng lặp for-each"
    ],
    "answer": 0,
    "explain": "Đóng gói (Encapsulation) che giấu dữ liệu nội bộ, cho phép kiểm tra điều kiện (vd: `if (salary >= 0) this.salary = salary;`), hoặc tạo lớp chỉ đọc (Read-only) / chỉ ghi (Write-only) an toàn.",
    "ref": "Chương 8 · Ý nghĩa của Encapsulation"
  },
  {
    "id": "t10_54",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Tìm LỖI LOGIC trong lớp đóng gói (Encapsulation) dưới đây khi muốn bảo vệ mảng nội bộ không bị sửa lén từ bên ngoài:",
    "code": "class Ledger {\n    private int[] scores = {9, 10};\n    public int[] getScores() { return scores; }\n}\nLedger l = new Ledger();\nint[] hack = l.getScores();\nhack[0] = 0;",
    "options": [
      "Không có lỗi — scores vẫn giữ nguyên là {9, 10}",
      "Lỗi biên dịch vì không được trả về mảng private",
      "Lỗi rò rỉ tham chiếu đóng gói (Reference Leak): trả thẳng `scores` khiến bên ngoài sửa `hack[0] = 0` làm đổi luôn `scores[0]` bên trong Ledger! (Phải return scores.clone())",
      "Ném SecurityException lúc chạy"
    ],
    "answer": 2,
    "explain": "Lỗi bảo mật/đóng gói kinh điển trong OOP! Getter trả trực tiếp tham chiếu mảng/đối tượng mutable nội bộ (không tạo defensive copy bằng `scores.clone()` hay `Arrays.copyOf`) khiến dữ liệu `private` vẫn bị phá vỡ từ bên ngoài.",
    "ref": "Chương 8 · Encapsulation Reference Leak"
  },
  {
    "id": "t10_55",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Lớp `final` vs tham chiếu `final`: Đoạn code nào sau đây BIÊN DỊCH THÀNH CÔNG?",
    "code": "class Mut { int v = 1; }\nfinal Mut m = new Mut();\nm.v = 99;               // (1)\nm = new Mut();          // (2)\nfinal class Leaf {}\nclass Sub extends Leaf {} // (3)",
    "options": [
      "Không dòng nào hợp lệ",
      "Cả (1) và (2)",
      "Chỉ dòng (3)",
      "Chỉ dòng (1)"
    ],
    "answer": 3,
    "explain": "`final` trên biến tham chiếu `m` chỉ khóa địa chỉ trỏ của `m` (không được trỏ sang `new Mut()` khác ⇒ (2) lỗi), nhưng ĐƯỢC PHÉP sửa thuộc tính `m.v = 99` ⇒ (1) hợp lệ. `final class Leaf` cấm kế thừa ⇒ (3) lỗi.",
    "ref": "Chương 8 · Biến tham chiếu final vs final class"
  },
  {
    "id": "t10_56",
    "ch": 9,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy cực gắt `try-catch-finally`: Khi `catch` ném ngoại lệ mới E2, đồng thời `finally` lại tiếp tục ném ngoại lệ E3, cuối cùng chương trình văng ra ngoại lệ nào?",
    "code": "try {\n    int x = 1 / 0;\n} catch (ArithmeticException e1) {\n    System.out.print(\"C \");\n    throw new NullPointerException(\"E2\");\n} finally {\n    System.out.print(\"F \");\n    throw new IllegalStateException(\"E3\");\n}",
    "options": [
      "In 'C ' và ném ArithmeticException",
      "In 'C F ' và ném NullPointerException (E2)",
      "Lỗi biên dịch vì không được throw trong finally",
      "In 'C F ' và ném IllegalStateException (E3 — ngoại lệ trong finally nuốt mất E2!)"
    ],
    "answer": 3,
    "explain": "Nếu trong khối `finally` có lệnh `throw` (hoặc `return`) khác, ngoại lệ phát sinh trong `finally` sẽ GHI ĐÈ / NUỐT MẤT ngoại lệ đang chờ từ `try`/`catch`!",
    "ref": "Chương 9 · Exception in finally overrides catch"
  },
  {
    "id": "t10_57",
    "ch": 9,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy `return` trong `finally` NUỐT mất ngoại lệ vừa ném trong `try`: Hàm `run()` dưới đây trả về gì hay ném lỗi gì?",
    "code": "static int run() {\n    try {\n        int a = 10 / 0;\n        return 1;\n    } finally {\n        return 2;\n    }\n}",
    "options": [
      "Ném ArithmeticException: / by zero",
      "Không hề ném ngoại lệ nào mà âm thầm trả về 2! (Lỗi logic rất nguy hiểm trong Java)",
      "Trả về 1",
      "Lỗi biên dịch vì thiếu catch"
    ],
    "answer": 1,
    "explain": "Khi `10 / 0` xảy ra, JVM chạy sang `finally` trước khi ném lỗi lên trên; gặp `return 2;` trong `finally` sẽ cắt đứt ngay việc lan truyền ngoại lệ và trả về 2 (lỗi logic kinh điển cần tránh tuyệt đối!).",
    "ref": "Chương 9 · return in finally suppresses exception"
  },
  {
    "id": "t10_58",
    "ch": 9,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Truy vết đa khối `try-catch` lồng nhau kết hợp ném lại ngoại lệ (rethrow): Đoạn code sau in ra gì?",
    "code": "try {\n    try {\n        Integer.parseInt(\"VKU\");\n    } catch (NumberFormatException e) {\n        System.out.print(\"1\");\n        throw new RuntimeException(e);\n    } finally {\n        System.out.print(\"2\");\n    }\n} catch (Exception e) {\n    System.out.print(\"3\");\n} finally {\n    System.out.print(\"4\");\n}",
    "options": [
      "1234",
      "1324",
      "124",
      "134"
    ],
    "answer": 0,
    "explain": "Đi từng bước: `Integer.parseInt(\"VKU\")` ném NumberFormatException → catch trong in `1` và throw RuntimeException → trước khi thoát ra catch ngoài phải chạy finally trong in `2` → catch ngoài bắt được Exception in `3` → finally ngoài in `4`. Chuỗi chính xác: `1234`!",
    "ref": "Chương 9 · Nested try-catch-finally trace"
  },
  {
    "id": "t10_59",
    "ch": 9,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy `try-catch` trên một mảng có `try` KHÔNG BẮT ĐƯỢC ngoại lệ ở hàm con, nhưng hàm cha lại có `catch`: Đoạn code sau in ra chuỗi nào?",
    "code": "static void m() {\n    try {\n        int[] a = new int[2];\n        a[5] = 10;\n    } catch (NullPointerException e) {\n        System.out.print(\"N\");\n    } finally {\n        System.out.print(\"F1\");\n    }\n    System.out.print(\"EndM\");\n}\npublic static void main(String[] args) {\n    try { m(); } catch (ArrayIndexOutOfBoundsException e) { System.out.print(\"A\"); }\n    finally { System.out.print(\"F2\"); }\n}",
    "options": [
      "F1EndMAF2",
      "NAF1F2",
      "F1AF2",
      "F1EndMF2"
    ],
    "answer": 2,
    "explain": "`a[5] = 10` ném ArrayIndexOutOfBoundsException → `catch(NullPointerException)` ở `m()` bỏ qua → VẪN chạy `finally` của `m()` in `F1` → KHÔNG chạy `EndM` vì lỗi văng khỏi `m()` → `main()` bắt được in `A` → `finally` ngoài in `F2` ⇒ `F1AF2`.",
    "ref": "Chương 9 · Propagation + finally giữa 2 hàm"
  },
  {
    "id": "t10_60",
    "ch": 9,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy giá trị tham chiếu đối tượng bên trong `try-finally` có `return` (khác với kiểu nguyên thủy!): Hàm `getSb()` trả về chuỗi nào?",
    "code": "static StringBuilder getSb() {\n    StringBuilder sb = new StringBuilder(\"A\");\n    try {\n        return sb;\n    } finally {\n        sb.append(\"B\");\n    }\n}",
    "options": [
      "A",
      "B",
      "AB (vì return lưu tham chiếu trỏ tới đối tượng trên Heap, và finally sửa trực tiếp nội dung đối tượng đó thành \"AB\"!)",
      "Lỗi biên dịch"
    ],
    "answer": 2,
    "explain": "Siêu bẫy phân biệt `int` vs `StringBuilder`: Với `int x`, `return x` chép giá trị số nên `finally` đổi `x = 99` không ảnh hưởng giá trị trả về. Nhưng với `StringBuilder`, `return sb` giữ ĐỊA CHỈ đối tượng trên Heap, rồi `finally` gọi `sb.append(\"B\")` sửa thẳng đối tượng đó thành `\"AB\"`!",
    "ref": "Chương 9 · return Reference vs Primitive in try-finally"
  },
  {
    "id": "t10_61",
    "ch": 9,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Tìm LỖI SAI trong khối nhiều `catch` dưới đây:",
    "code": "try {\n    String s = null;\n    System.out.println(s.length() / 0);\n} catch (RuntimeException e) {\n    System.out.println(\"Runtime\");\n} catch (NullPointerException e) {\n    System.out.println(\"Null\");\n}",
    "options": [
      "Lỗi biên dịch: exception NullPointerException has already been caught (vì RuntimeException là lớp cha đứng trước)",
      "In ra Null",
      "In ra Runtime",
      "Ném ArithmeticException không bắt được"
    ],
    "answer": 0,
    "explain": "Trong multi-catch, `NullPointerException` kế thừa `RuntimeException`. Đặt lớp cha `RuntimeException` lên trước lớp con `NullPointerException` làm nhánh sau unreachable → lỗi biên dịch!",
    "ref": "Chương 9 · Multi-catch Ordering"
  },
  {
    "id": "t10_62",
    "ch": 9,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Đoạn code đánh giá vế trái trước hay vế phải trước + `null` trong `try-catch`: Khi chạy đoạn code sau, nhánh `catch` nào bắt được lỗi?",
    "code": "try {\n    int[] arr = null;\n    int val = arr[5 / 0];\n} catch (ArithmeticException e) {\n    System.out.println(\"ARITH\");\n} catch (NullPointerException e) {\n    System.out.println(\"NULL\");\n}",
    "options": [
      "ARITH (Java đánh giá biểu thức chỉ số 5 / 0 bên trong ngoặc vuông xong trước rồi mới giải tham chiếu arr!)",
      "NULL",
      "In ra ARITH rồi NULL",
      "Không bắt được lỗi nào"
    ],
    "answer": 0,
    "explain": "Trong `arr[5 / 0]`, biểu thức `arr` (null) được định trị xong, sau đó Java tính biểu thức chỉ số `5 / 0` TRƯỚC khi truy cập phần tử mảng ⇒ nổ `ArithmeticException` (`ARITH`) trước khi chạm tới `NullPointerException`!",
    "ref": "Chương 9 · Evaluation order trong try-catch"
  },
  {
    "id": "t10_63",
    "ch": 9,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy `Overriding` kết hợp `throws` nhiều ngoại lệ: Lớp con `Sub` nào dưới đây KHÔNG BIÊN DỊCH ĐƯỢC?",
    "code": "class Base {\n    void work() throws java.io.FileNotFoundException {}\n}\n// Phương án A: void work() {}\n// Phương án B: void work() throws java.io.IOException {}\n// Phương án C: void work() throws RuntimeException {}\n// Phương án D: void work() throws java.io.FileNotFoundException, ArithmeticException {}",
    "options": [
      "Phương án A",
      "Phương án C",
      "Phương án B (IOException rộng hơn / là lớp cha của FileNotFoundException!)",
      "Phương án D"
    ],
    "answer": 2,
    "explain": "Quy tắc Overriding với Checked Exception: lớp con chỉ được bỏ bớt, giữ nguyên hoặc THU HẸP sang lớp con của ngoại lệ lớp cha; KHÔNG được mở rộng lên lớp cha (`IOException` rộng hơn `FileNotFoundException`)! Unchecked (`RuntimeException`, `ArithmeticException`) luôn hợp lệ.",
    "ref": "Chương 9 · Overriding throws Rules"
  },
  {
    "id": "t10_64",
    "ch": 9,
    "kind": "code",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Tìm LỖI BIÊN DỊCH trong đoạn khai báo `catch` kiểu mới (`|`) của Java:",
    "code": "try {\n    // code\n} catch (NullPointerException | ArithmeticException e) {\n    e = new RuntimeException(); // Dòng X\n}",
    "options": [
      "Không có lỗi, gán e bình thường",
      "Lỗi chỉ xảy ra lúc runtime",
      "Lỗi vì hai ngoại lệ không cùng cha",
      "Lỗi biên dịch tại Dòng X: trong multi-catch dùng dấu '|', biến e mặc định là final nên KHÔNG được gán lại!"
    ],
    "answer": 3,
    "explain": "Với cú pháp `catch (Ex1 | Ex2 e)`, tham số `e` là effectively `final` → mọi phép gán lại `e = ...` đều gây lỗi biên dịch ngay.",
    "ref": "Chương 9 · Multi-catch variable is final"
  },
  {
    "id": "t10_65",
    "ch": 9,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Hàm `test()` đọc dữ liệu từ `Hashtable` rồi chia số nguyên: Đoạn code sau in ra gì?",
    "code": "Hashtable<String, String> ht = new Hashtable<>();\nht.put(\"a\", \"0\");\ntry {\n    int n = Integer.parseInt(ht.get(\"a\"));\n    System.out.print(10 / n);\n} catch (NumberFormatException e) {\n    System.out.print(\"NFE\");\n} catch (ArithmeticException e) {\n    System.out.print(\"AE\");\n} finally {\n    System.out.print(\"!\");\n}",
    "options": [
      "NFE!",
      "0!",
      "AE!",
      "Ném NullPointerException"
    ],
    "answer": 2,
    "explain": "`ht.get(\"a\")` trả về `\"0\"`, `Integer.parseInt(\"0\")` thành công cho `n = 0`. Tiếp theo `10 / 0` ném `ArithmeticException` → vào catch in `AE` → chạy finally in `!` ⇒ `AE!`.",
    "ref": "Chương 9 & 10 · Combined Hashtable + try-catch"
  },
  {
    "id": "t10_66",
    "ch": 9,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Tiếp nối câu trên: Nếu đổi `ht.get(\"a\")` thành `ht.get(\"b\")` (key `\"b\"` không có trong Hashtable), đoạn code trên sẽ gặp chuyện gì?",
    "options": [
      "Ném NumberFormatException tại Integer.parseInt(null) và được catch đầu tiên bắt ⇒ in ra NFE!",
      "In ra AE!",
      "In ra NFE!",
      "In ra !"
    ],
    "answer": 0,
    "explain": "Rất hay bẫy nhầm thành NullPointerException! `ht.get(\"b\")` trả về `null`. Trong Java, `Integer.parseInt(null)` ném **`NumberFormatException`** (chứ không phải NPE!), nên nhánh `catch (NumberFormatException e)` bắt được và in `NFE!`.",
    "ref": "Chương 9 · Integer.parseInt(null) throws NumberFormatException"
  },
  {
    "id": "t10_67",
    "ch": 9,
    "kind": "code",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Trong định nghĩa một Checked Exception tùy biến `class AgeException extends Exception`, điều gì xảy ra nếu ta gọi `throw new AgeException(\"Tuoi am\");` mà không viết constructor nhận `String`?",
    "code": "class AgeException extends Exception {\n    // Không khai báo constructor nào\n}",
    "options": [
      "Java tự tạo cả constructor mặc định và constructor AgeException(String msg)",
      "Chạy bình thường nhưng msg bị mất",
      "Lỗi biên dịch vì Java chỉ tạo constructor mặc định không tham số AgeException() khi lớp không có constructor nào — bắt buộc phải tự viết `AgeException(String msg) { super(msg); }`",
      "Lỗi tại từ khóa extends Exception"
    ],
    "answer": 2,
    "explain": "Constructor KHÔNG được kế thừa từ `Exception`! Nếu lớp con không viết `AgeException(String msg) { super(msg); }`, trình biên dịch chỉ sinh constructor rỗng `AgeException()`, nên gọi `new AgeException(\"...\")` bị lỗi ngay.",
    "ref": "Chương 9 · Custom Exception Constructor"
  },
  {
    "id": "t10_68",
    "ch": 9,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Xét cơ chế Checked Exception trên cây kế thừa: `Base b = new Sub();` gọi `b.run()`. Nếu `Base.run()` khai báo `throws IOException` còn `Sub.run()` ghi đè KHÔNG `throws` gì, trình biên dịch yêu cầu gì trong `main()`?",
    "code": "class Base { void run() throws java.io.IOException {} }\nclass Sub extends Base { void run() {} }\npublic static void main(String[] args) {\n    Base b = new Sub();\n    b.run();\n}",
    "options": [
      "Lỗi biên dịch tại `b.run()` — trình biên dịch kiểm tra dựa trên Reference Type `Base` vốn có `throws IOException`, nên main() vẫn bắt buộc try-catch hoặc throws IOException!",
      "Biên dịch bình thường vì đối tượng thật Sub.run() không throws gì",
      "Chỉ lỗi lúc chạy",
      "Sub.run() không được phép bỏ throws của cha"
    ],
    "answer": 0,
    "explain": "Một lần nữa nguyên lý Reference Type quyết định ở lúc biên dịch! Vì `b` có kiểu tham chiếu là `Base`, trình biên dịch buộc người gọi `b.run()` phải xử lý `IOException` dù lúc chạy thực tế `Sub.run()` không ném lỗi.",
    "ref": "Chương 8 & 9 · Polymorphism + Checked Exception at Compile Time"
  },
  {
    "id": "t10_69",
    "ch": 9,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Tìm LỖI LOGIC trong đoạn code validate mật khẩu dùng `try-catch` dưới đây:",
    "code": "static boolean check(String pw) {\n    try {\n        if (pw.length() < 6) throw new IllegalArgumentException();\n        return true;\n    } catch (Exception e) {\n        return false;\n    } finally {\n        if (pw == null) return false;\n    }\n}",
    "options": [
      "Báo sai thành `true` khi `pw` hợp lệ",
      "Lỗi biên dịch vì không thể vừa có catch vừa có return trong finally",
      "Khi pw == null, ném NullPointerException ra ngoài hàm thay vì trả false",
      "Không sai logic nào — trả về false khi pw == null hoặc length < 6, true khi hợp lệ"
    ],
    "answer": 3,
    "explain": "Dù dùng `return` trong `finally` là thói quen xấu (nên tránh), truy vết thực tế: khi `pw == null`, `pw.length()` ném NPE → `catch(Exception)` bắt trả `false` → `finally` cũng trả `false`. Vậy nó trả `false` cho null và length < 6, `true` cho length >= 6.",
    "ref": "Chương 9 · Trace try-catch-finally logic"
  },
  {
    "id": "t10_70",
    "ch": 9,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Đoạn code `try-catch` trong vòng lặp `for` dưới đây in ra chuỗi nào?",
    "code": "String[] items = {\"10\", \"abc\", \"20\"};\nint sum = 0;\nfor (String s : items) {\n    try {\n        sum += Integer.parseInt(s);\n    } catch (NumberFormatException e) {\n        System.out.print(\"E\");\n        continue;\n    } finally {\n        System.out.print(\"F\");\n    }\n}\nSystem.out.print(sum);",
    "options": [
      "FEFF30 (vòng '10' in F; vòng 'abc' vào catch in E và gặp continue vẫn chạy finally in F; vòng '20' in F; cuối cùng in 30!)",
      "EF30",
      "FEF30",
      "E30"
    ],
    "answer": 0,
    "explain": "Truy vết từng vòng: s='10' → sum=10, finally in 'F'. s='abc' → catch in 'E', gặp `continue` vẫn BẮT BUỘC chạy `finally` trước khi sang vòng tiếp ⇒ in 'F'. s='20' → sum=30, finally in 'F'. Cuối cùng in 30 ⇒ `FEFF30`!",
    "ref": "Chương 9 · finally runs even with continue"
  },
  {
    "id": "t10_71",
    "ch": 3,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Sự khác biệt SIÊU TINH VI của vòng `for-each`: Mảng nguyên thủy vs Mảng đối tượng: Đoạn code sau in ra gì?",
    "code": "class Counter { int v = 1; }\nint[] nums = {1, 1};\nCounter[] cs = {new Counter(), new Counter()};\nfor (int n : nums) n = 9;\nfor (Counter c : cs) c.v = 9;\nSystem.out.println(nums[0] + \" \" + cs[0].v);",
    "options": [
      "1 1",
      "1 9 (for-each chép bản sao biến: gán n=9 không đổi mảng int, nhưng gọi c.v=9 lại sửa ĐƯỢC bên trong object trên Heap!)",
      "9 9",
      "9 1"
    ],
    "answer": 1,
    "explain": "Nhược điểm hay bị đánh đố của `for-each`: biến lặp `n` chỉ là bản sao giá trị → `n = 9` không làm đổi `nums[0]`. Còn `c` chứa bản sao địa chỉ trỏ cùng đối tượng trên Heap nên `c.v = 9` VẪN thay đổi dữ liệu trong đối tượng đó (chỉ `c = new Counter()` mới không đổi mảng)!",
    "ref": "Chương 3 · Bẫy sâu for-each (Primitive vs Object)"
  },
  {
    "id": "t10_72",
    "ch": 4,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Tìm LỖI LOGIC trong đoạn code xóa tất cả số chẵn khỏi `ArrayList<Integer>` dưới đây — kết quả thực tế còn lại gì?",
    "code": "ArrayList<Integer> list = new ArrayList<>(Arrays.asList(2, 4, 5, 6, 8));\nfor (int i = 0; i < list.size(); i++) {\n    if (list.get(i) % 2 == 0) list.remove(i);\n}\nSystem.out.println(list);",
    "options": [
      "[5]",
      "Ném ConcurrentModificationException",
      "[]",
      "[4, 5, 8] (lỗi logic trượt index: khi xóa i=0 thì số 4 tụt xuống index 0, nhưng i++ nhảy lên 1 nên bỏ sót 4 và tương tự bỏ sót 8!)"
    ],
    "answer": 3,
    "explain": "Lỗi logic số 1 khi xóa trong vòng for xuôi! Khi remove(0) xóa số 2, list còn [4,5,6,8]; i++ lên 1 kiểm tra số 5 (bỏ qua số 4!). Tiếp i=2 là số 6 bị xóa còn [4,5,8]; i++ lên 3 >= size(3) nên dừng ⇒ bỏ sót cả 4 và 8!",
    "ref": "Chương 4 · Lỗi logic trượt chỉ số khi xóa ArrayList/Vector"
  },
  {
    "id": "t10_73",
    "ch": 5,
    "kind": "code",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Dựa vào Note buổi giảng ('Chuỗi có phải là mảng không?'): Dòng code nào bị LỖI BIÊN DỊCH khi đếm chữ cái `'a'` trong `String s = \"Java\";`?",
    "code": "String s = \"Java\";\nchar c1 = s.charAt(1);  // (1)\nint len = s.length();   // (2)\nchar c2 = s[1];         // (3)\nint len2 = s.length;    // (4)",
    "options": [
      "Chỉ (1) và (2)",
      "Chỉ (4)",
      "Chỉ (3)",
      "Cả (3) và (4) — String là Object (dùng charAt() và length()), KHÔNG phải mảng trực tiếp (cấm dùng s[1] và s.length)"
    ],
    "answer": 3,
    "explain": "Bên trong String cất mảng ký tự, nhưng ở cú pháp Java thì String là một lớp Object bất biến: phải gọi `s.charAt(i)` và `s.length()`. Cả `s[1]` lẫn `s.length` đều lỗi biên dịch!",
    "ref": "Chương 5 & Note Đính Chính · String vs. char[]"
  },
  {
    "id": "t10_74",
    "ch": 5,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy nối chuỗi compile-time với biến `final String`: Đoạn code sau in ra kết quả nào?",
    "code": "String a = \"VKU_OOP\";\nString b1 = \"VKU_\";\nfinal String b2 = \"VKU_\";\nString c1 = b1 + \"OOP\";\nString c2 = b2 + \"OOP\";\nSystem.out.println((a == c1) + \" \" + (a == c2));",
    "options": [
      "false true (vì b2 là final nên b2+\"OOP\" gộp sẵn lúc biên dịch vào String Pool; còn b1 không final nên tạo object mới trên Heap lúc chạy!)",
      "true true",
      "false false",
      "true false"
    ],
    "answer": 0,
    "explain": "Do `b2` có từ khóa `final` và gán ngay literal, biểu thức `b2 + \"OOP\"` là hằng số biên dịch (compile-time constant) → trỏ cùng đối tượng `\"VKU_OOP\"` trong Pool (`true`). Còn `b1` thường cộng lúc runtime tạo chuỗi mới trên Heap (`false`).",
    "ref": "Chương 5 · String Pool với final constant vs runtime concat"
  },
  {
    "id": "t10_75",
    "ch": 6,
    "kind": "code",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Từ Note về `width, height` và từ khóa `this`: Tìm LỖI LOGIC trong lớp `Rectangle` dưới đây — kết quả in ra là gì?",
    "code": "class Rectangle {\n    int width = 5, height = 10;\n    Rectangle(int width, int height) {\n        width = width;\n        height = height;\n    }\n}\nRectangle r = new Rectangle(20, 30);\nSystem.out.println(r.width + \"x\" + r.height);",
    "options": [
      "20x30",
      "5x10 (Lỗi che khuất biến — quên `this.width = width;`, nên lệnh tự gán biến cục bộ vào chính nó và KHÔNG cập nhật thuộc tính trên Heap!)",
      "0x0",
      "Lỗi biên dịch vì trùng tên biến"
    ],
    "answer": 1,
    "explain": "Chính xác bài thầy giải minh họa màu xanh (biến lớp trên Heap) vs màu vàng (biến cục bộ trên Stack)! Thiếu `this.` khiến `width = width;` chỉ tự gán biến tham số cục bộ, giữ nguyên giá trị gốc `5x10`.",
    "ref": "Chương 6 & Note buổi giảng · Lỗi logic quên từ khóa this"
  },
  {
    "id": "t10_76",
    "ch": 7,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Tìm LỖI LOGIC của hàm `swap()` đối tượng trong Java (bẫy Pass-by-Value of Reference): Kết quả in ra là gì?",
    "code": "class Node { int v; Node(int v) { this.v = v; } }\nstatic void swap(Node x, Node y) {\n    Node tmp = x; x = y; y = tmp;\n}\npublic static void main(String[] args) {\n    Node a = new Node(1), b = new Node(2);\n    swap(a, b);\n    System.out.println(a.v + \" \" + b.v);\n}",
    "options": [
      "2 1",
      "2 2",
      "1 1",
      "1 2 (swap chỉ tráo đổi 2 bản sao tham chiếu x, y trên Stack frame của hàm swap(), hoàn toàn không đổi a và b trong main!)"
    ],
    "answer": 3,
    "explain": "Java luôn truyền tham trị (Pass-by-Value): `x` và `y` chỉ là bản sao địa chỉ trên Stack frame của hàm `swap`. Đổi `x` và `y` không hề làm đổi `a` và `b` trong `main` ⇒ vẫn in ra `1 2`!",
    "ref": "Chương 7 · Lỗi logic hàm swap() trong Java"
  },
  {
    "id": "t10_77",
    "ch": 1,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy ngắn mạch (`&&` / `||`) kết hợp toán tử tăng `++`: Đoạn code sau in ra kết quả nào?",
    "code": "int x = 1, y = 1, z = 1;\nif (++x > 1 || ++y > 1 && ++z > 1) {\n    System.out.println(x + \" \" + y + \" \" + z);\n}",
    "options": [
      "2 1 1 (vì `&&` ưu tiên cao hơn `||`, vế trái `++x > 1` là 2 > 1 = true nên ngắn mạch bỏ qua toàn bộ cụm sau dấu ||!)",
      "2 2 2",
      "2 2 1",
      "1 1 1"
    ],
    "answer": 0,
    "explain": "Do `&&` ưu tiên cao hơn `||`, biểu thức hiểu là `(++x > 1) || ((++y > 1) && (++z > 1))`. Vế trái `++x > 1` (x thành 2, 2 > 1 là `true`) ⇒ ngắn mạch `||` bỏ qua hết phần còn lại ⇒ `y` và `z` giữ nguyên 1! Kết quả: `2 1 1`.",
    "ref": "Chương 1 · Operator Precedence + Short-circuit"
  },
  {
    "id": "t10_78",
    "ch": 2,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy dấu ngoặc + `switch-case` có biểu thức tính toán và thiếu `break` sau `default`: Kết quả in ra là gì?",
    "code": "int k = 1;\nswitch (k + 1) {\n    case 1: System.out.print(\"A\");\n    default: System.out.print(\"D\");\n    case 3: System.out.print(\"C\"); break;\n    case 2: System.out.print(\"B\");\n}",
    "options": [
      "DC",
      "BDC",
      "B",
      "DCBA"
    ],
    "answer": 2,
    "explain": "`k + 1 = 2` → khớp chính xác `case 2:` ở dòng cuối cùng! Vì `case 2:` nằm cuối và không còn case nào bên dưới, nó chỉ in `B` rồi thoát switch (KHÔNG chạy vào `default`)!",
    "ref": "Chương 2 · Switch khớp case ở cuối"
  },
  {
    "id": "t10_79",
    "ch": 3,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Tìm LỖI LOGIC trong đoạn code tìm phần tử lớn nhất `max` của một mảng số âm toàn tập dưới đây:",
    "code": "int[] arr = {-5, -2, -9, -4};\nint max = 0;\nfor (int x : arr) {\n    if (x > max) max = x;\n}\nSystem.out.println(max);",
    "options": [
      "Lỗi logic: khởi tạo max = 0 nên mọi số âm đều < 0, kết quả bị in sai thành 0 (phải khởi tạo max = arr[0])!",
      "In ra đúng -2",
      "In ra -9",
      "Lỗi biên dịch vì arr toàn số âm"
    ],
    "answer": 0,
    "explain": "Lỗi logic kinh điển sinh viên hay mắc khi viết thuật toán tìm min/max: đặt `max = 0` thay vì `max = arr[0]` (hoặc `Integer.MIN_VALUE`) khiến mảng toàn số âm trả về kết quả sai `0` không có trong mảng!",
    "ref": "Chương 3 · Lỗi logic tìm Max với số âm"
  },
  {
    "id": "t10_80",
    "ch": 4,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy hiệu năng & kết quả của `Integer` AutoboxingCache ngoài khoảng `-128..127`: Đoạn code sau in ra gì?",
    "code": "Integer a = 127, b = 127;\nInteger c = 128, d = 128;\nSystem.out.println((a == b) + \" \" + (c == d) + \" \" + c.equals(d));",
    "options": [
      "true true true",
      "true false false",
      "false false true",
      "true false true"
    ],
    "answer": 3,
    "explain": "JVM giữ Integer Cache cho [-128..127] nên `127 == 127` dùng chung đối tượng (`true`), còn `128` tạo 2 đối tượng riêng nên `c == d` là `false` (dù `c.equals(d)` vẫn là `true`).",
    "ref": "Chương 4 · Integer Cache 127 vs 128"
  },
  {
    "id": "t10_81",
    "ch": 5,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Truy vết `String` & `StringBuilder` truyền vào phương thức: Kết quả in ra màn hình là gì?",
    "code": "static void mod(String s, StringBuilder sb) {\n    s = s + \"!\";\n    sb.append(\"!\");\n}\nString s = \"Hi\"; StringBuilder sb = new StringBuilder(\"Hi\");\nmod(s, sb);\nSystem.out.println(s + \"-\" + sb);",
    "options": [
      "Hi!-Hi!",
      "Hi-Hi!",
      "Hi!-Hi",
      "Hi-Hi"
    ],
    "answer": 1,
    "explain": "`String` bất biến và `s = s + \"!\"` chỉ gán lại biến tham số cục bộ `s` trên Stack → `s` ngoài main vẫn là `\"Hi\"`. Còn `sb.append(\"!\")` sửa trực tiếp nội dung đối tượng `StringBuilder` trên Heap → thành `\"Hi!\"` ⇒ in ra `Hi-Hi!`.",
    "ref": "Chương 5 · String Immutability vs StringBuilder Mutability"
  },
  {
    "id": "t10_82",
    "ch": 7,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy chọn hàm Overloading giữa `int`, `long`, `Integer`, và `int...` (varargs): Gọi `test(10)` chọn hàm nào?",
    "code": "static void test(Integer x) { System.out.print(\"1\"); }\nstatic void test(long x)    { System.out.print(\"2\"); }\nstatic void test(int... x)  { System.out.print(\"3\"); }\n// main: test(10);",
    "options": [
      "1 (Autoboxing ưu tiên trước)",
      "3 (Varargs)",
      "2 (Thứ tự ưu tiên Java: Exact match → Widening (int→long) → Autoboxing (int→Integer) → Varargs!)",
      "Lỗi biên dịch mơ hồ (ambiguous)"
    ],
    "answer": 2,
    "explain": "Thứ tự phân giải Overloading chuẩn JLS: (1) Khớp chính xác → (2) Ép kiểu mở rộng nguyên thủy (Widening: `int` → `long`) → (3) Đóng gói (Autoboxing: `int` → `Integer`) → (4) Varargs (`int...`). Vậy chọn `test(long)` in `2`!",
    "ref": "Chương 7 · Overload Resolution Priority"
  },
  {
    "id": "t10_83",
    "ch": 7,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Tiếp nối câu trên: Nếu chỉ có 2 hàm `test(Long x)` và `test(int... x)`, khi gọi `test(10)` sẽ xảy ra điều gì?",
    "code": "static void test(Long x)   { System.out.print(\"L\"); }\nstatic void test(int... x) { System.out.print(\"V\"); }\n// main: test(10);",
    "options": [
      "In ra L (ép int → long rồi box thành Long)",
      "In ra V (vì Java KHÔNG bao giờ vừa Widening vừa Box thành Long; nên chọn varargs int... !)",
      "Lỗi biên dịch vì không thể gọi hàm nào",
      "Lỗi ambiguous"
    ],
    "answer": 1,
    "explain": "Siêu bẫy JLS: Java cho phép Widen rồi mới Box? KHÔNG! `int` có thể box thành `Integer` (chứ KHÔNG thể widen thành `long` rồi box thành `Long`). Do đó `test(Long)` không nhận được `int 10`, nên JVM chọn `test(int...)` và in `V`!",
    "ref": "Chương 7 · Cannot Widen then Box trap"
  },
  {
    "id": "t10_84",
    "ch": 1,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy biểu thức `double` chia cho `0.0` và so sánh `NaN`: Đoạn code sau in ra gì?",
    "code": "double x = 0.0 / 0.0;\nSystem.out.println((x == x) + \" \" + Double.isNaN(x));",
    "options": [
      "Ném ArithmeticException",
      "true true",
      "false true (theo chuẩn IEEE 754, NaN KHÔNG bằng bất cứ thứ gì kể cả chính nó: x == x là false!)",
      "false false"
    ],
    "answer": 2,
    "explain": "`0.0 / 0.0` cho ra `Double.NaN` (Not a Number) chứ KHÔNG ném lỗi. Theo chuẩn số thực IEEE 754, mọi phép so sánh `==` với `NaN` đều trả về `false` (kể cả `NaN == NaN`), phải kiểm tra bằng `Double.isNaN(x)`!",
    "ref": "Chương 1 · IEEE 754 NaN Equality Trap"
  },
  {
    "id": "t10_85",
    "ch": 2,
    "kind": "code",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Tìm LỖI LOGIC trong đoạn code xét điểm học bổng dưới đây (khi nhập `gpa = 3.8`):",
    "code": "double gpa = 3.8;\nif (gpa >= 2.5) System.out.println(\"Kha\");\nelse if (gpa >= 3.2) System.out.println(\"Gioi\");\nelse if (gpa >= 3.6) System.out.println(\"Xuat sac\");",
    "options": [
      "In ra Xuat sac",
      "In ra Kha Gioi Xuat sac",
      "Lỗi logic đảo ngược điều kiện: gpa = 3.8 thỏa ngay nhánh đầu tiên `>= 2.5` nên in sai thành \"Kha\" và thoát luôn khỏi chuỗi else-if!",
      "Lỗi biên dịch vì thiếu nhánh else"
    ],
    "answer": 2,
    "explain": "Trong thang `if - else if`, điều kiện chặt/cao nhất (`>= 3.6`) bắt buộc phải đặt ở trên cùng; đặt `>= 2.5` lên đầu sẽ nuốt hết mọi giá trị lớn hơn 2.5.",
    "ref": "Chương 2 · Lỗi logic thứ tự if-else-if"
  },
  {
    "id": "t10_86",
    "ch": 6,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy `static` variable khởi tạo trước `static` method hay `static block`? Kết quả in ra của đoạn code sau là gì?",
    "code": "class Test {\n    static int x = init();\n    static { x += 5; }\n    static int init() { return 10; }\n    public static void main(String[] args) { System.out.println(x); }\n}",
    "options": [
      "10",
      "5",
      "15 (các khai báo static field và static block chạy tuần tự từ trên xuống dưới theo đúng vị trí xuất hiện trong file!)",
      "Lỗi biên dịch vì dùng init() trước khi định nghĩa"
    ],
    "answer": 2,
    "explain": "Khi JVM nạp lớp `Test`, các lệnh khởi tạo `static` chạy lần lượt theo thứ tự xuất hiện từ trên xuống dưới: `x = init()` gán `10`, ngay sau đó khối `static { x += 5; }` cộng thêm 5 ⇒ `15`!",
    "ref": "Chương 6 · Thứ tự static field & static block"
  },
  {
    "id": "t10_87",
    "ch": 6,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Thử đảo ngược thứ tự hai dòng `static` ở câu trên: Kết quả in ra bây giờ là bao nhiêu?",
    "code": "class Test {\n    static { x = 5; }\n    static int x = 10;\n    public static void main(String[] args) { System.out.println(x); }\n}",
    "options": [
      "5",
      "Lỗi biên dịch: illegal forward reference",
      "15",
      "10 (static block gán x = 5 trước, sau đó dòng khai báo `static int x = 10` bên dưới chạy tiếp và ghi đè thành 10!)"
    ],
    "answer": 3,
    "explain": "Siêu tinh vi! Bên trong `static block` được phép GÁN (write) cho biến static khai báo phía dưới nó (`x = 5`), sau đó bộ khởi tạo `static int x = 10` chạy nối tiếp ghi đè thành `10` (lưu ý chỉ ĐỌC trực tiếp phía trước khi khai báo mới bị lỗi `illegal forward reference`).",
    "ref": "Chương 6 · Forward assignment trong static block"
  },
  {
    "id": "t10_88",
    "ch": 7,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Đoạn code Đệ quy có biến cập nhật hậu tố `n--` (lỗi logic cực hiểm): Chuyện gì xảy ra khi gọi `printDown(3)`?",
    "code": "static void printDown(int n) {\n    if (n <= 0) return;\n    System.out.print(n);\n    printDown(n--);\n}",
    "options": [
      "In ra 321",
      "In ra 3210",
      "In vô hạn số 3 cho đến khi nổ StackOverflowError (vì `n--` truyền giá trị CŨ là 3 vào đệ quy trước rồi mới giảm bản cục bộ!)",
      "In ra 33"
    ],
    "answer": 2,
    "explain": "Lỗi logic chết người! `printDown(n--)` lấy giá trị hiện tại `3` truyền cho lời gọi đệ quy tiếp theo (nên lời gọi con lại nhận `n = 3`), dẫn đến đệ quy vô tận và ném `StackOverflowError`! Phải sửa thành `n - 1` hoặc `--n`.",
    "ref": "Chương 7 · Lỗi logic n-- trong đệ quy"
  },
  {
    "id": "t10_89",
    "ch": 4,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy kiểm tra `ArrayStoreException` (mảng trong Java là covariant lúc chạy!): Đoạn code sau lỗi ở bước nào?",
    "code": "Object[] arr = new String[3];\narr[0] = \"Hello\";     // (1)\narr[1] = 123;         // (2)",
    "options": [
      "Lỗi biên dịch ở dòng Object[] arr = new String[3]",
      "Dòng (1) chạy bình thường; dòng (2) biên dịch qua nhưng ném ArrayStoreException lúc chạy!",
      "Cả (1) và (2) đều chạy bình thường",
      "Dòng (2) ném ClassCastException lúc chạy"
    ],
    "answer": 1,
    "explain": "Trong Java, `String[]` là con của `Object[]` (array covariance). Trình biên dịch thấy `arr` kiểu `Object[]` nên cho phép gán `123` (boxed Integer), nhưng khi chạy JVM kiểm tra kiểu mảng thật trên Heap là `String[]` và ném `ArrayStoreException`!",
    "ref": "Chương 4 · Array Covariance & ArrayStoreException"
  },
  {
    "id": "t10_90",
    "ch": 1,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Tổng hợp toán tử + kiểu `char` + nối chuỗi + ngoặc: Đoạn code sau in ra chính xác chuỗi nào?",
    "code": "System.out.println('A' + 'B' + \"C\" + ('A' + 1));",
    "options": [
      "131C66 (cộng hai char 'A' + 'B' = 65 + 66 = 131 thành int trước khi gặp chuỗi \"C\"; trong ngoặc 'A' + 1 = 66!)",
      "ABC66",
      "ABC651",
      "131CB"
    ],
    "answer": 0,
    "explain": "Truy vết từng bước từ trái sang phải: `'A' + 'B'` (cả 2 đều là char nên nâng lên int) = `65 + 66 = 131`; nối chuỗi `131 + \"C\"` → `\"131C\"`; cuối cùng trong ngoặc `('A' + 1) = 65 + 1 = 66` nối tiếp → `\"131C66\"`!",
    "ref": "Chương 1 · Tổng hợp ép kiểu char & nối chuỗi"
  },
  {
    "id": "t10_91",
    "ch": 6,
    "kind": "theory",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Theo Note buổi giảng về 2 loại Method trong Class (`return` vs `void`), phát biểu nào sau đây SAI?",
    "options": [
      "Phương thức `void` vẫn được dùng lệnh `return;` trống để thoát sớm",
      "Phương thức có kiểu trả về khác `void` bắt buộc mọi nhánh rẽ đều phải có lệnh `return` đúng kiểu",
      "Constructor không có kiểu trả về (kể cả `void`)",
      "Phương thức `void` có thể được gọi trực tiếp bên trong `System.out.println(obj.voidMethod());`"
    ],
    "answer": 3,
    "explain": "Gọi một hàm `void` bên trong `System.out.println(...)` gây LỖI BIÊN DỊCH vì hàm `void` không trả về bất kỳ giá trị nào để in!",
    "ref": "Chương 6 & Note giảng · Method return vs void"
  },
  {
    "id": "t10_92",
    "ch": 6,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Xét bài `Point3D point1, point2;` trong Note buổi giảng: Nếu viết `Point3D p1; System.out.println(p1);` bên trong `main()`, chuyện gì xảy ra?",
    "code": "public static void main(String[] args) {\n    Point3D p1;\n    System.out.println(p1);\n}",
    "options": [
      "In ra null",
      "Ném NullPointerException lúc chạy",
      "Tự động tạo đối tượng Point3D(0,0,0) trên Heap",
      "Lỗi biên dịch vì biến tham chiếu cục bộ `p1` trên Stack chưa được khởi tạo (chưa gán `null` hoặc `new Point3D(...)`)"
    ],
    "answer": 3,
    "explain": "Biến cục bộ (kể cả biến tham chiếu đối tượng `p1`) trên Stack KHÔNG có giá trị mặc định `null` như thuộc tính instance → sử dụng trước khi gán bị trình biên dịch chặn lỗi ngay!",
    "ref": "Chương 6 & Note giảng · Point3D trên Stack"
  },
  {
    "id": "t10_93",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Theo Note giảng về quan hệ kế thừa (1 cha nhiều con / 1 con nhiều interface): Khai báo lớp nào sau đây HỢP LỆ trong Java?",
    "options": [
      "class C extends A implements I1, I2 {}",
      "class C extends A, B {}",
      "interface I3 implements I1, I2 {}",
      "class C implements A extends I1 {}"
    ],
    "answer": 0,
    "explain": "Java chỉ cho 1 lớp con `extends` tối đa 1 lớp cha nhưng được `implements` nhiều interface cùng lúc, và từ khóa `extends` bắt buộc đứng trước `implements`.",
    "ref": "Chương 8 & Note giảng · Đơn kế thừa lớp & Đa kế thừa Interface"
  },
  {
    "id": "t10_94",
    "ch": 3,
    "kind": "theory",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Theo Note buổi giảng về vòng lặp `for-each`: Trường hợp nào dưới đây là NHƯỢC ĐIỂM khiến ta KHÔNG THỂ dùng `for-each`?",
    "options": [
      "Chỉ cần đọc và tính tổng các phần tử trong mảng",
      "Cần in toàn bộ các đối tượng trong một `Vector`",
      "Cần duyệt ngược từ cuối mảng về đầu hoặc cần biết chỉ số index để cập nhật trực tiếp mảng `int[]`",
      "Cần duyệt các phần tử `Map.Entry` của `ht.entrySet()`"
    ],
    "answer": 2,
    "explain": "`for-each` luôn duyệt xuôi từ đầu đến cuối, không cung cấp chỉ số `index`, không sửa trực tiếp phần tử mảng nguyên thủy và không cho phép xóa phần tử khỏi Collection khi đang duyệt.",
    "ref": "Chương 3 & Note giảng · Ưu & Nhược điểm for-each"
  },
  {
    "id": "t10_95",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "So sánh tốc độ & đồng bộ giữa `Vector` và `ArrayList` trong thực tế: Đoạn code nào bị LỖI BIÊN DỊCH?",
    "code": "ArrayList<String> a = new ArrayList<>();\nVector<String> v = new Vector<>();\nIterator<String> it1 = a.iterator();      // (1)\nEnumeration<String> en1 = v.elements();   // (2)\nEnumeration<String> en2 = a.elements();   // (3)",
    "options": [
      "Chỉ dòng (2)",
      "Chỉ dòng (3) — ArrayList KHÔNG có phương thức elements() (chỉ Vector hỗ trợ Enumeration!)",
      "Cả (1) và (2)",
      "Cả 3 dòng đều biên dịch thành công"
    ],
    "answer": 1,
    "explain": "Đúng theo ảnh chụp Note buổi giảng: `Vector` hỗ trợ cả `Enumeration` (`elements()`) lẫn `Iterator`; còn `ArrayList` CHỈ hỗ trợ `Iterator` và `ListIterator`, không có `elements()`.",
    "ref": "Chương 10 & Note giảng · Vector vs ArrayList Traversal"
  },
  {
    "id": "t10_96",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Đoạn code duyệt `Hashtable` làm từ điển Anh–Việt dùng `Map.Entry` dưới đây có lỗi gì không và kết quả in ra tổng số mục bằng bao nhiêu?",
    "code": "Hashtable<String, String> dict = new Hashtable<>();\ndict.put(\"cat\", \"meo\");\ndict.put(\"dog\", \"cho\");\ndict.put(\"cat\", \"con meo\");\nint count = 0;\nfor (Map.Entry<String, String> e : dict.entrySet()) count++;\nSystem.out.println(count + \"-\" + dict.get(\"cat\"));",
    "options": [
      "3-meo",
      "3-con meo",
      "2-con meo (key 'cat' bị trùng nên ghi đè value cũ 'meo' thành 'con meo', tổng chỉ có 2 cặp Key-Value!)",
      "Lỗi biên dịch vì không được put trùng key"
    ],
    "answer": 2,
    "explain": "Trong bảng băm (`Hashtable`/`HashMap`), mỗi Key là duy nhất. Gọi `put(\"cat\", \"con meo\")` sẽ ghi đè giá trị cũ của key `\"cat\"` nên kích thước vẫn là `2` và giá trị mới là `con meo`.",
    "ref": "Chương 10 & Note giảng · Hashtable put() & duplicate key"
  },
  {
    "id": "t10_97",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Truy vết lỗi `Hashtable.put(null, \"x\")`: Chuyện gì xảy ra khi đặt vào trong khối `try` có 2 nhánh `catch` sau?",
    "code": "Hashtable<String, String> ht = new Hashtable<>();\ntry {\n    ht.put(null, \"Java\");\n    System.out.print(\"OK\");\n} catch (IllegalArgumentException e) {\n    System.out.print(\"IAE\");\n} catch (NullPointerException e) {\n    System.out.print(\"NPE\");\n}",
    "options": [
      "OK",
      "IAE",
      "Lỗi biên dịch vì key không thể truyền null",
      "NPE (`Hashtable` ném `NullPointerException` khi key hoặc value bằng null!)"
    ],
    "answer": 3,
    "explain": "`Hashtable.put` kiểm tra `value == null` hoặc gọi `key.hashCode()` khiến cả hai trường hợp `null` đều ném `NullPointerException` → bắt ở catch thứ 2 và in `NPE`.",
    "ref": "Chương 10 & 9 · Hashtable null key in try-catch"
  },
  {
    "id": "t10_98",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Một lớp `Book implements Comparable<Book>` cần sắp xếp tăng dần theo `price`, nếu `price` bằng nhau thì sắp xếp tăng dần theo `title` (A–Z). Đoạn `compareTo` nào ĐÚNG CHUẨN?",
    "options": [
      "return this.title.compareTo(o.title);",
      "return (int)(this.price - o.price);",
      "int c = Double.compare(this.price, o.price); return (c != 0) ? c : this.title.compareTo(o.title);",
      "return Double.compare(o.price, this.price);"
    ],
    "answer": 2,
    "explain": "So sánh tiêu chí chính `price` bằng `Double.compare` trước; chỉ khi kết quả `c == 0` (bằng giá) mới so sánh tiếp tiêu chí phụ `this.title.compareTo(o.title)`!",
    "ref": "Chuyên đề 12 · Multi-field Comparable.compareTo"
  },
  {
    "id": "t10_99",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy kiểm tra Reference Type vs Object Type trong mảng đa hình: Đoạn code sau in ra kết quả nào?",
    "code": "abstract class Shape { abstract String type(); }\nclass Circle extends Shape { String type() { return \"C\"; } }\nclass Rect extends Shape   { String type() { return \"R\"; } }\nShape[] list = { new Circle(), new Rect(), new Circle() };\nfor (Shape s : list) System.out.print(s.type());",
    "options": [
      "Lỗi biên dịch vì không thể tạo mảng `Shape[]` của lớp abstract",
      "CRC (đa hình runtime gọi đúng bản ghi đè theo từng Object Type thật trong mảng Reference Type `Shape[]`!)",
      "SSS",
      "Ném InstantiationException lúc chạy"
    ],
    "answer": 1,
    "explain": "Tuy không thể viết `new Shape()`, nhưng hoàn toàn hợp lệ khi tạo MẢNG kiểu tham chiếu `Shape[]` chứa các đối tượng lớp con `new Circle()`, `new Rect()` — đây chính là minh họa đẹp nhất của Đa hình + Tính mở rộng của Trừu tượng!",
    "ref": "Chương 8 & Note giảng · Polymorphic Array of Abstract Class"
  },
  {
    "id": "t10_100",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy Overriding có `public` vs `protected` vs `default` khi kế thừa giữa 2 class: Trường hợp nào dưới đây HỢP LỆ (được phép mở rộng quyền truy cập)?",
    "code": "class Parent {\n    protected void display() {}\n}\n// Trong class Child extends Parent:",
    "options": [
      "public void display() {} (MỞ RỘNG từ protected lên public — hoàn toàn hợp lệ!)",
      "private void display() {} (hạ xuống private)",
      "void display() {} (hạ xuống default)",
      "Chỉ được giữ nguyên protected, cấm đổi sang public"
    ],
    "answer": 0,
    "explain": "Luật Overriding: Lớp con KHÔNG được thu hẹp quyền truy cập, nhưng ĐƯỢC PHÉP mở rộng hơn lớp cha (`default` → `protected` → `public`).",
    "ref": "Chương 8 · Widening Access Modifier in Overriding"
  },
  {
    "id": "t10_101",
    "ch": 8,
    "kind": "theory",
    "diff": "medium",
    "tier": "10pt",
    "prompt": "Một lớp `abstract class Vehicle` KHÔNG chứa bất kỳ phương thức `abstract` nào bên trong. Điều đó có hợp lệ không, và ta có thể gọi `new Vehicle()` không?",
    "options": [
      "Lỗi biên dịch — abstract class bắt buộc phải có ít nhất 1 phương thức abstract",
      "Hoàn toàn hợp lệ (abstract class có thể có 0 phương thức abstract), và VẪN KHÔNG thể gọi `new Vehicle()` trực tiếp!",
      "Hợp lệ và cho phép gọi `new Vehicle()` bình thường",
      "Java tự động xóa từ khóa abstract"
    ],
    "answer": 1,
    "explain": "Ngược lại mới bắt buộc: có 1 phương thức `abstract` thì lớp bắt buộc là `abstract`; còn 1 `abstract class` hoàn toàn có thể không chứa phương thức `abstract` nào (mục đích chỉ để chặn không cho `new` trực tiếp, ép phải kế thừa).",
    "ref": "Chương 8 · Abstract Class with 0 Abstract Methods"
  },
  {
    "id": "t10_102",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Bẫy thiết kế Interface kế thừa Interface: Nếu `interface A { void m1(); }` và `interface B extends A { void m2(); }`, một lớp thường `class Impl implements B` phải làm gì?",
    "options": [
      "Chỉ cần override m2()",
      "Phải viết `class Impl extends B`",
      "Lỗi biên dịch vì interface không được extends interface khác",
      "Bắt buộc override CẢ `public void m1()` VÀ `public void m2()` (hoặc khai báo Impl là abstract)"
    ],
    "answer": 3,
    "explain": "Interface kế thừa interface bằng từ khóa `extends` (`interface B extends A`). Do đó lớp cụ thể `Impl implements B` phải cài đặt toàn bộ phương thức trừu tượng của cả `B` lẫn `A` (với modifier `public`).",
    "ref": "Chương 8 · Interface Extending Interface"
  },
  {
    "id": "t10_103",
    "ch": 5,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Tìm LỖI LOGIC trong đoạn code đảo ngược chuỗi dùng `charAt(i)` dưới đây — kết quả in ra bị sai như thế nào?",
    "code": "String s = \"OOP\";\nString rev = \"\";\nfor (int i = s.length(); i >= 0; i--) {\n    rev += s.charAt(i);\n}\nSystem.out.println(rev);",
    "options": [
      "In ra đúng POO",
      "In ra OOP",
      "Ném StringIndexOutOfBoundsException ngay lượt đầu vì `i` bắt đầu từ `s.length()` (3) thay vì `s.length() - 1` (2)!",
      "Lỗi biên dịch vì String không hỗ trợ +="
    ],
    "answer": 2,
    "explain": "Lỗi biên chỉ số (off-by-one) kinh điển khi duyệt ngược chuỗi! Chỉ số hợp lệ của `\"OOP\"` là `0, 1, 2`; bắt đầu `i = s.length()` (bằng 3) khiến `s.charAt(3)` ném ngay `StringIndexOutOfBoundsException`.",
    "ref": "Chương 5 · Lỗi logic off-by-one với charAt(i)"
  },
  {
    "id": "t10_104",
    "ch": 9,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Truy vết `try-catch` nhiều `catch` kết hợp ép kiểu `Downcasting`: Đoạn code sau in ra gì?",
    "code": "Object obj = \"123a\";\ntry {\n    Integer num = (Integer) obj;\n    System.out.print(num);\n} catch (NumberFormatException e) {\n    System.out.print(\"NFE\");\n} catch (ClassCastException e) {\n    System.out.print(\"CCE\");\n} catch (Exception e) {\n    System.out.print(\"EX\");\n}",
    "options": [
      "NFE",
      "CCE (ép trực tiếp đối tượng String sang Integer ném `ClassCastException`, KHÔNG phải `NumberFormatException`!)",
      "EX",
      "123"
    ],
    "answer": 1,
    "explain": "`Integer.parseInt(\"123a\")` mới ném `NumberFormatException`. Còn ép kiểu trực tiếp `(Integer) obj` khi `obj` là `String` sẽ ném **`ClassCastException`** → in `CCE`!",
    "ref": "Chương 9 · ClassCastException vs NumberFormatException"
  },
  {
    "id": "t10_105",
    "ch": 12,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Đoạn code kết hợp `Vector` + `Collections.sort` + `Comparable`: Kết quả in ra màn hình là gì?",
    "code": "Vector<String> v = new Vector<>();\nv.add(\"Banana\"); v.add(\"apple\"); v.add(\"Cherry\");\nCollections.sort(v);\nSystem.out.println(v);",
    "options": [
      "[apple, Banana, Cherry]",
      "[Cherry, Banana, apple]",
      "[Banana, Cherry, apple] (`String.compareTo` so theo mã Unicode/ASCII: chữ HOA 'B'=66, 'C'=67 đứng TRƯỚC chữ thường 'a'=97!)",
      "Lỗi biên dịch vì Collections.sort không nhận Vector"
    ],
    "answer": 2,
    "explain": "Hai điểm hay: (1) `Vector` implements `List` nên dùng được `Collections.sort(v)`. (2) `String.compareTo` phân biệt hoa–thường theo mã ASCII: `'A'..'Z'` (65..90) luôn nhỏ hơn `'a'..'z'` (97..122) ⇒ `[Banana, Cherry, apple]`!",
    "ref": "Chương 10 & 5 · Vector + String Comparable ASCII Trap"
  },
  {
    "id": "t10_106",
    "ch": 6,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Truy vết bộ nhớ Stack/Heap với chuỗi gọi `this(...)` và gán biến: Đoạn code sau in ra gì?",
    "code": "class Counter {\n    int a = 1;\n    Counter() { this(5); a += 2; }\n    Counter(int a) { this.a = a * 2; }\n}\nSystem.out.println(new Counter().a);",
    "options": [
      "1",
      "10",
      "7",
      "12 (`new Counter()` gọi `this(5)` gán `this.a = 10`, quay về chạy `a += 2` thành `12`!)"
    ],
    "answer": 3,
    "explain": "`new Counter()` chạy `this(5)` trước (khởi tạo `a = 1`, rồi `this.a = 5 * 2 = 10`), sau đó quay lại chạy tiếp phần thân của `Counter()` là `a += 2` ⇒ `12`.",
    "ref": "Chương 6 · Constructor Chaining Execution Trace"
  },
  {
    "id": "t10_107",
    "ch": 7,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Tìm LỖI LOGIC trong hàm `equals()` tự viết ở lớp `Point` dưới đây khi dùng với `ArrayList.contains()` hoặc `Hashtable`:",
    "code": "class Point {\n    int x, y;\n    Point(int x, int y) { this.x = x; this.y = y; }\n    public boolean equals(Point o) { // Chú ý kiểu tham số!\n        return this.x == o.x && this.y == o.y;\n    }\n}\nArrayList<Point> list = new ArrayList<>();\nlist.add(new Point(1, 2));\nSystem.out.println(list.contains(new Point(1, 2)));",
    "options": [
      "In ra false! (Lỗi logic: `equals(Point)` là OVERLOADING chứ KHÔNG phải OVERRIDING `Object.equals(Object)`, nên `ArrayList.contains()` gọi `Object.equals(Object)` so sánh địa chỉ ⇒ false!)",
      "In ra true",
      "Lỗi biên dịch",
      "Ném ClassCastException"
    ],
    "answer": 0,
    "explain": "Bẫy 10 điểm đẳng cấp nhất giữa Overloading & Overriding! `ArrayList.contains()` gọi `Object.equals(Object)`. Vì viết tham số `(Point o)` thay vì `(Object o)`, bạn chỉ tạo ra 1 hàm OVERLOAD riêng chứ KHÔNG override `Object.equals` ⇒ so sánh địa chỉ trả về `false`! (Luôn gắn `@Override` để compiler bắt ngay lỗi này).",
    "ref": "Chương 7 & 8 · Lỗi Overload equals(Point) thay vì Override equals(Object)"
  },
  {
    "id": "t10_108",
    "ch": 12,
    "kind": "theory",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Khi sử dụng một lớp tự tạo (như `Point`) làm **KEY** trong `Hashtable<Point, String>` (hoặc `HashMap`), ta bắt buộc phải override cặp phương thức nào của `Object` để tra cứu đúng theo nội dung?",
    "options": [
      "toString() và clone()",
      "hashCode() và equals(Object)",
      "compareTo() và finalize()",
      "Chỉ cần override toString()"
    ],
    "answer": 1,
    "explain": "Bảng băm (`Hashtable`/`HashMap`) dùng `hashCode()` để tìm ngăn (bucket) và `equals(Object)` để so khớp khóa trong ngăn đó. Thiếu 1 trong 2 hàm này sẽ làm `ht.get(new Point(1, 2))` trả về `null` dù khóa cùng tọa độ đã được `put`!",
    "ref": "Chuyên đề 12 · Hashtable Key Contract (hashCode & equals)"
  },
  {
    "id": "t10_109",
    "ch": 8,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Truy vết đa hình với `super` trong chuỗi 3 lớp `G → P → C`: Kết quả in ra là gì?",
    "code": "class G { String msg() { return \"G\"; } }\nclass P extends G { String msg() { return super.msg() + \"P\"; } }\nclass C extends P { String msg() { return super.msg() + \"C\"; } }\nG x = new C();\nSystem.out.println(x.msg());",
    "options": [
      "GPC",
      "C",
      "G",
      "CPG"
    ],
    "answer": 0,
    "explain": "`x` trỏ tới `C` → `C.msg()` gọi `super.msg()` (`P.msg()`) → `P.msg()` gọi `super.msg()` (`G.msg()` trả `\"G\"`) → nối `\"P\"` thành `\"GP\"` → về `C` nối `\"C\"` thành `\"GPC\"`.",
    "ref": "Chương 8 · Chained super.method() Trace"
  },
  {
    "id": "t10_110",
    "ch": 9,
    "kind": "code",
    "diff": "hard",
    "tier": "10pt",
    "prompt": "Truy vết lỗi logic cực khó: Khối `try` có `return` trong hàm `f()` và `catch` không chạy, nhưng `finally` lại sửa biến `int[] a`: Hàm trả về giá trị nào?",
    "code": "static int f() {\n    int[] a = {5};\n    try {\n        return a[0];\n    } finally {\n        a[0] = 99;\n    }\n}",
    "options": [
      "5 (`return a[0]` đánh giá lấy ra giá trị NGUYÊN THỦY `5` trước khi chạy `finally`, nên gán `a[0] = 99` trong `finally` KHÔNG đổi giá trị 5 đã chụp!)",
      "99",
      "0",
      "Lỗi biên dịch"
    ],
    "answer": 0,
    "explain": "Đỉnh cao phân biệt kiểu trả về `int` vs `int[]`: Hàm `f()` trả về `int`, nên `return a[0]` đọc ngay con số nguyên thủy `5` cất vào slot trả về trước khi chạy `finally` → `a[0] = 99` sửa mảng trên Heap nhưng kết quả hàm vẫn trả về `5`! (Nếu hàm trả về `int[]` thì `f()[0]` mới là `99`!).",
    "ref": "Chương 9 · return a[0] (primitive) vs return a (array ref) in try-finally"
  }
];
