---
title: "A fractal frontier in deep information propagation"
date: 2026-10-01   # check: day the paper came out online
permalink: /posts/2026/10/fractal-frontier/
kind: paper
image: /images/blog/fractal-frontier.svg
excerpt: "Our Neural Networks paper shows that, in finite-width networks, the frontier between ordered and chaotic information propagation is fractal."
tags:
  - deep learning theory
  - information propagation
---

<figure class="figure-side">
<img alt="Two regions separated by a fractal boundary" src="/images/blog/fractal-frontier.svg">
<figcaption>Illustration: two regimes separated by a fractal frontier.</figcaption>
</figure>

Our paper <i>Revisiting deep information propagation: Fractal frontier and finite-size effects</i>, with Zhiyuan Hu, Leo Davy, Michael Unser, Gianluigi Rozza and Jonathan Dong, is out in <em>Neural Networks</em>, volume 202! [<a href="https://doi.org/10.1016/j.neunet.2026.109013" target="_blank">Paper</a>] [<a href="https://arxiv.org/abs/2508.03222" target="_blank">arXiv</a>]

Information propagation describes how the correlation between inputs evolves as they travel through the layers of a deep network. The classical theory uses mean-field arguments, which assume infinitely wide networks, and finds an ordered and a chaotic regime separated by a sharp "edge of chaos".

We study randomly initialized networks of finite width instead, and find that the frontier between the ordered and the chaotic regimes has a fractal structure. This complexity is intrinsic to the network dynamics: it does not depend on the input data or on training. The same behaviour appears in convolutional networks, which we analyse with Fourier-based structured transforms, and in the backward pass.

Our results also highlight the role of finite depth in the trade-off between separating inputs and being robust to perturbations.

<a class="back-to-blog" href="/blog/">← All posts</a>
