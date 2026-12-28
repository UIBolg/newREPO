# Fewer empty chairs tomorrow

**How I designed Dawr, a clinic app that shows the front desk which of tomorrow’s visits need a call, while there is still time to save them.**

- **Type:** Concept project with a working demo
- **Main user:** Receptionist in a private clinic with 1 to 5 doctors
- **Market:** Jordan first
- **Languages:** Arabic and English
- **My role:** Direction and design decisions, with an AI assistant

Labels: `FACT` has a source, `ASSUMPTION` is a guess, `NEEDS TESTING` is still open. The clinic and all patients are made up. Dates next to numbers are the years of the data, or the year of a review or report.

**Cover image:** the live grid of tomorrow’s visits on the page, or [app-website.webp](case-study/img/app-website.webp).

## 30-second summary

**The problem.** Patients miss visits. In a small clinic, the person at the front desk has to remind them, answer them, move them and fill the empty times, while other people stand at the desk.

**The idea.** Dawr (دَور, “turn” in Arabic) sends the reminders. Then it shows the receptionist only the few visits that need a person, and says why.

**Where it is now.** It is a concept with a working demo in Arabic and English. No clinic uses it, and no receptionist has tested it yet. So this page has no results, only how I would measure them.

- **Team:** Me and an AI assistant
- **Timeline:** [NEEDS INPUT: how long you worked on it]
- **Tools:** Claude Code for research, design and code. React for the demo. [NEEDS INPUT: your other tools]
- **Result:** Working demo. Not tested with users yet.
- **Demo:** [Open the working demo](https://claude.ai/artifact/WoFGY6eVg95VcXFnnxwm21)

![The Today screen in English. Patients of today are in a list. At the side, a small grid shows tomorrow, and five visits need a call.](case-study/img/app-today.webp)
*The first screen of the day: who is here now, and which visits tomorrow need a call.*

## A missed visit is more than an empty chair

When a patient does not come, the doctor waits, and someone who wanted that time never got it. I wanted to know how often this happens near us.

- **45.1%** of appointments missed per patient, on average. [University hospital, Jordan, 2014-15](https://pmc.ncbi.nlm.nih.gov/articles/PMC5798732/) `FACT`
- **21%** of 1,712 appointments missed. [Hospital rehabilitation department, Saudi Arabia, 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC12041131/) `FACT`
- **11.3%** of 1.09 million appointments missed. [Specialist hospital, Saudi Arabia, 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC6894458/) `FACT`

The hospital in Jordan also started a 15 JOD fee for coming without an appointment. Missed visits only went down to 41.3%. [Jordan, 2014-15](https://pmc.ncbi.nlm.nih.gov/articles/PMC5798732/) `FACT`

**One honest limit.** These are hospitals, and the Jordan numbers are old. I found no public number for small private clinics in Jordan, Saudi Arabia or the UAE. That these clinics have the same problem is a guess. `ASSUMPTION`

## My role

I led this project and worked with an AI assistant. This is who did what.

**What I decided**

- The problem, the users, the market and the languages.
- The rules: real sources only, and never invent an interview, a quote, a test or a number.
- To change the focus after the research, from managing the clinic to keeping the schedule full.
- To send the first look back, because it had no sense of art. Then to make it navy and minimal.
- The quality list for every screen, with 18 points.

**What the AI assistant did**

- Found and read the studies.
- Suggested the new focus and the options for each design decision.
- Drew the screens, built the demo and wrote the first version of this text.

[NEEDS INPUT: which of the five design decisions below you changed, rejected or chose yourself, and why]

## My first idea already existed

I used public sources only: studies, health reports and the websites of five competitors. I did no interviews. So I did not make personas with invented names and quotes. For each user I wrote what is known, what I am guessing, and what I still have to ask.

I started with “manage your clinic in Arabic, with WhatsApp reminders”. Then I looked at what clinics can already buy.

| Product | Price | What its website shows |
|---|---|---|
| [TebbDesk, Jordan](https://tebbdesk.com/) | 20 JOD a month, up to 3 doctors | Arabic, calendar, billing. Staff tap to send each WhatsApp reminder. |
| [Eyadati, Jordan](https://www.sijllat.com/) | 50 JOD a year | Arabic and English, files, billing, WhatsApp reminders. |
| [Clinicy, Saudi Arabia](https://clinicy.com.sa/ar/about) | Not found | Arabic and English, claims, billing. Says its reminders follow patient behavior. |

*Read on company websites in December 2026. I did not use the products.*

So reminders are not a new idea. What I did not clearly see on these websites is the work **after** the reminder: who did not answer, why the visit looks risky, and a quick way to move it. `ASSUMPTION`

I made the project smaller. Not “manage the clinic”, but **keep tomorrow full**.

## It is not only about forgetting

### Life gets in the way

In a study of children’s dental visits in Jordan, parents named illness (20.7%) and family duties (15.5%) more often than forgetting (11.2%). [Jordan, 2023-24](https://pmc.ncbi.nlm.nih.gov/articles/PMC11556521/) `FACT`

**For the design:** A reminder does not help someone who cannot come. Moving the visit must be as easy as confirming it.

### Staff did not know whom to call

A pilot in England gave hospital staff a tool that predicts missed visits. Staff were often unsure whom to call and when, and some could not rebook the visit themselves. [England, 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12718563/) `FACT`

**For the design:** Show a short list. Give each name a reason and a clear next step.

### Calls can help, but not always

In three trials, calls to patients at high risk cut missed visits by about 39%. [Review of high-income countries, 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9933067/) `FACT`

The effect can also be small. In one US clinic, extra calls lowered missed visits from 36% to 33%. This study also counts same-day cancellations. [USA, 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10150669/). In the English pilot, only three of nine services clearly improved, and all three were trying other things too. [England, 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12718563/) `FACT`

The best sign was simple: visits the patient missed before. Age, gender and nationality said very little. [Saudi Arabia, 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC6894458/) `FACT`

**For the design:** Use only visits and replies. Never use personal details.

### Someone may want the empty time

At a large provider in the USA, patients took an earlier time for 24.6% of the appointments on its waiting list. [USA, 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC11938453/) `FACT`

**For the design:** When a time opens, show who asked to come sooner.

> **How might we show the few patients who need a call, and leave the rest alone?**

## Five choices, and what each one cost

### The people at the desk come first

I compared two first screens. In A, today’s patients lead. In B, tomorrow’s calls lead. I chose A, because a person standing in front of you cannot wait.

**The cost:** On a busy morning, the calls are easier to ignore. The usability test has a task for this. `NEEDS TESTING`

![Grey wireframe A. The list of today’s patients is the largest part.](case-study/img/wireframes-Main.webp)
*A: today’s patients lead (chosen)*

![Grey wireframe B. The list of calls is the largest part.](case-study/img/wireframes-Dashboard-B.webp)
*B: the calls lead*

### A reason in words, not a score

The app never says “72% risk”. It says “Missed 2 of the last 4 visits”. The receptionist can check it, explain it, or take the name off the list.

**The cost:** A simple rule can miss patients that a trained model would find. `ASSUMPTION`

![The Needs a call screen. Lama Jaber is open, with the reason, her phone number and five possible results of the call. All results look the same.](case-study/img/app-calls.webp)
*The reason comes before the phone number.*

### The app suggests, a person decides

Dawr never cancels a visit, moves it or gives the time to someone else alone. After a change, a message offers Undo.

**The cost:** A few more taps every day. I accept that, because one wrong automatic change can cost a patient their visit.

### Move the visit during the call

The three nearest free times are ready next to the calendar. The old time is kept until the new one is saved.

**The cost:** Only three times are offered first. For another one, the receptionist taps the calendar.

![The calendar with three doctors side by side. Rami Hamdan’s visit is selected and three new times are offered.](case-study/img/app-move.webp)
*Rami wants another time. The receptionist does not need to leave the calendar.*

### The front desk does not see medical notes

Names, phone numbers and times are enough to do this job. Messages to patients never say why they are coming.

**The cost:** Sometimes the receptionist will have to ask the doctor.

![Lama Jaber’s profile for the receptionist. Medical information is locked.](case-study/img/app-patient-desk.webp)
*What the receptionist sees*

![Lama Jaber’s profile for the doctor, with an allergy and a medical note.](case-study/img/app-patient-doctor.webp)
*What the doctor sees*

## Three looks to get it right

The look changed twice, because I was not happy with it. A few small things in the way it works changed too. All of this comes from my own review, not from user tests.

### 1. Purple and careful

The first design was clear, and every step worked. But it looked like any office tool: white boxes and thin borders. Its best idea, a small grid where one square is one visit, was hidden in a corner.

![The first Today screen, in dark purple with amber labels and bordered cards.](case-study/img/design-screens-Main.webp)
*First look*

### 2. Tiles from old Amman houses

Then the design went the other way. Every visit became a patterned floor tile, and a loose yellow tile meant “call this patient”. It had a strong character. But this is a tool for a busy desk, and I wanted it minimal.

![The tile version of the website: pink, with a large patterned floor and tilted yellow tiles.](case-study/img/app-tile-website.webp)
*Second look, website*

![The tile version of the Today screen, with a pattern for each doctor.](case-study/img/app-tile-today.webp)
*Second look, Today screen*

### 3. Navy, one blue, and space

I went back to the simple squares from the first look and made them the main sign of the product. The patterns, the pink and the yellow are gone.

My first brief said “avoid the generic blue medical look”, and I still ended up with blue. The difference is that strong blue has one job here. It means “this needs you”.

![The website in navy. A grid of squares shows tomorrow, and five bright squares need a call.](case-study/img/app-website.webp)
*Final look. In the demo, a bright square turns quiet when its call is done.*

### Smaller changes

- **No result is chosen for you.** After a call, “Confirmed” was a dark button. It looked like the right answer, even when the patient said something else. Now all five results look the same.
- **The week view became “Free times”.** A full week of three doctors was too crowded to read.
- **“Arrived” became “Check in”.** The same word was a button and a status.
- **Sign-up went from three steps to two.** It asks only what the app needs to start.

![Grey wireframe of the free times view.](case-study/img/wireframes-Calendar-B.webp)
*Free times, wireframe*

![The final free times view: only the times you can book, for five working days.](case-study/img/app-free.webp)
*Free times, final*

## One square is one visit

One row is one doctor. A pale square is ready, a strong blue square needs a call, and an outline is a free time. Each screen that uses the grid also says it in words, so color is never the only sign.

### Arabic is a real layout

The whole screen turns: the menu, the calendar, the arrows. Phone numbers still read from left to right.

![The Today screen in Arabic. The menu is on the right and the whole layout is mirrored.](case-study/img/app-today-ar.webp)
*The same screen in Arabic*

![The call list in Arabic on a phone.](case-study/img/app-phone-calls.webp)
*Calls*

![The calendar in Arabic on a phone.](case-study/img/app-phone-calendar.webp)
*Calendar*

![The Today screen in Arabic on a phone.](case-study/img/app-phone-today.webp)
*Today*

### Good news and mistakes

After a call, a short message says what happened, with Undo. When there is nobody left to call, the screen offers the next useful thing: fill the free times.

![After a call, a message says Lama J. is confirmed, with an Undo button.](case-study/img/app-undo.webp)
*Done, with Undo*

![The call list is empty. The screen says no calls are needed and offers to fill the free times.](case-study/img/app-empty.webp)
*Nobody left to call*

### One page for the owner

The report also shows a number nobody likes: how many patients were on the call list and were never contacted.

![The report for the clinic owner, with missed visits shown as squares for each week.](case-study/img/app-reports.webp)
*Sample data for the design. These are not real results.*

**What I checked.** The main steps work in the demo. Nothing is cut off at four screen sizes in both languages, and an automatic accessibility check found no problems.

**What I did not check.** A real phone, a person who uses a screen reader, and a native Arabic reader’s opinion of the text.

## How I would know it works

There are no results yet. `NEEDS TESTING` The usability test is ready: five people who work at a clinic front desk, five tasks, about 30 minutes each, in Arabic. The rules for what to change are written before the test, so I cannot bend them later.

In a real clinic, I would then compare four weeks before with four weeks after:

| What I would measure | What I hope to see |
|---|---|
| Missed visits, out of all booked visits | Goes down |
| Visits changed in time, out of all booked visits | Goes up. This is good news. |
| Free times that were filled again | Goes up |
| Patients on the call list who were contacted | Close to all |
| Time spent on reminders | Does not go up |

I set no target like “30% fewer missed visits”. I have no starting number for a small clinic, so any target would be a guess.

## What I take with me

**Finding out early that my idea existed was a gift.** It made the project smaller and clearer.

**A design can work and still not be good.** The first version did its job, and I still sent it back.

**The weak point is clear.** No receptionist in Jordan has told me that I am right. Maybe most of their patients just walk in. Maybe five calls is too many for a Sunday morning. `NEEDS TESTING`

So my next step is not another screen. It is a chair next to a front desk, and a morning of watching.

---

## Which picture goes where

| Section | Picture | Shows |
|---|---|---|
| 30-second summary | [app-today](case-study/img/app-today.webp) | The first screen of the day: who is here now, and which visits tomorrow need a call. |
| Five choices, and what each one cost | [wireframes-Main](case-study/img/wireframes-Main.webp) | A: today’s patients lead (chosen) |
| Five choices, and what each one cost | [wireframes-Dashboard-B](case-study/img/wireframes-Dashboard-B.webp) | B: the calls lead |
| Five choices, and what each one cost | [app-calls](case-study/img/app-calls.webp) | The reason comes before the phone number. |
| Five choices, and what each one cost | [app-move](case-study/img/app-move.webp) | Rami wants another time. The receptionist does not need to leave the calendar. |
| Five choices, and what each one cost | [app-patient-desk](case-study/img/app-patient-desk.webp) | What the receptionist sees |
| Five choices, and what each one cost | [app-patient-doctor](case-study/img/app-patient-doctor.webp) | What the doctor sees |
| Three looks to get it right | [design-screens-Main](case-study/img/design-screens-Main.webp) | First look |
| Three looks to get it right | [app-tile-website](case-study/img/app-tile-website.webp) | Second look, website |
| Three looks to get it right | [app-tile-today](case-study/img/app-tile-today.webp) | Second look, Today screen |
| Three looks to get it right | [app-website](case-study/img/app-website.webp) | Final look. In the demo, a bright square turns quiet when its call is done. |
| Three looks to get it right | [wireframes-Calendar-B](case-study/img/wireframes-Calendar-B.webp) | Free times, wireframe |
| Three looks to get it right | [app-free](case-study/img/app-free.webp) | Free times, final |
| One square is one visit | [app-today-ar](case-study/img/app-today-ar.webp) | The same screen in Arabic |
| One square is one visit | [app-phone-calls](case-study/img/app-phone-calls.webp) | Calls |
| One square is one visit | [app-phone-calendar](case-study/img/app-phone-calendar.webp) | Calendar |
| One square is one visit | [app-phone-today](case-study/img/app-phone-today.webp) | Today |
| One square is one visit | [app-undo](case-study/img/app-undo.webp) | Done, with Undo |
| One square is one visit | [app-empty](case-study/img/app-empty.webp) | Nobody left to call |
| One square is one visit | [app-reports](case-study/img/app-reports.webp) | Sample data for the design. These are not real results. |

## Please check before you use it

- **My role:** written from what happened in this project, including the AI assistant. Change it if it is not right.
- **[NEEDS INPUT]:** three gaps are marked on the page: timeline, tools, and which design decisions were yours. Fill them before you share it.
- **Demo link:** it opens for other people only after you share the app page.
- **Three looks:** you said the first look had no sense of art, then asked for navy and minimal. The longer reasons are my words. Make them yours.
- **Decisions and reflection:** I suggested these reasons and thoughts. People will ask you about them, so make sure you agree.
- **Results:** fill this in only after the real test.
- **Name:** Dawr is a working name. I did not check trademarks.
