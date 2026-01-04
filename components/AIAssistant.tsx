import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { analyzeBusinessData } from '../services/geminiService';
import { MOCK_SALES, MOCK_PRODUCTS } from '../constants';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', text: 'Hola 👋 Soy tu asistente inteligente de ModaClic. Pregúntame sobre ventas, inventario o consejos para tu boutique.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Call Gemini API
    const responseText = await analyzeBusinessData(MOCK_SALES, MOCK_PRODUCTS, userMsg.text);

    const aiMsg: Message = { id: (Date.now() + 1).toString(), role: 'assistant', text: responseText };
    setMessages(prev => [...prev, aiMsg]);
    setIsTyping(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
    }
  }

  const suggestions = [
    "¿Cuál es mi producto más vendido?",
    "Dame un consejo para mejorar ventas",
    "¿Qué tallas se están agotando?",
    "Resumen de ventas de hoy"
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] bg-white">
      <header className="p-4 border-b border-slate-100 flex items-center gap-3 bg-white shadow-sm z-10">
        <div className="w-10 h-10 bg-gradient-to-tr from-rose-400 to-orange-400 rounded-full flex items-center justify-center text-white">
          <Sparkles size={20} />
        </div>
        <div>
          <h1 className="font-bold text-slate-800">ModaClic AI</h1>
          <p className="text-xs text-slate-500">Asistente de Negocios 24/7</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`
              max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed shadow-sm
              ${msg.role === 'user' 
                ? 'bg-slate-900 text-white rounded-br-none' 
                : 'bg-white text-slate-700 border border-slate-200 rounded-bl-none'}
            `}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
           <div className="flex justify-start">
             <div className="bg-white border border-slate-200 rounded-2xl p-4 rounded-bl-none flex items-center gap-2">
               <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
               <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75"></span>
               <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150"></span>
             </div>
           </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Quick Suggestions (only if history is short) */}
      {messages.length < 3 && (
         <div className="px-4 py-2 overflow-x-auto whitespace-nowrap bg-slate-50 flex gap-2 scrollbar-hide">
            {suggestions.map((s, i) => (
                <button 
                    key={i} 
                    onClick={() => { setInput(s); }}
                    className="inline-block px-3 py-1.5 bg-white border border-rose-100 text-rose-600 text-xs rounded-full shadow-sm"
                >
                    {s}
                </button>
            ))}
         </div>
      )}

      <div className="p-4 bg-white border-t border-slate-100">
        <div className="flex items-center gap-2 bg-slate-100 rounded-xl p-2 pr-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Pregunta algo sobre tu negocio..."
            className="flex-1 bg-transparent border-none focus:outline-none px-2 text-slate-700 text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className={`p-2 rounded-lg transition-colors ${!input.trim() ? 'text-slate-400' : 'bg-rose-500 text-white shadow-md'}`}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;