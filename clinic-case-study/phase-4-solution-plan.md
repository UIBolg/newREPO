# Phase 4: Plan the solution

Based on **secondary research only**. Everything here is a design proposal. Numbers such as "2 days before" or "5 patients" are **ASSUMPTIONS** and **NEED TESTING**.
Pain points P1-P9 are in [phase-3-define.md](phase-3-define.md). Sources S1-S30 are in the Phase 1 and 2 files.

---

## 1. The idea in one paragraph

Messages go out by themselves. Most patients confirm with one tap and need no work. The receptionist sees only the few visits that need a person, with the reason and one clear next step. From the same place they can call, confirm, move or cancel. When a visit moves, the free slot is offered to someone who wants an earlier time.

## 2. Features

### Must have

| # | Feature | Pain point |
|---|---|---|
| F1 | **Today screen**: booked and walk-in patients in one list, plus what needs attention | P8, P3 |
| F2 | **Calendar** by doctor, day and week | P1 |
| F3 | **Fast booking**: nearest free times first | P1 |
| F4 | **Written confirmation** right after booking (WhatsApp) | P6 |
| F5 | **Automatic reminders** with three answers: Confirm, Change, Cancel | P2, P4 |
| F6 | **One status for each visit**, updated by the patient's answer | P7 |
| F7 | **Needs-a-call list**: short, with a reason and one next step | P3, P4 |
| F8 | **Quick move**: change a visit in a few taps during the call | P1 |
| F9 | **Earlier-time list**: who wants to come sooner | P5 |
| F10 | **Patient profile**: contact, visits and a separate medical part | P9 |
| F11 | **Roles and access** | P9 |
| F12 | **Simple report**: missed, moved in time, filled again | No proven pain point. Needed to measure success. |
| F13 | **Arabic (RTL) and English** | Project brief |
| F14 | **Clinic sign-up and settings** | Needed to start |

### Later

| Feature | Why later |
|---|---|
| Invoices and the national e-invoicing system | Rivals already offer billing. It does not help the main story, so we name it as a **known gap**. |
| Patients book online | Useful, but not one of our proven pain points |
| Reading free-text WhatsApp replies with AI | Jordanian Arabic must be tested first. Buttons solve most of it. |
| A learning risk model | Needs much more visit history than a small clinic has at the start |
| Several branches | We target 1-5 doctors |

### Not now

| Feature | Why not |
|---|---|
| Automatic double-booking | Evidence is uncertain [S8], and it can make patients wait longer |
| Fees or blocking for missed visits | A fee in Jordan had a small effect [S1], and it can hurt patients |
| Insurance claims for Saudi Arabia and the UAE | Different rules. Jordan first. |
| Lab, stock, staff salaries, patient app | Outside "keep today's schedule full" |

---

## 3. Sitemap

![Sitemap](diagrams/sitemap.png)

| Section | What is inside | Receptionist | Doctor | Owner |
|---|---|---|---|---|
| **Today** | Queue, needs-a-call summary, free slots | Yes | Own patients | Yes |
| **Calendar** | Day, week, booking, moving | All doctors | Own calendar | All doctors |
| **Needs a call** (the AI reminder) | List, reasons, call result | Yes | View own | Yes |
| **Waiting list** | Tab 1: in the clinic now. Tab 2: wants an earlier time | Yes | Own patients | Yes |
| **Patients** | Search and profile | Contact and visits only | Full, own patients | Contact and visits only |
| **Reports** | Missed, moved, filled | No | Own numbers | Yes |
| **Settings** | Hours, visit types, messages, team | No | Own hours | Yes |
| **Outside the app** | Website, sign-up, log in | - | - | Signs up |

- **"Waiting list" has two meanings**, so the screen has two clear tabs.
- **If the owner is also a doctor**, they get both roles.
- **The first screen is Today** for everyone.

## 4. Visit statuses

| Status | Arabic | Meaning | Who changes it |
|---|---|---|---|
| Booked | محجوز | Time saved, no answer yet | System |
| Confirmed | مؤكد | Patient said yes | Patient or receptionist |
| No reply | لم يرد | Reminder sent, no answer | System |
| Wants to change | يريد تغيير الموعد | Patient asked for another time | Patient or receptionist |
| Arrived | وصل | In the clinic | Receptionist |
| With doctor | عند الطبيب | In the room | Doctor or receptionist |
| Done | انتهى | Visit finished | Doctor or receptionist |
| Cancelled | ملغى | Cancelled before the visit | Patient or receptionist |
| Did not come | لم يحضر | No arrival and no notice | Receptionist. Never automatic. |

A moved visit is not "missed". It becomes **Booked** at the new time and counts as "moved in time". A walk-in starts at **Arrived**, with a small "walk-in" tag.

---

## 5. User flows

### Flow A: Book

![Book](diagrams/flow-a-book.png)

1. Receptionist taps **New visit** and types a name or phone number.
2. Patient found: open. Not found: add name and phone only.
3. Choose the doctor and visit type. The nearest free times appear first.
4. Pick a time. Ask: "Do you want us to tell you if an earlier time opens?" and "Can we send you WhatsApp messages?"
5. Save. The patient gets a written confirmation.

**If something goes wrong**
- Time was just taken: keep the form and show the next free times.
- Same phone, different person (a parent and child, for example): ask who the visit is for.
- Message not delivered: show "Message not delivered. Call to confirm."
- Patient does not want messages: mark "Phone only".

### Flow B: Reschedule

![Reschedule](diagrams/flow-b-reschedule.png)

1. It starts in one of two ways: the patient taps **Change**, or calls.
2. Receptionist opens the visit and taps **Move**. The old time stays safe.
3. Three near times are suggested. Pick one, or open the calendar.
4. Save. The patient gets the new time in writing.
5. The old slot is free. The app shows people who want an earlier time.
6. Receptionist chooses who to offer it to. Nothing is sent alone.

**If something goes wrong**
- No time suits the patient: cancel, or add to the earlier-time list.
- Two people want the slot: the first one the receptionist confirms gets it.
- Wrong move: **Undo** for a short time.

### Flow C: Check in

![Check in](diagrams/flow-c-check-in.png)

1. Patient arrives. Receptionist finds them in Today.
2. Booked: tap **Arrived**. No booking: tap **Add walk-in**.
3. The patient joins one queue. The clinic chooses the order rule in Settings. We start with: booked time first, walk-ins in the gaps.
4. The doctor taps **Next patient**, and the status becomes **With doctor**.
5. After the visit: **Done**. Book the next visit if needed.

**If something goes wrong**
- Patient is late: stays in the list with "late 20 min". The receptionist decides.
- Doctor is late: show the delay, so reception can tell people.
- Order changed by hand: ask for a short reason, so it stays fair.

### Flow D: Handle a no-show risk

![No-show risk](diagrams/flow-d-risk.png)

1. A reminder goes out 2 days before. If there is no answer, a second one goes the day before.
2. Confirmed visits leave the list. No work needed.
3. The rest go to **Needs a call**, in this order: wants to change, then no reply with past missed visits, then no reply.
4. Each row shows the name, time, reason and one main button.
5. Receptionist calls and records the result with one tap: **Confirmed, Moved, Cancelled, No answer, Wrong number**.
6. No answer: "Try again later". The slot is **kept** for the patient.
7. After the visit time with no arrival, the app asks: "Did they come?" The receptionist decides, and can add a reason.

**If something goes wrong**
- Busy day, list not finished: the screen shows who was not contacted. It never hides them.
- Receptionist is away: anyone with that role, or the owner, can continue the list.

---

## 6. The AI reminder

### An honest note about the word "AI"

At the start this is a **simple rule**, not a machine that learns. A new clinic has too little history for a learning model, and past missed visits were by far the strongest signal in the Saudi study [S3]. In the case study I suggest saying: *"I chose a simple rule people can understand before a smart model they cannot."* In the app, the section is called **Needs a call**, not "AI".

### What it uses, and what it never uses

| Uses | Never uses |
|---|---|
| Past visits **in this clinic**: came, moved, missed | Illness, treatment or doctor notes |
| Answer to the reminder | Name, gender, age, nationality, address |
| Whether the message was delivered | Insurance or payment |

### How it decides

| Situation | What the receptionist sees |
|---|---|
| Fewer than 3 past visits | "New here. Not enough history." Neutral, no warning. |
| 3 or more visits, missed 2 or more of the last 4 | "Missed 2 of the last 4 visits" |
| Reminder not answered | "No reply since Monday" |
| Patient asked for another time | "Wants to change" |
| Confirmed | Not in the list, even with past missed visits |

- **No percentage and no "high-risk patient" label.** A number like "78%" looks exact but is not. The label is about the visit, not the person.
- Missed visits older than 12 months do not count.
- Visits cancelled by the clinic, or changed before the time, never count against the patient.

### When it is wrong

| Mistake | What happens |
|---|---|
| Warned, but the patient always comes | Receptionist taps **Not needed**. The visit leaves the list. |
| Not warned, and the patient did not come | Nothing was hidden: the visit was always in the calendar. It now counts as history. |
| The history is wrong | Receptionist corrects the old visit. The reason updates at once. |
| It is often wrong | The report shows how many warned visits really did not come. The owner can turn the history hint off. Reminders still work. |

### The receptionist stays in control

The app **may**: send reminders, sort the list, suggest times.
The app **may not** do alone: cancel or move a visit, give a slot away, mark "Did not come", or refuse a booking.

### Message to the patient

> **AR:** مرحبًا سارة، نذكّركم بموعدكم في عيادة الياسمين يوم الأحد ١٠ كانون الثاني، الساعة ١٠:٣٠ صباحًا. ‏[تأكيد] [تغيير الموعد] [إلغاء]
>
> **EN:** Hello Sara, a reminder of your visit at Al-Yasmin Clinic on Sunday 10 January at 10:30 am. [Confirm] [Change] [Cancel]

The clinic and patient are fake. There is no illness, treatment, visit type or doctor's specialty in the message. A clinic's name can still show its specialty, so patients must agree to receive messages.

**Open question:** automatic WhatsApp messages may cost the clinic money per message. Two local rivals avoid this by letting staff tap to send each message [S11, S12]. We must check the price before we promise "automatic".

---

## 7. Patient privacy

| Information | Receptionist | Doctor | Owner (not a doctor) |
|---|---|---|---|
| Name and phone | See, edit | See | See |
| Visit time, type and status | See, edit | See, edit own | See |
| Past visits: came, moved, missed | See, correct | See | See |
| Reason for the call list | See | See | Totals, and the list |
| Front-desk note, such as "prefers a call in the morning" | See, edit | See, edit | See |
| Illness, allergies, notes, prescriptions, photos | **No** | See, edit own patients | **No** |
| Clinic reports | No | Own numbers | See, no patient names |
| Who opened a file | No | Own patients | See |

**Rules in the design**

1. **Hidden parts say so.** Reception sees "Medical information: doctors only", not an empty space.
2. **Neutral visit types.** "New visit, 20 min", not "acne treatment".
3. **Front-desk notes carry a reminder:** "Do not write medical information here."
4. **The waiting room can see the screen.** The list shows the first name and first letter of the family name. The phone number appears after a tap.
5. **Screen locks** after a few minutes. Each person has their own login.
6. **Opening a medical file is recorded.**

A second doctor in the same clinic does not see the notes until the patient's doctor shares them. Whether this fits daily life **NEEDS TESTING**.

This is design advice, not legal advice. Jordan's data law treats health information as sensitive [S22]. A lawyer must check consent, storage and message rules before a real launch.

---

## 8. How the plan answers the evidence

| Finding | Answer |
|---|---|
| Staff did not know whom to call [S24] | F7: ordered list, one next step |
| Some callers could not rebook [S24] | F8: move the visit from the same row |
| Confirmed patients were called again [S24] | F6: they leave the list |
| Some staff appeared to skip certain patients [S24] | The list shows who was not contacted |
| Patients tried to cancel and failed [S24] | F5: Change and Cancel in every message |
| Misunderstanding about the visit [S25] | F4: written confirmation |
| Bookings or walk-ins? Unknown (A1) | F1: both work in one list |

## 9. What must be tested

1. Is "missed 2 of the last 4 visits" clear and fair to receptionists?
2. How many names can they handle in a normal morning? We start with 5, then "Show all".
3. Can they move a visit while speaking on the phone?
4. Are the two tabs of the waiting list understood?
5. Is one queue for booked and walk-in patients fair?
