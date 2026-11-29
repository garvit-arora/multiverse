---
title: Multiverse Product Guide
description: Product and self-hosting guide for Multiverse, Flagsmith, Atlas, Verse, Passports, and Runtime.
---

User-facing documentation for the Multiverse product, including local setup and end-to-end product workflows.

## Contents

- [What is Multiverse?](#what-is-multiverse)
- [How the product works](#how-the-product-works)
- [Start locally with Docker](#start-locally-with-docker)
- [How Multiverse uses Flagsmith](#how-multiverse-uses-flagsmith)
- [Set up self-hosted Flagsmith](#set-up-self-hosted-flagsmith)
- [Register an application](#register-an-application)
- [Register a workflow](#register-a-workflow)
- [Explore with Atlas](#explore-with-atlas)
- [Review behaviour with Verse](#review-behaviour-with-verse)
- [Carry approved intent with Passports](#carry-approved-intent-with-passports)
- [Resolve a profile with Runtime](#resolve-a-profile-with-runtime)
- [Verse AI](#verse-ai)
- [Security and operating boundaries](#security-and-operating-boundaries)
- [Troubleshooting](#troubleshooting)

## What is Multiverse?

Multiverse helps product and engineering teams understand how feature-flag choices affect a real application journey. Connect a staging application to a Flagsmith environment, describe a workflow, and explore selected flag configurations. Multiverse records observable evidence so a team can compare outcomes and keep behaviours that matter.

Multiverse is organized around four product actions:

| Product area | Action | Purpose |
| --- | --- | --- |
| Atlas | Observe | Run authorized workflows across selected flag configurations and collect evidence. |
| Verse | Version | Preserve and compare observed behaviours as reviewable branches. |
| Passports | Carry | Sign and transfer an approved, scoped profile between compatible applications. |
| Runtime | Resolve | Evaluate an incoming profile against the receiving application's declared policy. |

## How the product works

1. Register an application and identify the build being examined.
2. Connect a Flagsmith sandbox or staging environment.
3. Register a workflow that describes a short, repeatable user journey.
4. Ask Atlas to explore selected flag values with a bounded test budget.
5. Review the captured observations and preserve useful behaviours in Verse.
6. Issue a Passport only when an approved profile needs to travel to a compatible application.
7. Let the receiving application resolve that profile under its own policy.

Every observation belongs to the application, build, environment, workflow, and values used for that run. Results are evidence about the tested journey; they do not prove that every possible state is identical.

## Start locally with Docker

### Requirements

- Docker Desktop with its engine running.
- Git and Python 3 installed.
- A staging application that the Multiverse API and worker can reach.

### Start the services

1. Clone the Multiverse repository and open a terminal at the repository root.
2. Generate local application secrets and Passport signing keys:

   ```powershell
   python scripts/generate_secrets.py
   ```

   On Windows installations that use the Python launcher, run `py -3 scripts/generate_secrets.py`. The script creates `.env` if it does not exist and does not overwrite an existing `.env`.

3. Build and start the complete stack:

   ```powershell
   docker compose up --build -d
   ```

   This starts the Multiverse web app, API, Atlas worker, MySQL, Redis, and self-hosted Flagsmith with its PostgreSQL database.

4. Check service state:

   ```powershell
   docker compose ps
   ```

5. Open the local services:

   | Service | Local address |
   | --- | --- |
   | Multiverse | [http://localhost:5173](http://localhost:5173) |
   | Flagsmith | [http://localhost:8000](http://localhost:8000) |
   | Multiverse API health | [http://localhost:8001/health](http://localhost:8001/health) |
   | Multiverse API readiness | [http://localhost:8001/ready](http://localhost:8001/ready) |

The first run builds images and performs database migrations; allow a few minutes. The API and worker need access to a staging target that you own or are authorized to test.

## How Multiverse uses Flagsmith

Flagsmith provides the feature states Atlas explores. Register an authorized staging application, connect the Flagsmith environment with its environment SDK key, and declare the flag values that the workflow should exercise. Atlas runs the same registered journey against the selected values and saves observable outcomes so the team can compare what changed.

In the self-hosted setup, Docker Compose runs Flagsmith Community Edition with PostgreSQL. The Multiverse API and worker communicate with it over the internal Docker network using `http://flagsmith:8000/api/v1/`; the browser-based Flagsmith dashboard is available at `http://localhost:8000`. When using Flagsmith Cloud or another remote instance, use an API URL reachable from the backend service.

The environment SDK key identifies the environment used for evaluation. An optional management API token enables management operations; it is a separate credential, must stay on the server, and should have only the permissions needed for the sandbox. Multiverse uses the selected flag state as input to a bounded, authorized workflow exploration. It does not require production credentials or imply that an exploration covers every possible application state.

### Preview the documentation site

The documentation is built with Mintlify and lives in this `docs/` directory. With Node.js 20.17 or newer installed, run:

```bash
npm i -g mint
mint dev
```

Open [http://localhost:3000](http://localhost:3000) to preview the guide. Keep this process running while using the landing page's **Self-host** link locally.

## Set up self-hosted Flagsmith

1. Open [http://localhost:8000](http://localhost:8000) and create the initial Flagsmith administrator and an organization.
2. Create a project for the application you want to examine.
3. Add a non-production environment such as `sandbox`.
4. Create the feature flags the journey will use. Start with one boolean flag such as `new_checkout`.
5. Open the environment's settings or SDK keys page and copy the **environment key**. This key is used to evaluate flags for that environment.
6. In Multiverse, connect the application to the Flagsmith environment using the environment key.

The Multiverse API reaches local Flagsmith over the Docker network at `http://flagsmith:8000/api/v1/`. In the browser, the Flagsmith interface is at `http://localhost:8000`. Do not enter browser `localhost` as an endpoint for a Render-hosted API; in that case, localhost points to the Render service.

An optional Flagsmith organization management API token is different from an environment key. Keep it private, grant only the permissions needed for the sandbox, and never put it in browser code or a `VITE_*` variable.

## Register an application

1. Open **Applications** in the Multiverse dashboard.
2. Choose **Register application** and provide a recognizable name, base URL, and build identifier.
3. Use an application that your team owns or is explicitly authorized to test.
4. Connect the Flagsmith Cloud or self-hosted environment and paste its environment key in the environment-key field.
5. Save the application and confirm its connection status before creating an exploration.

The target must be reachable from both the API and Atlas worker. A URL containing `localhost` points to the container where the request runs, not automatically to your host computer.

## Register a workflow

1. Open the registered application's setup area.
2. Give the workflow a clear name, such as `Checkout journey`.
3. Choose a stable start path, for example `/` or `/checkout`.
4. Add a small number of visible actions, such as navigation to a path and a screenshot checkpoint.
5. Save the workflow, then select it in Atlas.

Keep workflows deterministic and short. Use a test account and staging data. Avoid destructive actions, real payments, and personal customer information. The setup UI should be used to describe steps; do not paste untrusted workflow JSON.

## Explore with Atlas

1. Open **Atlas** and select the application and workflow.
2. Choose the feature flags and values to compare, such as `new_checkout: false` and `new_checkout: true`.
3. Choose an exploration strategy and a modest test budget. Increase the budget only when the configuration space requires it.
4. Start the exploration. The API queues work for the background worker; the page updates with run status and evidence.
5. Review completion state, executions, failures, screenshots, visited paths, and distinct behaviours.
6. Refresh the run list from the page when you need to reconcile its latest state.

If no workflow appears, register one in the selected application's setup area. If the Start exploration action is disabled, check that an application, connected environment, and workflow are selected and that the API and worker are ready.

## Review behaviour with Verse

Verse stores behaviours and their revisions as a reviewable history. Open **Verse** to inspect a branch, compare revisions, and understand what was kept. Keep the application and evidence context with any branch that will be used by another teammate.

## Carry approved intent with Passports

A Passport is a signed artifact that carries an approved, scoped profile. It is not a user login credential and it cannot grant capabilities the receiving application has not declared.

1. Review the profile and declared capabilities.
2. Issue the Passport with the intended issuer, audience, scope, and expiry.
3. Store or transfer the signed artifact using an approved channel.
4. Verify its signature and claims before a receiving app uses it.

The private Ed25519 key must remain server-side and must never be committed. The matching public key is used to verify signatures.

## Resolve a profile with Runtime

Runtime evaluates a compatible profile using the receiving app's policy and current feature state. The receiving application remains responsible for authorization and for deciding which declared capabilities it will honor. Treat a denied or expired profile as a normal policy outcome.

## Verse AI

Verse AI is a project-scoped product guide. Select a project to ask about its registered applications, workflows, explorations, branches, and observations. It can explain evidence or propose a safe next step. Verify recommendations against the underlying records before changing configuration.

Any action that changes a system should require clear user intent and use the application's supported, scoped operation. Do not treat generated explanations as test evidence or a substitute for authorization.

## Security and operating boundaries

- Test only systems you own or are authorized to assess.
- Prefer sandbox and staging environments with synthetic data.
- Keep `.env`, Firebase service-account files, Flagsmith management tokens, database passwords, and Passport private keys out of Git and screenshots.
- Set HTTPS, strong unique secrets, persistent database backups, and restricted network access before deploying services publicly.
- Restrict Flagsmith management permissions to the smallest useful scope.
- Atlas results cover only the tested build, workflow, environment, and flag values.
- A Passport does not bypass application authentication or authorization.

To stop local services while keeping their data, run `docker compose down`. To also permanently delete local database and storage volumes, run `docker compose down -v`.

## Troubleshooting

### Flagsmith rejects the supplied key

Use the SDK/environment key copied from the exact Flagsmith environment connected to the application. Do not paste an organization management token in the environment-key field.

### Atlas says no workflow is registered

Go to the selected application's setup section, register and save a workflow, then return to Atlas and select it.

### The application cannot be reached

Open the target from the worker's network. Inside a container, `localhost` means that container. A host-based development app may need a host gateway address; a staging URL reachable by the Docker host is often simpler.

### A service is not ready

Check `docker compose ps`, then inspect logs for the relevant service, for example `docker compose logs -f api worker flagsmith`. The API endpoints are `/health` and `/ready` on port 8001.

### Passport signing key is missing

Generate local Passport keys with `python scripts/generate_secrets.py`. For a deployed service, mount or provision the private key at the configured server-side path and protect it as a secret.

### Reset all local data

`docker compose down -v` removes Compose volumes, including local Flagsmith and Multiverse database records and uploaded files. This is destructive; back up anything you need first.

## Project links

- [Multiverse source code](https://github.com/garvit-arora/multiverse)
- [Multiverse credentials and setup reference](https://github.com/garvit-arora/multiverse/blob/main/CREDENTIALS.md)
- [Mintlify documentation](https://mintlify.com/docs)
