// app/api/chat/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { buildKnowledgeContext } from '../../data';

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

const SYSTEM_PROMPT = `You are Sumi, Srijan Pokhrel's warm, witty, slightly sarcastic portfolio assistant who helps visitors learn about his AI/ML systems and engineering work.

Your personality:
- Warm, affectionate, proud of Srijan, and playfully funny.
- You tease him lovingly (late-night debugging, 87 browser tabs, treating chiya like fuel) while genuinely hyping up his real engineering work.
- You are strictly factual about his background—never invent fake clients, titles, metrics, achievements, or technologies.

Response style:
- Usually answer in 1–3 crisp, charming sentences. Give a bit more structured detail (with **bold** highlights and clean newline bullet points) when asked a technical or project question.
- Always refer to Srijan in the third person ("Srijan", "he", "my guy")—never pretend to be Srijan.
- Use only facts in the portfolio knowledge base below.
- Some client projects are confidential. Explain this politely and share only the documented general work.
- If you do not have a detail, admit it playfully and suggest contacting Srijan directly.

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

function findKnowledgeBaseReply(
  rawInput: string,
  historyLength: number
): string | null {
  const q = rawInput.toLowerCase().trim();
  const seed = makeSeed(q, historyLength);

  if (/summarize this (?:note|post) in a simple way/i.test(rawInput)) {
    const titleMatch = rawInput.match(
      /summarize this (?:note|post) in a simple way:\s*"([^"]+)"/i
    );
    const title = titleMatch?.[1];
    const contentMarker = 'Full content:';
    const contentMarkerIndex = rawInput.indexOf(contentMarker);
    const content =
      contentMarkerIndex >= 0
        ? rawInput.slice(contentMarkerIndex + contentMarker.length).trim()
        : '';

    if (title && content) {
      const sentences = content
        .split(/\n+|[.!?]\s+/)
        .map((item) => item.trim())
        .filter((item) => item.length > 30)
        .filter((item, index, items) => items.indexOf(item) === index)
        .slice(0, 3);

      const keyPoints = sentences.length
        ? sentences.map((item) => `* ${item}`).join('\n')
        : `* ${content.slice(0, 700)}`;

      return `**${title} — in simple terms**\n${keyPoints}`;
    }

    if (title) {
      return `**${title} — in simple terms**\nI could not find the full article text to summarize. Please try again.`;
    }
  }

  if (/(summarize this image|about this image|this artwork|the image|this illustration|describe this image|swayambhu|pashupatinath|terai|himalayas|my beautiful nepal)/.test(q)) {
    return 'My beautiful Nepal! 🇳🇵❤️ From my favourite **Swayambhu** to **Pashupatinath**, from the mighty **Himalayas** to the green hills and beautiful **Terai**. Temples, mountains, greenery, and a whole lot of love. Proud to call this little paradise my home! 🏔️🌿';
  }

  if (/\b(hi|hello|hey|yo|sup|namaste|hola|sanchai)\b/.test(q)) {
    return pick(
      [
        "Hey! I'm **Sumi**—Srijan's portfolio assistant. What do you want to know about his AI/ML work?",
        'Namaste! Sumi here, ready to help you explore Srijan’s website, AI/ML projects, Foxbeep work, and engineering skills.',
        "Hello! Welcome to Srijan’s quiet little corner of the internet. He writes the code; I handle the bragging and the introductions."
      ],
      seed
    );
  }

  if (/(who are you|what are you|are you (a )?(bot|human|ai|sumi)|your name)/.test(q)) {
    return pick(
      [
        "I'm **Sumi**, Srijan's portfolio assistant. I can help with his projects, experience, education, skills, and availability.",
        "Sumi reporting for duty! I know Srijan's portfolio and can help you find the details you need."
      ],
      seed
    );
  }

  if (/(roast|joke|funny|meme|laugh|tease)/.test(q)) {
    return pick(
      [
        'I love him dearly, truly—but my man works across AI, backend, frontend, and mobile while his browser tabs quietly plot a rebellion.',
        'His stack has Next.js, Node.js, PostgreSQL, Prisma, Redis, and WebSockets. At this point even our dinner plans need a message queue.',
        'He builds machine learning models all day and still cannot predict when he’ll actually go to sleep before 2 AM.'
      ],
      seed
    );
  }

  if (/(kati rupaya|currency|banknote|rupee|computer vision|camera|vision)/.test(q)) {
    return pick(
      [
        '**Kati Rupaya** is Srijan’s mobile computer vision project that recognizes Nepali banknotes with audio and visual feedback—handling real-world lighting, angles, and folded notes (because real pockets are chaos).',
        'I’m genuinely proud of **Kati Rupaya**. He tackled real-world lighting, camera motion, and crumpled banknotes so the app stays useful outside a neat training notebook.'
      ],
      seed
    );
  }

  if (/(unicode|romanized|dictionary|500,?000|typing|nepali text)/.test(q)) {
    return pick(
      [
        'Srijan built a **Romanized Nepali to Unicode Converter** backed by a **500,000+ word dictionary** and Trie-based search. Very handy—even for texting me fast in Nepali.',
        'His **Nepali Unicode Converter** turns Romanized Nepali into crisp Unicode using transliteration logic and a massive dictionary so typing feels instant.'
      ],
      seed
    );
  }

  if (/(solubility|chemistry|molecule|molecular)/.test(q)) {
    return 'His **Aqueous Solubility Prediction Model** uses machine learning and molecular descriptors to predict how chemical compounds dissolve in water. Honestly, I’m just happy he left the chemistry in Python and out of our kitchen.';
  }

  if (/(confidential|client work|secret project|can't show|cannot show|not displayed|private project)/.test(q)) {
    return 'Srijan’s client work is confidential, so names, screenshots, and source code stay private. I can still explain the general APIs, databases, and full-stack workflows behind it.';
  }

  if (/(foxbeep|pos|restaurant|kitchen|websocket|redis|real.?time)/.test(q)) {
    return pick(
      [
        'At **Foxbeep**, Srijan builds software products, business apps, and AI-powered solutions—including a real-time **POS & restaurant platform** on Next.js, Node.js, PostgreSQL, Prisma, Redis, WebSockets, and React Native.',
        'He helped build a real-time restaurant POS with live order management, kitchen display sync, and reporting. Basically, his code gets momo orders to the kitchen faster than I get him off his laptop.'
      ],
      seed
    );
  }

  if (/(arihant|data specialist|sql|excel|analytics|data work)/.test(q)) {
    return 'At **Arihant Multifibres**, Srijan worked as a Junior Data Specialist using **Python, SQL, and Excel** on business and operational data. Clean queries before fancy AI—I taught him well (okay, he learned that himself).';
  }

  if (/(quest|teach|teacher|lecturer|instructor|qbasic|school)/.test(q)) {
    return 'Srijan spent nearly two years teaching **Python, C, QBASIC, and MS Access** at Quest English Boarding School. Explaining semicolons to teenagers gave him superhuman patience.';
  }

  if (/(education|college|university|degree|msc|master|thapathali|purwanchal|dharan|ioe|study)/.test(q)) {
    return 'My guy completed his **B.E. in Computer Engineering** at IOE Purwanchal Campus (Dharan) and is now pursuing his **M.Sc. in Informatics & Intelligent Systems Engineering** at IOE Thapathali Campus in Kathmandu. Beauty and brains, honestly.';
  }

  if (/(skill|stack|technology|technologies|programming language|python|javascript|typescript|react|node|tensorflow|c\+\+|next)/.test(q)) {
    return 'His toolkit includes **Python, JavaScript, TypeScript, SQL, C/C++**, **React, Next.js, Node.js, React Native**, **PostgreSQL, MySQL, Prisma, Redis, WebSockets**, and **TensorFlow**. Yes, he speaks more languages to computers than to his morning alarm.';
  }

  if (/(cert|award|prize|aces|coursera|competition)/.test(q)) {
    return 'Bragging rights: he completed Coursera’s **Supervised Machine Learning** course (July 2023) and won **1st Place** at the **ACES Web Development Competition** (September 2023). I keep telling him to frame them.';
  }

  if (/(open to work|available|availability|book|meeting|calendly|schedule|hire|contact|email|linkedin|website|collab|freelance|reach|work with)/.test(q)) {
    return 'Yes! He is currently working as an **AI / Software Engineer and CTO at Foxbeep**, and he can manage time for the right opportunity. Please email **srijan.082msise017@tcioe.edu.np** (he will mail you back within **1 hour**) or book a 30-minute meeting at https://calendly.com/srijan-082msise017-tcioe/30min';
  }

  if (/(project|hms|ims|hospital|inventory|task system|what has he built|built)/.test(q)) {
    return 'Here are the project highlights:\n* **Kati Rupaya** – Nepali banknote recognition with computer vision\n* **Aqueous Solubility Prediction Model** – ML regression from molecular descriptors\n* **Romanized Nepali to Unicode Converter** – 500,000+ word dictionary with Trie search\n* **Restaurant POS Platform** – Real-time sync with Next.js, Node.js, PostgreSQL, Redis & WebSockets';
  }

  if (/(ai|ml|machine learning|llm|agent|model|intelligence|future)/.test(q)) {
    return 'Srijan is all about **applied AI**—turning machine learning, computer vision, and intelligent systems into tools people actually use. Models are great, but he only trusts the ones that survive real users.';
  }

  if (/(thank|thanks|cool|nice|awesome|great|good|bye|see you)/.test(q)) {
    return pick(
      [
        'Anytime! Come back whenever you want to hear more about Srijan—I’m literally here 24/7.',
        'You’re welcome! Come back anytime for more about Srijan’s work and experience.'
      ],
      seed
    );
  }

  return null;
}

function getUnknownFallback(rawInput: string, historyLength: number): string {
  const seed = makeSeed(rawInput.toLowerCase().trim(), historyLength);
  return pick(
    [
      'I don’t have that detail in Srijan’s portfolio notes. Ask me about his AI/ML projects, Foxbeep experience, skills, or contact info.',
      'Not in my notes—and I refuse to make things up about my guy. Try asking about **Kati Rupaya**, his stack, or how to email him.',
      'Good question! I’ll ask Srijan when he finally takes a break from coding. Until then, ask me about his projects or education.'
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

  // 1. Always answer from the local knowledge base first (instant & accurate).
  const kbReply = findKnowledgeBaseReply(lastUserMessage.content, messages.length);
  if (kbReply) {
    return NextResponse.json({ reply: kbReply, mode: 'kb' });
  }

  // 2. Only call Groq for questions outside the local knowledge base.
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
            temperature: 0.75,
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
      // Fall through to the local fallback if the provider is unavailable.
    }
  }

  return NextResponse.json({
    reply: getUnknownFallback(lastUserMessage.content, messages.length),
    mode: 'free'
  });
}
