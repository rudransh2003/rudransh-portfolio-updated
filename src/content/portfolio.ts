  // ─────────────────────────────────────────────────────────────
  //  ALL site copy lives in this file. Edit text here, and only here.
  //  The order of `journey.milestones` is the path the canvas plays first;
  //  `journey.categories` groups them in the canvas's library panel.
  //  Milestones describe career experiences and shipped work.
  // ─────────────────────────────────────────────────────────────
  import type { ClosingContent, ExperienceContent, InterviewContent, JourneyContent, Profile, TechnicalContent, UiLabels } from '../types'

  export const contactEmail = 'singhchouhanrudransh@gmail.com'
  const EMAIL = `mailto:${contactEmail}`
  // One label for every "write to me" button.
  const CONTACT = { label: 'Get in touch', href: EMAIL }

  export const profile: Profile = {
    name: 'Rudransh Singh Chouhan',
    role: 'Full-Stack Developer',
    company: 'Techdome',
    // Follows "Name, Role at Company." under the hero headline.
    intro:
      'Real-time AI interviews, resilient hiring workflows and production systems. Full-stack developer at Techdome, building JustInterview.AI with React, TypeScript and FastAPI.',
    links: [
      { label: 'GitHub', href: 'https://github.com/rudransh2003', icon: 'github' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rudransh-singh-chouhan-b46b8b26b/', icon: 'linkedin' },
      { label: 'Resume', href: 'https://drive.google.com/file/d/1mbHlR06G3WTveNIG8XbQmXEH1dxjS8Nf/view?usp=sharing', icon: 'resume' },
      { label: 'Email', href: EMAIL, icon: 'email' },
    ],
  }

  // ── The Interview ───────────────────────────────────────────
  // The site is staged as an interview: the orb is the interviewer,
  // each section is one of its questions, and you answer.
  export const interview: InterviewContent = {
    answer:
      'I build beyond the happy path.',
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
    start: { label: 'start', caption: 'latest first' },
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
        title: 'Software Development Engineer | Techdome',
        short: 'AI interviews, hiring workflows, sign-in & support',
        focus: 'fullstack',
        summary:
          'At Techdome, I build JustInterview.AI across the candidate interview experience, hiring pipeline builder, social and enterprise sign-in, candidate pipeline, and AI support chatbot.',
        metrics: [
          { value: '14', label: 'campus drives run on custom pipelines' },
          { value: '5,000+', label: 'applicants screened through the platform, 20+ hires' },
          { value: '770+', label: 'tests covering the campus module' },
          { value: '500+', label: 'customer organisations with in-product support' },
        ],
        built: [
          'Candidate flow for a live AI voice interview, from device check to the interview room, plus recording playback for recruiters.',
          'LiveKit room that resumes the same interview after a drop or page refresh, within a short grace period.',
          'Live proctoring over WebSockets, an in-browser recorder mixing mic and AI voice, and MediaSource playback for seekable WebM recordings.',
          'Drag-and-drop hiring pipeline builder in React Flow, with validation for loops, gaps and missing thresholds.',
          'Recruiter candidate pipeline with URL-synced filters, stale-response guards and keyboard navigation.',
          'Google, Microsoft and LinkedIn SSO, Google One Tap and two-step verification, end to end.',
          'Celery bulk screening, and an AI support chat that raises Jira Service Management tickets.',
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
        title: 'SDE Intern | Techdome',
        short: 'Sparrow API testing platform',
        focus: 'frontend',
        summary: 'Contributed to Sparrow, a complex end-to-end API testing platform supporting both web and desktop environments.',
        metrics: [],
        built: [
          'Developed and maintained core frontend features using Svelte.',
          'Enhanced the Test Results module by improving data rendering efficiency and UI clarity for large-scale test executions.',
          'Built and managed the Admin Panel for paid plan downgrades, automating downgrade workflows and implementing secure access controls.',
        ],
        stack: ['Svelte'],
      },
      {
        id: 'fullstack-intern',
        date: 'June 2024 – August 2024',
        title: 'Full Stack Developer Intern | Datacode',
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

  export const technical: TechnicalContent = {
    groups: [
      {
        focus: 'frontend',
        title: 'Frontend',
        skills: [
          { name: 'React + TypeScript', proof: 'Billing, jobs, teams and interview screens for a production hiring platform.' },
          { name: 'React Flow', proof: 'The drag-and-drop hiring pipeline builder, with validation and free stage ordering.' },
          { name: 'Media in the browser', proof: 'MediaRecorder and Web Audio for mixed recordings, MediaSource for seekable WebM playback.' },
          { name: 'Auth flows', proof: 'Google, Microsoft and LinkedIn SSO, One Tap, two-step verification.' },
          { name: 'Data + state', proof: 'URL-driven filters, stale-response guards and batched bulk actions on large candidate lists.' },
          { name: 'Real-time UI', proof: 'LiveKit and WebSockets for live interviews and proctoring; Socket.IO for collaboration.' },
          { name: 'Testing', proof: 'Vitest for UI logic, from pipeline ordering rules to billing helpers.' },
        ],
      },
      {
        focus: 'backend',
        title: 'Backend',
        skills: [
          { name: 'FastAPI + PostgreSQL', proof: 'REST APIs for sign-in, bulk screening and ATS integrations.' },
          { name: 'Celery + Redis', proof: 'Background workers tuned from 65%+ idle CPU down to 20–40%.' },
          { name: 'Node.js + Express', proof: 'REST endpoints for authentication and order management at Datacode.' },
          { name: 'Stripe', proof: 'Paid trials, annual plans and coupons.' },
        ],
      },
    ],
  }

  // Always on the page, under the journey canvas.
  export const experience: ExperienceContent = {
    title: 'Experience',
    educationTitle: 'Education',
    education: {
      degree: 'B.Tech in Computer Science',
      school: 'Medicaps University',
      date: '2021 – 2025',
    },
    alsoTitle: 'Also work with',
    also: 'JavaScript, HTML, CSS, Tailwind CSS, Redux Toolkit, Svelte, MongoDB, MySQL, Docker, OAuth 2.0',
  }

  export const closing: ClosingContent = {
    answer: 'When do we start?',
    cta: CONTACT,
    email: contactEmail,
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
