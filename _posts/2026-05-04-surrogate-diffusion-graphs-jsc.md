---
title: "Surrogate models for diffusion on graphs, now in the Journal of Scientific Computing"
date: 2026-05-04   # check: day the paper came out online
permalink: /posts/2026/05/surrogate-diffusion-graphs/
kind: paper
image: /images/blog/graph-diffusion.svg
excerpt: "Our paper with Kylian Ajavon and Simone Brugiapaglia on sparse polynomial surrogates for diffusion on graphs is published in the Journal of Scientific Computing."
tags:
  - sparse polynomials
  - graph diffusion
  - surrogate models
---

<figure class="figure-side">
<img alt="Heat diffusing across a graph with two communities" src="/images/blog/graph-diffusion.svg">
<figcaption>Illustration: diffusion on a graph with two communities, the setting of our surrogate models.</figcaption>
</figure>

Our paper <i>Surrogate models for diffusion on graphs via sparse polynomials</i>, with Kylian Ajavon and <a href="https://sites.google.com/view/paglia/home" target="_blank">Simone Brugiapaglia</a>, is now published in the <em>Journal of Scientific Computing</em>, volume 108! [<a href="https://doi.org/10.1007/s10915-026-03353-1" target="_blank">Paper</a>] [<a href="https://arxiv.org/abs/2502.06595" target="_blank">arXiv</a>]

Diffusion on graphs models how information flows through nodes and edges, with uses from social networks to epidemics, and diffusion kernels are increasingly popular in graph deep learning. Yet surrogate models for <em>parametric</em> diffusion on graphs had received little attention.

We build such surrogates with sparse polynomial approximation, using both least squares and compressed sensing, for graphs with community structure. The key theoretical ingredient is that the parameter-to-solution map is holomorphic, which gives convergence guarantees for both approaches. Experiments on synthetic graphs and real-world networks confirm the theory, including the Twitter interaction network of the 117th US Congress.

The approach is most useful when the diffusion coefficient changes in time, so that the full model needs a time-stepping solver.

<a class="back-to-blog" href="/blog/">← All posts</a>
