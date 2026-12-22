---
title: Colar Wang
subtitle: Graduate student at the University of Pennsylvania; co-founder of Tela
description: Biographical article on Colar Wang, graduate student in Systems Engineering at the University of Pennsylvania, co-founder of Tela, an enterprise AI workspace for apparel manufacturers, and AI Product Intern at TikTok in summer 2026.
infobox:
  title: Colar Wang
  image: /portrait.jpg
  image_caption: Wang in the Swiss Alps, 2025
  rows:
    - label: Nationality
      value: Chinese
    - label: Education
      html: '<a href="/wiki/University_of_Nottingham/">University of Nottingham</a> (BSc, 2025)<br/><a href="/wiki/University_of_Pennsylvania/">University of Pennsylvania</a> (MSE, expected 2027)'
    - label: Occupation
      value: |
        Graduate student
        Startup co-founder
    - label: Current role
      html: '<a href="/wiki/Tela/">Tela</a> <i>(Co-founder; product and engineering lead)</i>'
    - label: Previously
      html: '<a href="/wiki/ByteDance_TikTok_internship/">TikTok</a> <i>(AI Product Intern, 2026)</i><br/><a href="/wiki/KitchenSurvivor/">KitchenSurvivor</a> <i>(Founder, 2025–2026)</i>'
---

**Colar Wang** is a graduate student and startup co-founder based in
the United States. He is enrolled in the Master of Science in Systems
Engineering program at the [[University of Pennsylvania]], and is a
co-founder of [[Tela]], an enterprise AI workspace for apparel
manufacturers that is in pilot at a clothing manufacturer of more than
5,000 employees. In the summer of 2026 he was an AI Product Intern at
[[ByteDance_TikTok_internship|TikTok]], working on the evaluation of
large language models used for minor safety.

Earlier, Wang built and launched the iOS cooking app
[[KitchenSurvivor]] and the agent-configuration advisory tool
[[AgentConfig]]. Before his graduate studies he completed a Bachelor
of Science in Financial Mathematics at the [[University of Nottingham]]
and held three internships in Chinese institutional finance, at
[[China_International_Capital_Corporation|CICC]],
[[CITIC_Futures|CITIC Futures]] and
[[China_Galaxy_Securities|China Galaxy Securities]].

## Education

Wang completed his secondary education in Shanghai before moving to the
United Kingdom for his undergraduate studies. He received a Bachelor of
Science with Honours in Financial Mathematics from the
[[University of Nottingham]] in June 2025, with an International
Orientation Scholarship awarded to approximately the top five percent
of international applicants.

In September 2025 he enrolled in the Master of Science in Systems
Engineering program at the [[University of Pennsylvania]]'s School of
Engineering and Applied Science. His coursework includes applied
machine learning, deep generative models, data analysis for marketing
decisions and engineering entrepreneurship. He is expected to graduate
in May 2027.

## Career

> *For standalone articles, see [[Tela]],
> [[ByteDance_TikTok_internship|TikTok internship]] and
> [[KitchenSurvivor]].*

### Tela (2026–present)

In July 2026 Wang co-founded [[Tela]] (Chinese: 织锦), an enterprise
AI workspace for apparel manufacturers, where he leads product and
engineering. The platform is in pilot at a clothing manufacturer of
more than 5,000 employees that supplies UNIQLO and ZARA. Its agents
look up fabrics, styles, customers and orders, edit working files and
translate documents, citing the source behind each answer; a customer
model built from public data and the manufacturer's order history
feeds the season planning reports its sales team uses in client
proposals. Architecture, evaluation figures and deployment details are
documented in the [[Tela|main article]].

### TikTok (2026)

From May to August 2026 Wang was an
[[ByteDance_TikTok_internship|AI Product Intern]] in TikTok's Platform
Responsibility organization in San Jose, California, working on the
optimization and evaluation of the large language models TikTok uses
to protect minors. His work covered prompt and retrieval iterations
benchmarked against confirmed violations, a stage-by-stage analysis of
missed cases across recognition, retrieval and ranking, an evaluation
data flywheel with human review gates, and a reusable workflow for
side-by-side prompt testing.

### KitchenSurvivor (2025–2026)

From November 2025 to August 2026 Wang built and ran
[[KitchenSurvivor]] (Chinese: 云端小灶), an iOS cooking app for
international students that he designed, engineered and launched on
his own in four weeks. The app combines GPS grocery discovery,
receipt-scan fridge inventory, personalised recipes and a community
feed of meal posts, and reached 2,540 downloads with more than 100
daily active users. It remains available on the App Store.

### China Galaxy Securities (2024)

In the summer of 2024 Wang was a Quantitative Research Intern at
[[China_Galaxy_Securities|China Galaxy Securities]] in Shanghai. His
principal project compared the trading cost of two execution
algorithms across about 40,000 orders. An apparent 0.38 percent cost
advantage for one algorithm reversed once order size, volatility and
spread were controlled for, with the other algorithm costing about
0.84 percent less of trade value. After correcting a cost metric that
had let partially filled orders look cheaper, he estimated potential
savings of about CNY 5.5 billion from rerouting orders to the cheaper
algorithm.

### Earlier financial roles (2023–2024)

Before his quantitative research work, Wang held two internships in
Chinese institutional finance: an Investment Bank Intern position at
[[China_International_Capital_Corporation|CICC]] in Shanghai (summer
2023), where he conducted semiconductor-market analysis and supported
IPO prospectus preparation; and a Futures Department Intern position
at [[CITIC_Futures|CITIC Futures]] (winter 2023–2024), where he wrote
an equity research report on the Chinese chip designer Hygon, built
around a three-stage discounted cash flow valuation.

## Academic projects

### Text-guided image editing with Stable Diffusion (2026)

For his final project in a graduate course on deep generative models
at the [[University of Pennsylvania]], completed in December 2026, Wang
studied how to edit a photograph from a text instruction without
disturbing the parts of the image the instruction does not mention. He
rebuilt DDIM inversion, Prompt-to-Prompt and Direct Inversion on
Stable Diffusion and compared them with paired bootstrap tests. On the
86 of 325 test images that contain a background, the final method cut
unwanted background change by 61 percent, lowering LPIPS from 0.201 to
0.078 and raising SSIM from 0.734 to 0.838. An ablation showed the
trade-off behind that choice: switching off self-attention injection
let 11 of 20 object removals succeed, against none before, but raised
background LPIPS from 0.085 to 0.201.

### Campus-Scale Img2GPS Localization (2025)

In a coursework project at the [[University of Pennsylvania]] between
October and December 2025, Wang led a small team building a
high-precision image-to-GPS geolocation system for campus-scale
navigation. The project reported a 29.7 percent reduction in
localization error and accelerated model convergence by a factor of
2.5, in part through a stage-wise adaptation strategy that reduced
model parameter count by approximately 96 percent for deployment in
resource-constrained environments. The full project report is
available as a [PDF](/papers/img2gps-localization.pdf).

### AI-Driven Crypto Portfolio Optimizer (2024–2025)

In his final-year project at the [[University of Nottingham]] between
October 2024 and March 2025, Wang led a small team building a
deep-learning portfolio-allocation system covering 17 distinct
crypto-assets. The system synthesized deep-learning return forecasts
with volatility signals to drive automated rebalancing, and reported a
roughly 90 percent reduction in forecasting error and a simulated
Sharpe ratio of 1.3 under backtest. The full project report is
available as a [PDF](/papers/crypto-portfolio-optimizer.pdf).

## Open-source contributions

In November 2026 Wang contributed fixes to two open-source agent
projects. A fix merged into the
[OpenHands agent SDK](https://github.com/OpenHands/software-agent-sdk/pull/6451),
the toolkit behind the OpenHands coding-agent platform, keeps the
leading indentation and final newline of multiline file edits made by
models without native function calling, with regression tests. A
second fix, opened against the coding-agent reinforcement-learning
pipeline in [THUDM slime](https://github.com/THUDM/slime/pull/2521),
stops a patch fallback from reverting hunks that had already been
applied, a bug that gave correct fixes zero reward.

## See also

- [[Tela]]
- [[ByteDance_TikTok_internship|ByteDance / TikTok internship]]
- [[KitchenSurvivor]]
- [[AgentConfig]]
- [[University_of_Pennsylvania|University of Pennsylvania]]
- [[University_of_Nottingham|University of Nottingham]]
- [[China_Galaxy_Securities|China Galaxy Securities]]
- [[CITIC_Futures|CITIC Futures]]
- [[China_International_Capital_Corporation|China International Capital Corporation]]

## External links

- **[Colarpedia — this site](https://colar.workplay.pro/wiki/Colar_Wang/)** — the canonical, continuously-maintained version of this article
- [Tela — website](https://tela.workplay.pro/)
- [GitHub — wangxuzhou666-arch](https://github.com/wangxuzhou666-arch) — source code and project repositories
- [GitHub — colar-wiki source](https://github.com/wangxuzhou666-arch/colar-wiki) — the repository that renders this wiki
- [LinkedIn](https://www.linkedin.com/in/xuzhou-wang/)
- [KitchenSurvivor on the App Store](https://apps.apple.com/app/id6757759255)
- [AgentConfig — live application](https://agentconfig-theta.vercel.app/)
