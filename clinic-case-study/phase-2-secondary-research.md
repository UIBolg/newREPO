# Phase 2: What public sources tell us

**All insights here are SECONDARY RESEARCH.** No users were interviewed. On 27 December 2026 the designer chose to continue with public sources only.

Labels: **FACT** (a source says it), **ASSUMPTION** (our judgment), **NEEDS TESTING**.
S1-S23 are in [phase-1-analysis.md](phase-1-analysis.md). New sources, S24-S30, are at the end.

---

## 1. Short answer

Public sources support the **problem**, but they cannot tell us how a small Jordanian clinic really works. The biggest question, "do these clinics take bookings or mostly walk-ins?", is **still open**.

The most useful find is an English hospital study that watched real admin staff use a no-show prediction tool [S24]. It shows how a tool like ours can fail.

## 2. Our six assumptions

| # | Assumption | Result | Evidence |
|---|---|---|---|
| A1 | Small clinics take enough bookings | **Still open** | Sources disagree. In UAE public clinics about 81% of visits were walk-ins (2022-23) [S5]. In a Lebanese outpatient survey 90% said they had booked (summary only) [S29]. Nothing found for small clinics in Jordan. |
| A2 | Missed visits happen often enough to hurt | **Supported in hospitals, not checked in small clinics** | Jordan: 45.1% missed at a university hospital (2014-15) [S1]. 44% of 265 children had missed a dental appointment at a hospital (2023-24) [S25]. |
| A3 | Receptionists remind by hand and cannot keep up | **Partly supported** | Two Jordanian products use a tap-to-send WhatsApp reminder [S11, S12]. In England, staff got behind on other work and moved their calls to the day before [S24]. |
| A4 | Moving a visit is slow, empty slots stay empty | **Partly supported** | In England some callers could not rebook patients themselves [S24]. At a large US provider, patients accepted an earlier slot for 24.6% of waitlisted appointments (2023) [S26]. So there is demand for freed slots there. |
| A5 | Owners see a missed visit as lost money | **No evidence found** | One UAE paper mentions an estimated 3-14% income loss in primary care [S5]. That is not the opinion of a small clinic owner. |
| A6 | Receptionists would trust a risk hint | **Mixed** | UAE coordinators used one, and no-shows fell (no comparison group) [S5]. In England many staff struggled with it [S24]. |

## 3. Insights

### Insight 1: A risk score is not enough. The work after it is the hard part.
**FACT**, England, 9 hospital services [S24]:
- Calls reached only 3-39% of possible patients in the first phase.
- Staff were often unsure whom to call, when, and how many times.
- Some could not move the appointment themselves and had to pass it on.
- Three of nine services improved, but all three were also doing other things to reduce no-shows.

**For the design:** each name on the list needs one clear next step, and the receptionist must be able to call, confirm, move or cancel in one place.

### Insight 2: The list must be short.
**FACT:** a survey of 70 receptionists in England describes high mental load and many different tasks (2020) [S27].
**FACT:** in the hospital study, staff fell behind on other work because of the calls [S24].

**For the design:** show a few calls for today, not a score on every patient. The right number is **NEEDS TESTING**.

### Insight 3: Staff do not want to sound like a call center.
**FACT:** many staff did not use the phone script, and some found the calls uncomfortable [S24].

**For the design:** give a short reason and useful facts, not a long script. Messages should be easy to edit.

### Insight 4: Some patients get skipped.
**FACT:** observers noted that some staff appeared to avoid calling patients whose names did not look British [S24].

**For the design:** give the reason in terms of visits ("missed 2 of the last 4"), never personal traits. Show which patients were **not** contacted. Do not use nationality, gender or address in the risk hint. This fits the Saudi data, where age, gender and nationality helped very little [S3].

### Insight 5: In Jordan too, forgetting is only one reason.
**FACT:** parents in a Jordanian hospital study named illness of the child or parent (20.7%), family commitments (15.5%), forgetting (11.2%) and **miscommunication between parents and staff (10.3%)** (2023-24) [S25]. *Corrected in Phase 3 after reading the full table.*

**For the design:** confirm the date, time and doctor in writing right after booking. Make changing the time easy. This supports decision D5.

### Insight 6: Privacy needs help from the design.
**FACT:** 221 doctors in Jordan scored 7.3 out of 14 on average in a confidentiality knowledge test (2021) [S28].
**FACT:** a study of 800 nurses in Jordan says access, sharing and transfer of patient data need improvement (2020) [S30].
**Gap:** I found nothing about receptionists.

**For the design:** safe by default. Reception does not see medical notes, and the front desk screen shows little.

## 4. What we know about each role

| Role | Known from sources | Not known |
|---|---|---|
| Receptionist | Many tasks and high mental load; reminder calls compete with other work (England) | Daily work in a small Jordanian clinic, tools used, what frustrates them most |
| Doctor | Confidentiality knowledge has gaps (Jordan) | How they feel about gaps in the day, what they want reception to see |
| Owner | Cheap software is on sale; e-invoicing registration is required (Jordan) | What a missed visit means to them, what they would pay |

The Phase 3 profiles will be thin because of this. I will leave blanks where there is no proof, instead of inventing a person with a name and a story.

## 5. How this changes the plan

| # | Proposed decision | Why |
|---|---|---|
| D9 | The "today" screen treats booked and walk-in patients equally | A1 is open, so the design must work both ways |
| D10 | A short daily call list, one clear action per patient, all outcomes in one place | Insights 1 and 2 |
| D11 | The risk hint uses visit history only, and the screen shows who was not contacted | Insight 4 |
| D12 | A written confirmation goes out right after booking | Insight 5 |

## 6. Limits to state in the case study

> "I did not interview users for this concept. The research is based on published studies and public product pages. Much of the evidence comes from hospitals and public clinics, some of it outside the region, so the needs of small private clinics in Jordan are still assumptions to test."

The interview kit stays ready. Even two or three short talks with receptionists would answer A1 and make the case study much stronger.

## 7. New sources

| ID | Source | Country | Published | Status |
|---|---|---|---|---|
| S24 | [Evaluation of a no-show prediction pilot, NHS](https://pmc.ncbi.nlm.nih.gov/articles/PMC12718563/) | England | 2025 | Opened, abstract and results read |
| S25 | [Barriers to children's dental appointments, Prince Faisal bin Al-Hussein Hospital](https://pmc.ncbi.nlm.nih.gov/articles/PMC11556521/) | Jordan | 2024 | Opened, abstract and results read. The 44% counts children, not appointments. |
| S26 | [Outcomes of an automated waitlist](https://pmc.ncbi.nlm.nih.gov/articles/PMC11938453/) | USA | 2025 | Abstract read |
| S27 | [The role of receptionists in primary care](https://pmc.ncbi.nlm.nih.gov/articles/PMC7353756/) | England | 2020 | Abstract read. Only 70 answers. |
| S28 | [Physicians' knowledge of patient confidentiality](https://pmc.ncbi.nlm.nih.gov/articles/PMC7936708/) | Jordan | 2021 | Opened |
| S29 | [Quality of outpatient care in Lebanon, survey](https://unilim.hal.science/hal-04926012/document) | Lebanon | Check year | Summary only. Not limited to private clinics. |
| S30 | [Nurses and patient data in Jordan](https://pmc.ncbi.nlm.nih.gov/articles/PMC7502382/) | Jordan | 2020 | Abstract read |
