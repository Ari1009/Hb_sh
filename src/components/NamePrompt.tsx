import { useState, useEffect, useRef } from 'react';

interface NamePromptProps {
  onSubmit: (name: string) => void;
  messageCount: number;
  onCustomCommand?: (cmd: string) => void;
  compact?: boolean;
  history?: string[];
}

export default function NamePrompt({ onSubmit, messageCount, onCustomCommand, compact = false, history = [] }: NamePromptProps) {
  const [inputValue, setInputValue] = useState('');
  const [showPrompt, setShowPrompt] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPrompt(true);
      inputRef.current?.focus();
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      if (history.length === 0) return;
      e.preventDefault();
      setHistoryIndex(prev => {
        const next = prev === null ? history.length - 1 : Math.max(prev - 1, 0);
        setInputValue(history[next] ?? '');
        return next;
      });
      return;
    }
    if (e.key === 'ArrowDown') {
      if (history.length === 0) return;
      e.preventDefault();
      setHistoryIndex(prev => {
        if (prev === null) return null;
        const next = prev + 1;
        if (next >= history.length) {
          setInputValue('');
          return null;
        }
        setInputValue(history[next] ?? '');
        return next;
      });
      return;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      const trimmed = inputValue.trim().toLowerCase();
      if (
        trimmed === 'cat memories.log' ||
        trimmed === 'run smile_scanner.exe' ||
        trimmed === 'sudo unlock gift_box' ||
        trimmed === 'launch sheabot --interactive' ||
        trimmed === 'whoami' ||
        trimmed === 'uptime' ||
        trimmed === 'help' ||
        trimmed === 'menu' ||
        trimmed === 'fortune' ||
        trimmed === 'sudo hug' ||
        trimmed === 'clear' ||
        trimmed === 'shutdown -r now' ||
        trimmed === 'finale'
      ) {
        onCustomCommand?.(trimmed);
      } else {
        onSubmit(inputValue.trim());
      }
      setInputValue('');
      setHistoryIndex(null);
    }
  };

  if (!showPrompt) return null;

  return (
    <div className="mt-6 space-y-4 animate-[fadeIn_0.5s_ease-in]">
      {!compact && (
        <div className="text-xs md:text-sm space-y-2 text-green-400 text-glow">
          <div>{'>'} AUTHENTICATION REQUIRED</div>
          <div>{'>'} Three authorized signatures detected:</div>
          <div className="ml-4 space-y-1">
            <div>• Arihant</div>
            <div>• Srijita</div>
            <div>• Paban</div>
          </div>
          <div className="mt-4">
            {'>'} Enter name to decrypt birthday message (or try a command):
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex items-center space-x-2">
        <span className="text-green-400 text-glow text-xs md:text-sm">{'>'}</span>
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent border-b border-green-400/30 text-green-400 text-glow outline-none text-xs md:text-sm placeholder-green-400/30 focus:border-green-400 transition-colors"
          placeholder={compact ? 'Type a command or name...' : 'Type name or command...'}
          autoComplete="off"
          spellCheck="false"
        />
      </form>

      <div className="text-xs text-green-400/60 space-y-1">
        {messageCount > 0 && <div>Messages unlocked: {messageCount}/3</div>}
        <div>Try: help, menu, cat memories.log, run smile_scanner.exe, sudo unlock gift_box</div>
      </div>
    </div>
  );
}
