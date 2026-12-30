/* ==========================================================================
   Database Systems 10/10 Studio — Teacher's Final Review Guide Bank (60 EN MCQs)
   100% aligned with every line & yellow highlight in the 3-page "ÔN TẬP MÔN CƠ SỞ DỮ LIỆU" PDF
   ========================================================================== */

window.DB_Q_TEACHER = [
  // ================= CHAPTER 1: RDBMS vs NoSQL =================
  {
    id: "db_tg_01", ch: 0, kind: "theory", diff: "easy", hot: true,
    promptEn: "Which of the following lists contains ONLY Relational Database Management Systems (RDBMS)?",
    optionsEn: [
      "SQL Server, Oracle, MySQL, PostgreSQL",
      "MongoDB, Redis, Cassandra, Neo4j",
      "SQL Server, MongoDB, Cassandra, Oracle",
      "MySQL, Redis, Neo4j, SQLite"
    ],
    answer: 0,
    explainEn: "SQL Server, Oracle, MySQL, and PostgreSQL are all RDBMSs (table-based). MongoDB, Redis, Cassandra, and Neo4j are Non-relational (NoSQL) DBMSs.",
    ref: "Teacher Guide · Ch 1 (RDBMS vs NoSQL)"
  },
  {
    id: "db_tg_02", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which of the following is an example of a Non-relational (NoSQL) DBMS?",
    optionsEn: [
      "Microsoft SQL Server",
      "PostgreSQL",
      "MongoDB",
      "Oracle Database"
    ],
    answer: 2,
    explainEn: "MongoDB (document store), Redis (key-value), Cassandra (wide-column), and Neo4j (graph) are Non-relational (NoSQL) DBMSs.",
    ref: "Teacher Guide · Ch 1 (Non-relational DBMS)"
  },
  {
    id: "db_tg_03", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which pair correctly matches a NoSQL DBMS with its data model?",
    optionsEn: [
      "MongoDB — Document store; Neo4j — Graph database",
      "MySQL — Graph database; Redis — Relational table store",
      "Oracle — Key-value store; Cassandra — Relational table store",
      "PostgreSQL — Document-only store; SQLite — Graph database"
    ],
    answer: 0,
    explainEn: "Common Non-relational (NoSQL) DBMSs include MongoDB (document), Redis (key-value), Cassandra (column-family), and Neo4j (graph).",
    ref: "Teacher Guide · Ch 1 (Non-relational DBMS)"
  },
  {
    id: "db_tg_04", ch: 0, kind: "theory", diff: "easy", hot: true,
    promptEn: "In the database design process, which modeling level does the Entity-Relationship Model (ERM) belong to, and which level does the Relational Model belong to?",
    optionsEn: [
      "ERM = Physical; Relational Model = Conceptual",
      "ERM = Conceptual; Relational Model = Logical",
      "ERM = Logical; Relational Model = Physical",
      "Both ERM and Relational Model belong only to the Physical level"
    ],
    answer: 1,
    explainEn: "Teacher Guide Ch 2.I.b: ERM is used for Conceptual design (DBMS-independent), whereas the Relational Model is used for Logical design.",
    ref: "Teacher Guide · Ch 2.I.a–b (Design Process)"
  },

  // ================= CHAPTER 2.I: ER/EER, SYMBOLS, ATTRIBUTES & RELATIONAL TERMS =================
  {
    id: "db_tg_05", ch: 0, kind: "theory", diff: "easy", hot: true,
    promptEn: "In relational database terminology, which equivalence is completely correct?",
    optionsEn: [
      "Relation = Row; Tuple = Column; Attribute = Table",
      "Relation = Table; Tuple = Row (Record); Domain = Set of allowed values",
      "Relation = Schema; Tuple = Primary Key; Domain = Foreign Key",
      "Relation = Column; Tuple = Table; Attribute = Row"
    ],
    answer: 1,
    explainEn: "Formal relational mapping: Relation = Table, Tuple = Record = Row, Attribute = Column, and Domain = Set of permissible atomic values.",
    ref: "Teacher Guide · Ch 2.I.c (Relational Terminology)"
  },
  {
    id: "db_tg_06", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "What is the difference between a Relation Schema and a Relational Database Schema?",
    optionsEn: [
      "A Relation Schema describes one table's name and attributes; a Relational Database Schema is the collection of all relation schemas (and integrity constraints) in the database",
      "A Relation Schema stores actual data rows; a Relational Database Schema stores SQL queries",
      "A Relation Schema is physical storage; a Relational Database Schema is an ERD diagram",
      "There is no difference; both refer to a single tuple"
    ],
    answer: 0,
    explainEn: "A Relation Schema defines one relation, e.g., Branch(branchNo, street, city). A Relational Database Schema is the set of all relation schemas in the database.",
    ref: "Teacher Guide · Ch 2.I.c (Relation vs Database Schema)"
  },
  {
    id: "db_tg_07", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "In Chen's ERD notation, how are a Weak Entity and its Identifying Relationship represented?",
    optionsEn: [
      "Single rectangle and single diamond",
      "Double rectangle and double diamond",
      "Dashed oval and double oval",
      "Circle with 'd' and double line"
    ],
    answer: 1,
    explainEn: "Yellow highlight in Teacher Guide: In Chen ERD notation, a Weak Entity is drawn as a DOUBLE rectangle and its Identifying Relationship as a DOUBLE diamond.",
    ref: "Teacher Guide · Ch 2.I.d (ERD Symbols)"
  },
  {
    id: "db_tg_08", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "In Chen's ERD notation, which symbol pair correctly represents a Multivalued Attribute and a Derived Attribute?",
    optionsEn: [
      "Multivalued = Double oval; Derived = Dashed oval",
      "Multivalued = Dashed oval; Derived = Double oval",
      "Multivalued = Single rectangle; Derived = Double rectangle",
      "Multivalued = Underlined oval; Derived = Diamond"
    ],
    answer: 0,
    explainEn: "In ERD symbols: a Double oval (or {} / *) denotes a Multivalued attribute (e.g., Phone, Skills), and a Dashed oval denotes a Derived attribute (e.g., Age from BirthDate).",
    ref: "Teacher Guide · Ch 2.I.d & h (ERD Symbols & Attributes)"
  },
  {
    id: "db_tg_09", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "In Crow's Foot ERD notation, what do a circle ('O') and a short vertical bar ('|') next to an entity indicate?",
    optionsEn: [
      "Circle ('O') = Optional participation (min 0); Vertical bar ('|') = Mandatory participation (min 1)",
      "Circle ('O') = Mandatory (min 1); Vertical bar ('|') = Optional (min 0)",
      "Circle ('O') = Many; Vertical bar ('|') = Weak entity",
      "Circle ('O') = Derived attribute; Vertical bar ('|') = Foreign key"
    ],
    answer: 0,
    explainEn: "In Crow's Foot notation, 'O' means minimum cardinality 0 (optional), '|' means 1 (mandatory), and the crow's foot '<' means many.",
    ref: "Teacher Guide · Ch 2.I.d (ERD Symbols)"
  },
  {
    id: "db_tg_10", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "What is a Ternary relationship in an ER diagram, and how many tables does mapping it (with 3 strong entities) produce?",
    optionsEn: [
      "A relationship among 3 entity types; mapping produces 4 tables (3 entity tables + 1 associative table)",
      "A relationship between 2 entity types with 3 attributes; mapping produces 2 tables",
      "A recursive relationship on 1 entity type; mapping produces 1 table",
      "A relationship among 3 entity types; mapping produces 3 tables"
    ],
    answer: 0,
    explainEn: "A ternary (degree 3) relationship connects 3 entity types. By Step 8 (n-ary mapping), it produces n + 1 = 3 + 1 = 4 tables.",
    ref: "Teacher Guide · Ch 2.I.d & f (Ternary & Mapping)"
  },
  {
    id: "db_tg_11", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "In Enhanced ER (EERM), what does a double line from a supertype to a circle containing 'o' mean?",
    optionsEn: [
      "Total completeness and Overlapping subtypes (every supertype instance must belong to at least one subtype, and may belong to multiple subtypes)",
      "Partial completeness and Disjoint subtypes (at most one subtype, optional)",
      "Total completeness and Disjoint subtypes (must belong to exactly one subtype)",
      "Partial completeness and Overlapping subtypes"
    ],
    answer: 0,
    explainEn: "Double line = Total specialization (mandatory ≥ 1 subtype); circle 'o' = Overlapping (may belong to more than one subtype simultaneously).",
    ref: "Teacher Guide · Ch 2.I.e (EERM Concepts)"
  },
  {
    id: "db_tg_12", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which attribute classification correctly matches: (1) Address broken into Street, City, Zip; (2) Age computed from BirthDate; (3) Cannot be left NULL?",
    optionsEn: [
      "(1) Composite attribute, (2) Derived attribute, (3) Required attribute",
      "(1) Multivalued attribute, (2) Stored attribute, (3) Optional attribute",
      "(1) Simple attribute, (2) Derived attribute, (3) Stored attribute",
      "(1) Composite attribute, (2) Multivalued attribute, (3) Optional attribute"
    ],
    answer: 0,
    explainEn: "Composite = divisible into sub-parts (Address); Derived = calculated from a Stored attribute (Age from BirthDate); Required = must always have a non-NULL value.",
    ref: "Teacher Guide · Ch 2.I.h (Attribute Types)"
  },
  {
    id: "db_tg_13", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "How is a Stored attribute different from a Derived attribute in ER modeling?",
    optionsEn: [
      "A Stored attribute is physically saved in the database (e.g., DateOfBirth), while a Derived attribute is computed on demand from stored attributes (e.g., Age)",
      "A Stored attribute can hold multiple values, while a Derived attribute is always a primary key",
      "A Derived attribute is saved on disk, while a Stored attribute is never saved",
      "Both terms are synonyms for Composite attributes"
    ],
    answer: 0,
    explainEn: "Stored attributes (e.g., BirthDate, DateHired) are physically stored; Derived attributes (e.g., Age, YearsEmployed) are calculated from stored attributes.",
    ref: "Teacher Guide · Ch 2.I.h (Stored vs Derived)"
  },
  {
    id: "db_tg_14", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "How is a Recursive (Unary) 1:N relationship (e.g., Employee manages Employee) mapped to the Relational Model?",
    optionsEn: [
      "Keep 1 table and add a self-referencing Foreign Key column (e.g., ManagerID) referencing the table's own Primary Key",
      "Create 2 tables with a bridge table containing two foreign keys",
      "Create 3 tables with a composite primary key",
      "Recursive relationships cannot be represented in the Relational Model"
    ],
    answer: 0,
    explainEn: "Step 6 Recursive mapping: 1:1 and 1:N recursive relationships stay in 1 table with a role-named self-referencing FK. Only M:N recursive needs a 2nd bridge table.",
    ref: "Teacher Guide · Ch 2.I.f & i (Recursive Mapping)"
  },
  {
    id: "db_tg_15", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "If relation R has 5 tuples and 4 attributes, and relation S has 6 tuples and 3 attributes, what are the cardinality (rows) and degree (columns) of the Cartesian product R × S?",
    optionsEn: [
      "Cardinality = 11 rows, Degree = 12 columns",
      "Cardinality = 30 rows, Degree = 7 columns",
      "Cardinality = 30 rows, Degree = 12 columns",
      "Cardinality = 11 rows, Degree = 7 columns"
    ],
    answer: 1,
    explainEn: "Cartesian Product R × S has |R| × |S| = 5 × 6 = 30 rows (cardinality) and deg(R) + deg(S) = 4 + 3 = 7 columns (degree).",
    ref: "Teacher Guide · Ch 2.I.i (Cardinality & Cartesian Product)"
  },
  {
    id: "db_tg_16", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "In database design, what is the role of a 'Constraint'?",
    optionsEn: [
      "A rule restricting allowable data values and relationships to preserve database integrity and consistency",
      "A command used exclusively to delete rows faster",
      "A graphical icon used only for derived attributes",
      "A backup file created by SQL Server"
    ],
    answer: 0,
    explainEn: "Constraints (Domain/CHECK, Entity Integrity/PK, Referential Integrity/FK, UNIQUE, NOT NULL, Cardinality) enforce valid data and consistency.",
    ref: "Teacher Guide · Ch 2.I.g (Constraints)"
  },

  // ================= CHAPTER 2.II: RELATIONAL ALGEBRA (HIGHLIGHTED: MANY QUESTIONS!) =================
  {
    id: "db_tg_17", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which statement accurately classifies Relational Algebra compared to SQL?",
    optionsEn: [
      "Relational Algebra is a procedural query language, whereas SQL is a nonprocedural (declarative) language",
      "Relational Algebra is a nonprocedural language, whereas SQL is a procedural language",
      "Both Relational Algebra and SQL are procedural languages",
      "Relational Algebra is a Data Control Language (DCL)"
    ],
    answer: 0,
    explainEn: "Directly from Teacher Guide Ch 2.II: 'Relational algebra is a procedural query language' (specifies the sequence of operations), whereas SQL is nonprocedural.",
    ref: "Teacher Guide · Ch 2.II (Procedural Query Language)"
  },
  {
    id: "db_tg_18", ch: 0, kind: "theory", diff: "easy", hot: true,
    promptEn: "In the Relational Algebra selection expression σ_p(r), what is 'p' called?",
    optionsEn: [
      "The projection list",
      "The selection predicate (selection condition)",
      "The relation schema",
      "The rename alias"
    ],
    answer: 1,
    explainEn: "Directly from Teacher Guide Ch 2.II: In σ_p(r), 'p' is called the selection predicate (selection condition) used to filter tuples.",
    ref: "Teacher Guide · Ch 2.II (Selection Predicate)"
  },
  {
    id: "db_tg_19", ch: 0, kind: "theory", diff: "easy", hot: true,
    promptEn: "Which set of Relational Algebra symbols correctly matches Selection, Projection, Rename, and Natural Join?",
    optionsEn: [
      "Selection = σ, Projection = π, Rename = ρ, Natural Join = ⋈",
      "Selection = π, Projection = σ, Rename = ÷, Natural Join = ×",
      "Selection = ρ, Projection = σ, Rename = π, Natural Join = ∪",
      "Selection = σ, Projection = ⋈, Rename = −, Natural Join = π"
    ],
    answer: 0,
    explainEn: "Yellow highlight in Teacher Guide: Memorize all Relational Algebra symbols: σ (Select), π (Project), ρ (Rename), ⋈ (Natural Join), × (Cartesian), ÷ (Division).",
    ref: "Teacher Guide · Ch 2.II (Algebra Symbols)"
  },
  {
    id: "db_tg_20", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "What does the Rename operation ρ_{x(A1, A2, ..., An)}(E) do in Relational Algebra?",
    optionsEn: [
      "Returns the result of expression E under the new relation name x with its attributes renamed to A1, A2, ..., An",
      "Deletes attributes A1..An from relation E permanently on disk",
      "Sorts the tuples of E alphabetically by A1",
      "Computes the Cartesian product of x and E"
    ],
    answer: 0,
    explainEn: "The Rename operator (ρ) assigns a new name to a relation and/or its attributes — essential for self-joins (joining a relation with itself).",
    ref: "Teacher Guide · Ch 2.II (Rename Operation)"
  },
  {
    id: "db_tg_21", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "How does Natural Join (R ⋈ S) differ from Cartesian Product (R × S)?",
    optionsEn: [
      "Natural Join matches tuples with equal values on all identically named common attributes and keeps only ONE copy of each common attribute",
      "Natural Join keeps duplicate copies of all common attributes in the output",
      "Natural Join preserves unmatched rows by filling them with NULLs",
      "Natural Join requires R and S to be union-compatible"
    ],
    answer: 0,
    explainEn: "Natural Join (⋈) automatically equates all attributes with identical names in R and S and eliminates duplicate join columns.",
    ref: "Teacher Guide · Ch 2.II (Natural Join)"
  },
  {
    id: "db_tg_22", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which Relational Algebra operators are UNARY (operate on a single relation)?",
    optionsEn: [
      "Selection (σ), Projection (π), and Rename (ρ)",
      "Union (∪), Intersection (∩), and Difference (−)",
      "Cartesian Product (×), Natural Join (⋈), and Division (÷)",
      "Left Outer Join (⟕), Right Outer Join (⟖), and Full Outer Join (⟗)"
    ],
    answer: 0,
    explainEn: "Teacher Guide vocabulary: 'Unary' = single-operand operator. The 3 unary Relational Algebra operators are σ (Select), π (Project), and ρ (Rename).",
    ref: "Teacher Guide · Ch 2.II & Ch 3 (Unary Operators)"
  },
  {
    id: "db_tg_23", ch: 0, kind: "theory", diff: "hard", hot: true,
    promptEn: "What is the operator PRECEDENCE rule in Relational Algebra expressions without parentheses?",
    optionsEn: [
      "Unary operators (σ, π, ρ) have HIGHER precedence than binary operators (×, ⋈, ∪, ∩, −)",
      "Binary set operators (∪, −) have higher precedence than Selection (σ)",
      "Cartesian Product (×) has higher precedence than Projection (π)",
      "All Relational Algebra operators have identical precedence and evaluate right-to-left"
    ],
    answer: 0,
    explainEn: "Teacher Guide vocabulary: 'precedence' = order/priority. Unary operators (σ, π, ρ) always bind tighter (higher precedence) than binary operators.",
    ref: "Teacher Guide · Ch 2.II & Ch 3 (Precedence)"
  },
  {
    id: "db_tg_24", ch: 0, kind: "code", diff: "medium", hot: true,
    promptEn: "In Relational Algebra, what happens when two relations R and S with NO common attribute names are combined with Natural Join (R ⋈ S)?",
    optionsEn: [
      "It produces the Cartesian Product R × S",
      "It always produces an empty relation",
      "It produces a syntax error",
      "It returns only the tuples of R"
    ],
    answer: 0,
    explainEn: "When R and S share no identically named attributes, the Natural Join condition is vacuously true for every pair, yielding R × S.",
    ref: "Teacher Guide · Ch 2.II (Natural Join Edge Case)"
  },
  {
    id: "db_tg_25", ch: 0, kind: "code", diff: "medium", hot: true,
    promptEn: "Which Relational Algebra expression selects all employees in department 'IT' with salary > 2000 and returns only their unique names?",
    optionsEn: [
      "π_Name(σ_{Dept='IT' ∧ Salary>2000}(Employee))",
      "σ_Name(π_{Dept='IT' ∧ Salary>2000}(Employee))",
      "ρ_Name(σ_{Dept='IT' ∨ Salary>2000}(Employee))",
      "π_{Dept='IT'}(Employee) ⋈ σ_{Salary>2000}(Employee)"
    ],
    answer: 0,
    explainEn: "First filter rows with Selection σ using the predicate (Dept='IT' ∧ Salary>2000), then extract the Name column with Projection π (which automatically eliminates duplicates).",
    ref: "Teacher Guide · Ch 2.II (Selection & Projection)"
  },
  {
    id: "db_tg_26", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which Relational Algebra operator matches the symbol ⟕, and what does it keep?",
    optionsEn: [
      "Left Outer Join — keeps all tuples from the left relation, padding unmatched right attributes with NULL",
      "Right Outer Join — keeps all tuples from the right relation",
      "Full Outer Join — keeps all tuples from both relations",
      "Inner Join — discards all unmatched tuples"
    ],
    answer: 0,
    explainEn: "Outer Join symbols: ⟕ = Left Outer Join, ⟖ = Right Outer Join, ⟗ = Full Outer Join.",
    ref: "Teacher Guide · Ch 2.II (Outer Join Symbols)"
  },

  // ================= CHAPTER 3: ARMSTRONG, KEYS, CLOSURE, VOCABULARY & 1NF-BCNF =================
  {
    id: "db_tg_27", ch: 0, kind: "theory", diff: "easy", hot: true,
    promptEn: "Which of the following is Armstrong's Reflexivity axiom (trivial functional dependency)?",
    optionsEn: [
      "If Y ⊆ X, then X → Y",
      "If X → Y, then XZ → YZ",
      "If X → Y and Y → Z, then X → Z",
      "If X → Y and X → Z, then X → YZ"
    ],
    answer: 0,
    explainEn: "Armstrong's 3 basic axioms: Reflexivity (Y ⊆ X ⇒ X → Y), Augmentation (X → Y ⇒ XZ → YZ), and Transitivity (X → Y ∧ Y → Z ⇒ X → Z).",
    ref: "Teacher Guide · Ch 3.III (Armstrong's Axioms)"
  },
  {
    id: "db_tg_28", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "What is the exact meaning of the Functional Dependency A → B?",
    optionsEn: [
      "Each value of A is associated with AT MOST ONE (exactly one) value of B in any valid relation instance",
      "Each value of B determines a unique value of A",
      "A and B must have identical data types",
      "A must always be the Primary Key of the table"
    ],
    answer: 0,
    explainEn: "Teacher Guide Ch 3.IV: A → B means one value of A corresponds to only one value of B (if t1[A] = t2[A], then t1[B] = t2[B]).",
    ref: "Teacher Guide · Ch 3.IV (Functional Dependency)"
  },
  {
    id: "db_tg_29", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "According to the Foreign Key integrity rule, every non-NULL foreign key value in a referencing relation must match an existing value of what in the referenced relation?",
    optionsEn: [
      "A Candidate Key (Primary Key) or a UNIQUE key in the referenced relation",
      "Any non-key text column in the referenced relation",
      "Only a composite attribute in the referenced relation",
      "A derived attribute in the same relation"
    ],
    answer: 0,
    explainEn: "Directly from Teacher Guide Ch 3.V: A non-NULL Foreign Key value must match a value of the referenced Candidate Key (Primary Key) or UNIQUE key.",
    ref: "Teacher Guide · Ch 3.V (Foreign Key Constraint)"
  },
  {
    id: "db_tg_30", ch: 0, kind: "theory", diff: "easy", hot: true,
    promptEn: "How many Primary Keys and how many Foreign Keys can a single relational table have?",
    optionsEn: [
      "At most ONE Primary Key (1), and ZERO OR MORE Foreign Keys (n)",
      "Multiple Primary Keys (n), and at most ONE Foreign Key (1)",
      "Exactly ONE Primary Key and exactly ONE Foreign Key",
      "Zero Primary Keys and at most two Foreign Keys"
    ],
    answer: 0,
    explainEn: "Teacher Guide Ch 3.V: Primary key (1) per table; Foreign key (n) — a table can have 0, 1, or many foreign keys.",
    ref: "Teacher Guide · Ch 3.V (Keys Count)"
  },
  {
    id: "db_tg_31", ch: 0, kind: "theory", diff: "easy", hot: true,
    promptEn: "In English database exam questions, what do the verbs 'eliminate' and 'reduce' mean in the context of normalization?",
    optionsEn: [
      "Eliminate = completely remove (e.g., eliminate anomalies/duplication); Reduce = decrease/minimize (e.g., reduce redundant data)",
      "Eliminate = duplicate; Reduce = combine two tables",
      "Eliminate = sort rows; Reduce = rename columns",
      "Eliminate = grant privileges; Reduce = rollback transactions"
    ],
    answer: 0,
    explainEn: "Teacher Guide vocabulary checklist: Eliminate = remove completely; reduces = decreases; duplication = repeating copies; redundant data = unnecessary repeated data.",
    ref: "Teacher Guide · Ch 3.V (Exam English Vocabulary)"
  },
  {
    id: "db_tg_32", ch: 0, kind: "theory", diff: "easy", hot: true,
    promptEn: "In English database exam phrasing, what does 'identical' mean (e.g., 'two tuples with identical values on X')?",
    optionsEn: [
      "Exactly the same / equal in every respect",
      "Completely different / disjoint",
      "Partially overlapping",
      "Greater than or equal to"
    ],
    answer: 0,
    explainEn: "Teacher Guide vocabulary checklist: identical = exactly the same; term = technical expression/word; Unary = single-operand; precedence = priority/order.",
    ref: "Teacher Guide · Ch 3.V (Exam English Vocabulary)"
  },
  {
    id: "db_tg_33", ch: 0, kind: "code", diff: "hard", hot: true,
    promptEn: "Given R(A, B, C, D, E) whose ONLY candidate keys are {AB} and {BC}. If the functional dependency A → D holds, which normal form is IMMEDIATELY violated?",
    optionsEn: [
      "2NF (partial dependency, because D is a non-prime attribute depending on proper subset A of candidate key AB)",
      "1NF (multivalued attribute)",
      "Only BCNF (it still satisfies 2NF and 3NF)",
      "None — R is in BCNF"
    ],
    answer: 0,
    explainEn: "Exact example from Teacher Guide page 2! Prime attributes = {A, B, C}; Non-prime attributes = {D, E}. Since A is a proper subset of candidate key AB and D is non-prime, A → D is a partial dependency violating 2NF.",
    ref: "Teacher Guide · Ch 3.VI (Exact 2NF Example)"
  },
  {
    id: "db_tg_34", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which formal condition is an equivalent definition of Third Normal Form (3NF)?",
    optionsEn: [
      "For every non-trivial FD X → A, EITHER X is a superkey OR A is a prime attribute (part of a candidate key)",
      "For every non-trivial FD X → A, BOTH X and A must be non-prime attributes",
      "For every non-trivial FD X → A, X must be a proper subset of a candidate key",
      "For every non-trivial FD X → A, A must be a non-prime attribute"
    ],
    answer: 0,
    explainEn: "Yellow highlight in Teacher Guide page 2: 3NF holds iff for every non-trivial X → A, X is a superkey OR A is a prime attribute.",
    ref: "Teacher Guide · Ch 3.VI (Formal 3NF Definition)"
  },
  {
    id: "db_tg_35", ch: 0, kind: "code", diff: "hard", hot: true,
    promptEn: "Given relation R(A, B, C, D, E, F) and F = {AB → C, C → D, D → E, CE → F}. To test whether AB → EF holds under F, what should you do?",
    optionsEn: [
      "Compute the attribute closure (AB)⁺ = {A, B, C, D, E, F}; because {E, F} ⊆ (AB)⁺, AB → EF HOLDS",
      "Compute (EF)⁺ and check if it contains AB",
      "Split AB → C into A → C and B → C",
      "Check whether E and F appear on the left-hand side of F"
    ],
    answer: 0,
    explainEn: "Yellow highlight in Teacher Guide page 2: To check if AB → EF holds, compute closure (AB)⁺. Here (AB)⁺ = {A,B,C,D,E,F}, which contains EF, so AB → EF is satisfied!",
    ref: "Teacher Guide · Ch 3.VI (Closure Membership Test)"
  },
  {
    id: "db_tg_36", ch: 0, kind: "code", diff: "hard", hot: true,
    promptEn: "Using the candidate-key algorithm with L = R − P (attributes never on the right side of F) and M = T ∩ P (attributes on both sides): if L⁺ = R, how many candidate keys does R have?",
    optionsEn: [
      "EXACTLY ONE candidate key, which is L = (R − P)",
      "At least two candidate keys",
      "Zero candidate keys",
      "2^|M| candidate keys"
    ],
    answer: 0,
    explainEn: "Yellow highlight in Teacher Guide page 2: If (R − P)⁺ = R, then R has ONLY ONE candidate key, namely (R − P). Otherwise, combine (R − P) with subsets of (T ∩ P).",
    ref: "Teacher Guide · Ch 3.VI (Single Candidate Key Lemma)"
  },
  {
    id: "db_tg_37", ch: 0, kind: "code", diff: "hard", hot: true,
    promptEn: "Given R(A, B, C, D) and F = {A → B, B → C, C → D}. What is the ONLY candidate key and what is the highest normal form of R?",
    optionsEn: [
      "Candidate key: A; Highest normal form: 2NF (violates 3NF because of transitive dependency B → C and C → D)",
      "Candidate key: A; Highest normal form: BCNF",
      "Candidate key: AB; Highest normal form: 1NF",
      "Candidate keys: A, B; Highest normal form: 3NF"
    ],
    answer: 0,
    explainEn: "L = R − P = {A}; A⁺ = {A,B,C,D} = R ⇒ single candidate key A (auto 2NF). Non-prime B → C (and C → D) is a transitive dependency ⇒ fails 3NF, so highest NF is 2NF.",
    ref: "Teacher Guide · Ch 3.VI (Keys & Normal Form)"
  },
  {
    id: "db_tg_38", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "Why must you ALWAYS find ALL candidate keys before determining the highest normal form (2NF / 3NF / BCNF) of a relation?",
    optionsEn: [
      "Because an attribute belonging to ANY candidate key is a prime attribute, which directly determines whether an FD violates 2NF, 3NF, or only BCNF",
      "Because 1NF cannot be checked without knowing all candidate keys",
      "Because SQL Server requires every table to declare all candidate keys as primary keys",
      "Because Armstrong's axioms only work when there is one key"
    ],
    answer: 0,
    explainEn: "Yellow highlight in Teacher Guide page 2: You MUST find ALL candidate keys first so you correctly identify every prime vs. non-prime attribute.",
    ref: "Teacher Guide · Ch 3.VI (Find All Keys First)"
  },
  {
    id: "db_tg_39", ch: 0, kind: "theory", diff: "easy", hot: true,
    promptEn: "Which update anomaly occurs when deleting the last student enrolled in a course also accidentally removes the course's title and credit hours from the database?",
    optionsEn: [
      "Insertion anomaly",
      "Deletion anomaly",
      "Modification anomaly",
      "Concurrency anomaly"
    ],
    answer: 1,
    explainEn: "Deletion anomaly: removing a row causes unintended loss of other valuable facts stored only in that row.",
    ref: "Teacher Guide · Ch 3.VI (Update Anomalies)"
  },
  {
    id: "db_tg_40", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "What is the exact condition for a relation to be in Boyce-Codd Normal Form (BCNF)?",
    optionsEn: [
      "For every non-trivial functional dependency X → Y, the determinant X must be a superkey (candidate key)",
      "Every non-key attribute must depend on at least one other non-key attribute",
      "The table must have at least two candidate keys",
      "Every column must allow NULL values"
    ],
    answer: 0,
    explainEn: "BCNF requires every determinant X in a non-trivial FD X → Y to be a superkey (or candidate key as phrased in the VKU slides).",
    ref: "Teacher Guide · Ch 3.VI (BCNF)"
  },

  // ================= CHAPTER 4: SQL DDL, BLOB, REFERENCING, DML, COMMENTS, VIEWS, FUNCTIONS, CASCADE, TRANSACTION =================
  {
    id: "db_tg_41", ch: 0, kind: "code", diff: "medium", hot: true,
    promptEn: "Which DDL statement correctly adds a new column 'Email' (VARCHAR(100)) to an EXISTING table named 'Student'?",
    optionsEn: [
      "ALTER TABLE Student ADD Email VARCHAR(100);",
      "UPDATE TABLE Student ADD COLUMN Email VARCHAR(100);",
      "INSERT INTO Student COLUMN Email VARCHAR(100);",
      "CREATE COLUMN Email VARCHAR(100) ON Student;"
    ],
    answer: 0,
    explainEn: "Yellow highlight in Teacher Guide page 2: Structural modifications start with ALTER TABLE. Adding a column to an existing table uses ALTER TABLE table_name ADD col_name datatype.",
    ref: "Teacher Guide · Ch 4.VII.1 (ALTER TABLE Add Column)"
  },
  {
    id: "db_tg_42", ch: 0, kind: "code", diff: "medium", hot: true,
    promptEn: "Which SQL Server DDL statement correctly removes an existing column 'Fax' from table 'Customer'?",
    optionsEn: [
      "ALTER TABLE Customer DROP COLUMN Fax;",
      "DELETE COLUMN Fax FROM Customer;",
      "DROP Fax FROM Customer;",
      "TRUNCATE COLUMN Fax ON Customer;"
    ],
    answer: 0,
    explainEn: "Removing a column from an existing table uses DDL syntax: ALTER TABLE table_name DROP COLUMN column_name.",
    ref: "Teacher Guide · Ch 4.VII.1 (ALTER TABLE Drop Column)"
  },
  {
    id: "db_tg_43", ch: 0, kind: "code", diff: "medium", hot: true,
    promptEn: "Which DDL statement adds a CHECK constraint ensuring 'Age' in table 'Student' is at least 18?",
    optionsEn: [
      "ALTER TABLE Student ADD CONSTRAINT CHK_Age CHECK (Age >= 18);",
      "UPDATE Student SET CHECK (Age >= 18);",
      "CREATE CHECK Age >= 18 ON Student;",
      "SELECT CHECK (Age >= 18) FROM Student;"
    ],
    answer: 0,
    explainEn: "Adding a CHECK constraint to an existing table uses ALTER TABLE ... ADD CONSTRAINT name CHECK (condition).",
    ref: "Teacher Guide · Ch 4.VII.1 (CHECK Constraint)"
  },
  {
    id: "db_tg_44", ch: 0, kind: "theory", diff: "hard", hot: true,
    promptEn: "What is the SQL data type BLOB (Binary Large Object) used for, and how does Microsoft SQL Server handle it?",
    optionsEn: [
      "Stores large raw binary data (images, audio, video, PDFs, encrypted/serialized objects); SQL Server does NOT use the standard keyword 'BLOB' (it uses VARBINARY(MAX) instead)",
      "Stores short Unicode strings only; SQL Server requires the keyword BLOB(255)",
      "Stores decimal currency numbers; SQL Server uses BLOB as the default integer type",
      "Stores date and time values with time zones"
    ],
    answer: 0,
    explainEn: "Yellow highlight in Teacher Guide page 3! BLOB (Binary Large Object) stores large raw binary objects (images, audio, video, PDFs). SQL Server does NOT use the standard name BLOB (uses VARBINARY(MAX)).",
    ref: "Teacher Guide · Ch 4.VII.1.d (BLOB & SQL Server)"
  },
  {
    id: "db_tg_45", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "Suppose table Order(OrderID, CustID) has a Foreign Key CustID pointing to Customer(CustID). Which table is the 'Referencing Relation' and which is the 'Referenced Relation'?",
    optionsEn: [
      "Order is the Referencing Relation (child/FK table); Customer is the Referenced Relation (parent/PK table)",
      "Customer is the Referencing Relation; Order is the Referenced Relation",
      "Both Order and Customer are Referenced Relations",
      "Neither term applies to Foreign Key relationships"
    ],
    answer: 0,
    explainEn: "Teacher Guide Ch 4.VII.1.f: The table containing the FOREIGN KEY is the Referencing Relation (child); the table whose PK/UNIQUE key is pointed to is the Referenced Relation (parent).",
    ref: "Teacher Guide · Ch 4.VII.1.f (Referencing vs Referenced)"
  },
  {
    id: "db_tg_46", ch: 0, kind: "code", diff: "medium", hot: true,
    promptEn: "Which of the following DML statements has completely valid SQL syntax to update a product's price?",
    optionsEn: [
      "UPDATE Product SET P_Price = 99.50 WHERE P_Code = 'P01';",
      "UPDATE TABLE Product CHANGE P_Price = 99.50 WHERE P_Code = 'P01';",
      "MODIFY Product SET P_Price = 99.50 WHERE P_Code = 'P01';",
      "ALTER Product SET P_Price = 99.50 WHERE P_Code = 'P01';"
    ],
    answer: 0,
    explainEn: "Yellow highlight in Teacher Guide page 3: Memorize exact DML syntax: INSERT INTO T(cols) VALUES(...), UPDATE T SET col=val WHERE cond, DELETE FROM T WHERE cond.",
    ref: "Teacher Guide · Ch 4.VII.2 (DML Syntax)"
  },
  {
    id: "db_tg_47", ch: 0, kind: "code", diff: "easy", hot: true,
    promptEn: "Which DML syntax correctly inserts a new row into table Dept(DeptID, DeptName)?",
    optionsEn: [
      "INSERT INTO Dept (DeptID, DeptName) VALUES ('D01', 'Computer Science');",
      "INSERT Dept VALUES TO ('D01', 'Computer Science');",
      "ADD INTO Dept (DeptID, DeptName) VALUES ('D01', 'Computer Science');",
      "UPDATE INTO Dept VALUES ('D01', 'Computer Science');"
    ],
    answer: 0,
    explainEn: "Standard SQL INSERT syntax is INSERT INTO table_name (col1, col2) VALUES (val1, val2).",
    ref: "Teacher Guide · Ch 4.VII.2 (DML INSERT Syntax)"
  },
  {
    id: "db_tg_48", ch: 0, kind: "code", diff: "easy", hot: true,
    promptEn: "How do you write a single-line comment and a multi-line comment in standard SQL / SQL Server?",
    optionsEn: [
      "Single-line: -- comment   |   Multi-line: /* comment */",
      "Single-line: // comment   |   Multi-line: <!-- comment -->",
      "Single-line: # comment    |   Multi-line: ''' comment '''",
      "Single-line: % comment    |   Multi-line: { comment }"
    ],
    answer: 0,
    explainEn: "Teacher Guide Ch 4.VII.3 ('Comment in SQL?'): Standard SQL & SQL Server use double hyphens (--) for single-line comments and /* ... */ for multi-line block comments.",
    ref: "Teacher Guide · Ch 4.VII.3 (Comments in SQL)"
  },
  {
    id: "db_tg_49", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "How does 'TRUNCATE TABLE Employee;' compare to 'DELETE FROM Employee;' (without WHERE)?",
    optionsEn: [
      "Both remove all rows while keeping the table structure, but TRUNCATE is DDL (faster, cannot use WHERE, cannot be rolled back in standard usage)",
      "TRUNCATE deletes the table structure itself just like DROP TABLE",
      "TRUNCATE supports a WHERE clause to remove specific rows",
      "DELETE removes the table schema permanently"
    ],
    answer: 0,
    explainEn: "Teacher Guide Ch 4.VII.4: TRUNCATE TABLE removes all rows like DELETE without WHERE, but it is a DDL command (no WHERE, faster, resets identity, blocked by active FKs).",
    ref: "Teacher Guide · Ch 4.VII.4 (TRUNCATE vs DELETE)"
  },
  {
    id: "db_tg_50", ch: 0, kind: "theory", diff: "easy", hot: true,
    promptEn: "In SQL transaction control, what does the ROLLBACK command do?",
    optionsEn: [
      "Undoes all uncommitted DML changes since the start of the transaction (restoring the previous consistent state)",
      "Permanently saves all changes to disk",
      "Grants SELECT permission to another user",
      "Deletes a table's primary key constraint"
    ],
    answer: 0,
    explainEn: "Teacher Guide Ch 4.VII.5.a: ROLLBACK = undo uncommitted changes; COMMIT = make changes permanent.",
    ref: "Teacher Guide · Ch 4.VII.5 (ROLLBACK = Undo)"
  },
  {
    id: "db_tg_51", ch: 0, kind: "theory", diff: "easy", hot: true,
    promptEn: "Which SQL clause is most typically required when a query question asks for a total, average, or count 'by each' department or 'for each' customer?",
    optionsEn: [
      "GROUP BY",
      "ORDER BY",
      "DISTINCT",
      "TRUNCATE"
    ],
    answer: 0,
    explainEn: "Teacher Guide Ch 4.VII.7: The phrase 'by each' / 'for each' in an English query prompt strongly signals using GROUP BY (often with HAVING to filter groups).",
    ref: "Teacher Guide · Ch 4.VII.7 ('by each' → GROUP BY)"
  },
  {
    id: "db_tg_52", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which of the following is TRUE about a SQL VIEW?",
    optionsEn: [
      "A View is a virtual table defined by a stored SELECT query; it simplifies complex queries, improves security by hiding columns, and requires minimal extra storage",
      "A View physically duplicates all base table rows on disk",
      "Every View can always accept INSERT, UPDATE, and DELETE statements without restriction",
      "Dropping a View automatically drops all underlying base tables"
    ],
    answer: 0,
    explainEn: "Yellow highlight in Teacher Guide Ch 4.VII.8: A View is a virtual table based on a SELECT query. Advantages: simplify queries, security, minimal storage, data independence. Disadvantages: recreation overhead and not always updatable.",
    ref: "Teacher Guide · Ch 4.VII.8 (View Theory)"
  },
  {
    id: "db_tg_53", ch: 0, kind: "code", diff: "hard", hot: true,
    promptEn: "A view is created as: CREATE VIEW ExpensiveProd AS SELECT P_Code, P_Price FROM Product WHERE P_Price > 100 WITH CHECK OPTION. What happens if you run: UPDATE ExpensiveProd SET P_Price = 40 WHERE P_Code = 'P01'?",
    optionsEn: [
      "The UPDATE is rejected with an error because the new price (40) violates the view's WHERE condition (P_Price > 100)",
      "The UPDATE succeeds and moves the row out of the view silently",
      "The UPDATE deletes the entire Product table",
      "WITH CHECK OPTION applies only to SELECT queries, not UPDATE"
    ],
    answer: 0,
    explainEn: "Yellow highlight in Teacher Guide Ch 4.VII.8: WITH CHECK OPTION rejects any INSERT or UPDATE through the view that would cause the row to disappear from the view's WHERE predicate.",
    ref: "Teacher Guide · Ch 4.VII.8 (WITH CHECK OPTION)"
  },
  {
    id: "db_tg_54", ch: 0, kind: "code", diff: "medium", hot: true,
    promptEn: "In SQL Server, what does the query SELECT COALESCE(NULL, NULL, 'VKU', 'DaNang') return?",
    optionsEn: [
      "'VKU' (the first non-NULL expression in the argument list)",
      "NULL",
      "'DaNang' (the last expression)",
      "'VKUDaNang' (concatenation of all non-NULL strings)"
    ],
    answer: 0,
    explainEn: "Teacher Guide Ch 4.VII.9: COALESCE(expr1, expr2, ..., exprN) evaluates arguments in order and returns the FIRST expression that is NOT NULL.",
    ref: "Teacher Guide · Ch 4.VII.9 (COALESCE in SQL Server)"
  },
  {
    id: "db_tg_55", ch: 0, kind: "code", diff: "medium", hot: true,
    promptEn: "In SQL Server, what does SELECT DATEADD(day, 10, '2026-12-01') return?",
    optionsEn: [
      "2026-12-11 (adds 10 days to the specified date)",
      "2026-11-21 (subtracts 10 days)",
      "2027-10-01 (adds 10 months)",
      "10 (returns the difference in days)"
    ],
    answer: 0,
    explainEn: "Teacher Guide Ch 4.VII.10: DATEADD(datepart, number, date) adds an integer interval (day, month, year, etc.) to a date and returns the new date.",
    ref: "Teacher Guide · Ch 4.VII.10 (DATEADD in SQL Server)"
  },
  {
    id: "db_tg_56", ch: 0, kind: "code", diff: "medium", hot: true,
    promptEn: "In SQL Server, what is the purpose of CAST(expression AS data_type) — for example, CAST('125' AS INT)?",
    optionsEn: [
      "Explicitly converts a value from one data type to another (e.g., string '125' into integer 125)",
      "Rounds a number to the nearest hundred",
      "Creates a new table column permanently",
      "Returns the current system date and time"
    ],
    answer: 0,
    explainEn: "Teacher Guide Ch 4.VII.10: CAST(expr AS datatype) converts an expression to the target SQL data type (ISO standard equivalent of CONVERT).",
    ref: "Teacher Guide · Ch 4.VII.10 (CAST in SQL Server)"
  },
  {
    id: "db_tg_57", ch: 0, kind: "code", diff: "easy", hot: true,
    promptEn: "In SQL Server, which built-in function returns the current database system date and time?",
    optionsEn: [
      "GETDATE()",
      "COALESCE()",
      "DATEADD()",
      "CAST()"
    ],
    answer: 0,
    explainEn: "Teacher Guide Ch 4.VII.10: GETDATE() returns the current SQL Server system timestamp (date and time) as a DATETIME value.",
    ref: "Teacher Guide · Ch 4.VII.10 (GETDATE() in SQL Server)"
  },
  {
    id: "db_tg_58", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "What does the keyword CASCADE mean in a foreign key rule like 'ON DELETE CASCADE'?",
    optionsEn: [
      "When a referenced parent row is deleted, all dependent child rows referencing it are automatically deleted as well",
      "Deleting a parent row is always blocked with an error if child rows exist",
      "Deleting a parent row sets the child foreign key column to NULL",
      "Deleting a child row automatically deletes the parent table"
    ],
    answer: 0,
    explainEn: "Teacher Guide Ch 4.VII.11: CASCADE propagates the parent table's DELETE or UPDATE automatically down to all matching child rows (and in DROP TABLE ... CASCADE drops dependent views/constraints).",
    ref: "Teacher Guide · Ch 4.VII.11 (CASCADE Keyword)"
  },
  {
    id: "db_tg_59", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "What is a Database Transaction, and what are its four classic ACID properties?",
    optionsEn: [
      "A logical unit of work that succeeds or fails as a whole; ACID = Atomicity, Consistency, Isolation, Durability",
      "A single SELECT statement only; ACID = Access, Control, Index, Data",
      "A backup archive file; ACID = Archive, Copy, Integrity, Dump",
      "A schema migration script; ACID = Alter, Create, Insert, Delete"
    ],
    answer: 0,
    explainEn: "Teacher Guide Ch 4.VII.12: A Transaction is a single logical unit of work (BEGIN TRANSACTION ... COMMIT / ROLLBACK) guaranteed by ACID: Atomicity (all-or-nothing), Consistency (valid state to valid state), Isolation (concurrent transactions don't interfere), Durability (committed changes survive crashes).",
    ref: "Teacher Guide · Ch 4.VII.12 (Transaction & ACID)"
  },
  {
    id: "db_tg_60", ch: 0, kind: "theory", diff: "medium", hot: true,
    promptEn: "Which ACID property guarantees that once a transaction executes COMMIT, its changes remain permanently saved even if the database server immediately loses power?",
    optionsEn: [
      "Atomicity",
      "Consistency",
      "Isolation",
      "Durability"
    ],
    answer: 3,
    explainEn: "Durability ensures committed data survive power loss or system failure (using the transaction log .LDF). Atomicity = all-or-nothing; Isolation = no interference between concurrent transactions.",
    ref: "Teacher Guide · Ch 4.VII.12 (Transaction ACID)"
  }
];
