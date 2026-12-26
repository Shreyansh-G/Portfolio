---
title: "Trading Order Risk Checker in Hardware"
cat: systems
lang: SystemVerilog
summary: "A digital circuit that approves or rejects a stock order against risk limits, in the same time for every order."
stat: { value: "2 cycles", label: "fixed latency per order" }
metrics: ["5,050 orders tested", "95 LUT4s"]
tags: [SystemVerilog, FPGA, cocotb, Yosys, nextpnr]
repo: "https://github.com/Shreyansh-G/fpga-trading-risk-checker"
visual: checker
order: 6
problem: "One mistyped quantity can cost a trading firm a fortune, so every order is checked before it reaches the exchange. Those checks sit in the path of every order, so they must be fast and predictable."
approach:
  - "Split the design into a datapath that computes facts about the order and a controller that decides."
  - "Checked the kill switch, quantity, price and position limits in parallel, with a reason code for each rejection."
  - "Tested the edges of every limit, then compared random orders against a reference model."
results:
  - "Decides every order in **2 clock cycles**."
  - "Matches a reference model on **5,050 random and boundary orders**, and the design was re-tested at gate level after synthesis."
  - "Uses **95 LUT4s and 41 flip-flops** on a Lattice iCE40, at an estimated 65–75 MHz."
note: "Built with AI-assisted development. Verified in simulation and synthesised, but not yet run on a physical board."
---
