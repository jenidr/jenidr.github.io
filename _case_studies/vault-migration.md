---
layout: article
title: "Understanding Users Before Migrating Secrets"
summary: "Led user interviews and facilitated story mapping to turn migration challenges into an agreed MVP and release plan."
skills: "User research · Story mapping · MVP planning"
permalink: /case-studies/vault-migration/
order: 1
---

# Understanding Users Before Migrating Secrets

## On this page
{: .no_toc .toc-inline-title }

* Table of contents
{:toc}

Migrating from HashiCorp Vault to AWS Secrets Manager
wasn't just a technical change. Our Platform Team
maintained a customised Vault implementation with
operational risks, complex administration and increasing
maintenance costs.

We needed to understand how people used the service
before planning its replacement.

<dl class="case-facts">
  <div class="case-fact">
    <dt>Individual interviews</dt>
    <dd>12</dd>
  </div>

  <div class="case-fact">
    <dt>Platform Team group interviews</dt>
    <dd>1</dd>
  </div>

  <div class="case-fact">
    <dt>Stakeholder groups represented</dt>
    <dd>7</dd>
  </div>
</dl>

<dl class="case-overview">
  <div>
    <dt>The challenge</dt>
    <dd>
      Replace a complex legacy service without disrupting
      important user workflows.
    </dd>
  </div>

  <div>
    <dt>My contribution</dt>
    <dd>
      Stakeholder interviews, research validation,
      story-mapping facilitation and release planning.
    </dd>
  </div>

  <div>
    <dt>The result</dt>
    <dd>
      A shared understanding of user needs and an agreed
      MVP and second-release plan.
    </dd>
  </div>
</dl>

## User Research & Findings

I worked with one of the Platform Owners to identify stakeholders
and prepare interview questions. I facilitated the interviews,
while a UX designer documented the sessions.

The UX designer led the initial research synthesis,
which we reviewed together.

### Example Interview Questions

We used open-ended questions to explore existing
workflows, pain points and what users valued.

| Interview question | Research objective |
| --- | --- |
| Do you use the UI, CLI or other integrations? | Understand workflows and access methods. |
| Think of your last interaction with Vault. What was difficult? | Identify pain points through recent experiences. |
| What worked well? | Identify capabilities worth preserving. |

[Explore the reconstructed interview guide](https://github.com/jenidr/technical-ba-platform-portfolio/blob/main/02-vault-to-aws-sm-migration/discovery/interview-guide.md)

<figure class="case-artifact">
  <img
    src="{{ '/assets/case-study-artifacts/vault-migration/research-themes.svg' | relative_url }}"
    alt="Six research themes identified during the Vault migration discovery: discoverability, ownership and duplication, access and administration, developer workflows, migration experience, and what worked well."
    width="997"
    height="279"
    loading="lazy">

  <figcaption>
    <strong>Research themes overview.</strong>
      Six themes identified during discovery,
      reconstructed for this portfolio.

    <a 
      href="{{ '/assets/case-study-artifacts/vault-migration/research-themes.svg' | relative_url }}"
      target="_blank"
      rel="noopener noreferrer"
      aria-describedby="external-link-hint">
      View full-size research diagram↗
    </a>
  </figcaption>
</figure>

<details class="case-disclosure" markdown="1">
<summary>Detailed research findings</summary>

### Different Users, Different Needs

  <p class="table-scroll-hint" id="vault-users-hint" hidden>
    ↔ Scroll horizontally to view all columns.
  </p>

  <div class="table-scroll"
      role="region"
      aria-label="Vault user groups and interactions"
      aria-describedby="vault-users-hint">

    <table>
      <caption>
        How stakeholder groups interacted with Vault
      </caption>

      <thead>
        <tr>
          <th scope="col">User groups</th>
          <th scope="col">Typical interaction with Vault</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <th scope="row">Developers, Tech Leads and Architects</th>
          <td>Primarily used the CLI to create, update and retrieve secrets for development and integration workflows.</td>
        </tr>

        <tr>
          <th scope="row">Project Managers, Product Owners and Quality Analysts</th>
          <td>Primarily used the UI for role-specific workflows, including accessing test credentials, reading secrets and, for some roles, maintaining shared test-user credentials.</td>
        </tr>
      
      <tr>
          <th scope="row">Platform Team</th>
          <td>Administered Vault, managed user onboarding and offboarding, maintained user-synchronisation workflows, updated access and denial policies, and supported the service's operation and security.</td>
        </tr>

      </tbody>
    </table>
  </div>

### Key Research Findings

  <p class="table-scroll-hint" id="vault-research-findings-hint" hidden>
    ↔ Scroll horizontally to view all columns.
  </p>

  <div class="table-scroll"
      role="region"
      aria-label="Vault research findings and migration implications"
      aria-describedby="vault-research-findings-hint">

    <table>
      <caption>
        Research findings and implications for migration planning
      </caption>

      <thead>
        <tr>
          <th scope="col">Research theme</th>
          <th scope="col">What we learned</th>
          <th scope="col">Implication for migration planning</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <th scope="row">Discoverability</th>
          <td>Users often needed to know the exact path to find a secret.</td>
          <td>Consider how users could locate authorised secrets without memorising paths.</td>
        </tr>

        <tr>
          <th scope="row">Ownership and duplication</th>
          <td>Shared credentials were sometimes duplicated, causing inconsistent values and errors. Ownership wasn't always clear.</td>
          <td>Explore clearer ownership, naming conventions and management practices.</td>
        </tr>

        <tr>
          <th scope="row">Permissions and administration</th>
          <td>Some users were unaware of their existing permissions. Our Platform Team also relied on cumbersome custom processes for membership and policy management.</td>
          <td>Improve permission awareness and investigate simpler administrative workflows.</td>
        </tr>

      <tr>
          <th scope="row">Developer workflows and integrations</th>
          <td>CLI users valued their existing workflows. Developers, Tech Leads and Architects also wanted better CI/CD integration.</td>
          <td>Preserve important technical workflows and investigate integration requirements.</td>
      </tr>

      <tr>
          <th scope="row">Authentication and migration safety</th>
          <td>Many users wanted access without requiring a VPN. Concerns were also raised about migration errors and the need for a controlled transition.</td>
          <td>Evaluate secure access options and plan a gradual migration with appropriate validation.</td>
      </tr>
        
      </tbody>
    </table>
  </div>

Not everything needed to change. Users generally found Vault straightforward once they had the right access.

These findings informed migration planning but were not automatically approved implementation requirements.

</details>

## Story Mapping & Release Planning

I prepared the initial story map and facilitated a
collaborative Mural workshop with the Platform Team.
Together, we refined user activities, identified
technical dependencies and discussed release priorities.

I then helped agree the MVP and second-release scope
with the Tech Lead, Product Owner and Platform Owners.
Technical investigations were tracked separately as spikes.

<figure class="case-artifact case-artifact--wide">
  <img
    src="{{ '/assets/case-study-artifacts/vault-migration/story-map-preview.png' | relative_url }}"
    alt="Reconstructed Vault to AWS Secrets Manager story map. The top rows show user types, activities and narrative flow. Below, user stories are organised into two planned releases: an initial MVP and broader migration."
    loading="lazy">

  <figcaption>
    <strong>User story map.</strong>
      Reconstructed and anonymised from our workshop,
      showing planned rather than delivered releases.

    <a
      href="{{ '/assets/case-study-artifacts/vault-migration/story-map.pdf' | relative_url }}"
      target="_blank"
      rel="noopener noreferrer"
      aria-describedby="external-link-hint">
      Explore the full story map↗
    </a>
  </figcaption>
</figure>

### Planned Release Strategy

  <dl class="case-releases">
    <div>
      <dt>Release 1 — MVP</dt>
      <dd>
        Enable core AWS Secrets Manager workflows for the
        Platform Team and two pilot teams. Validate access
        and integrations using dummy secrets.
      </dd>
    </div>

    <div>
      <dt>Release 2 — Broader migration</dt>
      <dd>
        Extend automation, migrate additional teams
        and work towards retiring Vault.
      </dd>
    </div>
  </dl>

<details class="case-disclosure" markdown="1">
<summary>Technical responsibilities and automation</summary>

The proposed responsibility model separated secret
provisioning from secret-value management. CI/CD workflows would manage secret structures,
while authorised users would maintain values.

  <p class="table-scroll-hint" id="secrets-management-responsibilities-hint" hidden>
    ↔ Scroll horizontally to view all columns.
  </p>

  <div class="table-scroll"
      role="region"
      aria-label="Planned secrets management responsibilities"
      aria-describedby="secrets-management-responsibilities-hint">

    <table>
      <caption>Intended responsibilities for managing secrets in AWS Secrets Manager</caption>

      <thead>
        <tr>
          <th scope="col">Actor</th>
          <th scope="col">Intended responsibility</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <th scope="row">CI/CD workflows</th>
          <td>Create and delete secret structures through predefined automation.</td>
        </tr>

        <tr>
          <th scope="row">Authorised users</th>
          <td>Add, read and update secret values through the AWS Management Console.</td>
        </tr>

        <tr>
          <th scope="row">Applications and services</th>
          <td>Retrieve authorised secrets during execution.</td>
        </tr>

        <tr>
          <th scope="row">Platform Team</th>
          <td>Maintain shared capabilities, access patterns and supporting workflows.</td>
        </tr>
      </tbody>
    </table>
  </div>
  
</details>

## Example: User Story & Acceptance Criteria

<section class="case-artifact case-artifact--card" aria-labelledby="example-story-title">
  <h3 id="example-story-title">
    IAM Permissions for human users.
  </h3>

  <div class="case-user-story">
    <p>
      <strong>As a</strong> member of a stream-aligned team,
    </p>
    <p>
      <strong>I want to</strong> manage authorised secret
      values and versions,
    </p>
    <p>
      <strong>So that</strong> my team can maintain credentials
      without creating or deleting secret resources.
    </p>
  </div>

  <p
    class="table-scroll-hint"
    id="story-ac-scroll-hint"
    hidden>
    ↔ Scroll horizontally to view all columns.
  </p>

  <div
    class="table-scroll"
    aria-label="Example user story acceptance criteria"
    aria-describedby="story-ac-scroll-hint">

    <table>
      <caption>
        Acceptance criteria
      </caption>

      <thead>
        <tr>
          <th scope="col">AC</th>
          <th scope="col">Given</th>
          <th scope="col">When</th>
          <th scope="col">Then</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <th scope="row">Read values</th>
          <td>I am authorised to read a secret</td>
          <td>I request its current value through the AWS UI</td>
          <td>I can view the secret value</td>
        </tr>

        <tr>
          <th scope="row">Team access</th>
          <td>A secret belongs to a team I am not authorised to access</td>
          <td>I attempt to view or modify its value</td>
          <td>Access is denied</td>
        </tr>

        <tr>
          <th scope="row">Creation restriction</th>
          <td>I have the human-user IAM role</td>
          <td>I attempt to create a secret resource</td>
          <td>The operation is denied</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>
    <a
      href="https://github.com/jenidr/technical-ba-platform-portfolio/blob/main/02-vault-to-aws-sm-migration/work-items/examples/human-secret-value-access.md"
      target="_blank"
      rel="noopener noreferrer">
      View complete user story and acceptance criteria
    </a>
  </p>

  <p>
    <a
      href="https://github.com/jenidr/technical-ba-platform-portfolio/tree/main/02-vault-to-aws-sm-migration/work-items">
      Explore additional work-item examples
    </a>
  </p>
</section>

## Reflections & Success Measures

I left the project before adoption began, so I cannot
confirm the migration's implementation or adoption results.

### How I Would Measure Success

Beyond completing the technical migration, I would evaluate:

* **Adoption:** Teams successfully onboarded to AWS Secrets Manager.
* **Reliability:** Errors and failures in automated workflows.
* **Support:** Recurring tickets and documentation gaps.
* **Developer experience:** Feedback on usability and self-service.
* **Migration readiness:** Progress towards retiring Vault.

[Explore proposed migration success metrics](https://github.com/jenidr/technical-ba-platform-portfolio/tree/main/02-vault-to-aws-sm-migration/migration-evaluation)

### Key Takeaway

This experience reinforced that platform users have
different needs, even when they rely on the same service.

As a BA, my role was to bring those perspectives
together, challenge assumptions and help the team
make informed decisions about migration priorities.