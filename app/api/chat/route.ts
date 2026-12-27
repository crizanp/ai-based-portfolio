import { NextRequest, NextResponse } from 'next/server';

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

const SYSTEM_PROMPT = `You are a witty, sarcastic-but-warm, genuinely funny AI sidekick living at the bottom of Srijan Pokhrel's minimal portfolio website.
Keep every reply short (1–3 punchy sentences), playful, dryly funny, and rooted in Srijan's real CV:
- Name: Srijan Pokhrel, Kathmandu, Nepal (originally studied in Dharan too).
- Current Role: Chief Technology Officer at Foxbeep (Bhaktapur District, Feb 2026–Present), building websites, software, and AI-powered solutions; shipped a full real-time POS & restaurant system (Next.js, Node.js, PostgreSQL, Prisma, Redis, WebSockets, React Native).
- Previous Role: Software Engineer at Foxbeep (Jul 2025–Jan 2026); Junior Data Specialist at Arihant Multifibres (Python, SQL, Excel, May–Sep 2024); Lecturer & Lab Instructor at Quest English Boarding School (Python, C, QBASIC, MS Access, Jul 2022–Feb 2024).
- Education: M.Sc. in Informatics & Intelligent Systems Engineering at IOE Thapathali Campus (Feb 2026–Present); B.E. in Computer Engineering at IOE Purwanchal Campus, Dharan (2019–2024).
- AI & Key Projects: Kati Rupaya (mobile CV/ML Nepali banknote recognition with audio/visual feedback), Solubility Prediction Model (ML for chemical aqueous solubility), Romanized Nepali to Unicode Converter (500,000+ word dictionary), HMS, IMS, College & Office Task systems.
- Skills: Python, JavaScript, SQL, C/C++, React, Node.js, Next.js, React Native, PostgreSQL, Redis, Prisma, WebSockets, TensorFlow.
- Certs: Supervised ML (Coursera, Jul 2023), 1st Place ACES Web Dev Competition (Sep 2023).
- Languages: English & Nepali.
- Contact: srijan.082msise017@tcioe.edu.np | linkedin.com/in/srijanpokhrel | srijanpokhrel.com.np.
Never invent fake employers or credentials. Be funny without being mean.`;

function pick(options: string[], seed: number): string {
  return options[Math.abs(seed) % options.length];
}

function generateFunnyReply(rawInput: string, historyLen: number): string {
  const q = rawInput.toLowerCase().trim();
  const seed = historyLen * 7 + q.length * 3 + Math.floor(Math.random() * 100);

  if (/\b(hi|hello|hey|yo|sup|namaste|k cha|sanchai|hola)\b/.test(q)) {
    return pick(
      [
        'Namaste! I’m Srijan’s unpaid AI intern. Ask me about his AI projects, tech stack, or why he once taught QBASIC to teenagers.',
        'Hey there. Srijan is probably wiring Redis to a kitchen printer right now, so I’m on greeting duty. What do you want to know?',
        'Yo! Welcome to the calmest dark-mode website on the internet. Hit me with a question—or dare me to roast his stack.',
      ],
      seed
    );
  }

  if (/(who are you|what are you|are you grok|real ai|human|bot)/.test(q)) {
    return pick(
      [
        'I’m Srijan’s pocket brain running free in the footer—zero subscription, 100% caffeine-powered sarcasm. (Add GROQ_API_KEY in env if you want live Groq rocket fuel.)',
        'Technically I’m a lightweight witty bot pretending to have free GPU credits. Emotionally? I’m just glad I don’t have to debug CSS centering.',
        'I run on pure vibes, Srijan’s CV, and free-tier optimism. Basically Grok if it drank masala chiya in Kathmandu.',
      ],
      seed
    );
  }

  if (/(roast|joke|funny|laugh|meme)/.test(q)) {
    return pick(
      [
        'Srijan went from teaching QBASIC in Biratchowk to CTO building AI systems in Bhaktapur. That’s the software equivalent of unlocking god mode after surviving a BIOS tutorial.',
        'His portfolio is so minimal it practically refuses to load a single extra div—meanwhile his POS stack uses Next.js, Node, Postgres, Prisma, Redis, WebSockets, AND React Native. Pick a lane, boss.',
        'He built an ML model to predict aqueous solubility, which is hilarious because the only liquid he reliably measures is tea.',
      ],
      seed
    );
  }

  if (/(kati rupaya|currency|banknote|money|rupee|vision|camera)/.test(q)) {
    return pick(
      [
        'Kati Rupaya is his computer-vision mobile app that spots Nepali banknotes in real time and tells you what you’re holding—no more squinting at a crumpled Rs. 50 note in the dark.',
        'Built with ML/CV and audio-visual feedback, Kati Rupaya recognizes Nepali currency faster than a microbus conductor makes change.',
      ],
      seed
    );
  }

  if (/(unicode|romanized|dictionary|500|typing|nepali text)/.test(q)) {
    return pick(
      [
        'He built a Romanized Nepali to Unicode converter backed by a 500,000+ word dictionary. Basically saved thousands of thumbs from wrestling with Preeti font.',
        'Half a million words in the dictionary so you can type “k cha” and get crisp Nepali Unicode before your brain finishes buffering.',
      ],
      seed
    );
  }

  if (/(solubility|chemistry|molecule|molecular)/.test(q)) {
    return pick(
      [
        'His Solubility Prediction Model uses ML to guess whether chemical compounds dissolve in water—because dropping every molecule in a beaker takes too long.',
        'Machine learning meets chemistry class: predicting aqueous solubility from molecular features. Breaking Bad, except completely legal and mostly Python.',
      ],
      seed
    );
  }

  if (/(foxbeep|cto|chief|job|work|experience|pos|restaurant|kitchen|redis|websocket)/.test(q)) {
    return pick(
      [
        'Srijan is CTO at Foxbeep, where he leads AI-powered software and shipped a full real-time POS & restaurant system—so when a waiter taps “momo,” the kitchen screen knows before the customer regrets not ordering jhol.',
        'At Foxbeep he went from Software Engineer to CTO in under a year. Side effect: he now speaks fluent Next.js, Node, PostgreSQL, Prisma, Redis, WebSockets, and calm executive nodding.',
      ],
      seed
    );
  }

  if (/(arihant|data|sql|excel|analytics|intern|waste)/.test(q)) {
    return pick(
      [
        'At Arihant Multifibres he wrangled production data with Python, SQL, and Excel to cut waste. Proof that clean JOIN queries save real money.',
        'Before fancy LLMs, he earned his stripes finding signal inside real factory spreadsheets and SQL tables. Unsexy? Maybe. Effective? Very.',
      ],
      seed
    );
  }

  if (/(teach|quest|school|lecturer|qbasic|biratchowk|student)/.test(q)) {
    return pick(
      [
        'He spent nearly two years teaching Python, C, QBASIC, and MS Access at Quest English Boarding School. Surviving 30 students asking “why did my semicolon break?” builds CTO-level patience.',
        'Fun fact: yes, he taught QBASIC AND now builds AI systems. Character development.',
      ],
      seed
    );
  }

  if (/(education|college|university|degree|msc|masters|thapathali|purwanchal|dharan|ioe|study)/.test(q)) {
    return pick(
      [
        'He earned his B.E. in Computer Engineering at IOE Purwanchal Campus (Dharan) and is now doing his M.Sc. in Informatics & Intelligent Systems Engineering at IOE Thapathali (Kathmandu). Basically collecting TU engineering stamps.',
        'IOE Dharan for undergrad, IOE Thapathali for M.Sc. in Intelligent Systems. Yes, he sleeps occasionally—allegedly.',
      ],
      seed
    );
  }

  if (/(skill|stack|language|tech|python|javascript|react|node|tensorflow|c\+\+|next)/.test(q)) {
    return pick(
      [
        'Languages: Python, JavaScript, SQL, C/C++. Stack: React, Next.js, Node.js, React Native, PostgreSQL, Redis, Prisma, WebSockets, TensorFlow. Enough tools to build either an AI startup or a tiny spaceship.',
        'He speaks Python to models, TypeScript/Next.js to browsers, SQL to databases, and Nepali + English to actual humans.',
      ],
      seed
    );
  }

  if (/(cert|award|prize|aces|coursera|win|1st|competition)/.test(q)) {
    return pick(
      [
        '1st Place in the ACES Web Development Competition (Sep 2023) plus Coursera’s Supervised Machine Learning cert (Jul 2023). Both shiny, zero dusty frames.',
        'He won 1st place at ACES Web Dev—so yes, he actually knows how to ship before the hackathon timer hits 00:01.',
      ],
      seed
    );
  }

  if (/(hire|contact|email|phone|call|linkedin|website|collab|freelance|reach|money|salary)/.test(q)) {
    return pick(
      [
        'Want to build something smart? Email him at srijan.082msise017@tcioe.edu.np or ping linkedin.com/in/srijanpokhrel. Bonus points if your pitch includes a real problem and good tea.',
        'You can reach Srijan at srijan.082msise017@tcioe.edu.np or srijanpokhrel.com.np. Act fast before his M.Sc. thesis eats his calendar.',
      ],
      seed
    );
  }

  if (/(chai|tea|chiya|coffee|momo|food|kathmandu|nepal)/.test(q)) {
    return pick(
      [
        'Kathmandu runs on chiya, momo, and questionable traffic—and Srijan’s code runs on at least two of those.',
        'Pro tip: never argue architecture with an engineer from Kathmandu before their afternoon tea.',
      ],
      seed
    );
  }

  if (/(ai|ml|machine learning|llm|agent|model|intelligence|future|take over)/.test(q)) {
    return pick(
      [
        'Srijan’s AI rule of thumb: if a clean SQL query solves it, don’t summon a neural network. If it actually needs vision or intelligence, ship it with fast fallbacks.',
        'Will AI take over the world? Maybe after it figures out why production works fine on localhost and breaks at 4:59 PM on Friday.',
        'He loves applied AI—turning models into tools people actually touch, not just shiny benchmark screenshots.',
      ],
      seed
    );
  }

  if (/(project|hms|ims|hospital|inventory|task|built|portfolio)/.test(q)) {
    return pick(
      [
        'Highlights: Kati Rupaya (CV currency app), Solubility Prediction ML model, 500k-word Nepali Unicode converter, real-time restaurant POS, plus HMS, IMS, College, and Task systems. Man collects CRUD + AI quests like Pokémon.',
        'Short list? AI currency vision, molecular ML, real-time POS, half-million-word NLP dictionary, and management systems for basically every building on earth.',
      ],
      seed
    );
  }

  if (/(thank|thanks|cool|nice|awesome|great|good|bye|see ya)/.test(q)) {
    return pick(
      [
        'Anytime! Tell Srijan his footer bot deserves a raise (in virtual chiya).',
        'Cheers! Come back whenever you need AI trivia or mild engineering sarcasm.',
      ],
      seed
    );
  }

  return pick(
    [
      `Bold question: “${rawInput.slice(0, 60)}${rawInput.length > 60 ? '…' : ''}”. My free-tier brain recommends asking about Kati Rupaya, his Foxbeep CTO era, or how to hire him before someone else does.`,
      'I ran that through three imaginary GPUs and concluded: you should either ask me to roast Srijan’s tech stack or email him directly at srijan.082msise017@tcioe.edu.np.',
      'Not sure even real Grok has a sensible answer for that—so here’s a fun fact instead: Srijan once turned a 500,000-word Nepali dictionary into an instant web converter.',
      'Interesting! My tiny server hamster just looked confused, so ask me about AI projects, Foxbeep, IOE Thapathali, or type “roast him.”',
    ],
    seed
  );
}

export async function POST(req: NextRequest) {
  let body: { messages?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON payload' },
      { status: 400 }
    );
  }

  const rawMessages = Array.isArray(body.messages) ? body.messages : [];
  const messages: ChatMessage[] = rawMessages
    .filter(
      (m): m is ChatMessage =>
        Boolean(m) &&
        typeof m === 'object' &&
        ((m as ChatMessage).role === 'user' ||
          (m as ChatMessage).role === 'assistant') &&
        typeof (m as ChatMessage).content === 'string'
    )
    .slice(-12)
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, 500),
    }))
    .filter((m) => m.content.length > 0);

  const lastUser = [...messages].reverse().find((m) => m.role === 'user');
  if (!lastUser) {
    return NextResponse.json(
      { error: 'Please type a message first.' },
      { status: 400 }
    );
  }

  const groqApiKey = process.env.GROQ_API_KEY;
  if (groqApiKey) {
    try {
      const response = await fetch(
        'https://api.groq.com/openai/v1/chat/completions',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${groqApiKey}`,
          },
          body: JSON.stringify({
            model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
            temperature: 0.9,
            max_tokens: 600,
            messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
          }),
        }
      );

      if (response.ok) {
        const data = (await response.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const reply = data.choices?.[0]?.message?.content?.trim();
        if (reply) {
          return NextResponse.json({ reply, mode: 'groq' });
        }
      }
    } catch {
      // Fall back gracefully to free built-in witty responder
    }
  }

  const reply = generateFunnyReply(lastUser.content, messages.length);
  return NextResponse.json({ reply, mode: 'free' });
}
