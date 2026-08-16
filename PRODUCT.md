# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary user is the **course evaluator**: an SPJIMR professor (and classmates) grading a Design Thinking assignment. They tap through the prototype on a laptop, usually while the author narrates, and judge whether the proposed intervention is understandable, credible and well-observed.

The prototype *portrays* a second audience without being built for them: an MFI field officer working on a phone during a borrower home visit, and a branch manager reviewing flagged cases. Their workflow is the subject matter; the evaluator is the person the artifact must land with.

## Product Purpose

A clickable, non-functional mobile-app prototype that makes a proposed loan-diversion intervention legible in a few minutes of tapping. Success is an evaluator who, without explanation, understands the field officer's workflow and why the intervention plausibly reduces loan diversion.

Problem being addressed: women MFI borrowers in India take loans and informally split them with ineligible family members, or divert funds from the stated purpose. When the other person defaults, the original borrower's credit is damaged.

## Positioning

The intervention sits in a "Do First / High ROI" quadrant because it rides infrastructure that already exists at typical MFI branches — smartphones, scheduled home visits, CIBIL data, KYC biometrics — rather than requiring new hardware or new field routines. It was selected through a structured ideation process (25 ideas → Creative Matrix → Impact–Difficulty Matrix → top two combined into one intervention).

## Operating Context

The prototype is shown, not deployed: a laptop browser during an assignment review or demo conversation, with the author present to narrate. It is walked through linearly at least once, then jumped around non-linearly when someone asks "what if the check fails?"

The workflow it depicts spans two tracks, entered from a role-selector splash:

- **Prevent (screens 1–3):** onboarding diversion-risk scoring at application time, escalating to branch manager review.
- **Detect (screens 4–8):** post-disbursement asset verification during a scheduled home visit, closing into a branch dashboard.

## Capabilities and Constraints

- **The eight-screen flow order is fixed.** The two tracks and their sequence are the assignment deliverable and must not be re-cut, merged, or reordered. Screen 0 (splash / role selector) sits ahead of them as the entry point.
- Everything is simulated. No backend, no API, no database, no network calls. The camera, GPS, fingerprint reader, borrower SMS and manager notifications are scripted; every borrower, coordinate and timestamp is a hard-coded literal in `src/data/mockData.js`.
- **The risk score is computed, not typed.** Two layers over the same six signals (loan-size jump, household loan count, FOIR proximity, activity-amount mismatch, borrower tenure, co-borrower pattern), each scored 0–3:
  - **Deterministic score** — a hand-weighted linear scorecard (weights ×3, ×2.5, ×2, ×1.5, ×0.5, ×1.5), normalised `(raw / 33) × 10`. Bands: 0–3.0 low, 3.1–6.0 medium, 6.1–10 high.
  - **Diversion probability** — a logistic-regression model whose coefficients are fitted OFFLINE on synthetic data by `scripts/train-risk-model.mjs` (`npm run train`, seeded and reproducible) and shipped as `src/data/riskModel.json`. The app only applies the fixed coefficients, so inference is deterministic and explainable (each coefficient is an odds-ratio in log space). There is no ML at runtime, no training data from real borrowers, and no Gen AI — an LLM would break determinism, explainability, and the RBI fair-lending audit story. The model must stay explainable to a borrower and auditable; the UI labels it illustrative.
  - Screen copy must stay consistent with what both layers compute.
- Demo affordances exist so an evaluator can reach any state without restarting: risk-band switch (high / medium / low), GPS match/mismatch toggle, operator match/mismatch toggle, task-list empty-state toggle, and a floating ☰ menu that jumps to any screen. The operator toggle determines which version of the result screen renders.
- Stack is already established: Vite + React, Tailwind CSS, react-router-dom (HashRouter), lucide-react. No other runtime dependencies.
- Mobile-first: a fixed 390px-wide viewport inside a 40px-radius phone frame with a mock device status bar. All tap targets clear 44px.
- Domain terminology carried by the screens: Aadhaar, KYC, CIBIL, FOIR, EMI, MFI, RBI cap, disbursement, diversion, escalation.

## Brand Commitments

Product name is **MFI FieldGuard**, tagline "Loan Verification & Risk Assessment". The app is deliberately institution-neutral: no specific bank, branch or named staff member appears anywhere in the UI. Only generic roles are used — "field officer", "branch manager", "branch". It should read as something any MFI could adopt.

Narrative anchor is a single borrower persona, Savita Devi, with a ₹60,000 sewing-machine loan. Currency is ₹ throughout; dates use the Indian `15 Aug 2026` form. Field-officer screens carry a navy gradient header, branch-manager screens a deep-purple one, so a role switch is visible before the title is read.

## Evidence on Hand

**None.** Every borrower, risk score, coordinate, confidence percentage, dashboard statistic and officer note in this prototype is invented for the assignment. No number here came from field research or real institutional data, and no financial institution is a confirmed partner.

Future work must not add testimonials, benchmarks, adoption figures, accuracy claims, pilot results, or anything else phrased as if it were real institutional data or real research findings.

## Product Principles

1. **Comprehension over completeness.** The evaluator has minutes, not an onboarding session. Anything that does not help them follow the officer's workflow is a cost.
2. **Show the failure path, not just the happy path.** The intervention's value only becomes visible when a check fails — mismatch states are the argument, not an edge case.
3. **Explainable beats clever.** Every score and probability must decompose into signals a manager could read aloud to a borrower. Logistic regression is welcome because its coefficients are readable; Gen AI scoring is not, because "the model said so" fails an audit.
4. **Plausible beats impressive.** The workflow must read as something a real field officer could do on a real visit with the phone they already carry.
5. **Never fake authority.** Invented data stays visibly illustrative; no claim may imply real bank data, real research, or a real pilot.
6. **Every state reachable in one tap.** An evaluator who asks "what about X?" should see X immediately, without replaying the flow.

## Accessibility & Inclusion

No formal standard was established. The depicted end users are low-income women borrowers and field officers working outdoors on phones, which makes legibility at small sizes, bright-light contrast and 44px tap targets reasonable design constraints for the portrayed workflow. Motion respects `prefers-reduced-motion`.
