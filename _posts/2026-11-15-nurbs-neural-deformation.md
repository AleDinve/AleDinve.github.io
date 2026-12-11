---
title: "Optimizing industrial CAD geometries with neural deformation fields"
date: 2026-11-15   # check: day the paper came out online
permalink: /posts/2026/11/nurbs-neural-deformation/
kind: paper
image: /images/blog/nurbs.svg
excerpt: "Our paper in Computer Methods in Applied Mechanics and Engineering optimizes multi-patch NURBS geometries with a neural deformation field acting on their control points."
tags:
  - shape optimization
  - NURBS
  - scientific machine learning
---

<figure class="figure-side">
<img alt="A NURBS surface patch with control points" src="/images/blog/nurbs.svg">
<figcaption>Illustration: a NURBS surface patch and its control points, which our neural field moves.</figcaption>
</figure>

Our paper <i>Constraint-driven optimization and parametrization of industrial NURBS geometries via neural deformation field</i>, with F. Tamburlin, G. Canali, Nicola Demo, Andrea Mola and Gianluigi Rozza, is out in <em>Computer Methods in Applied Mechanics and Engineering</em>, volume 464! [<a href="https://doi.org/10.1016/j.cma.2026.119500" target="_blank">Paper</a>] [<a href="https://arxiv.org/abs/2606.07198" target="_blank">arXiv</a>]

Industrial geometries are designed in CAD software, where they are stored as patches of NURBS surfaces. Optimizing their shape usually means first choosing how they are allowed to deform, which is a delicate step.

We propose a differentiable, CAD-native framework in which a small neural network, a multi-layer perceptron, acts directly on the NURBS control points as a displacement field. This gives a compact description of the possible designs, keeps the patches connected, and lets the shape be morphed directly by physical and geometric constraints, without prescribing a deformation strategy in advance.

<a class="back-to-blog" href="/blog/">← All posts</a>
