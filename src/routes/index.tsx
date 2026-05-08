import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronRight,
  Compass,
  Eye,
  Hammer,
  MessageSquare,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Manifesto,
})

const SECTIONS = [
  { id: 'identity', label: '01 Identity' },
  { id: 'philosophy', label: '02 Philosophy' },
  { id: 'ai', label: '03 AI' },
  { id: 'reform', label: '04 Reform' },
  { id: 'reality', label: '05 Reality' },
  { id: 'student', label: '06 Student' },
  { id: 'differentiation', label: '07 Redesign' },
  { id: 'shift', label: '08 Shift' },
  { id: 'subversion', label: '09 Subvert' },
  { id: 'portfolio', label: '10 Portfolio' },
  { id: 'practice', label: '11 Practice' },
  { id: 'workflow', label: '12 Workflow' },
  { id: 'curriculum', label: '13 Curriculum' },
  { id: 'literacy', label: '14 Literacy' },
  { id: 'voice', label: '15 Voice' },
] as const

function Manifesto() {
  return (
    <div className="bg-[#fbf7ef] text-stone-900 selection:bg-amber-200 selection:text-stone-900">
      <SectionNav />
      <Hero />
      <Philosophy />
      <AISection />
      <BottomUp />
      <Reality />
      <StudentCentred />
      <TrueDifferentiation />
      <DigitalShift />
      <Subversion />
      <PortfolioIntro />
      <PedagogyInPractice />
      <CreativityWorkflow />
      <CurriculumAlignment />
      <AILiteracy />
      <VoiceManifesto />
      <Footer />
    </div>
  )
}

function SectionNav() {
  return (
    <nav className="sticky top-0 z-40 backdrop-blur bg-[#fbf7ef]/80 border-b border-stone-900/10">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <a
          href="#identity"
          className="font-serif text-lg tracking-tight font-semibold"
        >
          The Teaching Project
        </a>
        <div className="hidden lg:flex gap-1 text-xs font-mono text-stone-600">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="px-2 py-1 rounded hover:bg-stone-900/5 hover:text-stone-900 transition-colors"
            >
              {s.label.split(' ')[0]}
            </a>
          ))}
        </div>
        <Link
          to="/contact"
          className="text-sm font-medium underline underline-offset-4 decoration-amber-600 decoration-2 hover:decoration-stone-900"
        >
          Get in touch
        </Link>
      </div>
    </nav>
  )
}

function SectionLabel({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-center gap-3 mb-6 font-mono text-xs uppercase tracking-[0.18em] text-stone-500">
      <span className="inline-block w-8 h-px bg-stone-400" />
      <span>
        {n} — {label}
      </span>
    </div>
  )
}

/* 01 — Core Identity */
function Hero() {
  return (
    <section
      id="identity"
      className="relative overflow-hidden border-b border-stone-900/10"
    >
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #1c1917 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-32 lg:pt-32 lg:pb-40">
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-amber-700 mb-6">
          01 — A teacher's manifesto · 2026
        </div>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.02] tracking-tight font-bold max-w-5xl">
          I'm a teacher.
          <br />
          <span className="text-stone-500">This site is the project.</span>
        </h1>
        <p className="mt-10 max-w-3xl text-lg md:text-xl leading-relaxed text-stone-700">
          After years in classrooms watching learning happen — and not happen —
          I think we're standing in the middle of the most consequential
          redesign of education in a century. AI didn't cause it, but AI made
          the redesign unavoidable. What follows is what I'm building, what I
          believe, and how I'm putting it into practice on a Tuesday morning.
          Read it as a manifesto. Read it as a CV. Read it as proof.
        </p>
        <div className="mt-12 flex flex-wrap items-center gap-4">
          <a
            href="#philosophy"
            className="inline-flex items-center gap-2 bg-stone-900 text-[#fbf7ef] px-6 py-3 rounded-full text-sm font-medium hover:bg-amber-700 transition-colors"
          >
            Begin reading <ArrowDown size={16} />
          </a>
          <a
            href="#voice"
            className="inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 hover:text-amber-700"
          >
            Skip to the call to action <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}

/* 02 — Philosophy of Learning */
function Philosophy() {
  return (
    <section id="philosophy" className="border-b border-stone-900/10">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <SectionLabel n="02" label="Philosophy of Learning" />
          <h2 className="font-serif text-3xl md:text-4xl leading-tight font-semibold">
            Learning is not a delivery system.
          </h2>
        </div>
        <div className="lg:col-span-8 space-y-6 text-lg leading-relaxed text-stone-800">
          <p className="font-serif text-2xl md:text-3xl leading-snug text-stone-900">
            I used to think my job was to package knowledge cleanly and move it
            from me to them. I don't think that anymore.
          </p>
          <p>
            Learning is dynamic. It is situated, social, embodied, and reshaped
            every time a new tool changes the way humans think. A printing
            press did it. A pocket calculator did it. The internet did it. AI
            is doing it again — and faster.
          </p>
          <p>
            The textbook isn't the artifact. The learner is. My role isn't to
            be the source — it's to design the conditions in which a learner
            becomes one themselves. Everything that follows is downstream of
            that single shift.
          </p>
        </div>
      </div>
    </section>
  )
}

/* 03 — AI and Structural Change */
function AISection() {
  const whys = [
    {
      title: 'Why authorship changed',
      body: 'Students aren\'t debating whether to use AI. They already are. The institution either adapts its design or pretends it doesn\'t need to.',
    },
    {
      title: 'Why effort changed',
      body: 'When the cost of producing a passable artifact drops to zero, "effort" stops being a useful proxy for learning. We need new evidence.',
    },
    {
      title: 'Why pedagogy changed',
      body: 'You cannot bolt a thinking machine onto a 19th-century lesson plan and expect the lesson plan to survive. Something has to give.',
    },
  ]
  return (
    <section id="ai" className="border-b border-stone-900/10 bg-stone-900 text-[#fbf7ef]">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <div className="flex items-center gap-3 mb-6 font-mono text-xs uppercase tracking-[0.18em] text-amber-400">
          <span className="inline-block w-8 h-px bg-amber-400" />
          <span>03 — AI and Structural Change</span>
        </div>
        <h2 className="font-serif text-4xl md:text-6xl leading-[1.05] tracking-tight font-semibold max-w-4xl">
          AI in schools isn't a feature add. It's a structural fact.
        </h2>
        <p className="mt-8 text-lg md:text-xl text-stone-300 max-w-3xl">
          The question isn't <em>should we use AI in classrooms</em>. The
          question is whether we're willing to redesign the parts of the
          institution that AI has already broken.
        </p>
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {whys.map((w) => (
            <div
              key={w.title}
              className="border border-stone-700 rounded-2xl p-6 bg-stone-800/40"
            >
              <div className="text-amber-400 font-mono text-xs uppercase tracking-wider mb-3">
                The Why
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">
                {w.title}
              </h3>
              <p className="text-stone-300 leading-relaxed text-[0.95rem]">
                {w.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 04 — Bottom-Up Reform */
function BottomUp() {
  return (
    <section id="reform" className="border-b border-stone-900/10">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <SectionLabel n="04" label="Bottom-Up Reform · Opinion" />
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-4xl md:text-5xl leading-tight font-semibold mb-8">
              The reform that lasts doesn't come from the ministry. It comes
              from a teacher on a wet Wednesday deciding to do it differently.
            </h2>
            <div className="space-y-5 text-lg leading-relaxed text-stone-800">
              <p>
                Top-down policy can fund the change. It can authorise it. It
                cannot make it real. Real change is a thousand quiet acts of
                redesign — a teacher rewriting a unit, a department comparing
                notes after school, a faculty meeting that finally asks the
                right question.
              </p>
              <p>
                If you want to know whether education is changing, don't read
                the press release. Walk into a classroom on a Tuesday at ten
                past ten and watch what's happening between a teacher and the
                kid in the third row. That's where reform lives, or doesn't.
              </p>
            </div>
          </div>
          <aside className="lg:col-span-5">
            <div className="sticky top-24 border-l-4 border-amber-600 pl-6 py-2">
              <p className="font-serif italic text-2xl leading-snug text-stone-700">
                "Policy can fund the change. It cannot make it real. Real
                change is a thousand quiet acts of redesign."
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

/* 05 — Teacher Reality */
function Reality() {
  return (
    <section id="reality" className="border-b border-stone-900/10 bg-[#f3ede0]">
      <div className="max-w-4xl mx-auto px-6 py-24 lg:py-32">
        <SectionLabel n="05" label="Teacher Reality · A story" />
        <h2 className="font-serif text-3xl md:text-4xl leading-tight font-semibold mb-10">
          A moment from last term.
        </h2>
        <div className="space-y-6 text-lg md:text-xl leading-relaxed font-serif text-stone-800">
          <p>
            A student showed me an essay. It was good. Better than her usual.
            Cleaner argument, sharper diction, the kind of opening line you
            stop and reread.
          </p>
          <p>
            I asked how she wrote it. She said she'd had a long conversation
            with an AI — argued with it, made it defend its claims, made it
            steelman the counter-position, and then written her own version
            from scratch. She was prouder of that essay than anything she'd
            written that year.
          </p>
          <p>
            The official policy at the time said she'd cheated.
          </p>
          <p className="text-stone-900 font-semibold not-italic font-sans">
            The truth was she'd learned more in that argument than in any of
            my lessons. And I had to decide which side of that I was going to
            be on.
          </p>
        </div>
      </div>
    </section>
  )
}

/* 06 — Student-Centred Design */
function StudentCentred() {
  return (
    <section id="student" className="border-b border-stone-900/10">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <SectionLabel n="06" label="Student-Centred Design · Case study" />
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl md:text-4xl leading-tight font-semibold mb-6">
              One door doesn't fit thirty brains.
            </h2>
            <p className="text-lg leading-relaxed text-stone-700">
              "Designing for real learners" doesn't mean lowering the bar. It
              means changing the door, not the destination.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-stone-900/15 p-8 lg:p-10 bg-white shadow-sm">
              <div className="font-mono text-xs uppercase tracking-wider text-amber-700 mb-4">
                Case · Year 10 · English
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-4">
                The student who couldn't write but could think.
              </h3>
              <div className="space-y-4 text-stone-800 leading-relaxed">
                <p>
                  Quiet, articulate, dyslexic. Allergic to writing tasks. Every
                  essay he produced was a fraction of what he was capable of
                  thinking — because the medium was the wall.
                </p>
                <p>
                  We rebuilt his assessment. He interviewed an AI playing the
                  role of a historical figure, edited the dialogue down to the
                  best six minutes, scored it, and wrote the show notes. Same
                  outcomes. Same standard. Different door.
                </p>
                <p className="font-semibold text-stone-900">
                  He now produces work he is proud of, in a medium that lets
                  him think out loud. That's not accommodation. That's design.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 07 — True Differentiation */
function TrueDifferentiation() {
  const before = [
    'One task, one medium',
    'Same prompt for thirty brains',
    'Rubric describes the artifact',
    'Pace set by the slowest finisher',
    'Differentiation = colour-coded worksheets',
  ]
  const after = [
    'One outcome, multiple paths',
    'Tools chosen with the student',
    'Rubric describes the learning',
    'Pace set by depth, not the clock',
    'Differentiation = redesigned by default',
  ]
  return (
    <section id="differentiation" className="border-b border-stone-900/10 bg-stone-900 text-[#fbf7ef]">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <div className="flex items-center gap-3 mb-6 font-mono text-xs uppercase tracking-[0.18em] text-amber-400">
          <span className="inline-block w-8 h-px bg-amber-400" />
          <span>07 — True Differentiation</span>
        </div>
        <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-12 max-w-4xl leading-tight">
          Structural, not surface-level.
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="border border-stone-700 rounded-2xl p-8">
            <div className="font-mono text-xs uppercase tracking-wider text-stone-400 mb-4">
              Before
            </div>
            <ul className="space-y-3 text-stone-300">
              {before.map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed">
                  <span className="text-stone-500">—</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-amber-500/40 rounded-2xl p-8 bg-amber-500/5">
            <div className="font-mono text-xs uppercase tracking-wider text-amber-400 mb-4">
              After
            </div>
            <ul className="space-y-3 text-[#fbf7ef]">
              {after.map((a) => (
                <li key={a} className="flex gap-3 leading-relaxed">
                  <ChevronRight
                    size={18}
                    className="text-amber-400 flex-shrink-0 mt-1"
                  />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 08 — Digital Revolution Timeline */
function DigitalShift() {
  const events = [
    { year: '1995', label: 'Internet enters classrooms' },
    { year: '2007', label: 'Smartphones in pockets' },
    { year: '2010', label: 'First 1:1 device rollouts' },
    { year: '2020', label: 'Pandemic forces remote learning' },
    { year: '2022', label: 'ChatGPT arrives' },
    { year: '2024', label: 'Every student has it, daily' },
    { year: '2026', label: 'Institutions still arguing about whether to allow it' },
  ]
  return (
    <section id="shift" className="border-b border-stone-900/10">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <SectionLabel n="08" label="Digital Revolution · Timeline" />
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="font-serif text-3xl md:text-4xl leading-tight font-semibold mb-6">
              The shift isn't slowing. The shift is the new normal.
            </h2>
            <p className="text-stone-700 leading-relaxed">
              Roughly thirty years from "the internet might be useful" to
              "every student carries a model that can write the essay." The
              institutions are running about a decade behind.
            </p>
          </div>
          <div className="lg:col-span-8">
            <ol className="relative border-l-2 border-stone-900/20 pl-8 space-y-6">
              {events.map((e, i) => (
                <li key={e.year} className="relative">
                  <span
                    className={`absolute -left-[2.35rem] top-1.5 w-4 h-4 rounded-full border-2 ${
                      i === events.length - 1
                        ? 'bg-amber-500 border-amber-500'
                        : 'bg-[#fbf7ef] border-stone-400'
                    }`}
                  />
                  <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6">
                    <div className="font-mono text-xl font-semibold text-stone-900 w-20 flex-shrink-0">
                      {e.year}
                    </div>
                    <div
                      className={`text-lg ${
                        i === events.length - 1
                          ? 'text-amber-700 font-semibold'
                          : 'text-stone-700'
                      }`}
                    >
                      {e.label}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 09 — Redesign & Subversion */
function Subversion() {
  return (
    <section
      id="subversion"
      className="border-b border-stone-900/10 bg-amber-600 text-[#fbf7ef]"
    >
      <div className="max-w-5xl mx-auto px-6 py-32 lg:py-44 text-center">
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#fbf7ef]/80 mb-8">
          09 — Redesign & Subversion
        </div>
        <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.0] font-bold tracking-tight">
          Stop asking AI to write the essay.
          <br />
          <span className="italic font-light">
            Start asking what the essay was for in the first place.
          </span>
        </h2>
        <p className="mt-12 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Most "AI policy" in schools is a defence of the artifact. The
          interesting question is the one underneath: what were we ever trying
          to evidence with that artifact, and is the artifact still the best
          way to evidence it?
        </p>
      </div>
    </section>
  )
}

/* 10 — Learning as Demonstration */
function PortfolioIntro() {
  return (
    <section id="portfolio" className="border-b border-stone-900/10">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <SectionLabel n="10" label="Learning as Demonstration" />
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-4xl md:text-5xl leading-tight font-semibold">
              I'm the project. This site is the proof.
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-stone-800">
              If learning is best demonstrated rather than declared, then
              teaching is too. So this isn't a CV. It's a portfolio. The
              writing, the units, the rebuilds, the lessons that worked, the
              ones that didn't. Read it as evidence. Read it the way you'd ask
              your students to.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/resume"
                className="inline-flex items-center gap-2 bg-stone-900 text-[#fbf7ef] px-5 py-3 rounded-full text-sm font-medium hover:bg-amber-700 transition-colors"
              >
                See the resume <ArrowRight size={14} />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 border border-stone-900 px-5 py-3 rounded-full text-sm font-medium hover:bg-stone-900 hover:text-[#fbf7ef] transition-colors"
              >
                See the work <ArrowRight size={14} />
              </Link>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 border border-stone-900 px-5 py-3 rounded-full text-sm font-medium hover:bg-stone-900 hover:text-[#fbf7ef] transition-colors"
              >
                Read the writing <ArrowRight size={14} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-stone-900/15 p-8 bg-[#f3ede0]">
              <div className="font-mono text-xs uppercase tracking-wider text-stone-500 mb-3">
                What you'll find here
              </div>
              <ul className="space-y-3 text-stone-800">
                <li className="flex gap-3">
                  <Eye size={18} className="text-amber-700 mt-0.5 flex-shrink-0" />
                  <span>Real classroom case studies, not hypotheticals.</span>
                </li>
                <li className="flex gap-3">
                  <Hammer size={18} className="text-amber-700 mt-0.5 flex-shrink-0" />
                  <span>Lessons and units you could run on Tuesday.</span>
                </li>
                <li className="flex gap-3">
                  <Compass size={18} className="text-amber-700 mt-0.5 flex-shrink-0" />
                  <span>A position, defended, not just described.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 11 — Pedagogy in Practice */
function PedagogyInPractice() {
  const steps = [
    {
      time: '0–15 min',
      title: 'Spar with the model',
      body: 'Each student pairs with an AI to draft three opening paragraphs in three different registers — for a peer, for a sceptic, for a minister.',
    },
    {
      time: '15–30 min',
      title: 'Annotate',
      body: 'Students mark up the openings: which register lands, which collapses, which sentence is the AI hiding behind a cliché.',
    },
    {
      time: '30–50 min',
      title: 'Write your own',
      body: 'Each student writes a fresh opening — borrowing one move from the model and explicitly rejecting another. They explain both decisions in two sentences.',
    },
  ]
  return (
    <section id="practice" className="border-b border-stone-900/10 bg-[#f3ede0]">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <SectionLabel n="11" label="Pedagogy in Practice" />
        <h2 className="font-serif text-3xl md:text-4xl leading-tight font-semibold max-w-3xl mb-4">
          Tuesday, period 3. Year 9 English. Persuasive writing.
        </h2>
        <p className="text-lg text-stone-700 max-w-3xl mb-12">
          Same outcome as the old plan. Roughly five times the metacognition.
          Here's the lesson, end to end.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="bg-white border border-stone-900/15 rounded-2xl p-6"
            >
              <div className="flex items-baseline justify-between mb-4">
                <span className="font-mono text-xs uppercase tracking-wider text-amber-700">
                  Step {i + 1}
                </span>
                <span className="font-mono text-sm text-stone-500">
                  {s.time}
                </span>
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">
                {s.title}
              </h3>
              <p className="text-stone-700 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 12 — Creativity & Productivity */
function CreativityWorkflow() {
  const nodes = ['Think', 'Draft', 'Critique', 'Make', 'Reflect']
  const annotations: Record<string, string> = {
    Think: 'Student frames the problem. AI off.',
    Draft: 'AI as sparring partner. Generate, don\'t accept.',
    Critique: 'Student becomes editor. Defend or cut.',
    Make: 'Student authors the artifact. Tools support, not replace.',
    Reflect: 'Student teaches it back. The loop closes.',
  }
  return (
    <section id="workflow" className="border-b border-stone-900/10">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <SectionLabel n="12" label="Creativity & Productivity · Workflow" />
        <h2 className="font-serif text-3xl md:text-4xl leading-tight font-semibold max-w-3xl mb-12">
          Making and thinking aren't separate. The loop is the lesson.
        </h2>
        <div className="overflow-x-auto pb-4">
          <div className="flex items-center gap-3 min-w-[760px]">
            {nodes.map((n, i) => (
              <div key={n} className="flex items-center gap-3">
                <div className="flex flex-col items-center gap-3 min-w-[140px]">
                  <div
                    className={`w-24 h-24 rounded-full border-2 flex items-center justify-center font-serif text-lg font-semibold ${
                      i % 2 === 0
                        ? 'bg-stone-900 text-[#fbf7ef] border-stone-900'
                        : 'bg-amber-600 text-[#fbf7ef] border-amber-600'
                    }`}
                  >
                    {n}
                  </div>
                  <p className="text-xs text-stone-600 text-center max-w-[140px] leading-snug">
                    {annotations[n]}
                  </p>
                </div>
                {i < nodes.length - 1 && (
                  <ArrowRight
                    size={20}
                    className="text-stone-400 flex-shrink-0"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
        <p className="mt-12 max-w-3xl text-stone-700 leading-relaxed">
          Every output is also an input. The student leaves a unit having
          generated, defended, made and explained — which is the only
          definition of productivity that's ever mattered in a classroom.
        </p>
      </div>
    </section>
  )
}

/* 13 — Curriculum Alignment */
function CurriculumAlignment() {
  const rows = [
    {
      outcome: 'Construct sustained, structured arguments',
      task: 'AI-debated essay → student-authored counter-essay',
      evidence: 'Annotated draft + final piece + rationale',
    },
    {
      outcome: 'Evaluate the credibility of sources',
      task: 'Probe-the-model exercise: catch and document hallucinations',
      evidence: 'Verification log with primary-source citations',
    },
    {
      outcome: 'Communicate ideas in varied modes',
      task: 'Same content, three media: essay, podcast, infographic',
      evidence: 'Three artifacts + reflection on medium fit',
    },
    {
      outcome: 'Demonstrate metacognition',
      task: '"What I borrowed, what I rejected" reflection on each AI use',
      evidence: 'Process journal across the unit',
    },
    {
      outcome: 'Apply ethical reasoning to technology',
      task: 'Class debate: should this task have used AI?',
      evidence: 'Position paper + rebuttal',
    },
  ]
  return (
    <section id="curriculum" className="border-b border-stone-900/10 bg-[#f3ede0]">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <SectionLabel n="13" label="Curriculum Alignment" />
        <h2 className="font-serif text-3xl md:text-4xl leading-tight font-semibold max-w-3xl mb-4">
          It still meets the syllabus. That was the floor, not the ceiling.
        </h2>
        <p className="text-lg text-stone-700 max-w-3xl mb-12">
          A common objection: this is interesting, but does it cover the
          standards? Yes. Here's the mapping for one Year 9 English unit.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-stone-900/15 bg-white">
          <table className="w-full text-left">
            <thead className="bg-stone-900 text-[#fbf7ef]">
              <tr>
                <th className="px-6 py-4 font-mono text-xs uppercase tracking-wider">
                  Official outcome
                </th>
                <th className="px-6 py-4 font-mono text-xs uppercase tracking-wider">
                  Redesigned task
                </th>
                <th className="px-6 py-4 font-mono text-xs uppercase tracking-wider">
                  Evidence collected
                </th>
                <th className="px-6 py-4 font-mono text-xs uppercase tracking-wider w-12"></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr
                  key={r.outcome}
                  className={i % 2 === 1 ? 'bg-stone-50' : ''}
                >
                  <td className="px-6 py-5 align-top font-medium text-stone-900">
                    {r.outcome}
                  </td>
                  <td className="px-6 py-5 align-top text-stone-700">
                    {r.task}
                  </td>
                  <td className="px-6 py-5 align-top text-stone-700">
                    {r.evidence}
                  </td>
                  <td className="px-6 py-5 align-top">
                    <Check size={18} className="text-amber-600" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

/* 14 — AI Literacy Framework */
function AILiteracy() {
  const capabilities = [
    {
      letter: 'P',
      name: 'Prompt',
      sub: 'Ask well',
      body: 'Frame a question precisely enough that the answer would be useful even if a colleague gave it. Vagueness in equals vagueness out.',
    },
    {
      letter: 'P',
      name: 'Probe',
      sub: 'Verify, push back',
      body: 'Treat every model output as a hypothesis. Demand citations. Ask the same question three different ways. Catch the hallucination before it lands.',
    },
    {
      letter: 'P',
      name: 'Produce',
      sub: 'Use AI to make, not replace',
      body: 'Co-author. Sketch faster. Get to the eighth idea instead of stopping at the first. The student is still the author.',
    },
    {
      letter: 'P',
      name: 'Position',
      sub: 'Know when not to use it',
      body: 'The most advanced AI literacy is the choice not to. Recognise when the friction was the lesson — and protect it.',
    },
  ]
  return (
    <section id="literacy" className="border-b border-stone-900/10">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-32">
        <SectionLabel n="14" label="AI Literacy · Framework" />
        <h2 className="font-serif text-3xl md:text-4xl leading-tight font-semibold max-w-3xl mb-4">
          The Four Ps. The skills students actually need now.
        </h2>
        <p className="text-lg text-stone-700 max-w-3xl mb-12">
          "AI literacy" cannot mean "knows how to type into a chat box." It
          has to be a defensible set of capabilities — taught, assessed,
          practised.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {capabilities.map((c, i) => (
            <div
              key={c.name}
              className="rounded-2xl border-2 border-stone-900 p-6 bg-[#fbf7ef] hover:bg-amber-50 transition-colors"
            >
              <div className="flex items-baseline gap-3 mb-4">
                <div className="font-serif text-5xl font-bold text-amber-600">
                  {c.letter}
                </div>
                <div className="font-mono text-xs text-stone-500">
                  0{i + 1}
                </div>
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-1">
                {c.name}
              </h3>
              <div className="text-amber-700 text-sm font-medium mb-3 italic">
                {c.sub}
              </div>
              <p className="text-stone-700 leading-relaxed text-sm">
                {c.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 15 — Voice & Manifesto */
function VoiceManifesto() {
  return (
    <section id="voice" className="bg-stone-900 text-[#fbf7ef]">
      <div className="max-w-5xl mx-auto px-6 py-32 lg:py-44 text-center">
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-amber-400 mb-8">
          15 — Voice & Manifesto
        </div>
        <h2 className="font-serif text-5xl md:text-7xl leading-[1.05] font-bold tracking-tight">
          The work is the conversation.
        </h2>
        <div className="mt-12 max-w-2xl mx-auto space-y-6 text-lg md:text-xl text-stone-300 leading-relaxed">
          <p>
            If any of this rings true — if you teach, run a school, build for
            schools, fund schools, or just remember being in one — I'd like to
            talk.
          </p>
          <p>
            Email me. Hire me. Disagree with me, in writing, at length. Bring
            me into a faculty meeting that needs the right question asked.
            Send me your students' work and let's argue about it.
          </p>
          <p className="text-amber-300 font-medium">
            The redesign is happening. The only question is who's in the room.
          </p>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-amber-600 text-[#fbf7ef] px-6 py-3 rounded-full text-sm font-medium hover:bg-amber-500 transition-colors"
          >
            <MessageSquare size={16} /> Start the conversation
          </Link>
          <a
            href="#identity"
            className="inline-flex items-center gap-2 border border-[#fbf7ef]/30 text-[#fbf7ef] px-6 py-3 rounded-full text-sm font-medium hover:bg-[#fbf7ef]/10 transition-colors"
          >
            Back to the top
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400 text-sm">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="font-mono">
          The Teaching Project · 2026 · Built in public.
        </div>
        <div className="flex gap-6">
          <Link to="/resume" className="hover:text-[#fbf7ef]">
            Resume
          </Link>
          <Link to="/projects" className="hover:text-[#fbf7ef]">
            Projects
          </Link>
          <Link to="/blog" className="hover:text-[#fbf7ef]">
            Writing
          </Link>
          <Link to="/contact" className="hover:text-[#fbf7ef]">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  )
}
