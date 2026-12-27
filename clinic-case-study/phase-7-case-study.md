# Fewer empty chairs tomorrow

**How I designed Dawr, a clinic tool that helps the front desk save tomorrow’s visits before they are lost.**

Concept project. The clinic and all patients are made up. The dates next to the numbers show when the data was collected, or the year of the review or report.

**Cover image:** the tomorrow grid from the page (or [Website.png](design/screens/Website.png)).

## 30-second summary

Patients miss visits. In small clinics, one receptionist has to remind them, answer them, move them and fill the empty times, while people stand at the desk.

I designed **Dawr** (دَور, “turn” in Arabic) for clinics of 1 to 5 doctors, starting with Jordan. It sends the reminders by itself and shows the receptionist only the few visits that need a person, with the reason.

- **What it is:** a concept project. No clinic uses it.
- **What I did:** research from published studies, product plan, wireframes, visual design, design system, in English and Arabic.
- **What I have not done yet:** test it with real receptionists. So this page has no results, only how I would measure them.

![The Today screen. The queue is on the left, and tomorrow’s five calls are on the right.](design/screens/Main.png)
*The receptionist’s first screen: who is here now, and which visits tomorrow need a call.*

## The empty chair nobody planned for

I wanted to know if missed visits are a real problem here, and not only in American articles.

- **45.1%** of appointments missed per patient on average. [University hospital, Jordan, 2014-15](https://pmc.ncbi.nlm.nih.gov/articles/PMC5798732/)
- **41.3%** after a new 15 JOD fee for coming without an appointment. [Same hospital, Jordan, 2014-15](https://pmc.ncbi.nlm.nih.gov/articles/PMC5798732/)
- **11.3%** of 1.09 million appointments missed. [Specialist hospital, Saudi Arabia, 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC6894458/)

The fee helped only a little. That made me think the answer is not to punish patients.

One honest limit: these are big hospitals. I found no public numbers for small private clinics in Jordan, Saudi Arabia or the UAE.

## My role

This is a solo concept project. I set the goal, the users, the market and the rules, and chose the main story. I approved the new focus and each phase up to the product plan.

I worked with an AI assistant. It searched and read the published studies, recommended options, and drew the screens and wrote the text from my brief. My strictest rule for it was simple: never invent an interview, a quote, a test or a number.

## Learning without interviews

I decided to use public sources only, so there are no interviews in this project. The research covers hospital studies from Jordan and Saudi Arabia, a review of prediction tools, an evaluation of a pilot in England, and the websites of five competitors.

I did not make personas with invented names and quotes. I wrote what is known about each user, what I am guessing, and what nobody has told me yet.

Then the research changed the project. Arabic clinic software with WhatsApp reminders is already sold in Jordan, and it is cheap. “Manage your clinic” was not a new idea. So I moved the focus to one smaller job: **keep the schedule full**.

## It is not only about forgetting

**Life gets in the way.** In a children’s dental study in Jordan, parents named illness (20.7%) and family duties (15.5%) more than forgetting (11.2%). [Jordan, 2023-24](https://pmc.ncbi.nlm.nih.gov/articles/PMC11556521/). A reminder alone does not help someone who cannot come. Moving the visit does.

**Staff need to know whom to call.** In a pilot in England, staff were unsure which patients to call, and some callers could not rebook the visit themselves. [England, 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12718563/).

**Calling the right people works.** Phone calls to high-risk patients cut missed visits by about 39% across three trials. [review of high-income countries, 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9933067/). Past missed visits were the best signal in the Saudi study. [Saudi Arabia, 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC6894458/).

**Someone often wants the empty time.** At a large US provider, patients accepted an earlier time for 24.6% of waitlisted appointments. [USA, 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC11938453/).

So my main question became: **how might we show the few patients who need a call, and leave the rest alone?**

![Flow chart: from reminder to reply, to the call list, to the result of the call.](diagrams/flow-d-risk.png)
*The main flow. Most patients never reach the call list.*

## Five choices, and what each one cost

### The queue leads, the calls stay visible

I drew two first screens. In A, the people at the desk come first. In B, the calls come first. I chose A, because a person standing in front of you cannot wait. The cost: on a busy morning, calls are easier to ignore.

![Wireframe A with the queue as the largest part](wireframes/Main.png)
*A: the queue leads (chosen)*

![Wireframe B with the call list as the largest part](wireframes/Dashboard-B.png)
*B: the calls lead*

### A reason in words, not a score

The app never says “72% risk”. It says “Missed 2 of the last 4 visits”. The receptionist can check it, explain it, or remove the name. The cost: a simple rule will miss some patients that a trained model could find.

![The Needs a call screen: five names, the reason for Lama Jaber, the phone number and five possible results.](design/screens/Needs-a-call.png)
*The reason comes before the phone number.*

### The app suggests, a person decides

Dawr never cancels, moves or gives away a visit alone. The cost is a few more taps every day. I accept it, because a wrong automatic change can cost a patient their visit.

### Moving a visit is as easy as confirming it

During the call, the receptionist sees three near times and one button. The old time is kept until the new one is saved.

![The calendar with three doctors side by side and a panel to move Rami’s visit.](design/screens/Calendar.png)
*Moving a visit without leaving the calendar.*

### The front desk does not see medical notes

Names, phone numbers and times are enough to do the job. The cost: sometimes the receptionist has to ask the doctor.

![The patient profile for the receptionist, with medical information locked](design/screens/Patient.png)
*What the receptionist sees*

![The patient profile for the doctor, with medical notes](design/screens/Patient-doctor.png)
*What the doctor sees*

## What changed on the way

These changes came from research and from checking the screens, not from user tests.

- **The focus.** From “manage the clinic” to “keep the schedule full”, after I saw what competitors already sell.
- **The week view.** Three doctors in one week was too crowded to read. It became “Free times”: only the times you can book.
- **One word, two meanings.** “Arrived” was a button and also a status. The button is now “Check in”.
- **A button that answered for you.** On the call screen, “Confirmed” looked already chosen. Now all results look the same until you pick one.

![Grey wireframe of the free times view](wireframes/Calendar-B.png)
*Free times, wireframe*

![Final design of the free times view](design/screens/Free-times.png)
*Free times, final*

## A clinic that does not look like a hospital

I compared three directions. Green was friendly, but green already means “confirmed”. Black and red was very clear, but red in a clinic feels like an emergency.

I went with a deep aubergine. It says nothing medical and nothing urgent, so the other colors can keep their jobs: green for confirmed, amber for “needs a person”, red only for errors, cancelling and allergies. A missed visit is amber, not red. We do not know why the person did not come.

![Direction 1, Warm desk, aubergine and amber](design/screens/Direction-1.png)
*Warm desk (chosen)*

![Direction 2, Pine and apricot, green](design/screens/Direction-2.png)
*Pine and apricot*

![Direction 3, Appointment book, black and red](design/screens/Direction-3.png)
*Appointment book*

The small grid became the sign of the product. One row is one doctor, one box is one visit. You see tomorrow in a second: full, at risk, or free.

![Icons, buttons, inputs, status tags, calendar items and the tomorrow grid.](design/screens/System-2.png)
*The parts every screen is built from.*

## The final design, in two directions

Arabic is not a translation at the end. The whole layout turns: the menu, the calendar, the arrows. Phone numbers and times still read left to right.

![Today screen in English](design/screens/Main.png)
*English*

![Today screen in Arabic, right to left](design/screens/Main-ar.png)
*Arabic*

I also designed the moments when things do not go as planned: nothing to do, loading, no internet, and a change you can undo.

![Success message with undo after a visit was moved](design/screens/Needs-a-call-moved.png)
*Success, with undo*

![Error message with a try again button](design/screens/Needs-a-call-error.png)
*No internet*

The owner gets one page of numbers, including a hard one: who was on the call list and was never contacted. All numbers in this picture are sample data.

![Owner report with sample data for December 2026.](design/screens/Reports.png)
*Sample data for the design. Not real results.*

![The marketing website with the tomorrow grid at the top.](design/screens/Website.png)
*The marketing website. No invented customers, numbers or quotes.*

## How I would know it works

There are no results yet. I have a test ready: five people who work at a clinic front desk, five tasks, about 30 minutes each, in Arabic. The rules for what to change are already written, so I cannot bend them later.

In a real clinic I would measure four weeks before and four weeks after:

| Measure | What I hope to see |
|---|---|
| Missed visits ÷ booked visits | Goes down |
| Visits changed in time ÷ booked visits | Goes up. This is good news. |
| Free times filled again ÷ free times | Goes up |
| Patients contacted ÷ patients on the call list | Close to all |
| Time spent on reminders | Does not go up |

I set no target like “30% fewer missed visits”. I have no starting number for a small clinic, so any target would be a guess.

## What I take with me

The biggest lesson was that the first idea already existed. Finding that out early made the project smaller and clearer.

The weak point is clear too. No receptionist in Jordan has told me that I am right. Maybe calls are not their biggest problem. Maybe five names is too many on a Sunday morning.

So my next step is not another screen. It is a chair next to a front desk, and a morning of watching.

---

## Which picture goes where

| Section | Picture | Shows |
|---|---|---|
| 30-second summary | [Main.png](design/screens/Main.png) | The receptionist’s first screen: who is here now, and which visits tomorrow need a call. |
| It is not only about forgetting | [flow-d-risk.png](diagrams/flow-d-risk.png) | The main flow. Most patients never reach the call list. |
| Five choices, and what each one cost | [Main.png](wireframes/Main.png) | A: the queue leads (chosen) |
| Five choices, and what each one cost | [Dashboard-B.png](wireframes/Dashboard-B.png) | B: the calls lead |
| Five choices, and what each one cost | [Needs-a-call.png](design/screens/Needs-a-call.png) | The reason comes before the phone number. |
| Five choices, and what each one cost | [Calendar.png](design/screens/Calendar.png) | Moving a visit without leaving the calendar. |
| Five choices, and what each one cost | [Patient.png](design/screens/Patient.png) | What the receptionist sees |
| Five choices, and what each one cost | [Patient-doctor.png](design/screens/Patient-doctor.png) | What the doctor sees |
| What changed on the way | [Calendar-B.png](wireframes/Calendar-B.png) | Free times, wireframe |
| What changed on the way | [Free-times.png](design/screens/Free-times.png) | Free times, final |
| A clinic that does not look like a hospital | [Direction-1.png](design/screens/Direction-1.png) | Warm desk (chosen) |
| A clinic that does not look like a hospital | [Direction-2.png](design/screens/Direction-2.png) | Pine and apricot |
| A clinic that does not look like a hospital | [Direction-3.png](design/screens/Direction-3.png) | Appointment book |
| A clinic that does not look like a hospital | [System-2.png](design/screens/System-2.png) | The parts every screen is built from. |
| The final design, in two directions | [Main.png](design/screens/Main.png) | English |
| The final design, in two directions | [Main-ar.png](design/screens/Main-ar.png) | Arabic |
| The final design, in two directions | [Needs-a-call-moved.png](design/screens/Needs-a-call-moved.png) | Success, with undo |
| The final design, in two directions | [Needs-a-call-error.png](design/screens/Needs-a-call-error.png) | No internet |
| The final design, in two directions | [Reports.png](design/screens/Reports.png) | Sample data for the design. Not real results. |
| The final design, in two directions | [Website.png](design/screens/Website.png) | The marketing website. No invented customers, numbers or quotes. |

## Please check before you use it

- **My role:** I wrote it from what happened in this project, including the AI assistant. Change it if your real work was different.
- **Decisions:** in Phases 5 and 6 I recommended the options and continued with them when you said to finish. Make sure you agree with each reason, because people will ask you about them.
- **Reflection:** these are suggested thoughts, written for you. Put them in your own words.
- **Results:** fill this in only after the real test.
- **Name:** Dawr is a working name. I did not check trademarks.
