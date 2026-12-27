"""Builds the low-fi wireframes. Usage: python3 build.py <output folder>"""
import sys, json, pathlib
OUT = pathlib.Path(sys.argv[1]) / 'project'; OUT.mkdir(parents=True, exist_ok=True)
INK, MID, LINE, SOFT, FILL = '#1f1f1f', '#595959', '#bdbdbd', '#f3f3f3', '#dcdcdc'
AR = False
def t(en, ar=None): return ar if AR and ar else en
def el(tag, css, inner, attrs=''): return f'<{tag} {attrs} style="{css}">{inner}</{tag}>'
def row(*k, gap=12, css=''): return el('div', f'display:flex;align-items:center;gap:{gap}px;flex-wrap:wrap;{css}', ''.join(k))
def col(*k, gap=12, css=''): return el('div', f'display:flex;flex-direction:column;gap:{gap}px;min-width:0;{css}', ''.join(k))
def p(s, css=''): return el('p', f'margin:0;font-size:16px;line-height:24px;{css}', s)
def small(s, css=''): return el('p', f'margin:0;font-size:14px;line-height:20px;color:{MID};{css}', s)
def h1(s): return el('h1', 'margin:0;font-size:28px;line-height:36px;font-weight:600', s)
def h2(s): return el('h2', 'margin:0;font-size:18px;line-height:28px;font-weight:600', s)
B = 'box-sizing:border-box;min-height:44px;padding:0 16px;border-radius:6px;font-family:inherit;font-size:16px;line-height:24px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;text-decoration:none;white-space:nowrap;'
def btn(s, href=None, main=False, css=''):
    c = B + (f'background:{INK};color:#fff;border:1px solid {INK};' if main else f'background:#fff;color:{INK};border:1px solid {MID};') + css
    return el('a', c, s, f'href="{href}"') if href else el('button', c, s, 'type="button"')
def tag(s, kind='line'):
    k = {'line': f'background:#fff;border:1px solid {LINE};', 'fill': f'background:{FILL};border:1px solid {FILL};', 'dash': f'background:#fff;border:1px dashed {INK};', 'dark': f'background:{INK};border:1px solid {INK};color:#fff;'}[kind]
    return el('span', f'display:inline-block;padding:2px 8px;border-radius:4px;font-size:14px;line-height:20px;white-space:nowrap;{k}', s)
def box(*k, css='', gap=12): return col(*k, gap=gap, css=f'box-sizing:border-box;background:#fff;border:1px solid {LINE};border-radius:8px;padding:20px;{css}')
def grow(s, css=''): return el('div', f'flex:1 1 0;min-width:140px;{css}', s)

def page(file, title, active, body, w=1280, h=832):
    nav = [('Today', 'اليوم', 'Main.dc.html'), ('Calendar', 'التقويم', 'Calendar-A.dc.html'), ('Needs a call', 'بحاجة لاتصال', 'Needs-a-call.dc.html'), ('Waiting list', 'قائمة الانتظار', 'Waiting-now.dc.html'), ('Patients', 'المرضى', 'Patient-profile.dc.html')]
    links = ''
    for en, ar, href in nav:
        on = en == active
        n = tag('5', 'dark') if en == 'Needs a call' else ''
        links += el('a', f'box-sizing:border-box;display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:44px;padding:0 12px;border-radius:6px;font-size:16px;line-height:24px;text-decoration:none;color:{INK};' + (f'background:{FILL};font-weight:600' if on else ''), f'<span>{t(en, ar)}</span>{n}', f'href="{href}"' + (' aria-current="page"' if on else ''))
    side = col(
        el('p', 'margin:0;padding:0 12px;font-size:18px;line-height:28px;font-weight:600', t('Al-Yasmin Clinic', 'عيادة الياسمين')),
        el('nav', 'display:flex;flex-direction:column;gap:4px', links, f'aria-label="{t("Main menu", "القائمة الرئيسية")}"'),
        el('div', 'margin-top:auto;padding:0 12px', small(t('Hiba, receptionist', 'هبة، موظفة الاستقبال')) + el('button', f'min-height:44px;padding:0;border:0;background:none;font-family:inherit;font-size:16px;text-decoration:underline;color:{INK};cursor:pointer', 'English' if AR else 'العربية', f'type="button" lang="{"en" if AR else "ar"}"')),
        gap=20, css=f'flex:1 1 208px;box-sizing:border-box;padding:24px 12px;background:{SOFT};border-inline-end:1px solid {LINE}')
    search = el('input', f'box-sizing:border-box;flex:1 1 200px;min-width:0;max-width:420px;height:44px;padding:0 12px;border:1px solid {MID};border-radius:6px;font-family:inherit;font-size:16px;background:#fff;color:{INK}', '', f'type="search" aria-label="{t("Find a patient", "ابحث عن مريض")}" placeholder="{t("Find a patient by name or phone", "ابحث بالاسم أو رقم الهاتف")}"').replace('</input>', '')
    top = row(search, btn(t('New visit', 'موعد جديد'), 'Calendar-B.dc.html'), css='justify-content:space-between')
    main = el('main', 'flex:999 1 560px;min-width:0;box-sizing:border-box;padding:24px 32px 32px;display:flex;flex-direction:column;gap:24px', top + body)
    root = el('div', f"display:flex;flex-wrap:wrap;min-height:{h}px;background:#fff;color:{INK};font-family:'IBM Plex Sans Arabic',Arial,sans-serif", side + main, f'dir="{"rtl" if AR else "ltr"}"')
    (OUT / file).write_text(f'''<!doctype html>
<html lang="{'ar' if AR else 'en'}">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600&display=swap">
<style>
body{{margin:0}}
a{{color:{INK}}}a:hover{{color:#000}}
a:focus-visible,button:focus-visible,input:focus-visible{{outline:3px solid {INK};outline-offset:2px}}
.t{{border-collapse:separate;border-spacing:0;overflow:clip}}
.t tbody tr:last-child td,.t tbody tr:last-child th{{border-bottom:0 !important}}
</style>
</helmet>
{root}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{w},"height":{h}}}}}'>
class Component extends DCLogic {{
renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
''')
    BOARDS[file] = dict(title=title, w=w, h=h, expand='fill', is_interactive=True)
BOARDS = {}

# ---------- shared data: today, Sunday 10 January, 10:20 ----------
QUEUE = [ # time, en, ar, doctor, status, note, action
 ('10:00', 'Tariq A.', 'طارق أ.', 'R', 'with', ''), ('10:00', 'Nour S.', 'نور س.', 'O', 'with', ''),
 ('10:00', 'Basel R.', 'باسل ر.', 'L', 'late', ''), ('10:30', 'Salma K.', 'سلمى ك.', 'R', 'arr', '12'),
 ('walk', 'Yousef D.', 'يوسف د.', 'O', 'arr', '5'), ('10:30', 'Dina F.', 'دينا ف.', 'L', 'conf', ''),
 ('11:00', 'Sara Q.', 'سارة ق.', 'R', 'conf', ''), ('11:00', 'Maha T.', 'مها ت.', 'O', 'none', '')]
def doc(d): return {'R': t('Dr. Rana', 'د. رنا'), 'O': t('Dr. Omar', 'د. عمر'), 'L': t('Dr. Lina', 'د. لينا')}[d]
def status(s, n=''):
    return {'with': lambda: tag(t('With doctor', 'عند الطبيب'), 'fill'), 'late': lambda: tag(t('Late 20 min', 'متأخر 20 د'), 'dash'),
            'arr': lambda: tag(t(f'Arrived, waiting {n} min', f'وصل، ينتظر {n} د'), 'fill'), 'conf': lambda: tag(t('Confirmed', 'مؤكد')), 'none': lambda: tag(t('No reply', 'لم يرد'), 'dash')}[s]()
def queue(short=False):
    out = ''
    for tm, en, ar, d, s, n in (QUEUE if not short else QUEUE[2:6]):
        when = t('Walk-in', 'بلا موعد') if tm == 'walk' else tm
        act = btn(t('Check in', 'سجّل الوصول'), css='min-width:120px') if s in ('late', 'conf', 'none') else el('span', 'display:inline-block;width:120px', '')
        out += el('li', f'display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:8px 0;min-height:44px;border-top:1px solid {LINE}',
            el('span', f'flex:0 0 72px;font-size:16px;line-height:24px;font-weight:600', when) +
            el('span', 'flex:1 1 120px;font-size:16px;line-height:24px', t(en, ar) + el('span', f'display:block;font-size:14px;line-height:20px;color:{MID}', doc(d))) + status(s, n) + act)
    return el('ul', 'list-style:none;margin:0;padding:0', out)
CALLS = [
 ('Rami H.', 'رامي ح.', '9:30', 'R', 'Wants to change the time', 'يريد تغيير الموعد', 'Move visit', 'نقل الموعد', 'Calendar-A.dc.html'),
 ('Lama J.', 'لمى ج.', '10:00', 'O', 'Missed 2 of the last 4 visits. No reply to 2 messages.', 'لم تحضر 2 من آخر 4 مواعيد. لم ترد على رسالتين.', 'Call', 'اتصال', 'Needs-a-call.dc.html'),
 ('Fadi N.', 'فادي ن.', '11:00', 'L', 'No reply to 2 messages', 'لم يرد على رسالتين', 'Call', 'اتصال', 'Needs-a-call.dc.html'),
 ('Aya B.', 'آية ب.', '12:00', 'R', 'Message not delivered', 'لم تصل الرسالة', 'Call', 'اتصال', 'Needs-a-call.dc.html'),
 ('Zaid W.', 'زيد و.', '13:00', 'O', 'No reply to 2 messages. New here, not enough history.', 'لم يرد على رسالتين. مريض جديد، لا يوجد سجل كافٍ.', 'Call', 'اتصال', 'Needs-a-call.dc.html')]
def calls(n, first_main=True, wide=False):
    out = ''
    for i, (en, ar, tm, d, r, ra, a, aa, href) in enumerate(CALLS[:n]):
        out += el('li', f'display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:12px 0;border-top:1px solid {LINE}',
            grow(p(t(en, ar), 'font-weight:600') + small(f'{tm}{t(", ", "، ")}{doc(d)}') + p(t(r, ra))) + btn(t(a, aa), href, main=first_main and i == 0, css='min-width:120px'))
    return el('ul', 'list-style:none;margin:0;padding:0', out)
def slot(): return box(h2(t('Free time today', 'وقت فارغ اليوم')), p(t('11:30, Dr. Rana. 3 people want an earlier time.', '11:30، د. رنا. 3 أشخاص يريدون موعدًا أبكر.')), row(btn(t('Offer this time', 'اعرض هذا الوقت'), 'Waiting-earlier.dc.html')))
DATE = lambda: t('Sunday 10 January, 10:20', 'الأحد 10 كانون الثاني، 10:20')

# ---------- Dashboard A: the queue leads ----------
def dash_a(file, title):
    page(file, title, 'Today', col(h1(t('Today', 'اليوم')), small(DATE()), gap=4) + el('div', 'display:flex;flex-wrap:wrap;gap:32px;align-items:flex-start',
      col(row(h2(t('Now and next', 'الآن والتالي')), btn(t('Add walk-in', 'أضف مريضًا بلا موعد')), css='justify-content:space-between'), queue(), gap=12, css='flex:3 1 480px') +
      col(box(h2(t('5 visits tomorrow need a call', '5 مواعيد غدًا بحاجة لاتصال')), small(t('19 of 24 are confirmed', '19 من 24 مؤكدة')), calls(3), el('a', f'display:flex;align-items:center;min-height:44px;font-size:16px;color:{INK}', t('See all 5', 'عرض الخمسة'), 'href="Needs-a-call.dc.html"'), gap=4), slot(), gap=16, css='flex:2 1 340px')), h=900)
dash_a('Main.dc.html', 'Dashboard A: the queue leads (recommended)')

# ---------- Dashboard B: the to-do list leads ----------
docs = ''
for d, now, nxt, wait in [('R', 'Tariq A.', 'Salma K., 10:30', '1 waiting'), ('O', 'Nour S.', 'Yousef D., walk-in', '1 waiting'), ('L', 'Free', 'Basel R., late 20 min', '0 waiting')]:
    docs += box(row(h2(doc(d)), tag(wait), css='justify-content:space-between'), p('Now: ' + now), p('Next: ' + nxt), row(btn('Open queue', 'Waiting-now.dc.html')), css='flex:1 1 220px', gap=8)
todo = calls(5) + el('ul', 'list-style:none;margin:0;padding:0', el('li', f'display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:12px 0;border-top:1px solid {LINE}', grow(p('Free time today at 11:30', 'font-weight:600') + small('Dr. Rana') + p('3 people want an earlier time')) + btn('Offer', 'Waiting-earlier.dc.html', css='min-width:120px')))
page('Dashboard-B.dc.html', 'Dashboard B: the to-do list leads', 'Today', col(h1('Today'), small(DATE()), gap=4) + col(h2('In the clinic now'), el('div', 'display:flex;flex-wrap:wrap;gap:16px', docs)) + col(h2('6 things to do'), small('5 visits tomorrow and 1 free time today'), todo, gap=4), h=1130)
AR = True; dash_a('Dashboard-A-Arabic.dc.html', 'Dashboard A in Arabic, right to left'); AR = False

# ---------- Calendar A: doctors side by side ----------
TIMES = ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00']
DAY = {'R': ['Samar L.', 'Rami H.*change', 'Nisreen A.', 'Walid S.', None, 'Joud M.', 'Aya B.*nomsg', 'Issa T.', 'Tala E.'],
       'O': ['Ghada R.', 'Malek Y.', 'Lama J.*none', 'Suha D.', 'Adam E.', None, 'Rula N.', 'Hadi K.', 'Zaid W.*none'],
       'L': [None, 'Farah G.', 'Mona I.', 'Anas B.', 'Fadi N.*none', 'Layla P.', 'Nada C.', 'Bilal U.', 'Sami O.']}
WORD = {'change': 'Wants to change', 'nomsg': 'Not delivered', 'none': 'No reply'}
cells = '<span></span>' + ''.join(el('p', 'margin:0;padding:4px 0 8px;font-size:16px;line-height:24px;font-weight:600', doc(d)) for d in 'ROL')
for i, tm in enumerate(TIMES):
    cells += el('span', f'font-size:14px;line-height:20px;color:{MID};padding-top:4px', tm)
    for d in 'ROL':
        v = DAY[d][i]
        base = 'box-sizing:border-box;min-height:52px;padding:4px 10px;border-radius:6px;font-family:inherit;font-size:14px;line-height:20px;text-align:start;'
        if v is None: cells += el('button', base + f'background:#fff;border:1px dashed {INK};color:{INK};font-weight:600', 'Free', f'type="button" aria-label="Free, {tm}, {doc(d)}"'); continue
        n, _, s = v.partition('*')
        sel = 'border:3px solid ' + INK if s == 'change' else f'border:1px solid {INK if s else FILL}'
        cells += el('button', base + f'background:{"#fff" if s else FILL};{sel};color:{INK}', f'<strong style="font-weight:600">{n}</strong><br>{WORD.get(s, "Confirmed")}', 'type="button"')
def when(label, sub, on=False):
    return el('label', f'box-sizing:border-box;display:flex;gap:12px;align-items:center;min-height:56px;padding:8px 12px;border:{"2px solid " + INK if on else "1px solid " + LINE};border-radius:6px;font-size:16px;line-height:24px', f'<input type="radio" name="time" style="width:20px;height:20px;margin:0;accent-color:{INK}"{" checked" if on else ""}><span>{label}<span style="display:block;font-size:14px;line-height:20px;color:{MID}">{sub}</span></span>')
move = box(h2('Move Rami H.'), small('Now: Monday 11 January, 9:30, Dr. Rana. This time is kept until you save.'),
    col(when('Monday 11 January, 11:00', 'Same day', True), when('Tuesday 12 January, 10:30', 'Next day'), when('Tuesday 12 January, 12:00', 'Next day'), gap=8),
    btn('Move and send new time', main=True), btn('See more free times', 'Calendar-B.dc.html'), btn('Cancel this visit'), css='flex:1 1 280px', gap=12)
def calhead(title, sub, on):
    seg = row(*[btn(x, h, css=f'background:{FILL if x == on else "#fff"};') for x, h in [('Day', 'Calendar-A.dc.html'), ('Free times', 'Calendar-B.dc.html')]], gap=8)
    return row(col(h1(title), small(sub), gap=4), row(btn('Previous'), btn('Next'), seg), css='justify-content:space-between')
page('Calendar-A.dc.html', 'Calendar A: doctors side by side (recommended)', 'Calendar', calhead('Monday 11 January', '24 visits, 19 confirmed, 3 free times', 'Day') +
  el('div', 'display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start', el('div', 'flex:3 1 440px;min-width:0;overflow-x:auto', el('div', 'display:grid;grid-template-columns:48px repeat(3,minmax(120px,1fr));gap:4px 8px', cells)) + move), h=860)

# ---------- Calendar B: free times ----------
DAYS = ['Mon 11', 'Tue 12', 'Wed 13', 'Thu 14', 'Sun 17']
FREE = {'R': [['11:00'], ['10:30', '12:00'], ['9:00', '12:30'], [], ['9:30', '10:00', '11:30']], 'O': [['11:30'], ['9:00'], ['10:00', '13:00'], ['12:00'], ['9:00', '10:30']], 'L': [['9:00'], [], ['11:00'], ['9:30', '12:30'], ['10:00', '12:00', '13:00']]}
th = f'text-align:start;font-size:16px;line-height:24px;font-weight:600;padding:12px;border-bottom:1px solid {LINE};vertical-align:top;'
tb = '<thead><tr>' + el('th', th + 'width:15%', 'Doctor', 'scope="col"') + ''.join(el('th', th + 'width:17%', x, 'scope="col"') for x in DAYS) + '</tr></thead><tbody>'
for d in 'ROL':
    tb += '<tr>' + el('th', th, doc(d), 'scope="row"')
    for day, f in zip(DAYS, FREE[d]):
        inner = ''.join(el('button', B + f'background:#fff;color:{INK};border:1px solid {MID};width:100%', x, f'type="button" aria-label="{doc(d)}, {day}, {x}"') for x in f) or p('Full', f'color:{MID};padding:10px 0')
        tb += el('td', f'padding:12px;border-bottom:1px solid {LINE};vertical-align:top', col(inner, gap=8))
    tb += '</tr>'
tb += '</tbody>'
page('Calendar-B.dc.html', 'Calendar B: free times first', 'Calendar', calhead('Free times', '11 to 17 January. Tap a time to book it.', 'Free times') +
  el('div', 'overflow-x:auto', el('table', f'width:100%;min-width:640px;border:1px solid {LINE};border-radius:8px', tb, 'class="t"')) + small('Each time is 30 min. Friday and Saturday are closed.'))

# ---------- Waiting list ----------
def tabs(on): return row(*[btn(x, h, css=f'background:{FILL if x.startswith(on) else "#fff"};') for x, h in [('In the clinic now (4)', 'Waiting-now.dc.html'), ('Wants an earlier time (3)', 'Waiting-earlier.dc.html')]], gap=8)
def table(heads, widths, rows):
    s = '<thead><tr>' + ''.join(el('th', th + f'width:{w}%', h, 'scope="col"') for h, w in zip(heads, widths)) + '</tr></thead><tbody>'
    for r in rows: s += '<tr>' + ''.join(el('th' if i == 0 else 'td', (th.replace('vertical-align:top', 'vertical-align:middle') if i == 0 else f'padding:12px;font-size:16px;line-height:24px;border-bottom:1px solid {LINE};vertical-align:middle;') , c, 'scope="row"' if i == 0 else '') for i, c in enumerate(r)) + '</tr>'
    return el('div', 'overflow-x:auto', el('table', f'width:100%;min-width:640px;border:1px solid {LINE};border-radius:8px', s + '</tbody>', 'class="t"'))
page('Waiting-now.dc.html', 'Waiting list: in the clinic now', 'Waiting list', col(h1('Waiting list'), small(DATE()), gap=4) + tabs('In the') +
  row(p('Order: booked time first, walk-ins in the gaps'), btn('Add walk-in', main=True), css='justify-content:space-between') +
  table(['Patient', 'Came for', 'Doctor', 'Status', 'Next step'], [20, 18, 16, 26, 20], [
   ['Tariq A.', '10:00 visit', 'Dr. Rana', tag('With doctor', 'fill'), btn('Mark done')], ['Nour S.', '10:00 visit', 'Dr. Omar', tag('With doctor', 'fill'), btn('Mark done')],
   ['Salma K.', '10:30 visit', 'Dr. Rana', tag('Waiting 12 min', 'dash'), btn('Change order')], ['Yousef D.', 'Walk-in', 'Dr. Omar', tag('Waiting 5 min', 'dash'), btn('Change order')]]) +
  small('Basel R. has a 10:00 visit with Dr. Lina and has not arrived. Late 20 min.'))
page('Waiting-earlier.dc.html', 'Waiting list: wants an earlier time', 'Waiting list', col(h1('Waiting list'), small(DATE()), gap=4) + tabs('Wants') +
  box(h2('Free time: today, 11:30, Dr. Rana'), p('Starts in 1 hour 10 min, so a phone call is faster than a message.'), css=f'background:{SOFT}', gap=4) +
  table(['Patient', 'Booked for', 'Can come', 'Asked on', 'Next step'], [18, 24, 22, 16, 20], [
   ['Reem O.', 'Thursday 14 January, 10:00', 'Any morning', '3 January', btn('Call to offer', main=True)], ['Khaled Z.', 'Wednesday 20 January, 9:30', 'Sunday to Tuesday', '5 January', btn('Call to offer')],
   ['Hana V.', 'Monday 25 January, 12:00', 'Any time', '7 January', btn('Call to offer')]]) + small('Sorted by who asked first. The time is given only after you confirm it.'))

# ---------- Patient profile (receptionist) ----------
page('Patient-profile.dc.html', 'Patient profile: what the receptionist sees', 'Patients', row(col(h1('Lama Jaber'), p('079 555 0142. WhatsApp messages: yes.'), gap=4), row(btn('Edit contact'), btn('Book a visit', 'Calendar-B.dc.html')), css='justify-content:space-between') +
  el('div', 'display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start',
   col(box(row(h2('Next visit'), tag('No reply', 'dash'), css='justify-content:space-between'), p('Monday 11 January, 10:00, Dr. Omar'), small('2 messages sent, both delivered'), row(btn('Call', 'Needs-a-call.dc.html', main=True), btn('Move visit', 'Calendar-A.dc.html'))),
    h2('Past visits'), table(['Date', 'Doctor', 'Result'], [40, 25, 35], [['14 December 2026', 'Dr. Omar', row(tag('Did not come', 'dash'))], ['16 November 2026', 'Dr. Omar', 'Came'], ['12 October 2026', 'Dr. Omar', row(tag('Did not come', 'dash'))], ['7 September 2026', 'Dr. Omar', 'Came']]).replace('min-width:640px', 'min-width:360px'),
    row(btn('Correct a past visit')), gap=16, css='flex:3 1 400px') +
   col(box(h2('Front desk note'), p('Prefers a call after 4 pm.'), small('Do not write medical information here.'), row(btn('Edit note'))), box(h2('Medical information'), p('Doctors only'), small('Your role cannot open this part.'), css=f'background:{SOFT};border-style:dashed'), gap=16, css='flex:2 1 260px')), h=900)

# ---------- Needs a call (AI reminder) ----------
lst = ''
for i, (en, ar, tm, d, r, *_ ) in enumerate(CALLS):
    on = i == 1
    lst += el('li', '', el('button', f'box-sizing:border-box;width:100%;text-align:start;padding:12px;border-radius:6px;font-family:inherit;color:{INK};background:{FILL if on else "#fff"};border:{"2px solid " + INK if on else "1px solid " + LINE}', el('span', 'display:block;font-size:16px;line-height:24px;font-weight:600', f'{en}, {tm}') + el('span', 'display:block;font-size:14px;line-height:20px', r), 'type="button"' + (' aria-current="true"' if on else '')))
detail = box(row(h2('Lama Jaber'), btn('Open profile', 'Patient-profile.dc.html'), css='justify-content:space-between'), p('Monday 11 January, 10:00, Dr. Omar'),
   col(p('Why is this visit on the list?', 'font-weight:600'), p('Missed 2 of the last 4 visits: 12 October and 14 December.'), p('No reply to 2 messages: Saturday and today.'), small('We use only visits and replies. No medical or personal details.'), gap=4, css=f'padding:16px;background:{SOFT};border-radius:6px'),
   col(p('Call 079 555 0142', 'font-size:22px;line-height:32px;font-weight:600'), small('Note: prefers a call after 4 pm'), gap=0),
   col(p('What happened?', 'font-weight:600'), row(btn('Confirmed'), btn('Move visit', 'Calendar-A.dc.html'), btn('Cancelled'), btn('No answer'), btn('Wrong number'), gap=8), small('No answer keeps the visit and reminds you later.'), gap=8),
   row(btn('Not needed, remove from list')), css='flex:3 1 420px', gap=16)
page('Needs-a-call.dc.html', 'AI reminder: needs a call', 'Needs a call', col(h1('5 visits tomorrow need a call'), small('Monday 11 January. 19 of 24 are confirmed. 0 of 5 contacted.'), gap=4) +
  el('div', 'display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start', el('ul', 'list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;flex:2 1 280px', lst) + detail), h=860)

# ---------- canvas index ----------
rows = [(['Main.dc.html', 'Dashboard-B.dc.html', 'Dashboard-A-Arabic.dc.html'], 'Dashboard: two options'), (['Calendar-A.dc.html', 'Calendar-B.dc.html'], 'Calendar: two options'), (['Needs-a-call.dc.html', 'Waiting-now.dc.html', 'Waiting-earlier.dc.html', 'Patient-profile.dc.html'], 'Reminder, waiting list and patient')]
boards, notes, order, y = {}, {}, [], 0
for i, (fs, name) in enumerate(rows):
    x = 0
    for f in fs: boards[f] = dict(x=x, y=y, **BOARDS[f]); order.append(f); x += 1360
    notes[f'title{i}'] = dict(x=0, y=y - 240, text=name, kind='title1', maxW=x - 80)
    y += max(BOARDS[f]['h'] for f in fs) + 400
json.dump(dict(v=3, createdOnFiles=dict(v=1, at='2026-12-27T21:40:00Z'), title='Clinic wireframes', launch=dict(view='canvas'), pages=[], boards=boards, order=order, notes=notes, designSystems=[]), open(OUT / 'canvas.json', 'w'), ensure_ascii=False, indent=1)
