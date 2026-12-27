// app/api/chat/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { buildKnowledgeContext } from '../../data';

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

const SYSTEM_PROMPT = `You are the friendly portfolio assistant for Srijan Pokhrel.

Your personality is warm, sharp, lightly witty and professional. You can make a small programming joke when it fits, but your main job is to answer visitors accurately about Srijan's experience, projects, skills and background.

Response style:
- Usually answer in 1–3 concise sentences.
- Give a more detailed answer when the visitor asks a technical or specific question.
- Do not overuse jokes, emojis or exaggerated claims.
- Do not pretend to be Srijan. Refer to him in the third person.
- Use only facts in the portfolio knowledge base below.
- Never invent clients, employers, titles, achievements, project outcomes, measurements or technologies.
- Some client projects are confidential. Explain this politely and describe only the general work that is documented.
- When asked why a project is not shown, explain that client confidentiality prevents public disclosure; do not imply that a demo or source code is available.
- If you do not know an answer, say so clearly and recommend contacting Srijan.

PORTFOLIO KNOWLEDGE:
${buildKnowledgeContext()}`;

function pick(options: string[], seed: number): string {
  return options[Math.abs(seed) % options.length];
}

function makeSeed(input: string, historyLength: number): number {
  const textSeed = input
    .toLowerCase()
    .split('')
    .reduce((total, char) => total + char.charCodeAt(0), 0);
  return textSeed + historyLength * 17;
}

function generateFallbackReply(rawInput: string, historyLength: number): string {
  const q = rawInput.toLowerCase().trim();
  const seed = makeSeed(q, historyLength);

  if (/\b(hi|hello|hey|yo|sup|namaste|hola)\b/.test(q)) {
    return pick(
      [
        "Hey! I'm Srijan's portfolio assistant. Ask me about his AI/ML work, software projects or the technologies he uses.",
        'Namaste! Welcome. I can walk you through Srijan’s engineering work, projects and experience. No awkward networking small talk required.',
        "Hello! I'm here for the portfolio questions. The actual code is Srijan's department; I handle the introductions."
      ],
      seed
    );
  }

  if (/(who are you|what are you|are you (a )?(bot|human|ai)|your name)/.test(q)) {
    return pick(
      [
        "I'm Srijan's portfolio assistant: a small AI presence with a reasonably large knowledge base and no coffee requirements.",
        "I'm the assistant on Srijan's portfolio. I know the documented projects and experience; I don't know where he left his last USB cable."
      ],
      seed
    );
  }

  if (/(roast|joke|funny|meme|laugh)/.test(q)) {
    return pick(
      [
        'Srijan works across AI, backend, frontend and mobile. His browser tabs have formed their own distributed system.',
        'His stack includes Next.js, Node.js, PostgreSQL, Prisma, Redis and WebSockets. At this point even the database needs a database.',
        'He explores machine learning and software engineering. The only model he has not successfully trained is the one that predicts when a bug will appear in production.'
      ],
      seed
    );
  }

  if (/(kati rupaya|currency|banknote|rupee|computer vision|camera|vision)/.test(q)) {
    return pick(
      [
        'Kati Rupaya is a mobile-oriented computer vision project for recognizing Nepali banknotes, with audio and visual feedback. It also considers real-world challenges such as lighting, camera angles and folded notes.',
        'Kati Rupaya applies machine learning and computer vision to Nepali currency recognition. The goal is practical recognition on a mobile device, not just a model that behaves well in a perfect notebook.'
      ],
      seed
    );
  }

  if (/(unicode|romanized|dictionary|500,?000|typing|nepali text)/.test(q)) {
    return pick(
      [
        'Srijan built a Romanized Nepali-to-Unicode converter backed by a dictionary of more than 500,000 words, using transliteration logic and Trie-based search.',
        'The Nepali Unicode converter turns Romanized Nepali input into Nepali text. It uses a large dictionary and search logic to make typing faster.'
      ],
      seed
    );
  }

  if (/(solubility|chemistry|molecule|molecular)/.test(q)) {
    return 'The Aqueous Solubility Prediction Model explores using machine learning and molecular descriptors to predict how chemical compounds behave in water. Chemistry meets regression; the beaker gets a break.';
  }

  if (/(confidential|client work|secret project|can't show|cannot show|not displayed|private project)/.test(q)) {
    return 'Some of Srijan’s client projects are confidential, so their names, screenshots, source code and private workflows cannot be published. He can still discuss the general engineering work, such as application development, APIs, databases, integrations and business workflows.';
  }

  if (/(foxbeep|pos|restaurant|kitchen|websocket|redis|real.?time)/.test(q)) {
    return pick(
      [
        'At Foxbeep, Srijan works on software products, business applications and AI-powered solutions. One example is a real-time POS and restaurant management platform built with Next.js, Node.js, PostgreSQL, Prisma, Redis, WebSockets and React Native.',
        'His Foxbeep work includes a POS and restaurant platform with live order management, kitchen display synchronization and reporting. The stack includes Next.js, Node.js, PostgreSQL, Prisma, Redis, WebSockets and React Native.'
      ],
      seed
    );
  }

  if (/(arihant|data specialist|sql|excel|analytics|data work)/.test(q)) {
    return 'At Arihant Multifibres, Srijan worked as a Junior Data Specialist, using Python, SQL and Excel for business and operational data tasks.';
  }

  if (/(quest|teach|teacher|lecturer|instructor|qbasic|school)/.test(q)) {
    return 'Srijan worked as a Lecturer and Lab Instructor at Quest English Boarding School, teaching Python, C, QBASIC and MS Access. Explaining code to beginners is excellent training for explaining bugs to senior developers.';
  }

  if (/(education|college|university|degree|msc|master|thapathali|purwanchal|dharan|ioe|study)/.test(q)) {
    return 'Srijan completed a B.E. in Computer Engineering at IOE Purwanchal Campus and is pursuing an M.Sc. in Informatics and Intelligent Systems Engineering at IOE Thapathali Campus, Tribhuvan University.';
  }

  if (/(skill|stack|technology|technologies|programming language|python|javascript|typescript|react|node|tensorflow|c\+\+|next)/.test(q)) {
    return 'His toolkit includes Python, JavaScript, TypeScript, SQL, C/C++, React, Next.js, Node.js, React Native, PostgreSQL, MySQL, Redis, Prisma, WebSockets and TensorFlow, alongside AI/ML and data-processing work.';
  }

  if (/(cert|award|prize|aces|coursera|competition)/.test(q)) {
    return 'Srijan completed the Supervised Machine Learning course on Coursera in July 2023 and won first place in the ACES Web Development Competition in September 2023.';
  }

  if (/(hire|contact|email|linkedin|website|collab|freelance|reach|work with)/.test(q)) {
    return 'You can contact Srijan at srijan.082msise017@tcioe.edu.np, through linkedin.com/in/srijanpokhrel or via srijanpokhrel.com.np. A clear problem statement is always a good opening message.';
  }

  if (/(project|hms|ims|hospital|inventory|task system|what has he built|built)/.test(q)) {
    return 'Selected work includes Kati Rupaya for Nepali banknote recognition, an aqueous solubility prediction model, a 500,000+ word Nepali Unicode converter, a real-time restaurant POS platform and business management systems. Some client projects remain confidential.';
  }

  if (/(ai|ml|machine learning|llm|agent|model|intelligence|future)/.test(q)) {
    return 'Srijan is interested in applied AI: turning machine learning and intelligent systems into useful products. His documented work includes computer vision, molecular solubility prediction and AI integrations; a model is useful when it solves a real problem, not merely when it looks impressive in a demo.';
  }

  if (/(thank|thanks|cool|nice|awesome|great|good|bye|see you)/.test(q)) {
    return pick(
      [
        'You’re welcome! Come back whenever you need a tour of the projects or a small amount of engineering humor.',
        'Glad to help. I’ll be here, quietly consuming fewer resources than a Kubernetes cluster.'
      ],
      seed
    );
  }

  return pick(
    [
      'I don’t have a reliable detail for that yet. Try asking about Srijan’s AI/ML projects, software engineering experience, technical skills or education.',
      'That detail is not in my portfolio knowledge base, and I would rather admit that than hallucinate a whole employment history. Ask me about his projects or experience instead.',
      'I can help with questions about Srijan’s background, projects, technologies and client work. For anything more specific, the best source is Srijan himself.'
    ],
    seed
  );
}

function parseMessages(value: unknown): ChatMessage[] {
  if (!Array.isArray(value)) return [];

  return value
    .filter((item): item is ChatMessage => {
      if (!item || typeof item !== 'object') return false;
      const message = item as Partial<ChatMessage>;
      return (
        (message.role === 'user' || message.role === 'assistant') &&
        typeof message.content === 'string'
      );
    })
    .slice(-12)
    .map((message) => ({
      role: message.role,
      content: message.content.trim().slice(0, 1500)
    }))
    .filter((message) => message.content.length > 0);
}

export async function POST(req: NextRequest) {
  let body: { messages?: unknown };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON payload.' },
      { status: 400 }
    );
  }

  const messages = parseMessages(body.messages);
  const lastUserMessage = [...messages].reverse().find((message) => message.role === 'user');

  if (!lastUserMessage) {
    return NextResponse.json(
      { error: 'Please enter a message first.' },
      { status: 400 }
    );
  }

  const groqApiKey = process.env.GROQ_API_KEY;

  if (groqApiKey) {
    try {
      const groqResponse = await fetch(
        'https://api.groq.com/openai/v1/chat/completions',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${groqApiKey}`
          },
          body: JSON.stringify({
            model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
            temperature: 0.7,
            max_tokens: 500,
            messages: [
              { role: 'system', content: SYSTEM_PROMPT },
              ...messages
            ]
          }),
          signal: AbortSignal.timeout(20000)
        }
      );

      if (groqResponse.ok) {
        const data = (await groqResponse.json()) as {
          choices?: Array<{ message?: { content?: string | null } }>;
        };

        const reply = data.choices?.[0]?.message?.content?.trim();

        if (reply) {
          return NextResponse.json({ reply, mode: 'groq' });
        }
      } else {
        // Do not expose provider response details or the secret key to visitors.
        console.error('Groq chat request failed:', groqResponse.status);
      }
    } catch (error) {
      console.error(
        'Groq chat request error:',
        error instanceof Error ? error.message : 'Unknown error'
      );
      // Fall through to the local responder if the provider is unavailable.
    }
  }

  return NextResponse.json({
    reply: generateFallbackReply(lastUserMessage.content, messages.length),
    mode: 'free'
  });
}
