/* ==========================================================================
   Section 2 (PDF 2 — 250-Question Database Bank) — Part 1: Q1 to Q125 (English)
   Tuple schema: [num, topic, prompt, [A, B, C, D], answerIndex, explain]
   ========================================================================== */

window.DB_PDF2_PART1 = [
  [1, "SQL Queries", "Given Product(ProdID, Desc, Category, Warehouse, UnitCost), which SQL query lists all products with UnitCost from 50,000 to 100,000 (inclusive)?", [
    "SELECT * FROM Product WHERE UnitCost >= 50000",
    "SELECT * FROM Product WHERE UnitCost <= 100000",
    "SELECT * FROM Product WHERE UnitCost BETWEEN 50000 AND 100000",
    "SELECT * FROM Product WHERE UnitCost IN (50000, 100000)"
  ], 2, "BETWEEN a AND b checks an inclusive range [a, b], whereas IN (50000, 100000) matches only those two exact numbers."],
  [2, "SQL Queries", "Given Student(StuID, LastName, FirstName, ClassID) and Result(StuID, CourseID, Attempt, Score), which SQL query lists students (StuID, LastName, FirstName) achieving the highest score in course 'CSDL'?", [
    "SELECT K.StuID, LastName, FirstName FROM Student S, Result K WHERE S.StuID=K.StuID AND CourseID='CSDL' AND Score >= ALL (SELECT Score FROM Result WHERE CourseID='CSDL')",
    "SELECT K.StuID, LastName, FirstName FROM Student S, Result K WHERE S.StuID=K.StuID AND CourseID='CSDL' AND Score = (SELECT MAX(Score) FROM Result WHERE CourseID='CSDL')",
    "SELECT TOP 1 WITH TIES K.StuID, LastName, FirstName FROM Student S, Result K WHERE S.StuID=K.StuID AND CourseID='CSDL' ORDER BY Score DESC",
    "All of the above queries are valid ways to find all students tied for the maximum score."
  ], 3, ">= ALL, = (SELECT MAX(...)), and SQL Server's TOP 1 WITH TIES ... ORDER BY Score DESC all return every top-scoring student."],
  [3, "SQL Queries", "Given Product(ProdID, Desc, Category, Warehouse, UnitCost), which SQL query lists products priced strictly above the average price of all products?", [
    "SELECT * FROM Product WHERE UnitCost > (SELECT AVG(UnitCost) FROM Product)",
    "SELECT * FROM Product WHERE UnitCost > (SELECT AVG(UnitCost) FROM Product GROUP BY ProdID)",
    "SELECT * FROM Product WHERE UnitCost > AVG(UnitCost)",
    "SELECT * FROM Product GROUP BY ProdID HAVING UnitCost > AVG(UnitCost)"
  ], 0, "A scalar subquery computes the overall AVG(UnitCost); aggregate functions cannot appear directly in WHERE."],
  [4, "ER & Mapping", "An ER diagram shows an M:N relationship between Student(StudentID, Name, Address, DOB, Phone) and Course(CourseID, CourseName, Duration). How does it map to the relational schema?", [
    "Student(..., CourseID) and Course(CourseID, CourseName, Duration)",
    "Student(..., CourseID) with PK (StudentID, CourseID) and Course(..., StudentID) with PK (CourseID, StudentID)",
    "Student(StudentID, Name, Address, DOB, Phone) PK=StudentID; Course(CourseID, CourseName, Duration) PK=CourseID; Student_Course(StudentID, CourseID) PK=(StudentID, CourseID)",
    "Student(StudentID, ...) and Course(CourseID, ..., StudentID) PK=CourseID"
  ], 2, "Every M:N binary relationship maps to 3 relations: both entity tables plus a bridge table whose composite PK is (StudentID, CourseID)."],
  [5, "ER & Mapping", "______ of an entity become the columns of a relational database table.", [
    "Attributes",
    "Tuples",
    "Data files",
    "ER diagrams"
  ], 0, "Each attribute of an entity maps to a column (field) in the resulting table."],
  [6, "Intro & Security", "______ is the prevention of unauthorized users from accessing the database.", [
    "Data independence",
    "Integrity constraints",
    "Data redundancy",
    "Security"
  ], 3, "Database security prevents unauthorized access, reading, or modification."],
  [7, "Intro & Security", "Popular ______ include Microsoft Access, Oracle, IBM DB2, and SQL Server.", [
    "ER diagrams",
    "DBAs",
    "Data files",
    "DBMSs (Database Management Systems)"
  ], 3, "Access, Oracle, DB2, and SQL Server are all Relational DBMS products."],
  [8, "ER & Mapping", "The three cardinality types of binary relationships are:", [
    "1:1, 1:N, N:M",
    "Entity, class, instance",
    "Unique, non-unique, associated",
    "None of the above"
  ], 0, "Binary relationships are classified as one-to-one (1:1), one-to-many (1:N), or many-to-many (N:M)."],
  [9, "ER & Mapping", "In a university database, each Student can take multiple Classes, each Class has many Students, and each Class is taught by 1 Teacher. What is the relationship type between Student and Class?", [
    "One-to-Many (1:N)",
    "Many-to-Many (M:N)",
    "One-to-One (1:1)",
    "Zero-to-Many (0:N)"
  ], 1, "Many students per class and many classes per student ⇒ Many-to-Many (M:N)."],
  [10, "Intro & Security", "Spreadsheets, word documents, and static web pages are typically stored in ______.", [
    "A relational database",
    "Files",
    "Entities",
    "Attributes"
  ], 1, "Unstructured or semi-structured office documents and web pages are stored as files in a file system."],
  [11, "Relational Model", "Which property must hold for tuples in a relation?", [
    "All tuples in a relation must be distinct.",
    "Any two distinct tuples must differ in at least one attribute value.",
    "Every relation has at least one key.",
    "All of the above."
  ], 3, "Because a relation is a mathematical set of tuples, all rows are distinct and every relation has at least one candidate key."],
  [12, "ER & Mapping", "In a company ERD with entities EMPLOYEE, PROJECT, DEPARTMENT, FIELD and verbs MANAGES, DIRECTLY_MANAGES, PARTICIPATES_IN, BELONGS_TO, which list contains ONLY the relationships (not entities)?", [
    "EMPLOYEE, DIRECTLY_MANAGES, MANAGES, PARTICIPATES_IN, BELONGS_TO",
    "EMPLOYEE, FIELD, MANAGES, PARTICIPATES_IN, BELONGS_TO",
    "MANAGES, DIRECTLY_MANAGES, PARTICIPATES_IN, BELONGS_TO",
    "None of the above"
  ], 2, "Relationships are the verb links (MANAGES, DIRECTLY_MANAGES, PARTICIPATES_IN, BELONGS_TO); EMPLOYEE and FIELD are entities."],
  [13, "ER & Mapping", "Which basic elements are used in an Entity-Relationship (ER) model?", [
    "Entities",
    "Attributes of entities",
    "Relationships among entities",
    "All of the above"
  ], 3, "Entities, Attributes, and Relationships form the 3 core components of an ER model."],
  [14, "ER & Mapping", "Which factors define an attribute of an entity?", [
    "Attribute name",
    "Value domain",
    "Data type",
    "All of the above"
  ], 3, "An attribute is characterized by its name, data type, and permissible value domain."],
  [15, "SQL Queries", "What is the standard, accurate SQL way to determine the number of rows in a table?", [
    "Write a loop printing every row manually.",
    "Look at the maximum ID value (unreliable if rows were deleted!).",
    "Use the COUNT(*) aggregate function in a SELECT query.",
    "Check a random text column."
  ], 2, "Note: SELECT COUNT(*) accurately counts all rows in a table. (The original Vietnamese PDF erroneously highlighted max ID, which fails whenever rows are deleted or IDs are non-sequential!)"],
  [16, "Intro & Security", "Which SQL command revokes privileges previously granted to a database user?", [
    "SELECT",
    "INDEX",
    "GRANT",
    "REVOKE"
  ], 3, "REVOKE removes user privileges; GRANT assigns them."],
  [17, "SQL Queries", "What does the SQL statement 'SELECT * FROM Customer WHERE Cust_Type = \"Best\"' return?", [
    "All columns from table Customer for every row where Cust_Type equals 'Best'.",
    "Only a column literally named '*' from Customer.",
    "Only columns containing an asterisk symbol.",
    "All rows where Cust_Type equals '*'."
  ], 0, "'*' selects all columns of the table filtered by the WHERE predicate."],
  [18, "SQL Queries", "Which query returns column ProductID from table order_details so that each ProductID appears only ONCE?", [
    "SELECT DISTINCT ProductID FROM order_details",
    "SELECT UNIQUE ProductID FROM order_details",
    "SELECT ProductID FROM order_details",
    "SELECT ProductID FROM order_details ONLY ONCE"
  ], 0, "DISTINCT eliminates duplicate values from SELECT results."],
  [19, "SQL Queries", "Which query finds ProductName for products whose ProductID is 10, 11, or 42?", [
    "SELECT ProductName FROM products WHERE ProductID IN (10, 11, 42)",
    "SELECT ProductName FROM products WHERE ProductID = (10, 11, 42)",
    "SELECT ProductName FROM products WHERE ProductID IS (10, 11, 42)",
    "SELECT ProductName FROM products WHERE ProductID IN 10 OR 11 OR 42"
  ], 0, "IN (val1, val2, ...) tests membership in a parenthesized list."],
  [20, "SQL Queries", "Which query determines the lowest standard_price in table product_v?", [
    "SELECT standard_price FROM MIN(product_v)",
    "SELECT standard_price FROM product_v WHERE standard_price = min",
    "SELECT MIN(standard_price) FROM product_v",
    "SELECT MIN(standard_price) FROM product_v WHERE standard_price = MIN(standard_price)"
  ], 2, "MIN(column) inside SELECT computes the minimum value directly."],
  [21, "SQL Queries", "Which of the following SQL queries has a SYNTAX ERROR?", [
    "SELECT ProductName FROM products WHERE (UnitPrice < 10), (UnitsInStock > 5)",
    "SELECT ProductName FROM products WHERE (UnitPrice < 10) OR NOT (UnitsInStock > 5)",
    "SELECT ProductName FROM products WHERE UnitPrice < 10 OR UnitsInStock > 5",
    "SELECT ProductName FROM products WHERE UnitPrice < 10 AND UnitsInStock > 5"
  ], 0, "Multiple predicates in WHERE must be joined by logical operators (AND/OR), NEVER a comma."],
  [22, "SQL Queries", "Which of the following SQL queries is INVALID?", [
    "SELECT * FROM emp WHERE empid = 493945",
    "SELECT empid FROM emp",
    "SELECT empid FROM emp WHERE empid = 493945",
    "SELECT empid WHERE empid = 56949 AND lastname = 'SMITH'"
  ], 3, "Option D is missing the mandatory FROM <table> clause."],
  [23, "Intro & Security", "Which statement is TRUE about a traditional file-oriented (non-database) environment?", [
    "Data is typically fragmented across separate isolated systems, each with its own independent set of files.",
    "User data is automatically unified and shared without redundancy.",
    "Database users should never share information.",
    "Redundancy is automatically eliminated."
  ], 0, "File-based systems isolate data per application, causing data isolation and redundancy."],
  [24, "SQL Queries", "Which SQL command removes table Customer (both structure and data) completely from a database schema?", [
    "DELETE TABLE Customer",
    "DROP TABLE Customer",
    "Both A and B",
    "REMOVE TABLE Customer"
  ], 1, "DROP TABLE deletes the table definition and all its data; DELETE removes only rows."],
  [25, "Relational Model", "The structure of a relational model can be described equivalently as:", [
    "Relation, tuple, and attribute",
    "Table, row, and column",
    "File, record, and field",
    "All of the above"
  ], 3, "Relation/Tuple/Attribute (formal), Table/Row/Column (SQL), and File/Record/Field (storage) are equivalent terms."],
  [26, "SQL Queries", "Which SQL query contains an error?", [
    "SELECT * FROM emp WHERE empid = 493945;",
    "SELECT empid FROM emp WHERE empid = 493945;",
    "SELECT empid WHERE empid = 56949 AND lastname = 'SMITH';",
    "SELECT empid FROM emp;"
  ], 2, "Option C omits the FROM clause."],
  [27, "FDs & Keys", "Given D(H, K, I, Y, Z) and F = {HK → IZ, K → Y, Y → H}, which functional dependency CANNOT be inferred from F?", [
    "HY → IZ",
    "KZ → HI",
    "HK → YH",
    "K → H"
  ], 0, "(HY)⁺ = {H, Y} (no K, so cannot derive IZ!). Meanwhile K⁺ = {K,Y,H,I,Z}, so KZ→HI, HK→YH, and K→H all hold!"],
  [28, "SQL Queries", "Given Employee(EmpID, EmpName, Salary, HireDate), which SQL Server query finds the employee with the highest salary?", [
    "SELECT * FROM Employee ORDER BY Salary DESC;",
    "SELECT TOP 1 * FROM Employee ORDER BY Salary;",
    "SELECT TOP 1 * FROM Employee ORDER BY Salary DESC;",
    "SELECT TOP 1 * FROM Employee;"
  ], 2, "ORDER BY Salary DESC puts the highest salary first, and TOP 1 returns that row."],
  [29, "SQL Queries", "Given Employee(EmpID, EmpName, Salary, HireDate), which query finds all employees hired in the year 2005?", [
    "SELECT * FROM Employee WHERE HireDate = 2005;",
    "SELECT * FROM Employee WHERE HireDate >= '01/01/2005';",
    "SELECT * FROM Employee WHERE YEAR(HireDate) = 2005;",
    "SELECT * FROM Employee WHERE HireDate < '01/01/2006';"
  ], 2, "YEAR(HireDate) = 2005 extracts the year component and matches strictly 2005."],
  [30, "SQL Queries", "Given Employee(EmpID, EmpName, Salary, HireDate), which query finds all employees whose name starts with 'S'?", [
    "SELECT * FROM Employee WHERE EmpName IN ['S'];",
    "SELECT * FROM Employee WHERE EmpName LIKE 'S%';",
    "SELECT * FROM EmpName WHERE Employee LIKE 'S*';",
    "SELECT EmpNo FROM Employee WHERE EmpName LIKE 'S';"
  ], 1, "SQL LIKE uses '%' to match any sequence of characters after 'S'."],
  [31, "SQL Queries", "Given Department(DeptID, DeptName, ManagerID) and Employee(EmpID, FullName, DeptID, Salary), which query lists each department and its manager (DeptID, EmpID, FullName)?", [
    "SELECT n.DeptID, EmpID, FullName FROM Employee n, Department p WHERE n.EmpID = p.ManagerID",
    "SELECT n.DeptID, EmpID, FullName FROM Employee n, Department p WHERE n.DeptID = p.DeptID",
    "SELECT n.DeptID, EmpID, FullName FROM Employee n, Department p WHERE n.DeptID = p.DeptID GROUP BY n.DeptID, EmpID, FullName",
    "SELECT n.DeptID, EmpID, FullName FROM Employee n, Department p WHERE n.DeptID = p.DeptID ORDER BY n.DeptID"
  ], 0, "Joining on n.EmpID = p.ManagerID matches each department with its manager (rather than all employees in the department)."],
  [32, "SQL Queries", "Given Product(ProdID, ProdName, Price) with PK [ProdID], which query returns the lowest price in Product?", [
    "SELECT Price FROM Product WHERE Price = min;",
    "SELECT MIN(Price) FROM Product;",
    "SELECT MIN(Price) FROM Product WHERE Price = MIN(Price);",
    "SELECT Price FROM Product WHERE Price = MIN(Price);"
  ], 1, "MIN(Price) in SELECT computes the minimum price directly."],
  [33, "SQL Queries", "Given OrderLine(OrderID, ProdID, Qty, Price), which SQL statement adds a composite PRIMARY KEY on (OrderID, ProdID)?", [
    "ALTER TABLE OrderLine ADD PRIMARY KEY (OrderID, ProdID)",
    "ALTER TABLE OrderLine ADD PRIMARY KEY (OrderLine, OrderID, ProdID)",
    "ALTER TABLE OrderLine ADD PRIMARY (OrderID, ProdID)",
    "ALTER TABLE OrderLine ADD KEY (OrderID, ProdID)"
  ], 0, "Standard DDL syntax: ALTER TABLE <table> ADD PRIMARY KEY (col1, col2)."],
  [34, "SQL Queries", "Given Product(ProdID, Desc, Category, Warehouse, Cost, StockQty), which query counts how many products belong to category 'HW'?", [
    "SELECT SUM(ProdID) FROM Product WHERE Category = 'HW'",
    "SELECT COUNT(*) FROM Product WHERE Category = 'HW'",
    "SELECT COUNT FROM Product WHERE Category = 'HW'",
    "SELECT COUNT * FROM Product WHERE Category = 'HW'"
  ], 1, "COUNT(*) with parentheses counts all rows matching Category = 'HW'."],
  [35, "SQL Queries", "Given Product(ProdID, Desc, Category, Warehouse, Cost, StockQty), which query lists products stored in Warehouse 3 AND having StockQty > 30?", [
    "SELECT * FROM Product",
    "SELECT * FROM Product WHERE Warehouse = 3 AND StockQty > 30",
    "SELECT * FROM Product WHERE Warehouse = 3 OR StockQty > 30",
    "SELECT SUM(ProdID) FROM Product WHERE Warehouse = 3 GROUP BY ProdID HAVING StockQty > 30"
  ], 1, "Both conditions must hold simultaneously, so combine them with AND."],
  [36, "SQL Queries", "Given Product(ProdID, ..., Warehouse, ...), which query lists products NOT stored in Warehouse 3?", [
    "SELECT * FROM Product WHERE Warehouse <> 3",
    "SELECT * FROM Product WHERE Warehouse != 3",
    "Both A and B",
    "SELECT * FROM Product WHERE Warehouse NOT IN 3"
  ], 2, "Both <> and != denote inequality in SQL Server/MySQL; NOT IN requires parentheses around (3)."],
  [37, "SQL Queries", "Given Student(StuID, CourseID, Balance), which query lists students whose Balance is >= 100,000 and <= 500,000?", [
    "SELECT * FROM Student WHERE Balance LIKE 100000 AND 500000",
    "SELECT * FROM Student WHERE Balance BETWEEN 100000 AND 500000",
    "SELECT * FROM Student WHERE Balance IN 100000 AND 500000",
    "SELECT * FROM Student WHERE Balance HAVING 100000 AND 500000"
  ], 1, "BETWEEN low AND high checks an inclusive numeric range."],
  [38, "SQL Queries", "Given Student(StuID, Name, Major) with PK [StuID, Major] (a student can have multiple majors), which query lists students who do NOT have major 'IT'?", [
    "SELECT * FROM Student HAVING Major <> 'IT'",
    "SELECT * FROM Student GROUP BY Major HAVING Major <> 'IT'",
    "SELECT * FROM Student WHERE StuID NOT IN (SELECT StuID FROM Student WHERE Major = 'IT')",
    "SELECT * FROM Student WHERE StuID NOT IN (SELECT StuID FROM Student HAVING Major = 'IT')"
  ], 2, "A student with both 'IT' and 'Math' must be excluded entirely — NOT IN (subquery of IT students) achieves this cleanly."],
  [39, "SQL Queries", "Given Student(StuID, Name, City, Major), consider:\nSELECT StuID, Major FROM Student GROUP BY StuID, Major HAVING City = 'VungTau'\nWhat happens?", [
    "The query raises an error because City is neither in GROUP BY nor inside an aggregate function.",
    "Returns StuID and Major for students in VungTau.",
    "Returns all majors per student.",
    "Returns 1 row."
  ], 0, "HAVING can only reference grouped columns or aggregate expressions; City is ungrouped, causing an error."],
  [40, "FDs & Keys", "Given T(P, O, C) with FDs P → O, P → C, and C → O (key = P), which type of functional dependency exists via P → C → O?", [
    "Transitive dependency",
    "Partial dependency",
    "Full dependency only",
    "Trivial dependency"
  ], 0, "Non-prime C determines non-prime O while key P → C, forming a transitive dependency."],
  [41, "FDs & Keys", "Given R(Q, I, C, E, B) and F = {Q → EB, E → IC, QC → I}, what is the closure {I, E, B}⁺?", [
    "{I, C, E, B}",
    "{B, E, C, Q}",
    "{Q, E, I, C}",
    "{Q, I, C, E}"
  ], 0, "Start {I, E, B} → E → IC adds C ⇒ {I, E, B, C}. Q is never derived."],
  [42, "FDs & Keys", "Given R(Q, K, J, U, H) and F = {Q → UH, U → KJ, QJ → K}, what is the closure {Q, U}⁺?", [
    "{Q, K, J, U, H}",
    "{K, J, U, H}",
    "{Q, K, U, H}",
    "{Q, K, J, U}"
  ], 0, "Start {Q, U} → Q → UH adds H; U → KJ adds K, J ⇒ {Q, K, J, U, H}."],
  [43, "FDs & Keys", "Given R(V, S, J, A, E, D, N) and F = {VS → DN, E → VSJ, JD → AN, ANJ → D, VNS → E}, what is the closure {V, S}⁺?", [
    "{V, S, J, A, N, E, D}",
    "{V, S, J, N, E, D}",
    "{V, S, J, A, N, E}",
    "{V, J, A, N, E, D}"
  ], 0, "VS → DN gives {V,S,D,N} → VNS → E gives {V,S,D,N,E} → E → VSJ gives J → JD → AN gives A ⇒ all 7 attributes."],
  [44, "FDs & Keys", "Given Z(U, B, Q, T, A) and F = {U → BQ, QT → A, UQ → A, B → T, A → UB}, what are the 4 candidate keys of Z?", [
    "U; BQ; QT; A",
    "T; QU; TU; Q",
    "Q; UB; QT; A",
    "T; BQU; QT; UA"
  ], 0, "U⁺=UBQTA; A⁺=AUBQT; (BQ)⁺=BQT→A→U (all); (QT)⁺=QTA→UB (all). None of B,Q,T alone reaches all 5."],
  [45, "SQL Queries", "Given Employee(EmpID, EmpName) with PK EmpID, when executing SELECT * FROM Employee without ORDER BY, row order in SQL Server's default clustered PK storage typically follows:", [
    "No guaranteed logical order in standard SQL (though clustered PK storage in SQL Server orders physically by PK).",
    "Primary key order (the PDF bank's intended key based on SQL Server's default clustered primary key index).",
    "EmpID then EmpName.",
    "Reverse insertion order."
  ], 1, "Note: Standard SQL does not guarantee order without ORDER BY, but SQL Server creates a clustered index on PK by default — Option B matches the bank key."],
  [46, "SQL Queries", "What does 'SELECT customer_name, telephone FROM customers WHERE city IN ('Boston', 'New York', 'Denver')' return?", [
    "customer_name and telephone of all customers.",
    "customer_name and telephone of all customers living in Boston, New York, OR Denver.",
    "Only customer_name of customers in those cities.",
    "Customers living in all three cities simultaneously."
  ], 1, "IN ('Boston','New York','Denver') matches rows whose city equals any one of the three values (logical OR)."],
  [47, "SQL Queries", "What does 'SELECT item_no, description FROM item WHERE weight > 100 AND weight < 200' return (assuming integer weights)?", [
    "item_no and description for items with weight < 100.",
    "Only item_no for items with weight from 101 to 199.",
    "All items with weight > 200.",
    "item_no and description of all items whose weight is strictly between 100 and 200 (101 to 199 for integers)."
  ], 3, "Both item_no and description are projected for rows satisfying 100 < weight < 200."],
  [48, "SQL Queries", "What does 'SELECT MIN(ProductDesc) FROM Product' return when ProductDesc is a text column?", [
    "Always a numeric value.",
    "A syntax error.",
    "No result.",
    "The alphabetically first (minimum lexicographical) ProductDesc value in table Product."
  ], 3, "MIN() works on strings using alphabetical/collation order, returning the earliest string alphabetically."],
  [49, "SQL Queries", "What does 'SELECT SUM(UnitPrice) AS TotalPrice FROM Product WHERE ProductType = 'Cotton'' return?", [
    "The total sum of UnitPrice for all products whose ProductType is 'Cotton'.",
    "The sum of UnitPrice across all products.",
    "The price of one random product.",
    "The price of the first Cotton product."
  ], 0, "WHERE filters to Cotton products first, then SUM(UnitPrice) adds their prices."],
  [50, "SQL Queries", "Given Student(StuID, Name), Result(StuID, CourseID, Score), consider:\nSELECT Name, AVG(Score) FROM Student s, Result k WHERE s.StuID = k.StuID GROUP BY Name HAVING AVG(Score) > 70\nWhat does it return?", [
    "Syntax error.",
    "Every student's name and average score.",
    "The names (and average scores) of students whose average score is greater than 70.",
    "None of the above."
  ], 2, "GROUP BY Name computes each student's AVG(Score) and HAVING filters to averages > 70."],
  [51, "SQL Queries", "Given Product(ProdID, ProdName, Qty, Price) and Order(OrderID, CustID, ProdID), which query raises Price by 10% for all products ordered by customer 'C01'?", [
    "UPDATE Product SET Price = Price * 1.1 WHERE Order.CustID = 'C01';",
    "UPDATE Product, Order SET Product.Price = Product.Price * 10% WHERE Order.CustID = 'C01';",
    "UPDATE Product SET Price = 1.1 * Price WHERE ProdID IN (SELECT ProdID FROM Order WHERE CustID = 'C01');",
    "UPDATE Product SET Price = 0.1 * Price WHERE ProdID IN (SELECT ProdID FROM Order WHERE CustID = 'C01');"
  ], 2, "Increasing by 10% multiplies Price by 1.1 (not 0.1!), using an IN subquery to identify C01's products."],
  [52, "SQL Queries", "Given Customer(CustID, CustName) and Order(OrderID, CustID, AgentID, ProdID), which query lists names of customers who ordered product 'P02' OR ordered via agent 'A04'?", [
    "SELECT CustName FROM Customer WHERE CustID IN (SELECT CustID FROM Order WHERE ProdID = 'P02' OR AgentID = 'A04')",
    "SELECT CustName FROM Customer WHERE CustID IN (SELECT o1.CustID FROM Order o1, Order o2 WHERE o1.ProdID='P02' AND o2.AgentID='A04' AND o1.ProdID=o2.ProdID);",
    "SELECT CustName FROM Customer c, Order o1, Order o2 WHERE c.CustID=o1.CustID AND c.CustID=o2.CustID AND ProdID='P02' AND AgentID='A04';",
    "SELECT CustName FROM Customer c, Order o1, Order o2 WHERE ProdID='P02' AND AgentID='A04';"
  ], 0, "The subquery collects every CustID with ProdID = 'P02' OR AgentID = 'A04'."],
  [53, "SQL Queries", "Given Supplier(SuppID, SuppName, City) and Supply(SuppID, ProdID, Qty), what does this query return?\nSELECT SuppName FROM Supplier X WHERE NOT EXISTS (SELECT * FROM Supply Y WHERE X.SuppID = Y.SuppID)", [
    "Suppliers who do not exist in the database.",
    "Names of suppliers who do NOT supply ANY product.",
    "Names of suppliers who do not supply ALL products.",
    "None of the above."
  ], 1, "NOT EXISTS with correlation X.SuppID = Y.SuppID returns suppliers with zero rows in Supply."],
  [54, "FDs & Keys", "Given N(H, I, D, P) and F = {HI → D, D → P}, which rule allows inferring H → P?", [
    "Reflexivity",
    "Augmentation",
    "Transitivity",
    "None of the above (H → P CANNOT be inferred because H⁺ = {H}!)."
  ], 3, "HI → P holds by transitivity, NOT H → P (I is needed on the LHS)."],
  [55, "FDs & Keys", "Given B(Z, Q, A, N, C) and F = {ZQ → ANC, Z → C}, what can we conclude?", [
    "Z is a key of B.",
    "None is correct.",
    "QC is a key of B.",
    "ZQ is the candidate key of B."
  ], 3, "Neither Z nor Q appears on any RHS (L = {Z,Q}), and (ZQ)⁺ = ZQANC = B ⇒ ZQ is the unique key."],
  [56, "FDs & Keys", "Given S(B, Q, L, H) and F = {BQ → L, L → H}, which rule derives B → H?", [
    "Reflexivity",
    "Augmentation",
    "Transitivity",
    "None of the above (B → H CANNOT be inferred because B⁺ = {B}!)."
  ], 3, "BQ → H holds, not B → H."],
  [57, "SQL Queries", "Given Course(CourseID, CourseName) and Result(StuID, CourseID, Score), consider:\nSELECT CourseName FROM Course s, Result k WHERE s.CourseID = k.CourseID GROUP BY CourseName HAVING Score > 70\nWhat happens?", [
    "The query fails with an error (Score is neither in GROUP BY nor aggregated in HAVING).",
    "Lists all course names.",
    "Lists courses with any score > 70.",
    "Lists courses with average score > 70."
  ], 0, "HAVING cannot reference ungrouped column Score without an aggregate function like AVG(Score) or MIN(Score)."],
  [58, "SQL Queries", "Given Customer(CustID, CustName, City) and Order(OrderID, CustID, ProdID), which query lists names of customers who bought product 'P02'?", [
    "SELECT CustName FROM Customer c, Order o WHERE o.ProdID = 'P02';",
    "SELECT CustName FROM Customer c WHERE Order.ProdID = 'P02';",
    "SELECT CustName FROM Customer c, Order o WHERE c.CustID = o.CustID AND o.ProdID = 'P02';",
    "SELECT CustName FROM Product WHERE ProdID = 'P02';"
  ], 2, "Must join Customer and Order on c.CustID = o.CustID and filter o.ProdID = 'P02'."],
  [59, "SQL Queries", "Given Student(StuID, ...) and Result(StuID, CourseID, Score) (assuming StuID is NOT NULL), compare:\nQ1: SELECT StuID FROM Student WHERE StuID NOT IN (SELECT StuID FROM Result WHERE CourseID='CSDL')\nQ2: SELECT StuID FROM Student s WHERE NOT EXISTS (SELECT StuID FROM Result d WHERE CourseID='CSDL' AND s.StuID=d.StuID)", [
    "Q1 returns more rows than Q2.",
    "Q1 returns fewer rows than Q2.",
    "Both Q1 and Q2 return the exact same result (students with no CSDL record).",
    "Q2 has a syntax error."
  ], 2, "With non-null primary keys, NOT IN and correlated NOT EXISTS return identical results."],
  [60, "SQL Queries", "What does 'SELECT Name FROM Student s, Result k WHERE s.StuID = k.StuID AND Score IS NULL' return?", [
    "Invalid SQL.",
    "Excludes students with duplicate names.",
    "Names of students who have a NULL (ungraded) score in one or more courses.",
    "Names of students who have NULL scores in ALL courses."
  ], 2, "Matching any row in Result with Score IS NULL returns students missing a score in at least one course."],
  [61, "SQL Queries", "Consider: SELECT Name, AVG(Score) FROM Student s, Result k WHERE s.StuID = k.StuID\nWhat happens?", [
    "The query fails with an error because non-aggregated column Name is missing from a GROUP BY clause.",
    "Returns each student's name and average score.",
    "Returns each course's average score.",
    "None of the above."
  ], 0, "Mixing a regular column (Name) with an aggregate function (AVG) requires GROUP BY Name."],
  [62, "SQL Queries", "Compare these two queries (assuming at least one student took 'CSDL' and some did not):\nQ1: SELECT StuID FROM Student WHERE StuID NOT IN (SELECT StuID FROM Result WHERE CourseID='CSDL')\nQ2: SELECT StuID FROM Student WHERE NOT EXISTS (SELECT StuID FROM Result WHERE CourseID='CSDL') (NOTE: NO correlation!)", [
    "Q1 returns MORE rows than Q2 (Q2 returns 0 rows because the uncorrelated subquery is non-empty!).",
    "Q1 returns fewer rows than Q2.",
    "Both return the same result.",
    "Q2 has a syntax error."
  ], 0, "Because Q2 forgot 's.StuID = d.StuID', EXISTS is TRUE for every student ⇒ NOT EXISTS is FALSE for all ⇒ Q2 returns 0 rows!"],
  [63, "SQL Queries", "What does this query return?\nSELECT CourseName, COUNT(*) FROM Course s, Result k WHERE s.CourseID=k.CourseID AND Score > 40 AND k.CourseID IN (SELECT CourseID FROM Result GROUP BY CourseID HAVING COUNT(*) > 5) GROUP BY CourseName", [
    "Only course names with > 5 students.",
    "Course names and the count of students scoring > 40, for courses that have more than 5 total enrolled students.",
    "Syntax error.",
    "Only course names without counts."
  ], 1, "The subquery filters to courses with > 5 total rows; the outer query counts rows with Score > 40 per course."],
  [64, "SQL Queries", "Given C(N, W) and A(W, D), compare:\nP: SELECT N FROM C, A WHERE C.W = A.W;\nT: SELECT N FROM C WHERE W IN (SELECT W FROM A);", [
    "P and T always return the exact same multiset of rows.",
    "P and T always return completely disjoint sets.",
    "The multiset result of P always contains the result of T (P may have duplicate rows if A has duplicate W values, whereas T outputs each matching C row once).",
    "T always contains more rows than P."
  ], 2, "If W repeats in A, join P duplicates the matching C row while IN subquery T emits it once ⇒ P ⊇ T."],
  [65, "Normalization", "Given relation B(P, Z, X, E) in BCNF with sole primary key P, which FD CANNOT hold in B?", [
    "{P} → {Z, X, E}",
    "{Z} → {Z}",
    "{E} → {Z}",
    "{P} → {P}"
  ], 2, "In BCNF, every non-trivial FD must have a superkey on the LHS. E is not a superkey, so E → Z violates BCNF."],
  [66, "SQL Queries", "Given Customer(CustID, CustName, Address, City, Balance, CreditLimit), which query lists all details of customers with CreditLimit = 7500?", [
    "SELECT EmpID WHERE CreditLimit = 7500",
    "SELECT Customer WHERE CreditLimit = '7500'",
    "SELECT * FROM Customer WHERE CreditLimit = 7500",
    "SELECT CustID WHERE CreditLimit = 7500"
  ], 2, "Requires SELECT *, FROM Customer, and numeric equality WHERE CreditLimit = 7500."],
  [67, "SQL Queries", "Given Student(StuID, LastName, FirstName) and Result(StuID, CourseID, Score), which query lists students with the HIGHEST average score?", [
    "SELECT TOP 1 K.StuID, LastName, FirstName, AvgScore=AVG(Score) FROM Student S, Result K WHERE S.StuID=K.StuID GROUP BY K.StuID, LastName, FirstName (missing ORDER BY)",
    "Using WHERE AvgScore >= ALL (...) (invalid alias/aggregate in WHERE)",
    "Using WHERE before GROUP BY with AvgScore (invalid)",
    "SELECT K.StuID, LastName, FirstName, AvgScore=AVG(Score) FROM Student S, Result K WHERE S.StuID=K.StuID GROUP BY K.StuID, LastName, FirstName HAVING AVG(Score) >= ALL (SELECT AVG(Score) FROM Result GROUP BY StuID)"
  ], 3, "Must GROUP BY student first, then compare HAVING AVG(Score) >= ALL (subquery of per-student averages)."],
  [68, "SQL Queries", "Given Class(ClassID, ClassName) and Student(StuID, ClassID), which query counts actual student enrollment per class?", [
    "SELECT S.ClassID, ClassName, Size=SUM(StuID) FROM Class L, Student S GROUP BY S.ClassID, ClassName",
    "SELECT S.ClassID, ClassName, Size=SUM(StuID) FROM Class L, Student S WHERE L.ClassID=S.ClassID GROUP BY S.ClassID, ClassName",
    "SELECT S.ClassID, ClassName, Size=COUNT(StuID) FROM Class L, Student S WHERE L.ClassID=S.ClassID GROUP BY S.ClassID, ClassName",
    "SELECT S.ClassID, ClassName, Size=COUNT(Student) FROM Class L, Student S WHERE L.ClassID=S.ClassID GROUP BY S.ClassID, ClassName"
  ], 2, "Use COUNT(StuID) (not SUM or COUNT(table)) with join condition L.ClassID = S.ClassID and GROUP BY."],
  [69, "SQL Queries", "Given Student(StuID, LastName, FirstName) and Result(StuID, CourseID, Score), which query lists students registered in at least 3 courses?", [
    "SELECT K.StuID, LastName, FirstName FROM Student S, Result K WHERE S.StuID=K.StuID AND COUNT(CourseID)>=3",
    "SELECT K.StuID, LastName, FirstName FROM Student S, Result K WHERE S.StuID=K.StuID HAVING COUNT(CourseID)>=3",
    "SELECT K.StuID, LastName, FirstName FROM Student S, Result K WHERE S.StuID=K.StuID GROUP BY K.StuID, LastName, FirstName HAVING COUNT(CourseID)>=3",
    "SELECT K.StuID, LastName, FirstName FROM Student S, Result K WHERE S.StuID=K.StuID AND COUNT(CourseID)>=3 GROUP BY K.StuID, LastName, FirstName"
  ], 2, "Requires GROUP BY K.StuID, LastName, FirstName followed by HAVING COUNT(CourseID) >= 3."],
  [70, "SQL Queries", "Given Product(ProdID, ProdName) and Order(OrderID, CustID, ProdID), which query lists names of products ordered by AT LEAST TWO different customers?", [
    "SELECT ProdName FROM Product WHERE ProdID IN (SELECT ProdID FROM Order WHERE CustID='c01' AND CustID='c02');",
    "SELECT ProdName FROM Product WHERE ProdID IN (SELECT o1.ProdID FROM Order o1, Order o2 WHERE o1.CustID='c01' AND o2.CustID='c02' AND o1.ProdID=o2.ProdID);",
    "SELECT ProdName FROM Product p, Order o1, Order o2 WHERE p.ProdID=o1.ProdID AND p.ProdID=o2.ProdID;",
    "SELECT DISTINCT ProdName FROM Product p, Order o1, Order o2 WHERE p.ProdID=o1.ProdID AND p.ProdID=o2.ProdID AND o1.CustID <> o2.CustID;"
  ], 3, "Self-joining Order o1, o2 on the same ProdID with o1.CustID <> o2.CustID guarantees at least two distinct customers."],
  [71, "SQL Queries", "Given Product(ProdID, Desc, UnitCost), which query lists the product(s) with the highest UnitCost?", [
    "SELECT * FROM Product WHERE UnitCost = MAX(UnitCost)",
    "SELECT * FROM Product WHERE UnitCost = (SELECT MAX(UnitCost) FROM Product)",
    "SELECT TOP 1 * FROM Product ORDER BY UnitCost",
    "All of the above"
  ], 1, "Use a scalar subquery = (SELECT MAX(UnitCost) FROM Product); Option C sorts ascending (lowest price)."],
  [72, "Normalization", "Given R(patient, consultant, hospital, address, date, time) with PK (patient, consultant) and transitive hospital → address (assuming hospital depends on full key), what is the highest normal form of R?", [
    "3NF",
    "2NF",
    "1NF",
    "BCNF"
  ], 1, "All non-prime attributes depend on the key, but hospital → address is a transitive dependency ⇒ 2NF (not 3NF)."],
  [73, "SQL Queries", "Given Supplier(SuppID, City), Product(ProdID, ProdName), Supply(SuppID, ProdID, Qty), which query lists ProdID, ProdName, and the count of suppliers from 'Atlanta' supplying Qty > 100?", [
    "SELECT Y.ProdID, Y.ProdName, COUNT(*) FROM Supplier X, Product Y, Supply Z WHERE X.SuppID=Z.SuppID AND Z.ProdID=Y.ProdID AND X.City='Atlanta' AND Z.Qty>100; (missing GROUP BY)",
    "Using HAVING COUNT(*) > 100 instead of WHERE Z.Qty > 100",
    "SELECT Y.ProdID, Y.ProdName, COUNT(*) FROM Supplier X, Product Y, Supply Z WHERE X.SuppID=Z.SuppID AND Z.ProdID=Y.ProdID AND X.City='Atlanta' AND Z.Qty>100 GROUP BY Y.ProdID, Y.ProdName ORDER BY Y.ProdID;",
    "Missing GROUP BY with ORDER BY"
  ], 2, "Must filter X.City='Atlanta' AND Z.Qty>100 in WHERE, then GROUP BY Y.ProdID, Y.ProdName."],
  [74, "SQL Queries", "Given Supplier(SuppID, SuppName) and Supply(SuppID, ProdID, Qty) (with PK (SuppID, ProdID)), which query finds products supplied by ALL suppliers (Relational Division in SQL)?", [
    "SELECT ProdID FROM Supply GROUP BY ProdID HAVING COUNT(*) = (SELECT MAX(COUNT(*)) FROM Supply GROUP BY ProdID)",
    "SELECT MAX(X.ProdID) FROM Supply X, Supplier Y WHERE X.SuppID = Y.SuppID",
    "SELECT P.ProdID FROM Product P, Supply S WHERE P.ProdID = S.ProdID",
    "SELECT ProdID FROM Supply GROUP BY ProdID HAVING COUNT(*) = (SELECT COUNT(*) FROM Supplier)"
  ], 3, "Counting distinct suppliers per product and matching against total COUNT(*) FROM Supplier implements relational division."],
  [75, "SQL Queries", "Given Supply(SuppID, ProdID, Qty), which SQL query calculates the total quantity supplied for each product?", [
    "SELECT ProdID, SUM(Qty) FROM Supply GROUP BY ProdID;",
    "SELECT SuppID, ProdID, SUM(Qty) FROM Product H, Supply C WHERE H.ProdID=C.ProdID GROUP BY SuppID, ProdID;",
    "SELECT ProdID, Qty FROM Supply;",
    "SELECT SUM(Qty) FROM Supply;"
  ], 0, "GROUP BY ProdID with SUM(Qty) computes total quantity per product."],
  [76, "SQL Queries", "Given Department(DeptID, DeptName, Budget) and Employee(EmpID, Salary, DeptID), which query lists names of departments whose Budget is less than the total salary of employees in that department?", [
    "SELECT DeptName FROM Department P, Employee N WHERE N.DeptID=P.DeptID AND Budget < Salary",
    "SELECT DeptName FROM Department P WHERE Budget < (SELECT SUM(Salary) FROM Employee N WHERE N.DeptID = P.DeptID)",
    "SELECT DeptName FROM Department WHERE Budget < (SELECT SUM(Salary) FROM Employee)",
    "SELECT DeptName FROM Department P, Employee N WHERE N.DeptID=P.DeptID AND Budget < (SELECT SUM(Salary) FROM Employee GROUP BY DeptID)"
  ], 1, "A correlated scalar subquery sums salaries specifically for P.DeptID and compares against P.Budget."],
  [77, "Normalization", "Given Q(A, B, C, D) and F = {AB → C, B → D, BC → A}, what is the highest normal form of Q?", [
    "1NF (keys are AB and BC; B → D is a partial dependency of non-prime D on B!)",
    "2NF",
    "3NF",
    "BCNF"
  ], 0, "Candidate keys are {AB} and {BC}; D is non-prime and depends partially on B (subset of AB) ⇒ violates 2NF, so highest NF is 1NF."],
  [78, "Normalization", "Given Q(A, B, C, D) and F = {AB → C, D → B, C → ABD}, what is the highest normal form of Q?", [
    "1NF",
    "2NF",
    "3NF (keys are C, AB, AD; all attributes A,B,C,D are prime, so 3NF holds, but D → B fails BCNF!)",
    "BCNF"
  ], 2, "Candidate keys: C, AB, AD → EVERY attribute is prime! Hence 3NF holds automatically, but D is not a superkey in D → B, so BCNF fails."],
  [79, "FDs & Keys", "Given Q(A, B, C, D) and F = {AB → CD, B → C, C → D}, which functional dependency is redundant?", [
    "AB → CD",
    "B → C",
    "C → D",
    "No redundant FD"
  ], 0, "Without AB → CD: B → C and C → D already imply B → CD ⇒ AB → CD by augmentation! So AB → CD is redundant."],
  [80, "Normalization", "Given Q(A, B, C, D, E, G) and F = {A → BC, C → DE, E → G}, what is the highest normal form of Q?", [
    "1NF",
    "2NF (single-attribute key A ⇒ automatically 2NF; transitive C → DE and E → G violate 3NF!)",
    "3NF",
    "BCNF"
  ], 1, "Key is single attribute {A} (A⁺ = ABCDEG), so NO partial dependency exists (automatically 2NF!), while C→DE violates 3NF. (Note: the old Vietnamese PDF had a typo marking 1NF.)"],
  [81, "Normalization", "Given Q(A, B, C, D, E, G, H) and F = {A → BC, D → E, H → G}, what is the highest normal form of Q?", [
    "1NF (key is ADH; A → BC, D → E, H → G are all partial dependencies!)",
    "2NF",
    "3NF",
    "BCNF"
  ], 0, "Unique key is {A, D, H}; A → BC, D → E, H → G are partial dependencies on proper subsets of ADH ⇒ 1NF only."],
  [82, "Normalization", "Given Q(A, B, C, D, E, G, H) and F = {C → AB, D → E, B → G}, what is the highest normal form of Q?", [
    "1NF (key is CDH; C → AB and D → E are partial dependencies!)",
    "2NF",
    "3NF",
    "BCNF"
  ], 0, "Unique key is {C, D, H}; C → AB and D → E are partial dependencies ⇒ 1NF only."],
  [83, "Normalization", "Given Q(A, B, C, D, E, I) and F = {ACD → EBI, CE → AD}, what is the highest normal form of Q?", [
    "1NF",
    "2NF",
    "3NF",
    "BCNF (both determinants ACD and CE are candidate keys!)"
  ], 3, "Check closures: (ACD)⁺ = ACDEBI = Q and (CE)⁺ = CEADBI = Q. Every determinant in F is a candidate key ⇒ BCNF!"],
  [84, "Normalization", "Given Q(C, S, Z) and F = {CS → Z, Z → C}, what is the highest normal form of Q?", [
    "1NF",
    "2NF",
    "3NF (keys are CS and ZS; C is prime so Z → C satisfies 3NF, but Z is not a superkey so BCNF fails)",
    "BCNF"
  ], 2, "Classic 3NF-but-not-BCNF example: keys {CS} and {ZS}; all attributes are prime ⇒ 3NF holds, BCNF fails on Z → C."],
  [85, "FDs & Keys", "Given F = {AB → E, AG → I, BE → I, E → G, GI → H}, which functional dependency can be derived from F?", [
    "AB → GH",
    "A → G",
    "B → I",
    "A → I"
  ], 0, "(AB)⁺ = {A,B} → E → G → I (via BE→I) → H (via GI→H) = {A,B,E,G,I,H}, which contains GH!"],
  [86, "FDs & Keys", "Given R(A, B, C, D) and F = {A → BC, B → D, AB → D}, which functional dependency is redundant?", [
    "A → BC",
    "B → D",
    "AB → D",
    "None"
  ], 2, "B → D already implies AB → D by Augmentation, so AB → D is redundant."],
  [87, "FDs & Keys", "Given R(B, K, Q, A, O) and F = {BK → QO, K → A, A → B}, which FD CANNOT be derived from F?", [
    "K → AQO",
    "B → KQO",
    "A → QO (also cannot be derived — A⁺ = AB!)",
    "K → B"
  ], 1, "B⁺ = {B}, so B → KQO cannot be derived (K⁺ = KABQO so K→AQO and K→B hold; note A⁺ = AB also doesn't contain QO, PDF key is B)."],
  [88, "FDs & Keys", "Given R(Emp#, Dept#, City) and F = {Emp# → City, Emp# → Dept#, Dept# → City, (Emp#, Dept#) → City}, what is the minimal (canonical) cover of F?", [
    "{(Emp#, Dept#) → City, Emp# → Dept#}",
    "{Emp# → Dept#, Dept# → City}",
    "{Emp# → City, Dept# → City}",
    "{Emp# → City, Emp# → Dept#}"
  ], 1, "Emp# → City and (Emp#, Dept#) → City are both implied by Emp# → Dept# → City, leaving {Emp# → Dept#, Dept# → City}."],
  [89, "FDs & Keys", "Given R(I, V, H, P, O, F, M) and F = {IV → FM, O → IVH, HF → PM, HPM → F, IVM → O}, what is {I, V}⁺?", [
    "{I, H, P, M, O, F}",
    "{I, V, H, P, M, O, F}",
    "{I, V, H, M, O, F}",
    "{I, V, H, P, M, O}"
  ], 1, "IV → FM gives {I,V,F,M} → IVM → O gives O → O → IVH gives H → HF → PM gives P ⇒ all 7 attributes."],
  [90, "FDs & Keys", "Given R(J, F, Z, G) and F = {JF → ZG, FZ → JG}, what is {J, F}⁺?", [
    "{J, F, Z}",
    "{G, J, Z}",
    "{J, F, G}",
    "{F, Z, J, G}"
  ], 3, "JF → ZG immediately yields {J, F, Z, G}."],
  [91, "FDs & Keys", "Given R(N, W, R, B, C) and F = {N → W, W → R, N → B, C → N, B → C}, which attribute set is NOT a key?", [
    "B",
    "W, R",
    "N",
    "C"
  ], 1, "Cycle N → B → C → N means N⁺ = B⁺ = C⁺ = NWRBC (all keys); (WR)⁺ = {W, R} ≠ R."],
  [92, "FDs & Keys", "Given R(P, G, I, F, O) and F = {P → G, G → I, GI → P, P → F, O → P, F → O}, which attribute set is NOT a minimal key?", [
    "G, I (actually G → I so G alone is a key — GI is a superkey, NOT a minimal candidate key!)",
    "F",
    "P",
    "O"
  ], 0, "P⁺ = F⁺ = O⁺ = G⁺ = PGIFO. Because G⁺ = R already, {G, I} is NOT minimal (I is redundant), so {G, I} is not a candidate key!"],
  [93, "FDs & Keys", "Given R(V, Z, W, Y, F) with F = {UX → VB, X → N, N → U}, which FD CANNOT be derived?", [
    "VZ → V (trivial by Reflexivity — always holds!)",
    "VY → WZ",
    "ZW → YF",
    "Z → F"
  ], 1, "VZ → V is always true by Reflexivity; VY → WZ (PDF key) cannot be derived from F."],
  [94, "FDs & Keys", "Given R(W, B, F, K, A) and F = {WB → F, FK → A, F → W, A → K}, what is {W, B, A}⁺?", [
    "{W, B, A}",
    "{W, B, A, K}",
    "{W, B, F, K, A}",
    "{W, B, A, F}"
  ], 2, "Start {W,B,A} → WB→F adds F; A→K adds K ⇒ {W, B, F, K, A}."],
  [95, "FDs & Keys", "Given Book(Title, Author, Year, Publisher), which FD can ALWAYS be inferred purely by Armstrong's Reflexivity?", [
    "Author, Publisher → Publisher",
    "Author → Publisher",
    "Title → Author",
    "Year → Publisher"
  ], 0, "Publisher ⊆ {Author, Publisher}, so Author, Publisher → Publisher is trivially true by Reflexivity."],
  [96, "ER & Mapping", "An ER diagram shows a 1:N relationship between Course (1-side: CourseID, CourseName, Duration) and Student (N-side: StudentID, Name, Address, DOB, Phone, EnrollDate). How does it map to relations?", [
    "Student(StudentID, Name, Address, DOB, Phone, EnrollDate, CourseID) PK=StudentID; Course(CourseID, CourseName, Duration) PK=CourseID",
    "Both tables get composite keys (StudentID, CourseID)",
    "3 tables with a bridge table",
    "Course gets StudentID as FK"
  ], 0, "In a 1:N relationship, copy the PK of the 1-side (CourseID) into the N-side table (Student) as a Foreign Key."],
  [97, "Normalization", "Given student(sno, sname, cname, cno) with candidate keys {(sno, cno), (sname, cname)} and FDs sno→sname, sname→sno, cno→cname, cname→cno, what is the highest normal form?", [
    "1NF",
    "2NF",
    "BCNF",
    "3NF (all attributes are prime so 3NF holds, but determinants like sno are not superkeys so BCNF fails!)"
  ], 3, "Every attribute is prime (belongs to a candidate key), guaranteeing 3NF, while sno → sname violates BCNF."],
  [98, "Normalization", "Given R(A, B, C) with F = {A → B, A → C, B → C}, which statement is TRUE?", [
    "R is in 2NF (not 3NF) because A is a single-attribute key and B → C is transitive (Note: old PDF marked 'not 2NF' in error — A→B, A→C, B→C has key A so it IS 2NF, NOT 3NF!).",
    "B is a primary key.",
    "C is a primary key.",
    "(A, B) is a minimal candidate key."
  ], 0, "A⁺ = ABC ⇒ A is the sole candidate key; B → C is a transitive dependency (so R is 2NF, not 3NF)."],
  [99, "Relational Algebra & SQL", "Given Supply(SuppID, ProdID, Qty), which SQL query is strictly equivalent to relational algebra Projection π_{SuppID}(Supply)?", [
    "SELECT SuppID FROM Supply;",
    "SELECT SuppID FROM Supply ORDER BY SuppID;",
    "SELECT * FROM Supply;",
    "SELECT DISTINCT SuppID FROM Supply;"
  ], 3, "Relational algebra Projection automatically removes duplicate tuples, matching SQL SELECT DISTINCT."],
  [100, "Relational Algebra & SQL", "Given Supply(SuppID, ProdID, Qty), which SQL query corresponds to BOTH Projection (π) and Selection (σ) in relational algebra?", [
    "SELECT SuppID FROM Supply;",
    "SELECT * FROM Supply;",
    "SELECT DISTINCT S1.SuppID FROM Supply S1, Supply S2 WHERE S1.Qty > S2.Qty;",
    "SELECT DISTINCT SuppID FROM Supply WHERE Qty > 35;"
  ], 3, "SELECT DISTINCT SuppID implements π and WHERE Qty > 35 implements σ."],
  [101, "Normalization", "Given R([F, Z], C, K, S) with primary key [F, Z] is at least in 3NF, which FD violates 3NF?", [
    "FC → S (also partial/non-superkey if FC not key)",
    "CK → S (non-prime attributes C, K determining non-prime attribute S — transitive violation!)",
    "FZ → C",
    "FZ → K"
  ], 1, "CK → S has non-prime determinant CK determining non-prime S, directly violating 3NF."],
  [102, "SQL Queries", "Which keyword in a SELECT statement eliminates duplicate rows from query output?", [
    "CHECK",
    "ALTER",
    "DISTINCT",
    "SPECIFIC"
  ], 2, "SELECT DISTINCT removes duplicate output rows."],
  [103, "Relational Algebra & SQL", "Which set operator returns all rows appearing in Table A or Table B (or both)?", [
    "Product",
    "Intersection",
    "Union",
    "Difference"
  ], 2, "UNION combines rows from both union-compatible tables."],
  [104, "SQL Queries", "Which SQL command modifies the structure of an existing table?", [
    "ALTER DATABASE",
    "ALTER TABLE",
    "ALTER COLUMN",
    "UPDATE TABLE"
  ], 1, "ALTER TABLE adds/modifies/drops columns and constraints on an existing table."],
  [105, "SQL Queries", "Which SQL command creates a new database table?", [
    "CREATE DATABASE",
    "CREATE TABLE",
    "ALTER TABLE",
    "INSERT TABLE"
  ], 1, "CREATE TABLE defines a new table schema."],
  [106, "SQL Queries", "Which SQL command modifies existing data values inside a table?", [
    "DELETE",
    "CHANGE",
    "SELECT",
    "UPDATE"
  ], 3, "UPDATE table_name SET col = val WHERE condition modifies existing rows."],
  [107, "SQL Queries", "COUNT, SUM, AVG, MAX, and MIN are built-in SQL ______ functions.", [
    "Accumulated",
    "Allowed",
    "Primary",
    "Aggregate"
  ], 3, "COUNT, SUM, AVG, MAX, and MIN are SQL's 5 standard aggregate functions."],
  [108, "Normalization", "Under which condition is a 1NF relation ALWAYS guaranteed to be in 2NF?", [
    "If it has transitive dependencies.",
    "If every candidate key of the relation consists of only a SINGLE attribute.",
    "If it has only one composite key.",
    "If all dependencies are partial."
  ], 1, "A single-attribute key has no non-empty proper subset, making partial dependencies impossible."],
  [109, "SQL Queries", "What is the basic requirement to join two tables meaningfully in SQL?", [
    "Both tables must have the exact same number of columns.",
    "Both tables must have identical rows.",
    "Both tables must share at least one common/domain-compatible column for the join condition.",
    "Both tables must have identical primary keys."
  ], 2, "Joining two tables requires at least one domain-compatible column (typically PK–FK) to match rows."],
  [110, "Relational Model", "A complete set of data values describing one specific entity instance (one row in a table) is called a:", [
    "Relation",
    "Tuple (record / row)",
    "Relation schema",
    "Domain"
  ], 1, "One row describing one entity instance is a tuple."],
  [111, "SQL Queries", "Suppose table Employee has n rows (n > 1). How many rows does 'SELECT e1.name, e2.name FROM employee e1, employee e2' return?", [
    "0",
    "Greater than n (specifically n × n = n² rows!)",
    "n",
    "Less than n"
  ], 1, "A self Cartesian product with no WHERE clause returns n × n = n² rows, which is strictly > n for n > 1."],
  [112, "Normalization", "Given R(A, B, C, D) in 3NF with sole key A, which non-trivial FD(s) among BC → D, C → D violate 3NF? (Note: C → C is trivial!)", [
    "BC → D violates 3NF (non-key determinant → non-prime D)",
    "C → D violates 3NF (non-key determinant → non-prime D)",
    "Neither BC → D nor C → D can belong to F; note C → C is trivial by reflexivity (PDF bank highlighted 'All 3' treating trivial C → C as omitted from minimal F).",
    "Both A and B (BC → D and C → D violate 3NF; PDF key = D)."
  ], 3, "Non-superkey determinants BC and C determining non-prime D both violate 3NF (PDF key: option D)."],
  [113, "Normalization", "Given R([K, W], U, I, Z) with sole key [K, W] is in 3NF, which functional dependency is INVALID (violates 3NF)?", [
    "K, W → U",
    "U, I → Z (non-prime U, I determining non-prime Z — transitive dependency!)",
    "None of the above",
    "K, W → I"
  ], 1, "U, I → Z is a transitive dependency between non-prime attributes, violating 3NF."],
  [114, "ER & Mapping", "When two strong entities participate in a 1:N binary relationship (with no multivalued attributes), how many relations result after mapping?", [
    "2",
    "3",
    "1",
    "None of the above"
  ], 0, "1:N mapping places the 1-side PK as a FK in the N-side table, yielding 2 relations."],
  [115, "ER & Mapping", "When two strong entities participate in an M:N binary relationship, how many relations result after mapping?", [
    "2",
    "3",
    "1",
    "None of the above"
  ], 1, "M:N mapping produces 2 entity tables + 1 associative bridge table = 3 relations."],
  [116, "SQL Queries", "Which SQL aggregate function calculates the sum of numeric values in a column?", [
    "ADD",
    "TOTAL",
    "AVERAGE",
    "SUM"
  ], 3, "SUM(col) totals numeric values."],
  [117, "SQL Queries", "Which built-in SQL function sums values of a numeric column?", [
    "TOTAL",
    "SUM",
    "ADD",
    "AVERAGE"
  ], 1, "SUM is the standard SQL summation function (TOTAL and ADD do not exist)."],
  [118, "ER & Mapping", "An ER diagram has Student(StuID, Name, Address, DOB, Phone) and Course(CourseID, CourseName, Duration) linked by an M:N relationship 'Enrollment' carrying attribute EnrollDate. How does it map?", [
    "Put EnrollDate and CourseID into Student (wrong — loses M:N)",
    "Student(StuID, Name, Address, DOB, Phone) PK=StuID; Course(CourseID, CourseName, Duration) PK=CourseID; Enrollment(StuID, CourseID, EnrollDate) PK=(StuID, CourseID)",
    "Drop EnrollDate from Enrollment",
    "Put StuID into Course"
  ], 1, "In M:N mapping, relationship attributes (EnrollDate) move into the new associative table alongside the composite PK (StuID, CourseID)."],
  [119, "ER & Mapping", "Full name, date of birth, and National ID number of a person are examples of:", [
    "Entities",
    "Attributes",
    "Relationships",
    "Tables"
  ], 1, "Properties describing an entity are its attributes."],
  [120, "ER & Mapping", "An ERD has 4 strong entities (Employee, Department, Project, Field), 1 M:N relationship (Employee–Project), and 1 multivalued attribute (or second M:N). When mapped to the relational model, how many relations are produced?", [
    "5",
    "6",
    "7",
    "4"
  ], 1, "4 entity tables + 2 extra tables (from M:N / multivalued) = 6 relations (matching the ERD of Q120 in PDF 2)."],
  [121, "ER & Mapping", "In a company ERD where EMPLOYEE and PROJECT have an M:N 'Works_On' relationship, mapping just EMPLOYEE, PROJECT, and their relationship yields how many relations?", [
    "3",
    "2",
    "4",
    "5"
  ], 0, "Employee + Project + Works_On = 3 relations."],
  [122, "ER & Mapping", "An ERD contains 3 strong entities (Employee, Department, Project) with 1:N (Employee–Department) and M:N (Employee–Project). How many relations result in total?", [
    "3",
    "6",
    "4",
    "5"
  ], 2, "3 entity tables + 1 bridge table for M:N = 4 relations (1:N adds no extra table)."],
  [123, "SQL Queries", "When joining two or more tables in a single SQL SELECT query (without subqueries), how many WHERE clauses are used?", [
    "One WHERE per table (n WHERE clauses)",
    "Two",
    "One",
    "None of the above"
  ], 2, "A single SELECT statement has at most ONE WHERE clause, combining multiple join/filter predicates using AND/OR."],
  [124, "Normalization", "When a 1NF relation has every non-prime attribute fully functionally dependent on the entire primary key (no partial dependencies), it is at least in:", [
    "1NF",
    "2NF",
    "3NF",
    "BCNF"
  ], 1, "Eliminating partial dependencies achieves at least 2NF."],
  [125, "Relational Model", "In formal relational terminology, a relation with n tuples (cardinality n) means n represents (or in 'n-tuple', n represents degree; note PDF 2 Q125 key):", [
    "Number of tuples in the relation (cardinality, per PDF 2 Q125 key; note: 'n-tuple' formally means n attributes/degree).",
    "Number of bytes per tuple.",
    "Number of attributes in the relation.",
    "Number of databases."
  ], 0, "Note: In strict theory an 'n-tuple' has n attributes (degree), whereas 'n tuples' means cardinality = n (PDF 2 Q125 keys option A)."]
];
