window.OOP_EN_3 = {
  "c7_01": {
    p: "In Java, which two components strictly make up a Method Signature?",
    o: [
      "Method name + Parameter list",
      "Access modifier + Return type + Method name",
      "Return type + Method name + Parameter list",
      "The entire Method Header"
    ]
  },
  "c7_02": {
    p: "How many parameters does the instance method `public void raiseSalary(double byPercent)` of class `Employee` actually have?",
    o: [
      "1 parameter (byPercent)",
      "2 parameters: the explicit parameter byPercent and the implicit parameter (this — the calling object)",
      "0 parameters because return type is void",
      "3 parameters (byPercent, raise, salary)"
    ]
  },
  "c7_03": {
    p: "What happens when compiling a static method that directly accesses a non-static instance variable `count`?",
    o: [
      "Prints 5",
      "Compile-time error: non-static variable count cannot be referenced from a static context",
      "Prints 0",
      "Compiles if final is added before int count"
    ]
  },
  "c7_04": {
    p: "Conversely, can a NON-STATIC (instance) method access `static` variables and call `static` methods?",
    o: ["Yes — completely valid, prints 10", "Compile-time error because instance methods cannot see static variables", "Only valid if display() is private", "Throws NullPointerException"]
  },
  "c7_05": {
    p: "What are the formal OOP terms for `get...()` and `set...()` methods respectively?",
    o: ["Accessor method (getter) and Mutator method (setter)", "Mutator method and Accessor method", "Constructor and Destructor", "Factory and Static"]
  },
  "c7_06": {
    p: "`NumberFormat.getCurrencyInstance()` and `NumberFormat.getPercentInstance()` are examples of what kind of method?",
    o: ["Mutator method", "Static Factory method (returns an object of the class)", "Default constructor", "Abstract method"]
  },
  "c7_07": {
    p: "Wildcard `*` import conflict (`java.util.*` & `java.sql.*` both contain `Date`): How do you properly resolve the compile error?",
    o: [
      "Swap the order of the two import statements",
      "Add an explicit `import java.util.Date;` or use the fully qualified name `java.util.Date today;`",
      "Remove `*` and write `import java.*;`",
      "Add the static keyword before Date today;"
    ]
  },
  "c7_08": {
    p: "Which statement is TRUE regarding `import java.util.*;`?",
    o: [
      "Imports all classes/interfaces in java.util AND all subpackages like java.util.regex",
      "Imports only classes and interfaces directly inside java.util — does NOT automatically import subpackages",
      "Slows down runtime by copying all library bytecode into the .class file",
      "Causes a compile error if not every class in java.util is used"
    ]
  },
  "c7_09": {
    p: "Which Java package is AUTOMATICALLY imported by default into every `.java` source file?",
    o: ["java.util", "java.io", "java.lang", "java.time"]
  },
  "c7_10": {
    p: "What is the sole difference between `protected` and `default` (package-private) access levels?",
    o: [
      "protected is accessible from everywhere just like public",
      "protected allows subclasses in DIFFERENT packages to access the member via inheritance; default does NOT",
      "default is only accessible within the same class like private",
      "protected is inaccessible within the same package"
    ]
  },
  "c7_11": {
    p: "Pass-by-Value in Java with a primitive argument: What is printed?",
    o: ["99", "10", "0", "Compile-time error"]
  },
  "c7_12": {
    p: "Pass-by-Value of Object Reference trap (reassigning the parameter vs. mutating the object): What is printed?",
    o: ["Rex", "Max", "Buddy", "null"]
  },
  "c7_13": {
    p: "Using `this` inside a `static` method: What happens at compile time?",
    o: ["Valid, sets x = 0", "Compile-time error because 'this' cannot be referenced from a static context", "Only fails at runtime", "Sets x = 5"]
  },
  "c7_14": {
    p: "What is the MANDATORY order of `package`, `import`, and `class` declarations in a `.java` file?",
    o: [
      "import first -> package -> class",
      "package first (if present) -> import -> class/interface definition",
      "Any order is allowed",
      "class first -> package"
    ]
  },
  "c7_15": {
    p: "How many top-level `public` classes can a file named `Test.java` contain?",
    o: [
      "Unlimited public classes",
      "At most 1 public class, and its name MUST exactly match the filename (Test.java)",
      "At least 1 public class is mandatory",
      "No other non-public classes are allowed in the file"
    ]
  },
  "c7_16": {
    p: "Non-void method missing a `return` path (`if (x > 0) ... else if (x < 0) ...`): What happens?",
    o: ["Returns 0 when x == 0", "Compile-time error: missing return statement (no return path for x == 0)", "Returns null when x == 0", "Only fails at runtime when x == 0"]
  },
  "c7_17": {
    p: "Which statement comparing Methods vs. Constructors is FALSE?",
    o: [
      "Constructors initialize object state; methods define object behavior",
      "A default constructor is provided if none is declared; methods are never auto-generated",
      "Both methods and constructors can return type int",
      "A constructor's name must match the class name"
    ]
  },
  "c7_18": {
    p: "Which package contains `LocalDate.now()`, `plusDays(1)`, and `getMonthValue()`?",
    o: ["java.util", "java.sql", "java.time", "java.lang"]
  },
  "c7_19": {
    p: "Which `main` method signature will the JVM REFUSE to execute as the entry point?",
    o: ["public static void main(String[] args)", "public static void main(String args[])", "static public void main(String... args)", "public void main(String[] args)"]
  },
  "c7_20": {
    p: "Method overloading resolution trap when passing `int` literal `5` (widening `long` vs. autoboxing `Integer`): Which overload is chosen?",
    o: ["long", "Integer", "Compile-time error (ambiguous)", "Prints nothing"]
  },
  "c7_21": {
    p: "Given `double x = 0.1`, what do `NumberFormat.getCurrencyInstance().format(x)` and `NumberFormat.getPercentInstance().format(x)` return (US Locale)?",
    o: ["$0.10 and 10%", "0.1$ and 0.1%", "$10 and 100%", "0.10 and 10"]
  },
  "c7_22": {
    p: "Which three `java.*` subpackages contain `System`, `ArrayList`, and `Button` respectively?",
    o: ["java.lang, java.util, java.awt", "java.util, java.lang, java.sql", "java.io, java.util, java.net", "java.lang, java.io, java.swing"]
  },
  "c7_23": {
    p: "What is the standard Java naming convention for methods?",
    o: ["Nouns in ALL_CAPS", "Verbs starting with a lowercase letter (camelCase)", "Must match the class name identically", "Start with a digit"]
  },
  "c7_24": {
    p: "Class A in `package p1` has a `default` (package-private) field `int x = 10;`. Class B in `package p2` extends A. Can B access `x`?",
    o: [
      "Yes, because B is a subclass of A",
      "NO — COMPILE-TIME ERROR! Package-private (default) members are accessible ONLY within the same package, even for subclasses",
      "Yes, via super.x",
      "Only fails at runtime"
    ]
  },
  "c7_25": {
    p: "`LocalDate` immutability trap (calling `d.plusDays(5)` without reassigning): What day is printed?",
    o: ["6", "1", "5", "Compile-time error"]
  },
  "c7_26": {
    p: "Passing an array reference to a method and mutating `a[0]`: What is printed?",
    o: ["5", "99", "1", "0"]
  },
  "c7_27": {
    p: "Ambiguous method overloading trap (`test(int, long)` vs. `test(long, int)`): What happens on `test(1, 2)`?",
    o: ["Prints 1", "Prints 2", "Compile-time error: reference to test is ambiguous", "Prints 12"]
  },
  "c7_28": {
    p: "When using a Fully Qualified Name like `java.time.LocalDate.now()`, do you still need `import java.time.LocalDate;`?",
    o: ["No import statement is needed", "An import statement is still mandatory", "Only unnecessary for java.lang", "Causes a compile-time error"]
  },
  "c7_29": {
    p: "Tracing basic recursion: What value does `f(4)` return?",
    o: ["10", "7", "6", "StackOverflowError"]
  },
  "c7_30": {
    p: "Is a `void` method allowed to contain a `return;` statement?",
    o: [
      "Compile-time error because void methods cannot use return",
      "Valid — a bare 'return;' exits a void method early",
      "Only valid if written 'return null;'",
      "Throws RuntimeException when x < 0"
    ]
  },

  "c8_01": {
    p: "What type of relationship does class inheritance (e.g., `Manager extends Employee`) represent?",
    o: ["HAS-A", "IS-A", "USES-A", "PART-OF"]
  },
  "c8_02": {
    p: "Which inheritance model is NOT supported for CLASSES in Java?",
    o: ["Single inheritance", "Multilevel inheritance", "Hierarchical inheritance", "Multiple class inheritance"]
  },
  "c8_03": {
    p: "`Manager extends Employee` where `salary` is `private` in `Employee`: Why does accessing `salary` directly in `Manager` fail?",
    o: [
      "No error because Manager inherits salary from Employee",
      "Compile-time error at Line A because private fields of a superclass cannot be accessed directly — must call super.getSalary()",
      "Runs normally and returns bonus",
      "Throws StackOverflowError"
    ]
  },
  "c8_04": {
    p: "Inside `Manager.getSalary()`, writing `return getSalary() + bonus;` (forgetting `super.`) causes what?",
    o: ["Automatically calls Employee.getSalary()", "Compile-time error", "Infinite recursion resulting in StackOverflowError at runtime", "Returns 0"]
  },
  "c8_05": {
    p: "Upcasting & Dynamic Binding (`Employee[] staff` holding a `Manager` object): Which statement is TRUE?",
    o: [
      "(1) prints 600.0; (2) is valid",
      "(1) prints 650.0 (Dynamic Binding); (2) is a COMPILE-TIME ERROR because reference type Employee has no setBonus() method",
      "Both (1) and (2) are valid",
      "(1) compile error; (2) valid"
    ]
  },
  "c8_06": {
    p: "Invalid Downcasting (`Employee e = new Employee(); Manager m = (Manager) e;`): When does the error occur?",
    o: ["Compile-time error", "Compiles cleanly, then throws ClassCastException at runtime", "Runs normally with bonus = 0", "Throws NullPointerException"]
  },
  "c8_07": {
    p: "Constructor execution order in multilevel inheritance (`A -> B -> C`): What string is printed?",
    o: ["CBA", "ABC", "C", "Compile-time error due to missing super()"]
  },
  "c8_08": {
    p: "Superclass without a no-arg constructor: What happens when compiling `Child`?",
    o: [
      "Prints 0 then Child",
      "Compile-time error because Java implicitly inserts super() into Child(), but Parent has no no-arg constructor",
      "Prints only Child",
      "Throws RuntimeException"
    ]
  },
  "c8_09": {
    p: "Two methods in the same class differing ONLY in return type: Is this valid Method Overloading?",
    o: [
      "Yes — overloading by return type",
      "NO — COMPILE-TIME ERROR because Method Overloading requires different parameter lists",
      "This is Method Overriding",
      "Valid if static is added"
    ]
  },
  "c8_10": {
    p: "Reducing access visibility during Method Overriding (`public` in parent -> `protected` in child): Does it compile?",
    o: [
      "Valid and prints Woof",
      "Compile-time error: cannot reduce the visibility of the inherited method (public cannot become protected)",
      "Only an error if Dog is in a different package",
      "Valid if @Override is added"
    ]
  },
  "c8_11": {
    p: "Method Hiding trap (`static` methods do NOT use runtime polymorphism): What is printed?",
    o: ["C", "P", "PC", "Compile-time error"]
  },
  "c8_12": {
    p: "Field hiding trap (fields are resolved by reference type, NOT runtime polymorphism): What is printed?",
    o: ["20", "10", "30", "Compile-time error"]
  },
  "c8_13": {
    p: "Implementing an Interface (`Shape`): Why does `double area()` without `public` in `Square` fail to compile?",
    o: [
      "Interface Shape lacks the abstract keyword",
      "Interface methods are implicitly public abstract; omitting 'public' in Square reduces visibility to default",
      "Square must use extends instead of implements",
      "No error, returns 16.0"
    ]
  },
  "c8_14": {
    p: "Interface field trap (`int MAX = 100;` inside an interface is implicitly `public static final`): What happens when reassigning `MAX`?",
    o: [
      "Valid, MAX changes to 200",
      "Compile-time error because all interface fields are implicitly 'public static final' constants",
      "Runtime error",
      "Valid if MAX is declared static"
    ]
  },
  "c8_15": {
    p: "Which statement about an `abstract class` is FALSE?",
    o: [
      "It cannot be instantiated directly with the new operator",
      "A class containing at least one abstract method must be declared abstract",
      "An abstract class is NOT ALLOWED to have a constructor",
      "An abstract class can contain both abstract and concrete methods"
    ]
  },
  "c8_16": {
    p: "Encapsulation — Read-only class (getter only, no setter): Which line causes a COMPILE-TIME ERROR?",
    o: ["Only (1)", "Only (2) because a read-only class provides no setter", "Both (1) and (2)", "Neither line fails"]
  },
  "c8_17": {
    p: "Which keyword combinations between classes and interfaces are CORRECT in Java?",
    o: [
      "class implements class; interface extends class",
      "class extends class; class implements Interface; Interface extends Interface",
      "Interface implements Interface; class extends Interface",
      "class extends Interface1, Interface2"
    ]
  },
  "c8_18": {
    p: "Which statement about the `final` keyword with inheritance and overriding is TRUE?",
    o: [
      "A final class can be subclassed but its methods cannot be overridden",
      "A final class CANNOT be subclassed; a final method CANNOT be overridden by subclasses",
      "A method can be declared both final and abstract",
      "The String class is not final"
    ]
  },
  "c8_19": {
    p: "Using `instanceof` safely before downcasting: What does the following code print?",
    o: ["true false false", "true true false", "true true true", "false true true"]
  },
  "c8_20": {
    p: "What happens if a subclass extends an `abstract class` without implementing ALL inherited abstract methods?",
    o: [
      "Java automatically generates empty bodies for the missing methods",
      "The subclass MUST also be declared abstract; otherwise a compile-time error occurs",
      "Only throws an error at runtime when called",
      "It automatically becomes an interface"
    ]
  },
  "c8_21": {
    p: "According to the abstract class hierarchy diagram, which inheritance relationship is CORRECT?",
    o: [
      "Person (abstract) is the superclass of Employee and Student; Manager extends Employee",
      "Manager is the superclass of Employee and Person",
      "Student extends Manager directly",
      "Employee is an interface and Person is final"
    ]
  },
  "c8_22": {
    p: "`Manager` overrides `getSalary()` as `salary + salary * rate`. Given `salary = 1000`, `rate = 0.2`, what does `Employee e = new Manager(..., 1000, 0.2); e.getSalary()` return?",
    o: ["1000.0", "1200.0", "200.0", "Compile-time error"]
  },
  "c8_23": {
    p: "Write-only class (has `setUniversity`, NO `getUniversity`): Which statement causes a COMPILE-TIME ERROR?",
    o: ["Only (1)", "Only (2) — compile-time error because the write-only class has no getter", "Both (1) and (2)", "No error on either line"]
  },
  "c8_24": {
    p: "Using BOTH `super(...)` and `this(...)` in the same constructor: What happens?",
    o: [
      "Valid; executes super(1) then this(2)",
      "COMPILE-TIME ERROR because both super(...) and this(...) must be the first statement, so they cannot coexist in one constructor",
      "Only fails at runtime",
      "Works if reversed to this(2) before super(1)"
    ]
  },
  "c8_25": {
    p: "Attempting to override a `private` method of the superclass: What is printed?",
    o: ["C", "P", "Compile-time error", "PC"]
  },
  "c8_26": {
    p: "Calling an overridden method INSIDE the superclass constructor: What is printed?",
    o: ["P", "10", "0", "Compile-time error"]
  },
  "c8_27": {
    p: "Given `interface Shape` implemented by `Circle`, which statement is VALID?",
    o: ["Shape s = new Shape();", "Shape s = new Circle();", "Circle c = new Shape();", "class MyShape extends Shape {}"]
  },
  "c8_28": {
    p: "Covariant Return Type during Method Overriding (`Object` in parent -> `String` in child): Does it compile?",
    o: [
      "Compile-time error due to different return types",
      "VALID — an overriding method may return a SUBTYPE of the superclass method's return type (String is a subtype of Object)",
      "Only valid if String were a superclass of Object",
      "This is Method Overloading"
    ]
  },
  "c8_29": {
    p: "When a class both extends a superclass and implements multiple interfaces, which syntax order is CORRECT?",
    o: ["class C implements I1, I2 extends A {}", "class C extends A implements I1, I2 {}", "class C extends A, I1, I2 {}", "class C implements A extends I1 {}"]
  },
  "c8_30": {
    p: "If `C extends B` and `B extends A`, can class `C` write `super.super.method()` to invoke `A`'s method directly?",
    o: [
      "Yes, completely valid",
      "NO — COMPILE-TIME ERROR! Java forbids `super.super` because it violates encapsulation",
      "Only valid if method() is public",
      "Only valid inside a constructor"
    ]
  },

  "c9_01": {
    p: "What is the topmost root class of the entire Java exception and error hierarchy?",
    o: ["Exception", "RuntimeException", "Throwable", "Error"]
  },
  "c9_02": {
    p: "Which group contains ONLY Checked Exceptions (verified at compile time)?",
    o: [
      "IOException, SQLException, ClassNotFoundException",
      "NullPointerException, ArithmeticException, NumberFormatException",
      "OutOfMemoryError, StackOverflowError",
      "ArrayIndexOutOfBoundsException, IOException"
    ]
  },
  "c9_03": {
    p: "Which exception is thrown by `String s = \"abc\"; int n = Integer.parseInt(s);`?",
    o: ["ArithmeticException", "NullPointerException", "NumberFormatException", "InputMismatchException"]
  },
  "c9_04": {
    p: "Integer division by zero vs. floating-point (`double`) division by zero: What happens with `10.0 / 0`?",
    o: ["Throws ArithmeticException: / by zero", "Prints Infinity (does NOT throw an exception!)", "Prints 0.0", "Compile-time error"]
  },
  "c9_05": {
    p: "Multi-catch ordering trap (`catch(Exception)` placed BEFORE `catch(ArithmeticException)`): What happens?",
    o: ["Prints 1", "Prints 2", "Compile-time error because catch(ArithmeticException) is unreachable after parent Exception", "Throws ArrayIndexOutOfBoundsException"]
  },
  "c9_06": {
    p: "Right-hand side evaluated before array assignment (`a[5] = 30 / 0`): With valid catch order, what is printed?",
    o: ["A", "B", "AB", "Nothing is printed"]
  },
  "c9_07": {
    p: "If an exception occurs at step (1) in `try`, is NOT caught by any `catch`, and a `finally` block (5) exists before code (6): What executes?",
    o: ["1 -> 2 -> 5 -> 6", "1 -> 3 -> 4 -> 5 -> 6", "1 -> 5, then the program terminates abnormally (step 6 does NOT run)", "Only 1 runs, then immediate halt"]
  },
  "c9_08": {
    p: "`return 1;` inside `try` with a `finally` block printing 'F ': What is printed and returned?",
    o: ["Only prints 1 (skips finally)", "Prints 'F 1'", "Prints '1 F '", "Compile-time error"]
  },
  "c9_09": {
    p: "`return` in BOTH `try` (10) AND `finally` (20): What value does `calc()` return?",
    o: ["10", "20", "30", "Compile-time error"]
  },
  "c9_10": {
    p: "When does a `finally` block NOT execute (`System.exit(0)` inside `try`)?",
    o: ["Prints 'AB'", "Prints only 'A' — System.exit(0) terminates the JVM immediately so finally does NOT run", "Compile-time error", "Prints only 'B'"]
  },
  "c9_11": {
    p: "Unchecked Exception Propagation down the call stack (`p() -> n() -> m()`): What is printed?",
    o: ["Caught Done", "Prints Caught then crashes", "Crashes at m(), prints nothing", "Compile-time error because m() lacks throws"]
  },
  "c9_12": {
    p: "Checked vs. Unchecked Propagation: What happens if `m()` writes `throw new java.io.IOException();` WITHOUT declaring `throws IOException`?",
    o: [
      "Automatically propagates up the stack just like ArithmeticException",
      "COMPILE-TIME ERROR because IOException is a Checked Exception and must be caught or declared with throws",
      "Runs normally if m() is not called",
      "Throws NullPointerException"
    ]
  },
  "c9_13": {
    p: "What is the exact difference between `throw` and `throws` in Java?",
    o: [
      "throw is in the method signature; throws is in the method body",
      "throw is used inside a method body to throw a single exception object; throws is in the method signature to declare possible exceptions",
      "throw is only for Checked Exceptions; throws is only for Errors",
      "Both keywords are completely interchangeable"
    ]
  },
  "c9_14": {
    p: "Which `try` block structure causes a COMPILE-TIME ERROR in Java?",
    o: [
      "try { ... } catch (Exception e) { ... }",
      "try { ... } finally { ... }",
      "try { ... } catch (Exception e) { ... } finally { ... }",
      "try { ... } (standalone try without catch or finally)"
    ]
  },
  "c9_15": {
    p: "Writing `System.out.println(\"After\");` immediately after `throw new RuntimeException();` in the same block causes what?",
    o: ["Prints After then throws", "Compile-time error: unreachable statement", "Skips After at runtime", "Prints Err"]
  },
  "c9_16": {
    p: "How do you properly define a custom Checked Exception named `InformationException` that accepts an error message?",
    o: [
      "class InformationException extends Exception { public InformationException(String msg) { super(msg); } }",
      "class InformationException implements Exception { }",
      "class InformationException extends Error { }",
      "class InformationException extends String { }"
    ]
  },
  "c9_17": {
    p: "Tracing nested `try-catch` blocks: What is printed?",
    o: ["Inner Mid ", "Mid Outer ", "Outer ", "Program crashes, prints nothing"]
  },
  "c9_18": {
    p: "Java 7 multi-catch syntax (`|`): Which `catch` clause causes a COMPILE-TIME ERROR?",
    o: [
      "catch (ArithmeticException | NullPointerException e)",
      "catch (NumberFormatException | ArrayIndexOutOfBoundsException e)",
      "catch (ArithmeticException | Exception e)",
      "catch (IOException | SQLException e)"
    ]
  },
  "c9_19": {
    p: "Mutating a primitive local variable `x` inside `finally` after `return x;` in `try`: What does `getVal()` return?",
    o: ["99", "1", "0", "Compile-time error"]
  },
  "c9_20": {
    p: "Why should Java applications NOT attempt to catch and recover from `Error` subclasses like `OutOfMemoryError`?",
    o: [
      "Because Error does not extend Throwable",
      "Because Errors indicate severe JVM/system resource failures that application code cannot reliably recover from",
      "Because Java forbids catch(Error e) at compile time",
      "Because Errors only occur at compile time"
    ]
  },
  "c9_21": {
    p: "What happens if an exception thrown in `try` is NOT handled anywhere (`is handled? = no`)?",
    o: [
      "The program silently skips it and continues after try",
      "Prints the exception description and stack trace, then terminates abnormally (after running finally if present)",
      "Sets the exception to null",
      "Restarts main()"
    ]
  },
  "c9_22": {
    p: "Which of the following four exceptions is a Checked Exception (enforced at compile time)?",
    o: ["CloneNotSupportedException", "NumberFormatException", "NullPointerException", "ArithmeticException"]
  },
  "c9_23": {
    p: "In the stack trace `Exception in thread \"main\" java.lang.ArithmeticException: / by zero at chuong9.Exception.main(Exception.java:6)`, what does `6` signify?",
    o: ["The dividend is 6", "Line number 6 in Exception.java where the exception occurred", "The program ran for 6 seconds", "6 exceptions occurred simultaneously"]
  },
  "c9_24": {
    p: "Throwing a new exception inside `catch` with a `finally` block present: What happens?",
    o: [
      "Only prints 'C ' then crashes with E2",
      "Prints 'C F ' first (finally still runs), then throws NullPointerException (E2)",
      "Prints 'C F ' and exits cleanly without error",
      "Compile-time error"
    ]
  },
  "c9_25": {
    p: "What happens when executing `throw null;`?",
    o: [
      "Compile-time error because null cannot be thrown",
      "Compiles and throws NullPointerException -> prints \"Caught NPE\"",
      "No exception is thrown",
      "Throws ArithmeticException"
    ]
  },
  "c9_26": {
    p: "Method Overriding with Checked `throws`: If a superclass method declares NO `throws`, can the overriding subclass method add `throws IOException`?",
    o: [
      "Valid",
      "COMPILE-TIME ERROR! An overriding method CANNOT declare new or broader Checked Exceptions than the superclass method",
      "Only fails at runtime",
      "Valid if declared public"
    ]
  },
  "c9_27": {
    p: "Follow-up: If the overriding subclass method adds `throws NullPointerException` (Unchecked) when the superclass declares none, does it compile?",
    o: [
      "Compile-time error just like IOException",
      "COMPLETELY VALID because NullPointerException is an Unchecked Exception",
      "Only valid if P is abstract",
      "Throws a runtime error"
    ]
  },
  "c9_28": {
    p: "Tracing Scenario 2 (exception occurs at line 1 and IS caught): What sequence is printed?",
    o: ["12345", "1345", "134", "145"]
  },
  "c9_29": {
    p: "In a Java 7 pipe multi-catch `catch (A | B e)`, can you reassign `e = new ...` inside the catch block?",
    o: [
      "Valid as usual",
      "COMPILE-TIME ERROR! In a multi-catch `|`, the exception parameter `e` is implicitly final and cannot be reassigned",
      "Only fails at runtime",
      "Valid if omitting the new keyword"
    ]
  },
  "c9_30": {
    p: "To create a custom UNCHECKED exception `InformationException` (not requiring mandatory `throws` declarations), which class must it extend?",
    o: ["extends Exception", "extends RuntimeException", "extends Throwable", "extends Error"]
  }
};

window.OOP_GLOSSARY = {
  0: [
    ["Method Overloading", "Nạp chồng phương thức (CÙNG 1 lớp, khác tham số)", "Tuyệt đối KHÔNG nhầm với Overriding — đề EN hay hỏi vị trí & tham số."],
    ["Method Overriding", "Ghi đè phương thức (KHÁC lớp cha–con, cùng chữ ký)", "Cũ bị thay bởi mới lúc chạy qua Dynamic Binding."],
    ["Reference Type vs Object Type", "Kiểu tham chiếu (trước biến) vs Kiểu đối tượng (sau new)", "Reference Type kiểm tra lúc compile; Object Type chạy hàm override lúc runtime."],
    ["Map.Entry<K, V>", "Cặp Key–Value trong Hashtable/HashMap", "Thuộc interface java.util.Map (KHÔNG phải lớp Math!)."],
    ["Abstraction Extensibility", "Khả năng mở rộng code của Tính trừu tượng", "Cho phép thêm lớp cài đặt mới mà không cần sửa code gọi qua abstract/interface."]
  ],
  1: [
    ["JDK / JRE / JVM", "Bộ phát triển / Môi trường chạy / Máy ảo Java", "JDK = JRE + compiler (javac); JRE chạy được app nhưng không có javac."],
    ["Bytecode (.class)", "Mã trung gian chạy trên JVM", "Cơ sở của khẩu hiệu 'Write Once, Run Anywhere!'."],
    ["Widening / Narrowing Casting", "Ép kiểu mở rộng / thu hẹp", "Narrowing (VD double→float, int→byte) bắt buộc ép tường minh."],
    ["Short-Circuit Operator (&&, ||)", "Toán tử logic ngắn mạch", "Bỏ qua vế phải nếu vế trái đã đủ quyết định kết quả (khác & và |)."],
    ["Unsigned Right Shift (>>>)", "Dịch phải không dấu", "Luôn điền bit 0 vào bên trái (số âm biến thành số dương rất lớn)."]
  ],
  2: [
    ["Scanner.next() vs nextLine()", "Đọc 1 từ vs đọc cả dòng", "Sau nextInt() còn thừa '\\n' nên gọi nextLine() sẽ bị trôi chuỗi rỗng."],
    ["Dangling else", "Nhánh else treo (thiếu {})", "else luôn gắn với lệnh if gần nhất chưa có else."],
    ["Fall-through (switch)", "Trôi lệnh qua các case", "Thiếu break sẽ chạy tiếp các case bên dưới (kể cả sau default ở giữa)."],
    ["Compile-Time Constant", "Hằng số biên dịch", "Nhãn case chỉ nhận hằng số biết ngay lúc biên dịch (final khởi tạo tại chỗ)."]
  ],
  3: [
    ["Enhanced for-loop (for-each)", "Vòng lặp duyệt phần tử", "Biến lặp là bản sao — không sửa được phần tử mảng nguyên thủy."],
    ["Labeled break / continue", "Thoát / bỏ qua vòng lặp gắn nhãn", "Thoát thẳng ra vòng ngoài thay vì chỉ vòng lặp trong cùng."],
    ["Unreachable Statement", "Câu lệnh không bao giờ chạm tới", "Gây lỗi biên dịch ngay (VD code sau break/throw hoặc while(false))."]
  ],
  4: [
    ["Jagged / Ragged Array", "Mảng 2 chiều răng cưa", "Các dòng có độ dài cột khác nhau; bắt buộc khai báo kích thước chiều 1 trước."],
    ["Reference Aliasing", "Hai biến cùng trỏ 1 mảng/đối tượng", "Gán b = a không sao chép mảng; sửa b làm đổi luôn a."],
    ["Autoboxing / Unboxing", "Tự đóng gói / mở gói Wrapper", "Unboxing từ đối tượng null ném NullPointerException lúc chạy."],
    ["Integer Cache (-128..127)", "Bộ đệm đối tượng Integer", "So sánh == trong [-128..127] ra true, ngoài khoảng ra false (phải dùng equals)."]
  ],
  5: [
    ["String Immutability", "Tính bất biến của String", "Mọi hàm trim()/toUpperCase()/concat() đều trả chuỗi MỚI, không sửa chuỗi cũ."],
    ["String Constant Pool", "Vùng nhớ hằng chuỗi", "Literal dùng chung tham chiếu; new String() luôn tạo thêm đối tượng trên Heap."],
    ["StringBuilder vs StringBuffer", "Chuỗi thay đổi được (không / có đồng bộ)", "StringBuilder nhanh hơn (non-synchronized); cả hai KHÔNG ghi đè equals()."],
    ["PatternSyntaxException", "Lỗi cú pháp Regex", "Ném ra khi chuỗi regex sai cấu trúc (VD thiếu dấu đóng ngoặc)."]
  ],
  6: [
    ["State, Behavior, Identity", "Trạng thái, Hành vi, Định danh", "3 tính chất cốt lõi của một đối tượng (Object)."],
    ["Variable Shadowing", "Che khuất thuộc tính bởi tham số trùng tên", "Phải dùng `this.field = field;` để phân biệt."],
    ["Constructor Chaining (this(...))", "Gọi chồng hàm dựng cùng lớp", "Bắt buộc phải là dòng lệnh ĐẦU TIÊN trong constructor."],
    ["Blank Final Field", "Thuộc tính final chưa gán ngay", "Phải gán đúng 1 lần trong mọi constructor hoặc instance block."]
  ],
  7: [
    ["Method Signature", "Chữ ký phương thức", "CHỈ gồm Tên phương thức + Danh sách tham số (KHÔNG gồm kiểu trả về)."],
    ["Implicit Parameter (this)", "Tham số ẩn (đối tượng gọi hàm)", "Mọi instance method đều nhận ngầm tham số `this`."],
    ["Accessor / Mutator", "Phương thức đọc (get) / ghi (set)", "Cơ chế truy cập an toàn cho thuộc tính private."],
    ["Pass-by-Value", "Truyền tham trị (Java luôn truyền giá trị)", "Với đối tượng là truyền bản sao địa chỉ tham chiếu."]
  ],
  8: [
    ["IS-A Relationship", "Quan hệ kế thừa (extends)", "Java chỉ hỗ trợ đơn kế thừa class, đa kế thừa qua interface."],
    ["Upcasting / Downcasting", "Ép kiểu lên cha / xuống con", "Downcasting sai kiểu thật ném ClassCastException (nên kiểm tra instanceof)."],
    ["Dynamic Binding (Polymorphism)", "Liên kết động lúc chạy", "Áp dụng cho instance method bị override; KHÔNG áp dụng cho static method & field!"],
    ["Method Hiding", "Che phương thức static", "Phương thức static gọi theo kiểu biến tham chiếu, không đa hình."],
    ["Covariant Return Type", "Kiểu trả về đồng biến", "Khi override, lớp con được trả về kiểu con của kiểu trả về lớp cha."]
  ],
  9: [
    ["Throwable → Error / Exception", "Cây phân cấp lỗi và ngoại lệ", "Throwable là gốc; Error là lỗi nghiêm trọng của JVM."],
    ["Checked vs Unchecked Exception", "Ngoại lệ kiểm tra lúc biên dịch vs lúc chạy", "Checked (IOException, SQLException) ép try-catch/throws; Unchecked kế thừa RuntimeException."],
    ["Exception Propagation", "Lan truyền ngoại lệ ngược call stack", "Unchecked tự lan truyền; Checked phải khai báo `throws` dọc chuỗi gọi."],
    ["throw vs throws", "Ném 1 đối tượng lỗi vs Khai báo tiêu đề hàm", "`throw` trong thân hàm; `throws` trên chữ ký hàm."]
  ],
  10: [
    ["AWT vs. Swing (JFC)", "Thư viện GUI phụ thuộc HĐH vs. Độc lập HĐH", "AWT ở java.awt; Swing ở javax.swing, bổ sung (KHÔNG thay thế) AWT."],
    ["Container (Panel vs. Dialog)", "Vùng chứa thành phần giao diện", "Panel không có biên & tiêu đề; Dialog có biên & tiêu đề."],
    ["BorderLayout / FlowLayout", "Quản lý bố cục mặc định", "BorderLayout (5 vùng) mặc định của Frame; FlowLayout (gap=5) mặc định của Panel."],
    ["GridLayout / CardLayout", "Bố cục lưới đều / Bố cục thẻ chồng", "GridLayout() mặc định 1×1; CardLayout chuyển trang bằng next(parent)."],
    ["Delegation Event Model", "Mô hình ủy quyền xử lý sự kiện (java.awt.event)", "Event source (1..*) → Event listener implements Listener interface; Label không tạo sự kiện."]
  ],
  11: [
    ["JDBC API (java.sql)", "Giao diện kết nối CSDL chuẩn Java", "9 Interface (Connection, Statement, PreparedStatement, ResultSet...) + 4 Class (DriverManager, Blob, Clob, Types)."],
    ["DriverManager.getConnection()", "Lớp quản lý Driver & mở kết nối Connection", "DriverManager là CLASS, còn Connection là INTERFACE (không thể new Connection())."],
    ["Statement vs. PreparedStatement", "Truy vấn SQL tĩnh vs. SQL có tham số ?", "PreparedStatement tạo bằng conn.prepareStatement(sql), chống SQL Injection, tham số ? đếm từ 1."],
    ["executeQuery() vs. executeUpdate()", "Thực thi SELECT vs. DML/DDL", "executeQuery() trả ResultSet; executeUpdate() trả int (số dòng / 0 cho DDL); execute() trả boolean."],
    ["ResultSet & ResultSetMetaData", "Tập kết quả truy vấn & siêu dữ liệu cột", "Con trỏ khởi đầu ở beforeFirst (bắt buộc gọi next()); mọi chỉ số cột đều bắt đầu từ 1!"]
  ],
  12: [
    ["Stack vs. Heap Memory", "Ngăn xếp (biến cục bộ/tham chiếu) vs Bộ nhớ động (object new)", "Biến p1 nằm trên Stack; đối tượng new Point3D(...) nằm trên Heap."],
    ["Vector & Synchronization", "Mảng động đồng bộ hóa (thread-safe)", "Các hàm chính synchronized; khi đầy tăng dung lượng gấp đôi (2×)."],
    ["Enumeration vs. Iterator", "Bộ duyệt đọc của Vector vs Bộ duyệt fail-fast", "Enumeration (elements(), hasMoreElements(), nextElement()) KHÔNG có remove()."],
    ["Hashtable<K, V>", "Bảng băm Key–Value đồng bộ (cấm null)", "Dùng put(k,v) và entrySet(); put(null,...) hoặc put(...,null) ném NullPointerException!"],
    ["Comparable<T> vs Comparator<T>", "So sánh tự nhiên bên trong lớp vs Bộ so sánh ngoài lớp", "Comparable dùng compareTo(T o); tránh bẫy ép (int)(a - b) gây mất phần lẻ!"]
  ]
};
