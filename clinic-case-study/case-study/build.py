"""One source for the case study: writes index.html and ../phase-7-case-study.md.
Pictures of the finished app are in img/app-*.webp. They are taken from the real React app."""
import html, pathlib, re
from PIL import Image
H = pathlib.Path(__file__).parent; R = H.parent
P = 'https://pmc.ncbi.nlm.nih.gov/articles/'
L = {'S1': P + 'PMC5798732/', 'S2': P + 'PMC12041131/', 'S3': P + 'PMC6894458/', 'S5': 'https://formative.jmir.org/2025/1/e64936', 'S8': P + 'PMC9933067/', 'S9': P + 'PMC10150669/', 'S11': 'https://tebbdesk.com/', 'S12': 'https://www.sijllat.com/', 'S19': 'https://clinicy.com.sa/ar/about', 'S24': P + 'PMC12718563/', 'S25': P + 'PMC11556521/', 'S26': P + 'PMC11938453/'}
src = lambda s, t: f'[{t}]({L[s]})'
F, A, N = '{Fact}', '{Assumption}', '{Needs testing}'
TITLE = 'Fewer empty chairs tomorrow'
SUB = 'How I designed Dawr, a clinic app that shows the front desk which of tomorrow’s visits need a call, while there is still time to save them.'
META = [('Type', 'Concept project with a working demo'), ('Main user', 'Receptionist in a private clinic with 1 to 5 doctors'), ('Market', 'Jordan first'), ('Languages', 'Arabic and English'), ('My role', 'Direction and design decisions, with an AI assistant')]
B = [
('h', '30-second summary', 'summary', 'Summary'),
('p', '**The problem.** Patients miss visits. In a small clinic, the person at the front desk has to remind them, answer them, move them and fill the empty times, while other people stand at the desk.'),
('p', '**The idea.** Dawr (دَور, “turn” in Arabic) sends the reminders. Then it shows the receptionist only the few visits that need a person, and says why.'),
('p', '**Where it is now.** It is a concept with a working demo in Arabic and English. No clinic uses it, and no receptionist has tested it yet. So this page has no results, only how I would measure them.'),
('quick', [('Team', 'Me and an AI assistant'), ('Timeline', '[NEEDS INPUT: how long you worked on it]'), ('Tools', 'Claude Code for research, design and code. React for the demo. [NEEDS INPUT: your other tools]'), ('Result', 'Working demo. Not tested with users yet.'), ('Demo', '[Open the working demo](https://claude.ai/artifact/WoFGY6eVg95VcXFnnxwm21)')]),
('img', 'app-today', 'The Today screen in English. Patients of today are in a list. At the side, a small grid shows tomorrow, and five visits need a call.', 'The first screen of the day: who is here now, and which visits tomorrow need a call.'),

('h', 'A missed visit is more than an empty chair', 'problem', 'Problem'),
('p', 'When a patient does not come, the doctor waits, and someone who wanted that time never got it. I wanted to know how often this happens near us.'),
('facts', [('45.1%', 'of appointments missed per patient, on average', src('S1', 'University hospital, Jordan, 2014-15')), ('21%', 'of 1,712 appointments missed', src('S2', 'Hospital rehabilitation department, Saudi Arabia, 2023')), ('11.3%', 'of 1.09 million appointments missed', src('S3', 'Specialist hospital, Saudi Arabia, 2014'))]),
('p', 'The hospital in Jordan also started a 15 JOD fee for coming without an appointment. Missed visits only went down to 41.3%. ' + src('S1', 'Jordan, 2014-15') + ' ' + F),
('p', '**One honest limit.** These are hospitals, and the Jordan numbers are old. I found no public number for small private clinics in Jordan, Saudi Arabia or the UAE. That these clinics have the same problem is a guess. ' + A),

('h', 'My role', 'role', 'My role'),
('p', 'I led this project and worked with an AI assistant. This is who did what.'),
('p', '**What I decided**'),
('ul', ['The problem, the users, the market and the languages.', 'The rules: real sources only, and never invent an interview, a quote, a test or a number.', 'To change the focus after the research, from managing the clinic to keeping the schedule full.', 'To send the first look back, because it had no sense of art. Then to make it navy and minimal.', 'The quality list for every screen, with 18 points.']),
('p', '**What the AI assistant did**'),
('ul', ['Found and read the studies.', 'Suggested the new focus and the options for each design decision.', 'Drew the screens, built the demo and wrote the first version of this text.']),
('p', '[NEEDS INPUT: which of the five design decisions below you changed, rejected or chose yourself, and why]'),

('h', 'My first idea already existed', 'research', 'Research'),
('p', 'I used public sources only: studies, health reports and the websites of five competitors. I did no interviews. So I did not make personas with invented names and quotes. For each user I wrote what is known, what I am guessing, and what I still have to ask.'),
('p', 'I started with “manage your clinic in Arabic, with WhatsApp reminders”. Then I looked at what clinics can already buy.'),
('table', ['Product', 'Price', 'What its website shows'], [
  [src('S11', 'TebbDesk, Jordan'), '20 JOD a month, up to 3 doctors', 'Arabic, calendar, billing. Staff tap to send each WhatsApp reminder.'],
  [src('S12', 'Eyadati, Jordan'), '50 JOD a year', 'Arabic and English, files, billing, WhatsApp reminders.'],
  [src('S19', 'Clinicy, Saudi Arabia'), 'Not found', 'Arabic and English, claims, billing. Says its reminders follow patient behavior.']]),
('small', 'Read on company websites in December 2026. I did not use the products.'),
('p', 'So reminders are not a new idea. What I did not clearly see on these websites is the work **after** the reminder: who did not answer, why the visit looks risky, and a quick way to move it. ' + A),
('p', 'I made the project smaller. Not “manage the clinic”, but **keep tomorrow full**.'),

('h', 'It is not only about forgetting', 'insights', 'Insights'),
('h3', 'Life gets in the way'),
('p', 'In a study of children’s dental visits in Jordan, parents named illness (20.7%) and family duties (15.5%) more often than forgetting (11.2%). ' + src('S25', 'Jordan, 2023-24') + ' ' + F),
('so', 'A reminder does not help someone who cannot come. Moving the visit must be as easy as confirming it.'),
('h3', 'Staff did not know whom to call'),
('p', 'A pilot in England gave hospital staff a tool that predicts missed visits. Staff were often unsure whom to call and when, and some could not rebook the visit themselves. ' + src('S24', 'England, 2025') + ' ' + F),
('so', 'Show a short list. Give each name a reason and a clear next step.'),
('h3', 'Calls can help, but not always'),
('p', 'In three trials, calls to patients at high risk cut missed visits by about 39%. ' + src('S8', 'Review of high-income countries, 2022') + ' ' + F),
('p', 'The effect can also be small. In one US clinic, extra calls lowered missed visits from 36% to 33%. This study also counts same-day cancellations. ' + src('S9', 'USA, 2023') + '. In the English pilot, only three of nine services clearly improved, and all three were trying other things too. ' + src('S24', 'England, 2025') + ' ' + F),
('p', 'The best sign was simple: visits the patient missed before. Age, gender and nationality said very little. ' + src('S3', 'Saudi Arabia, 2014') + ' ' + F),
('so', 'Use only visits and replies. Never use personal details.'),
('h3', 'Someone may want the empty time'),
('p', 'At a large provider in the USA, patients took an earlier time for 24.6% of the appointments on its waiting list. ' + src('S26', 'USA, 2023') + ' ' + F),
('so', 'When a time opens, show who asked to come sooner.'),
('ask', 'How might we show the few patients who need a call, and leave the rest alone?'),

('h', 'Five choices, and what each one cost', 'decisions', 'Decisions'),
('h3', 'The people at the desk come first'),
('p', 'I compared two first screens. In A, today’s patients lead. In B, tomorrow’s calls lead. I chose A, because a person standing in front of you cannot wait.'),
('cost', 'On a busy morning, the calls are easier to ignore. The usability test has a task for this.', N),
('stack', ('wireframes-Main', 'Grey wireframe A. The list of today’s patients is the largest part.', 'A: today’s patients lead (chosen)'), ('wireframes-Dashboard-B', 'Grey wireframe B. The list of calls is the largest part.', 'B: the calls lead')),
('h3', 'A reason in words, not a score'),
('p', 'The app never says “72% risk”. It says “Missed 2 of the last 4 visits”. The receptionist can check it, explain it, or take the name off the list.'),
('cost', 'A simple rule can miss patients that a trained model would find.', A),
('img', 'app-calls', 'The Needs a call screen. Lama Jaber is open, with the reason, her phone number and five possible results of the call. All results look the same.', 'The reason comes before the phone number.'),
('h3', 'The app suggests, a person decides'),
('p', 'Dawr never cancels a visit, moves it or gives the time to someone else alone. After a change, a message offers Undo.'),
('cost', 'A few more taps every day. I accept that, because one wrong automatic change can cost a patient their visit.', ''),
('h3', 'Move the visit during the call'),
('p', 'The three nearest free times are ready next to the calendar. The old time is kept until the new one is saved.'),
('cost', 'Only three times are offered first. For another one, the receptionist taps the calendar.', ''),
('img', 'app-move', 'The calendar with three doctors side by side. Rami Hamdan’s visit is selected and three new times are offered.', 'Rami wants another time. The receptionist does not need to leave the calendar.'),
('h3', 'The front desk does not see medical notes'),
('p', 'Names, phone numbers and times are enough to do this job. Messages to patients never say why they are coming.'),
('cost', 'Sometimes the receptionist will have to ask the doctor.', ''),
('phones', [('app-patient-desk', 'Lama Jaber’s profile for the receptionist. Medical information is locked.', 'What the receptionist sees'), ('app-patient-doctor', 'Lama Jaber’s profile for the doctor, with an allergy and a medical note.', 'What the doctor sees')]),

('h', 'Three looks to get it right', 'iterations', 'Changes'),
('p', 'The look changed twice, because I was not happy with it. A few small things in the way it works changed too. All of this comes from my own review, not from user tests.'),
('h3', '1. Purple and careful'),
('p', 'The first design was clear, and every step worked. But it looked like any office tool: white boxes and thin borders. Its best idea, a small grid where one square is one visit, was hidden in a corner.'),
('img', 'design-screens-Main', 'The first Today screen, in dark purple with amber labels and bordered cards.', 'First look'),
('h3', '2. Tiles from old Amman houses'),
('p', 'Then the design went the other way. Every visit became a patterned floor tile, and a loose yellow tile meant “call this patient”. It had a strong character. But this is a tool for a busy desk, and I wanted it minimal.'),
('pair', ('app-tile-website', 'The tile version of the website: pink, with a large patterned floor and tilted yellow tiles.', 'Second look, website'), ('app-tile-today', 'The tile version of the Today screen, with a pattern for each doctor.', 'Second look, Today screen')),
('h3', '3. Navy, one blue, and space'),
('p', 'I went back to the simple squares from the first look and made them the main sign of the product. The patterns, the pink and the yellow are gone.'),
('p', 'My first brief said “avoid the generic blue medical look”, and I still ended up with blue. The difference is that strong blue has one job here. It means “this needs you”.'),
('img', 'app-website', 'The website in navy. A grid of squares shows tomorrow, and five bright squares need a call.', 'Final look. In the demo, a bright square turns quiet when its call is done.'),
('h3', 'Smaller changes'),
('ul', ['**No result is chosen for you.** After a call, “Confirmed” was a dark button. It looked like the right answer, even when the patient said something else. Now all five results look the same.', '**The week view became “Free times”.** A full week of three doctors was too crowded to read.', '**“Arrived” became “Check in”.** The same word was a button and a status.', '**Sign-up went from three steps to two.** It asks only what the app needs to start.']),
('pair', ('wireframes-Calendar-B', 'Grey wireframe of the free times view.', 'Free times, wireframe'), ('app-free', 'The final free times view: only the times you can book, for five working days.', 'Free times, final')),

('h', 'One square is one visit', 'design', 'Final design'),
('p', 'One row is one doctor. A pale square is ready, a strong blue square needs a call, and an outline is a free time. Each screen that uses the grid also says it in words, so color is never the only sign.'),
('key',),
('h3', 'Arabic is a real layout'),
('p', 'The whole screen turns: the menu, the calendar, the arrows. Phone numbers still read from left to right.'),
('img', 'app-today-ar', 'The Today screen in Arabic. The menu is on the right and the whole layout is mirrored.', 'The same screen in Arabic'),
('phones', [('app-phone-calls', 'The call list in Arabic on a phone.', 'Calls'), ('app-phone-calendar', 'The calendar in Arabic on a phone.', 'Calendar'), ('app-phone-today', 'The Today screen in Arabic on a phone.', 'Today')]),
('h3', 'Good news and mistakes'),
('p', 'After a call, a short message says what happened, with Undo. When there is nobody left to call, the screen offers the next useful thing: fill the free times.'),
('phones', [('app-undo', 'After a call, a message says Lama J. is confirmed, with an Undo button.', 'Done, with Undo'), ('app-empty', 'The call list is empty. The screen says no calls are needed and offers to fill the free times.', 'Nobody left to call')]),
('h3', 'One page for the owner'),
('p', 'The report also shows a number nobody likes: how many patients were on the call list and were never contacted.'),
('img', 'app-reports', 'The report for the clinic owner, with missed visits shown as squares for each week.', 'Sample data for the design. These are not real results.'),
('p', '**What I checked.** The main steps work in the demo. Nothing is cut off at four screen sizes in both languages, and an automatic accessibility check found no problems.'),
('p', '**What I did not check.** A real phone, a person who uses a screen reader, and a native Arabic reader’s opinion of the text.'),

('h', 'How I would know it works', 'measure', 'Measuring'),
('p', 'There are no results yet. ' + N + ' The usability test is ready: five people who work at a clinic front desk, five tasks, about 30 minutes each, in Arabic. The rules for what to change are written before the test, so I cannot bend them later.'),
('p', 'In a real clinic, I would then compare four weeks before with four weeks after:'),
('table', ['What I would measure', 'What I hope to see'], [['Missed visits, out of all booked visits', 'Goes down'], ['Visits changed in time, out of all booked visits', 'Goes up. This is good news.'], ['Free times that were filled again', 'Goes up'], ['Patients on the call list who were contacted', 'Close to all'], ['Time spent on reminders', 'Does not go up']]),
('p', 'I set no target like “30% fewer missed visits”. I have no starting number for a small clinic, so any target would be a guess.'),

('h', 'What I take with me', 'reflection', 'Reflection'),
('p', '**Finding out early that my idea existed was a gift.** It made the project smaller and clearer.'),
('p', '**A design can work and still not be good.** The first version did its job, and I still sent it back.'),
('p', '**The weak point is clear.** No receptionist in Jordan has told me that I am right. Maybe most of their patients just walk in. Maybe five calls is too many for a Sunday morning. ' + N),
('p', 'So my next step is not another screen. It is a chair next to a front desk, and a morning of watching.'),
]
esc = lambda s: html.escape(s, quote=False)
def rich(s):
    s = esc(s)
    s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    s = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2">\1</a>', s)
    s = NI(s)
    return re.sub(r'\{(Fact|Assumption|Needs testing)\}', lambda m: f'<span class="tag {m[1][0].lower()}">{m[1]}</span>', s)
NI = lambda s: re.sub(r'\[(NEEDS INPUT[^\]]*)\](?!\()', r'<span class="need">[\1]</span>', s)
mdt = lambda s: re.sub(r'\{(Fact|Assumption|Needs testing)\}', lambda m: f'`{m[1].upper()}`', s)
used, first = [], [True]
def fig(n, alt, cap):
    w, h = Image.open(H / f'img/{n}.webp').size; used.append((SEC[0], n, cap)); lazy = '' if first[0] else ' loading="lazy"'; first[0] = False
    m = H / f'img/{n}-m.webp'; phone = ''
    if m.exists(): mw, mh = Image.open(m).size; phone = f'<source media="(max-width:640px)" srcset="img/{n}-m.webp" width="{mw}" height="{mh}">'
    return f'<figure><a href="img/{n}.webp"><picture>{phone}<img src="img/{n}.webp" width="{w}" height="{h}" alt="{esc(alt)}"{lazy}></picture></a><figcaption>{esc(cap)}</figcaption></figure>'
pic = lambda n, alt, cap: f'![{alt}](case-study/img/{n}.webp)\n*{cap}*'
def table(heads, rows): return '<div class="scroll"><table><thead><tr>' + ''.join(f'<th scope="col">{esc(h)}</th>' for h in heads) + '</tr></thead><tbody>' + ''.join('<tr>' + ''.join(f'<{"th scope=row" if i == 0 else "td"}>{rich(c)}</{"th" if i == 0 else "td"}>' for i, c in enumerate(r)) + '</tr>' for r in rows) + '</tbody></table></div>'
KEY = [('', 'Ready'), ('c', 'Needs a call'), ('f', 'Free time')]
out, md, nav, SEC = [], [], [], ['']; opened = False
def text(x, left=''):
    """Text goes in the right column. The title of the part stands in the left one."""
    global opened
    if left or not opened: out.append(f'<div class="split"><div>{left}</div><div class="text">'); opened = True
    out.append(x)
def close():
    global opened
    if opened: out.append('</div></div>'); opened = False
for b in B:
    k = b[0]
    if k == 'h':
        close(); out.append('</section>' if nav else ''); SEC[0] = b[1]; nav.append((b[2], b[3]))
        out.append(f'<section id="{b[2]}">'); text('', f'<h2>{esc(b[1])}</h2>'); md.append('## ' + b[1])
    elif k == 'h3': close(); text('', f'<h3>{esc(b[1])}</h3>'); md.append('### ' + b[1])
    elif k == 'p': text(f'<p>{rich(b[1])}</p>'); md.append(mdt(b[1]))
    elif k == 'small': text(f'<p class="small">{rich(b[1])}</p>'); md.append(f'*{b[1]}*')
    elif k == 'so': text(f'<p class="so"><strong>For the design:</strong> {rich(b[1])}</p>'); md.append('**For the design:** ' + b[1])
    elif k == 'cost': text(f'<p class="so"><strong>The cost:</strong> {rich(b[1] + " " + b[2])}</p>'); md.append(mdt(('**The cost:** ' + b[1] + ' ' + b[2]).strip()))
    elif k == 'ask': close(); out.append(f'<p class="ask">{esc(b[1])}</p>'); md.append('> **' + b[1] + '**')
    elif k == 'ul': text('<ul>' + ''.join(f'<li>{rich(x)}</li>' for x in b[1]) + '</ul>'); md.append('\n'.join('- ' + x for x in b[1]))
    elif k == 'table': text(table(b[1], b[2])); md.append('| ' + ' | '.join(b[1]) + ' |\n|' + '---|' * len(b[1]) + '\n' + '\n'.join('| ' + ' | '.join(r) + ' |' for r in b[2]))
    elif k == 'key': text('<ul class="key">' + ''.join(f'<li><i class="sq {c}"></i>{n}</li>' for c, n in KEY) + '</ul>')
    elif k == 'facts': close(); out.append('<dl class="facts">' + ''.join(f'<div><dt>{n}</dt><dd>{esc(t)}<br>{rich(s)} {rich(F)}</dd></div>' for n, t, s in b[1]) + '</dl>'); md.append('\n'.join(f'- **{n}** {t}. {s} `FACT`' for n, t, s in b[1]))
    elif k == 'img': close(); out.append(fig(*b[1:])); md.append(pic(*b[1:]))
    elif k == 'quick': text('<dl class="quick">' + ''.join(f'<div><dt>{a}</dt><dd>{rich(c)}</dd></div>' for a, c in b[1]) + '</dl>'); md.append('\n'.join(f'- **{a}:** {c}' for a, c in b[1]))
    elif k in ('pair', 'stack'): close(); out.append(f'<div class="{k}">' + ''.join(fig(*x) for x in b[1:]) + '</div>'); md += [pic(*x) for x in b[1:]]
    elif k == 'phones': close(); out.append('<div class="phones">' + ''.join(fig(*x) for x in b[1]) + '</div>'); md += [pic(*x) for x in b[1]]
close(); out.append('</section>')
CALLS = {(0, 1): ('Rami H., 9:30', 'Wants to change the time.'), (0, 6): ('Aya B., 12:00', 'The message was not delivered.'), (1, 2): ('Lama J., 10:00', 'Missed 2 of the last 4 visits. No reply to 2 messages.'), (1, 8): ('Zaid W., 13:00', 'No reply to 2 messages. New here, not enough history.'), (2, 4): ('Fadi N., 11:00', 'No reply to 2 messages.')}
FREE = {(0, 4), (1, 5), (2, 0)}
grid = ''.join(f'<button type="button" class="sq c" aria-pressed="{"true" if (r, c) == (1, 2) else "false"}" data-who="{CALLS[r, c][0]}" data-why="{CALLS[r, c][1]}" aria-label="{CALLS[r, c][0]}"><span>{CALLS[r, c][0].split(", ")[1]}</span></button>' if (r, c) in CALLS else f'<i class="sq {"f" if (r, c) in FREE else ""}"></i>' for r in range(3) for c in range(9))
page = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>{TITLE}</title>
<meta name="claude:search" content="UX case study of Dawr, a concept clinic app for small private clinics in Jordan, in Arabic and English. Covers the problem of missed appointments, research from public sources, design decisions and their costs, three visual versions, the final navy design, and how success would be measured. No user results are claimed.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500&amp;display=swap">
<style>
/* The same look as the app: navy, one blue, white, space. Type sizes: 14, 18, 24, 40, 56. */
:root{{color-scheme:light;--ink:#0b1f44;--deep:#1b3566;--call:#1f4fd8;--sky:#9dc1ff;--soft:#dce6f6;--tint:#f3f6fb;--mid:#55627a;--control:#7d8aa3;--line:#e1e7f0}}
*{{box-sizing:border-box}}html{{scroll-behavior:smooth;scroll-padding-top:64px}}
body{{margin:0;background:#fff;color:var(--ink);font:18px/30px 'IBM Plex Sans Arabic',Arial,sans-serif;overflow-x:clip}}
h1,h2,h3,p,ul,dl,dd,figure{{margin:0;padding:0}}ul{{list-style:none}}strong,h1,h2,h3,th{{font-weight:500}}h1,h2,h3{{text-wrap:balance}}
a{{color:var(--call);text-underline-offset:3px}}a:hover{{color:var(--ink)}}:focus-visible{{outline:3px solid var(--call);outline-offset:3px;border-radius:4px}}
.wrap{{max-width:1200px;margin:auto;padding-inline:40px}}
.cover{{background:var(--ink);color:#fff;padding-block:72px}}.cover :focus-visible{{outline-color:#fff}}
.cover h1{{font-size:56px;line-height:64px;letter-spacing:-.03em;max-width:14em}}.lead{{font-size:24px;line-height:36px;max-width:33em;margin-top:24px;color:var(--soft)}}
.live{{margin-top:56px;display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:40px;align-items:end}}
.grid{{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:6px}}
.sq{{display:block;aspect-ratio:1.5;border:0;border-radius:4px;padding:6px 8px;background:var(--deep);color:var(--ink);font:500 14px/20px inherit;font-family:inherit;font-size:14px;text-align:start}}
.sq.f{{background:none;box-shadow:inset 0 0 0 1px #35507f}}.sq.c{{background:var(--sky);cursor:pointer;display:flex;align-items:flex-end}}.sq.c:hover{{background:#fff}}.sq[aria-pressed=true]{{outline:2px solid #fff;outline-offset:2px}}
.who{{min-height:150px;display:flex;flex-direction:column;justify-content:flex-end}}.who b{{font-weight:500;font-size:24px;line-height:32px}}.who span{{font-size:14px;line-height:20px;color:var(--sky)}}
.meta{{margin-top:56px;display:grid;grid-template-columns:repeat(5,1fr);gap:24px 32px}}.meta dt{{font-size:14px;line-height:20px;color:var(--sky)}}.meta dd{{font-size:14px;line-height:22px;margin-top:4px}}
nav{{position:sticky;top:0;z-index:2;background:#fff;border-bottom:1px solid var(--line)}}nav div{{display:flex;overflow-x:auto;gap:24px}}nav a{{flex:none;min-height:48px;min-width:44px;display:flex;align-items:center;font-size:14px;color:var(--mid);text-decoration:none}}nav a:hover{{color:var(--ink);text-decoration:underline}}nav a:focus-visible{{outline-offset:-3px}}
section{{padding-block:96px;display:grid;grid-template-columns:minmax(0,1fr);gap:48px}}section+section{{border-top:1px solid var(--line)}}
.split{{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:12px 48px}}.text{{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;max-width:680px;align-content:start}}
h2{{font-size:40px;line-height:48px;letter-spacing:-.02em}}h3{{font-size:24px;line-height:32px}}.small,figcaption{{font-size:14px;line-height:20px;color:var(--mid)}}
figure a{{display:block}}img{{display:block;width:100%;height:auto;border-radius:6px;box-shadow:0 0 0 1px var(--line)}}figcaption{{margin-top:12px}}
.stack{{display:grid;gap:32px}}.quick{{border-top:1px solid var(--line);margin-top:8px}}.quick div{{display:grid;grid-template-columns:120px minmax(0,1fr);gap:16px;padding-block:12px;border-bottom:1px solid var(--line)}}.quick dt{{font-weight:500}}.need{{font-weight:500;color:var(--call);background:var(--tint);box-shadow:inset 0 0 0 1px var(--call);border-radius:4px;padding:0 8px;box-decoration-break:clone;-webkit-box-decoration-break:clone}}.pair{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px}}.phones{{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,320px));justify-content:center;gap:32px;padding:48px 24px;background:var(--tint);border-radius:6px}}.phones img{{border-radius:12px}}.phones figcaption{{text-align:center}}
.facts{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px}}.facts dt{{font-size:56px;line-height:64px;letter-spacing:-.03em}}.facts dd{{margin-top:8px;line-height:28px}}
.tag{{display:inline-block;padding:0 8px;border-radius:4px;font-size:14px;line-height:22px;white-space:nowrap;background:var(--soft)}}.tag.a{{background:none;box-shadow:inset 0 0 0 1px var(--control)}}.tag.n{{background:var(--call);color:#fff}}
.so{{padding-top:16px;border-top:1px solid var(--line)}}.ask{{font-size:40px;line-height:52px;letter-spacing:-.02em;font-weight:500;max-width:20em;text-wrap:balance}}
.text ul:not(.key){{list-style:disc;padding-inline-start:20px}}.text li+li{{margin-top:12px}}.text .key{{display:flex;flex-wrap:wrap;gap:12px 32px}}.text .key li{{margin:0;display:flex;align-items:center;gap:12px}}.key .sq{{width:32px;height:32px;aspect-ratio:auto;padding:0;background:var(--soft);cursor:auto}}.key .c{{background:var(--call)!important}}.key .f{{background:none;box-shadow:inset 0 0 0 1px var(--control)}}
table{{width:100%;border-collapse:collapse;line-height:26px}}th,td{{text-align:start;vertical-align:top;padding:12px 16px 12px 0;border-top:1px solid var(--line)}}thead th{{border:0;font-size:14px;line-height:20px;color:var(--mid)}}
.labels{{display:flex;flex-wrap:wrap;gap:8px 32px;padding-block:24px;font-size:14px;line-height:22px;color:var(--mid)}}
footer{{border-top:1px solid var(--line);padding-block:32px 72px;font-size:14px;line-height:22px;color:var(--mid)}}footer p{{max-width:680px}}
@media (max-width:860px){{.wrap{{padding-inline:20px}}.cover{{padding-block:48px}}.cover h1{{font-size:40px;line-height:46px}}.lead{{font-size:18px;line-height:28px}}.live{{grid-template-columns:minmax(0,1fr);gap:16px;margin-top:40px}}.who{{min-height:110px;justify-content:flex-start}}.meta{{grid-template-columns:repeat(2,minmax(0,1fr))}}section{{padding-block:64px;gap:32px}}.split,.pair,.facts{{grid-template-columns:minmax(0,1fr)}}h2,.ask{{font-size:32px;line-height:40px}}}}
@media (max-width:640px){{.grid{{gap:4px}}.cover .sq{{aspect-ratio:auto;height:44px;padding:0}}.cover .sq span{{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}.phones{{grid-template-columns:minmax(0,1fr);padding:24px 16px}}
table,tbody,tr,td,tbody th{{display:block}}thead{{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}tr{{padding-block:12px;border-top:1px solid var(--line)}}td,tbody th{{border:0;padding:0}}}}
@media (prefers-reduced-motion:reduce){{html{{scroll-behavior:auto}}}}
</style></head><body>
<header class="cover"><div class="wrap"><h1>{TITLE}</h1><p class="lead">{SUB}</p>
<div class="live"><div class="grid" role="group" aria-label="Tomorrow for three doctors: 19 visits ready, 5 need a call, 3 free times. Choose a bright square to see why.">{grid}</div><div class="who" aria-live="polite"><span>Tomorrow. Tap a bright square to see why.</span><b>Lama J., 10:00</b><p>Missed 2 of the last 4 visits. No reply to 2 messages.</p></div></div>
<dl class="meta">{''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a, b in META)}</dl></div></header>
<nav aria-label="Sections"><div class="wrap">{''.join(f'<a href="#{i}">{n}</a>' for i, n in nav)}</div></nav>
<main class="wrap"><div class="labels"><span>{rich(F)} has a source</span><span>{rich(A)} is my guess</span><span>{rich(N)} is still open</span><span>The clinic and all patients are made up.</span><span>Tap a picture to open it in full size.</span></div>
{chr(10).join(out)}
<footer><p>Dates next to numbers are the years of the data, or the year of a review or report. Every number links to its source. No users were interviewed or tested. Dawr is a working name.</p></footer></main>
<script>const w=document.querySelector('.who');document.querySelector('.grid').addEventListener('click',e=>{{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('.grid button').forEach(x=>x.setAttribute('aria-pressed',x===b));w.querySelector('b').textContent=b.dataset.who;w.querySelector('p').textContent=b.dataset.why}})</script>
</body></html>'''
(H / 'index.html').write_text(page)
for f in (H / 'img').glob('*.webp'):
    if f.stem.removesuffix('-m') not in {n for _, n, _ in used}: f.unlink()
head = f'''# {TITLE}

**{SUB}**

{chr(10).join(f'- **{a}:** {b}' for a, b in META)}

Labels: `FACT` has a source, `ASSUMPTION` is a guess, `NEEDS TESTING` is still open. The clinic and all patients are made up. Dates next to numbers are the years of the data, or the year of a review or report.

**Cover image:** the live grid of tomorrow’s visits on the page, or [app-website.webp](case-study/img/app-website.webp).

'''
tail = '## Which picture goes where\n\n| Section | Picture | Shows |\n|---|---|---|\n' + '\n'.join(f'| {a} | [{n}](case-study/img/{n}.webp) | {c} |' for a, n, c in used) + '''

## Please check before you use it

- **My role:** written from what happened in this project, including the AI assistant. Change it if it is not right.
- **[NEEDS INPUT]:** three gaps are marked on the page: timeline, tools, and which design decisions were yours. Fill them before you share it.
- **Demo link:** it opens for other people only after you share the app page.
- **Three looks:** you said the first look had no sense of art, then asked for navy and minimal. The longer reasons are my words. Make them yours.
- **Decisions and reflection:** I suggested these reasons and thoughts. People will ask you about them, so make sure you agree.
- **Results:** fill this in only after the real test.
- **Name:** Dawr is a working name. I did not check trademarks.
'''
(R / 'phase-7-case-study.md').write_text(head + '\n\n'.join(md) + '\n\n---\n\n' + tail)
