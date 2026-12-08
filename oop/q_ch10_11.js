/* ==========================================================================
   Java OOP Exam Studio — 80 Câu Mới: Chương 10 (GUI - 30 câu) & Chương 11 (JDBC - 50 câu)
   Bám sát 100% BG_Java_Chuong10_LapTrinhGiaoDien_new.pdf & BG_Java_Chuong11_Lap_trinh_JDBC_new.pdf
   ========================================================================== */

window.OOP_Q_CH10_11 = [
  // ==================== CHƯƠNG 10: LẬP TRÌNH GIAO DIỆN (30 CÂU) ====================
  {
    id: "c10_01", ch: 10, kind: "theory", diff: "easy",
    prompt: "Trong Java, AWT là viết tắt của cụm từ nào và nằm trong package nào?",
    options: [
      "Abstract Window Toolkit — gói java.awt",
      "Application Web Toolkit — gói javax.swing",
      "Advanced Widget Tool — gói java.sql",
      "Automatic Window Template — gói java.util"
    ],
    answer: 0,
    explain: "Slide 4 Chương 10: AWT (Abstract Window Toolkit) là tập API lập trình GUI nằm trong gói java.awt.",
    ref: "Chương 10 · Slide 4 (AWT)"
  },
  {
    id: "c10_02", ch: 10, kind: "theory", diff: "easy",
    prompt: "Đặc điểm nổi bật về tính nền tảng của các thành phần trong AWT (`java.awt`) so với Swing (`javax.swing`) là gì?",
    options: [
      "AWT độc lập hệ điều hành; Swing phụ thuộc hệ điều hành",
      "AWT phụ thuộc hệ điều hành (hiển thị khác nhau theo HĐH); Swing độc lập hệ điều hành",
      "Cả AWT và Swing đều chỉ chạy trên Windows",
      "AWT chỉ dùng cho Web; Swing chỉ dùng cho Console"
    ],
    answer: 1,
    explain: "Slide 4 & Slide 17: Thành phần AWT phụ thuộc hệ điều hành (heavyweight); Swing ra đời khắc phục điều đó bằng các thành phần độc lập nền tảng (lightweight).",
    ref: "Chương 10 · Slide 4, 17"
  },
  {
    id: "c10_03", ch: 10, kind: "theory", diff: "medium",
    prompt: "Theo Slide 17 Chương 10, mối quan hệ giữa Swing (`javax.swing`) và AWT (`java.awt`) là gì?",
    options: [
      "Swing thay thế hoàn toàn và xóa bỏ AWT khỏi Java",
      "Swing là một phần của JFC, phát triển bổ sung (KHÔNG thay thế) AWT và chứa nhiều thành phần hơn",
      "AWT là lớp con của Swing",
      "Swing không dùng được các Layout Manager hay gói sự kiện của AWT"
    ],
    answer: 1,
    explain: "Slide 17 nhấn mạnh: SWING là một phần của Java Foundation Classes (JFC), phát triển bổ sung (KHÔNG thay thế) AWT và vẫn dùng chung Layout Manager & java.awt.event.",
    ref: "Chương 10 · Slide 17 (Swing)"
  },
  {
    id: "c10_04", ch: 10, kind: "theory", diff: "easy",
    prompt: "Theo cây phân cấp AWT trên Slide 5, lớp nào là lớp cha trực tiếp của cả `Window` và `Panel`?",
    options: ["Frame", "Dialog", "Container", "Button"],
    answer: 2,
    explain: "Slide 5: Object → Component → Container. Từ Container phân 2 nhánh: Window (Frame, Dialog) và Panel (Applet).",
    ref: "Chương 10 · Slide 5 (Cây phân cấp AWT)"
  },
  {
    id: "c10_05", ch: 10, kind: "theory", diff: "easy",
    prompt: "Trong cây phân cấp AWT (Slide 5), hai lớp con trực tiếp của `Window` là gì?",
    options: ["Panel và Applet", "Button và Label", "List và Choice", "Frame và Dialog"],
    answer: 3,
    explain: "Slide 5: Nhánh Window gồm Frame và Dialog; nhánh Panel gồm Applet.",
    ref: "Chương 10 · Slide 5"
  },
  {
    id: "c10_06", ch: 10, kind: "theory", diff: "medium",
    prompt: "Phân biệt `Panel` và `Dialog` theo bảng tóm tắt trên Slide 10 Chương 10:",
    options: [
      "Panel chứa các thành phần khác (KHÔNG có đường biên và title); Dialog tạo cửa sổ CÓ đường biên và tiêu đề",
      "Panel có tiêu đề và đường biên; Dialog không có",
      "Panel không chứa được Button; Dialog không chứa được TextField",
      "Cả Panel và Dialog đều không phải là Container"
    ],
    answer: 0,
    explain: "Slide 10: Panel không có đường biên và title; Dialog tạo ra cửa sổ có đường biên và tiêu đề.",
    ref: "Chương 10 · Slide 10"
  },
  {
    id: "c10_07", ch: 10, kind: "theory", diff: "medium",
    prompt: "Theo Slide 8 Chương 10, hai tính chất đặc trưng của đối tượng `Label` là gì?",
    options: [
      "Cho phép người dùng gõ sửa văn bản và phát sinh sự kiện khi click",
      "Chỉ đọc khi hiển thị (read-only) và KHÔNG tạo ra sự kiện khi bị tác động",
      "Chỉ dùng để hiển thị ảnh động",
      "Bắt buộc phải đi kèm Scrollbar"
    ],
    answer: 1,
    explain: "Slide 8: Label chỉ đọc khi thể hiện và không tạo ra sự kiện khi bị tác động.",
    ref: "Chương 10 · Slide 8 (Label)"
  },
  {
    id: "c10_08", ch: 10, kind: "theory", diff: "easy",
    prompt: "Theo Slide 7, lớp `java.awt.Button` có các hàm dựng (Constructor) nào sau đây?",
    options: [
      "Chỉ duy nhất Button(int width, int height)",
      "Button(String text, int alignment) và Button(int columns)",
      "Button() (nhãn trống) và Button(String text) (nhãn cho trước)",
      "Button không có constructor công khai"
    ],
    answer: 2,
    explain: "Slide 7: Button có 2 hàm dựng là Button() và Button(String text).",
    ref: "Chương 10 · Slide 7 (Button)"
  },
  {
    id: "c10_09", ch: 10, kind: "theory", diff: "medium",
    prompt: "Theo Slide 9, lớp `java.awt.TextField` cho phép nhập bao nhiêu dòng và có bao nhiêu hàm dựng được liệt kê trên slide?",
    options: [
      "Nhập nhiều dòng, có 1 hàm dựng",
      "Chỉ đọc không sửa được, có 2 hàm dựng",
      "Nhập tối đa 2 dòng, có 3 hàm dựng",
      "Nhập vào 1 dòng có thể chỉnh sửa; có 4 hàm dựng: (), (String), (int), (String, int)"
    ],
    answer: 3,
    explain: "Slide 9: TextField cho nhập 1 dòng và chỉnh sửa được, có 4 constructor: TextField(), TextField(String), TextField(int columns), TextField(String, int).",
    ref: "Chương 10 · Slide 9 (TextField)"
  },
  {
    id: "c10_10", ch: 10, kind: "theory", diff: "easy",
    prompt: "Trong Slide 10, thành phần nào của AWT tạo ra một ô lựa chọn thả xuống với danh sách nội dung có sẵn?",
    options: ["Choice", "Scrollbar", "Label", "Panel"],
    answer: 0,
    explain: "Slide 10: Choice tạo ô lựa chọn với danh sách nội dung có sẵn (tương đương JComboBox trong Swing).",
    ref: "Chương 10 · Slide 10"
  },
  {
    id: "c10_11", ch: 10, kind: "theory", diff: "easy",
    prompt: "Layout Manager nào chia Container thành 5 vùng (North, South, East, West, Center) và là bố cục mặc định của `Frame` / `JFrame`?",
    options: ["FlowLayout", "BorderLayout", "GridLayout", "CardLayout"],
    answer: 1,
    explain: "Slide 12: BorderLayout chia 5 vùng, mỗi vùng chỉ chứa 1 đối tượng và là quản lý giao diện mặc định của Frame/Window.",
    ref: "Chương 10 · Slide 12 (BorderLayout)"
  },
  {
    id: "c10_12", ch: 10, kind: "theory", diff: "medium",
    prompt: "Điều gì xảy ra nếu bạn thêm 2 nút `btn1` và `btn2` vào CÙNG MỘT vùng `BorderLayout.NORTH` của một `JFrame`?",
    options: [
      "Hai nút tự xếp hàng ngang cạnh nhau ở vùng NORTH",
      "Ném ra LayoutOverflowException lúc chạy",
      "Chỉ nút thêm sau (`btn2`) được hiển thị vì mỗi vùng của BorderLayout chỉ chứa được MỘT đối tượng!",
      "Cửa sổ tự động chuyển sang FlowLayout"
    ],
    answer: 2,
    explain: "Slide 12: Mỗi vùng của BorderLayout chỉ chứa duy nhất 1 đối tượng (muốn chứa nhiều nút phải gom chúng vào 1 JPanel rồi đặt JPanel vào vùng đó).",
    ref: "Chương 10 · Slide 12"
  },
  {
    id: "c10_13", ch: 10, kind: "theory", diff: "easy",
    prompt: "Layout Manager nào là bố cục MẶC ĐỊNH cho `Panel` / `JPanel` (xếp các thành phần theo dòng từ trái sang phải)?",
    options: ["BorderLayout", "GridLayout", "CardLayout", "FlowLayout"],
    answer: 3,
    explain: "Slide 14: FlowLayout là Layout mặc định của Panel, sắp xếp từ trái sang phải.",
    ref: "Chương 10 · Slide 14 (FlowLayout)"
  },
  {
    id: "c10_14", ch: 10, kind: "theory", diff: "medium",
    prompt: "Khi khởi tạo `new FlowLayout()` (không truyền tham số), căn lề và khoảng cách hàng/cột mặc định theo Slide 14 là bao nhiêu?",
    options: [
      "Căn giữa (CENTER), khoảng cách hàng và cột mặc định là 5",
      "Căn trái (LEFT), khoảng cách hàng và cột bằng 0",
      "Căn phải (RIGHT), khoảng cách hàng và cột bằng 10",
      "Căn đều 2 biên, khoảng cách hàng 10, cột 5"
    ],
    answer: 0,
    explain: "Slide 14: FlowLayout() mặc định căn giữa với hgap = 5, vgap = 5 (khác CardLayout() có gap = 0).",
    ref: "Chương 10 · Slide 14"
  },
  {
    id: "c10_15", ch: 10, kind: "theory", diff: "medium",
    prompt: "Khi gọi constructor không tham số `new GridLayout()`, lưới được tạo ra có kích thước mặc định bao nhiêu hàng và cột (Slide 13)?",
    options: ["2 hàng, 2 cột", "1 hàng, 1 cột (hoặc mở rộng cột theo số phần tử trên 1 hàng)", "3 hàng, 3 cột", "0 hàng, 0 cột gây lỗi"],
    answer: 1,
    explain: "Slide 13 ghi rõ: GridLayout() tạo 1 hàng, 1 cột; các thành phần chèn lần lượt từ trái qua phải, trên xuống dưới.",
    ref: "Chương 10 · Slide 13 (GridLayout)"
  },
  {
    id: "c10_16", ch: 10, kind: "theory", diff: "medium",
    prompt: "Layout Manager nào xếp các thành phần CHỒNG lên nhau sao cho mỗi lần chỉ hiển thị 1 thành phần và chuyển tiếp bằng `next(Container parent)`?",
    options: ["FlowLayout", "GridLayout", "CardLayout", "BorderLayout"],
    answer: 2,
    explain: "Slide 15: CardLayout xếp chồng các thẻ (thành phần nào chèn trước hiện trước) và chuyển bằng phương thức next(Container parent).",
    ref: "Chương 10 · Slide 15 (CardLayout)"
  },
  {
    id: "c10_17", ch: 10, kind: "theory", diff: "easy",
    prompt: "Trong lập trình giao diện Java, gói nào chứa các lớp đối tượng sự kiện và các Listener Interface (Slide 16)?",
    options: ["java.sql", "java.io", "java.lang.event", "java.awt.event"],
    answer: 3,
    explain: "Slide 16: Đối tượng sự kiện và các Listener Interface (như ActionListener, MouseListener...) nằm trong gói java.awt.event.",
    ref: "Chương 10 · Slide 16 (Event Handling)"
  },
  {
    id: "c10_18", ch: 10, kind: "theory", diff: "medium",
    prompt: "Trong sơ đồ UML xử lý sự kiện trên Slide 16, mối quan hệ giữa `Event source`, `Event listener` và `Listener interface` là gì?",
    options: [
      "Event source liên kết 1..* với Event listener; và Event listener cài đặt (implements) Listener interface",
      "Event source kế thừa (extends) Event listener",
      "Listener interface kế thừa (extends) Button",
      "Mỗi Event source chỉ được gắn tối đa 1 Event listener duy nhất"
    ],
    answer: 0,
    explain: "Slide 16: Event source có thể gắn 1 hoặc nhiều (1..*) Event listener; mỗi Event listener implements Listener interface.",
    ref: "Chương 10 · Slide 16"
  },
  {
    id: "c10_19", ch: 10, kind: "theory", diff: "easy",
    prompt: "Nhóm nào sau đây KHÔNG nằm trong 6 nhóm thành phần hỗ trợ lập trình GUI được liệt kê ở Slide 4?",
    options: [
      "Containers & Components",
      "Database Drivers (JDBC)",
      "Layout managers & Events",
      "Graphics and drawing capabilities & Fonts"
    ],
    answer: 1,
    explain: "Slide 4 liệt kê 6 nhóm: Containers, Components, Layout managers, Graphics and drawing capabilities, Fonts, Events (Database Drivers thuộc Chương 11).",
    ref: "Chương 10 · Slide 4"
  },
  {
    id: "c10_20", ch: 10, kind: "code", diff: "medium",
    prompt: "Xét bài tập Swing (Slide 17): muốn khóa ô `JTextField txtResult` không cho người dùng gõ bàn phím vào nhưng vẫn hiển thị rõ chữ để đọc kết quả, ta gọi phương thức nào?",
    options: [
      "txtResult.setVisible(false);",
      "txtResult.setText(null);",
      "txtResult.setEditable(false);",
      "txtResult.removeAll();"
    ],
    answer: 2,
    explain: "setEditable(false) khóa nhập liệu bàn phím mà vẫn giữ màu chữ rõ ràng để đọc kết quả (phù hợp gợi ý Slide 18 máy tính đơn giản).",
    ref: "Chương 10 · Slide 17–18"
  },
  {
    id: "c10_21", ch: 10, kind: "code", diff: "medium",
    prompt: "Khi viết lớp `MyForm extends JFrame implements ActionListener`, phương thức nào BẮT BUỘC phải ghi đè (override)?",
    options: [
      "public void onClick(Event e)",
      "public void mousePressed(ActionEvent e)",
      "public boolean actionEvent(Object o)",
      "public void actionPerformed(ActionEvent e)"
    ],
    answer: 3,
    explain: "Interface ActionListener trong java.awt.event chỉ có 1 phương thức trừu tượng duy nhất là actionPerformed(ActionEvent e).",
    ref: "Chương 10 · Slide 16–18"
  },
  {
    id: "c10_22", ch: 10, kind: "code", diff: "medium",
    prompt: "Đoạn code dưới đây tạo một `JFrame` nhưng khi chạy chương trình thì KHÔNG thấy cửa sổ nào hiện ra trên màn hình. Nguyên nhân là gì?",
    code: `JFrame f = new JFrame("Demo");
f.setSize(400, 300);
f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);`,
    options: [
      "Chưa gọi f.setVisible(true); để hiển thị cửa sổ",
      "Thiếu từ khóa static trước JFrame",
      "JFrame không hỗ trợ setSize(400, 300)",
      "Phải đổi sang BorderLayout trước mới hiện"
    ],
    answer: 0,
    explain: "Mặc định JFrame mới tạo ở trạng thái ẩn (visible = false); bắt buộc gọi f.setVisible(true) để cửa sổ hiện lên màn hình.",
    ref: "Chương 10 · Swing JFrame"
  },
  {
    id: "c10_23", ch: 10, kind: "code", diff: "medium",
    prompt: "Trong đoạn code xử lý Ví dụ Slide 17 dưới đây, ban đầu `txt` chứa `\"0\"`. Người dùng nhấn nút `btn` 3 lần liên tiếp. Chuỗi hiển thị trong `txt` sẽ là gì?",
    code: `btn.addActionListener(e -> {
    String s = txt.getText();
    txt.setText(s + 1); // LỖI LOGIC!
});`,
    options: ["3", "0111 (do phép + trên String nối chuỗi thay vì cộng số nguyên!)", "111", "Lỗi biên dịch"],
    answer: 1,
    explain: "Bẫy nối chuỗi kinh điển! s là String (\"0\"), nên s + 1 ra \"01\" -> \"011\" -> \"0111\". Đúng phải parse sang int: Integer.parseInt(s) + 1!",
    ref: "Chương 10 · Slide 17 (Bẫy logic)"
  },
  {
    id: "c10_24", ch: 10, kind: "code", diff: "medium",
    prompt: "Một `JPanel` dùng `new GridLayout(2, 3)` và ta thêm lần lượt 6 nút `B1, B2, B3, B4, B5, B6`. Nút `B4` nằm ở vị trí nào?",
    options: [
      "Hàng 1, Cột 4",
      "Hàng 2, Cột 2",
      "Hàng 2, Cột 1 (chèn từ trái → phải, trên → dưới)",
      "Hàng 1, Cột 2"
    ],
    answer: 2,
    explain: "Slide 13: GridLayout(2, 3) chèn theo hàng từ trái sang phải: Hàng 1 gồm B1, B2, B3; Hàng 2 bắt đầu từ cột 1 là B4!",
    ref: "Chương 10 · Slide 13"
  },
  {
    id: "c10_25", ch: 10, kind: "theory", diff: "medium",
    prompt: "Nếu một `JFrame` không gọi `setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE)` mà người dùng bấm nút X đóng cửa sổ, hành vi mặc định của `JFrame` là gì?",
    options: [
      "Tắt hẳn máy ảo JVM ngay lập tức",
      "Ném ra WindowClosedException",
      "Xóa toàn bộ các nút bên trong",
      "Chỉ ẩn cửa sổ (HIDE_ON_CLOSE), tiến trình Java vẫn tiếp tục chạy ngầm!"
    ],
    answer: 3,
    explain: "Mặc định của JFrame là HIDE_ON_CLOSE nên cửa sổ biến mất nhưng chương trình vẫn còn chạy trong bộ nhớ cho tới khi tắt thủ công.",
    ref: "Chương 10 · Swing JFrame"
  },
  {
    id: "c10_26", ch: 10, kind: "code", diff: "hard",
    prompt: "Quan sát đoạn code sử dụng `BorderLayout` bên dưới. Khi chạy, nút nào được nhìn thấy trên cửa sổ `f`?",
    code: `JFrame f = new JFrame(); // Mặc định là BorderLayout
f.add(new JButton("A"));
f.add(new JButton("B"));
f.setSize(300, 200);
f.setVisible(true);`,
    options: [
      "Chỉ thấy nút B chiếm toàn bộ vùng CENTER (vì gọi add(comp) không chỉ định vùng sẽ mặc định vào CENTER và B ghi đè A)",
      "Thấy cả nút A và nút B nằm cạnh nhau",
      "Chỉ thấy nút A",
      "Lỗi biên dịch vì thiếu tham số vùng BorderLayout"
    ],
    answer: 0,
    explain: "JFrame mặc định dùng BorderLayout; gọi f.add(comp) không kèm vị trí sẽ đặt vào BorderLayout.CENTER, nên nút B đè mất nút A!",
    ref: "Chương 10 · Slide 12 (BorderLayout)"
  },
  {
    id: "c10_27", ch: 10, kind: "theory", diff: "easy",
    prompt: "Trong gói `javax.swing`, quy ước đặt tên các lớp thành phần Swing (như `JButton`, `JLabel`, `JTextField`) khác với lớp AWT tương ứng ở điểm nào?",
    options: [
      "Thêm hậu tố Swing vào cuối tên",
      "Thêm tiền tố chữ cái `J` ở đầu tên lớp",
      "Viết hoa toàn bộ tên lớp",
      "Không có sự khác nhau về tên"
    ],
    answer: 1,
    explain: "Slide 17: Các component Swing đặt tên tương tự AWT nhưng thêm chữ `J` ở đầu (`JButton`, `JLabel`, `JTextField`, `JFrame`, `JPanel`).",
    ref: "Chương 10 · Slide 17"
  },
  {
    id: "c10_28", ch: 10, kind: "code", diff: "medium",
    prompt: "Khi gắn cùng 1 đối tượng `ActionListener` cho nhiều nút số `1..9` trong bài Máy tính (Slide 18), phương thức nào của `ActionEvent e` trả về nhãn lệnh (VD: `\"7\"`, `\"+\"`) của nút vừa bấm?",
    options: ["e.getText()", "e.getButtonName()", "e.getActionCommand()", "e.getLabelIndex()"],
    answer: 2,
    explain: "e.getActionCommand() trả về chuỗi lệnh (mặc định là nhãn chữ trên JButton), giúp phân biệt nhanh nút nào vừa được nhấn.",
    ref: "Chương 10 · Slide 16, 18"
  },
  {
    id: "c10_29", ch: 10, kind: "theory", diff: "medium",
    prompt: "Trong Java AWT/Swing, lớp `JFrame` kế thừa trực tiếp từ lớp nào (và vì sao Swing vẫn liên hệ với AWT)?",
    options: [
      "Kế thừa từ java.lang.String",
      "Kế thừa từ javax.swing.JPanel",
      "Kế thừa từ java.sql.Connection",
      "Kế thừa từ java.awt.Frame (là top-level container của AWT)"
    ],
    answer: 3,
    explain: "JFrame kế thừa trực tiếp java.awt.Frame (còn JDialog kế thừa java.awt.Dialog) — giải thích vì sao Swing bổ sung chứ không thay thế hoàn toàn AWT.",
    ref: "Chương 10 · Slide 5, 17"
  },
  {
    id: "c10_30", ch: 10, kind: "theory", diff: "medium",
    prompt: "Trong `CardLayout`, khoảng cách ngang/dọc mặc định khi gọi `new CardLayout()` là bao nhiêu và thành phần nào hiển thị đầu tiên?",
    options: [
      "Khoảng cách hàng và cột bằng 0; thành phần nào chèn vào trước sẽ hiển thị trước",
      "Khoảng cách bằng 5; thành phần chèn sau cùng hiển thị trước",
      "Khoảng cách bằng 10; hiển thị tất cả cùng lúc",
      "Không có constructor không tham số"
    ],
    answer: 0,
    explain: "Slide 15: CardLayout() có hgap = 0, vgap = 0 và thành phần nào chèn trước sẽ hiển thị trước.",
    ref: "Chương 10 · Slide 15"
  },

  // ==================== CHƯƠNG 11: LẬP TRÌNH CSDL VỚI JDBC (50 CÂU — PHẦN KHÓ!) ====================
  {
    id: "c11_01", ch: 11, kind: "theory", diff: "easy",
    prompt: "JDBC trong Java là viết tắt của cụm từ nào và dùng để làm gì (Slide 4 Chương 11)?",
    options: [
      "Java Data Backup Center — sao lưu ổ cứng",
      "Java Database Connectivity — cung cấp API kết nối và thao tác với nhiều HQTCSDL (MySQL, SQL Server, Oracle...)",
      "Java Design Builder Component — vẽ giao diện Swing",
      "Java Dynamic Bytecode Compiler — biên dịch file .class"
    ],
    answer: 1,
    explain: "Slide 4 Chương 11: JDBC cung cấp các API để kết nối cơ sở dữ liệu trong các chương trình Java với nhiều DBMS khác nhau.",
    ref: "Chương 11 · Slide 4 (JDBC)"
  },
  {
    id: "c11_02", ch: 11, kind: "theory", diff: "medium", tier: "10pt",
    prompt: "Theo Slide 4 Chương 11, gói `java.sql` gồm bao nhiêu Interface chính và bao nhiêu Class chính được liệt kê?",
    options: [
      "4 Interface và 9 Class",
      "5 Interface và 5 Class",
      "9 Interface (Driver, Connection, Statement, PreparedStatement, CallableStatement, ResultSet, ResultSetMetaData, DatabaseMetaData, RowSet) và 4 Class (DriverManager, Blob, Clob, Types)",
      "Tất cả đều là Class, không có Interface"
    ],
    answer: 2,
    explain: "Slide 4 Chương 11 phân rõ 2 cột: 9 Interface và 4 Class (DriverManager, Blob, Clob, Types). Đây là câu rất dễ ra trắc nghiệm!",
    ref: "Chương 11 · Slide 4 (Gói java.sql)"
  },
  {
    id: "c11_03", ch: 11, kind: "theory", diff: "hard", tier: "10pt",
    prompt: "Trong gói `java.sql` (Slide 4), thành phần nào sau đây là một CLASS (KHÔNG phải Interface)?",
    options: ["Connection", "PreparedStatement", "ResultSet", "DriverManager"],
    answer: 3,
    explain: "Bẫy kinh điển JDBC! Connection, Statement, PreparedStatement, ResultSet, Driver đều là INTERFACE; chỉ có DriverManager, Blob, Clob, Types là CLASS!",
    ref: "Chương 11 · Slide 4"
  },
  {
    id: "c11_04", ch: 11, kind: "theory", diff: "hard", tier: "10pt",
    prompt: "Trong gói `java.sql` (Slide 4), thành phần nào sau đây là một INTERFACE (KHÔNG phải Class)?",
    options: ["ResultSetMetaData", "DriverManager", "Types", "Blob (theo bảng phân loại Slide 4)"],
    answer: 0,
    explain: "Trên Slide 4: ResultSetMetaData và DatabaseMetaData nằm ở danh sách 9 Interface; còn DriverManager, Blob, Clob, Types được xếp vào 4 Class.",
    ref: "Chương 11 · Slide 4"
  },
  {
    id: "c11_05", ch: 11, kind: "theory", diff: "easy",
    prompt: "Thứ tự phân tầng từ trên xuống dưới của Kiến trúc JDBC trên Slide 5 là gì?",
    options: [
      "JDBC Driver → Java Application → JDBC API → Database",
      "Java Application → JDBC API → JDBC Driver Manager → JDBC Driver → Database",
      "Database → JDBC Driver Manager → Java Application → JDBC API",
      "JDBC API → JDBC Driver → JDBC Driver Manager → Java Application"
    ],
    answer: 1,
    explain: "Slide 5: Java Application → JDBC API → JDBC Driver Manager → các JDBC Driver tương ứng → Oracle / SQL Server / ODBC Data Source.",
    ref: "Chương 11 · Slide 5 (Kiến trúc JDBC)"
  },
  {
    id: "c11_06", ch: 11, kind: "theory", diff: "easy",
    prompt: "Thứ tự 4 bước kết nối và thao tác CSDL bằng JDBC được trình bày trên Slide 7 Chương 11 là gì?",
    options: [
      "Xử lý kết quả → Thiết lập kết nối → Nạp Driver → Thực thi truy vấn",
      "Thực thi truy vấn → Nạp Driver → Thiết lập kết nối → Xử lý kết quả",
      "Nạp Driver → Thiết lập kết nối (Connection) → Thực thi truy vấn (Statement/PreparedStatement) → Xử lý kết quả (ResultSet)",
      "Thiết lập kết nối → Đóng kết nối → Nạp Driver → Thực thi truy vấn"
    ],
    answer: 2,
    explain: "Slide 7–13: Bước 1 Nạp Driver → Bước 2 Thiết lập kết nối → Bước 3 Thực thi truy vấn → Bước 4 Xử lý kết quả trả về.",
    ref: "Chương 11 · Slide 7"
  },
  {
    id: "c11_07", ch: 11, kind: "theory", diff: "medium", tier: "10pt",
    prompt: "Theo Slide 6 Chương 11, về ngoại lệ `SQLException`, phát biểu nào sau đây là ĐÚNG?",
    options: [
      "SQLException là Unchecked Exception kế thừa RuntimeException",
      "SQLException không thể nối chuỗi nhiều lỗi với nhau",
      "SQLException chỉ xảy ra khi sai cú pháp Java",
      "SQLException là Checked Exception; có thể lấy lỗi nối tiếp qua `getNextException()` và từ Java SE6 duyệt được bằng vòng lặp `for-each` nhờ `Iterable<Throwable>`"
    ],
    answer: 3,
    explain: "Slide 6 ghi rõ: getNextException() và từ Java SE6 hỗ trợ `for (Throwable t : sqlException)` thông qua Iterable<Throwable>.",
    ref: "Chương 11 · Slide 6 (SQLException)"
  },
  {
    id: "c11_08", ch: 11, kind: "theory", diff: "easy",
    prompt: "Theo bảng tệp JAR trên Slide 8, tệp thư viện JDBC Driver dành cho MySQL và SQL Server lần lượt là gì?",
    options: [
      "`mysql-connector-java-VERSION.jar` và `sqljdbc41.jar / sqljdbc42.jar`",
      "`ojdbc8.jar` và `derby.jar`",
      "`sqlite-jdbc.jar` và `ucanaccess.jar`",
      "`postgresql.jar` và `ojdbc6.jar`"
    ],
    answer: 0,
    explain: "Slide 8: MySQL → mysql-connector-java; SQL Server → sqljdbc41/42.jar; Oracle → ojdbc6/7/8.jar; MS Access → ucanaccess.",
    ref: "Chương 11 · Slide 8 (Bảng JDBC Driver)"
  },
  {
    id: "c11_09", ch: 11, kind: "theory", diff: "medium",
    prompt: "Theo Slide 8, tệp JAR `ojdbc8.jar` và `ucanaccess-VERSION.jar` lần lượt dùng để kết nối với hai HQTCSDL nào?",
    options: [
      "MySQL và PostgreSQL",
      "Oracle và Microsoft Access",
      "SQL Server và SQLite",
      "Apache Derby và MySQL"
    ],
    answer: 1,
    explain: "Slide 8: Oracle → ojdbc6/7/8.jar; Microsoft Access → ucanaccess-VERSION.jar (UCanAccess.com).",
    ref: "Chương 11 · Slide 8"
  },
  {
    id: "c11_10", ch: 11, kind: "code", diff: "medium",
    prompt: "Lệnh `Class.forName(\"com.mysql.jdbc.Driver\");` ở Bước 1 (Slide 8) thực hiện nhiệm vụ gì và ném Checked Exception nào nếu quên thêm file JAR?",
    options: [
      "Tạo bảng mới trong MySQL; ném ArithmeticException",
      "Mở ngay kết nối TCP tới cổng 3306; ném IOException",
      "Nạp động lớp Driver vào JVM để đăng ký với DriverManager; nếu thiếu file JAR sẽ ném `ClassNotFoundException`",
      "Đóng toàn bộ kết nối cũ; không ném ngoại lệ nào"
    ],
    answer: 2,
    explain: "Class.forName() nạp lớp Driver vào JVM (chạy khối static đăng ký với DriverManager). Nếu thiếu thư viện .jar trong classpath sẽ ném Checked Exception ClassNotFoundException.",
    ref: "Chương 11 · Slide 8"
  },
  {
    id: "c11_11", ch: 11, kind: "code", diff: "easy",
    prompt: "Chuỗi JDBC URL mẫu để kết nối tới MySQL chạy cục bộ trên cổng mặc định `3306` với tên CSDL `DB_Name` trên Slide 9 là gì?",
    options: [
      "http://localhost:3306/DB_Name",
      "mysql://jdbc:localhost:3306/DB_Name",
      "sql:mysql://127.0.0.1/DB_Name",
      "jdbc:mysql://localhost:3306/DB_Name"
    ],
    answer: 3,
    explain: "Slide 9: `DriverManager.getConnection(\"jdbc:mysql://localhost:3306/DB_Name\", \"root\", \"*****\")`.",
    ref: "Chương 11 · Slide 9"
  },
  {
    id: "c11_12", ch: 11, kind: "code", diff: "medium", tier: "10pt",
    prompt: "Đoạn code tạo kết nối dưới đây có hợp lệ không? Nếu sai thì sai ở đâu?",
    code: `Connection conn = new Connection("jdbc:mysql://localhost:3306/test", "root", "");`,
    options: [
      "Lỗi biên dịch! Vì `Connection` là INTERFACE nên KHÔNG thể dùng `new Connection(...)` — phải gọi `DriverManager.getConnection(...)`",
      "Hợp lệ hoàn toàn",
      "Chỉ sai vì thiếu mật khẩu",
      "Chỉ lỗi lúc chạy (NullPointerException)"
    ],
    answer: 0,
    explain: "Connection là interface trong java.sql -> cấm khởi tạo bằng từ khóa new! Phải dùng phương thức static factory DriverManager.getConnection(url, user, pass).",
    ref: "Chương 11 · Slide 4, 9"
  },
  {
    id: "c11_13", ch: 11, kind: "theory", diff: "easy", tier: "10pt",
    prompt: "Kiểu trả về của 4 phương thức `executeQuery()`, `executeUpdate()`, `execute()`, và `executeBatch()` trong `Statement` (Slide 10) lần lượt là gì?",
    options: [
      "`int`, `ResultSet`, `void`, `boolean`",
      "`ResultSet`, `int`, `boolean`, `int[]`",
      "`ResultSet`, `boolean`, `int`, `String[]`",
      "`void`, `int`, `ResultSet`, `int`"
    ],
    answer: 1,
    explain: "Slide 10: executeQuery -> ResultSet; executeUpdate -> int; execute -> boolean; executeBatch -> int[].",
    ref: "Chương 11 · Slide 10 (Statement)"
  },
  {
    id: "c11_14", ch: 11, kind: "code", diff: "medium", tier: "10pt",
    prompt: "Khi thực thi câu lệnh `DELETE FROM students WHERE Java < 5.0` bằng `Statement st`, phương thức nào ĐÚNG và giá trị trả về mang ý nghĩa gì?",
    options: [
      "`st.executeQuery(sql)` — trả về danh sách sinh viên bị xóa",
      "`st.executeSelect(sql)` — trả về `true`",
      "`st.executeUpdate(sql)` — trả về kiểu `int` là số lượng dòng (records) đã bị xóa",
      "`st.executeBatch(sql)` — trả về chuỗi thông báo"
    ],
    answer: 2,
    explain: "Slide 10: INSERT, UPDATE, DELETE, CREATE, DROP đều dùng executeUpdate(sql) và trả về số nguyên int (số dòng bị ảnh hưởng; 0 với lệnh DDL).",
    ref: "Chương 11 · Slide 10"
  },
  {
    id: "c11_15", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Điều gì xảy ra nếu ta gọi `st.executeQuery(\"INSERT INTO students VALUES ('SV04','Hoa',9,'')\")` trên một `Statement st`?",
    options: [
      "Chèn thành công và trả về ResultSet rỗng",
      "Lỗi biên dịch vì executeQuery không nhận chuỗi INSERT",
      "Trả về số nguyên 1",
      "Biên dịch qua, nhưng lúc chạy ném `SQLException` vì `executeQuery()` chỉ dành cho câu lệnh `SELECT` trả về `ResultSet`!"
    ],
    answer: 3,
    explain: "Bẫy kinh điển JDBC: Chuỗi SQL chỉ kiểm tra lúc chạy nên biên dịch vẫn qua, nhưng JDBC Driver sẽ ném SQLException ('Can not issue data manipulation statements with executeQuery()').",
    ref: "Chương 11 · Slide 10"
  },
  {
    id: "c11_16", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Trên Slide 11, dòng code `PreparedStatement pst = conn.createPreparedStatement();` bị gõ nhầm. Trong Java API chuẩn (`java.sql.Connection`), cách tạo `PreparedStatement` ĐÚNG để biên dịch được là gì?",
    options: [
      "`PreparedStatement pst = conn.prepareStatement(sql);` (phải truyền ngay chuỗi SQL có dấu `?`)",
      "`PreparedStatement pst = new PreparedStatement(sql);`",
      "`PreparedStatement pst = DriverManager.prepareStatement(sql);`",
      "`PreparedStatement pst = conn.createStatement(sql);`"
    ],
    answer: 0,
    explain: "Tên phương thức thật của java.sql.Connection là `prepareStatement(String sql)` (KHÔNG có chữ `create` và PHẢI truyền sẵn chuỗi SQL để biên dịch trước!).",
    ref: "Chương 11 · Slide 11 (Cảnh báo lỗi slide)"
  },
  {
    id: "c11_17", ch: 11, kind: "theory", diff: "medium", tier: "10pt",
    prompt: "Ưu điểm LỚN NHẤT của `PreparedStatement` so với `Statement` khi làm việc với dữ liệu người dùng nhập từ GUI là gì?",
    options: [
      "Không cần mở `Connection` trước khi chạy",
      "Cho phép truyền tham số `?` an toàn (chống tấn công SQL Injection) và câu lệnh được biên dịch sẵn nên nhanh hơn khi thực thi lặp nhiều lần",
      "Tự động vẽ bảng JTable trên màn hình",
      "Không bao giờ ném SQLException"
    ],
    answer: 1,
    explain: "PreparedStatement tách bạch cấu trúc SQL và dữ liệu tham số `?`, nhờ đó chống SQL Injection triệt để và tái sử dụng kế hoạch thực thi.",
    ref: "Chương 11 · Slide 11"
  },
  {
    id: "c11_18", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Tìm LỖI SAI trong đoạn code `PreparedStatement` dưới đây:",
    code: `String sql = "INSERT INTO students(ID, Name, Java) VALUES (?, ?, ?)";
PreparedStatement pst = conn.prepareStatement(sql);
pst.setString(0, "SV05");
pst.setString(1, "Minh");
pst.setDouble(2, 8.5);
pst.executeUpdate();`,
    options: [
      "Sai tên hàm setDouble",
      "Thiếu từ khóa FROM sau INSERT INTO",
      "Sai chỉ số tham số! Trong JDBC, chỉ số `paramIndex` của dấu `?` bắt đầu từ `1` (1, 2, 3), viết `0` sẽ ném `SQLException` lúc chạy!",
      "Đoạn code hoàn toàn chính xác"
    ],
    answer: 2,
    explain: "Bẫy số 1 của JDBC: Khác mảng Java (đếm từ 0), MỌI chỉ số tham số `?` trong PreparedStatement và chỉ số cột trong ResultSet/ResultSetMetaData đều đếm từ 1!",
    ref: "Chương 11 · Slide 11"
  },
  {
    id: "c11_19", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Xét đoạn code dùng `PreparedStatement` sau. Chuyện gì xảy ra ở dòng cuối?",
    code: `String sql = "SELECT * FROM students WHERE ID = ?";
PreparedStatement pst = conn.prepareStatement(sql);
pst.setString(1, "SV01");
ResultSet rs = pst.executeQuery(sql); // <--- Chú ý dòng này!`,
    options: [
      "Chạy bình thường và trả về dòng SV01",
      "Lỗi biên dịch vì PreparedStatement không có hàm executeQuery(String)",
      "Trả về toàn bộ bảng students",
      "Biên dịch qua (vì kế thừa từ Statement), nhưng lúc chạy ném `SQLException`! Phải gọi `pst.executeQuery()` KHÔNG truyền tham số `sql`!"
    ],
    answer: 3,
    explain: "PreparedStatement extends Statement nên vẫn có overload executeQuery(String), nhưng JDBC cấm gọi bản có tham số trên PreparedStatement (ném SQLException!). Phải gọi `pst.executeQuery()` không đối số!",
    ref: "Chương 11 · Slide 11 (Bẫy kế thừa)"
  },
  {
    id: "c11_20", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Xét đoạn code đọc `ResultSet` sau. Tại sao chương trình ném `SQLException` ('Before start of result set') ở dòng (2)?",
    code: `ResultSet rs = st.executeQuery("SELECT ID, Name FROM students"); // (1)
String name = rs.getString("Name");                             // (2)`,
    options: [
      "Vì con trỏ `ResultSet` ban đầu đứng TRƯỚC dòng đầu tiên (beforeFirst) — bắt buộc gọi `rs.next()` (và kiểm tra trả về `true`) trước khi đọc dữ liệu!",
      "Vì phải dùng `rs.getInt(\"Name\")`",
      "Vì `st.executeQuery` không trả về cột `Name`",
      "Vì thiếu `Class.forName` ở dòng (2)"
    ],
    answer: 0,
    explain: "Con trỏ ResultSet luôn khởi đầu ở vị trí trước dòng 1. Quên gọi `if (rs.next())` hoặc `while (rs.next())` chắc chắn ném SQLException!",
    ref: "Chương 11 · Slide 12 (ResultSet)"
  },
  {
    id: "c11_21", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Xét đoạn code sau khi tạo `Statement` mặc định. Điều gì xảy ra tại dòng `rs.last()` hoặc `rs.previous()`?",
    code: `Statement st = conn.createStatement();
ResultSet rs = st.executeQuery("SELECT * FROM students");
rs.last();`,
    options: [
      "Nhảy ngay tới dòng cuối cùng của bảng students",
      "Ném `SQLException` lúc chạy! Vì `createStatement()` mặc định là `TYPE_FORWARD_ONLY` (chỉ đi tới bằng `next()`), muốn gọi `last()/previous()` phải truyền `TYPE_SCROLL_INSENSITIVE` hoặc `TYPE_SCROLL_SENSITIVE`",
      "Trả về `false` và không làm gì",
      "Lỗi biên dịch vì ResultSet không có phương thức last()"
    ],
    answer: 1,
    explain: "Slide 12 nêu rõ cú pháp `con.createStatement(ResultSet.TYPE_SCROLL_INSENSITIVE, ResultSet.CONCUR_READ_ONLY)` để bật cuộn 2 chiều cho previous/first/last/absolute/relative!",
    ref: "Chương 11 · Slide 12"
  },
  {
    id: "c11_22", ch: 11, kind: "theory", diff: "medium", tier: "10pt",
    prompt: "Sự khác nhau giữa `ResultSet.TYPE_SCROLL_INSENSITIVE` và `ResultSet.TYPE_SCROLL_SENSITIVE` (Slide 12) là gì?",
    options: [
      "`INSENSITIVE` không gọi được `next()`; `SENSITIVE` gọi được",
      "`INSENSITIVE` chỉ đọc được kiểu int; `SENSITIVE` đọc được String",
      "Cả hai đều cho cuộn con trỏ hai chiều, nhưng `INSENSITIVE` không phản ánh thay đổi dữ liệu trong DB sau khi mở ResultSet, còn `SENSITIVE` có phản ánh thay đổi đó",
      "`SENSITIVE` tự động xóa dữ liệu cũ trong DB"
    ],
    answer: 2,
    explain: "Scroll-insensitive là ảnh chụp tĩnh (không nhạy với thay đổi từ phiên khác), còn scroll-sensitive nhạy với thay đổi dữ liệu nền trong CSDL.",
    ref: "Chương 11 · Slide 12"
  },
  {
    id: "c11_23", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Trên một scrollable `ResultSet` có 5 dòng (đánh số 1..5), con trỏ đang đứng tại dòng 4. Sau khi gọi `rs.relative(-2)` thì con trỏ đứng ở dòng nào?",
    options: ["Dòng 1", "Dòng 5", "Ném ngoại lệ vì relative không nhận số âm", "Dòng 2 (lùi về phía trước 2 dòng: 4 - 2 = 2)"],
    answer: 3,
    explain: "Slide 12: `relative(int row)` nhận tham số dương (tiến) hoặc âm (lùi tương đối so với dòng hiện tại). 4 + (-2) = dòng 2!",
    ref: "Chương 11 · Slide 12"
  },
  {
    id: "c11_24", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Trên một scrollable `ResultSet` có 5 dòng (1..5), lệnh `rs.absolute(3)` và `rs.absolute(-1)` lần lượt đưa con trỏ tới dòng nào?",
    options: [
      "Dòng 3 và dòng 5 (dòng cuối cùng, vì số âm tính ngược từ cuối lên)",
      "Dòng 4 và dòng 1",
      "Dòng 3 và ném SQLException",
      "Dòng 2 và dòng 0"
    ],
    answer: 0,
    explain: "absolute(3) nhảy thẳng tới dòng 3; absolute(-1) nhảy tới dòng cuối (dòng 5, tương đương last()).",
    ref: "Chương 11 · Slide 12"
  },
  {
    id: "c11_25", ch: 11, kind: "theory", diff: "medium", tier: "10pt",
    prompt: "Để lấy đối tượng `ResultSetMetaData` từ một `ResultSet rs` (Slide 13), ta gọi phương thức nào?",
    options: [
      "ResultSetMetaData rsmd = conn.getMetaData();",
      "ResultSetMetaData rsmd = rs.getMetaData();",
      "ResultSetMetaData rsmd = new ResultSetMetaData(rs);",
      "ResultSetMetaData rsmd = st.getResultMetaData();"
    ],
    answer: 1,
    explain: "Slide 13: `ResultSetMetaData rsmd = rs.getMetaData();` (còn `conn.getMetaData()` trả về `DatabaseMetaData` — đừng nhầm hai hàm này!).",
    ref: "Chương 11 · Slide 13 (ResultSetMetaData)"
  },
  {
    id: "c11_26", ch: 11, kind: "code", diff: "medium", tier: "10pt",
    prompt: "Cho bảng `students(ID, Name, Java, GhiChu)` và truy vấn `SELECT ID, Name, Java FROM students`. `rsmd.getColumnCount()` trả về bao nhiêu và `rsmd.getColumnName(2)` trả về gì?",
    options: [
      "4 và \"ID\"",
      "3 và \"Java\"",
      "3 (số cột trong câu SELECT) và \"Name\" (cột thứ 2 tính từ 1)",
      "4 và \"Name\""
    ],
    answer: 2,
    explain: "ResultSetMetaData phản ánh đúng tập cột của kết quả SELECT (3 cột: 1=ID, 2=Name, 3=Java), không phải tất cả 4 cột trong bảng!",
    ref: "Chương 11 · Slide 13"
  },
  {
    id: "c11_27", ch: 11, kind: "theory", diff: "easy",
    prompt: "Phương thức nào của `ResultSetMetaData` (Slide 13) trả về tên kiểu dữ liệu SQL của cột tại chỉ số `index`?",
    options: ["getColumnCount()", "getColumnName(index)", "getTableName(index)", "getColumnTypeName(index)"],
    answer: 3,
    explain: "Slide 13 liệt kê 4 hàm: getColumnCount(), getColumnName(index), getColumnTypeName(index), getTableName(index).",
    ref: "Chương 11 · Slide 13"
  },
  {
    id: "c11_28", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Xét vòng lặp in tên tất cả các cột bằng `ResultSetMetaData rsmd`. Đoạn code nào ĐÚNG (không bị ném `SQLException`)?",
    code: `int n = rsmd.getColumnCount();`,
    options: [
      "`for (int i = 1; i <= n; i++) System.out.println(rsmd.getColumnName(i));`",
      "`for (int i = 0; i < n; i++) System.out.println(rsmd.getColumnName(i));`",
      "`for (int i = 0; i <= n; i++) System.out.println(rsmd.getColumnName(i));`",
      "`for (int i = 1; i < n; i++) System.out.println(rsmd.getColumnName(i));`"
    ],
    answer: 0,
    explain: "Vì chỉ số cột JDBC bắt đầu từ 1 đến n (1..n), vòng for phải chạy `i = 1; i <= n; i++`. Chạy từ 0 sẽ ném SQLException, chạy `< n` sẽ bỏ sót cột cuối!",
    ref: "Chương 11 · Slide 13 (Bẫy vòng lặp 1-based)"
  },
  {
    id: "c11_29", ch: 11, kind: "theory", diff: "medium",
    prompt: "Trong 3 loại Statement của `java.sql`, interface nào dùng để gọi Stored Procedure (thủ tục lưu trữ) trong CSDL?",
    options: ["Statement", "CallableStatement", "PreparedStatement", "ResultSet"],
    answer: 1,
    explain: "Hệ phân cấp: Statement ← PreparedStatement ← CallableStatement (tạo bằng conn.prepareCall(\"{call ...}\") để gọi Stored Procedure).",
    ref: "Chương 11 · Slide 4"
  },
  {
    id: "c11_30", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Vì sao câu lệnh ghép chuỗi với `Statement` bên dưới lại cực kỳ nguy hiểm về bảo mật?",
    code: `String user = txtUser.getText(); // Người dùng nhập: ' OR '1'='1
String sql = "SELECT * FROM users WHERE username = '" + user + "'";
ResultSet rs = st.executeQuery(sql);`,
    options: [
      "Vì dấu `+` không nối được String trong Java",
      "Vì `Statement` không chạy được `SELECT`",
      "Gây lỗ hổng SQL Injection! Chuỗi SQL trở thành `... WHERE username = '' OR '1'='1'` luôn đúng nên đăng nhập lậu được!",
      "Chỉ làm chậm tốc độ tải giao diện 1 mili-giây"
    ],
    answer: 2,
    explain: "Nối chuỗi trực tiếp vào Statement cho phép kẻ tấn công chèn thêm cú pháp SQL (`' OR '1'='1`). Phải dùng PreparedStatement với tham số `?` để ngăn chặn!",
    ref: "Chương 11 · Slide 10–11 (SQL Injection)"
  },
  {
    id: "c11_31", ch: 11, kind: "code", diff: "medium", tier: "10pt",
    prompt: "Cho câu `String sql = \"UPDATE students SET Java = ? WHERE ID = ?\";`. Để cập nhật điểm Java của sinh viên `\"SV02\"` thành `9.0`, hai lệnh gán tham số nào ĐÚNG?",
    options: [
      "`pst.setString(1, \"SV02\"); pst.setDouble(2, 9.0);`",
      "`pst.setDouble(0, 9.0); pst.setString(1, \"SV02\");`",
      "`pst.setInt(1, 9); pst.setInt(2, 2);`",
      "`pst.setDouble(1, 9.0); pst.setString(2, \"SV02\");`"
    ],
    answer: 3,
    explain: "Dấu `?` thứ 1 nằm sau `Java =` (kiểu double) → `setDouble(1, 9.0)`; dấu `?` thứ 2 nằm sau `ID =` (kiểu String) → `setString(2, \"SV02\")`.",
    ref: "Chương 11 · Slide 11, 14"
  },
  {
    id: "c11_32", ch: 11, kind: "code", diff: "medium",
    prompt: "Khi thực thi câu DDL `st.executeUpdate(\"CREATE TABLE test(id INT)\")`, giá trị `int` trả về là bao nhiêu?",
    options: ["0 (đối với các lệnh DDL không trả về số dòng tác động)", "1", "-1", "Ném SQLException vì executeUpdate không chạy được CREATE"],
    answer: 0,
    explain: "Slide 10: executeUpdate() hỗ trợ cả create, drop, insert, update, delete; với DML trả về số dòng bị tác động, còn với DDL (CREATE/DROP) trả về 0.",
    ref: "Chương 11 · Slide 10"
  },
  {
    id: "c11_33", ch: 11, kind: "theory", diff: "medium", tier: "10pt",
    prompt: "Khi sử dụng phương thức `boolean isResultSet = st.execute(sql);`, giá trị `true` có nghĩa là gì?",
    options: [
      "Câu lệnh INSERT đã thêm đúng 1 dòng",
      "Kết quả đầu tiên trả về là một đối tượng `ResultSet` (có thể lấy ra bằng `st.getResultSet()`)",
      "Kết nối tới CSDL vừa bị đóng",
      "Câu lệnh SQL có lỗi cú pháp"
    ],
    answer: 1,
    explain: "st.execute(sql) trả về `true` nếu kết quả đầu là ResultSet (như SELECT), trả về `false` nếu là update count (INSERT/UPDATE/DELETE) hoặc không có kết quả.",
    ref: "Chương 11 · Slide 10"
  },
  {
    id: "c11_34", ch: 11, kind: "code", diff: "medium", tier: "10pt",
    prompt: "Với câu `SELECT ID, Name FROM students`, nếu muốn lấy cột `Name` trên dòng hiện tại của `ResultSet rs`, cách gọi nào ĐÚNG?",
    options: [
      "`rs.getString(0)`",
      "`rs.getString(1)`",
      "Cả `rs.getString(2)` (theo vị trí cột 1-based) lẫn `rs.getString(\"Name\")` (theo tên cột) đều ĐÚNG",
      "`rs.getColumn(\"Name\")`"
    ],
    answer: 2,
    explain: "ResultSet cho phép đọc bằng chỉ số cột (bắt đầu từ 1: 1=ID, 2=Name) hoặc bằng tên cột/alias (`\"Name\"`).",
    ref: "Chương 11 · Slide 12"
  },
  {
    id: "c11_35", ch: 11, kind: "theory", diff: "medium", tier: "10pt",
    prompt: "Khi tự đóng tài nguyên JDBC trong khối `finally` (không dùng `try-with-resources`), thứ tự đóng chuẩn để tránh rò rỉ tài nguyên là gì?",
    options: [
      "Connection → Statement → ResultSet",
      "Statement → Connection → ResultSet",
      "Chỉ cần đóng ResultSet, Connection tự đóng",
      "ResultSet → Statement (hoặc PreparedStatement) → Connection (đóng ngược thứ tự lúc mở)"
    ],
    answer: 3,
    explain: "Mở Connection → tạo Statement → lấy ResultSet; do đó khi đóng phải đóng ngược lại: ResultSet → Statement → Connection (hoặc dùng try-with-resources tự động đóng đúng thứ tự!).",
    ref: "Chương 11 · Best Practice JDBC"
  },
  {
    id: "c11_36", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Xét đoạn code dùng `try-with-resources` bên dưới. Tại sao `Connection`, `PreparedStatement` và `ResultSet` đều đặt được trong dấu `try (...)`?",
    code: `try (Connection conn = DriverManager.getConnection(url, user, pass);
     PreparedStatement pst = conn.prepareStatement("SELECT * FROM students");
     ResultSet rs = pst.executeQuery()) {
    while (rs.next()) { ... }
}`,
    options: [
      "Vì `Connection`, `Statement`/`PreparedStatement`, và `ResultSet` đều kế thừa interface `AutoCloseable` (từ Java 7), nên tự động gọi `close()` khi rời khối `try`",
      "Vì JVM tự bỏ qua mọi SQLException trong try-with-resources",
      "Vì chúng kế thừa Comparable",
      "Đoạn code trên bị lỗi biên dịch vì không có catch/finally"
    ],
    answer: 0,
    explain: "Mọi lớp/interface kế thừa java.lang.AutoCloseable đều dùng được trong try-with-resources và tự đóng theo thứ tự ngược lại (rs → pst → conn) ngay khi thoát khối try.",
    ref: "Chương 11 & Chương 9 · AutoCloseable"
  },
  {
    id: "c11_37", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Trong JDBC, mặc định chế độ giao dịch (`autoCommit`) của một `Connection` mới mở là gì, và muốn thực hiện Transaction (nhiều lệnh cùng thành công hoặc cùng `rollback()`) ta phải làm gì trước?",
    options: [
      "Mặc định `autoCommit = false`; chỉ cần gọi `conn.commit()`",
      "Mặc định `autoCommit = true` (mỗi lệnh tự lưu ngay); muốn dùng `commit()` / `rollback()` thủ công phải gọi `conn.setAutoCommit(false);` trước!",
      "JDBC không hỗ trợ `rollback()`",
      "Phải gọi `rs.rollback()`"
    ],
    answer: 1,
    explain: "Mặc định mọi câu SQL trong JDBC được auto-commit ngay lập tức. Muốn gộp nhiều lệnh (VD chuyển tiền: trừ A, cộng B) thành 1 giao dịch nguyên tố bắt buộc gọi `conn.setAutoCommit(false)` trước!",
    ref: "Chương 11 · JDBC Transaction"
  },
  {
    id: "c11_38", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Xét đoạn code duyệt `ResultSet` khi bảng `students` có đúng 3 dòng (`SV01`, `SV02`, `SV03`). Đoạn code in ra gì?",
    code: `ResultSet rs = st.executeQuery("SELECT ID FROM students");
if (rs.next()) {
    System.out.print(rs.getString(1) + " ");
}`,
    options: [
      "SV01 SV02 SV03 ",
      "SV02 SV03 ",
      "Chỉ in `SV01 ` (vì dùng `if` thay vì `while` nên chỉ đọc đúng dòng đầu tiên!)",
      "Ném SQLException"
    ],
    answer: 2,
    explain: "Bẫy đọc code: `if (rs.next())` chỉ kiểm tra và dịch con trỏ đúng 1 lần tới dòng đầu (`SV01`); muốn duyệt toàn bộ bảng phải dùng `while (rs.next())`!",
    ref: "Chương 11 · Slide 12 (Bẫy if vs while)"
  },
  {
    id: "c11_39", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Cũng bảng `students` có 3 dòng (`SV01`, `SV02`, `SV03`), nhưng ta lỡ gọi `rs.next()` HAI LẦN như sau. Kết quả in ra là gì?",
    code: `ResultSet rs = st.executeQuery("SELECT ID FROM students");
while (rs.next()) {
    if (rs.next()) {
        System.out.print(rs.getString(1) + " ");
    }
}`,
    options: [
      "SV01 SV02 SV03 ",
      "SV01 SV03 ",
      "SV03 ",
      "Chỉ in `SV02 ` (vòng 1: while->SV01, if->SV02 in SV02; vòng 2: while->SV03, if->hết dòng false!)"
    ],
    answer: 3,
    explain: "Truy vết từng bước: lần 1 while tới dòng 1 (SV01), if tới dòng 2 (SV02) -> in SV02; lần 2 while tới dòng 3 (SV03), if đẩy quá cuối bảng trả false -> dừng!",
    ref: "Chương 11 · Slide 12 (Truy vết con trỏ)"
  },
  {
    id: "c11_40", ch: 11, kind: "theory", diff: "medium",
    prompt: "Theo Slide 4 Chương 11, hai lớp `Blob` và `Clob` trong gói `java.sql` dùng để đại diện cho loại dữ liệu gì trong CSDL?",
    options: [
      "`Blob`: dữ liệu nhị phân lớn (Binary Large Object — ảnh, file); `Clob`: dữ liệu ký tự/văn bản lớn (Character Large Object)",
      "`Blob`: số nguyên lớn; `Clob`: số thực lớn",
      "`Blob`: mật khẩu; `Clob`: ngày giờ",
      "`Blob` và `Clob` dùng để tạo giao diện Swing"
    ],
    answer: 0,
    explain: "BLOB = Binary Large Object (lưu ảnh/audio/file nhị phân); CLOB = Character Large Object (lưu văn bản cực dài).",
    ref: "Chương 11 · Slide 4"
  },
  {
    id: "c11_41", ch: 11, kind: "code", diff: "medium", tier: "10pt",
    prompt: "Để chạy lô (batch) 2 lệnh `INSERT` bằng `Statement st` và lấy mảng kết quả số dòng tác động của từng lệnh (Slide 10), ta viết cặp phương thức nào?",
    options: [
      "`st.putBatch(sql)` và `st.runBatch()`",
      "`st.addBatch(sql1); st.addBatch(sql2); int[] counts = st.executeBatch();`",
      "`st.executeQuery(sql1, sql2)`",
      "`st.setBatch(sql1)` và `st.executeUpdate()`"
    ],
    answer: 1,
    explain: "Slide 10: Thêm lệnh vào lô bằng addBatch(sql) rồi gọi `int[] executeBatch()` để thực thi đồng loạt.",
    ref: "Chương 11 · Slide 10 (executeBatch)"
  },
  {
    id: "c11_42", ch: 11, kind: "theory", diff: "easy",
    prompt: "Theo Slide 6 Chương 11, vai trò của `JDBC Driver` và `Driver Manager` lần lượt là gì?",
    options: [
      "Driver Manager viết câu SQL; JDBC Driver vẽ JTable",
      "Cả hai đều chỉ dùng để nén tệp JAR",
      "JDBC Driver xử lý giao tiếp giữa ứng dụng Java và CSDL; Driver Manager quản lý các driver của CSDL",
      "Driver Manager là tên của cơ sở dữ liệu MySQL"
    ],
    answer: 2,
    explain: "Slide 6 định nghĩa nguyên văn: JDBC Driver xử lý giao tiếp giữa ứng dụng và CSDL; Driver Manager quản lý driver của CSDL.",
    ref: "Chương 11 · Slide 6"
  },
  {
    id: "c11_43", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Trong một bảng `students(ID, Name, Java)`, cột `Java` của sinh viên `SV03` đang là `NULL` trong CSDL. Khi gọi `double d = rs.getDouble(\"Java\");` trong JDBC, chuyện gì xảy ra?",
    options: [
      "Ném ngay NullPointerException",
      "Trả về -1.0",
      "Lỗi biên dịch vì double không nhận null",
      "Trả về `0.0` (vì kiểu nguyên thủy `double` không thể là null); muốn biết giá trị gốc có phải SQL NULL hay không phải gọi ngay `rs.wasNull()`!"
    ],
    answer: 3,
    explain: "Bẫy sâu JDBC: rs.getInt/getDouble gặp SQL NULL trả về 0 / 0.0 (còn rs.getString trả về null); dùng rs.wasNull() ngay sau lệnh get để kiểm tra cột vừa đọc có phải SQL NULL không!",
    ref: "Chương 11 · ResultSet & SQL NULL"
  },
  {
    id: "c11_44", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Cho câu `PreparedStatement pst = conn.prepareStatement(\"SELECT * FROM students WHERE Name = ? AND Java >= ?\");`. Nếu ta CHỈ gọi `pst.setString(1, \"An\");` (quên gán tham số thứ 2) rồi gọi `pst.executeQuery()`, chuyện gì xảy ra?",
    options: [
      "Ném `SQLException` lúc chạy (No value specified for parameter 2)",
      "Tự động gán 0.0 cho dấu `?` thứ 2",
      "Lỗi biên dịch",
      "Bỏ qua điều kiện `AND Java >= ?`"
    ],
    answer: 0,
    explain: "Mọi dấu `?` trong PreparedStatement đều PHẢI được gán giá trị trước khi gọi executeQuery()/executeUpdate(), nếu thiếu sẽ ném SQLException!",
    ref: "Chương 11 · Slide 11"
  },
  {
    id: "c11_45", ch: 11, kind: "code", diff: "medium",
    prompt: "Trong đoạn code xử lý `SQLException` chuẩn Java SE6 trở lên (Slide 6), vòng lặp nào sau đây là hợp lệ?",
    options: [
      "`for (String s : sqlEx)`",
      "`for (Throwable t : sqlEx) { System.out.println(t.getMessage()); }`",
      "`for (Connection c : sqlEx)`",
      "`for (ResultSet r : sqlEx)`"
    ],
    answer: 1,
    explain: "Slide 6: SQLException cài đặt `Iterable<Throwable>` từ Java SE6 nên duyệt được trực tiếp bằng `for (Throwable t : sqlException)`!",
    ref: "Chương 11 · Slide 6"
  },
  {
    id: "c11_46", ch: 11, kind: "theory", diff: "medium",
    prompt: "So sánh `DatabaseMetaData` (`conn.getMetaData()`) và `ResultSetMetaData` (`rs.getMetaData()`):",
    options: [
      "Cả hai giống hệt nhau",
      "`DatabaseMetaData` chỉ đếm số cột câu SELECT",
      "`DatabaseMetaData` lấy thông tin về toàn bộ HQTCSDL/Driver/danh sách bảng; `ResultSetMetaData` lấy thông tin cột của riêng một kết quả `ResultSet`",
      "`ResultSetMetaData` tạo ra bảng mới trong DB"
    ],
    answer: 2,
    explain: "DatabaseMetaData gắn với Connection (thông tin DBMS, version, tables); ResultSetMetaData gắn với ResultSet (số cột, tên cột, kiểu cột của truy vấn).",
    ref: "Chương 11 · Slide 4, 13"
  },
  {
    id: "c11_47", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Trong bài thực hành Chương 11 (Slide 14), khi bấm nút `EDIT` để sửa sinh viên có `ID = \"SV99\"` (không tồn tại trong bảng `students`), `int rows = pst.executeUpdate();` trả về giá trị nào?",
    options: [
      "Ném SQLException ngay lập tức",
      "Trả về -1",
      "Trả về null",
      "Không ném lỗi, trả về `0` (0 dòng bị ảnh hưởng)"
    ],
    answer: 3,
    explain: "UPDATE hoặc DELETE không khớp dòng nào trong điều kiện WHERE là hoàn toàn hợp lệ về SQL — executeUpdate() trả về `0` để lập trình viên tự thông báo 'Không tìm thấy ID'!",
    ref: "Chương 11 · Slide 10, 14"
  },
  {
    id: "c11_48", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Khi sử dụng lại CÙNG MỘT `Statement st` để mở `ResultSet rs2 = st.executeQuery(sql2)` trong khi đang duyệt `ResultSet rs1` của chính `st` đó, điều gì xảy ra theo đặc tả JDBC?",
    options: [
      "`rs1` sẽ tự động bị ĐÓNG (closed)! Muốn mở đồng thời 2 ResultSet đang duyệt lồng nhau phải tạo 2 đối tượng Statement riêng biệt",
      "Cả `rs1` và `rs2` đều chạy song song bình thường",
      "`rs2` tự nối thêm dòng vào cuối `rs1`",
      "Lỗi biên dịch"
    ],
    answer: 0,
    explain: "Bẫy kinh điển JDBC: Tại một thời điểm, mỗi Statement chỉ giữ được 1 ResultSet mở; gọi executeQuery() lần 2 trên cùng Statement sẽ tự đóng ResultSet trước đó!",
    ref: "Chương 11 · Đặc tả Statement/ResultSet"
  },
  {
    id: "c11_49", ch: 11, kind: "theory", diff: "medium",
    prompt: "Theo bảng trên Slide 8, hai tệp JAR `postgresql-VERSION.jar` và `sqlite-jdbc-VERSION.jar` thuộc nhà cung cấp nào?",
    options: [
      "Microsoft Corporation và Oracle Corporation",
      "The PostgreSQL Global Development Group và Xerial.org",
      "Apache Software Foundation và UCanAccess.com",
      "Sun Microsystems và IBM"
    ],
    answer: 1,
    explain: "Slide 8: PostgreSQL → The PostgreSQL Global Development Group; SQLite → Xerial.org; Apache Derby → Apache Software Foundation.",
    ref: "Chương 11 · Slide 8"
  },
  {
    id: "c11_50", ch: 11, kind: "code", diff: "hard", tier: "10pt",
    prompt: "Khi nạp dữ liệu từ `ResultSet rs` vào bảng `JTable` của Swing (Bài thực hành Slide 14), vì sao cần gọi `model.setRowCount(0);` trước vòng lặp `while (rs.next())` mỗi khi bấm nút `INSERT`/`EDIT`/`DELETE`?",
    options: [
      "Để xóa sạch toàn bộ dữ liệu trong CSDL MySQL",
      "Để đổi Layout Manager sang GridLayout",
      "Để xóa các dòng hiển thị cũ trên `DefaultTableModel` trước khi đổ lại danh sách mới từ DB (tránh bị nhân đôi dòng trên JTable!)",
      "Để đóng Connection tới CSDL"
    ],
    answer: 2,
    explain: "model.setRowCount(0) chỉ dọn sạch bảng hiển thị trên GUI (không đụng DB) để mỗi lần reload sau INSERT/EDIT/DELETE không bị cộng dồn trùng lặp các dòng cũ.",
    ref: "Chương 11 · Slide 14 (Swing + JDBC)"
  }
];
