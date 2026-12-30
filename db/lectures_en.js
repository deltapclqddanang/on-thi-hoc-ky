/* ==========================================================================
   Database Systems 10/10 Studio — English-Only Slides, Keywords & Exam Traps
   Extracted from all 10 VKU NotebookLM PDFs (Ch 1–4 + SQL Server VKU Lab)
   ========================================================================== */

window.DB_LECTURES = [
  {
    id: 1,
    badge: "Ch 1",
    short: "Intro, DBMS & 3-Level Architecture",
    examTag: "Low Weight · Foundations",
    title: "Topic 1: Database Systems, DBMS vs. File Systems & Data Abstraction",
    source: "Chapter1_Introduction.pdf",
    focus: "Focus tightly on exact English keywords: 7 drawbacks of file-based systems, 4 data model categories, and the 3 levels of data abstraction (Physical = HOW, Logical = WHAT, View = HIGHEST / security).",
    sections: [
      {
        heading: "1. Core Definitions & File-Based Drawbacks",
        bullets: [
          "<strong>Database:</strong> An organized collection of related operational data stored systematically for convenient access, management, and update.",
          "<strong>DBMS (Database Management System):</strong> Specialized software that interacts with users, applications, and the database itself to capture, store, secure, and retrieve data (SQL Server, Oracle, MySQL, PostgreSQL).",
          "<strong>RDBMS:</strong> A program that lets users create, update, and administer a <em>relational database</em> (collection of tables/relations).",
          "<strong>7 File-Based System Problems solved by DBMS:</strong> (1) <em>Data redundancy &amp; inconsistency</em>, (2) <em>Difficulty in accessing data</em>, (3) <em>Data isolation</em>, (4) <em>Integrity problems</em> (constraints buried in application code), (5) <em>Atomicity of updates</em> (partial failure leaves inconsistent state), (6) <em>Concurrent access anomalies</em>, (7) <em>Security problems</em>."
        ]
      },
      {
        heading: "2. Three Levels of Data Abstraction (ANSI-SPARC)",
        table: {
          headers: ["Level", "Exam Keywords", "Role & Key Fact"],
          rows: [
            ["Physical (Internal) Level", "Lowest level · HOW data are actually stored", "Describes complex low-level physical storage structures (files, blocks, indexes)."],
            ["Logical (Conceptual) Level", "WHAT data are stored &amp; relationships", "Single unified view of the entire database; describes tables, attributes, and constraints."],
            ["View (External) Level", "Highest level · Part of DB · Security", "Multiple user views; hides sensitive attributes (e.g., employee salary) and simplifies access."]
          ]
        }
      },
      {
        heading: "3. Data Models & Data Independence",
        bullets: [
          "<strong>Data Model:</strong> A collection of conceptual tools for describing <em>data, data relationships, data semantics, and consistency constraints</em>.",
          "<strong>Model Categories:</strong> Relational Model (tables), Entity-Relationship Model (mainly for database design), Object-based (Object-oriented / Object-relational), Semi-structured (XML), and legacy models (Hierarchical = tree, Network = directed graph).",
          "<strong>Data Independence:</strong> The immunity of application programs to changes in physical storage structure (<em>Physical Data Independence</em> via Internal–Conceptual mapping) or logical schema (<em>Logical Data Independence</em> via External–Conceptual mapping)."
        ]
      }
    ],
    traps: [
      "Never swap <strong>Physical level (HOW)</strong> with <strong>Logical level (WHAT)</strong>.",
      "A database has <strong>only ONE logical/conceptual schema</strong>, but can have <strong>many external views</strong>.",
      "<strong>Logical data independence</strong> is harder to achieve than physical data independence."
    ]
  },
  {
    id: 2,
    badge: "Ch 2.1",
    short: "ER & Enhanced ER (EER) Model",
    examTag: "High Yield · ER/EER",
    title: "Topic 2: Entity-Relationship (ER) & Enhanced ER (EER) Modeling",
    source: "Chapter2_session1.pdf",
    focus: "Master Strong vs. Weak entities, 5 attribute types (especially Composite vs. Multivalued), Associative Entities (gerunds), and EER constraints (Total/Partial completeness vs. Disjoint/Overlapping).",
    sections: [
      {
        heading: "1. Entities, Attributes & Relationships",
        bullets: [
          "<strong>Strong Entity:</strong> Exists independently of other entity types and has its own unique identifier (primary key).",
          "<strong>Weak Entity:</strong> Existence-dependent on an <em>identifying owner</em>; lacks a full identifier of its own (uses a partial key + owner's primary key; drawn with double rectangle).",
          "<strong>Attribute Types:</strong> <em>Simple (atomic)</em> vs. <em>Composite</em> (has sub-parts like FullName → FirstName, LastName); <em>Single-valued</em> vs. <em>Multivalued</em> (<code>{}</code> or <code>*</code>, e.g., Skills, Languages); <em>Stored</em> vs. <em>Derived</em> (e.g., Age from BirthDate).",
          "<strong>Relationship Degree:</strong> <em>Unary (Recursive)</em> (1 entity type, e.g., Employee manages Employee), <em>Binary</em> (2 entity types: 1:1, 1:N, M:N), <em>Ternary / n-ary</em> (3+ entity types).",
          "<strong>Associative Entity (Gerund):</strong> Converts an M:N relationship (especially one with its own attributes) into an entity type linking the participating entities."
        ]
      },
      {
        heading: "2. Enhanced ER (EER): Supertype / Subtype Constraints",
        table: {
          headers: ["Constraint", "Notation", "Exact Meaning"],
          rows: [
            ["Total Completeness", "Double line (||)", "Every supertype instance MUST belong to at least one subtype."],
            ["Partial Completeness", "Single line (|)", "A supertype instance MAY belong to no subtype."],
            ["Disjoint Rule", "Circle with 'd'", "A supertype instance can belong to AT MOST ONE subtype."],
            ["Overlapping Rule", "Circle with 'o'", "A supertype instance can belong to MORE THAN ONE subtype simultaneously."],
            ["Subtype Discriminator", "Attribute on supertype", "Identifies which subtype(s) an instance belongs to (composite Boolean attribute for overlap rule)."]
          ]
        }
      }
    ],
    traps: [
      "<strong>Completeness (Total/Partial)</strong> and <strong>Disjointness (Disjoint/Overlapping)</strong> are independent — an EER hierarchy can be Total + Overlapping or Partial + Disjoint.",
      "Multivalued attributes MUST be removed/decomposed in relational schemas — they violate 1NF."
    ]
  },
  {
    id: 3,
    badge: "Ch 2.2",
    short: "Relation Keys & 9-Step ER Mapping",
    examTag: "VERY HIGH YIELD",
    title: "Topic 3: Relational Model, Keys, Integrity Rules & 9-Step ER-to-Relational Mapping",
    source: "Chapter2_session2.pdf",
    focus: "Heavily tested in MCQs! Know the exact hierarchy Superkey ⊃ Candidate Key = Primary Key + Alternate Key, Entity vs. Referential Integrity, and exact table counts for all 9 ER mapping rules.",
    sections: [
      {
        heading: "1. Relational Terminology & Keys Hierarchy",
        bullets: [
          "<strong>Terminology Equivalence:</strong> Relation = Table (File) · Tuple = Row (Record) · Attribute = Column (Field) · Domain = Set of allowed atomic values · Degree = number of attributes · Cardinality = number of tuples.",
          "<strong>Superkey:</strong> Any attribute or set of attributes that uniquely identifies each tuple (may contain redundant attributes).",
          "<strong>Candidate Key:</strong> A <em>minimal superkey</em> — removing any attribute destroys uniqueness. A table may have multiple candidate keys.",
          "<strong>Primary Key (PK):</strong> The single candidate key chosen as the main row identifier (<code>NOT NULL</code>, <code>UNIQUE</code>, stable/rarely changes).",
          "<strong>Alternate Key:</strong> Any candidate key NOT selected as the primary key.",
          "<strong>Foreign Key (FK):</strong> An attribute (or set) in one relation referencing the Primary Key of another (or the same) relation."
        ]
      },
      {
        heading: "2. Integrity Constraints",
        bullets: [
          "<strong>Entity Integrity:</strong> All primary key values must be unique, and <strong>no part of a primary key may be NULL</strong>.",
          "<strong>Referential Integrity:</strong> Every <strong>non-null</strong> foreign key value must match an existing primary key value in the referenced relation — <strong>OR the foreign key value may be NULL</strong> (when participation is optional)."
        ]
      },
      {
        heading: "3. 9-Step ER-to-Relational Mapping Rules",
        table: {
          headers: ["Step / Case", "Mapping Rule", "Resulting Tables"],
          rows: [
            ["1. Regular (Strong) Entity", "Create 1 relation; flatten composite attributes into simple columns; handle multivalued separately.", "1 table per entity"],
            ["2. Weak Entity", "Create 1 relation; PK = Owner's PK (as FK) + Weak Entity's partial identifier.", "1 table"],
            ["3. Binary 1:1", "Both mandatory: merge or place FK on either side; Mandatory–Optional: put PK of mandatory (1) side into optional (0) side; Both optional: either side.", "1 or 2 tables"],
            ["4. Binary 1:N &amp; Parallel", "Put PK of the 1-side as FK on the N-side (+ any relationship attributes). For parallel relationships, give each FK a distinct role name.", "2 tables"],
            ["5. Binary M:N", "Relational model has NO direct M:N! Create a new associative relation containing both PKs as a composite PK (and FKs) + relationship attributes.", "3 tables"],
            ["6. Recursive (Unary)", "1:1 or 1:N → keep 1 table and add a role-named self-referencing FK. M:N → create 1 main table + 1 bridge table with TWO FKs pointing to the same PK.", "1 table (1:1, 1:N) · 2 tables (M:N)"],
            ["7. Multivalued Attribute", "Remove multivalued attribute from main table; create a new table with (Owner PK + Multivalued attribute) as composite PK.", "+1 table per multivalued attr"],
            ["8. n-ary Relationship (n ≥ 3)", "Create 1 associative relation containing all n entity PKs as FKs (forming the composite PK) + relationship attributes.", "n + 1 tables"],
            ["9. Supertype / Subtype", "1 table for supertype (shared attributes + PK + discriminator) + 1 table per subtype (specific attributes + supertype PK as both PK and FK).", "1 + k tables"]
          ]
        }
      }
    ],
    traps: [
      "Primary Key can <strong>NEVER</strong> be NULL, whereas a Foreign Key <strong>CAN</strong> be NULL unless constrained otherwise.",
      "Relationship attributes on a <strong>1:N</strong> relationship move to the <strong>N-side</strong> table; on an <strong>M:N</strong> relationship they go into the <strong>new associative table</strong>.",
      "Tuple order and attribute order in a theoretical relation are <strong>irrelevant</strong>, and duplicate tuples are forbidden."
    ]
  },
  {
    id: 4,
    badge: "Ch 2.3",
    short: "Relational Algebra & Division",
    examTag: "VERY HIGH YIELD",
    title: "Topic 4: Relational Algebra — Unary, Set, Join & Division Operations",
    source: "Chapter2_session3.pdf",
    focus: "Know every operator's symbol, input requirements (union compatibility), output schema (columns & rows), SQL equivalents, and the Division (÷) formula.",
    sections: [
      {
        heading: "1. Fundamental & Derived Operators",
        table: {
          headers: ["Operator", "Symbol", "Output & Key Rule"],
          rows: [
            ["Selection", "σ_p(R)", "Horizontal subset (rows matching predicate p). Same columns as R. Equivalent to SQL WHERE."],
            ["Projection", "π_L(R)", "Vertical subset (columns in list L). Automatically eliminates duplicate rows (sets). Equivalent to SQL SELECT DISTINCT."],
            ["Rename", "ρ_S(R)", "Renames relation and/or attributes; essential for self-joins."],
            ["Union / Intersection / Difference", "R ∪ S, R ∩ S, R − S", "Require Union Compatibility: same degree (number of columns) and compatible domains in corresponding columns."],
            ["Cartesian Product", "R × S", "Pairs every tuple of R with every tuple of S. Columns = deg(R) + deg(S); Rows = |R| × |S|."],
            ["Theta-Join / Equijoin / Natural Join", "R ⋈_θ S / R ⋈ S", "Equivalent to σ_θ(R × S). Natural Join matches on all common attributes and keeps only ONE copy of each common column."],
            ["Outer Joins", "⟕ Left, ⟖ Right, ⟗ Full", "Preserves unmatched tuples from left, right, or both relations padded with NULLs. (Note: INNER JOIN is NOT an outer join!)"],
            ["Division", "R(X, Y) ÷ S(Y)", "Answers 'for ALL' queries. Result schema has columns X = cols(R) − cols(S). Tuple t ∈ R ÷ S iff for every s ∈ S, (t, s) ∈ R."]
          ]
        }
      },
      {
        heading: "2. Query Optimization Heuristics",
        bullets: [
          "<strong>Push Selections (σ) and Projections (π) down as early as possible</strong> (before Joins and Cartesian Products) to minimize intermediate relation size, memory, and execution time.",
          "<strong>Operator Precedence:</strong> Unary operators (σ, π, ρ) have higher precedence than binary operators (×, ⋈, ∪, ∩, −).",
          "<strong>Equivalence:</strong> Two expressions E₁ ≡ E₂ iff they produce the exact same resulting relation for all valid database instances."
        ]
      }
    ],
    traps: [
      "Relational Algebra <code>π</code> automatically removes duplicates; SQL <code>SELECT</code> keeps duplicates unless you write <code>SELECT DISTINCT</code>.",
      "Outer joins consist ONLY of <strong>LEFT, RIGHT, and FULL</strong> outer joins — never include INNER JOIN as an outer join.",
      "In <strong>Division R ÷ S</strong>, the result has <code>cols(R) − cols(S)</code> columns and requires <code>attrs(S) ⊂ attrs(R)</code>."
    ]
  },
  {
    id: 5,
    badge: "Ch 3.1",
    short: "FDs, Armstrong's Axioms & Keys",
    examTag: "VERY HIGH YIELD · Hard",
    title: "Topic 5: Functional Dependencies, Armstrong's Axioms, Closure & Finding All Candidate Keys",
    source: "Chapter3_session1.pdf",
    focus: "Guaranteed exam questions! Know FD satisfaction on a table instance, all 8 Armstrong rules, computing attribute closure X⁺, extraneous attributes, redundant FDs, and finding ALL candidate keys via the L–M–R algorithm.",
    sections: [
      {
        heading: "1. Functional Dependency (FD) & Types",
        bullets: [
          "<strong>Definition:</strong> <code>X → Y</code> holds iff whenever two tuples agree on X (<code>t₁[X] = t₂[X]</code>), they MUST agree on Y (<code>t₁[Y] = t₂[Y]</code>). X is the <em>Determinant</em>; Y is the <em>Dependent</em>.",
          "<strong>Trivial FD:</strong> <code>Y ⊆ X</code> (always holds by Reflexivity).",
          "<strong>Full FD:</strong> <code>X → Y</code> holds and NO proper subset <code>X' ⊂ X</code> determines Y.",
          "<strong>Partial FD:</strong> A non-prime attribute depends on only a <em>proper subset</em> of a candidate key.",
          "<strong>Transitive FD:</strong> <code>Key → A → B</code> where A and B are non-prime attributes (determinant A is not a superkey and B is non-prime)."
        ]
      },
      {
        heading: "2. Armstrong's Axioms (Sound & Complete)",
        table: {
          headers: ["Rule", "Type", "Formula"],
          rows: [
            ["Reflexivity", "Basic Axiom", "If Y ⊆ X, then X → Y"],
            ["Augmentation", "Basic Axiom", "If X → Y, then XZ → YZ (and XZ → Y)"],
            ["Transitivity", "Basic Axiom", "If X → Y and Y → Z, then X → Z"],
            ["Union", "Derived Rule", "If X → Y and X → Z, then X → YZ"],
            ["Decomposition", "Derived Rule", "If X → YZ, then X → Y and X → Z"],
            ["Pseudotransitivity", "Derived Rule", "If X → Y and YZ → W, then XZ → W"],
            ["Accumulation", "Derived Rule", "If X → YZ and Z → V, then X → YZV"],
            ["Extension / Composition", "Derived Rule", "If X → Y and W → Z, then XW → YZ"]
          ]
        }
      },
      {
        heading: "3. Closure (X⁺), Redundancy & Candidate Key Algorithm (L–M–R)",
        bullets: [
          "<strong>Membership Test:</strong> <code>X → Y ∈ F⁺</code> iff <code>Y ⊆ X⁺</code>.",
          "<strong>Redundant FD Test:</strong> <code>X → Y ∈ F</code> is redundant iff <code>Y ⊆ X⁺</code> computed using <code>F − {X → Y}</code>.",
          "<strong>Extraneous Left Attribute:</strong> Attribute <code>A ∈ X</code> is extraneous in <code>X → Y</code> iff <code>Y ⊆ (X − {A})⁺</code> under F.",
          "<strong>Superkey vs. Candidate Key:</strong> X is a <em>Superkey</em> iff <code>X⁺ = R</code>. X is a <em>Candidate Key</em> iff <code>X⁺ = R</code> and for every <code>A ∈ X</code>, <code>(X − {A})⁺ ≠ R</code>.",
          "<strong>Fast Candidate Key Lemma:</strong> Let <code>L = R − RHS</code> (never on right side — MUST be in every key) and <code>M = LHS ∩ RHS</code> (middle). If <code>L⁺ = R</code>, then <strong>L is the ONLY candidate key</strong>. Otherwise combine L with subsets of M and test minimality."
        ]
      }
    ],
    traps: [
      "A relation with <code>n</code> attributes and a single candidate key of size <code>k</code> has <strong>2^(n − k)</strong> superkeys (e.g., 5 attrs, 3-attr key → 2² = 4 superkeys).",
      "<strong>Prime attribute:</strong> An attribute that belongs to <em>at least one</em> candidate key (NOT just the chosen primary key!)."
    ]
  },
  {
    id: 6,
    badge: "Ch 3.2",
    short: "Normalization (1NF, 2NF, 3NF, BCNF)",
    examTag: "VERY HIGH YIELD · Hard",
    title: "Topic 6: Normalization, Anomalies, Lossless Decomposition & 1NF → BCNF",
    source: "Chapter3_session2.pdf",
    focus: "Every exam includes 'Find all candidate keys' and 'Determine the highest Normal Form'. Always check ALL candidate keys before labeling an attribute prime vs. non-prime!",
    sections: [
      {
        heading: "1. Update Anomalies & Normalization Goal",
        bullets: [
          "<strong>Data Redundancy</strong> causes 3 <em>Update Anomalies</em>: <strong>Insertion anomaly</strong> (cannot insert new facts without unrelated data or duplicates), <strong>Deletion anomaly</strong> (deleting a row unintentionally loses valuable facts), and <strong>Modification anomaly</strong> (updating one copy leaves stale duplicates).",
          "<strong>Lossless-Join Decomposition:</strong> Decomposing R into R₁, R₂ is lossless iff <code>R₁ ⋈ R₂ = R</code> (no spurious tuples). Binary test: <code>(R₁ ∩ R₂) → R₁</code> or <code>(R₁ ∩ R₂) → R₂</code>."
        ]
      },
      {
        heading: "2. Normal Forms Checklist (1NF → BCNF)",
        table: {
          headers: ["Normal Form", "Formal Definition", "Fast Exam Shortcut"],
          rows: [
            ["1NF", "All attribute domains contain only atomic (single) values; no repeating groups; PK defined.", "No multivalued attributes or nested tables."],
            ["2NF", "1NF + NO partial dependency of any non-prime attribute on a proper subset of ANY candidate key.", "If EVERY candidate key has only 1 attribute → AUTOMATICALLY 2NF!"],
            ["3NF", "2NF + NO transitive dependency. Formally: for every non-trivial X → Y, EITHER X is a superkey OR Y is a prime attribute.", "Check if any non-prime attribute determines another non-prime attribute → violates 3NF. 3NF is the practical target for business DBs."],
            ["BCNF", "For every non-trivial X → Y in F⁺, X MUST be a superkey (candidate key).", "If a relation in 3NF has ONLY ONE candidate key → it is AUTOMATICALLY BCNF! BCNF can fail only when overlapping multi-attribute candidate keys exist."]
          ]
        }
      }
    ],
    traps: [
      "<strong>Prime-attribute trap:</strong> If candidate keys are <code>{BA, BD}</code>, then <code>A, B, D</code> are ALL prime attributes (only <code>C</code> is non-prime). Do NOT treat <code>D</code> as non-prime just because you looked at <code>BA</code>!",
      "<strong>3NF vs. BCNF trap:</strong> In <code>R(C, S, Z)</code> with <code>CS → Z, Z → C</code>, keys are <code>CS</code> and <code>ZS</code>. Since <code>C</code> is prime, <code>Z → C</code> satisfies <strong>3NF</strong>, but fails <strong>BCNF</strong> because <code>Z</code> is not a superkey.",
      "Every BCNF relation is in 3NF, every 3NF is in 2NF, and every 2NF is in 1NF."
    ]
  },
  {
    id: 7,
    badge: "Ch 4",
    short: "SQL, Joins, Subqueries, Views & T-SQL",
    examTag: "VERY HIGH YIELD · SQL",
    title: "Topic 7: SQL (DDL, DML, DCL), Processing Order, Joins, Subqueries, Views & Triggers",
    source: "Chapter4_session1–3.pdf + PhanSQL_VKU.pdf",
    focus: "Master SQL logical execution order, WHERE vs. HAVING, COUNT(*) vs. COUNT(col), DELETE vs. TRUNCATE, Correlated vs. Noncorrelated Subqueries, WITH CHECK OPTION, and T-SQL Procedures/Functions/Triggers.",
    sections: [
      {
        heading: "1. SQL Command Groups & Constraints",
        bullets: [
          "<strong>SQL is a Nonprocedural Language</strong> (you specify WHAT result you want, not HOW to iterate disk blocks).",
          "<strong>DDL (Data Definition Language):</strong> <code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>, <code>TRUNCATE</code>. SQL Server <code>CREATE DATABASE</code> creates <code>.MDF</code> (data) and <code>.LDF</code> (transaction log).",
          "<strong>DML (Data Manipulation Language):</strong> <code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>, <code>COMMIT</code>, <code>ROLLBACK</code>.",
          "<strong>DCL (Data Control Language):</strong> <code>GRANT</code> (assign privileges) and <code>REVOKE</code> (remove privileges).",
          "<strong>DELETE vs. TRUNCATE:</strong> <code>DELETE</code> is DML (supports <code>WHERE</code>, can <code>ROLLBACK</code> inside a transaction); <code>TRUNCATE</code> is DDL (removes all rows faster, NO <code>WHERE</code>, cannot rollback, blocked if referenced by an active FK).",
          "<strong>Referential Actions:</strong> <code>ON DELETE / ON UPDATE</code> supports <code>NO ACTION</code> (default reject), <code>CASCADE</code>, <code>SET NULL</code> (FK column must allow NULL), and <code>SET DEFAULT</code>."
        ]
      },
      {
        heading: "2. Logical Execution Order, Aggregates & Special Operators",
        bullets: [
          "<strong>Writing order:</strong> <code>SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY</code>.",
          "<strong>Logical Processing Order:</strong> <code>FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY</code>.",
          "<strong>WHERE vs. HAVING:</strong> <code>WHERE</code> filters individual rows BEFORE grouping (cannot contain aggregate functions); <code>HAVING</code> filters groups AFTER <code>GROUP BY</code>.",
          "<strong>GROUP BY Rule:</strong> Every non-aggregated column in <code>SELECT</code> MUST appear in <code>GROUP BY</code> (otherwise SQL Server throws Msg 8120).",
          "<strong>COUNT &amp; NULL Trap:</strong> <code>COUNT(*)</code> counts duplicates AND NULLs; <code>COUNT(col)</code> ignores NULLs (keeps duplicates); <code>COUNT(DISTINCT col)</code> ignores both duplicates and NULLs. Aggregate functions (<code>SUM, AVG, MIN, MAX, COUNT</code>) ignore NULLs except <code>COUNT(*)</code>.",
          "<strong>Wildcards &amp; Operators:</strong> <code>LIKE</code> uses <code>%</code> (0+ chars) and <code>_</code> (exactly 1 char); <code>BETWEEN a AND b</code> is inclusive <code>[a, b]</code>; <code>IS NULL</code> tests NULL (never <code>= NULL</code>)."
        ]
      },
      {
        heading: "3. Subqueries, Joins, Views & VKU T-SQL Lab Objects",
        bullets: [
          "<strong>Subquery Rules:</strong> Enclosed in <code>()</code>; inner <code>SELECT</code> cannot use <code>ORDER BY</code>. <strong>Scalar subquery</strong> returns 1 row × 1 column (works with <code>=, &gt;, &lt;</code>); <strong>Multi-valued subquery</strong> returns 1 column × N rows (requires <code>IN, NOT IN, ANY, ALL, EXISTS</code>).",
          "<strong>Noncorrelated vs. Correlated Subquery:</strong> Noncorrelated runs ONCE before the outer query; Correlated references outer-query columns and re-executes ONCE PER OUTER ROW (common with <code>EXISTS / NOT EXISTS</code>).",
          "<strong>Joins:</strong> Joining <code>n</code> tables needs at least <code>n − 1</code> join conditions. Includes <code>INNER JOIN</code> (matching rows only), <code>LEFT / RIGHT / FULL OUTER JOIN</code> (unmatched padded with NULL), <code>SELF JOIN</code> (table joined to itself with aliases), and <code>CROSS JOIN</code> (Cartesian product).",
          "<strong>View:</strong> A virtual table defined by a <code>SELECT</code> query (exists logically, stores no separate data). <code>WITH CHECK OPTION</code> rejects <code>INSERT/UPDATE</code> through the view if the modified row would no longer satisfy the view's <code>WHERE</code> condition.",
          "<strong>T-SQL Objects (VKU Lab):</strong> <strong>Stored Procedure</strong> (reusable block with input/<code>OUTPUT</code> params), <strong>User-Defined Function</strong> (must return a value), <strong>Trigger</strong> (auto-fires on DML <code>INSERT/UPDATE/DELETE</code> using virtual tables <code>inserted</code> &amp; <code>deleted</code>, or DDL triggers like <code>Nomodify</code> protecting Views)."
        ]
      }
    ],
    traps: [
      "<code>SELECT</code> column aliases CANNOT be used inside <code>WHERE</code> (because <code>WHERE</code> executes before <code>SELECT</code>), but CAN be used inside <code>ORDER BY</code>.",
      "<code>UPDATE</code> or <code>DELETE</code> without a <code>WHERE</code> clause modifies or deletes <strong>ALL rows</strong> in the table!",
      "In SQL, <code>NULL = NULL</code> evaluates to <strong>UNKNOWN</strong> (not TRUE), so a self-join on a UNIQUE column containing a NULL excludes that NULL row (returns fewer than <code>n</code> rows).",
      "SQL built-in aggregates are <code>COUNT, SUM, AVG, MIN, MAX</code> — <code>TOTAL</code> and <code>AVERAGE</code> are NOT valid SQL functions!"
    ]
  }
];

window.DB_KEYWORDS = [
  ["Physical Level", "Ch 1", "Lowest level of data abstraction; describes HOW data are actually stored on disk."],
  ["Logical Level", "Ch 1", "Middle level of abstraction; describes WHAT data are stored and relationships among them."],
  ["View Level", "Ch 1", "Highest level of abstraction; describes only part of the database for specific users and security."],
  ["Data Independence", "Ch 1", "Immunity of applications to changes in storage structure (Physical) or conceptual schema (Logical)."],
  ["Data Redundancy & Inconsistency", "Ch 1", "Duplication of data across multiple files leading to conflicting copies when updated."],
  ["Atomicity of Updates", "Ch 1", "A transaction must either execute completely or not at all (no partial failure state)."],
  ["Data Model", "Ch 1", "Conceptual tools describing data, data relationships, data semantics, and consistency constraints."],
  ["Strong Entity", "Ch 2", "Entity type that exists independently and has its own unique identifier (PK)."],
  ["Weak Entity", "Ch 2", "Existence-dependent entity whose PK is derived partly or fully from its identifying owner."],
  ["Composite Attribute", "Ch 2", "Attribute that can be divided into smaller atomic component attributes (e.g., Address, FullName)."],
  ["Multivalued Attribute", "Ch 2", "Attribute that may hold multiple values for one entity instance ({} or *); mapped to a separate table."],
  ["Derived Attribute", "Ch 2", "Attribute whose value is calculated from stored attributes (e.g., Age from DateOfBirth)."],
  ["Associative Entity (Gerund)", "Ch 2", "Entity type created from an M:N relationship (often carrying relationship attributes) with composite PK."],
  ["Unary (Recursive) Relationship", "Ch 2", "Relationship between instances of the same entity type (e.g., Employee manages Employee)."],
  ["Total vs. Partial Completeness", "Ch 2", "Double line = every supertype must belong to >=1 subtype; Single line = optional subtype membership."],
  ["Disjoint (d) vs. Overlapping (o)", "Ch 2", "Disjoint = at most one subtype; Overlapping = may belong to multiple subtypes simultaneously."],
  ["Subtype Discriminator", "Ch 2", "Supertype attribute identifying the target subtype(s); composite Boolean for overlapping rule."],
  ["Relation / Tuple / Attribute", "Ch 2", "Formal relational terms corresponding to Table (File), Row (Record), and Column (Field)."],
  ["Domain", "Ch 2", "Set of all permissible atomic values for a given attribute."],
  ["Degree vs. Cardinality", "Ch 2", "Degree = number of attributes (columns); Cardinality = number of tuples (rows) in a relation."],
  ["Superkey", "Ch 2–3", "Attribute set K whose closure K⁺ = R; uniquely identifies tuples (may include redundant attributes)."],
  ["Candidate Key", "Ch 2–3", "Minimal superkey: K⁺ = R and no proper subset of K is a superkey."],
  ["Primary Key (PK)", "Ch 2–3", "The single candidate key selected as main row identifier; must be UNIQUE and NOT NULL."],
  ["Alternate Key", "Ch 2–3", "Any candidate key not chosen as the Primary Key."],
  ["Foreign Key (FK)", "Ch 2–3", "Column(s) referencing a Primary Key in another (or same) table to enforce referential integrity."],
  ["Entity Integrity", "Ch 2", "Every PK value must be unique and NO part of a Primary Key can be NULL."],
  ["Referential Integrity", "Ch 2", "Every non-null FK value must match an existing PK in the parent relation, or the FK can be NULL."],
  ["Selection (σ)", "Ch 2.3", "Unary operator selecting rows (horizontal subset) satisfying a predicate; SQL WHERE."],
  ["Projection (π)", "Ch 2.3", "Unary operator selecting columns (vertical subset) and removing duplicate rows; SQL SELECT DISTINCT."],
  ["Union Compatibility", "Ch 2.3", "Required for ∪, ∩, −: both relations must have the same degree and compatible column domains."],
  ["Cartesian Product (×)", "Ch 2.3", "Combines every row of R with every row of S; |R × S| = |R| × |S|."],
  ["Natural Join (⋈)", "Ch 2.3", "Equijoin on all identically named attributes, removing duplicate join columns."],
  ["Outer Join (Left/Right/Full)", "Ch 2.3", "Retains unmatched tuples padded with NULLs. Inner Join is NOT an outer join."],
  ["Division (÷)", "Ch 2.3", "Finds tuples in R related to ALL tuples in S; result columns = cols(R) − cols(S)."],
  ["Functional Dependency (X → Y)", "Ch 3", "Constraint where t₁[X] = t₂[X] implies t₁[Y] = t₂[Y]. X = Determinant, Y = Dependent."],
  ["Full Functional Dependency", "Ch 3", "Y depends on entire X and not on any proper subset of X."],
  ["Partial Dependency", "Ch 3", "Non-prime attribute depends on only part of a composite candidate key (violates 2NF)."],
  ["Transitive Dependency", "Ch 3", "Non-prime attribute depends on another non-prime attribute via the key (violates 3NF)."],
  ["Armstrong's Axioms", "Ch 3", "Basic rules: Reflexivity, Augmentation, Transitivity; Derived: Union, Decomposition, Pseudotransitivity."],
  ["Attribute Closure (X⁺)", "Ch 3", "Set of all attributes functionally determined by X under F; X → Y ∈ F⁺ iff Y ⊆ X⁺."],
  ["Prime vs. Non-Prime Attribute", "Ch 3", "Prime belongs to at least one candidate key; Non-prime belongs to NO candidate key."],
  ["Update Anomalies", "Ch 3", "Umbrella term for Insertion, Deletion, and Modification anomalies caused by redundancy."],
  ["Lossless-Join Decomposition", "Ch 3", "Natural join of decomposed sub-relations recovers the exact original relation without spurious tuples."],
  ["1NF (First Normal Form)", "Ch 3", "All attributes hold atomic (single) values; no repeating groups or multivalued attributes."],
  ["2NF (Second Normal Form)", "Ch 3", "In 1NF with NO partial dependencies. Single-attribute key tables in 1NF are automatically 2NF."],
  ["3NF (Third Normal Form)", "Ch 3", "In 2NF with NO transitive dependencies (for every non-trivial X → Y, X is superkey or Y is prime)."],
  ["BCNF (Boyce-Codd Normal Form)", "Ch 3", "For every non-trivial X → Y in F⁺, X MUST be a superkey. Equivalent to 3NF when only 1 candidate key exists."],
  ["Nonprocedural Language", "Ch 4", "SQL specifies WHAT data to retrieve, letting the DBMS optimizer decide HOW to fetch it."],
  ["DDL / DML / DCL", "Ch 4", "DDL: CREATE/ALTER/DROP/TRUNCATE · DML: SELECT/INSERT/UPDATE/DELETE/COMMIT/ROLLBACK · DCL: GRANT/REVOKE."],
  ["DELETE vs. TRUNCATE", "Ch 4", "DELETE is DML (WHERE allowed, rollbackable); TRUNCATE is DDL (all rows, faster, no WHERE/rollback)."],
  ["SQL Processing Order", "Ch 4", "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY."],
  ["WHERE vs. HAVING", "Ch 4", "WHERE filters rows before grouping; HAVING filters groups after GROUP BY (supports aggregates)."],
  ["COUNT(*) vs. COUNT(col)", "Ch 4", "COUNT(*) includes NULLs and duplicates; COUNT(col) ignores NULLs; COUNT(DISTINCT col) ignores both."],
  ["Correlated Subquery", "Ch 4", "Inner query referencing outer query columns; executes once per row of the outer query."],
  ["Noncorrelated Subquery", "Ch 4", "Self-contained inner query; executes once before the outer query runs."],
  ["Scalar vs. Multi-Valued Subquery", "Ch 4", "Scalar returns 1×1 value (=, >, <); Multi-valued returns 1 column × N rows (IN, ANY, ALL, EXISTS)."],
  ["VIEW & WITH CHECK OPTION", "Ch 4", "Virtual table based on SELECT; WITH CHECK OPTION blocks INSERT/UPDATE that removes rows from the view."],
  ["Stored Procedure vs. Function", "Ch 4", "Procedure executes actions & may use OUTPUT params; User-Defined Function must return a value."],
  ["DML Trigger (inserted / deleted)", "Ch 4", "Auto-executes on INSERT/UPDATE/DELETE using virtual tables inserted (new rows) and deleted (old rows)."],
  ["DDL Trigger", "Ch 4", "Fires on schema events (e.g., preventing DROP/ALTER on Views via a database-level trigger)."],
  ["ON DELETE CASCADE / SET NULL", "Ch 4", "Referential actions: CASCADE deletes child rows; SET NULL sets child FK to NULL (if nullable)."],
  ["DECIMAL(p, s)", "Ch 4", "Exact numeric type with up to p total digits and s digits after the decimal point (e.g., DECIMAL(7,4))."],
  ["Query Optimization", "Ch 4", "Transforming a relational expression into an equivalent one with minimal time and memory cost (early σ and π)."],
  ["RDBMS vs. NoSQL DBMS", "Ch 1", "RDBMS = table-based (SQL Server, MySQL, Oracle, PostgreSQL); Non-relational / NoSQL = MongoDB, Redis, Cassandra, Neo4j."],
  ["Procedural Query Language", "Ch 2.3", "Relational Algebra is procedural (specifies step-by-step operations), whereas SQL is nonprocedural (declarative)."],
  ["Selection Predicate (p)", "Ch 2.3", "The Boolean selection condition p inside σ_p(R) used to filter tuples."],
  ["Operator Precedence", "Ch 2.3", "Evaluation priority: Unary operators (σ, π, ρ) have higher precedence than Binary operators (×, ⋈, ∪, ∩, −)."],
  ["BLOB & VARBINARY(MAX)", "Ch 4", "BLOB (Binary Large Object) stores large raw binary data (images, audio, video, PDF). SQL Server does NOT use 'BLOB' (uses VARBINARY(MAX))."],
  ["Referencing vs. Referenced Relation", "Ch 4", "Referencing Relation = child table holding the Foreign Key; Referenced Relation = parent table holding the PK/UNIQUE key."],
  ["SQL Comments", "Ch 4", "Single-line comment uses '--' and multi-line block comment uses '/* ... */' in standard SQL / SQL Server."],
  ["COALESCE(e1, e2, ..., eN)", "Ch 4", "SQL Server function returning the FIRST non-NULL expression in the argument list."],
  ["DATEADD / CAST / GETDATE()", "Ch 4", "SQL Server functions: DATEADD adds an interval to a date; CAST converts data types; GETDATE() returns current system date/time."],
  ["Transaction & ACID", "Ch 4", "Logical unit of work (BEGIN TRAN / COMMIT / ROLLBACK = undo) guaranteeing Atomicity, Consistency, Isolation, Durability."]
];
