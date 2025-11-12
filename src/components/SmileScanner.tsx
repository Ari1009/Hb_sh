import { useState, useEffect } from 'react';
import { compliments } from '../data/sheaData';
import { playTick } from '../utils/sfx';
import { scrollToTerminalBottom } from '../utils/scroll';

interface SmileScannerProps {
  onComplete: () => void;
}

export default function SmileScanner({ onComplete }: SmileScannerProps) {
  const [scanLines, setScanLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [randomCompliment, setRandomCompliment] = useState('');

  const scanSequence = [
    '> run smile_scanner.exe',
    '> initializing diagnostic scan...',
    '',
    '> scanning brightness levels...',
    '[████████░░] 80%',
    '[OK] Brightness: MAXIMUM',
    '',
    '> analyzing laughter frequency...',
    '[██████████] 100%',
    '[ALERT] Laughter frequency: OFF THE CHARTS',
    '',
    '> computing kindness quotient...',
    '[██████████] 100%',
    '[OK] Kindness: IMMEASURABLE',
    '',
    '> system status: THRIVING'
  ];

  useEffect(() => {
    if (currentLineIndex < scanSequence.length) {
      const delay = scanSequence[currentLineIndex].includes('█') ? 200 : 300;
      const timer = setTimeout(() => {
        playTick();
        setScanLines(prev => [...prev, scanSequence[currentLineIndex]]);
        setCurrentLineIndex(prev => prev + 1);
        scrollToTerminalBottom();
      }, delay);

      return () => clearTimeout(timer);
    } else if (!showResult) {
      const randomIndex = Math.floor(Math.random() * compliments.length);
      setRandomCompliment(compliments[randomIndex]);
      setShowResult(true);
      scrollToTerminalBottom();
    }
  }, [currentLineIndex, showResult]);

  return (
    <div className="space-y-4">
      <div className="text-xs md:text-sm space-y-1">
        {scanLines.map((line, idx) => {
          let colorClass = 'text-green-400 text-glow';
          if (line.includes('█')) {
            colorClass = 'text-green-300 text-glow-strong font-mono';
          } else if (line.startsWith('[OK]') || line.startsWith('[ALERT]')) {
            colorClass = 'text-green-300 text-glow-strong';
          } else if (line.startsWith('>')) {
            colorClass = 'text-green-400 text-glow font-bold';
          }

          return (
            <div
              key={idx}
              className={`${colorClass} animate-[fadeIn_0.3s_ease-in]`}
            >
              {line}
              {idx === scanLines.length - 1 && !showResult && (
                <span className="inline-block w-2 h-3 ml-1 bg-green-400 animate-pulse"></span>
              )}
            </div>
          );
        })}
      </div>

      {showResult && (
        <div className="mt-6 p-4 border-2 border-green-400 rounded-lg bg-black/50 animate-[fadeIn_0.8s_ease-in]">
          <div className="text-xs md:text-sm text-center">
            <p className="text-green-300 text-glow-strong mb-2">DIAGNOSTICS COMPLETE</p>
            <p className="text-green-400 text-glow italic">{randomCompliment}</p>
          </div>
          <div className="mt-4 flex justify-center">
            <div className="w-16 h-16 border-2 border-green-400 rounded-full animate-pulse flex items-center justify-center">
              <span className="text-2xl text-glow-strong">💚</span>
            </div>
          </div>
        </div>
      )}

      {showResult && (
        <div className="text-xs text-green-400/60 mt-4">
          {'>'} Press [N] to continue or type another command
        </div>
      )}
    </div>
  );
}
