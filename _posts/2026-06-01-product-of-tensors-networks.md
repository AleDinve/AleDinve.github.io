---
title: "Describing networks with products of tensors"
date: 2026-06-01
permalink: /posts/2026/06/product-of-tensors/
kind: paper
image: /images/blog/tensor.svg
excerpt: "Our paper with Luca Chiantini and Sara Marziali, describing how signals spread in a network through a product of tensors, is out in Advances in Applied Mathematics."
tags:
  - tensor algebra
  - networks
---

<figure class="figure-side">
<img alt="A three-way tensor" src="/images/blog/tensor.svg">
<figcaption>Illustration: a tensor of order three, the basic object of the paper.</figcaption>
</figure>

Our paper <i>Product of tensors and description of networks</i>, with Luca Chiantini and Sara Marziali, is out in <em>Advances in Applied Mathematics</em>, volume 180! [<a href="https://doi.org/10.1016/j.aam.2026.103117" target="_blank">Paper</a>] [<a href="https://arxiv.org/abs/2402.06768" target="_blank">arXiv</a>]

We study how a signal is distributed across a network using the language of tensor algebra. Each node is described by an activation tensor, and the whole network by a total tensor.

Our main result is that the total tensor can be obtained by computing the Bhattacharya–Mesner Product (BMP) of the activation tensors, once they are suitably ordered and processed with two simple operations on the indices, which we call <i>blow</i> and <i>forget</i>. The BMP is an operation that takes <i>n</i> tensors of order <i>n</i>, and it generalizes the usual row-by-column product of two matrices.

The theory comes with Python code that checks it on examples.

<a class="back-to-blog" href="/blog/">← All posts</a>
