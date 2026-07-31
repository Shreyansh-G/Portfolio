---
title: Crop Phenology Classification
icon: "🌾"
cat: ai
lang: PyTorch
langDot: python
badge: "ISRO-Sponsored"
badgeClass: pub-badge-feat
metrics: ["macro-F1 0.7765", "+0.061 vs best baseline", "23,460 samples"]
tags: [PyTorch, Mamba, Transformer, Sentinel-1 SAR, Sentinel-2, Time Series]
repo: "https://github.com/Shreyansh-G/Crop-Phenology"
order: 3
---

First-author paper, sponsored by **RAC-S, ISRO** under Prof. Ajay Kumar Maurya. Two architectures for winter wheat growth-stage classification across 204 plot-disjoint fields: **PhenoCrop-Presto**, a fusion-tokenising Transformer whose tripartite temporal embedding reaches **macro-F1 0.7765** on Sentinel-2 — **+0.061 over the strongest baseline** — and **PhenoCrop-BiMamba**, which leads all eight models on SAR-only. The benchmark's finding: deep models *lose* accuracy when SAR and optical are fused, while classical models *gain*.
