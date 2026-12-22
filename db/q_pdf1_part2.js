/* ==========================================================================
   Section 1 (PDF 1 — PTIT 345-Question Bank) — Part 2: Q176 to Q345 (English)
   Tuple schema: [num, topic, prompt, [A, B, C, D], answerIndex, explain]
   ========================================================================== */

window.DB_PDF1_PART2 = [
  [176, "Relational Algebra & SQL", "Which formal definition of the Projection operator π_{Aj1, Aj2, ..., Ajk}(R) is correct?", [
    "π_{Ajk,...,Aj1}(R) := {<a_j1, a_j2, ..., a_jk>}",
    "π_{Aj1,Aj2,...,Ajk}(R) := {<a_j1, a_j2, ..., a_jk> | a_ji ∈ Dom(A_ji) for tuples in R}",
    "π(R) := {<a_j1, ..., a_jk>}",
    "π_{Aj1,...,Ajk}(R) := {R}"
  ], 1, "Projection extracts the sub-tuples over the specified attribute list (Aj1, ..., Ajk) from relation R."],
  [177, "Relational Algebra & SQL", "Which formal definition of the Selection operator σ_F(R) is correct?", [
    "σ_F(R) := {t_F = 'True'}",
    "σ_F(R) := {t ∈ R}",
    "σ_F(R) := {t | t ∈ R and t_F = 'True'}",
    "σ_F(R) := {t | t_F = 'True'}"
  ], 2, "Selection keeps every tuple t ∈ R that satisfies predicate F (evaluates to True)."],
  [178, "ER & Relational Model", "Which statement is MOST accurate about relationships among entities in the ER model?", [
    "Relationships can only be 1:1 or 1:N.",
    "Relationships between entities can be one-to-one (1:1), one-to-many (1:N), or many-to-many (M:N).",
    "M:N relationships cannot be converted into 1:N relationships in the relational model.",
    "Entities cannot have attributes."
  ], 1, "ER diagrams support 1:1, 1:N, and M:N binary relationships (M:N is later resolved via an associative table)."],
  [179, "ER & Relational Model", "What is the correct sequence of phases for ER-based database design?", [
    "Determine entity names only.",
    "Requirements analysis → Identify entities & relationships → Integrate views → Convert to relations → Normalize data → Physical design.",
    "Physical design → Write SQL → Draw ERD.",
    "Requirements analysis → Physical design directly."
  ], 1, "Standard DB design lifecycle: Requirements → Conceptual (ER) → Logical (Mapping + Normalization) → Physical design."],
  [180, "ER & Relational Model", "Which statement is MOST accurate for a relation R(Ω) over attributes A₁, ..., Aₙ?", [
    "R(Ω) = D(a₁) × D(a₂) × ... × D(aₙ)",
    "R(Ω) ⊆ D(a₁) ⋈ D(a₂) ⋈ ... ⋈ D(aₙ)",
    "R(Ω) ⊆ {(d₁, d₂, ..., dₙ) | dᵢ ∈ D(Aᵢ), Aᵢ ∈ Ω, i = 1..n}",
    "R(Ω) ⊄ D(a₁) × D(a₂) × ... × D(aₙ)"
  ], 2, "Every tuple (d₁, ..., dₙ) in R(Ω) takes each value dᵢ from its corresponding attribute domain D(Aᵢ)."],
  [181, "ER & Relational Model", "Which statement correctly defines attribute subset X ⊆ Y?", [
    "Attributes of X equal attributes of Y.",
    "X ⊆ Y iff ∃A ∈ X such that A ∈ Y.",
    "X ⊆ Y iff ∀A ∈ X, then A ∈ Y.",
    "X ⊆ Y iff every attribute of Y is in X."
  ], 2, "Subset definition: X ⊆ Y means every element A ∈ X is also an element of Y."],
  [182, "ER & Relational Model", "Which statement best defines the projection r[X] of tuple r onto attribute subset X ⊆ Ω?", [
    "r[X] always equals the entire tuple (d₁, ..., dₙ).",
    "r[X] consists of the component values of tuple r restricted to the attributes in X ⊆ Ω.",
    "r[X] is the domain of X.",
    "r[X] removes all values."
  ], 1, "r[X] selects only the values from tuple r corresponding to the attributes in X."],
  [183, "FDs & Keys", "Which statement is MOST accurate regarding functional dependencies?", [
    "Data normalization is fundamentally based on the concept of functional dependencies.",
    "Functional dependencies describe physical disk storage.",
    "Functional dependencies replace SQL.",
    "Normalization does not use functional dependencies."
  ], 0, "Normal forms (2NF, 3NF, BCNF) and lossless decomposition rely directly on functional dependencies."],
  [184, "FDs & Keys", "Which statement best defines 'X functionally determines Y' (X → Y)?", [
    "X determines Y if any two tuples agreeing on X may differ on Y.",
    "X determines Y if whenever any two tuples r and s agree on X, they must also agree on Y.",
    "r(X) = s(Y) implies r(X) = s(Y).",
    "X and Y must have the same data type."
  ], 1, "Formal FD definition: ∀r, s ∈ R, r[X] = s[X] ⇒ r[Y] = s[Y]."],
  [185, "FDs & Keys", "Which statement correctly defines a trivial (reflexive) functional dependency?", [
    "A dependency where the left-hand side is contained in the right-hand side.",
    "For every B ⊆ A, A → B (the right-hand side is a subset of the left-hand side).",
    "A dependency with empty left-hand side.",
    "A dependency that violates 1NF."
  ], 1, "By Armstrong's Reflexivity axiom, B ⊆ A implies A → B."],
  [186, "FDs & Keys", "Which of the following is an example of a reflexive (trivial) functional dependency?", [
    "PhoneNumber → AreaCode",
    "PhoneNumber → SubscriberName",
    "(OrdinalNumber, ClassID) → ClassID",
    "NationalID → FullName"
  ], 2, "Since ClassID ⊆ {OrdinalNumber, ClassID}, (OrdinalNumber, ClassID) → ClassID is trivial by Reflexivity."],
  [187, "FDs & Keys", "Which statement accurately describes Armstrong's Augmentation rule?", [
    "Both sides (or just the left-hand side) of a functional dependency can be augmented with the same attribute set.",
    "A → B ⇒ A → BC.",
    "A → B ⇒ AC → B and A → BC.",
    "Only the right-hand side can be expanded."
  ], 0, "Augmentation: A → B ⇒ AC → BC (and by decomposition AC → B)."],
  [188, "FDs & Keys", "Which statement accurately defines the Transitivity rule?", [
    "If A → B and B → C, then AC → BC only.",
    "If A → B and B → C, then A → C.",
    "If A determines B OR C, then A determines C.",
    "If A → B, then A → C automatically."
  ], 1, "Transitivity: A → B and B → C implies A → C."],
  [189, "FDs & Keys", "Which statement represents the Pseudotransitivity rule?", [
    "A → B and BC → Z ⇒ AC → Z",
    "AC → B and B → Z ⇒ AC → Z (ordinary transitivity)",
    "A → B and B → Z ⇒ AC → Z",
    "A → BC and BC → Z ⇒ AC → Z"
  ], 0, "Pseudotransitivity: A → B and BC → Z implies AC → Z."],
  [190, "FDs & Keys", "Which statement correctly states the Union rule?", [
    "SubscriberName → PhoneNumber",
    "A → B and A → C ⇒ A → BC",
    "A → B and A → C ⇒ B → BC",
    "AA → AB and AA → C ⇒ A → BC"
  ], 1, "Union rule combines two FDs sharing the same LHS: A → B, A → C ⇒ A → BC."],
  [191, "FDs & Keys", "Which statement correctly reflects the Decomposition rule?", [
    "The right-hand side determines the left-hand side.",
    "The left-hand side determines every component attribute on the right-hand side (A → BC ⇒ A → B and A → C).",
    "The left-hand side appears inside the right-hand side.",
    "Attributes on the right determine each other."
  ], 1, "Decomposition splits a composite RHS: if X → Y and Z ⊆ Y, then X → Z."],
  [192, "FDs & Keys", "Which statement is TRUE by Armstrong's axioms?", [
    "If A → B and B → C, then A → BC.",
    "If A → B and C ⊆ Ω, then A → BC.",
    "If A → B and C ⊆ Ω, then AC → B.",
    "If A → B and B → C, then A → C."
  ], 3, "Option D is exact Transitivity (Option A also follows by Union with A→B, while D is the direct textbook Transitivity axiom)."],
  [193, "FDs & Keys", "Which statement is TRUE by Armstrong's axioms?", [
    "If A → B and A → C, then AC → B.",
    "If A → B and C ⊆ B, then A → C.",
    "If A → B and C ⊇ B, then A → C.",
    "If A → B and B → C, then A → BC."
  ], 1, "If A → B and C ⊆ B, Reflexivity gives B → C, and Transitivity gives A → C (Decomposition)."],
  [194, "FDs & Keys", "Which statement best describes a FULL functional dependency X → Y?", [
    "Right-hand attributes do not determine the left-hand side.",
    "No proper subset of the left-hand side X determines the right-hand side Y.",
    "Any single left-hand attribute determines Y.",
    "X does not determine Y."
  ], 1, "In a full FD X → Y, the ENTIRE set X is needed — no proper subset of X determines Y."],
  [195, "FDs & Keys", "Which of the following is a FULL functional dependency?", [
    "(EmployeeID, EmployeeName) → Department",
    "(OrdinalNumber, Department) → PayrollEntryNo",
    "EmployeeID → WorkHistory (EmployeeID is single-attribute, hence trivially full)",
    "OrdinalNumber → Salary"
  ], 2, "Any dependency with a single-attribute determinant (EmployeeID → WorkHistory) has no non-empty proper subset, so it is full (in A, EmployeeID alone determines Department)."],
  [196, "FDs & Keys", "The attribute closure X⁺ of X under F represents:", [
    "Only the union of all RHS in F regardless of X.",
    "The union of all LHS in F.",
    "The set of all attributes functionally determined by X (all B such that X → B ∈ F⁺).",
    "Only attributes inside X."
  ], 2, "X⁺ contains X plus every attribute reachable from X via functional dependencies in F."],
  [197, "FDs & Keys", "Which equivalence is ALWAYS TRUE?", [
    "X ⊆ Y⁺ ⇔ X ⊆ Y",
    "X → Y ⇔ Y⁺ ⊆ X",
    "X → Y ∈ F⁺ ⇔ Y ⊆ X⁺",
    "Y ⊆ X⁺ ⇔ X ⊆ Y"
  ], 2, "X → Y ∈ F⁺ holds iff Y is a subset of X⁺."],
  [198, "FDs & Keys", "Two sets of functional dependencies F and G are equivalent (F ≡ G) if and only if:", [
    "G is a subset of F.",
    "Every FD in G is syntactically identical to an FD in F.",
    "Every FD in F is logically implied by G AND every FD in G is logically implied by F (F⁺ = G⁺).",
    "F and G have the same number of FDs."
  ], 2, "Equivalence means mutual logical implication: F⁺ = G⁺."],
  [199, "FDs & Keys", "In A₁A₂ → B, attribute A₁ is extraneous when:", [
    "A₂ → B ∈ F⁺ (A₂ alone already determines B).",
    "A₁A₂ → B is a full functional dependency.",
    "A₂ does not determine B.",
    "B determines A₁."
  ], 0, "If A₂ alone determines B under F, then A₁ is redundant on the left-hand side."],
  [200, "FDs & Keys", "To test whether attribute Aᵢ is extraneous in A₁A₂...Aₙ → B ∈ F, we:", [
    "Check if (A₁...Aᵢ₋₁Aᵢ₊₁...Aₙ → B) ∈ F syntactically.",
    "Check if (A₁...Aᵢ₋₁Aᵢ₊₁...Aₙ)⁺ ⊆ B.",
    "Check if B ⊆ (A₁...Aᵢ₋₁Aᵢ₊₁...Aₙ)⁺ (i.e., removing Aᵢ still derives B under F).",
    "Remove B and check F."
  ], 2, "Aᵢ is extraneous iff B belongs to the closure of (LHS − {Aᵢ}) under F."],
  [201, "FDs & Keys", "Given F = {X → Z, XY → WP, XY → ZWQ, XZ → R}, which statement is TRUE?", [
    "The LHS of X → Z has an extraneous attribute.",
    "The LHS of XY → WP has an extraneous attribute.",
    "The LHS of XZ → R has an extraneous attribute (Z is extraneous because X → Z ⇒ X⁺ contains Z and R).",
    "None of the FDs have an extraneous attribute."
  ], 2, "In XZ → R, since X → Z ∈ F, X⁺ = {X, Z, R} already contains R — so Z is extraneous in XZ → R!"],
  [202, "FDs & Keys", "Which statement is MOST accurate regarding redundant FDs and extraneous left-hand attributes?", [
    "An FD with an extraneous LHS is always transitive.",
    "A redundant FD may be an FD that has an extraneous left-hand attribute (or is implied by other FDs).",
    "An FD with an extraneous LHS is a full FD.",
    "Every redundant FD must have an extraneous LHS."
  ], 1, "A redundant FD can arise either from transitivity/other FDs or from a stronger FD with a smaller LHS."],
  [203, "FDs & Keys", "Which statement best defines a key of a relational schema?", [
    "Any single attribute determines all others.",
    "A key always contains all attributes.",
    "A key may contain NULL values.",
    "A key is an attribute or minimal set of attributes that uniquely identifies every tuple (determines all remaining attributes)."
  ], 3, "A candidate key is a minimal attribute set uniquely identifying each tuple."],
  [204, "FDs & Keys", "Which statement is MOST accurate about a key?", [
    "X is a key iff X⁺ = Ω and (X − A)⁺ = Ω for all A ∈ X.",
    "Key values may contain duplicates.",
    "Each value of a key uniquely determines the values of all non-key attributes.",
    "Keys are always optional."
  ], 2, "Note: Option A is wrong because a minimal key requires (X − A)⁺ ≠ Ω; Option C is strictly true."],
  [205, "FDs & Keys", "Given Ω = {A,B,C,D,E,G} and F = {AB→C, D→EG, C→A, BE→C, BC→D, CG→BD, ACD→B, CE→AG}, which statement is TRUE?", [
    "EB, CE, BC are NOT keys.",
    "EC, CE, BC are keys.",
    "AB, CG, CD are NOT keys.",
    "AB, CG, CD are all candidate keys."
  ], 3, "Check closures: (AB)⁺ = ABCDEG, (CG)⁺ = CGABDE, (CD)⁺ = CDEGAB (since D→EG, CE→A, ACD→B). None of A,B,C,D,G alone closes to Ω, so AB, CG, CD are all candidate keys!"],
  [206, "FDs & Keys", "Given Ω = {A, B, C, D, E, G} and F = {B → C, C → B, A → GD}, which of the following is a candidate key?", [
    "ACE (and ABE)",
    "ABC",
    "AC",
    "AB"
  ], 0, "A and E never appear on any RHS (L = {A,E}); (AE)⁺ = {A,E,G,D} (missing B,C). Adding C gives (ACE)⁺ = {A,C,E,B,G,D} = Ω (and ABE is also a key)."],
  [207, "FDs & Keys", "Which statement is ALWAYS TRUE about functional dependency implication?", [
    "A → B is always implied by F − {A → B}.",
    "A → B ∈ F⁺ ⇔ B ⊆ A⁺.",
    "A → B ∈ F⁺ ⇔ B ⊆ A⁺ under F − {A → B}.",
    "A → B never depends on F."
  ], 1, "Closure membership theorem: A → B ∈ F⁺ if and only if B ⊆ A⁺."],
  [208, "Normalization", "Which statement is MOST accurate about data normalization?", [
    "Normalization is the process of running INSERT statements.",
    "Normalization adds redundant columns.",
    "Normalization is the process of decomposing relations into well-structured schemas without losing information.",
    "Normalization discards keys."
  ], 2, "Normalization decomposes relations losslessly to remove redundancy and anomalies."],
  [209, "Normalization", "The primary requirement when decomposing a relation is that the decomposition must:", [
    "Always lose some rows.",
    "Remove all primary keys.",
    "Drop foreign keys.",
    "Not lose information (be lossless-join)."
  ], 3, "Every valid normalization decomposition must guarantee lossless join."],
  [210, "Normalization", "Which statement best defines a lossless-join decomposition?", [
    "The original relation R is exactly recovered by taking the natural join of its projected sub-relations.",
    "R is recovered by taking the Union of projections.",
    "R is recovered from unrelated tables.",
    "The join produces extra spurious tuples."
  ], 0, "Lossless join ensures π_Ω₁(R) ⋈ ... ⋈ π_Ωₚ(R) = R for all valid instances R."],
  [211, "Normalization", "Regarding decomposition objectives, decomposing unnormalized relations helps to:", [
    "Optimize storage, reduce redundancy/anomalies, and save memory space.",
    "Make every query slower.",
    "Create update anomalies.",
    "Eliminate primary keys."
  ], 0, "Well-normalized decompositions cut redundant storage and eliminate update anomalies."],
  [212, "Normalization", "When decomposing a relation arbitrarily (without checking lossless conditions):", [
    "The original relation is always lost.",
    "The original relation MAY suffer information loss (spurious tuples upon re-joining).",
    "Information is never lost.",
    "Keys are always preserved."
  ], 1, "An arbitrary decomposition can be lossy unless it satisfies the lossless-join condition."],
  [213, "Normalization", "Given Ω = {A,B,C,D,E,F}, decomposition Ω₁={A,B,D,E}, Ω₂={A,C,D,F}, Ω₃={B,C,E,F} and F = {A→B, F→E}, applying the Chase algorithm shows:", [
    "No row consists entirely of 'a' symbols.",
    "The decomposition loses all tuples.",
    "At least one row becomes all 'a' symbols, so the decomposition is LOSSLESS.",
    "The decomposition is LOSSY."
  ], 2, "Chase table: Row 2 (ACDF) has (a1,b22,a3,a4,b25,a6). Apply A→B with Row 1 (ABDE) ⇒ b22 becomes a2; apply F→E with Row 3 (BCEF) ⇒ b25 becomes a5. Row 2 is now all 'a's ⇒ LOSSLESS!"],
  [214, "Normalization", "Which statement is MOST accurate about unnormalized relations?", [
    "Performing storage operations (insert/update/delete) on unnormalized relations frequently causes information anomalies.",
    "Anomalies only occur during SELECT queries.",
    "Unnormalized relations have no redundancy.",
    "Unnormalized relations are always in BCNF."
  ], 0, "Storage operations on unnormalized schemas trigger insertion, deletion, and update anomalies."],
  [215, "Normalization", "Which statement best defines Normalization?", [
    "Normalization only deletes rows.",
    "Normalization only changes column names.",
    "Normalization is the process of decomposing relational schemas into higher normal forms without losing information.",
    "Normalization removes primary keys."
  ], 2, "Normalization decomposes schemas losslessly into higher normal forms to remove anomalies."],
  [216, "Normalization", "Which statement is MOST accurate about relations that are only in 1NF?", [
    "1NF relations never have anomalies.",
    "1NF relations always make updates effortless.",
    "1NF relations cannot be queried.",
    "Data structures in 1NF relations still harbor information (insert/update/delete) anomalies."
  ], 3, "1NF only guarantees atomic values; partial and transitive dependencies still cause anomalies."],
  [217, "Normalization", "Which statement is MOST accurate about Second Normal Form (2NF)?", [
    "No non-prime attribute is partially dependent on any candidate key (every non-prime attribute depends fully on every key).",
    "There exists X → Y ∈ F⁺ where X ⊆ Ω and Y is non-prime.",
    "There exists a partial dependency of a non-prime attribute.",
    "Prime attributes cannot depend on keys."
  ], 0, "2NF prohibits any partial dependency of a non-prime attribute on a proper subset of a candidate key."],
  [218, "Normalization", "Which of the following relations is in 2NF?", [
    "R(NewspaperID, NewspaperName, Price, CustomerID) — key (NewspaperID, CustomerID) has partial dep NewspaperID → Name, Price.",
    "R(EmployeeID, Name, Address) — single-attribute key EmployeeID → automatically 2NF (and 3NF).",
    "R(CustomerID, CustomerName, NewspaperID, NewspaperName) — partial dependencies exist.",
    "None of the above."
  ], 1, "Employee(EmployeeID, Name, Address) has a single-attribute key EmployeeID, so partial dependency is impossible (2NF & 3NF)."],
  [219, "Normalization", "Which statement is MOST accurate comparing 1NF and 2NF?", [
    "A 1NF relation may contain non-prime attributes that depend partially (not fully) on a composite key.",
    "A 1NF relation never has a key.",
    "Every 1NF relation is automatically 3NF.",
    "A 1NF relation cannot contain non-prime attributes."
  ], 0, "A 1NF table can still have partial functional dependencies on part of a composite key."],
  [220, "Normalization", "Given Ω = {A, B, C} and F = {A → C, A → B}, which statement is TRUE?", [
    "There are no non-prime attributes.",
    "{A, C} and {B, E} are keys.",
    "The relation is NOT in 2NF.",
    "There exist non-prime attributes (B and C are non-prime; A is the sole candidate key, so R is in BCNF)."
  ], 3, "A⁺ = ABC, so A is the only candidate key; B and C are non-prime attributes."],
  [221, "Normalization", "Which statement is MOST accurate about a 2NF relation?", [
    "A 2NF relation prohibits all partial dependencies of non-prime attributes on any candidate key.",
    "A 2NF relation prohibits all full dependencies.",
    "A 2NF relation prohibits primary keys.",
    "A 2NF relation allows multivalued attributes."
  ], 0, "2NF eliminates all partial functional dependencies of non-prime attributes."],
  [222, "Normalization", "Which formal definition of Third Normal Form (3NF) is correct?", [
    "No X → Y ∈ F⁺ exists with X⁺ ⊂ Ω, Y ⊄ X, and Y non-prime.",
    "No X → Y ∈ F⁺ exists with X⁺ = Ω.",
    "If X → Y ∈ F⁺ and Y ⊄ X, then EITHER X is a superkey OR Y is a prime attribute.",
    "Both A and C are equivalent standard definitions of 3NF."
  ], 3, "Both 'no non-trivial X→Y with X non-superkey and Y non-prime' and 'for every non-trivial X→Y, X is superkey or Y is prime' define 3NF."],
  [223, "Normalization", "Which statement is MOST accurate about a 3NF relation?", [
    "Non-prime attributes are always empty.",
    "In 3NF, non-prime attributes are prohibited from functionally depending on any determinant whose closure is not Ω (i.e., not a superkey).",
    "Non-prime attributes cannot depend on superkeys.",
    "Non-prime attributes must depend on other non-prime attributes."
  ], 1, "If Y is non-prime and X → Y (non-trivial), X must be a superkey (X⁺ = Ω); otherwise 3NF is violated."],
  [224, "Normalization", "Consider R(CableID, CableName, Price, CountryID, CountryName) with CableID as key and CountryID → CountryName. Which statement is TRUE?", [
    "It is in 2NF and has no transitive dependency.",
    "It is in 3NF but not 2NF.",
    "It is in 3NF.",
    "It violates 3NF because there is a transitive FD (CountryID → CountryName) where neither LHS nor RHS is a key attribute."
  ], 3, "CableID → CountryID → CountryName is a transitive dependency between two non-prime attributes, so R is 2NF (not 3NF)."],
  [225, "Normalization", "Which statement is MOST accurate about normalizing a 2NF relation to 3NF?", [
    "Decomposition to 3NF loses information.",
    "A 2NF relation cannot be decomposed.",
    "A 2NF relation is decomposed into multiple 3NF relations without losing information (lossless-join).",
    "3NF requires merging all tables into one."
  ], 2, "Decomposing 2NF into 3NF removes transitive dependencies losslessly."],
  [226, "Normalization", "How do we recognize that a relation R is in 3NF (when every non-trivial RHS is non-prime)?", [
    "There is NO non-trivial dependency X → Y ∈ F⁺ with Y non-prime and X⁺ ≠ Ω.",
    "The set of prime attributes is empty.",
    "The set of non-prime attributes is non-empty.",
    "There exists X → Y ∈ F⁺ with X⁺ ≠ Ω and Y non-prime."
  ], 0, "3NF forbids any non-trivial FD with non-superkey LHS (X⁺ ≠ Ω) determining a non-prime attribute."],
  [227, "Normalization", "Given Ω = {A, B, C, D, E, G, H} and F = {C → AB, D → E, B → G}, what is the candidate key of Ω?", [
    "C⁺ = Ω",
    "{B, C, A}",
    "The relation is in 3NF.",
    "{H, C, D} (since H, C, D never appear on any RHS and (HCD)⁺ = HCDABGE = Ω)"
  ], 3, "Attributes not on any RHS: L = {C, D, H}. Compute (CDH)⁺: C→AB, D→E, B→G ⇒ {A,B,C,D,E,G,H} = Ω. So {H,C,D} is the unique key."],
  [228, "Relational Algebra & SQL", "Which statement is MOST accurate about SQL CREATE TABLE?", [
    "CREATE TABLE describes only one attribute.",
    "CREATE TABLE defines a relation (table) together with its attributes, data types, and constraints.",
    "CREATE TABLE inserts rows.",
    "CREATE TABLE declares Armstrong's axioms."
  ], 1, "CREATE TABLE specifies the table name, columns, data types, and integrity constraints."],
  [229, "Relational Algebra & SQL", "Which statement is MOST accurate about the Relational UNION operation?", [
    "Its schema is the union of different column lists.",
    "The union of two union-compatible relations is a relation that is union-compatible with the source relations (containing tuples from either).",
    "Union works on relations with different column counts.",
    "Union keeps all duplicate tuples in relational algebra."
  ], 1, "Union of two union-compatible relations yields a relation of the same schema containing combined distinct tuples."],
  [230, "Relational Algebra & SQL", "Which statement is MOST accurate about the Relational INTERSECTION operation?", [
    "Attributes are intersected.",
    "The intersection of two union-compatible relations is a union-compatible relation whose tuples appear in BOTH source relations.",
    "Tables do not need matching columns.",
    "Intersection returns all tuples from both tables."
  ], 1, "Intersection requires union compatibility and yields tuples present in both R₁ and R₂."],
  [231, "Relational Algebra & SQL", "Which statement is MOST accurate about the Relational SET DIFFERENCE operation?", [
    "Source relations do not need to be union-compatible.",
    "The difference of two union-compatible relations is a union-compatible relation containing tuples in the first relation but not the second.",
    "R − S always equals S − R.",
    "Difference returns common tuples."
  ], 1, "Difference requires union compatibility and produces a relation with the same schema."],
  [232, "Relational Algebra & SQL", "A database query can be represented by:", [
    "Only text files.",
    "Either a relational algebra expression OR an equivalent relational algebra query tree.",
    "Only physical pointers.",
    "Only ER diagrams."
  ], 1, "Every relational query can be represented equivalently as an algebraic expression or an operator tree."],
  [233, "Relational Algebra & SQL", "Which statement is MOST accurate about the SQL data sublanguage?", [
    "SQL is built on the foundation of relational algebra and relational calculus operations.",
    "SQL is a general-purpose systems programming language like C.",
    "SQL is only for hierarchical databases.",
    "SQL cannot define tables."
  ], 0, "SQL is a declarative relational data sublanguage grounded in relational algebra/calculus."],
  [234, "Relational Algebra & SQL", "In SQL SELECT – FROM – WHERE, the three clauses correspond to:", [
    "Cartesian product/join of relations in FROM, Selection by the WHERE predicate, and Projection onto attributes in SELECT.",
    "Cartesian product in FROM, Projection in WHERE, and Selection in SELECT.",
    "Join in SELECT and Projection in FROM.",
    "Selection in FROM and Projection in WHERE."
  ], 0, "FROM combines relations, WHERE selects rows (σ), and SELECT projects columns (π)."],
  [235, "Relational Algebra & SQL", "Which statement is MOST accurate when executing a SQL SELECT query?", [
    "Union is performed on tables in FROM.",
    "Projection is performed in WHERE.",
    "Row Selection (filtering) is performed according to the predicate after WHERE.",
    "Grouping happens before FROM."
  ], 2, "The WHERE clause performs row-level selection filtering."],
  [236, "Relational Algebra & SQL", "Which statement is MOST accurate about SQL GROUP BY?", [
    "GROUP BY deletes duplicate columns.",
    "GROUP BY only sorts rows like ORDER BY.",
    "GROUP BY partitions the relation into multiple disjoint groups based on matching values of the specified columns.",
    "GROUP BY splits a table vertically."
  ], 2, "GROUP BY partitions rows into non-overlapping groups for aggregate computations."],
  [237, "Relational Algebra & SQL", "When is Projection (SELECT list) logically executed in a SQL query?", [
    "Before FROM.",
    "After Selection (WHERE) and Grouping/Filtering (GROUP BY / HAVING).",
    "Before Selection (WHERE).",
    "After ORDER BY."
  ], 1, "Logical order: FROM → WHERE → GROUP BY → HAVING → SELECT (projection) → ORDER BY."],
  [238, "Optimization & Security", "Which statement best describes algebraic query optimization?", [
    "Transforming a relational algebra expression into an equivalent optimal expression with lower cost.",
    "Changing the query's output.",
    "Adding redundant Cartesian products.",
    "Removing WHERE predicates."
  ], 0, "Algebraic optimization rewrites an expression into an equivalent lower-cost expression."],
  [239, "Optimization & Security", "Which expression is MOST optimal for: 'List names (TTC) of all cable routes installed with Vietnamese cables (MC# = Vietnam)'?", [
    "π_TTC(σ_{MC#='Vietnam'}(L_DAT) ⋈ (σ_{MC#='Vietnam'}(CAP) × TUYEN))",
    "σ_TTC(...) (invalid use of σ for projection)",
    "σ_TTC((TUYEN ⋈ L_DAT) × CAP)",
    "π_TTC(σ_{MC#='Vietnam'}(CAP) ⋈ L_DAT ⋈ TUYEN) — pushing selection σ down before joins and projecting TTC last"
  ], 3, "Projection π_TTC must be outermost (not σ_TTC), and avoiding Cartesian products while pushing σ down before joins minimizes cost."],
  [240, "Optimization & Security", "Which expression is MOST optimal for: 'List cable types (M#, MC) used on route T03'?", [
    "π_{M#,MC}(π_{T#='T03'}(L_DAT ⋈ CAP)) (invalid π with predicate)",
    "π_{M#,MC}(CAP ⋈ (π_{T#='T03'}(L_DAT))) (invalid π with predicate)",
    "π_{M#,MC}(σ_{T#='T03'}(L_DAT ⋈ CAP)) (selects AFTER join)",
    "π_{M#,MC}(CAP ⋈_{CAP.M#=T2.M#} (σ_{T#='T03'}(L_DAT))) (pushes selection σ BEFORE join)"
  ], 3, "Option D pushes σ_{T#='T03'} directly onto L_DAT BEFORE joining with CAP, drastically shrinking intermediate rows."],
  [241, "Optimization & Security", "Which observation about query optimization is TRUE?", [
    "Doing selections later than projections is always better.",
    "Early projection reduces the number of attributes (row width) in intermediate results.",
    "Early selections increase data volume.",
    "Early selections hurt performance."
  ], 1, "Early selection reduces row count and early projection reduces column width in intermediate results."],
  [242, "Optimization & Security", "The query optimization process transforms a query so that:", [
    "It uses more disk I/O.",
    "Execution time and memory usage are minimized while yielding the exact same result.",
    "It always performs full table scans.",
    "It removes all join conditions."
  ], 1, "The objective is minimal execution time, memory, and I/O cost with identical results."],
  [243, "Optimization & Security", "Which statement is MOST accurate regarding database security?", [
    "Security means removing passwords.",
    "Security only covers network cables.",
    "Database security requires mechanisms protecting against unauthorized access to the database.",
    "Security disables querying."
  ], 2, "Protecting the database from unauthorized access is the core definition of database security."],
  [244, "Optimization & Security", "Which factor creates major database security risks?", [
    "Many users simultaneously accessing and sharing the same centralized database.",
    "Having primary keys.",
    "Normalizing tables to 3NF.",
    "Using indexes."
  ], 0, "Shared multi-user access creates exposure to unauthorized reads, tampering, or privilege abuse."],
  [245, "Optimization & Security", "Which statement is MOST accurate about user identification and authorization measures?", [
    "Users should share one blank password.",
    "The system must identify users and specify exact operations each user is permitted to perform.",
    "Every user gets DBA rights.",
    "Permissions are never checked."
  ], 1, "Access control requires authenticating who the user is and enforcing what operations they may perform."],
  [246, "Optimization & Security", "Which of the following SQL GRANT statements has valid syntax?", [
    "GRANT SELECT ON ACCOUNT (missing TO clause)",
    "GRANT READ ON R (missing TO clause)",
    "GRANT ALL ON R TO GROUP/WORLD",
    "GRANT ON R TO GROUP/WORLD (missing privilege)"
  ], 2, "GRANT requires <privilege>, ON <object>, and TO <user/group>."],
  [247, "Optimization & Security", "Which of the following SQL REVOKE statements has valid syntax?", [
    "REVOKE GRANT OPTION FOR SELECT ON BRANCH FROM U1",
    "REVOKE READ ON R .FROM GROUP/WORLD (stray dot)",
    "REVOKE SELECT ON BRANCH (missing FROM)",
    "REVOKE ON BRANCH FROM U1 (missing privilege)"
  ], 0, "REVOKE GRANT OPTION FOR SELECT ON BRANCH FROM U1 is valid SQL syntax."],
  [248, "Intro & Architecture", "Complete the statement: 'A Database Management System (DBMS) is ______ that controls database access strategies.'", [
    "An information resource",
    "Hardware servers",
    "A control software system",
    "A network operating system"
  ], 2, "A DBMS is the software system controlling access strategies and storage."],
  [249, "ER & Relational Model", "Complete the statement: 'In a relational database, a relationship between entities can also be represented as a special kind of ______.'", [
    "Database",
    "Functional dependency",
    "Data object / relation",
    "Entity (associative entity)"
  ], 3, "In ER/relational design, relationships (especially M:N with attributes) act as associative entities / relations."],
  [250, "Intro & Architecture", "Complete the statement: 'Organizing storage using database theory avoids inconsistency and ensures ______ of data.'", [
    "Integrity",
    "Redundancy",
    "Isolation",
    "Anomalies"
  ], 0, "Preventing inconsistency guarantees data integrity."],
  [251, "Optimization & Security", "Complete the statement: 'The DBA controls and monitors the access privileges of ______ to block unauthorized access.'", [
    "The DBMS",
    "Disk drives",
    "The operating system",
    "Database users"
  ], 3, "The DBA administers and enforces access privileges for database users."],
  [252, "Intro & Architecture", "Complete the statement: 'The 3-level database architecture provides ______.'", [
    "Data redundancy",
    "Fixed physical coupling",
    "Data anomalies",
    "Data independence"
  ], 3, "The 3-level architecture's chief benefit is logical and physical data independence."],
  [253, "Intro & Architecture", "Complete the statement: 'There can be many external views, but the ______ representing all database information is unique.'", [
    "Conceptual schema (conceptual model)",
    "External view",
    "Internal file",
    "User interface"
  ], 0, "Every database has exactly one unified conceptual schema."],
  [254, "Intro & Architecture", "Complete the statement: 'In a database, data is described and modeled ______, independent of application programs.'", [
    "In contradictory ways",
    "In a single unified way",
    "Inside every application file",
    "Without constraints"
  ], 1, "Data is defined once centrally in the schema rather than duplicated across applications."],
  [255, "Intro & Architecture", "Complete the statement: 'Data independence is the ______ of application systems to changes in storage structures and access strategies.'", [
    "Information content",
    "Access method",
    "Invariance (immunity)",
    "Physical dependency"
  ], 2, "Data independence means applications remain invariant (unaffected) when storage or access paths change."],
  [256, "Intro & Architecture", "Complete the statement: 'Database constraints include ______.'", [
    "Only logical constraints.",
    "Only analytical constraints.",
    "Only functional dependencies.",
    "Type/domain constraints, analytical constraints, and logical constraints (functional dependencies)."
  ], 3, "Database integrity encompasses domain/type, analytical, and logical/FD constraints."],
  [257, "Data Models", "Complete the statement: 'A data model is a formal mathematical system consisting of notation/structures and a set of ______ on the database.'", [
    "Physical sectors",
    "Hardware instructions",
    "Manipulation operations",
    "Network cables"
  ], 2, "A data model defines data structures, constraints, and a set of manipulation operations."],
  [258, "Data Models", "Complete the statement: 'Which data model is best depends on the organization's ______ requirements.'", [
    "Printing",
    "Hardware color",
    "Data retrieval and exploitation",
    "Keyboard layout"
  ], 2, "Model selection depends on retrieval, update, and exploitation requirements."],
  [259, "Data Models", "Complete the statement: 'In a hierarchical database, each tree contains ______ with dependent records beneath it.'", [
    "One and only one root record",
    "Multiple root records",
    "No root record",
    "Only leaf records"
  ], 0, "Each hierarchical tree has exactly one root record type."],
  [260, "Data Models", "Complete the statement: 'In a tree structure, modifying duplicated data in dependent records requires traversing the entire model, risking ______.'", [
    "Perfect integrity",
    "Data security",
    "Data inconsistency in storage",
    "Automatic normalization"
  ], 2, "Missing one duplicated occurrence during update introduces data inconsistency."],
  [261, "Data Models", "Complete the statement: 'The Network data model restricts direct links to ______, without direct many-to-many links.'", [
    "Symmetry",
    "1:1 and many-to-one (1:N) links",
    "M:N links only",
    "Isolated entities"
  ], 1, "Network sets represent 1:1 and 1:N (owner–member) relationships directly."],
  [262, "Data Models", "Complete the statement: 'In the Network database model, data is represented as ______ connected by links forming a directed graph.'", [
    "Flat tables",
    "Linked records (record types and link types)",
    "Unrelated arrays",
    "Trees only"
  ], 1, "Network databases connect record occurrences via directed owner–member links."],
  [263, "Data Models", "Complete the statement: 'In a Network database, record type occurrences are ______.'", [
    "Connected via link record occurrences (set occurrences).",
    "Stored without pointers.",
    "Always symmetric.",
    "Stored as 2D tables."
  ], 0, "Owner and member record occurrences are linked via explicit link/set occurrences."],
  [264, "Data Models", "Complete the statement: 'The data structure of a Network database is overly complex because of ______.'", [
    "Having only one entity.",
    "Having too many links connecting data occurrences.",
    "Having no relationships.",
    "Using SQL."
  ], 1, "Dense pointer links between occurrences make network databases hard to design and maintain."],
  [265, "Relational Model", "Complete the statement: 'A relation is ______ of one or more finite domains, whose elements are n-tuples.'", [
    "The result of union",
    "The result of projection",
    "The result of selection",
    "A subset of the Cartesian product"
  ], 3, "Formally, R ⊆ D₁ × D₂ × ... × Dₙ."],
  [266, "Relational Model", "Complete the statement: 'A relational database is represented ______, where columns are attributes and rows are entity tuples.'", [
    "As flat text files",
    "As a tree structure",
    "In the form of two-dimensional tables",
    "As a directed graph"
  ], 2, "Tables (relations) are the uniform structure of relational databases."],
  [267, "Relational Model", "Complete the statement: 'A relational data language is ______ operating on data represented as relations.'", [
    "A diagramming tool",
    "A set of arithmetic formulas",
    "A set of operations over relational structures",
    "An operating system kernel"
  ], 2, "Relational languages provide algebraic/declarative operations on relational structures."],
  [268, "Relational Model", "Complete the statement: 'When executing insert, update, and delete on well-structured relations, the system avoids ______ and preserves integrity.'", [
    "Information anomalies",
    "Indexing",
    "Data sharing",
    "Data independence"
  ], 0, "Normalized relations prevent insertion, update, and deletion anomalies."],
  [269, "Relational Model", "Complete the statement: 'In the relational model, entity facts and constraints are ______ in tables, transparent to users.'", [
    "Represented uniformly in a single way",
    "Scattered in incompatible formats",
    "Hidden in pointers",
    "Impossible to query"
  ], 0, "Tables uniformly represent both data and value-based links transparently."],
  [270, "Relational Model", "Complete the statement: 'High data independence in RDBMS means storage structures and access strategies can ______ without changing the conceptual schema.'", [
    "Never change",
    "Change freely",
    "Break applications",
    "Delete tables"
  ], 1, "Physical data independence lets storage and access paths change without affecting the conceptual schema."],
  [271, "Relational Model", "Complete the statement: 'In a relational database, queries are symmetric and their results are also represented as ______.'", [
    "Binary files",
    "Data trees",
    "Undirected graphs",
    "Relations"
  ], 3, "Relational closure: input and output of relational queries are both relations."],
  [272, "ER & Relational Model", "Complete the statement: 'R is a relation over Ω := {A₁, A₂, ..., Aₙ} if and only if ______.'", [
    "R(Ω) ⊆ Dom(A₁) ⋈ ... ⋈ Dom(Aₙ)",
    "R(Ω) = Dom(A₁) × ... × Dom(Aₙ)",
    "R(Ω) ⊆ Dom(A₁) × Dom(A₂) × ... × Dom(Aₙ)",
    "R(Ω) = ∅ always"
  ], 2, "A relation is any subset of the Cartesian product of its attribute domains."],
  [273, "FDs & Keys", "Complete the statement: 'Y is functionally dependent on X if for all r₁, r₂ ∈ R(Ω), ______.'", [
    "r₁[X] ≤ r₂[X] implies r₁[Y] ≤ r₂[Y]",
    "r₁[X] ≠ r₂[X] implies r₁[Y] ≠ r₂[Y]",
    "r₁[X] ≥ r₂[X] implies r₁[Y] ≥ r₂[Y]",
    "r₁[X] = r₂[X] implies r₁[Y] = r₂[Y]"
  ], 3, "Exact mathematical definition of X → Y."],
  [274, "FDs & Keys", "Complete the statement: 'We say A → B is derived from F if it can be obtained by ______.'", [
    "Two tuples differing on B.",
    "Randomly swapping attributes.",
    "Ignoring F.",
    "Repeatedly applying Armstrong's axioms to F."
  ], 3, "Armstrong's axioms are sound and complete for deriving all FDs in F⁺."],
  [275, "FDs & Keys", "Complete the statement: 'The closure F⁺ of a set of functional dependencies F consists of all FDs ______.'", [
    "Already listed in F only.",
    "Derived by repeatedly applying Armstrong's axioms to F.",
    "With empty LHS.",
    "That violate 3NF."
  ], 1, "F⁺ is the complete set of FDs logically implied by F via Armstrong's axioms."],
  [276, "FDs & Keys", "Complete the statement: 'X → Y ∈ F is a FULL functional dependency if and only if ______.'", [
    "Every proper subset of X determines Y.",
    "Some proper subset of X determines Y.",
    "Y determines X.",
    "X contains NO extraneous attribute (no proper subset of X determines Y)."
  ], 3, "Full FD means every attribute in X is essential — zero extraneous LHS attributes."],
  [277, "FDs & Keys", "Complete the statement: 'For X ⊆ Ω, the attribute closure X⁺ under F is defined as ______.'", [
    "X⁺ := {B | X → B ∈ F⁺}",
    "X⁺ := {A ∩ B | A → B ∈ F⁺}",
    "X⁺ := {A ∪ B | A → B ∈ F⁺}",
    "X⁺ := {A | A → B ∈ F⁺}"
  ], 0, "X⁺ collects every attribute B functionally determined by X under F⁺."],
  [278, "FDs & Keys", "Complete the statement: 'Two FD sets F and G are equivalent (F⁺ ≡ G⁺) if and only if ______.'", [
    "Every FD of F is logically implied by G AND every FD of G is logically implied by F.",
    "G cannot be derived from F.",
    "Only one FD of G is derived from F.",
    "F and G are disjoint."
  ], 0, "F ≡ G iff F⁺ = G⁺ (mutual logical implication)."],
  [279, "FDs & Keys", "Complete the statement: 'If an FD A → B ∈ F⁺ has an extraneous attribute in its LHS A, then ______.'", [
    "A⁺ = Ω",
    "A → B ∈ F⁺ is a full functional dependency",
    "A → B ∈ F⁺ is a PARTIAL (non-full) functional dependency",
    "A ⊆ B⁺"
  ], 2, "Having an extraneous LHS attribute means a proper subset of A already determines B — i.e., a partial FD."],
  [280, "FDs & Keys", "Complete the statement: 'In any relational schema, there always exists an attribute or set of attributes capable of ______.'", [
    "Duplicating rows.",
    "Uniquely identifying/determining all remaining attributes (a key).",
    "Eliminating domains.",
    "Accepting NULLs."
  ], 1, "At minimum, the entire attribute set Ω is a superkey, guaranteeing at least one candidate key exists."],
  [281, "FDs & Keys", "Complete the statement: 'X is a candidate key of a relational schema if and only if ______.'", [
    "∃A ∈ X, (X − A)⁺ = Ω",
    "X⁺ = Ω AND ∀A ∈ X, (X − A)⁺ ≠ Ω",
    "X⁺ = Ω AND ∃A ∈ X, (X − A)⁺ ≠ Ω",
    "∀A ∈ X, (X − A)⁺ = Ω"
  ], 1, "Candidate key = superkey (X⁺ = Ω) + minimality (removing ANY attribute A breaks X⁺ = Ω)."],
  [282, "FDs & Keys", "Complete the statement: 'If any two tuples agree on all attributes of a key, then they ______.'", [
    "Must also agree on all attributes (they are the same tuple).",
    "Must differ on all non-key attributes.",
    "Violate 1NF only.",
    "Cannot be queried."
  ], 0, "Because a key determines every attribute in Ω, agreeing on the key forces equality on all non-key attributes."],
  [283, "FDs & Keys", "Complete the statement: 'Values of primary key components ______.'", [
    "May be NULL.",
    "Cannot take NULL or undefined values.",
    "May be undefined.",
    "Are optional."
  ], 1, "Entity integrity forbids NULLs in primary keys."],
  [284, "FDs & Keys", "Complete the statement: 'Given any superkey, we can always ______.'", [
    "Identify at least one candidate key contained within it (by removing extraneous attributes).",
    "Find a larger key only.",
    "Delete all attributes.",
    "Allow NULLs."
  ], 0, "Stripping redundant attributes from any superkey yields a minimal candidate key."],
  [285, "Normalization", "Complete the statement: 'During normalization, relations must be decomposed into higher normal forms ______.'", [
    "With data loss.",
    "Without preserving keys.",
    "And without losing information (lossless-join).",
    "While breaking data independence."
  ], 2, "Lossless decomposition is mandatory when normalizing to higher normal forms."],
  [286, "Normalization", "Complete the statement: 'A decomposition is lossless-join in the sense that ______.'", [
    "All information of the original relation can be recovered exactly from the projected sub-relations via natural join.",
    "It removes all constraints.",
    "It increases redundancy.",
    "It drops columns."
  ], 0, "Exact recovery of R from its projections via natural join defines lossless decomposition."],
  [287, "Normalization", "Complete the statement: 'φ[Ω₁, Ω₂, ..., Ωₚ] is a decomposition of Ω, which means ______.'", [
    "Ω ⊂ Ω₁ ∪ ... ∪ Ωₚ",
    "Ω = Ω₁ ∪ Ω₂ ∪ ... ∪ Ωₚ",
    "Ω ∩ Ω₁ = ∅",
    "Ω ⊃ Ω₁ ∪ ... ∪ Ωₚ"
  ], 1, "The union of decomposed attribute subsets must equal Ω."],
  [288, "Normalization", "Complete the statement: 'Data normalization transforms data into smaller relations so that ______.'", [
    "Queries become ambiguous.",
    "Redundancy is minimized and ambiguities/update anomalies are avoided.",
    "Data is lost.",
    "Tables have no keys."
  ], 1, "Normalization minimizes redundancy and removes update anomalies."],
  [289, "Normalization", "Complete the statement: 'A database schema is well-normalized (3NF) if non-prime attributes ______.'", [
    "Depend partially on keys.",
    "Have multivalued lists.",
    "Depend on each other transitively.",
    "Depend fully and NOT transitively on candidate keys."
  ], 3, "No partial and no transitive dependencies of non-prime attributes on candidate keys."],
  [290, "Normalization", "Complete the statement: 'In relations that are only in 1NF, ______.'", [
    "No anomalies ever occur.",
    "Information anomalies still appear during insert/update/delete storage operations.",
    "No transitive dependencies exist.",
    "All dependencies are full."
  ], 1, "1NF does not prevent anomalies caused by partial or transitive dependencies."],
  [291, "Normalization", "Complete the statement: 'A 1NF relation is in 2NF if there is no FD whose LHS is a proper subset of a key and whose RHS ______.'", [
    "Is a non-prime attribute of the relation.",
    "Is empty.",
    "Is a superkey.",
    "Is the entire schema."
  ], 0, "2NF forbids partial dependencies where a proper subset of a key determines a non-prime attribute."],
  [292, "Normalization", "Complete the statement: 'In a 2NF relation (not yet 3NF), we cannot insert certain facts ______.'", [
    "When the values of key attributes are not yet known/defined.",
    "When all attributes are known.",
    "When using SELECT.",
    "When indexes exist."
  ], 0, "Entity integrity blocks inserting facts about a transitively dependent entity until a key value exists."],
  [293, "Normalization", "Complete the statement: 'In a 2NF relation, ______.'", [
    "Non-prime attributes depend partially on the key.",
    "All non-prime attributes are prohibited from depending on any proper subset of a candidate key.",
    "Transitive dependencies are completely forbidden.",
    "Repeating groups are allowed."
  ], 1, "2NF bans all partial dependencies of non-prime attributes on proper subsets of candidate keys."],
  [294, "Normalization", "Complete the statement: 'In a 3NF relation, for every X → Y ∈ F⁺ with Y ⊄ X, ______.'", [
    "X is a prime attribute or Y is a key.",
    "X is a key AND Y is prime.",
    "EITHER X is a superkey (key) of the relation OR Y is a prime attribute.",
    "Neither X nor Y is a key."
  ], 2, "Standard formal 3NF condition: for every non-trivial X → Y, X is a superkey OR Y is prime."],
  [295, "Normalization", "Complete the statement: 'Transforming an unnormalized relation into a set of 3NF relations must be ______.'", [
    "Lossless (without losing information).",
    "Lossy.",
    "Without keys.",
    "Single-table only."
  ], 0, "3NF synthesis guarantees both lossless-join and dependency preservation."],
  [296, "Normalization", "Complete the statement: 'A 1NF relation can be converted into 3NF relations by ______.'", [
    "Removing partial dependencies only.",
    "Removing partial dependencies AND transitive dependencies.",
    "Removing full dependencies.",
    "Adding redundant attributes."
  ], 1, "1NF → 2NF (remove partial) → 3NF (remove transitive)."],
  [297, "Relational Algebra & SQL", "Complete the statement: 'The result of Selection (SELECT/σ) is a new relation whose tuples ______.'", [
    "Form a raw text file.",
    "Ignore conditions.",
    "Change column types.",
    "Satisfy a specified predicate."
  ], 3, "Selection filters tuples satisfying a Boolean predicate."],
  [298, "Relational Algebra & SQL", "Complete the statement: 'Operands in relational algebra expressions are ______.'", [
    "Arithmetic formulas.",
    "Constant relations or relation variables of fixed degree (or relational expressions).",
    "Single characters.",
    "Operating system threads."
  ], 2, "Operands are relations (constants, relation variables of fixed arity, or sub-expressions)."],
  [299, "Relational Algebra & SQL", "Complete the statement: 'The Union of union-compatible relations on Ω has tuples that are ______ with duplicates removed.'", [
    "Only common tuples.",
    "All tuples from the source relations.",
    "Only tuples from the first relation.",
    "Empty."
  ], 1, "Union combines all tuples from both source relations and eliminates duplicates."],
  [300, "Relational Algebra & SQL", "Complete the statement: 'The Intersection of union-compatible relations on Ω contains tuples that ______.'", [
    "Appear in ALL (both) source relations.",
    "Appear in only one relation.",
    "Satisfy a sort order.",
    "Have NULL keys."
  ], 0, "Intersection retains only tuples common to both source relations."],
  [301, "Relational Algebra & SQL", "Complete the statement: 'The Cartesian Product of relations has an attribute set equal to ______.'", [
    "The union (concatenation) of the attribute sets of the source relations.",
    "Only the first relation's attributes.",
    "The intersection of attribute sets.",
    "The difference of attribute sets."
  ], 0, "R × S concatenates all attributes of R with all attributes of S."],
  [302, "Relational Algebra & SQL", "Complete the statement: 'Tuple t of R satisfies predicate E if substituting every attribute A in E with t[A] evaluates to ______.'", [
    "'True'",
    "A single number",
    "A multivalued list",
    "'False'"
  ], 0, "A tuple satisfies predicate E iff t(E) evaluates to True."],
  [303, "Relational Algebra & SQL", "Complete the statement: 'Projecting a relation effectively means ______ from the source relation.'", [
    "Removing tuples that satisfy a predicate.",
    "Adding new rows.",
    "Deleting all rows.",
    "Removing (omitting) some attributes/columns (and resulting duplicate tuples)."
  ], 3, "Projection retains only chosen columns, dropping the unselected attributes."],
  [304, "Relational Algebra & SQL", "Complete the statement: 'Using relational algebra operations, a query can be represented by ______.'", [
    "Only a flat file.",
    "Only a table.",
    "Only a diagram.",
    "A relational algebra expression OR an equivalent query tree."
  ], 3, "Queries are represented either algebraically or as operator trees."],
  [305, "Relational Algebra & SQL", "Complete the statement: 'SQL can be used interactively OR ______.'", [
    "Embedded inside a host programming language (Embedded SQL).",
    "Embedded inside an operating system kernel.",
    "Only via handwritten paper.",
    "Without any DBMS."
  ], 0, "SQL supports interactive execution and embedded/API execution inside host languages (Java, C, Python, etc.)."],
  [306, "Relational Algebra & SQL", "Complete the statement: 'If a SELECT statement contains GROUP BY, the system will ______ and apply aggregate functions.'", [
    "Partition the relation into disjoint groups",
    "Sort rows first via ORDER BY",
    "Skip WHERE filtering",
    "Drop duplicate columns"
  ], 0, "GROUP BY partitions tuples into disjoint groups based on grouping column values."],
  [307, "Relational Algebra & SQL", "Complete the statement: 'The HAVING clause performs group-level selection ______.'", [
    "Before GROUP BY runs.",
    "When GROUP BY is present (filtering groups satisfying aggregate conditions).",
    "Before FROM runs.",
    "Instead of SELECT."
  ], 1, "HAVING filters grouped results after GROUP BY has formed the groups."],
  [308, "Optimization & Security", "Complete the statement: 'Before executing user queries, the DBMS should ______.'", [
    "Skip parsing.",
    "Optimize the query while preserving data independence and equivalence.",
    "Run Cartesian products first.",
    "Delete indexes."
  ], 1, "The query optimizer converts and optimizes queries before physical execution."],
  [309, "Optimization & Security", "Complete the statement: 'Algebraic optimization transforms an expression into an equivalent one giving the same result ______.'", [
    "With more disk I/O.",
    "With higher memory cost.",
    "With fewer rows than correct.",
    "With significantly lower execution time and memory cost."
  ], 3, "Equivalence + lower time/memory cost is the definition of optimization."],
  [310, "Optimization & Security", "Complete the statement: 'Among query optimization techniques, query decomposition is based on ______.'", [
    "Armstrong's axioms only.",
    "Relational algebra expressions and algebraic equivalences.",
    "Physical wiring.",
    "Random sampling."
  ], 2, "Algebraic query optimization rewrites relational algebra expressions using equivalence laws."],
  [311, "Optimization & Security", "Complete the statement: 'Query optimization rewrites an expression into an equivalent one whose execution time and memory cost are ______.'", [
    "Unrelated to operations.",
    "Optimal (minimal).",
    "Maximized.",
    "Infinite."
  ], 1, "The goal is minimal (optimal) execution time and memory footprint."],
  [312, "Optimization & Security", "Complete the statement: 'Evaluating a relational expression using a left-deep join tree typically achieves ______.'", [
    "Lower intermediate memory/pipelining cost.",
    "Infinite depth cost.",
    "Loss of tuples.",
    "Equal cost to Cartesian products."
  ], 0, "Left-deep join trees enable pipelined execution with small intermediate memory/time overhead."],
  [313, "Optimization & Security", "Complete the statement: 'In a relational algebra expression, the operands are ______.'", [
    "Single bits.",
    "Functional dependencies.",
    "Column names only.",
    "Relations in a database."
  ], 3, "Relational algebra operates over relations."],
  [314, "Optimization & Security", "Complete the statement: 'E₁ ≡ E₂ means they represent the same mapping: given identical ______, they yield identical results.'", [
    "Syntax lengths.",
    "Input operands (relations).",
    "Server brands.",
    "User passwords."
  ], 1, "Equivalent expressions map identical input relations to identical output relations."],
  [315, "Optimization & Security", "Complete the statement: 'Data security means the database must be ______.'", [
    "Publicly writable.",
    "Protected against unauthorized access.",
    "Unnormalized.",
    "Stored without backups."
  ], 1, "Preventing unauthorized access is the core meaning of data security."],
  [316, "Optimization & Security", "Complete the statement: 'Data integrity means that ______.'", [
    "Data in the database remains accurate and valid at all times.",
    "Anyone can modify data.",
    "Duplicates are encouraged.",
    "Keys can be NULL."
  ], 0, "Integrity ensures accuracy and constraint compliance at every database state."],
  [317, "Optimization & Security", "Complete the statement: 'The DBMS does NOT allow a user to ______.'", [
    "Run authorized queries.",
    "Exercise access privileges without authorization from the DBA.",
    "Log in with a valid password.",
    "View their permitted external view."
  ], 1, "The DBMS enforces authorization and blocks any action not granted by the DBA."],
  [318, "Optimization & Security", "Complete the statement: 'The most common mechanism for user authentication is a password ______.'", [
    "Shared publicly with everyone.",
    "Known only to the system and the authorized user.",
    "Stored in column headers.",
    "Ignored by the DBMS."
  ], 1, "Passwords authenticate users because they are shared secretly between the user and the system."],
  [319, "Optimization & Security", "Complete the statement: 'A user can be ______ and these privileges may be granted with delegation options.'", [
    "Granted specific database access privileges",
    "Forced to rewrite the DBMS",
    "Denied all logins forever",
    "Assigned physical sectors"
  ], 0, "Users receive specific access privileges (SELECT, INSERT, UPDATE, etc.), optionally WITH GRANT OPTION."],
  [320, "Optimization & Security", "Complete the statement: 'When granted READ (SELECT) privilege only, a user is permitted to ______.'", [
    "Read and write.",
    "Update and insert rows.",
    "Delete tables.",
    "Query data only, without permission to modify, insert, or delete."
  ], 3, "READ/SELECT grants query-only access without modification rights."],
  [321, "Optimization & Security", "Complete the statement: 'To grant a user full read and write privileges (insert, delete, update) on R to GROUP/WORLD, we use ______.'", [
    "GRANT READ ON R TO GROUP/WORLD",
    "GRANT ALL ON R TO GROUP/WORLD",
    "GRANT SELECT ON R TO GROUP/WORLD",
    "GRANT READ/WRITE ON R TO GROUP/WORLD"
  ], 1, "GRANT ALL grants all applicable privileges (SELECT, INSERT, UPDATE, DELETE) on relation R."],
  [322, "Optimization & Security", "Which SQL statement grants REFERENCES privilege on attribute branch-name of relation BRANCH to user U?", [
    "GRANT REFERENCE (branch-name) TO U",
    "GRANT REFERENCE ON BRANCH TO U",
    "GRANT REFERENCE (branch-name) ON BRANCH TO U",
    "GRANT REFERENCE (branch-name) ON BRANCH"
  ], 2, "Attribute-level privilege syntax: GRANT REFERENCES (col) ON <table> TO <user>."],
  [323, "Optimization & Security", "Which SQL statement revokes previously granted SELECT privilege on BRANCH from users U1, U2, and U3?", [
    "REVOKE SELECT ON BRANCH FROM U1, U2, U3",
    "GRANT ALL ON ACCOUNT TO U1, U2, U3",
    "REVOKE REFERENCES (branch-name) ON BRANCH FROM U1",
    "GRANT SELECT ON ACCOUNT TO U1, U2, U3"
  ], 0, "REVOKE <privilege> ON <relation> FROM U1, U2, U3 revokes privileges from all three users."],
  [324, "FDs & Keys", "Which statement is TRUE for F = {A → C, B → C}?", [
    "AB → C ∈ F⁺",
    "C → AB ∈ F⁺",
    "A → BC ∈ F⁺",
    "A → B ∈ F⁺"
  ], 0, "By Augmentation on A → C (adding B to LHS), AB → C ∈ F⁺."],
  [325, "FDs & Keys", "Which statement is TRUE for F = {A → B, B → C, A → D, B → D}?", [
    "C → D ∈ F⁺",
    "C → A ∈ F⁺",
    "D → A ∈ F⁺",
    "A → C ∈ F⁺"
  ], 3, "By Transitivity from A → B and B → C, we derive A → C ∈ F⁺."],
  [326, "FDs & Keys", "Which statement is TRUE?", [
    "If F = {A → B, C → X, BX → Z}, then AC → Z ∈ F⁺.",
    "If F = {A → B, C → D} and C ⊂ B, then A → C ∈ F⁺.",
    "If F = {A → B, C → D} and C ⊂ B, then A → D ∈ F⁺.",
    "Wait: A, B, and C are ALL logically valid; D (A → Z) is FALSE! (PTIT standard answer highlights A: AC → Z ∈ F⁺ via pseudotransitivity/closure)."
  ], 0, "From A→B, C→X, BX→Z: (AC)⁺ = {A,C,B,X,Z}, so AC → Z ∈ F⁺ (note B and C also hold by reflexivity/transitivity; D fails since A⁺ = AB)."],
  [327, "FDs & Keys", "For A₁...Aᵢ...Aₖ → B ∈ F, attribute Aᵢ is extraneous on the LHS if and only if:", [
    "(F − {A₁...Aᵢ₋₁Aᵢ₊₁...Aₖ → B}) ≡ F⁺",
    "A₁...Aᵢ₋₁Aᵢ₊₁...Aₖ → B ∈ F⁺",
    "Removing Aᵢ does not preserve B",
    "(F − {A₁...Aₖ → B}) ≡ F⁺"
  ], 1, "Aᵢ is extraneous iff the shortened FD (without Aᵢ) is already implied by F⁺."],
  [328, "FDs & Keys", "Given F = {A → B, B → C, BC → D, DA → B}, which statement is TRUE?", [
    "A → AD ∈ F⁺ and C → D ∈ F⁺",
    "A → AD ∈ F⁺ and A → D ∈ F⁺",
    "A → D ∈ F⁺ and B → A ∈ F⁺",
    "A⁺ ⊂ ABCD and A → AD ∈ F⁺"
  ], 1, "A⁺ = {A, B, C, D}, so both A → D and A → AD belong to F⁺ (C⁺ = {C}, B⁺ = {B,C,D})."],
  [329, "FDs & Keys", "Given F = {N → M, C → X, MX → Z}, which statement is TRUE?", [
    "C → M and NC → Z ∉ F⁺",
    "C → N and NC ⊄ Z⁺",
    "Z ⊆ (MX)⁺ and NC → Z ∈ F⁺",
    "Z⁺ ⊆ NC"
  ], 2, "(MX)⁺ = {M,X,Z} contains Z; (NC)⁺ = {N,C,M,X,Z} contains Z, so NC → Z ∈ F⁺."],
  [330, "FDs & Keys", "Given F = {X → YW, XW → Z, Z → Y, XY → Z}, which statement is TRUE?", [
    "XW → Z ∉ (F − {XW → Z})⁺",
    "XY → Z ∉ (F − {XY → Z})⁺",
    "XY → Z ∈ (F − {XY → Z})⁺ (XY → Z is redundant!)",
    "Z → Y ∈ (F − {Z → Y})⁺"
  ], 2, "Without XY → Z: (XY)⁺ uses X → YW (gives X,Y,W) then XW → Z (gives Z)! Thus XY → Z is redundant (∈ (F − {XY→Z})⁺)."],
  [331, "FDs & Keys", "Given Ω = {T,Y,D,M,C,G,N,L,I} and F = {T → YD, M → CGN, TM → LI, GLD → I}, which statement is TRUE?", [
    "T, D, M are key attributes and (T, D)⁺ = Ω",
    "Y, D, L are key attributes and (T, D)⁺ = Ω",
    "T and M are the key attributes and (T, M)⁺ = Ω",
    "T → D and D⁺ = Ω"
  ], 2, "T and M never appear on any RHS; (TM)⁺ = {T,M,Y,D,C,G,N,L,I} = Ω. Hence {T, M} is the unique candidate key."],
  [332, "Relational Algebra & SQL", "Which relational algebra expression is equivalent to: SELECT A₁, A₂ FROM R₁, R₂ WHERE A₁ = 'Viet Nam'?", [
    "σ_{A₁='Viet Nam'}(π_{A₁,A₂}(R₁ ⋈ R₂))",
    "π(σ_{A₁='Viet Nam'}(R₁ ⋈ R₂))",
    "π_{A₁,A₂}(σ_{A₁='Viet Nam'}(R₁ ⋈ R₂))",
    "π_{A₁,A₂}(R₁) ⋈ σ_{A₁='Viet Nam'}(R₂)"
  ], 2, "Select rows matching A₁='Viet Nam' from the join/product, then project onto (A₁, A₂)."],
  [333, "Relational Algebra & SQL", "Which relational algebra expression best corresponds to: SELECT * FROM R₁, R₂ WHERE R₁.A₁ = R₂.A₂?", [
    "σ_{R₁.A₁=R₂.A₂}(R₁) ⋈ σ_{R₁.A₁=R₂.A₂}(R₂)",
    "π_{A₁,A₂}(σ_{R₁.A₁=R₂.A₂}(R₁ ⋈ R₂))",
    "π_{A₁,A₂}(R₁) ⋈ π_{A₁,A₂}(R₂)",
    "σ_{R₁.A₁=R₂.A₂}(R₁ × R₂) (or R₁ ⋈_{R₁.A₁=R₂.A₂} R₂ — returning all columns *)"
  ], 3, "SELECT * keeps all attributes (no projection to A₁, A₂ alone); it performs an equijoin / selection over R₁ × R₂."],
  [334, "Relational Algebra & SQL", "Given R(K# SubscriberID, TB Name, SDT Phone, DC Address), which SQL query counts the total number of subscribers?", [
    "SELECT SUM(*) FROM R",
    "SELECT COUNT(*) FROM R",
    "SELECT * FROM R",
    "SELECT AVG FROM R"
  ], 1, "COUNT(*) counts the total number of rows (subscribers) in R."],
  [335, "Relational Algebra & SQL", "Given R(K#, TB, SDT, DC), which extended relational algebra notation represents counting total subscribers in this exam bank?", [
    "σ_{SDT}(R)",
    "σ_{COUNT(*)}(R) (bank notation for COUNT(*) aggregate on R)",
    "σ_{SUM(*)}(R)",
    "σ_{K#,TB,DC,SDT}(R)"
  ], 1, "In the PTIT bank notation (Q335), COUNT(*) is paired with the aggregate operator; SUM(*) is invalid."],
  [336, "Relational Algebra & SQL", "Given R(K#, TB, SDT, DC), which SQL query counts the number of subscribers sharing each address (DC)?", [
    "SELECT * FROM R GROUP BY DC COUNT(*) >= 1",
    "SELECT * FROM R GROUP BY DC",
    "SELECT SUM(*) FROM R GROUP BY DC",
    "SELECT COUNT(*) FROM R GROUP BY DC"
  ], 3, "GROUP BY DC groups subscribers by address and COUNT(*) counts subscribers per group."],
  [337, "Relational Algebra & SQL", "Given R(K#, TB, SDT, DC), which SQL query prints all details of subscribers named 'Nguyen Nguyet Huong'?", [
    "SELECT COUNT(*) FROM R WHERE TB = 'Nguyen Nguyet Huong'",
    "SELECT SDT FROM R WHERE TB = 'Nguyen Nguyet Huong'",
    "SELECT TB FROM R WHERE TB = 'Nguyen Nguyet Huong'",
    "SELECT * FROM R WHERE TB = 'Nguyen Nguyet Huong'"
  ], 3, "SELECT * retrieves all attributes of matching subscriber rows."],
  [338, "Relational Algebra & SQL", "Given R(K#, TB, SDT, DC), which relational algebra expression retrieves all tuples of subscribers named 'Nguyen Nguyet Huong'?", [
    "σ_{TB='Nguyen Nguyet Huong'}(R)",
    "π_{TB}(σ_{TB='Nguyen Nguyet Huong'}(R))",
    "π_{SDT}(σ_{TB='Nguyen Nguyet Huong'}(R))",
    "π_{COUNT(*)}(σ_{TB='Nguyen Nguyet Huong'}(R))"
  ], 0, "Selection σ without projection returns complete tuples (equivalent to SELECT *)."],
  [339, "Relational Algebra & SQL", "Given R(K#, TB, SDT, DC), which SQL query counts how many subscribers are named 'Le Ngoc Ha'?", [
    "SELECT * FROM R WHERE TB = 'Le Ngoc Ha' GROUP BY TB",
    "SELECT COUNT(*) FROM R WHERE TB = 'Le Ngoc Ha'",
    "SELECT TB, DC FROM R WHERE TB = 'Le Ngoc Ha'",
    "SELECT * FROM R WHERE TB = 'Le Ngoc Ha'"
  ], 1, "SELECT COUNT(*) with WHERE TB = 'Le Ngoc Ha' counts matching subscribers."],
  [340, "Relational Algebra & SQL", "Given R(K#, TB, SDT, DC), which relational algebra expression counts subscribers named 'Le Ngoc Ha'?", [
    "π_{K#,TB,DC,SDT}(σ_{TB='Le Ngoc Ha'}(R))",
    "π_*(σ_{TB='Le Ngoc Ha'}(R))",
    "π_{SDT}(σ_{TB='Le Ngoc Ha'}(R))",
    "COUNT(*)(σ_{TB='Le Ngoc Ha'}(R))"
  ], 3, "Apply selection σ_{TB='Le Ngoc Ha'}(R) first, then COUNT(*) over the filtered tuples."],
  [341, "Relational Algebra & SQL", "Given R(K#, TB, SDT, DC), which SQL query counts how many subscribers live on 'Duong Nguyen Trai'?", [
    "SELECT * FROM R GROUP BY TB HAVING DC = 'Duong Nguyen Trai'",
    "SELECT * FROM R",
    "SELECT COUNT(*) FROM R WHERE DC = 'Duong Nguyen Trai'",
    "SELECT * FROM R WHERE DC = 'Duong Nguyen Trai'"
  ], 2, "COUNT(*) with WHERE DC = 'Duong Nguyen Trai' returns the exact count."],
  [342, "Relational Algebra & SQL", "Given R(K#, TB, SDT, DC), which SQL query prints subscribers who share a duplicate phone number (SDT)?", [
    "SELECT * FROM R WHERE COUNT(*) > 1",
    "SELECT * FROM R GROUP BY SDT HAVING COUNT(*) > 1",
    "SELECT * FROM R WHERE SDT IN (SELECT SDT FROM R GROUP BY SDT HAVING COUNT(*) > 1)",
    "SELECT * FROM R WHERE SDT IN (SELECT SDT FROM R)"
  ], 2, "The subquery finds all SDTs appearing more than once, and the outer query prints all subscriber rows with those SDTs."],
  [343, "Relational Algebra & SQL", "Given R(K#, KH CustomerName, DC Address, TK Balance), which SQL query lists customers (K#, KH, DC) with a balance lower than 'Nga'?", [
    "SELECT * FROM R WHERE a.TK < b.TK AND b.KH = 'Nga'",
    "SELECT * FROM R a, R b WHERE a.TK <= b.TK AND b.KH = 'Nga'",
    "SELECT * FROM R WHERE KH = 'Nga'",
    "SELECT a.K#, a.KH, a.DC FROM R a, R b WHERE a.TK < b.TK AND b.KH = 'Nga'"
  ], 3, "Self-join R a, R b compares customer a's balance against Nga's balance (b) and projects a's details."],
  [344, "Relational Algebra & SQL", "Given R(K#, KH, DC, TK), which relational algebra expression prints customers (K#, KH, DC) whose balance is lower than/at most 'Nga's?", [
    "σ_{KH='Nga'}(R)",
    "π_*(σ_{a.TK <= b.TK AND b.KH='Nga'}(Ra ⋈ Rb))",
    "π_{K#,KH,DC}(σ_{KH='Nga'}(Ra ⋈ Rb))",
    "π_{K#,KH,DC}(σ_{a.TK <= b.TK AND b.KH='Nga'}(Ra ⋈ Rb))"
  ], 3, "Self-join Ra and Rb, select where a.TK <= b.TK and b.KH = 'Nga', then project onto (K#, KH, DC)."],
  [345, "Relational Algebra & SQL", "Given R1(K#, TK, DC), R2(B#, MB, G), R3(K#, B#, SL), which SQL query finds customers who bought newspapers ordered by customer 'K99'?", [
    "SELECT K#, TK, DC FROM R1, R2, R3 WHERE R3.K# = 'K99' AND R2.B# = R3.B#",
    "SELECT * FROM R1 WHERE (SELECT B# FROM R1 GROUP BY K#) = (SELECT B# FROM R3 WHERE K# = 'K99')",
    "SELECT K#, TK, DC FROM R1, R2, R3 WHERE R1.K# = 'K99' AND R1.K# = R3.K#",
    "SELECT DISTINCT R1.K#, TK, DC FROM R1, R2, R3 WHERE R3.B# IN (SELECT B# FROM R3 WHERE K# = 'K99') AND R2.B# = R3.B# AND R1.K# = R3.K#"
  ], 3, "Joining R1, R2, R3 on BOTH R2.B# = R3.B# and R1.K# = R3.K# (Option D in PTIT bank) links customers to the matching newspaper orders of K99."]
];
