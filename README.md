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
- [Self-hosting Flagsmith](#self-hosting-flagsmith)
- [Documentation site](#documentation-site)
- [Responsible use](#responsible-use)
- [Quick setup](#quick-setup)
- [How Multiverse uses Flagsmith](#how-multiverse-uses-flagsmith)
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

## Self-hosting Flagsmith

The local development stack runs Flagsmith Community Edition in Docker Compose, backed by a local PostgreSQL container. The same Compose project also starts the Multiverse web app, API, worker, MySQL, and Redis. You do not need a separate hosted Flagsmith account to try the local self-hosted setup.

### Start the stack

1. Install and start Docker Desktop, then clone this repository and open a terminal in its root directory.
2. Create the local environment file and Passport signing keys if you have not already done so:

   ```powershell
   python scripts/generate_secrets.py
   ```

   If Python is launched as `py` on your machine, use `py -3 scripts/generate_secrets.py`. The script does not overwrite an existing `.env`.
3. Start the services:

   ```powershell
   docker compose up --build -d
   ```

4. Wait for the containers to become healthy, then open:

   - Flagsmith: <http://localhost:8000>
   - Multiverse: <http://localhost:5173>
   - Multiverse API health: <http://localhost:8001/health>

   Use `docker compose ps` to check container status and `docker compose logs -f flagsmith api worker` to inspect service logs. The first build and Flagsmith database migration can take a few minutes.

### Configure Flagsmith for Multiverse

1. At <http://localhost:8000>, create the initial Flagsmith administrator and an organization.
2. Create a project and a non-production environment for your authorized test application. Add the feature flags that the workflow will exercise, for example a boolean `new_checkout` flag.
3. In the environment's settings or SDK keys page, copy its **environment key**. In Multiverse, open **Applications**, choose your application, and connect that environment using the key. The environment key is used to evaluate flags; it is different from a management API token.
4. If you need Multiverse's management features, create an organization API token in Flagsmith under **API Access**. Put it in `FLAGSMITH_MANAGEMENT_API_TOKEN` in the local `.env`, then restart the API and worker:

   ```powershell
   docker compose restart api worker
   ```

   Keep this token private. Do not put it in a `VITE_*` setting, browser code, screenshots, or Git.
5. In the Multiverse application setup, register a workflow and then run a small Atlas exploration against your staging application.

Inside Docker Compose, the API reaches Flagsmith at `http://flagsmith:8000/api/v1/`; `localhost` inside the API container refers to that container itself. From your browser, use `http://localhost:8000` to access the Flagsmith dashboard. For more environment variables, credentials, and security notes, see [CREDENTIALS.md](CREDENTIALS.md).

### Stop or reset local services

Stop the containers while preserving their data:

```powershell
docker compose down
```

To remove the local database and Flagsmith data as well, run `docker compose down -v`. This permanently deletes the local Compose volumes, including stored Flagsmith configuration and Multiverse records.

## Documentation site

The product guide is a [Mintlify](https://mintlify.com) site in the [`docs/`](docs/) directory. To preview it locally, install Node.js 20.17 or newer, clone this repository, and run:

```bash
cd multiverse/docs
npm i -g mint
mint dev
```

Open <http://localhost:3000>. The landing-page **Self-host** button points to this preview locally. For Mintlify hosting, connect the repository and set the docs directory to `/docs`; configure `VITE_DOCS_URL` to the published docs URL when building the frontend. The setup and product walkthrough live in [`docs/Multiverse-Product-Guide.md`](docs/Multiverse-Product-Guide.md).

## Responsible use

- Test only applications you own or have permission to assess.
- Use staging targets and non-production feature environments.
- Keep test budgets appropriate to the size of the configuration space.
- Treat every result as evidence for the specific build and journey that produced it.
- Review Passport scope and expiry before sharing a profile.

## Quick setup

Run the complete local stack, including self-hosted Flagsmith, with Docker Compose:

```bash
git clone https://github.com/garvit-arora/multiverse.git
cd multiverse
python scripts/generate_secrets.py
docker compose up --build -d
```

On Windows, use `py -3 scripts/generate_secrets.py` if `python` is not available. When the containers are ready, open Multiverse at <http://localhost:5173> and Flagsmith at <http://localhost:8000>. Create a Flagsmith project, a non-production environment, and a feature flag; then register your authorized staging application in Multiverse, connect that environment with its environment key, and register a workflow before starting an Atlas exploration. See [CREDENTIALS.md](CREDENTIALS.md) for environment variables and deployment credentials, or follow the [step-by-step product guide](docs/Multiverse-Product-Guide.md).

## How Multiverse uses Flagsmith

Flagsmith supplies the feature-flag state that Multiverse explores. In the Applications setup, a user connects a registered target to a Flagsmith environment with that environment's SDK key. The API validates the connection and stores the environment credential encrypted; Atlas uses the connected environment and declared flag values while running the registered journey, then records the resulting observable evidence against that application, build, and workflow. This lets a team compare how selected flag combinations affect the same customer journey.

The repository's Docker Compose setup runs Flagsmith Community Edition and its PostgreSQL database alongside the Multiverse API and worker. The API reaches it over the internal Compose network at `http://flagsmith:8000/api/v1/`. A Flagsmith management API token is optional for management operations and is kept server-side; it is separate from the environment SDK key. Use a sandbox or staging environment, not production. The complete setup and connection steps are in [Self-hosting Flagsmith](#self-hosting-flagsmith) and the [Mintlify guide](docs/Multiverse-Product-Guide.md#set-up-self-hosted-flagsmith).

## Getting started

Open the [Multiverse dashboard](https://multiverse-qbtz.onrender.com), create an account, and register a reachable staging application. Atlas needs a connected Flagsmith environment and at least one registered workflow before it can start an exploration.

For a self-hosted installation, begin with [CREDENTIALS.md](CREDENTIALS.md) for the service configuration and setup requirements. Never commit `.env` files, private signing keys, Firebase service-account files, or Flagsmith credentials.

## Project information

- **License:** [MIT](LICENSE)
- **Repository:** [garvit-arora/multiverse](https://github.com/garvit-arora/multiverse)
- **Product:** [multiverse-qbtz.onrender.com](https://multiverse-qbtz.onrender.com)
