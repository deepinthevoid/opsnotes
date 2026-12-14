---
title: "Working Title"
description: ""
pubDate: 2026-02-01
slug: "working-title"
tags: ["draft"]
draft: true
---

# Transparency Without Receipts

South Dakota lawmakers are moving a bill that treats ballot images produced by vote-counting machines as public records.

If we assume good faith, the intent is straightforward: increase transparency and reduce the amount of trust voters have to place in election administrators. Let more people verify how the system interpreted marks on paper ballots.

I like the instinct.

I also think ballot images, on their own, leave a specific trust gap open, and they create a new kind of attack surface that we should name clearly.

## Ballot images solve one problem and create another

Ballot images are good at answering one question: did the system interpret voter intent correctly?

They make it easier for independent observers to spot scanner bias, calibration problems, or systematic interpretation errors. In a close race, they can shorten the distance between "trust us" and "here is what the machine saw."

But publishing raw artifacts also increases the amount of material available for narrative abuse.

Most people are not trained to interpret ambiguous marks, scanner artifacts, or edge cases. Even many technically competent people will overfit on a handful of screenshots. When the artifact is visual and emotionally legible, it spreads faster than the nuance that explains it.

That is not an argument for secrecy. It is an argument for designing transparency that produces signal, not just data.

## The remaining trust gap is simpler than people admit

There is a question ballot images do not answer for a normal voter.

Did my ballot make it into the counted set at all?

Paper ballots, chain of custody, reconciliation, audits, and recounts are strong protections. They are also system-level assurances. They tell you the election is hard to alter at scale without detection.

They do not give an individual voter a simple way to verify inclusion.

That is where a lot of distrust lives now. Not in mark interpretation. In the fear that a ballot can be lost, discarded, or selectively excluded somewhere between submission and tabulation.

## A counterbalance: inclusion verification without revealing vote content

There is a way to add individual inclusion verification without creating a receipt that proves how you voted.

At the moment a ballot is submitted and scanned, the scanner generates a one-way cryptographic hash from the machine's internal representation of that ballot. The voter receives only the hash.

Later, when ballots are officially tabulated, the system re-generates hashes from the same scanned representations and publishes a log of all hashes that were counted.

A voter checks one thing: whether their hash appears in the log.

That check does not reveal vote content. It does not allow a voter to prove their choices to a third party. It does not replace audits.

It does create a bounded guarantee that is currently missing.

My ballot made it into tabulation, and it was not swapped or altered between scan and tabulation.

If a voter's hash is missing, that does not prove fraud. It does not even tell you where the fault is. It does create a reportable anomaly that can be tracked statistically.

If the missing-hash rate clusters by precinct, machine type, or jurisdiction, you have an evidence-based place to look.

## Why the two mechanisms fit together

Ballot images and hash-based inclusion verification measure different properties of the same pipeline.

Ballot images measure interpretation.

Hashes measure presence and limited integrity across stages.

When you run both, anomalies in one can point toward failure modes in the other.

If inclusion checks are clean but ballot images show systematic interpretation issues, the problem is likely scanner configuration, ballot design, or adjudication rules.

If ballot images look normal but inclusion checks show missing hashes or reconciliation gaps, the problem is likely custody, handling, or administrative failure between scan and tabulation.

If both show anomalies, escalation is warranted.

This is not redundancy. It is orthogonal observability.

## What has to be true for this to be a net improvement

There are constraints.

Paper ballots remain the final authority.

The receipt must be non-recomputable and non-linkable. Voters receive only the hash, not a salt, GUID, or any identifier that can later be correlated back to a specific ballot.

The published hash log must not include metadata that can be used to reconstruct linkage, such as timestamps that can be tied to a voter in a small precinct.

Ballot images should be released with context and with care. If images are released immediately and without guardrails, the most confident narrators will set the public understanding regardless of accuracy.

None of this requires perfection. It requires honest boundaries about what each artifact can and cannot prove.

## Bottom line

If South Dakota is moving toward ballot-image transparency, an inclusion-verification layer is a useful counterbalance.

Images help verify interpretation.

Hashes help verify inclusion.

Audits and recounts remain the mechanism that protects outcomes.

Together, they make quiet failure harder, diagnosis faster, and trust less dependent on authority.

---