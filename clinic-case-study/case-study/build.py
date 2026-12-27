"""One source for the case study: writes index.html and ../phase-7-case-study.md, and the pictures."""
import re, pathlib, html
from PIL import Image
H = pathlib.Path(__file__).parent; R = H.parent
L = {'S1': 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5798732/', 'S3': 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6894458/', 'S8': 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9933067/', 'S24': 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12718563/', 'S25': 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11556521/', 'S26': 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11938453/'}
CANVAS = 'https://claude.ai/artifact/8iYKpU5HnCSbBrn9yXEDLB'
src = lambda s, t: f'[{t}]({L[s]})'
D, W = 'design/screens/', 'wireframes/'
TITLE = 'Fewer empty chairs tomorrow'
SUB = 'How I designed Dawr, a clinic tool that helps the front desk save tomorrow’s visits before they are lost.'
B = [
('h', '30-second summary', 'summary'),
('p', 'Patients miss visits. In small clinics, one receptionist has to remind them, answer them, move them and fill the empty times, while people stand at the desk.'),
('p', 'I designed **Dawr** (دَور, “turn” in Arabic) for clinics of 1 to 5 doctors, starting with Jordan. It sends the reminders by itself and shows the receptionist only the few visits that need a person, with the reason.'),
('ul', ['**What it is:** a concept project. No clinic uses it.', '**What I did:** research from published studies, product plan, wireframes, visual design, design system, in English and Arabic.', '**What I have not done yet:** test it with real receptionists. So this page has no results, only how I would measure them.']),
('img', D + 'Main.png', 'The Today screen. The queue is on the left, and tomorrow’s five calls are on the right.', 'The receptionist’s first screen: who is here now, and which visits tomorrow need a call.'),
('h', 'The empty chair nobody planned for', 'problem'),
('p', 'I wanted to know if missed visits are a real problem here, and not only in American articles.'),
('facts', [('45.1%', 'of appointments missed per patient on average', src('S1', 'University hospital, Jordan, 2014-15')), ('41.3%', 'after a new 15 JOD fee for coming without an appointment', src('S1', 'Same hospital, Jordan, 2014-15')), ('11.3%', 'of 1.09 million appointments missed', src('S3', 'Specialist hospital, Saudi Arabia, 2014'))]),
('p', 'The fee helped only a little. That made me think the answer is not to punish patients.'),
('p', 'One honest limit: these are big hospitals. I found no public numbers for small private clinics in Jordan, Saudi Arabia or the UAE.'),
('h', 'My role', 'role'),
('p', 'This is a solo concept project. I set the goal, the users, the market and the rules, and chose the main story. I approved the new focus and each phase up to the product plan.'),
('p', 'I worked with an AI assistant. It searched and read the published studies, recommended options, and drew the screens and wrote the text from my brief. My strictest rule for it was simple: never invent an interview, a quote, a test or a number.'),
('h', 'Learning without interviews', 'research'),
('p', 'I decided to use public sources only, so there are no interviews in this project. The research covers hospital studies from Jordan and Saudi Arabia, a review of prediction tools, an evaluation of a pilot in England, and the websites of five competitors.'),
('p', 'I did not make personas with invented names and quotes. I wrote what is known about each user, what I am guessing, and what nobody has told me yet.'),
('p', 'Then the research changed the project. Arabic clinic software with WhatsApp reminders is already sold in Jordan, and it is cheap. “Manage your clinic” was not a new idea. So I moved the focus to one smaller job: **keep the schedule full**.'),
('h', 'It is not only about forgetting', 'insights'),
('p', '**Life gets in the way.** In a children’s dental study in Jordan, parents named illness (20.7%) and family duties (15.5%) more than forgetting (11.2%). ' + src('S25', 'Jordan, 2023-24') + '. A reminder alone does not help someone who cannot come. Moving the visit does.'),
('p', '**Staff need to know whom to call.** In a pilot in England, staff were unsure which patients to call, and some callers could not rebook the visit themselves. ' + src('S24', 'England, 2025') + '.'),
('p', '**Calling the right people works.** Phone calls to high-risk patients cut missed visits by about 39% across three trials. ' + src('S8', 'review of high-income countries, 2022') + '. Past missed visits were the best signal in the Saudi study. ' + src('S3', 'Saudi Arabia, 2014') + '.'),
('p', '**Someone often wants the empty time.** At a large US provider, patients accepted an earlier time for 24.6% of waitlisted appointments. ' + src('S26', 'USA, 2023') + '.'),
('p', 'So my main question became: **how might we show the few patients who need a call, and leave the rest alone?**'),
('img', 'diagrams/flow-d-risk.png', 'Flow chart: from reminder to reply, to the call list, to the result of the call.', 'The main flow. Most patients never reach the call list.'),
('h', 'Five choices, and what each one cost', 'decisions'),
('h3', 'The queue leads, the calls stay visible'),
('p', 'I drew two first screens. In A, the people at the desk come first. In B, the calls come first. I chose A, because a person standing in front of you cannot wait. The cost: on a busy morning, calls are easier to ignore.'),
('pair', (W + 'Main.png', 'Wireframe A with the queue as the largest part', 'A: the queue leads (chosen)'), (W + 'Dashboard-B.png', 'Wireframe B with the call list as the largest part', 'B: the calls lead')),
('h3', 'A reason in words, not a score'),
('p', 'The app never says “72% risk”. It says “Missed 2 of the last 4 visits”. The receptionist can check it, explain it, or remove the name. The cost: a simple rule will miss some patients that a trained model could find.'),
('img', D + 'Needs-a-call.png', 'The Needs a call screen: five names, the reason for Lama Jaber, the phone number and five possible results.', 'The reason comes before the phone number.'),
('h3', 'The app suggests, a person decides'),
('p', 'Dawr never cancels, moves or gives away a visit alone. The cost is a few more taps every day. I accept it, because a wrong automatic change can cost a patient their visit.'),
('h3', 'Moving a visit is as easy as confirming it'),
('p', 'During the call, the receptionist sees three near times and one button. The old time is kept until the new one is saved.'),
('img', D + 'Calendar.png', 'The calendar with three doctors side by side and a panel to move Rami’s visit.', 'Moving a visit without leaving the calendar.'),
('h3', 'The front desk does not see medical notes'),
('p', 'Names, phone numbers and times are enough to do the job. The cost: sometimes the receptionist has to ask the doctor.'),
('pair', (D + 'Patient.png', 'The patient profile for the receptionist, with medical information locked', 'What the receptionist sees'), (D + 'Patient-doctor.png', 'The patient profile for the doctor, with medical notes', 'What the doctor sees')),
('h', 'What changed on the way', 'iterations'),
('p', 'These changes came from research and from checking the screens, not from user tests.'),
('ul', ['**The focus.** From “manage the clinic” to “keep the schedule full”, after I saw what competitors already sell.', '**The week view.** Three doctors in one week was too crowded to read. It became “Free times”: only the times you can book.', '**One word, two meanings.** “Arrived” was a button and also a status. The button is now “Check in”.', '**A button that answered for you.** On the call screen, “Confirmed” looked already chosen. Now all results look the same until you pick one.']),
('pair', (W + 'Calendar-B.png', 'Grey wireframe of the free times view', 'Free times, wireframe'), (D + 'Free-times.png', 'Final design of the free times view', 'Free times, final')),
('h', 'A clinic that does not look like a hospital', 'visual'),
('p', 'I compared three directions. Green was friendly, but green already means “confirmed”. Black and red was very clear, but red in a clinic feels like an emergency.'),
('p', 'I went with a deep aubergine. It says nothing medical and nothing urgent, so the other colors can keep their jobs: green for confirmed, amber for “needs a person”, red only for errors, cancelling and allergies. A missed visit is amber, not red. We do not know why the person did not come.'),
('trio', (D + 'Direction-1.png', 'Direction 1, Warm desk, aubergine and amber', 'Warm desk (chosen)'), (D + 'Direction-2.png', 'Direction 2, Pine and apricot, green', 'Pine and apricot'), (D + 'Direction-3.png', 'Direction 3, Appointment book, black and red', 'Appointment book')),
('p', 'The small grid became the sign of the product. One row is one doctor, one box is one visit. You see tomorrow in a second: full, at risk, or free.'),
('img', D + 'System-2.png', 'Icons, buttons, inputs, status tags, calendar items and the tomorrow grid.', 'The parts every screen is built from.'),
('h', 'The final design, in two directions', 'final'),
('p', 'Arabic is not a translation at the end. The whole layout turns: the menu, the calendar, the arrows. Phone numbers and times still read left to right.'),
('pair', (D + 'Main.png', 'Today screen in English', 'English'), (D + 'Main-ar.png', 'Today screen in Arabic, right to left', 'Arabic')),
('p', 'I also designed the moments when things do not go as planned: nothing to do, loading, no internet, and a change you can undo.'),
('pair', (D + 'Needs-a-call-moved.png', 'Success message with undo after a visit was moved', 'Success, with undo'), (D + 'Needs-a-call-error.png', 'Error message with a try again button', 'No internet')),
('p', 'The owner gets one page of numbers, including a hard one: who was on the call list and was never contacted. All numbers in this picture are sample data.'),
('img', D + 'Reports.png', 'Owner report with sample data for December 2026.', 'Sample data for the design. Not real results.'),
('img', D + 'Website.png', 'The marketing website with the tomorrow grid at the top.', 'The marketing website. No invented customers, numbers or quotes.'),
('h', 'How I would know it works', 'results'),
('p', 'There are no results yet. I have a test ready: five people who work at a clinic front desk, five tasks, about 30 minutes each, in Arabic. The rules for what to change are already written, so I cannot bend them later.'),
('p', 'In a real clinic I would measure four weeks before and four weeks after:'),
('table', ['Measure', 'What I hope to see'], [['Missed visits ÷ booked visits', 'Goes down'], ['Visits changed in time ÷ booked visits', 'Goes up. This is good news.'], ['Free times filled again ÷ free times', 'Goes up'], ['Patients contacted ÷ patients on the call list', 'Close to all'], ['Time spent on reminders', 'Does not go up']]),
('p', 'I set no target like “30% fewer missed visits”. I have no starting number for a small clinic, so any target would be a guess.'),
('h', 'What I take with me', 'reflection'),
('p', 'The biggest lesson was that the first idea already existed. Finding that out early made the project smaller and clearer.'),
('p', 'The weak point is clear too. No receptionist in Jordan has told me that I am right. Maybe calls are not their biggest problem. Maybe five names is too many on a Sunday morning.'),
('p', 'So my next step is not another screen. It is a chair next to a front desk, and a morning of watching.'),
]
def pic(p, w=1600):
    o = p.replace('/', '-').rsplit('.', 1)[0] + '.webp'; im = Image.open(R / p).convert('RGB')
    if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(H / 'img' / o, quality=82, method=6); return 'img/' + o, im.size
def inl(s): 
    s = html.escape(s, quote=False); s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    return re.sub(r'\[(.+?)\]\((.+?)\)', r'<a href="\2">\1</a>', s)
n = 0
def fig(f, alt, cap, w=1600):
    global n; n += 1
    s, (a, b) = pic(f, w)
    return f'<figure><a href="{s}"><img src="{s}" alt="{html.escape(alt)}" width="{a}" height="{b}"{"" if n == 1 else " loading=lazy"}></a><figcaption>{inl(cap)}</figcaption></figure>'
out, md, use, cur = [], [], [], ''
for b in B:
    k = b[0]
    if k == 'h': cur = b[1]; out.append(('</section>' if out else '') + f'<section id="{b[2]}"><h2>{b[1]}</h2>'); md.append('## ' + b[1])
    elif k == 'h3': out.append(f'<h3>{b[1]}</h3>'); md.append('### ' + b[1])
    elif k == 'p': out.append(f'<p>{inl(b[1])}</p>'); md.append(b[1])
    elif k == 'ul': out.append('<ul>' + ''.join(f'<li>{inl(x)}</li>' for x in b[1]) + '</ul>'); md.append('\n'.join('- ' + x for x in b[1]))
    elif k == 'facts': out.append('<dl class="facts">' + ''.join(f'<div><dt>{a}</dt><dd>{inl(c)}<br>{inl(d)}</dd></div>' for a, c, d in b[1]) + '</dl>'); md.append('\n'.join(f'- **{a}** {c}. {d}' for a, c, d in b[1]))
    elif k == 'table': out.append('<table><thead><tr>' + ''.join(f'<th scope="col">{x}</th>' for x in b[1]) + '</tr></thead><tbody>' + ''.join('<tr>' + ''.join(f'<td>{x}</td>' for x in r) + '</tr>' for r in b[2]) + '</tbody></table>'); md.append('\n'.join(['| ' + ' | '.join(b[1]) + ' |', '|---' * len(b[1]) + '|'] + ['| ' + ' | '.join(r) + ' |' for r in b[2]]))
    else:
        fs = [b[1:]] if k == 'img' else b[1:]
        out.append((f'<div class="{k}">' if k != 'img' else '') + ''.join(fig(*f, 1600 if k == 'img' else 1200) for f in fs) + ('</div>' if k != 'img' else ''))
        md += [f'![{f[1]}]({f[0]})\n*{f[2]}*' for f in fs]; use += [(cur, f[0], f[2]) for f in fs]
out.append('</section>')
day = ['f' if c == '.' else c for c in 'xaxx.xaxx' 'xxaxx.xxa' '.xxxaxxxx']
grid = ''.join(f'<i class="{c}"></i>' for c in day)
nav = ''.join(f'<a href="#{b[2]}">{t}</a>' for b in B if b[0] == 'h' for t in [{'summary': 'Summary', 'problem': 'Problem', 'decisions': 'Decisions', 'final': 'Final design', 'results': 'Results', 'reflection': 'Reflection'}.get(b[2])] if t)
page = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>{TITLE}</title>
<meta name="claude:search" content="UX case study of Dawr, a concept clinic app for small clinics in Jordan, in Arabic and English. The reader scrolls through the problem, research, decisions, three visual directions, final screens and how success would be measured. Aubergine cover with a grid of tomorrow's visits. Also: portfolio page, product design story, no-show reduction.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alexandria:wght@600&amp;family=IBM+Plex+Sans+Arabic:wght@400;600&amp;display=swap">
<style>
:root{{color-scheme:light dark;--bg:light-dark(#fff,#1b1218);--ink:light-dark(#241a21,#f5edf2);--mid:light-dark(#62555d,#c3b4bd);--line:light-dark(#ddd5da,#4a3a44);--soft:light-dark(#f3e7ee,#2c1d27);--link:light-dark(#5a1f46,#f0bfdb)}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}}
html{{scroll-padding-top:72px}}
body{{margin:0;background:var(--bg);color:var(--ink);font:17px/1.65 'IBM Plex Sans Arabic',Arial,sans-serif;overflow-x:clip}}
h1,h2,h3,dt{{font-family:Alexandria,Arial,sans-serif;font-weight:600;text-wrap:balance}}
header{{background:#5a1f46;color:#fff;padding:64px 24px 72px}}
header>div{{max-width:1120px;margin:auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:48px;align-items:center}}
h1{{font-size:clamp(36px,5.4vw,52px);line-height:1.2;margin:0 0 20px}}
header p{{margin:0 0 16px;font-size:19px;max-width:32em}}header .note{{font-size:16px;margin:0}}
.day{{background:#fff;color:#241a21;border-radius:16px;padding:24px}}
.day b{{display:block;font:600 18px/1.5 Alexandria,Arial,sans-serif;margin-bottom:16px}}
.grid{{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:6px}}
.grid i{{height:52px;border-radius:7px;background:#5a1f46}}.grid .a{{background:#f2b34c;border:1px solid #7a4a00}}.grid .f{{background:#fff;border:1px dashed #8a7b84}}
.day p{{margin:16px 0 0;font-size:15px}}
nav{{position:sticky;top:0;z-index:1;background:var(--bg);border-bottom:1px solid var(--line);overflow-x:auto}}
nav div{{max-width:1168px;margin:auto;padding:0 12px;display:flex}}
nav a{{flex:none;display:flex;align-items:center;min-height:48px;padding:0 12px;text-decoration:none;font-size:16px;color:var(--ink)}}
nav a:hover{{background:var(--soft)}}
a{{color:var(--link)}}:focus-visible{{outline:3px solid var(--link);outline-offset:-3px}}
main{{max-width:1168px;margin:auto;padding:0 24px 72px}}
section{{padding-top:72px;display:grid;grid-template-columns:minmax(0,1fr);gap:20px}}
h2{{font-size:clamp(26px,3.6vw,34px);line-height:1.35;margin:0}}h3{{font-size:20px;line-height:1.5;margin:24px 0 0}}
section>p,section>ul,section>table{{max-width:680px;width:100%;margin:0}}
ul{{padding-inline-start:22px}}li+li{{margin-top:8px}}
figure{{margin:12px 0}}figure a{{display:block}}img{{display:block;width:100%;height:auto;border:1px solid var(--line);border-radius:12px;background:#fff}}
figcaption{{margin-top:8px;font-size:15px;line-height:1.5;color:var(--mid)}}
.pair,.trio{{display:grid;gap:8px 24px;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));align-items:start}}.trio{{grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}}
.facts{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:24px;margin:8px 0;padding:24px;background:var(--soft);border-radius:12px}}
dt{{font-size:38px;line-height:1.3}}dd{{margin:0;font-size:16px;line-height:1.55}}
table{{border-collapse:collapse}}th,td{{text-align:start;padding:12px 12px 12px 0;border-bottom:1px solid var(--line);vertical-align:top}}th{{font-weight:600;color:var(--mid);font-size:15px}}
footer{{border-top:1px solid var(--line);margin-top:72px;padding-top:24px;font-size:15px;color:var(--mid)}}
</style></head><body>
<header><div><div><h1>{TITLE}</h1><p>{SUB}</p><p class="note">Concept project. The clinic and all patients are made up.</p></div>
<div class="day"><b>Tomorrow, three doctors</b><div class="grid" role="img" aria-label="24 visits: 19 confirmed, 5 need a call. 3 times are free.">{grid}</div><p>19 visits are confirmed. The five amber ones need a call. Three times are still free.</p></div></div></header>
<nav aria-label="Sections"><div>{nav}</div></nav>
<main>{chr(10).join(out)}
<footer>Dawr is a working name. Research notes are from published sources, and each number links to its source. No users were interviewed or tested.</footer></main>
</body></html>'''
(H / 'index.html').write_text(page)
head = f'''# {TITLE}

**{SUB}**

Concept project. The clinic and all patients are made up. The dates next to the numbers show when the data was collected, or the year of the review or report.

**Cover image:** the tomorrow grid from the page (or [Website.png](design/screens/Website.png)).
'''
tail = '## Which picture goes where\n\n| Section | Picture | Shows |\n|---|---|---|\n' + '\n'.join(f'| {a} | [{b.rsplit("/", 1)[1]}]({b}) | {c} |' for a, b, c in use) + '\n\n## Please check before you use it\n\n- **My role:** I wrote it from what happened in this project, including the AI assistant. Change it if your real work was different.\n- **Decisions:** in Phases 5 and 6 I recommended the options and continued with them when you said to finish. Make sure you agree with each reason, because people will ask you about them.\n- **Reflection:** these are suggested thoughts, written for you. Put them in your own words.\n- **Results:** fill this in only after the real test.\n- **Name:** Dawr is a working name. I did not check trademarks.\n'
(R / 'phase-7-case-study.md').write_text(head + '\n' + '\n\n'.join(md) + '\n\n---\n\n' + tail)
