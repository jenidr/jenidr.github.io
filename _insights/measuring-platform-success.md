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

When I worked as a Business Analyst in a platform team,
I started thinking more about what happened after
we delivered a service.

Were developers using it? Did they know how to use it?
Did it make their work easier, or were they still
struggling with the same problems?

I explored these questions through support-ticket
patterns, self-service usage data and conversations
with developers.

Each source offered a different perspective.

Support tickets helped us identify recurring questions
and potential friction. Usage data showed which
capabilities teams relied on. Conversations with
developers helped us understand the experiences
behind those numbers.

I describe how I used these signals in my
[Platform Success Metrics case study]({{ '/case-studies/platform-success-metrics/' | relative_url }}).

That experience left me with another question:

**How could we bring these signals together to build
a more complete picture of platform success?**

## Why One Metric Isn't Enough

Imagine that usage of a self-service capability
increases significantly.

That could be encouraging. Perhaps more teams have
discovered it and are using it independently.

But increased usage doesn't necessarily tell us
whether the experience is good.

Developers might still find the workflow confusing,
wait too long for results or need support to complete
the process.

Support tickets raise a similar question.

A decrease in ticket volume could mean that
documentation and self-service capabilities have
improved. But it might also reflect fewer active
users, changes in reporting behaviour or teams
finding workarounds.

**A single metric can tell us what is happening,
but it doesn't always explain why.**

This is why I'd want to combine quantitative data
with qualitative feedback and understand the
context behind any changes.

## Start with Reliable Data

One lesson from my platform experience was that
before measuring something, we need to understand
whether the underlying data is trustworthy.

I wanted to explore how long support requests
took from being raised to being resolved.

However, Jira statuses weren't always updated
consistently during support work. This meant
that the recorded time in each status couldn't
reliably represent the actual support process.

I raised this with colleagues, encouraged more
consistent status updates and facilitated a
support-process huddle to discuss improvements.

For me, this highlighted an important point:

**A dashboard is only as useful as the data and
working agreements behind it.**

Before using support lead time to guide decisions,
we needed clearer expectations about how requests
were tracked.

## Exploring a Broader Set of Measures

Following these experiences, I became interested
in other measures that could help platform teams
understand their value.

I haven't implemented the complete framework below.
These are measurement areas I explored and would
consider when working with a platform team.

### Delivery and Reliability

Delivery metrics can help us understand how
effectively a team delivers and maintains changes.

For example, the traditional DORA measures include
deployment frequency, lead time for changes,
change failure rate and time to restore service.

These could provide useful signals about delivery
performance, but they wouldn't tell us everything
about the experience of developers consuming
the platform.

### Platform Adoption

I'd want to understand which teams are using
platform capabilities and how adoption changes
over time.

Possible measures include active teams,
capability usage and adoption rates.

But adoption should always be interpreted
in context. High usage may indicate value,
while low usage could reflect a lack of awareness,
limited relevance or difficulties getting started.

### Developer Experience

This is an area I'd be particularly interested
in measuring.

Developer satisfaction, perceived productivity
and recurring friction points could help us
understand whether platform capabilities are
making everyday work easier.

Interviews and short surveys could complement
usage data by revealing needs or problems
that aren't visible in a dashboard.

### Self-Service Efficiency

A platform might offer self-service workflows,
but how much independence do those workflows
actually provide?

I'd consider measures such as infrastructure
provisioning time, configuration-change lead
time and developer waiting time.

These could help identify unnecessary manual
steps, handovers or dependencies on platform support.

<details class="case-disclosure" markdown="1">
<summary>View the proposed measures at a glance</summary>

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
      Measurement areas I would explore to understand
      platform success
    </caption>
    <thead>
      <tr>
        <th scope="col">Area</th>
        <th scope="col">Possible measures</th>
        <th scope="col">What they could reveal</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Delivery and reliability</th>
        <td>
          Deployment frequency, lead time for changes,
          change failure rate, service recovery time
        </td>
        <td>
          Delivery performance and recovery
          from service failures
        </td>
      </tr>
      <tr>
        <th scope="row">Platform adoption</th>
        <td>
          Active teams, capability usage,
          adoption rates
        </td>
        <td>
          Whether teams discover and use
          available capabilities
        </td>
      </tr>
      <tr>
        <th scope="row">Developer experience</th>
        <td>
          Satisfaction, perceived productivity,
          friction points
        </td>
        <td>
          How developers experience
          platform services
        </td>
      </tr>
      <tr>
        <th scope="row">Self-service efficiency</th>
        <td>
          Provisioning time, configuration-change
          lead time, waiting time
        </td>
        <td>
          Where manual work and dependencies
          slow teams down
        </td>
      </tr>
    </tbody>
  </table>
</div>

</details>

## Turning Signals into Decisions

I wouldn't want to collect metrics simply
because they were available.

I'd start with a question or problem the team
wanted to understand.

For example, if developers kept raising support
requests for an existing self-service workflow,
I might want to explore:

* How often is the capability being used?
* Which questions appear repeatedly in support tickets?
* Do developers know where to find the documentation?
* What do users say is difficult or confusing?
* Do those signals change after we improve
  the experience?

Looking at several signals together could help
the team decide whether to improve documentation,
simplify a workflow, adjust onboarding or explore
a missing capability.

I would also want to revisit those measures over
time and check whether our interpretations still
made sense as teams and services changed.

## What I'd Take Forward

What interests me most about platform measurement
isn't producing more dashboards. It's understanding
whether the platform is genuinely helping the
people who rely on it.

Usage, support patterns, delivery performance
and developer feedback can all contribute
to that understanding.

But each needs context, reliable data and
conversations with the people behind the numbers.

**For me, measuring platform success should
ultimately help a team decide what to improve
for its users — not just what to report.**

## Further Reading

Neel Shah's
[*Platform Team Metrics That Actually Matter: Beyond DORA*](https://platformengineering.com/features/platform-team-metrics-that-actually-matter-beyond-dora/)
offers another perspective on combining delivery,
adoption, developer experience and operational
measures to evaluate platform value.
