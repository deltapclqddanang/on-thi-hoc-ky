window.OOP_EN_4 = {
  "t10_01": {
    "p": "Inspect this declaration inside `main()` (JVM Stack vs. Heap): After execution, where are variable `p1`, the `Point3D` object, and its field `x` stored respectively?",
    "o": [
      "p1, the Point3D object, and x are all on the Stack",
      "p1 and x are on the Stack; only the new keyword is on the Heap",
      "p1 is on the Stack; the Point3D object and its field x are on the Heap",
      "p1 is on the Heap; the Point3D object is in the Method Area"
    ]
  },
  "t10_02": {
    "p": "Trace these four lines creating `Point3D` objects. After line (4) finishes, how many `Point3D` objects on the Heap are eligible for Garbage Collection?",
    "o": [
      "0 objects",
      "Compile-time error because p1 and p2 are uninitialized at line (1)",
      "2 objects",
      "1 object (the original (2, 3, 4) object no longer has any active reference)"
    ]
  },
  "t10_03": {
    "p": "Which two JVM Errors are thrown when infinite recursion exhausts Stack memory and excessive `new` allocations exhaust Heap memory respectively?",
    "o": [
      "StackOverflowError (Stack full) and OutOfMemoryError (Heap full)",
      "OutOfMemoryError (Stack full) and StackOverflowError (Heap full)",
      "NullPointerException and ArrayIndexOutOfBoundsException",
      "MemoryLeakException and HeapFullException"
    ]
  },
  "t10_04": {
    "p": "In JVM memory architecture, where is a `static` class variable (e.g., `static int count = 0;`) stored?",
    "o": [
      "On main()'s Stack frame",
      "In the Method Area / Metaspace (shared class metadata memory, outside individual object instances)",
      "Inside each object instance on the Heap",
      "Directly in CPU registers"
    ]
  },
  "t10_05": {
    "p": "What is the output of this Stack reference aliasing and Heap mutation snippet?",
    "o": [
      "10-50",
      "10-10",
      "50-50",
      "Compile-time error"
    ]
  },
  "t10_06": {
    "p": "What is the core multithreading difference between `Vector` and `ArrayList` in Java?",
    "o": [
      "Vector cannot store custom user-defined objects",
      "Vector's primary methods are synchronized (thread-safe), whereas ArrayList is non-synchronized",
      "ArrayList is more thread-safe than Vector",
      "Vector has a fixed length and cannot grow"
    ]
  },
  "t10_07": {
    "p": "When internal storage becomes full and must expand, by how much do `Vector` (default) and `ArrayList` grow their capacity respectively?",
    "o": [
      "Vector grows by 100% (doubles: 2x); ArrayList grows by ~50% (1.5x)",
      "Vector grows by 50%; ArrayList grows by 100%",
      "Both grow strictly by 10 elements each time",
      "Vector grows by 200%; ArrayList grows by 10%"
    ]
  },
  "t10_08": {
    "p": "Given a default-constructed `Vector<Integer>` (`new Vector<>()`), what does this loop print after adding 11 elements?",
    "o": [
      "11-11",
      "11-20",
      "11-15",
      "10-20"
    ]
  },
  "t10_09": {
    "p": "What does traversing a `Vector` using `Enumeration` (`elements()`, `hasMoreElements()`, `nextElement()`) print?",
    "o": [
      "ABC",
      "CBA",
      "Compile-time error because Vector lacks an elements() method",
      "Throws ConcurrentModificationException"
    ]
  },
  "t10_10": {
    "p": "What is a key capability difference between `Enumeration` (for `Vector`) and `Iterator` (for `Vector` / `ArrayList`)?",
    "o": [
      "Enumeration provides a remove() method; Iterator does not",
      "Iterator supports remove() and is fail-fast; Enumeration is read-only (no remove() method)",
      "ArrayList supports both Enumeration and Iterator",
      "Both interfaces are completely identical except in name"
    ]
  },
  "t10_11": {
    "p": "What happens at runtime when attempting to call `v.remove(s)` directly inside a `for-each` loop over a `Vector` (or `ArrayList`)?",
    "o": [
      "Cleanly removes \"OOP\" and finishes normally",
      "Prints Java VKU and stops",
      "Compile-time error forbidding remove() inside for-each",
      "Throws ConcurrentModificationException at runtime (for-each uses a fail-fast Iterator internally)"
    ]
  },
  "t10_12": {
    "p": "Which approach safely removes elements matching a condition while traversing a `Vector<Integer>`?",
    "o": [
      "Using Iterator: Iterator<Integer> it = v.iterator(); while (it.hasNext()) { if (it.next() == 10) it.remove(); }",
      "Using for-each: for (Integer x : v) v.remove(x);",
      "Using Enumeration: Enumeration<Integer> e = v.elements(); e.remove();",
      "Traversing the Vector via Map.Entry"
    ]
  },
  "t10_13": {
    "p": "A `Vector` is created with `new Vector<>(5, 3)` (initialCapacity = 5, capacityIncrement = 3). After adding a 6th element, what is the new `capacity()`?",
    "o": [
      "10",
      "15",
      "6",
      "8"
    ]
  },
  "t10_14": {
    "p": "`remove(int index)` vs. `remove(Object)` overload trap on `Vector<Integer>`: What is printed?",
    "o": [
      "[2, 0]",
      "[2, 1]",
      "[0, 1]",
      "Throws IndexOutOfBoundsException"
    ]
  },
  "t10_15": {
    "p": "When iterating a `Hashtable<String, Integer>` with a `for-each` loop, which interface defines `Entry` for accessing each Key-Value pair?",
    "o": [
      "Math.Entry (from java.lang.Math)",
      "Vector.Entry",
      "Map.Entry (from java.util.Map, via ht.entrySet())",
      "Collection.Entry"
    ]
  },
  "t10_16": {
    "p": "What happens when executing `dict.put(\"key2\", null)` on a `Hashtable<String, String>`?",
    "o": [
      "Prints 2",
      "Throws NullPointerException at runtime at put(\"key2\", null)",
      "Prints 1",
      "Compile-time error"
    ]
  },
  "t10_17": {
    "p": "Return value of `Hashtable.put(key, value)` on duplicate key insertion: What is printed?",
    "o": [
      "null 9 10",
      "9 10 10",
      "null 10 10",
      "Throws NullPointerException"
    ]
  },
  "t10_18": {
    "p": "What does calling `ht.get(\"Python\")` return on a `Hashtable` that does NOT contain the key `\"Python\"`?",
    "o": [
      "Throws KeyNotFoundException",
      "Throws NullPointerException",
      "Returns empty string \"\"",
      "Returns null"
    ]
  },
  "t10_19": {
    "p": "`Hashtable.get()` missing key combined with Auto-Unboxing to primitive `int`: What happens?",
    "o": [
      "Prints 0",
      "Prints null",
      "Compile-time error due to Integer vs int mismatch",
      "Throws NullPointerException at runtime when unboxing null Integer to primitive int x"
    ]
  },
  "t10_20": {
    "p": "Which statement accurately compares `Hashtable` and `HashMap`?",
    "o": [
      "Hashtable is synchronized and forbids null keys/values; HashMap is non-synchronized and permits one null key and multiple null values",
      "HashMap is synchronized and therefore slower than Hashtable",
      "Both strictly preserve insertion order",
      "Hashtable extends AbstractMap just like HashMap"
    ]
  },
  "t10_21": {
    "p": "Besides `entrySet()` with `Map.Entry`, which two `Hashtable` methods return an `Enumeration` of keys and values respectively?",
    "o": [
      "listKeys() and listItems()",
      "getKeys() and getValues()",
      "keys() and elements()",
      "Hashtable does not support Enumeration"
    ]
  },
  "t10_22": {
    "p": "Inspect this `Hashtable` traversal snippet. Why does it FAIL TO COMPILE?",
    "o": [
      "Error because Math.Entry must be used instead of Map.Entry",
      "Compile-time error because Hashtable does not implement Iterable directly — must iterate over ht.entrySet()",
      "Error because e.key() must be used instead of e.getKey()",
      "Compiles and runs cleanly, printing A=1"
    ]
  },
  "t10_23": {
    "p": "In which package is `Comparable<T>` defined, and what single method must an implementing class override?",
    "o": [
      "java.util; int compare(T a, T b)",
      "java.io; void sort()",
      "java.lang; boolean equals(T other)",
      "java.lang; int compareTo(T other)"
    ]
  },
  "t10_24": {
    "p": "Spot the LOGIC BUG in this `compareTo` implementation intended to sort `Student` objects by `gpa` in ASCENDING order:",
    "o": [
      "No bug; works accurately for all gpa values",
      "Decimal truncation logic bug: e.g., (int)(8.9 - 8.2) truncates 0.7 to 0, falsely treating distinct GPAs as equal (use Double.compare!)",
      "Compile-time error because compareTo must return double",
      "It currently sorts in descending order"
    ]
  },
  "t10_25": {
    "p": "Given a class `Item` that does NOT implement `Comparable`, what happens when calling `Collections.sort(list)` vs. 1-arg `Arrays.sort(arr)`?",
    "o": [
      "Collections.sort(list) fails to compile; Arrays.sort(arr) compiles cleanly, then throws ClassCastException at runtime",
      "Java automatically sorts alphabetically by the first field",
      "Both execute normally without Comparable",
      "Only fails when size >= 10"
    ]
  },
  "t10_26": {
    "p": "Trace this `Comparable` sorting snippet (`Integer.compare(o.age, this.age)`): In what order are the student names printed?",
    "o": [
      "Chi An Binh ",
      "Compile-time error because o.age precedes this.age",
      "An Binh Chi ",
      "Binh An Chi "
    ]
  },
  "t10_27": {
    "p": "When you need multiple flexible sort criteria (e.g., by price ascending OR by name A-Z) without modifying class `Product`, which interface should you use?",
    "o": [
      "Comparable (compareTo)",
      "Comparator (compare)",
      "Enumeration",
      "Serializable"
    ]
  },
  "t10_28": {
    "p": "Integer overflow trap inside `compareTo`: Given `id1 = -2_000_000_000` and `id2 = 2_000_000_000`, what sign does `return this.id - o.id;` produce?",
    "o": [
      "Negative as expected (id1 < id2)",
      "Throws ArithmeticException",
      "Returns 0",
      "Overflows 32-bit int and wraps around to a POSITIVE number (294967296), corrupting the sort order!"
    ]
  },
  "t10_29": {
    "p": "If `Student` implements `Comparable<Student>` sorting by `id`, what does `Collections.sort(list, (a, b) -> Double.compare(a.gpa, b.gpa));` sort by?",
    "o": [
      "By gpa because an explicit Comparator argument overrides natural Comparable ordering",
      "By id because Comparable always takes priority",
      "Compile-time error because both cannot be used together",
      "By both id and gpa simultaneously"
    ]
  },
  "t10_30": {
    "p": "Why is returning `+1` on equality (`if (this.price >= o.price) return 1; return -1;`) a severe `Comparable` contract bug?",
    "o": [
      "No bug; works safely with all sorting methods",
      "When two elements have equal prices, both a.compareTo(b) and b.compareTo(a) return +1 (violating anti-symmetry -> TimSort may throw IllegalArgumentException!)",
      "Only wrong when price is 0",
      "Compile-time error due to missing else"
    ]
  },
  "t10_31": {
    "p": "In standard Java English terminology, which definitions accurately distinguish Method Overloading and Method Overriding?",
    "o": [
      "Overloading is in parent-child classes; Overriding is within the same class",
      "Both terms always mean Method Overloading inside interfaces",
      "Method Overloading = same class, same name, different parameter lists; Method Overriding = subclass redefines inherited method with identical signature",
      "Both require completely different parameter lists"
    ]
  },
  "t10_32": {
    "p": "Overload resolution (compile-time) vs. Override dispatch (runtime) with `Animal a = new Dog();`: What does `new Feeder().feed(a);` print?",
    "o": [
      "2D",
      "1D (overload feed(Animal) is chosen statically by Reference Type at compile time; x.eat() uses Dynamic Binding to Dog.eat() at runtime!)",
      "1A",
      "2A"
    ]
  },
  "t10_33": {
    "p": "Reference Type vs. Object Type (`Parent p = new Child();`): Does the following code compile and execute?",
    "o": [
      "Compiles and prints C then Only",
      "Compile-time error at `p.show()`",
      "Compile-time error at `p.onlyChild()` because the compiler checks methods against the Reference Type (`Parent`), which lacks `onlyChild()`",
      "Compiles, then throws ClassCastException at `p.onlyChild()`"
    ]
  },
  "t10_34": {
    "p": "Three-level inheritance hierarchy (`A -> B -> C`) combining field hiding and method overriding (`A ref = new C();`): What is printed?",
    "o": [
      "3 3",
      "1 2",
      "1 3",
      "2 2"
    ]
  },
  "t10_35": {
    "p": "Does Java have a `sup()` keyword for subclasses, and are constructors inherited by subclasses?",
    "o": [
      "Both super() and sup() exist, and constructors are inherited directly",
      "Subclasses automatically inherit all parameterized parent constructors",
      "sup() calls the grandparent constructor",
      "NO `sup()` keyword exists — only `super(...)` and `this(...)`; constructors are NOT inherited (only invoked via super(...))"
    ]
  },
  "t10_36": {
    "p": "What is the key architectural advantage (3rd major function) provided by OOP Abstraction (`abstract class` / `interface`) in large systems?",
    "o": [
      "Eliminates Heap memory allocation",
      "Code extensibility — new concrete implementations can be added seamlessly without modifying caller code written against the abstraction",
      "Turns every field private automatically",
      "Bypasses Checked Exception rules"
    ]
  },
  "t10_37": {
    "p": "Java 8+ Diamond Conflict when a class implements two interfaces containing identically signed `default` methods: What happens?",
    "o": [
      "Executes I1.log() since I1 is listed first",
      "Interfaces cannot contain default methods",
      "Executes both I1 and I2 sequentially",
      "Compile-time error because App inherits two conflicting default log() methods — App MUST explicitly override log()"
    ]
  },
  "t10_38": {
    "p": "If a class extends superclass `Base` (defining `public void run()`) AND implements `interface I` (defining `default void run()`), which version wins?",
    "o": [
      "'Class wins' rule: the concrete method in superclass `Base` takes precedence over the interface `default` method",
      "Compile-time conflict error just like two interfaces",
      "Interface I always wins",
      "Throws AbstractMethodError at runtime"
    ]
  },
  "t10_39": {
    "p": "Static method in an `interface`: What happens when compiling `new Client().ping();` where `Client implements Helper`?",
    "o": [
      "Prints OK",
      "Prints Client",
      "Compile-time error at Line A — interface static methods are NOT inherited by implementing classes and must be called as `Helper.ping()`",
      "Throws NoSuchMethodError at runtime"
    ]
  },
  "t10_40": {
    "p": "Full Parent-Child initialization sequence (`static` blocks, `instance` blocks, constructors) on first `new C();`: What is printed?",
    "o": [
      "123456",
      "134256",
      "345612",
      "125634"
    ]
  },
  "t10_41": {
    "p": "Following the previous question, if `new C()` is called a SECOND time (`new C(); new C();`), what additional characters are printed?",
    "o": [
      "123456",
      "46",
      "3456 (static blocks run ONCE ONLY at class loading!)",
      "23456"
    ]
  },
  "t10_42": {
    "p": "Calling an overridden method inside the superclass constructor (`Sub` defines `int val = 99;`): What is printed by `new Sub()`?",
    "o": [
      "0 (Base() runs before Sub's field initializer `val = 99` executes!)",
      "B",
      "99",
      "Compile-time error"
    ]
  },
  "t10_43": {
    "p": "Inspect `abstract class Shape` containing a constructor and an abstract method: What happens when compiling and running this code?",
    "o": [
      "Compile-time error because an abstract class cannot have a constructor",
      "Compile-time error because `Shape s = ...` is illegal",
      "Throws InstantiationException at runtime",
      "Runs cleanly and prints: Red 3.14"
    ]
  },
  "t10_44": {
    "p": "Why can `abstract class` NOT be declared `final`, and why can an `abstract` method NOT be `private` or `static`?",
    "o": [
      "Java forbids placing two modifiers side by side",
      "Only forbidden inside java.lang",
      "Abstract classes automatically convert into interfaces",
      "Direct semantic contradiction: abstract requires subclassing and overriding, whereas final/private/static prevent inheritance or overriding"
    ]
  },
  "t10_45": {
    "p": "Inspect these Downcasting checks (`Object -> Animal -> Cat`, with `Dog extends Animal`): Which line throws `ClassCastException` at runtime?",
    "o": [
      "Line (1) only",
      "Compile-time error at line (3)",
      "Both (2) and (3)",
      "Line (2) only (the actual object on the Heap is Animal, not Cat!)"
    ]
  },
  "t10_46": {
    "p": "`instanceof` with a `null` reference and multi-level hierarchy: What does this code print?",
    "o": [
      "true true",
      "false true",
      "Throws NullPointerException at (d instanceof Dog)",
      "false false"
    ]
  },
  "t10_47": {
    "p": "Casting between sibling subclasses (`Dog` and `Cat` both extend `Animal`): Which line produces a COMPILE-TIME ERROR?",
    "o": [
      "Line (2) fails to compile",
      "Both (2) and (3) fail to compile",
      "Line (3) fails to compile (inconvertible types: Dog and Cat are unrelated sibling classes!)",
      "All 3 lines compile cleanly"
    ]
  },
  "t10_48": {
    "p": "Trace `super.calc() + this.x` with field hiding (`A obj = new B();`): What value is printed?",
    "o": [
      "25",
      "15",
      "20",
      "30"
    ]
  },
  "t10_49": {
    "p": "Combined Field Hiding (`v`), Static Method Hiding (`s()`), and Instance Method Overriding (`m()`) with `P obj = new C();`: What is printed?",
    "o": [
      "2Cc",
      "1Pc (Fields and static methods bind statically to Reference Type P; only instance method m() uses Dynamic Binding to Object Type C!)",
      "1Cc",
      "2Pc"
    ]
  },
  "t10_50": {
    "p": "Method signature & `@Override` trap (`Object` parameter in parent vs. `String` parameter in child): Where does this code fail?",
    "o": [
      "Valid — Dog successfully overrides speak",
      "Compile-time error at @Override because parameter `String` differs from `Object` — this is Overloading, NOT Overriding!",
      "Only fails if super is omitted",
      "Valid because String is a subtype of Object"
    ]
  },
  "t10_51": {
    "p": "If `@Override` is removed from the previous code and `Animal a = new Dog(); a.speak(\"Hi\");` runs, what is printed?",
    "o": [
      "Dog",
      "Compile-time error (ambiguous)",
      "Animal (speak(String) is only a separate overload on Dog; Reference Type Animal only knows speak(Object)!)",
      "Animal then Dog"
    ]
  },
  "t10_52": {
    "p": "An interface declares `int X = 10;`, and an implementing class attempts `X = 20;` inside its constructor. What happens?",
    "o": [
      "Valid; X becomes 20",
      "Compile-time error because all interface fields are implicitly `public static final` constants",
      "Valid if written `this.X = 20;`",
      "Throws UnsupportedOperationException at runtime"
    ]
  },
  "t10_53": {
    "p": "Why is OOP Encapsulation (`private` fields + `public` getter/setter) preferred over `public` fields?",
    "o": [
      "Allows input validation in setters, protects object state invariants, and lets internal representation change without breaking callers",
      "Moves fields from Heap to Stack",
      "Eliminates the need for constructors",
      "Required for using for-each loops"
    ]
  },
  "t10_54": {
    "p": "Spot the ENCAPSULATION LOGIC BUG in class `Ledger`: How can external code corrupt the `private int[] scores` array?",
    "o": [
      "No bug — scores safely remains {9, 10}",
      "Compile-time error returning a private array",
      "Reference leak bug: returning `scores` directly lets callers mutate `hack[0] = 0` inside Ledger's Heap array! (Must return `scores.clone()`)",
      "Throws SecurityException at runtime"
    ]
  },
  "t10_55": {
    "p": "`final` object reference vs. `final` class: Which line(s) COMPILE SUCCESSFULLY?",
    "o": [
      "None of the lines",
      "Both (1) and (2)",
      "Line (3) only",
      "Line (1) only"
    ]
  },
  "t10_56": {
    "p": "`catch` throws exception E2 while `finally` also throws exception E3: Which exception propagates out of the block?",
    "o": [
      "Prints 'C ' and throws ArithmeticException",
      "Prints 'C F ' and throws NullPointerException (E2)",
      "Compile-time error forbidding throw inside finally",
      "Prints 'C F ' and throws IllegalStateException (E3 — the exception from finally suppresses/replaces E2!)"
    ]
  },
  "t10_57": {
    "p": "`return 2;` inside `finally` when `10 / 0` occurs in `try`: What does `run()` do?",
    "o": [
      "Throws ArithmeticException: / by zero",
      "Silently suppresses the ArithmeticException and returns 2! (Dangerous logic pitfall)",
      "Returns 1",
      "Compile-time error due to missing catch"
    ]
  },
  "t10_58": {
    "p": "Trace this nested `try-catch-finally` block with rethrowing: What string is printed?",
    "o": [
      "1234",
      "1324",
      "124",
      "134"
    ]
  },
  "t10_59": {
    "p": "Exception propagation across two methods (`m()` fails to catch `ArrayIndexOutOfBoundsException`, `main()` catches it): What is printed?",
    "o": [
      "F1EndMAF2",
      "NAF1F2",
      "F1AF2",
      "F1EndMF2"
    ]
  },
  "t10_60": {
    "p": "Returning a mutable `StringBuilder` reference in `try` while mutating it in `finally`: What does `getSb()` return?",
    "o": [
      "A",
      "B",
      "AB (return captures the Heap reference, and finally mutates that same Heap object to \"AB\"!)",
      "Compile-time error"
    ]
  },
  "t10_61": {
    "p": "Spot the COMPILE-TIME ERROR in this multi-catch block (`RuntimeException` followed by `NullPointerException`):",
    "o": [
      "Compile-time error: exception NullPointerException has already been caught (RuntimeException is its superclass)",
      "Prints Null",
      "Prints Runtime",
      "Throws uncaught ArithmeticException"
    ]
  },
  "t10_62": {
    "p": "Evaluation order (`arr[5 / 0]` when `arr` is `null`): Which `catch` block executes?",
    "o": [
      "ARITH (index expression 5 / 0 is evaluated before dereferencing arr for the array access!)",
      "NULL",
      "Prints ARITH then NULL",
      "Neither catch runs"
    ]
  },
  "t10_63": {
    "p": "Overriding `throws` rules (`Base.work() throws FileNotFoundException`): Which subclass override FAILS TO COMPILE?",
    "o": [
      "Option A: void work() {}",
      "Option C: void work() throws RuntimeException {}",
      "Option B: void work() throws java.io.IOException {} (IOException is broader / superclass of FileNotFoundException!)",
      "Option D: void work() throws java.io.FileNotFoundException, ArithmeticException {}"
    ]
  },
  "t10_64": {
    "p": "Spot the COMPILE-TIME ERROR inside this Java 7 pipe multi-catch block (`catch (NullPointerException | ArithmeticException e)`):",
    "o": [
      "No error; reassigns e normally",
      "Only fails at runtime",
      "Error because the two exceptions lack a common parent",
      "Compile-time error at Line X: in a `|` multi-catch, parameter `e` is implicitly `final` and cannot be reassigned"
    ]
  },
  "t10_65": {
    "p": "`Hashtable` value parsed and divided inside `try-catch-finally`: What is printed?",
    "o": [
      "NFE!",
      "0!",
      "AE!",
      "Throws NullPointerException"
    ]
  },
  "t10_66": {
    "p": "Follow-up: If `ht.get(\"a\")` is changed to `ht.get(\"b\")` (missing key returning `null`), what happens?",
    "o": [
      "Integer.parseInt(null) throws NumberFormatException, caught by the first catch -> prints NFE!",
      "Prints AE!",
      "Prints NFE!",
      "Prints !"
    ]
  },
  "t10_67": {
    "p": "Custom Checked Exception `class AgeException extends Exception {}` (no constructors written): What happens on `throw new AgeException(\"...\");`?",
    "o": [
      "Java generates both a no-arg constructor and AgeException(String msg)",
      "Runs normally but drops the message",
      "Compile-time error because constructors are NOT inherited — only a no-arg constructor is generated unless you explicitly define AgeException(String msg)",
      "Error on extends Exception"
    ]
  },
  "t10_68": {
    "p": "`Base b = new Sub(); b.run();` where `Base.run() throws IOException` and `Sub.run()` throws nothing: What does `main()` require?",
    "o": [
      "Compile-time error at `b.run()` — the compiler checks against Reference Type `Base`, requiring try-catch or `throws IOException`",
      "Compiles cleanly since runtime Sub.run() throws nothing",
      "Fails only at runtime",
      "Sub.run() cannot omit throws"
    ]
  },
  "t10_69": {
    "p": "Trace this password validation method `check(String pw)` carefully across `try`, `catch`, and `finally`: What does it return?",
    "o": [
      "Wrongly returns true when pw is valid",
      "Compile-time error due to return inside both catch and finally",
      "Throws NullPointerException out of the method when pw == null",
      "No behavioral bug — returns false when pw is null or length < 6, and true when valid"
    ]
  },
  "t10_70": {
    "p": "Tracing `try-catch-finally` with `continue` inside a `for-each` loop (`{\"10\", \"abc\", \"20\"}`): What is printed?",
    "o": [
      "FEFF30 (iteration '10' prints F; 'abc' prints E in catch and even with continue still runs finally F; '20' prints F; finally prints 30!)",
      "EF30",
      "FEF30",
      "E30"
    ]
  },
  "t10_71": {
    "p": "Subtle `for-each` distinction (primitive array vs. object array): What does this code print?",
    "o": [
      "1 1",
      "1 9 (for-each iterates over copies: `n = 9` leaves `nums[0]` unchanged, whereas `c.v = 9` mutates the Heap object's field!)",
      "9 9",
      "9 1"
    ]
  },
  "t10_72": {
    "p": "Spot the LOGIC BUG when removing all even numbers from `ArrayList<Integer>` in a forward loop — what actually remains in `list`?",
    "o": [
      "[5]",
      "Throws ConcurrentModificationException",
      "[]",
      "[4, 5, 8] (index-shift logic bug: removing i=0 shifts 4 to index 0, then i++ skips 4 — and similarly skips 8!)"
    ]
  },
  "t10_73": {
    "p": "String vs. char array syntax (`String s = \"Java\";`): Which lines cause COMPILE-TIME ERRORS?",
    "o": [
      "(1) and (2) only",
      "(4) only",
      "(3) only",
      "Both (3) and (4) — String is an Object (uses charAt() and length()), NOT a raw array (s[1] and s.length are invalid)"
    ]
  },
  "t10_74": {
    "p": "String Constant Pool with `final String` compile-time constant vs. non-final variable concatenation: What is printed?",
    "o": [
      "false true (`b2` is final so `b2 + \"OOP\"` folds at compile time into the Pool; non-final `b1 + \"OOP\"` allocates on Heap at runtime!)",
      "true true",
      "false false",
      "true false"
    ]
  },
  "t10_75": {
    "p": "Spot the VARIABLE SHADOWING LOGIC BUG in class `Rectangle` (`width = width; height = height;`): What is printed?",
    "o": [
      "20x30",
      "5x10 (Missing `this.`: assigns local parameters to themselves without updating the Heap instance fields!)",
      "0x0",
      "Compile-time error due to duplicate names"
    ]
  },
  "t10_76": {
    "p": "Spot the LOGIC BUG in this Java object `swap(Node x, Node y)` method (Pass-by-Value of Reference): What is printed?",
    "o": [
      "2 1",
      "2 2",
      "1 1",
      "1 2 (`swap` only swaps local reference copies x, y on its Stack frame without changing a and b in main!)"
    ]
  },
  "t10_77": {
    "p": "Operator precedence (`&&` higher than `||`) combined with short-circuiting and `++`: What is printed?",
    "o": [
      "2 1 1 (`++x > 1` becomes 2 > 1 = true, so `||` short-circuits and skips evaluating both `++y` and `++z`!)",
      "2 2 2",
      "2 2 1",
      "1 1 1"
    ]
  },
  "t10_78": {
    "p": "`switch` expression (`k + 1`) matching the final `case 2:` placed after `default`: What is printed?",
    "o": [
      "DC",
      "BDC",
      "B",
      "DCBA"
    ]
  },
  "t10_79": {
    "p": "Spot the LOGIC BUG when finding the maximum element of an all-negative `int[]` array initialized with `int max = 0;`:",
    "o": [
      "Logic bug: initializing `max = 0` causes every negative element to be < 0, wrongly outputting 0 (must initialize `max = arr[0]`)!",
      "Correctly prints -2",
      "Prints -9",
      "Compile-time error for negative literals"
    ]
  },
  "t10_80": {
    "p": "Integer Cache (-128..127) vs. 128 comparison (`==` vs. `.equals()`): What is printed?",
    "o": [
      "true true true",
      "true false false",
      "false false true",
      "true false true"
    ]
  },
  "t10_81": {
    "p": "Passing both immutable `String` and mutable `StringBuilder` into a method: What is printed?",
    "o": [
      "Hi!-Hi!",
      "Hi-Hi!",
      "Hi!-Hi",
      "Hi-Hi"
    ]
  },
  "t10_82": {
    "p": "Overload resolution priority among `Integer`, `long`, and `int...` when calling `test(10)`: Which overload is selected?",
    "o": [
      "1 (Autoboxing wins first)",
      "3 (Varargs)",
      "2 (Java priority: Exact match -> Widening (int->long) -> Autoboxing (int->Integer) -> Varargs!)",
      "Compile-time error (ambiguous)"
    ]
  },
  "t10_83": {
    "p": "Follow-up: Given ONLY `test(Long x)` and `test(int... x)`, what happens when calling `test(10)`?",
    "o": [
      "Prints L (widens int -> long then boxes to Long)",
      "Prints V (Java NEVER widens then boxes to Long for `int`, so varargs `int...` is chosen!)",
      "Compile-time error (no applicable overload)",
      "Compile-time error (ambiguous)"
    ]
  },
  "t10_84": {
    "p": "IEEE 754 floating-point `0.0 / 0.0` (`NaN`) equality trap: What does this code print?",
    "o": [
      "Throws ArithmeticException",
      "true true",
      "false true (per IEEE 754, NaN is not equal to anything including itself: `NaN == NaN` is false!)",
      "false false"
    ]
  },
  "t10_85": {
    "p": "Spot the LOGIC BUG in this `if - else if` grading ladder when `gpa = 3.8`:",
    "o": [
      "Prints Xuat sac",
      "Prints Kha Gioi Xuat sac",
      "Inverted threshold logic bug: `gpa >= 2.5` matches first for 3.8, printing \"Kha\" and skipping the stricter branches!",
      "Compile-time error due to missing else"
    ]
  },
  "t10_86": {
    "p": "Execution order of `static` field initializers and `static` initializer blocks in source order: What is printed?",
    "o": [
      "10",
      "5",
      "15 (`static int x = init()` runs first setting 10, then `static { x += 5; }` adds 5!)",
      "Compile-time error (init() used before declaration)"
    ]
  },
  "t10_87": {
    "p": "Swapping the two `static` lines (`static { x = 5; }` BEFORE `static int x = 10;`): What is printed?",
    "o": [
      "5",
      "Compile-time error: illegal forward reference",
      "15",
      "10 (forward write `x = 5` executes first, then `static int x = 10;` overwrites x to 10!)"
    ]
  },
  "t10_88": {
    "p": "Postfix `n--` LOGIC BUG in recursion (`printDown(n--)`): What happens when calling `printDown(3)`?",
    "o": [
      "Prints 321",
      "Prints 3210",
      "Prints `3` infinitely until StackOverflowError (`n--` passes the OLD value 3 into the recursive call every time!)",
      "Prints 33"
    ]
  },
  "t10_89": {
    "p": "Java Array Covariance & `ArrayStoreException` (`Object[] arr = new String[3];`): What happens at lines (1) and (2)?",
    "o": [
      "Compile-time error at `Object[] arr = new String[3]`",
      "Line (1) succeeds; line (2) compiles cleanly, then throws ArrayStoreException at runtime!",
      "Both (1) and (2) succeed",
      "Line (2) throws ClassCastException at runtime"
    ]
  },
  "t10_90": {
    "p": "Combined `char` promotion, string concatenation, and parentheses (`'A' + 'B' + \"C\" + ('A' + 1)`): What is printed?",
    "o": [
      "131C66 (`'A' + 'B'` promotes to int 65+66=131 before `\"C\"`, and `('A' + 1)` = 66!)",
      "ABC66",
      "ABC651",
      "131CB"
    ]
  },
  "t10_91": {
    "p": "Regarding the two categories of Java methods (`return` vs `void`), which statement is FALSE?",
    "o": [
      "A `void` method may contain a bare `return;` statement to exit early",
      "A non-void method must guarantee a typed `return` statement along every execution path",
      "Constructors declare no return type at all (not even `void`)",
      "A `void` method can be passed directly into `System.out.println(obj.voidMethod());`"
    ]
  },
  "t10_92": {
    "p": "In `main()`, what happens when compiling `Point3D p1; System.out.println(p1);` without assigning `p1` first?",
    "o": [
      "Prints null",
      "Throws NullPointerException at runtime",
      "Automatically allocates Point3D(0,0,0) on the Heap",
      "Compile-time error because local reference variable `p1` on the Stack is uninitialized"
    ]
  },
  "t10_93": {
    "p": "Regarding Java inheritance rules (single class inheritance vs. multiple interfaces), which class/interface declaration is VALID?",
    "o": [
      "class C extends A implements I1, I2 {}",
      "class C extends A, B {}",
      "interface I3 implements I1, I2 {}",
      "class C implements A extends I1 {}"
    ]
  },
  "t10_94": {
    "p": "In which scenario is the enhanced `for-each` loop UNSUITABLE in Java?",
    "o": [
      "Reading and summing elements of an array",
      "Printing all objects stored in a `Vector`",
      "Traversing an array in reverse order or needing the element index to modify primitive `int[]` values in place",
      "Iterating over `Map.Entry` items from `ht.entrySet()`"
    ]
  },
  "t10_95": {
    "p": "Comparing traversal APIs of `Vector` and `ArrayList`, which line produces a COMPILE-TIME ERROR?",
    "o": [
      "Line (2) only",
      "Line (3) only — `ArrayList` has NO `elements()` method (only `Vector` supports `Enumeration`!)",
      "Both (1) and (2)",
      "All 3 lines compile cleanly"
    ]
  },
  "t10_96": {
    "p": "Trace this `Hashtable` dictionary snippet with a duplicate key `\"cat\"`: What is printed?",
    "o": [
      "3-meo",
      "3-con meo",
      "2-con meo (duplicate key `'cat'` overwrites `'meo'` with `'con meo'`, keeping total size at 2!)",
      "Compile-time error for putting a duplicate key"
    ]
  },
  "t10_97": {
    "p": "What is printed when `ht.put(null, \"Java\")` executes inside this multi-catch block?",
    "o": [
      "OK",
      "IAE",
      "Compile-time error because null cannot be passed as key",
      "NPE (`Hashtable` throws `NullPointerException` for a null key or value!)"
    ]
  },
  "t10_98": {
    "p": "Class `Book implements Comparable<Book>` must sort ascending by `price`, breaking ties alphabetically by `title`. Which `compareTo` body is CORRECT?",
    "o": [
      "return this.title.compareTo(o.title);",
      "return (int)(this.price - o.price);",
      "int c = Double.compare(this.price, o.price); return (c != 0) ? c : this.title.compareTo(o.title);",
      "return Double.compare(o.price, this.price);"
    ]
  },
  "t10_99": {
    "p": "Trace this polymorphic `Shape[]` array (`Shape` is `abstract`): What does the loop print?",
    "o": [
      "Compile-time error because arrays of an abstract class type cannot be created",
      "CRC (runtime polymorphism dispatches to each element's concrete Object Type!)",
      "SSS",
      "Throws InstantiationException at runtime"
    ]
  },
  "t10_100": {
    "p": "If `Parent` declares `protected void display() {}`, which overriding declaration in `Child extends Parent` is VALID?",
    "o": [
      "public void display() {} (widening from protected to public is completely valid!)",
      "private void display() {} (narrowing to private)",
      "void display() {} (narrowing to default)",
      "Only protected is allowed; widening to public is forbidden"
    ]
  },
  "t10_101": {
    "p": "Is an `abstract class Vehicle` containing ZERO `abstract` methods legal in Java, and can it be instantiated with `new Vehicle()`?",
    "o": [
      "Compile-time error — an abstract class must have at least one abstract method",
      "Completely legal (0 abstract methods allowed), and `new Vehicle()` is STILL forbidden!",
      "Legal, and `new Vehicle()` is allowed normally",
      "Java automatically removes the abstract modifier"
    ]
  },
  "t10_102": {
    "p": "Given `interface A { void m1(); }` and `interface B extends A { void m2(); }`, what must concrete class `class Impl implements B` implement?",
    "o": [
      "Only m2()",
      "Must be written `class Impl extends B`",
      "Compile-time error because an interface cannot extend another interface",
      "BOTH `public void m1()` AND `public void m2()` (otherwise Impl must be declared abstract)"
    ]
  },
  "t10_103": {
    "p": "Spot the bug in this reverse-string loop starting at `int i = s.length();` (`String s = \"OOP\";`): What happens at runtime?",
    "o": [
      "Prints POO accurately",
      "Prints OOP",
      "Throws StringIndexOutOfBoundsException on the first iteration because `i` starts at `s.length()` (3) instead of `s.length() - 1` (2)!",
      "Compile-time error because String does not support +="
    ]
  },
  "t10_104": {
    "p": "Tracing `(Integer) obj` when `Object obj = \"123a\";` inside a multi-catch block: What is printed?",
    "o": [
      "NFE",
      "CCE (casting a String directly to Integer throws `ClassCastException`, NOT `NumberFormatException`!)",
      "EX",
      "123"
    ]
  },
  "t10_105": {
    "p": "Trace `Collections.sort(v)` on a `Vector<String>` containing `\"Banana\"`, `\"apple\"`, `\"Cherry\"`: What is printed?",
    "o": [
      "[apple, Banana, Cherry]",
      "[Cherry, Banana, apple]",
      "[Banana, Cherry, apple] (`String.compareTo` compares Unicode/ASCII codes: uppercase 'B'=66, 'C'=67 precede lowercase 'a'=97!)",
      "Compile-time error because Collections.sort does not accept Vector"
    ]
  },
  "t10_106": {
    "p": "Trace constructor chaining (`this(5)` followed by `a += 2;`): What does `new Counter().a` print?",
    "o": [
      "1",
      "10",
      "7",
      "12 (`this(5)` sets `this.a = 10`, then control returns to execute `a += 2` -> `12`!)"
    ]
  },
  "t10_107": {
    "p": "Spot the classic 10-point OOP LOGIC BUG in `public boolean equals(Point o)` when calling `list.contains(new Point(1, 2))`: What is printed?",
    "o": [
      "Prints false! (`equals(Point)` OVERLOADS rather than OVERRIDES `Object.equals(Object)`, so `contains()` falls back to reference equality!)",
      "Prints true",
      "Compile-time error",
      "Throws ClassCastException"
    ]
  },
  "t10_108": {
    "p": "When using a custom class (like `Point`) as a KEY in a `Hashtable` or `HashMap`, which pair of `Object` methods MUST be overridden for value-based lookup?",
    "o": [
      "toString() and clone()",
      "hashCode() and equals(Object)",
      "compareTo() and finalize()",
      "Only toString()"
    ]
  },
  "t10_109": {
    "p": "Trace chained `super.msg()` calls across 3 classes (`G -> P -> C`) with `G x = new C();`: What is printed?",
    "o": [
      "GPC",
      "C",
      "G",
      "CPG"
    ]
  },
  "t10_110": {
    "p": "Subtle `try-finally` return trap: `static int f()` returns `a[0]` before `finally` sets `a[0] = 99;`. What value does `f()` return?",
    "o": [
      "5 (`return a[0]` evaluates and snapshots the primitive `int` value `5` before `finally` runs!)",
      "99",
      "0",
      "Compile-time error"
    ]
  }
};
