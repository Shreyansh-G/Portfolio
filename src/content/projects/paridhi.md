---
title: "Paridhi — Civic Infrastructure Explorer"
icon: "🏙️"
cat: web
lang: TypeScript
langDot: ts
badge: "India Innovates 2026 Finalist"
metrics: ["40 unit tests", "GitHub Actions CI", "Zero-token search"]
tags: [React, TypeScript, LangGraph, ChromaDB, Gemini, Firebase, Leaflet]
repo: "https://github.com/Shreyansh-G/ParidhiAdv"
demo: "https://paridhi-adv.vercel.app"
order: 1
---

A mobile-first PWA for civic infrastructure discovery and community issue reporting. A **LangGraph** agent crawls OpenStreetMap and local news in parallel, extracts structured project facts via LLM, geocodes with Nominatim, then validates every result through a deterministic non-AI check. Adds zero-token semantic search over in-process ChromaDB embeddings, gravity-model + 2SFCA civic gap heatmaps, TSP-based walk planning and O(1) grid-hash geofencing.
