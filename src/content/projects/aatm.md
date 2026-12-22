---
title: "AATM — Any-to-Any Terminology Mapping"
summary: "An open-source Python library that turns clinical text into coded, standard data. It extracts clinical information with LLMs, codes it with the OMOP standard vocabularies, and writes OMOP CDM tables traceable to the source text."
startDate: 2025-08-20
status: "ongoing"
tags:
  - "Open source"
  - "Healthcare interoperability"
  - "Medical coding"
  - "Information extraction"
  - "Terminology mapping"
  - "OMOP"
  - "LLM agents"
  - "Python"
featured: true
links:
  - { label: "Documentation", url: "https://precisiondata.github.io/aatm/" }
  - { label: "GitHub", url: "https://github.com/precisiondata/aatm" }
  - { label: "PyPI", url: "https://pypi.org/project/aatm/" }
---

I am the creator and maintainer of **AATM (Any-to-Any Terminology Mapping)**, an
open-source project developed with the support of **Precision Data**.

## The problem

Most clinical detail is written as free text, and local codes differ between hospitals.
Turning either into data that can be shared and analysed usually means slow, manual
review: reading the text, searching a vocabulary of millions of names, and choosing a
code whose meaning depends on the context.

## What it does

AATM began as a framework for mapping expressions to standard medical terminologies. It
now covers the whole path from clinical text to coded, standard data:

- **Clinical information extraction** — finds conditions, drugs, devices, lab results,
  scores and dates in free-text notes, along with their details.
- **Medical coding** — codes clinical expressions, in any language, to standard concepts
  such as those in SNOMED CT, LOINC and RxNorm.
- **Notes to OMOP CDM tables** — combines both, end to end, and writes
  [OMOP CDM](https://ohdsi.github.io/CommonDataModel/cdm55.html) tables ready to load
  and analyse.

Coding builds on the [OMOP vocabularies](https://athena.ohdsi.org/search-terms/start), a
large, community-driven effort that connects health terminologies worldwide through
**standard concepts**. Once an expression is linked to a standard concept, it is also
linked to the other terminologies connected to that concept.

## How it works

### Extraction

An LLM reads each note guided by **entity definitions**: YAML files that describe what to
look for. A mention is kept only if its exact text is found in the note. AATM includes
eight predefined definitions, accepts custom ones, and works with hosted or local models.

### Coding

- **Translation** *(optional)* — translates the source expression before searching.
- **Retrieval** — finds candidates by semantic search over about 2.5 million concept
  names and synonyms.
- **Selection** — picks the concept using the closest match, an LLM, a decision model,
  or an **agent** that searches the vocabularies with tools and reads the note's context.

### OMOP tables

The pipeline fills `condition_occurrence`, `drug_exposure`, `device_exposure`,
`measurement` and `observation`. Every row keeps the text span it came from, and whatever
could not be filled is reported with a reason. For large datasets, runs can be resumed,
split across machines, and sent through providers' cheaper batch APIs, with a dry run to
estimate cost and time first.

## Key decisions

- **Evidence before fluency.** The model must point to the exact words in the note, so
  unsupported mentions are rejected instead of reaching the tables.
- **Codes are checked, not trusted.** Every concept is verified against the vocabulary
  as standard, valid and in the right domain.
- **Search as a tool.** Closest-match search fails on abbreviations and ambiguous names,
  so an agent can search, look up codes, follow the hierarchy and use the context.

## Results

- **Lab tests to LOINC:** on 30 lab results, the agent coded **29 correctly**, compared
  with 14 for an LLM choosing among 30 candidates and 1 for the closest match
  ([benchmark](https://github.com/precisiondata/aatm/tree/main/benchmarks/concept_search)).
- **Context matters:** across 57 lab test cases, accuracy was **95.9%** with the full
  context and 62.6% with the test name alone.
- **Whole notes to ICD-10-CM:** in a separate
  [study on ACI-BENCH](https://github.com/almeidava93/aatm-coding-benchmark), the tuned
  agent reached a micro-F1 of 69.1 on 120 test notes and the tuned model alone 72.5, a
  difference that was not statistically significant. The agent produced fewer invalid
  codes (1.4 against 5.8 per run over 207 notes) but cost about 11 times as much. Prompt
  tuning mattered more than the choice of pipeline.

## Using it

AATM is a Python package with a command-line interface:

```bash
pip install aatm
```

The OMOP vocabularies have their own licences, so they are requested separately from
[Athena](https://athena.ohdsi.org/vocabulary/list). `aatm init` then builds the local
vocabulary database and search index:

```bash
aatm init --vocab-zip "https://athena.ohdsi.org/api/v1/vocabularies/zip/<bundle-id>"
```

From there, one command goes from notes to OMOP tables:

```bash
aatm omop run notes.parquet output/ \
  --definitions condition_occurrence --definitions drug_exposure \
  --model openai/gpt-5-mini --coder agent --cache
```

Terms can also be coded on their own, here from an OMOP-style `SOURCE_TO_CONCEPT_MAP` CSV:

```bash
aatm map \
  --input-file source_to_concept_map.csv \
  --output-dir output \
  --selector-id gpt-5-mini
```

The same features are available from Python, and coding is also available through a REST
API (`aatm serve`).

## In development

These features are on the main branch and not yet in the PyPI release (0.4.0):

- **ICD-10-CM and other source vocabularies**, for coding directly to classifications
  used in billing.
- **PostgreSQL with pgvector** as a search backend, with setup guided by `aatm init`.
- **Vocabulary views**: restricted copies of the vocabularies, to evaluate or train a
  coding system without showing it the answers.
- **Linked rows for nested findings**, such as a cancer's laterality linked to its
  diagnosis.
- **Task instructions and tool limits** for the coding agent.

## Project

AATM is MIT-licensed and supports Python 3.11–3.13. The full documentation is at
[precisiondata.github.io/aatm](https://precisiondata.github.io/aatm/), and contributions are
welcome through the [GitHub repository](https://github.com/precisiondata/aatm).
