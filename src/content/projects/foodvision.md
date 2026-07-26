---
title: "FoodVision — Food-101 Classifier"
icon: "🍕"
cat: ai
lang: PyTorch
langDot: python
badge: "Live Demo"
metrics: ["101 classes", "EfficientNet-B2", "Live on HF Spaces"]
tags: [PyTorch, EfficientNet-B2, Gradio, Transfer Learning, Hugging Face]
repo: "https://huggingface.co/spaces/Shreyansh6up7a/FoodVision_101/tree/main"
demo: "https://huggingface.co/spaces/Shreyansh6up7a/FoodVision_101"
demoLabel: Try it live
order: 6
---

EfficientNet-B2 fine-tuned across all 101 Food-101 classes, trained with label smoothing and TrivialAugment for generalisation. Served as a Gradio app returning the top-5 predictions and per-image inference latency. A companion **FoodVision Mini** Space runs the same architecture over three classes.
