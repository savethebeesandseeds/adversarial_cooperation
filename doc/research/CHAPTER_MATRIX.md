# Chapter Matrix

## Edition Scope

This matrix tracks the research companion's technical maturity. The short
book now has a corresponding reading chapter for every row, without promoting
the companion's evidence status. See doc/research/EDITION_MAP.md for all 27 source
pairs. References to the historical "Complete Research Draft" describe the
preserved companion corpus and its earlier assembly.

As the author clarified on 2026-10-14, most chapters remain names and small
notes that have not yet been revisited. The matrix describes existing text and
technical evidence; it does not establish that the author has developed each
idea or settled its intended meaning. No per-chapter author-review status is
inferred from this general clarification.

## Reading Key

- **Included** describes the live include graph rooted at
  `doc/adversarial_cooperation.tex`. Every one of the 27 live content
  sources is present in the assembled companion. This is a coverage count.
- **Inclusion means visibility, not validation.** It does not make a fragment
  mature, establish a scientific or security claim, or confer novelty.
- A **candidate** baseline, primitive, or threat model is an audit inference,
  not text already established by the manuscript.
- **Novelty remains unreviewed unless a row explicitly says otherwise.** The
  RPS slice now has a narrow prior-art check sufficient to classify its
  commit--reveal pattern as known; the project still makes no novelty claim for
  that chapter or its exact hash-based construction.
- Priority: **P1** foundation or first vertical slice; **P2** next technical
  layer; **P3** later formalization; **P4** hold until the common language is
  mature.

## Foundations and Finite Games

| Chapter / source | Included | Cooperation problem | Classical baseline | Primitive(s) | Threat model | Formal status | C companion | Novelty status | Priority |
|---|---:|---|---|---|---|---|---|---|---:|
| Introduction — `doc/content/introduction.tex` | **Yes - assembled companion** | Motivate cooperation between adversaries while distinguishing an enemy | Not stated | Zero knowledge and non-repudiation are named but not defined | Not defined; original blanket quantum and information-theoretic claims are now preserved as unestablished aspirations | Status-labeled early authorial draft; moral purpose is active while universal cryptographic guarantees are explicitly not claimed | None | Unreviewed | P1 |
| Defining Victory — `doc/content/defining_victory/defining_victory.tex` | **Yes - assembled companion** | Distinguish winning from making others lose | Not stated | None yet | Not defined | Status-labeled author's intuition / design principle | None | Unreviewed | P3 |
| Primitives — `doc/content/primitives/primitives.tex` | **Yes - assembled companion** | Provide a map from protocol needs to cryptographic tools | Not stated | Research registry and worked examples; complete manuscript map remains open | Not applicable yet | Editorial outline links the commitment example, hash appendix, and trust establishment | None | Unreviewed | P1 |
| Trust Establishment — `doc/content/trust_establishment/trust_establishment.tex` | **Yes - assembled companion** | Distinguish the setup resources and properties needed to bind sessions, credentials, or keys to intended peers | Compares local secret generation, public coordination, unauthenticated exchange, credential binding, authenticated establishment, and correlated-source agreement | No new primitive; source characterization, conditioning, challenge/response, setup bindings, and authenticated public discussion are separated conceptually | Alice/Bob, active network adversary Mallory, setup `Sigma`, transcript `T`, local keys or abort; each later construction must instantiate its own corruption and channel details | Mature foundation/taxonomy chapter with primary/official citations, explicit counterexamples, preserved entropy model as open research, mandatory non-claims, and no protocol theorem | None; deliberately manuscript-only | Literature-backed synthesis; no protocol, algorithm, or novelty claim | **P1 model repaired; setup selection and entropy construction open** |
| Byzantine Generals Problem — `doc/content/byzantine_generals_problem/byzantine_generals_problem.tex` | **Yes - assembled companion** | Reach a common decision despite conflicting reports | Not stated | None | Fault and channel model remain open | Research outline separates agreement, validity, and termination and cites the classical problem | None | Unreviewed | P2 |
| Two Oracles Play Rock-Paper-Scissors — `doc/content/two_oracles_play_rock–paper–scissors/two_oracles_play_rock–paper–scissors.tex` | **Yes - assembled companion** | Fix two private moves before either party learns the other's plaintext move, then verify later openings | Trusted referee that privately collects both moves and releases both outputs together | Versioned, session/round/role-bound instructional hash commitment; commit--reveal; canonical transcript | Two fixed pre-identified roles; static classical malicious corruption of at most one party; externally authenticated and integrity-protected transport may delay/drop/duplicate/reorder; fairness and delivery excluded | Mature conditional protocol chapter with a correctness proposition, explicitly limited random-oracle-style hiding/binding arguments, and a mandatory selective-abort counterexample | Participant-local C companion, demo, frozen vector, and deterministic/adversarial tests verified with GCC 12.2.0 and libsodium 1.0.18: strict build, 27 grouped tests, and ASan/UBSan pass | Known commit--reveal background used as an instructional application; exact hash construction has no novelty claim and no formal proof | **P1** |
| Tic-Tac-Toe Without Revealing the Strategy — `doc/content/tic_tac_toe_without_revealing_the_strategy/tic_tac_toe_without_revealing_the_strategy.tex` | **Yes - assembled companion; canonical running example** | Give a zero-knowledge argument of knowledge for one committed canonical non-losing policy without revealing it | Public exhaustive checker or trusted evaluator; private per-state evaluation is treated as a separate MPC service | A typed dependency-free XOR/AND IR implements role-specialized `Core`; external Policy Commitment Profile V1 reuses AC Commitment V1 and has disclosed-opening APIs plus an exact symbolic direct-BLAKE2b `Bind` cost model; a shared-witness proposition requires Core and Bind to use the same policy; proof-internal commitments remain unselected; MPC-in-the-head is only a conditional educational candidate | Current result uses fixed ordinary rules and discloses the policy during all verification. Version 1 assumes the existing nonce/hash arguments, nonzero public session, public statement round, and application-enforced freshness. Future proof target only: a parameterized standalone classical PPT execution with completeness, computational knowledge soundness, and malicious-verifier computational zero knowledge; identity, transport, concurrency, fairness, delivery, endpoint compromise, and composition excluded | Public model, concept ladder, diagnostic DFS, fixed-DAG recurrence, induction argument, Core/Bind decomposition, shared-witness proof, emitted role-specific Core circuits, exact external byte profile, deterministic valid cross-layer fixture, disclosed opening, exact symbolic Bind counts, publication lifecycle, and a paper-first route decision exist; Version 1 is preserved as the baseline, the roughly 32-million-gate Bind netlist is not the next artifact, and no replacement, private argument, extractor, proof-internal commitment, or security theorem exists | Plain-C11 public evaluators and Core circuits remain separately dependency-free; the Bind wrapper reuses the repository's sole cryptographic backend, libsodium, adds no library, and has random and deterministic-reference demo modes plus mutation tests | Canonical teaching composition of a straightforward public model, evaluator/circuit bridge, external-profile composition, and conservative route comparison; no novelty claim | **P1 canonical reference; private protocol remains P2** |
| Poker Without Revealing the Cards — `doc/content/poker_without_revealing_the_cards/poker_without_revealing_the_cards.tex` | **Yes - assembled companion** | Emulate the dealing role of a trusted poker dealer | Trusted dealer | Local randomness, toy commutative exponentiation, digests, and an in-memory staged flow | Explicitly excludes malicious deviation, adaptive corruption, collusion, side channels, transport, distributed privacy, and fairness | Status-labeled educational toy; the text separates execution checkpoints and invariants from privacy, binding, shuffle-verifiability, or distributed-protocol claims | **One two-player centralized educational demo with matching warning banner** | Unreviewed | P2 |

## Private Joint Action

| Chapter / source | Included | Cooperation problem | Classical baseline | Primitive(s) | Threat model | Formal status | C companion | Novelty status | Priority |
|---|---:|---|---|---|---|---|---|---|---:|
| Telling an Adversary It Is Wrong — `doc/content/adversario_sibi_perfidiam_revelare/adversario_sibi_perfidiam_revelare.tex` | **Yes - assembled companion** | Warn about a mistake derived from secret information without exposing that information | Not stated; candidate: reveal the secret or trust an evaluator | Candidate: private predicate evaluation, MPC, or zero knowledge | Not defined; secret holder, output recipient, and leakage are unspecified | Two-sentence research question | None | Unreviewed | P2 |
| Interactive Secure Stag Hunt — `doc/content/interactive_secure_stag_hunt/interactive_secure_stag_hunt.tex` | **Yes - assembled companion** | Distinguish when to choose a harmful action (`s=1`) from a growth action (`s=3`) | Not stated | “Algorithmic cooperation”; no primitive selected | Not defined | Fragment; game, symbols, payoffs, and output are undefined | None | Unreviewed | P3 |
| Joint Secure Obstacle Avoidance — `doc/content/joint_secure_obstacle_avoidance/joint_secure_obstacle_avoidance.tex` | **Yes - assembled companion** | Coordinate around private spatial obstacles or trajectories | Not stated; candidate: share full geometry or use a trusted planner | Candidate: private intersection test, MPC, or zero knowledge | Not defined; geometry, time, uncertainty, leakage, and malicious input are absent | Originally ended mid-sentence and used the misspelled `\chaper`; now status-labeled with valid LaTeX while the geometry and privacy problem remain undefined | None | Unreviewed | P2 |
| Secure Multi-Party Optimization — `doc/content/secure_multiparty_optimization/secure_multiparty_optimization.tex` | **Yes - assembled companion** | Optimize a function over parties' private inputs | Not stated; candidate: trusted optimizer or public inputs | Secure multi-party computation is named only | Not defined | One-line research topic | None | Unreviewed | P2 |
| Law Without Referencing the Law — `doc/content/law_without_referencering_the_law/law_without_referencering_the_law.tex` | **Yes - assembled companion** | Prove a hidden event follows or violates public rules without revealing the event or cited rule | Public judgment with stated reasons / trusted jury is not compared explicitly | Hashes are mentioned; candidate construction needs commitments and zero knowledge or MPC | Not defined; policy authority, judge, appeal, leakage, and malicious witnesses are absent | Status-labeled design intuition; the desired guarantee is explicitly an objective and no construction or proof is claimed | None | Unreviewed | P3 |
| Cryptographic Meta-Mathematics — `doc/content/cryptographic_meta_mathematics/cryptographic_meta_mathematics.tex` | **Yes - assembled companion** | Retain a private strategic rule while proving compliant behavior | Not stated; candidate: disclose policy or trust an auditor | Commitment and zero knowledge are named | Not defined; “hidden axiom” and compliance relation are not formal objects | Philosophical analogy and protocol intuition; Gödel connection is unestablished | None | Unreviewed | P3 |

## Institutions, Dynamics, and Repair

| Chapter / source | Included | Cooperation problem | Classical baseline | Primitive(s) | Threat model | Formal status | C companion | Novelty status | Priority |
|---|---:|---|---|---|---|---|---|---|---:|
| Conflict Arbitrage — `doc/content/conflict_arbitrage/conflict_arbitrage.tex` | **Yes - assembled companion** | Recover mutual value in unoccupied or inefficient regions of a conflict | Not stated | None yet | Not defined | Institutional/game-theoretic intuition | None | Unreviewed | P3 |
| Aggregation Disadvantage — `doc/content/aggregation_disadvantage/aggregation_disadvantage.tex` | **Yes - assembled companion** | Preserve value that is lost when allies aggregate | Not stated | None yet | Not defined | Metaphor / research intuition | None | Unreviewed | P3 |
| Momentum-Zero Trap — `doc/content/momentum_zero_trap/momentum_zero_trap.tex` | **Yes - assembled companion** | Enable excluded participants to acquire initial momentum | “Poverty trap” is named but not analyzed | None yet | Not defined | Institutional intuition | None | Unreviewed | P3 |
| Friendly Fire — `doc/content/friendly_fire/friendly_fire.tex` | **Yes - assembled companion** | Model corrective action against an ally, including error and inaction costs | Not stated | None yet | Not defined | Four-question outline | None | Unreviewed | P3 |
| Fighting Dissipates Strength — `doc/content/figthing_dicipates_strength/figthing_dicipates_strength.tex` | **Yes - assembled companion** | Avoid leaking capability through conflict | Not stated | None yet | Adversarial observation is implied only | Two-sentence design intuition | None | Unreviewed | P3 |
| The Helmsman's Game — `doc/content/helmsmans_game/helmsmans_game.tex` | **Yes - assembled companion** | Influence a shared destiny without breaking foundational agreements | Not stated | None yet | Not defined | One-sentence diplomatic-game definition | None | Unreviewed | P3 |
| Addressing Goodhart's Law — `doc/content/addressing_goodharts_law/addressing_goodharts_law.tex` | **Yes - assembled companion** | Keep measurement-driven optimization from corrupting the objective | Goodhart/Campbell/Cobra/reward-hacking references are only queued | Candidate governance mechanisms; no cryptographic primitive selected | Not defined | Explicit open problem with evolving-objective and flaw-discovery intuitions | None | Unreviewed | P4 |
| Adversarial Aftermath — `doc/content/adversarial_aftermatch/adversarial_aftermatch.tex` | **Yes - assembled companion** | Stabilize cooperation and settlement after a common adversary disappears | Not stated | None yet; expiration/exit are candidate mechanisms | Not defined | Philosophical and governance notes | None | Unreviewed | P3 |

## Appendices

| Appendix / source | Included | Purpose | Baseline / context | Primitive(s) | Threat model | Formal status | C companion | Novelty status | Priority |
|---|---:|---|---|---|---|---|---|---|---:|
| Hash Functions — `doc/content/aprendix/hash_functions/hash_functions.tex` | **Yes - assembled companion** | Teach byte-level hashing, three distinct resistance notions, generic-work-factor limits, and composition boundaries | Primary definitions literature, RFCs, a NIST standard, official backend documentation, and an independently executed historical MD5 collision | Fixed BLAKE2b-256 profile; canonical encoding/domain-separation guidance; adjacent MAC, signature, commitment, password, and KDF distinctions | Classical computational notions under explicitly stated experiments; concrete BLAKE2b security is assumed rather than proved; low-entropy enumeration and active replacement are explicit counterexamples | Mature foundation appendix with definitions, derivations, historical correction, evidence limits, non-goals, and `What Cryptography Does Not Solve` | Thin C11/libsodium wrapper, fixed demo, frozen vectors, and six grouped tests; final strict/sanitizer/PDF evidence recorded in the execution plan | Literature-backed teaching synthesis; no algorithm, construction, or novelty claim | **P1 foundation repaired** |
| Non-Repudiation — `doc/content/aprendix/non_repudiation/non_repudiation.tex` | **Yes - assembled companion** | Supply cross-referenced background on non-repudiation | Not stated | Signatures/authentication are not yet described | Not defined | Originally a raw `#FIXME` only; now a status-labeled appendix placeholder whose intended distinctions remain unwritten | None | Unreviewed | P2 |
| Cryptographic Forgiveness — `doc/content/aprendix/cryptographic_forgivness/cryptographic_forgivness.tex` | **Yes - assembled companion** | Show that parties deleted a file or database record | Not stated; candidate: cryptographic erasure under explicit device/storage assumptions | Candidate: key destruction, threshold deletion, attestation | Not defined; copies, backups, compromised devices, and coercion absent | Original one-line overbroad deletion goal is preserved inside a status-labeled open problem narrowed to cryptographic erasure under explicit assumptions | None | Unreviewed | P3 |
| ISO/IEC Standards — `doc/content/aprendix/ISO-IEC/iso_iec.tex` | **Yes - assembled companion** | List potentially relevant cryptographic standards | Four standard families are named without editions or citations | Encryption, authenticated encryption, lightweight cryptography, hashes | Not applicable yet | Original standards-list fragment is preserved as a status-labeled bibliography queue; editions and parts remain unverified | None | Unreviewed | P3 |
| AST / High-Level Synthesis — `doc/content/aprendix/abstract_syntax_tree_high_level_synthesis/abs_hls.tex` | **Yes - assembled companion** | Explore code or hardware generation from an abstract syntax tree | Not stated | AST, C/VHDL, and HLS are named | Not defined | Original one-line topic note is preserved as a status-labeled placeholder | None | Unreviewed | P4 |

## Coverage Summary

- Content files audited: **27** (`22` chapter/research fragments and `5`
  appendix entries, counting the empty Byzantine file).
- Live manuscript content: **all 27 audited sources**. The main include graph
  now exposes 22 chapters and research notes in four main parts, followed by
  five appendices. Chapter-local notices identify developed work, intuitions,
  open problems, incomplete fragments, and placeholders.
- Inclusion records preservation and editorial visibility only. Scientific
  maturity, citation status, security claims, and executable evidence remain
  exactly as bounded in the other columns and their slice verification records.
- Historical note: Phase 0 found only Trust Establishment in the live
  manuscript, and Tic-Tac-Toe was promoted in a later bounded slice. The
  complete-draft assembly supersedes that narrow include graph without
  rewriting those historical audit records.
- Executable companions: Poker remains the pre-existing centralized
  two-player animation. RPS has a participant-local educational C companion;
  Hash Functions has a narrow wrapper/demo; and Tic-Tac-Toe has three public
  computation paths, one disclosed-opening commitment wrapper, a symbolic
  Bind cost model, and deterministic tests. Actual build and test results
  belong to their slice verification records rather than this matrix.
