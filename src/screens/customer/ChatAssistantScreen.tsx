import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { ChatMessage } from '../../types';
import { hotelRepository } from '../../services/api';
import {
  Bot,
  Send,
  Sparkles,
  User,
  RefreshCw,
  Languages,
  Clock,
  HelpCircle,
} from 'lucide-react';

export const ChatAssistantScreen: React.FC = () => {
  const { language, setLanguageModalOpen, hotelInfo, t } = useApp();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'bot',
      text:
        language === 'kn'
          ? 'ನಮಸ್ಕಾರ! ನಾನು ARISE AI ಸಹಾಯಕ. ರೆಸಾರ್ಟ್ ಸೌಲಭ್ಯಗಳು, ಕೊಠಡಿ ಬುಕಿಂಗ್, ಊಟದ ಸಮಯ ಅಥವಾ ರದ್ದತಿ ನಿಯಮಗಳ ಬಗ್ಗೆ ನೀವು ನನ್ನನ್ನು ಕೇಳಬಹುದು.'
          : language === 'ta'
          ? 'வணக்கம்! நான் அரைஸ் ஏஐ உதவியாளர். அறைகள், உணவு நேரம், ஸ்பா மற்றும் முன்பதிவு தொடர்பான விவரங்களை நீங்கள் என்னிடம் கேட்கலாம்.'
          : language === 'hi'
          ? 'नमस्ते! मैं अराइज एआई सहायक हूँ। रिज़ॉर्ट की सुविधाओं, कमरों की बुकिंग, भोजन के समय या रद्दीकरण नीतियों के बारे में आप मुझसे पूछ सकते हैं।'
          : 'Welcome to ARISE Grand Luxury Resorts! I am your 24/7 AI Concierge. How may I assist you with suites, dining, spa treatments, or booking policies today?',
      timestamp: new Date().toISOString(),
    },
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const quickPrompts = [
    'What are the breakfast timings & dining venues?',
    'What is your cancellation and refund policy?',
    'Tell me about the Ayurvedic Spa therapies',
    'Which rooms have a private ocean view plunge pool?',
    'ನಮಸ್ಕಾರ, ರೆಸಾರ್ಟ್ ಸೌಲಭ್ಯಗಳು ಯಾವುವು?',
    'வணக்கம், ஸ்பா விபரம் சொல்லுங்கள்',
    'चेक-इन और चेक-आउट का समय क्या है?',
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputMessage.trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setIsLoading(true);

    try {
      // Build history
      const history = messages.map((m) => ({
        role: m.sender === 'user' ? ('user' as const) : ('model' as const),
        text: m.text,
      }));

      const res = await hotelRepository.sendChatMessage(query, language, history);

      const botMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: res.reply,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: 'I apologize, I encountered a brief connection delay. Please feel free to rephrase or ask our 24/7 Front Desk team directly.',
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#0A0B0D] pb-20 animate-in fade-in duration-300">
      {/* Concierge Header */}
      <div className="p-4 bg-[#15171C] border-b border-white/10 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-[#C5A059] text-black flex items-center justify-center shadow-md font-bold">
              <Bot className="w-6 h-6" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-[#15171C]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h2 className="font-semibold text-sm text-white">
                ARISE AI Concierge
              </h2>
              <span className="accent-pill text-[9px]">
                Gemini Powered
              </span>
            </div>
            <p className="text-[11px] text-[#8E9299]">
              Online • Multilingual Assistant
            </p>
          </div>
        </div>

        <button
          onClick={() => setLanguageModalOpen(true)}
          className="p-2 rounded-xl bg-[#0A0B0D] border border-white/10 text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-white/10 cursor-pointer"
          title="Change language"
        >
          <Languages className="w-3.5 h-3.5 text-[#C5A059]" />
          <span className="uppercase font-bold">{language}</span>
        </button>
      </div>

      {/* Quick Prompt Suggestions horizontal chips */}
      <div className="p-3 bg-[#0A0B0D] border-b border-white/10 overflow-x-auto no-scrollbar flex items-center gap-1.5">
        <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-wider shrink-0 flex items-center gap-1">
          <Sparkles className="w-3 h-3" /> Quick:
        </span>
        {quickPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(prompt)}
            disabled={isLoading}
            className="px-3 py-1.5 rounded-full bg-[#15171C] border border-white/10 text-[11px] text-[#8E9299] font-medium hover:border-[#C5A059]/40 hover:text-white whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-7 h-7 rounded-xl bg-[#C5A059] text-black flex items-center justify-center shrink-0 mt-1 shadow-xs">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[82%] rounded-2xl p-3.5 space-y-1 text-xs leading-relaxed ${
                  isUser
                    ? 'bg-[#C5A059] text-black font-medium rounded-tr-none shadow-md'
                    : 'bg-[#15171C] border border-white/10 text-white rounded-tl-none'
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>
                <div
                  className={`text-[9px] flex items-center gap-1 ${
                    isUser ? 'text-black/70 justify-end' : 'text-[#8E9299] justify-start'
                  }`}
                >
                  <Clock className="w-2.5 h-2.5" />
                  <span>
                    {new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>

              {isUser && (
                <div className="w-7 h-7 rounded-xl bg-[#15171C] border border-white/10 text-white flex items-center justify-center shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center gap-2 text-[#C5A059] text-xs p-2">
            <div className="w-6 h-6 rounded-xl bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center animate-spin">
              <RefreshCw className="w-3.5 h-3.5" />
            </div>
            <span>Concierge is typing...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input Bar */}
      <div className="p-3 bg-[#15171C] border-t border-white/10 flex items-center gap-2">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder={`Ask anything in ${
            language === 'kn'
              ? 'ಕನ್ನಡದಲ್ಲಿ ಕೇಳಿ...'
              : language === 'ta'
              ? 'தமிழில் கேளுங்கள்...'
              : language === 'hi'
              ? 'हिन्दी में पूछें...'
              : 'English...'
          }`}
          className="flex-1 px-4 py-2.5 rounded-xl bg-[#0A0B0D] text-white text-xs border border-white/10 placeholder-[#8E9299] focus:border-[#C5A059] focus:outline-hidden"
        />

        <button
          onClick={() => handleSendMessage()}
          disabled={!inputMessage.trim() || isLoading}
          className="w-10 h-10 rounded-xl bg-[#C5A059] hover:bg-[#D4AF37] disabled:opacity-50 text-black flex items-center justify-center shadow-md active:scale-95 transition-all cursor-pointer"
          aria-label="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
