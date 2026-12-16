---
title: Research Assessment Intelligence & Semantic Extraction | RAISE
date: 2026-12-15
description: Transforming Institutional Annual Reports into Research Knowledge
image: /static/img/events2026/CODATA-tG_p1.png
author: Siddharth Tripathi and Renu Kumari  
tags:
  - semanticclimate
  - outreach
---

## Introduction

Institutional annual reports are valuable sources of information about an organisation's research activities, scientific achievements, infrastructure, funding, publications, collaborations and societal contributions. Universities and research institutions regularly produce these reports to document their progress, communicate achievements and provide an overview of their research landscape.

However, extracting meaningful information from these documents is not always straightforward. Annual reports frequently contain hundreds of pages of narrative text, complex tables, financial statements, scanned documents, figures and appendices. Information about a particular research project, its principal investigator, funding agency and resulting publications may be distributed across different sections or even different reporting years.

Conventional document search and basic Retrieval-Augmented Generation (RAG) systems can retrieve relevant passages, but they often struggle with complex document structures, exact numerical information and questions that require connecting evidence from distant sections.

For example, answering the question "*Which research projects received institutional funding, who led them*, and *what research infrastructure was acquired to support these activities?*" may require connecting information from project descriptions, financial statements and infrastructure reports.

How can we move beyond searching individual passages and enable systems to understand relationships across an entire institutional report?

<table>
  <tr>
    <td>
      <img src='{{ "/static/img/events2026/CODATA-tG_p1.png" | url }}' width="500" height="300">
    </td>
  </tr>   
</table>

To explore this challenge, semanticClimate is developing **RAISE (Research Assessment Intelligence & Semantic Extraction)**, an open-source GraphRAG pipeline designed to transform documents into searchable, structured and interconnected research knowledge.

RAISE combines document intelligence, semantic processing, knowledge graphs, hybrid information retrieval and evidence verification to support more reliable exploration of institutional information.

## Why Conventional RAG Is Not Enough

A conventional RAG pipeline typically divides documents into smaller text chunks, converts them into vector embeddings and retrieves semantically similar passages in response to a user query.

While this approach works well for many question-answering tasks, institutional annual reports introduce additional challenges.

**Loss of document structure:** Fixed-size chunking can separate table values from their column headings or split financial schedules across different chunks.

**Difficulty with exact information:** Dense vector embeddings are useful for conceptual similarity but may not reliably retrieve exact project identifiers, grant numbers, dates or monetary values.

**Disconnected evidence:** Information required to answer a complex question may be distributed across different pages, sections or documents.

**Incomplete relationship discovery:** Finding individual passages does not necessarily establish connections between researchers, projects, funding agencies, departments and institutional outputs.

**Unverified generated responses:** Language models may produce fluent answers containing unsupported figures, incorrect attributions or fabricated relationships.

RAISE addresses these limitations through a more comprehensive architecture in which document processing, knowledge representation, retrieval and answer verification are treated as interconnected stages.

## RAISE Architecture: From Document Ingestion to Evidence-Grounded Answers

<table>
  <tr>
    <td>
      <img src='{{ "/static/img/events2026/RAISE_p2.png" | url }}' width="500" height="300">
    </td>
  </tr>   
</table>

RAISE separates document ingestion from query execution through a modular backend architecture.

Its React 19 and TypeScript frontend communicates with a FastAPI backend through REST APIs and Server-Sent Events (SSE). The backend manages document processing, retrieval, graph storage, model inference and answer generation.

The architecture integrates several technologies:

- **PostgreSQL:** Persistent session and metadata storage.
- **Redis:** Caching and supporting application state.
- **ChromaDB:** Dense semantic vector storage and retrieval.
- **Neo4j:** Knowledge graph storage, with Kuzu as an embedded graph fallback.
- **LangGraph:** Stateful orchestration of the query-processing workflow.
- **Local and configurable language models:** Inference through vLLM or Ollama, with optional cloud model providers.

This separation allows the frontend to interact with a consistent API while backend components such as embedding models, rerankers and graph stores can be configured independently.

The RAISE pipeline operates through two major workflows: offline document ingestion and online query processing.

## How does RAISE work?

The pipeline brings together three major stages.

### 1.Intelligent document ingestion

RAISE processes PDF documents using tools such as Docling, PyMuPDF and EasyOCR. Its Graph-Guided Adaptive Hierarchical Chunking (GGAHC) approach organises document content while preserving structural relationships.

Tables, figures and related text are handled with attention to document structure. The extracted content is then indexed in three complementary systems:

- **ChromaDB:** semantic vector search.
- **BM25:** keyword-based retrieval.
- **Neo4j/Kuzu:** knowledge graph storage and relationship discovery.

### 2.Hybrid retrieval and multi-hop reasoning

When a user submits a query, RAISE combines semantic, lexical and graph-based retrieval. Reciprocal Rank Fusion (RRF) merges the results, followed by cross-encoder reranking to prioritise relevant evidence.

The LangGraph-based workflow supports different retrieval strategies, including multi-hop reasoning, community-based retrieval and Text-to-Cypher queries. This helps connect information distributed across different sections of a report.

### 3.Claim verification and evidence-grounded answers

RAISE includes a verification stage to reduce unsupported or inaccurate responses. It checks generated claims through numerical and OCR validation, lexical matching, entailment-based verification where available, and citation validation.

If the retrieved evidence is insufficient, the workflow can retry retrieval, provide an advisory warning or decline to produce an unsupported answer. Responses can include references to the relevant source pages.

### Why does this matter?

For institutional annual reports, RAISE offers a way to move beyond document-level search towards connected research information. It can help users explore questions such as:

- Which research projects are associated with a particular department?
- What funding and infrastructure support specific research activities?
- Which researchers, institutions and projects are connected?
- How can information distributed across different sections of a report be brought together?

These capabilities can support research assessment, institutional knowledge management and evidence-based analysis.

## Building open research knowledge

RAISE demonstrates how document processing, semantic technologies, knowledge graphs and hybrid retrieval can work together to make institutional information more accessible and useful.

By connecting information across documents and validating generated answers against source evidence, RAISE takes a step towards more transparent and reliable research knowledge discovery.

The broader vision aligns with semanticClimate's commitment to open-source tools that help transform scientific and institutional information into structured, reusable knowledge.

### [GitHub Repository](https://github.com/semanticClimate/RAISE)

### Blog written by: 

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:20px;text-align:center;">

  <div>
    <img src='{{ "/static/img/members/Siddharth.jpg" | url }}'
         alt="Mr. Siddharth Tripathi"
         style="width:140px;height:140px;border-radius:50%;object-fit:cover;">
    <p><strong>Mr. Siddharth Tripathi</strong><br>Intern at semanticClimate and affiliated with Punjab University, Chandigarh</p>
  </div>

  <div>
    <img src='{{ "/static/img/events2026/renu_p1.png" | url }}'
         alt="RK"
         style="width:140px;height:140px;border-radius:50%;object-fit:cover;">
    <p><strong>Dr. Renu Kumari</strong><br>#semanticClimate; BRIC-National Institute of Plant Genome Research (BRIC-NIPGR), New Delhi, India</p>
  </div>
</div>  

### Acknowledgements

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




