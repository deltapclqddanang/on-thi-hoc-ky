/* ==========================================================================
   Database Systems — 70 High-Yield English MCQs (Slide Ch 4 VKU Lab + Web Traps)
   Covers: DDL/DML/DCL, Triggers, Stored Procedures, Functions, Views, Subqueries,
   Joins, COUNT/NULL traps, EERM, Relational Algebra, Normalization & ACID/Indexing
   ========================================================================== */

window.DB_Q_EXTRA = [
  {
    id: "db_ex_01", ch: 7, kind: "theory", diff: "medium", hot: true,
    prompt: "Which exact logical processing order does SQL follow when executing a SELECT statement?",
    options: [
      "SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY",
      "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY",
      "FROM → SELECT → WHERE → GROUP BY → HAVING → ORDER BY",
      "WHERE → FROM → GROUP BY → SELECT → HAVING → ORDER BY"
    ],
    answer: 1,
    explain: "SQL logically evaluates FROM first, then WHERE, GROUP BY, HAVING, SELECT, and finally ORDER BY.",
    ref: "Chapter4_session2.pdf · SQL Processing Order"
  },
  {
    id: "db_ex_02", ch: 7, kind: "theory", diff: "hard", hot: true,
    prompt: "Why can a column alias defined in the SELECT clause be used in ORDER BY, but NOT in the WHERE clause?",
    options: [
      "ORDER BY does not check column names",
      "WHERE is evaluated BEFORE SELECT, whereas ORDER BY is evaluated AFTER SELECT",
      "Aliases only work with numeric data types",
      "WHERE can only filter primary keys"
    ],
    answer: 1,
    explain: "Because logical execution runs FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY, aliases created in SELECT do not exist yet during WHERE.",
    ref: "Chapter4_session2.pdf · Execution Order Trap"
  },
  {
    id: "db_ex_03", ch: 7, kind: "theory", diff: "medium", hot: true,
    prompt: "How does COUNT(col) differ from COUNT(*) in SQL when a column contains NULL values and duplicates?",
    options: [
      "COUNT(*) ignores NULLs, while COUNT(col) includes NULLs",
      "Both COUNT(*) and COUNT(col) ignore NULL values",
      "COUNT(*) counts all rows including NULLs and duplicates; COUNT(col) counts non-NULL values including duplicates",
      "COUNT(col) automatically eliminates both NULLs and duplicates"
    ],
    answer: 2,
    explain: "COUNT(*) counts every row (including NULLs); COUNT(col) (= COUNT(ALL col)) ignores NULLs but keeps duplicates; COUNT(DISTINCT col) ignores both.",
    ref: "Chapter4_session2.pdf · Aggregate Functions"
  },
  {
    id: "db_ex_04", ch: 7, kind: "theory", diff: "medium", hot: true,
    prompt: "Which requirement must hold for an ON DELETE SET NULL referential integrity constraint to work?",
    options: [
      "The foreign key column in the child table must allow NULL values",
      "The parent table primary key must allow NULL values",
      "The child table cannot have a primary key",
      "A trigger must be defined before creating the table"
    ],
    answer: 0,
    explain: "ON DELETE SET NULL sets referencing foreign key entries to NULL when a parent row is deleted, so the FK column must be nullable.",
    ref: "Chapter4_session1.pdf · Referential Integrity"
  },
  {
    id: "db_ex_05", ch: 7, kind: "theory", diff: "medium", hot: true,
    prompt: "Which statement accurately distinguishes TRUNCATE TABLE from DELETE FROM?",
    options: [
      "TRUNCATE is DML and supports a WHERE clause",
      "DELETE is DDL and cannot be rolled back",
      "TRUNCATE is DDL, removes all rows faster without a WHERE clause, and cannot be rolled back like DML DELETE",
      "Both TRUNCATE and DROP keep the table structure intact"
    ],
    answer: 2,
    explain: "TRUNCATE is a DDL command that clears all rows without WHERE and cannot be rolled back under standard DML rules; DELETE is DML and supports WHERE + ROLLBACK.",
    ref: "Chapter4_session1.pdf & PhanSQL_VKU.pdf"
  },
  {
    id: "db_ex_06", ch: 7, kind: "theory", diff: "hard", hot: true,
    prompt: "In SQL Server, what happens if you attempt to run TRUNCATE TABLE SINHVIEN while another table has an active FOREIGN KEY referencing SINHVIEN?",
    options: [
      "SQL Server automatically cascades and truncates all child tables",
      "SQL Server rejects TRUNCATE; foreign keys referencing the table must be dropped first",
      "SQL Server converts the foreign keys to NULL automatically",
      "Only unreferenced rows are truncated"
    ],
    answer: 1,
    explain: "Per VKU SQL Lab (Content 5): TRUNCATE TABLE cannot run on a table referenced by active foreign key constraints unless those FKs are dropped first.",
    ref: "PhanSQL_VKU.pdf · Lab Content 5"
  },
  {
    id: "db_ex_07", ch: 7, kind: "theory", diff: "medium", hot: true,
    prompt: "What is the purpose of specifying WITH CHECK OPTION when creating an updatable SQL VIEW?",
    options: [
      "It prevents anyone from running SELECT on the view",
      "It rejects INSERT or UPDATE operations through the view that would cause rows to no longer satisfy the view's WHERE condition",
      "It physically copies the base table rows into a new file",
      "It automatically creates a clustered index on the view"
    ],
    answer: 1,
    explain: "WITH CHECK OPTION enforces that any INSERT or UPDATE via the view remains visible within the view's defining predicate.",
    ref: "Chapter4_session3.pdf · Views"
  },
  {
    id: "db_ex_08", ch: 7, kind: "theory", diff: "medium", hot: true,
    prompt: "What happens when a SQL Server database is created using CREATE DATABASE PracticeDB?",
    options: [
      "Only one .SQL script file is created",
      "Two physical files are generated: a primary data file (.MDF) and a transaction log file (.LDF)",
      "A .CSV file is created per table",
      "No files are stored on disk until COMMIT is executed"
    ],
    answer: 1,
    explain: "SQL Server creates an .MDF (primary data file) and an .LDF (transaction log file for recovery/rollback).",
    ref: "Chapter4_session1.pdf · CREATE DATABASE"
  },
  {
    id: "db_ex_09", ch: 7, kind: "theory", diff: "easy", hot: false,
    prompt: "What does IDENTITY(1, 1) do when specified on a column in SQL Server CREATE TABLE?",
    options: [
      "Restricts the column to values 0 or 1",
      "Automatically generates sequential integer values starting at seed 1 with increment 1",
      "Allows only one row in the table",
      "Creates a foreign key to the first column"
    ],
    answer: 1,
    explain: "IDENTITY(seed, increment) auto-increments numeric values starting from seed (1) by increment (1).",
    ref: "Chapter4_session1.pdf · DDL"
  },
  {
    id: "db_ex_10", ch: 7, kind: "theory", diff: "medium", hot: false,
    prompt: "In SQL Server, which system stored procedure displays all constraints defined on a given table?",
    options: [
      "exec sp_showkeys 'table_name'",
      "exec sp_helpconstraint 'table_name'",
      "SHOW TABLES 'table_name'",
      "SELECT CONSTRAINTS FROM 'table_name'"
    ],
    answer: 1,
    explain: "exec sp_helpconstraint 'table_name' lists PK, FK, UNIQUE, CHECK, and DEFAULT constraints in SQL Server.",
    ref: "Chapter4_session1.pdf · Constraints"
  },
  {
    id: "db_ex_11", ch: 7, kind: "theory", diff: "hard", hot: true,
    prompt: "Which statement is TRUE about a Correlated Subquery compared to a Noncorrelated (Self-contained) Subquery?",
    options: [
      "A correlated subquery executes only once before the outer query",
      "A correlated subquery depends on values from the outer query and executes once for each candidate row of the outer query",
      "A noncorrelated subquery cannot be used with IN",
      "A correlated subquery cannot be used with EXISTS"
    ],
    answer: 1,
    explain: "A noncorrelated subquery runs independently once; a correlated subquery references outer columns and re-evaluates for every outer row.",
    ref: "Chapter4_session3.pdf · Subqueries"
  },
  {
    id: "db_ex_12", ch: 7, kind: "theory", diff: "medium", hot: true,
    prompt: "What happens if a subquery used with the scalar comparison operator '=' returns more than one row?",
    options: [
      "SQL automatically uses the first row",
      "SQL automatically takes the average of the rows",
      "The DBMS raises a runtime error because '=' expects a single scalar value",
      "The query silently returns an empty table"
    ],
    answer: 2,
    explain: "Scalar operators (=, <>, >, <) require at most one value; multi-row subqueries must use IN, ANY, ALL, or EXISTS.",
    ref: "Chapter4_session3.pdf · Scalar Subquery"
  },
  {
    id: "db_ex_13", ch: 7, kind: "theory", diff: "hard", hot: true,
    prompt: "According to Chapter 4 Session 3 slides, which two clauses are generally prohibited in the SELECT clause of a standard subquery?",
    options: [
      "WHERE and GROUP BY",
      "DISTINCT and ORDER BY",
      "FROM and HAVING",
      "COUNT and MAX"
    ],
    answer: 1,
    explain: "Chapter 4 slides specifically note that standard subqueries enclose a SELECT in () and prohibit ORDER BY (and note DISTINCT restriction in slide rules).",
    ref: "Chapter4_session3.pdf · Subquery Rules"
  },
  {
    id: "db_ex_14", ch: 7, kind: "theory", diff: "medium", hot: true,
    prompt: "To avoid an unintended Cartesian product when joining n tables in SQL, what is the minimum number of join conditions required?",
    options: ["n", "n + 1", "n - 1", "2n"],
    answer: 2,
    explain: "Connecting n tables into a single join graph requires at least n - 1 join conditions.",
    ref: "Chapter4_session3.pdf · Multiple Table Joins"
  },
  {
    id: "db_ex_15", ch: 7, kind: "theory", diff: "medium", hot: true,
    prompt: "What is a Self Join (Recursive Join) in SQL?",
    options: [
      "Joining two databases on the same server",
      "Joining a table to itself using different table aliases (e.g., Employee E JOIN Employee M ON E.MgrID = M.EmpID)",
      "Joining all tables without a WHERE clause",
      "Joining a view with its primary key"
    ],
    answer: 1,
    explain: "A Self Join joins a table to itself using distinct aliases to express unary/recursive relationships like employee–manager.",
    ref: "Chapter4_session3.pdf · Self Join"
  },
  {
    id: "db_ex_16", ch: 7, kind: "code", diff: "medium", hot: true,
    prompt: "What does a LEFT OUTER JOIN between Customers (left) and Orders (right) return?",
    options: [
      "Only customers who have placed at least one order",
      "All rows from Customers plus matching rows from Orders, with NULLs in Orders columns for customers without orders",
      "All rows from Orders plus matching rows from Customers",
      "Every possible pair of Customer and Order rows"
    ],
    answer: 1,
    explain: "LEFT OUTER JOIN preserves every row from the left table and fills unmatched right-table columns with NULL.",
    ref: "Chapter4_session3.pdf & PhanSQL_VKU.pdf"
  },
  {
    id: "db_ex_17", ch: 7, kind: "theory", diff: "medium", hot: true,
    prompt: "In SQL Server DML Triggers (PhanSQL_VKU), which two special in-memory virtual tables hold the new and old row versions?",
    options: [
      "new_rows and old_rows",
      "inserted and deleted",
      "before and after",
      "source and target"
    ],
    answer: 1,
    explain: "SQL Server triggers inspect the virtual tables 'inserted' (newly inserted/updated values) and 'deleted' (deleted/pre-update values).",
    ref: "PhanSQL_VKU.pdf · Triggers"
  },
  {
    id: "db_ex_18", ch: 7, kind: "code", diff: "hard", hot: true,
    prompt: "Inside a combined SQL Server trigger for INSERT, UPDATE, and DELETE, what does the condition 'NOT EXISTS (SELECT * FROM deleted)' indicate?",
    options: [
      "A DELETE action was executed",
      "An INSERT action was executed",
      "An UPDATE action was executed",
      "A TRUNCATE action was executed"
    ],
    answer: 1,
    explain: "During an INSERT, 'inserted' has the new rows while 'deleted' is empty, so NOT EXISTS (SELECT * FROM deleted) identifies an INSERT.",
    ref: "PhanSQL_VKU.pdf · Order_Management Trigger"
  },
  {
    id: "db_ex_19", ch: 7, kind: "theory", diff: "medium", hot: true,
    prompt: "What is the key difference between a Stored Procedure and a User-Defined Function (UDF) in SQL Server?",
    options: [
      "A Stored Procedure cannot accept parameters",
      "A User-Defined Function must return a value (scalar or table) and can be used in SELECT expressions, whereas a Stored Procedure executes actions and can return values via OUTPUT parameters",
      "A User-Defined Function can execute DROP TABLE while a Stored Procedure cannot",
      "Stored Procedures cannot modify database tables"
    ],
    answer: 1,
    explain: "Functions must return a value and are callable inside queries; Stored Procedures perform general DML/business tasks and support OUTPUT parameters.",
    ref: "PhanSQL_VKU.pdf · Procedures & Functions"
  },
  {
    id: "db_ex_20", ch: 7, kind: "theory", diff: "medium", hot: false,
    prompt: "Which type of trigger prevents users from dropping or altering Views inside a database (like the 'Nomodify' trigger in VKU SQL Lab)?",
    options: [
      "DML Trigger",
      "DDL Trigger",
      "Logon Trigger",
      "Foreign Key Trigger"
    ],
    answer: 1,
    explain: "DDL Triggers respond to CREATE, ALTER, and DROP events on database objects such as Views or Tables.",
    ref: "PhanSQL_VKU.pdf · DDL Trigger"
  },
  {
    id: "db_ex_21", ch: 7, kind: "theory", diff: "medium", hot: true,
    prompt: "Which SQL transaction commands save DML changes permanently to disk or undo uncommitted DML changes?",
    options: [
      "SAVE and UNDO",
      "COMMIT and ROLLBACK",
      "GRANT and REVOKE",
      "CREATE and DROP"
    ],
    answer: 1,
    explain: "After BEGIN TRANSACTION, COMMIT persists DML modifications permanently and ROLLBACK undoes them.",
    ref: "Chapter4_session1.pdf · Transactions"
  },
  {
    id: "db_ex_22", ch: 7, kind: "code", diff: "medium", hot: true,
    prompt: "In SQL Server, which query creates a new table LOPDL01 with the exact same structure as SINHVIEN but ZERO rows?",
    options: [
      "CREATE TABLE LOPDL01 LIKE SINHVIEN;",
      "SELECT * INTO LOPDL01 FROM SINHVIEN WHERE 1 = 0;",
      "COPY STRUCTURE SINHVIEN TO LOPDL01;",
      "INSERT INTO LOPDL01 SELECT * FROM SINHVIEN;"
    ],
    answer: 1,
    explain: "SELECT * INTO new_table FROM old_table WHERE 1 = 0 clones the column structure with an impossible predicate so zero rows are copied.",
    ref: "PhanSQL_VKU.pdf · Lab Content 3"
  },
  {
    id: "db_ex_23", ch: 7, kind: "code", diff: "hard", hot: true,
    prompt: "Why does the query 'SELECT DeptID, AVG(Salary) FROM Employee WHERE AVG(Salary) > 5000 GROUP BY DeptID' fail?",
    options: [
      "AVG cannot be used on Salary",
      "Aggregate functions like AVG(Salary) cannot appear in the WHERE clause; they belong in HAVING",
      "DeptID must not be in GROUP BY",
      "ORDER BY is required whenever GROUP BY is used"
    ],
    answer: 1,
    explain: "WHERE filters rows before aggregation; conditions on aggregate functions must be placed in the HAVING clause.",
    ref: "Chapter4_session2.pdf · WHERE vs HAVING"
  },
  {
    id: "db_ex_24", ch: 7, kind: "code", diff: "hard", hot: true,
    prompt: "In SQL, what does the pattern LIKE '_A%' match?",
    options: [
      "Any string starting with 'A'",
      "Any string whose second character is 'A'",
      "Any string ending with 'A'",
      "Any string containing an underscore followed by 'A'"
    ],
    answer: 1,
    explain: "In SQL LIKE patterns, '_' matches exactly ONE character and '%' matches zero or more characters, so '_A%' matches strings with 'A' at position 2.",
    ref: "Chapter4_session2.pdf · LIKE Wildcards"
  },
  {
    id: "db_ex_25", ch: 7, kind: "code", diff: "hard", hot: true,
    prompt: "Which expression correctly checks whether column Phone has no value stored?",
    options: [
      "WHERE Phone = NULL",
      "WHERE Phone == NULL",
      "WHERE Phone IS NULL",
      "WHERE Phone IN (NULL)"
    ],
    answer: 2,
    explain: "Comparisons with '=' against NULL yield UNKNOWN; always use IS NULL or IS NOT NULL.",
    ref: "Chapter4_session2.pdf · NULL Handling"
  },
  {
    id: "db_ex_26", ch: 7, kind: "code", diff: "hard", hot: true,
    prompt: "What does 'Salary > ALL (SELECT Salary FROM Emp WHERE Dept = 2)' mean?",
    options: [
      "Salary is greater than at least one salary in Dept 2",
      "Salary is greater than the maximum (every) salary in Dept 2",
      "Salary equals the sum of salaries in Dept 2",
      "Salary is less than every salary in Dept 2"
    ],
    answer: 1,
    explain: "'> ALL' is true iff the value exceeds every value returned by the subquery (i.e., greater than MAX); '> ANY' means greater than at least one (MIN).",
    ref: "Chapter4_session3.pdf · ANY vs ALL"
  },
  {
    id: "db_ex_27", ch: 7, kind: "theory", diff: "medium", hot: true,
    prompt: "What is the default behavior of DROP TABLE table_name when DROP TABLE RESTRICT is enforced?",
    options: [
      "Deletes the table and all dependent views and foreign keys automatically",
      "Prevents dropping the table if any dependent views or foreign key constraints reference it",
      "Removes only the rows while keeping the table schema",
      "Renames the table to a backup table"
    ],
    answer: 1,
    explain: "RESTRICT blocks dropping a table if dependent objects exist; CASCADE drops dependent objects along with the table.",
    ref: "Chapter4_session1.pdf · DROP TABLE"
  },
  {
    id: "db_ex_28", ch: 7, kind: "theory", diff: "medium", hot: false,
    prompt: "In SQL Server security administration, what is Mixed Mode authentication?",
    options: [
      "Encrypting only primary keys",
      "Allowing users to connect using either Windows Authentication or SQL Server Authentication (login + password)",
      "Requiring two-factor SMS verification for every SELECT",
      "Allowing anonymous access without a password"
    ],
    answer: 1,
    explain: "SQL Server and Windows Authentication Mode (Mixed Mode) supports both Windows accounts and SQL Server logins.",
    ref: "PhanSQL_VKU.pdf · Security"
  },
  {
    id: "db_ex_29", ch: 2, kind: "theory", diff: "hard", hot: true,
    prompt: "In an Enhanced ER (EER) diagram, a circle with 'o' over a DOUBLE line connecting supertype PERSON to subtypes STUDENT and EMPLOYEE means:",
    options: [
      "A person may belong to neither subtype, or to at most one",
      "Every person MUST be a student, an employee, or BOTH (Total + Overlapping)",
      "Every person MUST be either a student OR an employee, but not both (Total + Disjoint)",
      "A person can be both, or neither (Partial + Overlapping)"
    ],
    answer: 1,
    explain: "Double line = Total completeness (must be in >=1 subtype); 'o' = Overlapping (may belong to multiple subtypes at once).",
    ref: "Chapter2_session1.pdf · EER Constraints"
  },
  {
    id: "db_ex_30", ch: 2, kind: "theory", diff: "hard", hot: true,
    prompt: "In an EER model with the Overlapping rule ('o'), how is the Subtype Discriminator typically structured?",
    options: [
      "A single-valued integer key",
      "A composite attribute made of Boolean (true/false) components, one per subtype",
      "A foreign key referencing each subtype",
      "No discriminator is permitted with overlapping subtypes"
    ],
    answer: 1,
    explain: "Because an instance can belong to multiple subtypes simultaneously under overlap, the discriminator is a composite attribute with one Boolean flag per subtype.",
    ref: "Chapter2_session1.pdf · Subtype Discriminator"
  },
  {
    id: "db_ex_31", ch: 3, kind: "theory", diff: "hard", hot: true,
    prompt: "When mapping a binary 1:1 relationship where Entity A has MANDATORY participation and Entity B has OPTIONAL participation, where should the foreign key be placed?",
    options: [
      "Put the primary key of the optional side (B) into the mandatory side (A)",
      "Put the primary key of the mandatory side (A) into the optional side (B) to avoid NULL foreign keys",
      "Create a third associative table",
      "Merge both into a single table with no primary key"
    ],
    answer: 1,
    explain: "Placing the PK of the mandatory side (1) into the optional side (0) ensures every row on the optional side that exists has a matching parent without excessive NULLs.",
    ref: "Chapter2_session2.pdf · Step 3 Mapping"
  },
  {
    id: "db_ex_32", ch: 3, kind: "theory", diff: "hard", hot: true,
    prompt: "How is a recursive (unary) M:N relationship (such as Part contains Component Parts in a Bill of Materials) mapped to the relational model?",
    options: [
      "Add one self-referencing foreign key to the Part table",
      "Keep 1 main entity table (Part) and create 1 bridge table containing TWO role-named foreign keys both referencing Part's PK",
      "Create 3 separate tables",
      "Store component IDs in a comma-separated column"
    ],
    answer: 1,
    explain: "Recursive 1:1 and 1:N need 1 table with 1 self-FK; Recursive M:N requires 2 tables: the entity table + an associative table with two role-named FKs.",
    ref: "Chapter2_session2.pdf · Step 6 Mapping"
  },
  {
    id: "db_ex_33", ch: 3, kind: "theory", diff: "medium", hot: true,
    prompt: "An ERD contains 4 strong entities connected via one ternary (3-ary) relationship among three of them and one 1:N relationship with the fourth. How many relations are produced?",
    options: ["4", "5", "6", "7"],
    answer: 1,
    explain: "4 strong entities → 4 tables; 1 ternary relationship → +1 associative table; 1:N binary → 0 extra tables (FK added on N-side). Total = 5 tables.",
    ref: "Chapter2_session2.pdf · Step 4 & Step 8"
  },
  {
    id: "db_ex_34", ch: 3, kind: "theory", diff: "medium", hot: true,
    prompt: "In an ERD, an Employee entity has one multivalued attribute 'Languages' and one composite attribute 'FullName (First, Last)'. How many tables are created when mapping this single entity?",
    options: [
      "1 table (composite flattened, multivalued kept in one column)",
      "2 tables (Employee with First/Last columns, plus Employee_Languages table)",
      "3 tables (Employee, FullName, and Languages)",
      "4 tables"
    ],
    answer: 1,
    explain: "Composite attributes are flattened into simple columns inside Employee (0 extra tables), while each multivalued attribute spawns +1 separate table.",
    ref: "Chapter2_session2.pdf · Step 1 & Step 7"
  },
  {
    id: "db_ex_35", ch: 3, kind: "theory", diff: "medium", hot: true,
    prompt: "How is a Supertype with 3 Subtypes mapped using the standard Step 9 rule?",
    options: [
      "1 single table containing all attributes of all subtypes",
      "3 tables (one per subtype, repeating supertype attributes)",
      "4 tables: 1 Supertype table + 3 Subtype tables whose PK is also an FK referencing the Supertype PK",
      "7 tables"
    ],
    answer: 2,
    explain: "Step 9 creates 1 Supertype relation and 1 relation per Subtype (1 + 3 = 4), with the Supertype PK serving as both PK and FK in each Subtype.",
    ref: "Chapter2_session2.pdf · Step 9 Mapping"
  },
  {
    id: "db_ex_36", ch: 4, kind: "code", diff: "hard", hot: true,
    prompt: "Relation R has 5 columns and 10 rows; Relation S has 3 columns and 6 rows. How many columns and rows does the Cartesian Product (R × S) have?",
    options: [
      "15 columns and 16 rows",
      "8 columns and 60 rows",
      "8 columns and 16 rows",
      "15 columns and 60 rows"
    ],
    answer: 1,
    explain: "Cartesian product concatenates schemas (5 + 3 = 8 columns) and pairs every tuple of R with every tuple of S (10 × 6 = 60 rows).",
    ref: "Chapter2_session3.pdf · Cartesian Product"
  },
  {
    id: "db_ex_37", ch: 4, kind: "code", diff: "hard", hot: true,
    prompt: "Relation R(A, B, C, D) is divided by Relation S(C, D). What is the schema (column list) of R ÷ S?",
    options: ["(C, D)", "(A, B)", "(A, B, C, D)", "(A, C)"],
    answer: 1,
    explain: "Division R ÷ S yields columns cols(R) − cols(S) = {A, B, C, D} − {C, D} = (A, B).",
    ref: "Chapter2_session3.pdf · Division Operation"
  },
  {
    id: "db_ex_38", ch: 4, kind: "theory", diff: "medium", hot: true,
    prompt: "Which of the following sets contains ONLY fundamental (primitive) operators of Relational Algebra?",
    options: [
      "Selection (σ), Projection (π), Union (∪), Set Difference (−), Cartesian Product (×), Rename (ρ)",
      "Selection (σ), Natural Join (⋈), Division (÷), Intersection (∩)",
      "Union (∪), Intersection (∩), Left Outer Join (⟕), Projection (π)",
      "Natural Join (⋈), Equijoin, Theta Join, Semijoin"
    ],
    answer: 0,
    explain: "Intersection, Joins, and Division are derived operators expressible using the fundamental operators σ, π, ∪, −, ×, ρ.",
    ref: "Chapter2_session3.pdf & University DB Exam Bank"
  },
  {
    id: "db_ex_39", ch: 4, kind: "code", diff: "hard", hot: true,
    prompt: "How can Intersection (R ∩ S) be expressed purely in terms of Set Difference (−)?",
    options: [
      "R − S",
      "R − (R − S)",
      "(R − S) ∪ (S − R)",
      "S − R"
    ],
    answer: 1,
    explain: "Removing tuples that are only in R (R − S) from R leaves exactly the tuples present in both R and S: R ∩ S = R − (R − S).",
    ref: "Relational Algebra Equivalence"
  },
  {
    id: "db_ex_40", ch: 4, kind: "theory", diff: "medium", hot: true,
    prompt: "Which Relational Algebra operation is NOT commutative (order of operands matters)?",
    options: [
      "Union (R ∪ S)",
      "Intersection (R ∩ S)",
      "Natural Join (R ⋈ S)",
      "Set Difference (R − S)"
    ],
    answer: 3,
    explain: "In general R − S ≠ S − R (similarly Division and Left/Right Outer Join are not commutative), whereas ∪, ∩, and ⋈ are commutative.",
    ref: "Relational Algebra Properties"
  },
  {
    id: "db_ex_41", ch: 5, kind: "code", diff: "hard", hot: true,
    prompt: "Given relation R(A, B, C, D, E) and F = {A → BC, CD → E, B → D, E → A}, what are ALL the candidate keys of R?",
    options: [
      "Only {A}",
      "{A}, {E}, {BC}, {CD}",
      "{A}, {B}, {C}",
      "{AB}, {CD}, {E}"
    ],
    answer: 1,
    explain: "A⁺ = ABCDE; E⁺ = EABCD; (BC)⁺ = BCDEA; (CD)⁺ = CDEAB. Neither B⁺=BD, C⁺=C, nor D⁺=D equals R, so all 4 are minimal candidate keys.",
    ref: "Classic Silberschatz / University FD Exam"
  },
  {
    id: "db_ex_42", ch: 5, kind: "code", diff: "hard", hot: true,
    prompt: "A relation R has 6 attributes and a single candidate key consisting of 2 attributes. How many superkeys does R have?",
    options: ["4", "8", "16", "32"],
    answer: 2,
    explain: "Each of the remaining 6 − 2 = 4 non-key attributes may either be included or excluded: 2⁴ = 16 superkeys.",
    ref: "Superkey Combinatorics"
  },
  {
    id: "db_ex_43", ch: 5, kind: "theory", diff: "medium", hot: true,
    prompt: "Which Armstrong derived rule states: If X → Y and YZ → W, then XZ → W?",
    options: [
      "Union",
      "Decomposition",
      "Pseudotransitivity",
      "Augmentation"
    ],
    answer: 2,
    explain: "Pseudotransitivity: X → Y and YZ → W ⇒ XZ → W (derived by augmenting X → Y with Z to get XZ → YZ, then applying transitivity).",
    ref: "Chapter3_session1.pdf · Armstrong's Axioms"
  },
  {
    id: "db_ex_44", ch: 5, kind: "code", diff: "hard", hot: true,
    prompt: "In relation R(A, B, C, D) with F = {A → B, B → C, C → D, A → D}, which functional dependency is redundant?",
    options: ["A → B", "B → C", "C → D", "A → D"],
    answer: 3,
    explain: "Removing A → D still allows deriving A → B → C → D by transitivity, so D ∈ A⁺ under F − {A → D}.",
    ref: "Chapter3_session1.pdf · Minimal Cover"
  },
  {
    id: "db_ex_45", ch: 6, kind: "theory", diff: "hard", hot: true,
    prompt: "Under what condition are 3NF and BCNF guaranteed to be equivalent for a relation R?",
    options: [
      "Whenever R has composite keys",
      "Whenever R has only ONE candidate key",
      "Whenever R has no foreign keys",
      "Whenever R has at least 4 attributes"
    ],
    answer: 1,
    explain: "BCNF violation in a 3NF table requires a non-superkey determining a prime attribute — which can only occur when there are multiple overlapping candidate keys.",
    ref: "Chapter3_session2.pdf · 3NF vs BCNF"
  },
  {
    id: "db_ex_46", ch: 6, kind: "code", diff: "hard", hot: true,
    prompt: "Consider R(A, B, C, D) with F = {AB → CD, D → A}. The candidate keys are {AB} and {BD}. What is the highest normal form of R?",
    options: ["1NF", "2NF", "3NF (not BCNF)", "BCNF"],
    answer: 2,
    explain: "Prime attributes = {A, B, D}; non-prime = {C}. Neither A, B, nor D alone determines C (so 2NF holds). In D → A, A is prime (so 3NF holds), but D is NOT a superkey (so BCNF fails).",
    ref: "Chapter3_session2.pdf & Lecture Notes"
  },
  {
    id: "db_ex_47", ch: 6, kind: "code", diff: "hard", hot: true,
    prompt: "Consider R(A, B, C, D) decomposed into R₁(A, B) and R₂(B, C, D) with F = {A → B, B → C}. Is this decomposition lossless?",
    options: [
      "Yes, because (R₁ ∩ R₂) = B and B → C",
      "No, because B⁺ = {B, C} does NOT contain all of R₁(A, B) nor all of R₂(B, C, D) (D is missing!)",
      "Yes, because R₁ ∪ R₂ = R",
      "No, because R₁ and R₂ share attribute B"
    ],
    answer: 1,
    explain: "Binary lossless-join test requires (R₁ ∩ R₂) → R₁ OR (R₁ ∩ R₂) → R₂. Here B⁺ = {B, C}, which determines neither A nor D, so the decomposition is LOSSY!",
    ref: "Lossless-Join Decomposition Test"
  },
  {
    id: "db_ex_48", ch: 6, kind: "theory", diff: "medium", hot: true,
    prompt: "Which statement about BCNF decomposition is ALWAYS true?",
    options: [
      "Every relation has a BCNF decomposition that is BOTH lossless-join and dependency-preserving",
      "Every relation has a lossless-join BCNF decomposition, but dependency preservation is NOT always guaranteed (whereas 3NF guarantees both)",
      "BCNF does not eliminate update anomalies",
      "3NF never preserves functional dependencies"
    ],
    answer: 1,
    explain: "Classic database theorem: 3NF decomposition can ALWAYS achieve both lossless join and dependency preservation; BCNF always achieves lossless join but may lose some FDs.",
    ref: "Silberschatz / Elmasri Normalization Theorem"
  },
  {
    id: "db_ex_49", ch: 6, kind: "theory", diff: "easy", hot: false,
    prompt: "According to Chapter 3 Session 2 slides, what normal form is generally sufficient for most business database design purposes?",
    options: ["1NF", "2NF", "3NF", "5NF"],
    answer: 2,
    explain: "Slide quote: 'For most purposes in business database design, 3NF is as high as you need to go in the normalization process.'",
    ref: "Chapter3_session2.pdf · Business DB Practice"
  },
  {
    id: "db_ex_50", ch: 6, kind: "theory", diff: "medium", hot: true,
    prompt: "Deleting the only student enrolled in course 'CS101' also deletes the course's title and credit count from the database. Which anomaly is this?",
    options: [
      "Insertion anomaly",
      "Deletion anomaly",
      "Modification anomaly",
      "Concurrency anomaly"
    ],
    answer: 1,
    explain: "A Deletion anomaly occurs when deleting a row unintentionally destroys unrelated information that should be retained.",
    ref: "Chapter3_session1.pdf · Update Anomalies"
  },
  {
    id: "db_ex_51", ch: 1, kind: "theory", diff: "medium", hot: false,
    prompt: "In DBMS ACID properties for transactions, what does 'I' (Isolation) guarantee?",
    options: [
      "Committed changes survive system crashes permanently",
      "Concurrent transactions execute without interfering with each other's intermediate states",
      "All statements in a transaction succeed or all fail",
      "Every table has an identity column"
    ],
    answer: 1,
    explain: "ACID: Atomicity (all-or-nothing), Consistency (valid state to valid state), Isolation (concurrent transactions do not interfere), Durability (committed data persists).",
    ref: "University DB Exam Bank · ACID Properties"
  },
  {
    id: "db_ex_52", ch: 1, kind: "theory", diff: "medium", hot: false,
    prompt: "In DBMS ACID properties, what does 'D' (Durability) ensure?",
    options: [
      "Database hardware never fails",
      "Once a transaction commits, its changes persist permanently even after a power failure or crash",
      "Two users can edit the same row simultaneously",
      "Passwords expire every 90 days"
    ],
    answer: 1,
    explain: "Durability guarantees committed transaction effects are preserved via write-ahead logs (.LDF) across crashes.",
    ref: "University DB Exam Bank · ACID Properties"
  },
  {
    id: "db_ex_53", ch: 1, kind: "theory", diff: "easy", hot: false,
    prompt: "What is the Data Dictionary (System Catalog) in a DBMS?",
    options: [
      "A spell-checker for SQL queries",
      "A repository storing metadata — definitions of tables, columns, data types, constraints, views, and user privileges",
      "A compressed backup of user rows",
      "An external spreadsheet exported from SQL Server"
    ],
    answer: 1,
    explain: "The Data Dictionary / System Catalog stores metadata ('data about data') describing the database schema and constraints.",
    ref: "University DB Exam Bank · DBMS Architecture"
  },
  {
    id: "db_ex_54", ch: 7, kind: "theory", diff: "medium", hot: true,
    prompt: "What is the primary purpose of creating an INDEX on a database table column?",
    options: [
      "To enforce 3NF automatically",
      "To speed up data retrieval (SELECT / WHERE / JOIN) at the cost of extra storage and slightly slower INSERT/UPDATE/DELETE",
      "To reduce the number of columns in the table",
      "To encrypt sensitive text columns"
    ],
    answer: 1,
    explain: "Indexes accelerate lookups/joins dramatically, though they add storage overhead and maintenance cost during write operations.",
    ref: "University DB Exam Bank · Indexing"
  },
  {
    id: "db_ex_55", ch: 7, kind: "code", diff: "hard", hot: true,
    prompt: "What is the result of the SQL expression '10 + NULL' in standard SQL?",
    options: ["10", "0", "NULL", "Syntax error"],
    answer: 2,
    explain: "In SQL three-valued logic, arithmetic operations involving NULL propagate NULL.",
    ref: "University DB Exam Bank · SQL NULL Semantics"
  },
  {
    id: "db_ex_56", ch: 7, kind: "code", diff: "hard", hot: true,
    prompt: "What is the critical trap when using 'WHERE id NOT IN (SELECT mgr_id FROM dept)' if the subquery returns even ONE NULL value?",
    options: [
      "SQL ignores the NULL and returns all non-matching rows",
      "The entire NOT IN condition evaluates to UNKNOWN/FALSE for every row, returning ZERO rows",
      "SQL throws a syntax error",
      "NULL matches every id"
    ],
    answer: 1,
    explain: "x NOT IN (a, NULL) expands to x <> a AND x <> NULL (UNKNOWN), so NOT IN returns 0 rows whenever the subquery includes NULL. Use NOT EXISTS or filter WHERE mgr_id IS NOT NULL.",
    ref: "Classic SQL Exam Trap · NOT IN vs NOT EXISTS"
  },
  {
    id: "db_ex_57", ch: 7, kind: "code", diff: "medium", hot: true,
    prompt: "How does UNION differ from UNION ALL in SQL?",
    options: [
      "UNION removes duplicate rows from the combined result; UNION ALL retains all rows including duplicates and is faster",
      "UNION ALL removes duplicates; UNION keeps duplicates",
      "UNION works on tables with different column counts",
      "UNION sorts descending by default"
    ],
    answer: 0,
    explain: "UNION performs duplicate elimination (set union); UNION ALL keeps duplicates (bag union) without the extra sort/dedup cost.",
    ref: "University DB Exam Bank · Set Operators"
  },
  {
    id: "db_ex_58", ch: 7, kind: "code", diff: "medium", hot: true,
    prompt: "Which SQL statement adds a NOT NULL constraint or modifies the data type of an existing column in SQL Server?",
    options: [
      "MODIFY TABLE Emp COLUMN Name VARCHAR(60) NOT NULL;",
      "ALTER TABLE Emp ALTER COLUMN Name VARCHAR(60) NOT NULL;",
      "UPDATE TABLE Emp SET Name VARCHAR(60);",
      "CHANGE COLUMN Name ON Emp VARCHAR(60);"
    ],
    answer: 1,
    explain: "In SQL Server (Chapter 4 slides), column type/nullability changes use ALTER TABLE table_name ALTER COLUMN col_name datatype.",
    ref: "Chapter4_session1.pdf · ALTER TABLE"
  },
  {
    id: "db_ex_59", ch: 7, kind: "code", diff: "medium", hot: true,
    prompt: "Which constraint ensures that every value entered into column Age is at least 18?",
    options: [
      "DEFAULT (Age >= 18)",
      "UNIQUE (Age >= 18)",
      "CHECK (Age >= 18)",
      "FOREIGN KEY (Age >= 18)"
    ],
    answer: 2,
    explain: "A CHECK constraint validates a Boolean domain predicate on every inserted or updated row.",
    ref: "Chapter4_session1.pdf · CHECK Constraint"
  },
  {
    id: "db_ex_60", ch: 7, kind: "theory", diff: "medium", hot: true,
    prompt: "Which statement is TRUE about a UNIQUE constraint compared to a PRIMARY KEY constraint in SQL Server?",
    options: [
      "A table can have multiple UNIQUE constraints, whereas a table can have only ONE PRIMARY KEY",
      "A PRIMARY KEY can contain NULL, while UNIQUE cannot",
      "UNIQUE does not prevent duplicate values",
      "A table can have multiple PRIMARY KEYs"
    ],
    answer: 0,
    explain: "Each table has at most one PRIMARY KEY (no NULLs), but can have multiple UNIQUE constraints (allowing NULL in SQL).",
    ref: "Chapter4_session1.pdf · PK vs UNIQUE"
  },
  {
    id: "db_ex_61", ch: 7, kind: "code", diff: "hard", hot: true,
    prompt: "In SQL Server, what does 'SELECT TOP 1 WITH TIES StudentID, Score FROM Grades ORDER BY Score DESC' return?",
    options: [
      "Strictly one student even if two students tie for the highest score",
      "All students who share the highest score",
      "A syntax error because WITH TIES cannot be used with ORDER BY",
      "The student with the lowest score"
    ],
    answer: 1,
    explain: "TOP 1 WITH TIES includes every row whose ORDER BY value ties with the last returned row (all students tied for max score).",
    ref: "SQL Server Queries & PDF 2 Q2"
  },
  {
    id: "db_ex_62", ch: 7, kind: "code", diff: "medium", hot: true,
    prompt: "Which aggregate query counts the number of distinct departments that currently have employees in table Employee(EmpID, DeptID)?",
    options: [
      "SELECT COUNT(*) FROM Employee;",
      "SELECT COUNT(DeptID) FROM Employee;",
      "SELECT COUNT(DISTINCT DeptID) FROM Employee;",
      "SELECT SUM(DISTINCT DeptID) FROM Employee;"
    ],
    answer: 2,
    explain: "COUNT(DISTINCT DeptID) counts each unique non-NULL department ID exactly once.",
    ref: "Chapter4_session2.pdf · COUNT(DISTINCT)"
  },
  {
    id: "db_ex_63", ch: 7, kind: "code", diff: "medium", hot: true,
    prompt: "Which SQL clause is used to remove a previously created constraint named FK_Emp_Dept from table Employee?",
    options: [
      "DELETE CONSTRAINT FK_Emp_Dept FROM Employee;",
      "ALTER TABLE Employee DROP CONSTRAINT FK_Emp_Dept;",
      "DROP KEY FK_Emp_Dept ON Employee;",
      "REMOVE CONSTRAINT FK_Emp_Dept FROM Employee;"
    ],
    answer: 1,
    explain: "Constraints are removed with ALTER TABLE table_name DROP CONSTRAINT constraint_name.",
    ref: "Chapter4_session1.pdf · ALTER TABLE"
  },
  {
    id: "db_ex_64", ch: 7, kind: "code", diff: "hard", hot: true,
    prompt: "Given Orders(OrderID, CustID, Amount), which query returns customers whose total order amount exceeds 10,000?",
    options: [
      "SELECT CustID FROM Orders WHERE SUM(Amount) > 10000 GROUP BY CustID;",
      "SELECT CustID FROM Orders GROUP BY CustID HAVING SUM(Amount) > 10000;",
      "SELECT CustID FROM Orders HAVING SUM(Amount) > 10000;",
      "SELECT CustID, SUM(Amount) FROM Orders WHERE Amount > 10000;"
    ],
    answer: 1,
    explain: "Aggregate filtering per group requires GROUP BY CustID followed by HAVING SUM(Amount) > 10000.",
    ref: "Chapter4_session2.pdf · GROUP BY & HAVING"
  },
  {
    id: "db_ex_65", ch: 7, kind: "theory", diff: "medium", hot: false,
    prompt: "Which SQL command grants SELECT and INSERT privileges on table Student to user U1?",
    options: [
      "ALLOW SELECT, INSERT ON Student TO U1;",
      "GRANT SELECT, INSERT ON Student TO U1;",
      "GIVE SELECT, INSERT FROM Student TO U1;",
      "REVOKE SELECT, INSERT ON Student FROM U1;"
    ],
    answer: 1,
    explain: "DCL syntax: GRANT <privileges> ON <object> TO <user/role>; REVOKE <privileges> ON <object> FROM <user/role>.",
    ref: "Chapter4_session1.pdf · DCL"
  },
  {
    id: "db_ex_66", ch: 3, kind: "theory", diff: "medium", hot: true,
    prompt: "Which statement is TRUE about a Foreign Key in a relational database?",
    options: [
      "A foreign key must always have the exact same column name as the referenced primary key",
      "A foreign key must have a compatible domain/data type with the referenced primary key, though its name may differ",
      "A table can have at most one foreign key",
      "A foreign key can never reference the primary key of the same table"
    ],
    answer: 1,
    explain: "A foreign key can have a different role name (e.g., ManagerID referencing EmpID), can be self-referencing, and a table can have multiple FKs — only domain compatibility is required.",
    ref: "Chapter2_session2.pdf · Foreign Keys"
  },
  {
    id: "db_ex_67", ch: 5, kind: "code", diff: "hard", hot: true,
    prompt: "Given relation R(A, B, C, D) and F = {A → B, B → C, C → A}, what is the total number of candidate keys in R?",
    options: ["1", "2", "3", "4"],
    answer: 2,
    explain: "Attribute D never appears on any RHS (L = {D}), so D must be in every key. Since A, B, C form a cycle (A ↔ B ↔ C), the 3 candidate keys are {AD}, {BD}, and {CD}.",
    ref: "Candidate Key L–M–R Algorithm"
  },
  {
    id: "db_ex_68", ch: 6, kind: "code", diff: "hard", hot: true,
    prompt: "In relation R(A, B, C, D, E) with single candidate key {A, B} and F = {AB → CDE, B → D}, why does R violate 2NF?",
    options: [
      "Because B → D is a transitive dependency",
      "Because non-prime attribute D is partially dependent on B, a proper subset of candidate key {A, B}",
      "Because A is not a superkey",
      "Because R is not in 1NF"
    ],
    answer: 1,
    explain: "B is a proper subset of candidate key {A, B} and D is non-prime, making B → D a partial dependency that violates 2NF.",
    ref: "Chapter3_session2.pdf · 2NF Violation"
  },
  {
    id: "db_ex_69", ch: 4, kind: "code", diff: "hard", hot: true,
    prompt: "Suppose relation R has 5 rows and relation S has 5 rows, with 2 rows identical in both R and S. How many rows are in (R ∪ S), (R ∩ S), and (R − S) respectively?",
    options: [
      "10, 2, 3",
      "8, 2, 3",
      "8, 2, 5",
      "10, 0, 5"
    ],
    answer: 1,
    explain: "Set union removes the 2 duplicates: 5 + 5 − 2 = 8; intersection has 2; difference R − S has 5 − 2 = 3.",
    ref: "Relational Algebra Set Cardinality"
  },
  {
    id: "db_ex_70", ch: 7, kind: "theory", diff: "medium", hot: true,
    prompt: "When a SQL VIEW is queried by a user, where do the returned data come from?",
    options: [
      "From a permanently duplicated static copy stored inside the view",
      "Dynamically retrieved from the underlying base tables by executing the view's stored SELECT definition",
      "From the .LDF transaction log file",
      "From the client browser cache"
    ],
    answer: 1,
    explain: "A standard View is a virtual table that stores only its SELECT definition and dynamically queries underlying base tables.",
    ref: "Chapter4_session3.pdf · Views"
  }
];
