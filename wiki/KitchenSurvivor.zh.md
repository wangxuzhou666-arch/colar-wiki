---
title: KitchenSurvivor (云端小灶)
subtitle: 多模态生成式 AI 消费级应用 (2025–2026)
description: KitchenSurvivor (云端小灶) 是一款由 Colar 开发的多模态生成式 AI iOS 应用。
infobox:
  title: KitchenSurvivor (云端小灶)
  image: /kitchensurvivor-icon.jpg
  image_caption: KitchenSurvivor 应用图标
  rows:
    - label: 中文名
      value: 云端小灶
    - label: 开发者
      html: '<a href="/zh/wiki/Colar_Wang/">Colar (Colar Wang)</a>'
    - label: 类型
      value: 多模态生成式 AI 消费应用
    - label: 平台
      value: iOS (iPhone、iPad)
    - label: 首次发布
      value: 2025 年 11 月
    - label: 状态
      value: 仍可在 App Store 下载；2026 年 8 月起不再积极开发
    - label: 下载量
      value: 2,540
    - label: 架构
      value: 边-云混合
    - label: 模型
      value: DeepSeek、OpenAI (双 provider)
    - label: App Store
      html: '<a href="https://apps.apple.com/app/id6757759255">apps.apple.com</a>'
---

**KitchenSurvivor** (中文：**云端小灶**，字面意思为"位于云端的小灶台") 是一款由 [[Colar Wang|Colar]] 开发的多模态生成式 AI iOS 应用，2025 年 11 月在 Apple App Store 上线。Colar 独自完成设计、开发和上线，用时四周，并运营到 2026 年 8 月；期间累计下载 2,540 次，日活跃用户超过 100 人，下载转化率 25.8%。该应用定位为面向海外学生的"AI 厨房 OS"，将冰箱、AI 菜谱生成、多模态采集与地理感知社交 feed 四个通常分立的产品面整合在"今晚我能吃什么？"这一日常决策周围。

## 背景

Colar 在 2025 年秋季构思了 KitchenSurvivor，当时他刚从英国搬到费城开始在[[University of Pennsylvania|宾夕法尼亚大学]]的研究生学业。他将这一灵感的触发场景描述为"在一个漫长的工作日结束之后，在一个陌生的国家打开一个陌生的冰箱"——现有菜谱与备餐应用在此场景下无能为力，因为瓶颈是把模糊的视觉输入翻译成决定，而不是菜谱检索。

## 架构

KitchenSurvivor 建立在一套边-云混合管道之上，将设备端的食材识别与云端的大语言模型推理解耦。云端一个 FastAPI 服务位于 **DeepSeek** 与 **OpenAI** 两个模型提供方之前，可在不改动客户端的情况下切换模型或在两者间故障切换；原始照片输入出于隐私考虑在设备端处理，不上传云端：小票 OCR 在设备端完成，模型只接收提取出的文字。菜谱回复通过 Server-Sent Events 逐字流式返回，首次响应时间缩短约 85%。

iOS 客户端使用 **Swift** 与 **SwiftUI** 编写，生命周期管理器自动清理孤立后台任务，Colar 认为这一设计消除了早期内测用户报告的后台耗电问题。

<figure class="figure-portrait">
  <img src="/kitchensurvivor/app-home-feed.jpg" alt="云灶台主页与菜谱卡片" />
  <figcaption>KitchenSurvivor 主页 (云灶台)：菜谱卡片按学校、心情与制作时间筛选，下方为用户菜品的社区 feed。</figcaption>
</figure>

<figure class="figure-portrait">
  <img src="/kitchensurvivor/share-card-lobster.jpg" alt="用户分享菜谱卡片 (柠檬黄油芝士焗龙虾)" />
  <figcaption>用户分享的菜谱卡片 (柠檬黄油芝士焗龙虾)，导出为带二维码深链的微信分享格式。</figcaption>
</figure>

## 信任与安全

系统结合基于概率的 prompt-engineering 约束与基于规则的设备端检查，强制执行硬性的安全边界——例如禁止给出不安全的食物搭配建议、规范过敏原披露等。设备端层同样负责执行产品的核心质量指标**菜谱可执行性**——即生成的菜谱是否能用用户已声明的食材实际烹饪——Colar 报告该指标约为 95%。Colar 将这种"先生成、再确定性校验"的结构描述为 AI 信任与安全核心问题的小规模预演——把概率性的模型输出转化为用户可审计的保证——并将其直接延伸到他在 [[ByteDance_TikTok_internship|TikTok 的未成年人安全工作]]。

## 参见

- [[Colar Wang|Colar]]
- [[Tela]]
- [[AgentConfig]]
- [[ByteDance_TikTok_internship|字节跳动 / TikTok]]
