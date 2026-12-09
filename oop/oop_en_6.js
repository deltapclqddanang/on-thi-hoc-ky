/* ==========================================================================
   Java OOP — English Translations for 60 Comprehensive Pure-Theory MCQs (Ch 1–11)
   ========================================================================== */

window.OOP_EN_6 = {
  "th01": {
    p: "According to the programming paradigm comparison table in Chapter 1, what are the drawbacks of Procedural programming (C, Pascal) and the key advantages of Object-Oriented Programming (Java, C++, C#)?",
    o: [
      "Procedural programming struggles to model the real world, feels unnatural, and has weak security; OOP eliminates redundancy/repetition, is easier to maintain/upgrade, and offers better security",
      "Procedural programming can only be written in Assembly; OOP runs faster than machine code and needs no compiler",
      "Procedural programming cannot manage large programs at all; OOP does not use classes or objects",
      "Procedural programming has the highest security; OOP is only used for unstructured code"
    ]
  },
  "th02": {
    p: "Regarding Java history and editions in Chapter 1, which statement is CORRECT?",
    o: [
      "Java was created in 1998 by Microsoft originally named C-Web; Java SE is for web apps while Java EE is for embedded systems",
      "The Green Team (Sun Microsystems) started in 1990 with 'Green Talk' → 'Oak' → renamed to 'Java' in 1995; Java SE supports application development while Java EE supports web/enterprise development",
      "JDK 1.0 was released in 1990 and Java SE 17 was released in 2015",
      "Java EE is a stripped-down edition of Java SE without web tools"
    ]
  },
  "th03": {
    p: "Which statement accurately distinguishes the containment relationship and roles of JVM, JRE, and JDK in Chapter 1?",
    o: [
      "JVM contains both JDK and JRE; JRE compiles .java source files into .class files",
      "JRE contains JDK; JDK is only used to run Java apps on end-user machines",
      "JDK contains JRE + development tools (javac, java, javadoc, jar...) to compile/debug/run; JRE contains JVM + libraries (rt.jar) and only runs Java apps; JVM interprets/executes bytecode (.class) into machine code",
      "JDK, JRE, and JVM are three completely separate tools with no containment"
    ]
  },
  "th04": {
    p: "According to Chapter 1, what are the 3 variable types in Java and the valid variable naming rules?",
    o: [
      "Global, pointer, and macro variables; names may start with a digit and include spaces",
      "Public, private, and protected variables; names are case-insensitive",
      "Primitive, array, and void variables; names may match Java keywords if written in lowercase",
      "Local, instance, and static variables; names must start with a letter, '_', or '$', contain no whitespace, cannot match keywords, and are case-sensitive"
    ]
  },
  "th05": {
    p: "Regarding the 8 operator groups and precedence order (highest → lowest) in Chapter 1, which statement is CORRECT?",
    o: [
      "Precedence order: Unary → Arithmetic (*,/,% before +,-) → Shift (<<,>>,>>>) → Relational → Bitwise (& before ^ before |) → Logical (&& before ||) → Ternary (?:) → Assignment (=, +=...)",
      "Assignment (=) has the highest precedence, while unary operators (++, --, !) have the lowest",
      "Logical operators (&&, ||) have higher precedence than Relational (<, >, ==) and Bitwise (&, ^, |) operators",
      "Shift operators << and >> always flip negative numbers to positive; relational operators return int (0 or 1)"
    ]
  },
  "th06": {
    p: "According to Chapter 2 on standard Console I/O in Java, how are keyboard input and secure password input handled?",
    o: [
      "Use System.out with PrintWriter for keyboard input; use Scanner.nextPassword() for passwords",
      "Use the System.in stream with java.util.Scanner for input; read passwords using Console.readPassword()",
      "Use java.lang.Input for keyboard input; read passwords using System.in.readLine()",
      "Use javax.swing.Scanner for keyboard input; Java has no method for reading passwords"
    ]
  },
  "th07": {
    p: "Among the 7 basic methods of java.util.Scanner in Chapter 2, which option correctly distinguishes 'read a full line' vs 'read a single word' and lists the lookahead check methods?",
    o: [
      "next() reads a full line, nextLine() reads one word; lookahead methods are isNext(), isNextInt(), isNextDouble()",
      "readLine() reads a full line, readWord() reads one word; lookahead methods are checkInt(), checkDouble()",
      "nextLine() reads a full line, next() reads one word; lookahead methods are hasNext(), hasNextInt(), hasNextDouble() (returning boolean)",
      "nextLine() only reads integers, next() only reads doubles; hasNext() automatically clears the keyboard buffer"
    ]
  },
  "th08": {
    p: "Regarding formatted output (`printf`) and File I/O in Chapter 2, which statement is ACCURATE?",
    o: [
      "printf existed since JDK 1.0 and starts with '#'; reading/writing files with Scanner and PrintWriter requires no exception handling",
      "printf supports only two specifiers (%i and %t); Scanner writes files while PrintWriter reads files",
      "printf works only on files and cannot be used with System.out",
      "printf was introduced in Java SE 5, starts with '%' and ends with a type character (d, f, s, c, b) with flags (+, 0, (, ,); reading files with Scanner(Paths.get(...), \"UTF-8\") and writing with PrintWriter(..., \"UTF-8\") both require exception handling"
    ]
  },
  "th09": {
    p: "According to Chapter 2 on Control Structures and the `if` statement, which statement is CORRECT?",
    o: [
      "Control structures fall into 2 groups: branching (if-else, switch) and looping (for, for-each, while, do-while, break, continue); a control structure counts as 1 statement, and the `if` condition must be enclosed in parentheses ()",
      "Control structures include only if and else; if statements can never be nested",
      "Parentheses () around an `if` condition are optional when there is only a single comparison",
      "An `if` statement without an `else` clause causes a compile error when the condition is false"
    ]
  },
  "th10": {
    p: "In Chapter 2 on `switch...case`, what types are supported for `case` labels and what happens when `break;` is omitted in a branch?",
    o: [
      "Labels support float/double and boolean; omitting break causes an immediate compile-time error",
      "Labels support integer types (byte/short/int/char), String, and Enumeration; omitting break causes execution to fall through into the next case n_{i+1}",
      "Labels support only int; omitting break automatically jumps to default and exits",
      "Labels accept any arbitrary Object; the default branch must always be placed first"
    ]
  },
  "th11": {
    p: "When is a `for` loop used in Chapter 3, and in what exact order do its 3 expressions (1: initialization, 2: condition, 3: update) execute?",
    o: [
      "Used when iteration count is unknown; executes 3 → 2 → loop body → 1",
      "Used when iteration count is unknown; executes loop body first, then evaluates 1 and 2",
      "Used for a known/fixed number of iterations; executes expression 1 (once initially) → checks expression 2 (if true, runs body) → executes expression 3 (updates counter) → rechecks expression 2",
      "Expression 1 re-runs on every iteration, while expression 3 runs only once after the loop exits"
    ]
  },
  "th12": {
    p: "According to Chapter 3, which data structures support the `for-each` loop (`for (type var : collection)`) and how does it operate?",
    o: [
      "Applies only to primitive int and double; supports reverse traversal from end to start",
      "Applies to all if-else statements; always requires an explicit index i and i++ step",
      "Applies only to 1D arrays; cannot be used with ArrayList or Collections",
      "Applies to collection data structures including arrays, ArrayList, and Collections; automatically traverses sequentially from the first element to the last"
    ]
  },
  "th13": {
    p: "According to the loop comparison table on Slide 14 of Chapter 3, what is the core difference between `while / for` and `do...while`, and which loop is recommended for password verification?",
    o: [
      "while/for checks the condition FIRST (initially false → 0 executions); do...while executes the body FIRST then checks (initially false → at least 1 execution); `while` is recommended for password checking",
      "while always runs at least once whereas do...while may run 0 times; for-each is used for password checking",
      "for and do...while have the exact same minimum execution count; switch is used for password checking",
      "do...while does not require a trailing semicolon ';' after while(condition); while checks its condition after the body"
    ]
  },
  "th14": {
    p: "Distinguish `break` vs `continue` in Chapter 3 and identify the critical infinite-loop trap with `continue`:",
    o: [
      "break skips 1 iteration while continue terminates the entire loop; for loops always become infinite with continue",
      "break immediately exits its enclosing loop; continue skips the remaining statements of the current iteration to start the next iteration; in while/do-while, placing the counter update AFTER continue causes an infinite loop",
      "break and continue behave identically inside a while loop",
      "continue exits the entire main() method, while break only exits the nearest if block"
    ]
  },
  "th15": {
    p: "In nested loops (Chapter 3), what is the difference between `break;`, `break labelX;`, and `continue labelX;`?",
    o: [
      "break; exits all nested loops at once; break labelX; is valid only inside switch",
      "continue labelX; terminates the loop labeled labelX just like return",
      "break; exits only the innermost enclosing loop; break labelX; exits the entire loop labeled labelX; continue labelX; skips remaining statements and proceeds to the next iteration of the loop labeled labelX",
      "Java does not support labeled loops"
    ]
  },
  "th16": {
    p: "According to Chapter 4, which statement accurately describes Java Array fundamentals and array copying?",
    o: [
      "Arrays hold mixed data types and resize automatically; assigning int[] b = a creates an independent copy",
      "Arrays are 1-indexed from 1 to length; {1,8,6} and {1,6,8} are equal because they contain the same elements",
      "Arrays can store only primitive types, never object references",
      "Arrays store same-type elements contiguously with fixed `length`, 0-based indexing, and order sensitivity ({1,8,6} ≠ {1,6,8}); `b = a` only copies the reference (shared memory), whereas `Arrays.copyOf(a, a.length)` creates an independent copy"
    ]
  },
  "th17": {
    p: "Regarding the 8 static methods of `java.util.Arrays` in Chapter 4, which description is ACCURATE?",
    o: [
      "toString() formats a 1D array as a string; copyOf/copyOfRange copy elements; sort() sorts; binarySearch() performs binary search (requires an ALREADY sorted array); fill() fills all elements with one value; equals() checks identical length and element values",
      "binarySearch() works reliably on any unsorted array; fill() shrinks the array to length 0",
      "Arrays.equals() only compares object references just like the == operator",
      "Arrays.sort() works only on String arrays and cannot sort int[]"
    ]
  },
  "th18": {
    p: "Regarding 2D / multidimensional arrays in Chapter 4, which statement about their nature, declaration, and printing is CORRECT?",
    o: [
      "Only one declaration syntax (`int a[][];`) is valid; print all elements with `Arrays.toString(a)`",
      "A 2D array is an array of arrays; all 3 declaration styles (`int[][] a`, `int [][]a`, `int a[][]`) are valid, accessed via `M[row][col]`, traversed with nested `for-each`, and printed completely via `Arrays.deepToString(a)`",
      "`new int[8][2]` allocates 8 columns and 2 rows; `for-each` cannot traverse 2D arrays",
      "`System.out.println(a)` automatically prints a formatted matrix of all 2D elements"
    ]
  },
  "th19": {
    p: "Comparing `ArrayList<T>` with standard arrays and covering its 8 core methods in Chapter 4 — which statement is CORRECT?",
    o: [
      "ArrayList has a fixed size like an array and uses the `.length` field for element count",
      "ArrayList accepts primitive types directly like `ArrayList<int>`; `remove(index)` only sets the slot to null without shifting",
      "ArrayList is a dynamic array in Collections solving fixed-size limits; type `T` CANNOT be primitive; `size()` returns count, `add/set/get` insert-update-fetch, and `remove(index)` deletes the element and shifts subsequent elements down by 1",
      "ArrayList only has a no-arg constructor and cannot accept an initial capacity `ArrayList(int d)`"
    ]
  },
  "th20": {
    p: "Regarding Wrapper classes, Autoboxing, and Unboxing in Chapter 4, which option correctly states the Wrapper names and both conversion mechanisms?",
    o: [
      "int → Int, char → Char; Autoboxing converts Wrapper to primitive, Unboxing converts primitive to Wrapper",
      "All 8 primitives simply capitalize their first letter (Int, Char, Boolean...)",
      "Wrapper classes exist only for numeric types, not for boolean or char",
      "8 Primitive–Wrapper pairs (notably `int → Integer`, `char → Character`; the other 6 capitalize the first letter); Autoboxing automatically converts primitive → Wrapper (explicit: `Integer.valueOf(a)`), Unboxing automatically converts Wrapper → primitive (explicit: `a.intValue()`)"
    ]
  },
  "th21": {
    p: "According to Chapter 5, what is the nature of `java.lang.String` and which 3 interfaces does it implement?",
    o: [
      "String is an object representing a character sequence (NOT a char array), is immutable, and implements 3 interfaces: `Serializable`, `Comparable`, and `CharSequence`",
      "String is a mutable char[] array implementing only `Cloneable`",
      "String resides in `java.util` and is a primitive type like int and boolean",
      "String is mutable and directly extends `StringBuilder`"
    ]
  },
  "th22": {
    p: "Compare the two ways of creating a String in Chapter 5: string literals (`String s1 = \"Welcome\"; String s2 = \"Welcome\";`) vs `new` (`String s = new String(\"Welcome\");`):",
    o: [
      "Both ways allocate objects on the Stack and never touch the Heap",
      "String literals are stored in the String constant pool (inside Heap) so `s1` and `s2` share the same object without creating a new one; `new String(\"Welcome\")` allocates a new heap object (slide notes 2 String objects and 1 reference variable `s`)",
      "Using string literals always consumes twice as much memory as `new String(...)`",
      "A String object cannot be constructed from a `char[]` array"
    ]
  },
  "th23": {
    p: "Regarding String comparison, concatenation, and `substring()` in Chapter 5, which statement is CORRECT?",
    o: [
      "The `==` operator compares character contents; `equals()` compares memory addresses",
      "`compareTo()` returns boolean (`true`/`false`); `substring(startIndex, endIndex)` includes `endIndex`",
      "`equals()`/`equalsIgnoreCase()` compare string content, `==` compares references, `compareTo()` returns 0/positive/negative; with `+`, once a String literal is encountered all subsequent operands concatenate (`50+30+\"Sachin\"+40+40` → `\"80Sachin4040\"`); `substring(start, end)` extracts up to `endIndex - 1`",
      "The `+` operator cannot concatenate a String with primitive values"
    ]
  },
  "th24": {
    p: "Compare `StringBuilder`, `StringBuffer`, and `String` according to Chapter 5 — which statement is ACCURATE?",
    o: [
      "`StringBuilder` is synchronized, uses the String constant pool, and overrides `equals()` for content comparison",
      "`StringBuilder()` creates an empty buffer with default capacity 32 and lacks a `reverse()` method",
      "`String`, `StringBuffer`, and `StringBuilder` share no common interface",
      "All three implement `CharSequence`; `StringBuilder` creates mutable strings, resembles `StringBuffer` but is NOT synchronized, does NOT override `equals()`, does NOT use the String constant pool, has a default empty capacity of `16`, and provides `append()`, `insert()`, `delete()`, `reverse()`"
    ]
  },
  "th25": {
    p: "According to Chapter 5 on Java Regular Expressions (Regex), which package provides the Regex API and which interface/classes are listed in the slide?",
    o: [
      "Package `java.util.regex` containing 1 interface (`MatchResult` / slide: `MatcherResult`) and 3 classes: `Pattern`, `Matcher`, `PatternSyntaxException`",
      "Package `java.lang.regex` containing 2 interfaces (`Regex`, `Pattern`) and 1 class (`StringMatcher`)",
      "Package `java.io.regex` containing 4 classes: `Scanner`, `Formatter`, `Pattern`, `StringTokenizer`",
      "Java has no built-in Regex package and always requires a third-party JAR"
    ]
  },
  "th26": {
    p: "According to Chapter 6, what kinds of entities can an Object represent, and what are its 3 fundamental characteristics?",
    o: [
      "Only tangible physical entities; 3 characteristics: Class Name, Package, and main Method",
      "Physical entities (pencil, book...) or logical entities (BANK); 3 characteristics: State, Behavior, and Identity",
      "Only abstract logical entities; 3 characteristics: Inheritance, Polymorphism, and Encapsulation",
      "Static entities only; 3 characteristics: Local variable, Block, and Comment"
    ]
  },
  "th27": {
    p: "According to Chapter 6, what role does a Class play and what are all 5 components it can contain?",
    o: [
      "A class is a Stack memory slot; it can contain only 2 components: variables and `main()`",
      "A class is a concrete copy of an object; it contains 3 components: imports, packages, and comments",
      "A class is a template/blueprint for objects sharing common properties; it can contain 5 components: Fields, Methods, Constructors, Blocks, and Nested classes/interfaces",
      "A class is a collection of JAR files; it cannot contain blocks or nested classes"
    ]
  },
  "th28": {
    p: "What are the 3 ways listed in Chapter 6 to initialize / store data in a Java object?",
    o: [
      "Through packages, through `import` statements, and through the `return` keyword",
      "Through 1D arrays, through 2D arrays, and through `ArrayList`",
      "Through `if` statements, through `for` loops, and through `switch-case`",
      "Through reference variables (fields), through methods, and through constructors"
    ]
  },
  "th29": {
    p: "According to Chapter 6, what are the 3 mandatory rules for declaring a Constructor in Java?",
    o: [
      "Its name must match the class name; it has NO return type (not even `void`); and it CANNOT be declared `abstract`, `static`, `final`, or `synchronized`",
      "Its name must differ from the class name; it must declare return type `void`; and it must be `static`",
      "Its name matches the class name; its return type must be the class itself; and it must be `final`",
      "Its name matches the package name; it can only be `public` and always uses `abstract`"
    ]
  },
  "th30": {
    p: "Regarding default vs parameterized constructors in Chapter 6, which rule is the most common compile-time exam trap?",
    o: [
      "A class may have at most one constructor; constructor overloading is forbidden",
      "If no constructor is declared, the compiler provides a default no-arg constructor; once you define ANY parameterized constructor, Java stops generating the default one — you must explicitly write a no-arg constructor if you want to call `new ClassName()`",
      "Java always auto-generates a no-arg constructor even when parameterized constructors are already defined",
      "Parameterized constructors cannot assign different values to different objects"
    ]
  },
  "th31": {
    p: "According to Chapter 6, what are the 2 core characteristics of a `static` variable?",
    o: [
      "Allocated separately for every object on each `new`; must always be accessed through an object instance",
      "Exists only inside a method body and is destroyed right after a single statement",
      "Initialized ONLY ONCE in memory when the class is loaded, and can be accessed via the class name WITHOUT creating any object",
      "Cannot be modified after initial assignment, just like a `final` constant"
    ]
  },
  "th32": {
    p: "According to Chapter 7 Slide 4, how do `Method Header` and `Method Signature` differ in `public int sum(int a, int b)`, and what is the method naming convention?",
    o: [
      "Method Signature includes Access Specifier, Return Type, Method Name, and Parameter List; Method Header is only `{}`",
      "Method Header is only the method name; Method Signature is only the return type and access specifier",
      "Method Header and Method Signature are identical; method names should be capitalized nouns",
      "Method Header includes Access Specifier + Return Type + Method Name + Parameter List; Method Signature includes ONLY Method Name + Parameter List (`sum(int a, int b)`); method names are verbs starting with a lowercase letter"
    ]
  },
  "th33": {
    p: "According to Chapter 7 Slides 5–6 on `static` methods and Built-in vs User-defined methods, which statement is CORRECT?",
    o: [
      "A `static` method executes without any object, CANNOT access non-static (instance) fields of the class, and does NOT act on an object; built-in methods are used via `import` or fully qualified `package.Class` names",
      "A `static` method can freely access all non-static instance variables without creating an object",
      "Built-in methods must be re-implemented by the programmer before calling them",
      "`main()` is not a static method and is the least important method in Java"
    ]
  },
  "th34": {
    p: "According to Chapter 7 Slides 6–8 on implicit/explicit parameters, Accessor, Mutator, and Factory methods, which statement is ACCURATE?",
    o: [
      "An instance method `raiseSalary(double byPercent)` has only 1 parameter; Accessors modify fields (`set...`) and Mutators read fields (`get...`)",
      "`raiseSalary(double byPercent)` actually has 2 parameters (1 explicit `byPercent` + 1 implicit `Employee` object); Accessors (`get...`, public) read fields, Mutators (`set...`, public) modify fields; a Factory method is a form of accessor that returns class instances with flexible names/types (e.g., `NumberFormat.getCurrencyInstance()`)",
      "A Factory method is a private constructor that never returns an object; Accessors and Mutators must be private",
      "Implicit parameters exist only in `static` methods, not in instance methods"
    ]
  },
  "th35": {
    p: "According to the 4-point comparison table between Method and Constructor on Chapter 7 Slide 9, which option is completely ACCURATE?",
    o: [
      "Methods initialize fields, have no return type, are auto-generated by default, and match the class name",
      "Constructors perform behavior, have a return type, are never auto-generated, and differ from the class name",
      "Method: performs object behavior, has a return type or `void`, is NOT auto-generated by default, name differs from class — Constructor: initializes object fields, has NO return type, IS auto-generated by default if none is defined, name MUST match class name",
      "Both methods and constructors are automatically generated by Java if a class is empty"
    ]
  },
  "th36": {
    p: "Regarding Packages and the 3 ways to access external packages on Chapter 7 Slides 5, 10, 11, which statement is ACCURATE?",
    o: [
      "`import package.*;` automatically imports all nested subpackages inside it",
      "When both `java.util.*` and `java.sql.*` are imported, declaring `Date today;` automatically picks `java.util.Date` without conflict",
      "Packages only come built-in with Java; developers cannot create custom packages",
      "Packages group classes to prevent naming conflicts (built-in: lang, awt, javax, swing, net, io, util, sql, plus user-defined); `import package.*;` imports classes/interfaces in that package ONLY (NOT subpackages); resolving `Date` ambiguity between `java.util.*` and `java.sql.*` requires an explicit `import java.util.Date;` or fully qualified name"
    ]
  },
  "th37": {
    p: "According to Chapter 8 Slides 4–5, what relationship and goals define Inheritance, and what are the 3 class inheritance types illustrated in Java?",
    o: [
      "IS-A relationship (`class Sub extends Super`), aiming for code reuse and Method Overriding; 3 class inheritance types: Single, Multilevel, and Hierarchical",
      "HAS-A relationship (`class Sub implements Super`); Java classes directly support multiple inheritance via `extends A, B`",
      "IS-A relationship; Java supports only Single inheritance, not Multilevel or Hierarchical",
      "Inheritance exists solely to hide private data and forbids method overriding"
    ]
  },
  "th38": {
    p: "Regarding the `super` keyword on Chapter 8 Slide 6 (`Manager extends Employee`), why do both `return salary + bonus;` and `return getSalary() + bonus;` fail inside `Manager.getSalary()`?",
    o: [
      "Because subclasses can never call parent class methods and must rewrite all logic from scratch",
      "Because `salary` is `private` in `Employee` (inaccessible directly), and calling `getSalary()` without `super.` recursively calls itself; you must call `super.getSalary() + bonus` (and invoke the parent constructor via `super(name, salary)`)",
      "Because `super` refers to the child object and cannot invoke superclass methods",
      "Because `super` is valid only inside an Interface, not a Class"
    ]
  },
  "th39": {
    p: "According to Chapter 8 Slide 7, how is Polymorphism defined and what are its 3 forms/uses in Java?",
    o: [
      "Hiding internal details; 3 forms: `private`, `protected`, `public`",
      "Grouping classes into folders; 3 forms: Single, Multilevel, Hierarchical",
      "Performing the same task in different ways depending on context; 3 forms: (1) Object variable (polymorphic reference), (2) Runtime polymorphism (Method Overriding), and (3) Compile-time polymorphism (Method Overloading)",
      "Duplicating identical data copies; achievable only through Interfaces"
    ]
  },
  "th40": {
    p: "According to the Object Variable rule (Chapter 8 Slides 8–9): given `Manager extends Employee`, `Manager m = new Manager(...)`, and `Employee[] staff` with `staff[0] = m;`, which statement is CORRECT?",
    o: [
      "`staff[0] = m;` fails to compile because a superclass variable cannot hold a subclass object",
      "The reverse assignment `Manager m2 = new Employee(...);` is automatically valid without error",
      "`staff[0].setBonus(50)` compiles fine because the runtime object is a Manager, while `staff[0].getSalary()` always runs Employee's version",
      "A variable of type `T` can hold any subclass object of `T` (NOT vice versa); `staff[0].setBonus()` fails at compile time because the reference type `Employee` lacks `setBonus()`, whereas `staff[0].getSalary()` dynamically dispatches to `Manager.getSalary()` at runtime"
    ]
  },
  "th41": {
    p: "According to the comparison table on Chapter 8 Slide 12 between Method Overriding and Method Overloading, which statement is ACCURATE?",
    o: [
      "Both share the same method name; Overriding occurs across parent-child classes, requires IDENTICAL parameters, and is Runtime polymorphism; Overloading occurs within the SAME class, requires DIFFERENT parameters (count or types), and is Compile-time polymorphism",
      "Overriding occurs within the same class (Compile-time polymorphism); Overloading occurs between parent and child classes (Runtime polymorphism)",
      "Overriding requires different parameter lists; Overloading requires identical parameter lists differing only in return type",
      "Both Overriding and Overloading require different method names"
    ]
  },
  "th42": {
    p: "According to Chapter 8 Slides 13–14 on Abstraction and `abstract` classes, which statement is CORRECT?",
    o: [
      "Abstraction focuses on 'how an object works' internally; abstract classes can be instantiated directly with `new`",
      "Abstraction hides internal implementation details and exposes only functionality ('what' rather than 'how'); an `abstract` class CANNOT be instantiated directly, `abstract` methods have no body and must be implemented by subclasses, and any class containing an `abstract` method must itself be declared `abstract`",
      "A regular (non-abstract) class is allowed to declare an `abstract` method without a body",
      "An `abstract` class cannot have fields or concrete methods with bodies"
    ]
  },
  "th43": {
    p: "Combining **Interface** rules (Slides 15–17) and **Encapsulation** rules (Slide 18) in Chapter 8 — which statement is CORRECT?",
    o: [
      "Interface variables default to `private`; a class `extends` an Interface and an Interface `implements` an Interface; a write-only class still allows calling its getter",
      "An Interface can be instantiated directly via `new InterfaceName()`; Encapsulation keeps fields `public`",
      "In an Interface: all methods default to `public`, all variables default to `public static final`, cannot be instantiated; `class extends class`, `class implements Interface(s)`, `Interface extends Interface(s)` (supporting multiple inheritance). In Encapsulation: fields are `private`, getters/setters are `public` (calling a missing setter on a read-only class or missing getter on a write-only class causes a compile-time error)",
      "Interfaces do not support multiple inheritance in Java, just like classes"
    ]
  },
  "th44": {
    p: "According to the exception hierarchy in Chapter 9, what is the root class of all errors and exceptions in Java, and what are its two direct subclasses?",
    o: [
      "Root is `Exception`, divided into `Checked` and `Unchecked`",
      "Root is `Error`, divided into `RuntimeException` and `IOException`",
      "Root is `Object`, directly divided into `Try` and `Catch`",
      "Root is `Throwable`, directly divided into `Error` (unrecoverable errors like `OutOfMemoryError`) and `Exception` (Checked and Unchecked)"
    ]
  },
  "th45": {
    p: "Which option accurately distinguishes **Checked Exceptions** from **Unchecked Exceptions** along with the classic examples in Chapter 9?",
    o: [
      "Checked Exceptions are checked at compile time (`IOException`, `SQLException`, `ClassNotFoundException`, `CloneNotSupportedException`); Unchecked Exceptions extend `RuntimeException` and occur at runtime — 4 slide examples: `ArithmeticException`, `NullPointerException`, `NumberFormatException`, `ArrayIndexOutOfBoundsException`",
      "Checked Exceptions occur at runtime while Unchecked Exceptions are enforced at compile time",
      "`NullPointerException` and `ArithmeticException` are Checked; `IOException` and `SQLException` are Unchecked",
      "`OutOfMemoryError` is a Checked Exception that must always be caught with try-catch"
    ]
  },
  "th46": {
    p: "According to the `try / catch` flowchart in Chapter 9, what happens when a statement inside `try` throws an exception?",
    o: [
      "All remaining statements inside `try` still finish executing before jumping to `catch`",
      "Remaining statements inside `try` are SKIPPED; if a matching `catch` handles it, execution continues with the code after `try/catch`; if NOT handled, the JVM prints the exception description + stack trace and terminates the program",
      "A `catch` block can declare multiple comma-separated parameters like `catch(Exception a, int b)`",
      "Once a `catch` block handles an exception, the program always terminates immediately"
    ]
  },
  "th47": {
    p: "When writing multiple `catch` blocks (multi-catch) after a single `try` block in Chapter 9, what is the MANDATORY ordering rule?",
    o: [
      "The general superclass (`Exception`) must be placed first, followed by specific subclasses",
      "The order of `catch` blocks is completely arbitrary and does not affect compilation",
      "`catch` blocks must be ordered from subclass (more specific) to superclass (more general) — e.g., `catch (ArithmeticException e)` MUST precede `catch (Exception e)`",
      "A `try` block can have at most 2 `catch` blocks"
    ]
  },
  "th48": {
    p: "Consider `try` (lines 1, 2) – `catch` (lines 3, 4) – `finally` (line 5) – post-block code (line 6) in Chapter 9. If an exception occurs at line 1 and is NOT caught by any `catch` block, which lines execute?",
    o: [
      "Lines 1, 2, 5, 6",
      "Lines 1, 3, 4, 5, 6",
      "Only line 1, then the program stops immediately without running `finally`",
      "Line 1, then `finally` (line 5) STILL executes, and the program terminates (line 6 does NOT execute)"
    ]
  },
  "th49": {
    p: "Which statement accurately describes Exception Propagation and contrasts `throw` vs `throws` in Chapter 9?",
    o: [
      "An uncaught exception propagates back up the call stack until caught by a `try/catch`; `throw` is used inside a method body to explicitly throw an exception object (`throw new ...`), while `throws` is placed in the method header to declare potential exceptions (recommended for Checked Exceptions)",
      "`throw` goes in the method header with multiple class names; `throws` goes inside the method body with `new`",
      "`throws` is used only for Unchecked Exceptions; Java does not propagate exceptions across method calls",
      "`throw` and `throws` are completely interchangeable in all contexts"
    ]
  },
  "th50": {
    p: "Compare **AWT** and **Swing** according to Chapter 10 (GUI Programming) — which statement is CORRECT?",
    o: [
      "Swing completely replaces and removes AWT; Swing is platform-dependent while AWT is platform-independent",
      "AWT (`java.awt`) has 6 component groups and is platform-dependent (OS-dependent); Swing (`javax.swing`, part of JFC) supplements (does NOT replace) AWT, is platform-independent, and provides richer components (`JButton`, `JLabel`, `JTextField`...)",
      "AWT lives in `javax.awt`, while Swing lives in `java.swing`",
      "AWT provides more GUI components than Swing and renders identically on every OS"
    ]
  },
  "th51": {
    p: "According to the AWT class hierarchy diagram in Chapter 10, which inheritance tree is CORRECT?",
    o: [
      "`Object → Container → Component → Button / Label`; `Frame` directly extends `Panel`",
      "`Object → Window → Component → Panel → Dialog`; `Applet` directly extends `Frame`",
      "`Object → Component` (6 direct subclasses: `Button`, `Label`, `Checkbox`, `Choice`, `List`, `Container`); `Container` splits into `Window` (`Frame`, `Dialog`) and `Panel` (`Applet`)",
      "`Component` extends `Window`, while `Button` and `Label` directly extend `Dialog`"
    ]
  },
  "th52": {
    p: "Regarding basic AWT Controls and Containers in Chapter 10, which description is ACCURATE?",
    o: [
      "`Label` allows direct user editing and fires click events; `Panel` has both a border and a title bar",
      "`TextField` is for multi-line editing; `Button` has 4 constructors; `Dialog` has neither border nor title",
      "`Choice` creates a scrollbar; `Scrollbar` creates a drop-down selection list",
      "`Button` (2 constructors) fires an event when clicked; `Label` (3 constructors) is read-only and fires NO event; `TextField` (4 constructors) is a single-line editable field; `Panel` has NO border or title, whereas `Dialog` HAS a border and title"
    ]
  },
  "th53": {
    p: "Which option accurately summarizes all 4 `java.awt` Layout Managers and their default settings from Chapter 10?",
    o: [
      "`BorderLayout`: 5 regions (N/S/E/W/Center), default layout (Frame/Window), 1 component/region; `GridLayout`: rows×cols (left→right, top→bottom), default 1×1; `FlowLayout`: left→right row flow, default for `Panel`, centered with default gap = 5; `CardLayout`: stacked cards (1 visible at a time), default gap = 0, advances via `next(Container)`",
      "`FlowLayout` is the default for `Frame` with gap = 0; `BorderLayout` is the default for `Panel` with 4 regions",
      "`CardLayout` displays all cards side-by-side simultaneously; `GridLayout()` defaults to 2 rows × 2 columns",
      "`BorderLayout` lets you place unlimited components directly into one region without nesting a Panel"
    ]
  },
  "th54": {
    p: "According to the Event Handling model in Chapter 10, which package contains event classes and how do `Event source`, `Event listener`, and `Listener interface` relate?",
    o: [
      "Package `java.sql.event`; each `Event source` attaches to at most 1 `Event listener` with no interface needed",
      "An event is a change in an object's state (e.g., mouse click/move) under package `java.awt.event`; an `Event source` aggregates (`1..*`) one or more `Event listener` objects, each implementing a `Listener interface`",
      "Package `java.lang.event`; `Event source` directly extends `Event listener`",
      "In Java GUI, events occur only when closing the window, not on mouse or button actions"
    ]
  },
  "th55": {
    p: "According to the JDBC architecture diagram in Chapter 11, what is the top-to-bottom layer order and the roles of `JDBC Driver` vs `DriverManager`?",
    o: [
      "`DBMS → JDBC API → Java Application → DriverManager`; DriverManager writes SQL queries automatically",
      "`Java Application → DBMS → JDBC Driver → JDBC API`; no driver manager layer is needed",
      "`Java Application → JDBC API → JDBC Driver Manager → JDBC Drivers → Databases (Oracle, SQL Server, MySQL, ODBC...)`; `JDBC Driver` handles communication with the DB, while `DriverManager` manages database drivers",
      "JDBC is a relational database server like MySQL rather than an API"
    ]
  },
  "th56": {
    p: "According to the `java.sql` package table on Chapter 11 Slide 4 (9 Interfaces and 4 Classes), which option lists ALL **4 Classes** in `java.sql`?",
    o: [
      "`Connection`, `Statement`, `PreparedStatement`, `ResultSet`",
      "`Driver`, `CallableStatement`, `ResultSetMetaData`, `DatabaseMetaData`",
      "`DriverManager`, `Connection`, `Statement`, `RowSet`",
      "`DriverManager`, `Blob`, `Clob`, `Types` (while the 9 Interfaces are `Driver`, `Connection`, `Statement`, `PreparedStatement`, `CallableStatement`, `ResultSet`, `ResultSetMetaData`, `DatabaseMetaData`, `RowSet`)"
    ]
  },
  "th57": {
    p: "What is the CORRECT order of the **4 JDBC database access steps** (Chapter 11), along with the MySQL URL format and DBMS JAR drivers?",
    o: [
      "Step 1: Load driver (`Class.forName(...)`) → Step 2: Establish `Connection` (`DriverManager.getConnection(url, user, pass)`, MySQL: `jdbc:mysql://localhost:3306/DB_Name`) → Step 3: Execute query (`Statement`/`PreparedStatement`) → Step 4: Process `ResultSet`; e.g., MySQL (`mysql-connector-java`), SQL Server (`sqljdbc`), Oracle (`ojdbc`), SQLite (`sqlite-jdbc`), Access (`ucanaccess`)",
      "Step 1: Create `ResultSet` → Step 2: Create `Statement` → Step 3: Call `DriverManager.getConnection()` → Step 4: Call `Class.forName()`",
      "MySQL uses default port 1433 with `ojdbc8.jar`; Oracle uses `ucanaccess.jar`",
      "JDBC requires only 2 steps: placing the JAR on disk and writing SQL directly in `main()` without a `Connection`"
    ]
  },
  "th58": {
    p: "Compare the execution methods of `Statement` (4 methods) and `PreparedStatement` (6 methods) in Chapter 11 — which statement is CORRECT?",
    o: [
      "`executeQuery(sql)` runs `INSERT/UPDATE/DELETE` returning `int`; `executeUpdate(sql)` runs `SELECT` returning `ResultSet`",
      "`Statement` (`conn.createStatement()`) provides: `executeQuery(sql)` (`SELECT` → `ResultSet`), `executeUpdate(sql)` (`create/drop/insert/update/delete` → `int`), `execute(sql)` (multiple results → `boolean`), `executeBatch()` (batch → `int[]`); `PreparedStatement` (`conn.prepareStatement(sql)`) runs parameterized SQL (`?`) using 1-based `setInt/setString/setFloat/setDouble` plus `executeUpdate()`/`executeQuery()`",
      "`PreparedStatement` uses 0-based indices for `?` placeholders and can execute only `SELECT` statements",
      "`executeBatch()` returns a `ResultSet`, while `execute()` always returns `void`"
    ]
  },
  "th59": {
    p: "Regarding `ResultSet` cursor navigation and scrollability in Chapter 11, which statement is ACCURATE?",
    o: [
      "`ResultSet` has only a single `next()` method and can never move backward",
      "`relative(int row)` accepts only positive integers; `first()` moves before the first row",
      "`ResultSet` holds query result rows with 6 cursor methods: `next()`, `previous()`, `first()`, `last()`, `absolute(int row)`, `relative(int row)` (positive or negative offset); bidirectional scrolling uses `ResultSet.TYPE_SCROLL_INSENSITIVE` or `TYPE_SCROLL_SENSITIVE` when creating the Statement",
      "Column indices in `ResultSet` (`getString(index)`) start at 0 just like Java arrays"
    ]
  },
  "th60": {
    p: "Regarding `ResultSetMetaData` and `SQLException` chaining in Chapter 11, which statement is CORRECT?",
    o: [
      "`ResultSetMetaData` is retrieved via `conn.getMetaData()` to modify table rows; each `SQLException` can hold at most 1 error",
      "`ResultSetMetaData` provides `getRowCount()` to count total rows in a table",
      "`SQLException` is an Unchecked Exception requiring no `try-catch` or `throws`",
      "`ResultSetMetaData` is retrieved via `rs.getMetaData()` with 4 methods: `getColumnCount()`, `getColumnName(i)`, `getColumnTypeName(i)`, `getTableName(i)`; an `SQLException` can chain multiple exceptions retrieved via `getNextException()`, and since Java SE 6 implements `Iterable<Throwable>` for `for (Throwable t : sqlException)`"
    ]
  }
};
