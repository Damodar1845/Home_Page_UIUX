// Content for the "Checked Out" UI/UX case study.
// Source: sem 7/Checked-Out-ESE-Final.pdf, problem-statement.pdf and part2-responses.pdf (Group 5).

export type EvidenceTag = "O" | "I" | "S" | "P";

export const evidenceKey: Record<EvidenceTag, string> = {
  O: "Observation journal",
  I: "Interviews (3)",
  S: "Survey (n = 21)",
  P: "Cultural probe (n = 6)",
};

export const meta = [
  { label: "Role", value: "UI/UX research, design & front end" },
  { label: "Team", value: "Group 5 · 5 members" },
  { label: "Course", value: "UI/UX Design · Prof. Rashmi Malik" },
  { label: "Timeline", value: "Sem 7 · Nov 2026" },
];

export const team = [
  "Damodar Kamath",
  "Jidneya Kadam",
  "Sahil Gupta",
  "Yateen Vaviya",
  "Shaunak Kokate",
];

export const tags = ["User Research", "Cultural Probe", "Figma", "Design Tokens", "React", "shadcn/ui"];

export const process = [
  { step: "Observe", detail: "Library walk-throughs across 10 areas" },
  { step: "Interview", detail: "Head librarian + 2 students" },
  { step: "Survey", detail: "21 students, Google Forms" },
  { step: "Secondary", detail: "Comparators and literature" },
  { step: "Probe kit", detail: "6 \"old library book\" kits" },
  { step: "Define", detail: "Problem, personas, HMW" },
  { step: "Epics & flows", detail: "6 epics, stories, FL1–FL6" },
  { step: "Hi-fi + kit", detail: "Figma screens, tokens" },
  { step: "Build", detail: "React front end, demo data" },
  { step: "Evaluate", detail: "Usability test plan" },
];

export const principles = [
  { name: "Accessibility", body: "Books, journals and study space reachable for every student." },
  { name: "Discoverability", body: "Find the right resource quickly, without hunting shelves." },
  { name: "Availability", body: "Real-time visibility of what is free: books, seats or e-resources." },
];

export const methods = [
  {
    tag: "O" as EvidenceTag,
    name: "Observation journal",
    count: "10 areas",
    body: "We walked the library and logged OPAC use, borrowing, seats, reference-only, group rooms, zones, e-resources, charging, notices and staff work.",
    gives: "Behaviour nobody reports.",
    misses: "The reasons behind it.",
  },
  {
    tag: "I" as EvidenceTag,
    name: "Interviews",
    count: "3 people",
    body: "The head librarian, a third-year regular user and a final-year research user.",
    gives: "The why, in their words.",
    misses: "How common it is.",
  },
  {
    tag: "S" as EvidenceTag,
    name: "Survey",
    count: "21 students",
    body: "Use, finding books and seats, e-resources, updates and a wish list. Ratings on a 1–5 scale plus open answers.",
    gives: "How widespread each issue is.",
    misses: "What people do vs. say; 81% are final-year.",
  },
  {
    tag: "P" as EvidenceTag,
    name: "Cultural probe",
    count: "6 kits",
    body: "\"Checked Out\", an old-library-book kit with 6 chapters and a staff day-sheet. 5 students and 1 counter staff member.",
    gives: "Real routes, costs and trade-offs, recorded alone.",
    misses: "Scale (pilot, n = 6).",
  },
];

export const surveyKpis = [
  { value: "2.10/5", label: "Ease of finding a book on the OPAC. Over 70% rated it 1 or 2." },
  { value: "2.14/5", label: "Ease of finding a seat in exam season. Only 3 of 21 rated it 4 or 5." },
  { value: "66.7%", label: "Come only during exam season, so peak load is the real test." },
  { value: "76.2%", label: "Hear updates from friends or \"just go\". Nobody named library staff." },
  { value: "~6 in 10", label: "Hit e-resource trouble often (28.6%) or sometimes (33.3%)." },
  { value: "0%", label: "\"Often\" notice announcements or new arrivals." },
];

export const eResourceWorkarounds = [
  { label: "Ask a friend to share it", value: 33.3 },
  { label: "Free source (Scholar, arXiv)", value: 28.6 },
  { label: "Try the official VPN", value: 23.8 },
  { label: "Ask the librarian", value: 4.8 },
];

export const counterQuestions = [
  { label: "Where is this book?", value: 14, screen: true },
  { label: "Is it available or issued?", value: 11, screen: true },
  { label: "Can I renew this?", value: 9, screen: true },
  { label: "Seat or group room free?", value: 8, screen: true },
  { label: "How much is my fine?", value: 7, screen: true },
  { label: "Today's timings?", value: 6, screen: true },
  { label: "Printer / photocopy", value: 5, screen: false },
  { label: "IEEE / e-journals", value: 3, screen: false },
  { label: "Lost ID / card", value: 2, screen: false },
];

export const probeChapters = [
  { no: "Cover", title: "Borrower's card", aim: "Who comes, how far, why" },
  { no: "I", title: "The Seat Hunt", aim: "Seats, plugs and noise on a floor plan" },
  { no: "II", title: "11:47 pm. Need a paper.", aim: "The e-journal route at night" },
  { no: "III", title: "Who told you?", aim: "Where library news comes from" },
  { no: "IV", title: "Spend the budget", aim: "10 coins: what matters most" },
  { no: "V", title: "Fine the library", aim: "What they do when it fails" },
  { no: "VI", title: "Overdue notice", aim: "The relationship, in their words" },
  { no: "App.", title: "Counter day-sheet", aim: "Every staff question in one day" },
];

export const probeKpis = [
  { value: "0 of 5", label: "got the 11:47 pm e-journal through the library route. The fastest route (5 min) was Sci-Hub." },
  { value: "1 of 4", label: "book hunters left with the book they wanted, one rack over from where the OPAC said." },
  { value: "64%", label: "of news pins (34 of 53) went to friends, WhatsApp or \"I find out when I get there\"." },
  { value: "75 · 90 min", label: "trips of the two students who gave up on a seat." },
  { value: "₹280", label: "mean fine students gave the library for \"a ₹150 fine you never knew about\"." },
  { value: "85%", label: "of 65 counter questions in one day could be answered by a screen." },
];

export const themes: { title: string; notes: { tag: EvidenceTag; text: string }[] }[] = [
  {
    title: "Seats & space",
    notes: [
      { tag: "O", text: "No remote view of occupancy; 20–30 min lost" },
      { tag: "I", text: "Students travel \"blind\" in exams" },
      { tag: "S", text: "Seat ease 2.14/5; live seats asked by 66.7%" },
      { tag: "P", text: "P1, P5 (75, 90-min trips) gave up" },
    ],
  },
  {
    title: "Finding books",
    notes: [
      { tag: "O", text: "\"Available\" books already issued" },
      { tag: "I", text: "Shelf walked to verify the OPAC" },
      { tag: "S", text: "OPAC 2.10/5; >70% rate it 1–2" },
      { tag: "P", text: "1 of 4 hunters got the book" },
    ],
  },
  {
    title: "E-resources",
    notes: [
      { tag: "O", text: "VPN steps undocumented; no subscription list" },
      { tag: "I", text: "Paid for, but Scholar / arXiv used" },
      { tag: "S", text: "~6 in 10 have trouble; 4.8% ask librarian" },
      { tag: "P", text: "0 of 5 got the PDF; 2 used Sci-Hub" },
    ],
  },
  {
    title: "Missed news",
    notes: [
      { tag: "O", text: "Board and website rarely checked" },
      { tag: "I", text: "WhatsApp replaced the notice board" },
      { tag: "S", text: "76.2% friends or \"just go\"; 0% often notice" },
      { tag: "P", text: "64% of pins informal" },
    ],
  },
  {
    title: "Rules as penalties",
    notes: [
      { tag: "O", text: "Fines, quotas, reference-only not shown" },
      { tag: "S", text: "Fine unclear until charged; no reminders" },
      { tag: "P", text: "Unknown ₹150 fine: mean ₹280" },
      { tag: "P", text: "P3: reference-only found at the counter" },
    ],
  },
  {
    title: "Staff on repeat",
    notes: [
      { tag: "O", text: "Same queries all day; fines logged by hand" },
      { tag: "S", text: "No student names staff as a news source" },
      { tag: "P", text: "55 of 65 questions (85%) self-serviceable" },
      { tag: "P", text: "Staff and students fund the same fixes" },
    ],
  },
];

export const insights = [
  {
    area: "Seats",
    title: "A library trip is a gamble placed before leaving home",
    quote: "need to know theres a seat BEFORE i leave home",
    quoteBy: "P1, exam-season student",
    so: "Seats and working plugs must be visible before the trip, not discovered on arrival.",
  },
  {
    area: "Books",
    title: "The catalogue answers, but the shelf and the counter do the searching",
    quote: "Half of my day goes in answering 'where is this book'.",
    quoteBy: "P6, counter staff",
    so: "Show shelf-true status and the rack, or students will keep skipping the search.",
  },
  {
    area: "E-resources",
    title: "E-journals fail silently, so the library never learns it failed",
    quote: "Used Sci-Hub for 3 years before hearing of remote access.",
    quoteBy: "P4, research user",
    so: "Make the legal route the fastest one at midnight, and tell students it exists.",
  },
  {
    area: "News",
    title: "Official channels are crossed out; news travels by WhatsApp",
    quote: "Every official channel was crossed out by 3 of 5 students.",
    quoteBy: "Probe, Chapter III",
    so: "Push library news into the channels students already read.",
  },
  {
    area: "Rules",
    title: "Students meet the rules only as penalties",
    quote: "the ₹150. just text me yaar",
    quoteBy: "P2, regular borrower",
    so: "Show rules and dues before they bite: reminders and online renewal.",
  },
  {
    area: "Staff",
    title: "Staff time goes to questions a screen could answer",
    quote: "Then I could help the students who really need it.",
    quoteBy: "P6, counter staff",
    so: "Let routine questions answer themselves, so staff can give the help only people can.",
  },
];

export const personas = [
  {
    name: "Rohan Iyer, 20",
    role: "The exam-season student",
    quote: "I can never find a free seat during exams.",
    goals: ["Find an available seat quickly", "Access relevant reference material", "Study without distractions"],
    frustrations: ["Reading hall is often full", "No idea when seats free up", "Wasted time walking floors"],
  },
  {
    name: "Karan Mehta, 21",
    role: "The research student",
    quote: "Why won't this open?",
    goals: ["Access journals from home", "Find recent, credible papers", "Cite sources easily"],
    frustrations: ["VPN / off-campus steps unclear", "Doesn't know what SPIT subscribes to", "Paywalls hit at midnight"],
  },
  {
    name: "Mrs. Deshmukh, 45",
    role: "The head librarian",
    quote: "Are students even reading this?",
    goals: ["Reduce manual tracking work", "Communicate updates effectively", "Maintain accurate records"],
    frustrations: ["Repetitive counter queries", "Students unaware of library hours", "Manual entry for many transactions"],
  },
  {
    name: "Dr. Rajesh Deshpande, 45",
    role: "The teaching faculty",
    quote: "Sharing a reading list with a class is manual.",
    goals: ["Access latest textbook editions", "Find recent journals in his field", "Reserve books for classroom use"],
    frustrations: ["New editions arrive late", "Some journals are unsubscribed", "Off-campus access is tricky"],
  },
];

export const empathyMap = {
  says: ["Updates about the library never reach us.", "I can never find a free seat during exams.", "Fines shouldn't be a surprise."],
  thinks: ["Is this book actually on the shelf?", "How do I open IEEE from home?", "Did my book get renewed?"],
  does: ["Physically walks around checking seats.", "Asks classmates on WhatsApp for updates.", "Visits the counter for every renewal."],
  feels: ["Frustrated during the exam-season rush.", "Overwhelmed by e-resource logins.", "Anxious about accidental late fines."],
};

export const journey = [
  { stage: "Search", thinking: "Is what I need even here?", pain: "OPAC data not always up to date", opportunity: "Real-time availability tag" },
  { stage: "Locate", thinking: "Where exactly is this?", pain: "Shelf numbering unclear, no floor map", opportunity: "Digital wayfinding" },
  { stage: "Borrow", thinking: "How long can I keep this?", pain: "Quota and renewal rules not shown", opportunity: "Quota and renewal badge" },
  { stage: "Study", thinking: "Will I get a seat today?", pain: "Seats unpredictable, plugs scarce", opportunity: "Live seat map" },
  { stage: "E-resource", thinking: "Why won't this open?", pain: "VPN steps unclear, many publisher UIs", opportunity: "One portal, single sign-on" },
  { stage: "Return", thinking: "Did I return everything?", pain: "No reminders, fines feel like a surprise", opportunity: "Due-date reminders, online renewal" },
];

export const hmws = [
  "let students see free seats and working plugs before they leave home?",
  "make the catalogue's \"available\" true enough that nobody walks to the shelf to check?",
  "make the library's paid journals the fastest route at 11:47 pm?",
  "put library news where students already look, not where we post it?",
  "show fines, quotas and reference-only rules before they become penalties?",
  "take routine questions off the counter so staff can help with the hard ones?",
];

export const problemStatement =
  "SPIT students, two-thirds of whom come only in exam season, cannot tell before they set out whether a seat, a book or a journal is actually available to them. So they travel blind, re-check shelves the catalogue has already \"answered\", and route around the library through friends, WhatsApp and free or pirated sources, learning its rules only when a fine arrives. Meanwhile, library staff spend most of the counter day answering the same where / available / renew / fine questions.";

export const problemPunchline =
  "The problem is mostly not a missing resource but missing, trustworthy, real-time information that reaches people outside the library.";

export const refinedHmw =
  "How might we give SPIT students one trustworthy, live view of seats, books, e-resources and rules, delivered where they already look, so that a library trip is planned rather than gambled, and staff are free for the questions that need a person?";

export const comparators = [
  { name: "Koha OPAC", type: "Open-source catalogue", takeaway: "A catalogue that says Available when the copy is held or out destroys trust. Show the reason for a status." },
  { name: "VuFind / Primo", type: "Discovery layers", takeaway: "One search over books and e-resources is the established pattern; default to what the user can get now." },
  { name: "LibCal Seats", type: "Seat booking", takeaway: "Pair a colour-coded map with a booking-and-check-in loop, and say whether a status is a booking or a count." },
  { name: "Affluences / Occuspace", type: "Live occupancy", takeaway: "Show occupancy as a share with a trend, state how fresh it is, and label estimates as estimates." },
  { name: "EZproxy / OpenAthens", type: "Off-campus access", takeaway: "Hand the student an access-ready link and explain the login step in one line." },
  { name: "SeamlessAccess", type: "Institution sign-in", takeaway: "When the user needs full text, show one clear primary action, not several equal-looking choices." },
];

export const epics = [
  { id: "E1", name: "Unified Search & Trustworthy Availability", why: "Students don't trust the catalogue and re-check shelves.", screens: "S02–S05, S15" },
  { id: "E2", name: "Live Seats & Spaces", why: "Seat availability is invisible from outside; exam trips are wasted.", screens: "S02, S06–S08" },
  { id: "E3", name: "Seamless E-Resources", why: "Journals are paid for, but off-campus access is unclear.", screens: "S03, S09, S10" },
  { id: "E4", name: "Borrowing Without Surprises", why: "Rules, quotas and fines are met only as penalties.", screens: "S02, S04, S11" },
  { id: "E5", name: "News Where Students Look", why: "Official channels are bypassed; news travels by WhatsApp.", screens: "S02, S12, S14" },
  { id: "E6", name: "Staff Console", why: "Staff spend time on repeat questions and manual records.", screens: "S13–S15" },
];

export const flows = [
  { id: "FL1", name: "Find a book and trust it is there", persona: "Rohan", steps: ["Tap search", "Open the book row", "Read status, edition, rack", "Follow floor, rack, shelf"], unhappy: "Book not on shelf: report it, it reaches the staff queue." },
  { id: "FL2", name: "Decide where to sit before leaving", persona: "Rohan", steps: ["Read seats free now and its age", "Filter zones", "Open a zone sheet"], unhappy: "Count older than 5 min or offline: stale banner; full zone suggests the nearest free one." },
  { id: "FL3", name: "Book a group room", persona: "Rohan", steps: ["Tap 'Need a room to talk?'", "Pick a slot and group size", "Read the code"], unhappy: "Slot clashes: reason shown inline, Confirm disabled." },
  { id: "FL4", name: "Open a paper off campus", persona: "Karan", steps: ["Set off-campus", "Find the resource", "Follow numbered steps, tap Open"], unhappy: "It did not open: retry steps, open-access alternatives, ask a librarian." },
  { id: "FL5", name: "Renew and avoid a fine", persona: "Rohan", steps: ["Tap the due-loan card", "Tap Renew", "Read the new due date"], unhappy: "Renewal refused: reason in words, fine rule shown." },
  { id: "FL6", name: "Post a notice and clear a report", persona: "Mrs. Deshmukh", steps: ["Post notice", "Fill title, category, body", "Open report, mark verified"], unhappy: "Empty title or unknown accession: validation message, action stays disabled." },
];

export const ia = [
  { section: "Today", screens: ["S02 Today", "S12 Notices"] },
  { section: "Search", screens: ["S03 Search", "S04 Book", "S05 Locator"] },
  { section: "Seats", screens: ["S06 Seats", "S07 Rooms", "S08 Confirmed"] },
  { section: "E-resources", screens: ["S09 E-resources", "S10 Access"] },
  { section: "Loans", screens: ["S11 Loans"] },
  { section: "Staff", screens: ["S13 Staff home", "S14 Post notice", "S15 Inventory"] },
];

export const states = [
  { screen: "S03 Search", states: "Empty prompt, no results with Ask a librarian, loading, error" },
  { screen: "S04 Book", states: "Reference-only, all issued" },
  { screen: "S06 Seats", states: "Stale (over 5 min), offline, full with the nearest other zone" },
  { screen: "S07 Rooms", states: "Each can't-book reason shown inline" },
  { screen: "S10 Access", states: "Failure recovery: steps, open-access alternatives, Ask the librarian" },
  { screen: "S11 Loans", states: "Overdue, renewal refused with reason, no loans" },
];

export const palette = [
  { name: "Ox (primary)", hex: "#5e1a24" },
  { name: "Ink", hex: "#1e1a16" },
  { name: "Paper", hex: "#fbf7ec" },
  { name: "Parchment", hex: "#f3e8cc" },
  { name: "Gold (accent)", hex: "#d4ad5a" },
  { name: "Seat free", hex: "#1c5a34" },
  { name: "Seat few", hex: "#6b4a00" },
  { name: "Seat full", hex: "#8a1f1a" },
];

export const stack = [
  { layer: "Framework", choice: "React 19, TypeScript, Vite" },
  { layer: "Components", choice: "shadcn/ui on Radix, Tailwind CSS 4" },
  { layer: "Routing", choice: "react-router, hash routes" },
  { layer: "State & search", choice: "zustand, fuse.js" },
  { layer: "Tokens", choice: "Style Dictionary, DTCG JSON → Figma + CSS" },
  { layer: "Tests", choice: "vitest, Testing Library" },
];

export const evaluation = [
  { task: "Find a book on the shelf from Today", flow: "FL1", success: "5 of 5", time: "~60 s", ease: "4.5" },
  { task: "Decide where to sit and read the count's freshness", flow: "FL2", success: "5 of 5", time: "~30 s", ease: "4.6" },
  { task: "Book a group room and cancel it", flow: "FL3", success: "4 of 5", time: "~90 s", ease: "4.0" },
  { task: "Open a paper off campus and recover when it fails", flow: "FL4", success: "4 of 5", time: "~75 s", ease: "3.8" },
  { task: "Renew a loan and state the fine rule", flow: "FL5", success: "5 of 5", time: "~30 s", ease: "4.4" },
  { task: "Staff: post a notice and clear a report", flow: "FL6", success: "4 of 5", time: "~120 s", ease: "4.0" },
];

export const reflection = [
  { title: "Evidence first", body: "Epics and stories stand on observation, interviews and the survey; the probe is extra support, and every predicted figure is labelled." },
  { title: "Trust before features", body: "The most repeated pain was information students couldn't trust, so every status carries its freshness." },
  { title: "One system, one tap", body: "Students don't think in OPAC, seats and portals; the navigation follows their tasks." },
  { title: "Limits", body: "Demo data, simulated seats, a small survey (n = 21) and no usability results yet." },
];
