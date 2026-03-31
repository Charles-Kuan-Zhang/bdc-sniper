# Company Product Philosophy

This note distills product principles from the internal meeting notes below and translates them into design constraints for BDC Sniper.

## Source Notes

- `docs/meeting_philosophy_source/260323_1430.txt`
- `docs/meeting_philosophy_source/260323_2130.txt`
- `docs/meeting_philosophy_source/260324_2130.txt`
- `docs/meeting_philosophy_source/260325_2100.txt`
- `docs/meeting_philosophy_source/260330_1030_Cowork_GTM.docx`

## Core Principles

### 1. Productize information, not just analysis

The recurring idea across the notes is that the next-generation product is not a prettier report. It is a new way to consume information. The desired output is a usable container such as a dashboard, tracker, or workbench, not a block of explanation.

Implication for BDC Sniper:
- The site cannot feel like a research memo.
- It needs to turn filings and risk signals into navigable decision surfaces.

### 2. Build me a dashboard, not tell me the answer

One explicit phrase in the notes is that the right prompt is `build me a dashboard`, not `tell me` or `give me a report`. That is a strong product requirement: the artifact itself must do work for the user.

Implication for BDC Sniper:
- The product should guide the user from market map -> screen -> underwriting.
- Each tab should help the user do the next step, not just read the previous step.

### 3. Context and purpose must be obvious immediately

Several discussions stressed that `purpose` and `context` must be clear at the top, and that people should not have to infer what a page is for.

Implication for BDC Sniper:
- The first screen must define the dataset, purpose, and intended user journey.
- Each tab needs a sharp headline that states what decision it supports.

### 4. Progressive disclosure beats a long page

The notes explicitly call out `progressive disclosure`: reveal the next layer when the user is ready, instead of overwhelming them up front.

Implication for BDC Sniper:
- Long-scroll report pages are the wrong format.
- Tabs, layered summaries, and expandable single-name detail are the right structure.

### 5. Differentiated perspective is the human edge

The meetings repeatedly note that AI can reason well, but humans still need to provide a distinctive `perspective`, define the question correctly, and decide what matters.

Implication for BDC Sniper:
- The product should not just expose raw BDC data.
- It should embed a point of view: crowded sector risk, earnings quality, refinance behavior, and documentation fragility all matter before a discount can be called attractive.

### 6. Use cases should come from real work, not generic demos

The team repeatedly discussed real scenarios, real tasks, and real internal pain points. The product is expected to solve an actual workflow.

Implication for BDC Sniper:
- The main workflow is not “learn about BDCs.”
- The main workflow is “identify possibly mispriced public BDCs, then pressure-test them.”

### 7. Do not show dead ends

One clear product rule from the notes: if something does not work yet, do not surface it as if it does. Broken links and fake affordances reduce trust.

Implication for BDC Sniper:
- Placeholder content must be labeled clearly.
- Rankings and tabs should exist only when they carry real data or explicit methodology.

### 8. Human judgment still matters most at the last mile

The GTM and work-practice notes are consistent on one point: AI replaces formatting, search, and first-pass synthesis faster than it replaces judgment. Humans still need to validate data quality, spot the wrong frame, and make the call.

Implication for BDC Sniper:
- The screener should not pretend to give final buy signals.
- It should separate `potential edge`, `watch-outs`, and `need proof`.

## Design Requirements For BDC Sniper

These principles imply a concrete product shape:

1. The homepage must explain the dataset and the product purpose in one screen.
2. The journey should move from market context into action, not from text into more text.
3. The product needs a dedicated screening layer, not just descriptive analytics.
4. The single-name page should behave like an underwriting workbench.
5. The interface should always tell the user what is live, what is inferred, and what still needs proof.
