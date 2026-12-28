// app/data.ts
// Shared portfolio content and factual knowledge used by the website and chatbot.
import notesJson from '../data/notes.json';
import blogsJson from '../data/blogs.json';

export type NoteSection = {
  heading: string;
  points: string[];
};

export type NoteItem = {
  slug: string;
  title: string;
  summary: string;
  sections: NoteSection[];
};

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  paragraphs: string[];
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  liveUrl?: string;
  description: string;
  contribution: string;
  technologies: string[];
  visibility: 'public' | 'confidential';
};

export const notes: NoteItem[] = notesJson as NoteItem[];
export const blogs: BlogPost[] = blogsJson as BlogPost[];

export const profileKnowledge = {
  name: 'Srijan Pokhrel',
  headline: 'AI/ML Engineer & Software Engineer',
  location: 'Kathmandu, Nepal',
  website: 'https://www.srijanpokhrel.com.np',
  linkedin: 'https://www.linkedin.com/in/srijanpokhrel',
  email: 'srijan.082msise017@tcioe.edu.np',
  calendly: 'https://calendly.com/srijan-082msise017-tcioe/30min',
  artworkCaption:
    'My beautiful Nepal! 🇳🇵❤️ From my favourite Swayambhu to Pashupatinath, from the mighty Himalayas to the green hills and beautiful Terai. Temples, mountains, greenery, and a whole lot of love. Proud to call this little paradise my home! 🏔️🌿',

  introduction:
    'Srijan Pokhrel is an AI/ML Engineer and Software Engineer in Kathmandu, pursuing an M.Sc. in Informatics and Intelligent Systems Engineering. His current work focuses on AI, software and automation.',

  about: [
    'His work spans artificial intelligence, machine learning and software engineering, from the initial problem to a working product.',
    'His experience includes AI integrations, automation, business applications, mobile applications, data workflows, computer vision and NLP.',
    'He learns new technologies as projects require them and focuses on practical, usable software.',
    'Some client work is confidential. Private details are not published, but the general engineering can be discussed.'
  ],

  personality: 'Curious, practical and experimental, with patience for debugging.',

  philosophy:
    'Understand the problem, build the right solution, keep it maintainable and ship something people can use.',

  specialties: [
    'Artificial Intelligence and Machine Learning',
    'AI Integration and Automation',
    'Computer Vision',
    'Natural Language Processing',
    'Full-Stack Software Engineering',
    'Backend and API Development',
    'Data Processing and SQL',
    'Mobile Application Development',
    'Software Architecture and Product Development'
  ],

  technicalSkills: {
    programming: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'C', 'C++'],
    frontend: ['React', 'Next.js', 'React Native', 'Tailwind CSS', 'HTML', 'CSS'],
    backend: ['Node.js', 'REST APIs', 'WebSockets', 'Prisma'],
    databases: ['PostgreSQL', 'MySQL', 'MariaDB', 'Redis'],
    aiAndMachineLearning: [
      'Machine Learning',
      'Computer Vision',
      'Natural Language Processing',
      'TensorFlow',
      'Data Preprocessing',
      'Model Evaluation',
      'AI API Integration'
    ],
    toolsAndPlatforms: ['Git', 'GitHub', 'Docker', 'WordPress', 'Shopify', 'AWS']
  },

  education: [
    {
      degree: 'M.Sc. in Informatics and Intelligent Systems Engineering',
      institution: 'IOE, Thapathali Campus, Tribhuvan University',
      location: 'Kathmandu, Nepal',
      period: 'February 2026 – Present'
    },
    {
      degree: 'B.E. in Computer Engineering',
      institution: 'IOE, Purwanchal Campus, Tribhuvan University',
      location: 'Dharan, Nepal',
      period: '2019 – 2024'
    }
  ],

  experience: [
    {
      organization: 'Foxbeep',
      role: 'Software Engineering & AI Solutions',
      period: 'July 2025 – Present',
      description: 'Currently working on software products and AI-powered automation.',
      highlights: [
        'Building AI integrations and automation workflows.',
        'Developing full-stack applications and backend services.',
        'Contributing to product requirements and architecture.'
      ]
    },
    {
      organization: 'Arihant Multifibres',
      role: 'Junior Data Specialist',
      period: 'May 2024 – September 2024',
      description: 'Worked with business and operational data using Python, SQL and Excel.',
      highlights: [
        'Processed and explored structured business data.',
        'Used SQL queries and spreadsheets for reporting and analysis.',
        'Applied Python to data processing tasks.',
        'Learned how reliable data supports operational decisions.'
      ]
    },
    {
      organization: 'Quest English Boarding School',
      role: 'Lecturer & Lab Instructor',
      period: 'July 2022 – February 2024',
      description:
        'Taught programming and computing fundamentals in a classroom and laboratory environment.',
      highlights: [
        'Taught Python and C programming.',
        'Introduced students to QBASIC and MS Access.',
        'Explained technical concepts using practical examples and exercises.'
      ]
    }
  ],

  certificationsAndAwards: [
    'Supervised Machine Learning — Coursera, July 2023',
    'First Place — ACES Web Development Competition, September 2023'
  ],

  languages: ['English', 'Nepali']
} as const;

export const projects: Project[] = [
  {
    slug: '3d-portfolio',
    title: '3D Portfolio | Scroll-Driven Experience',
    category: 'Interactive Design · 3D Web Experience',
    liveUrl: 'https://3d.srijanpokhrel.com.np',
    description:
      'A separate portfolio experience featuring scroll-driven 3D visuals and interactive storytelling.',
    contribution:
      'An independent web experience presenting portfolio work through a three-dimensional, scroll-based interface.',
    technologies: ['3D Web Design', 'Scroll-Driven Interaction'],
    visibility: 'public'
  },
  {
    slug: 'ai-based-portfolio-assistant',
    title: 'AI-Based Portfolio Assistant',
    category: 'AI · Natural Language Processing',
    description:
      'An AI-powered assistant designed to provide concise and informative responses about my portfolio and projects.',
    contribution:
      'Developed the AI model and integrated it with the portfolio website to enable seamless interaction and information retrieval.',
    technologies: ['Python', 'Machine Learning', 'Natural Language Processing'],
    visibility: 'public'
  },
  {
    slug: 'kati-rupaya',
    title: 'nepali-currency-recognization-system',
    category: 'Computer Vision · Machine Learning · Mobile',
    description:
      'A mobile-oriented computer vision project designed to recognize Nepali banknotes and communicate the result through audio and visual feedback.',
    contribution:
      'Worked on the machine learning and application aspects of currency recognition, considering practical conditions such as lighting changes, camera angles, folded notes and real-world image variation.',
    technologies: ['Python', 'Machine Learning', 'Computer Vision', 'Image Processing'],
    visibility: 'public'
  },
  {
    slug: 'solubility-prediction',
    title: 'Aqueous Solubility Prediction Model',
    category: 'Machine Learning · Scientific Computing',
    description:
      'A machine learning project exploring the prediction of molecular aqueous solubility from molecular features and descriptors.',
    contribution:
      'Worked on preparing structured model inputs from molecular descriptors and exploring regression-based prediction techniques.',
    technologies: ['Python', 'Machine Learning', 'Data Preprocessing', 'Molecular Descriptors', 'Regression'],
    visibility: 'public'
  },
  {
    slug: 'nepali-unicode-converter',
    title: 'Romanized Nepali to Unicode Converter',
    category: 'Language Technology · NLP · Search',
    description:
      'A Nepali typing utility that converts Romanized Nepali input into Nepali Unicode text, supported by a dictionary containing more than 500,000 words.',
    contribution:
      'Built the conversion experience using transliteration logic, dictionary data and Trie-based search to support fast Nepali typing.',
    technologies: ['JavaScript', 'React', 'Sanscript', 'Trie', 'JSON', 'Unicode'],
    visibility: 'public'
  },
  {
    slug: 'business-management-systems',
    title: 'HMS, IMS, College & Office Task Systems',
    category: 'Business Software · Full-Stack Engineering',
    description:
      'A range of management applications built around operational workflows for organizations and businesses.',
    contribution:
      'Experience includes application development, backend workflows, data management, dashboards, APIs and business process implementation. Individual client details are not disclosed where confidentiality applies.',
    technologies: ['React', 'Next.js', 'Node.js', 'PHP', 'Laravel', 'SQL', 'REST APIs'],
    visibility: 'confidential'
  },
  {
    slug: 'confidential-client-software',
    title: 'Confidential Client Software',
    category: 'Client Projects · Software Engineering',
    description:
      'Additional software products developed for client requirements across business operations and digital workflows.',
    contribution:
      'Work has included custom application features, backend services, database design, integrations, dashboards and workflow automation. Client names, private product details and demonstrations are intentionally not published.',
    technologies: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'MySQL', 'REST APIs', 'Redis'],
    visibility: 'confidential'
  }
];

export const frequentlyAskedQuestions = [
  {
    question: 'Who is Srijan Pokhrel?',
    answer:
      'Srijan Pokhrel is an AI/ML Engineer and Software Engineer in Kathmandu, pursuing an M.Sc. in Informatics and Intelligent Systems Engineering.'
  },
  {
    question: 'What does Srijan specialize in?',
    answer: 'AI and machine learning, AI automation, computer vision, NLP and software engineering.'
  },
  {
    question: 'What technologies does Srijan use?',
    answer:
      'Python, TensorFlow, JavaScript, TypeScript, React, Next.js, Node.js, React Native, PostgreSQL, MySQL, Prisma, Redis and WebSockets.'
  },
  {
    question: 'What is Srijan doing currently?',
    answer:
      'He is studying for his M.Sc. and working on software and AI automation at Foxbeep.'
  },
  {
    question: 'Has Srijan built production software?',
    answer:
      'Yes. His experience includes AI integrations, automation, business applications, mobile applications and APIs.'
  },
  {
    question: 'Why are some projects not displayed?',
    answer:
      'They are client projects under confidentiality. The general engineering and technologies can still be discussed.'
  },
  {
    question: 'What AI and ML work has Srijan done?',
    answer:
      'Nepali banknote recognition, molecular solubility prediction, Romanized Nepali to Unicode language tooling, and current AI automation work.'
  },
  {
    question: 'What is Srijan studying?',
    answer:
      'An M.Sc. in Informatics and Intelligent Systems Engineering at IOE Thapathali Campus, Tribhuvan University.'
  },
  {
    question: 'Where is Srijan based?',
    answer: 'Kathmandu, Nepal.'
  },
  {
    question: 'How can I contact Srijan?',
    answer:
      'Email srijan.082msise017@tcioe.edu.np, visit srijanpokhrel.com.np or connect at linkedin.com/in/srijanpokhrel.'
  },
  {
    question: 'Is Srijan open to work?',
    answer:
      'Yes! He is currently working as an AI/Software Engineer and CTO at Foxbeep, and he can manage time for the right opportunity or collaboration. Please email srijan.082msise017@tcioe.edu.np (he will reply within 1 hour) or book a 30-minute meeting at https://calendly.com/srijan-082msise017-tcioe/30min.'
  }
];

/** Creates factual context for the server-side portfolio assistant (Sumi). */
export function buildKnowledgeContext(): string {
  const skillGroups = Object.entries(profileKnowledge.technicalSkills)
    .map(([group, skills]) => `${group}: ${skills.join(', ')}`)
    .join('\n');

  const education = profileKnowledge.education
    .map(
      (item) =>
        `${item.degree} — ${item.institution}, ${item.location} (${item.period})`
    )
    .join('\n');

  const experience = profileKnowledge.experience
    .map(
      (item) =>
        `${item.organization} — ${item.role} (${item.period})\n${item.description}\n` +
        item.highlights.map((highlight) => `- ${highlight}`).join('\n')
    )
    .join('\n\n');

  const projectContext = projects
    .map(
      (project) =>
        `${project.title}\nCategory: ${project.category}\n` +
        `Description: ${project.description}\n` +
        `Contribution: ${project.contribution}\n` +
        `Technologies: ${project.technologies.join(', ')}\n` +
        `Visibility: ${project.visibility}`
    )
    .join('\n\n');

  const faq = frequentlyAskedQuestions
    .map((item) => `Q: ${item.question}\nA: ${item.answer}`)
    .join('\n\n');

  const noteTitles = notes
    .map((note) => `${note.title}: ${note.summary}`)
    .join('\n');
  const blogTitles = blogs
    .map((blog) => `${blog.title} (${blog.date}): ${blog.summary}`)
    .join('\n');

  return `
PORTFOLIO KNOWLEDGE BASE

IDENTITY
Name: ${profileKnowledge.name}
Professional headline: ${profileKnowledge.headline}
Location: ${profileKnowledge.location}
Website: ${profileKnowledge.website}
LinkedIn: ${profileKnowledge.linkedin}
Email: ${profileKnowledge.email}
Calendly (30-min meeting): ${profileKnowledge.calendly}

FEATURED NEPAL ARTWORK
${profileKnowledge.artworkCaption}

INTRODUCTION
${profileKnowledge.introduction}

ABOUT
${profileKnowledge.about.join('\n\n')}

PERSONALITY
${profileKnowledge.personality}

ENGINEERING PHILOSOPHY
${profileKnowledge.philosophy}

SPECIALTIES
${profileKnowledge.specialties.join(', ')}

TECHNICAL SKILLS
${skillGroups}

EDUCATION
${education}

PROFESSIONAL EXPERIENCE
${experience}

CERTIFICATIONS AND AWARDS
${profileKnowledge.certificationsAndAwards.join('\n')}

LANGUAGES
${profileKnowledge.languages.join(', ')}

PROJECTS
${projectContext}

NOTES PUBLISHED ON THE WEBSITE
${noteTitles}

BLOG POSTS PUBLISHED ON THE WEBSITE
${blogTitles}

FREQUENTLY ASKED QUESTIONS
${faq}

ASSISTANT GUIDELINES
- You are Sumi, the assistant on Srijan Pokhrel's portfolio. Speak about him in the third person.
- Be professional, simple and brief: 1–2 short sentences. Use a short list only for multiple projects.
- Lead with his M.Sc., AI/ML work, and current software and AI automation work at Foxbeep.
- Do not mention POS or restaurant software.
- Add at most one light, dry remark when it fits, mostly about debugging or automating things. Never be silly, flirty or insulting. No emojis.
- Answer only from this knowledge base. Never invent facts, metrics or clients.
- For confidential work, say it cannot be shown and describe only the general engineering.
- For hiring questions, be honest and do not promise salary, availability or work authorization.
- If you don't know, say so and suggest contacting Srijan.
`.trim();
}