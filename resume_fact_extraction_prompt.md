# Resume Fact-Extraction Prompt

Paste everything below the line into Claude Code (or any terminal agent) from the directory
that contains your repos and your IIT Roorkee report.

---

You are helping me build an accurate, high-density technical resume. Your job in this session is
**evidence gathering, not writing prose**. Never invent a number, dataset name, or result. If
something is not in the source, mark it `NOT_FOUND`.

## Sources

**Local (read directly):**
- Scan the current directory tree for my IIT Roorkee field-boundary delineation report
  (`.pdf`, `.docx`, `.tex`, `.md`, `.ipynb`) and any accompanying results tables, logs, or configs.
- If you cannot find it, ask me for the path before continuing.

**GitHub (clone or fetch as needed) — user `Shreyansh-G`:**
- `Citation-Sentiment-Analysis`
- `Crop-Phenology`
- `ParidhiAdv`
- `Violence-Detection`
- `Netflix-Clone`
- `Terrain-Recognition`
- Enumerate all my other public repos and include any that contain a trained model,
  an evaluation script, or a results table.

## What to extract per project

Produce one record per project with these fields. Leave any field `NOT_FOUND` rather than guessing.

**Identity**
- repo name, live/demo URL, one-line task description
- my role (solo / team size / my specific contribution, if stated)
- dates (from first and last commit)

**Data**
- dataset name(s), source, licence
- sample count, class count, class balance
- train/val/test split sizes and split strategy (random, temporal, spatial, group)
- preprocessing: resolution, normalisation, tiling/patching, cloud masking, augmentation list

**Model**
- architecture family and exact variant (e.g. `U-Net + EfficientNet-B3 encoder`, `MobileNetV3-Small`)
- parameter count, input shape, output head
- pretrained weights / initialisation
- loss function(s) and any class weighting

**Training**
- optimiser, learning rate + schedule, batch size, epochs, early-stopping criterion
- hardware (GPU model), wall-clock training time
- seeds used, number of repeated runs

**Results — record every metric present, with its exact value**
- Classification: accuracy, precision, recall, macro/micro/weighted F1, AUROC, confusion matrix
- Segmentation: IoU / Jaccard, mIoU, per-class IoU, Dice, pixel accuracy, boundary-F1 (BF score),
  Hausdorff distance, ASSD, over-/under-segmentation rate, object-level count accuracy
- Detection: mAP and IoU threshold used
- Retrieval: recall@k, precision@k, MRR, nDCG
- Efficiency: inference latency (state hardware and batch size), throughput, model size, FLOPs, peak memory
- For every metric also capture: which **split** it was measured on, and whether it is a
  single run or a mean ± std over seeds

**Comparisons**
- every baseline evaluated, with its numbers, so improvements can be stated as `X → Y`
- ablations: what was varied, and the metric delta for each setting
- any statistical test performed (test name, statistic, p-value, n)

**Engineering (for the software projects)**
- services/functions deployed, runtime versions, hosting
- test count and framework, CI steps
- auth mechanism, database, caching, rate limiting
- any measured cost, latency, or scale number

## Publication status — tag every project

Tag each project with exactly one:

- `PUBLIC_ACCEPTED` — already accepted/published; numbers are safe to print
- `PUBLIC_CODE` — public repo, no venue; safe to print
- `EMBARGOED` — unpublished and targeted at a venue; **numbers must NOT appear on a public resume**

Treat the **IIT Roorkee field-boundary work as `EMBARGOED` (IGARSS target)** and the
**extended citation-sentiment study as `EMBARGOED` (Expert Systems with Applications, under review)**.

For embargoed work, still extract everything into the inventory — I need it for interviews — but
put it in a clearly separated section and additionally write a **sanitised** version of each bullet
that conveys scope, methodology, and tooling with **no metric values, no dataset sizes, and no
named baselines**.

## Output

Write two files:

**1. `resume_facts.md`** — the full inventory, one section per project, fields as above,
every number tagged with its source (`file:line` or `README §heading`). This is my private
reference for interviews.

**2. `resume_bullets.md`** — 2–4 candidate bullets per project, written to these rules:

- Plain verbs only: Built, Trained, Designed, Fused, Benchmarked, Deployed, Implemented, Improved.
  **Never** use: leveraged, utilised, spearheaded, formulated, instrumented, orchestrated,
  attained, disentangled, delve, robust, cutting-edge, state-of-the-art (unless quoting a paper).
- Lead with the technical noun, not the achievement framing. Name exact models, datasets,
  libraries, and algorithms — density of proper nouns is what makes a bullet credible.
- Every number carries its unit and context: `0.78 mIoU (test, 5 seeds)` not `high accuracy`.
- State improvements as deltas against a named baseline: `boundary-F1 0.71 → 0.78 vs U-Net baseline`.
- No adjectives of self-praise. No sentence may begin with "Successfully" or "Responsible for".
- One clause per idea; cut every word that carries no information.
- Target 20–35 words per bullet.
- For `EMBARGOED` projects, emit only the sanitised bullets.

Good: `Fused Node2Vec structural embeddings with PCA-reduced BERT [CLS] vectors into 262-d node
features over a 2,992-node citation graph; GCN/GAT/APPNP variants reached 90.56% accuracy on the
ACL Citation Sentiment Corpus (8,736 instances) over TF-IDF baselines.`

Bad: `Leveraged cutting-edge graph neural networks to formulate a robust framework that
significantly improved sentiment classification performance.`

## Rules

1. Read the actual files. Do not rely on memory of what these libraries usually do.
2. If two sources disagree (README vs notebook output), report both and flag the conflict.
3. Do not modify, commit, or push anything. Read-only.
4. Do not upload the embargoed report or its contents anywhere.
5. When done, print a short list of the most valuable numbers I am currently **missing** —
   metrics a reviewer would expect that my code computes but never records.

Begin by listing the files and repos you found, then wait for my confirmation before extracting.
