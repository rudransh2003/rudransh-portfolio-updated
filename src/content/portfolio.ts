  // ─────────────────────────────────────────────────────────────
  //  ALL site copy lives in this file. Edit text here, and only here.
  //  The order of `journey.milestones` is the path the canvas plays first;
  //  `journey.categories` groups them in the canvas's library panel.
  //  Milestones describe career experiences and shipped work.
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
      { label: 'GitHub', href: 'https://github.com/rudransh2003', icon: 'github' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rudransh-singh-chouhan-b46b8b26b/', icon: 'linkedin' },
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
      { title: 'Professional experience', ids: ['techdome-sde', 'techdome-intern', 'fullstack-intern'] },
    ],
    // Keep each card tight on the canvas; the details panel holds the full role contributions.
    milestones: [
      {
        id: 'techdome-sde',
        date: 'December 2025 – Present',
        title: 'Software Development Engineer | TechDome',
        short: 'AI interviews, hiring workflows, sign-in & support',
        focus: 'fullstack',
        summary:
          'At TechDome, I build JustInterview.AI across the candidate interview experience, hiring pipeline builder, social and enterprise sign-in, candidate pipeline, and AI support chatbot.',
        metrics: [
          { value: '~1 s', label: 'to a seekable timeline on 100 MB+ recordings' },
          { value: '0', label: 'answers lost when a call drops or the tab refreshes' },
          { value: '14', label: 'campus drives run on custom pipelines' },
          { value: '5,000+', label: 'applicants screened, 20+ hires' },
          { value: '770+', label: 'tests covering the campus module' },
          { value: '4', label: 'ways in: Google, Microsoft, LinkedIn SSO and One Tap' },
          { value: '2', label: 'portals: organisations and candidates' },
          { value: '100', label: 'candidates per bulk batch, with per-row progress' },
          { value: '4', label: 'bulk actions on one endpoint: move, archive, restore, hire' },
          { value: '500+', label: 'customer organisations with support in the product' },
        ],
        built: [
          '[AI interview experience · Dec 2025 – Sep 2026] The candidate side of a live AI voice interview, from device check to recording playback.',
          '[AI interview experience] Realtime LiveKit audio room that rejoins the same running interview after a drop, refresh or reopened tab.',
          '[AI interview experience] Live AI proctoring over WebSocket: no face, extra faces, too close or too far.',
          '[AI interview experience] In-browser recorder mixing mic and AI voice, plus a WebM parser streaming through MediaSource.',
          '[Hiring pipeline builder · Feb – Nov 2026] A drag-and-drop canvas where recruiters design their own hiring pipeline. The canvas you are looking at is a nod to it.',
          '[Hiring pipeline builder] React Flow builder: drag in stages, reorder by rewiring, validated for loops, gaps and missing thresholds.',
          '[Hiring pipeline builder] Editable campus pipelines, built inline while creating a job.',
          '[Hiring pipeline builder] Celery bulk screening with pagination, upload limits and requeue handling, and guards that never strand a candidate.',
          '[Sign-in & SSO · May – Nov 2026] Social and enterprise single sign-on for organisations and candidates, end to end.',
          '[Sign-in & SSO] Frontend sign-in flows wired to backend OAuth/OIDC identity and session handling.',
          '[Sign-in & SSO] Login-CSRF protection: each sign-in bound to its browser, with single-use redirect handoffs.',
          '[Sign-in & SSO] Enterprise Microsoft OIDC with an enforce-SSO switch, plus two-step verification.',
          "[Jobs board & candidate pipeline · Jul – Dec 2026] Where recruiters work every day: each job's candidates, stage by stage.",
          '[Jobs board & candidate pipeline] A tab per pipeline stage, with search, sort and filters kept in the URL.',
          '[Jobs board & candidate pipeline] Stale-response guards and a back-off poller that pauses in hidden tabs.',
          '[Jobs board & candidate pipeline] Resizable candidate panel with J/K/Esc keyboard navigation.',
          '[AI support chatbot · Nov – Dec 2026] Customers ask an AI chatbot in the product; what it cannot answer becomes a Jira ticket.',
          '[AI support chatbot] In-app chat widget that raises tickets in Jira Service Management, with attachments and email updates.',
          '[AI support chatbot] Orgs and users synced into Atlassian customer service management, filed in the background via a queue.',
          '[AI support chatbot] A knowledge base behind the chatbot, with an automated workflow that publishes new feature articles.',
        ],
        stack: [
          'React',
          'TypeScript',
          'LiveKit',
          'WebSockets',
          'MediaSource',
          'Web Audio',
          'React Flow',
          'FastAPI',
          'Celery',
          'Vitest',
          'OAuth 2.0',
          'OIDC',
          'Jira Service Management',
        ],
      },
      {
        id: 'techdome-intern',
        date: 'September 2025 – November 2025',
        title: 'SDE Intern | TechDome',
        short: 'Sparrow API testing platform',
        focus: 'frontend',
        summary: 'Contributed to Sparrow, a complex end-to-end API testing platform supporting both web and desktop environments.',
        metrics: [],
        built: [
          'Contributed to Sparrow, a complex end-to-end API testing platform supporting both web and desktop environments.',
          'Developed and maintained core frontend features using Svelte.',
          'Enhanced the Test Results module by improving data rendering efficiency and UI clarity for large-scale test executions.',
          'Built and managed the Admin Panel for paid plan downgrades, automating downgrade workflows and implementing secure access controls.',
        ],
        stack: ['Svelte'],
      },
      {
        id: 'fullstack-intern',
        title: 'Full Stack Developer Intern',
        short: 'E-commerce, tax compliance & realtime collaboration',
        focus: 'fullstack',
        summary: 'Built scalable frontend experiences and integrated secure, realtime workflows across e-commerce and tax compliance platforms.',
        metrics: [
          { value: '30%', label: 'faster page load time through frontend optimization' },
          { value: '25%', label: 'fewer client-reported UI issues on the Tax Compliance platform' },
        ],
        built: [
          'Built and optimized a scalable React.js frontend for an e-commerce platform, improving page load time by 30% through component optimization, Redux Toolkit state management, and lazy loading.',
          'Designed and implemented responsive, cross-browser UIs for a Tax Compliance platform, enhancing user satisfaction and reducing client-reported UI issues by 25%.',
          'Integrated RESTful APIs with secure JWT-based authentication flows and enabled real-time collaboration features using Socket.IO, improving customer–CA/CS professional interaction efficiency.',
        ],
        stack: ['React.js', 'Redux Toolkit', 'REST APIs', 'JWT', 'Socket.IO'],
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
    footer: '',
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
