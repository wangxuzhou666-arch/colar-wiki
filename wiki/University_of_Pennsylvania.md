---
title: University of Pennsylvania
subtitle: Graduate study of Colar Wang (2025–2027)
description: Colar Wang's graduate studies at the University of Pennsylvania School of Engineering and Applied Science.
infobox:
  title: University of Pennsylvania
  image: /upenn-shield.png
  image_caption: Coat of arms of the University of Pennsylvania
  rows:
    - label: Program
      value: Master of Science in Systems Engineering
    - label: School
      value: School of Engineering and Applied Science
    - label: Dates
      value: September 2025 – May 2027 (expected)
    - label: Location
      value: Philadelphia, Pennsylvania, U.S.
    - label: Focus
      value: |
        Applied machine learning,
        deep generative models,
        marketing analytics
---

This article documents [[Colar Wang]]'s graduate study at the
**University of Pennsylvania** (UPenn), which he entered in September 2025
as a candidate for the Master of Science in Systems Engineering.

## Program

The Master of Science in Systems Engineering is offered by UPenn's
Department of Electrical and Systems Engineering, within the School of
Engineering and Applied Science. The program sits at the intersection
of applied mathematics, machine learning, and systems modeling — a
combination Wang has described as *"engineering grammar for people who
build AI products."*

## Coursework

Wang's coursework, drawn from the systems-engineering, machine-learning
and business tracks, has included:

- **Applied Machine Learning**
- **Deep Generative Models**
- **Simulation Modeling and Analysis**
- **Learning in Robotics**
- **Data Analysis for Marketing Decisions**
- **Engineering Entrepreneurship**

## Project leadership

### Text-guided image editing with Stable Diffusion (2026)

For his final project in the deep generative models course, completed
in December 2026, Wang studied how to edit a photograph from a text
instruction without disturbing the parts of the image the instruction
does not mention. He rebuilt three editing methods on **Stable
Diffusion** (DDIM inversion, Prompt-to-Prompt and Direct Inversion)
and compared them with paired bootstrap tests. On the 86 of 325 test
images that contain a background, the final method cut unwanted
background change by **61 percent**, lowering LPIPS from 0.201 to
0.078 and raising SSIM from 0.734 to 0.838.

An ablation made the method's trade-off explicit. Switching off
self-attention injection let 11 of 20 object removals succeed, against
none with it on, but raised background LPIPS from 0.085 to 0.201. Wang
kept injection on, judging background preservation the more important
property for the editing tasks studied.

### Campus-Scale Img2GPS Localization (2025)

As Project Lead between October and December 2025, during his first
semester at UPenn, Wang directed the development of a **Campus-Scale
Img2GPS Localization** system — a high-precision image-to-GPS
geolocation model intended for campus-scale navigation. The project
reported a **29.7 percent reduction in localization error** relative
to its baseline, and achieved a **2.5-fold acceleration in model
convergence** through a rigorous trade-off analysis between
computational overhead and spatial accuracy.

A defining technical contribution was a **stage-wise adaptation
strategy** that reduced the model's parameter count by approximately
96 percent, enabling deployment in resource-constrained environments
without compromising core accuracy. Wang has cited this compression
experience as directly relevant to the edge-side design decisions
later adopted in [[KitchenSurvivor]]. The full project report is
available as a [PDF](/papers/img2gps-localization.pdf).

## Context within the broader biography

Wang's move to Philadelphia in 2025 preceded the founding of
[[KitchenSurvivor]] in November 2025 and the conception of
[[AgentConfig]] in early 2026. In the summer of 2026, between his first
and second years, he interned at
[[ByteDance_TikTok_internship|TikTok]] and co-founded [[Tela]]. His
early products draw on the quantitative and modeling foundations of
the program, and Wang has cited the simulation-modeling and applied-ML
coursework — as well as the Img2GPS project above — as directly
relevant to the
[[KitchenSurvivor|edge–cloud inference pipeline]] he designed.

## See also

- [[Colar Wang]]
- [[University of Nottingham]] — previous institution
- [[Tela]]
- [[KitchenSurvivor]]
- [[AgentConfig]]
