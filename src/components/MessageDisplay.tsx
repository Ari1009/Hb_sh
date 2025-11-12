import { useState, useEffect } from 'react';
import { playTick } from '../utils/sfx';
import { scrollToTerminalBottom } from '../utils/scroll';

interface MessageDisplayProps {
  name: string;
  messages: Record<string, string[]>;
  onComplete: () => void;
  onMessageShown: () => void;
}

export default function MessageDisplay({
  name,
  messages,
  onComplete,
  onMessageShown
}: MessageDisplayProps) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [showContinue, setShowContinue] = useState(false);
  const [isInvalid, setIsInvalid] = useState(false);

  useEffect(() => {
    if (name === 'invalid') {
      setIsInvalid(true);
      const timer = setTimeout(() => {
        onComplete();
      }, 2000);
      return () => clearTimeout(timer);
    }

    const messageLines = messages[name as keyof typeof messages] || [];

    if (currentLineIndex < messageLines.length) {
      const delay = currentLineIndex < 2 ? 600 :
                    messageLines[currentLineIndex] === '' ? 200 : 400;

      const timer = setTimeout(() => {
        playTick();
        setDisplayedLines(prev => [...prev, messageLines[currentLineIndex]]);
        setCurrentLineIndex(prev => prev + 1);
        scrollToTerminalBottom();
      }, delay);

      return () => clearTimeout(timer);
    } else if (currentLineIndex === messageLines.length && !showContinue) {
      setShowContinue(true);
      onMessageShown();
      scrollToTerminalBottom();
    }
  }, [currentLineIndex, name, messages, showContinue, onComplete, onMessageShown]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (showContinue && (e.key === 'n' || e.key === 'N')) {
        onComplete();
      }
    };

    window.addEventListener('keypress', handleKeyPress);
    return () => window.removeEventListener('keypress', handleKeyPress);
  }, [showContinue, onComplete]);

  if (isInvalid) {
    return (
      <div className="mt-6 animate-[fadeIn_0.5s_ease-in]">
        <div className="text-xs md:text-sm space-y-2">
          <div className="text-red-500 text-glow">
            {'>'} ERROR: AUTHENTICATION FAILED
          </div>
          <div className="text-red-500/60">
            {'>'} Unknown signature. Access denied.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-1 animate-[fadeIn_0.5s_ease-in]">
      {displayedLines.map((line, index) => {
        const isHeader = line.startsWith('>');
        const isEmpty = line === '';

        return (
          <div
            key={index}
            className={`text-xs md:text-sm ${
              isEmpty ? 'h-4' : ''
            } ${
              isHeader
                ? 'text-green-300 text-glow-strong font-bold'
                : 'text-green-400 text-glow'
            }`}
          >
            {line}
            {index === displayedLines.length - 1 && !showContinue && (
              <span className="inline-block w-2 h-3 ml-1 bg-green-400 animate-pulse"></span>
            )}
          </div>
        );
      })}
    </div>
  );
}
