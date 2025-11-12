import { useState, useRef, useEffect } from 'react';
import { sheaBotResponses } from '../data/sheaData';

interface SheBotProps {
  onComplete: () => void;
}

interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}

export default function SheaBot({ onComplete }: SheBotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'bot',
      text: '[sheabot@terminal]: Hello, Shea. I have been trained on your essence. What would you like to talk about?'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isWaiting, setIsWaiting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getResponse = (input: string): string => {
    const lower = input.toLowerCase().trim();

    if (lower.includes('hello') || lower.includes('hi')) {
      return sheaBotResponses.hello[Math.floor(Math.random() * sheaBotResponses.hello.length)];
    } else if (lower.includes('thank') || lower.includes('thanks')) {
      return sheaBotResponses.thank[Math.floor(Math.random() * sheaBotResponses.thank.length)];
    } else if (lower.includes('joke') || lower.includes('funny')) {
      return sheaBotResponses.joke[Math.floor(Math.random() * sheaBotResponses.joke.length)];
    } else if (lower.includes('love') || lower.includes('care')) {
      return sheaBotResponses.love[Math.floor(Math.random() * sheaBotResponses.love.length)];
    }

    return sheaBotResponses.default[Math.floor(Math.random() * sheaBotResponses.default.length)];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      sender: 'user',
      text: inputValue
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsWaiting(true);

    setTimeout(() => {
      const botResponse: ChatMessage = {
        sender: 'bot',
        text: `[sheabot@terminal]: ${getResponse(inputValue)}`
      };
      setMessages(prev => [...prev, botResponse]);
      setIsWaiting(false);
      inputRef.current?.focus();
    }, 600);
  };

  return (
    <div className="space-y-4 max-h-96 md:max-h-full">
      <div className="text-xs md:text-sm text-green-400 text-glow mb-4">
        {'>'} launch sheabot --interactive
      </div>

      <div className="border border-green-400/30 rounded-lg p-4 bg-black/50 space-y-3 overflow-y-auto max-h-64 md:max-h-80">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`text-xs md:text-sm ${
              msg.sender === 'user'
                ? 'text-green-300 ml-4'
                : 'text-green-400 text-glow'
            }`}
          >
            {msg.sender === 'user' ? `> ${msg.text}` : msg.text}
            {idx === messages.length - 1 && isWaiting && (
              <span className="inline-block w-2 h-3 ml-1 bg-green-400 animate-pulse"></span>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="flex items-center space-x-2">
        <span className="text-green-400 text-glow text-xs md:text-sm">{'>'}</span>
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={isWaiting}
          className="flex-1 bg-transparent border-b border-green-400/30 text-green-400 text-glow outline-none text-xs md:text-sm placeholder-green-400/30 focus:border-green-400 transition-colors disabled:opacity-50"
          placeholder="Chat with me..."
          autoComplete="off"
        />
      </form>

      <div className="text-xs text-green-400/60 mt-3">
        Try: "hello", "tell me something nice", "thank you", "tell me a joke"
      </div>

      <div className="text-xs text-green-400/60 mt-4">
        {'>'} Type 'exit' or press [N] to continue to finale
      </div>
    </div>
  );
}
