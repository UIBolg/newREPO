# Phase 1: Is this idea worth designing?

Concept project. Clinic management SaaS for private clinics with 1-5 doctors. Jordan first, then Saudi Arabia and the UAE.
Research date: 27 December 2026. Method: desk research only. No users have been interviewed yet.

**How to read the labels**

- **FACT**: a source says it. `[S1]` points to the source list at the end.
- **ASSUMPTION**: my judgment. No direct proof yet.
- **NEEDS TESTING**: must be checked with real people in Phase 2.
- **(summary only)**: I read this in a search summary and did not open the page. Open it before you publish the number.

---

## 1. Short answer

The **problem is strong**. The **product idea, as written, is too general**.

Jordan already has cheap Arabic clinic software with WhatsApp reminders, from 50 JOD a year. "Clinic management in Arabic" is not a gap any more. The more interesting space is what happens **after** the reminder: the patient does not answer, wants another time, or cancels, and the receptionist has to save that slot.

**My recommendation:** continue, but change the focus from "manage the clinic" to **"keep today's schedule full"**.

---

## 2. The problem

Patients book and do not come. The slot is lost, the doctor waits, and another patient who wanted that time did not get it.

| Who | What it feels like | Label |
|---|---|---|
| Receptionist | Sends reminders and calls by hand, between phone calls and people at the desk. Often finds out about a no-show only when the patient is already late. | NEEDS TESTING |
| Doctor | Empty gaps, then a crowded hour. | NEEDS TESTING |
| Owner | Loses income, but may not know how much. | NEEDS TESTING |
| Patient | Waits longer, or cannot find a near appointment. | NEEDS TESTING |

### How clinics solve it today

- Paper book, Excel, phone calls and personal WhatsApp. **ASSUMPTION**. I found no study of how small private clinics in Jordan do this.
- Clinic software with a WhatsApp reminder button. **FACT**: sold in Jordan today [S11, S12].
- Some stop using appointments. **FACT (summary only, old article)**: a secretary in Amman told Al-Ghad newspaper that a GP clinic stopped giving appointments because neither patients nor the doctor kept to them [S17].
- Charging a fee. **FACT**: King Abdullah University Hospital in Jordan charged 15 JOD for coming *without* an appointment. Missed appointments fell only from 45.1% to 41.3% [S1].

### Why it matters to the business

Example only. Every input is an **ASSUMPTION**, to be replaced with real answers in Phase 2.

> 15 bookings a day, 20% missed = 3 empty slots a day.
> Saving 1 of those 3, at 20 JOD a visit and 24 working days = **480 JOD a month**.
> With a 10 JOD visit it is 240 JOD a month.

Local software costs about 4-20 JOD a month [S11, S12], so one saved visit a month could cover it. This is **not** a promise of impact. Never present it as a result.

---

## 3. The numbers

### Missed appointments

| Number | Where | Data year | Source |
|---|---|---|---|
| **45.1%**, then 41.3% after a new fee (average share of missed appointments per patient, 65,535 patients) | Jordan, university hospital | 2014-15 | [S1] |
| **21%** of 1,712 appointments | Saudi Arabia, hospital rehab department, Riyadh | 2023 | [S2] |
| **11.3%** of 1.09 million appointments | Saudi Arabia, specialist hospital | 2014 | [S3] |
| **51.7%** of 211 patients missed at least one visit in two months. This counts *people*, not appointments. | Saudi Arabia, university clinics, Riyadh | 2021 | [S4] |
| **20.8%**, then 10.3% after a risk dashboard | UAE, public primary care | 2022-23 | [S5] |

**There is no local number for our users.** I found no figure for small private clinics in Jordan, Saudi Arabia or the UAE. All of these come from hospitals or public centers. The Jordanian one is also more than 10 years old. Do not write "45% of patients in Jordan miss appointments".

### Why patients miss: the sources disagree

| Reason | Riyadh clinics, 2021 [S4] | Riyadh rehab, 2023 [S2] |
|---|---|---|
| Forgot | **57.3%** | **4%** |
| Work or home duties | 42.7% | 12% could not leave work, 4% family |
| Transport | 9.5% | 16% |
| Sick that day | not in the main reasons | **24%** |
| Bad time or date | not in the main reasons | 15% |

In the first study patients could give more than one reason.

This is the most useful finding for design. A reminder helps people who *forgot*. It does not help people who are sick, have no ride, or got a bad time. They need an **easy way to change the appointment**.

### Do reminders work?

| Finding | Countries | Year | Source |
|---|---|---|---|
| Attendance was 67.8% with no reminder, 78.6% with a text and 80.3% with a phone call | International review of trials | 2013 | [S6] |
| With text reminders, no-shows were 15% instead of 21%. Several reminders worked better than one. | International review, 21 studies | 2016 | [S7] |
| Phone calls to high-risk patients cut no-shows by about 39% (3 trials, moderate certainty) | High-income countries | 2022 | [S8] |
| Risk-based calls *on top of* automatic reminders: 33% missed instead of 36% | USA, one clinic, randomized | 2022-23 publication | [S9] |
| A patient's past no-shows were by far the best sign of a future no-show. Age, gender and nationality told very little. | Saudi Arabia | 2014 data | [S3] |

Be careful with the UAE result, where no-shows were cut in half [S5]:

- It had no comparison group.
- It compared summer (July-September) with winter (November-January).
- About 81% of visits were walk-ins, not bookings.

I found no trial of **WhatsApp** reminders in our three countries. "WhatsApp will work as well as SMS" is an **ASSUMPTION**.

### Waiting times

- **FACT**: UAE public centers had an average wait above 16 minutes. It fell by 5.7 minutes after the dashboard [S5].
- **FACT**: at Jordan University Hospital, waiting time affected patients' opinion of the clinic, but it was the weakest of the factors studied [S10].
- **Gap**: I found no measured waiting time, in minutes, for private clinics in Jordan.

### Clinics and software in Jordan

- **FACT**: private doctors run about **4,500 clinics**. About 60% are specialty clinics and 36% are in Amman (WHO, Jordan, published 2023) [S13].
- **FACT**: electronic invoicing registration is required for clinics under a 2025 licensing rule (Jordan, 2025, summary only) [S14]. Clinics are being pushed toward digital tools anyway.
- **FACT**: about 78% of adults in Jordan used WhatsApp (Pew, 2018 data, summary only) [S15]. This is old, but it was already very high.
- **Gap**: I found no study of how many small private clinics use software. One pilot reported 82% of doctors using digital health tools, but it had 65 doctors and only about 13.5% worked in a private clinic (Jordan, 2023, summary only) [S16]. Do not use it to describe our market.

---

## 4. Competitors

Features are what each company **says on its own pages**. I have not used the products. All pages were read on 27 December 2026.

| | TebbDesk (طبّ ديسك) | Eyadati (عيادتي) by JoPython | Clinit | Clinicy | Vezeeta for Doctors |
|---|---|---|---|---|---|
| Based in | Jordan (Irbid) | Jordan (Amman) | Egypt, sells across the region | Saudi Arabia | Egypt, lists doctors in Jordan |
| Main features | Calendar, today screen, online booking, files, billing, reports | Calendar, files, billing, lab, reports | 10+ specialties, files, billing, patient portal, AI tools | Booking, files, claims, billing, stock, HR | Patient marketplace, schedule, patient list |
| Reminders | WhatsApp. Staff tap to send each one. | WhatsApp with one tap; also says automatic | WhatsApp on the middle plan and above | "Smart" reminders based on patient behavior | Confirmation message |
| Price | **20 JOD/month** (up to 3 doctors), 39 JOD/month (up to 8) | **50 JOD/year** | 49.99-199.99 EGP/month shown | Not found | Not found |
| Arabic | Arabic site and screens | Arabic and English | Arabic RTL and English | Arabic and English site | Not checked |
| Strength | Very close to our idea. Clear roles: reception cannot see doctor notes. | Lowest price, free demo | Many specialties | Knows Saudi clinics, focuses on no-shows | Brings new patients |
| Weakness | Reminders depend on staff remembering to send them | Customer quotes on the site are marked "illustrative", so they are not proof | Broad product, may be heavy for one doctor (ASSUMPTION) | Price not visible, Saudi focus | Depends on marketplace bookings |
| User complaints | No independent reviews found | No independent reviews found | No independent reviews found | No independent reviews found | Fake bookings, no-shows, high fees |

Sources: TebbDesk [S11], Eyadati [S12], Clinit [S18], Clinicy [S19], Vezeeta [S20].

**Vezeeta complaints.** The doctor app has 3.5 stars from about 1,200 reviews. In the reviews I could read, a doctor wrote in July 2026 that "fake reservations are a real annoyance", and that some patients confirm by phone and still do not come. Others complained about monthly fees (2019) and about marking each no-show by hand (2021). I read only the three reviews shown on the page, so this is a hint, not a pattern.

**Global benchmark: Cliniko** (summary only) [S21]. From $45/month for one practitioner, plus 10 US cents per SMS. English only according to G2. High ratings, but from few reviews.

---

## 5. The market gap

**Not a gap any more:** Arabic, low price, WhatsApp reminders, basic calendar and billing.

**Possible gap:** the work after the reminder. On the pages I read, no product clearly shows the receptionist:

1. who has **not answered** and should be called first;
2. **why** a booking looks risky, in plain words;
3. a fast way to **move** the appointment while the patient is on the phone;
4. who can **fill the empty slot**;
5. how many visits were **saved** this month.

Label: **ASSUMPTION**. Clinicy says its reminders adapt to patient behavior, so it may cover part of this. A feature missing from a website can still exist in the product. The next check is to try the free demos.

---

## 6. Main risks

| Risk | Why it matters | How to check |
|---|---|---|
| **Small clinics may work mostly with walk-ins** | No bookings means no no-shows. This could break the main story. | Ask first in every interview: "What share of yesterday's patients had an appointment?" |
| Owners may not see no-shows as a money problem | They will not pay to fix it | Ask about the last no-show and what they did |
| Local rivals are cheap | Hard to charge more | Ask what they pay now, and for what |
| The AI has no history in a new clinic | The best signal is past no-shows, and a new clinic has none | Start with simple rules, say "not enough data yet" |
| The AI is unfair or wrong | Some patients could be treated worse because of a score | Use it only to offer help. Never to refuse or double-book. |
| Privacy | Health data is sensitive under Jordan's Law 24 of 2023, in force since March 2024 [S22, summary only]. The UAE limits moving health data abroad [S23, summary only]. | No medical details in WhatsApp messages. Legal advice before a real launch. |
| Three countries at once | Insurance, invoicing and data rules differ | Design for Jordan. Treat the others as "later". |

---

## 7. My honest opinion

**Is it strong enough?** As a business, not yet: the market is crowded and cheap. As a **portfolio case study, yes**, if the story is narrow and honest. A designer who says "I found that my first idea already existed, so I changed it" is more convincing than one who shows a perfect plan.

**What I would change**

1. **New focus.** From "clinic management system" to "helps the receptionist keep the day full". Calendar and patient files stay, as support.
2. **Choose clinics that live on appointments.** Dental, skin, physiotherapy and other specialty clinics, ideally with 2-5 doctors. A walk-in GP is a weaker fit. ASSUMPTION.
3. **Make "move the appointment" as easy as "confirm".** The reasons data supports this.
4. **Make the AI small and clear.** A short call list with a reason, such as "Missed 2 of the last 4 visits". The receptionist decides.
5. **Do not ignore walk-ins.** The waiting list must mix booked and walk-in patients.
6. **Jordan only for the design.** Saudi Arabia and the UAE become one short "what would change" section.

**What would make me stop or change direction:** if most clinics you interview take few bookings, or say no-shows are rare, the main story should move to waiting time and queue order.

---

## 8. Sources

"Opened" means I read the paper or page. For S1-S9 I read the text or abstract online.

| ID | Source | Country | Published | Status |
|---|---|---|---|---|
| S1 | [Fees and missed appointments, King Abdullah University Hospital, *Inquiry*](https://pmc.ncbi.nlm.nih.gov/articles/PMC5798732/) | Jordan | 2016 | Opened |
| S2 | [Reasons for no-show, rehabilitation, King Abdulaziz Medical City](https://pmc.ncbi.nlm.nih.gov/articles/PMC12041131/) | Saudi Arabia | 2025 | Opened. The paper gives both 336 and 366 missed visits; both are given as 21%. |
| S3 | [Predicting no-shows, King Faisal Specialist Hospital, *Annals of Saudi Medicine*](https://pmc.ncbi.nlm.nih.gov/articles/PMC6894458/) | Saudi Arabia | 2019 | Opened. The introduction also mentions 18%; 11.3% is the study's own data. |
| S4 | [No-shows in internal medicine clinics, *Bahrain Medical Bulletin*](https://bahrainmedicalbulletin.com/Dec_2024/BMB-24-821.pdf) | Saudi Arabia | 2024 | Opened |
| S5 | [AI and no-shows in primary care, *JMIR Formative Research*](https://formative.jmir.org/2025/1/e64936) | UAE | 2025 | Opened (PMC copy) |
| S6 | [Mobile message reminders, Cochrane review](https://www.cochrane.org/CD007458) | International | 2013 | Opened. Trials up to August 2012. |
| S7 | [Digital notifications and attendance, *BMJ Open*](https://bmjopen.bmj.com/content/6/10/e012116.full) | International | 2016 | Abstract read (PMC copy) |
| S8 | [Prediction-based actions against no-shows, systematic review](https://pmc.ncbi.nlm.nih.gov/articles/PMC9933067/) | USA, Italy, Singapore, Spain | Searches up to July 2022 | Opened |
| S9 | [Risk-based reminder calls, randomized, MetroHealth](https://pmc.ncbi.nlm.nih.gov/articles/PMC10150669/) | USA | Check exact year | Opened |
| S10 | [Patient satisfaction, Jordan University Hospital clinics](https://jhmhp.amegroups.org/article/view/4837/html) | Jordan | 2019 | Opened |
| S11 | [TebbDesk](https://tebbdesk.com/) | Jordan | Read Dec 2026 | Opened, company page |
| S12 | [Eyadati by JoPython](https://www.sijllat.com/) | Jordan | Read Dec 2026 | Opened, company page |
| S13 | [Understanding the private health sector in Jordan, WHO](https://applications.emro.who.int/docs/9789292740825-eng.pdf) | Jordan | 2023 | Relevant section read |
| S14 | [Clinic licensing rule 2025, Al-Mamlaka TV](https://almamlakatv.com/news/164494-) | Jordan | 2025 | Summary only |
| S15 | [Pew: smartphones and social media](https://www.pewresearch.org/internet/2019/03/07/use-of-smartphones-and-social-media-is-common-across-most-emerging-economies/) | Jordan (11 countries) | 2019, data 2018 | Summary only |
| S16 | [Health informatics training among doctors, pilot, MDPI](https://www.mdpi.com/2227-9709/10/2/35) | Jordan | 2023 | Summary only |
| S17 | [Long waits in clinics, Al-Ghad](https://alghad.com/Section-26/%D9%85%D9%86%D9%88%D8%B9%D8%A7%D8%AA/%D8%B7%D9%88%D9%84-%D9%81%D8%AA%D8%B1%D8%A9-%D8%A7%D9%84%D8%A7%D9%86%D8%AA%D8%B8%D8%A7%D8%B1-%D9%81%D9%8A-%D8%A7%D9%84%D8%B9%D9%8A%D8%A7%D8%AF%D8%A7%D8%AA-%D8%AA%D8%B9%D8%B7%D9%8A%D9%84-%D9%84%D9%84%D9%85%D8%B5%D8%A7%D9%84%D8%AD-%D9%88%D9%87%D8%AF%D8%B1-%D9%84%D9%88%D9%82%D8%AA-%D8%A7%D9%84%D9%85%D8%B1%D9%8A%D8%B6-%D9%88%D8%A7%D9%84%D8%B7%D8%A8%D9%8A%D8%A8-407957) | Jordan | Old, date not confirmed | Summary only |
| S18 | [Clinit pricing](https://clinit.app/pricing) | Egypt | Read Dec 2026 | Opened, company page |
| S19 | [About Clinicy](https://clinicy.com.sa/ar/about) | Saudi Arabia | Read Dec 2026 | Opened, company page. The price page gave an error. |
| S20 | [Vezeeta for Doctors, Google Play](https://play.google.com/store/apps/details?id=com.drbridge.Doctors&hl=en_US) | Region, Africa | Read Dec 2026 | Opened. [Jordan listing](https://jordan.vezeeta.com/en/doctor/general-practice/jordan): summary only. |
| S21 | [Cliniko pricing](https://www.cliniko.com/pricing/) and [G2 reviews](https://www.g2.com/products/cliniko/reviews) | Global | Read Dec 2026 | Summary only |
| S22 | [Jordan data protection law, official English text](https://www.modee.gov.jo/EBV4.0/Root_Storage/AR/11/PDP_Law_-_English_Version1.pdf) | Jordan | 2023 | Summary only |
| S23 | [Healthcare data protection in the UAE, PwC](https://www.pwc.com/m1/en/publications/healthcare-data-protection-in-the-uae.html) | UAE | Law of 2019 | Summary only |

**Numbers I left out on purpose**

- "Reminders cut no-shows by 35-45%" (software company blogs, no method shown).
- "Over 70% of patients simply forgot" (Clinicy, about its own 1,500 interviews). It is a company claim, and other data disagrees.
