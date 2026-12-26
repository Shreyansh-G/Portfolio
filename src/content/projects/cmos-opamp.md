---
title: "Two-Stage CMOS Op-Amp in 45 nm"
cat: systems
lang: Cadence Virtuoso
summary: "An amplifier chip block taken from hand calculations to a layout that passes its manufacturing-rule checks."
stat: { value: "62 dB", label: "open-loop gain" }
metrics: ["66.7° phase margin", "39.79 MHz bandwidth", "DRC / LVS clean"]
tags: [Analog Design, Cadence Virtuoso, Spectre, Assura]
repo: "https://github.com/Shreyansh-G/Two-Stage-CMOS-Opamp-45nm"
order: 7
role: "Individual project"
problem: "One amplifier stage struggles to give high gain and a wide output swing together. Two stages can, but they may oscillate unless they are carefully compensated."
approach:
  - "Sized eight transistors and one compensation capacitor by hand."
  - "Re-tuned them in simulation, because textbook equations do not describe 45 nm devices well."
  - "Drew the layout and checked it against the design rules and the schematic."
results:
  - "**62 dB gain** and **39.79 MHz** unity-gain bandwidth with a 1 pF load."
  - "**66.71° phase margin**, above the 60° target."
  - "**Zero DRC errors**, and the layout matches the schematic."
note: "Results are from schematic simulation. Post-layout simulation is the next step."
---
