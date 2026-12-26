---
title: "Citation Sentiment Analysis"
cat: graph
lang: Python
badge: "Published · MIND 2025"
summary: "Works out whether a paper is cited with praise, criticism or neutrally, not just how often."
stat: { value: "89.72%", label: "accuracy of the hybrid model" }
metrics: ["8,736 citations", "2,992-node graph"]
tags: [PyTorch Geometric, BERT, Node2Vec, TensorFlow]
repo: "https://github.com/Shreyansh-G/Citation-Sentiment-Analysis"
order: 8
role: "Co-author, BioML Lab, NIT Patna"
problem: "Citation counts say how often a paper is cited, not how. A paper cited a hundred times as a bad example looks the same as one cited a hundred times as a breakthrough."
approach:
  - "Encoded each citation sentence with **BERT**."
  - "Encoded each paper's place in the citation network with **Node2Vec**."
  - "Fused both into one 262-dimensional vector and classified it with graph neural networks and classical models."
results:
  - "The hybrid model reached **89.72% accuracy** on the ACL Citation Sentiment Corpus, above the earlier best of 89.61%."
  - "A surprise: the citation network alone, without any text, scored highest of all the versions we tried, at **90.56%**."
  - "Accepted at **MIND 2025**."
---
