# Nimbus Trust Center

**[nimbus-trust-center.vercel.app](https://nimbus-trust-center.vercel.app)**

How a security team would document an AI agent. The agent is real: [Nimbus](https://nimbus-ai-demos.vercel.app) answers questions, asks for refunds and gets attacked every night. The company around it is made up, and every card says **Real** or **Simulated**.

![The front page of the Nimbus Trust Center](backend/og-image.png)

## Where to look

1. [AI Systems](https://nimbus-trust-center.vercel.app/#ai): what each AI may do, what stops it, who approves, and how it's switched off.
2. [Evidence](https://nimbus-trust-center.vercel.app/#evidence): what a daily job found on the live sites this morning, down to how many attacks got through last night.
3. [Controls](https://nimbus-trust-center.vercel.app/#controls): paste a question from a security questionnaire and get the controls that answer it.
4. [Board Brief](https://nimbus-trust-center.vercel.app/#board): the same data in two pages for people who decide.

## How it works

54 controls sit in one library and map to NIST CSF 2.0, CIS Controls v8.1, SOC 2 and the NIST AI RMF, with Texas SB 2610, Texas HB 149 and the EU AI Act beside them. 21 are real, and a daily job checks every one of those.

- `data/` and `policies/` hold everything the site says. `build.mjs` checks every reference and writes one page.
- `eval/evidence-collect.mjs` runs daily, records what it saw in `evidence/`, and publishes it.
- `tools/simulated-staff.mjs` does the paperwork of the made-up company's staff.
- `backend/api/map.js` maps a question to controls. The AI may only pick from a shortlist that code gives it.

```
npm ci && npm test
```

## What it doesn't prove

There is no auditor, no SOC 2 report and no staff. The job reads public pages and this repository, not a cloud account or an identity provider. The mapper was scored on questions written by the person who tuned it.

## Responsible disclosure

Report a problem [privately on GitHub](https://github.com/TC26-max/Nimbus_Trust_Center/security/advisories/new).

Built by Emilio Rigales with AI. [What changed](CHANGELOG.md), [how to deploy it](docs/DEPLOY.md), [how the data is laid out](docs/DATA-MODEL.md).
