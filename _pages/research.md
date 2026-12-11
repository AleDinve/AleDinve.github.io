---
layout: archive
title: "Research"
permalink: /research/
author_profile: true
---

{% include base_path %}

<p class="page-intro">My research sits between learning theory and scientific computing. I study what neural networks, and graph neural networks in particular, can and cannot learn, and I use this understanding to build fast and reliable surrogate models for problems from physics, engineering and medicine.</p>

<nav class="topic-jump" aria-label="Research topics">
  <a href="#scientific-ml">Scientific ML</a>
  <a href="#deep-learning-foundations">Foundations of deep learning</a>
  <a href="#gnn-theory">Graph neural networks</a>
  <a href="#numerical-analysis">Splines &amp; boundary elements</a>
  <a href="#applications">Applications</a>
</nav>

<section class="research-topic" id="scientific-ml">
  <h2>⚙️ Scientific machine learning and surrogate modeling</h2>
  <div class="topic-body">
    <img class="topic-figure" src="/images/research/scientific-ml.svg" alt="Illustration of a triangular mesh carrying a smooth solution field" loading="lazy">
    <div class="topic-text">
      <p>Many problems in science and engineering require solving the same parametric model again and again. I develop surrogate models that make this fast while keeping control of accuracy: sparse polynomial approximations for diffusion on graphs, mesh-informed reduced order models for aneurysm rupture risk, neural deformation fields for the optimization of industrial NURBS geometries, and physics-informed neural networks that embed the governing equations, with applications ranging from spline parameterization of planar domains to power grids and cardiac dynamics.</p>
    </div>
  </div>
  <div class="topic-details">
    <p class="topic-meta"><b>Main collaborators:</b> G. Rozza, S. Brugiapaglia, K. Ajavon, N. Demo, A. Mola, P. C. Africa, T. M. Laleg-Kirati, S. N. Sadoun, A. Falini, F. Mazzia, G. Sansavini</p>
    <p class="topic-meta"><b>Related projects:</b> INdAM-GNCS Project 2025 “Modelli di ordine ridotto per problemi complessi di fluidodinamica computazionale” (coordinator: N. Tonicello)</p>
    <p class="topic-meta"><b>Related publications:</b></p>
    <ul class="topic-pubs">
      <li><a href="https://doi.org/10.1016/j.cma.2026.119500" target="_blank">Constraint-driven Optimization and Parametrization of Industrial NURBS Geometries via Neural Deformation Field</a> <span class="pub-venue">(Computer Methods in Applied Mechanics and Engineering, 2026)</span></li>
      <li><a href="https://doi.org/10.1007/s10915-026-03353-1" target="_blank">Surrogate models for Diffusion on Graphs via Sparse Polynomials</a> <span class="pub-venue">(Journal of Scientific Computing, 2026)</span></li>
      <li><a href="https://ieeexplore.ieee.org/abstract/document/11625509" target="_blank">Physics-Informed Neural Estimation of State and Unknown Input in Autonomic Cardiac Dynamics with Left-Invertibility Constraints</a> <span class="pub-venue">(European Control Conference, 2026)</span></li>
      <li><a href="https://doi.org/10.1016/j.cam.2025.116727" target="_blank">Mesh-Informed Reduced Order Models for Aneurysm Rupture Risk Prediction</a> <span class="pub-venue">(Journal of Computational and Applied Mathematics, 2025)</span></li>
      <li><a href="https://doi.org/10.3390/math11102406" target="_blank">Splines Parameterization of Planar Domains by Physics-Informed Neural Networks</a> <span class="pub-venue">(Mathematics, 2022)</span></li>
      <li>Physics-Informed Graph Neural Networks for Robust AC-Optimal Power Flow <span class="pub-venue">(2026)</span> <span class="badge">Under review</span></li>
      <li>State and Unknown Input Estimation using a Left-Invertibility Constrained Neural Estimator in Delayed Autonomic Cardiac Dynamics <span class="pub-venue">(IFAC World Congress, 2026)</span> <span class="badge">Accepted</span></li>
    </ul>
  </div>
</section>
<section class="research-topic" id="deep-learning-foundations">
  <h2>🧠 Mathematical foundations of deep learning</h2>
  <div class="topic-body">
    <img class="topic-figure" src="/images/research/deep-learning-foundations.svg" alt="Illustration of two regimes separated by a fractal boundary" loading="lazy">
    <div class="topic-text">
      <p>I am interested in why deep networks behave the way they do. I have worked on how information propagates through deep and recurrent architectures, where the frontier between different regimes turns out to be fractal; on describing loss surfaces and training dynamics with tools from topology, such as Betti numbers and persistent homology; and on the link between the task vectors used in model merging and gradient descent.</p>
    </div>
  </div>
  <div class="topic-details">
    <p class="topic-meta"><b>Main collaborators:</b> J. Dong, M. Unser, G. Rozza, M. S. Bucarelli, F. Silvestri, E. Rodolà, M. Bianchini, F. Scarselli</p>
    <p class="topic-meta"><b>Related publications:</b></p>
    <ul class="topic-pubs">
      <li><a href="https://doi.org/10.1016/j.neunet.2026.109013" target="_blank">Revisiting Deep Information Propagation: Fractal Frontier and Finite-size Effects</a> <span class="pub-venue">(Neural Networks, 2026)</span></li>
      <li><a href="https://proceedings.mlr.press/v322/zhou26a.html" target="_blank">On Task Vectors and Gradients</a> <span class="pub-venue">(UniReps Workshop, PMLR, 2026)</span></li>
      <li><a href="https://doi.org/10.1016/j.neucom.2025.131976" target="_blank">Training Dynamics of GANs Through the Lens of Persistent Homology</a> <span class="pub-venue">(Neurocomputing, 2025)</span></li>
      <li><a href="https://doi.org/10.1016/j.neucom.2024.128679" target="_blank">Comparison of Reservoir Computing topologies using the Recurrent Kernel approach</a> <span class="pub-venue">(Neurocomputing, 2024)</span></li>
      <li><a href="https://doi.org/10.1016/j.neunet.2024.106465" target="_blank">A topological description of loss surfaces based on Betti Numbers</a> <span class="pub-venue">(Neural Networks, 2024)</span></li>
    </ul>
  </div>
</section>
<section class="research-topic" id="gnn-theory">
  <h2>🕸️ Theory of graph neural networks</h2>
  <div class="topic-body">
    <img class="topic-figure" src="/images/research/gnn-theory.svg" alt="Illustration of a graph whose central node aggregates messages from its neighbours" loading="lazy">
    <div class="topic-text">
      <p>Graph neural networks learn from data shaped like networks, such as molecules, meshes or power grids. I study their theoretical properties: which functions on graphs they can approximate, how their expressive power compares with the Weisfeiler–Lehman test (also on attributed and dynamic graphs), how complex they are as measured by the VC dimension, and where their ability to generalize breaks down. This was the topic of my PhD thesis.</p>
    </div>
  </div>
  <div class="topic-details">
    <p class="topic-meta"><b>Main collaborators:</b> M. Bianchini, F. Scarselli, M. L. Sampoli, S. Brugiapaglia, M. Ravanelli</p>
    <p class="topic-meta"><b>Related publications:</b></p>
    <ul class="topic-pubs">
      <li><a href="https://doi.org/10.1016/j.neunet.2024.106924" target="_blank">VC dimension of Graph Neural Networks with Pfaffian activation functions</a> <span class="pub-venue">(Neural Networks, 2024)</span></li>
      <li><a href="https://doi.org/10.1016/j.neunet.2024.106793" target="_blank">Generalization Limits of Graph Neural Networks in Identity Effects Learning</a> <span class="pub-venue">(Neural Networks, 2024)</span></li>
      <li><a href="https://doi.org/10.1007/s00500-024-09676-1" target="_blank">On the approximation capability of GNNs in node classification/regression tasks</a> <span class="pub-venue">(Soft Computing, 2024)</span></li>
      <li><a href="https://doi.org/10.1016/j.neunet.2024.106213" target="_blank">Weisfeiler–Lehman goes dynamic: An analysis of the expressive power of graph neural networks for attributed and dynamic graphs</a> <span class="pub-venue">(Neural Networks, 2024)</span></li>
      <li><a href="https://hdl.handle.net/11365/1259294" target="_blank">Theoretical properties of Graph Neural Networks</a> <span class="pub-venue">(PhD thesis, University of Siena, 2024)</span></li>
    </ul>
  </div>
</section>
<section class="research-topic" id="numerical-analysis">
  <h2>📐 Splines, boundary elements and tensors</h2>
  <div class="topic-body">
    <img class="topic-figure" src="/images/research/numerical-analysis.svg" alt="Illustration of a hierarchical matrix block partition next to a spline curve" loading="lazy">
    <div class="topic-text">
      <p>I work on questions in numerical analysis and approximation theory: fast solvers for boundary element methods, using hierarchical matrices for 3D Helmholtz problems in the isogeometric setting; geometric interpolation with splines, such as planar Hermite quintic curves with a prescribed arc length; and tensor-based descriptions of networks.</p>
    </div>
  </div>
  <div class="topic-details">
    <p class="topic-meta"><b>Main collaborators:</b> M. L. Sampoli, A. Sestini, L. Desiderio, F. Pelosi, D. Bagno, L. Chiantini, S. Marziali</p>
    <p class="topic-meta"><b>Related projects:</b> INdAM-GNCS Project 2026 “Quasi-Interpolazione Spline: a smooth joint per modelli differenziali, integrali e geometrici” (coordinator: A. Falini); INdAM-GNCS Project 2022 “Verso nuove frontiere dell’analisi isogeometrica” (coordinator: F. Pelosi)</p>
    <p class="topic-meta"><b>Related publications:</b></p>
    <ul class="topic-pubs">
      <li><a href="https://doi.org/10.1016/j.amc.2026.130264" target="_blank">Planar Hermite quintic interpolants with prescribed arc length</a> <span class="pub-venue">(Applied Mathematics and Computation, 2026)</span></li>
      <li><a href="https://doi.org/10.1016/j.aam.2026.103117" target="_blank">Product Of Tensors and Description of Networks</a> <span class="pub-venue">(Advances in Applied Mathematics, 2026)</span></li>
      <li><a href="https://doi.org/10.1007/s00366-025-02144-w" target="_blank">Hierarchical matrices for 3D Helmholtz problems in the multi-patch IgA-BEM setting</a> <span class="pub-venue">(Engineering with Computers, 2025)</span></li>
    </ul>
  </div>
</section>
<section class="research-topic research-topic--compact" id="applications">
  <h2>🩺 Other applications</h2>
  <div class="topic-details">
    <p>I enjoy bringing these tools to problems from other fields, from medicine to sport.</p>
    <ul class="topic-pubs">
      <li><a href="https://arxiv.org/abs/2605.25696" target="_blank">Evaluating passing decision-making in professional football: An enhanced MPNN approach to Receiver Selection</a> <span class="pub-venue">(2026)</span> <span class="badge">Under review</span></li>
      <li><a href="https://doi.org/10.1007/978-3-031-58094-9_5" target="_blank">Diagnostic Enface Imaging of Retinal Vascularization: Topological Reconstruction and Intersection Identification</a> <span class="pub-venue">(ADM 2023, Springer, 2024)</span></li>
      <li><a href="https://doi.org/10.3390/math9222952" target="_blank">Visual Sequential Search Test Analysis: An Algorithmic Approach</a> <span class="pub-venue">(Mathematics, 2021)</span></li>
    </ul>
  </div>
</section>

<p class="page-intro">For the complete list, see <a href="/publications/">Publications</a>.</p>
