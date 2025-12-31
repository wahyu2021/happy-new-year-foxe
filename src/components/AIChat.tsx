'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, Sparkles, MoreHorizontal, ChevronDown } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  id: string; // unique id for animation key
}

interface AIChatProps {
  userWish?: string;
}

const AIChat: React.FC<AIChatProps> = ({ userWish }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hai kakak yang cantikk... aku adalah foxeBoy yaitu program yang dibuat oleh wahyu. jadi apakah ada cerita yang ingin dirimu bagi malam ini? Aku di sini untuk mendengarkan. Atau kalo mau cerita langsung ke orangnya juga boleh kok hehe.",
      id: 'init-1'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false); // State untuk status typing
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage = input;
    const msgId = Date.now().toString();
    
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage, id: msgId }]);
    setIsTyping(true); // AI mulai mengetik

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          history: messages.map(m => ({ role: m.role, content: m.content })),
          userWish: userWish, // Kirim wish ke backend (bisa undefined/empty)
        }),
      });
      const data = await response.json();
      
      if (data.text) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.text, id: (Date.now() + 1).toString() }]);
      } else {
        throw new Error('No response');
      }
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: "Maaf, sinyal semesta sedang gangguan. Coba bisikkan lagi nanti ya...", id: 'error' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Floating Button (Pulse Effect) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 p-4 bg-gradient-to-tr from-orange-600 to-pink-600 rounded-full shadow-[0_0_20px_rgba(234,88,12,0.4)] text-white group"
          >
            <MessageCircle size={26} className="fill-white" />
            <span className="absolute top-0 right-0 w-3 h-3 bg-green-400 border-2 border-black rounded-full animate-pulse" />
            
            {/* Tooltip */}
            <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md text-white text-xs py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">
              Teman Cerita
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window Container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 w-[95vw] md:w-[380px] h-[75vh] md:h-[550px] bg-[#0f0f11] border border-white/10 rounded-[2rem] shadow-2xl flex flex-col overflow-hidden ring-1 ring-white/5"
          >
            {/* Header: Glassmorphism + Status */}
            <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between bg-white/5 backdrop-blur-xl absolute top-0 w-full z-10">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                    <Sparkles size={18} className="text-white fill-white animate-pulse" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#0f0f11] rounded-full"></span>
                </div>
                <div>
                  <h3 className="text-white font-medium text-sm tracking-wide">Teman Cerita</h3>
                  <p className="text-xs text-gray-400 h-4 transition-all">
                    {isTyping ? (
                      <span className="text-orange-400 animate-pulse">sedang mengetik...</span>
                    ) : (
                      <span className="text-green-400/80">Online</span>
                    )}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
              >
                <ChevronDown size={22} />
              </button>
            </div>

            {/* Messages Area (Background Pattern) */}
            <div className="flex-1 overflow-y-auto pt-20 pb-4 px-4 space-y-4 scroll-smooth bg-[#0f0f11]">
              {/* Timestamp placeholder text */}
              <div className="text-center text-[10px] text-gray-600 uppercase tracking-widest py-4">
                Hari ini
              </div>

              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[80%] px-5 py-3 text-[15px] leading-relaxed shadow-md relative group
                      ${msg.role === 'user' 
                        ? 'bg-gradient-to-br from-orange-600 to-pink-600 text-white rounded-[20px] rounded-br-[4px]' 
                        : 'bg-[#27272a] text-gray-100 rounded-[20px] rounded-bl-[4px] border border-white/5'
                      }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator Bubble */}
              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} 
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start w-full"
                >
                  <div className="bg-[#27272a] border border-white/5 px-4 py-4 rounded-[20px] rounded-bl-[4px] flex gap-1.5 items-center w-fit">
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      className="w-2 h-2 bg-gray-400 rounded-full"
                    />
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      className="w-2 h-2 bg-gray-400 rounded-full"
                    />
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      className="w-2 h-2 bg-gray-400 rounded-full"
                    />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-[#0f0f11] border-t border-white/5 relative z-20">
              <form 
                onSubmit={handleSend}
                className="flex gap-2 items-end bg-[#1e1e20] p-1.5 rounded-[24px] border border-white/5 focus-within:border-orange-500/30 transition-colors"
              >
                <button type="button" className="p-3 text-gray-400 hover:text-orange-400 transition-colors">
                    <MoreHorizontal size={20} />
                </button>
                
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ketik pesan..."
                  className="flex-1 bg-transparent border-none text-white text-sm focus:ring-0 focus:outline-none py-3 max-h-32 placeholder-gray-500"
                  autoComplete="off"
                />
                
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="p-3 bg-gradient-to-r from-orange-600 to-pink-600 rounded-full text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95 transition-all"
                >
                  <Send size={18} className={!input.trim() ? "opacity-50" : "fill-white"} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChat;