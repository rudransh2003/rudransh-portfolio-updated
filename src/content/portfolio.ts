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
    role: 'Software Engineer',
    company: 'Techdome',
    // Follows "Name, Role at Company." under the hero headline.
    intro:
      'I build production voice AI and LLM backends in Python and FastAPI, with React and TypeScript on the front. At Techdome, I built the AI phone screening agent for JustInterview.AI, from telephony and real-time speech to guardrails and human review.',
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
        'More of this: reliable AI products that solve real user problems. Open to AI, backend and full-stack roles.',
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
        short: 'AI voice agent, LLM orchestration & hiring workflows',
        focus: 'fullstack',
        summary:
          'At Techdome, I build JustInterview.AI: an AI voice agent that screens candidates by phone, and the hiring platform around it.',
        metrics: [
          { value: '14', label: 'campus drives supported by bulk screening' },
          { value: '5,000+', label: 'applicants screened through the platform, 20+ hires' },
          { value: '770+', label: 'tests covering the campus module' },
          { value: '500+', label: 'customer organisations with in-product support' },
        ],
        built: [
          'Built an AI voice agent end to end (LiveKit, Plivo) that phones candidates, captures recording consent, asks job-specific questions with contextual follow-ups and returns scored reports.',
          'Designed code-controlled LLM orchestration: the model plans questions from the job description and resume and classifies replies, while code enforces call flow, limits and fallbacks.',
          'Built real-time speech in English, Hindi and Hinglish with mid-call language switching, STT/TTS provider failover, adaptive end-of-turn detection and interruption handling.',
          'Built explainable scoring: the LLM extracts and labels answers, such as notice period, then fixed rules score them.',
          'Added guardrails in code: protected topics are blocked, and only complete, high-scoring calls that meet every criterion advance automatically. The rest go to human review, with audited overrides and no automatic rejection.',
          'Made calls reliable with concurrency locks, idempotent event handling, retries and stuck-call recovery, and added Grafana dashboards and alerts for call outcomes, failures and p50/p95 reply latency.',
          'Led customer onboarding calls, gathered feedback and planned enhancements with the product manager.',
          'Diagnosed production issues on Azure with live logs and KQL queries, tracing dropped interviews and calls, slow interview starts, failing API endpoints and database connection exhaustion.',
          'Built a visual hiring pipeline builder (React Flow) where recruiters connect screening, AI call, interview and assessment stages, with score rules that advance, hold or reject candidates and impact previews before edits.',
          'Built a Celery bulk-screening pipeline for campus recruitment, and a GitHub Actions CI pipeline that runs tests and reports coverage on every pull request.',
          'Built a provider-neutral ATS integration framework (Keka, Greenhouse, Zoho) with a shared sync engine.',
          'Implemented Google, LinkedIn and Microsoft SSO and Google One Tap login/signup across frontend and backend.',
          'Connected an AI support chatbot to Jira so users can raise tickets from chat.',
          'Built the React/TypeScript flow for live AI voice interviews, with session resume after network drops, live proctoring over WebSockets and in-browser recording.',
        ],
        stack: [
          'Python',
          'FastAPI',
          'LiveKit',
          'Plivo',
          'DeepSeek',
          'Azure AI Foundry',
          'Celery',
          'Redis',
          'PostgreSQL',
          'React',
          'TypeScript',
          'React Flow',
          'WebSockets',
          'Grafana',
          'KQL',
          'GitHub Actions',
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
        summary: 'Built frontend and backend features across an e-commerce platform and a tax compliance platform.',
        metrics: [],
        built: [
          'Led development of Dolphin, an e-commerce platform for electronics, with a React.js frontend and an Express.js and PostgreSQL backend, including secure REST endpoints for authentication and orders.',
          'Built frontend and backend features for Tax-Rules, a tax compliance platform, including REST API integration and real-time interaction with CA/CS professionals.',
        ],
        stack: ['React.js', 'Redux Toolkit', 'Express.js', 'PostgreSQL', 'REST APIs', 'JWT', 'Socket.IO'],
      },
    ],
  }

  export const technical: TechnicalContent = {
    groups: [
      {
        focus: 'backend',
        title: 'AI & Voice',
        skills: [
          { name: 'LLM orchestration', proof: 'Question planning and reply classification with DeepSeek on Azure, inside a call flow controlled by code.' },
          { name: 'Voice agents', proof: 'LiveKit and Plivo phone calls with turn detection, interruption handling and stuck-call recovery.' },
          { name: 'Streaming STT/TTS', proof: 'Gemini, Deepgram, Sarvam and ElevenLabs, with failover between providers.' },
          { name: 'Context engineering', proof: 'Job description, resume and recruiter instructions assembled into each call.' },
          { name: 'Structured extraction + guardrails', proof: 'Spoken answers turned into values for rule-based scoring, with protected topics blocked in code.' },
        ],
      },
      {
        focus: 'frontend',
        title: 'Frontend',
        skills: [
          { name: 'React + TypeScript', proof: 'Billing, jobs, teams and interview screens for a production hiring platform.' },
          { name: 'React Flow', proof: 'The drag-and-drop hiring pipeline builder, with validation and free stage ordering.' },
          { name: 'Media in the browser', proof: 'MediaRecorder and Web Audio for mixed recordings, MediaSource for seekable WebM playback.' },
          { name: 'Auth flows', proof: 'Google, Microsoft and LinkedIn SSO, plus Google One Tap login and signup.' },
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
          { name: 'Celery + Redis', proof: 'Bulk candidate screening for 14 campus drives and 5,000+ applicants.' },
          { name: 'Node.js + Express', proof: 'REST endpoints for authentication and order management at Datacode.' },
          { name: 'Azure + observability', proof: 'Live logs and KQL to trace production issues; Grafana dashboards and alerts for AI calls.' },
          { name: 'CI + testing', proof: 'GitHub Actions running tests and coverage on every pull request, with Pytest, Jest and Cypress.' },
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