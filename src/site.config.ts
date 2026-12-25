// ─────────────────────────────────────────────────────────────
//  Your details. Edit this file first.
//  Anything in [brackets] is a placeholder to replace.
//  Leave a link as '' to hide it.
// ─────────────────────────────────────────────────────────────

export const site = {
  url: 'https://bassamtiano.com',
  logo: 'bassamtiano',
  name: {
    first: 'Bassamtiano',
    middle: 'Renaufalgi',
    last: 'Irnawan',
    short: 'Bassamtiano R. Irnawan',
  },
  // How your name appears in author lists (bolded on the Publications page).
  authorName: 'B. R. Irnawan',
  location: 'Tokyo, Japan',
  description:
    'Bassamtiano R. Irnawan — research on video reasoning, multimodal models and machine learning for healthcare, plus projects, a devlog and notes.',
  bio: '[Your title] at the Artificial Intelligence Research Center (AIRC), AIST. I work on video reasoning, multimodal models and machine learning for healthcare. [One sentence about you.]',

  links: {
    email: 'bassamtiano@gmail.com',
    scholar: 'https://scholar.google.com/citations?user=TMauiIgAAAAJ',
    github: 'https://github.com/bassamtiano',
    cv: '', // e.g. '/cv.pdf' after putting cv.pdf in the public/ folder
  },

  // Shown small in the footer. Leave '' to hide.
  social: {
    linkedin: 'https://linkedin.com/in/bassamtiano',
    x: 'https://twitter.com/bassamtiano',
    bluesky: 'https://bsky.app/profile/bassamtiano.bsky.social',
  },

  // Picture used when a link to the site is shared (LINE, X, Slack…).
  shareImage: '/profile.jpg',

  // The two floating labels next to your character on the home page.
  status: {
    research: '[Current research focus]',
    gamedev: '[Current milestone]',
  },

  // Character image for the home page. Put a PNG/WebP with a transparent
  // background in public/ and set the path, e.g. '/character.png'.
  // Leave '' to show your initials instead. (3D comes later.)
  character: '',
  initials: 'BRI',
};

// Research interests. The id is used in URLs (/publications/<id>/)
// and in the `topics:` list of each paper in src/data/publications.yaml.
export const topics = [
  { id: 'video-reasoning', label: 'Video reasoning' },
  { id: 'multimodal-llms', label: 'Multimodal LLMs' },
  { id: 'fake-video-detection', label: 'Fake video detection' },
  { id: 'ml-for-healthcare', label: 'ML for healthcare' },
] as const;

// Blog categories. The id goes in a post's `category:` field.
export const blogCategories = [
  { id: 'news', label: 'News', color: '#2F5D8A' },
  { id: 'research', label: 'Research', color: '#5B4B8A' },
  { id: 'devlog', label: 'Devlog', color: '#3F6B4E' },
  { id: 'hobby', label: 'Hobby', color: '#9A4E2C' },
  { id: 'discovery', label: 'Discovery', color: '#8C6A1F' },
] as const;

// Project categories. The id goes in a project's `category:` field.
export const projectCategories = [
  { id: 'research', label: 'Research', color: '#5B4B8A' },
  { id: 'tools', label: 'Tools & apps', color: '#2F5D8A' },
  { id: 'games', label: 'Games', color: '#3F6B4E' },
] as const;

export const projectStatuses = {
  active: 'Active',
  'in-progress': 'In progress',
  paused: 'Paused',
  completed: 'Completed',
  archived: 'Archived',
} as const;

// Button labels for project links, in the order you write them.
export const projectLinkLabels: Record<string, string> = {
  paper: 'Paper',
  code: 'Code',
  repo: 'Repo',
  demo: 'Demo',
  play: 'Play',
  docs: 'Docs',
  video: 'Video',
  website: 'Website',
};
