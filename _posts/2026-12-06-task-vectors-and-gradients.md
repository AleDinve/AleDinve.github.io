---
title: "On Task Vectors and Gradients, now in PMLR"
date: 2026-12-06
permalink: /posts/2026/12/task-vectors-and-gradients/
kind: paper
image: /images/blog/task-vectors.svg
excerpt: "Our paper on why task arithmetic works is out in the Proceedings of UniReps (PMLR, volume 322)."
tags:
  - model merging
  - task arithmetic
---

<figure class="figure-side">
<img alt="Task vectors adding up to one step" src="/images/blog/task-vectors.svg">
<figcaption>Illustration: adding several task vectors (solid) behaves like one combined step (dashed).</figcaption>
</figure>

Our paper <i>On Task Vectors and Gradients</i>, with Luca Zhou, Daniele Solombrino, Donato Crisostomi, Maria Sofia Bucarelli, Fabrizio Silvestri and Emanuele Rodolà, is now published in the <a href="https://proceedings.mlr.press/v322/zhou26a.html" target="_blank">Proceedings of UniReps</a> (PMLR, volume 322), after being presented at the UniReps workshop at NeurIPS 2025. [<a href="https://arxiv.org/abs/2508.16082" target="_blank">arXiv</a>]

Task arithmetic merges models by adding up "task vectors", the differences between fine-tuned and pre-trained weights. It works surprisingly well, but it was not clear why.

We connect task vectors to gradient descent: a task vector obtained after one epoch of fine-tuning corresponds to a scaled negative gradient of that task's loss, so summing task vectors behaves like a single gradient step on the combined multitask loss. We also observe that the first steps of fine-tuning largely determine where the model ends up.

<a class="back-to-blog" href="/blog/">← All posts</a>
