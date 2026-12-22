---
title: "SciDoc"
summary: "An open-source desktop editor for scientific manuscripts, with citations, cross-references, AI suggestions you accept or reject, named versions, and Word, LaTeX and PDF export. Manuscripts stay on your computer."
startDate: 2026-12-08
status: "ongoing"
tags:
  - "Open source"
  - "Scientific writing"
  - "LLM agents"
  - "TypeScript"
  - "Electron"
featured: true
order: 3
links:
  - { label: "GitHub", url: "https://github.com/almeidava93/scidoc" }
  - { label: "Download", url: "https://github.com/almeidava93/scidoc/releases" }
  - { label: "User guide", url: "https://github.com/almeidava93/scidoc/blob/main/docs/user-guide.md" }
---

**SciDoc** is a desktop editor for scientific manuscripts. It runs on your computer,
needs no SciDoc account, and works offline except for reference lookups, AI providers
and first-time downloads.

## The problem

Writing a paper often means moving between a word processor, a reference manager, an AI
chat and a LaTeX template, then reformatting for each journal. SciDoc keeps that work in
one place, without sending the manuscript to a hosted editor.

## What it does

- **Writing** — numbered sections, equations, tables with merged cells, figures with
  captions, footnotes, comments, and cross-references that renumber as sections move.
- **References** — search PubMed, arXiv, bioRxiv and medRxiv, look up a DOI, or import
  BibTeX, RIS and other formats. Citations can switch among nine built-in styles or a
  custom CSL style.
- **AI chat** — connect Anthropic, OpenAI, Google Gemini, an OpenAI-compatible endpoint
  or a local Ollama model. The chat reads the manuscript and proposes changes as
  suggestions that you accept or ignore.
- **Spelling and grammar** — LanguageTool and Harper, both running locally.
- **Versions** — save named versions with Git and compare any two side by side, down to
  the word.
- **Export** — Word with live fields, a LaTeX ZIP, or PDF. Journal profiles hold a
  reference document, a LaTeX template and a citation style.

A portable `.scidoc` file holds the manuscript, figures, references and history together.

## Key decisions

- **Local first.** The app and its server run on the author's computer, and drafts are
  stored there.
- **The author stays in control.** The AI proposes changes as suggestions and never
  edits the manuscript silently.
- **Structure over formatting.** Numbering and cross-references come from the document's
  structure, so one manuscript can be exported to several journal formats.
- **Established tools underneath.** Git keeps the history, Pandoc and Tectonic produce the
  exports, and Yjs keeps two open windows in sync.

## Privacy

Manuscripts stay on your computer. Their text goes only to services you set up and use,
such as the AI provider you choose when you send a message. API keys are kept in the
operating system's credential store.

## Project

SciDoc is MIT-licensed and written mainly in TypeScript. It is currently in **beta** for
Windows and Linux, with no macOS download yet. The beta installers are unsigned, so work
on a copy of your manuscript and keep a separate backup. Downloads are on
[GitHub Releases](https://github.com/almeidava93/scidoc/releases), and problems can be
reported in the [issue tracker](https://github.com/almeidava93/scidoc/issues).
