import React, { useEffect, useRef, useState } from 'react';
import { Bot, Send, User } from 'lucide-react';
import { CROP_OPTIONS } from '../data/locations';
import { getDemoChatbotReply } from '../services/agriService';
import { ChatMessage, FarmerProfile, Language } from '../types/farmer';
import { DemoNotice } from '../components/DemoNotice';

interface ChatbotScreenProps {
  lang: Language;
  farmer: FarmerProfile;
}

export const ChatbotScreen: React.FC<ChatbotScreenProps> = ({ lang, farmer }) => {
  const [selectedCrop, setSelectedCrop] = useState<string>(farmer.primaryCrops[0] || 'paddy');
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-msg',
      sender: 'assistant',
      text:
        lang === 'te'
          ? `నమస్కారం ${farmer.fullName}! నేను మీ స్మార్ట్ వ్యవసాయ సహాయకుడిని (డెమో). వరి ఎరువులు, ఆకు మచ్చలు, పక్షుల రక్షణ లేదా ప్రభుత్వ పథకాల గురించి అడగండి.`
          : `Namaskaram ${farmer.fullName}! I am your Smart Farming Assistant (Demo Prototype). Ask me about paddy fertilizers, leaf spots, bird protection, drip irrigation, or PM-KISAN schemes.`,
      timestamp: 'Demo',
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const quickQuestions: { en: string; te: string }[] = [
    {
      en: 'Best fertilizer schedule for paddy?',
      te: 'వరి పంటకు ఎరువులు ఎప్పుడు వేయాలి?',
    },
    {
      en: 'How to control leaf curl organically?',
      te: 'ఆకు ముడతను సహజంగా ఎలా నివారించాలి?',
    },
    {
      en: 'How to protect crops from birds & wild boar?',
      te: 'పక్షులు & అడవి పందుల నుండి పంట రక్షణ ఎలా?',
    },
    {
      en: 'Which government schemes give drip subsidy?',
      te: 'డ్రిప్ సబ్సిడీ & PM-KISAN వివరాలు చెప్పండి',
    },
  ];

  const handleSend = (textToSend?: string) => {
    const query = (textToSend ?? inputText).trim();
    if (!query) return;

    const cropLabel = CROP_OPTIONS.find((c) => c.id === selectedCrop)?.name[lang];

    const farmerMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'farmer',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const replyText = getDemoChatbotReply(query, lang, cropLabel);
    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      sender: 'assistant',
      text: replyText,
      timestamp: lang === 'te' ? 'డెమో జవాబు' : 'Demo Reply',
    };

    setMessages((prev) => [...prev, farmerMsg, botMsg]);
    if (!textToSend) {
      setInputText('');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-emerald-950">
            {lang === 'te' ? 'AI వ్యవసాయ సహాయకుడు' : 'AI Farming Assistant'}
          </h1>
          <p className="mt-1 text-sm sm:text-base text-slate-600">
            {lang === 'te'
              ? 'మీ పంట సందేహాలను తెలుగు లేదా ఇంగ్లీష్ లో అడగండి.'
              : 'Ask farming questions in English or Telugu using the quick topics or text box below.'}
          </p>
        </div>

        <div className="w-full sm:w-56">
          <label htmlFor="chat-crop-ctx" className="block text-xs font-semibold text-slate-600 mb-1">
            {lang === 'te' ? 'పంట సందర్భం' : 'Crop Context'}
          </label>
          <select
            id="chat-crop-ctx"
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            {CROP_OPTIONS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name[lang]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <DemoNotice
        lang={lang}
        titleEn="Offline Demo Assistant"
        titleTe="ఆఫ్‌లైన్ డెమో సహాయకుడు"
        detailEn="Replies are generated from sample local knowledge for this UI prototype. Live Gemini AI agricultural reasoning will plug into agriService.ts."
        detailTe="ఈ చాట్‌లో నమూనా సమాధానాలు మాత్రమే వస్తాయి. తదుపరి దశలో దీనిని Gemini AI తో అనుసంధానించవచ్చు."
      />

      {/* Quick Prompt Buttons */}
      <div className="flex flex-wrap gap-2">
        {quickQuestions.map((qq, idx) => {
          const text = lang === 'te' ? qq.te : qq.en;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(text)}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-emerald-200 bg-white hover:bg-emerald-50 text-emerald-900 text-xs sm:text-sm font-semibold text-left transition-colors cursor-pointer"
            >
              {text}
            </button>
          );
        })}
      </div>

      {/* Chat Conversation Box */}
      <section className="bg-white rounded-3xl border border-emerald-100 flex flex-col h-[440px] sm:h-[480px] overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg) => {
            const isFarmer = msg.sender === 'farmer';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isFarmer ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isFarmer
                      ? 'bg-emerald-700 text-white'
                      : 'bg-emerald-100 text-emerald-900'
                  }`}
                >
                  {isFarmer ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                </span>

                <div
                  className={`max-w-[82%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-sm sm:text-base leading-relaxed ${
                    isFarmer
                      ? 'bg-emerald-700 text-white'
                      : 'bg-emerald-50/70 border border-emerald-100 text-slate-900'
                  }`}
                >
                  <p>{msg.text}</p>
                  <p
                    className={`mt-1.5 text-[11px] ${
                      isFarmer ? 'text-emerald-100' : 'text-slate-500'
                    }`}
                  >
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            );
          })}
          <div ref={scrollEndRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 sm:p-4 border-t border-emerald-100 bg-emerald-50/40 flex items-center gap-2.5"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              lang === 'te'
                ? 'మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి...'
                : 'Type your farming question here...'
            }
            className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          <button
            type="submit"
            aria-label={lang === 'te' ? 'పంపండి' : 'Send message'}
            className="min-h-[48px] px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm sm:text-base flex items-center gap-2 transition-colors cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">{lang === 'te' ? 'పంపండి' : 'Send'}</span>
          </button>
        </form>
      </section>
    </div>
  );
};
