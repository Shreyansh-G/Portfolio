---
title: "Crop Growth Stages from Satellites"
cat: ai
lang: PyTorch
badge: "Live · ISRO-sponsored · IEEE MIGARS 2026"
summary: "Reads a wheat field's growth stage from orbit. A first-author paper, now a Hindi-first app for farmers."
stat: { value: "0.7765", label: "macro-F1 on unseen fields" }
metrics: ["204 fields", "8 models compared", "Hindi and English app"]
tags: [PyTorch, Transformer, FastAPI, Svelte, Google Earth Engine]
repo: "https://github.com/Shreyansh-G/Crop-Phenology"
demo: "https://web-production-dbf56ac7.up.railway.app"
demoLabel: Live app
featured: true
visual: fields
order: 2
role: "B.Tech thesis and first-author paper. Led a team of 3 under Dr. Ajay Kumar Maurya, supported by ISRO RAC-S and ESA"
problem: "Knowing a crop's growth stage helps time irrigation and fertiliser, but checking fields on foot does not scale. Satellites pass regularly, though clouds block optical images and radar is noisy."
approach:
  - "Compared eight models on radar only, optical only and both together, always testing on fields the model had never seen."
  - "Designed **PhenoCrop-Presto**, a Transformer with three-part time embeddings."
  - "Designed **PhenoCrop-BiMamba**, a Mamba–Transformer hybrid."
  - "Turned the model into **PhenoCrop Field**: a farmer taps a field, Earth Engine outlines it, and they get its stage, weather and timed advice in Hindi or English."
results:
  - "PhenoCrop-Presto reaches **macro-F1 0.7765** on optical data, 0.061 above the strongest baseline."
  - "PhenoCrop-BiMamba leads all eight models on radar only, at **0.6669**."
  - "Adding radar to optical data *hurt* both proposed models but *helped* the classical ones."
  - "The app is live, with **19 FastAPI endpoints** and **29 tests**, one of which reproduces the paper's 0.7765. Advice stays hidden until an agronomist signs it off, because wrong advice can cost a farmer a crop."
---
