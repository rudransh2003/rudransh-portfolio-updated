// Shapes of the content in src/content/portfolio.ts.
// Logic files import these types; they never contain copy themselves.

export type Focus = 'frontend' | 'backend' | 'fullstack'

export interface Profile {
  name: string
  role: string
  company?: string
  /** One or two sentences under the hero headline. */
  intro: string
  links: { label: string; href: string; icon: LinkIcon }[]
}

export type LinkIcon = 'github' | 'linkedin' | 'resume' | 'email'

export interface Milestone {
  id: string
  date?: string
  title: string
  /** One-liner shown on the canvas node. */
  short: string
  focus: Focus
  /** One sentence. */
  summary: string
  /** Headline numbers shown as tiles at the top of the detail panel. */
  metrics: { value: string; label: string }[]
  /** Full contribution details shown in the detail panel. */
  built: string[]
  stack: string[]
  media?: { src: string; alt: string }
}

export interface JourneyContent {
  start: { label: string; caption: string }
  end: { label: string; title: string; summary: string; cta: { label: string; href: string } }
  /** Groups for the library panel; `ids` are milestone ids. */
  categories: { title: string; ids: string[] }[]
  milestones: Milestone[]
}

export interface UiLabels {
  run: string
  next: string
  prev: string
  restart: string
  skip: string
  close: string
  built: string
  stack: string
  keyboardHint: string
  library: { title: string; hint: string; onCanvas: string; reset: string; open: string; close: string }
  remove: string
}

// ── The Interview: every section is a stage of an interview ──

export type StageId = 'intro' | 'work' | 'technical' | 'questions'

export interface InterviewStage {
  id: StageId
  number: string
  /** Short label for the progress rail. */
  short: string
  /** What the interviewer asks; the section heading. */
  question: string
  subtitle?: string
}

export interface InterviewContent {
  /** Your spoken answer to stage 01, typed out live in the hero. */
  answer: string
  scrollHint: string
  stages: InterviewStage[]
}

export interface Skill {
  name: string
  /** One line of proof: where you actually used it. */
  proof: string
}

export interface TechnicalContent {
  groups: { focus: 'frontend' | 'backend'; title: string; skills: Skill[] }[]
}

export interface ClosingContent {
  answer: string
  cta: { label: string; href: string }
  email: string
  footer: string
}

export interface ExperienceContent {
  title: string
  educationTitle: string
  education: { degree: string; school: string; date: string }
  alsoTitle: string
  also: string
}
