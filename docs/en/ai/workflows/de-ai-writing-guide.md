---
image: /images/skills/de-ai-writing.jpg
title: "How to Remove AI Tone from Writing with SKILL.md (2026)"
titleTemplate: false
description: "Stop generic AI prose without losing facts. A 3-pass style-profile workflow for Claude Code and Codex using the free De-AI Writing SKILL.md."
keywords: "remove AI tone from writing, de-AI writing skill, SKILL.md writing style, humanize AI text without hallucination, Claude Code writing workflow"
date: 2026-12-06
category: AI
tags: [AI, Writing, Skills, SKILL.md, Claude Code]
draft: false
faq:
  - q: Why do generic "sound more human" prompts fail to remove AI tone?
    a: Generic prompts lack your personal writing fingerprint, so the model swaps one set of clichés for another, flattens hedging words, or invents rhetorical anecdotes that distort your original facts.
  - q: How does a style profile prevent hallucinations during editing?
    a: The De-AI Writing workflow enforces an information-conservation rule—no new names, numbers, dates, quotes, or causal claims may be added, and no qualifiers like "likely" or "reportedly" may be deleted—while prioritizing your measured style profile over generic cleanup lists.
  - q: How many sample articles do I need to build a reliable writing style profile?
    a: At least two to three finished pieces you wrote yourself. The workflow runs three separate passes—holistic read, quantitative sentence/paragraph sampling, and four-dimension rule extraction with corpus evidence.
---

# How to Remove AI Tone from Writing with SKILL.md (2026)

<div class="meta-line">2026.12.06 · AI · About 7 min</div>

<div class="article-cover">

![De-AI Writing Workflow with SKILL.md](/images/skills/de-ai-writing.jpg)

</div>

**TL;DR:** Asking an LLM to *"rewrite this to sound more human"* usually trades formal AI clichés (*"delve"*, *"in today's rapidly evolving landscape"*) for fake-casual filler—and quietly alters your facts. A reliable de-AI workflow separates **extracting your real writing fingerprint** from **minimal, fact-preserving cleanup**, packaged as a reusable [`SKILL.md`](/en/skills/de-ai-writing) for Claude Code, Codex, and other agents.

## Why "humanize this text" prompts backfire

When you paste a draft into a chat window and ask a model to strip the machine tone without constraints, three things go wrong:

1. **Voice drift:** Without reference samples of *your* prose, the model converges on an average blog voice that sounds nothing like you.
2. **Fact mutation:** Aggressive rewriting drops qualifiers (*"likely"*, *"in synthetic benchmarks"*), turns correlations into claims, or invents transitions you never endorsed.
3. **Rule amnesia:** Even when you give great editing rules in one chat, the next session forgets them unless they live in a versioned `SKILL.md` file.

## The three core rules of a fact-safe De-AI workflow

Our free [De-AI Writing Skill](/en/skills/de-ai-writing) enforces three hard invariants on every run:

1. **Always read the latest profile:** Never rely on memory—re-read the current `SKILL.md` and the author's style profile file before touching a draft.
2. **Author profile beats generic cleanup lists:** If a generic anti-AI rule flags a phrase you genuinely use in your own writing (such as a recurring rhetorical pivot or signature punctuation habit), your style profile wins.
3. **Minimal edits + information conservation:** Never introduce new names, numbers, dates, quotes, or causes. Never delete conclusions, caveats, or uncertainty markers. Never reshuffle the document structure unless explicitly asked.

## Step 1: Build your writing style profile in 3 separate passes

Feed the agent 2–3 articles you actually wrote and require **three distinct passes** (never merged into one prompt):

- **Pass 1 — Holistic read:** Read every piece end to end without taking notes to absorb pacing, stance, and voice.
- **Pass 2 — Quantitative sampling:** Measure concrete stylistic metrics across 3–5 paragraphs per article:
  - Average sentence and clause length (mean, median, P90)
  - Paragraph length distribution (single-sentence paragraphs vs 1–3 sentences vs 4+ sentences)
  - Ratio of first-person (*I / we*) to second-person (*you*) address
  - Punctuation frequency (em-dashes, colons, parentheticals)
- **Pass 3 — Four-dimension rule extraction:** Extract explicit rules across **Sentences**, **Word Choice**, **Transitions**, and **Stance** (how you earn trust—admitting limits, citing primary sources, stating who a recommendation is *not* for). Every rule must cite at least two real quotes from your corpus and specify its boundary.

## Step 2: Run minimal cleanup on a finished draft

Once your style profile is saved, editing a new draft becomes surgical:

- Remove inflated filler openings (*"In an era where..."*, *"It is worth noting that..."*) and replace them with direct first-sentence conclusions.
- Break uniform three-clause AI rhythms (*"not only X, but also Y, ultimately Z"*) to match your measured sentence-length distribution.
- Preserve every number, source link, caveat, and heading unchanged.
- Diff the output against the original draft so you can audit every single wording change in seconds.

## Step 3: Install the free De-AI Writing Skill

You can copy the full prompt or download the complete ZIP package (including the quantitative `style_stats.py` helper and reference rules) free from our Skills Store:

- **[De-AI Writing Skill (Copy or Download ZIP)](/en/skills/de-ai-writing)**
- **[Claude Skills Installation Guide: How to Install SKILL.md](/en/ai/workflows/agent-skills-installation-guide)**
- **[Content Repurposing Skill: Adapt One Source Across Platforms](/en/skills/content-repurpose)**
- **[Verification Before Completion Skill](/en/skills/verification-before-completion)**
