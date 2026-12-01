window.OOP_EN_2 = {
  "c4_01": {
    p: "What are the correct ways to get the length/size of an Array (a), a String (s), and an ArrayList (list) respectively in Java?",
    o: ["a.length(), s.length, list.size()", "a.length, s.length(), list.size()", "a.size(), s.length(), list.length", "a.length, s.size(), list.length()"]
  },
  "c4_02": {
    p: "Which array declaration has INVALID syntax in Java?",
    o: ["int[] a = new int[5];", "int a[] = new int[5];", "int []a = {1, 2, 3};", "int[5] a = new int[];"]
  },
  "c4_03": {
    p: "What are the default values of newly allocated array elements for int[], boolean[], and String[]?",
    o: ["0 false null", "0 true \"\"", "null false null", "Compile-time error because elements are uninitialized"]
  },
  "c4_04": {
    p: "Array reference aliasing trap: What does the following code print?",
    o: ["6 100", "100 100", "6 6", "Compile-time error"]
  },
  "c4_05": {
    p: "Comparing two arrays with identical contents (`==`, `.equals()`, `Arrays.equals()`): What is printed?",
    o: ["false true true", "false false true", "true true true", "false false false"]
  },
  "c4_06": {
    p: "What does `Arrays.copyOf` print when the new length is GREATER than the original int array length?",
    o: ["[5, 9]", "[5, 9, 0, 0]", "[5, 9, null, null]", "Throws ArrayIndexOutOfBoundsException"]
  },
  "c4_07": {
    p: "What array does `Arrays.copyOfRange(a, 1, 4)` produce?",
    o: ["[20, 30, 40]", "[20, 30, 40, 50]", "[10, 20, 30, 40]", "[20, 30]"]
  },
  "c4_08": {
    p: "What precondition is MANDATORY before calling `Arrays.binarySearch(a, value)` to guarantee an accurate result?",
    o: [
      "Array a must not contain 0",
      "Array a must be sorted in ascending order first (e.g., via Arrays.sort(a))",
      "Array a must have an even length",
      "Array a must be converted to an ArrayList first"
    ]
  },
  "c4_09": {
    p: "What does `Arrays.binarySearch` return on a sorted array when the target value is NOT FOUND?",
    o: ["2", "-1", "-3", "Throws an exception"]
  },
  "c4_10": {
    p: "What is the difference between `Arrays.toString(m)` and `Arrays.deepToString(m)` on a 2D array?",
    o: [
      "Arrays.toString(m) prints object hash references of each row (e.g., [[I@..., [I@...]); Arrays.deepToString(m) prints all nested element values",
      "Both print the exact same output",
      "Arrays.deepToString only works on 1D arrays",
      "Arrays.toString causes a compile-time error on 2D arrays"
    ]
  },
  "c4_11": {
    p: "Jagged (ragged) 2D array trap: What does the following code print?",
    o: ["3 4 1", "3 2 1", "7 4 1", "Compile-time error because rows have different column counts"]
  },
  "c4_12": {
    p: "Which ArrayList declaration causes a COMPILE-TIME ERROR?",
    o: ["ArrayList<Integer> a = new ArrayList<>();", "ArrayList<Double> b = new ArrayList<>(10);", "ArrayList<char> c = new ArrayList<>();", "ArrayList<Boolean> d = new ArrayList<>();"]
  },
  "c4_13": {
    p: "`new ArrayList<>(10)` initial capacity vs. `size()` trap: What is printed?",
    o: ["10", "11", "1", "0"]
  },
  "c4_14": {
    p: "Classic `remove()` overload trap on `ArrayList<Integer>`: What list is printed?",
    o: ["[10, 20]", "[1, 20]", "[10, 1]", "Compile-time error"]
  },
  "c4_15": {
    p: "`remove(int index)` vs. `remove(Object o)` on `ArrayList<Integer>`: What list is printed?",
    o: ["[3]", "[2, 3]", "[1, 3]", "Throws IndexOutOfBoundsException"]
  },
  "c4_16": {
    p: "Auto-unboxing a `null` Wrapper object: What happens?",
    o: ["Prints 0", "Prints null", "Compile-time error", "Compiles, then throws NullPointerException at runtime"]
  },
  "c4_17": {
    p: "Integer Cache (-128 to 127) trap when comparing Wrapper references with `==`: What is printed?",
    o: ["true true", "true false", "false false", "false true"]
  },
  "c4_18": {
    p: "What list is printed after inserting and replacing elements in the ArrayList?",
    o: ["[X, Z, W]", "[X, W, Y]", "[Z, X, W]", "[X, Z, Y, W]"]
  },
  "c4_19": {
    p: "What does the following code using `Arrays.fill` and `Arrays.sort` print?",
    o: ["[5, 5, 5, 9]", "[9, 5, 5, 5]", "[1, 2, 3, 9]", "[5, 5, 5, 5]"]
  },
  "c4_20": {
    p: "What are the Java Wrapper class names for primitives `int` and `char` respectively?",
    o: ["Int and Char", "Integer and Char", "Integer and Character", "Int and Character"]
  },
  "c4_21": {
    p: "Given `B = {1, 8, 6}` and `C = {1, 6, 8}`, why does `Arrays.equals(B, C)` evaluate to `false`?",
    o: ["Different data types", "Different lengths", "Different element ordering", "They are actually equal"]
  },
  "c4_22": {
    p: "Based on the 3×4 matrix in the lecture, what are the values of `a[2][1]` and `a[0][3]` respectively?",
    o: ["0 and 0", "5 and 9", "3 and 0", "0 and 9"]
  },
  "c4_23": {
    p: "2D array allocation dimension trap: Which declaration causes a COMPILE-TIME ERROR?",
    o: ["int[][] a = new int[3][5];", "int[][] b = new int[3][];", "int[][] c = new int[][5];", "int[][] d = { {1}, {2, 3} };"]
  },
  "c4_24": {
    p: "What happens if you access `b[0][0]` immediately after `int[][] b = new int[3][];`?",
    o: [
      "Returns 0",
      "Throws NullPointerException because each row reference (b[0], b[1], b[2]) is currently null",
      "Throws ArrayIndexOutOfBoundsException",
      "Compile-time error"
    ]
  },
  "c4_25": {
    p: "Given `a = {2, 4, 6, 8, 10}`, what does `Arrays.binarySearch(a, 1, 3, 8)` return?",
    o: [
      "Returns 3 (found 8 at index 3)",
      "Returns a negative value (-4) because the half-open search range [1, 3) only checks indices 1 and 2 ({4, 6})",
      "Returns 0",
      "Throws ArrayIndexOutOfBoundsException"
    ]
  },
  "c4_26": {
    p: "What sum is computed by this nested `for-each` traversal of a jagged 2D array?",
    o: ["10", "15", "6", "Compile-time error because rows differ in length"]
  },
  "c4_27": {
    p: "Removing elements while iterating forward through an ArrayList: What list is printed?",
    o: ["[3]", "[2, 3]", "[]", "Throws IndexOutOfBoundsException"]
  },
  "c4_28": {
    p: "Zero-length vs. negative-length array allocation: What happens when running both statements?",
    o: [
      "Both (1) and (2) fail to compile",
      "(1) is valid (empty array of length 0); (2) compiles, then throws NegativeArraySizeException at runtime",
      "Both (1) and (2) execute normally",
      "(1) throws an exception; (2) is valid"
    ]
  },
  "c4_29": {
    p: "What are the explicit conversion methods between `int` and `Integer` (manual boxing and unboxing)?",
    o: ["Integer.valueOf(a) and a.intValue()", "Integer.toString(a) and a.toInt()", "Integer.box(a) and a.unbox()", "Integer.newInt(a) and a.getInt()"]
  },
  "c4_30": {
    p: "Passing an anonymous array to `Arrays.equals`: What is printed?",
    o: ["true", "false", "Compile-time error", "Throws NullPointerException"]
  },

  "c5_01": {
    p: "Which three interfaces does `java.lang.String` implement?",
    o: ["Serializable, Comparable, CharSequence", "Cloneable, Iterable, CharSequence", "Serializable, List, Comparable", "Comparable, Runnable, CharSequence"]
  },
  "c5_02": {
    p: "When \"Welcome\" is not yet in the pool, how many String objects are created by `String s = new String(\"Welcome\");`?",
    o: [
      "1 String object only",
      "2 String objects (1 in the String Constant Pool and 1 in the Heap) plus 1 reference variable s",
      "3 reference variables",
      "0 objects until a method is invoked"
    ]
  },
  "c5_03": {
    p: "Comparing String Constant Pool vs. Heap references (`==` vs. `.equals()`): What is printed?",
    o: ["true false false", "true false true", "true true true", "false false true"]
  },
  "c5_04": {
    p: "Runtime String concatenation with a variable vs. compile-time constant concatenation: What is printed?",
    o: ["true true", "false true", "false false", "true false"]
  },
  "c5_05": {
    p: "Left-to-right `+` evaluation trap (`50 + 30 + \"Sachin\" + 40 + 40`): What is printed?",
    o: ["5030Sachin4040", "80Sachin80", "80Sachin4040", "5030Sachin80"]
  },
  "c5_06": {
    p: "String immutability trap (ignoring return values of `trim()` and `toUpperCase()`): What is printed?",
    o: ["[HELLO]", "[  HELLO  ]", "[  hello  ]", "[hello]"]
  },
  "c5_07": {
    p: "What are the return values of `\"apple\".compareTo(\"banana\")` and `\"Java\".equalsIgnoreCase(\"jAvA\")`?",
    o: ["Positive integer and true", "Negative integer and true", "0 and false", "Negative integer and false"]
  },
  "c5_08": {
    p: "What do `\"abcdef\".substring(2, 5)` and `\"abcdef\".substring(4)` return respectively?",
    o: ["\"cde\" and \"ef\"", "\"cdef\" and \"ef\"", "\"bcd\" and \"def\"", "\"cde\" and \"def\""]
  },
  "c5_09": {
    p: "`indexOf()` with `fromIndex` and a missing character: What is printed?",
    o: ["1 -1", "3 -1", "3 0", "5 -1"]
  },
  "c5_10": {
    p: "Distinguishing `isEmpty()` vs. `trim().isEmpty()` on a whitespace-only string: What is printed?",
    o: ["true true", "false true", "false false", "true false"]
  },
  "c5_11": {
    p: "Classic `StringBuilder.equals()` trap (does NOT override `Object.equals()`): What is printed?",
    o: ["true true", "false true", "false false", "true false"]
  },
  "c5_12": {
    p: "What is the default initial capacity created by the no-arg constructor `new StringBuilder()`?",
    o: ["0", "8", "16", "32"]
  },
  "c5_13": {
    p: "Tracing in-place mutable `StringBuilder` operations (`append`, `delete`, `reverse`): What is printed?",
    o: ["avaJ-oll", "avaJ-olleH", "llo-Java", "avaJ-ol"]
  },
  "c5_14": {
    p: "What is the primary difference between `StringBuilder` and `StringBuffer`?",
    o: [
      "StringBuilder is immutable whereas StringBuffer is mutable",
      "StringBuilder is non-synchronized (not thread-safe) and therefore faster than StringBuffer",
      "StringBuilder uses the String Constant Pool",
      "StringBuffer does not implement CharSequence"
    ]
  },
  "c5_15": {
    p: "What components make up the `java.util.regex` package?",
    o: [
      "1 interface (MatchResult) and 3 classes (Matcher, Pattern, PatternSyntaxException)",
      "Only 1 class named Regex",
      "2 classes: String and StringBuilder",
      "3 interfaces and 1 class"
    ]
  },
  "c5_16": {
    p: "Regex dot `.` metacharacter trap in `String.split(\".\")`: What array length is printed?",
    o: ["4", "0", "1", "11"]
  },
  "c5_17": {
    p: "Which regular expression accurately matches the phone format '0xxx-xxx-xxx' (digits only)?",
    o: ["\"0\\\\d{3}-\\\\d{3}-\\\\d{3}\"", "\"0\\\\w{3}-\\\\w{3}-\\\\w{3}\"", "\"0[a-z]{3}-[0-9]{3}-[0-9]{3}\"", "\"0\\\\d+-\\\\d+\""]
  },
  "c5_18": {
    p: "What string is printed by this `String.valueOf(int)` and `replace()` snippet?",
    o: ["1920", "1929", "1020", "Compile-time error"]
  },
  "c5_19": {
    p: "Which exception is thrown when calling `charAt()` with an out-of-range index?",
    o: ["Prints an empty character", "ArrayIndexOutOfBoundsException", "StringIndexOutOfBoundsException", "NullPointerException"]
  },
  "c5_20": {
    p: "Which string matches the regular expression `\"^[A-Za-z]+\\\\d{2}$\"`?",
    o: ["\"Java2026\"", "\"12Java\"", "\"OOP26\"", "\"OOP_26\""]
  },
  "c5_21": {
    p: "What does converting a `char[]` array to a `String` via `new String(charArray)` print?",
    o: ["strings", "[s, t, r, i, n, g, s]", "Compile-time error", "7"]
  },
  "c5_22": {
    p: "What does `replace(CharSequence, CharSequence)` print in this snippet?",
    o: ["OOP is fun, java is cool", "OOP is fun, OOP is cool", "java is fun, OOP is cool", "Compile-time error"]
  },
  "c5_23": {
    p: "Case-sensitivity trap in `String.contains()`: What is printed?",
    o: ["true true", "false true", "true false", "false false"]
  },
  "c5_24": {
    p: "Using `intern()` to return the canonical String Constant Pool reference: What is printed?",
    o: ["false", "true", "Compile-time error", "Throws NullPointerException"]
  },
  "c5_25": {
    p: "`substring(start, end)` when `start == end` vs. `start > end`: What happens?",
    o: [
      "(1) prints [] (empty string); (2) throws StringIndexOutOfBoundsException",
      "(1) prints [l]; (2) prints [el]",
      "Both (1) and (2) print []",
      "Both (1) and (2) cause compile-time errors"
    ]
  },
  "c5_26": {
    p: "Concatenating with `null`: How do the `+` operator and `.concat()` method differ?",
    o: [
      "(1) prints 'Hi null'; (2) throws NullPointerException",
      "Both (1) and (2) print 'Hi null'",
      "Both (1) and (2) throw NullPointerException",
      "(1) prints 'Hi '; (2) prints 'Hi null'"
    ]
  },
  "c5_27": {
    p: "What string does `String.join(\"-\", \"2026\", \"12\", \"01\")` produce?",
    o: ["20261201", "2026-12-01", "-2026-12-01-", "Compile-time error"]
  },
  "c5_28": {
    p: "`length()` vs. `capacity()` of `new StringBuilder(\"Java\")`: What is printed?",
    o: ["4 4", "4 16", "4 20", "16 20"]
  },
  "c5_29": {
    p: "Which regular expression matches the date format `dd/MM/yyyy` such as \"01/12/2026\"?",
    o: ["\"\\\\d{2}/\\\\d{2}/\\\\d{4}\"", "\"\\\\d{4}/\\\\d{2}/\\\\d{2}\"", "\"[a-z]{2}/[a-z]{2}/[0-9]{4}\"", "\"\\\\d{2}-\\\\d{2}-\\\\d{4}\""]
  },
  "c5_30": {
    p: "When is `PatternSyntaxException` thrown in `java.util.regex`?",
    o: [
      "When the input string fails to match the pattern",
      "When the regular expression passed to Pattern.compile(regex) has invalid syntax (e.g., unclosed '[0-9')",
      "When the input string is null",
      "When using StringBuilder"
    ]
  },

  "c6_01": {
    p: "What are the three fundamental characteristics of an Object in OOP?",
    o: [
      "State, Behavior, and Identity",
      "Inheritance, Polymorphism, and Abstraction",
      "Public, Private, and Protected",
      "Field, Static, and Final"
    ]
  },
  "c6_02": {
    p: "Which five member types can a Java Class contain?",
    o: [
      "Fields, Methods, Constructors, Blocks, and Nested classes/interfaces",
      "Only Fields and Methods",
      "Only main() and static variables",
      "Local variables, loops, and arrays"
    ]
  },
  "c6_03": {
    p: "What are the three ways to initialize an object's data in Java?",
    o: [
      "Through reference variables (fields), through methods, and through constructors",
      "Through loops, switch, and Scanner",
      "Through package, import, and interface",
      "Only through a constructor"
    ]
  },
  "c6_04": {
    p: "Which four modifiers are NOT ALLOWED on a Java Constructor?",
    o: ["public, private, protected, default", "abstract, static, final, synchronized", "int, double, boolean, String", "new, this, super, return"]
  },
  "c6_05": {
    p: "Inspect class `Book` carefully (`void Book()`). When running `new Book()` in `main()`, what is printed?",
    o: ["Created!", "Nothing is printed (void Book() is a regular method, not a constructor)", "Compile-time error because constructors cannot have void", "Throws NullPointerException"]
  },
  "c6_06": {
    p: "Loss of default constructor trap: What happens when compiling this code?",
    o: [
      "c.model holds null",
      "Compile-time error because defining a parameterized constructor suppresses the default no-arg constructor Car()",
      "c.model holds \"\"",
      "Throws RuntimeException"
    ]
  },
  "c6_07": {
    p: "Variable shadowing trap (forgetting `this.` when parameter name matches field name): What is printed?",
    o: ["Triet", "Default", "null", "Compile-time error"]
  },
  "c6_08": {
    p: "Constructor chaining rule with `this(...)`: Is the following code valid?",
    o: [
      "Valid; prints Init then sets x=0, y=0",
      "Compile-time error because this(...) MUST be the very first statement in a constructor",
      "Compile-time error because constructor overloading is forbidden",
      "Only fails at runtime"
    ]
  },
  "c6_09": {
    p: "Static variable vs. instance variable: What does the following code print?",
    o: ["2 2", "1 1", "2 1", "1 2"]
  },
  "c6_10": {
    p: "Accessing a `static` field through a `null` object reference: What happens?",
    o: ["Throws NullPointerException", "Prints 2 (NO exception — resolved at compile time by reference type)", "Compile-time error", "Prints 0"]
  },
  "c6_11": {
    p: "Execution order of static initializer block, instance initializer block, and constructor: What string is printed?",
    o: ["SIC SIC", "SICIC", "SSICIC", "ISCSIC"]
  },
  "c6_12": {
    p: "Two reference variables pointing to the same object on the Heap: What is printed?",
    o: ["10 false", "25 true", "10 true", "25 false"]
  },
  "c6_13": {
    p: "What is the effect of declaring a Constructor `private` (e.g., `private Singleton() {}`)?",
    o: [
      "Compile-time error because constructors must be public",
      "Valid — prevents external classes from instantiating via new Singleton(), allowing creation only from inside the class",
      "Java automatically converts private to public",
      "Objects cannot be created anywhere, even inside the same class"
    ]
  },
  "c6_14": {
    p: "Where can a blank `final` instance field (`final int ID;`) be assigned its value?",
    o: [
      "Inside any setter method",
      "Inside every constructor (or an instance initializer block) before object construction completes",
      "Blank final fields are forbidden — always a compile-time error",
      "Reassigned as many times as needed inside the constructor"
    ]
  },
  "c6_15": {
    p: "Constructor overloading combined with `this(...)`: What is printed?",
    o: ["0", "5", "25", "Compile-time error"]
  },
  "c6_16": {
    p: "Recursive constructor call trap: What error does this code produce?",
    o: ["Runs normally", "Compile-time error: recursive constructor invocation", "Throws StackOverflowError at runtime", "Creates a default object"]
  },
  "c6_17": {
    p: "Field initializer vs. constructor assignment order: What values are printed?",
    o: ["20 5", "20 15", "10 15", "20 25"]
  },
  "c6_18": {
    p: "When a Heap object no longer has any active reference pointing to it (e.g., `s = null;`), what happens in Java?",
    o: [
      "The program immediately throws NullPointerException",
      "The object becomes eligible for automatic memory reclamation by the Garbage Collector",
      "The programmer must manually call delete(s) like in C++",
      "The object is converted into a static variable"
    ]
  },
  "c6_19": {
    p: "Using `return;` inside a Constructor: Does the following code compile?",
    o: [
      "Compile-time error because return is strictly forbidden in constructors",
      "Valid — a bare 'return;' (with no value) may be used to exit a constructor early",
      "Compile-time error unless returning 'this'",
      "Only valid inside a static block"
    ]
  },
  "c6_20": {
    p: "How does the QuickSort algorithm work?",
    o: [
      "Partitions the array into subarrays by comparing elements against a pivot and recursively sorts until subarray length is 1",
      "Always swaps adjacent elements only",
      "Only works on ArrayList",
      "Requires no element comparisons"
    ]
  },
  "c6_21": {
    p: "Which of the following is an example of a LOGICAL (non-physical) object?",
    o: ["A pencil", "An apple", "A book", "A Bank (BANK)"]
  },
  "c6_22": {
    p: "Default values of uninitialized instance fields (String, int, boolean): What is printed?",
    o: ["null-0-false", "\"\"-0-false", "null-0-true", "Compile-time error because fields are unassigned"]
  },
  "c6_23": {
    p: "Accessing a field on an uninitialized local object variable (without `new`): What happens?",
    o: ["Prints null", "Compile-time error: variable 's' might not have been initialized", "Throws NullPointerException at runtime", "Automatically calls new Student()"]
  },
  "c6_24": {
    p: "Comparing two distinct objects with identical field values using `==` vs. `.equals()`: What is printed?",
    o: ["false true", "true true", "false false", "true false"]
  },
  "c6_25": {
    p: "Which statement initializes an object's data through a METHOD?",
    o: ["s.name = \"An\";", "s.setName(\"An\");", "Student s = new Student(\"An\");", "static String name = \"An\";"]
  },
  "c6_26": {
    p: "Modifying a `static` variable through one instance `c1`: What is printed?",
    o: ["10 10", "10 25", "25 25", "Compile-time error because static fields cannot be modified via c1"]
  },
  "c6_27": {
    p: "`final` object reference variable trap: What happens when compiling lines (1) and (2)?",
    o: [
      "Both (1) and (2) fail to compile",
      "(1) is VALID (mutating fields inside the referenced object is allowed); (2) is a COMPILE-TIME ERROR (cannot reassign a final reference)",
      "(1) fails to compile; (2) is valid",
      "Both (1) and (2) are valid"
    ]
  },
  "c6_28": {
    p: "Constructor overloading resolved by argument types: What is printed?",
    o: ["int double ", "double double ", "int int ", "Compile-time error"]
  },
  "c6_29": {
    p: "Method chaining by returning `this`: What is the final printed value?",
    o: ["7", "8", "6", "Compile-time error"]
  },
  "c6_30": {
    p: "Given `public class A { static int x = 1; }`, when is the static variable `x` initialized?",
    o: [
      "Every time new A() is called",
      "Once only, when class A is loaded into memory by the JVM (class loading)",
      "Only when a setter for x is called",
      "After main() finishes"
    ]
  }
};
