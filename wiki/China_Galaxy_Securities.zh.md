---
title: 中国银河证券
subtitle: Colar 的量化研究实习 (2024)
description: Colar 于 2024 年 7 月至 9 月在中国银河证券上海从事量化研究实习，内容包括算法交易执行成本分析和收益预测。
infobox:
  title: 中国银河证券
  image: /galaxy-logo.png
  image_caption: 中国银河证券股份有限公司
  rows:
    - label: 雇主
      value: 中国银河证券股份有限公司
    - label: 角色
      value: 量化研究实习生
    - label: 地点
      value: 中国上海
    - label: 时间
      value: 2024 年 7 月 – 2024 年 9 月
    - label: 研究方向
      value: |
        执行成本分析、
        收益预测 (LSTM 与 XGBoost)
---

2024 年夏季，[[Colar Wang|Colar]] 在上海的**中国银河证券股份有限公司**担任**量化研究实习生**，实习期为 2024 年 7 月至 9 月。这是他在机构量化研究方向最主要的一段经历。

## 工作内容

### 执行成本分析

Colar 的主要项目是比较两种算法交易的执行成本，样本约 4 万笔订单。按原始数据看，第一种算法便宜约 0.38%；用回归模型控制订单规模、波动率和价差之后，结论反转：第二种算法的成本低约 0.84%（占成交金额）。

他还修正了一个让部分成交订单显得比实际更便宜的成本指标。在修正后的口径下，他估算把第一种算法的订单改走第二种算法可节省约 55 亿元人民币，并用另一个独立的机器学习模型确认了这一差距。

### 收益预测

Colar 还参与了一个 **LSTM–XGBoost** 混合模型的股票收益预测工作，把序列学习信号 (LSTM) 和表格型梯度提升 (XGBoost) 结合起来，内容涵盖数据清洗、探索性分析、特征工程和回测，并用时间序列交叉验证和分市场状态的压力测试做验证。

<figure>
  <img src="/galaxy/eda-returns.png" alt="对数收益分布的箱线图与正态参考叠加" />
  <figcaption>对 AAPL 与 MSFT、TSLA、AMZN、SPY 四只对照股的对数收益分布进行的探索性分析，用以在特征工程之前刻画输入序列的厚尾结构与市场状态分布。</figcaption>
</figure>

<figure>
  <img src="/galaxy/final-prediction.png" alt="测试集上 AAPL 收盘价预测与验证序列对比" />
  <figcaption>测试集上对 AAPL 收盘价的预测（红线，终值 $157.57）与验证序列（蓝线）的对比，带一倍标准差区间；模型在 28 个交易日窗口上的平均绝对误差为 4.51。</figcaption>
</figure>

<figure>
  <img src="/galaxy/feature-importance.png" alt="XGBoost 特征重要性 F-score 排序" />
  <figcaption>XGBoost 在 K 线与时段特征集上的特征重要性排序 (F-score)。排名靠前的特征集中在滚动窗口的 K 线特征区块 (f55、f40、f39)。</figcaption>
</figure>

## 对后续工作的影响

执行成本分析的关键在于：两个选项之间的原始差异，在控制了两者本身的差别之后可能会反转。这一检验贯穿了 Colar 之后的工作，从他在 [[ByteDance_TikTok_internship|TikTok 实习]]期间按环节归因漏召案例，到[[Tela|织锦]]里决定是否换模的回归门槛。

## 参见

- [[Colar Wang|Colar]]
- [[CITIC_Futures|中信期货]]
- [[University of Nottingham|诺丁汉大学]] — 同期就读学校
- [[ByteDance_TikTok_internship|字节跳动 / TikTok]]
- [[Tela]]
