---
title: "Business Entity Resolution at Scale"
cat: graph
lang: Python
badge: "Amazon ML Challenge 2026"
summary: "Matches 1.7 million businesses to their messy duplicates among 10 million records, across languages and countries."
stat: { value: "0.984", label: "macro F0.5, public leaderboard" }
metrics: ["10M records", "99.55% of true pairs kept", "Team lead"]
tags: [XGBoost, Cross-Encoder, Dense Retrieval, SageMaker]
repo: "https://github.com/Shreyansh-G/amazon-ml-2026-entity-resolution"
featured: true
visual: match
order: 3
role: "Team lead, 4Miracles (4 people)"
problem: "The same business appears under abbreviations, typos, other scripts and missing addresses, next to look-alikes that are different companies. A wrong match costs about three times a missed one, and France appears only in the test set."
approach:
  - "Learned about 2,700 spelling and abbreviation rules from the data instead of writing them by hand."
  - "Fine-tuned a multilingual retriever on our own pairs, which gave the biggest gain in recall."
  - "Narrowed 10M records to about six candidates per business, then decided with three stacked stages of XGBoost and a cross-encoder."
  - "Blended in a second model trained to match the test set's higher share of look-alikes."
results:
  - "Final public leaderboard score of **0.984403** macro F0.5, up from 0.593 for the first version."
  - "The shortlist averages **6.45 candidates** per business and keeps 99.55% of true pairs."
  - "Traced the gap between training and leaderboard scores to unmatched look-alikes: 42% of test records against 26% in training."
---
