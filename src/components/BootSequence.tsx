import { useState, useEffect } from 'react';
import TypewriterText from './TypewriterText';
import { playTick } from '../utils/sfx';
import { scrollToTerminalBottom } from '../utils/scroll';

interface BootSequenceProps {
  onComplete: () => void;
}

const bootMessages = [
  '> INITIALIZING SHEA PROTOCOL v2.0.25...',
  '> Loading core modules...',
  '> [OK] Memory allocation: 100%',
  '> [OK] Neural network: ONLINE',
  '> [OK] Emotion engine: CALIBRATED',
  '> Scanning for authorized users...',
  '> [WARN] Three signatures detected',
  '> [OK] Security protocols: ACTIVE',
  '> Preparing birthday module...',
  '> System ready.',
  '',
  '> run birthday.sh'
];

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [currentLine, setCurrentLine] = useState(0);
  const [allLines, setAllLines] = useState<string[]>([]);

  useEffect(() => {
    if (currentLine < bootMessages.length) {
      const timer = setTimeout(() => {
        playTick();
        setAllLines(prev => [...prev, bootMessages[currentLine]]);
        setCurrentLine(prev => prev + 1);
        scrollToTerminalBottom();
      }, currentLine === bootMessages.length - 1 ? 800 : 350);

      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        onComplete();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [currentLine, onComplete]);

  return (
    <div className="min-h-screen bg-black scanline crt-effect p-4 md:p-8 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-1 text-xs md:text-sm">
          {allLines.map((line, index) => (
            <div
              key={index}
              className="text-green-400 text-glow animate-[fadeIn_0.3s_ease-in]"
              style={{
                animation: 'fadeIn 0.3s ease-in'
              }}
            >
              {line}
              {index === allLines.length - 1 && index !== bootMessages.length - 1 && (
                <span className="inline-block w-2 h-3 ml-1 bg-green-400 animate-pulse"></span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
