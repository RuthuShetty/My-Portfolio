/**
 * CENTRAL PORTFOLIO DATA & LINKS CONFIGURATION
 * ------------------------------------------------------------
 * Update your external URLs (GitHub, LinkedIn, Email, Resume PDF)
 * right here without touching any UI component files.
 */

export const SITE_LINKS = {
  github: 'https://github.com/RuthuShetty?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/ruthushetty/',
  email: 'mailto:ruthusathish@gmail.com',
  emailAddress: 'ruthusathish@gmail.com',
  resume: '/Ruthu_S_Resume.pdf',
};

export const RESUME_DATA = {
  windowTitle: 'POKÉDEX — RESUME',
  title: 'RUTHU S — RESUME',
  description:
    'A little overview of my education, technical skills, projects and experience.',
  viewLabel: 'VIEW RESUME',
  downloadLabel: 'DOWNLOAD RESUME',
  filePath: SITE_LINKS.resume,
  fileName: 'Ruthu_S_Resume.pdf',
};

export const BIRTHDATE = {
  year: 2006,
  month: 2,
  day: 2,
};

export const HERO_DATA = {
  playerLabel: 'PLAYER: RUTHU S',
  heartsCount: 4,
  locationLabel: 'BANGALORE, INDIA',
  locationUrl:
    'https://www.google.com/maps/place/Bengaluru,+Karnataka/@12.9879251,77.4571582,11z/data=!3m1!4b1!4m6!3m5!1s0x3bae1670c9b44e6d:0xf8dfc3e8517e4fe0!8m2!3d12.9628957!4d77.57754!16zL20vMDljMTc?entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D',
  titleTop: 'MY',
  titleBottom: 'PORTFOLIO',
};

export const NAV_ITEMS = [
  { id: 'about', label: 'About Me', type: 'scroll', target: '#about-me', tooltip: ':D' },
  {
    id: 'resume',
    label: 'Resume',
    type: 'resume',
    href: SITE_LINKS.resume,
    tooltip: 'click to see my resume',
  },
  {
    id: 'github',
    label: 'GitHub',
    type: 'external',
    href: SITE_LINKS.github,
    tooltip: 'click to see my repository',
  },
  {
    id: 'email',
    label: 'Email',
    type: 'copy-email',
    email: SITE_LINKS.emailAddress,
    tooltip: `Click to copy ${SITE_LINKS.emailAddress}`,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    type: 'external',
    href: SITE_LINKS.linkedin,
    tooltip: 'click to see my LinkedIn',
  },
  {
    id: 'secret-cat',
    label: 'My Cat (Secret)',
    type: 'secret',
    target: '#secret-cat',
    tooltip: '???',
  },
];

export const PROFILE_DATA = {
  heading: 'HELLO, TRAINER!!',
  fields: [
    { label: 'Username', value: 'Ruthu S' },
    { label: 'Current Role', value: '3rd Year CSE Engineering Student' },
    { label: 'Mission', value: 'To discover and learn a little bit of everything possible' },
    {
      label: 'Current Quest',
      value: 'Building projects, expanding my skillset and growing at my own pace',
    },
  ],
};

export const SKILLS_DATA = {
  heading: 'SKILL TREE',
  skills: [
    'Full-Stack Development',
    'API Integration',
    'Cybersecurity Fundamentals',
    'ETL Workflows',
    'Exploratory Data Analysis (EDA)',
    'Computer Networks',
    'Analytical / Creative Thinking',
    'Problem Solving',
    'Open to New Perspectives',
    'Teamwork / Adaptability',
  ],
};

export const TOOLKIT_DATA = {
  heading: 'MY TOOLKIT',
  categories: [
    {
      name: 'Languages',
      items: ['Python', 'C / C++', 'Java', 'JavaScript', 'TypeScript', 'SQL'],
    },
    {
      name: 'Frameworks & Tools',
      items: [
        'React',
        'FastAPI',
        'Node.js',
        'MongoDB',
        'PostgreSQL',
        'Git',
        'GitHub',
        'Tableau',
        'Pandas',
        'NumPy',
      ],
    },
    {
      name: 'Domain & Other Skills',
      items: [
        'ETL Pipelines',
        'Data Cleaning',
        'Database Management',
        'Data Visualization',
        'Cybersecurity Fundamentals',
        'Authentication & Access Control',
      ],
    },
  ],
};

export const EDUCATION_DATA = {
  heading: 'PLAYER RECORDS',
  records: [
    { label: 'Education', value: 'B.E. Computer Science' },
    { label: 'Institution', value: 'Dayananda Sagar College of Engineering (DSCE)' },
    { label: 'Batch', value: '2024 – 2028' },
    { label: 'Current Year', value: '3rd Year' },
  ],
  exploringLabel: 'Currently Exploring',
  exploring: [
    'Data Engineering',
    'Software Development',
    'Full-stack Development',
    'Game Development',
    'Data Analytics & Visualization',
    'Cybersecurity',
  ],
};

export const PROJECT_DATA = {
  heading: 'POKÉDEX (PROJECTS)',
  project: {
    name: 'Fragmetrics',
    url: 'https://fragmetricsgg.vercel.app/',
    description:
      'A gaming analytics data pipeline and dashboard, focused on player performance, match analysis and insights.',
    tags: ['Python', 'FastAPI', 'TypeScript', 'React', 'Pandas', 'NumPy', 'PostgreSQL'],
  },
};

export const TODO_STATUS_META = {
  full: {
    label: 'Fully done :D',
  },
  half: {
    label: 'Halfway there :0',
  },
  empty: {
    label: 'Not yet started :(',
  },
};

export const TODO_DATA = {
  heading: 'TO-DO-LIST',
  items: [
    {
      id: 'learning-linux',
      label: 'Learning Linux',
      status: 'half',
    },
    {
      id: 'telemetry-event-bus',
      label: 'Mini game-telemetry event bus (project)',
      status: 'half',
    },
  ],
  note: 'constantly updating this',
};

export const ABOUT_DATA = {
  heading: 'ABOUT ME',
  paragraphs: [
    "Hey! I'm Ruthu, a Computer Science Engineering student who enjoys exploring technology, building things and learning something new along the way.",
    "I'm particularly interested in software and front-end development, working with data, uncovering patterns, finding meaningful insights and exploring everything I possibly can. I tend to combine creativity and art with problem-solving, turning my ideas into actual working projects.",
    'I\'m also part of a college club called "Mudita", contributing as a volunteer as well as the head of one of the subteams \'Content\'. I work alongside people who believe in giving back to society and are dedicated to community service through social initiatives, educational outreach, and volunteering activities while working towards the betterment of society.',
    'Outside of technology, I enjoy gaming, music, art and reading.',
  ],
  interests: ['Gaming', 'Music', 'Art', 'Reading'],
};

export const SIDE_QUEST_POKEDEX = {
  Gaming: {
    id: 'gaming',
    label: 'Gaming',
    src: '/assets/gaming-pokedex.webp',
    alt: 'Pink pixel-art Gaming Pokédex displaying a game controller and 10 game icons: Uncharted, Horizon (Aloy), Minecraft, OMORI, Little Nightmares, Poppy Playtime, Five Nights at Freddy’s, Valorant, a yellow star-and-orbit icon, and Roblox',
    darkSrc: '/assets/gaming-pokedex-dark.webp',
    darkAlt: 'Blue pixel-art Gaming Pokédex displaying a game controller and 10 game icons: Uncharted, Horizon (Aloy), Minecraft, OMORI, Little Nightmares, Poppy Playtime, Five Nights at Freddy’s, Valorant, a yellow star-and-orbit icon, and Roblox',
  },
  Music: {
    id: 'music',
    label: 'Music',
    src: '/assets/music-pokedex.webp',
    alt: 'Pink pixel-art Music Pokédex displaying a vinyl record and 10 album covers including The Neighbourhood, Joji (Nectar), TV Girl (Who Really Cares), and 7 other floral, portrait, blue-and-white, and twilight covers',
    darkSrc: '/assets/music-pokedex-dark.webp',
    darkAlt: 'Blue pixel-art Music Pokédex displaying a vinyl record and 10 album covers including The Neighbourhood, Joji (Nectar), TV Girl (Who Really Cares), and 7 other floral, portrait, blue-and-white, and twilight covers',
  },
  Art: {
    id: 'art',
    label: 'Art',
    src: '/assets/art-pokedex.webp',
    alt: 'Pink pixel-art Art Pokédex displaying a paint palette and 10 artworks and crafts: painted black cat, anime pencil sketches, papercraft pink tulip, blocky black cat, spotted whale shark, blocky bee, Starry Night cat painting, papercraft lantern, and Oikawa anime drawing',
    darkSrc: '/assets/art-pokedex-dark.webp',
    darkAlt: 'Blue pixel-art Art Pokédex displaying a paint palette and 10 artworks and crafts: painted black cat, anime pencil sketches, papercraft pink tulip, blocky black cat, spotted whale shark, blocky bee, Starry Night cat painting, papercraft lantern, and Oikawa anime drawing',
  },
  Reading: {
    id: 'reading',
    label: 'Reading',
    src: '/assets/reading-pokedex.webp',
    alt: 'Pink pixel-art Reading Pokédex displaying a journal book and 10 book covers including The Song of Achilles, Keeper of the Lost Cities, Call Me by Your Name, Haikyuu!! Volume 1, Anne of Green Gables, and 5 other illustrated covers',
    darkSrc: '/assets/reading-pokedex-dark.webp',
    darkAlt: 'Blue pixel-art Reading Pokédex displaying a journal book and 10 book covers including The Song of Achilles, Keeper of the Lost Cities, Call Me by Your Name, Haikyuu!! Volume 1, Anne of Green Gables, and 5 other illustrated covers',
  },
};

export const SECRET_CAT_DATA = {
  heading: 'YOU FOUND THE SECRET!!',
  subheading: 'Meet my little companion.',
  achievement: 'Achievement Unlocked: Professional Cat Appreciation.',
  caption:
    'my loyal supporter who loves sitting on my laptop while I work since it gets warm',
};

export const FOOTER_DATA = {
  title: 'thank you for stopping by :3',
  subtitle: 'made with the help of my cat',
  credit: '♫ Background Music: Lost, Then Found! - OMORI OST',
};

export const ACHIEVEMENTS_DATA = {
  heading: 'TRAINER ACHIEVEMENTS',
  subtitle: 'Collectible milestone badges from my journey — click any badge to inspect it.',
  modalWindowTitle: 'TRAINER ACHIEVEMENTS',
  items: [
    {
      id: 'first-steps',
      name: 'First Steps',
      description: 'Started my Computer Science Engineering journey.',
      icon: 'boulder',
    },
    {
      id: 'code-explorer',
      name: 'Code Explorer',
      description: 'Exploring programming languages and software development.',
      icon: 'cascade',
    },
    {
      id: 'data-detective',
      name: 'Data Detective',
      description: 'Exploring data analysis and uncovering meaningful insights.',
      icon: 'thunder',
    },
    {
      id: 'project-builder',
      name: 'Project Builder',
      description: 'Turning ideas into working projects.',
      icon: 'rainbow',
    },
    {
      id: 'team-player',
      name: 'Team Player',
      description: 'Collaborating and contributing through teamwork.',
      icon: 'soul',
    },
    {
      id: 'creative-mind',
      name: 'Creative Mind',
      description: 'Combining creativity, artwork and problem-solving.',
      icon: 'marsh',
    },
    {
      id: 'community-contributor',
      name: 'Community Contributor',
      description: 'Participating in social initiatives and volunteering through Mudita.',
      icon: 'volcano',
    },
    {
      id: 'lifelong-learner',
      name: 'Lifelong Learner',
      description: 'Continuously learning new skills and exploring new technologies at my own pace.',
      icon: 'earth',
    },
  ],
};
