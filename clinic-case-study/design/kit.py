"""Design system in code: tokens and shared parts. Every screen uses only these."""
INK, MID, LINE, CTL, SOFT, TINT = '#241A21', '#62555D', '#DDD5DA', '#8A7B84', '#F7F4F6', '#F3E7EE'
BRAND, DEEP, WHITE = '#5A1F46', '#431534', '#FFFFFF'
OK, OKB, WARN, WARNB, BAD, BADB, NEU, NEUB = '#1B5E3A', '#E3F1E8', '#7A4A00', '#FBEBCF', '#9B1C1C', '#FBE6E4', '#473C43', '#EDE8EB'
HEAD, BODY = "'Alexandria','IBM Plex Sans Arabic',Arial,sans-serif", "'IBM Plex Sans Arabic',Arial,sans-serif"
S = {'ar': False}
def t(en, ar): return ar if S['ar'] else en
def el(tag, css, inner='', attrs=''): return f'<{tag}{" " + attrs if attrs else ""}{f""" style="{css}" """.rstrip() if css else ""}>{inner}</{tag}>'
def row(*k, gap=12, css=''): return el('div', f'display:flex;align-items:center;gap:{gap}px;flex-wrap:wrap;{css}', ''.join(k))
def col(*k, gap=12, css=''): return el('div', f'display:flex;flex-direction:column;gap:{gap}px;min-width:0;{css}', ''.join(k))
def p(s, css=''): return el('p', f'margin:0;font-size:16px;line-height:24px;{css}', s)
def small(s, css=''): return el('p', f'margin:0;font-size:14px;line-height:20px;color:{MID};{css}', s)
def h1(s, css=''): return el('h1', f'margin:0;font-family:{HEAD};font-size:28px;line-height:40px;font-weight:600;{css}', s)
def h2(s, css=''): return el('h2', f'margin:0;font-family:{HEAD};font-size:18px;line-height:28px;font-weight:600;{css}', s)
def num(s): return f'<bdi dir="ltr">{s}</bdi>'
# one icon set: 24 grid, 1.75 stroke, round ends
P = {'today': '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>', 'calendar': '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
 'phone': '<path d="M6 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v3a2 2 0 0 1-2 2A14 14 0 0 1 4 6a2 2 0 0 1 2-2z"/>', 'clock': '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
 'user': '<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>', 'chart': '<path d="M5 20V10M12 20V4M19 20v-7"/>', 'gear': '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
 'search': '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>', 'plus': '<path d="M12 5v14M5 12h14"/>', 'check': '<path d="M5 12l5 5 9-10"/>', 'alert': '<path d="M12 4l9 16H3zM12 10v4M12 17v.01"/>',
 'move': '<path d="M4 12h15M14 7l5 5-5 5"/>', 'lock': '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', 'message': '<path d="M4 5h16v11H9l-5 4z"/>', 'x': '<path d="M6 6l12 12M18 6L6 18"/>'}
def ic(n, size=20):
    flip = 'transform:scaleX(-1);' if n == 'move' and S['ar'] else ''
    return f'<svg aria-hidden="true" width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="flex:none;{flip}">{P[n]}</svg>'
def btn(s, href=None, kind='line', icon=None, css='', attrs=''):
    k = {'main': f'background:{BRAND};color:{WHITE};border:1px solid {BRAND};', 'line': f'background:{WHITE};color:{INK};border:1px solid {CTL};', 'quiet': f'background:transparent;color:{BRAND};border:1px solid transparent;', 'light': f'background:{WHITE};color:{BRAND};border:1px solid {WHITE};', 'on': f'background:{TINT};color:{BRAND};border:1px solid {BRAND};'}[kind]
    c = f'box-sizing:border-box;min-height:44px;padding:8px 16px;border-radius:8px;font-family:inherit;font-size:16px;line-height:24px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;cursor:pointer;{k}{css}'
    inner = (ic(icon) if icon else '') + f'<span>{s}</span>'
    return el('a', c, inner, f'class="b {kind}" href="{href}" {attrs}'.strip()) if href else el('button', c, inner, f'class="b {kind}" type="button" {attrs}'.strip())
def tag(s, k='neu', icon=None):
    f, b = {'ok': (OK, OKB), 'warn': (WARN, WARNB), 'bad': (BAD, BADB), 'neu': (NEU, NEUB), 'brand': (BRAND, TINT), 'solid': (WHITE, BRAND)}[k]
    return el('span', f'display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:6px;font-size:14px;line-height:20px;font-weight:600;white-space:nowrap;color:{f};background:{b}', (ic(icon, 16) if icon else '') + s)
def card(*k, css='', gap=12): return col(*k, gap=gap, css=f'box-sizing:border-box;background:{WHITE};border:1px solid {LINE};border-radius:12px;padding:20px;{css}')
def field(id, label, val='', hint='', err='', typ='text', ltr=False):
    b = f'2px solid {BAD}' if err else f'1px solid {CTL}'
    d = f' aria-describedby="{id}-h"' if hint or err else ''
    return col(el('label', 'font-size:16px;line-height:24px;font-weight:600', label, f'for="{id}"'),
        f'<input id="{id}" type="{typ}" value="{val}"{" dir=ltr" if ltr else ""}{d}{" aria-invalid=true" if err else ""} style="box-sizing:border-box;width:100%;height:44px;padding:0 12px;border:{b};border-radius:8px;font-family:inherit;font-size:16px;color:{INK};background:{WHITE};text-align:{"end" if ltr and S["ar"] else "start"}">'.replace('dir=ltr', 'dir="ltr"').replace('aria-invalid=true', 'aria-invalid="true"'),
        el('p', f'margin:0;font-size:14px;line-height:20px;color:{BAD if err else MID};font-weight:{600 if err else 400}', err or hint, f'id="{id}-h"') if hint or err else '', gap=4)
def pick(name, label, sub='', on=False, typ='radio'):
    return el('label', f'box-sizing:border-box;display:flex;gap:12px;align-items:center;min-height:{56 if sub else 44}px;padding:8px 12px;border-radius:8px;cursor:pointer;font-size:16px;line-height:24px;background:{TINT if on else WHITE};border:1px solid {BRAND if on else LINE}', f'<input type="{typ}" name="{name}" style="flex:none;width:20px;height:20px;margin:0;accent-color:{BRAND}"{" checked" if on else ""}><span>{label}' + (el('span', f'display:block;font-size:14px;line-height:20px;color:{MID}', sub) if sub else '') + '</span>', 'class="pick"')
TH = f'text-align:start;font-size:14px;line-height:20px;font-weight:600;color:{MID};padding:12px 16px;border-bottom:1px solid {LINE};'
TD = f'text-align:start;font-size:16px;line-height:24px;padding:12px 16px;border-bottom:1px solid {LINE};vertical-align:middle;'
def table(heads, widths, rows, mw=640):
    s = '<thead><tr>' + ''.join(el('th', TH + f'width:{w}%', h, 'scope="col"') for h, w in zip(heads, widths)) + '</tr></thead><tbody>'
    for r in rows: s += '<tr>' + ''.join(el('th', TD + 'font-weight:600', c, 'scope="row"') if i == 0 else el('td', TD, c) for i, c in enumerate(r)) + '</tr>'
    return el('div', 'overflow-x:auto', el('table', f'width:100%;min-width:{mw}px;border:1px solid {LINE};border-radius:12px;background:{WHITE}', s + '</tbody>', 'class="t"'), f'tabindex="0" role="group" aria-label="{heads[0]}"')
def logo(c=WHITE, sz=28):
    return row(f'<svg aria-hidden="true" width="{sz}" height="{sz}" viewBox="0 0 28 28" style="flex:none"><g fill="none" stroke="{c}" stroke-width="2"><rect x="3" y="3" width="9" height="9" rx="2.5" fill="{c}"/><rect x="16" y="3" width="9" height="9" rx="2.5" fill="{c}"/><rect x="3" y="16" width="9" height="9" rx="2.5" fill="{c}"/><rect x="16" y="16" width="9" height="9" rx="2.5" stroke-dasharray="3 2.4"/></g></svg>', el('span', f'font-family:{HEAD};font-size:22px;line-height:32px;font-weight:600;color:{c}', t('Dawr', 'دَور')), gap=8)
CSS = f'''body{{margin:0}}
a{{color:{BRAND}}}a:hover{{color:{DEEP}}}
:is(a,button,input,label,summary,[tabindex]):focus-visible{{outline:3px solid {BRAND};outline-offset:2px}}
.onb :is(a,button):focus-visible{{outline-color:#fff}}
.b{{transition:background-color .12s}}.b:active{{transform:translateY(1px)}}
.main:hover{{background:{DEEP} !important;color:#fff}}.line:hover,.quiet:hover,.pick:hover,.slot:hover{{background:{TINT} !important}}
.nav a:hover{{background:{DEEP}}}
.t{{border-collapse:separate;border-spacing:0;overflow:clip}}.t tbody tr:last-child :is(td,th){{border-bottom:0 !important}}
@media(max-width:760px){{.side{{padding:12px 16px !important}}.nav{{flex-direction:row !important;overflow-x:auto}}.nav a{{flex:none}}.who{{display:flex;justify-content:space-between;align-items:center;margin:0 !important}}.main-area{{padding:16px !important}}}}
@media(prefers-reduced-motion:reduce){{.b{{transition:none}}}}'''
FONTS = 'https://fonts.googleapis.com/css2?family=Alexandria:wght@600&family=IBM+Plex+Sans+Arabic:wght@400;600&display=swap'
def doc(title, root, w, h, fonts=FONTS, css=CSS):
    return f'''<!doctype html>
<html lang="{'ar' if S['ar'] else 'en'}">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="{fonts.replace('&', '&amp;')}">
<style>
{css}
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
'''
