---
title: Event Highlights
date: 2024-02-29
description: images from the events 
author: RK
summary: A glimpse of events, hackathon and outreach 
hide: true
tags:
  - hackathon
---

<div class="event-gallery">
<style>
.event-gallery { --eg-accent: #1b7f5c; --eg-border: rgba(128,128,128,.25); --eg-muted: rgba(128,128,128,.9); margin: 1.5rem 0; }
.event-gallery .eg-intro { font-size: 1.05rem; line-height: 1.6; padding: 1rem 1.25rem; border-left: 4px solid var(--eg-accent); background: rgba(27,127,92,.07); border-radius: 0 8px 8px 0; margin-bottom: 1.75rem; }
.event-gallery .eg-toolbar { display: flex; align-items: center; gap: .75rem; margin-bottom: 2rem; }
.event-gallery .eg-toolbar[hidden] { display: none; }
.event-gallery .eg-toolbar label { font-weight: 600; }
.event-gallery .eg-toolbar select { font: inherit; min-width: 9rem; padding: .5rem 1rem; border-radius: 10px; border: 1px solid var(--eg-border); background: Canvas; color: CanvasText; cursor: pointer; }
.event-gallery .eg-toolbar select:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 2px; }
.event-gallery .eg-year { margin-bottom: 3rem; }
.event-gallery .eg-year[hidden] { display: none; }
.event-gallery .eg-year > h2 { display: inline-block; margin: 0 0 1.25rem; padding: 0 0 .3rem; font-size: 1.8rem; border: 0; border-bottom: 3px solid var(--eg-accent); }
.event-gallery .eg-carousel { position: relative; }
.event-gallery .eg-track { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scroll-behavior: smooth; scrollbar-width: none; border: 1px solid var(--eg-border); border-radius: 14px; box-shadow: 0 2px 10px rgba(0,0,0,.08); }
.event-gallery .eg-track::-webkit-scrollbar { display: none; }
.event-gallery .eg-slide { flex: 0 0 100%; scroll-snap-align: center; margin: 0; }
.event-gallery .eg-slide img { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: contain; background: rgba(128,128,128,.12); cursor: zoom-in; }
.event-gallery .eg-slide figcaption { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; padding: .75rem 1rem; border-top: 1px solid var(--eg-border); font-size: .95rem; }
.event-gallery .eg-badge { font-size: .8rem; padding: .15rem .65rem; border-radius: 999px; border: 1px solid var(--eg-border); color: var(--eg-muted); white-space: nowrap; }
.event-gallery .eg-badge.eg-date { background: var(--eg-accent); border-color: var(--eg-accent); color: #fff; }
.event-gallery .eg-btn { position: absolute; top: 40%; transform: translateY(-50%); width: 38px; height: 38px; padding: 0; border: 0; border-radius: 50%; background: rgba(0,0,0,.55); color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background .2s, opacity .2s; }
.event-gallery .eg-btn:hover, .event-gallery .eg-btn:focus-visible { background: var(--eg-accent); }
.event-gallery .eg-btn:disabled { opacity: .25; pointer-events: none; }
.event-gallery .eg-prev { left: .75rem; }
.event-gallery .eg-next { right: .75rem; }
.event-gallery .eg-count { position: absolute; top: .75rem; right: .75rem; font-size: .8rem; padding: .15rem .65rem; border-radius: 999px; background: rgba(0,0,0,.55); color: #fff; }
.event-gallery:not(.eg-ready) .eg-btn, .event-gallery:not(.eg-ready) .eg-count { display: none; }
.event-gallery .eg-single .eg-btn { display: none; }
.event-gallery .eg-lightbox { border: 0; padding: 0; background: transparent; max-width: 95vw; max-height: 95vh; }
.event-gallery .eg-lightbox::backdrop { background: rgba(0,0,0,.85); }
.event-gallery .eg-lightbox img { max-width: 95vw; max-height: 90vh; border-radius: 8px; display: block; margin: auto; }
.event-gallery .eg-head { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; margin-bottom: .85rem; }
.event-gallery .eg-head strong { flex: 1 0 100%; font-size: 1.25rem; line-height: 1.3; }
.event-gallery .eg-headed .eg-slide figcaption { display: none; }
.event-gallery .eg-headed .eg-btn { top: 50%; }
.event-gallery .eg-more { margin-left: auto; font-size: .85rem; font-weight: 600; color: var(--eg-accent); text-decoration: none; white-space: nowrap; }
.event-gallery .eg-more:hover { text-decoration: underline; }
.event-gallery .eg-event { margin-bottom: 2.5rem; }
@media (max-width: 600px) { .event-gallery .eg-slide img { aspect-ratio: 4 / 3; } .event-gallery .eg-btn { width: 34px; height: 34px; top: 36%; } }
</style>
<p class="eg-intro">This page showcases images from various events in which <strong>semanticClimate</strong> has either participated or organized.</p>
<div class="eg-toolbar" hidden>
<label for="eg-year-select">Year</label>
<select id="eg-year-select" class="eg-year-select"></select>
</div>
<section class="eg-year" data-year="2026">
<h2>2026</h2>
<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="National Climate Conclave 2026 pictures">
<figure class="eg-slide"><img loading="lazy" alt="National Climate Conclave 2026 audience" src='{{ "/static/img/events2026/ncc2026_p1.png" | url }}'><figcaption><strong>National Climate Conclave 2026 : From Dialogue to Implementation</strong><span class="eg-badge eg-date">26 – 27 November, 2026</span><span class="eg-badge">The Leela Palace, New Delhi</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/NCC2026_report/" target="_blank" rel="noopener">Read more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="National Climate Conclave 2026 session" src='{{ "/static/img/events2026/ncc2026_p2.jpg" | url }}'><figcaption><strong>National Climate Conclave 2026 : From Dialogue to Implementation</strong><span class="eg-badge eg-date">26 – 27 November, 2026</span><span class="eg-badge">The Leela Palace, New Delhi</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/NCC2026_report/" target="_blank" rel="noopener">Read more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="National Climate Conclave 2026 audience" src='{{ "/static/img/events2026/ncc2026_p3.jpg" | url }}'><figcaption><strong>National Climate Conclave 2026 : From Dialogue to Implementation</strong><span class="eg-badge eg-date">26 – 27 November, 2026</span><span class="eg-badge">The Leela Palace, New Delhi</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/NCC2026_report/" target="_blank" rel="noopener">Read more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="National Climate Conclave 2026 audience" src='{{ "/static/img/events2026/ncc2026_p4.jpg" | url }}'><figcaption><strong>National Climate Conclave 2026 : From Dialogue to Implementation</strong><span class="eg-badge eg-date">26 – 27 November, 2026</span><span class="eg-badge">The Leela Palace, New Delhi</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/NCC2026_report/" target="_blank" rel="noopener">Read more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="National Climate Conclave 2026 audience" src='{{ "/static/img/events2026/ncc2026_p5.jpg" | url }}'><figcaption><strong>National Climate Conclave 2026 : From Dialogue to Implementation</strong><span class="eg-badge eg-date">26 – 27 November, 2026</span><span class="eg-badge">The Leela Palace, New Delhi</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/NCC2026_report/" target="_blank" rel="noopener">Read more →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="Second event pictures">
<figure class="eg-slide"><img loading="lazy" alt="InCoB 2026" src='{{ "/static/img/events2026/InCoB2026_pic1.jpg" | url }}'><figcaption><strong>InCoB-ISCB-APAC 2026</strong><span class="eg-badge eg-date">14 – 17 September, 2026</span><span class="eg-badge">Penang, Malaysia</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/events/InCoB2026/" target="_blank" rel="noopener">Read more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="InCoB 2026" src='{{ "/static/img/events2026/InCoB2026_pic8.jpg" | url }}'><figcaption><strong>InCoB-ISCB-APAC 2026</strong><span class="eg-badge eg-date">14 – 17 September, 2026</span><span class="eg-badge">Penang, Malaysia</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/events/InCoB2026/" target="_blank" rel="noopener">Read more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="InCoB 2026" src='{{ "/static/img/events2026/InCoB2026_pic3.jpg" | url }}'><figcaption><strong>InCoB-ISCB-APAC 2026</strong><span class="eg-badge eg-date">14 – 17 September, 2026</span><span class="eg-badge">Penang, Malaysia</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/events/InCoB2026/" target="_blank" rel="noopener">Read more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="InCoB 2026" src='{{ "/static/img/events2026/InCoB2026_pic4.jpg" | url }}'><figcaption><strong>InCoB-ISCB-APAC 2026</strong><span class="eg-badge eg-date">14 – 17 September, 2026</span><span class="eg-badge">Penang, Malaysia</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/events/InCoB2026/" target="_blank" rel="noopener">Read more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="InCoB 2026" src='{{ "/static/img/events2026/InCoB2026_pic5.jpg" | url }}'><figcaption><strong>InCoB-ISCB-APAC 2026</strong><span class="eg-badge eg-date">14 – 17 September, 2026</span><span class="eg-badge">Penang, Malaysia</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/events/InCoB2026/" target="_blank" rel="noopener">Read more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="InCoB 2026" src='{{ "/static/img/events2026/InCoB2026_pic7.jpg" | url }}'><figcaption><strong>InCoB-ISCB-APAC 2026</strong><span class="eg-badge eg-date">14 – 17 September, 2026</span><span class="eg-badge">Penang, Malaysia</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/events/InCoB2026/" target="_blank" rel="noopener">Read more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="InCoB 2026" src='{{ "/static/img/events2026/InCoB2026_pic2.jpg" | url }}'><figcaption><strong>InCoB-ISCB-APAC 2026</strong><span class="eg-badge eg-date">14 – 17 September, 2026</span><span class="eg-badge">Penang, Malaysia</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/events/InCoB2026/" target="_blank" rel="noopener">Read more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="InCoB 2026" src='{{ "/static/img/events2026/InCoB2026_pic9.jpg" | url }}'><figcaption><strong>InCoB-ISCB-APAC 2026</strong><span class="eg-badge eg-date">14 – 17 September, 2026</span><span class="eg-badge">Penang, Malaysia</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/events/InCoB2026/" target="_blank" rel="noopener">Read more →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="Second event pictures">
<figure class="eg-slide"><img loading="lazy" alt="FSCI 2026" src='{{ "/static/img/events2026/plenary_session4.png" | url }}'><figcaption><strong>FSCI 2026 | E01_AI-Assisted Literature Review</strong><span class="eg-badge eg-date">27 – 31 July, 2026</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/FSCI2026/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="FSCI 2026" src='{{ "/static/img/events2026/plenary_session1.png" | url }}'><figcaption><strong>FSCI 2026 | E01_AI-Assisted Literature Review</strong><span class="eg-badge eg-date">27 – 31 July, 2026</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/FSCI2026/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="FSCI 2026" src='{{ "/static/img/events2026/plenary_session2.png" | url }}'><figcaption><strong>FSCI 2026 | E01_AI-Assisted Literature Review</strong><span class="eg-badge eg-date">27 – 31 July, 2026</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/FSCI2026/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="FSCI 2026" src='{{ "/static/img/events2026/plenary_session3.png" | url }}'><figcaption><strong>FSCI 2026 | E01_AI-Assisted Literature Review</strong><span class="eg-badge eg-date">27 – 31 July, 2026</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/FSCI2026/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="Second event pictures">
<figure class="eg-slide"><img loading="lazy" alt="CODATA-PLAZI 2026" src='{{ "/static/img/events2026/day1_inaug1.png" | url }}'><figcaption><strong>CODATA India Workshop on Liberation, Extraction & Reuse of Data</strong><span class="eg-badge eg-date">24 - 27 March, 2026</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/biodiv2026_pics/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="CODATA-PLAZI 2026" src='{{ "/static/img/events2026/day1_inaug2.png" | url }}'><figcaption><strong>CODATA India Workshop on Liberation, Extraction & Reuse of Data</strong><span class="eg-badge eg-date">24 - 27 March, 2026</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/biodiv2026_pics/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="CODATA-PLAZI 2026" src='{{ "/static/img/events2026/day1_inaug3.png" | url }}'><figcaption><strong>CODATA India Workshop on Liberation, Extraction & Reuse of Data</strong><span class="eg-badge eg-date">24 - 27 March, 2026</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/biodiv2026_pics/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="CODATA-PLAZI 2026" src='{{ "/static/img/events2026/biodiv_p1.png" | url }}'><figcaption><strong>CODATA India Workshop on Liberation, Extraction & Reuse of Data</strong><span class="eg-badge eg-date">24 - 27 March, 2026</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/biodiv2026_pics/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="CODATA-PLAZI 2026" src='{{ "/static/img/events2026/biodiv_p5.png" | url }}'><figcaption><strong>CODATA India Workshop on Liberation, Extraction & Reuse of Data</strong><span class="eg-badge eg-date">24 - 27 March, 2026</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/biodiv2026_pics/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="CODATA-PLAZI 2026" src='{{ "/static/img/events2026/biodiv_p10.png" | url }}'><figcaption><strong>CODATA India Workshop on Liberation, Extraction & Reuse of Data</strong><span class="eg-badge eg-date">24 - 27 March, 2026</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/biodiv2026_pics/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="CODATA-PLAZI 2026" src='{{ "/static/img/events2026/biodiv_p16.png" | url }}'><figcaption><strong>CODATA India Workshop on Liberation, Extraction & Reuse of Data</strong><span class="eg-badge eg-date">24 - 27 March, 2026</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/biodiv2026_pics/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="CODATA-PLAZI 2026" src='{{ "/static/img/events2026/biodiv_p17.png" | url }}'><figcaption><strong>CODATA India Workshop on Liberation, Extraction & Reuse of Data</strong><span class="eg-badge eg-date">24 - 27 March, 2026</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/biodiv2026_pics/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="Second event pictures">
<figure class="eg-slide"><img loading="lazy" alt="Structural Biology 2026" src='{{ "/static/img/events2026/Jan28_w1.png" | url }}'><figcaption><strong>FAIR and Reproducible Structural Biology</strong><span class="eg-badge eg-date">28 January, 2026</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/bioAIJan2026_pics/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Structural Biology 2026" src='{{ "/static/img/events2026/Jan28_w2.png" | url }}'><figcaption><strong>FAIR and Reproducible Structural Biology</strong><span class="eg-badge eg-date">28 January, 2026</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/bioAIJan2026_pics/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Structural Biology 2026" src='{{ "/static/img/events2026/Jan28_w3.png" | url }}'><figcaption><strong>FAIR and Reproducible Structural Biology</strong><span class="eg-badge eg-date">28 January, 2026</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/bioAIJan2026_pics/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="Second event pictures">
<figure class="eg-slide"><img loading="lazy" alt="BIF-DD-2026" src='{{ "/static/img/events_all/ACBR_ALR-1.jpg" | url }}'><figcaption><strong>13th Workshop on Bioinformatics and Drug Design | BIF-DD-2026</strong><span class="eg-badge eg-date">16 January, 2026</span><span class="eg-badge">ACBR, University of Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/ACBR_event/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="BIF-DD-2026" src='{{ "/static/img/events_all/ACBR_ALR-2.jpg" | url }}'><figcaption><strong>13th Workshop on Bioinformatics and Drug Design | BIF-DD-2026</strong><span class="eg-badge eg-date">16 January, 2026</span><span class="eg-badge">ACBR, University of Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/ACBR_event/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="BIF-DD-2026" src='{{ "/static/img/events_all/ACBR_ALR-10.jpg" | url }}'><figcaption><strong>13th Workshop on Bioinformatics and Drug Design | BIF-DD-2026</strong><span class="eg-badge eg-date">16 January, 2026</span><span class="eg-badge">ACBR, University of Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/ACBR_event/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="BIF-DD-2026" src='{{ "/static/img/events_all/ACBR_ALR-11.jpg" | url }}'><figcaption><strong>13th Workshop on Bioinformatics and Drug Design | BIF-DD-2026</strong><span class="eg-badge eg-date">16 January, 2026</span><span class="eg-badge">ACBR, University of Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/ACBR_event/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="BIF-DD-2026" src='{{ "/static/img/events_all/ACBR_ALR-12.jpg" | url }}'><figcaption><strong>13th Workshop on Bioinformatics and Drug Design | BIF-DD-2026</strong><span class="eg-badge eg-date">16 January, 2026</span><span class="eg-badge">ACBR, University of Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/ACBR_event/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="BIF-DD-2026" src='{{ "/static/img/events_all/ACBR_ALR-14.jpg" | url }}'><figcaption><strong>13th Workshop on Bioinformatics and Drug Design | BIF-DD-2026</strong><span class="eg-badge eg-date">16 January, 2026</span><span class="eg-badge">ACBR, University of Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/ACBR_event/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="BIF-DD-2026" src='{{ "/static/img/events_all/ACBR_ALR-15.jpg" | url }}'><figcaption><strong>13th Workshop on Bioinformatics and Drug Design | BIF-DD-2026</strong><span class="eg-badge eg-date">16 January, 2026</span><span class="eg-badge">ACBR, University of Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/ACBR_event/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>
</section>

<section class="eg-year" data-year="2025">
<h2>2025</h2>
<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="OAW 2025 pictures">
<figure class="eg-slide"><img loading="lazy" alt="OAW 2025" src='{{ "/static/img/events_all/Oct24_p1.jpg" | url }}'><figcaption><strong>Open Access Week 2025 | Introduction and demonstration of tool for corpus creation</strong><span class="eg-badge eg-date">20 - 26 October, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/oaw2025/" target="_blank" rel="noopener">Read about event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="OAW 2025" src='{{ "/static/img/events_all/Oct24_p2.jpg" | url }}'><figcaption><strong>Open Access Week 2025 | Introduction and demonstration of tool for corpus creation</strong><span class="eg-badge eg-date">20 - 26 October, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/oaw2025/" target="_blank" rel="noopener">Read about event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="OAW 2025" src='{{ "/static/img/events_all/Oct24_p4.jpg" | url }}'><figcaption><strong>Open Access Week 2025 | Introduction and demonstration of tool for corpus creation</strong><span class="eg-badge eg-date">20 - 26 October, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/oaw2025/" target="_blank" rel="noopener">Read about event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="OAW 2025" src='{{ "/static/img/events_all/Oct24_p6.jpg" | url }}'><figcaption><strong>Open Access Week 2025 | Introduction and demonstration of tool for corpus creation</strong><span class="eg-badge eg-date">20 - 26 October, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/oaw2025/" target="_blank" rel="noopener">Read about event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="OAW 2025" src='{{ "/static/img/events_all/Oct24_p7.jpg" | url }}'><figcaption><strong>Open Access Week 2025 | Introduction and demonstration of tool for corpus creation</strong><span class="eg-badge eg-date">20 - 26 October, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/oaw2025/" target="_blank" rel="noopener">Read about event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="OAW 2025" src='{{ "/static/img/events_all/Oct24_p8.jpg" | url }}'><figcaption><strong>Open Access Week 2025 | Introduction and demonstration of tool for corpus creation</strong><span class="eg-badge eg-date">20 - 26 October, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/oaw2025/" target="_blank" rel="noopener">Read about event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="OAW 2025" src='{{ "/static/img/events_all/Oct24_p9.jpg" | url }}'><figcaption><strong>Open Access Week 2025 | Introduction and demonstration of tool for corpus creation</strong><span class="eg-badge eg-date">20 - 26 October, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/oaw2025/" target="_blank" rel="noopener">Read about event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="OAW 2025" src='{{ "/static/img/events_all/Oct24_p10.jpg" | url }}'><figcaption><strong>Open Access Week 2025 | Introduction and demonstration of tool for corpus creation</strong><span class="eg-badge eg-date">20 - 26 October, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/oaw2025/" target="_blank" rel="noopener">Read about event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="OAW 2025" src='{{ "/static/img/events_all/Oct24_p11.jpg" | url }}'><figcaption><strong>Open Access Week 2025 | Introduction and demonstration of tool for corpus creation</strong><span class="eg-badge eg-date">20 - 26 October, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/oaw2025/" target="_blank" rel="noopener">Read about event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="OAW 2025" src='{{ "/static/img/events_all/p1_oaw25.jpg" | url }}'><figcaption><strong>Open Access Week 2025 | Introduction and demonstration of tool for corpus creation</strong><span class="eg-badge eg-date">20 - 26 October, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/oaw2025/" target="_blank" rel="noopener">Read about event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="OAW 2025" src='{{ "/static/img/events_all/p2_oaw25.jpg" | url }}'><figcaption><strong>Open Access Week 2025 | Introduction and demonstration of tool for corpus creation</strong><span class="eg-badge eg-date">20 - 26 October, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/oaw2025/" target="_blank" rel="noopener">Read about event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="OAW 2025" src='{{ "/static/img/events_all/p3_oaw25.jpg" | url }}'><figcaption><strong>Open Access Week 2025 | Introduction and demonstration of tool for corpus creation</strong><span class="eg-badge eg-date">20 - 26 October, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/oaw2025/" target="_blank" rel="noopener">Read about event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="OAW 2025" src='{{ "/static/img/events_all/p4_oaw25.jpg" | url }}'><figcaption><strong>Open Access Week 2025 | Introduction and demonstration of tool for corpus creation</strong><span class="eg-badge eg-date">20 - 26 October, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/oaw2025/" target="_blank" rel="noopener">Read about event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="OAW 2025" src='{{ "/static/img/events_all/p5_oaw25.jpg" | url }}'><figcaption><strong>Open Access Week 2025 | Introduction and demonstration of tool for corpus creation</strong><span class="eg-badge eg-date">20 - 26 October, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/oaw2025/" target="_blank" rel="noopener">Read about event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="OAW 2025" src='{{ "/static/img/events_all/p6_oaw25.jpg" | url }}'><figcaption><strong>Open Access Week 2025 | Introduction and demonstration of tool for corpus creation</strong><span class="eg-badge eg-date">20 - 26 October, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/oaw2025/" target="_blank" rel="noopener">Read about event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="OAW 2025" src='{{ "/static/img/events_all/p7_oaw25.jpg" | url }}'><figcaption><strong>Open Access Week 2025 | Introduction and demonstration of tool for corpus creation</strong><span class="eg-badge eg-date">20 - 26 October, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/oaw2025/" target="_blank" rel="noopener">Read about event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="OAW 2025" src='{{ "/static/img/events_all/p8_oaw25.jpg" | url }}'><figcaption><strong>Open Access Week 2025 | Introduction and demonstration of tool for corpus creation</strong><span class="eg-badge eg-date">20 - 26 October, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/oaw2025/" target="_blank" rel="noopener">Read about event →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="Climate Conclave 2025 pictures">
<figure class="eg-slide"><img loading="lazy" alt="Climate Conclave 2026" src='{{ "/static/img/events_all/climate_conclaveP3.jpg" | url }}'><figcaption><strong>National Conclave on Climate Education and Data Custodianship</strong><span class="eg-badge eg-date">29 August, 2025</span><span class="eg-badge">Indian National Science Academy (INSA), India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climateEducation_conclave/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Conclave 2025" src='{{ "/static/img/events_all/climate_conclaveP6.jpg" | url }}'><figcaption><strong>National Conclave on Climate Education and Data Custodianship</strong><span class="eg-badge eg-date">29 August, 2025</span><span class="eg-badge">Indian National Science Academy (INSA), India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climateEducation_conclave/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Conclave 2025" src='{{ "/static/img/events_all/climate_conclaveP7.jpg" | url }}'><figcaption><strong>National Conclave on Climate Education and Data Custodianship</strong><span class="eg-badge eg-date">29 August, 2025</span><span class="eg-badge">Indian National Science Academy (INSA), India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climateEducation_conclave/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Conclave 2025" src='{{ "/static/img/events_all/climate_conclaveP10.jpg" | url }}'><figcaption><strong>National Conclave on Climate Education and Data Custodianship</strong><span class="eg-badge eg-date">29 August, 2025</span><span class="eg-badge">Indian National Science Academy (INSA), India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climateEducation_conclave/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Conclave 2025" src='{{ "/static/img/events_all/climate_conclaveP11.jpg" | url }}'><figcaption><strong>National Conclave on Climate Education and Data Custodianship</strong><span class="eg-badge eg-date">29 August, 2025</span><span class="eg-badge">Indian National Science Academy (INSA), India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climateEducation_conclave/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Conclave 2025" src='{{ "/static/img/events_all/climate_conclaveP12.jpg" | url }}'><figcaption><strong>National Conclave on Climate Education and Data Custodianship</strong><span class="eg-badge eg-date">29 August, 2025</span><span class="eg-badge">Indian National Science Academy (INSA), India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climateEducation_conclave/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Conclave 2025" src='{{ "/static/img/events_all/climate_conclaveP13.jpg" | url }}'><figcaption><strong>National Conclave on Climate Education and Data Custodianship</strong><span class="eg-badge eg-date">29 August, 2025</span><span class="eg-badge">Indian National Science Academy (INSA), India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climateEducation_conclave/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Conclave 2025" src='{{ "/static/img/events_all/climate_conclaveP52.jpg" | url }}'><figcaption><strong>National Conclave on Climate Education and Data Custodianship</strong><span class="eg-badge eg-date">29 August, 2025</span><span class="eg-badge">Indian National Science Academy (INSA), India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climateEducation_conclave/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Conclave 2025" src='{{ "/static/img/events_all/climate_conclaveP53.jpg" | url }}'><figcaption><strong>National Conclave on Climate Education and Data Custodianship</strong><span class="eg-badge eg-date">29 August, 2025</span><span class="eg-badge">Indian National Science Academy (INSA), India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climateEducation_conclave/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Conclave 2025" src='{{ "/static/img/events_all/climate_conclaveP54.jpg" | url }}'><figcaption><strong>National Conclave on Climate Education and Data Custodianship</strong><span class="eg-badge eg-date">29 August, 2025</span><span class="eg-badge">Indian National Science Academy (INSA), India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climateEducation_conclave/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Conclave 2025" src='{{ "/static/img/events_all/climate_conclaveP56.jpg" | url }}'><figcaption><strong>National Conclave on Climate Education and Data Custodianship</strong><span class="eg-badge eg-date">29 August, 2025</span><span class="eg-badge">Indian National Science Academy (INSA), India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climateEducation_conclave/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="Climate Quest 2025 pictures">
<figure class="eg-slide"><img loading="lazy" alt="Climate Quest 2025" src='{{ "/static/img/events_all/school_E19.jpg" | url }}'><figcaption><strong>Climate Quest | Building Balance Together</strong><span class="eg-badge eg-date">27 August, 2025</span><span class="eg-badge">St. Mary's School, Safdarjung Enclave, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climate_school/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Quest 2025" src='{{ "/static/img/events_all/school_E20.jpg" | url }}'><figcaption><strong>Climate Quest | Building Balance Together</strong><span class="eg-badge eg-date">27 August, 2025</span><span class="eg-badge">St. Mary's School, Safdarjung Enclave, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climate_school/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Quest 2025" src='{{ "/static/img/events_all/school_E21.jpg" | url }}'><figcaption><strong>Climate Quest | Building Balance Together</strong><span class="eg-badge eg-date">27 August, 2025</span><span class="eg-badge">St. Mary's School, Safdarjung Enclave, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climate_school/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Quest 2025" src='{{ "/static/img/events_all/school_E25.jpg" | url }}'><figcaption><strong>Climate Quest | Building Balance Together</strong><span class="eg-badge eg-date">27 August, 2025</span><span class="eg-badge">St. Mary's School, Safdarjung Enclave, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climate_school/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Quest 2025" src='{{ "/static/img/events_all/school_E27.jpg" | url }}'><figcaption><strong>Climate Quest | Building Balance Together</strong><span class="eg-badge eg-date">27 August, 2025</span><span class="eg-badge">St. Mary's School, Safdarjung Enclave, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climate_school/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Quest 2025" src='{{ "/static/img/events_all/school_E28.jpg" | url }}'><figcaption><strong>Climate Quest | Building Balance Together</strong><span class="eg-badge eg-date">27 August, 2025</span><span class="eg-badge">St. Mary's School, Safdarjung Enclave, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climate_school/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Quest 2025" src='{{ "/static/img/events_all/school_E33.jpg" | url }}'><figcaption><strong>Climate Quest | Building Balance Together</strong><span class="eg-badge eg-date">27 August, 2025</span><span class="eg-badge">St. Mary's School, Safdarjung Enclave, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climate_school/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Quest 2025" src='{{ "/static/img/events_all/school_E43.jpg" | url }}'><figcaption><strong>Climate Quest | Building Balance Together</strong><span class="eg-badge eg-date">27 August, 2025</span><span class="eg-badge">St. Mary's School, Safdarjung Enclave, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climate_school/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Quest 2025" src='{{ "/static/img/events_all/school_E44.jpg" | url }}'><figcaption><strong>Climate Quest | Building Balance Together</strong><span class="eg-badge eg-date">27 August, 2025</span><span class="eg-badge">St. Mary's School, Safdarjung Enclave, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climate_school/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Climate Quest 2025" src='{{ "/static/img/events_all/school_E51.jpg" | url }}'><figcaption><strong>Climate Quest | Building Balance Together</strong><span class="eg-badge eg-date">27 August, 2025</span><span class="eg-badge">St. Mary's School, Safdarjung Enclave, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climate_school/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="School event pictures">
<figure class="eg-slide"><img loading="lazy" alt="Science Demo" src='{{ "/static/img/events_all/school_E2.jpg" | url }}'><figcaption><strong>A Fun Science Demonstration for School Students</strong><span class="eg-badge eg-date">25 - 26 August, 2025</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/school_edu/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Science Demo" src='{{ "/static/img/events_all/school_E3.jpg" | url }}'><figcaption><strong>A Fun Science Demonstration for School Students</strong><span class="eg-badge eg-date">25 - 26 August, 2025</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/school_edu/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Science Demo" src='{{ "/static/img/events_all/school_E4.jpg" | url }}'><figcaption><strong>A Fun Science Demonstration for School Students</strong><span class="eg-badge eg-date">25 - 26 August, 2025</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/school_edu/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Science Demo" src='{{ "/static/img/events_all/school_E9.jpg" | url }}'><figcaption><strong>A Fun Science Demonstration for School Students</strong><span class="eg-badge eg-date">25 - 26 August, 2025</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/school_edu/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Science Demo" src='{{ "/static/img/events_all/school_E11.jpg" | url }}'><figcaption><strong>A Fun Science Demonstration for School Students</strong><span class="eg-badge eg-date">25 - 26 August, 2025</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/school_edu/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Science Demo" src='{{ "/static/img/events_all/school_E12.jpg" | url }}'><figcaption><strong>A Fun Science Demonstration for School Students</strong><span class="eg-badge eg-date">25 - 26 August, 2025</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/school_edu/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Science Demo" src='{{ "/static/img/events_all/school_E13.jpg" | url }}'><figcaption><strong>A Fun Science Demonstration for School Students</strong><span class="eg-badge eg-date">25 - 26 August, 2025</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/school_edu/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Science Demo" src='{{ "/static/img/events_all/school_E15.jpg" | url }}'><figcaption><strong>A Fun Science Demonstration for School Students</strong><span class="eg-badge eg-date">25 - 26 August, 2025</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/school_edu/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Science Demo" src='{{ "/static/img/events_all/school_E30.jpg" | url }}'><figcaption><strong>A Fun Science Demonstration for School Students</strong><span class="eg-badge eg-date">25 - 26 August, 2025</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/school_edu/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Science Demo" src='{{ "/static/img/events_all/school_E32.jpg" | url }}'><figcaption><strong>A Fun Science Demonstration for School Students</strong><span class="eg-badge eg-date">25 - 26 August, 2025</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/school_edu/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="event pictures">
<figure class="eg-slide"><img loading="lazy" alt="Research AI Summit" src='{{ "/static/img/events_all/researchAIHack_pic1.png" | url }}'><figcaption><strong>Research AI Summit 2025 | Bridging Innovation & Open Science</strong><span class="eg-badge eg-date">09 - 10 June, 2025</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/AIsummit_photo/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Research AI Summit" src='{{ "/static/img/events_all/researchAIHack_pic6.png" | url }}'><figcaption><strong>Research AI Summit 2025 | Bridging Innovation & Open Science</strong><span class="eg-badge eg-date">09 - 10 June, 2025</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/AIsummit_photo/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Research AI Summit" src='{{ "/static/img/events_all/researchAIHack_pic8.png" | url }}'><figcaption><strong>Research AI Summit 2025 | Bridging Innovation & Open Science</strong><span class="eg-badge eg-date">09 - 10 June, 2025</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/AIsummit_photo/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Research AI Summit" src='{{ "/static/img/events_all/researchAIHack_pic9.png" | url }}'><figcaption><strong>Research AI Summit 2025 | Bridging Innovation & Open Science</strong><span class="eg-badge eg-date">09 - 10 June, 2025</span><span class="eg-badge">BRIC-NIPGR, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/AIsummit_photo/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="event pictures">
<figure class="eg-slide"><img loading="lazy" alt="FSCI 2025" src='{{ "/static/img/events_all/FSCI25Day1_pic1.png" | url }}'><figcaption><strong>FSCI 2025 | E01_AI-Assisted Literature Review on Open Access Repositories</strong><span class="eg-badge eg-date">21 - 25 July, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/FSCI2025/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="FSCI 2025" src='{{ "/static/img/events_all/FSCI25Day1_pic4.png" | url }}'><figcaption><strong>FSCI 2025 | E01_AI-Assisted Literature Review on Open Access Repositories</strong><span class="eg-badge eg-date">21 - 25 July, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/FSCI2025/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="FSCI 2025" src='{{ "/static/img/events_all/FSCI2025_Day2_1.png" | url }}'><figcaption><strong>FSCI 2025 | E01_AI-Assisted Literature Review on Open Access Repositories</strong><span class="eg-badge eg-date">21 - 25 July, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/FSCI2025/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="FSCI 2025" src='{{ "/static/img/events_all/FSCI2025_Day2_2.png" | url }}'><figcaption><strong>FSCI 2025 | E01_AI-Assisted Literature Review on Open Access Repositories</strong><span class="eg-badge eg-date">21 - 25 July, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/FSCI2025/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="FSCI 2025" src='{{ "/static/img/events_all/FSCI2025_Day2_3.png" | url }}'><figcaption><strong>FSCI 2025 | E01_AI-Assisted Literature Review on Open Access Repositories</strong><span class="eg-badge eg-date">21 - 25 July, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/FSCI2025/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="FSCI 2025" src='{{ "/static/img/events_all/FSCI2025_Day2_4.png" | url }}'><figcaption><strong>FSCI 2025 | E01_AI-Assisted Literature Review on Open Access Repositories</strong><span class="eg-badge eg-date">21 - 25 July, 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/FSCI2025/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="FSCI 2025" src='{{ "/static/img/events_all/FSCI_photo2.png" | url }}'><figcaption><strong>FSCI 2025 | E01_AI-Assisted Literature Review on Open Access Repositories</strong><span class="eg-badge eg-date">21 - 25 July 2025</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/FSCI2025/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="event pictures">
<figure class="eg-slide"><img loading="lazy" alt="DEST Hack" src='{{ "/static/img/events_all/DEST_pic1.jpeg" | url }}'><figcaption><strong>DEST Hackathon | AI for digital evidence synthesis</strong><span class="eg-badge eg-date">10 - 11 July, 2025</span><span class="eg-badge">Potsdam Institute for Climate Impact Research, Germany</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/DEST_hack/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="DEST Hack" src='{{ "/static/img/events_all/DEST_pic3.jpg" | url }}'><figcaption><strong>DEST Hackathon | AI for digital evidence synthesis</strong><span class="eg-badge eg-date">10 - 11 July, 2025</span><span class="eg-badge">Potsdam Institute for Climate Impact Research, Germany</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/DEST_hack/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="DEST Hack" src='{{ "/static/img/events_all/DEST_pic5.jpg" | url }}'><figcaption><strong>DEST Hackathon | AI for digital evidence synthesis</strong><span class="eg-badge eg-date">10 - 11 July, 2025</span><span class="eg-badge">Potsdam Institute for Climate Impact Research, Germany</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/DEST_hack/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="DEST Hack" src='{{ "/static/img/events_all/DEST_pic7.jpg" | url }}'><figcaption><strong>DEST Hackathon | AI for digital evidence synthesis</strong><span class="eg-badge eg-date">10 - 11 July, 2025</span><span class="eg-badge">Potsdam Institute for Climate Impact Research, Germany</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/DEST_hack/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="DEST Hack" src='{{ "/static/img/events_all/DEST_pic9.jpg" | url }}'><figcaption><strong>DEST Hackathon | AI for digital evidence synthesis</strong><span class="eg-badge eg-date">10 - 11 July, 2025</span><span class="eg-badge">Potsdam Institute for Climate Impact Research, Germany</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/DEST_hack/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="DEST Hack" src='{{ "/static/img/events_all/DEST_pic10.jpg" | url }}'><figcaption><strong>DEST Hackathon | AI for digital evidence synthesis</strong><span class="eg-badge eg-date">10 - 11 July, 2025</span><span class="eg-badge">Potsdam Institute for Climate Impact Research, Germany</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/DEST_hack/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="event pictures">
<figure class="eg-slide"><img loading="lazy" alt="WII" src='{{ "/static/img/events_all/WII_pic3.jpg" | url }}'><figcaption><strong>AI-Assisted Literature Review at WII, Dehradun</strong><span class="eg-badge eg-date">25 April, 2025</span><span class="eg-badge">WII, Dehradun, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/ALR_bio/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="WII" src='{{ "/static/img/events_all/WII_pic8.jpg" | url }}'><figcaption><strong>AI-Assisted Literature Review at WII, Dehradun</strong><span class="eg-badge eg-date">25 April, 2025</span><span class="eg-badge">WII, Dehradun, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/ALR_bio/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="WII" src='{{ "/static/img/events_all/WII_pic13.jpg" | url }}'><figcaption><strong>AI-Assisted Literature Review at WII, Dehradun</strong><span class="eg-badge eg-date">25 April, 2025</span><span class="eg-badge">WII, Dehradun, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/ALR_bio/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="WII" src='{{ "/static/img/events_all/WII_pic14.jpg" | url }}'><figcaption><strong>AI-Assisted Literature Review at WII, Dehradun</strong><span class="eg-badge eg-date">25 April, 2025</span><span class="eg-badge">WII, Dehradun, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/ALR_bio/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="WII" src='{{ "/static/img/events_all/WII_pic15.jpg" | url }}'><figcaption><strong>AI-Assisted Literature Review at WII, Dehradun</strong><span class="eg-badge eg-date">25 April, 2025</span><span class="eg-badge">WII, Dehradun, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/ALR_bio/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="WII" src='{{ "/static/img/events_all/WII_pic16.jpg" | url }}'><figcaption><strong>AI-Assisted Literature Review at WII, Dehradun</strong><span class="eg-badge eg-date">25 April, 2025</span><span class="eg-badge">WII, Dehradun, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/ALR_bio/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="WII" src='{{ "/static/img/events_all/WII_pic19.jpg" | url }}'><figcaption><strong>AI-Assisted Literature Review at WII, Dehradun</strong><span class="eg-badge eg-date">25 April, 2025</span><span class="eg-badge">WII, Dehradun, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/ALR_bio/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="WII" src='{{ "/static/img/events_all/WII_pic22.jpg" | url }}'><figcaption><strong>AI-Assisted Literature Review at WII, Dehradun</strong><span class="eg-badge eg-date">25 April, 2025</span><span class="eg-badge">WII, Dehradun, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/ALR_bio/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="event pictures">
<figure class="eg-slide"><img loading="lazy" alt="Women's Day" src='{{ "/static/img/events_all/UKRI_pic3.JPG" | url }}'><figcaption><strong>International Day of Women and Girls in Science</strong><span class="eg-badge eg-date">11 February, 2025</span><span class="eg-badge">BRIC-NIPGR, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/wisDay/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Women's Day" src='{{ "/static/img/events_all/UKRI_pic4.JPG" | url }}'><figcaption><strong>International Day of Women and Girls in Science</strong><span class="eg-badge eg-date">11 February, 2025</span><span class="eg-badge">BRIC-NIPGR, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/wisDay/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Women's Day" src='{{ "/static/img/events_all/UKRI_pic5.JPG" | url }}'><figcaption><strong>International Day of Women and Girls in Science</strong><span class="eg-badge eg-date">11 February, 2025</span><span class="eg-badge">BRIC-NIPGR, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/wisDay/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="Women's Day" src='{{ "/static/img/events_all/UKRI_pic7.JPG" | url }}'><figcaption><strong>International Day of Women and Girls in Science</strong><span class="eg-badge eg-date">11 February, 2025</span><span class="eg-badge">BRIC-NIPGR, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/wisDay/" target="_blank" rel="noopener">See more →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="event pictures">
<figure class="eg-slide"><img loading="lazy" alt="CBC 2025" src='{{ "/static/img/events_all/cbc_pic2.JPG" | url }}'><figcaption><strong>Annual Computational Biology Conference 2025</strong><span class="eg-badge eg-date">19 - 21 February, 2025</span><span class="eg-badge">RCB, Faridabad, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/cbc2025/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="CBC 2025" src='{{ "/static/img/events_all/cbc_pic7.JPG" | url }}'><figcaption><strong>Annual Computational Biology Conference 2025</strong><span class="eg-badge eg-date">19 - 21 February, 2025</span><span class="eg-badge">RCB, Faridabad, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/cbc2025/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="CBC 2025" src='{{ "/static/img/events_all/cbc_pic4.JPG" | url }}'><figcaption><strong>Annual Computational Biology Conference 2025</strong><span class="eg-badge eg-date">19 - 21 February, 2025</span><span class="eg-badge">RCB, Faridabad, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/cbc2025/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="CBC 2025" src='{{ "/static/img/events_all/cbc_pic5.JPG" | url }}'><figcaption><strong>Annual Computational Biology Conference 2025</strong><span class="eg-badge eg-date">19 - 21 February, 2025</span><span class="eg-badge">RCB, Faridabad, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/cbc2025/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="event pictures">
<figure class="eg-slide"><img loading="lazy" alt="FOSDEM 2025" src='{{ "/static/img/events_all/FOSDEM_1.png" | url }}'><figcaption><strong>FOSDEM 2025 | Annual event in Brussels (Belgium)</strong><span class="eg-badge eg-date">25 April, 2025</span><span class="eg-badge">Brussels, Belgium</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/febevent/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="FOSDEM 2025" src='{{ "/static/img/events_all/FOSDEM_2.png" | url }}'><figcaption><strong>FOSDEM 2025 | Annual event in Brussels (Belgium)</strong><span class="eg-badge eg-date">25 April, 2025</span><span class="eg-badge">Brussels, Belgium</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/febevent/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="FOSDEM 2025" src='{{ "/static/img/events_all/FOSDEM_4.png" | url }}'><figcaption><strong>FOSDEM 2025 | Annual event in Brussels (Belgium)</strong><span class="eg-badge eg-date">25 April, 2025</span><span class="eg-badge">Brussels, Belgium</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/febevent/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="FOSDEM 2025" src='{{ "/static/img/events_all/FOSDEM_6.png" | url }}'><figcaption><strong>FOSDEM 2025 | Annual event in Brussels (Belgium)</strong><span class="eg-badge eg-date">25 April, 2025</span><span class="eg-badge">Brussels, Belgium</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/febevent/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="event pictures">
<figure class="eg-slide"><img loading="lazy" alt="BioAI Research" src='{{ "/static/img/photo/bioai_pic2.jpg" | url }}'><figcaption><strong>Hands-on Workshop on BioAI for Research</strong><span class="eg-badge eg-date">21 - 23 January, 2025</span><span class="eg-badge">BRIC-NIPGR, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/bioAI_workshop_event_report/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="BioAI Research" src='{{ "/static/img/photo/bioai_pic4.jpg" | url }}'><figcaption><strong>Hands-on Workshop on BioAI for Research</strong><span class="eg-badge eg-date">21 - 23 January, 2025</span><span class="eg-badge">BRIC-NIPGR, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/bioAI_workshop_event_report/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="BioAI Research" src='{{ "/static/img/photo/bioai_pic10.JPG" | url }}'><figcaption><strong>Hands-on Workshop on BioAI for Research</strong><span class="eg-badge eg-date">21 - 23 January, 2025</span><span class="eg-badge">BRIC-NIPGR, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/bioAI_workshop_event_report/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="BioAI Research" src='{{ "/static/img/photo/bioai_pic22.JPG" | url }}'><figcaption><strong>Hands-on Workshop on BioAI for Research</strong><span class="eg-badge eg-date">21 - 23 January, 2025</span><span class="eg-badge">BRIC-NIPGR, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/bioAI_workshop_event_report/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="BioAI Research" src='{{ "/static/img/photo/bioai_pic7.JPG" | url }}'><figcaption><strong>Hands-on Workshop on BioAI for Research</strong><span class="eg-badge eg-date">21 - 23 January, 2025</span><span class="eg-badge">BRIC-NIPGR, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/bioAI_workshop_event_report/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
<figure class="eg-slide"><img loading="lazy" alt="BioAI Research" src='{{ "/static/img/photo/bioai_pic17.JPG" | url }}'><figcaption><strong>Hands-on Workshop on BioAI for Research</strong><span class="eg-badge eg-date">21 - 23 January, 2025</span><span class="eg-badge">BRIC-NIPGR, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/bioAI_workshop_event_report/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>
</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

</section>


<section class="eg-year" data-year="2024">
<h2>2024</h2>

<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="event pictures">
<figure class="eg-slide"><img loading="lazy" alt="Structural Biology 2026" src='{{ "/static/img/events2026/Jan28_w1.png" | url }}'><figcaption><strong>FAIR and Reproducible Structural Biology</strong><span class="eg-badge eg-date">28 January 2026</span><span class="eg-badge">Online</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/posts/bioAIJan2026_pics/" target="_blank" rel="noopener">See more →</a></figcaption></figure>

</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>

</section>

<section class="eg-year" data-year="2023">
<h2>2023</h2>
<div class="eg-event">
<div class="eg-head" aria-live="polite"></div>
<div class="eg-carousel">
<div class="eg-track" tabindex="0" aria-label="Climate Quest 2026 pictures">
<figure class="eg-slide"><img loading="lazy" alt="Climate Quest 2026" src='{{ "/static/img/events_all/school_E20.jpg" | url }}'><figcaption><strong>Climate Quest | Building Balance Together</strong><span class="eg-badge eg-date">27 August 2026</span><span class="eg-badge">St. Mary's School, Safdarjung Enclave, New Delhi, India</span><a class="eg-more" href="https://semanticclimate.github.io/p/en/past-events/climate_school/" target="_blank" rel="noopener">Read about the event →</a></figcaption></figure>

</div>
<span class="eg-count"></span>
<button class="eg-btn eg-prev" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
<button class="eg-btn eg-next" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
</div>
</div>
</section>


<dialog class="eg-lightbox"><img alt=""></dialog>
<script src='{{ "/static/js/event-gallery.js" | url }}' defer></script>
</div>





### AI-Assisted Literature Review at Wildlife Institute of India, Dehradun, India | [see more](../../posts/wii_ALR/)

<table>
<tr>
<td><img src='{{ "/static/img/events_all/WII_pic14.JPG" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/events_all/WII_pic21.JPG" | url }}' width="500" height="300"></td>
</tr>   
</table>

<table>
<tr>
<td><img src='{{ "/static/img/events_all/WII_pic1.jpg" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/events_all/WII_pic3.jpg" | url }}' width="500" height="300"></td>
</tr>   
</table>

### International Day of Women and Girls in Science, 11 February 2025 at NIPGR | [see more](../../posts/wisDay/)

<table>
<tr>
<td><img src='{{ "/static/img/events_all/UKRI_pic3.JPG" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/events_all/UKRI_pic4.JPG" | url }}' width="500" height="300"></td>
</tr>   
</table>

### Computational Biology Conference 2025, 19-21 February 2025 at RCB | [see more](../../posts/cbcevent2025/)

<table>
<tr>
<td><img src='{{ "/static/img/events_all/cbc_pic3.JPG" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/events_all/cbc_pic6.JPG" | url }}' width="500" height="300"></td>
</tr>   
</table>

### Hands-on workshop on BioAI for Research, 21-23 January 2025 at NIPGR | [see more](../../posts/bioai_research/)

<table>
<tr>
<td><img src='{{ "/static/img/photo/bioai_pic5.JPG" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/bioai_pic6.JPG" | url }}' width="500" height="300"></td>
</tr>   
</table>

<table>
<tr>
<td><img src='{{ "/static/img/photo/bioai_pic8.JPG" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/bioai_pic9.JPG" | url }}' width="500" height="300"></td>
</tr>   
</table>


### Swedish-India Center of Excellence for Sustainable Society/City | [see more](../../posts/meet_IndoSW/)

<table>
<tr>
<td><img src='{{ "/static/img/photo/SI_meeting4.jpg" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/SI_meeting1.jpg" | url }}' width="500" height="300"></td>
</tr>   
</table>

<table>
<tr>
<td><img src='{{ "/static/img/photo/SI_meeting5.jpg" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/SI_meeting6.jpg" | url }}' width="500" height="300"></td>
</tr>   
</table>

<table>
<tr>
<td><img src='{{ "/static/img/photo/SI_meeting2.jpg" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/SI_meeting3.jpg" | url }}' width="500" height="300"></td>
</tr>   
</table>

### Biodiversity Field Trip | [see more](../../posts/wetland_Dheerpur/)

<table>
<tr>
<td><img src='{{ "/static/img/photo/wetland_pic1.jpg" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/wetland_pic5.jpg" | url }}' width="500" height="300"></td>
</tr>   
</table>

<table>
<tr>
<td><img src='{{ "/static/img/photo/wetland_pic2.jpg" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/wetland_pic6.jpg" | url }}' width="500" height="300"></td>
</tr>   
</table>

<table>
<tr>
<td><img src='{{ "/static/img/photo/wetland_pic4.jpg" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/wetland_pic10.jpg" | url }}' width="500" height="300"></td>
</tr>   
</table>

<table>
<tr>
<td><img src='{{ "/static/img/photo/wetland_pic8.jpg" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/wetland_pic9.jpg" | url }}' width="500" height="300"></td>
</tr>   
</table>

### Youth Interaction about climate action at Garden of Five Senses, Delhi | [see more](../../posts/garden_senses/)

<table>
<tr>
<td><img src='{{ "/static/img/photo/outreach_pic1.jpg" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/outreach_pic3.jpg" | url }}' width="500" height="300"></td>
</tr>   
</table>

### National Conclave on AI and Ethics, IIC New Delhi

<table>
  <tr>
    <td><img src='{{ "/static/img/photo/AI_ethics6.jpg" | url }}' width="500" height="300"></td>
    <td><img src='{{ "/static/img/photo/AI_ethics4.jpg" | url }}' width="500" height="300"></td>
  </tr>   
</table>

<table>
  <tr>
    <td><img src='{{ "/static/img/photo/AI_ethics3.jpg" | url }}' width="500" height="300"></td>
    <td><img src='{{ "/static/img/photo/AI_ethics7.jpg" | url }}' width="500" height="300"></td>
  </tr>   
</table>

### Rural School Outreach (Haryana) | Climate Education | [see more](../../posts/outreach_village/)

<table>
  <tr>
    <td><img src='{{ "/static/img/photo/sec_school11.jpg" | url }}' width="500" height="300"></td>
    <td><img src='{{ "/static/img/photo/divine_dale13.jpg" | url }}' width="500" height="300"></td>
  </tr>   
</table>

### UKRI, British Council discussion meeting | [see more](../../posts/meet_BHC/)

<table>
<tr>
<td><img src='{{ "/static/img/photo/BHC_pic3.jpg" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/BHC_pic1.jpg" | url }}' width="500" height="300"></td>
</tr>   
</table>

### A Data Mining Workshop at CRDF, Gujarat | [see more](../../posts/CRDF24/)

<table>
<tr>
<td><img src='{{ "/static/img/photo/crdf_pic1.jpg" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/crdf_pic2.jpg" | url }}' width="500" height="300"></td>
</tr>   
</table>

<table>
<tr>
<td><img src='{{ "/static/img/photo/crdf_pic3.jpg" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/crdf_pic4.jpg" | url }}' width="500" height="300"></td>
</tr>   
</table>

### semanticClimate Alumni Reunion | [see more](../../posts/sc_alumni_NIPGR/)

<table>
<tr>
<td><img src='{{ "/static/img/photo/alumni1.JPG" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/alumni5.JPG" | url }}' width="500" height="300"></td>
</tr>   
</table>

<table>
<tr>
<td><img src='{{ "/static/img/photo/alumni3.JPG" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/alumni4.JPG" | url }}' width="500" height="300"></td>
</tr>   
</table>

<table>
<tr>
<td><img src='{{ "/static/img/photo/alumni2.JPG" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/alumni6.JPG" | url }}' width="500" height="300"></td>
</tr>   
</table>

### Text and data mining workshop at NIPGR, New Delhi | [see more](../../posts/nipgr_workshop/)

<table>
  <tr>
    <td><img src='{{ "/static/img/photo/NIPGR_workshop5.jpg" | url }}' width="500" height="300"></td>
    <td><img src='{{ "/static/img/photo/NIPGR_workshop7.jpg" | url }}' width="500" height="300"></td>
  </tr>   
</table>

### MRIIRS Hackathon_February 26-27, 2024 | [see more](../../posts/feb_hack_session/)

<table>
<tr>
<td><img src='{{ "/static/img/photo/feb_hack1.JPG" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/feb_hack4.JPG" | url }}' width="500" height="300"></td>
</tr>   
</table>

<table>
<tr>
<td><img src='{{ "/static/img/photo/feb_hack5.JPG" | url }}' width="500" height="300"></td>
<td><img src='{{ "/static/img/photo/feb_hack6.JPG" | url }}' width="500" height="300"></td>
</tr>   
</table>

### National Seminar on "AI in Biological Sciences" || February 28, 2024 | [see more](../../posts/arsd_DU/)

<table>
<tr>
  <td><img src='{{ "/static/img/photo/arsd7.jpg" | url }}' width="500" height="300"></td>
  <td><img src='{{ "/static/img/photo/arsd8.jpg" | url }}' width="500" height="300"></td>
</tr>   
</table>

### Unlocking Innovative Solutions | Hansraj College, DU | [see more](../../posts/DU_Hansraj_pic/)

<table>
  <tr>
    <td><img src='{{ "/static/img/photo/Hansraj_DU9.jpg" | url }}' width="500" height="300"></td>
    <td><img src='{{ "/static/img/photo/Hansraj_DU13.jpg" | url }}' width="500" height="300"></td>
  </tr>   
</table>

### National Conclave on “Artificial Intelligence in Education” | Jamia Hamdard University | [see more](../../posts/hamdard_allpic/)

<table>
<tr>
  <td><img src='{{ "/static/img/photo/Hamdard_pic11.JPG" | url }}' width="500" height="300"></td>
  <td><img src='{{ "/static/img/photo/Hamdard_pic12.JPG" | url }}' width="500" height="300"></td>
</tr>   
</table>


