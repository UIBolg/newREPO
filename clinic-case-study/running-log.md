# Running log

The record of what really happened. The Phase 7 case study is written from this file.
Sources with links are in each phase file. Status: **Done**, **Proposed** (waiting for the designer's OK) or **Open**.

## Phase status

| Phase | Status |
|---|---|
| 1. Analyze the idea | Approved 2026-12-27 |
| 2. Research with real users | Secondary research only, no interviews. Approved 2026-12-27 |
| 3. Define | Approved 2026-12-27 |
| 4. Plan the solution | Approved 2026-12-27 |
| 5. Wireframes and test | Wireframes and test plan finished. Designer said “finish all the steps” on 2026-12-27. **Test not done.** |
| 6. Visual design | First look finished 2026-12-27. Designer sent it back twice on 2026-12-28. Now navy and minimal, built as a real app. |
| 7. Case study | Written 2026-12-27. Rewritten 2026-12-28 with the real app and the three looks. Waiting for the designer's review. |

## Decisions

| # | Date | Decision | Why | Status |
|---|---|---|---|---|
| D1 | 2026-12-27 | Concept project, said clearly in the case study | Project brief | Done |
| D2 | 2026-12-27 | Main story is the receptionist reducing missed appointments | Project brief | Done |
| D3 | 2026-12-27 | Change focus from "manage the clinic" to "keep today's schedule full" | Cheap Arabic software with WhatsApp reminders already exists in Jordan (S11, S12) | Done, approved by the designer |
| D4 | 2026-12-27 | Focus on specialty clinics that work by appointment | Walk-in clinics have fewer no-shows to solve. Assumption. | Proposed |
| D5 | 2026-12-27 | Make moving an appointment as easy as confirming it | Forgetting was 57% of reasons in one study and 4% in another (S4, S2) | Proposed |
| D6 | 2026-12-27 | AI is a short call list with reasons. It never refuses or double-books a patient. | Past no-shows were the best signal (S3); calls to high-risk patients help (S8) | Proposed |
| D7 | 2026-12-27 | Design for Jordan only. Saudi Arabia and the UAE are a short "what would change" section. | Different insurance, invoice and data rules | Proposed |
| D8 | 2026-12-27 | Continue with public sources only. All insights are labeled secondary research. | Designer's choice | Done |
| D9 | 2026-12-27 | "Today" screen treats booked and walk-in patients equally | Booking share in small clinics is unknown | Proposed |
| D10 | 2026-12-27 | Short daily call list, one clear action per patient, all outcomes in one place | English pilot: staff unsure whom to call, some could not rebook (S24) | Proposed |
| D11 | 2026-12-27 | Risk hint uses visit history only; show who was not contacted | Some staff appeared to skip certain patients (S24) | Proposed |
| D12 | 2026-12-27 | Written confirmation right after booking | Miscommunication between parents and staff was a reason in Jordan (S25) | Proposed |
| D13 | 2026-12-27 | Top pain point is changing the visit, not forgetting it | Illness, family duties and bad times are common reasons (S2, S25) | Proposed |
| D14 | 2026-12-27 | Evidence profiles instead of invented personas | No interviews | Proposed |
| D15 | 2026-12-27 | No numeric target for no-shows | We have no starting number | Proposed |
| D16 | 2026-12-27 | Start with a simple, visible rule instead of a learning model. The app calls it "Needs a call", not "AI". | Small clinics have little history; past missed visits were the best signal (S3) | Proposed |
| D17 | 2026-12-27 | No percentage and no "high-risk patient" label. Give the reason in words. | A percentage looks exact but is not. The label should be about the visit, not the person. | Proposed |
| D18 | 2026-12-27 | The app never cancels, moves, gives away a slot or marks "Did not come" alone | The receptionist stays in control | Proposed |
| D19 | 2026-12-27 | Reception, and an owner who is not a doctor, cannot see medical information | Health data is sensitive in Jordan (S22, summary only) | Proposed |
| D20 | 2026-12-27 | Invoices come later, named as a known gap | Rivals offer billing, but it does not help the main story | Proposed |
| D21 | 2026-12-27 | "Waiting list" has two tabs: in the clinic now, and wants an earlier time | The word has two meanings | Proposed |
| D22 | 2026-12-27 | Dashboard A: the queue leads, calls stay visible at the side | People at the desk cannot wait. Assumption: check-in is more frequent than calls. | Proposed |
| D23 | 2026-12-27 | Calendar A (doctors side by side) is the main view, "Free times" is one tap away | They answer different questions | Proposed |
| D24 | 2026-12-27 | Finish Phases 6 and 7 without stopping, and before the usability test | Designer's request | Done |
| D25 | 2026-12-27 | Visual direction 1, "Warm desk" (aubergine and amber). Recommended and used by the assistant, because the designer asked to finish. | Green clashes with "confirmed"; red feels like an emergency | Proposed |
| D26 | 2026-12-27 | A missed visit is amber, not red | We do not know why the person did not come | Proposed |
| D27 | 2026-12-27 | The "tomorrow grid" is the sign of the product | Shows full, at risk and free in one look | Proposed |
| D28 | 2026-12-27 | Working name "Dawr / دَور" (turn) | Short, and works in both languages. Trademark not checked. | Proposed |
| D29 | 2026-12-27 | Doctors see reports about their own visits only | The owner needs the whole clinic; a doctor does not | Proposed |
| D30 | 2026-12-27 | Build the design as a real React app with a working demo | Designer's request | Done |
| D31 | 2026-12-28 | Second look: every visit is a patterned floor tile, as in old Amman houses. Idea from the assistant. | Designer said the UI had a "bad sense in art and design" | Replaced by D32 |
| D32 | 2026-12-28 | Third look: navy, one strong blue, minimal. Replaces D25 and D26. | Designer's request. The first brief said to avoid the generic blue medical look, so strong blue has one job: "this needs attention". | Done, waiting for final OK |

## Changes

| Date | Before | After | Reason |
|---|---|---|---|
| 2026-12-27 | Plan: interviews with clinics | Public sources only | Designer's choice |
| 2026-12-27 | Focus: "manage the clinic" | Focus: "keep today's schedule full" | Phase 1 showed that cheap Arabic tools with reminders already exist in Jordan |
| 2026-12-27 | "Miscommunication by staff" (Phase 2) | "Miscommunication between parents and staff", and illness counted as 20.7% | Correction after reading the full table in S25 |
| 2026-12-27 | Calendar: day and week view (Phase 4) | Day view and "Free times" for five working days | A week of three doctors is too crowded to read |
| 2026-12-27 | Button "Arrived" | Button "Check in" | The same word was a button and a status |
| 2026-12-27 | Call results: "Confirmed" looked already chosen (wireframe) | All results look the same until one is picked | It answered for the receptionist |
| 2026-12-27 | Test with English wireframes | Test with the finished Arabic screens | The testers work in Arabic |
| 2026-12-28 | Aubergine and amber | Floor tiles in pink, aubergine and yellow | Designer: no sense of art |
| 2026-12-28 | Floor tiles | Navy and blue, plain squares | Designer: "use blue or navy palette, make it minimal" |
| 2026-12-28 | Sign-up in three steps | Sign-up in two steps | The app asks only what it needs to start |
| 2026-12-28 | Call results looked the same until one was picked | The most likely result is the dark button again | Changed when the app was built with one main action per screen. **NEEDS TESTING**: it may answer for the receptionist. |
| 2026-12-28 | The most likely call result was a dark button | All five results look the same again | Portfolio audit: the dark button answered for the receptionist |
| 2026-12-28 | Case study showed only the strong result for calls | Also shows two weaker results (S9, S24) | Portfolio audit: one-sided evidence |
| 2026-12-28 | "My role" was general | Lists what the designer decided and what AI did | Portfolio audit: the summary and the role contradicted each other |

D4-D7 were in the Phase 1 report but were not confirmed one by one. They stay "Proposed". Phase 2 had no interviews, so they were checked only against published studies.

## Riskiest assumptions

The current list is A1-A6 in [phase-2-research-kit.md](phase-2-research-kit.md). None has been tested with users. Desk research result: A1 open, A2 supported in hospitals only, A3 and A4 partly supported, A5 no evidence, A6 mixed.

"WhatsApp reminders work about as well as SMS" is also untested. Interviews cannot prove it, so it stays an open assumption.

## New assumptions from Phase 4 (all need testing)

- Reminders 2 days before and 1 day before.
- "Missed 2 or more of the last 4 visits", after at least 3 visits; older than 12 months does not count.
- 5 names on the call list before "Show all".
- Queue order: booked time first, walk-ins in the gaps.
- Open: the price of automatic WhatsApp messages for a clinic.

## Research limits

- 2026-12-27: desk research only, no interviews.
- No no-show or waiting-time data found for small private clinics in Jordan, Saudi Arabia or the UAE.
- Competitor features come from company websites. The products were not tested.
- Sources marked "summary only" must be opened before their numbers are published.
