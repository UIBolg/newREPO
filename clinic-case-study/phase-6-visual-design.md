# Phase 6: Visual design

**Update, 2026-12-28:** this file shows the first look. The final look is navy and minimal, and lives in the working app. The story of the three looks is in [phase-7-case-study.md](phase-7-case-study.md).

Status: first look, replaced. All people, clinics and numbers on the screens are fake.

Canvas with 41 screens: https://claude.ai/artifact/8iYKpU5HnCSbBrn9yXEDLB (private to you until you share it). Pictures are in [design/screens](design/screens).

## 1. Three directions

| | Warm desk | Pine and apricot | Appointment book |
|---|---|---|---|
| Picture | ![1](design/screens/Direction-1.png) | ![2](design/screens/Direction-2.png) | ![3](design/screens/Direction-3.png) |
| Colors | Aubergine, amber | Pine green, apricot | Black, tomato red |
| Fonts | Alexandria, IBM Plex Sans Arabic | Readex Pro | Noto Kufi Arabic, Noto Sans |
| Mood | Calm, human | Soft, friendly | Sharp, like a paper diary |
| Problem | Dark purple can feel heavy | Green already means "confirmed" | Red feels like an emergency |

**Recommendation: Warm desk.** I used it for all screens. You can still choose another one: the colors and fonts live in one file.

## 2. Design system

![Colors and type](design/screens/System-1.png)
![Parts](design/screens/System-2.png)

- **Four text sizes in the app** for normal reading: 28, 18, 16, 14. Big numbers use 22 and 32. Nothing under 14.
- **Spacing:** 4, 8, 12, 16, 20, 24, 32, 40.
- **Corners:** 6 for tags, 8 for buttons and inputs, 12 for cards.
- **Color always comes with a word.** Green is good, amber needs a person, red is an error, a cancellation or an allergy.
- **The tomorrow grid:** one row is a doctor, one box is a visit.

## 3. Screens

| Screen | English | Arabic |
|---|---|---|
| Today (dashboard) | [open](design/screens/Main.png) | [open](design/screens/Main-ar.png) |
| Calendar, day | [open](design/screens/Calendar.png) | [open](design/screens/Calendar-ar.png) |
| Calendar, free times | [open](design/screens/Free-times.png) | [open](design/screens/Free-times-ar.png) |
| New visit | [open](design/screens/New-visit.png) | [open](design/screens/New-visit-ar.png) |
| Waiting list, in the clinic | [open](design/screens/Waiting-now.png) | [open](design/screens/Waiting-now-ar.png) |
| Waiting list, earlier time | [open](design/screens/Waiting-earlier.png) | [open](design/screens/Waiting-earlier-ar.png) |
| Patient, receptionist | [open](design/screens/Patient.png) | [open](design/screens/Patient-ar.png) |
| Patient, doctor | [open](design/screens/Patient-doctor.png) | [open](design/screens/Patient-doctor-ar.png) |
| Needs a call (AI reminder) | [open](design/screens/Needs-a-call.png) | [open](design/screens/Needs-a-call-ar.png) |
| Success, with undo | [open](design/screens/Needs-a-call-moved.png) | [open](design/screens/Needs-a-call-moved-ar.png) |
| Empty | [open](design/screens/Needs-a-call-empty.png) | [open](design/screens/Needs-a-call-empty-ar.png) |
| Loading | [open](design/screens/Needs-a-call-loading.png) | [open](design/screens/Needs-a-call-loading-ar.png) |
| Error | [open](design/screens/Needs-a-call-error.png) | [open](design/screens/Needs-a-call-error-ar.png) |
| Reports (sample data) | [open](design/screens/Reports.png) | [open](design/screens/Reports-ar.png) |
| Settings | [open](design/screens/Settings.png) | [open](design/screens/Settings-ar.png) |
| Clinic sign-up, with an input error | [open](design/screens/Signup.png) | [open](design/screens/Signup-ar.png) |
| Sign-up finished | [open](design/screens/Signup-done.png) | [open](design/screens/Signup-done-ar.png) |
| Marketing website | [open](design/screens/Website.png) | [open](design/screens/Website-ar.png) |

The four states are drawn on "Needs a call", the main screen. The other lists should follow the same pattern. Sign-up step 2 (doctors and hours) and step 3 (message to patients) are named but not drawn.

## 4. What was checked

- An automatic accessibility check (WCAG AA) found no problems on all 41 screens.
- No screen scrolls sideways by mistake at 320, 390, 768 or its full width.
- Buttons, links and inputs are at least 44 px high.

**Not checked:** a real phone, a screen reader used by a person, the Arabic wording with a native clinic receptionist, and usability with real people.
