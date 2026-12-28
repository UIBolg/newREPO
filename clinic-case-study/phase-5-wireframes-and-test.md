# Phase 5: Wireframes and usability test

Status: wireframes finished. The designer said to continue to Phase 6 before testing. **The usability test has not been done.** There are no test results in this file.
All patients, doctors and the clinic are fake. Grey only: colors and style come in Phase 6.

Canvas with all screens: https://claude.ai/artifact/NLBAKakrKkpinZMDvnt8Qm (private to the designer until shared)

---

## 1. Dashboard: two options

| | **A: the queue leads** | **B: the to-do list leads** |
|---|---|---|
| Picture | ![A](wireframes/Main.png) | ![B](wireframes/Dashboard-B.png) |
| Biggest part | Patients of today, booked and walk-in | Calls for tomorrow and free times |
| Good | Check-in is one tap. Calls stay visible at the side. | The main story is impossible to miss. All calls fit on one screen. |
| Bad | Only 3 of 5 calls are visible. Calls can be ignored on a busy morning. | Check-in needs one more step. Today's full queue is hidden. |
| Best when | The desk is busy with people | The desk is quiet, or one person only makes calls |

**Recommendation: A.** The person standing at the desk cannot wait, and a call for tomorrow can. A keeps both in view.
**ASSUMPTION:** check-in happens more often than calls. **NEEDS TESTING** in task 5.

The Arabic version is drawn right to left now, so layout problems show early: ![Arabic](wireframes/Dashboard-A-Arabic.png)

## 2. Calendar: two options

| | **A: doctors side by side** | **B: free times first** |
|---|---|---|
| Picture | ![A](wireframes/Calendar-A.png) | ![B](wireframes/Calendar-B.png) |
| Shows | One day, every visit, every doctor | Five working days, only the free times |
| Good | You see the whole day and which visits need attention | Fast answer to "when is the next free time?" |
| Bad | One day at a time | You do not see who is booked. Long lists when a clinic is quiet. |
| Best when | Running the day | Booking or moving during a phone call |

**Recommendation: A as the main calendar, with B one tap away** as "Free times". They answer different questions. "Move visit" uses the idea of B: it suggests three near times first.

**Change from Phase 4:** the plan said "day and week". The week view is now "Free times", because a full week of three doctors is too crowded to read. **NEEDS TESTING.**

## 3. The other screens

| Screen | What to notice |
|---|---|
| ![Needs a call](wireframes/Needs-a-call.png) **Needs a call** (AI reminder) | The reason comes before the phone number. Five possible results. "Not needed" lets the receptionist disagree. |
| ![In the clinic](wireframes/Waiting-now.png) **Waiting list, tab 1** | The order rule is written on the screen. |
| ![Earlier time](wireframes/Waiting-earlier.png) **Waiting list, tab 2** | Sorted by who asked first. Nothing is given away without a person. |
| ![Profile](wireframes/Patient-profile.png) **Patient profile** | The receptionist's view. The medical part says "Doctors only". |

**Small change:** the button for an arriving patient now says **Check in**, because "Arrived" was both a button and a status.

**Not drawn yet:** the doctor's and owner's views, the booking form, and empty, loading, error and success states. They come in Phase 6.

---

## 4. Usability test plan

**Goal:** find what confuses people before anyone builds this.

**Update, 2026-12-27:** use the finished Arabic screens for the test: [Dawr clinic design](https://claude.ai/artifact/8iYKpU5HnCSbBrn9yXEDLB), page “Screens, Arabic”. The names match the tasks: سلمى and يوسف wait, باسل is late, رامي wants to change, لمى is on the list. Only task 5 still needs the grey wireframes, because Dashboard B was not drawn in color or in Arabic.

| | |
|---|---|
| Who | 5 people who work, or have worked, at a clinic front desk in Jordan. If you cannot find 5, use other front-desk workers and write that down. |
| How long | About 30 minutes each |
| Where | In person or a video call with screen sharing |
| Language | Speak Arabic. The finished screens are in Arabic and English. For Dashboard B in task 5, explain the English words. |
| Tool | Open the canvas and press Play. The menu and the main buttons move between screens. Other buttons do nothing. |
| Real or fake data | Fake only. Ask people not to name real patients. |

Five people is a small test. It finds problems. It does not prove numbers.

**Update, 2026-12-28:** use the [working app](https://claude.ai/artifact/WoFGY6eVg95VcXFnnxwm21) now, not the canvas. Share your screen, or share the page with the tester. Choose العربية and “Open the demo clinic”, and before each person press “Start the demo again” in Settings (View as: Clinic owner). Tasks 1 to 4 work as written. For task 5, use only the Today screen in the app, and show wireframe B as a picture. In task 3, also watch which call result they press first, because all five now look the same. Three people are enough to start.

### Before you start, say this

> "I am testing the screens, not you. There are no wrong answers. This is a drawing, so some buttons do not work. Please say out loud what you are thinking. May I take notes?"

Record sound or video only if the person says yes.

### The 5 tasks

Read the task. Do not use the words on the buttons. Do not help for the first minute.

| # | Screen to start | Say this | It worked if they |
|---|---|---|---|
| 1 | Dashboard A | "A colleague asks who is waiting now, and who is late. What do you tell them?" | Name Salma and Yousef as waiting, and Basel as late |
| 2 | Dashboard A | "You have ten minutes. Make sure tomorrow has fewer empty times. What do you do first?" | Go to the call list and choose Rami or open the full list |
| 3 | Needs a call | "Why is Lama on this list? Is that fair? She does not pick up the phone. What now?" | Explain the reason in their own words, and choose "No answer" |
| 4 | Calendar A | "Rami is on the phone and cannot come at 9:30. Tuesday is better. Help him." | Choose a Tuesday time and the move button |
| 5 | Dashboard A and B | "A patient walks in while you are making calls. Show me what you do on each screen." Then: "Which one would you want at your desk? Why?" | Check in on both. The reason matters more than the choice. |

**Task 5:** show A first to people 1, 3 and 5, and B first to people 2 and 4, so the order does not decide the answer.

### What to measure

| Measure | How |
|---|---|
| Finished | Alone / with help / no |
| First tap | Right or wrong place. Write where. |
| Time | From the end of the task until they finish. For comparing tasks only. |
| Mistakes | Count wrong taps, and write which |
| Ease | "How easy was that, from 1 (hard) to 7 (easy)?" |
| Own words | Write the exact words they use for the reason, the waiting list and "Needs a call" |

### Three questions at the end

1. What was missing for a normal morning at your desk?
2. How many calls like these could you make in a morning?
3. Is there anything here a patient would not like you to see?

### How we decide what to change

These limits are my suggestion, set before the test so we stay honest.

| What happens | What we do |
|---|---|
| 3 or more of 5 fail or need help | Redesign that part |
| 2 of 5 | Fix it if the fix is small, and watch it again |
| 1 of 5 | Write it down |
| Someone finds a reason unfair or a privacy problem | Discuss it, even if only one person says it |

Write the answers in [phase-5-test-notes.csv](phase-5-test-notes.csv), one row for each person and task.

---

## 5. Changes after the test

*Empty on purpose.* Filled in only from real notes.
