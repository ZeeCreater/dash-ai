
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, User, Terminal, Loader2, ArrowDownCircle } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';
import { Message } from '../types';
import AnimatedLogo from './AnimatedLogo';

const ChatInterface: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }));

      const aiContent = await getGeminiResponse(input, history);
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiContent,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      console.error(err);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I encountered a system glitch. Please verify your connection and try again.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-5xl mx-auto px-4 sm:px-6">
      {/* Header */}
      <header className="flex items-center justify-between py-6 border-b border-white/5">
        <AnimatedLogo />
        <div className="hidden sm:flex items-center space-x-4">
          <div className="flex items-center px-3 py-1 rounded-full bg-cyan-500/5 border border-cyan-500/20 text-[10px] font-bold text-cyan-400 uppercase tracking-widest animate-pulse">
            System Live
          </div>
        </div>
      </header>

      {/* Message Area */}
      <main 
        ref={scrollRef}
        className="flex-1 overflow-y-auto py-8 space-y-8 scroll-smooth"
      >
        <AnimatePresence initial={false}>
          {messages.length === 0 && !isLoading && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center h-full text-center space-y-6"
            >
              <div className="p-4 bg-cyan-500/10 rounded-2xl border border-cyan-500/20">
                <Sparkles className="w-10 h-10 text-cyan-400" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Initialize Connection</h2>
                <p className="text-slate-400 max-w-sm mx-auto leading-relaxed">
                  Welcome to Dash AI. I am ready to assist with high-fidelity computations and creative tasks.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg px-4">
                {[
                  "Explain quantum entanglement",
                  "Create a futuristic travel itinerary",
                  "Write a React hook for animations",
                  "Analyze modern UI trends"
                ].map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setInput(suggestion);
                      // Trigger manually
                      setTimeout(() => setInput(suggestion), 0);
                    }}
                    className="p-3 text-left text-xs bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all hover:border-cyan-500/30 text-slate-300 group"
                  >
                    <span className="opacity-50 mr-2">/</span>
                    {suggestion}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start gap-3`}>
                <div className={`mt-1 flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center border ${
                  msg.role === 'user' 
                    ? 'bg-slate-800 border-slate-700' 
                    : 'bg-cyan-500/10 border-cyan-500/30'
                }`}>
                  {msg.role === 'user' ? <User size={16} className="text-slate-300" /> : <Terminal size={16} className="text-cyan-400" />}
                </div>
                <div className={`px-4 py-3 rounded-2xl ${
                  msg.role === 'user'
                    ? 'bg-cyan-600 text-white rounded-tr-none'
                    : 'bg-white/5 border border-white/10 text-slate-100 rounded-tl-none backdrop-blur-md'
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap selection:bg-cyan-500/30">
                    {msg.content}
                  </p>
                  <div className={`mt-2 text-[10px] opacity-40 font-mono ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="flex max-w-[80%] items-start gap-3">
                <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center border bg-cyan-500/10 border-cyan-500/30">
                  <Loader2 size={16} className="text-cyan-400 animate-spin" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-slate-100 rounded-tl-none backdrop-blur-md italic text-sm opacity-60">
                  Processing data packets...
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Input Bar */}
      <footer className="py-6 sm:py-8">
        <form 
          onSubmit={handleSubmit}
          className="relative group flex items-center"
        >
          <div className="absolute inset-0 bg-cyan-500/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity rounded-full"></div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your command..."
            className="w-full bg-white/5 border border-white/10 text-white px-6 py-4 rounded-full focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all placeholder:text-slate-600 backdrop-blur-xl"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 p-3 rounded-full bg-cyan-500 text-black hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors active:scale-95"
          >
            <Send size={18} />
          </button>
        </form>
        <p className="text-center text-[10px] text-slate-600 mt-4 uppercase tracking-[0.2em]">
          End-to-End Encrypted Session // v1.0.2-Stable
        </p>
      </footer>
    </div>
  );
};

export default ChatInterface;
