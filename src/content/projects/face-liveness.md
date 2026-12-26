---
title: "Face Liveness Detection for eKYC"
cat: ai
lang: PyTorch
badge: "Live"
summary: "Checks whether a bank-onboarding selfie is a real person or a photo, screen or mask, on an ordinary CPU."
stat: { value: "9.4 ms", label: "per face on CPU, no GPU needed" }
metrics: ["95.0% AUC", "0.87M parameters", "48% fewer fakes accepted"]
tags: [PyTorch, ONNX Runtime, OpenCV, Streamlit]
repo: "https://github.com/Shreyansh-G/face-liveness-detection-ekyc"
demo: "https://face-liveness-detection-ekyc-l9xwxiljybvnitbgarmp3b.streamlit.app/"
featured: true
visual: liveness
order: 5
problem: "When a bank account is opened online, a fraudster can hold up someone else's photo or video. Accepting a fake opens a fraudulent account; rejecting a real customer loses them."
approach:
  - "Fine-tuned two tiny MiniFASNet models that look at the face and its surroundings, where screen edges and paper borders show up."
  - "Simulated poor cameras on real and fake faces alike, so a bad photo is not mistaken for a fake one."
  - "Generated synthetic screen and print attacks for more variety."
  - "Added an early exit: the second model runs only when the first is unsure."
results:
  - "**95.0% AUC** on 5,466 photos of people never seen in training, up from 83.0% for the original model."
  - "**48% fewer fakes accepted** and **54% fewer real customers rejected**."
  - "The early exit cuts compute by **37%**; ONNX Runtime is 2.5× faster than PyTorch at the same accuracy."
---
