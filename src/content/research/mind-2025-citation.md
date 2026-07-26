---
title: Hybrid Graph–Language Embedding Framework for Citation-Aware Sentiment Analysis
venue: MIND 2025
status: accepted
statusLabel: "✓ Accepted"
authors: ["Anukul Kapoor", "Shreyansh Gupta", "Akshay Deepak"]
affiliation: "BioML Lab, NIT Patna"
abstract: "Three-class citation sentiment (positive / objective / negative) on the **ACL Citation Sentiment Corpus** — 8,736 annotated instances over a 2,992-node directed citation graph. Fuses a **Node2Vec** structural embedding with a PCA-reduced **BERT** `[CLS]` sentence vector into a 262-dimensional node representation, then passes it through a **Keras GCNN** with GraphSAGE-style aggregators and **PyTorch Geometric GCN / GAT / APPNP** variants. Structure plus text beats text-only baselines across LR, RF, SVM, AdaBoost and ExtraTrees classifiers."
tags: [Graph Neural Networks, BERT, Node2Vec, PyTorch Geometric, Citation Analysis]
link: "https://github.com/Shreyansh-G/Citation-Sentiment-Analysis"
featured: true
order: 1
---
