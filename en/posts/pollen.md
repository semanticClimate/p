---
title: FAIR Pollen data for Biodiversity Research
date: 2025-12-11
description: Enabling Knowledge Discovery through Linked and FAIR Pollen Data
image: /static/img/events2026/pollen_p3.png
author: Parth Kadam and Renu Kumari
tags:
  - semanticclimate
  - outreach
---

## Introduction

Pollen data provide valuable insights into plant diversity, vegetation composition, ecosystem dynamics and environmental changes across different spatial and temporal scales. As an important source of biological and environmental evidence, pollen information supports diverse research areas, including plant reproductive biology, palaeoecology, biodiversity assessment etc.

Pollen grains play a fundamental role in plant reproduction, agricultural productivity, and the maintenance of floral biodiversity. Their morphological characteristics, internal organisation, and physiological behaviour provide important insights into plant reproductive mechanisms. Understanding pollen development and germination requires investigating the dynamic cellular and structural changes that occur during these processes. Conventional pollen assessments commonly rely on germination assays and viability staining techniques to evaluate pollen quality and reproductive potential.

Beyond their biological significance, pollen records serve as valuable evidence for reconstructing past vegetation patterns, understanding ecosystem responses to environmental change, and investigating relationships between biodiversity and climate. However, the full research potential of pollen information depends on its accessibility, standardisation, interoperability, and long-term reusability.

Applying the FAIR (Findable, Accessible, Interoperable, and Reusable) data principles to pollen research offers an opportunity to address these challenges through standardised metadata, persistent identifiers, machine-readable data formats, controlled vocabularies, and interoperable data structures. Integrating open data practices with semantic interoperability and knowledge representation can further connect heterogeneous pollen datasets with complementary biodiversity and environmental information.

Developing FAIR pollen data resources can therefore contribute to a more connected, discoverable, and reusable biodiversity research ecosystem. Such resources can facilitate interdisciplinary data integration, support knowledge discovery, improve data reuse, and enable new opportunities for understanding biodiversity patterns, reconstructing environmental histories, and investigating ecosystem responses to climate change.

## Generating Quantitative Pollen Data Using Digital Holographic Microscopy

There is a need for non-invasive, label-free, and quantitative approaches to investigate the complex biophysical behaviour of pollen grains while preserving their natural physiological state. To address this, our ongoing research at the Biodiversity Informatics Lab, BRIC-NIPGR, explores the application of Digital Holographic Microscopy (DHM) for quantitative pollen analysis.

<table>
  <tr>
    <td>
      <img src='{{ "/static/img/events2026/pollen_p3.png" | url }}' width="500" height="300">
    </td>
  </tr>   
</table>


### From Optical Interference to Quantitative Biological Information

Digital Holographic Microscopy (DHM) is a label-free optical imaging technique that captures the interference patterns of light waves interacting with a biological sample. The resulting holograms are computationally reconstructed to retrieve quantitative phase information, generating phase maps that reveal variations in the optical path length across individual pollen grains.

From these phase maps a variety of descriptors including grain area, perimeter and statistical characteristics of the phase distribution can be extracted as quantitative pollen data. This creates an opportunity to move beyond qualitative visual observations towards reproducible quantitative descriptions of pollen.

This approach provides an opportunity to move beyond qualitative microscopic observations towards reproducible, quantitative, and potentially reusable pollen datasets, supporting further applications in plant reproductive biology, biodiversity research, and FAIR data development.

quantitative microscopy → structured pollen data → FAIR data resources → biodiversity knowledge integration

<table>
  <tr>
    <td>
      <img src='{{ "/static/img/events2026/pollen_p1.png" | url }}' width="500" height="300">
    </td>
  </tr>   
</table>


### Time-Resolved Characterisation of Pollen Germination Dynamics**

An important component of this research is the temporal observation and quantitative characterisation of individual pollen grains throughout the germination process. Using *Catharanthus roseus* as an initial experimental model, we have established a time-resolved imaging workflow to monitor individual pollen grains across successive stages of germination. This approach enables the investigation of dynamic changes in pollen morphology and quantitative phase characteristics over time, providing an opportunity to capture germination-related changes at the single-grain level.

The present investigation builds upon previous work from our laboratory, which demonstrated the potential of Digital Holographic Microscopy (DHM)-based quantitative phase measurements for pollen viability assessment in Lantana camara (Kumar et al., 2023).

We are further extending this approach to a range of horticultural and crop species to investigate its broader applicability. Working across different plant species introduces experimental challenges associated with species-specific in vitro germination requirements, incubation periods, pollen morphology, and sample stability during time-resolved observations.

Comparative investigations across diverse plant species are therefore essential to evaluate the robustness, reproducibility, and transferability of DHM-based pollen characterisation. Ultimately, this work aims to establish a versatile quantitative imaging framework for studying pollen viability and germination dynamics across different plant systems.

<table>
  <tr>
    <td>
      <img src='{{ "/static/img/events2026/pollen_p2.png" | url }}' width="500" height="300">
    </td>
  </tr>   
</table>

### FAIR pollen data

Each observation from our experiments can be associated with a taxonomic identity, collection information, experimental conditions, imaging parameters, reconstructed phase data and subsequent biological outcomes. However, without standardised organisation & metadata, these datasets can remain difficult to interpret, compare or reuse beyond the laboratory in which they were generated.

This is where the FAIR principles — Findable, Accessible, Interoperable and Reusable — become relevant.

We aim to develop a structured pollen-data resource that brings together all the information and could allow researchers to compare pollen characteristics across species, examine the influence of experimental conditions on germination, and potentially develop more novel computational approaches for identifying patterns in pollen morphology and behaviour.

Existing initiatives show the value of making pollen imaging data openly available. For instance, the 3D Pollen Project (Oliver J. Wilson, 2023) provides three-dimensional pollen resources for research and education, while a 2025 Scientific Data (Erb et al., 2025) publication released holographic and fluorescence measurements across 37 pollen species to support future identification and pollen monitoring research. 

The longer-term vision is to connect these different dimensions of pollen research through structured, machine-readable and reusable data. Standardised datasets could also provide a foundation for future computational analysis and AI-assisted approaches. 

### References

- Oliver J. Wilson (2023) The 3D Pollen Project: An open repository of three-dimensional data for outreach, education and research. Review of Palaeobotany and Palynology 312: 104860. [https://doi.org/10.1016/j.revpalbo.2023.104860](https://doi.org/10.1016/j.revpalbo.2023.104860)

- Erb S, Berne A, Clot B et al. (2025) Pollen holographic images and light-induced fluorescence measurements at the species level. Sci Data 12: 786. [https://doi.org/10.1038/s41597-025-05139-w](https://doi.org/10.1038/s41597-025-05139-w)

- Schneider CA, Rasband WS, & Eliceiri KW (2012) NIH Image to ImageJ: 25 years of image analysis. Nature Methods, 9(7), 671–675. doi:10.1038/nmeth.2089

#### Blog written by: 

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:20px;text-align:center;">

  <div>
    <img src='{{ "/static/img/events2026/Parth_pic.jpg" | url }}'
         alt="Mr. Parth Kadam"
         style="width:140px;height:140px;border-radius:50%;object-fit:cover;">
    <p><strong>Mr. Parth Kadam</strong><br>Intern at semanticClimate and affiliated with Bhaskaracharya College of Applied Sciences, University of Delhi</p>
  </div>

  <div>
    <img src='{{ "/static/img/events2026/Renu_pic_2.jpg" | url }}'
         alt="RK"
         style="width:140px;height:140px;border-radius:50%;object-fit:cover;">
    <p><strong>Dr. Renu Kumari</strong><br>#semanticClimate; BRIC-National Institute of Plant Genome Research (BRIC-NIPGR), New Delhi, India</p>
  </div>
</div>  

### Organizations We Thank

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:24px;text-align:center;align-items:start;">

  <div>
    <div style="height:120px;display:flex;align-items:center;justify-content:center;padding:12px;border:1px solid #e5e5e5;border-radius:10px;background:#fff;">
      <img src='{{ "/static/img/events2026/codata_logo.png" | url }}'
           alt="CODATA"
           style="max-width:100%;max-height:100%;object-fit:contain;">
    </div>
    <p>CODATA (Committee on Data of the International Science Council)</p>
  </div>

  <div>
    <div style="height:120px;display:flex;align-items:center;justify-content:center;padding:12px;border:1px solid #e5e5e5;border-radius:10px;background:#fff;">
      <img src='{{ "/static/img/events2026/semantic_logo.png" | url }}'
           alt="semanticClimate"
           style="max-width:100%;max-height:100%;object-fit:contain;">
    </div>
    <p>semanticClimate</p>
  </div>

  <div>
    <div style="height:120px;display:flex;align-items:center;justify-content:center;padding:12px;border:1px solid #e5e5e5;border-radius:10px;background:#fff;">
      <img src='{{ "/static/img/events2026/NIPGR-logo.png" | url }}'
           alt="BRIC-NIPGR"
           style="max-width:100%;max-height:100%;object-fit:contain;">
    </div>
    <p>BRIC- National Institute of Plant Genome Research (BRIC-NIPGR), India</p>
  </div>
</div>
