import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

/* Render simple markdown: **bold**, [text](url), bullet lines (-), line breaks */
const RichText = ({ text }) => {
  const lines = text.split('\n');
  return (
    <span className="flex flex-col gap-0.5">
      {lines.map((line, i) => {
        if (!line.trim()) return <span key={i} className="h-1" />;

        const isBullet = line.trim().startsWith('- ');
        const content = isBullet ? line.trim().slice(2) : line;

        const parts = [];
        const regex = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
        let last = 0, m;
        while ((m = regex.exec(content)) !== null) {
          if (m.index > last) parts.push(content.slice(last, m.index));
          if (m[1]) {
            parts.push(
              <strong key={m.index} style={{ color: '#E8C87A', fontWeight: 700 }}>
                {m[1]}
              </strong>
            );
          } else if (m[2]) {
            const href = m[3];
            const isInternal = href.startsWith('/');
            parts.push(
              isInternal
                ? <Link key={m.index} to={href} style={{ color: '#D4A853', textDecoration: 'underline' }}>{m[2]}</Link>
                : <a key={m.index} href={href} target="_blank" rel="noreferrer" style={{ color: '#D4A853', textDecoration: 'underline' }}>{m[2]}</a>
            );
          }
          last = m.index + m[0].length;
        }
        if (last < content.length) parts.push(content.slice(last));

        return (
          <span key={i} className="block leading-relaxed">
            {isBullet && <span style={{ color: '#D4A853', marginRight: '4px' }}>•</span>}
            {parts}
          </span>
        );
      })}
    </span>
  );
};

// Use relative URL so Vite proxy handles it in dev; works in production too
const API_BASE = '';

const SUGGESTIONS = [
  'What services do you offer?',
  'How do I submit an inquiry?',
  'Show me your portfolio',
  'Upcoming events?',
  'What is your pricing?',
  'Contact details',
];

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text:
        "Hello! I'm **Aria**, the AI Solutions assistant. Great to have you here!\n\n"
        + "I can help with our **services**, **portfolio**, **events**, **pricing**, **contact details**, "
        + "or just have a chat. What would you like to know?",
      isBot: true,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  const send = async (userText) => {
    if (!userText.trim() || loading) return;
    const userMsg = { text: userText.trim(), isBot: false };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setShowSuggestions(false);
    setLoading(true);
    try {
      const res = await axios.post(
        `${API_BASE}/api/chat/`,
        { messages: [...messages, userMsg] },
        { timeout: 60000 }
      );
      const reply = res?.data?.reply || 'Sorry, I could not generate a response. Please try again.';
      setMessages(prev => [...prev, { text: reply, isBot: true }]);
    } catch (err) {
      const errMsg = err.code === 'ECONNABORTED'
        ? 'The request timed out. Please check that the server is running and try again.'
        : 'Unable to reach the chat server. Please try again or contact us at hello@ai-solutions.co.uk';
      setMessages(prev => [...prev, { text: errMsg, isBot: true }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = e => {
    e.preventDefault();
    send(input);
  };

  const handleSuggestion = (s) => {
    send(s);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 w-84 flex flex-col z-50 overflow-hidden rounded-2xl"
            style={{
              width: '340px',
              height: '500px',
              background: '#0E0C0A',
              border: '1px solid #D4A85340',
              boxShadow: '0 20px 60px #00000080, 0 0 0 1px #D4A85315',
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-4 py-3 shrink-0"
              style={{ background: 'linear-gradient(135deg, #1A1510, #0E0C0A)', borderBottom: '1px solid #1A1A1A' }}
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-semibold gold-text">AI Solutions Assistant</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg text-text-muted hover:text-text-primary transition-colors"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 p-4 overflow-y-auto flex flex-col gap-3"
              style={{ background: '#080808' }}
            >
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                  <div
                    className="max-w-[88%] px-3.5 py-2.5 rounded-xl text-xs leading-relaxed"
                    style={
                      msg.isBot
                        ? { background: '#161616', color: '#A89880', border: '1px solid #222', borderBottomLeftRadius: '4px' }
                        : { background: 'linear-gradient(135deg, #D4A853, #A8822E)', color: '#080808', borderBottomRightRadius: '4px', fontWeight: 500 }
                    }
                  >
                    {msg.isBot ? <RichText text={msg.text} /> : msg.text}
                  </div>
                </div>
              ))}

              {/* Quick-reply suggestions — show only at start */}
              {showSuggestions && messages.length === 1 && (
                <div className="flex flex-col gap-1.5 mt-1">
                  <span className="text-xs" style={{ color: '#665544' }}>Quick questions:</span>
                  {SUGGESTIONS.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => handleSuggestion(s)}
                      className="text-left text-xs px-3 py-1.5 rounded-lg transition-colors"
                      style={{ background: '#161616', color: '#D4A853', border: '1px solid #2A2A2A' }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {/* Loading dots */}
              {loading && (
                <div className="flex justify-start">
                  <div
                    className="px-3.5 py-2.5 rounded-xl"
                    style={{ background: '#161616', border: '1px solid #222', borderBottomLeftRadius: '4px' }}
                  >
                    <div className="flex items-center gap-1">
                      {[0, 150, 300].map(d => (
                        <span
                          key={d}
                          className="w-1.5 h-1.5 rounded-full animate-bounce"
                          style={{ background: '#D4A853', animationDelay: `${d}ms` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex gap-2 p-3 shrink-0"
              style={{ background: '#0E0C0A', borderTop: '1px solid #1A1A1A' }}
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask anything about AI Solutions…"
                disabled={loading}
                className="flex-1 bg-card border rounded-lg px-3 py-2 text-xs text-text-primary placeholder:text-text-muted outline-none transition-colors disabled:opacity-50"
                style={{ borderColor: '#222', fontSize: '12px' }}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
                style={{ background: 'linear-gradient(135deg, #D4A853, #A8822E)' }}
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" style={{ color: '#080808' }} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(o => !o)}
        className="fixed bottom-6 right-6 w-12 h-12 rounded-xl flex items-center justify-center z-50 shadow-lg"
        style={{ background: 'linear-gradient(135deg, #D4A853, #A8822E)', boxShadow: '0 8px 25px #D4A85340' }}
        aria-label="Open chat"
      >
        {isOpen
          ? <X className="w-5 h-5" style={{ color: '#080808' }} />
          : <MessageSquare className="w-5 h-5" style={{ color: '#080808' }} />
        }
      </motion.button>
    </>
  );
};

export default ChatbotWidget;
