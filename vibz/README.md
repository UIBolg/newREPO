# Vibz: blog website prototype

A responsive, clickable prototype for the **Vibz** client brief (UX Design Mastery portfolio project 001).
It is plain HTML, CSS and JS with no build step: open `vibz/index.html` in a browser, or run `npm run dev` from the repo root and visit `/vibz/`.

## Concept: six stations on one dial

The audience is men aged 25 to 35 who look for inspiration across six topics. Vibz treats each topic as a radio **station** with its own frequency and colour:

| Station | Freq | Colour |
|---|---|---|
| Lifestyle | 88.1 | `#FF6B1A` |
| Health | 91.4 | `#10B57F` |
| News | 95.0 | `#3D2BFF` |
| Music | 99.7 | `#FF3D8B` |
| Movies | 102.3 | `#F2B800` |
| Gadgets | 106.9 | `#00A6CC` |

- **Type:** Anybody (wide variable display face) for headlines, Schibsted Grotesk for body text, IBM Plex Mono for frequencies and metadata.
- **Base colours:** paper `#F1F0F7` and ink `#15132B`. Each page takes on the colour of the station you are on.

## Brief coverage

| Requirement | Where |
|---|---|
| Featured articles on homepage | Home hero: lead story plus two side stories |
| Article page | `#/article/:id` |
| All category sections | Tuner, "Pick a station" tiles, menu, `#/station/:id` |
| Newsletter signup | "The Friday Drop" on home, with station picker |
| Instagram feed | "@vibz on Instagram" grid on home |
| Search | Search overlay (or press `/`), with live results and highlighted matches |
| Guest authors | "Guest" badges, guest bio card, `#/write` pitch page |
| Social sharing and likes | Article rail (desktop) and bottom bar (mobile) |
| Article ratings | "How was the signal?" five-bar meter |
| Menu | Full-screen station menu |
| Performance | No images downloaded: covers are generated SVG. Three font families, no framework |
| Mobile | Scrollable tuner, bottom action bar, single-column layouts |

## Three enhancements for the pain points

1. **The tuner** (*"searching for inspiration across lifestyle, health, news…"*). All six topics sit on one dial in the header. The needle follows your pointer and settles on the station you are on. Every card, page and progress bar takes that station's colour, so readers always know where they are.
2. **"Since you last tuned in"** (*"hate having to return to websites to check for new articles"*). A strip at the top of the homepage lists every story published since your last visit, with "New" badges on cards and station tiles. "Mark all as read" resets it. The Friday Drop covers the days you don't visit at all.
3. **The short version + signal meter** (*"get bored with uninspiring content"*). Every article opens with a three-point summary so readers can decide quickly whether to read on. The rating meter feeds back into what gets commissioned next.

## Still to do for the portfolio

- [x] Sitemap and wireframes: [`wireframes.html`](wireframes.html), with annotated desktop and mobile frames for the homepage, category, article, menu and search screens
- [ ] Sketches (photograph paper sketches of initial ideas)
- [ ] Results: test with 5 people and record their feedback here
- [ ] Video walkthrough (screen-record this prototype)

All articles, people and numbers in the prototype are placeholder content.
