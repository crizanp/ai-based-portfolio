'use client';

import { FormEvent, ReactNode, useEffect, useRef, useState } from 'react';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

const QUICK_PROMPTS = [
  'His AI work?',
  'His Study?',
  'Open to work?',
  'Roast him, politely',
];

function renderInline(text: string): ReactNode[] {
  const tokenRegex =
    /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*|https?:\/\/[^\s)]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    const key = `${match.index}-${token}`;

    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(<code key={key}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(<em key={key}>{token.slice(1, -1)}</em>);
    } else if (token.startsWith('http://') || token.startsWith('https://')) {
      parts.push(
        <a key={key} href={token} target="_blank" rel="noreferrer">
          {token}
        </a>
      );
    } else {
      parts.push(
        <a key={key} href={`mailto:${token}`}>
          {token}
        </a>
      );
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

function formatBotMessage(content: string): ReactNode {
  // Normalize inline " * **" bullets onto new lines so lists always render cleanly
  const normalized = content
    .replace(/\r\n/g, '\n')
    .replace(/\s+\*\s+(?=\*\*)/g, '\n* ');

  const lines = normalized.split('\n');
  const blocks: ReactNode[] = [];
  let bulletBuffer: string[] = [];

  const flushBullets = (keyPrefix: string) => {
    if (bulletBuffer.length === 0) return;
    blocks.push(
      <ul className="chat-bullets" key={`ul-${keyPrefix}`}>
        {bulletBuffer.map((item, idx) => (
          <li key={`li-${keyPrefix}-${idx}`}>
            <span>{renderInline(item)}</span>
          </li>
        ))}
      </ul>
    );
    bulletBuffer = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushBullets(`empty-${idx}`);
      return;
    }

    const bulletMatch = line.match(/^(?:\*|-|•)\s+(.*)$/);
    if (bulletMatch) {
      bulletBuffer.push(bulletMatch[1]);
      return;
    }

    flushBullets(`pre-${idx}`);
    blocks.push(<p key={`p-${idx}`}>{renderInline(line)}</p>);
  });

  flushBullets('end');
  return blocks;
}

export default function GrokChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'kb' | 'free' | 'live'>('kb');
  const [messages, setMessages] = useState<Message[]>([]);
  const dockRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const sendMessageRef = useRef<(text: string) => Promise<void>>(
    async () => {}
  );

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  useEffect(() => {
    const dock = dockRef.current;
    const viewport = window.visualViewport;
    const mobileQuery = window.matchMedia('(max-width: 600px)');
    if (!dock || !viewport || !mobileQuery.matches) return;

    const updateViewport = () => {
      const visibleHeight = viewport.height;
      const keyboardInset =
        document.activeElement === inputRef.current
          ? Math.max(
              0,
              window.innerHeight - viewport.height - viewport.offsetTop
            )
          : 0;

      dock.style.setProperty('--chat-visible-height', `${visibleHeight}px`);
      dock.style.setProperty('--chat-keyboard-inset', `${keyboardInset}px`);

      const messagesElement = scrollRef.current;
      if (messagesElement) {
        const distanceFromBottom =
          messagesElement.scrollHeight -
          messagesElement.scrollTop -
          messagesElement.clientHeight;
        if (distanceFromBottom < 48) {
          messagesElement.scrollTop = messagesElement.scrollHeight;
        }
      }
    };

    updateViewport();
    viewport.addEventListener('resize', updateViewport);
    viewport.addEventListener('scroll', updateViewport);
    window.addEventListener('resize', updateViewport);

    return () => {
      viewport.removeEventListener('resize', updateViewport);
      viewport.removeEventListener('scroll', updateViewport);
      window.removeEventListener('resize', updateViewport);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: Message[] = [
      ...messages,
      { role: 'user', content: trimmed },
    ];
    setOpen(true);
    setInput('');
    setMessages(nextMessages);
    setLoading(true);
    const startedAt = Date.now();
    const minThinkingMs = 1200 + Math.floor(Math.random() * 450);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(`Unexpected response (${res.status})`);
      }

      const data = (await res.json()) as {
        reply?: string;
        mode?: 'kb' | 'free' | 'live';
        error?: string;
      };

      const elapsed = Date.now() - startedAt;
      if (elapsed < minThinkingMs) {
        await new Promise((resolve) =>
          setTimeout(resolve, minThinkingMs - elapsed)
        );
      }

      if (data.mode) setMode(data.mode);

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            data.reply ||
            data.error ||
            'Something went wrong. Please try again.',
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'Connection issue. Please try again. Even good systems need a second attempt.',
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  sendMessageRef.current = sendMessage;

  useEffect(() => {
    const onAsk = (e: Event) => {
      const prompt = (e as CustomEvent<{ prompt?: string }>).detail?.prompt;
      if (prompt) {
        void sendMessageRef.current(prompt);
      }
    };
    window.addEventListener('sita:ask', onAsk);
    return () => window.removeEventListener('sita:ask', onAsk);
  }, []);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  return (
    <div
      ref={dockRef}
      className="chat-dock"
      role="region"
      aria-label="Chat with Srijan's assistant"
    >
      {open && (
        <div className="chat-panel">
          <div className="chat-header">
            <div className="chat-title-wrap">
              <span className="chat-title">Sita</span>
              <span className="chat-mode">
                {mode === 'live'
                  ? 'Live · Live'
                  : mode === 'kb'
                  ? 'Knowledge base'
                  : 'Basic'}
              </span>
            </div>
            <div className="chat-header-actions">
              {messages.length > 0 && (
                <button
                  type="button"
                  className="chat-action-btn"
                  onClick={() => setMessages([])}
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                className="chat-action-btn"
                aria-label="Minimize chat"
                onClick={() => setOpen(false)}
              >
                ×
              </button>
            </div>
          </div>

          <div className="chat-messages" ref={scrollRef} aria-live="polite">
            {messages.length === 0 ? (
              <div className="chat-empty">
                <p>
                  Hi, I’m <strong>Sita</strong>. Ask me about Srijan’s Study, Work or automations. I answer faster than he does.
                </p>
                <div className="chat-prompts">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      className="chat-chip"
                      onClick={() => void sendMessage(prompt)}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={`${msg.role}-${idx}`}
                  className={
                    msg.role === 'user'
                      ? 'chat-bubble chat-bubble-user'
                      : 'chat-bubble chat-bubble-bot'
                  }
                >
                  {msg.role === 'assistant'
                    ? formatBotMessage(msg.content)
                    : msg.content}
                </div>
              ))
            )}
            {loading && (
              <div className="chat-bubble chat-bubble-bot chat-thinking">
                Thinking…
              </div>
            )}
          </div>
        </div>
      )}

      <form
        className={open ? 'chat-bar chat-bar-open' : 'chat-bar chat-bar-closed'}
        onSubmit={handleSubmit}
      >
        <span className="chat-spark" aria-hidden="true">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
          </svg>
        </span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onFocus={() => setOpen(true)}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Sita about Srijan…"
          aria-label="Message Sita, Srijan's portfolio assistant"
          maxLength={500}
        />
        <button
          type="submit"
          className="chat-send"
          disabled={!input.trim() || loading}
          aria-label="Send message"
        >
          ↑
        </button>
      </form>
    </div>
  );
}