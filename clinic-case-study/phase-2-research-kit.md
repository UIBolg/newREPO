# Phase 2: Research kit

Concept project. Status: **not used.** On 27 December 2026 the designer chose public sources only. See [phase-2-secondary-research.md](phase-2-secondary-research.md). The kit stays here in case interviews become possible. This file contains questions only. It has no answers, because none exist yet.

Arabic version of all scripts: [phase-2-scripts-arabic.md](phase-2-scripts-arabic.md). Question numbers are the same in both languages.
Notes table: [phase-2-notes.csv](phase-2-notes.csv), opens in Excel or Google Sheets.

---

## 1. What we want to learn

1. How a small clinic really books, reminds and receives patients.
2. How often patients miss visits, and what the clinic does next.
3. What makes this work hard for the receptionist.
4. Whether the doctor and owner see missed visits as a real problem.

## 2. Riskiest assumptions

Listed by danger: if number 1 is wrong, the main story changes.

| # | We assume | Questions | It looks wrong if |
|---|---|---|---|
| A1 | Small clinics take enough bookings for no-shows to matter | R2, D1, O2 | In most clinics, fewer than about half of patients book |
| A2 | No-shows happen often enough to hurt | R7, D2, O3 | People struggle to remember a recent one |
| A3 | Receptionists remind patients by hand and cannot keep up | R5, R6 | Reminders are automatic, or nobody feels it is a burden |
| A4 | Moving an appointment is slow, and empty slots stay empty | R8, R9 | Slots are easily refilled today |
| A5 | Owners see a missed visit as lost money | O3, O4 | They shrug, or have never tried to fix it |
| A6 | Receptionists would trust a risk hint that gives a reason | R12, D5 | They say they already know their patients, or dislike the idea |

The "half" limit is my working rule, not a research standard.

**What we do with the answers**

- A1 or A2 looks wrong: move the main story to waiting time and queue order.
- A6 looks wrong: keep the call list, drop the AI risk hint.
- A5 looks wrong: sell time saved, not money saved.

## 3. Who to talk to

| Role | Goal | Minimum |
|---|---|---|
| Receptionist | 5 | 3 |
| Doctor | 3 | 1 |
| Owner (often also the doctor) | 3 | 1 |

- Look for clinics with 1-5 doctors in Jordan.
- Mix them: dental, skin or physiotherapy, **and at least one general clinic with many walk-ins**. If you only visit appointment clinics, A1 will look true by accident.
- Talk to the receptionist **without the doctor or owner in the room**.
- Go at a quiet hour. 20-25 minutes for a receptionist, 15 for a doctor or owner. Phone is fine.

**First message you can send**

> Hello, I am a UI/UX designer working on a personal concept project about how small clinics manage appointments. I am not selling anything. Could I ask you some questions for 20 minutes? I will not ask about any patient, and I will not use your name or the clinic's name.

## 4. Rules for good interviews

- Ask about **the last time** it happened, not "usually" or "would you".
- Do not mention AI, no-shows or your idea until the last part.
- After an answer, stay quiet for a few seconds. Then ask "Can you tell me more?"
- Write their exact words when something is strong. Only exact words can become quotes.
- Never write a patient's name, phone number or illness. Do not photograph a screen or book that shows patient data.
- Ask permission before recording. If they say no, take notes.

**Say this at the start**

> Thank you for your time. This is a concept project, not a real product. There are no right or wrong answers. You can skip any question or stop at any time. I will not use your name or the clinic's name. Please do not tell me patient names. Is it OK if I take notes? Is it OK if I record?

---

## 5. Interview: receptionist

**The day**

- **R1.** Tell me about yesterday at work, from opening to closing.
- **R2.** Yesterday, about how many patients came? How many had an appointment, and how many just walked in?
- **R3.** What do you use to manage appointments? *(paper, Excel, WhatsApp, a program)* Can you show me, without patient names?

**Booking and reminders**

- **R4.** Think of the last appointment you booked. What happened, step by step?
- **R5.** How do patients remember their appointment? Tell me what you did for tomorrow's patients.
- **R6.** How long did that take? What happens when the clinic is busy?

**When things change**

- **R7.** Tell me about the last patient who did not come. When did you know? What did you do?
- **R8.** Tell me about the last patient who wanted to change their time. How did you find a new one?
- **R9.** When a slot becomes empty, what happens to it?
- **R10.** Do you know why patients miss their visits? How do you know?

**Feelings and tools**

- **R11.** What is the most tiring part of your day? What have you tried to make it easier?

**Idea, only at the end**

- **R12.** Imagine a list each morning of patients who may not come, with a reason such as "missed the last two visits". What would you do with it? What would worry you?
- **R13.** Is there something important I did not ask?

## 6. Interview: doctor

- **D1.** Tell me about your last working day. How many patients were booked, and how many walked in?
- **D2.** Tell me about the last time a patient did not come. What did you do in that time?
- **D3.** When the day runs late, what is usually the cause? Tell me about the last time.
- **D4.** What do you need to know before a patient enters? Where do you find it now?
- **D5.** Imagine the clinic had a list of patients who may not come. How should it be used? How should it never be used?
- **D6.** What should the receptionist be able to see in a patient's file? What should stay only with you?
- **D7.** Is there something important I did not ask?

## 7. Interview: clinic owner

- **O1.** How is the clinic organized? How many doctors and staff?
- **O2.** About what share of your patients book first?
- **O3.** Do you know how many patients missed their visit last month? How do you know? What does one missed visit mean for you?
- **O4.** What have you tried to reduce missed visits? What happened?
- **O5.** What software do you use or did you try? Why did you choose it, or stop?
- **O6.** What do you pay for now, for appointments or reminders? *(a range is fine)*
- **O7.** Who can see patient files today? Has this ever worried you?
- **O8.** If you could see one number about the clinic every morning, what would it be? Why?
- **O9.** Is there something important I did not ask?

---

## 8. Short survey

For receptionists and clinic managers. About 3 minutes. Good for Google Forms, sent by WhatsApp.

**Intro:** *This short survey is for a personal concept project about clinic appointments. It is anonymous. Please do not write any patient information.*

1. What is your role? *Receptionist / Doctor / Owner or manager / Other*
2. How many doctors work in the clinic? *1 / 2-3 / 4-5 / More than 5*
3. What type of clinic is it? *Dental / Skin / Physiotherapy / General / Children / Other*
4. Which city?
5. On a normal day, how many patients book before coming? *Almost none / Less than half / About half / More than half / Almost all*
6. Out of every 10 booked patients, about how many do not come? *0 / 1 / 2 / 3 / 4 or more / I do not know*
7. How do you manage appointments? *(choose all)* *Paper / Excel / WhatsApp / Clinic program / Other*
8. How do you remind patients? *(choose all)* *We do not / Phone call / WhatsApp by hand / Automatic message / Other*
9. When a patient cancels, how often do you fill the empty time? *Never / Rarely / Sometimes / Often / Always*
10. What is the hardest thing about managing appointments? *(open)*
11. May I contact you for a short interview? *(optional: phone or email)*

**Before you analyze**

- Leave out clinics with more than 5 doctors.
- Keep contact details apart from the answers.
- Report real counts: "7 of 12 people", not "58%". A small survey shows a direction, not the market.
- Question 6 is what people **remember**. It is not a measured no-show rate.

---

## 9. Notes table

One row for each important thing you hear. A 20-minute interview may give 8-15 rows.

| Column | What to write |
|---|---|
| ID | R-01, D-01 or O-01. Never the real name. |
| Date | Day of the interview |
| Role | Receptionist, doctor or owner |
| Clinic type | For example, "dental, 2 doctors, Amman" |
| Question | R7, D2 and so on |
| What happened | The facts, in short |
| Exact words | Only if you wrote or recorded them exactly |
| Problem | In a few words |
| How often | Every day, every week, rarely |
| How bad | 1 small, 2 medium, 3 serious |
| Assumption | A1-A6, and whether it supports or goes against it |

"How often" and "how bad" are what we use in Phase 3 to rank the pain points.

## 10. What to send me

Any of these is enough: the filled table, rough notes in Arabic or English, or the survey answers. Messy notes are fine. Remove names first.

**If you cannot do interviews:** tell me. I will continue with public sources only, and every insight in Phase 3 will be labeled **secondary research**. The case study will say clearly that no users were interviewed.
