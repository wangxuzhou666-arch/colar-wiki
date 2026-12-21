---
title: ByteDance / TikTok internship
subtitle: AI Product Intern at TikTok (Summer 2026)
description: Colar Wang's internship as an AI Product Intern in TikTok's Platform Responsibility organization, working on the optimization and evaluation of large language models for minor safety, May to August 2026.
infobox:
  title: ByteDance / TikTok
  image: /bytedance-logo.png
  image_caption: ByteDance Ltd., parent company of TikTok
  rows:
    - label: Employer
      value: ByteDance Ltd. (TikTok)
    - label: Role
      value: AI Product Intern
    - label: Team
      value: Platform Responsibility, LLM Optimization and Evaluation
    - label: Focus area
      value: Minor safety; LLM evaluation
    - label: Location
      value: San Jose, California, U.S.
    - label: Dates
      value: May – August 2026
---

This article documents [[Colar Wang]]'s internship at **TikTok**, owned
by **ByteDance**, which ran from May to August 2026.

## Role

Wang joined TikTok as an **AI Product Intern** in the company's
**Platform Responsibility** organization, based in San Jose,
California. His work concerned the optimization and evaluation of the
large language models TikTok uses to detect content that puts minors
and teens at risk. The role sat between policy, model strategy and
evaluation: turning safety policy into prompts, retrieval and
evaluation sets, measuring whether the model met the bar, and
diagnosing where it did not. The underlying models were built by
separate algorithm teams.

## Work

### Recall and evaluation

Wang led prompt and retrieval-augmented generation (RAG) iterations
for detecting minor-safety violations in videos. Each iteration was
benchmarked offline against a set of confirmed violations and a larger
sample of ordinary videos, under a guardrail on how many videos the
system would intervene on, so that gains in recall could not be bought
by intervening more widely. The iterations raised offline recall
substantially while staying within that guardrail.

### Root-cause analysis of missed cases

The team had been treating missed violations as a single-metric
problem. Wang audited the misses stage by stage, across recognition,
retrieval and ranking, and found that a meaningful share were neither
model nor retrieval failures: the model had recognized the violation,
but a pairwise ranking step, which forced comparisons between videos,
pushed lower-risk videos above it and left it below the intervention
cutoff. He excluded systematic comparison errors from the final
attribution and shared the documented evidence with the algorithm and
policy teams, so that each fix went to the system that owned it.

### Evaluation data flywheel

With colleagues, Wang designed a data flywheel with two human review
gates. It expanded the team's shared evaluation set and clarified
gray-zone definitions in moderation policies applied across many
countries. Rounds ran twice a week; Wang owned the analysis of missed
cases and the first human review in every round.

### Prompt testing workflow

Wang built a reusable workflow, later shared across the team, that
compares prompt versions side by side against a control and records
the reason for each failure. It reads a video's audio, subtitles,
on-screen text and keyframes, and applies a two-stage filter and
format checks to reduce unstable runs and hallucinated outputs within
the evaluation itself. Prompt tests ran markedly faster than with the
tool previously in use.

## Context

TikTok's **Platform Responsibility** organization is responsible for
the policy, detection and intervention systems that apply to users
under the age of 18, among other areas. Work of this kind is less
about authoring models than about deciding whether a safety model is
performing adequately against the product's stated commitments, and
finding the failure modes an offline evaluation has missed.

## Background and relevance

Two earlier projects bear on this work. In [[KitchenSurvivor]], Wang
wrapped a generative recipe engine in a deterministic on-device check
layer, a small-scale version of the same problem of turning
probabilistic model output into something a user can rely on. At
[[China_Galaxy_Securities|China Galaxy Securities]], his comparison of
two execution algorithms showed an apparent cost advantage reversing
once order size, volatility and spread were controlled for, the same
habit of checking an attribution against confounders that shaped his
analysis of missed cases at TikTok.

## See also

- [[Colar Wang]]
- [[Tela]]
- [[KitchenSurvivor]]
- [[China Galaxy Securities]]
