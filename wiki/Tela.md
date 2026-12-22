---
title: Tela
subtitle: Enterprise AI workspace for apparel manufacturers (2026)
description: Tela (织锦) is an enterprise AI workspace for apparel manufacturers, co-founded by Colar Wang in July 2026 and in pilot at a clothing manufacturer of more than 5,000 employees that supplies UNIQLO and ZARA.
infobox:
  title: Tela
  image: /tela-logo.png
  image_caption: Tela logo
  rows:
    - label: Chinese name
      value: 织锦
    - label: Type
      value: Enterprise AI workspace for apparel manufacturing
    - label: Founded
      value: July 2026
    - label: Co-founder
      html: '<a href="/wiki/Colar_Wang/">Colar Wang</a> <i>(product and engineering lead)</i>'
    - label: Status
      value: In pilot
    - label: Pilot customer
      value: Clothing manufacturer with 5,000+ employees, supplying UNIQLO and ZARA
    - label: Website
      html: '<a href="https://tela.workplay.pro/">tela.workplay.pro</a>'
    - label: Stack
      value: Python (FastAPI), Next.js / React / TypeScript, SQLite, Model Context Protocol
---

**Tela** (Chinese: 织锦) is an enterprise AI workspace for apparel
manufacturers, co-founded by [[Colar Wang]] in July 2026. It is in
pilot at a clothing manufacturer of more than 5,000 employees that
supplies UNIQLO and ZARA, where its agents look up fabrics, styles,
customers and orders, edit working files and translate documents,
citing the source behind each answer. Wang leads product and
engineering.

## Background

A supplier's sales representatives work across five kinds of
information at once: fabric, style, customer, order and trend. In most
firms these live in separate spreadsheets, sample rooms and personal
memory, and no document records how they relate. A new representative
learns the relations by apprenticeship; when an experienced one
leaves, the relations leave too.

Tela's premise is that this knowledge should be modelled explicitly,
with the relations between fabric, style, customer, order and trend
written down rather than inferred, so that an agent working on top of
it answers from the company's own records and can be checked against
them.

## Product

### Workspace

Representatives ask questions in a chat workspace, and the agents
answer through the company's business tools rather than from the
model's own recall. Nearly 20,000 fabric and garment records are
reachable only through 25 role-filtered tools exposed over the Model
Context Protocol (MCP). Every figure in an answer is checked against
tool results before it is shown; compared with a bare agent using the
same tools, this raised the share of fully sourced answers from 65.0
to 86.2 percent. Customer data and order prices are masked through
tool-level permissions, and representatives' picks are saved back to
the workspace for later use.

### Customer model and season planning

Tela models each of the manufacturer's buyers from public data and the
manufacturer's orders for more than 300,000 garments. The model is
validated with 129 checks and served to agents over MCP. It feeds the
season planning reports that the manufacturer has adopted in its
proposals to clients; for a Japanese brand's fall and winter 2027
plan, the manufacturer estimated that more than 70 percent of the
fabric categories Tela recommended matched the brand's plan.

### Agent design

Tela separates deterministic workflows from an agent loop that runs
under turn and cost limits, and routes each request to one or the
other by intent. On 20 fabric-domain tasks built for the τ²-bench
benchmark, this design passed 55.0 percent of tasks, against 42.5
percent for a bare agent using the same model and tools. Separately,
the accuracy of intent routing rose from 93.5 to 98.3 percent.
Retrieval is hybrid, with embeddings cached in SQLite rather than in a
separate vector database.

### Evaluation

Changes to the underlying model are gated on regression runs over 19
golden sets totalling more than 700 cases. The gate blocked one
proposed model switch that would have cost about four times as much
while lowering accuracy from 86.3 to 82.3 percent. Eight language
models were benchmarked during model selection.

## Delivery and engineering

Tela is delivered the way enterprise systems of this kind usually are:
by sitting inside the customer's operation, observing how the work is
actually done, and building against that rather than against a written
specification. Reviews with the client were turned into product
requirement documents and a roadmap, and the pilot was rolled out to
the manufacturer's sales, warehouse and design teams.

Wang built the system end to end. The front end is written in Next.js,
React and TypeScript, with chat responses streamed over Server-Sent
Events; the back end is a FastAPI service with more than 200
endpoints. Releases pass through nearly 12,000 automated tests and
database migration checks, can be rolled back with a single command,
and are deployed on Alibaba Cloud.

## See also

- [[Colar_Wang|Colar Wang]]
- [[ByteDance_TikTok_internship|ByteDance / TikTok internship]]
- [[KitchenSurvivor]]
- [[AgentConfig]]
