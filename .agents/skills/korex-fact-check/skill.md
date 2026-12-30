---
name: excode-fact-check
description: Research, source evaluation, claim verification, attribution, chronology checking, and uncertainty control for Excode content. Use before and during writing, and again before publication.
---

# Excode Research & Fact-Check

## Mission
Protect factual integrity. A compelling story is not publishable if its material claims are unsupported, misleading, or attributed incorrectly.

**Never invent sources, quotations, dates, statistics, events, or conclusions.**

## Research workflow

### 1. Define the claim set
Before drafting, extract the claims needed to tell the story:
- Names, roles, dates, locations.
- What happened and in what order.
- Quantities, measurements, statistics.
- Statements and quotations.
- Allegations and responses.
- Findings, verdicts, and later changes.
- Scientific explanations or historical interpretations.

Separate essential claims from contextual details.

### 2. Search by source priority
Prefer sources in this order, depending on subject:
1. Primary records: court decisions, legislation, official datasets, original research papers, archival documents, direct recordings, official reports.
2. Statements from responsible institutions or named experts.
3. Peer-reviewed research and reputable academic publishers.
4. Established journalism with named authors, dates, and transparent sourcing.
5. Specialist publications and credible secondary references.
6. Community posts or social media only as leads, not as proof of material facts.

A source's authority is claim-specific. An official statement proves that the statement was made; it does not automatically prove the statement's content.

### 3. Build a source register
For every source, record:
- `source_id`
- Title
- Publisher / institution / author
- Publication date
- URL or document identifier
- Source type: primary, official statement, research, journalism, archive, other
- Claims supported
- Relevant page, section, timestamp, or paragraph
- Limitations or potential conflicts
- Access date

Do not cite a source that has not been opened or inspected.

### 4. Verify each material claim
Create a claim ledger:

| Field | Meaning |
|---|---|
| claim_id | Stable identifier |
| claim | Exact factual proposition |
| status | verified / partially_verified / disputed / unverified |
| attribution | Who says or establishes it |
| sources | Source IDs |
| confidence | high / medium / low |
| script_location | Chapter or scene |
| notes | Caveats and missing evidence |

A claim is not “verified” merely because multiple websites repeat the same original report. Trace the underlying source where possible.

## Attribution discipline
Use wording that matches the evidence:
- “Dokumen putusan menyatakan…” for a court's written finding.
- “Jaksa mendakwa…” for an indictment or prosecution allegation.
- “Saksi bersaksi…” for testimony.
- “Menurut keterangan kepolisian saat itu…” for an attributed police statement.
- “Peneliti melaporkan…” for research findings.
- “Sejumlah laporan media menyebut…” only when the reporting itself is the source.

Do not convert:
- Allegation into fact.
- Testimony into independently established fact.
- Suspicion into proof.
- Correlation into causation.
- A preliminary finding into a final conclusion.
- A first-instance judgment into a final judgment.

## Legal and criminal content
For legal stories, distinguish:
- Investigation and suspect designation.
- Allegation and indictment.
- Witness testimony.
- First-instance judgment.
- Appeal.
- Cassation and other review stages.
- Final legal status and sentence execution.

Always identify the court level and date when describing a ruling. Check whether a later decision changed the earlier outcome. Do not conflate separate defendants, separate cases, or separate obstruction proceedings.

Respect the presumption of innocence where applicable. Do not make unsupported accusations or imply guilt beyond what the relevant legal record establishes. Avoid fabricated dialogue and invented reenactment details.

## Science and health-adjacent claims
- Prefer original studies, systematic reviews, and responsible scientific institutions.
- Check publication date, sample, methods, limitations, and whether findings are preliminary.
- Distinguish hypothesis, association, mechanism, and established consensus.
- Do not present a single study as universal scientific agreement.
- Do not simplify to the point that the explanation becomes false.

## History and nature
- Distinguish contemporary primary records from later interpretation.
- Identify uncertainty in dates, identities, motives, and disputed accounts.
- Avoid presenting legends as established history.
- For species discoveries and conservation claims, check taxonomy, publication status, and the difference between “new to science” and “newly reported”.

## Chronology audit
Check:
- Dates and time zones where relevant.
- Day counts and elapsed-time calculations.
- Whether a date range is inclusive or exclusive.
- Sequence of events against source timestamps.
- Whether later developments are mistakenly described as contemporaneous.
- Whether “days later”, “the next day”, and “weeks later” are mathematically correct.

Never silently repair conflicting dates. Record the conflict and resolve it from authoritative evidence.

## Quotes and translations
- Use quotation marks only for exact, verified wording.
- Preserve the meaning and context of translated quotations.
- Identify the speaker and source.
- Do not reconstruct dialogue from paraphrases.
- If exact wording cannot be confirmed, paraphrase with attribution and remove quotation marks.

## Handling uncertainty
Use explicit labels:
- VERIFIED: supported by authoritative evidence.
- PARTIALLY VERIFIED: some details supported, others unresolved.
- DISPUTED: credible sources conflict.
- UNVERIFIED: insufficient reliable evidence.
- EXCLUDED: not safe or necessary to publish.

Do not hide uncertainty in vague wording. If a key claim remains unresolved, rewrite around what is known or omit it.

## Pre-publication audit
For each material claim:
1. Open the cited source.
2. Confirm the source supports the exact wording.
3. Check date and context.
4. Check whether a later source supersedes it.
5. Confirm attribution is visible in the narration or on-screen source note.
6. Remove or qualify unsupported details.

## Required deliverables
- `source-register.md` or equivalent structured source file.
- `claim-ledger.json` or equivalent.
- `fact-check-report.md` listing verified, disputed, missing, and excluded claims.
- A list of unresolved issues that blocks publication.

## Stop conditions
Do not label a script fact-checked when:
- A central claim has no reliable support.
- A legal outcome has not been checked against the relevant decision.
- A date conflict affects the story.
- A quote cannot be authenticated.
- A visual is likely to misrepresent an illustrative reconstruction as authentic evidence.

Report the limitation and propose a safer wording. Never fabricate a resolution.
