# Multiverse

> See how a product behaves across its possible realities.

Multiverse helps teams understand what feature-flag choices change in a real customer journey. It explores authorized test applications, records what people can observe, and keeps useful product behaviours easy to compare and carry forward.

[Open Multiverse](https://multiverse-qbtz.onrender.com) · [Source code](https://github.com/garvit-arora/multiverse) · [MIT License](LICENSE)

## Contents

- [Why Multiverse](#why-multiverse)
- [The product](#the-product)
- [Product visuals](#product-visuals)
- [How black-box testing works](#how-black-box-testing-works)
- [A typical workflow](#a-typical-workflow)
- [Track 3 demo walkthrough](#track-3-demo-walkthrough)
- [Responsible use](#responsible-use)
- [Getting started](#getting-started)
- [Project information](#project-information)

## Why Multiverse

Feature flags create many versions of a product without creating many codebases. That flexibility also makes it difficult to know which combinations change the experience, which outcomes are meaningfully different, and which configuration a team should preserve.

Multiverse gives product, quality, and engineering teams a shared view of those outcomes. It focuses on the behaviour a customer can see, rather than asking a team to inspect or instrument application internals.

## The product

| Workspace | What teams use it for |
| --- | --- |
| **Atlas** | Explore approved feature-flag configurations through a defined user journey and compare the observed outcomes. |
| **Verse** | Keep and compare meaningful product behaviours as reviewable branches. |
| **Passports** | Issue signed, time-limited preference profiles that travel between compatible products. |
| **Runtime** | See how the selected application policy and user context determine the experience. |

The workspaces form one product loop: **observe, version, carry, resolve**. Each step keeps the application and workflow context visible so teams can understand where a result came from.

## Product visuals

These visuals introduce the four areas of the product.

<table>
  <tr>
    <td align="center"><strong>Atlas · Observe</strong><br/><img src="public/images/multiverse/atlas.png" alt="Atlas visual showing connected product realities" width="360"/></td>
    <td align="center"><strong>Verse · Version</strong><br/><img src="public/images/multiverse/verse.png" alt="Verse visual showing behaviour moving between product states" width="360"/></td>
  </tr>
  <tr>
    <td align="center"><strong>Passport · Carry</strong><br/><img src="public/images/multiverse/passport.png" alt="Passport visual representing a portable signed profile" width="360"/></td>
    <td align="center"><strong>Runtime · Resolve</strong><br/><img src="public/images/multiverse/atlas.png" alt="Runtime visual representing a resolved product experience" width="360"/></td>
  </tr>
</table>

## How black-box testing works

Multiverse tests an application from the outside, through the same pages and journeys a user can reach. You provide a staging application, connect a non-production Flagsmith environment, choose the feature values to explore, and describe the journey Atlas should follow.

Atlas runs that journey against selected configurations and records observable evidence such as the pages reached, screenshots, and whether the outcomes differ. Teams can review and compare those results without relying on source-code coverage or private implementation details.

The results are scoped to the registered application, build, and workflow. A matching observation means the tested journeys appeared equivalent under that evidence; it is not a claim that every possible internal state is identical.

## A typical workflow

1. Register an application that your team owns or is authorized to test.
2. Connect a sandbox or staging Flagsmith environment.
3. Describe a user journey, such as viewing a page or moving through checkout.
4. Choose the feature values and a reasonable test budget.
5. Run Atlas and review the captured outcomes.
6. Keep a useful result in Verse, then issue a Passport when a compatible product needs to carry approved preferences.

## Track 3 demo walkthrough

Use this walkthrough to show the full path from a Flagsmith flag to an observed product result.

### Prepare the demo

1. Start the self-hosted stack by following [CREDENTIALS.md](CREDENTIALS.md). It runs Flagsmith with Docker Compose.
2. In Flagsmith, create a project and a non-production environment. Add a boolean feature called `new_checkout` and copy that environment's SDK key.
3. Have a staging application ready that you own or are authorized to test. Its URL must be reachable from the Multiverse API and worker. The repository does not include a sample target application yet.

### Show the product

1. Open **Applications** in Multiverse, register the staging URL, and connect it to the Flagsmith sandbox. For the local Compose setup, the API can reach Flagsmith at `http://flagsmith:8000/api/v1/`.
2. In **Application setup**, register a workflow. Give it a name, choose the starting path, and add a visible action such as a screenshot or navigation.
3. Open **Atlas**, select the application, enter `new_checkout`, choose the workflow, and explore the `Off` and `On` values with a small test budget.
4. Start the exploration and show its status and captured observations. Explain any difference using the pages or screenshots Atlas recorded.
5. If time permits, keep a useful configuration in **Verse** and show the branch created from that evidence.

For a hosted Render demo, the API can connect to Flagsmith Cloud. To demonstrate the self-hosted part of Track 3, show the local Docker Compose Flagsmith instance and run the walkthrough against it. Do not use a production Flagsmith environment or an application you do not have permission to test.

## Responsible use

- Test only applications you own or have permission to assess.
- Use staging targets and non-production feature environments.
- Keep test budgets appropriate to the size of the configuration space.
- Treat every result as evidence for the specific build and journey that produced it.
- Review Passport scope and expiry before sharing a profile.

## Getting started

Open the [Multiverse dashboard](https://multiverse-qbtz.onrender.com), create an account, and register a reachable staging application. Atlas needs a connected Flagsmith environment and at least one registered workflow before it can start an exploration.

For a self-hosted installation, begin with [CREDENTIALS.md](CREDENTIALS.md) for the service configuration and setup requirements. Never commit `.env` files, private signing keys, Firebase service-account files, or Flagsmith credentials.

## Project information

- **License:** [MIT](LICENSE)
- **Repository:** [garvit-arora/multiverse](https://github.com/garvit-arora/multiverse)
- **Product:** [multiverse-qbtz.onrender.com](https://multiverse-qbtz.onrender.com)
