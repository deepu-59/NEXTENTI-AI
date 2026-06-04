import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Sparkles, 
  Send, 
  MessageSquare, 
  Bot, 
  User, 
  Smile, 
  Compass, 
  ArrowRight,
  ShieldCheck,
  Eraser
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export const Mentor: React.FC = () => {
  const { profile } = useAuth();
  
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const studentName = profile?.fullName || 'Student';
    const recPathName = profile?.recommendedPath || 'CSE';
    
    return [
      {
        id: 'welcome',
        role: 'assistant',
        content: `### Hello ${studentName}! 👋 I am your custom **NEXTENTI AI Mentorship Coach**.\n\nI have loaded your student onboarding credentials securely. Since your diagnostic aptitude test recommends a path in **${recPathName}**, what deep curriculum questions or industrial doubts can I resolve for you today?\n\nI can provide in-depth breakdowns of:\n- **Year-by-year syllabus loads** to prevent university back-logs.\n- **Pros & cons** of other departments (e.g. CSE vs ECE).\n- **Salary scales, placement strategies**, and daily task realities!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  });
  
  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToEnd = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToEnd();
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
    setLoading(true);

    try {
      // Map chat messages format for server API payload
      const payloadMessages = [...messages, userMsg].map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        content: msg.content
      }));

      const res = await fetch('/api/gemini/mentor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: payloadMessages,
          userProfile: profile
        })
      });

      if (!res.ok) {
        throw new Error('Server returned an authentication or threshold error.');
      }

      const resData = await res.json();
      
      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        role: 'assistant',
        content: resData.content || "I apologize, our cognitive gateway is refreshing. Please query me in a few moments.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error('[NEXTENTI Mentor] API call failed, drawing fallback response.', err);
      
      const errorMsg: ChatMessage = {
        id: `b-err-${Date.now()}`,
        role: 'assistant',
        content: `### ⚠️ Gateway Redirection Check\n\nI detected an active server socket refresh. Let me provide standard guidance:\n\nIf you are choosing between **Computer Science (CSE)** and **Electronics (ECE)**, keep in mind ECE governs structural silicon chip designs and low-level firmware codes, whereas CSE focuses strictly on cloud network filesystems and frontend logic development. Both fields offer excellent careers, but CSE demands continuous self-guided codebase retraining.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const PROMPT_SUGGESTIONS = [
    { text: "What are the pros and cons of CSE?", label: "⚖️ CSE Pros/Cons" },
    { text: "Do I need strong math for AI/DS?", label: "🧮 AI & Mathematics" },
    { text: "What are the real-world daily challenges of ECE?", label: "🔍 ECE Challenges" },
    { text: "Help me choose: Core EEE vs Software Placements?", label: "⚡ EEE vs software" },
    { text: "What does a Mechanical Engineer actually do in sports car factories?", label: "🏎️ Mech Daily Tasks" }
  ];

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome-fresh',
        role: 'assistant',
        content: `Chat session cleared. How can I guide your engineering B.Tech decision matrices further? Ask me any syllabus or industry query!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="bg-white border border-slate-200/80 rounded-3xl p-6 lg:p-8 shadow-xl shadow-slate-100 max-w-4xl mx-auto flex flex-col h-[700px]">
      
      {/* Top Header Controls */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-100 shrink-0">
        <div className="flex items-center gap-3">
          <span className="p-2 bg-indigo-50 border border-indigo-150 text-indigo-650 rounded-xl relative">
            <Bot className="w-5.5 h-5.5" />
            <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-white animate-ping"></span>
          </span>
          <div>
            <h4 className="font-extrabold text-slate-1000 text-base leading-none">
              Gemini AI Career Mentor
            </h4>
            <span className="text-[10px] text-slate-400 font-mono tracking-wider font-bold block mt-1 uppercase">
              Secure Server-Side Active Bridge
            </span>
          </div>
        </div>

        <button
          onClick={handleClearChat}
          className="p-2 border border-slate-200 hover:bg-slate-50 text-slate-500 rounded-xl text-xs flex items-center gap-1 cursor-pointer font-bold shrink-0 transition-all"
          title="Clear active chat history"
        >
          <Eraser className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset Dialogue</span>
        </button>
      </div>

      {/* Suggested Prompts Grid */}
      <div className="py-4 border-b border-slate-100 shrink-0">
        <span className="text-[9px] font-mono tracking-wider font-bold text-slate-400 uppercase block mb-2 sm:px-1">SUGGESTED MENTOR TOPIC PROMPTS:</span>
        <div className="flex flex-wrap gap-2.5">
          {PROMPT_SUGGESTIONS.map((sug, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(sug.text)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 hover:bg-indigo-50/20 hover:border-indigo-400 group text-[11px] font-semibold rounded-xl text-slate-655 transition-all text-left flex items-center gap-1.5 cursor-pointer max-w-full"
            >
              <span>{sug.label}</span>
              <ArrowRight className="w-2.5 h-2.5 text-slate-400 group-hover:text-indigo-600 transition-transform shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Chat Area */}
      <div className="flex-1 overflow-y-auto py-6 space-y-4 px-2 -mx-2">
        {messages.map((msg) => {
          const isBot = msg.role === 'assistant';
          return (
            <div 
              key={msg.id}
              className={`flex gap-3.5 ${isBot ? 'justify-start' : 'justify-end'}`}
            >
              {/* Profile Orb indicator */}
              {isBot && (
                <div className="w-8.5 h-8.5 rounded-full bg-slate-900 border border-slate-800 flex flex-shrink-0 items-center justify-center text-white scale-95 shadow-sm">
                  <Bot className="w-4.5 h-4.5" />
                </div>
              )}

              {/* Message markup bubble */}
              <div className={`max-w-[80%] rounded-2xl p-4.5 text-xs sm:text-sm font-sans ${
                isBot 
                  ? 'bg-slate-50 border border-slate-200 text-slate-850 font-sans leading-relaxed' 
                  : 'bg-indigo-600 text-white font-semibold'
              }`}>
                {/* Simulated simple custom markdown rendering to display clean bold titles and bullet logs */}
                <div className="space-y-2 whitespace-pre-line leading-relaxed font-sans">
                  {msg.content.split('\n').map((line, lIdx) => {
                    // Title check
                    if (line.startsWith('### ')) {
                      return <h5 key={lIdx} className="font-extrabold text-base tracking-tight mb-2 text-slate-950 block">{line.replace('### ', '')}</h5>;
                    }
                    // Bold check
                    if (line.startsWith('**') && line.endsWith('**')) {
                      return <strong key={lIdx} className="font-extrabold text-slate-900 block my-1">{line.replace(/\*\*/g, '')}</strong>;
                    }
                    // Bullet check
                    if (line.trim().startsWith('- ')) {
                      return (
                        <div key={lIdx} className="flex gap-2 font-medium">
                          <span className={`${isBot ? 'text-indigo-600' : 'text-white'} font-mono`}>•</span>
                          <span>{line.trim().substring(2)}</span>
                        </div>
                      );
                    }
                    return <p key={lIdx} className="font-medium">{line}</p>;
                  })}
                </div>
                
                <span className={`text-[9px] font-mono block mt-3 text-right ${isBot ? 'text-slate-400' : 'text-indigo-200'}`}>
                  {msg.timestamp}
                </span>
              </div>

              {!isBot && (
                <div className="w-8.5 h-8.5 rounded-full bg-indigo-50 border border-indigo-150 flex flex-shrink-0 items-center justify-center text-indigo-750 font-bold uppercase text-xs">
                  {profile?.fullName?.substring(0, 2) || 'ST'}
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="flex gap-3.5 justify-start">
            <div className="w-8.5 h-8.5 rounded-full bg-slate-900 border border-slate-800 flex flex-shrink-0 items-center justify-center text-white scale-95 shadow-sm">
              <Bot className="w-4.5 h-4.5" />
            </div>
            <div className="bg-slate-50 border border-slate-250/50 rounded-2xl p-4 flex items-center gap-3">
              <div className="flex gap-1.5 py-1">
                <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
              <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider select-none">AI Mentor consulting database...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form Box */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputVal);
        }}
        className="pt-4 border-t border-slate-100 shrink-0 flex gap-2.5"
      >
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Query your Mentor (e.g., Explain standard Year 2 labs workload)"
          className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-sans focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-medium text-slate-900"
        />
        <button
          type="submit"
          disabled={!inputVal.trim() || loading}
          className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-95 disabled:opacity-40 text-white rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-md shadow-indigo-100"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
};
