---
title: "Paridhi: Civic Infrastructure Explorer"
cat: web
lang: TypeScript
badge: "Live · India Innovates 2026 finalist"
summary: "Shows what is being built near you anywhere in India, and works out what is missing."
stat: { value: "India-wide", label: "coverage from free public data" }
metrics: ["LangGraph agent", "Zero-token search", "40 unit tests"]
tags: [React, TypeScript, LangGraph, ChromaDB, Firebase]
repo: "https://github.com/Shreyansh-G/ParidhiAdv"
demo: "https://paridhi-adv.vercel.app"
featured: true
visual: gap
order: 4
role: "Led a six-person team to the national finals, then rebuilt it independently"
problem: "It is hard for a citizen to find out what is being built nearby, because the information is scattered across PDFs and district portals. What is missing nearby is not published at all."
approach:
  - "A **LangGraph** agent reads OpenStreetMap and local news in parallel and extracts structured project facts."
  - "Every AI-extracted project must pass a non-AI distance and validity check before it reaches the map."
  - "Gravity and 2SFCA accessibility models highlight places with people but no facilities."
  - "The map and scoring run in the browser, so they keep working if the backend is down."
results:
  - "Live and public, and works in any Indian town rather than a fixed list of cities."
  - "Search by meaning costs **zero LLM tokens**: “heart treatment” finds hospitals without a keyword match."
  - "**40 unit tests** cover the maths, with CI on every push."
---
