# Whole-Book Editorial Review

The editorial pass and final verification are complete as of 2026-12-08.

## Objective and scope

On 2026-12-08 the author approved integrating *The Missing Myth* and asked
for an in-place review of the book before returning to the ideas in depth.
Review every live chapter and appendix in the short book and research
companion. Preserve each entry's central idea, the author's voice, and the
difference between sketch, argument, and executable evidence. Clarify prose
and modestly develop the questions the notes already raise. Keep unresolved
wording or claims visible when a correction would require author judgment.

Place *The Missing Myth* in shared front matter, after the contents and before
numbered chapters. Both editions can present it as an opening now, while the
author's choice between prologue and first chapter remains open. Chapter
numbers, appendix letters, and links between PDFs continue to correspond.

The author's clarification for *Adversarial Aftermath* is to keep harmony
alive after victory. The warning about an unchangeable system is closer to
*Addressing Goodhart's Law*. Preserve the distinction and the unresolved
questions within those chapters.

## Baseline and review

- Initial worktree at `c8d89fb` had only the previously prepared, untracked
  *Missing Myth* note. Tracked whitespace check passed. Read the charter,
  edition map, manuscript status and assembly plans, build conventions,
  and manuscript files. Compare corresponding archived backups in each
  review group.
- Reused the documented `adversarial-cooperation-dev` container after
  confirming the image, user, mounts, port, and runtime settings. The
  `doc/tools/book.sh -pdf short_book` and `-pdf research_companion` targets
  compiled from a `git archive` of `c8d89fb`, extracted in container scratch.
  The baseline had 31 short-book pages and 112 companion pages.
- Review groups cover foundations (1--5), games and hash functions (6--8,
  appendix A), private joint action and the remaining appendices (9--14,
  B--E), and institutions and repair (15--22). Check each short reading
  against the companion, and check executable statements against the C
  companion and recorded evidence.

## Editorial decisions

| Entries reviewed in both editions | What the pass clarified |
| --- | --- |
| Introduction, Defining Victory, Primitives, Trust Establishment, Byzantine Agreement | Cooperation under distrust, victory that permits further cooperation, a short route from needed properties to existing chapters, assurances limited by setup, and the distinction among agreement, validity, and termination. Byzantine Agreement remains a research outline. |
| Rock-Paper-Scissors, Tic-Tac-Toe, Poker, Hash Functions | Conditional completion, a single hidden policy for the non-loss and commitment claims, the original private-win and informed-betting questions, and precise byte-domain and ideal collision mathematics. The current games and hash examples retain their respective implementation boundaries. |
| Telling an Adversary It Is Wrong, Stag Hunt, Obstacle Avoidance, Multi-Party Optimization, Law, Meta-Mathematics | The warning may depend on the adversary's private input. The other notes distinguish growth and harm, timing and geometry, objectives and output leakage, rulemaking and adjudication, and a private policy from the incomplete axiomatic analogy. |
| Conflict Arbitrage, Aggregation Disadvantage, Momentum-Zero Trap, Friendly Fire, Fighting Dissipates Strength, The Helmsman's Game, Goodhart's Law, Adversarial Aftermath | Incentives to prolong a conflict, custody under cooperation, barriers to first entry, challenge and repair, the costs of revealing capacity, consent to changing course, revisable measures, and harmony after victory. The original ethical and poetic passages remain part of the argument. |
| Non-Repudiation, Cryptographic Forgiveness, ISO/IEC Standards, AST and HLS | What a disputed signature evidences, which copies depend on a destroyed key, catalogue leads pending clause-level review, and what behavior a translation should preserve. |

Record the Rock-Paper-Scissors correction in `AC-RPS-02` and `AS-RPS-09`.
Eventual delivery before timeout alone is insufficient for honest completion.
Each peer must receive the two messages once, with the commitment arriving
before its reveal, before the local timeout. The state machine and the
existing premature-reveal and duplicate-message tests support this condition.
The hash expectation is exact for pairs of outputs on distinct inputs in the
ideal model. It supplies no new resistance claim about the implementation.

The shared opening carries the approved text and its citation to the
*Library*. The alternate ending and perfect protocol are imagined. Guarantees
of real protocols depend on their models. The seagull notes remain a standalone
source. Questions for the author include the Stag Hunt labels, the obstacle
coordinate, the Gödel wording, the Chinese title of the Helmsman's Game, the
winners' instrument of defeat, and the eventual placement of *The Missing Myth*.

## Verification

- A source check compared the 54 chapter and appendix sources against
  `c8d89fb`. Titles, labels, order, and 27 short-to-companion targets matched.
  Both entry points included the shared opening after their contents.
- Intermediate renders exposed an isolated closing paragraph in the short
  opening and a page containing only a running head between the companion's
  opening and Part I. The short-book front matter now fits the approved
  opening on one page. The companion's tighter reader guide permits the
  transition from the opening to Part I without a blank leaf.
- The final in-container command was
  `AC_RUN_ID=book-curation-reviewed-20261208 bash .local/container/tasks.sh verify`.
  Both PDF builds, all 72 native test groups, all 72 groups under AddressSanitizer
  and UndefinedBehaviorSanitizer, site and demo-contract checks, and native and
  WebAssembly parity passed. The output bundle is
  `.local/evidence/book-curation-reviewed-20261208/`. The container was returned
  to its original stopped state.
- Poppler and pypdf confirmed a 32-page short book and a 112-page companion.
  The opening appears in both tables of contents. All 27 links in the short
  edition point to the matching named destinations in the companion. Renders
  of the complete books were checked in page grids, with the opening and
  reader guide checked at reading size. The final main-matter rasters matched
  the previous visual pass, and 77 LaTeX and bibliography file hashes matched
  the final build inputs. The two preexisting minor overfull-box warnings in
  the companion persisted. The final passes had no unresolved references.

## Work report and next author review

- Read the two complete LaTeX include graphs, all 54 chapter and appendix
  sources, ten corresponding archived `.bak` files, the standalone notes,
  the charter, edition and assembly plans, bibliography and research registers,
  and the relevant C and test sources for the worked examples. Checked cited
  primary text for the opening, Byzantine Agreement, and Goodhart's Law and
  official catalogue metadata for the ISO/IEC entries.
- Changed both manuscript entries and reader guides, all 54 matched chapter
  sources, the shared opening source and its notes, the edition and chapter
  maps, and the two Rock-Paper-Scissors ledger entries. Git whitespace checks
  passed. The review added no new protocol, implementation, or novelty claim.
- Existing evidence for the games covers the documented code paths under
  their stated assumptions. Private policy proofs, private dealing and winner
  verification, and institutional guarantees remain open. The next authorial
  pass can open with the new myth and decide its final placement once the
  shape of the foundations is settled.
