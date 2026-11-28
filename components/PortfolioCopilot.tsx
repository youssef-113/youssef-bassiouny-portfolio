import React, { useState, useRef, useEffect, useId } from 'react';
import { Terminal, Sparkles, X, Send, Bot, User, MessageCircle, ExternalLink, ArrowRight, CornerDownLeft } from 'lucide-react';
import { COPILOT_KNOWLEDGE, FLAGSHIP_PROJECTS } from '../constants';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  action?: 'whatsapp' | 'flagships' | 'contact';
}

interface PortfolioCopilotProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpenWhatsApp: (projectType?: string) => void;
}

const STARTER_PROMPTS = [
  "What is Youssef's GenAI & RAG stack?",
  "Tell me about Genesis CRM & ACEB",
  "What roles & experience does he have?",
  "How can I hire him?"
];

// Local Structured Knowledge Engine
const queryLocalKnowledge = (query: string): { response: string; action?: 'whatsapp' | 'flagships' | 'contact' } => {
  const q = query.toLowerCase();

  // 1. Hiring / Availability / Contact
  if (q.includes('hire') || q.includes('available') || q.includes('contact') || q.includes('freelance') || q.includes('contract') || q.includes('rate') || q.includes('reach')) {
    return {
      response: `Youssef is currently open to select high-impact opportunities:
• **Full-Stack & GenAI Engineer** roles (Remote or Cairo-based)
• **Custom Enterprise SaaS & CRM Builds** (Next.js, FastAPI, PostgreSQL)
• **Production RAG & Multi-Agent Pipelines** (LangGraph, ChromaDB, FAISS)

He typically replies within **1-2 hours** on WhatsApp Business (+20 100 172 5166) or via email at youssefbassiony113@gmail.com.`,
      action: 'whatsapp'
    };
  }

  // 2. GenAI & RAG Stack
  if (q.includes('genai') || q.includes('rag') || q.includes('agent') || q.includes('stack') || q.includes('langgraph') || q.includes('vector')) {
    return {
      response: `Youssef's production GenAI & RAG engineering stack includes:
• **Agentic Orchestration:** LangGraph (state graphs, multi-agent consensus, self-reflection)
• **Vector Databases & Search:** ChromaDB, FAISS, hybrid semantic-keyword ranking
• **LLM Gateways & Inference:** Llama 3.3, Groq API (ultra-low latency inference), OpenAI
• **Document Intelligence:** Specialized Arabic OCR (Tesseract), Arabic NLP tokenizers, and PyPDF streaming
• **Backend Integration:** Async FastAPI microservices, Celery workers, and Docker containerization.`,
      action: 'flagships'
    };
  }

  // 3. Genesis CRM & ACEB
  if (q.includes('genesis') || q.includes('aceb') || q.includes('flagship') || q.includes('projects') || q.includes('pos') || q.includes('docmind')) {
    return {
      response: `Here are two of Youssef's standout flagship systems:

1. **Genesis CRM** (Live: crm-markting-genesis.vercel.app/landing):
   • Multi-tenant enterprise customer & marketing OS
   • Bilingual Arabic/English RTL UX, 7-role RBAC, visual workflow automation builder, deal-rotting alerts, and AI copilot.
   • Stack: Next.js, TypeScript, Tailwind v4, PostgreSQL.

2. **ACEB (AI Cybercrime Evidence Builder)**:
   • End-to-end judicial evidence analysis platform
   • Ingests chat logs & screenshots via Arabic OCR & NLP, retrieves Egyptian Law 175/2018 statutes via ChromaDB RAG, and verifies allegations using LangGraph multi-agent consensus before compiling court-ready PDF briefs.`,
      action: 'flagships'
    };
  }

  // 4. Experience & Roles
  if (q.includes('experience') || q.includes('role') || q.includes('work') || q.includes('job') || q.includes('education') || q.includes('university') || q.includes('depi')) {
    return {
      response: `Youssef's verified background spans data science, AI automation, and software engineering:
• **Genesis Solutions:** Enterprise SaaS & CRM architecture
• **Vmax (US Company):** Data Scientist & ML Engineer — end-to-end pipelines & 8X CRM analytics
• **Hoven (Saudi Arabia):** AI Developer & Automation — Odoo, Salla/Shopify API integrations
• **Cloudjet LLC:** Ex-Software Engineer — **1st Place Pitch Winner**
• **Education & Honors:** B.Sc. in Computer Science from **Cairo University** (Faculty of Science) & Graduate of the **DEPI** Data Science & AI program by the Ministry of CIT.`,
      action: 'whatsapp'
    };
  }

  // Default Fallback
  return {
    response: `Youssef Bassiouny is a **Generative AI Engineer & Full-Stack Systems Builder**. He specializes in production multi-tenant SaaS platforms, RAG pipelines with LangGraph & ChromaDB, and real-time operational systems like Genesis CRM, ACEB, and GenPOS.

Feel free to ask about his specific tech stack, flagship architectures, or click below to message him directly on WhatsApp Business!`,
    action: 'whatsapp'
  };
};

export const PortfolioCopilot: React.FC<PortfolioCopilotProps> = ({
  isOpen,
  onToggle,
  onOpenWhatsApp,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hello! I am Youssef's Portfolio Copilot. Ask me about his GenAI architectures, flagship projects (Genesis CRM, ACEB, GenPOS), production tech stack, or how to hire him.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const copilotInputId = useId();

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const result = queryLocalKnowledge(query);
      const assistantMsg: Message = {
        id: `a-${Date.now()}`,
        sender: 'assistant',
        text: result.response,
        action: result.action,
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 400);
  };

  return (
    <>
      {/* Floating Pill Trigger (Bottom-Left so it NEVER collides with WhatsApp at Bottom-Right) */}
      {!isOpen && (
        <div className="fixed bottom-6 left-6 z-40">
          <button
            type="button"
            onClick={onToggle}
            aria-label="Open AI Portfolio Copilot"
            className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#0B1120]/90 backdrop-blur-xl border border-cyan-500/40 text-white shadow-2xl shadow-cyan-500/20 hover:border-cyan-400 hover:shadow-cyan-500/35 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-cyan-500 to-violet-500 flex items-center justify-center text-white shadow-sm">
              <Bot size={15} />
            </div>
            <span className="text-xs font-mono font-semibold tracking-tight text-cyan-200">
              AI Copilot
            </span>
            <span className="hidden md:inline text-[11px] font-mono text-gray-400">
              [Ask about stack]
            </span>
          </button>
        </div>
      )}

      {/* Main Terminal Widget */}
      {isOpen && (
        <div className="fixed bottom-6 left-6 z-50 w-[calc(100vw-3rem)] sm:w-[440px] md:w-[480px] max-h-[85vh] flex flex-col rounded-2xl bg-[#0B1120] border border-cyan-500/40 shadow-2xl shadow-cyan-950/60 overflow-hidden animate-slide-up backdrop-blur-2xl">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-cyan-950/60 via-[#0B1120] to-[#0B1120] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                <Terminal size={18} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-white tracking-tight">
                    Portfolio Copilot
                  </h4>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    Local Grounded
                  </span>
                </div>
                <p className="text-[11px] font-mono text-gray-400">
                  Instant facts on stack, RAG & SaaS architectures
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggle}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close Portfolio Copilot"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="p-4 space-y-3.5 overflow-y-auto max-h-[50vh] text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'assistant' && (
                  <div className="w-6 h-6 rounded-md bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 flex-shrink-0 mt-0.5">
                    <Bot size={13} />
                  </div>
                )}
                <div
                  className={`p-3 rounded-xl max-w-[85%] leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-cyan-500/20 text-cyan-100 border border-cyan-500/30'
                      : 'bg-white/[0.04] text-gray-200 border border-white/10 whitespace-pre-wrap'
                  }`}
                >
                  {m.text}

                  {/* Inline Action Button for hiring or projects */}
                  {m.action === 'whatsapp' && (
                    <div className="mt-3 pt-2.5 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => onOpenWhatsApp()}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-[11px] font-semibold transition-all"
                      >
                        <MessageCircle size={13} />
                        <span>Chat on WhatsApp Business</span>
                        <ArrowRight size={12} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span>Thinking with grounded context...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Clickable Starter Prompts */}
          <div className="p-3 bg-black/40 border-t border-white/5">
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1.5">
              Suggested Questions:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-gray-300 hover:text-cyan-300 text-left transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <div className="p-3 bg-[#070B14] border-t border-white/10 flex items-center gap-2">
            <label htmlFor={copilotInputId} className="sr-only">
              Ask Portfolio Copilot
            </label>
            <input
              id={copilotInputId}
              type="text"
              placeholder="Ask anything about Youssef's stack, projects..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-grow px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
            <button
              type="button"
              onClick={() => handleSend()}
              aria-label="Send query"
              className="p-2 rounded-xl bg-cyan-500 text-gray-950 font-bold hover:bg-cyan-400 transition-colors flex-shrink-0"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default PortfolioCopilot;
