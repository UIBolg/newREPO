# Phase 3: Define the problem

**Based on SECONDARY RESEARCH only.** No users were interviewed.
Sources S1-S23 are in [phase-1-analysis.md](phase-1-analysis.md), S24-S30 in [phase-2-secondary-research.md](phase-2-secondary-research.md).

---

## 1. Pain points, ranked

**How the ranking works**

- **How often** and **how bad** go from 1 (low) to 3 (high). Score = one times the other.
- The scores are **our judgment** (ASSUMPTION), based on the evidence in the table. They are not measured.
- **Proof** shows how much to trust the row for small clinics in Jordan. No row is "strong", because no source studied them.
- Equal scores are ordered by proof.

| Rank | Pain point | Often | Bad | Score | Evidence (FACT) | Proof |
|---|---|---|---|---|---|---|
| **P1** | **The patient cannot come at that time, and changing it is hard** | 3 | 3 | **9** | Jordan, children's dental: illness of child or parent 20.7%, family commitments 15.5% (2023-24) [S25]. Riyadh rehab: sick 24%, bad time 15% (2023) [S2]. England: patients often said they had tried to cancel by phone or email, without success [S24]. | Medium |
| **P2** | **The patient forgets** | 2 | 3 | **6** | 57.3% in one Riyadh study [S4], 11.2% in Jordan [S25], 4% in another Riyadh study [S2]. Reminders work [S6, S7]. | Medium |
| **P3** | **It is not clear who to contact first** | 2 | 3 | **6** | England: staff were often unsure whom to call, when and how many times [S24]. Calls to high-risk patients reduce no-shows [S8]. | Medium |
| **P4** | **Reminder calls compete with all the other work** | 3 | 2 | **6** | England: staff fell behind and moved calls to the day before [S24]. High mental load [S27]. | Medium |
| **P5** | **Freed slots stay empty** | 2 | 3 | **6** | USA: 24.6% of waitlisted appointments were moved to an earlier offer (2023) [S26]. We do not know how small clinics fill slots. | Low |
| **P6** | **Patient and clinic misunderstand each other about the appointment** | 2 | 2 | **4** | Jordan: 10.3% of reasons given [S25]. | Medium |
| **P7** | **Confirmations are in different places** | 2 | 2 | **4** | England: patients who had already confirmed were called again and got annoyed [S24]. | Low |
| **P8** | **Booked and walk-in patients share one queue** | 2 | 2 | **4** | UAE public clinics: about 81% walk-ins [S5]. Jordan: long waits were 5.2% of reasons for not coming [S25]. | Low |
| **P9** | **Front desk may see or show too much patient information** | 1 | 3 | **3** | Doctors in Jordan averaged 7.3 out of 14 on confidentiality knowledge [S28]. Nothing found about receptionists. | Low |

**Not ranked:** "the owner does not see what missed visits cost". I found no evidence, so it stays an ASSUMPTION.

**What this tells us**

- The top problem is not forgetting. It is **changing the plan**.
- P2 is already served by local products. P1, P3 and P5 are where we can be different.
- P8 has a low score because of weak proof. If most patients are walk-ins, it could move to the top.

---

## 2. Role profiles

These are evidence profiles, not personas. There is no invented name, age, photo or quote.

### Receptionist (main user)

| | |
|---|---|
| **Job** | Book, remind, receive patients, answer the phone, take payments. ASSUMPTION from local product pages [S11, S12] |
| **Known (FACT)** | Many tasks and high mental load [S27]. Reminder calls compete with other work, and scripts feel unnatural [S24]. Both from England. |
| **Likely needs (ASSUMPTION)** | Know what to do next. Finish a task even when interrupted. Move a visit during the call. |
| **Likely worries (ASSUMPTION)** | Being blamed for empty slots. A tool that gives more work. |
| **Not known** | Tools used, computer skills, number of calls, what frustrates them most in Jordan |

### Doctor

| | |
|---|---|
| **Job** | See patients, keep the medical record |
| **Known (FACT)** | Confidentiality knowledge has gaps in Jordan [S28] |
| **Likely needs (ASSUMPTION)** | Know who is next. Few surprises in the day. Medical notes kept away from the front desk. |
| **Not known** | How they feel about gaps, how they use the schedule during the day |

### Clinic owner (often also the doctor)

| | |
|---|---|
| **Job** | Keep the clinic full, legal and profitable |
| **Known (FACT)** | Cheap local software is on sale [S11, S12]. E-invoicing registration is required [S14]. |
| **Likely needs (ASSUMPTION)** | See lost and saved visits in one simple view. Low cost and little training. |
| **Not known** | Whether they see no-shows as a problem, what they pay today |

---

## 3. The receptionist's journey today

This is a **proposed journey** (ASSUMPTION). Steps with a source are marked. I left out a "feelings" line, because we have no proof of feelings.

| # | Step | What probably happens | Problem | Opportunity |
|---|---|---|---|---|
| 1 | **Book** | Patient calls or writes. Receptionist looks for a free time. | Interrupted by people at the desk | Suggest the nearest free times |
| 2 | **Confirm** | Tells the patient the date, often by voice | Date misunderstood (P6) [S25] | Written confirmation right away |
| 3 | **Remind** | Sends messages or calls, when there is time | Falls behind (P4) [S24] | Reminders go out alone; only exceptions need a person |
| 4 | **Read replies** | Checks WhatsApp and the phone | Answers in different places (P7) [S24] | One status per visit: confirmed, no reply, wants change |
| 5 | **Decide who to call** | Uses memory | Not clear who comes first (P3) [S24] | Short list with a reason |
| 6 | **Change a visit** | Looks for another time while the patient waits | Slow, or the request gets lost (P1) [S24] | Move it in a few taps during the call |
| 7 | **Fill the gap** | Tries to remember who wanted an earlier visit | Slot stays empty (P5) | Show who is waiting for an earlier time |
| 8 | **Receive** | Booked and walk-in patients arrive together | Hard to explain who is next (P8) | One list with a visible order |
| 9 | **No-show** | Notices late, moves on | Nobody learns why | One tap: did not come, and the reason if known |
| 10 | **Close the day** | Counts patients and money | Lost visits are not counted | Simple end-of-day summary |

**The key moment is steps 4 to 7.** This is where a visit is saved or lost. Our design should be best here.

---

## 4. Problem statement

> **Receptionists in small private clinics** need a simple way to **see which of tomorrow's visits are at risk and act on them quickly**, because patients often cannot come at the planned time, changing it is hard, and reminder work competes with everything else at the desk.

Label: based on secondary research, **NEEDS TESTING** with receptionists in Jordan.

## 5. How might we

1. **P1:** How might we make moving a visit as easy as confirming it?
2. **P3, P4:** How might we show the few patients who need a call, and leave the rest alone?
3. **P5:** How might we fill a freed slot before it is lost?
4. **P6, P7:** How might we give each visit one clear status that everyone trusts?
5. **P8:** How might we make one fair list for booked and walk-in patients?
6. **P9:** How might we help the front desk do its job without seeing medical details?

Main question for the project: **number 2**, because it leads to numbers 1 and 3.

## 6. Goals

| For | Goal |
|---|---|
| Receptionist | Know who to contact and finish the job in one place |
| Patient | Change or cancel without effort |
| Doctor | A day with fewer surprises |
| Owner | See how many visits were lost and saved |

**Not our goal:** punishing patients, double-booking, or replacing the receptionist.

## 7. How we would measure success

We have **no starting numbers**, so I set no targets like "reduce no-shows by 30%". A real clinic would measure 4 weeks before and 4 weeks after.

**In a real clinic**

| Measure | How to count it |
|---|---|
| No-show rate (main) | Booked visits with no arrival and no notice ÷ all booked visits |
| Changed in time | Visits moved or cancelled before the day ÷ all booked visits. This **should go up**. |
| Slots filled again | Freed slots given to another patient ÷ all freed slots |
| Risk list finished | Patients contacted ÷ patients on the list |

**Warning signs to watch**

| Measure | Why |
|---|---|
| Time spent on reminders | The tool must not add work |
| High-risk patients never contacted | Shows if some people are skipped |
| Patients contacted again after confirming | Shows if we annoy people |
| Waiting time | Fuller days must not mean longer waits |

**In this concept project, Phase 5 usability test**

- Can people finish the task without help?
- How long does it take, and how many mistakes?
- Can they explain in their own words why a patient is on the risk list?

---

## 8. Limits

- The best evidence about staff comes from English hospitals, not small clinics.
- The Jordanian study of reasons covers one hospital's children's dental clinic. Its summary says 15.2% for family commitments, its table says 15.5%. I use the table.
- "Illness 20.7%" is my sum of two rows: patient ill 12.1% and parent ill 8.6%.
