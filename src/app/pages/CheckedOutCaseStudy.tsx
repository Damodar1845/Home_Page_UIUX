import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router";
import * as d from "../data/checkedOut";
import type { EvidenceTag } from "../data/checkedOut";

// ---- Screens (exported from the group's Figma file) ----
const shots = import.meta.glob("../../assets/checked-out/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const img = (name: string) => shots[`../../assets/checked-out/${name}.jpg`];

type Shot = { file: string; id: string; caption: string; wide?: boolean };

const flowShots: { id: string; name: string; shots: Shot[] }[] = [
  {
    id: "FL1",
    name: "Find a book",
    shots: [
      { file: "s02-today", id: "S02", caption: "Today: seats, next due loan, notices" },
      { file: "s03-search", id: "S03", caption: "One search for books and e-resources" },
      { file: "s04-book", id: "S04", caption: "Copies with status, edition and rack" },
      { file: "s05-locator", id: "S05", caption: "Floor, rack and shelf, highlighted" },
    ],
  },
  {
    id: "FL2",
    name: "Pick a seat",
    shots: [
      { file: "s02-today", id: "S02", caption: "Seats free now, with its age" },
      { file: "s06-seats", id: "S06", caption: "Zones filtered by silent, discuss, plug" },
    ],
  },
  {
    id: "FL3",
    name: "Book a room",
    shots: [
      { file: "s06-seats", id: "S06", caption: "Need a room to talk?" },
      { file: "s07-rooms", id: "S07", caption: "Slots explain why they can't be booked" },
      { file: "s08-confirmed", id: "S08", caption: "Booking code and easy cancel" },
    ],
  },
  {
    id: "FL4",
    name: "Open a paper",
    shots: [
      { file: "s09-eresources", id: "S09", caption: "What SPIT subscribes to, and how" },
      { file: "s10-access", id: "S10", caption: "Numbered steps for one legal route" },
    ],
  },
  {
    id: "FL5",
    name: "Renew a loan",
    shots: [
      { file: "s02-today", id: "S02", caption: "Next due loan on Today" },
      { file: "s11-loans", id: "S11", caption: "Quota, renew, refusal reason, fine rule" },
    ],
  },
  {
    id: "FL6",
    name: "Staff console",
    shots: [
      { file: "s13-staff-home", id: "S13", caption: "KPIs and the open reports queue", wide: true },
      { file: "s14-post-notice", id: "S14", caption: "Post a notice with live preview", wide: true },
      { file: "s15-inventory", id: "S15", caption: "Set status and mark verified", wide: true },
    ],
  },
];

const stateShots: Shot[] = [
  { file: "s03-no-results", id: "S03", caption: "No results: ask a librarian" },
  { file: "s06-stale", id: "S06", caption: "Stale count: 9 min old, warned" },
  { file: "s10-failed", id: "S10", caption: "Did not open: recovery path" },
  { file: "s01-sign-in", id: "S01", caption: "Sign in (demo, any ID works)" },
  { file: "s12-notices", id: "S12", caption: "Notices by category, share to WhatsApp" },
];

const kitPages: Shot[] = [
  { file: "kit-cover", id: "Cover", caption: "Borrower's card" },
  { file: "kit-read-me", id: "Intro", caption: "How to read this book" },
  { file: "kit-ch1-seat-hunt", id: "Ch. I", caption: "The Seat Hunt" },
  { file: "kit-ch2-paper", id: "Ch. II", caption: "11:47 pm. Need a paper." },
  { file: "kit-ch3-news", id: "Ch. III", caption: "Who told you?" },
  { file: "kit-ch4-budget", id: "Ch. IV", caption: "Spend the budget" },
  { file: "kit-ch5-fine", id: "Ch. V", caption: "Fine the library" },
  { file: "kit-ch6-overdue", id: "Ch. VI", caption: "Your overdue notice" },
  { file: "kit-day-sheet", id: "Appendix", caption: "Counter day-sheet, for library staff" },
];

const sections = [
  { id: "overview", label: "Overview" },
  { id: "research", label: "Research" },
  { id: "probe", label: "Probe" },
  { id: "synthesis", label: "Synthesis" },
  { id: "define", label: "Define" },
  { id: "problem", label: "Problem" },
  { id: "design", label: "Design" },
  { id: "screens", label: "Screens" },
  { id: "system", label: "Design system" },
  { id: "evaluation", label: "Evaluation" },
];

// ---- Small building blocks in the portfolio's style ----
const tagStyle: Record<EvidenceTag, string> = {
  O: "bg-white text-black",
  I: "bg-[#00d4ff] text-black",
  S: "bg-[#818cf8] text-black",
  P: "bg-[#fbbf24] text-black",
};

function Tag({ t }: { t: EvidenceTag }) {
  return (
    <span
      title={d.evidenceKey[t]}
      className={`inline-flex size-5 shrink-0 items-center justify-center rounded text-[11px] font-bold ${tagStyle[t]}`}
    >
      {t}
    </span>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.2)] rounded-lg ${className}`}>
      {children}
    </div>
  );
}

function Section({ id, eyebrow, title, intro, children }: { id: string; eyebrow: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 mb-24">
      <p className="font-['Inter:Medium',sans-serif] text-[13px] tracking-[2.8px] uppercase text-[#00d4ff] mb-3">{eyebrow}</p>
      <h2 className="font-['Inter:Bold',sans-serif] text-[32px] md:text-[40px] leading-tight text-white mb-4">{title}</h2>
      <div className="h-[2px] w-24 bg-[#05c725] mb-6" />
      {intro && <p className="font-['Inter:Regular',sans-serif] text-[16px] leading-[28px] text-[#ebeaea] max-w-3xl mb-10">{intro}</p>}
      {children}
    </section>
  );
}

function SubHead({ children }: { children: ReactNode }) {
  return <h3 className="font-['Inter:Semi_Bold',sans-serif] text-[22px] text-white mt-14 mb-6">{children}</h3>;
}

function Takeaway({ children }: { children: ReactNode }) {
  return (
    <div className="mt-8 border-l-4 border-[#05c725] bg-[rgba(5,199,37,0.08)] rounded-r-lg px-5 py-4">
      <p className="font-['Inter:Regular',sans-serif] text-[15px] leading-[26px] text-white">
        <span className="font-['Inter:Bold',sans-serif] text-[#05c725] tracking-[2px] uppercase text-[12px] mr-3">Takeaway</span>
        {children}
      </p>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <Card className="p-6">
      <p className="font-['Inter:Bold',sans-serif] text-[34px] leading-none text-[#05c725] mb-3">{value}</p>
      <p className="font-['Inter:Regular',sans-serif] text-[14px] leading-[22px] text-[#ebeaea]">{label}</p>
    </Card>
  );
}

function Bars({ rows, max, unit }: { rows: { label: string; value: number; dim?: boolean }[]; max: number; unit?: string }) {
  return (
    <div className="space-y-3">
      {rows.map((r) => (
        <div key={r.label} className="grid grid-cols-[minmax(0,10rem)_1fr] sm:grid-cols-[13rem_1fr] items-center gap-3">
          <span className="font-['Inter:Regular',sans-serif] text-[13px] text-[#ebeaea] text-right">{r.label}</span>
          <div className="flex items-center gap-2">
            <div
              className={`h-6 rounded ${r.dim ? "bg-[rgba(255,255,255,0.25)]" : "bg-[#05c725]"}`}
              style={{ width: `${(r.value / max) * 100}%`, minWidth: 6 }}
            />
            <span className="font-['Inter:Medium',sans-serif] text-[13px] text-white tabular-nums">
              {r.value}
              {unit}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function Phone({ shot, onOpen }: { shot: Shot; onOpen: (s: Shot) => void }) {
  return (
    <figure className={shot.wide ? "sm:col-span-2" : ""}>
      <button
        type="button"
        onClick={() => onOpen(shot)}
        className={`group block w-full overflow-hidden border border-[rgba(255,255,255,0.2)] hover:border-[#05c725] transition-colors bg-[#111] ${shot.wide ? "rounded-lg" : "rounded-[22px] p-1.5"}`}
        aria-label={`Enlarge ${shot.id}: ${shot.caption}`}
      >
        <img
          src={img(shot.file)}
          alt={`${shot.id}: ${shot.caption}`}
          loading="lazy"
          className={`w-full h-auto group-hover:scale-[1.02] transition-transform duration-300 ${shot.wide ? "" : "rounded-[16px]"}`}
        />
      </button>
      <figcaption className="mt-3 font-['Inter:Regular',sans-serif] text-[13px] leading-[20px] text-[#ebeaea]">
        <span className="font-['Inter:Semi_Bold',sans-serif] text-[#05c725] mr-2">{shot.id}</span>
        {shot.caption}
      </figcaption>
    </figure>
  );
}

function Lightbox({ shot, onClose }: { shot: Shot | null; onClose: () => void }) {
  useEffect(() => {
    if (!shot) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shot, onClose]);
  if (!shot) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={shot.caption}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 md:p-10 cursor-zoom-out"
    >
      <img src={img(shot.file)} alt={shot.caption} className="max-h-[85vh] max-w-full rounded-lg border border-[rgba(255,255,255,0.2)]" />
      <p className="mt-4 text-[14px] text-[#ebeaea]">
        <span className="text-[#05c725] font-['Inter:Semi_Bold',sans-serif] mr-2">{shot.id}</span>
        {shot.caption} · <span className="text-[#8b96a7]">Esc or click to close</span>
      </p>
    </div>
  );
}

const BackArrow = () => (
  <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);

// ---- Page ----
export default function CheckedOutCaseStudy() {
  const [flow, setFlow] = useState(flowShots[0].id);
  const [open, setOpen] = useState<Shot | null>(null);
  const [active, setActive] = useState("overview");

  useEffect(() => {
    window.scrollTo(0, 0);
    const prev = document.title;
    document.title = "Checked Out · UI/UX Case Study | Damodar Kamath";
    return () => {
      document.title = prev;
    };
  }, []);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const currentFlow = flowShots.find((f) => f.id === flow)!;
  const flowInfo = d.flows.find((f) => f.id === flow)!;

  return (
    <div className="bg-black min-h-screen">
      {/* Hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-40 pointer-events-none">
          <div className="absolute left-1/4 top-10 size-72 md:size-96 rounded-full blur-[80px] bg-[rgba(0,212,255,0.12)]" />
          <div className="absolute right-1/4 top-1/3 size-64 md:size-80 rounded-full blur-[80px] bg-[rgba(5,199,37,0.12)]" />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 md:px-16 pt-8 md:pt-16 pb-16">
          <Link to="/page2" className="inline-flex items-center gap-2 text-[#05c725] hover:text-white transition-colors mb-12">
            <BackArrow />
            <span className="font-['Inter:Medium',sans-serif] text-lg">Back to Projects</span>
          </Link>

          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
            <div>
              <p className="font-['Inter:Medium',sans-serif] text-[13px] tracking-[2.8px] uppercase text-[#00d4ff] mb-4">
                UI/UX Case Study · Group project
              </p>
              <h1 className="font-['Inter:Bold',sans-serif] text-[52px] md:text-[72px] leading-[1.05] text-white mb-6">
                Checked{" "}
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #05c725 0%, #00d4ff 100%)" }}>
                  Out
                </span>
              </h1>
              <p className="font-['Inter:Regular',sans-serif] text-[18px] md:text-[20px] leading-[32px] text-[#ebeaea] mb-8 max-w-xl">
                One library app for SPIT: book search with trustworthy availability, live seats, off-campus e-resources
                and a staff side. From a library walk-through to a working front end.
              </p>
              <div className="flex flex-wrap gap-2">
                {d.tags.map((t) => (
                  <span key={t} className="px-3 py-1 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.3)] rounded-full text-[12px] text-[#05c725]">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative flex justify-center lg:justify-end">
              <div className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(5,199,37,0.18),transparent_65%)]" />
              <img
                src={img("s02-today")}
                alt="Checked Out app, Today screen"
                className="relative w-52 md:w-60 rounded-[28px] border-[6px] border-[#1a1a1a] shadow-[0_0_60px_rgba(0,212,255,0.15)] -rotate-3"
              />
              <img
                src={img("s04-book")}
                alt="Checked Out app, Book screen"
                className="relative w-44 md:w-52 rounded-[24px] border-[6px] border-[#1a1a1a] shadow-[0_0_60px_rgba(5,199,37,0.15)] rotate-3 -ml-14 mt-16"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
            {d.meta.map((m) => (
              <Card key={m.label} className="p-5">
                <p className="font-['Inter:Medium',sans-serif] text-[12px] tracking-[2px] uppercase text-[#8b96a7] mb-2">{m.label}</p>
                <p className="font-['Inter:Semi_Bold',sans-serif] text-[15px] leading-[22px] text-white">{m.value}</p>
              </Card>
            ))}
          </div>
        </div>
      </header>

      {/* Sticky section nav */}
      <nav className="sticky top-0 z-40 bg-black/85 backdrop-blur border-y border-[rgba(0,212,255,0.12)]">
        <div className="max-w-6xl mx-auto px-6 md:px-16 flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`shrink-0 px-4 py-1.5 rounded-full text-[13px] font-['Inter:Medium',sans-serif] border transition-colors ${
                active === s.id
                  ? "bg-[#05c725] text-black border-[#05c725]"
                  : "text-[#05c725] border-[rgba(255,255,255,0.2)] hover:border-[#05c725]"
              }`}
            >
              {s.label}
            </a>
          ))}
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 md:px-16 pt-20 pb-16">
        {/* Overview */}
        <Section
          id="overview"
          eyebrow="00 · Overview"
          title="The library isn't short of resources; it is short of answers"
          intro="We set out to understand how SPIT students and library staff experience finding books, seats and e-resources and staying informed, and at which moments the library feels supportive and at which it feels frustrating. We studied the frictions and workarounds first; the problem had to come from the data."
        >
          <div className="grid md:grid-cols-3 gap-6">
            {d.principles.map((p) => (
              <Card key={p.name} className="p-6">
                <p className="font-['Inter:Medium',sans-serif] text-[12px] tracking-[2px] uppercase text-[#8b96a7] mb-2">Principle</p>
                <h3 className="font-['Inter:Bold',sans-serif] text-[22px] text-white mb-2">{p.name}</h3>
                <p className="font-['Inter:Regular',sans-serif] text-[15px] leading-[24px] text-[#05c725]">{p.body}</p>
              </Card>
            ))}
          </div>

          <SubHead>How the work moved</SubHead>
          <ol className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {d.process.map((p, i) => (
              <li key={p.step} className="relative">
                <Card className="p-4 h-full">
                  <span className="inline-flex size-7 items-center justify-center rounded-full bg-[#05c725] text-black text-[13px] font-bold mb-3">{i + 1}</span>
                  <p className="font-['Inter:Semi_Bold',sans-serif] text-[15px] text-white mb-1">{p.step}</p>
                  <p className="font-['Inter:Regular',sans-serif] text-[12px] leading-[18px] text-[#8b96a7]">{p.detail}</p>
                </Card>
              </li>
            ))}
          </ol>
        </Section>

        {/* Research */}
        <Section
          id="research"
          eyebrow="01 · Research"
          title="Watch, ask, count, then hand over the pen"
          intro="Four methods in two directions, students and staff. Each covers a blind spot the one before it left, and a theme counts only when two or more methods show it."
        >
          <div className="flex flex-wrap gap-4 mb-8">
            {(Object.keys(d.evidenceKey) as EvidenceTag[]).map((t) => (
              <span key={t} className="inline-flex items-center gap-2 text-[13px] text-[#ebeaea]">
                <Tag t={t} /> {d.evidenceKey[t]}
              </span>
            ))}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {d.methods.map((m) => (
              <Card key={m.name} className="p-6 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <Tag t={m.tag} />
                  <h3 className="font-['Inter:Semi_Bold',sans-serif] text-[17px] text-white">{m.name}</h3>
                </div>
                <p className="font-['Inter:Bold',sans-serif] text-[30px] text-[#05c725] mb-3">{m.count}</p>
                <p className="font-['Inter:Regular',sans-serif] text-[14px] leading-[22px] text-[#ebeaea] mb-5 flex-1">{m.body}</p>
                <div className="border-t border-[rgba(255,255,255,0.15)] pt-4 text-[13px] leading-[20px] space-y-1">
                  <p className="text-[#ebeaea]"><span className="text-white font-['Inter:Semi_Bold',sans-serif]">Gives:</span> {m.gives}</p>
                  <p className="text-[#8b96a7]"><span className="text-white font-['Inter:Semi_Bold',sans-serif]">Misses:</span> {m.misses}</p>
                </div>
              </Card>
            ))}
          </div>

          <SubHead>Survey: two in three students feel it, not just a few</SubHead>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {d.surveyKpis.map((k) => (
              <Stat key={k.value} {...k} />
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mt-6">
            <Card className="p-6 md:p-8">
              <p className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-white mb-1">When e-resources fail, students…</p>
              <p className="text-[13px] text-[#8b96a7] mb-6">% of 21 respondents, most common workaround</p>
              <Bars
                rows={d.eResourceWorkarounds.map((r) => ({ ...r, dim: r.label === "Ask the librarian" }))}
                max={40}
                unit="%"
              />
            </Card>
            <Card className="p-6 md:p-8">
              <p className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-white mb-1">Top asks from students</p>
              <p className="text-[13px] text-[#8b96a7] mb-6">% of 21 respondents</p>
              <Bars
                rows={[
                  { label: "Live seat availability", value: 66.7 },
                  { label: "Better book search", value: 66.7 },
                  { label: "Easier e-resource access", value: 61.9 },
                  { label: "More charging points", value: 33.3, dim: true },
                  { label: "New-arrival notifications", value: 33.3, dim: true },
                  { label: "Silent zone enforcement", value: 28.6, dim: true },
                ]}
                max={80}
                unit="%"
              />
            </Card>
          </div>
          <Takeaway>
            The three loudest asks are all about <span className="text-[#05c725]">knowing what is available</span>, and when access fails, only 1 in 21 students turns to the librarian.
          </Takeaway>

          <SubHead>Who we learned from</SubHead>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6">
              <p className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-white mb-4 flex items-center gap-2"><Tag t="O" /> On the floor</p>
              <ul className="space-y-3 text-[14px] leading-[22px] text-[#ebeaea]">
                <li>→ OPAC "Available" isn't always true: students walk to the shelf and find the book already issued.</li>
                <li>→ No way to see seats from outside: in exam weeks a wasted trip costs 20–30 min.</li>
                <li>→ Reference-only status, fines and quotas surface only at the counter.</li>
                <li>→ Off-campus journals need an undocumented VPN, and there's no list of subscriptions.</li>
              </ul>
            </Card>
            <Card className="p-6">
              <p className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-white mb-4 flex items-center gap-2"><Tag t="I" /> In their words</p>
              <ul className="space-y-3 text-[14px] leading-[22px] text-[#ebeaea]">
                <li>→ Seat availability is invisible from outside; students travel "blind".</li>
                <li>→ E-resources are paid for but underused; Scholar and arXiv win.</li>
                <li>→ The catalogue isn't trusted; the shelf is the real search.</li>
                <li>→ WhatsApp has replaced the notice board.</li>
              </ul>
            </Card>
          </div>

          <SubHead>Secondary research: how comparable systems do it</SubHead>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {d.comparators.map((c) => (
              <Card key={c.name} className="p-6">
                <p className="font-['Inter:Medium',sans-serif] text-[12px] tracking-[2px] uppercase text-[#8b96a7] mb-1">{c.type}</p>
                <h4 className="font-['Inter:Semi_Bold',sans-serif] text-[18px] text-white mb-3">{c.name}</h4>
                <p className="font-['Inter:Regular',sans-serif] text-[14px] leading-[22px] text-[#05c725]">{c.takeaway}</p>
              </Card>
            ))}
          </div>
        </Section>

        {/* Probe */}
        <Section
          id="probe"
          eyebrow="01 · Cultural probe"
          title="An old library book, filled in alone"
          intro="We designed the probe as a short library book with six chapters and a staff appendix. Participants only draw, write, circle and colour, with no interviewer present. Five students and one counter staff member filled it in during exam-prep week."
        >
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x [scrollbar-width:thin]">
            {kitPages.map((k) => (
              <figure key={k.file} className="snap-start shrink-0 w-44 md:w-52">
                <button
                  type="button"
                  onClick={() => setOpen(k)}
                  className="block w-full rounded-lg overflow-hidden border border-[rgba(255,255,255,0.2)] hover:border-[#05c725] transition-colors"
                  aria-label={`Enlarge probe kit page: ${k.caption}`}
                >
                  <img src={img(k.file)} alt={`Probe kit, ${k.id}: ${k.caption}`} loading="lazy" className="w-full h-auto" />
                </button>
                <figcaption className="mt-2 text-[12px] text-[#ebeaea]">
                  <span className="text-[#00d4ff] mr-1">{k.id}</span>
                  {k.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {d.probeChapters.map((c) => (
              <Card key={c.title} className="p-4">
                <p className="font-['Inter:Bold',sans-serif] text-[13px] text-[#00d4ff] mb-1">Ch. {c.no}</p>
                <p className="font-['Inter:Semi_Bold',sans-serif] text-[15px] text-white mb-1">{c.title}</p>
                <p className="text-[13px] leading-[19px] text-[#8b96a7]">{c.aim}</p>
              </Card>
            ))}
          </div>

          <SubHead>Left alone with the kit, people showed the workarounds</SubHead>
          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {d.probeKpis.map((k) => (
                <Stat key={k.value} {...k} />
              ))}
            </div>
            <Card className="p-6 md:p-8">
              <p className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-white mb-1">Staff counter day-sheet: 65 questions, one weekday</p>
              <p className="text-[13px] text-[#8b96a7] mb-6">
                <span className="inline-block size-3 rounded-sm bg-[#05c725] align-middle mr-1" /> a screen could answer it (55 of 65, 85%)
              </p>
              <Bars rows={d.counterQuestions.map((q) => ({ label: q.label, value: q.value, dim: !q.screen }))} max={16} />
            </Card>
          </div>
          <Takeaway>
            The probe confirms the survey and adds the cost: students route around the library, and{" "}
            <span className="text-[#05c725]">the library never hears about it</span>. Only 3 of 65 counter questions were about e-journals.
          </Takeaway>
        </Section>

        {/* Synthesis */}
        <Section
          id="synthesis"
          eyebrow="02 · Synthesis"
          title="Six themes, each held up by at least two methods"
          intro="We clustered notes from all four methods by topic, then wrote each insight with its evidence and a 'so' line on what it means for the design."
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {d.themes.map((t) => (
              <Card key={t.title} className="p-6">
                <h4 className="font-['Inter:Semi_Bold',sans-serif] text-[18px] text-white mb-4 pb-3 border-b border-[rgba(255,255,255,0.15)]">{t.title}</h4>
                <ul className="space-y-3">
                  {t.notes.map((n, i) => (
                    <li key={i} className="flex gap-3 text-[14px] leading-[21px] text-[#ebeaea]">
                      <Tag t={n.tag} />
                      <span>{n.text}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <SubHead>Six insights</SubHead>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {d.insights.map((ins, i) => (
              <Card key={ins.title} className="p-6 flex flex-col">
                <p className="font-['Inter:Medium',sans-serif] text-[12px] tracking-[2px] uppercase text-[#00d4ff] mb-2">
                  Insight {i + 1} · {ins.area}
                </p>
                <h4 className="font-['Inter:Semi_Bold',sans-serif] text-[18px] leading-[26px] text-white mb-4">{ins.title}</h4>
                <blockquote className="border-l-2 border-[rgba(255,255,255,0.3)] pl-4 mb-5 flex-1">
                  <p className="font-['Inter:Regular',sans-serif] italic text-[14px] leading-[22px] text-[#ebeaea]">"{ins.quote}"</p>
                  <p className="text-[12px] text-[#8b96a7] mt-1">— {ins.quoteBy}</p>
                </blockquote>
                <p className="bg-[rgba(5,199,37,0.1)] border border-[rgba(5,199,37,0.3)] rounded-md px-4 py-3 text-[14px] leading-[22px] text-[#05c725]">
                  <span className="font-['Inter:Bold',sans-serif] uppercase text-[12px] tracking-[1.5px] mr-2">So</span>
                  {ins.so}
                </p>
              </Card>
            ))}
          </div>
          <Takeaway>In every case the resource exists. What fails is knowing, from outside, whether you can get it.</Takeaway>
        </Section>

        {/* Define */}
        <Section
          id="define"
          eyebrow="02 · Define"
          title="Who we design for"
          intro="Composite personas from our first-phase research: named, but not real individuals. Their journeys show where the library hurts at each stage."
        >
          <div className="grid md:grid-cols-2 gap-6">
            {d.personas.map((p) => (
              <Card key={p.name} className="p-6 md:p-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="size-14 rounded-full bg-gradient-to-br from-[#05c725] to-[#00d4ff] flex items-center justify-center text-black font-['Inter:Bold',sans-serif] text-[18px]">
                    {p.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </div>
                  <div>
                    <h4 className="font-['Inter:Semi_Bold',sans-serif] text-[18px] text-white">{p.name}</h4>
                    <p className="text-[14px] text-[#00d4ff]">{p.role}</p>
                  </div>
                </div>
                <p className="italic text-[15px] text-white mb-5">"{p.quote}"</p>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <p className="font-['Inter:Medium',sans-serif] text-[12px] tracking-[2px] uppercase text-[#8b96a7] mb-2">Goals</p>
                    <ul className="space-y-2">
                      {p.goals.map((g) => (
                        <li key={g} className="flex items-start gap-2 text-[14px] text-[#05c725]">
                          <span className="size-2 rounded-full bg-[#05c725] mt-2 shrink-0" />
                          {g}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-['Inter:Medium',sans-serif] text-[12px] tracking-[2px] uppercase text-[#8b96a7] mb-2">Frustrations</p>
                    <ul className="space-y-2">
                      {p.frustrations.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-[14px] text-[#ebeaea]">
                          <span className="size-2 rounded-full bg-[#f87171] mt-2 shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <SubHead>Empathy map</SubHead>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(["says", "thinks", "does", "feels"] as const).map((k) => (
              <Card key={k} className="p-6">
                <p className="font-['Inter:Bold',sans-serif] text-[14px] tracking-[2px] uppercase text-[#05c725] mb-4">{k}</p>
                <ul className="space-y-3">
                  {d.empathyMap[k].map((x) => (
                    <li key={x} className="text-[14px] leading-[22px] text-[#ebeaea]">"{x}"</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <SubHead>Student journey</SubHead>
          <div className="overflow-x-auto">
            <div className="grid grid-cols-6 gap-3 min-w-[900px]">
              {d.journey.map((j, i) => (
                <Card key={j.stage} className="p-4 flex flex-col">
                  <p className="font-['Inter:Bold',sans-serif] text-[12px] text-[#00d4ff] mb-1">{String(i + 1).padStart(2, "0")}</p>
                  <p className="font-['Inter:Semi_Bold',sans-serif] text-[16px] text-white mb-3">{j.stage}</p>
                  <p className="italic text-[13px] leading-[19px] text-white mb-3">"{j.thinking}"</p>
                  <p className="text-[13px] leading-[19px] text-[#f87171] mb-3 flex-1">{j.pain}</p>
                  <p className="text-[13px] leading-[19px] text-[#05c725] border-t border-[rgba(255,255,255,0.15)] pt-3">→ {j.opportunity}</p>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* Problem */}
        <Section id="problem" eyebrow="02 · Problem statement" title="From six sharp questions to one problem">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {d.hmws.map((h, i) => (
              <Card key={h} className="p-5">
                <p className="text-[12px] font-['Inter:Medium',sans-serif] tracking-[2px] uppercase text-[#8b96a7] mb-2">HMW {i + 1}</p>
                <p className="text-[16px] leading-[25px] text-white">
                  <span className="text-[#05c725] font-['Inter:Semi_Bold',sans-serif]">How might we</span> {h}
                </p>
              </Card>
            ))}
          </div>

          <div className="relative rounded-lg border border-[rgba(5,199,37,0.4)] bg-gradient-to-br from-[rgba(5,199,37,0.12)] to-[rgba(0,212,255,0.06)] p-8 md:p-12">
            <p className="font-['Inter:Medium',sans-serif] text-[12px] tracking-[2.8px] uppercase text-[#05c725] mb-5">Problem statement</p>
            <p className="font-['Inter:Regular',sans-serif] text-[17px] md:text-[19px] leading-[32px] text-[#ebeaea] mb-6">{d.problemStatement}</p>
            <p className="font-['Inter:Bold',sans-serif] text-[22px] md:text-[26px] leading-[36px] text-white">{d.problemPunchline}</p>
          </div>

          <Card className="p-6 md:p-8 mt-6">
            <p className="font-['Inter:Medium',sans-serif] text-[12px] tracking-[2.8px] uppercase text-[#00d4ff] mb-3">Refined HMW: the question we design for</p>
            <p className="italic text-[17px] leading-[30px] text-white">{d.refinedHmw}</p>
          </Card>
        </Section>

        {/* Design */}
        <Section
          id="design"
          eyebrow="03 · Design"
          title="Why one app, not four fixes"
          intro="Each pain point sits in a different system today, but students feel one library. We turned the four directions into six epics, wrote stories with acceptance criteria, and mapped six flows, each with its unhappy path designed too."
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {d.epics.map((e) => (
              <Card key={e.id} className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="size-9 rounded-full bg-[#05c725] text-black flex items-center justify-center font-['Inter:Bold',sans-serif] text-[13px]">{e.id}</span>
                  <h4 className="font-['Inter:Semi_Bold',sans-serif] text-[16px] leading-[22px] text-white">{e.name}</h4>
                </div>
                <p className="text-[14px] leading-[22px] text-[#ebeaea] mb-3">{e.why}</p>
                <p className="text-[12px] text-[#8b96a7]">Screens · {e.screens}</p>
              </Card>
            ))}
          </div>

          <SubHead>Information architecture</SubHead>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {d.ia.map((s) => (
              <div key={s.section}>
                <div className="bg-[#05c725] text-black rounded-t-lg px-4 py-2 font-['Inter:Semi_Bold',sans-serif] text-[14px]">{s.section}</div>
                <div className="border border-t-0 border-[rgba(255,255,255,0.2)] rounded-b-lg p-3 space-y-2">
                  {s.screens.map((x) => (
                    <p key={x} className="text-[13px] text-[#ebeaea] bg-[rgba(255,255,255,0.05)] rounded px-2 py-1.5">{x}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <SubHead>Six user flows</SubHead>
          <div className="grid md:grid-cols-2 gap-6">
            {d.flows.map((f) => (
              <Card key={f.id} className="p-6">
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <h4 className="font-['Inter:Semi_Bold',sans-serif] text-[17px] text-white">
                    <span className="text-[#05c725] mr-2">{f.id}</span>
                    {f.name}
                  </h4>
                  <span className="text-[12px] text-[#8b96a7] shrink-0">{f.persona}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {f.steps.map((s, i) => (
                    <span key={s} className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-[12px] bg-[rgba(5,199,37,0.12)] border border-[rgba(5,199,37,0.4)] text-[#05c725]">{s}</span>
                      {i < f.steps.length - 1 && <span className="text-[#8b96a7]">→</span>}
                    </span>
                  ))}
                </div>
                <p className="text-[13px] leading-[20px] text-[#ebeaea]">
                  <span className="text-[#f87171] font-['Inter:Semi_Bold',sans-serif] mr-1">Unhappy path:</span>
                  {f.unhappy}
                </p>
              </Card>
            ))}
          </div>
        </Section>

        {/* Screens */}
        <Section
          id="screens"
          eyebrow="03 · Hi-fi screens"
          title="The screens, flow by flow"
          intro="Mobile at 390 × 844 for students and desktop at 1280 × 800 for staff, designed in Figma. Pick a flow to walk through it, and tap any screen to enlarge it."
        >
          <div role="tablist" className="flex flex-wrap gap-2 mb-6">
            {flowShots.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={flow === f.id}
                onClick={() => setFlow(f.id)}
                className={`px-4 py-2 rounded-full text-[14px] font-['Inter:Medium',sans-serif] border transition-colors ${
                  flow === f.id ? "bg-[#05c725] text-black border-[#05c725]" : "text-[#05c725] border-[rgba(255,255,255,0.3)] hover:border-[#05c725]"
                }`}
              >
                {f.id} · {f.name}
              </button>
            ))}
          </div>
          <p className="text-[15px] text-[#ebeaea] mb-8">
            <span className="text-white font-['Inter:Semi_Bold',sans-serif]">{flowInfo.name}.</span> Persona: {flowInfo.persona}.
          </p>
          <div className={`grid gap-6 ${currentFlow.shots[0].wide ? "sm:grid-cols-2" : "grid-cols-2 md:grid-cols-4"}`}>
            {currentFlow.shots.map((s) => (
              <Phone key={s.file + flow} shot={s} onOpen={setOpen} />
            ))}
          </div>

          <SubHead>The unhappy states, designed</SubHead>
          <p className="text-[15px] leading-[26px] text-[#ebeaea] mb-8 max-w-3xl">
            Empty, stale, failed and error states are frames, not afterthoughts. A status is never shown by colour alone: every state has an icon and text.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {stateShots.map((s) => (
              <Phone key={s.file} shot={s} onOpen={setOpen} />
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-4 mt-10">
            {d.states.map((s) => (
              <div key={s.screen} className="flex gap-4 p-4 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.2)] rounded-lg">
                <span className="font-['Inter:Semi_Bold',sans-serif] text-[14px] text-[#05c725] shrink-0 w-24">{s.screen}</span>
                <span className="text-[14px] leading-[21px] text-[#ebeaea]">{s.states}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* Design system */}
        <Section
          id="system"
          eyebrow="03 · Design system"
          title="An old library book, as a UI kit"
          intro="Ox red for primary, paper neutrals and a gold accent, with Geist for text and EB Garamond for titles. A themed Obra shadcn/ui kit carries custom components, and one DTCG token file feeds both the Figma variables and the CSS."
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 mb-10">
            {d.palette.map((c) => (
              <div key={c.hex}>
                <div className="h-20 rounded-lg border border-[rgba(255,255,255,0.2)]" style={{ background: c.hex }} />
                <p className="mt-2 text-[13px] text-white">{c.name}</p>
                <p className="text-[12px] text-[#8b96a7] font-mono">{c.hex}</p>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <button type="button" onClick={() => setOpen({ file: "foundations-1", id: "Kit", caption: "Foundations: colour", wide: true })} className="rounded-lg overflow-hidden border border-[rgba(255,255,255,0.2)] hover:border-[#05c725] transition-colors">
              <img src={img("foundations-1")} alt="Foundations: colour tokens" loading="lazy" className="w-full h-auto" />
            </button>
            <button type="button" onClick={() => setOpen({ file: "foundations-2", id: "Kit", caption: "Foundations: seats, type, space and radius", wide: true })} className="rounded-lg overflow-hidden border border-[rgba(255,255,255,0.2)] hover:border-[#05c725] transition-colors">
              <img src={img("foundations-2")} alt="Foundations: type, space and radius" loading="lazy" className="w-full h-auto" />
            </button>
          </div>

          <SubHead>Tokens to code, and the build</SubHead>
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-2 text-[13px]">
                {["DTCG JSON", "Style Dictionary", "tokens.css + Figma variables", "shadcn components"].map((s, i, a) => (
                  <span key={s} className="flex items-center gap-2">
                    <span className="px-3 py-1.5 rounded-md bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.35)] text-[#00d4ff]">{s}</span>
                    {i < a.length - 1 && <span className="text-[#8b96a7]">→</span>}
                  </span>
                ))}
              </div>
              <p className="text-[14px] leading-[22px] text-[#ebeaea] mt-5">
                Change a token once and both Figma and the code follow; a read-back step compares the Figma variables with the JSON to catch drift.
              </p>
            </Card>
            <Card className="p-6 md:p-8">
              <div className="space-y-2">
                {d.stack.map((s) => (
                  <p key={s.layer} className="text-[14px] text-white flex items-center">
                    <span className="size-2 rounded-full bg-[#05c725] mr-3 shrink-0" />
                    <span className="text-[#8b96a7] w-32 shrink-0">{s.layer}</span>
                    {s.choice}
                  </p>
                ))}
              </div>
            </Card>
          </div>
        </Section>

        {/* Evaluation */}
        <Section
          id="evaluation"
          eyebrow="04 · Evaluation & reflection"
          title="Planned usability test"
          intro="We haven't run the test yet. Every figure below is our prediction for five participants, and each will be replaced by the measured value once the sessions happen."
        >
          <Card className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-[rgba(255,255,255,0.2)] text-[12px] tracking-[1.5px] uppercase text-[#8b96a7]">
                  <th className="p-4 font-['Inter:Medium',sans-serif]">Task</th>
                  <th className="p-4 font-['Inter:Medium',sans-serif]">Flow</th>
                  <th className="p-4 font-['Inter:Medium',sans-serif]">Success</th>
                  <th className="p-4 font-['Inter:Medium',sans-serif]">Time</th>
                  <th className="p-4 font-['Inter:Medium',sans-serif]">Ease /5</th>
                </tr>
              </thead>
              <tbody>
                {d.evaluation.map((e) => (
                  <tr key={e.flow} className="border-b border-[rgba(255,255,255,0.08)] last:border-0 text-[14px]">
                    <td className="p-4 text-white">{e.task}</td>
                    <td className="p-4 text-[#05c725] font-['Inter:Semi_Bold',sans-serif]">{e.flow}</td>
                    <td className="p-4 text-[#ebeaea] tabular-nums">{e.success}</td>
                    <td className="p-4 text-[#ebeaea] tabular-nums">{e.time}</td>
                    <td className="p-4 text-[#ebeaea] tabular-nums">{e.ease}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          <p className="text-[13px] text-[#8b96a7] mt-3">
            Measures: task success without help, time on task, errors and wrong taps, a post-task ease rating (the survey's 1–5 scale), and comments in the participant's words.
          </p>

          <SubHead>What we'd carry forward</SubHead>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {d.reflection.map((r) => (
              <Card key={r.title} className="p-6">
                <h4 className="font-['Inter:Semi_Bold',sans-serif] text-[17px] text-white mb-3">{r.title}</h4>
                <p className="text-[14px] leading-[22px] text-[#05c725]">{r.body}</p>
              </Card>
            ))}
          </div>

          <SubHead>Team</SubHead>
          <Card className="p-6 md:p-8">
            <div className="flex flex-wrap gap-3 mb-4">
              {d.team.map((t) => (
                <span key={t} className="px-4 py-2 rounded-full bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.3)] text-[14px] text-[#05c725]">{t}</span>
              ))}
            </div>
            <p className="text-[14px] leading-[22px] text-[#ebeaea]">
              Group 5, UI/UX Design at Sardar Patel Institute of Technology, under Prof. Rashmi Malik. All five members contributed equally across the research, the design and the front end.
            </p>
          </Card>
        </Section>

        <div className="mt-8 text-center">
          <Link
            to="/page2"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#05c725] text-black rounded-full font-['Inter:Semi_Bold',sans-serif] text-[16px] hover:bg-white transition-colors"
          >
            <BackArrow />
            Back to All Projects
          </Link>
        </div>
      </main>

      <Lightbox shot={open} onClose={() => setOpen(null)} />
    </div>
  );
}
