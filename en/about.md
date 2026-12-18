---
title: "About #semanticClimate"
description: What we do, why we do what we do, how we do
layout: layouts/post.njk
hideTagsList: true
eleventyNavigation:
  key: About
  order: 2
---

## Making Scientific Knowledge Open, Accessible and Interconnected

**semanticClimate** (sC) is an international open-science initiative dedicated to liberating scientific knowledge through open-source software, semantic technologies and collaborative research.

Originally established as openVirus in March 2020, the initiative was co-founded by Dr. Gitanjali Yadav (BRIC-NIPGR, New Delhi, India) and Prof. Peter Murray-Rust (University of Cambridge, London, UK), with its first projects addressing COVID-19. It subsequently evolved into semanticClimate, expanding its focus to climate science, biodiversity, environmental research and scientific knowledge discovery.

Our vision is to transform scientific publications, reports and other documentary resources into structured, machine-readable and interconnected knowledge that can be discovered, explored and reused by everyone.

## Our Mission

Scientific knowledge is expanding rapidly, but much of it remains distributed across publications, reports, datasets and digital repositories.

We aim to bridge this gap by:

- Making scholarly scientific knowledge accessible and reusable.

- Developing open-source tools for scientific literature mining and knowledge extraction.

- Transforming unstructured documents into semantic resources and knowledge graphs.

- Connecting scientific concepts with open knowledge platforms such as Wikipedia and Wikidata.

- Supporting open science, reproducible research and knowledge equity.

- Reducing the knowledge divide between the Global North and Global South.

## Our Approach

We work through the development, application and dissemination of open-source software and open-data resources.

We are involved in making climate knowledge semantic and by semantic we mean there's a 
formal structure to the documents or other informations in which specific terms are linked to definitions particularly in Wikimedia such as Wikidata or Wikipedia. These documents are described as a [five-star document](https://en.wikipedia.org/wiki/Linked_data) in [Tim Berners-Lee's approach](https://en.wikipedia.org/wiki/Tim_Berners-Lee). That is it's open, it's semantic, and it can be embedded in the linked open data graph of the world of which Wikidata is the epitome with about 100 million nodes in that. 

Our approach combines:

- **Scientific Literature Mining:** Retrieving and organising open-access scientific publications.

- **Text Mining and Knowledge Extraction:** Identifying scientific concepts, terminology and relationships.

- **Semantic Enrichment:** Connecting concepts with definitions, external resources and supporting evidence.

- **Knowledge Graphs:** Representing relationships between scientific concepts and enabling knowledge discovery.

- **Open Knowledge Resources:** Developing encyclopedias, glossaries, dictionaries and machine-readable scientific documents.

We believe scientific documents should be more than readable text. They should be structured, semantic, traceable and reusable.

## Our Open-Source Toolkit

We develop reusable Python libraries and tools that support different stages of scientific knowledge extraction and organisation.

- **[pygetpapers](https://github.com/petermr/pygetpapers)** : Search and retrieve open-access scientific literature. it is used to query and analyse the current Open scientific literature in bulk. All material was automatically downloaded as JATS XML which are machine readable.  

- **[amilib](https://github.com/petermr/amilib)** : Document processing, conversion, annotation and semantic utilities.

- **[docanalysis](https://github.com/petermr/docanalysis)** : Scientific document analysis and information extraction. It is used for analyzing a collection of articles and extracting information like plant species, locations, chemical compounds, drugs, diseases etc. using dictionaries and these were written by two of our earliest interns. 
  
- **[txt2phrases](https://github.com/semanticClimate/txt2phrases)** : Document processing and keyphrase extraction.

- **[semantic_corpus](https://github.com/semanticClimate/semantic_corpus)** : Create and manage scientific literature corpora.

- **[encyclopedia](https://github.com/semanticClimate/encyclopedia)** : Develop structured knowledge resources enriched with open knowledge sources.

These tools can be combined into workflows that transform scientific literature into searchable corpora, semantic encyclopedias and interactive knowledge graphs.

![toolkits]({{ '/static/img/events_all/semantic_graph.png' | url }})

## Our Community and Collaboration

Since 2020, semanticClimate has provided a learning-by-doing environment for interns and early-career researchers, particularly in India. Through practical learning, collaborative projects and shared software development, contributors have helped build our tools and resources.

In 2026, we are entering a new phase, increasingly focused on an international, volunteer-led community.

We encourage contributors to develop their own ideas, lead small projects, improve our technology and participate in collaborative research and outreach.

Our activities include workshops, scientific conferences, open-source collaborations and publications. We have engaged with communities and events including FSCI, CODATA, Knowledge Graphs, NYIT and OKFN.

We welcome collaborations with universities, research institutions, non-profit organisations and open-science communities worldwide.

## Our Principles

Our work is guided by a commitment to:

- **Open Source and Open Data:** Sharing software and resources under open licences, including Apache 2.0 and CC BY where appropriate.

- **Reusability:** Building modular tools and libraries that others can independently use and extend.

- **Transparency:** Making methods, code, documentation and scientific sources accessible.

- **Evidence-based Knowledge:** Ensuring documentary content is semantic, traceable and properly sourced.

- **Responsible Technology:** Favouring reproducible computational approaches and avoiding unnecessary dependence on generative AI.

- **Knowledge Equity:** Encouraging participation and reducing barriers to scientific knowledge.

- **Collaborative Science:** Supporting contributions from researchers, students, volunteers and open-knowledge communities.


## Looking Ahead

After six years of developing open-source tools, resources and collaborative practices, semanticClimate is evolving towards a more distributed and volunteer-driven model.

Our ambition is to build an open ecosystem where individuals and organisations can use our toolkit, develop independent projects and contribute to shared scientific knowledge resources.

We believe that scientific knowledge should not remain locked in documents or isolated repositories. It should be open, connected, reusable and accessible to everyone.

**Our vision is simple: liberate scientific knowledge for the benefit of everyone.**

### semantic resources

Following resources have been generated by #semanticClimate using in house tools developed by the team to analyze climate reports and data.

![resources]({{ '/static/img/events_all/semantic_graph1.png' | url }})

### IPCC corpus: 

Analysis of 75 chapters of the UN Intergovernmental Panel on Climate Change. The raw material was automatically converted to semantic HTML and used to create Wikipedia-enhanced dictionaries (one per chapter). The dictionaries were used to search and index the UN IPCC corpus.

[semantic IPCC reports](https://github.com/petermr/amilib/tree/main/test/resources/ipcc/cleaned_content)

## Courses:

- ### [FSCI 2026](https://semanticclimate.github.io/p/en/past-events/FSCI2026/) 

- ### FSCI 2025: 

The three days course has been organized on the topic “AI — Assisted Literature Review on Open Access Repositories: Including Image and Object Detection”. 
  - [CLICK HERE to read in detail](https://semanticclimate.github.io/p/en/events/FSCI2025/)
  - [GitHub repository](https://github.com/semanticClimate/assisted-literature-review)

- ### [InCoB 2026](https://semanticclimate.github.io/p/en/events/InCoB2026/)

### sC tools and open literature: 

The semantic tools have been applied to do automated literature review in [many hands-on workshops](https://semanticclimate.github.io/p/en/events/) in India where people from various backgrounds have learned by doing. 

### Demonstration

- #### Creating machine readable corpus from open access repositories using semantic tool `pygetpapers`

![workflow]({{ '/static/img/events_all/corpus_workflow.png' | url }})

- #### Creating semantic encyclopedia 

A comprehensive toolset for extracting and analyzing keywords from scientific documents, with a focus on climate change research and IPCC reports.

It consists of two main subprojects that work together to process scientific documents and extract meaningful insights:

1. Keyword extraction
2. Encyclopedia

### [GitHub Repository](https://github.com/semanticClimate/encyclopedia)

### Workflow 

![workflow]({{ '/static/img/events_all/dict_sC.png' | url }})

## Connect with Us

- **Email:** [semanticclimate@gmail.com](semanticclimate@gmail.com)
- **GitHub:** [github.com/semanticClimate](https://github.com/semanticClimate)
- **Website:** [https://semanticclimate.github.io/p/en/](https://semanticclimate.github.io/p/en/)
- **LinkedIn:** [semanticClimate](https://www.linkedin.com/company/semanticclimate/)
- [**YouTube Channel**](https://www.youtube.com/channel/UCtsjF_DOMiCoZlZV3BzuAsg)
- **X:** @semanticClimate

Interested in contributing? Visit our [Volunteer/Intern page](https://semanticclimate.github.io/p/en/posts/volunteers-wanted/) to explore opportunities to collaborate with us.
