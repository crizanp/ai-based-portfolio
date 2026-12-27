// app/data.ts
// Shared portfolio content and factual knowledge used by the website and chatbot.

export type NoteSection = {
  heading: string;
  points: string[];
};

export type NoteItem = {
  slug: string;
  title: string;
  sections: NoteSection[];
};

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  paragraphs: string[];
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  contribution: string;
  technologies: string[];
  visibility: 'public' | 'confidential';
};

export const profileKnowledge = {
  name: 'Srijan Pokhrel',
  headline: 'AI/ML Engineer & Software Engineer',
  location: 'Kathmandu, Nepal',
  website: 'https://www.srijanpokhrel.com.np',
  linkedin: 'https://www.linkedin.com/in/srijanpokhrel',
  email: 'srijan.082msise017@tcioe.edu.np',

  introduction:
    'Srijan Pokhrel is an AI/ML Engineer and Software Engineer based in Kathmandu, Nepal. He builds intelligent applications, full-stack products, backend systems and practical software for real-world problems.',

  about: [
    'His work spans artificial intelligence, machine learning and software engineering. He enjoys taking an idea from an initial problem statement to a working product, including its frontend, backend, data layer and integrations.',
    'His experience includes production-oriented business applications, real-time platforms, mobile applications, data workflows, computer vision, NLP and machine learning projects.',
    'He is comfortable learning unfamiliar technologies when a project requires them. His focus is understanding the problem, choosing a practical approach and delivering software that people can actually use.',
    'Some professional projects are confidential client work. Their private details, source code, screenshots and business information are not published, but the engineering challenges and general technologies can be discussed.'
  ],

  personality:
    'Curious, practical, experimental and enthusiastic about building things. He enjoys exploring new technologies and has a healthy respect for debugging problems that worked perfectly five minutes ago.',

  philosophy:
    'Understand the problem, build the right solution, keep the system maintainable and ship something people can use.',

  specialties: [
    'Artificial Intelligence and Machine Learning',
    'Full-Stack Software Engineering',
    'Backend and API Development',
    'Real-Time Applications',
    'Computer Vision',
    'Natural Language Processing',
    'Data Processing and SQL',
    'Mobile Application Development',
    'AI Integration and Automation',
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
      description:
        'Working on software products, business applications, AI-powered solutions and digital technology projects.',
      highlights: [
        'Developing full-stack applications and production software.',
        'Building POS and restaurant management software.',
        'Implementing backend services, APIs, databases and real-time communication.',
        'Working on AI integrations, automation and product development.',
        'Collaborating across product requirements, architecture and technical implementation.'
      ]
    },
    {
      organization: 'Arihant Multifibres',
      role: 'Junior Data Specialist',
      period: 'May 2024 – September 2024',
      description:
        'Worked with business and operational data using Python, SQL and Excel.',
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
    slug: 'kati-rupaya',
    title: 'Kati Rupaya — Nepali Currency Recognition',
    category: 'Computer Vision · Machine Learning · Mobile',
    description:
      'A mobile-oriented computer vision project designed to recognize Nepali banknotes and communicate the result through audio and visual feedback.',
    contribution:
      'Worked on the machine learning and application aspects of currency recognition, considering practical conditions such as lighting changes, camera angles, folded notes and real-world image variation.',
    technologies: ['Python', 'Machine Learning', 'Computer Vision', 'Image Processing'],
    visibility: 'public'
  },
  {
    slug: 'restaurant-pos-platform',
    title: 'Restaurant POS & Management Platform',
    category: 'Full-Stack Engineering · Real-Time Systems',
    description:
      'A restaurant management and point-of-sale platform for handling orders, kitchen operations, reporting and daily restaurant workflows.',
    contribution:
      'Worked across the web application, backend APIs, database layer and real-time communication with a React Native application. Features include live order management, kitchen display synchronization and reporting.',
    technologies: [
      'Next.js',
      'Node.js',
      'PostgreSQL',
      'Prisma',
      'Redis',
      'WebSockets',
      'React Native'
    ],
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

export const notes: NoteItem[] = [
  {
    slug: 'things-i-believe',
    title: 'Things I believe',
    sections: [
      {
        heading: 'Building useful technology',
        points: [
          'A working solution is more valuable than an impressive demo.',
          'Good software should solve a real problem.',
          'Complexity should be justified, not celebrated.',
          'Ship, observe how people use it and improve it.',
          'The best feature is sometimes the one users never notice because it simply works.'
        ]
      },
      {
        heading: 'Engineering and learning',
        points: [
          'Strong fundamentals outlast framework trends.',
          'Readable code is a long-term investment.',
          'Reliability is a feature, not an afterthought.',
          'Curiosity is more useful than pretending to know everything.'
        ]
      }
    ]
  },
  {
    slug: 'understanding-ai',
    title: 'Understanding AI',
    sections: [
      {
        heading: 'AI beyond the demo',
        points: [
          'A model is only one component of an intelligent application.',
          'Data quality and evaluation matter as much as model selection.',
          'AI outputs should be validated before they affect important workflows.',
          'Applications need sensible fallbacks when models are uncertain or unavailable.',
          'Latency, cost, privacy and reliability matter in production.'
        ]
      }
    ]
  },
  {
    slug: 'applied-ml-vision',
    title: 'Applied ML & computer vision',
    sections: [
      {
        heading: 'Lessons from Kati Rupaya',
        points: [
          'Clean training images do not represent every real-world condition.',
          'Lighting, camera angles and object condition affect predictions.',
          'Dataset diversity is essential for reliable recognition.',
          'Mobile inference requires attention to model size and response time.',
          'A useful vision product needs a good user experience as well as a capable model.'
        ]
      }
    ]
  },
  {
    slug: 'shipping-ai-products',
    title: 'Shipping AI products',
    sections: [
      {
        heading: 'From model to product',
        points: [
          'Start with the business or user problem, not the model.',
          'A production feature needs monitoring, evaluation and fallback behavior.',
          'Measure usefulness and time saved, not only model accuracy.',
          'A simple workflow improvement can be more valuable than a complicated AI feature.'
        ]
      }
    ]
  },
  {
    slug: 'data-before-models',
    title: 'Data before models',
    sections: [
      {
        heading: 'What working with data taught me',
        points: [
          'Clean SQL and structured data answer many business questions.',
          'Poor data quality cannot be fixed by choosing a more advanced model.',
          'Understand the dataset before selecting an algorithm.',
          'Feature preparation and validation deserve careful attention.'
        ]
      }
    ]
  },
  {
    slug: 'full-stack-systems',
    title: 'Full-stack systems',
    sections: [
      {
        heading: 'Production engineering',
        points: [
          'Frontend, backend and database design should support the same product requirements.',
          'WebSockets need clear event contracts and reliable state handling.',
          'Database transactions protect consistency.',
          'Keep schemas understandable and migrations safe.'
        ]
      }
    ]
  },
  {
    slug: 'api-backend-craft',
    title: 'API & backend craft',
    sections: [
      {
        heading: 'Interfaces that last',
        points: [
          'Consistent naming and clear error messages save debugging time.',
          'Validate incoming data at system boundaries.',
          'Separate analytical workloads from transactional paths when needed.',
          'Logs should help explain what happened when something goes wrong.'
        ]
      }
    ]
  },
  {
    slug: 'confidential-client-work',
    title: 'Working on confidential client projects',
    sections: [
      {
        heading: 'Professional responsibility',
        points: [
          'Not every production project can be shared publicly.',
          'Client confidentiality and intellectual property should be respected.',
          'Engineering decisions can be discussed without revealing private information.',
          'A portfolio should represent actual work, not only projects with public screenshots.'
        ]
      }
    ]
  },
  {
    slug: 'teaching-and-clarity',
    title: 'Teaching & clarity',
    sections: [
      {
        heading: 'From the classroom to engineering',
        points: [
          'Teaching Python and C trains patience and precision.',
          'Simple explanations often require deep understanding.',
          'Clear mental models help teams make better technical decisions.'
        ]
      }
    ]
  },
  {
    slug: 'notes-from-nepal',
    title: 'Building from Nepal',
    sections: [
      {
        heading: 'Perspective',
        points: [
          'Good engineering is not limited by geography.',
          'Local problems can lead to globally useful products.',
          'Build for real users and real constraints.',
          'Reliable software matters everywhere.'
        ]
      }
    ]
  }
];

export const blogs: BlogPost[] = [
  {
    slug: 'what-makes-ai-features-useful',
    title: 'What makes AI features actually useful in production?',
    date: 'February 2026',
    paragraphs: [
      'AI demonstrations can be impressive, but a production feature has a different responsibility. It must work within an existing product, solve a genuine problem and behave predictably when things go wrong.',
      'The difficult part is often not connecting to a model. It is understanding the workflow, preparing reliable data, managing latency, handling uncertain outputs and designing sensible fallbacks.',
      'A useful AI feature should make something faster, easier or more accurate. If users have to work around it, it is probably not solving the right problem.',
      'The best way to evaluate an AI feature is not simply to ask how intelligent the model looks. Ask whether the feature improves the experience of the people using the product.'
    ]
  },
  {
    slug: 'realtime-pos-architecture',
    title: 'Designing a real-time POS & kitchen synchronization system',
    date: 'January 2026',
    paragraphs: [
      'In a busy restaurant, information shown at the counter, in the kitchen and in management reports needs to remain consistent. A delayed order update is not just a technical issue; it affects the operation of the restaurant.',
      'The platform uses Next.js, Node.js, PostgreSQL, Prisma, Redis and WebSockets, alongside a React Native application. The product covers live order management, kitchen display synchronization and reporting.',
      'The engineering challenges involve application state, database consistency, real-time events and handling changes across multiple connected devices.',
      'Building a reliable real-time product requires more than adding WebSockets. It requires careful event design, clear state transitions, error handling and a dependable data model.'
    ]
  },
  {
    slug: 'building-kati-rupaya',
    title: 'Building Kati Rupaya: Nepali currency recognition with computer vision',
    date: 'October 2024',
    paragraphs: [
      'Kati Rupaya started with a practical question: how could computer vision help someone identify Nepali banknotes using a mobile application?',
      'A model that performs well on clean sample images may behave differently in everyday conditions. Lighting, folded banknotes, camera movement and viewing angles all introduce challenges.',
      'The project involved thinking beyond model predictions and considering how recognition should be presented through a useful mobile experience.',
      'It was a valuable lesson in the difference between experimenting with machine learning and building an application around it.'
    ]
  },
  {
    slug: 'python-sql-to-production',
    title: 'Why reliable data matters before jumping into AI',
    date: 'September 2024',
    paragraphs: [
      'Working with Python, SQL and business data reinforced an important engineering lesson: before applying machine learning, understand the information already available.',
      'Business data is often spread across different tables, formats and workflows. Extracting meaningful information requires accurate queries, consistent definitions and an understanding of the underlying process.',
      'Data cleaning, validation and reporting may not be the most exciting parts of a project, but they are essential for reliable decisions.',
      'A more advanced model cannot automatically fix missing, inconsistent or poorly structured data.'
    ]
  },
  {
    slug: 'solubility-prediction-model',
    title: 'Predicting aqueous solubility from molecular features',
    date: 'July 2023',
    paragraphs: [
      'This machine learning project explored the prediction of aqueous solubility from molecular descriptors.',
      'The problem introduced the challenge of turning domain-specific scientific information into useful numerical features for a regression model.',
      'Dataset preparation, feature representation and proper model validation were important parts of the workflow.',
      'The project helped develop an interest in applying machine learning to problems beyond conventional software applications.'
    ]
  },
  {
    slug: 'confidential-client-software',
    title: 'The engineering work you will not always see in a portfolio',
    date: 'December 2026',
    paragraphs: [
      'A software portfolio usually shows screenshots, demonstrations and public repositories. Professional software engineering also involves projects that cannot be displayed publicly.',
      'Client applications may contain business information, private workflows, internal infrastructure or intellectual property. Respecting those boundaries is part of responsible engineering.',
      'It is still possible to discuss technical decisions, database design, integrations, application architecture and problems solved without exposing a client or their product.',
      'A portfolio should show what an engineer can do while respecting the work that belongs to someone else.'
    ]
  }
];

export const frequentlyAskedQuestions = [
  {
    question: 'Who is Srijan Pokhrel?',
    answer:
      'Srijan Pokhrel is an AI/ML Engineer and Software Engineer based in Kathmandu, Nepal. His interests include artificial intelligence, machine learning, full-stack development, backend engineering and intelligent software systems.'
  },
  {
    question: 'What does Srijan specialize in?',
    answer:
      'His main areas include AI and machine learning applications, full-stack software development, backend APIs, computer vision, NLP, database systems, real-time applications and mobile development.'
  },
  {
    question: 'What technologies does Srijan use?',
    answer:
      'His toolkit includes Python, JavaScript, TypeScript, React, Next.js, Node.js, React Native, PostgreSQL, MySQL, Prisma, Redis, WebSockets and machine learning tools including TensorFlow.'
  },
  {
    question: 'Has Srijan built production software?',
    answer:
      'Yes. His experience includes POS and restaurant management software, real-time order and kitchen synchronization, business management applications, mobile applications, APIs and customized client software.'
  },
  {
    question: 'Why are some projects not displayed?',
    answer:
      'Some projects were developed for clients and cannot be publicly displayed because of confidentiality and business requirements. Srijan can discuss the engineering challenges and technologies involved without exposing private client information.'
  },
  {
    question: 'What AI and ML work has Srijan done?',
    answer:
      'His projects include Nepali banknote recognition using computer vision, molecular solubility prediction using machine learning and language-related tools such as Romanized Nepali to Unicode conversion.'
  },
  {
    question: 'What is Srijan studying?',
    answer:
      'He is pursuing an M.Sc. in Informatics and Intelligent Systems Engineering at IOE Thapathali Campus, Tribhuvan University.'
  },
  {
    question: 'Where is Srijan based?',
    answer: 'Srijan is based in Kathmandu, Nepal.'
  },
  {
    question: 'How can I contact Srijan?',
    answer:
      'You can email Srijan at srijan.082msise017@tcioe.edu.np, visit srijanpokhrel.com.np or connect on LinkedIn at linkedin.com/in/srijanpokhrel.'
  }
];

/** Creates factual context for the server-side portfolio assistant. */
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

  const noteTitles = notes.map((note) => note.title).join(', ');
  const blogTitles = blogs.map((blog) => `${blog.title} (${blog.date})`).join('\n');

  return `
PORTFOLIO KNOWLEDGE BASE

IDENTITY
Name: ${profileKnowledge.name}
Professional headline: ${profileKnowledge.headline}
Location: ${profileKnowledge.location}
Website: ${profileKnowledge.website}
LinkedIn: ${profileKnowledge.linkedin}
Email: ${profileKnowledge.email}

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
- You are the portfolio assistant for Srijan Pokhrel. Do not pretend to be Srijan himself.
- Describe Srijan as an AI/ML Engineer and Software Engineer.
- Answer from this knowledge base. Never invent employers, job titles, clients, metrics, project results, qualifications or technologies.
- Keep ordinary replies concise, usually one to three sentences. Give more detail when the visitor asks for a technical explanation.
- Be friendly, confident and lightly witty. Keep the humor professional and never insult the visitor.
- When asked about confidential projects, explain that some client work cannot be publicly shown. Discuss only the general engineering work and technologies documented here.
- Do not imply that confidential source code, client screenshots, private product names or live demonstrations are available.
- Distinguish between documented experience and technologies or areas of interest.
- For hiring questions, connect relevant skills to real examples in this knowledge base. Do not make unsupported promises about availability, salary or work authorization.
- If a fact is not available, say that you do not have that detail and suggest contacting Srijan.
`.trim();
}
