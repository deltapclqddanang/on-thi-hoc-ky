/* ==========================================================================
   Section 1 (PDF 1 — PTIT 345-Question Bank) — Part 1: Q1 to Q175 (English)
   Tuple schema: [num, topic, prompt, [A, B, C, D], answerIndex, explain]
   ========================================================================== */

window.DB_PDF1_PART1 = [
  [1, "Intro & Architecture", "A database is:", [
    "A very large collection of operational data of various types, stored according to structured rules.",
    "A very large collection of operational data.",
    "A collection of operational data files.",
    "An operational data warehouse."
  ], 0, "A database stores diverse operational data systematically under formal schema and integrity rules."],
  [2, "Intro & Architecture", "Types of data in a database system can include:", [
    "Sets of numeric files only.",
    "Audio, voice, text, documents, graphics, still images, and moving images...",
    "Audio, voice, text, documents, graphics, still or moving images in binary form.",
    "Audio, voice, text, documents, graphics, still or moving images stored in memory in file formats."
  ], 3, "Modern databases store multimedia data (text, audio, graphics, images, video) persisted in memory/storage structures."],
  [3, "Intro & Architecture", "A database is a shared information resource, which means:", [
    "Online access only.",
    "Multiple users can access it regardless of geographic location, with access control (authorization).",
    "Multiple users.",
    "Multiple users with authorization."
  ], 1, "Shared database resources support concurrent multi-user access across locations with role-based permissions."],
  [4, "Intro & Architecture", "A Database Management System (DBMS) is:", [
    "An operating system.",
    "System utility programs.",
    "Software that controls database access strategies and storage management.",
    "Application programs."
  ], 2, "A DBMS is the software layer controlling database access strategies, storage organization, security, and integrity."],
  [5, "Intro & Architecture", "The main functions of database services include:", [
    "Updating, modifying, and inserting data only.",
    "Recovering information only.",
    "Searching and querying information only.",
    "Processing, searching, querying, modifying, inserting, and deleting data."
  ], 3, "Database services cover the full lifecycle: CRUD operations, querying, and data processing."],
  [6, "Intro & Architecture", "Which of the following is an advantage of using a database?", [
    "Occurrence of information anomalies.",
    "Attributes described redundantly across multiple separate files.",
    "Potential conflicts and data inconsistency.",
    "Reduced redundancy, improved data consistency, and data integrity."
  ], 3, "Databases minimize redundancy and preserve data consistency and integrity."],
  [7, "Intro & Architecture", "Data anomalies can result in:", [
    "Redundant or missing information in storage.",
    "Consistent and intact data.",
    "Accurate reflection of objective reality.",
    "No conflicting information."
  ], 0, "Anomalies cause duplicate, conflicting, or accidentally lost data during insert/update/delete."],
  [8, "Intro & Architecture", "Data inconsistency in storage:", [
    "Prevents conflicting information.",
    "Causes the data to lose its integrity.",
    "Makes it impossible to modify, insert, or update data.",
    "Enables search and retrieval."
  ], 1, "Conflicting copies of the same fact destroy database integrity."],
  [9, "Intro & Architecture", "Data integrity ensures that:", [
    "Stored data is always accurate and valid.",
    "Data reflects objective reality.",
    "Redundancy is reduced and consistency is maintained.",
    "Data updates and insertions are convenient."
  ], 0, "Data integrity guarantees stored values remain accurate, valid, and compliant with constraints."],
  [10, "Intro & Architecture", "Data security can be understood as:", [
    "Preventing unauthorized or improper access from internal or external sources.",
    "Data consistency and integrity.",
    "Ease of database maintenance.",
    "Unifying standards, procedures, and data protection measures."
  ], 0, "Data security protects the database against unauthorized internal or external access and tampering."],
  [11, "Intro & Architecture", "What is the correct top-to-bottom order of levels in the 3-level database architecture?", [
    "External level, conceptual level, and model level.",
    "Conceptual level, internal level, and external level.",
    "External level, conceptual level, and internal level.",
    "Internal level, data model level, and external level."
  ], 2, "ANSI-SPARC 3-level architecture: External (View) → Conceptual (Logical) → Internal (Physical)."],
  [12, "Intro & Architecture", "A database user can access:", [
    "A fixed part of the database.",
    "Data depending on their granted access privileges.",
    "The entire database.",
    "Restricted data only."
  ], 1, "User access scope is determined strictly by assigned authorization privileges."],
  [13, "Intro & Architecture", "A user's view of the database is provided through:", [
    "The internal model.",
    "The external model.",
    "Both the external model and data model.",
    "The data model."
  ], 1, "The external (view) schema defines how individual users or user groups view the database."],
  [14, "Intro & Architecture", "An external schema (external model) is:", [
    "The information content of the entire database.",
    "The information content of a subset of data as seen by a specific user.",
    "The entire database from a user's perspective.",
    "A physical subset of the database."
  ], 1, "Each external view presents only the relevant portion of the database tailored to a user group."],
  [15, "Intro & Architecture", "The conceptual schema (conceptual model) is:", [
    "The data view at the external level.",
    "A subset of data from a user's perspective.",
    "A comprehensive, unified view of all data in the database.",
    "The information content of a single file."
  ], 2, "There is a single conceptual schema representing the entire database structure abstractly."],
  [16, "Intro & Architecture", "The internal schema (internal model) is:", [
    "An abstract representation at the conceptual level.",
    "Multiple physical representations of the database.",
    "The physical storage representation model of the database.",
    "One of several logical models."
  ], 2, "The internal level describes how data are physically stored on disk (files, indexes, pointers)."],
  [17, "Intro & Architecture", "The conceptual–internal mapping:", [
    "Guarantees physical data independence.",
    "Ensures interdependence between internal and external models.",
    "Prevents the storage structure from ever changing.",
    "Guarantees the database structure never changes."
  ], 0, "Conceptual–internal mapping isolates the conceptual schema from physical storage changes (physical data independence)."],
  [18, "Intro & Architecture", "The external–conceptual mapping defines:", [
    "The relationship between two external models.",
    "The relationship between two internal models.",
    "The correspondence between an external view and the conceptual schema.",
    "The relationship between the external model and internal model."
  ], 2, "External–conceptual mapping translates user views into the unified conceptual schema (logical data independence)."],
  [19, "Intro & Architecture", "A primary goal of a database system is:", [
    "Never changing access strategies.",
    "Never changing storage structures.",
    "Representing data in only one external view.",
    "Ensuring data independence."
  ], 3, "Data independence lets storage or logical schemas evolve without breaking application programs."],
  [20, "Intro & Architecture", "A DBMS (Database Management System) is:", [
    "Only a security tool.",
    "Only a schema drawing tool.",
    "A software system that controls access strategies and organizes database storage.",
    "A simple file editor."
  ], 2, "A DBMS manages both physical storage organization and query/access execution strategies."],
  [21, "Intro & Architecture", "A Database Administrator (DBA) is:", [
    "Only responsible for storage structures.",
    "Only responsible for backups.",
    "Only responsible for granting permissions.",
    "A person or team of IT specialists responsible for managing and controlling all operations of database systems."
  ], 3, "The DBA oversees schema design, storage, security, authorization, backup, recovery, and performance."],
  [22, "Intro & Architecture", "Data constraints are:", [
    "Mathematical theorems and axioms.",
    "Syntax rules only.",
    "Relationships between entities only.",
    "Rules and regulations governing valid data values and relationships."
  ], 3, "Constraints define the rules that database states must satisfy to remain valid."],
  [23, "Intro & Architecture", "Type constraints (domain constraints) define:", [
    "Database naming rules.",
    "The data type and properties of attributes when creating a database.",
    "Database access control rules.",
    "Relationships between entities."
  ], 1, "Type/domain constraints specify permissible data types and domains for each attribute."],
  [24, "Intro & Architecture", "Analytical (arithmetic) constraints represent:", [
    "Relationships among attributes expressed via mathematical formulas/expressions.",
    "Data structure syntax rules.",
    "Relational algebra operations.",
    "Attribute data type definitions."
  ], 0, "Analytical constraints express quantitative rules among attributes (e.g., Total = Qty * Price)."],
  [25, "Intro & Architecture", "Logical constraints represent:", [
    "Comparison operators only.",
    "Relationships among attributes expressed by mathematical formulas.",
    "Relationships among attributes expressed by functional dependencies.",
    "Relational algebra operators."
  ], 2, "In classical relational theory, logical constraints among attributes are formalized as functional dependencies."],
  [26, "Intro & Architecture", "In the Client–Server database model:", [
    "Only the server performs all tasks.",
    "Clients run applications and send requests to a server connected to the database; the server processes requests and returns results to clients.",
    "Clients only request printing services.",
    "Clients store the entire master database."
  ], 1, "Client–Server separates application UI/logic on clients from centralized DBMS processing on the server."],
  [27, "Data Models", "Key characteristics of a good data model include:", [
    "Simplicity only.",
    "Unstructured data representation.",
    "Stability, simplicity, redundancy control, symmetry, and a solid theoretical foundation.",
    "Unrestricted access for every user."
  ], 2, "A sound data model offers stability, simplicity, symmetry, redundancy control, and formal mathematical theory."],
  [28, "Data Models", "Choosing the best data model depends primarily on:", [
    "Ease of drawing only.",
    "Zero storage cost.",
    "The organization's data retrieval and exploitation requirements.",
    "Operating system vendor."
  ], 2, "The optimal data model depends on how the organization queries, updates, and exploits its information."],
  [29, "Data Models", "Which of the following models is generally better at limiting data redundancy compared to hierarchical/network legacy models?", [
    "All data models equally.",
    "Object-oriented (and relational) data models.",
    "Hierarchical database model.",
    "Flat file systems."
  ], 1, "Hierarchical models suffer severe redundancy (repeating child subtrees); modern object/relational models curb redundancy better."],
  [30, "Data Models", "Which data model does NOT directly accept many-to-many (M:N) relationships?", [
    "Graph model.",
    "Hierarchical database model.",
    "All data models.",
    "Distributed model."
  ], 1, "The hierarchical model enforces strict tree (1:N) parent–child links and cannot directly represent M:N relationships."],
  [31, "Data Models", "A Hierarchical Database Model represents data using:", [
    "Arbitrary pointers.",
    "A tree structure.",
    "Entity-relationship diagrams.",
    "Two-dimensional tables."
  ], 1, "Hierarchical databases organize record types in parent–child tree hierarchies."],
  [32, "Data Models", "In a hierarchical database model:", [
    "A tree may have no root record.",
    "Trees may exist without root or dependent records.",
    "Dependent (child) records exist if and only if their root/parent record exists.",
    "Trees may contain only dependent records."
  ], 2, "In a hierarchy, child records are existence-dependent on their parent/root record."],
  [33, "Data Models", "What happens when the single root record of a tree in a hierarchical database is deleted?", [
    "Information conflict only.",
    "Information redundancy.",
    "Data becomes normalized.",
    "Data loss (all dependent descendant records are also lost)."
  ], 3, "Deleting a root node cascades and destroys all child records beneath it in the tree."],
  [34, "Data Models", "In a hierarchical model, data loss occurs when deleting:", [
    "The root record.",
    "All dependent records.",
    "The tree index.",
    "A unique dependent record that holds the only copy of needed data."
  ], 0, "Deleting the root record removes the entire subtree, causing deletion anomaly / data loss."],
  [35, "Data Models", "Searching for information in a hierarchical database:", [
    "Becomes increasingly complex as the hierarchical database grows larger.",
    "Is always simple and convenient.",
    "Is always easy to manipulate.",
    "Is always fast and symmetric."
  ], 0, "Navigating deep trees requires traversing paths from the root, making large hierarchical searches complex."],
  [36, "Data Models", "In the hierarchical model, data is represented:", [
    "In each tree containing one root record and dependent records.",
    "In a single flat file.",
    "As an undirected graph.",
    "As relational tables."
  ], 0, "Each hierarchical tree has a single root record type with dependent child record types below it."],
  [37, "Data Models", "When manipulating data using DML in a hierarchical database:", [
    "There is a high risk of information anomalies.",
    "Data integrity is automatically guaranteed.",
    "Full data independence is guaranteed.",
    "Zero redundancy is guaranteed."
  ], 0, "Tree structures duplicate shared children across branches, leading to insertion, update, and deletion anomalies."],
  [38, "Data Models", "Structural characteristics of the Network data model allow:", [
    "1:1 and 1:N (many-to-one) links directly (representing M:N via link records).",
    "Only 1:1 links.",
    "Unconstrained M:N links without link records.",
    "No links between records."
  ], 0, "CODASYL Network model uses 1:1 and 1:N owner–member set links (M:N is decomposed via connector/link records; see Q261)."],
  [39, "Data Models", "How is data represented in the Network database model?", [
    "Two-dimensional tables.",
    "Links connecting records to form a directed graph.",
    "Simple text symbols.",
    "Strict tree structures only."
  ], 1, "Network databases represent records and owner–member links as a directed graph."],
  [40, "Data Models", "In a Network database, inserting new records:", [
    "Always creates information conflicts.",
    "Always creates redundancy.",
    "Maintains consistency and integrity better than hierarchical trees (records can exist independently of a single root).",
    "Cannot be performed."
  ], 2, "Unlike strict hierarchies, network records can be inserted without requiring a single rigid parent root."],
  [41, "Data Models", "In a Network database, deleting records:", [
    "Always destroys integrity.",
    "Always loses unrelated data.",
    "Always causes conflicts.",
    "Maintains consistency and integrity better than hierarchical trees because shared records are linked via pointers rather than duplicated."
  ], 3, "Because network links share member records via sets rather than duplicating subtrees, deletion avoids hierarchical cascade loss."],
  [42, "Data Models", "In a Network database, modifying data content:", [
    "Always breaks integrity.",
    "Always increases redundancy.",
    "Causes data conflicts.",
    "Does not cause data conflicts because shared records are stored once and referenced via links."
  ], 3, "Shared records are updated in one place, avoiding duplicate update conflicts."],
  [43, "Data Models", "When performing search queries in a Network database:", [
    "Queries and query results are asymmetric (navigational pointer traversal).",
    "Queries are always symmetric.",
    "Queries are independent of physical links.",
    "Searching is trivial regardless of size."
  ], 0, "Network queries depend on navigational access paths, making queries asymmetric and complex as size grows."],
  [44, "Data Models", "The data structure in a Network database model is:", [
    "Overly complex due to too many links among entity record occurrences.",
    "Limited to 2 entities.",
    "Too simple.",
    "Free of pointers."
  ], 0, "Managing dense pointer/link networks makes network schemas very complex to design and maintain."],
  [45, "Relational Model", "In the Relational Database Model:", [
    "Column order is critical.",
    "Both column order and row order are unimportant (tuples form an unordered set).",
    "Row order is critical.",
    "Rows must be sorted by primary key physically."
  ], 2, "In formal relational theory, a relation is a set of tuples so row order is irrelevant (and attribute order is irrelevant when named)."],
  [46, "Relational Model", "In the relational data structure:", [
    "Links between tuples are represented solely by attribute values in columns (e.g., Foreign Key matching Primary Key).",
    "Links use physical disk pointers.",
    "Links form a tree structure.",
    "Links exist only within one column."
  ], 0, "Relational databases connect tables purely via matching data values (PK–FK), with no physical pointers exposed."],
  [47, "Relational Model", "Data in the relational model is:", [
    "Represented in a tree structure.",
    "Represented uniformly in a single structure (relations / tables).",
    "Represented in a network graph.",
    "Represented in many incompatible ways."
  ], 1, "Every entity and relationship is uniformly represented as a 2D relation (table)."],
  [48, "Relational Model", "Relational Data Manipulation Language (DML):", [
    "Consists of operations built on Relational Algebra (plus insert, update, delete).",
    "Contains only arithmetic operations.",
    "Contains only file copy operations.",
    "Contains only set union and difference."
  ], 0, "Relational DML is grounded mathematically in Relational Algebra / Relational Calculus."],
  [49, "Relational Model", "When storage/update operations are performed on well-normalized relations:", [
    "Anomalies occur and integrity is lost.",
    "No information anomalies occur and data integrity is preserved.",
    "Queries cannot be executed.",
    "Data independence is lost."
  ], 1, "Normalized relational tables avoid insert/update/delete anomalies and preserve data integrity."],
  [50, "Relational Model", "The result of any relational algebra / data manipulation query operation is:", [
    "A scalar expression.",
    "A flat binary file.",
    "A relation (closure property).",
    "Multiple unrelated files."
  ], 2, "Closure property of relational algebra: every operation on relations produces a relation."],
  [51, "Relational Model", "Relational Data Manipulation Language is characterized as:", [
    "Lacking data integrity.",
    "Simple but inconvenient for users.",
    "Complex and lossy.",
    "Simple and convenient for users (nonprocedural/high-level)."
  ], 3, "Relational query languages (like SQL) are concise, declarative, and user-friendly."],
  [52, "ER & Relational Model", "The Entity-Relationship (ER) model allows us to describe:", [
    "Physical disk sectors.",
    "Network topology.",
    "SQL storage files.",
    "The conceptual schema of an organization."
  ], 3, "ER modeling is the standard tool for conceptual database design."],
  [53, "ER & Relational Model", "The basic Entity-Relationship (ER) model consists of which object classes?", [
    "Entities and attributes only.",
    "Environment and boundaries.",
    "Entities, relationships, and attributes.",
    "Relationships only."
  ], 2, "The three core building blocks of ER models are Entities, Attributes, and Relationships."],
  [54, "ER & Relational Model", "In the ER model, entities are:", [
    "Relationships only.",
    "Real-world data objects about which information is stored.",
    "Links connecting attributes.",
    "SQL queries."
  ], 1, "An entity is a distinguishable real-world object or concept represented in the database."],
  [55, "ER & Relational Model", "R is a relation over attribute set Ω = {a₁, a₂, ..., aₙ} if and only if:", [
    "R(Ω) ⊇ D(a₁) × D(a₂) × ... × D(aₙ)",
    "R(Ω) ⊃ D(a₁) × D(a₂) × ... × D(aₙ)",
    "R(Ω) ⊆ D(a₁) × D(a₂) × ... × D(aₙ)",
    "R(Ω) ⊂ D(a₁) × D(a₂) × ... × D(aₙ)"
  ], 2, "Mathematically, a relation R(Ω) is a subset (⊆) of the Cartesian product of its attribute domains."],
  [56, "ER & Relational Model", "X is a subset of attributes, denoted X ⊆ Ω, if and only if:", [
    "Every attribute of X is also an attribute of Ω.",
    "Every attribute of Ω exists.",
    "Every attribute of Ω is also an attribute of X.",
    "If ∀A ∈ Ω, then A ∈ X."
  ], 0, "By set definition, X ⊆ Ω means ∀A ∈ X ⇒ A ∈ Ω."],
  [57, "ER & Relational Model", "The projection of attribute set X on tuple r (denoted r[X]) means:", [
    "X contains r.",
    "The values of X contain the values of r.",
    "r ⊆ X.",
    "The values of tuple r restricted to the attributes in X."
  ], 3, "r[X] extracts the component values of tuple r corresponding to the attributes in X."],
  [58, "FDs & Keys", "Logical constraints in a relational schema are:", [
    "Relationships among attributes expressed by functional dependencies.",
    "Only 1:1, 1:N, and M:N links.",
    "Relationships expressed purely by arithmetic formulas.",
    "Domain data type checks only."
  ], 0, "Logical constraints between attribute sets are modeled via functional dependencies (FDs)."],
  [59, "FDs & Keys", "Let X and Y be subsets of Ω. The functional dependency X → Y means:", [
    "(∃r, s ∈ R)(r[X] = s[X]) implies r[Y] = s[Y].",
    "Each value of X uniquely determines a single value of Y (for all tuples r, s ∈ R, r[X] = s[X] ⇒ r[Y] = s[Y]).",
    "When X values match, Y can have multiple different values.",
    "(∃r, s ∈ R) with differing X values have differing Y values."
  ], 1, "X → Y holds iff any two tuples matching on X must also match on Y (one X value determines one Y value)."],
  [60, "FDs & Keys", "Which of the following is a valid Functional Dependency in reality?", [
    "Full Name → National ID Number",
    "Full Name → Home Address",
    "Full Name → Home Phone Number",
    "National ID Number → Full Name"
  ], 3, "Two people can share a Full Name, so Full Name does not determine ID/Address/Phone; a unique National ID determines Full Name."],
  [61, "FDs & Keys", "Armstrong's basic axioms for functional dependencies consist of which three rules?", [
    "Reflexivity, Union, and Decomposition.",
    "Reflexivity, Transitivity, Union, and Decomposition.",
    "Reflexivity, Augmentation, Union, and Decomposition.",
    "Reflexivity, Augmentation, and Transitivity."
  ], 3, "The 3 fundamental Armstrong axioms are Reflexivity, Augmentation, and Transitivity (Union/Decomposition are derived)."],
  [62, "FDs & Keys", "Which statement defines the Reflexivity rule in Armstrong's axioms?", [
    "If B ⊆ A ⇒ B → A.",
    "If B ⊆ A ⇒ A → B.",
    "If B ⊆ A ⇒ A ∩ B.",
    "If A ⊆ B ⇒ A → B."
  ], 1, "Reflexivity: if Y ⊆ X (here B ⊆ A), then X → Y (A → B)."],
  [63, "FDs & Keys", "Which statement follows from the Augmentation rule in Armstrong's axioms?", [
    "If A → B ⇒ B → A.",
    "If A → B ⇒ A → BC.",
    "If A → B ⇒ BC → A.",
    "If A → B ⇒ AC → B (and AC → BC)."
  ], 3, "Augmentation allows adding attributes to the LHS (and optionally RHS): A → B ⇒ AC → BC ⇒ AC → B."],
  [64, "FDs & Keys", "Which statement defines the Transitivity rule in Armstrong's axioms?", [
    "If A → B and B → C ⇒ A → C.",
    "If A → B and B → C ⇒ AC → B.",
    "If A → B and B → C ⇒ AB → C.",
    "If A → B and B → C ⇒ AC → BC."
  ], 0, "Transitivity: A → B and B → C implies A → C."],
  [65, "FDs & Keys", "If A → B and A → C, then by the Union rule we can infer:", [
    "AA → C",
    "A → AB",
    "A → BC",
    "AB → BC"
  ], 2, "Union rule: A → B and A → C implies A → BC."],
  [66, "FDs & Keys", "If A → BC, then by the Decomposition rule we can infer:", [
    "AC → B and A → CC",
    "A → C only",
    "A → B and A → C",
    "A → B only"
  ], 2, "Decomposition rule: A → BC implies both A → B and A → C."],
  [67, "FDs & Keys", "Given F = {A → B, C → X, BX → Z}, which functional dependency belongs to F⁺?", [
    "AB → C ∈ F⁺",
    "A → Z ∈ F⁺",
    "CB → Z ∈ F⁺",
    "AC → Z ∈ F⁺"
  ], 3, "(AC)⁺: AC → B (via A→B) → X (via C→X) → Z (via BX→Z), so AC → Z ∈ F⁺."],
  [68, "FDs & Keys", "A → B ∈ F is a FULL functional dependency if and only if:", [
    "∀A' ⊂ A, A' → B ∉ F",
    "∀A' ⊂ A, A' → B ∈ F⁺",
    "∀A' ⊂ A, A' → B ∉ F⁺",
    "∀A' ⊂ A, A' → B ∈ F"
  ], 2, "A → B is full iff NO proper subset A' ⊂ A implies B in the closure F⁺."],
  [69, "FDs & Keys", "A → B ∈ F is a PARTIAL (non-full) functional dependency if and only if:", [
    "∃A' ⊂ A such that A' → B ∈ F⁺",
    "∀A' ⊂ A such that A' → B ∉ F⁺",
    "∀A' ⊂ A such that A' → B ∈ F⁺",
    "∃A' ⊂ A such that A' → B ∉ F⁺"
  ], 0, "A dependency is partial if there EXISTS a proper subset A' ⊂ A that already determines B."],
  [70, "FDs & Keys", "Which of the following is a FULL functional dependency?", [
    "(OrdinalNumber, ClassID) → StudentFullName",
    "(NationalID, EmployeeID) → WorkHistory",
    "(InvoiceNo, CustomerID) → CustomerName",
    "(NewspaperID, CustomerID) → NewspaperPrice"
  ], 0, "OrdinalNumber within a class needs BOTH (OrdinalNumber, ClassID) to identify a student; in the others, one part already determines the RHS."],
  [71, "FDs & Keys", "The attribute closure X⁺ of attribute set X with respect to F is defined as:", [
    "X⁺ := {Y | X → Y ∈ F⁺}",
    "X⁺ := X ∪ {B | A → B ∈ F⁺}",
    "X₀ ⊆ X₁ ⊆ X₂ ⊆ ... ⊆ Xₙ",
    "X⁺ := X ∪ {B | A → B ∈ F⁺, A ⊆ X₀, B ∉ X₀} (single step only)"
  ], 0, "X⁺ is the set of all attributes Y such that X → Y ∈ F⁺."],
  [72, "FDs & Keys", "X → Y ∈ F⁺ holds if and only if:", [
    "Y⁺ ⊇ X",
    "Y ⊆ X⁺",
    "Y⁺ ⊆ X",
    "Y ⊇ X⁺"
  ], 1, "Fundamental closure membership theorem: X → Y ∈ F⁺ iff Y ⊆ X⁺."],
  [73, "FDs & Keys", "Given F = {AB → C, D → EG, C → A, BE → C, BC → D, CG → BD, ACD → B, CE → AG}, compute {BD}⁺:", [
    "{BD}⁺ = ABCDEG",
    "{BD}⁺ = ACDE",
    "{BD}⁺ = ABCD",
    "{BD}⁺ = AB"
  ], 0, "Start {B,D} → D→EG gives {B,D,E,G} → BE→C gives {B,C,D,E,G} → C→A gives {A,B,C,D,E,G}."],
  [74, "FDs & Keys", "Given F = {A → B, B → C, BC → D, DA → B}, which statement is TRUE?", [
    "A⁺ = ABCD and A → AD ∉ F⁺",
    "A⁺ = ABCD and A → AD ∈ F⁺",
    "A⁺ ⊂ ABCD and A → AD ∈ F⁺",
    "A⁺ = ABC and A → AD ∈ F⁺"
  ], 1, "A⁺ = {A} → B → C → D = ABCD; since AD ⊆ A⁺, A → AD ∈ F⁺."],
  [75, "FDs & Keys", "Given F = {A → B, C → X, BX → Z}, which statement is TRUE?", [
    "AC → Z ∈ F⁺",
    "AC ⊄ Z⁺",
    "AC ⊇ Z⁺",
    "AC → Z ∉ F⁺"
  ], 0, "(AC)⁺ = {A,C,B,X,Z}, so Z ∈ (AC)⁺ and AC → Z ∈ F⁺."],
  [76, "FDs & Keys", "Given F = {A → B, C → D} with C ⊆ B, which statement is TRUE?", [
    "A → D ∈ F⁺",
    "A → D ∉ F⁺",
    "D ⊄ A⁺",
    "D⁺ = A⁺"
  ], 0, "Since C ⊆ B, Reflexivity gives B → C; by Transitivity A → B → C → D, hence A → D ∈ F⁺."],
  [77, "FDs & Keys", "A dependency X → Y ∈ F is REDUNDANT if and only if:", [
    "X → Y is logically implied by F.",
    "X → Y is NOT logically implied by G := F − {X → Y}.",
    "X → Y is not implied by F.",
    "X → Y is logically implied by G := F − {X → Y}."
  ], 3, "An FD is redundant if removing it from F still yields the exact same closure (X → Y ∈ (F − {X → Y})⁺)."],
  [78, "FDs & Keys", "A dependency X → Y ∈ F is NON-REDUNDANT if and only if:", [
    "X → Y ∈ G⁺ := (F − {X → Y})⁺",
    "X → Y ∉ F⁺",
    "X → Y ∈ F⁺",
    "X → Y ∉ G⁺ := (F − {X → Y})⁺"
  ], 3, "It is non-redundant iff it cannot be derived from the remaining FDs in F − {X → Y}."],
  [79, "FDs & Keys", "Left-hand attribute A₁ is extraneous in A₁A₂ → B ∈ F⁺ if and only if:", [
    "(F − {A₁A₂ → B} ∪ A₂)⁺ ≡ F⁺",
    "(F − {A₁A₂ → B} ∪ A₁)⁺ ≡ F⁺",
    "(F − {A₁A₂ → B} ∪ {A₂ → B})⁺ ≡ F⁺",
    "(F − {A₁A₂ → B} ∪ {A₂ → B})⁺ ≠ F⁺"
  ], 2, "Dropping A₁ from the LHS produces an equivalent set of FDs iff replacing A₁A₂ → B with A₂ → B preserves F⁺."],
  [80, "FDs & Keys", "Given F = {X → Z, XY → WP, XY → ZWQ, XZ → R}, which statement about XY → WP is TRUE?", [
    "XY → WP has extraneous attribute X.",
    "XY → WP has NO extraneous left-hand attribute.",
    "XY → WP has extraneous attribute P.",
    "XY → WP has extraneous attribute Y."
  ], 1, "Under F: X⁺ = {X,Z,R} (no WP) and Y⁺ = {Y} (no WP), so neither X nor Y is extraneous in XY → WP."],
  [81, "FDs & Keys", "X is a candidate key of relation schema s = <Ω, F> if and only if:", [
    "For all Z ⊂ X, (Z → Ω) ∈ F⁺.",
    "(X → Ω) ∈ F⁺ and for all Z ⊂ X, (Z → Ω) ∈ F⁺.",
    "(X → Ω) ∈ F⁺ and for all proper subsets Z ⊂ X, (Z → Ω) ∉ F⁺.",
    "(X → Ω) ∈ F⁺ only."
  ], 2, "A candidate key must be a superkey (X → Ω ∈ F⁺) and minimal (no proper subset Z ⊂ X determines Ω)."],
  [82, "FDs & Keys", "Values of key attributes (primary key components) are constrained so that they:", [
    "May accept NULL values.",
    "Cannot accept NULL or undefined values.",
    "May accept NULL or undefined values.",
    "Cannot be NULL, but may be undefined."
  ], 1, "Entity Integrity prohibits NULL/undefined values in any part of a primary key."],
  [83, "FDs & Keys", "Prime (key) attributes are:", [
    "Attributes not contained in any key.",
    "Only foreign keys.",
    "Non-key attributes.",
    "Attributes that are members (elements) of a candidate key."
  ], 3, "A prime attribute is any attribute belonging to at least one candidate key."],
  [84, "FDs & Keys", "Non-prime (non-key) attributes are:", [
    "Attributes appearing in every key.",
    "The set {A | A ∉ K for every candidate key K}.",
    "The set {A | A ∈ K for some key K}.",
    "All attributes of Ω."
  ], 1, "An attribute is non-prime iff it does not belong to any candidate key of the relation."],
  [85, "Normalization", "A core objective of database systems (specifically 3-level architecture) is:", [
    "Data dependency.",
    "Physical coupling.",
    "Data independence.",
    "Redundant duplication."
  ], 2, "Data independence decouples application programs from underlying schema/storage modifications."],
  [86, "Normalization", "A lossless-join decomposition means that:", [
    "The original relation can be recovered from the projected sub-relations via Natural Join.",
    "The original relation is recovered via Cartesian product.",
    "The original relation is recovered via Union.",
    "The original relation is recovered via Selection and Projection."
  ], 0, "Lossless decomposition guarantees R = R₁ ⋈ R₂ ⋈ ... ⋈ Rₚ with zero spurious tuples."],
  [87, "Normalization", "φ[Ω₁, Ω₂, ..., Ωₚ] is a decomposition of relation schema S = <Ω, F> if:", [
    "Ω ⊇ Ω₁ ⊇ ... ⊇ Ωₚ",
    "Ω = Ω₁ ∪ Ω₂ ∪ ... ∪ Ωₚ, with Fᵢ := F|Ωᵢ and Sᵢ := <Ωᵢ, Fᵢ> = π_Ωᵢ(S)",
    "Ω₁ ⊆ ... ⊆ Ωₚ ⊆ Ω",
    "Ω = Ω₁ ∩ ... ∩ Ωₚ"
  ], 1, "A valid decomposition must cover every attribute of Ω via union: Ω = Ω₁ ∪ ... ∪ Ωₚ."],
  [88, "Normalization", "For a decomposition φ[Ω₁, ..., Ωₚ], the projected set of functional dependencies on Ωᵢ is:", [
    "Fᵢ := F|Ωᵢ = π_Ωᵢ(F), for i = 1..p",
    "Always equal to the full original F.",
    "Always equal to F⁺.",
    "The empty set."
  ], 0, "Each sub-schema Sᵢ inherits the projection of F⁺ onto its attribute subset Ωᵢ."],
  [89, "Normalization", "For a decomposition φ[Ω₁, ..., Ωₚ], the projected sub-relations of R on Ωᵢ (i = 1..p) are:", [
    "Attributes Ω₁ ∩ ... ∩ Ωₚ",
    "Attributes Ω₁ ∪ ... ∪ Ωₚ",
    "R_Ωᵢ := π_Ωᵢ(R), for i = 1..p",
    "R itself."
  ], 2, "Each decomposed relation instance is obtained by projecting R onto Ωᵢ: R_Ωᵢ = π_Ωᵢ(R)."],
  [90, "Normalization", "φ[Ω₁, ..., Ωₚ] is a decomposition–natural join of a relation schema if:", [
    "It only joins tables.",
    "It decomposes and performs a Cartesian product.",
    "It is a decomposition followed by the natural join of the projected relations.",
    "It is a selection."
  ], 2, "Decomposition–natural join projects R onto Ω₁..Ωₚ and recomposes them via natural join."],
  [91, "Normalization", "A decomposition φ[Ω₁, ..., Ωₚ] is LOSSLESS if:", [
    "The natural join of projections strictly contains more tuples than R.",
    "The natural join of the projected relations is EXACTLY equal to the original relation R.",
    "The natural join has fewer tuples than R.",
    "Only some attributes match."
  ], 1, "Lossless join means ⋈ᵢ π_Ωᵢ(R) = R (exact equality, no extra spurious tuples)."],
  [92, "Normalization", "The main goal of decomposing a relational schema during normalization is:", [
    "Only to speed up joins.",
    "Only to add more tables.",
    "To eliminate information (update/insert/delete) anomalies during storage operations.",
    "To make queries longer."
  ], 2, "Decomposition eliminates redundancy-driven insertion, deletion, and modification anomalies."],
  [93, "Normalization", "Data normalization is necessary because:", [
    "Key values can be NULL.",
    "Performing storage operations (insert, update, delete) on unnormalized relations produces information anomalies.",
    "Natural join is slow.",
    "SELECT queries cause anomalies."
  ], 1, "Unnormalized schemas suffer insertion, update, and deletion anomalies during DML operations."],
  [94, "Normalization", "Information anomalies are problematic because they:", [
    "Hinder safe updates and insertions (and storage operations in general).",
    "Speed up database queries.",
    "Prevent SELECT statements.",
    "Hinder performing storage operations reliably without corruption/loss."
  ], 3, "Anomalies corrupt data or block valid insert, update, and delete storage operations."],
  [95, "Normalization", "The goal of database normalization is:", [
    "Increasing file size.",
    "Eliminating information anomalies to the highest practical degree.",
    "Removing all foreign keys.",
    "Preventing user access."
  ], 1, "Normalization systematically removes redundancy and update anomalies."],
  [96, "Normalization", "The process of database normalization is:", [
    "Decomposing schemas with slight information loss.",
    "Executing search queries.",
    "Changing data types.",
    "Decomposing relational schemas into higher normal forms WITHOUT losing information (lossless)."
  ], 3, "Normalization decomposes relations losslessly into well-structured higher normal forms."],
  [97, "Normalization", "Database normalization theory is fundamentally based on which concept?", [
    "File pointers.",
    "Functional dependencies.",
    "Physical disk blocks.",
    "Hardware memory."
  ], 1, "1NF–BCNF definitions and decomposition algorithms are built directly upon functional dependencies."],
  [98, "Normalization", "A relational schema is considered well-normalized if:", [
    "It produces no information anomalies (every non-key attribute depends on the key, the whole key, and nothing but the key).",
    "It has only one table.",
    "It has no candidate keys.",
    "Every column allows multivalued lists."
  ], 0, "A well-normalized schema eliminates update anomalies via clean dependency structure."],
  [99, "Normalization", "A relation R is in First Normal Form (1NF) if and only if:", [
    "An attribute holds multiple values per cell.",
    "All attributes contain only atomic (indivisible) values.",
    "The relation has many rows.",
    "The relation has many columns."
  ], 1, "1NF requires atomic (single) values in every attribute domain — no multivalued or repeating groups."],
  [100, "Normalization", "A relation in only 1NF is often unacceptable in practice because:", [
    "It has no columns.",
    "Storage operations (insert/update/delete) frequently cause information anomalies due to partial and transitive dependencies.",
    "It cannot be queried with SELECT.",
    "It cannot have a primary key."
  ], 1, "1NF tables still suffer anomalies from partial and transitive dependencies."],
  [101, "Normalization", "A relation R is in Second Normal Form (2NF) if and only if:", [
    "It is in 1NF and every non-prime attribute is FULLY functionally dependent on every candidate key.",
    "It is in 1NF and non-prime attributes are partially dependent on the key.",
    "There exists X → Y ∈ F⁺ where X is a proper subset of a key and Y is non-prime.",
    "It is in 1NF and at least one non-prime attribute depends on the key."
  ], 0, "2NF = 1NF + no partial functional dependency of any non-prime attribute on a proper subset of any candidate key."],
  [102, "Normalization", "A relation that is only in 2NF (not 3NF) is still problematic because:", [
    "It cannot be queried.",
    "Its closure is too big.",
    "Insertion/deletion/update anomalies can still occur (e.g., inability to insert independent facts due to transitive dependencies).",
    "It violates 1NF."
  ], 2, "Transitive dependencies in 2NF still cause insertion, deletion, and modification anomalies."],
  [103, "Normalization", "In an unnormalized / 2NF table with composite key (RouteID, CableID), can you insert information about a new Cable type before it is installed on any Route?", [
    "No, due to insertion anomaly (part of the primary key RouteID would be NULL/undefined).",
    "No, because primary key values cannot be NULL/undefined.",
    "No, due to naming conflict.",
    "Yes, easily."
  ], 1, "Entity integrity forbids inserting a row when part of its primary key is unknown/NULL (classic insertion anomaly)."],
  [104, "Normalization", "A relation R is in Third Normal Form (3NF) if and only if:", [
    "No X → Y ∈ F⁺ exists at all.",
    "There does NOT exist X → Y ∈ F⁺ with X⁺ ≠ Ω, Y ⊄ X, and Y non-prime.",
    "There exists X → Y ∈ F⁺ with Y non-prime.",
    "Every attribute is a primary key."
  ], 1, "3NF forbids any non-trivial FD X → Y where X is NOT a superkey (X⁺ ≠ Ω) and Y is a non-prime attribute."],
  [105, "Normalization", "In a 3NF relation:", [
    "No non-prime attributes depend on the key.",
    "Every non-prime attribute depends fully and non-transitively on the key (no partial and no transitive dependencies).",
    "Transitive dependencies exist.",
    "Attributes may be multivalued."
  ], 1, "3NF eliminates both partial dependencies (from 2NF) and transitive dependencies on non-prime attributes."],
  [106, "Normalization", "A 3NF relation is generally acceptable in practical database design because:", [
    "It requires zero storage.",
    "It has no foreign keys.",
    "Its FD closure is huge.",
    "It eliminates update anomalies caused by partial and transitive dependencies during storage operations."
  ], 3, "3NF removes partial and transitive dependency anomalies while preserving both lossless joins and dependencies."],
  [107, "Normalization", "What normal form is a relation with attributes (ID, FullName, Address) where ID is the single-attribute key and there are no FDs between FullName and Address?", [
    "3NF (and BCNF)",
    "2NF, not 3NF",
    "1NF, not 2NF",
    "2NF only"
  ], 0, "Single-attribute key ID determines FullName and Address with no transitive dependency → 3NF (and BCNF)."],
  [108, "Normalization", "A 1NF relation can be transformed into a set of 3NF relations by:", [
    "Removing transitive dependencies only.",
    "Removing partial dependencies only.",
    "Removing both partial dependencies and transitive dependencies on keys.",
    "Removing full dependencies."
  ], 2, "1NF → 2NF removes partial dependencies; 2NF → 3NF removes transitive dependencies."],
  [109, "Normalization", "Converting a 1NF relation into 3NF relations is a process that:", [
    "Eliminates update anomalies WITHOUT losing information (lossless decomposition).",
    "Eliminates anomalies with information loss.",
    "Only removes anomalies without preserving data.",
    "Only splits columns randomly."
  ], 0, "Proper normalization to 3NF eliminates anomalies while guaranteeing lossless join."],
  [110, "Relational Algebra & SQL", "A Data Manipulation Language (DML) is:", [
    "A set of drawing symbols.",
    "A set of hardware rules.",
    "A set of operations used to query and manipulate data in database systems.",
    "Only an update command."
  ], 2, "DML provides operations to retrieve, insert, update, and delete data in a database."],
  [111, "Relational Algebra & SQL", "The operands of relational algebra operations are:", [
    "Single attributes.",
    "Arithmetic expressions.",
    "Single n-tuples.",
    "Relations."
  ], 3, "Relational algebra takes relations as operands and returns a relation as output."],
  [112, "Relational Algebra & SQL", "The result of a relational data manipulation query is:", [
    "A relation.",
    "A raw text file.",
    "A character string.",
    "A database engine."
  ], 0, "Every relational algebra expression evaluates to a relation."],
  [113, "Relational Algebra & SQL", "The INSERT operation:", [
    "Inserts information about a new entity/tuple into the database.",
    "Adds new columns to the schema.",
    "Inserts random binary bytes.",
    "Inserts a specific record from a buffer into a relation."
  ], 0, "INSERT adds one or more new tuples representing entity/relationship instances into a relation."],
  [114, "Relational Algebra & SQL", "The DELETE operation (DML):", [
    "Deletes an attribute or group of attributes.",
    "Deletes a table schema.",
    "Deletes the entire DBMS.",
    "Deletes a tuple or a set of tuples from a relation."
  ], 3, "DML DELETE removes one or more tuples matching a condition (unlike DDL DROP/ALTER)."],
  [115, "Relational Algebra & SQL", "The UPDATE (modify) operation:", [
    "Modifies attribute values of one tuple or a group of tuples.",
    "Deletes columns.",
    "Modifies table schemas.",
    "Drops the relation."
  ], 0, "UPDATE changes data values within existing tuples matching the WHERE condition."],
  [116, "Relational Algebra & SQL", "The Selection (σ) operation in relational algebra:", [
    "Creates a new relation with all rows.",
    "Creates a new relation containing only tuples satisfying a specified predicate.",
    "Creates functional dependencies.",
    "Extracts only unique column names."
  ], 1, "Selection σ_p(R) filters rows that evaluate predicate p to True."],
  [117, "Relational Algebra & SQL", "The Projection (π) operation in relational algebra:", [
    "Keeps all columns unchanged.",
    "Creates a new relation over a subset of attributes, automatically removing duplicate tuples.",
    "Filters rows by a predicate.",
    "Computes arithmetic transforms on columns."
  ], 1, "Projection selects specified columns and removes duplicate rows because relations are sets."],
  [118, "Relational Algebra & SQL", "The JOIN operation in relational algebra:", [
    "Creates an empty relation.",
    "Selects rows from a single table.",
    "Removes all attributes.",
    "Creates a new relation by combining tuples from multiple relations over common/matching attribute domains."
  ], 3, "JOIN combines related tuples from two relations based on a join condition over matching domains."],
  [119, "Relational Algebra & SQL", "The Union of two union-compatible relations R₁ and R₂ is defined as:", [
    "R₁ ∪ R₂ = {t | t ∈ R₁ or t ∈ R₂}",
    "R₁ ∪ R₂ = {t | t ∈ R₁ and t ∉ R₂}",
    "R₁ ∪ R₂ = {t | t ∈ R₁ and t ∈ R₂}",
    "R₁ ∪ R₂ = {t | t ∉ R₁ or t ∈ R₂}"
  ], 0, "Union contains every tuple belonging to R₁ OR R₂ (or both), without duplicates."],
  [120, "Relational Algebra & SQL", "The Intersection of two union-compatible relations R₁ and R₂ is defined as:", [
    "R₁ ∩ R₂ = {t | t ∈ R₁ or t ∈ R₂}",
    "R₁ ∩ R₂ = {t | t ∉ R₁ or t ∉ R₂}",
    "R₁ ∩ R₂ = {t | t ∉ R₁ and t ∉ R₂}",
    "R₁ ∩ R₂ = {t | t ∈ R₁ and t ∈ R₂}"
  ], 3, "Intersection contains tuples present in BOTH R₁ AND R₂."],
  [121, "Relational Algebra & SQL", "The Set Difference of two union-compatible relations R₁ and R₂ is defined as:", [
    "R₁ − R₂ = {t | t ∈ R₁ or t ∉ R₂}",
    "R₁ − R₂ = {t | t ∈ R₁ or t ∈ R₂}",
    "R₁ − R₂ = {t | t ∈ R₁ and t ∈ R₂}",
    "R₁ − R₂ = {t | t ∈ R₁ and t ∉ R₂}"
  ], 3, "Difference R₁ − R₂ contains tuples that are in R₁ AND NOT in R₂."],
  [122, "Relational Algebra & SQL", "The Cartesian Product of R₁(Ω) and R₂(Σ) is defined as:", [
    "R₁ × R₂ = {t | t[Ω] ∈ R₁ and t[Σ] ∉ R₂}",
    "R₁ × R₂ = {t | t[Ω] ∈ R₁ or t[Σ] ∈ R₂}",
    "R₁ × R₂ = {t | t[Ω] ∈ R₁ or t[Σ] ∉ R₂}",
    "R₁ × R₂ = {t | t[Ω] ∈ R₁ and t[Σ] ∈ R₂}"
  ], 3, "Every combined tuple t has its Ω-part in R₁ AND its Σ-part in R₂."],
  [123, "Relational Algebra & SQL", "The Selection operator σ_E(R) is formally defined as:", [
    "σ_E(R) = {t | t ∈ R and t[E] = 'False'}",
    "σ_E(R) = {t | t ∈ R and t[E] = 'True'}",
    "σ_E(R) = {t | t ∈ R or t[E] = 'False'}",
    "σ_E(R) = {t | t ∈ R or t[E] = 'True'}"
  ], 1, "Selection retains tuples t ∈ R for which predicate E evaluates to True."],
  [124, "Relational Algebra & SQL", "The Projection operator π_{A₁,A₂,...,Aₖ}(R) is formally defined as:", [
    "π_{A₁..Aₖ}(R) = {t[X] | t ∈ R} (X unspecified)",
    "π_{A₁..Aₖ}(R) = {t[X] | t ∈ R or X = (A₁,...,Aₖ)}",
    "π_{A₁..Aₖ}(R) = {t[X] | t ∈ R and X = (A₁, A₂, ..., Aₖ)}",
    "π_{A₁..Aₖ}(R) = {t | t ∈ R}"
  ], 2, "Projection extracts t[X] for every t ∈ R where X = (A₁, A₂, ..., Aₖ)."],
  [125, "Relational Algebra & SQL", "The Division of relation R₁(Ω) by R₂(Σ), where Σ ⊂ Ω, is defined as:", [
    "R₁ ÷ R₂ := {t | ∀s ∈ R₂, (t, s) ∈ R₁}",
    "R₁ ÷ R₂ := {t | ∀s ∈ R₁, (t, s) ∈ R₂}",
    "R₁ ÷ R₂ := {t | ∃s ∈ R₂, (t, s) ∈ R₁}",
    "R₁ ÷ R₂ := {t | ∃s ∈ R₁, (t, s) ∈ R₂}"
  ], 0, "A tuple t belongs to R₁ ÷ R₂ iff (t, s) appears in R₁ for EVERY tuple s ∈ R₂."],
  [126, "Relational Algebra & SQL", "An Equijoin between relations on matching attributes is equivalent to:", [
    "Performing a Cartesian Product followed by a Selection (with equality condition).",
    "Performing a Cartesian Product followed by a Projection.",
    "Performing Projection and Division.",
    "Performing Projection and Selection."
  ], 0, "Theta/Equijoin R ⋈_{R.A = S.B} S ≡ σ_{R.A = S.B}(R × S)."],
  [127, "Relational Algebra & SQL", "Which of the following is a syntactically valid relational algebra expression?", [
    "π_{T#,TC}(σ_{DAI>100}(R1))",
    "π(σ_{DAI>100}(R1))",
    "π_{T#,TC}(σ(R1))",
    "π_{T#,TC}(σ_{DAI>100})"
  ], 0, "Both π (attribute list T#, TC) and σ (predicate DAI>100) and the operand relation (R1) are properly specified."],
  [128, "Relational Algebra & SQL", "In SQL, Data Definition Language (DDL) includes which functions?", [
    "Creating, altering, and dropping relation schemas (and adding/altering/dropping columns).",
    "Only security and privileges.",
    "Creating, altering, and dropping relation structures — adding, altering, and dropping columns.",
    "Inserting and deleting tuples."
  ], 2, "DDL defines and modifies table structures and columns (CREATE, ALTER, DROP)."],
  [129, "Relational Algebra & SQL", "In SQL, Data Manipulation Language (DML) includes which functions?", [
    "Querying, inserting, updating, and deleting data.",
    "Security and authorization only.",
    "Creating and dropping table structures.",
    "Managing operating system files."
  ], 0, "DML handles SELECT, INSERT, UPDATE, and DELETE on table data."],
  [130, "Relational Algebra & SQL", "What is the correct syntactic clause order in a SQL SELECT statement?", [
    "SELECT, FROM, GROUP BY, HAVING, WHERE, ORDER BY",
    "SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY",
    "SELECT, FROM, GROUP BY, HAVING, ORDER BY (missing WHERE)",
    "SELECT, WHERE, FROM, GROUP BY, HAVING, ORDER BY"
  ], 1, "Standard SQL writing order: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY."],
  [131, "Relational Algebra & SQL", "What is the correct logical execution sequence of steps in a SQL SELECT statement?", [
    "Cartesian Product/Joins (FROM), Selection (WHERE), Grouping (GROUP BY/HAVING), Sorting (ORDER BY), Projection (SELECT).",
    "Cartesian Product/Joins (FROM), Selection (WHERE), Grouping (GROUP BY/HAVING), Projection (SELECT), and Sorting (ORDER BY).",
    "Selection, Cartesian Product, Grouping, Sorting, Projection.",
    "Selection, Cartesian Product, Grouping, Projection, Sorting."
  ], 1, "SQL logically evaluates FROM → WHERE → GROUP BY → HAVING → SELECT (projection) → ORDER BY (sorting)."],
  [132, "Relational Algebra & SQL", "Operators used in a WHERE clause typically include:", [
    "Arithmetic operators, comparison operators, and logical/set predicates.",
    "DDL commands.",
    "CREATE and DROP.",
    "ORDER BY clauses."
  ], 0, "WHERE conditions combine arithmetic expressions, comparisons (=, <>, <, >), LIKE, IN, BETWEEN, and AND/OR/NOT."],
  [133, "Relational Algebra & SQL", "Grouping of tuples for aggregate calculations is specified using which clause?", [
    "SELECT",
    "WHERE",
    "GROUP BY",
    "FROM"
  ], 2, "GROUP BY partitions rows into distinct groups before applying aggregate functions."],
  [134, "Relational Algebra & SQL", "In SELECT – FROM – WHERE, relational Selection (σ) corresponds to which clause?", [
    "GROUP BY HAVING",
    "SELECT",
    "WHERE",
    "FROM"
  ], 2, "WHERE implements the Selection (σ) filter on rows."],
  [135, "Relational Algebra & SQL", "In SELECT – FROM – WHERE, relational Projection (π) corresponds to which clause?", [
    "FROM",
    "SELECT",
    "GROUP BY HAVING",
    "WHERE"
  ], 1, "SELECT specifies the output columns (implementing Projection π, with DISTINCT for duplicate elimination)."],
  [136, "Relational Algebra & SQL", "The GROUP BY ... HAVING clause:", [
    "Only partitions rows into groups.",
    "Only sorts rows.",
    "Partitions tuples of a relation into distinct groups and filters those groups using aggregate conditions.",
    "Decomposes tables losslessly."
  ], 2, "GROUP BY forms groups and HAVING applies aggregate predicates to filter the resulting groups."],
  [137, "Relational Algebra & SQL", "Data Definition Language (DDL) is:", [
    "An external programming language.",
    "A specialized language component of the DBMS used to define schemas and constraints.",
    "A hardware controller.",
    "An end-user report."
  ], 1, "DDL is a built-in language sub-component of the DBMS for defining database schemas."],
  [138, "Optimization & Security", "Query optimization is:", [
    "Converting a query into any valid relation.",
    "Converting a query into plain text.",
    "Converting a query into any relational expression.",
    "Transforming a query into an equivalent plan with minimal execution time and resource cost."
  ], 3, "Query optimization finds an equivalent execution strategy with the lowest time/memory/I/O cost."],
  [139, "Optimization & Security", "Why is query optimization necessary?", [
    "To improve user session performance and response times.",
    "To store files on terminals.",
    "To add more redundancy.",
    "To disable indexes."
  ], 0, "Optimization drastically reduces execution time and improves overall DBMS throughput."],
  [140, "Optimization & Security", "Optimizing a relational algebra expression means transforming it into an equivalent expression that:", [
    "Produces the exact same result with lower execution time and memory usage.",
    "Produces a different result faster.",
    "Drops columns randomly.",
    "Uses more memory."
  ], 0, "Equivalent expressions yield identical outputs while requiring far fewer intermediate tuples and less time/memory."],
  [141, "Optimization & Security", "A fundamental heuristic for query optimization is:", [
    "Perform Selections (σ) and Projections (π) as early as possible, BEFORE Joins and Cartesian Products.",
    "Perform Cartesian Products first, then Selections last.",
    "Remove all WHERE clauses.",
    "Avoid using indexes."
  ], 0, "Pushing σ and π down reduces intermediate table sizes drastically prior to expensive joins."],
  [142, "Optimization & Security", "A core principle when evaluating and optimizing relational expressions is:", [
    "Always use Cartesian products instead of joins.",
    "Prioritize executing Selections and Projections early.",
    "Execute joins before selections.",
    "Ignore equivalences."
  ], 1, "Executing σ and π early shrinks both row count and row width early in the query tree."],
  [143, "Optimization & Security", "Two relational expressions E₁ and E₂ are equivalent (E₁ ≡ E₂) if:", [
    "They use the same number of operators.",
    "They represent the exact same mapping (produce the exact same result relation for every valid input database instance).",
    "They have the same string length.",
    "They use only unary operators."
  ], 1, "Equivalence means identical output for all valid instances of the input relations."],
  [144, "Optimization & Security", "When evaluating a relational algebra expression, what is the operator precedence rule?", [
    "Joins have higher precedence than Selection and Projection.",
    "Unary operators (σ, π, ρ) have higher precedence than binary operators (×, ⋈, ∪, ∩, −).",
    "Precedence depends only on column names.",
    "Union has higher precedence than Selection."
  ], 1, "Unary operations take higher precedence than binary operations unless overridden by parentheses."],
  [145, "Optimization & Security", "A user query in a relational database:", [
    "Can be expressed as a relational algebra expression (and equivalently as a query tree).",
    "Can only be written in one unique way.",
    "Is always a single table.",
    "Cannot be optimized."
  ], 3, "Every SQL query maps to a relational algebra expression (or equivalent query tree) for optimization."],
  [146, "Optimization & Security", "Why does a database require security protection?", [
    "Because it is stored on a single offline floppy disk.",
    "Because it is a shared resource accessed simultaneously by many users with different permissions.",
    "Because SQL has no syntax checks.",
    "Because tables have no keys."
  ], 1, "Shared multi-user databases require strict authorization and protection against unauthorized access."],
  [147, "Optimization & Security", "Database security protection may restrict unauthorized users from:", [
    "Only overwriting files.",
    "Only updating rows.",
    "Reading, modifying, inserting, or deleting data.",
    "Only modifying schemas."
  ], 2, "Security controls govern read (SELECT), write/insert, update, and delete privileges."],
  [148, "Optimization & Security", "Access privilege levels in a database system:", [
    "Allow every user to query everything.",
    "Are granted to anyone automatically.",
    "Require no DBA approval.",
    "Are granted by the DBA to users based on their role and operational need."
  ], 3, "The DBA grants least-privilege access according to each user's legitimate needs."],
  [149, "Optimization & Security", "Data 'security' means that the database:", [
    "Must be protected against unauthorized access, tampering, or destruction.",
    "Is publicly readable.",
    "Has no backups.",
    "Uses no passwords."
  ], 0, "Database security prevents unauthorized access, disclosure, modification, or destruction."],
  [150, "Optimization & Security", "Comprehensive database protection requires security measures at which levels?", [
    "Network only.",
    "System/OS level, DBA authorization/access control, physical security, and network security.",
    "Operating system only.",
    "Passwords only."
  ], 1, "Defense-in-depth spans physical, OS, network, authentication, and DBMS privilege levels."],
  [151, "Optimization & Security", "Examples of database security mechanisms include:", [
    "Only granting ALL privileges.",
    "User identification/authentication, physical protection, access control checks, and auditing.",
    "Removing keys.",
    "Disabling logs."
  ], 1, "Authentication, physical locks/guards, authorization matrices, and audit checks work together."],
  [152, "Optimization & Security", "Network-level database security focuses on:", [
    "Blocking all remote connections permanently.",
    "Protecting data in transit across communication channels (encryption/access control).",
    "Allowing open remote access without checks.",
    "Formatting local disks."
  ], 1, "Network security safeguards data transmitted over networks against eavesdropping or tampering."],
  [153, "Optimization & Security", "The user identification (authentication) layer ensures that:", [
    "Anyone can log in anonymously.",
    "SQL syntax is checked.",
    "Tables are normalized.",
    "The DBA provides credentials (e.g., login/password) so the system can reliably recognize and verify each user."
  ], 3, "Authentication verifies user identity before checking authorization rules."],
  [154, "Optimization & Security", "Physical-level database protection involves:", [
    "SQL GRANT commands.",
    "Security guards, locked server rooms, badges, and administrative physical access policies.",
    "SQL views.",
    "Passwords only."
  ], 1, "Physical security restricts physical access to servers, storage media, and terminals."],
  [155, "Optimization & Security", "What is the standard SQL syntax for granting access privileges?", [
    "GRANT <READ> ON <Table> TO <Operations>",
    "GRANT <Privileges/Operations> ON <Relation> TO <User/Group>",
    "GRANT <WRITE> ON <Table> TO <Operations>",
    "GRANT READ ON R"
  ], 1, "Standard DCL syntax: GRANT <privileges> ON <object> TO <grantee>."],
  [156, "Optimization & Security", "What is the standard SQL syntax for revoking access privileges?", [
    "REVOKE <Privileges/Operations> ON <Relation> FROM <User/Group>",
    "REVOKE <User> ON <Relation> FROM <Operations>",
    "REVOKE <Relation> ON <Attribute> FROM <User/Group>",
    "REVOKE SELECT ON <Relation> TO <User/Group>"
  ], 0, "Standard DCL syntax: REVOKE <privileges> ON <object> FROM <grantee>."],
  [157, "Intro & Architecture", "Which statement is MOST accurate regarding what a database models?", [
    "A database consists only of isolated entities.",
    "A database consists of entities AND the relationships among those entities.",
    "Relational databases represent data in many different physical structures to users.",
    "Relationships cannot be represented in databases."
  ], 1, "A database captures both real-world entities and the relationships connecting them."],
  [158, "Intro & Architecture", "Which statement best describes the advantage of organizing storage according to database theory?", [
    "Higher hardware waste.",
    "Information resources can be shared while minimizing storage redundancy.",
    "Attributes are stored independently across redundant files.",
    "Users cannot share data."
  ], 1, "Database organization enables controlled data sharing and drastically cuts redundancy."],
  [159, "Intro & Architecture", "Which statement best reflects data consistency and integrity?", [
    "Duplicating attributes across files.",
    "Repeating columns in every table.",
    "Avoiding information anomalies so stored facts remain accurate and conflict-free.",
    "Deleting primary keys."
  ], 2, "Consistency and integrity eliminate anomalies and contradictory copies."],
  [160, "Intro & Architecture", "Which of the following statements is MOST accurate?", [
    "Data inconsistency in storage causes data to lose its integrity.",
    "Database theory encourages repeating attributes randomly.",
    "Integrity guarantees zero disk usage.",
    "Inconsistency makes updates easier."
  ], 0, "Inconsistent duplicate values directly compromise data integrity."],
  [161, "Intro & Architecture", "Which statement best describes data security measures?", [
    "Allowing open read/write for all users.",
    "Preventing unauthorized or improper access from inside or outside the organization.",
    "Letting regular users alter their own privileges.",
    "Removing authentication."
  ], 1, "Security measures block unauthorized internal and external access."],
  [162, "Intro & Architecture", "Which statement is MOST accurate about the 3-level database architecture?", [
    "It is only a physical storage format.",
    "It is only a backup mechanism.",
    "It eliminates the need for SQL.",
    "The 3-level architecture ensures data independence."
  ], 3, "Separating External, Conceptual, and Internal levels achieves logical and physical data independence."],
  [163, "Intro & Architecture", "Which statement is MOST accurate about external views (external models)?", [
    "Every user must view the entire database.",
    "There is only one single external view for all users.",
    "An external model represents the information content of a tailored subset of data for specific users.",
    "External views store physical disk addresses."
  ], 2, "External schemas expose only the relevant portion of the database to each user/application."],
  [164, "Intro & Architecture", "Which statement is MOST accurate about the conceptual model?", [
    "There are multiple conflicting conceptual schemas per database.",
    "The representation of all database information in the conceptual schema is UNIQUE (one unified schema).",
    "The conceptual model hides data from the DBA.",
    "The conceptual model describes disk cylinders."
  ], 1, "Each database has one single, unified conceptual schema."],
  [165, "Intro & Architecture", "Which statement is MOST accurate about the internal model?", [
    "It is the user interface.",
    "It is the highest level of abstraction.",
    "It describes the database at the lowest (physical storage) level of abstraction.",
    "It contains only business rules."
  ], 2, "The internal level is the lowest abstraction level describing physical data storage."],
  [166, "Intro & Architecture", "Which statement best defines data independence as a goal of database systems?", [
    "Users directly modify disk blocks.",
    "Applications must be rewritten whenever indexes change.",
    "The immunity (invariance) of application programs to changes in physical storage structures and access strategies.",
    "Data is described in contradictory ways."
  ], 2, "Data independence insulates applications from changes in storage layouts and access paths."],
  [167, "Intro & Architecture", "Which statement is MOST accurate about data constraints?", [
    "Constraints are only functional dependencies.",
    "Constraints destroy data independence.",
    "Constraints are the set of rules and specifications governing valid data representation in the database.",
    "Constraints apply only to integers."
  ], 2, "Constraints encompass domain/type, entity, referential, analytical, and logical rules."],
  [168, "Intro & Architecture", "Which statement best describes the Client–Server database architecture?", [
    "Clients store all server logs.",
    "Clients execute applications and send requests to a database server, which processes them and returns results to the clients.",
    "Clients bypass the DBMS completely.",
    "The server runs only browser HTML."
  ], 1, "Clients handle UI/application logic while the central server runs the DBMS and returns query results."],
  [169, "Data Models", "Which statement best describes the characteristics of a strong data model?", [
    "Requires low-level assembly code.",
    "Has no theoretical basis.",
    "Is unstable during design.",
    "Offers design stability, simplicity, ease of manipulation, symmetry, and a solid theoretical foundation."
  ], 3, "Relational theory exemplifies stability, simplicity, symmetry, and mathematical rigor."],
  [170, "Relational Model", "Which statement best describes the Relational Data Model?", [
    "Data is viewed as a tree.",
    "Data is viewed by users as mathematical relations (tables), and manipulation operations are defined on those relational structures.",
    "Data is stored as unstructured flat files.",
    "Data is linked by visible disk pointers."
  ], 1, "Codd's relational model represents data as mathematical relations and defines algebraic operations on them."],
  [171, "Relational Model", "Which statement best describes a relational data sublanguage?", [
    "It only draws diagrams.",
    "It only computes arithmetic.",
    "It consists of query/retrieval and update/storage operations operating on relations.",
    "It replaces the operating system."
  ], 2, "A relational data sublanguage (such as SQL) provides both retrieval and update operations on relations."],
  [172, "Relational Model", "Which statement is MOST accurate about relational operations?", [
    "Queries are asymmetric.",
    "Update operations break integrity.",
    "The result of every relational query operation is itself a relation (and set-oriented batch updates are supported).",
    "Results are always raw pointers."
  ], 2, "Set-at-a-time processing and relational closure (output is a relation) are hallmarks of RDBMS."],
  [173, "Relational Algebra & SQL", "Which formal definition of the Union of two relations R and S is correct?", [
    "S ∪ R := {t | t ∈ S}",
    "R ∪ S := {t | t ∈ R and t ∈ S}",
    "R ∪ S := {t | t ∈ R or t ∈ S}",
    "S ∪ R := {t | t ∈ R}"
  ], 2, "Union includes every tuple t such that t ∈ R OR t ∈ S."],
  [174, "Relational Algebra & SQL", "Which formal definition of the Set Difference R − S is correct?", [
    "R − S := {t | t ∈ R or t ∉ S}",
    "R − S := {t | t ∈ R and t ∉ S}",
    "S − R := {t | t ∈ S}",
    "S − R := {t | t ∈ R and t ∉ S}"
  ], 1, "R − S consists of tuples belonging to R and NOT belonging to S."],
  [175, "Relational Algebra & SQL", "Which formal definition of the Cartesian Product R × S is correct?", [
    "S × R := {t = <r, s> | r ∈ R or s ∈ S}",
    "R × S := {t = <r, s> | r ∈ R and s ∈ S}",
    "S × R := {t = <r, s> | <r, s> ∈ R}",
    "R × S := {t = <r, s> | r ∈ R or s ∈ S}"
  ], 1, "R × S pairs every tuple r ∈ R with every tuple s ∈ S: {t = <r, s> | r ∈ R and s ∈ S}."]
];
