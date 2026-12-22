---
title: China Galaxy Securities
subtitle: Quantitative research internship of Colar Wang (2024)
description: Colar Wang's quantitative research internship at China Galaxy Securities, Shanghai, July to September 2024, covering execution cost analysis and return forecasting.
infobox:
  title: China Galaxy Securities
  image: /galaxy-logo.png
  image_caption: China Galaxy Securities Co., Ltd.
  rows:
    - label: Employer
      value: China Galaxy Securities Co., Ltd.
    - label: Role
      value: Quantitative Research Intern
    - label: Location
      value: Shanghai, China
    - label: Dates
      value: July 2024 – September 2024
    - label: Focus
      value: |
        Execution cost analysis,
        return forecasting (LSTM and XGBoost)
---

In the summer of 2024, [[Colar Wang]] served as a **Quantitative
Research Intern** at **China Galaxy Securities Co., Ltd.** in
Shanghai. The internship, which ran from July to September 2024, was
Wang's principal exposure to institutional quantitative research.

## Work

### Execution cost analysis

Wang's principal project compared the trading cost of two execution
algorithms across about 40,000 orders. On raw figures the first
algorithm appeared about 0.38 percent cheaper. Once order size,
volatility and spread were controlled for with regression models, the
comparison reversed: the second algorithm cost about 0.84 percent less
of trade value.

Wang also corrected a cost metric that had let partially filled orders
look cheaper than they were. On the corrected basis he estimated
potential savings of about CNY 5.5 billion from rerouting the first
algorithm's orders to the second, and confirmed the gap with a
separate machine-learning model.

### Return forecasting

Wang also worked on a hybrid **LSTM–XGBoost** model for equity return
forecasting, combining sequence-learning signals (LSTM) with tabular
gradient boosting (XGBoost). The work covered data cleaning,
exploratory analysis, feature engineering and backtesting, with
validation by time-series cross-validation and regime-aware stress
testing.

<figure>
  <img src="/galaxy/eda-returns.png" alt="Boxplot of log returns and AAPL return distribution against a normal reference" />
  <figcaption>Exploratory analysis of log-return distributions across AAPL and four peer equities (MSFT, TSLA, AMZN, SPY), used to characterize the heavy-tailed regime structure of the input series before feature engineering.</figcaption>
</figure>

<figure>
  <img src="/galaxy/final-prediction.png" alt="Held-out test prediction of AAPL closing price against validation series" />
  <figcaption>Held-out test prediction of AAPL closing price (red, terminal value $157.57) against the validation series (blue) with a one-σ band, with the model's reported mean absolute error of 4.51 over a 28-trading-day window.</figcaption>
</figure>

<figure>
  <img src="/galaxy/feature-importance.png" alt="XGBoost feature importance ranking by F-score" />
  <figcaption>XGBoost feature-importance ranking (F-score) across the engineered candlestick and time-of-day feature set. Top-ranked features are concentrated in the rolling-window candlestick block (f55, f40, f39).</figcaption>
</figure>

## Influence on later work

The execution cost analysis turned on a single point: a raw difference
between two options can reverse once the factors that differ between
them are controlled for. The same check runs through Wang's later
work, from his stage-by-stage analysis of missed cases during his
[[ByteDance_TikTok_internship|internship at TikTok]] to the regression
gate that decides model changes in [[Tela]].

## See also

- [[Colar Wang]]
- [[CITIC_Futures|CITIC Futures]]
- [[University of Nottingham]] — concurrent institution
- [[ByteDance_TikTok_internship|ByteDance / TikTok internship]]
- [[Tela]]
