window.OOP_EN_1 = {
  "c1_01": {
    p: "Which component ONLY provides the runtime environment to execute Java applications (without the javac compiler)?",
    o: ["JDK", "JRE", "JVM", "Eclipse IDE"]
  },
  "c1_02": {
    p: "How does Java achieve its 'Write Once, Run Anywhere!' platform independence?",
    o: [
      "Compiling .java directly into Windows machine code",
      "Compiling .java into platform-independent bytecode (.class) executed by the JVM on each OS",
      "Running .java source code directly without compilation",
      "Running exclusively inside web browsers"
    ]
  },
  "c1_03": {
    p: "Which of the following is an INVALID Java identifier?",
    o: ["_total", "$price_2", "className", "1stValue"]
  },
  "c1_04": {
    p: "What happens when compiling the following Java declaration?",
    o: ["Prints 3.14", "Prints 3.140000", "Compile-time error (possible lossy conversion from double to float)", "Prints 3"]
  },
  "c1_05": {
    p: "What happens when compiling the following addition of two byte variables?",
    o: ["Prints 30", "Compile-time error because (a + b) is automatically promoted to int", "Prints 0", "Throws a runtime exception"]
  },
  "c1_06": {
    p: "Subtle difference between regular assignment and compound assignment (+=): What is the output?",
    o: ["Compile-time error just like b = b + 5", "Prints 15", "Prints 10", "Throws ArithmeticException"]
  },
  "c1_07": {
    p: "What is the output of the following prefix/postfix increment code?",
    o: ["6 19", "6 18", "7 19", "5 17"]
  },
  "c1_08": {
    p: "Short-circuit logical AND (&&) vs. bitwise AND (&): What is printed?",
    o: ["5 5", "6 6", "5 6", "6 5"]
  },
  "c1_09": {
    p: "Similarly for short-circuit OR (||) vs. bitwise OR (|): What is printed?",
    o: ["1 2", "2 2", "1 1", "2 1"]
  },
  "c1_10": {
    p: "Uninitialized local variable vs. instance variable: What happens when compiling and running this code?",
    o: ["Prints 0", "Compile-time error because local variable 'b' is not initialized", "Compile-time error because variable 'a' is not initialized", "Prints null"]
  },
  "c1_11": {
    p: "What is the output of the following bitwise operations?",
    o: ["1 7 6", "1 6 7", "0 7 6", "3 5 2"]
  },
  "c1_12": {
    p: "What does the bitwise complement operator (~) print for `System.out.println(~5);`?",
    o: ["-5", "-6", "5", "4"]
  },
  "c1_13": {
    p: "What is the output of the following left shift and signed right shift operations?",
    o: ["16 -4", "8 -4", "16 4", "16 -16"]
  },
  "c1_14": {
    p: "What is the difference between the right-shift operators '>>' and '>>>' in Java?",
    o: [
      "There is no difference",
      "'>>' preserves the sign bit (arithmetic shift); '>>>' always fills leftmost bits with 0 (unsigned shift)",
      "'>>>' can only be used on double values",
      "'>>' shifts left while '>>>' shifts right"
    ]
  },
  "c1_15": {
    p: "Integer division and remainder (%) with negative numbers in Java: What is printed?",
    o: ["-3 -1", "-4 1", "-3 1", "-4 -1"]
  },
  "c1_16": {
    p: "Arithmetic type promotion trap with char: What does the following code print?",
    o: ["B and B", "66 and B", "A1 and B", "Compile-time error"]
  },
  "c1_17": {
    p: "Integer overflow trap for byte (-128 to 127): What does the following code print?",
    o: ["128", "-128", "0", "Throws OverflowException"]
  },
  "c1_18": {
    p: "According to the Java operator precedence table, which operator group has HIGHER precedence?",
    o: [
      "Assignment (=) is higher than ternary (?:)",
      "Logical AND (&&) is higher than bitwise AND (&)",
      "Shift operators (<<, >>) are higher than relational operators (<, >)",
      "Addition (+) is higher than multiplication (*)"
    ]
  },
  "c1_19": {
    p: "Operator precedence trap between string concatenation (+) and ternary (?:): What is printed?",
    o: ["KQ: 1", "KQ: 2", "KQ: 3", "Compile-time error"]
  },
  "c1_20": {
    p: "To run 'javac' from any directory in Command Prompt/PowerShell, where must the PATH environment variable point?",
    o: ["jdk/lib directory", "jdk/bin directory", "Directory containing .java files", "Root of C: drive"]
  },
  "c1_21": {
    p: "What are the primary target domains of Java SE and Java EE respectively?",
    o: [
      "Java SE for standard desktop/core applications (Standard Edition); Java EE for enterprise/web applications (Enterprise Edition)",
      "Java SE for mobile phones; Java EE for embedded microcontrollers",
      "Java SE only runs bytecode; Java EE only compiles .java files",
      "They are identical editions released in different years"
    ]
  },
  "c1_22": {
    p: "What were the original names of Java created by James Gosling's Green Team in 1990?",
    o: ["C-- then Oak", "Green Talk then Oak", "Coffee then SunScript", "Pascal++ then Oak"]
  },
  "c1_23": {
    p: "What is the main drawback of Procedural Programming (Pascal, C) compared to OOP?",
    o: [
      "Cannot write large programs",
      "Harder to model real-world entities naturally and weaker data hiding/encapsulation",
      "Lacks if-else branching statements",
      "Cannot run on Windows"
    ]
  },
  "c1_24": {
    p: "Which JDK tool automatically generates HTML API documentation from source code comments?",
    o: ["javac", "javap", "javadoc", "jconsole"]
  },
  "c1_25": {
    p: "Explicit narrowing type casting trap: What value does the following code print?",
    o: ["10", "9", "9.99", "Compile-time error"]
  },
  "c1_26": {
    p: "Numeric literal trap with long: Which declaration causes a COMPILE-TIME ERROR?",
    o: ["long big = 3000000000L;", "long big = 3000000000;", "double x = 100;", "float y = 5;"]
  },
  "c1_27": {
    p: "What is the exact output of `System.out.println(\"Xin chao\\n ban\");`?",
    o: [
      "Xin chao\\n ban (on one line)",
      "Line 1: 'Xin chao', Line 2: ' ban' (with a leading space on line 2)",
      "Compile-time error due to \\n",
      "Xin chaoban"
    ]
  },
  "c1_28": {
    p: "Nested multi-line comment trap (`/* ... */`): Does the following code compile?",
    o: [
      "Compiles normally, x = 1",
      "Compile-time error because Java does NOT allow nested /* */ comments — the first */ closes the comment",
      "Only ignores the word 'Trong'",
      "Throws RuntimeException"
    ]
  },
  "c1_29": {
    p: "Operator precedence trap among `==`, `+`, and `&&`: What does the following code print?",
    o: ["true", "false", "5", "Compile-time error"]
  },
  "c1_30": {
    p: "Unsigned right shift (`>>>`) vs. signed right shift (`>>`) on a negative int: Which result is printed?",
    o: ["true and true", "true and false", "false and true", "false and false"]
  },

  "c2_01": {
    p: "Which class and method are recommended to read a password from the console without echoing characters on screen?",
    o: ["Scanner.nextPassword()", "Console.readPassword()", "System.in.readSecret()", "PrintWriter.read()"]
  },
  "c2_02": {
    p: "What is the difference between Scanner.next() and Scanner.nextLine()?",
    o: [
      "next() reads a single token (stops at whitespace); nextLine() reads the entire remainder of the line",
      "next() reads integers; nextLine() reads floating-point numbers",
      "next() reads the whole line; nextLine() reads only one character",
      "Both methods behave identically"
    ]
  },
  "c2_03": {
    p: "The user enters \"18\" then presses Enter, followed by \"Tran Triet\". What does the following code print?",
    o: ["18-Tran Triet", "18-", "18-Tran", "RuntimeException"]
  },
  "c2_04": {
    p: "The user types \"VKU Da Nang\" and presses Enter. What does the following code print?",
    o: ["[VKU][Da Nang]", "[VKU][ Da Nang]", "[VKU Da Nang][]", "[VKU][Da]"]
  },
  "c2_05": {
    p: "When opening a file with `new Scanner(Paths.get(\"myfile.txt\"), \"UTF-8\")` or `new PrintWriter(\"myfile.txt\", \"UTF-8\")`, what does the compiler require?",
    o: [
      "No extra handling required",
      "Mandatory checked-exception handling (try-catch or throws IOException/FileNotFoundException)",
      "Must be placed inside a while loop",
      "Only works on Linux"
    ]
  },
  "c2_06": {
    p: "What string does `System.out.printf(\"%05d\", 42);` print?",
    o: ["42000", "00042", "   42", "42.000"]
  },
  "c2_07": {
    p: "What does `System.out.printf(\"%,.2f\", 12345.678);` print (US Locale)?",
    o: ["12345.67", "12,345.68", "12,345.67", "12345.68"]
  },
  "c2_08": {
    p: "Assignment inside an if condition trap: Which snippet(s) COMPILE SUCCESSFULLY in Java?",
    o: ["Only (1)", "Only (2)", "Both (1) and (2)", "Both (2) and (3)"]
  },
  "c2_09": {
    p: "Dangling else trap (missing curly braces {}): What does the following code print?",
    o: ["B", "A", "Nothing is printed", "Compile-time error"]
  },
  "c2_10": {
    p: "Stray semicolon ';' immediately after an if statement: What does this code print?",
    o: ["Nothing is printed", "Hello", "Compile-time error", "Prints 3"]
  },
  "c2_11": {
    p: "Which set of data types are ALL valid for a Java switch expression?",
    o: ["int, char, String, enum", "int, long, float, double", "boolean, byte, short, char", "double, String, boolean, int"]
  },
  "c2_12": {
    p: "Switch fall-through trap when `default` is placed in the MIDDLE: What is printed?",
    o: ["D", "D23", "Compile-time error because default must be last", "Nothing is printed"]
  },
  "c2_13": {
    p: "Does the following switch-case snippet compile?",
    o: [
      "Compiles and prints Two",
      "Compile-time error because 'case y' is not a compile-time constant expression (final constant)",
      "Prints nothing",
      "Throws RuntimeException"
    ]
  },
  "c2_14": {
    p: "What happens at runtime if the String expression passed to a switch statement is `null`?",
    o: ["Prints Default", "Compile-time error", "Throws NullPointerException at runtime", "Prints nothing"]
  },
  "c2_15": {
    p: "What does the following else-if ladder print when score = 8.5?",
    o: ["Gioi", "TBKhaGioi", "TB", "Kha"]
  },
  "c2_16": {
    p: "Which Scanner method checks whether the next input token is a valid integer before reading it?",
    o: ["isInt()", "checkInt()", "hasNextInt()", "nextIntValid()"]
  },
  "c2_17": {
    p: "Where is the error in the following switch statement using a `byte` variable?",
    o: [
      "No error, prints Ten",
      "Compile-time error at 'case 130' because 130 is out of byte range (-128..127)",
      "Compile-time error because switch does not support byte",
      "Throws ArithmeticException"
    ]
  },
  "c2_18": {
    p: "With x = 2, what does the following switch snippet print?",
    o: ["Low", "High", "Compile-time error because case 1 and case 2 are empty", "Nothing is printed"]
  },
  "c2_19": {
    p: "Which boolean expression validates that three sides a, b, c form a valid triangle?",
    o: [
      "(a > 0) || (b > 0) || (c > 0)",
      "(a > 0) && (b > 0) && (c > 0) && (a < b + c) && (b < a + c) && (c < a + b)",
      "(a + b > c) || (a + c > b)",
      "(a == b) && (b == c)"
    ]
  },
  "c2_20": {
    p: "What happens when compiling and running the following switch statement?",
    o: ["Prints A", "Prints B", "Prints AB", "Compile-time error due to duplicate case label (3)"]
  },
  "c2_21": {
    p: "Since which Java version has formatted output `System.out.printf()` been officially supported?",
    o: ["JDK 1.0", "Java SE 5", "Java SE 8", "Java SE 17"]
  },
  "c2_22": {
    p: "What is the exact output of the two printf statements (`%8.2f` for 10000.0/3.0)?",
    o: ["3333.33 (with 1 leading space to reach 8 characters)", "3333.33333333", "03333.33", "3,333.33"]
  },
  "c2_23": {
    p: "What does the `(` flag in `System.out.printf(\"%(d\", -250);` do?",
    o: ["Causes a syntax error", "Encloses negative numbers in parentheses: (250)", "Converts the negative number to +250", "Prints +250"]
  },
  "c2_24": {
    p: "When reading an integer via `sc.nextInt()`, which exception is thrown if the user types \"abc\"?",
    o: ["NumberFormatException", "InputMismatchException", "IOException", "NullPointerException"]
  },
  "c2_25": {
    p: "Which class instantiation writes UTF-8 text to `myfile.txt` as shown in the lecture?",
    o: ["new PrintWriter(\"myfile.txt\", \"UTF-8\")", "new Scanner(\"myfile.txt\", \"UTF-8\")", "new Console(\"myfile.txt\")", "System.out.writeFile(\"myfile.txt\")"]
  },
  "c2_26": {
    p: "When solving the linear equation `ax + b = 0`, what is the correct conclusion if `a == 0` and `b == 0`?",
    o: ["No solution", "Unique solution x = 0", "Infinitely many solutions", "Division by zero error"]
  },
  "c2_27": {
    p: "Final variable trap in switch case labels: Does the following code compile and run?",
    o: [
      "Runs normally and prints OK",
      "Compile-time error at 'case B' because B is a blank final (not initialized at declaration), so it is NOT a compile-time constant",
      "Compile-time error at both case A and case B",
      "Prints OKNO"
    ]
  },
  "c2_28": {
    p: "Switch statement with `char` and ASCII integer code: What is printed?",
    o: ["Match!", "Miss", "Compile-time error due to char vs int mismatch", "Throws ClassCastException"]
  },
  "c2_29": {
    p: "In `if (cond) a = 1; b = 2;` (WITHOUT braces `{}`), what happens when `cond` is `false`?",
    o: [
      "Both a = 1 and b = 2 are skipped",
      "Only a = 1 is skipped; b = 2 STILL EXECUTES",
      "Compile-time error due to missing braces",
      "Only a = 1 executes"
    ]
  },
  "c2_30": {
    p: "Format specifier mismatch in `printf`: What happens when running `System.out.printf(\"%d\", 3.14);`?",
    o: [
      "Prints 3 (truncates decimals)",
      "Prints 3.14",
      "Compile-time error",
      "Compiles, then throws IllegalFormatConversionException at runtime"
    ]
  },

  "c3_01": {
    p: "Which Java loop guarantees that its body executes AT LEAST ONCE?",
    o: ["for", "while", "do-while", "for-each"]
  },
  "c3_02": {
    p: "What is the final value of `sum` after summing all odd integers from 1 to 99?",
    o: ["2450", "2500", "2550", "5050"]
  },
  "c3_03": {
    p: "Semicolon ';' after `for` & variable scope trap: What happens with the following code?",
    o: ["Prints 5", "Prints 4", "Compile-time error because variable i is out of scope outside the for loop", "Prints 0 1 2 3 4"]
  },
  "c3_04": {
    p: "Same trap, but with `i` declared OUTSIDE the `for` loop: What is printed?",
    o: ["4", "5", "0", "Compile-time error"]
  },
  "c3_05": {
    p: "Attempting to modify primitive array elements inside a `for-each` loop: What is printed?",
    o: ["10 30", "1 3", "10 3", "Compile-time error"]
  },
  "c3_06": {
    p: "`continue` inside a `while` loop trap: What is the behavior of the following code?",
    o: ["Prints 0124", "Prints 01234", "Prints 012 then enters an infinite loop", "Compile-time error"]
  },
  "c3_07": {
    p: "If the exact same logic is rewritten using a `for` loop, what is printed?",
    o: ["0124", "012 then infinite loop", "012", "01234"]
  },
  "c3_08": {
    p: "Tracing labeled `break label1`: How many lines containing '-->' are printed?",
    o: ["1 line (--> 0)", "2 lines (--> 0 and --> 1)", "3 lines", "10 lines"]
  },
  "c3_09": {
    p: "Tracing labeled `continue label`: How many times is 'inner ...' printed?",
    o: ["0 times", "1 time (only when i=1, j=0)", "3 times", "5 times"]
  },
  "c3_10": {
    p: "What happens when compiling the following `do-while` loop?",
    o: [
      "Runs 4 times",
      "Runs 1 time",
      "Compile-time error because variable x declared inside the do block is not in scope in the while condition",
      "Infinite loop"
    ]
  },
  "c3_11": {
    p: "Which of the following is a VALID infinite `for` loop header in Java?",
    o: ["for (;;)", "for (true)", "for (int i = 0; ; ) { break; }", "while ()"]
  },
  "c3_12": {
    p: "What is the output of the following `for` loop with two loop variables?",
    o: ["6", "12", "18", "Compile-time error"]
  },
  "c3_13": {
    p: "Unreachable statement trap: Which code snippet causes a COMPILE-TIME ERROR?",
    o: ["Both (1) and (2) fail to compile", "Only (1) fails to compile; (2) is valid and prints B", "Only (2) fails to compile", "Both are valid"]
  },
  "c3_14": {
    p: "In prime-number checking, why is it sufficient to test divisors `j` only up to `Math.sqrt(number)`?",
    o: [
      "To ensure the loop runs at least once",
      "Because if `number` has a divisor greater than √number, it must already have a corresponding divisor ≤ √number",
      "Because Math.sqrt returns a boolean",
      "To avoid division by zero"
    ]
  },
  "c3_15": {
    p: "How many '*' characters are printed in total by the following nested loop?",
    o: ["4", "8", "10", "16"]
  },
  "c3_16": {
    p: "What is the final value of `sum` after running this loop containing both `break` and `continue`?",
    o: ["4", "9", "1", "15"]
  },
  "c3_17": {
    p: "Byte loop counter overflow trap in `while`: How many iterations does this loop execute?",
    o: ["Infinite loop", "Runs 127 times then prints -128", "Runs 128 times then prints 0", "Compile-time error"]
  },
  "c3_18": {
    p: "What does the following loop snippet print?",
    o: ["1 2 3 ", "2 3 4 ", "1 2 3 4 ", "2 3 4 5 "]
  },
  "c3_19": {
    p: "When validating user password input (so a correct first entry requires zero retries), which loop is preferred?",
    o: ["do-while", "while", "for-each", "switch"]
  },
  "c3_20": {
    p: "What does the following nested loop with an UNLABELED `break` print?",
    o: ["1", "3", "6", "9"]
  },
  "c3_21": {
    p: "How many lines in total are printed by this nested loop example?",
    o: ["5 lines", "6 lines", "3 lines", "9 lines"]
  },
  "c3_22": {
    p: "In printing NON-prime numbers from 1 to 100, why must `if (number == 1) { println(1); continue; }` be handled explicitly?",
    o: [
      "Because 1 is a special prime number",
      "Because for number = 1, the inner loop (j = 2; j <= sqrt(1)) never runs, leaving isPrime = true so 1 would be wrongly skipped",
      "Because Math.sqrt(1) throws an exception",
      "To stop the loop at 1"
    ]
  },
  "c3_23": {
    p: "Loop counter modified inside the `for` body: How many numbers are printed?",
    o: ["10 numbers", "4 numbers (0 3 6 9)", "3 numbers (0 3 6)", "5 numbers (0 2 4 6 8)"]
  },
  "c3_24": {
    p: "Multiple declarations in `for` initialization: Which loop causes a COMPILE-TIME ERROR?",
    o: [
      "for (int i = 0, j = 10; i < j; i++, j--) {}",
      "for (int i = 0, long j = 10; i < j; i++) {}",
      "for (int i = 0; i < 5; System.out.print(i++)) {}",
      "for (; ; ) { break; }"
    ]
  },
  "c3_25": {
    p: "`break` inside a `switch` nested within a `for` loop: What is printed?",
    o: ["1X", "1X3", "123", "1X23"]
  },
  "c3_26": {
    p: "What happens if `break loop;` is placed inside a `switch` nested within `loop: for (...)`?",
    o: ["Prints 1X3", "Prints 1X (exits the labeled enclosing for loop immediately)", "Compile-time error", "Prints 1"]
  },
  "c3_27": {
    p: "When should you AVOID using the enhanced `for-each` loop?",
    o: [
      "When simply reading and printing elements sequentially",
      "When you need the current index, reverse traversal, or direct modification/removal of primitive array elements",
      "When iterating over an ArrayList",
      "When iterating over a String array"
    ]
  },
  "c3_28": {
    p: "Tracing a decrementing `do-while` loop: What is the output?",
    o: ["5 3 1 ", "3 1 -1 ", "3 1 ", "5 3 1 -1 "]
  },
  "c3_29": {
    p: "Statement immediately after `break;` in the same block: What happens at compile time?",
    o: ["Prints nothing, compiles cleanly", "Compile-time error: unreachable statement at println", "Prints 0", "Throws RuntimeException"]
  },
  "c3_30": {
    p: "What is the final value printed by this `while` loop with prefix increment?",
    o: ["6", "10", "15", "4"]
  }
};
