---
title: "Physics-informed estimation of hidden cardiac inputs at ECC 2026"
date: 2026-07-01   # check: date of the conference or of the proceedings
permalink: /posts/2026/07/cardiac-estimation-ecc/
kind: paper
image: /images/blog/cardiac.svg
excerpt: "At the 2026 European Control Conference we presented a physics-informed neural estimator for hidden states and inputs in autonomic cardiac dynamics."
tags:
  - physics-informed neural networks
  - control
  - cardiac dynamics
---

<figure class="figure-side">
<img alt="Heart-rate signal and estimated input" src="/images/blog/cardiac.svg">
<figcaption>Illustration: from a measured signal (solid) we reconstruct an input that cannot be measured directly (dashed).</figcaption>
</figure>

Our paper <i>Physics-informed neural estimation of state and unknown input in autonomic cardiac dynamics with left-invertibility constraints</i>, with Sara Nour Sadoun, Arnaud Boutin, François Cottin and Taous-Meriem Laleg-Kirati, is published in the proceedings of the <em>2026 European Control Conference (ECC)</em> in Reykjavík. [<a href="https://ieeexplore.ieee.org/abstract/document/11625509" target="_blank">Paper</a>]

The heart rate is regulated by the autonomic nervous system, but the regulating inputs cannot be measured directly: they have to be reconstructed, together with the hidden states of the model, from partial measurements.

We train a physics-informed neural estimator for this joint state and unknown-input estimation. To make sure the reconstruction is meaningful, we impose left-invertibility conditions, which guarantee that the unknown input can in principle be recovered from the outputs, directly in the training.

A longer journal version, which develops the general framework, is available on <a href="https://arxiv.org/abs/2606.03679" target="_blank">arXiv</a>.

<a class="back-to-blog" href="/blog/">← All posts</a>
