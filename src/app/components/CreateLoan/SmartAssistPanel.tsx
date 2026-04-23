import React, { useState, useEffect, useRef } from 'react';
import { useLoan } from '@/app/context/LoanContext';
import { 
  Sparkles, 
  Send,
  Bot,
  User,
  Paperclip,
  Image as ImageIcon,
  Loader2
} from 'lucide-react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';

interface Message {
  id: string;
  type: 'user' | 'system';
  content: string;
  timestamp: Date;
}

export const SmartAssistPanel = () => {
  const { updateLoanField, currentLoan, activeStep, simulateSmartParse } = useLoan();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      type: 'system',
      content: 'היי, אני העוזר החכם שלך. אני כאן כדי לעזור לך למלא את הפרטים, להעלות מסמכים ולענות על שאלות. אפשר להתחיל בלהגיד לי מי הלקוח?',
      timestamp: new Date()
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Proactive suggestions based on missing fields
  useEffect(() => {
    const checkMissingFields = () => {
      // Only suggest if we haven't asked recently
      const missing = [];
      if (!currentLoan.firstName) missing.push('שם פרטי');
      if (!currentLoan.lastName) missing.push('שם משפחה');
      if (!currentLoan.customerId) missing.push('תעודת זהות');
      if (!currentLoan.customerPhone) missing.push('טלפון');
      
      // Trigger on specific steps (e.g., Step 1: Initial Details)
      if (activeStep === 1 && missing.length > 0 && messages.length < 3) { 
         // logic to prevent spamming
      }
    };
    
    checkMissingFields();
  }, [activeStep, currentLoan, messages.length]);

  const addSystemMessage = (text: string) => {
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      type: 'system',
      content: text,
      timestamp: new Date()
    }]);
  };

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI processing
    setTimeout(() => {
      setIsTyping(false);
      processInput(userMsg.content);
    }, 1500);
  };

  const processInput = (text: string) => {
    // Simple mock logic for extracting data
    let responseText = "רשמתי לפניי.";
    let updated = false;

    if (text.includes("קוראים לו") || text.includes("שם") || text.includes("יוסי")) {
      updateLoanField('firstName', 'יוסי', true);
      updateLoanField('lastName', 'כהן', true);
      responseText = "עדכנתי את השם ליוסי כהן.";
      updated = true;
    }
    
    if (text.includes("טלפון") || text.match(/\d{9,10}/)) {
      updateLoanField('customerPhone', '052-1234567', true);
      responseText = "עדכנתי את מספר הטלפון.";
      updated = true;
    }

    if (text.includes("תעודת זהות") || text.includes("ת.ז")) {
      updateLoanField('customerId', '123456789', true);
      responseText = "תעודת הזהות עודכנה.";
      updated = true;
    }

    if (text.includes("80") || text.includes("אלף")) {
      updateLoanField('amountRequested', 80000, true);
      responseText = "עדכנתי את סכום ההלוואה ל-80,000 ₪.";
      updated = true;
    }

    if (!updated) {
       // Fallback to simulation generic
       simulateSmartParse(text);
       responseText = "פענחתי את הנתונים ועדכנתי את הטופס.";
    }

    addSystemMessage(responseText);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Header */}
      <div className="p-4 bg-white border-b border-slate-200 flex justify-between items-center shadow-sm shrink-0">
        <div className="flex items-center gap-2 text-violet-700">
          <div className="p-1.5 bg-violet-100 rounded-lg">
            <Sparkles size={18} />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">העוזר החכם</h3>
            <p className="text-xs text-slate-500">מחובר ומאזין</p>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={clsx(
              "flex gap-3 max-w-[90%]",
              msg.type === 'user' ? "mr-auto flex-row-reverse" : ""
            )}
          >
            <div className={clsx(
              "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
              msg.type === 'user' ? "bg-slate-200 text-slate-600" : "bg-violet-600 text-white"
            )}>
              {msg.type === 'user' ? <User size={14} /> : <Bot size={14} />}
            </div>
            <div className={clsx(
              "p-3 rounded-2xl text-sm shadow-sm",
              msg.type === 'user' 
                ? "bg-white text-slate-800 rounded-tl-none border border-slate-100" 
                : "bg-violet-600 text-white rounded-tr-none"
            )}>
              {msg.content}
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="flex gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-violet-600 text-white flex items-center justify-center shrink-0">
              <Bot size={14} />
            </div>
            <div className="bg-violet-50 text-violet-800 p-3 rounded-2xl rounded-tr-none text-xs flex items-center gap-2">
              <Loader2 size={12} className="animate-spin" />
              מעבד נתונים...
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-200 shrink-0">
        <div className="flex gap-2 mb-2 overflow-x-auto pb-2 scrollbar-hide">
           <ActionButton icon={ImageIcon} label="ת.ז." onClick={() => processInput("תעודת זהות")} />
           <ActionButton icon={Paperclip} label="תלוש" onClick={() => processInput("תלוש שכר")} />
           <ActionButton icon={Paperclip} label="רישיון" onClick={() => processInput("רישיון רכב")} />
        </div>
        
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="רשום כאן פרטים או בקשות..."
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none resize-none h-14 max-h-32 shadow-inner"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim()}
            className="absolute left-2 top-2 p-1.5 bg-violet-600 text-white rounded-lg hover:bg-violet-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

const ActionButton = ({ icon: Icon, label, onClick }: any) => (
  <button
    onClick={onClick}
    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-violet-50 text-slate-600 hover:text-violet-700 border border-slate-200 hover:border-violet-200 rounded-full text-xs transition-colors whitespace-nowrap"
  >
    <Icon size={12} />
    <span>{label}</span>
  </button>
);
