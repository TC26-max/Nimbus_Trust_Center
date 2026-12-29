# Changelog

## 1.2.2 (2026-12-29)

- Change management for the AI (NC-PR-20) says how a change is tried before customers get it, and links to the results.
- The workflows pin their actions to a commit, and Dependabot proposes updates every week. The two test packages are up to date.

## 1.2.1 (2026-12-29)

- The page no longer asks for a visitor counter that was never switched on. That request failed on every visit.

## 1.2.0 (2026-12-29)

- The same look as the agent it governs: a yellow safety band, black and white, and lettering drawn after road signs. Tables stack into cards on a phone.
- Six more controls prove themselves. The daily job reads the agent's nightly attacks, its scored answers, its open problems and the newest test run (NC-DE-04, NC-DE-05, NC-ID-06, NC-RS-06, NC-PR-17, NC-PR-19).
- A script does the made-up staff's paperwork, so that a simulated sign-off or exception can't go stale and stop the site (T-13). One control stays overdue on purpose.
- The job also runs after a merge that changes the data or the checks, and it fails loudly when it can't publish.
- Evidence reads as a sentence: "Checked today", "Signed off Oct 13, 2026", "Overdue since Jul 20, 2026".
- `security.txt` renews itself while the daily job runs.

## 1.1.0 (2026-12-29)

- The AI inventory describes the new Nimbus support agent: it can ask for a refund, and four rules in code decide. The sales assistant is marked as retired and stays on the register.
- The daily evidence job collects the agent's own numbers: attacks sent, how many the AI went along with, how many got through and how many answers were right.
- Adversarial testing (NC-DE-05), output monitoring (NC-DE-04) and post-incident review (NC-RS-06) point at public results.

## 1.0.1 (2026-12-28)

- The AI system inventory, the vendor register and the README name the model that answers: Gemini 3.5 Flash-Lite. Google retired Gemini 2.5 Flash on December 1, 2026 and had been answering its requests with the newer model.
- The control mapper asks for the current model by name even where the old one is still configured, and `/api/health` reports it.
- Setup notes moved to `docs/DEPLOY.md`.

## 1.0.0 (2026-09-15)

First release.

- Trust Center front door and nine Control Room views generated from one data set (54 controls, 5 AI systems, 15 risks, 7 vendors, 8 policies, 4 exceptions, 44 glossary terms).
- Crosswalk to NIST CSF 2.0 (all six functions), CIS Controls v8.1 with IG flags, SOC 2 TSC, and NIST AI RMF 1.0; legal drivers as columns (Texas SB 2610, Texas HB 149, Texas breach notification, PCI DSS SAQ A, GDPR, HIPAA BAA, EU AI Act with the 2026 Omnibus dates).
- AI inventory with runtime permissions, oversight, logging, kill switch, AI RMF rows, and vendor due diligence.
- Daily evidence job (headers, transport, security.txt, dependency audit, gates, secret scan, policy and exception freshness, inventory completeness) with freshness and drift on every control.
- Quantified loss scenario (triangular sampling, 10,000 trials, seeded) with control levers and the SB 2610 safe-harbor toggle.
- Two-page board brief generated from the data, printable.
- Control mapper: keyword shortlist, model choice restricted to the shortlist, server-side validation, keyword fallback, fair-use limiter, input caps, no storage.
- Plain and Technical reader modes; dark and light themes; real versus simulated labels on every card.
- Gates: static, endpoint, ui; mapper gold-set eval; findings register with a gate per fixed finding.
- Security headers: hash-pinned CSP for scripts and the stylesheet, HSTS, nosniff, frame denial, referrer and permissions policies, COOP and CORP.
