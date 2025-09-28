/** @jsxImportSource preact */
import { useState } from 'preact/hooks';
import { GoogleGenAI } from '@google/genai';

type Msg = { sender: 'bot' | 'user'; text: string; ts: number };

export default function PitchDeckChatbot() {
  const [messages, setMessages] = useState<Msg[]>([
    { sender: 'bot', text: 'Hi! I’m your Pitch Deck Coach. What’s your startup name and one‑line value proposition?', ts: Date.now() }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const send = async () => {
    if (!inputText.trim()) return;
    const userMsg: Msg = { sender: 'user', text: inputText, ts: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const prompt =
`You are an expert VC pitch coach.
Guide the founder through drafting an investor‑ready pitch deck step‑by‑step.
Ask one clarifying question at a time.
When appropriate, output a concise, ready‑to‑paste markdown section (Problem, Solution, Market, Business Model, Traction, GTM, Team, Financials, Ask).
Keep tone supportive and specific.

Conversation so far:
${messages.map(m => `${m.sender}: ${m.text}`).join('\n')}
user: ${userMsg.text}
assistant:`;

      const res = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
      const text = res.text || 'Sorry, I could not generate a response.';
      setMessages(prev => [...prev, { sender: 'bot', text, ts: Date.now() }]);
    } catch {
      setMessages(prev => [...prev, { sender: 'bot', text: 'Oops, something went wrong. Please try again.', ts: Date.now() }]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (ts: number) =>
    new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="chatbot-shell">
      <header className="chat-header">
        <div className="chat-title">Pitch Deck Coach</div>
      </header>

      <main className="chat-scroll" role="log" aria-live="polite">
        {messages.map((m, i) => (
          <div key={i} className={`row ${m.sender}`}>
            <div className={`bubble ${m.sender}`}>
              <div className="text">{m.text}</div>
              <div className="meta">
                <span className="who">{m.sender === 'user' ? 'You' : 'Coach'}</span>
                <span className="dot">•</span>
                <span className="time">{formatTime(m.ts)}</span>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="row bot">
            <div className="bubble bot typing">
              <span className="dot1"></span><span className="dot2"></span><span className="dot3"></span>
            </div>
          </div>
        )}
      </main>

      <footer className="chatbar">
        <input
          value={inputText}
          onInput={(e) => setInputText((e.target as HTMLInputElement).value)}
          placeholder="Type your message…"
          disabled={isLoading}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); send(); } }}
          aria-label="Chat input"
        />
        <button onClick={send} disabled={isLoading || !inputText.trim()}>
          {isLoading ? 'Thinking…' : 'Send'}
        </button>
      </footer>
    </div>
  );
}
