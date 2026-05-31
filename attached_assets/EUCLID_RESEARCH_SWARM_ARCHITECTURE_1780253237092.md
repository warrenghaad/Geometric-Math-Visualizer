# EUCLID Research Swarm Architecture

**Version:** 1.0 — April 17, 2026  
**Status:** Specification (not yet built)  
**Author:** Sami Majeed (architecture), structured by Claude  
**Origin:** The existing research plugin was using internal framework vocabulary ("GEA," "MAGIC") as search keywords — terms no museum database or academic search engine recognizes. This specification solves the vocabulary translation problem at its root.

---

## PART 1: IMMEDIATE BUILD — Coherence Audit System

### 1.1 The Problem

EUCLID's theoretical framework has evolved significantly beyond the existing lesson materials. Content written under earlier framework versions may no longer cohere with current requirements. A systematic pass is needed to:

- Identify where existing lessons diverge from current framework definitions
- Generate actionable task specifications for missing or misaligned content
- Produce search-ready vocabulary for image sourcing (not framework-internal jargon)

### 1.2 Architecture: Blackboard Pattern

Three agents share a single vector store in SurrealDB. No complex orchestration — the blackboard IS the coordination mechanism. Each agent reads from and writes to the shared store asynchronously.

```
┌─────────────────────────────────────────────┐
│           SurrealDB BLACKBOARD              │
│  (document + graph + vector in one store)   │
│                                             │
│  ┌───────────┐ ┌──────────┐ ┌───────────┐  │
│  │ Lesson    │ │ Mismatch │ │ Task      │  │
│  │ Content   │ │ Reports  │ │ Specs +   │  │
│  │ (vectorized)│ │          │ │ Keywords  │  │
│  └───────────┘ └──────────┘ └───────────┘  │
└──────┬──────────────┬──────────────┬────────┘
       │              │              │
   ┌───▼───┐    ┌─────▼────┐   ┌────▼─────┐
   │COHERE │    │  WRITE   │   │  SOURCE  │
   │ Agent │    │  Agent   │   │  Agent   │
   └───────┘    └──────────┘   └──────────┘
```

### 1.3 Agent Specifications

**COHERENCE AGENT (Audit)**

- Reads: Existing lesson content (vectorized in blackboard), current framework requirements (15-section architecture, MAGIC variable definitions, GECD operations, DII cascade)
- Compares: Each lesson section against its canonical definition and current theoretical requirements
- Writes to blackboard: Mismatch reports — structured findings identifying divergences, gaps, and stale content
- Does NOT fix anything. Identifies only.
- Example output: "Week II B5 (STEM History) references astronomical observation as primary evidence for crescent geometry. Current framework requires intrinsic geometric properties, not observational astronomy. Mismatch: evidence type."

**WRITING AGENT (Task Specification)**

- Reads: Mismatch reports from blackboard
- Translates: Each mismatch into an actionable task specification with real-world search vocabulary
- Key function: Because it is a writing agent, it knows what words are in play. It converts framework-internal terms into civilization-specific, search-engine-friendly vocabulary.
- Writes to blackboard: Task specs with embedded keywords — what needs to be found, what words to use, what type of content is needed
- Example output: "TASK: Source images of crescent-shaped architectural elements in Ur III period temple construction. SEARCH TERMS: 'crescent arch Ur III temple', 'lunate doorway Mesopotamia third dynasty', 'moon-shaped architectural element Sumerian'. NOT: 'Sin crescent GEA' (internal vocabulary, will not return results)."

**IMAGE SOURCING AGENT (Search Execution)**

- Reads: Task specs with embedded keywords from blackboard
- Executes: Searches against museum APIs (Met, British Museum, Louvre, Wikimedia), academic image databases, and AI generation platforms as appropriate
- Contains (for now): A lightweight vocabulary translation function — the precursor to the full Prep & Translation Agent in the complete swarm. Handles any last-mile term conversion needed.
- Writes to blackboard: Search results, candidate images, provenance data, accession numbers
- Status tags per asset: MISSING → SEARCHING → CANDIDATES_READY → QC_IN_PROGRESS → COMPLETE

### 1.4 What This System Does NOT Do

- It does not discover unknown civilizations or fields (that's Magellan — see Addendum)
- It does not perform multi-pass iterative deepening (that's the Post-Pass Analyzer — see Addendum)
- It does not make stop/go decisions (that's the human-in-the-loop — Sami reviews mismatch reports before writing agent proceeds)
- It does not generate final lesson content (that's Engine 3, the Builder)

### 1.5 Vocabulary Translation — The Core Innovation

The lightweight translation function inside the Image Sourcing Agent implements this logic:

**Input (framework-internal):** Section ID + MAGIC variable + GECD node reference  
**Output (search-ready):** Civilization-specific terms, period names, material types, museum classification vocabulary

Translation sources:
- Domain-specific thesauri (e.g., Getty Art & Architecture Thesaurus for art/archaeology terms)
- Museum API field documentation (each museum uses slightly different classification vocabulary)
- Period/dynasty naming conventions per civilization
- Scholarly terminology from canonical reference works

This function is the seed of the full Prep & Translation Agent. When the complete swarm is built, it gets extracted into a standalone shared service.

### 1.6 SurrealDB as Blackboard

SurrealDB's native capabilities make it the ideal blackboard:

- **Document storage:** Lesson content, mismatch reports, task specs stored as structured records
- **Vector search:** Lesson content vectorized for semantic comparison against framework requirements (HNSW indexing)
- **Graph relationships:** Mismatch reports linked to specific sections, MAGIC variables, and GECD nodes via native graph edges
- **Full-text search:** Keyword matching for cross-reference against existing corpus

Single query can combine all four — no ETL overhead between separate systems.

### 1.7 Human-in-the-Loop Gates

Two checkpoints where Sami reviews before the system proceeds:

**Gate 1:** After Coherence Agent writes mismatch reports → Sami reviews, confirms which mismatches warrant action, deprioritizes or dismisses false positives → Writing Agent proceeds only on confirmed mismatches.

**Gate 2:** After Image Sourcing Agent returns candidates → Sami reviews candidates for quality and relevance → Approved assets tagged COMPLETE, rejected assets re-enter the search cycle or are marked for AI generation.

---

## PART 2: ADDENDUM — Full Research Swarm Architecture (Future Build)

### 2.1 When This Is Needed

The full swarm is needed when EUCLID expands beyond Mesopotamia into civilizations where the framework vocabulary, scholarly conventions, artifact taxonomies, and research tools are unknown. The immediate build (Part 1) handles a known universe that has evolved. The full swarm handles entry into unknown universes.

### 2.2 Five-Agent Hierarchy

```
                 ┌─────────────────────┐
                 │  MAIN ORCHESTRATOR   │
                 │  (stop/go authority, │
                 │  human-in-the-loop)  │
                 └──┬──────┬───────┬───┘
                    │      │       │
        ┌───────────▼┐  ┌──▼────────────┐  ┌──▼─────────────────┐
        │  MAGELLAN   │  │  PRODUCTION   │  │  POST-PASS         │
        │  (Discovery)│  │  ORCHESTRATOR │  │  ANALYZER           │
        │             │  │  (RWI cycle)  │  │  (Evaluation)       │
        └──────┬──────┘  └──────┬────────┘  └──────┬──────────────┘
               │                │                   │
               │    ┌───────────▼───────────┐       │
               └───►│  PREP & TRANSLATION   │◄──────┘
                    │  AGENT                │
                    │  (shared service,     │
                    │   pass-agnostic)      │
                    └───────────────────────┘
```

### 2.3 Main Orchestrator

**Role:** The only agent with stop/go authority.

- Manages sequencing across sub-orchestrators
- Holds all human-in-the-loop checkpoints (semi-automated gates where Sami decides)
- Receives recommendations from all three sub-orchestrators
- Makes routing decisions: proceed, re-route, loop back, or stop
- Does NOT do any research, writing, or analysis itself

### 2.4 Agent Magellan (Sub-orchestrator 1: Unknown Universe Discovery)

**Role:** Makes the unknown known enough to operate on.

**Manages these specialist nodes:**
- **Domain Scout** — enters a new civilization's scholarly field; acquires taxonomy, vocabulary, named terms, canonical periods, key scholars, standard reference works
- **Constellation Generator** — takes 15-section architecture + MAIC variables + DII cascade + Day A/Day B research targets → outputs the full matrix of needs for the new civilization
- **Tool Nominator** — evaluates available research tools (museum APIs, academic databases, image sources, primary text archives) against the specific civilization; recommends which tools serve which purpose

**Calls:** Prep & Translation Agent for corpus cross-reference (checking discovered vocabulary against existing EUCLID materials)

**Outputs:** A populated universe definition + launch readiness recommendation to Main Orchestrator

**Day-specific research targets Magellan must populate:**

Day B targets — Discoveries, Innovations, and Inventions (the DII cascade is the organizational spine)

Day A targets — six research categories:
1. Material culture: ritual + material object
2. Visual rhetoric analysis
3. Mythology semiotics
4. Aesthetic geometry
5. Carriers
6. Element creation

### 2.5 Production Orchestrator (Sub-orchestrator 2: RWI Cycle)

**Role:** Executes the actual research → writing → image sourcing/production cycle. This is ONE integrated system — research needs writing to be readable, writing needs images because this is a visual curriculum.

**Manages these specialist nodes:**
- **Research Agents** (one per MAIC variable — four parallel tracks)
  - M-Research Agent: mathematical evidence for the geometric element
  - A-Research Agent: aesthetic evidence across carriers and contexts
  - I-Research Agent: ideological/institutional evidence for semiotic loading
  - C-Research Agent: power structure evidence for control and propagation
- **G-Lens Agent** — runs a geometry pass through each MAIC category's findings. Subject-agnostic. Asks four questions:
  - G inside M: "What spatial reasoning does this mathematical artifact require or reveal?"
  - G inside A: "What spatial organization makes this aesthetic object work as art?"
  - G inside I: "What geometric consistency allows this ideological meaning to travel across carriers?"
  - G inside C: "What geometric structure enables this exercise of power?"
  - And the reverse — M/A/I/C inside G (formalization, elaboration, semiotic loading, institutional control of geometric knowledge)
- **Writing Agents** — translate research into readable, vocabulary-aware content
- **Image Agents** — source and produce visual assets using search-ready vocabulary
- **Search Architect** — constructs optimized keyword matrices from all upstream outputs; populates the Master Search Formula Generator variables

**Calls:** Prep & Translation Agent for mid-production vocabulary cross-reference when a research agent encounters unfamiliar terms

### 2.6 Post-Pass Analyzer (Sub-orchestrator 3: Evaluation)

**Role:** The reflection loop. Examines what the production pass yielded and identifies what's missing.

**Manages these specialist nodes:**
- **Pattern Analyst** — aggregates results across MAIC categories; looks for emergent patterns before content enters Engine 3
- **Coverage Validator** — compares production output against the constellation of needs; identifies thin coverage by section, by MAGIC variable, and by GECD dimension
- **Loop Initiator** — generates targeted re-search requests; can route back to Production Orchestrator for another pass, or back to Magellan if the universe definition itself was incomplete

**Calls:** Prep & Translation Agent for gap analysis (comparing production results against universe definition and existing corpus)

**Outputs:** Gap report + re-launch recommendation to Main Orchestrator

### 2.7 Prep & Translation Agent (Shared Service)

**Role:** The extracted shared capability. Takes two bodies of material, cross-references them, outputs a translated mapping.

- **Pass-agnostic:** Does not know and does not care whether it's serving Magellan (pre-launch), Production (mid-cycle), or Post-Pass (evaluation). It receives inputs, translates, maps, returns results.
- **Stateless with respect to workflow phase**
- **Capabilities:** Corpus cross-reference, vocabulary mapping, gap identification, term translation between framework-internal and civilization-specific vocabularies

**Called by:** Magellan, Production Orchestrator, Post-Pass Analyzer — any sub-orchestrator that needs translation or cross-reference

### 2.8 Scaling Path from Immediate Build to Full Swarm

| Immediate Build Component | Evolves Into |
|--------------------------|--------------|
| Coherence Agent | Post-Pass Analyzer's Coverage Validator |
| Writing Agent | Production Orchestrator's Writing Agents |
| Image Sourcing Agent | Production Orchestrator's Image Agents |
| Lightweight translation function | Prep & Translation Agent (standalone shared service) |
| SurrealDB blackboard | Same blackboard, expanded schema |
| Human-in-the-loop gates | Main Orchestrator's checkpoint system |

Nothing built in Part 1 is throwaway. Every component is a starter version of a full swarm node.

---

## PART 3: DESIGN AS SUBJECT-AGNOSTIC RESEARCH CATEGORY

### 3.1 Guardrail

"Design" inside G refers to spatial reasoning and aesthetic composition as cognitive operations — subject-neutral. It does NOT refer to graphic design, industrial design, architectural design, or any domain-specific meaning unless those happen to be the subject under investigation. Every use of "Design" in the research system must be flagged for which meaning is operating:

- **G-internal:** subject-neutral cognitive operation (spatial reasoning, aesthetic composition)
- **Domain-specific:** a field's use of the word (e.g., "Mesopotamian temple design" = architectural domain)

This is a hard guardrail. The research system must tag every instance.

### 3.2 G's Dual Relationship with MAIC Variables

Geometry is either WITHIN a MAGIC variable (particularized inside it) or CONTAINS it (the variable's expression lives inside geometric structure). If neither is true for a given instance, MAGIC variables need recalibration.

**G within each variable (particularization):**
- G in M — the spatial structure of mathematical knowledge
- G in A — the compositional structure of aesthetic expression
- G in I — the spatial propagation of ideological symbols
- G in C — the spatial logic of power infrastructure

**Each variable within G (containment):**
- M in G — mathematics as formalization of geometric intuition
- A in G — aesthetics as cultural elaboration of geometric form
- I in G — ideology as semiotic loading of geometric elements
- C in G — power as institutional control over geometric knowledge and production

### 3.3 Research Organization Principle

Research is organized by MAGIC variables first, then sections second. Variables are the categories of evidence — what you get back from searching is organized under M, A, I, C individually, with G operating through each. Sections come after, as instantiation targets for evidence already categorized.

Organizing research by lesson section is circular — sections assume you already have the content that research is supposed to find. The correct flow: MAGIC variables define what counts as evidence → evidence populates sections.

This follows the logic of theory-driven coding (Saldaña, qualitative research methodology): the theoretical framework defines what counts as evidence, and evidence populates structural containers.

---

## PART 4: GECD OPERATIONS (Flagged for Formal Documentation)

Captured from this session — not yet integrated into a GECD definition document. Awaiting Sami's direction on placement.

**B5 (STEM History) GECD operations:**
- GECD.analyze — analytical reading of a GECD node
- GECD.read — interpretive reading of a GECD configuration
- GECD.nest — identification of GECD nodes nested within other nodes

B5 = the history of ingenuity through a single element. These operations describe what B5 does at the GECD level.

---

## PART 5: TWO-THESIS SEPARATION (Standing Architectural Principle)

Memorialized April 17, 2026.

**Claim A (Pedagogical):** Math and art are each pedagogically effective in explaining the other. The curriculum stands independently. Does not require GECD validation or R > .5.

**Claim B (Doctoral/GECD):** There is a measurable correlation between artistic and technological complexity within the same civilization, readable through GECD as a measurement instrument. Requires rigorous empirical validation.

**Separation rule:** The curriculum runs on Claim A. Research pursues Claim B. If Claim B fails empirically, the curriculum still works. The curriculum does not depend on proving GECD. This follows design-based research methodology (Barab & Squire; Collins et al.) — the intervention has its own justification independent of the theoretical conjecture being tested through it.

---

*End of specification. Source conversation: April 17, 2026 session on research swarm architecture.*
