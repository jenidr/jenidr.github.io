---
layout: article
title: "Monte Carlo Forecasting: Planning with Probabilities, Not Promises"
summary: "An independent exercise using synthetic delivery data to explore how Monte Carlo simulations can help teams discuss scope, delivery dates and uncertainty"
topic: "Delivery Forecasting"
date: 2026-12-20
permalink: /ideas-and-insights/monte-carlo-forecasting/
---

# Monte Carlo Forecasting: Planning with Probabilities, Not Promises

<p class="article-intro">
  How many work items can we realistically complete?
  And when might a backlog be finished? Rather than
  relying on a single estimate, I wanted to explore
  how probabilities could help answer these questions
  and make uncertainty part of planning conversations.
</p>

## On this page
{: .no_toc .toc-inline-title }

* Table of contents
{:toc}

## Why I Explored Monte Carlo Forecasting

In my [Flow Metrics case study]({{ '/case-studies/flow-metrics/' | relative_url }}),
I describe how I used throughput, cycle time and other
delivery metrics to support planning and identify bottlenecks
in a platform team.

Although I worked with historical throughput and
percentiles, I didn't implement Monte Carlo forecasting
during that project.

I explored it afterwards as an independent learning exercise,
using synthetic delivery data for a fictional platform team
called **Team Aqueduct**.

I wanted to understand how a BA or PO could use forecasting
to discuss scope, delivery dates and uncertainty without
turning an estimate into a promise.

## How Many? — Forecasting Scope

**The question:** How many work items could the team
complete within a six-sprint Program Increment (PI)?

I used Monte Carlo simulation to generate 1,000 possible
PI outcomes based on synthetic throughput observations.

In my saved results:

* Completing **at least 50 items** occurred in **87.5%**
  of simulated PIs.
* Completing **at least 54 items** occurred in **51.4%**
  of simulated PIs.

<figure class="case-artifact monte-carlo-figure">
  <img
    src="{{ '/assets/images/monte-carlo/how-many.png' | relative_url }}"
    alt="Bar chart showing the share of simulations
    completing at least each target: 47 items (96.3%),
    50 items (87.5%), 52 items (72.1%) and 54 items
    (51.4%). Higher scope targets have lower
    simulated success rates."
    width="850"
    height="500">

  <figcaption>
    Percentage of 1,000 simulated PIs meeting or
    exceeding each scope target, using synthetic
    throughput data.
  </figcaption>
</figure>

What interested me was how differently these results
could shape a planning discussion.

A target of 54 items might be worth exploring, but it
comes with considerably more uncertainty than a target
of 50 items.

Rather than asking the team to commit to a single number,
a PO could use these scenarios to discuss priorities,
scope flexibility and the level of delivery risk everyone
is willing to accept.

## When? — Forecasting a Delivery Window

**The question:** How many sprints might be needed
to complete a backlog of 60 work items?

In my recorded simulation:

- Completion by **Sprint 7** occurred in **85.1%** of runs.
- Completion by **Sprint 8** occurred in **99.9%** of runs.

<figure class="case-artifact monte-carlo-figure">
  <img
    src="{{ '/assets/images/monte-carlo/when.png' | relative_url }}"
    alt="Line chart showing simulated completion probability for a 60-item backlog, increasing from 2.9% at Sprint 6 to 85.1% at Sprint 7 and 99.9% at Sprint 8."
    width="850"
    height="500">

  <figcaption>
    Simulated probability of completing a 60-item backlog
    by successive sprints.
  </figcaption>
</figure>

This offers a different way to talk about delivery dates.

Instead of saying, "We'll finish in Sprint 7," I could
explain that Sprint 7 represents one possible planning
target, while Sprint 8 offers a more conservative window
under the model's assumptions.

Neither outcome is guaranteed. These are simulated
frequencies from a synthetic dataset, not validated
probabilities for a real delivery team.

The percentages may also change when the simulation
is recalculated.

## How I'd Use This in Planning

If I were applying this approach in a real project,
I would use it to support conversations rather than
replace team judgement.

For example, during PI Planning or roadmap discussions,
I could use the forecasts to:

- Compare different scope and delivery-date options.
- Make assumptions and uncertainty visible to stakeholders.
- Discuss what could be prioritised or deferred.
- Revisit forecasts when capacity, work mix or dependencies change.
- Compare predictions with actual outcomes over time.

I would also want to understand the quality of the
historical data before relying on the results.

A forecast based on past throughput is only useful
to the extent that those observations are relevant
to the work ahead.

**My main takeaway is that forecasting isn't about
predicting the future perfectly. It's about making
better decisions while acknowledging uncertainty.**

## Exploring the Model and Its Limitations

The exercise helped me understand the questions behind
Monte Carlo forecasting, but its results have important
limitations.

<details class="case-disclosure" markdown="1">
<summary>Methodology, detailed results and limitations</summary>

### Methodology

Monte Carlo forecasting repeatedly samples throughput
observations to simulate a range of possible delivery
outcomes.

For this exercise, I used synthetic data covering
**four PIs**, each containing **six two-week sprints**.

Sprints 1–5 represent regular development work,
while Sprint 6 includes one week of carryover work
and one innovation week.

To reflect that difference, I used two sampling pools:

- **20 regular-sprint observations**
- **Four Sprint 6 observations**

I ran **1,000 simulations** for each forecasting question.

### How Many? — Detailed Results

<p class="table-scroll-hint"
   id="how-many-forecast-hint" hidden>
  ↔ Scroll horizontally to view all columns.
</p>

<div class="table-scroll"
     role="region"
     aria-label="How many forecast results"
     aria-describedby="how-many-forecast-hint">

  <table>
    <caption>
      Simulated completed items at different probability levels
    </caption>
    <thead>
      <tr>
        <th scope="col">Target probability</th>
        <th scope="col">Minimum completed items</th>
        <th scope="col">Observed simulation frequency</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">50%</th>
        <td>54</td>
        <td>51.4%</td>
      </tr>
      <tr>
        <th scope="row">70%</th>
        <td>52</td>
        <td>72.1%</td>
      </tr>
      <tr>
        <th scope="row">85%</th>
        <td>50</td>
        <td>87.5%</td>
      </tr>
      <tr>
        <th scope="row">95%</th>
        <td>47</td>
        <td>96.3%</td>
      </tr>
    </tbody>
  </table>
</div>

The target probability is a planning reference.
The observed frequency shows the proportion of
simulation runs that met or exceeded that scope.

### When? — Detailed Results

<p class="table-scroll-hint"
   id="when-forecast-hint" hidden>
  ↔ Scroll horizontally to view all columns.
</p>

<div class="table-scroll"
     role="region"
     aria-label="When forecast results"
     aria-describedby="when-forecast-hint">

  <table>
    <caption>
      Simulated probability of completing 60 items by sprint
    </caption>
    <thead>
      <tr>
        <th scope="col">Completion deadline</th>
        <th scope="col">Simulated completion probability</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">End of Sprint 5</th>
        <td>0.6%</td>
      </tr>
      <tr>
        <th scope="row">End of Sprint 6 — one PI</th>
        <td>2.9%</td>
      </tr>
      <tr>
        <th scope="row">End of Sprint 7</th>
        <td>85.1%</td>
      </tr>
      <tr>
        <th scope="row">End of Sprint 8</th>
        <td>99.9%</td>
      </tr>
      <tr>
        <th scope="row">End of Sprint 9</th>
        <td>100%</td>
      </tr>
    </tbody>
  </table>
</div>

### Supporting Analysis

The workbook contains the synthetic dataset,
flow-metric calculations, visualisations and
Monte Carlo simulations.

- [Explore the analysis in Google Sheets](https://docs.google.com/spreadsheets/d/1PH6bDGx60KW_-77tscZUf3W54xKOBAM4CkPxAl1xB3I/edit?usp=sharing)
- [View the Excel workbook on GitHub](https://github.com/jenidr/technical-ba-platform-portfolio/blob/main/03-flow-metrics-forecasting/data/team_aqueduct_metrics.xlsx)

### AI Use and Limitations

I used AI to help generate and adjust the synthetic
dataset, develop and troubleshoot Google Sheets formulas,
and explore the Monte Carlo simulations.

I defined the analytical questions, built and reviewed
the analyses, and interpreted the results myself.

Team Aqueduct is fictional. Its dataset doesn't contain
real project records, and the exercise cannot be used
to verify outcomes from my professional experience.

The simulations are illustrative rather than validated
predictions. They rely on a small synthetic sample
and assume broadly comparable future conditions.

They don't fully account for changing scope,
dependencies, capacity or differences in work-item
complexity.

For further details, see the
[Team Aqueduct dataset documentation and AI-use notes](https://github.com/jenidr/technical-ba-platform-portfolio/blob/main/03-flow-metrics-forecasting/README.md).

</details>
