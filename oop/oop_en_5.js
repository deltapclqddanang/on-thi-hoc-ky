/* ==========================================================================
   Java OOP Exam Studio — English Exam Translations for Ch 10 (GUI) & Ch 11 (JDBC)
   80 entries: c10_01..c10_30 + c11_01..c11_50
   ========================================================================== */

window.OOP_EN_5 = {
  // Ch 10: GUI (AWT, Swing, Layouts, Events)
  "c10_01": {
    p: "In Java, what does AWT stand for, and which package contains it?",
    o: [
      "Abstract Window Toolkit — package java.awt",
      "Application Web Toolkit — package javax.swing",
      "Advanced Widget Tool — package java.sql",
      "Automatic Window Template — package java.util"
    ]
  },
  "c10_02": {
    p: "What is the key platform-dependency difference between AWT (`java.awt`) and Swing (`javax.swing`) components?",
    o: [
      "AWT is platform-independent; Swing is platform-dependent",
      "AWT is platform-dependent (appearance varies by OS); Swing is platform-independent",
      "Both AWT and Swing run only on Windows",
      "AWT is for Web only; Swing is for Console only"
    ]
  },
  "c10_03": {
    p: "According to Chapter 10 Slide 17, what is the relationship between Swing (`javax.swing`) and AWT (`java.awt`)?",
    o: [
      "Swing completely replaces and removes AWT from Java",
      "Swing is part of JFC (Java Foundation Classes) that extends/supplements (does NOT replace) AWT and offers richer components",
      "AWT is a subclass of Swing",
      "Swing cannot use AWT Layout Managers or event packages"
    ]
  },
  "c10_04": {
    p: "In the AWT class hierarchy (Slide 5), which class is the direct superclass of both `Window` and `Panel`?",
    o: ["Frame", "Dialog", "Container", "Button"]
  },
  "c10_05": {
    p: "In the AWT hierarchy (Slide 5), what are the two direct subclasses of `Window`?",
    o: ["Panel and Applet", "Button and Label", "List and Choice", "Frame and Dialog"]
  },
  "c10_06": {
    p: "How do `Panel` and `Dialog` differ according to Slide 10?",
    o: [
      "`Panel` holds other components (NO border and NO title); `Dialog` creates a window WITH a border and title",
      "`Panel` has a border and title; `Dialog` does not",
      "`Panel` cannot hold Buttons; `Dialog` cannot hold TextFields",
      "Neither `Panel` nor `Dialog` is a Container"
    ]
  },
  "c10_07": {
    p: "According to Slide 8, what are two defining characteristics of an AWT `Label`?",
    o: [
      "Editable by users and generates events when clicked",
      "Read-only when displayed and does NOT generate events when interacted with",
      "Used only to display animated images",
      "Always requires a Scrollbar"
    ]
  },
  "c10_08": {
    p: "According to Slide 7, which constructors does `java.awt.Button` provide?",
    o: [
      "Only Button(int width, int height)",
      "Button(String text, int alignment) and Button(int columns)",
      "Button() (empty label) and Button(String text) (specified label)",
      "Button has no public constructors"
    ]
  },
  "c10_09": {
    p: "According to Slide 9, how many lines does `java.awt.TextField` allow and which 4 constructors are listed?",
    o: [
      "Multiple lines; 1 constructor",
      "Read-only; 2 constructors",
      "Up to 2 lines; 3 constructors",
      "Single editable line; 4 constructors: (), (String), (int), (String, int)"
    ]
  },
  "c10_10": {
    p: "Which AWT component (Slide 10) creates a drop-down selection box with a predefined list of items?",
    o: ["Choice", "Scrollbar", "Label", "Panel"]
  },
  "c10_11": {
    p: "Which Layout Manager divides a Container into 5 regions (North, South, East, West, Center) and is the default layout of `Frame`/`JFrame`?",
    o: ["FlowLayout", "BorderLayout", "GridLayout", "CardLayout"]
  },
  "c10_12": {
    p: "What happens if you add two buttons `btn1` and `btn2` to the SAME `BorderLayout.NORTH` region of a `JFrame`?",
    o: [
      "Both buttons appear side by side in NORTH",
      "Throws LayoutOverflowException at runtime",
      "Only the second button (`btn2`) is displayed because each BorderLayout region holds ONLY ONE component",
      "The frame automatically switches to FlowLayout"
    ]
  },
  "c10_13": {
    p: "Which Layout Manager is the DEFAULT layout for `Panel` / `JPanel` (arranging components left-to-right in rows)?",
    o: ["BorderLayout", "GridLayout", "CardLayout", "FlowLayout"]
  },
  "c10_14": {
    p: "When calling the no-arg `new FlowLayout()`, what are the default alignment and horizontal/vertical gaps (Slide 14)?",
    o: [
      "Centered (CENTER), with default hgap = 5 and vgap = 5",
      "Left-aligned, with hgap = 0 and vgap = 0",
      "Right-aligned, with hgap = 10 and vgap = 10",
      "Justified, with hgap = 10 and vgap = 5"
    ]
  },
  "c10_15": {
    p: "When creating `new GridLayout()` with no arguments (Slide 13), what is the default grid size?",
    o: ["2 rows, 2 columns", "1 row, 1 column (expanding columns per added component in 1 row)", "3 rows, 3 columns", "0 rows, 0 columns (throws error)"]
  },
  "c10_16": {
    p: "Which Layout Manager stacks components on top of each other so only one is visible at a time, switching via `next(Container parent)`?",
    o: ["FlowLayout", "GridLayout", "CardLayout", "BorderLayout"]
  },
  "c10_17": {
    p: "Which Java package contains GUI Event classes and Listener interfaces (Slide 16)?",
    o: ["java.sql", "java.io", "java.lang.event", "java.awt.event"]
  },
  "c10_18": {
    p: "In the UML event handling diagram (Slide 16), how are `Event source`, `Event listener`, and `Listener interface` related?",
    o: [
      "Event source aggregates 1..* Event listeners; Event listener implements Listener interface",
      "Event source extends Event listener",
      "Listener interface extends Button",
      "Each Event source can register at most 1 listener"
    ]
  },
  "c10_19": {
    p: "Which item is NOT among the 6 GUI support categories listed on Slide 4?",
    o: [
      "Containers & Components",
      "Database Drivers (JDBC)",
      "Layout managers & Events",
      "Graphics and drawing capabilities & Fonts"
    ]
  },
  "c10_20": {
    p: "In the Calculator exercise (Slide 18), how do you prevent keyboard editing in `JTextField txtResult` while keeping its text clearly readable?",
    o: [
      "txtResult.setVisible(false);",
      "txtResult.setText(null);",
      "txtResult.setEditable(false);",
      "txtResult.removeAll();"
    ]
  },
  "c10_21": {
    p: "When writing `class MyForm extends JFrame implements ActionListener`, which method MUST be overridden?",
    o: [
      "public void onClick(Event e)",
      "public void mousePressed(ActionEvent e)",
      "public boolean actionEvent(Object o)",
      "public void actionPerformed(ActionEvent e)"
    ]
  },
  "c10_22": {
    p: "In the given `JFrame` snippet, why does NO window appear on screen when the program runs?",
    o: [
      "`f.setVisible(true);` was never called",
      "Missing `static` keyword before `JFrame`",
      "`JFrame` does not support `setSize(400, 300)`",
      "Must switch to `BorderLayout` first"
    ]
  },
  "c10_23": {
    p: "In the Swing counter snippet (Slide 17), `txt` initially holds `\"0\"`. After clicking `btn` 3 times, what text appears in `txt`?",
    o: ["3", "0111 (because `+` on String performs concatenation instead of integer addition!)", "111", "Compile-time error"]
  },
  "c10_24": {
    p: "A `JPanel` uses `new GridLayout(2, 3)` and 6 buttons `B1..B6` are added in order. Where is `B4` placed?",
    o: [
      "Row 1, Column 4",
      "Row 2, Column 2",
      "Row 2, Column 1 (filled left-to-right, top-to-bottom)",
      "Row 1, Column 2"
    ]
  },
  "c10_25": {
    p: "If a `JFrame` does NOT call `setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE)`, what happens by default when the user clicks the close (X) button?",
    o: [
      "The JVM exits immediately",
      "Throws WindowClosedException",
      "Removes all buttons inside",
      "The window is merely hidden (`HIDE_ON_CLOSE`), while the Java process keeps running in the background"
    ]
  },
  "c10_26": {
    p: "Look at the `JFrame` code adding buttons `A` and `B` without specifying regions. What is visible when it runs?",
    o: [
      "Only button B filling the CENTER region (default `add(comp)` places into CENTER, so B replaces A)",
      "Both buttons A and B side by side",
      "Only button A",
      "Compile-time error due to missing BorderLayout region"
    ]
  },
  "c10_27": {
    p: "How are Swing component classes (`JButton`, `JLabel`, `JTextField`) named compared to their AWT counterparts?",
    o: [
      "With a `Swing` suffix at the end",
      "With the prefix letter `J` at the beginning",
      "In ALL UPPERCASE letters",
      "Identical class names with no prefix"
    ]
  },
  "c10_28": {
    p: "When sharing one `ActionListener` across buttons `1..9` in the Calculator (Slide 18), which method of `ActionEvent e` returns the button's command string (e.g., `\"7\"`, `\"+\"`)?",
    o: ["e.getText()", "e.getButtonName()", "e.getActionCommand()", "e.getLabelIndex()"]
  },
  "c10_29": {
    p: "Which AWT class does `javax.swing.JFrame` directly extend?",
    o: [
      "java.lang.String",
      "javax.swing.JPanel",
      "java.sql.Connection",
      "java.awt.Frame"
    ]
  },
  "c10_30": {
    p: "In `CardLayout`, what are the default gaps for `new CardLayout()` and which card is displayed first (Slide 15)?",
    o: [
      "Default hgap = 0, vgap = 0; the first component added is displayed first",
      "Default gap = 5; the last component added is displayed first",
      "Default gap = 10; all components display simultaneously",
      "CardLayout has no no-arg constructor"
    ]
  },

  // Ch 11: JDBC (Database Programming in Java OOP)
  "c11_01": {
    p: "What does JDBC stand for in Java, and what is its purpose (Chapter 11 Slide 4)?",
    o: [
      "Java Data Backup Center — hard disk backup",
      "Java Database Connectivity — provides standard APIs for Java programs to connect to and interact with various DBMSs",
      "Java Design Builder Component — Swing form designer",
      "Java Dynamic Bytecode Compiler — compiles .class files"
    ]
  },
  "c11_02": {
    p: "According to Chapter 11 Slide 4, how many main Interfaces and Classes are listed in package `java.sql`?",
    o: [
      "4 Interfaces and 9 Classes",
      "5 Interfaces and 5 Classes",
      "9 Interfaces (Driver, Connection, Statement, PreparedStatement, CallableStatement, ResultSet, ResultSetMetaData, DatabaseMetaData, RowSet) and 4 Classes (DriverManager, Blob, Clob, Types)",
      "All of them are Classes, no Interfaces"
    ]
  },
  "c11_03": {
    p: "In package `java.sql` (Slide 4), which of the following is a CLASS (NOT an Interface)?",
    o: ["Connection", "PreparedStatement", "ResultSet", "DriverManager"]
  },
  "c11_04": {
    p: "In package `java.sql` (Slide 4), which of the following is an INTERFACE (NOT a Class)?",
    o: ["ResultSetMetaData", "DriverManager", "Types", "Blob (per Slide 4 table)"]
  },
  "c11_05": {
    p: "What is the top-to-bottom layered order of the JDBC Architecture on Slide 5?",
    o: [
      "JDBC Driver → Java Application → JDBC API → Database",
      "Java Application → JDBC API → JDBC Driver Manager → JDBC Driver → Database",
      "Database → JDBC Driver Manager → Java Application → JDBC API",
      "JDBC API → JDBC Driver → JDBC Driver Manager → Java Application"
    ]
  },
  "c11_06": {
    p: "What is the correct 4-step sequence to connect and operate on a database using JDBC (Slide 7)?",
    o: [
      "Process ResultSet → Open Connection → Load Driver → Execute Query",
      "Execute Query → Load Driver → Open Connection → Process ResultSet",
      "Load Driver → Establish Connection → Execute Query (Statement/PreparedStatement) → Process ResultSet",
      "Open Connection → Close Connection → Load Driver → Execute Query"
    ]
  },
  "c11_07": {
    p: "Which statement about `SQLException` is TRUE according to Slide 6?",
    o: [
      "SQLException is an Unchecked Exception extending RuntimeException",
      "SQLException cannot chain multiple exceptions",
      "SQLException occurs only for Java syntax errors",
      "SQLException is a Checked Exception; chained exceptions can be retrieved via `getNextException()`, and since Java SE6 it implements `Iterable<Throwable>` for `for-each` traversal"
    ]
  },
  "c11_08": {
    p: "According to the JAR table on Slide 8, which JDBC driver JAR files correspond to MySQL and SQL Server respectively?",
    o: [
      "`mysql-connector-java-VERSION.jar` and `sqljdbc41.jar / sqljdbc42.jar`",
      "`ojdbc8.jar` and `derby.jar`",
      "`sqlite-jdbc.jar` and `ucanaccess.jar`",
      "`postgresql.jar` and `ojdbc6.jar`"
    ]
  },
  "c11_09": {
    p: "According to Slide 8, `ojdbc8.jar` and `ucanaccess-VERSION.jar` are used to connect to which two DBMSs respectively?",
    o: ["MySQL and PostgreSQL", "Oracle and Microsoft Access", "SQL Server and SQLite", "Apache Derby and MySQL"]
  },
  "c11_10": {
    p: "What does `Class.forName(\"com.mysql.jdbc.Driver\");` do (Slide 8), and which Checked Exception is thrown if the driver JAR is missing?",
    o: [
      "Creates a new MySQL table; throws ArithmeticException",
      "Immediately opens a TCP socket on port 3306; throws IOException",
      "Dynamically loads the Driver class into the JVM to register with DriverManager; throws `ClassNotFoundException` if the JAR is missing",
      "Closes all open connections; throws no exception"
    ]
  },
  "c11_11": {
    p: "What is the sample JDBC URL to connect to a local MySQL database `DB_Name` on default port `3306` (Slide 9)?",
    o: [
      "http://localhost:3306/DB_Name",
      "mysql://jdbc:localhost:3306/DB_Name",
      "sql:mysql://127.0.0.1/DB_Name",
      "jdbc:mysql://localhost:3306/DB_Name"
    ]
  },
  "c11_12": {
    p: "Is the given `new Connection(...)` statement valid? If not, why?",
    o: [
      "Compile-time error! `Connection` is an INTERFACE and cannot be instantiated with `new`; use `DriverManager.getConnection(...)`",
      "Completely valid",
      "Invalid only because the password is empty",
      "Fails only at runtime with NullPointerException"
    ]
  },
  "c11_13": {
    p: "What are the return types of `executeQuery()`, `executeUpdate()`, `execute()`, and `executeBatch()` in `Statement` (Slide 10) respectively?",
    o: [
      "`int`, `ResultSet`, `void`, `boolean`",
      "`ResultSet`, `int`, `boolean`, `int[]`",
      "`ResultSet`, `boolean`, `int`, `String[]`",
      "`void`, `int`, `ResultSet`, `int`"
    ]
  },
  "c11_14": {
    p: "To run `DELETE FROM students WHERE Java < 5.0` using `Statement st`, which method is correct and what does it return?",
    o: [
      "`st.executeQuery(sql)` — returns deleted students",
      "`st.executeSelect(sql)` — returns `true`",
      "`st.executeUpdate(sql)` — returns an `int` indicating the number of affected (deleted) rows",
      "`st.executeBatch(sql)` — returns a status message"
    ]
  },
  "c11_15": {
    p: "What happens if you call `st.executeQuery(\"INSERT INTO students VALUES ('SV04','Hoa',9,'')\")` on a `Statement st`?",
    o: [
      "Inserts successfully and returns an empty ResultSet",
      "Compile-time error because executeQuery rejects INSERT strings",
      "Returns integer 1",
      "Compiles, but throws `SQLException` at runtime because `executeQuery()` only supports `SELECT` queries returning a `ResultSet`"
    ]
  },
  "c11_16": {
    p: "Slide 11 contains a typo (`conn.createPreparedStatement()`). What is the ACTUAL standard `java.sql.Connection` method to create a `PreparedStatement`?",
    o: [
      "`PreparedStatement pst = conn.prepareStatement(sql);` (passing the parameterized SQL string)",
      "`PreparedStatement pst = new PreparedStatement(sql);`",
      "`PreparedStatement pst = DriverManager.prepareStatement(sql);`",
      "`PreparedStatement pst = conn.createStatement(sql);`"
    ]
  },
  "c11_17": {
    p: "What is the biggest advantage of `PreparedStatement` over `Statement` when handling user input from a GUI?",
    o: [
      "Does not require an open `Connection`",
      "Supports `?` placeholders safely (preventing SQL Injection) and precompiles the SQL for better repeated performance",
      "Automatically renders a Swing JTable",
      "Never throws SQLException"
    ]
  },
  "c11_18": {
    p: "Identify the bug in the given `PreparedStatement` INSERT code:",
    o: [
      "Wrong method name `setDouble`",
      "Missing `FROM` after `INSERT INTO`",
      "Invalid parameter index! JDBC `?` placeholder indices are 1-based (`1, 2, 3`), so `setString(0, ...)` throws `SQLException` at runtime",
      "The code is completely correct"
    ]
  },
  "c11_19": {
    p: "Examine the `PreparedStatement` snippet calling `pst.executeQuery(sql)` on the last line. What happens?",
    o: [
      "Runs normally and returns row SV01",
      "Compile-time error because PreparedStatement has no executeQuery(String)",
      "Returns all rows in students",
      "Compiles (inherited from Statement), but throws `SQLException` at runtime! You must call no-arg `pst.executeQuery()`"
    ]
  },
  "c11_20": {
    p: "Why does the given `ResultSet` snippet throw `SQLException` ('Before start of result set') at line (2)?",
    o: [
      "Because a `ResultSet` cursor initially sits BEFORE the first row (beforeFirst); you MUST call `rs.next()` first before reading any column",
      "Because `rs.getInt(\"Name\")` must be used",
      "Because `executeQuery` omits column `Name`",
      "Because `Class.forName` is missing at line (2)"
    ]
  },
  "c11_21": {
    p: "Using a default `conn.createStatement()`, what happens when executing `rs.last()` (or `rs.previous()`)?",
    o: [
      "Jumps directly to the last row of `students`",
      "Throws `SQLException` at runtime because the default ResultSet is `TYPE_FORWARD_ONLY`; scrollable methods require `TYPE_SCROLL_INSENSITIVE` or `TYPE_SCROLL_SENSITIVE`",
      "Returns `false` silently",
      "Compile-time error because `ResultSet` has no `last()` method"
    ]
  },
  "c11_22": {
    p: "What is the difference between `ResultSet.TYPE_SCROLL_INSENSITIVE` and `ResultSet.TYPE_SCROLL_SENSITIVE` (Slide 12)?",
    o: [
      "`INSENSITIVE` cannot call `next()`; `SENSITIVE` can",
      "`INSENSITIVE` only reads integers; `SENSITIVE` reads Strings",
      "Both allow bidirectional scrolling, but `INSENSITIVE` does not reflect underlying DB changes made while open, whereas `SENSITIVE` reflects them",
      "`SENSITIVE` automatically deletes old DB records"
    ]
  },
  "c11_23": {
    p: "On a scrollable `ResultSet` with 5 rows (1..5), the cursor is currently at row 4. After calling `rs.relative(-2)`, which row is the cursor on?",
    o: ["Row 1", "Row 5", "Throws an exception because `relative` rejects negative numbers", "Row 2 (moves backward 2 rows: 4 - 2 = 2)"]
  },
  "c11_24": {
    p: "On a scrollable `ResultSet` with 5 rows (1..5), which rows do `rs.absolute(3)` and `rs.absolute(-1)` move the cursor to respectively?",
    o: [
      "Row 3 and Row 5 (last row, since negative indices count backward from the end)",
      "Row 4 and Row 1",
      "Row 3 and throws SQLException",
      "Row 2 and Row 0"
    ]
  },
  "c11_25": {
    p: "How do you obtain a `ResultSetMetaData` object from a `ResultSet rs` (Slide 13)?",
    o: [
      "ResultSetMetaData rsmd = conn.getMetaData();",
      "ResultSetMetaData rsmd = rs.getMetaData();",
      "ResultSetMetaData rsmd = new ResultSetMetaData(rs);",
      "ResultSetMetaData rsmd = st.getResultMetaData();"
    ]
  },
  "c11_26": {
    p: "Given table `students(ID, Name, Java, GhiChu)` and query `SELECT ID, Name, Java FROM students`, what do `rsmd.getColumnCount()` and `rsmd.getColumnName(2)` return?",
    o: [
      "4 and \"ID\"",
      "3 and \"Java\"",
      "3 (columns in the SELECT result) and \"Name\" (2nd column, 1-based)",
      "4 and \"Name\""
    ]
  },
  "c11_27": {
    p: "Which method of `ResultSetMetaData` (Slide 13) returns the SQL data type name of column `index`?",
    o: ["getColumnCount()", "getColumnName(index)", "getTableName(index)", "getColumnTypeName(index)"]
  },
  "c11_28": {
    p: "Which `for` loop correctly prints all column names using `ResultSetMetaData rsmd` without throwing `SQLException`?",
    o: [
      "`for (int i = 1; i <= n; i++) System.out.println(rsmd.getColumnName(i));`",
      "`for (int i = 0; i < n; i++) System.out.println(rsmd.getColumnName(i));`",
      "`for (int i = 0; i <= n; i++) System.out.println(rsmd.getColumnName(i));`",
      "`for (int i = 1; i < n; i++) System.out.println(rsmd.getColumnName(i));`"
    ]
  },
  "c11_29": {
    p: "Among the three Statement interfaces in `java.sql`, which one is specifically designed to call database Stored Procedures?",
    o: ["Statement", "CallableStatement", "PreparedStatement", "ResultSet"]
  },
  "c11_30": {
    p: "Why is string concatenation inside a `Statement` query (`\"... WHERE username = '\" + user + \"'\"`) a critical security flaw?",
    o: [
      "Because `+` cannot concatenate Strings in Java",
      "Because `Statement` cannot execute `SELECT`",
      "It enables SQL Injection (e.g., `' OR '1'='1` turns the WHERE clause permanently true, bypassing authentication)",
      "It only slows GUI rendering by 1 millisecond"
    ]
  },
  "c11_31": {
    p: "For `String sql = \"UPDATE students SET Java = ? WHERE ID = ?\";`, which two parameter setters update student `\"SV02\"` to score `9.0`?",
    o: [
      "`pst.setString(1, \"SV02\"); pst.setDouble(2, 9.0);`",
      "`pst.setDouble(0, 9.0); pst.setString(1, \"SV02\");`",
      "`pst.setInt(1, 9); pst.setInt(2, 2);`",
      "`pst.setDouble(1, 9.0); pst.setString(2, \"SV02\");`"
    ]
  },
  "c11_32": {
    p: "When executing a DDL statement `st.executeUpdate(\"CREATE TABLE test(id INT)\")`, what `int` value is returned?",
    o: ["0 (for DDL statements that return nothing)", "1", "-1", "Throws SQLException because executeUpdate cannot run CREATE"]
  },
  "c11_33": {
    p: "When calling `boolean isResultSet = st.execute(sql);`, what does returning `true` indicate?",
    o: [
      "An INSERT added exactly 1 row",
      "The first result is a `ResultSet` object (retrievable via `st.getResultSet()`)",
      "The database connection was just closed",
      "The SQL statement has a syntax error"
    ]
  },
  "c11_34": {
    p: "For `SELECT ID, Name FROM students`, how can you validly read the `Name` column from the current row of `ResultSet rs`?",
    o: [
      "`rs.getString(0)`",
      "`rs.getString(1)`",
      "Both `rs.getString(2)` (1-based column index) and `rs.getString(\"Name\")` (column name) are valid",
      "`rs.getColumn(\"Name\")`"
    ]
  },
  "c11_35": {
    p: "When manually closing JDBC resources inside a `finally` block, what is the proper closing order?",
    o: [
      "Connection → Statement → ResultSet",
      "Statement → Connection → ResultSet",
      "Only close ResultSet; Connection closes automatically",
      "ResultSet → Statement (or PreparedStatement) → Connection (reverse of opening order)"
    ]
  },
  "c11_36": {
    p: "Why can `Connection`, `PreparedStatement`, and `ResultSet` be declared inside a `try-with-resources` header?",
    o: [
      "Because all three extend `java.lang.AutoCloseable` (since Java 7), so they close automatically in reverse order when exiting `try`",
      "Because the JVM ignores all SQLExceptions inside try-with-resources",
      "Because they implement Comparable",
      "The snippet fails to compile without catch/finally"
    ]
  },
  "c11_37": {
    p: "What is the default `autoCommit` mode of a newly opened JDBC `Connection`, and what must you do first to run a multi-statement Transaction with `commit()` / `rollback()`?",
    o: [
      "Default is `autoCommit = false`; just call `conn.commit()`",
      "Default is `autoCommit = true`; you MUST call `conn.setAutoCommit(false);` first before manual `commit()` / `rollback()`",
      "JDBC does not support `rollback()`",
      "You must call `rs.rollback()`"
    ]
  },
  "c11_38": {
    p: "Given 3 rows (`SV01`, `SV02`, `SV03`) in `students`, what does the snippet using `if (rs.next())` print?",
    o: [
      "SV01 SV02 SV03 ",
      "SV02 SV03 ",
      "Only `SV01 ` (because `if` advances the cursor just once instead of looping with `while`)",
      "Throws SQLException"
    ]
  },
  "c11_39": {
    p: "Given 3 rows (`SV01`, `SV02`, `SV03`), what does the snippet that accidentally calls `rs.next()` TWICE per loop print?",
    o: [
      "SV01 SV02 SV03 ",
      "SV01 SV03 ",
      "SV03 ",
      "Only `SV02 ` (iter 1: while→SV01, if→SV02 prints SV02; iter 2: while→SV03, if→past end returns false)"
    ]
  },
  "c11_40": {
    p: "In package `java.sql` (Slide 4), what database data types do `Blob` and `Clob` represent?",
    o: [
      "`Blob`: Binary Large Object (images, files); `Clob`: Character Large Object (large text)",
      "`Blob`: big integer; `Clob`: big float",
      "`Blob`: password; `Clob`: timestamp",
      "`Blob` and `Clob` are Swing GUI panels"
    ]
  },
  "c11_41": {
    p: "Which pair of `Statement` methods queues multiple SQL commands into a batch and executes them together returning `int[]` (Slide 10)?",
    o: [
      "`st.putBatch(sql)` and `st.runBatch()`",
      "`st.addBatch(sql1); st.addBatch(sql2); int[] counts = st.executeBatch();`",
      "`st.executeQuery(sql1, sql2)`",
      "`st.setBatch(sql1)` and `st.executeUpdate()`"
    ]
  },
  "c11_42": {
    p: "According to Slide 6, what are the roles of `JDBC Driver` and `Driver Manager` respectively?",
    o: [
      "Driver Manager writes SQL queries; JDBC Driver draws JTable",
      "Both only compress JAR files",
      "JDBC Driver handles communication between the Java app and the DB; Driver Manager manages database drivers",
      "Driver Manager is the name of the MySQL database"
    ]
  },
  "c11_43": {
    p: "If column `Java` of student `SV03` is SQL `NULL` in the DB, what happens when calling `double d = rs.getDouble(\"Java\");`?",
    o: [
      "Throws NullPointerException immediately",
      "Returns -1.0",
      "Compile-time error because double cannot hold null",
      "Returns `0.0`; to check whether the database column was actually SQL `NULL`, call `rs.wasNull()` right afterward"
    ]
  },
  "c11_44": {
    p: "If a `PreparedStatement` has two `?` placeholders (`Name = ? AND Java >= ?`), and you only call `pst.setString(1, \"An\")` before calling `pst.executeQuery()`, what happens?",
    o: [
      "Throws `SQLException` at runtime (missing value for parameter 2)",
      "Automatically sets parameter 2 to 0.0",
      "Compile-time error",
      "Silently drops `AND Java >= ?`"
    ]
  },
  "c11_45": {
    p: "Which enhanced `for` loop is valid for iterating over a `SQLException sqlEx` since Java SE6 (Slide 6)?",
    o: [
      "`for (String s : sqlEx)`",
      "`for (Throwable t : sqlEx) { System.out.println(t.getMessage()); }`",
      "`for (Connection c : sqlEx)`",
      "`for (ResultSet r : sqlEx)`"
    ]
  },
  "c11_46": {
    p: "How does `DatabaseMetaData` (`conn.getMetaData()`) differ from `ResultSetMetaData` (`rs.getMetaData()`)?",
    o: [
      "They are identical",
      "`DatabaseMetaData` only counts SELECT columns",
      "`DatabaseMetaData` describes the overall DBMS/driver/tables; `ResultSetMetaData` describes the columns of a specific `ResultSet`",
      "`ResultSetMetaData` creates new tables in the DB"
    ]
  },
  "c11_47": {
    p: "In the Chapter 11 exercise (Slide 14), if `EDIT` executes an `UPDATE students ... WHERE ID = 'SV99'` where `SV99` does not exist, what does `pst.executeUpdate()` return?",
    o: [
      "Throws SQLException immediately",
      "Returns -1",
      "Returns null",
      "Throws no error and returns `0` (0 rows affected)"
    ]
  },
  "c11_48": {
    p: "According to the JDBC specification, what happens if you reuse the SAME `Statement st` to execute a second `ResultSet rs2 = st.executeQuery(sql2)` while still iterating over `rs1` from `st`?",
    o: [
      "`rs1` is automatically CLOSED! Simultaneous open ResultSets require separate `Statement` instances",
      "Both `rs1` and `rs2` stay open normally",
      "`rs2` appends its rows to `rs1`",
      "Compile-time error"
    ]
  },
  "c11_49": {
    p: "According to the Slide 8 table, who provides `postgresql-VERSION.jar` and `sqlite-jdbc-VERSION.jar`?",
    o: [
      "Microsoft Corporation and Oracle Corporation",
      "The PostgreSQL Global Development Group and Xerial.org",
      "Apache Software Foundation and UCanAccess.com",
      "Sun Microsystems and IBM"
    ]
  },
  "c11_50": {
    p: "When reloading `students` from JDBC into a Swing `JTable` after clicking `INSERT`/`EDIT`/`DELETE` (Slide 14), why should you call `model.setRowCount(0);` before `while (rs.next())`?",
    o: [
      "To delete all rows in the MySQL database",
      "To switch the layout manager to GridLayout",
      "To clear old displayed rows in `DefaultTableModel` before repopulating fresh DB rows (preventing duplicate rows in the JTable)",
      "To close the database Connection"
    ]
  }
};
