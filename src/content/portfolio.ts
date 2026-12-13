// ─────────────────────────────────────────────────────────────
//  ALL site copy lives in this file. Edit text here, and only here.
//  The order of `journey.milestones` is the path the canvas plays first;
//  `journey.categories` groups them in the canvas's library panel.
//  Milestones describe work verified in the AI-voice-bot git history.
// ─────────────────────────────────────────────────────────────
import type { ClosingContent, InterviewContent, JourneyContent, Profile, TechnicalContent, UiLabels } from '../types'

const EMAIL = 'mailto:singhchouhanrudransh@gmail.com'
// One label for every "write to me" button.
const CONTACT = { label: 'Get in touch', href: EMAIL }

export const profile: Profile = {
  name: 'Rudransh Singh Chouhan',
  role: 'Full-Stack Developer',
  company: 'Techdome',
  // Follows "Name, Role at Company." under the hero headline.
  intro:
    'I ship AI voice interviews, hiring pipelines and sign-in end to end, in React + TypeScript and FastAPI (Python).',
  links: [
    // TODO: real URLs. Full https:// links open in a new tab automatically.
    { label: 'GitHub', href: '#', icon: 'github' },
    { label: 'LinkedIn', href: '#', icon: 'linkedin' },
    { label: 'Resume', href: '#', icon: 'resume' },
    { label: 'Email', href: EMAIL, icon: 'email' },
  ],
}

// ── The Interview ───────────────────────────────────────────
// The site is staged as an interview: the orb is the interviewer,
// each section is one of its questions, and you answer.
export const interview: InterviewContent = {
  answer:
    'I turn complex workflows into software people trust.',
  scrollHint: "Scroll to see what I've shipped",
  stages: [
    { id: 'intro', number: '01', short: 'Introduce yourself', question: 'Introduce yourself.' },
    {
      id: 'work',
      number: '02',
      short: 'Your work',
      question: 'A walkthrough of my journey.',
      subtitle:
        'At Techdome I build JustInterview.AI, an AI voice-interview platform. Press run and walk the pipeline of what I shipped.',
    },
    {
      id: 'technical',
      number: '03',
      short: 'Technical round',
      question: 'What do I build with?',
      subtitle: 'What I reach for, and where I actually used it.',
    },
    { id: 'questions', number: '04', short: 'Your questions', question: 'Any questions? No? Well, I have one.' },
  ],
}

export const journey: JourneyContent = {
  start: { label: 'start', caption: 'Sep 2025' },
  end: {
    label: 'next',
    title: "What's next",
    summary:
      'More of this: interfaces where realtime AI meets real people. Open to frontend and full-stack roles.',
    cta: CONTACT,
  },
  // Library panel groups. Every milestone id should appear in exactly one group.
  categories: [
    { title: 'AI interviews', ids: ['ai-interview'] },
    { title: 'Hiring workflow', ids: ['pipeline-builder', 'jobs-board'] },
    { title: 'Accounts & support', ids: ['sso', 'support'] },
  ],
  // Keep each card tight: a one-line summary, 2–3 metrics, 3 key points.
  milestones: [
    {
      id: 'ai-interview',
      date: 'Dec 2025 – Sep 2026',
      title: 'AI interview experience',
      short: 'Live LiveKit interviews, proctoring, seekable recordings',
      focus: 'frontend',
      summary: 'The candidate side of a live AI voice interview, from device check to recording playback.',
      metrics: [
        { value: '~1 s', label: 'to a seekable timeline on 100 MB+ recordings' },
        { value: '0', label: 'answers lost when a call drops or the tab refreshes' },
      ],
      built: [
        'Realtime LiveKit audio room that rejoins the same running interview after a drop, refresh or reopened tab',
        'Live AI proctoring over WebSocket: no face, extra faces, too close or too far',
        'In-browser recorder mixing mic and AI voice, plus a WebM parser streaming through MediaSource',
      ],
      stack: ['React', 'TypeScript', 'LiveKit', 'WebSockets', 'MediaSource', 'Web Audio'],
    },
    {
      id: 'pipeline-builder',
      date: 'Feb – Nov 2026',
      title: 'Hiring pipeline builder',
      short: 'Drag-and-drop custom hiring workflows',
      focus: 'fullstack',
      summary:
        'A drag-and-drop canvas where recruiters design their own hiring pipeline. The canvas you are looking at is a nod to it.',
      metrics: [
        { value: '14', label: 'campus drives run on custom pipelines' },
        { value: '5,000+', label: 'applicants screened, 20+ hires' },
        { value: '770+', label: 'tests covering the campus module' },
      ],
      built: [
        'React Flow builder: drag in stages, reorder by rewiring, validated for loops, gaps and missing thresholds',
        'Editable campus pipelines, built inline while creating a job',
        'Celery bulk screening with pagination, upload limits and requeue handling, and guards that never strand a candidate',
      ],
      stack: ['React Flow', 'TypeScript', 'FastAPI', 'Celery', 'Vitest'],
    },
    {
      id: 'sso',
      date: 'May – Nov 2026',
      title: 'Sign-in & SSO',
      short: 'Google, Microsoft, LinkedIn, One Tap',
      focus: 'fullstack',
      summary: 'Social and enterprise single sign-on for organisations and candidates, end to end.',
      metrics: [
        { value: '4', label: 'ways in: Google, Microsoft, LinkedIn SSO and One Tap' },
        { value: '2', label: 'portals: organisations and candidates' },
      ],
      built: [
        'Frontend sign-in flows wired to backend OAuth/OIDC identity and session handling',
        'Login-CSRF protection: each sign-in bound to its browser, with single-use redirect handoffs',
        'Enterprise Microsoft OIDC with an enforce-SSO switch, plus two-step verification',
      ],
      stack: ['React', 'TypeScript', 'FastAPI', 'OAuth 2.0', 'OIDC'],
    },
    {
      id: 'jobs-board',
      date: 'Jul – Dec 2026',
      title: 'Jobs board & candidate pipeline',
      short: 'Stage tabs, bulk actions, candidate panel',
      focus: 'frontend',
      summary: "Where recruiters work every day: each job's candidates, stage by stage.",
      metrics: [
        { value: '100', label: 'candidates per bulk batch, with per-row progress' },
        { value: '4', label: 'bulk actions on one endpoint: move, archive, restore, hire' },
      ],
      built: [
        'A tab per pipeline stage, with search, sort and filters kept in the URL',
        'Stale-response guards and a back-off poller that pauses in hidden tabs',
        'Resizable candidate panel with J/K/Esc keyboard navigation',
      ],
      stack: ['React', 'TypeScript', 'FastAPI', 'Vitest'],
    },
    {
      id: 'support',
      date: 'Nov – Dec 2026',
      title: 'AI support chatbot',
      short: 'In-app chat to Jira Service Management',
      focus: 'fullstack',
      summary: 'Customers ask an AI chatbot in the product; what it cannot answer becomes a Jira ticket.',
      metrics: [{ value: '500+', label: 'customer organisations with support in the product' }],
      built: [
        'In-app chat widget that raises tickets in Jira Service Management, with attachments and email updates',
        'Orgs and users synced into Atlassian customer service management, filed in the background via a queue',
        'A knowledge base behind the chatbot, with an automated workflow that publishes new feature articles',
      ],
      stack: ['React', 'TypeScript', 'FastAPI', 'Jira Service Management'],
    },
  ],
}

// Placeholder proofs: replace with your own one-liners.
export const technical: TechnicalContent = {
  groups: [
    {
      focus: 'frontend',
      title: 'Frontend',
      skills: [
        { name: 'React + TypeScript', proof: 'Billing, jobs, teams and interview screens for a production hiring platform.' },
        { name: 'React Flow', proof: 'The drag-and-drop hiring pipeline builder, with validation and free stage ordering.' },
        { name: 'Media in the browser', proof: 'MediaRecorder, MediaSource and Web Audio for mixed, seekable interview recordings.' },
        { name: 'Auth flows', proof: 'Google, Microsoft and LinkedIn SSO, One Tap, two-step verification.' },
        { name: 'Data + state', proof: 'URL-driven filters, stale-response guards and batched bulk actions on large candidate lists.' },
        { name: 'Testing', proof: 'Vitest for UI logic, from pipeline ordering rules to billing helpers.' },
      ],
    },
    {
      focus: 'backend',
      title: 'Backend',
      skills: [
        { name: 'FastAPI + PostgreSQL', proof: 'The APIs behind the features I ship.' },
        { name: 'Celery + Redis', proof: 'Background workers tuned from 65%+ idle CPU down to 20–40%.' },
        { name: 'Stripe', proof: 'Paid trials, annual plans and coupons.' },
      ],
    },
  ],
}

export const closing: ClosingContent = {
  answer: 'When do we start?',
  cta: CONTACT,
  footer: 'Built with React, GSAP, Lenis and a hand-written WebGL shader.',
}

export const ui: UiLabels = {
  run: 'Run my journey',
  next: 'Next',
  prev: 'Back',
  restart: 'Restart',
  skip: 'Skip to end',
  close: 'Close',
  built: 'Key points',
  stack: 'Stack',
  keyboardHint: '← → to step · drag a card to reorder · Esc to close',
  library: {
    title: 'Work library',
    hint: 'Drag onto the canvas, or click to add.',
    onCanvas: 'On canvas',
    reset: 'Reset',
    open: 'Open work library',
    close: 'Close work library',
  },
  remove: 'Remove from pipeline',
}
