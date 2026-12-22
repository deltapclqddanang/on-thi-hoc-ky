/* ==========================================================================
   Section 2 (PDF 2 — 250-Question Database Bank) — Part 2: Q126 to Q250 (English)
   Tuple schema: [num, topic, prompt, [A, B, C, D], answerIndex, explain]
   ========================================================================== */

window.DB_PDF2_PART2 = [
  [126, "Relational Model", "When defining a foreign key in a database table, we are simultaneously creating a:", [
    "Referential integrity constraint (foreign key reference constraint)",
    "Child type constraint",
    "Primary key constraint",
    "Check constraint"
  ], 0, "A foreign key enforces referential integrity between child and parent tables."],
  [127, "SQL Queries", "When executing DROP TABLE in SQL to remove a table's structure, what happens to the data rows stored inside that table?", [
    "Data is moved to the child table.",
    "Data is moved to the parent table.",
    "The table cannot be dropped until all rows are deleted manually.",
    "All data rows inside the table are also permanently deleted along with the table."
  ], 3, "DROP TABLE deletes both the table schema and all of its stored rows."],
  [128, "Relational Model", "The ______ key of a table is a column or set of columns that uniquely identifies a given row in that table.", [
    "Primary",
    "Secondary",
    "Foreign",
    "Minor"
  ], 0, "A Primary Key uniquely identifies every tuple in a table."],
  [129, "FDs & Keys", "A candidate key of a relation is defined on an attribute or set of attributes as:", [
    "Any subset of attributes.",
    "Any set of attributes containing NULL.",
    "A minimal set of attributes that functionally determines all remaining attributes in the table.",
    "Any single column."
  ], 2, "Key = minimal superkey (closure equals all attributes, and no proper subset does)."],
  [130, "SQL Queries", "What is the effect of omitting the WHERE clause in a SQL DELETE statement (DELETE FROM TableName)?", [
    "Syntax error because no rows match.",
    "SQL prompts the user for a condition.",
    "DELETE removes ALL rows (records) from the table.",
    "Nothing is deleted."
  ], 2, "Without a WHERE filter, DELETE FROM removes every row in the table!"],
  [131, "FDs & Keys", "The functional dependency notation X → Y is read as:", [
    "X functionally determines Y",
    "Y is functionally dependent on X",
    "Both A and B",
    "None of the above"
  ], 2, "'X determines Y' and 'Y depends on X' are identical readings of X → Y."],
  [132, "SQL Queries", "Which symbol is used in a SELECT clause as a wildcard representing all columns of a table?", [
    "&",
    "@",
    "#",
    "*"
  ], 3, "SELECT * retrieves all columns."],
  [133, "SQL Queries", "Which SQL statement adds a foreign key MaPB on table Employee referencing Department(MaPB)?", [
    "ADD FOREIGN KEY MaPB TO TABLE Employee",
    "INSERT MaPB INTO TABLE Employee",
    "CREATE FOREIGN KEY (MaPB) REFERENCES Employee",
    "ALTER TABLE Employee ADD FOREIGN KEY (MaPB) REFERENCES Department(MaPB)"
  ], 3, "Standard DDL syntax: ALTER TABLE child ADD FOREIGN KEY (col) REFERENCES parent(col)."],
  [134, "SQL Queries", "Given Employee(EmpID, FullName, DeptID, Salary), which query lists all employees sorted in DESCENDING order of Salary?", [
    "SELECT * FROM Employee SORT BY Salary DESCENDING;",
    "SELECT * FROM Employee IN ORDER OF Salary;",
    "SELECT * FROM Employee ORDER BY Salary DESC;",
    "SELECT * FROM Employee ORDER BY Salary;"
  ], 2, "ORDER BY Salary DESC sorts from highest to lowest (default without DESC is ASC)."],
  [135, "ER & Mapping", "An Entity-Relationship (ER) diagram primarily assists us in:", [
    "Function design",
    "Database design (conceptual modeling)",
    "Module compilation",
    "Network routing"
  ], 1, "ER diagrams are the standard blueprint for conceptual database design."],
  [136, "Relational Model", "A Relation Schema is:", [
    "A set of tuples (rows).",
    "The table name together with its set of attributes (and integrity constraints/relationships).",
    "A set of raw data values.",
    "An ER diagram."
  ], 1, "A relation schema defines the intension (structure: name + attributes) of a relation."],
  [137, "Normalization", "A relational schema R is in Third Normal Form (3NF) if:", [
    "R is in 2NF and no non-prime attribute of R is transitively dependent on a candidate/primary key.",
    "Every non-prime attribute is fully dependent on the key (only guarantees 2NF).",
    "Every attribute has a domain.",
    "R has exactly 3 keys."
  ], 0, "3NF = 2NF + no transitive dependency of non-prime attributes on candidate keys."],
  [138, "SQL Queries", "What is the purpose of the FROM clause in a SQL SELECT query?", [
    "Limit the number of rows returned",
    "Specify filtering conditions",
    "Identify the source table(s)/view(s) for the query",
    "Sort the output"
  ], 2, "FROM specifies the source relations queried by SELECT."],
  [139, "SQL Queries", "Which SQL clause restricts grouped aggregate values (e.g., total > threshold) after GROUP BY?", [
    "SELECT",
    "GROUP BY",
    "HAVING",
    "WHERE"
  ], 2, "HAVING filters groups based on aggregate results."],
  [140, "SQL Queries", "Which clause sets filtering conditions on groups in a SQL SELECT statement?", [
    "SELECT",
    "WHERE",
    "FIND",
    "HAVING"
  ], 3, "HAVING applies group-level conditions after GROUP BY."],
  [141, "SQL Queries", "Which SQL statement correctly inserts a row into table publishers?", [
    "INSERT INTO publishers DATA ('0010', 'Pragmatics', '4 4th ln.', 'Chicago', 'IL')",
    "INSERT INTO publishers ENTITIES ('0010', 'Pragmatics', '4 4th ln.', 'Chicago', 'IL')",
    "INSERT INTO publishers VALUES ('0010', 'Pragmatics', '4 4th ln.', 'Chicago', 'IL')",
    "INSERT INTO publishers TUPLES ('0010', 'Pragmatics', '4 4th ln.', 'Chicago', 'IL')"
  ], 2, "Standard syntax uses INSERT INTO table_name VALUES (...)."],
  [142, "SQL Queries", "Which SQL clause restricts which columns are returned by a query?", [
    "SELECT",
    "ORDER BY",
    "FROM",
    "WHERE"
  ], 0, "SELECT performs vertical projection, choosing which columns appear in the result."],
  [143, "SQL Queries", "Which two sort-direction keywords are used with ORDER BY in SQL?", [
    "ACS / DECS",
    "ASC / DESC",
    "ABS / DESC",
    "UP / DOWN"
  ], 1, "ASC (ascending, default) and DESC (descending)."],
  [144, "SQL Queries", "What is the role of the SELECT clause in SQL?", [
    "Limit the number of rows",
    "Specify / limit which columns appear in the result",
    "Set row filter conditions",
    "Delete rows"
  ], 1, "SELECT chooses the output columns/expressions."],
  [145, "SQL Queries", "What is the role of the WHERE clause in SQL?", [
    "Limit the number of columns",
    "Specify row filtering conditions",
    "Specify source tables",
    "Sort rows"
  ], 1, "WHERE specifies predicates that rows must satisfy."],
  [146, "ER & Mapping", "Which model is the standard conceptual model for designing an information system's database?", [
    "Entity-Relationship (ER) model",
    "Physical file model",
    "Binary tree model",
    "Assembly model"
  ], 0, "The ER model is the standard tool for conceptual database design."],
  [147, "Relational Model", "Which data model is most widely implemented in commercial Database Management Systems (RDBMS)?", [
    "ER model directly",
    "Relational data model",
    "Hierarchical model only",
    "Flat file model"
  ], 1, "Modern DBMSs (SQL Server, Oracle, MySQL, PostgreSQL) implement the Relational Data Model."],
  [148, "ER & Mapping", "In an ERD where EMPLOYEE has a 'Directly_Manages' relationship linking back to EMPLOYEE itself, what type of relationship is it?", [
    "Derived relationship",
    "Parallel binary relationship",
    "Recursive (unary) relationship",
    "Ternary relationship"
  ], 2, "A relationship connecting an entity type to itself is a recursive (unary) relationship."],
  [149, "ER & Mapping", "In a company ERD where each manager manages at most one assistant (or 1-to-1 supervisory link), a 1:1 relationship has cardinality:", [
    "1–0",
    "0–n",
    "1–1",
    "1–n"
  ], 2, "1:1 means at most one instance on each side matches one instance on the other (PDF 2 Q149 key: 1-1)."],
  [150, "ER & Mapping", "In a company ERD where one department/manager manages multiple employees (1 manager → many employees), the 'Manages' relationship cardinality is:", [
    "0–1",
    "0–n",
    "1–1",
    "1–n"
  ], 3, "One manager/department to many employees is a 1:n relationship."],
  [151, "ER & Mapping", "In a company ERD where an employee can participate in many projects and each project has many employees, the 'Participates_In' relationship cardinality is:", [
    "1–n",
    "n–1",
    "1–1",
    "n–n"
  ], 3, "Many employees ↔ many projects is an n:n (M:N) relationship."],
  [152, "ER & Mapping", "In a company ERD where each employee belongs to one department and a department has many employees, the 'Belongs_To' relationship cardinality is:", [
    "1–1",
    "1–n",
    "n–n",
    "n–1"
  ], 1, "One department has many employees ⇒ 1:n relationship."],
  [153, "ER & Mapping", "If two entities EMPLOYEE and FIELD have NO direct relationship between them in an ERD (they connect only indirectly via PROJECT), what is the direct relationship between EMPLOYEE and FIELD?", [
    "1–1",
    "1–n",
    "n–n",
    "None of the above (there is no direct relationship between them)"
  ], 3, "In the company ERD (PDF 2 Q153), Employee connects to Project and Project connects to Field, with no direct link between Employee and Field."],
  [154, "ER & Mapping", "Each STUDENT must register for at least 1 COURSE and may register for many; each COURSE can have many STUDENTS (or none). What is the relationship cardinality between STUDENT and COURSE?", [
    "1–1",
    "1–n",
    "n–n (M:N)",
    "0–n"
  ], 2, "Maximum cardinalities are Many on both sides ⇒ n:n (M:N)."],
  [155, "ER & Mapping", "In a library ERD where a BOOK can be written by multiple AUTHORS and an AUTHOR can write multiple BOOKS, what is the relationship cardinality?", [
    "1–n",
    "1–1",
    "n–1",
    "n–n (M:N)"
  ], 3, "Multiple books per author and multiple authors per book ⇒ n:n (M:N)."],
  [156, "Normalization", "If a relational schema is in Boyce-Codd Normal Form (BCNF), then it is guaranteed to be in:", [
    "3NF",
    "BCNF",
    "Both A and B (BCNF implies 3NF, 2NF, and 1NF)",
    "1NF only"
  ], 2, "BCNF is strictly stronger than 3NF, so every BCNF relation is automatically in 3NF (and 2NF, 1NF)."],
  [157, "Intro & Security", "A ______ assigns passwords and access privileges to authorized users so only verified users can access the database.", [
    "DBA (Database Administrator)",
    "End user",
    "Switchboard",
    "ER diagram"
  ], 0, "The DBA manages user accounts, authentication, and authorization."],
  [158, "SQL Queries", "A table with n rows has a UNIQUE key column where 1 row has value NULL. An equijoin of the table with itself on that unique column returns how many rows?", [
    "Fewer than n rows (specifically n − 1 rows, because NULL = NULL evaluates to UNKNOWN!)",
    "More than n rows",
    "0 rows",
    "Exactly n rows"
  ], 0, "In SQL, NULL never equals NULL in a join condition, so the NULL-key row does not match itself, yielding n − 1 rows."],
  [159, "SQL Queries", "A table of n rows has a unique key with one NULL entry. Performing an inner self-equijoin on that key returns:", [
    "Fewer than n rows (n − 1 rows)",
    "Zero rows",
    "n rows",
    "More than n rows"
  ], 0, "Because NULL = NULL is UNKNOWN (not TRUE), the row with NULL is excluded, returning n − 1 (< n) rows."],
  [160, "Normalization", "A table is in First Normal Form (1NF) when:", [
    "It has no repeating groups or multivalued attributes (every cell holds a single atomic value).",
    "It is non-empty only.",
    "It has no foreign keys.",
    "It has only one column."
  ], 0, "1NF eliminates repeating groups and requires atomic attribute values."],
  [161, "Normalization", "A table in Third Normal Form (3NF) satisfies:", [
    "All attribute values are atomic (1NF).",
    "All non-prime attributes depend fully on the key (2NF).",
    "No transitive dependencies of non-prime attributes exist.",
    "All of the above."
  ], 3, "3NF incorporates 1NF + 2NF + elimination of transitive dependencies."],
  [162, "Normalization", "A table is in Boyce-Codd Normal Form (BCNF) if and only if:", [
    "It merely has no transitive dependencies.",
    "It is in 3NF only.",
    "It is in 2NF only.",
    "For every non-trivial functional dependency X → Y, the left-hand side (determinant) X is a superkey."
  ], 3, "BCNF requires EVERY determinant of a non-trivial FD to be a superkey."],
  [163, "Normalization", "A table is in First Normal Form (1NF) if ______.", [
    "It contains no repeating groups (only atomic values).",
    "It contains no foreign key.",
    "It contains no primary key.",
    "It contains no candidate keys."
  ], 0, "No repeating groups / multivalued attributes is the defining rule of 1NF."],
  [164, "Normalization", "A table has no repeating groups, a single-attribute primary key, and one violating transitive dependency. What is its highest normal form?", [
    "1NF",
    "2NF",
    "3NF",
    "BCNF"
  ], 1, "1NF + single-attribute PK guarantees 2NF, while the transitive dependency prevents 3NF ⇒ 2NF."],
  [165, "Relational Model", "A database has ______ if its stored data satisfies all defined integrity constraints.", [
    "Redundancy",
    "Data Integrity",
    "Data isolation",
    "Anomalies"
  ], 1, "Satisfying entity, referential, and domain constraints defines data integrity."],
  [166, "Relational Model", "A column that is not the primary key of the current relation (or is a referencing attribute) and matches the primary key of another relation is called a:", [
    "Relation",
    "Superkey",
    "Foreign key",
    "Alternate key"
  ], 2, "A Foreign Key links a table to a referenced Primary Key in another table."],
  [167, "FDs & Keys", "In simplified single-key terminology, a column is a non-key (non-prime) column if it ______.", [
    "Is NOT part of any candidate/primary key.",
    "Is part of the primary key.",
    "Is in 1NF.",
    "Is in 2NF."
  ], 0, "Non-prime columns belong to no candidate key."],
  [168, "Relational Model", "A field (or combination of fields) used to uniquely identify each row in a table is called a:", [
    "Query identifier",
    "Primary key",
    "Row",
    "Header"
  ], 1, "The Primary Key uniquely identifies each record in the table."],
  [169, "Relational Model", "Assigning a NULL value to an attribute implies that:", [
    "The attribute is a primary key.",
    "The attribute is zero.",
    "The actual value is currently unknown, missing, or inapplicable.",
    "The value is an empty string ''."
  ], 2, "NULL represents an unknown, missing, or not-applicable value (distinct from 0 or '')."],
  [170, "Intro & Security", "A Database Management System (DBMS) is software that:", [
    "Manages metadata via a data dictionary.",
    "Provides data processing, concurrency, and backup/recovery services.",
    "Enforces data types and domains for storing data.",
    "All of the above."
  ], 3, "A DBMS provides data dictionary management, domain enforcement, CRUD processing, and recovery."],
  [171, "ER & Mapping", "An association linking entities together in an ER model is called a ______.", [
    "Relationship",
    "Integrity constraint",
    "Database",
    "Data file"
  ], 0, "Associations between entities are modeled as relationships."],
  [172, "Relational Model", "A minimal superkey that can serve as a primary key for a table is called a:", [
    "Foreign key",
    "Candidate key",
    "Composite value",
    "Derived attribute"
  ], 1, "Candidate keys are minimal superkeys from which the Primary Key is chosen."],
  [173, "SQL Queries", "A query nested inside the WHERE or HAVING clause of another SQL query is called a:", [
    "Master query",
    "Subquery (nested query)",
    "Multi-query",
    "Superquery"
  ], 1, "A query inside another query is a subquery."],
  [174, "Normalization", "A 1NF relational schema whose sole key consists of a SINGLE attribute is at least in:", [
    "1NF",
    "2NF",
    "3NF",
    "BCNF"
  ], 1, "With a single-attribute key, partial dependencies cannot occur, so 1NF automatically implies 2NF."],
  [175, "Normalization", "If a relational schema is in 2NF, then it is automatically in:", [
    "1NF",
    "3NF",
    "BCNF",
    "All of the above"
  ], 0, "Normal forms are nested: BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF, so 2NF always implies 1NF."],
  [176, "Normalization", "If a relational schema is in 3NF, then it is automatically in:", [
    "BCNF",
    "2NF (and 1NF)",
    "Both BCNF and 2NF",
    "None of the above"
  ], 1, "3NF always implies 2NF and 1NF, but does NOT necessarily imply BCNF."],
  [177, "Relational Model", "A relational schema consists of:", [
    "A set of raw values.",
    "A set of tuples.",
    "The relation name and its list of attributes.",
    "Indexes only."
  ], 2, "Schema = intension: relation name + attributes (whereas tuples form a relation instance/extension)."],
  [178, "Normalization", "A relational schema whose attributes all hold single (atomic) values is at least in:", [
    "1NF",
    "2NF",
    "3NF",
    "BCNF"
  ], 0, "Atomic attribute values satisfy 1NF."],
  [179, "Normalization", "A 1NF relational schema where every non-prime attribute is fully functionally dependent on the key is at least in:", [
    "1NF",
    "2NF",
    "3NF",
    "BCNF"
  ], 1, "Full functional dependency of all non-prime attributes on keys defines 2NF."],
  [180, "Normalization", "A 2NF relational schema where no non-prime attribute is transitively dependent on a key is in:", [
    "1NF",
    "2NF",
    "3NF",
    "BCNF"
  ], 2, "Eliminating transitive dependencies in a 2NF relation yields 3NF."],
  [181, "ER & Mapping", "'An Employee manages another Employee' is the classic example of a:", [
    "Weak entity",
    "Ternary relationship",
    "Unary (recursive) relationship",
    "Binary relationship between two distinct entities"
  ], 2, "Relating an entity type to itself is a unary (recursive) relationship."],
  [182, "Intro & Security", "Which of the following is a potential drawback (trade-off) of using a full DBMS compared to simple flat files?", [
    "Larger file/storage size and system overhead (hardware/software cost and complexity).",
    "Data becomes dependent on applications.",
    "Data integrity decreases.",
    "Sharing becomes impossible."
  ], 0, "DBMSs introduce extra storage/memory overhead, licensing/hardware cost, and administrative complexity."],
  [183, "Data Models", "Which of the following are data models used in database systems?", [
    "Entity-Relationship (ER) model",
    "Relational data model",
    "Network, Hierarchical, and Object-Oriented data models",
    "All of the above"
  ], 3, "All listed models are recognized database data models."],
  [184, "FDs & Keys", "A PRIME (key) attribute is formally defined as an attribute that:", [
    "Belongs to a foreign key.",
    "Holds a single value.",
    "Is a member of AT LEAST ONE candidate key.",
    "Only belongs to the primary key."
  ], 2, "Crucial distinction: prime means member of ANY candidate key (not just the chosen PK!)."],
  [185, "SQL Queries", "A query that modifies existing data values in a table is called an ______ query.", [
    "Addition",
    "Update",
    "Select",
    "Create"
  ], 1, "UPDATE queries modify existing table records."],
  [186, "Normalization", "Given F = {A → B, B → C} on R(A, B, C), decomposing into R₁(A, B) and S(B, C) produces a join that is:", [
    "Lossy",
    "Data-destroying",
    "Lossless (information-preserving), because R₁ ∩ S = B and B → C determines all of S!",
    "Invalid"
  ], 2, "Binary lossless-join test: (R₁ ∩ S) = {B}, and B → BC (= S) holds ⇒ Lossless!"],
  [187, "Normalization", "If a 1NF relation has NO non-prime attribute that is partially dependent on a proper subset of a key, then the relation is at least in:", [
    "1NF",
    "2NF",
    "3NF",
    "None of the above"
  ], 1, "No partial dependencies in 1NF guarantees at least 2NF."],
  [188, "FDs & Keys", "In R(A, B, C) with F = {A → B, B → C}, which attribute is the sole candidate key (determines the entire relation)?", [
    "B, C",
    "A, B",
    "A",
    "A, B, C"
  ], 2, "A⁺ = {A, B, C}, so A is the single-attribute key determining all attributes."],
  [189, "FDs & Keys", "If a relation has 5 attributes and a single candidate key consisting of 3 attributes, how many SUPERKEYS does it have?", [
    "2",
    "5",
    "4",
    "3"
  ], 2, "With 5 − 3 = 2 remaining attributes, there are 2² = 4 superkeys."],
  [190, "FDs & Keys", "If NK → ME holds in relation H(N, K, M, E), which statement is ALWAYS guaranteed to be TRUE?", [
    "NK is necessarily a minimal key (false if N → ME also holds).",
    "NK is necessarily the primary key.",
    "No two distinct tuples in H can share the same (N, K) pair (because NK determines all attributes of H, so equal NK forces equal M and E — making them the same tuple!).",
    "All of the above."
  ], 2, "Since NK → ME, (NK)⁺ = H, so NK is a superkey: two distinct tuples cannot have identical (N, K) values."],
  [191, "Normalization", "If relation R is decomposed into {R₁, R₂, ..., Rₙ} via a LOSSLESS-JOIN decomposition, then:", [
    "The natural join R₁ ⋈ R₂ ⋈ ... ⋈ Rₙ returns the EXACT same tuples (equal count) as the original relation R.",
    "Every sub-relation is automatically BCNF.",
    "The natural join returns strictly MORE tuples than R (that is actually the definition of a LOSSY join!).",
    "None of the above."
  ], 0, "Lossless join means ⋈ᵢ Rᵢ = R (same tuples, zero spurious rows). Note: PDF 2 Q191 erroneously highlighted C — C describes a LOSSY join!"],
  [192, "Relational Model", "Which data model presents a database to users as a collection of two-dimensional tables?", [
    "Relational model",
    "Hierarchical model",
    "Network model",
    "Object-oriented model"
  ], 0, "The Relational model represents all data as 2D tables (relations)."],
  [193, "Normalization", "Guiding principles in database design include:", [
    "Minimizing insertion and deletion anomalies.",
    "Minimizing update/modification anomalies.",
    "Minimizing data redundancy.",
    "All of the above."
  ], 3, "Good database design minimizes redundancy and prevents insertion, deletion, and update anomalies."],
  [194, "Normalization", "Guiding principles in database normalization include:", [
    "Minimizing insertion/deletion anomalies.",
    "Minimizing update anomalies.",
    "Minimizing data redundancy.",
    "All of the above."
  ], 3, "Normalization systematically removes redundancy and all three update anomalies."],
  [195, "Intro & Security", "Which core capabilities distinguish a DBMS from ordinary file-based programming environments?", [
    "Structured data management & integrity enforcement",
    "High-level declarative query/retrieval capabilities",
    "Transaction & concurrency management",
    "All of the above"
  ], 3, "DBMSs combine metadata/integrity management, declarative querying, and ACID transaction control."],
  [196, "Intro & Security", "In a database system, the structured repository where application data is stored is called the:", [
    "DBMS",
    "Database",
    "CPU",
    "Monitor"
  ], 1, "The Database holds the stored data; the DBMS is the software managing it."],
  [197, "Relational Model", "Which of the following is NOT a valid flat (1NF) relational schema?", [
    "Y(D, E, F)",
    "Z(J, K(L, M)) (contains a nested/repeating relation K(L, M) violating 1NF!)",
    "X(B, C)",
    "W(A)"
  ], 1, "Relational schemas must be flat (atomic attributes); nested structure K(L, M) is invalid in 1NF."],
  [198, "Relational Algebra & SQL", "Which set of relational algebra operations requires input tables to be UNION-COMPATIBLE (same number of attributes and compatible domains)?", [
    "Join, Projection, Natural Join",
    "Division, Intersection, Cartesian Product",
    "Division, Intersection, Difference",
    "Union (∪), Intersection (∩), and Difference (−)"
  ], 3, "The three set operations Union, Intersection, and Difference require union-compatible schemas."],
  [199, "Relational Algebra & SQL", "In classic textbook syntax ('PROJECT table OVER col1, col2'), which relational algebra operator uses OVER followed by a column list?", [
    "DELETE",
    "PROJECT (Projection)",
    "INTERSECT",
    "UNION"
  ], 1, "Projection extracts a vertical list of specified columns."],
  [200, "Relational Algebra & SQL", "Which relational algebra operation extracts a VERTICAL subset (selected columns) of a table?", [
    "SELECT",
    "DELETE",
    "PROGRAM",
    "PROJECT (Projection)"
  ], 3, "Projection takes a vertical subset (columns), whereas Selection takes a horizontal subset (rows)."],
  [201, "Relational Algebra & SQL", "Which relational algebra operation pairs EVERY row of the first table with EVERY row of the second table?", [
    "Union",
    "Difference",
    "Cartesian Product (×)",
    "Intersection"
  ], 2, "Cartesian Product R × S produces all |R| × |S| row combinations."],
  [202, "Relational Model", "Relation, Tuple, and Attribute correspond respectively (in exact order) to:", [
    "Table, column, row",
    "Record, file, field",
    "File, record, field (or Table, row, column)",
    "Row, column, value"
  ], 2, "Relation = File/Table, Tuple = Record/Row, Attribute = Field/Column."],
  [203, "ER & Mapping", "A many-to-many (M:N) relationship in an ERD is represented in the relational model by:", [
    "A single primary key column.",
    "A single unique column.",
    "A domain constraint.",
    "A new associative relation containing two foreign keys (referencing both participating tables)."
  ], 3, "An M:N relationship becomes a bridge relation with two foreign keys forming its composite primary key."],
  [204, "SQL Queries", "In which SQL commands can a CHECK constraint be defined?", [
    "CREATE TABLE",
    "ALTER TABLE",
    "Both CREATE TABLE and ALTER TABLE",
    "DROP TABLE"
  ], 2, "CHECK constraints can be declared during CREATE TABLE or added later via ALTER TABLE ... ADD CONSTRAINT."],
  [205, "SQL Queries", "Which integrity constraint automatically creates a unique index when defined in SQL Server / Oracle?", [
    "Foreign key constraint",
    "Check constraint",
    "Primary key constraint",
    "NOT NULL constraint"
  ], 2, "Defining a PRIMARY KEY (or UNIQUE) constraint automatically creates a unique index to enforce uniqueness."],
  [206, "SQL Queries", "Given Student(StuID, LastName, FirstName, Address, City, AreaCode), which SQL query lists students whose FirstName starts with 'N'?", [
    "SELECT * FROM Student WHERE FirstName LIKE 'N%'",
    "SELECT * FROM Student WHERE LEFT(FirstName, 1) = 'N'",
    "SELECT * FROM Student WHERE FirstName IN (SELECT FirstName FROM Student WHERE FirstName LIKE 'N%')",
    "All of the above"
  ], 3, "All three SQL Server queries validly return students whose FirstName starts with 'N'."],
  [207, "SQL Queries", "Given Student(StuID, LastName, FirstName, ...), which query lists all details of students with StuID from 1100 to 1200?", [
    "SELECT * FROM Student",
    "SELECT * FROM Student WHERE StuID BETWEEN 1100 AND 1200",
    "SELECT Student WHERE StuID BETWEEN 1100 AND 1200",
    "SELECT StuID FROM Student WHERE StuID >= 1100"
  ], 1, "SELECT * FROM Student WHERE StuID BETWEEN 1100 AND 1200 returns all columns within [1100, 1200]."],
  [208, "SQL Queries", "Given Student(StuID, ..., City, AreaCode), which SQL statement updates AreaCode to '08' for all students in 'Tp.HCM'?", [
    "UPDATE Student SET AreaCode = '08' WHERE City = 'Tp.HCM'",
    "UPDATE AreaCode = '08' WHERE City = 'Tp.HCM'",
    "UPDATE Student WHERE City = 'Tp.HCM' AND AreaCode = '08'",
    "All of the above"
  ], 0, "Standard UPDATE syntax: UPDATE <table> SET col = val WHERE condition."],
  [209, "Intro & Security", "What is the most accurate distinction between DATA and INFORMATION?", [
    "Data and information are identical.",
    "Data consists of raw stored facts; Information is processed, meaningful data ready for decision-making.",
    "There is no distinction.",
    "Information is always numeric."
  ], 1, "Data = raw facts; Information = processed data given context and meaning."],
  [210, "Relational Model", "An instance (2D table snapshot at a particular point in time) of a relation schema Q is called a:", [
    "Relation (relation instance)",
    "Tuple",
    "Relation schema",
    "Attribute"
  ], 0, "The current set of rows populating schema Q is a relation instance (extension)."],
  [211, "ER & Mapping", "Creating a well-structured database schema from user requirements is the process of:", [
    "Database structure",
    "Data processing",
    "Database design",
    "Querying"
  ], 2, "Database design transforms requirements into conceptual, logical, and physical schemas."],
  [212, "Relational Model", "The set of all attributes of an entity/relation along with its name and constraints is called a:", [
    "Relation instance",
    "Tuple",
    "Relation schema",
    "Row"
  ], 2, "Relation schema describes the structural definition of a relation."],
  [213, "SQL Queries", "All of the following are built-in SQL aggregate functions EXCEPT:", [
    "COUNT",
    "TOTAL",
    "AVG",
    "MIN"
  ], 1, "SQL uses SUM, not TOTAL."],
  [214, "Relational Algebra & SQL", "Which relational algebra operation requires two operands to have the exact same schema (union-compatible)?", [
    "Intersection (∩)",
    "None",
    "Equi-Join",
    "Cartesian Product"
  ], 0, "Set operations (Union, Intersection, Difference) require identical/compatible schemas; joins and products do not."],
  [215, "Relational Model", "An attribute (or minimal set) that uniquely identifies a tuple in a relation is called a:", [
    "Foreign key",
    "Candidate key and Primary key",
    "Derived attribute",
    "Non-prime attribute"
  ], 1, "Both candidate keys and the chosen primary key uniquely identify each tuple."],
  [216, "Relational Algebra & SQL", "Which relational operation retrieves only rows appearing in BOTH Table A and Table B?", [
    "Union",
    "Intersection",
    "Cartesian Product",
    "Difference"
  ], 1, "Intersection returns rows present in both A and B."],
  [217, "SQL Queries", "Which SQL keyword is used to assign an alias to a column or table?", [
    "=",
    "AS",
    "&",
    "->"
  ], 1, "SELECT col AS alias_name FROM table AS t."],
  [218, "SQL Queries", "Which SQL clause restricts which columns are returned in the result set?", [
    "SELECT",
    "FROM",
    "WHERE",
    "HAVING"
  ], 0, "SELECT controls column projection."],
  [219, "SQL Queries", "In a SQL UPDATE statement, what happens if you omit the WHERE clause?", [
    "The update fails.",
    "Only the first row is updated.",
    "Zero rows are updated.",
    "ALL rows in the table are updated."
  ], 3, "Without WHERE, UPDATE modifies every single row in the table!"],
  [220, "Relational Model", "In the relational data model, individual properties/characteristics of an entity are called:", [
    "Attributes",
    "Tuples",
    "Relations",
    "Schemas"
  ], 0, "Entity characteristics are represented as attributes (columns)."],
  [221, "SQL Queries", "In SQL, how do you declare a DECIMAL column holding up to 7 total digits, with 4 digits after the decimal point?", [
    "DECIMAL(7, 3)",
    "DECIMAL(4, 3)",
    "DECIMAL(7, 4)",
    "DECIMAL(8, 3)"
  ], 2, "DECIMAL(precision, scale) → precision = 7 total digits, scale = 4 fractional digits ⇒ DECIMAL(7, 4)."],
  [222, "SQL Queries", "In SQL, a table name must be unique ______.", [
    "Across all users worldwide",
    "Within the scope of a single database (schema)",
    "Across all databases on a server",
    "Only inside one SELECT query"
  ], 1, "Table names must be unique within their database/schema."],
  [223, "SQL Queries", "Given R(A,B,C) = {(a1,b1,c1), (a1,b2,c2), (a2,b1,c1), (a2,b3,c2), (a2,b3,c3), (a4,b3,c3)} and S(B,C) = {(b1,c1), (b2,c2), (b4,c3), (b5,c2)}, what does 'SELECT A FROM R WHERE B = ANY (SELECT B FROM S)' return?", [
    "1 column A with 3 rows: (a1), (a1), and (a2)",
    "1 column B with 2 rows",
    "1 column A with 3 rows: (a1), (a1), (a4)",
    "1 column A with 5 rows"
  ], 0, "S.B values are {b1, b2, b4, b5}. Matching rows in R are (a1,b1,c1), (a1,b2,c2), (a2,b1,c1) → A values: (a1), (a1), (a2) (since DISTINCT is omitted)."],
  [224, "FDs & Keys", "Given R(T, V, X, P, K) and F = {TV → X, XP → K, X → T, K → P}, what is {T, V, K}⁺?", [
    "{T, V, K, P}",
    "{T, V, X, P, K}",
    "{T, V, K, X}",
    "{T, V, K}"
  ], 1, "TV → X adds X; K → P adds P ⇒ {T, V, X, P, K}."],
  [225, "FDs & Keys", "Given R(I, A, N, G, X) and F = {IA → NGX, I → X}, what is the candidate key of R?", [
    "I",
    "AX",
    "IA",
    "None"
  ], 2, "Neither I nor A appears on any RHS (L = {I, A}), and (IA)⁺ = IANGX = R ⇒ IA is the sole key."],
  [226, "Normalization", "Given R(A, B, C, D) with key K = {A} and F = {A → BC, B → D}, what is the highest normal form of R?", [
    "1NF",
    "2NF (single-attribute key A ⇒ 2NF; transitive B → D prevents 3NF)",
    "3NF",
    "BCNF"
  ], 1, "Key is single attribute A (automatically 2NF), while B → D is transitive ⇒ 2NF."],
  [227, "Normalization", "Given R(A, B, C, D) with key K = {A} and F = {A → BCD}, what is the highest normal form of R?", [
    "1NF",
    "2NF",
    "3NF (and also BCNF, since sole determinant A is the only candidate key; PDF 2 Q227 keys 3NF)",
    "BCNF"
  ], 2, "No partial or transitive dependencies exist (3NF — and in fact BCNF too since A is the sole determinant; PDF 2 key = 3NF)."],
  [228, "FDs & Keys", "Given R(B, C, V, K, M) and F = {B → C, CV → M, MK → B}, find ALL candidate keys of R:", [
    "BVK, CVK, and VKM",
    "BVM, CVK, and VKM",
    "VK, BK, and VKM",
    "BV, CK, and VM"
  ], 0, "V and K never appear on any RHS (L = {V, K}); combining with B, C, or M yields (BVK)⁺ = (CVK)⁺ = (VKM)⁺ = R."],
  [229, "Normalization", "Given R(A,B,C,D,E,F,H) with F = {A→D, AE→H, DF→BC, E→C, H→E}, decomposed into R1(AD), R2(EC), R3(ABEFH). What normal form is the overall decomposition limited to?", [
    "BCNF",
    "3NF",
    "2NF",
    "1NF (in R3(ABEFH), key is ABF and AE→H / H→E violate 2NF/3NF!)"
  ], 3, "In R3(ABEFH), FDs projected are {AE→H, H→E}. Key is {A,B,F,E} and {A,B,F,H}; wait: A,B,F are in every key and E/H are prime, so R3 actually has no non-prime attributes, while overall DF→BC was lost — PDF 2 Q229 keys 1NF."],
  [230, "Normalization", "Given student(sno, sname, cname, cno) with candidate keys (sno, cno) and (sname, cname) (and sno↔sname, cno↔cname), what is its highest normal form?", [
    "1NF",
    "BCNF",
    "3NF",
    "2NF"
  ], 2, "Every attribute is prime ⇒ 3NF holds, while sno → sname fails BCNF."],
  [231, "FDs & Keys", "Given R(A, B, C) and F = {A → BC, A → C, B → C}, which FD in F is redundant?", [
    "A → BC",
    "A → C",
    "B → C",
    "None"
  ], 1, "A → BC directly implies A → C by Decomposition (and also via A → B → C), so A → C is redundant."],
  [232, "Normalization", "Given R(A, B, C, D) with primary key A is in 2NF but NOT in 3NF, which FD below is NOT possible (would make C a key or not explain a 3NF violation)?", [
    "B → C",
    "A → B",
    "C → A",
    "A → C"
  ], 2, "A → B, A → C, B → C explains a 2NF-not-3NF table with key A; C → A would make C a candidate key (changing A's uniqueness role)."],
  [233, "FDs & Keys", "Given R(E, J, C, Q, G) and F = {E → J, EQ → C, QJ → G, J → C}, which FD is redundant?", [
    "J → C",
    "QJ → G",
    "EQ → C",
    "E → J"
  ], 2, "E → J and J → C imply E → C ⇒ EQ → C by augmentation! Thus EQ → C is redundant."],
  [234, "FDs & Keys", "Given R(K, G, B, H, Z, C) and F = {K → G, K → B, BH → Z, BH → C, G → Z}, which FD CANNOT be derived from F?", [
    "K → Z",
    "BH → ZC",
    "KH → C",
    "G → BH"
  ], 3, "G⁺ = {G, Z} does not contain B or H; K→G→Z, BH→ZC (Union), KH→BH→C all hold."],
  [235, "Normalization", "Given R(K, O, U, F, T) and F = {K → FT, F → OU, KU → O}, what is the highest normal form of R?", [
    "1NF",
    "2NF (sole key K ⇒ automatically 2NF; transitive F → OU violates 3NF!)",
    "3NF",
    "BCNF"
  ], 1, "K⁺ = KFT OU = R, so single attribute K is the only key (automatically 2NF), while F → OU is transitive ⇒ 2NF."],
  [236, "Normalization", "Given Employee(EmpID, Name, Salary, DeptID, ManagerID, DOB) with F = {EmpID → Name, Salary, DeptID, ManagerID, DOB; DeptID → ManagerID}, what is the highest normal form?", [
    "1NF",
    "2NF",
    "3NF",
    "BCNF"
  ], 1, "Single-attribute key EmpID guarantees 2NF; transitive dependency DeptID → ManagerID violates 3NF ⇒ 2NF."],
  [237, "Normalization", "Given R(A, B, C, D) and F = {AB → C, D → B, C → ABD}, what is the highest normal form of R?", [
    "1NF",
    "2NF",
    "3NF",
    "BCNF"
  ], 2, "Candidate keys are C, AB, AD (all 4 attributes are prime) ⇒ 3NF holds, but D → B violates BCNF."],
  [238, "Normalization", "Given R(A, B, C, D, E, H) and F = {A → E, C → D, E → DH}, what is the highest normal form of R?", [
    "1NF (key is ABC; A → E and C → D are partial dependencies!)",
    "2NF",
    "3NF",
    "BCNF"
  ], 0, "A, B, C never appear on any RHS ⇒ key is {A, B, C}. A → E and C → D depend on proper subsets of ABC ⇒ 1NF."],
  [239, "Normalization", "Given R(A, B, C, D, E, I) and F = {ACD → EBI, CE → AD}, what is the highest normal form of R?", [
    "1NF",
    "2NF",
    "3NF",
    "BCNF"
  ], 3, "Both ACD and CE close to R (all determinants are candidate keys) ⇒ BCNF!"],
  [240, "FDs & Keys", "Given R(B, F, D, H, I) and F = {B → HI, H → FD, BD → F}, what is {B, H}⁺?", [
    "{F, D, H, I}",
    "{B, F, D, H}",
    "{B, F, D, H, I}",
    "{B, F, H, I}"
  ], 2, "Start {B,H} → B→HI adds I; H→FD adds F,D ⇒ {B, F, D, H, I}."],
  [241, "FDs & Keys", "Given R(B, P, V, L, H) and F = {B → P, P → V, PV → B, B → L, H → B, L → H}, which attribute is NOT a candidate key?", [
    "L",
    "B",
    "H",
    "All three (L, B, and H) ARE candidate keys!"
  ], 3, "Cycle B → L → H → B and B → P → V means B⁺ = L⁺ = H⁺ = R — all three are keys!"],
  [242, "FDs & Keys", "Given R(C, A, M, I, Z) and F = {C → IZ, I → AM, CM → A}, what is {A, I, Z}⁺?", [
    "{C, A, M, I}",
    "{A, M, I, Z}",
    "{C, I, A, M}",
    "{Z, I, M, C}"
  ], 1, "Start {A,I,Z} → I→AM adds M ⇒ {A, M, I, Z} (C cannot be reached)."],
  [243, "Normalization", "Given R(C, F, O, A, K) and F = {C → AK, A → FO, CO → F}, what is the highest normal form of R?", [
    "1NF",
    "2NF (single-attribute key C ⇒ 2NF; transitive A → FO violates 3NF)",
    "3NF",
    "BCNF"
  ], 1, "C⁺ = CAKFO = R (sole key C ⇒ automatically 2NF); A → FO is transitive ⇒ 2NF."],
  [244, "FDs & Keys", "Given R(E, S, J, W, N) and F = {ES → JN, S → W, W → E}, which FD CANNOT be derived from F?", [
    "SJ → WN",
    "S → N",
    "ES → E",
    "EW → JN"
  ], 3, "S⁺ = {S,W,E,J,N} = R! So SJ→WN, S→N, and ES→E all hold; (EW)⁺ = {E,W} (no S!), so EW → JN CANNOT be derived!"],
  [245, "FDs & Keys", "Given R(F, B, K, C, I) and F = {FB → KI, B → C, C → F}, which FD CANNOT be derived from F?", [
    "FC → KI",
    "B → I",
    "BK → CI",
    "FB → F"
  ], 0, "B⁺ = {B,C,F,K,I} = R! So B→I, BK→CI, and FB→F all hold; (FC)⁺ = {F,C} (no B!), so FC → KI CANNOT be derived!"],
  [246, "Normalization", "Given R(G, M, V, N, H, P) and F = {G → M, G → N, G → H, G → P, M → V, NHP → M}, what is the highest normal form of R?", [
    "1NF",
    "2NF (single-attribute key G ⇒ 2NF; transitive M → V violates 3NF!)",
    "3NF",
    "BCNF"
  ], 1, "G⁺ = GMNHPV = R (sole key G ⇒ 2NF); M → V is transitive ⇒ 2NF."],
  [247, "FDs & Keys", "Given R(I, Q, N, C, H) and F = {IQ → NH, Q → C, C → I}, which FD CANNOT be derived from F?", [
    "QN → CH",
    "IC → NH",
    "IQ → I",
    "Q → H"
  ], 1, "Q⁺ = {Q,C,I,N,H} = R! So QN→CH, IQ→I, and Q→H all hold; (IC)⁺ = {I,C} (no Q!), so IC → NH CANNOT be derived!"],
  [248, "Normalization", "Given R(N, G, P, M) and F = {NGP → M, M → P}, what is the highest normal form of R?", [
    "1NF",
    "2NF",
    "3NF (keys are NGP and NGM; P is prime so M → P satisfies 3NF, but M is not a superkey so BCNF fails)",
    "BCNF"
  ], 2, "Candidate keys are {NGP} and {NGM}. Since P is prime, M → P obeys 3NF but violates BCNF."],
  [249, "FDs & Keys", "Given R(S, G, F, Y, N) and F = {S → G, G → F, GF → S, S → Y, S → N, N → S}, which attribute set is NOT a candidate key?", [
    "N",
    "GF (wait: G → F so G alone closes to R! Notice Y⁺ = {Y} is definitely NOT a key!)",
    "Y",
    "S"
  ], 2, "Y⁺ = {Y} cannot determine any other attribute, so Y is NOT a key (S⁺ = N⁺ = G⁺ = R; note GF is a superkey)."],
  [250, "SQL Queries", "SQL provides several built-in aggregate functions. Which of the following is NOT a valid SQL function?", [
    "MIN",
    "MAX",
    "COUNT",
    "Average (SQL uses AVG, not Average!)"
  ], 3, "SQL's average function is named AVG(), never Average()."]
];
