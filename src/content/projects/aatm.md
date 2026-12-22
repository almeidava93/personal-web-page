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
order: 1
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
review, because the right code often depends on the context.

## What it does

- **Clinical information extraction** — finds conditions, drugs, devices, lab results,
  scores and dates in free-text notes.
- **Medical coding** — codes clinical expressions, in any language, to standard concepts
  such as those in SNOMED CT, LOINC and RxNorm.
- **Notes to OMOP CDM tables** — combines both, end to end, and writes
  [OMOP CDM](https://ohdsi.github.io/CommonDataModel/cdm55.html) tables ready to load
  and analyse.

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

## Key decisions

- **Evidence before fluency.** The model must point to the exact words in the note, so
  unsupported mentions are rejected instead of reaching the tables.
- **Codes are checked, not trusted.** Every concept is verified against the vocabulary
  as standard, valid and in the right domain.
- **Search as a tool.** Closest-match search fails on abbreviations and ambiguous names,
  so an agent can search, look up codes, follow the hierarchy and use the context.

## How it works

1. **Extract.** An LLM reads each note, guided by YAML files that describe what to look
   for. Hosted and local models are supported.
2. **Code.** Semantic search over about 2.5 million concept names and synonyms finds
   candidates. The closest match, an LLM, a decision model or an agent then selects one.
3. **Build tables.** Every row keeps the text span it came from, and whatever could not be
   filled is reported with a reason. Large runs can be resumed, split across machines and
   sent through cheaper batch APIs.

## Using it

```bash
pip install aatm

aatm omop run notes.parquet output/ \
  --definitions condition_occurrence --definitions drug_exposure \
  --model openai/gpt-5-mini --coder agent --cache
```

The OMOP vocabularies have their own licences and are downloaded separately. The
[setup guide](https://precisiondata.github.io/aatm/latest/getting-started/setup/) explains
how.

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
