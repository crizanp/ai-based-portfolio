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

export const notes: NoteItem[] = [
  {
    slug: 'things-i-believe',
    title: 'Things I believe',
    sections: [
      {
        heading: 'AI should solve real friction',
        points: [
          'A small, reliable model in the right workflow beats a flashy demo',
          'Latency and clarity matter more than benchmark scores',
          'Good software feels obvious the first time you open it',
          'Ship early, observe how people use it, then refine',
        ],
      },
      {
        heading: 'Engineering & learning',
        points: [
          'Strong fundamentals in data structures, SQL, and systems compound',
          'Teaching a concept is the fastest way to see what you still miss',
          'Boring, predictable APIs keep teams moving fast',
        ],
      },
    ],
  },
  {
    slug: 'understanding-ai',
    title: 'Understanding AI',
    sections: [
      {
        heading: 'From theory to products',
        points: [
          'Models are probabilistic components inside deterministic systems',
          'Evaluation harnesses matter more than prompt tweaks',
          'Always design graceful fallbacks when confidence is low',
        ],
      },
    ],
  },
  {
    slug: 'applied-ml-vision',
    title: 'Applied ML & vision',
    sections: [
      {
        heading: 'Lessons from Kati Rupaya',
        points: [
          'Real-world lighting, worn banknotes, and camera angles break clean datasets',
          'On-device inference needs tight model size and fast feedback loops',
          'Audio and visual cues together make mobile tools genuinely accessible',
        ],
      },
    ],
  },
  {
    slug: 'shipping-ai-products',
    title: 'Shipping AI products',
    sections: [
      {
        heading: 'At Foxbeep',
        points: [
          'Start with the business bottleneck, not the model',
          'Pair AI features with solid PostgreSQL, Redis, and WebSocket foundations',
          'Measure adoption and time saved, not just accuracy',
        ],
      },
    ],
  },
  {
    slug: 'data-before-models',
    title: 'Data before models',
    sections: [
      {
        heading: 'What analytics taught me',
        points: [
          'Clean SQL queries and structured data solve 80% of business questions',
          'Garbage in, garbage out applies twice as hard to machine learning',
          'Feature engineering often beats switching model architectures',
        ],
      },
    ],
  },
  {
    slug: 'full-stack-systems',
    title: 'Full-stack systems',
    sections: [
      {
        heading: 'Production craft',
        points: [
          'Next.js, Node.js, PostgreSQL, and Prisma cover most product needs cleanly',
          'WebSockets and Redis make real-time kitchen and POS sync feel instant',
          'Keep schemas simple and migrations reversible',
        ],
      },
    ],
  },
  {
    slug: 'api-backend-craft',
    title: 'API & backend craft',
    sections: [
      {
        heading: 'Interfaces that last',
        points: [
          'Consistent naming and honest error messages save hours of debugging',
          'Separate data-heavy reporting queries from transactional paths',
        ],
      },
    ],
  },
  {
    slug: 'teaching-and-clarity',
    title: 'Teaching & clarity',
    sections: [
      {
        heading: 'From the lab to leadership',
        points: [
          'Teaching Python and C to beginners trains patience and precision',
          'Clear mental models help teams make better architectural calls',
        ],
      },
    ],
  },
  {
    slug: 'personal-software',
    title: 'Personal software',
    sections: [
      {
        heading: 'Tools for everyday problems',
        points: [
          'Romanized Nepali to Unicode started from wanting fast, accurate typing',
          'Small utilities teach you more than over-engineered side projects',
        ],
      },
    ],
  },
  {
    slug: 'notes-from-nepal',
    title: 'Notes from Nepal',
    sections: [
      {
        heading: 'Building from Kathmandu',
        points: [
          'Studying Informatics & Intelligent Systems Engineering at IOE Thapathali',
          'Building global-grade software while solving local problems in Nepal',
        ],
      },
    ],
  },
];

export const blogs: BlogPost[] = [
  {
    slug: 'what-makes-ai-features-useful',
    title: 'What makes AI features actually useful in production',
    date: 'February 2026',
    paragraphs: [
      'Most AI demos look impressive for thirty seconds and fall apart on day two. When we build AI-powered software at Foxbeep, the hardest part is rarely calling a model—it is fitting intelligence cleanly into an existing workflow.',
      'Users do not want another chat box. They want faster decisions, fewer manual steps, and predictable behavior when the model is uncertain. Designing around latency, clear fallbacks, and clean data pipelines is what turns an experiment into a product.',
    ],
  },
  {
    slug: 'realtime-pos-architecture',
    title: 'Designing a real-time POS & kitchen sync system',
    date: 'January 2026',
    paragraphs: [
      'In a busy restaurant, a delayed order screen is a broken product. We built our POS and restaurant management platform on Next.js, Node.js, PostgreSQL, Prisma, Redis, and WebSockets alongside a React Native mobile app.',
      'Keeping live order state synchronized between front-of-house terminals, kitchen displays, and reporting dashboards meant treating WebSocket events and database transactions as a single coherent flow.',
    ],
  },
  {
    slug: 'building-kati-rupaya',
    title: 'Building Kati Rupaya: real-time currency recognition on mobile',
    date: 'October 2024',
    paragraphs: [
      'Kati Rupaya started with a practical question: how can computer vision help people identify Nepali banknotes quickly and reliably on a phone?',
      'Training a model in a notebook is only half the job. Real-world lighting, folded notes, and camera motion required careful dataset curation, fast on-device inference, and immediate audio and visual feedback.',
    ],
  },
  {
    slug: 'python-sql-to-production',
    title: 'From Python & SQL to production data workflows',
    date: 'September 2024',
    paragraphs: [
      'Working with business and production data at Arihant Multifibres reinforced a simple truth: before you reach for machine learning, you need clean queries, reliable metrics, and an honest view of operations.',
      'Using Python, SQL, and structured reporting to reduce waste taught me to respect data hygiene as the foundation of every intelligent system.',
    ],
  },
  {
    slug: 'solubility-prediction-model',
    title: 'Predicting aqueous solubility from molecular features',
    date: 'July 2023',
    paragraphs: [
      'Building a machine learning model to predict aqueous solubility from molecular descriptors was my first deep dive into turning domain-specific scientific features into reliable regression predictions.',
      'It taught me how much feature representation and cross-validation discipline matter when working with small, structured scientific datasets.',
    ],
  },
];
