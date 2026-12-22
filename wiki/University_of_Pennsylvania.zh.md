---
title: 宾夕法尼亚大学
subtitle: Colar 的研究生阶段 (2025–2027)
description: Colar 在宾夕法尼亚大学工程与应用科学学院的研究生学习。
infobox:
  title: 宾夕法尼亚大学 (UPenn)
  image: /upenn-shield.png
  image_caption: 宾夕法尼亚大学校徽
  rows:
    - label: 项目
      value: 系统工程理学硕士
    - label: 学院
      value: 工程与应用科学学院
    - label: 时间
      value: 2025 年 9 月 – 2027 年 5 月 (预计)
    - label: 地点
      value: 美国宾夕法尼亚州费城
    - label: 研究方向
      value: |
        应用机器学习、
        深度生成模型、
        营销分析
---

本条目记录 [[Colar Wang|Colar]] 在**宾夕法尼亚大学** (UPenn) 的研究生学习经历。他于 2025 年 9 月入学，攻读系统工程理学硕士学位。

## 项目

宾夕法尼亚大学的系统工程硕士项目由该校电气与系统工程系开设，隶属于工程与应用科学学院。该项目位于应用数学、机器学习与系统建模的交叉位置——Colar 将这种组合形容为"*为构建 AI 产品的人准备的工程语法*"。

## 课程

Colar 选修的课程涵盖以下重点方向：

- **应用机器学习 (Applied Machine Learning)**
- **深度生成模型 (Deep Generative Models)**
- **仿真建模与分析 (Simulation Modeling and Analysis)**
- **机器人学习 (Learning in Robotics)**
- **营销决策数据分析 (Data Analysis for Marketing Decisions)**
- **工程创业 (Engineering Entrepreneurship)**

## 项目领导

### 基于 Stable Diffusion 的文本引导图像编辑 (2026)

这是 Colar 在深度生成模型课程的期末项目，2026 年 12 月完成。研究的问题是：按文字指令修改照片时，怎样不改动指令没提到的部分。他在 **Stable Diffusion** 上复现了三种编辑方法（DDIM 反演、Prompt-to-Prompt 和 Direct Inversion），并用配对 bootstrap 检验做比较。在 325 张测试图中带背景的 86 张上，最终方案让背景的意外改动减少 **61%**，LPIPS 从 0.201 降到 0.078，SSIM 从 0.734 升到 0.838。

消融实验把方案的取舍摆到了台面上：关掉自注意力注入后，20 次物体移除中有 11 次成功（打开时为 0 次），但背景 LPIPS 从 0.085 升到 0.201。考虑到所研究的编辑任务更看重背景保持，Colar 保留了自注意力注入。

### 校园级图像-GPS 定位 (2025)

2025 年 10 月至 12 月，即在 UPenn 的第一个学期，Colar 作为项目负责人主导了一个**校园级图像-GPS 定位系统**的开发——一个面向校园级导航的高精度图像-GPS 模型。该项目报告取得了相对基线 **29.7% 的定位误差下降**，并通过对计算开销与空间精度的反复权衡，实现了 **2.5 倍**的模型收敛加速。

该项目的一项关键技术贡献是一种**分阶段适配策略**，将模型的参数量减少了约 **96%**，使其能够在资源受限的环境中部署而不损失核心精度。Colar 提到，这次模型压缩的经验与他后来在 [[KitchenSurvivor]] 中采用的设备端设计决策直接相关。完整项目报告可参见[项目报告 PDF](/papers/img2gps-localization.pdf)。

## 在传记中的位置

Colar 于 2025 年迁居费城，此后于 2025 年 11 月创立 [[KitchenSurvivor]]，并在 2026 年初构思了 [[AgentConfig]]。2026 年夏季，即第一学年与第二学年之间，他在 [[ByteDance_TikTok_internship|TikTok]] 实习，并联合创立了[[Tela|织锦]]。早期两款产品在方法论上都借鉴了该项目的量化与建模基础，Colar 明确指出仿真建模与应用机器学习课程，以及上述图像-GPS 项目，与他为 [[KitchenSurvivor|KitchenSurvivor 的边-云推理管道]]所做的设计直接相关。

## 参见

- [[Colar Wang|Colar]]
- [[University of Nottingham|诺丁汉大学]] — 上一所学校
- [[Tela]]
- [[KitchenSurvivor]]
- [[AgentConfig]]
