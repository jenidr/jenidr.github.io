---
layout: article
title: "Beyond Usage and Support Tickets: How Do We Measure Platform Success?"
summary: "Reflections on combining support trends, platform adoption, reliability and developer feedback to better understand the value of internal platforms."
topic: "Platform as a Product"
date: 2026-12-18
permalink: /ideas-and-insights/measuring-platform-success/
---

# Beyond Usage and Support Tickets: How Do We Measure Platform Success?

<p class="article-intro">
  A platform capability can be used hundreds of times,
  but does that mean it's successful? I became interested
  in what we can learn from usage data, support tickets
  and developer feedback — and what those numbers
  might be missing.
</p>

## On this page
{: .no_toc .toc-inline-title }

* Table of contents
{:toc}

## What Does Platform Success Look Like?

When I worked as a Business Analyst in a platform team, I became interested in what happened after we delivered a service.

I looked at support-ticket patterns, self-service usage data and feedback from developers to better understand how teams experienced our platform.

Each source told us something different. Support tickets revealed recurring questions and friction points. Usage data showed which capabilities developers relied on. Conversations helped us understand the experiences behind those numbers.

I explored these signals in my [Platform Success Metrics case study]({{ '/case-studies/platform-success-metrics/' | relative_url }}).

But I started wondering: **How could we bring these perspectives together to understand whether our platform was genuinely making developers' work easier?**

## Why One Metric Isn't Enough

Imagine that usage of a self-service capability increases significantly. That sounds encouraging, but does it necessarily mean developers are having a better experience?

They might still find the workflow confusing, wait too long for results or need support to complete the process.

Support tickets can be just as misleading. A decrease in ticket volume might suggest that documentation or self-service capabilities have improved. But it could also mean fewer people are using the platform, or that developers have stopped reporting problems.

**A metric can show us what's happening, but it doesn't always explain why.**

That's why I'd want to combine usage and support data with developer feedback, rather than draw conclusions from individual numbers.

## Start with Reliable Data

Another lesson I learned was that before measuring something, we need to trust the data behind it.

I wanted to understand how long support requests took to resolve. However, Jira statuses weren't always updated consistently, making it difficult to calculate reliable support lead times.

I raised the issue with colleagues, encouraged more consistent status updates and facilitated a support-process huddle to discuss improvements.

It reminded me that **a dashboard is only as useful as the data behind it**. Before using support lead time to guide decisions, we needed clearer working agreements and more consistent tracking.

## Exploring a Broader Set of Measures

My experience made me curious about other ways
to understand whether a platform is delivering value.

I haven't implemented the complete measurement
approach below. These are areas I explored and
would consider when working with a platform team.

No single measure would give us the full picture,
but looking at different perspectives together
could help us ask better questions.

<p class="table-scroll-hint"
   id="platform-metrics-hint" hidden>
  ↔ Scroll horizontally to view all columns.
</p>

<div class="table-scroll"
     role="region"
     aria-label="Proposed platform measurement areas"
     aria-describedby="platform-metrics-hint">

  <table>
    <caption>
      Measurement areas I'd explore to better
      understand platform success
    </caption>

    <thead>
      <tr>
        <th scope="col">Measurement area</th>
        <th scope="col">Possible metrics</th>
        <th scope="col">What I'd want to understand</th>
      </tr>
    </thead>

    <tbody>
      <tr>
        <th scope="row">Delivery &amp; reliability</th>
        <td>
          Deployment frequency, lead time for changes,
          change failure rate, service recovery time
        </td>
        <td>
          Can we deliver changes efficiently
          and recover reliably when something fails?
        </td>
      </tr>

      <tr>
        <th scope="row">Platform adoption</th>
        <td>
          Active teams, capability usage,
          adoption rates
        </td>
        <td>
          Are teams discovering and using
          the capabilities available to them?
        </td>
      </tr>

      <tr>
        <th scope="row">Developer experience</th>
        <td>
          Developer satisfaction, perceived productivity,
          recurring friction points
        </td>
        <td>
          Are platform capabilities making
          developers' everyday work easier?
        </td>
      </tr>

      <tr>
        <th scope="row">Self-service efficiency</th>
        <td>
          Provisioning time, configuration-change
          lead time, developer waiting time
        </td>
        <td>
          Are we reducing manual steps,
          waiting times and unnecessary dependencies?
        </td>
      </tr>
    </tbody>
  </table>
</div>

What interests me is how these measures could
complement each other.

For example, increasing platform adoption would
be encouraging, but I'd also want to know whether
developers were satisfied with the experience
and whether self-service was reducing their waiting time.

I would use these measures as starting points
for conversations, not as targets to optimise
without understanding the context.

## Turning Signals into Decisions

I wouldn't want to collect metrics simply because they were available. I'd start with a problem the team wanted to understand.

For example, imagine developers continue raising support tickets for an existing self-service workflow.

I'd want to investigate a few things:

* **Usage:** Are developers using the capability, or are they unaware it exists?
* **Support patterns:** What questions or problems appear repeatedly?
* **Developer feedback:** What do users find confusing or difficult?

Bringing these signals together could help us understand whether the problem was related to discoverability, documentation, usability or a missing capability.

From there, the team could decide what to improve and check whether those changes made a difference.

For me, that's where metrics become useful: **when they help us move from identifying a problem to making a better-informed decision.**

## What I'd Take Forward

Exploring platform metrics made me realise that measuring success is as much about asking the right questions as it is about collecting data.

I'd want to understand not only whether developers are using a capability, but also whether it helps them do their work more easily and independently.

I also learned that reliable data matters, and that numbers become more meaningful when we discuss them with the people behind them.

**For me, the goal isn't to create more dashboards. It's to use what we learn to make better decisions for our users.**

**Further reading:** Neel Shah's [*Platform Team Metrics That Actually Matter: Beyond DORA*](https://platformengineering.com/features/platform-team-metrics-that-actually-matter-beyond-dora/) offers another perspective on evaluating platform value through delivery, adoption, developer experience and operational measures.
