---
title: "AML-GNN: Catching Money Laundering"
cat: graph
lang: PyTorch
badge: "Live"
summary: "A graph neural network that spots laundering in 5 million bank transactions, with a web app for investigating what it finds."
stat: { value: "81%", label: "precision in the top 100 daily alerts" }
metrics: ["67.4% F1", "0.992 ROC-AUC", "57K parameters"]
tags: [PyTorch, Graph Neural Networks, FastAPI, Docker]
repo: "https://github.com/Shreyansh-G/aml-gnn"
demo: "https://aml-gnn-shreyansh-g.netlify.app"
featured: true
visual: ring
order: 1
problem: "About 1 in 1,000 transactions in this dataset is laundering. A model that flags nothing scores 99.8% accuracy and catches nobody. The signal is in how money moves between accounts, not in any single payment."
approach:
  - "Turned 5.08M transactions and 515K accounts into a graph: accounts are nodes, payments are edges."
  - "Trained a **Multi-PNA** network with a custom GPU sampler that reads each payment's two-hop neighbourhood."
  - "Split the data by time, so the model is always tested on transactions later than its training data."
  - "Grouped alerts into laundering-ring cases, each with a named pattern, a network graph and a draft suspicious-transaction report."
results:
  - "**67.4% F1** on 863,900 later transactions, in line with the published Multi-PNA result of 64.6 ± 3.6 (AAAI 2024)."
  - "**1,693 alerts grouped into 431 cases**, so an investigator reviews rings rather than single rows."
  - "Runs as a Dockerised FastAPI service with API-key access and **37 tests** in CI, scoring **75,115 transactions per second**."
  - "Catches **87.2%** of the eight known laundering patterns. Laundering outside those patterns is still rarely caught."
note: "Uses IBM's synthetic AMLworld HI-Small dataset. Results are from a single training run."
---
