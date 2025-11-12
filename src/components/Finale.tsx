import { useState, useEffect } from 'react';
import { playTick } from '../utils/sfx';
import { scrollToTerminalBottom } from '../utils/scroll';

interface FinaleProps {
  onComplete?: () => void;
}

export default function Finale({ onComplete }: FinaleProps) {
  const [lines, setLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [showCake, setShowCake] = useState(false);

  const finaleSequence = [
    '> shutdown -r now',
    '',
    '[SAVE] Compiling all birthday data...',
    '[SAVE] ████████░░ 80%',
    '[SAVE] ██████████ 100%',
    '',
    '[SUCCESS] All memories saved permanently.',
    '[SUCCESS] Birthday protocol: COMPLETE',
    '',
    '> baking cake.c',
    '[COMPILE] ██████████ 100%',
    '',
    '════════════════════════════════════════',
    '          HAPPY BIRTHDAY SHEA!',
    '════════════════════════════════════════',
  ];

  const cakeAscii = [
    '        i i i i i',
    '      |:H:a:p:p:y:|',
    '    __|___________|__',
    '   |^^^^^^^^^^^^^^^^^|',
    '   |:B:i:r:t:h:d:a:y:|',
    '   ~~~~~~~~~~~~~~~~~~~',
  ];

  useEffect(() => {
    if (currentLineIndex < finaleSequence.length) {
      const timer = setTimeout(() => {
        playTick();
        setLines(prev => [...prev, finaleSequence[currentLineIndex]]);
        setCurrentLineIndex(prev => prev + 1);
        scrollToTerminalBottom();
      }, currentLineIndex < 3 ? 400 : 300);

      return () => clearTimeout(timer);
    } else if (!showCake) {
      const timer = setTimeout(() => {
        setShowCake(true);
        scrollToTerminalBottom();
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [currentLineIndex, showCake]);

  return (
    <div className="space-y-6 animate-[fadeIn_0.8s_ease-in]">
      <div className="text-xs md:text-sm space-y-1">
        {lines.map((line, idx) => {
          let colorClass = 'text-green-400 text-glow';

          if (line.includes('════')) {
            colorClass = 'text-green-300 text-glow-strong font-bold';
          } else if (line.includes('HAPPY BIRTHDAY')) {
            colorClass = 'text-green-300 text-glow-strong font-bold text-center';
          } else if (line.startsWith('[')) {
            colorClass = 'text-green-300 text-glow-strong';
          } else if (line.includes('█')) {
            colorClass = 'text-green-400';
          } else if (line.startsWith('>')) {
            colorClass = 'text-green-400 text-glow font-bold';
          }

          return (
            <div key={idx} className={`${colorClass} whitespace-pre animate-[fadeIn_0.4s_ease-in]`}>
              {line}
            </div>
          );
        })}
      </div>

      {showCake && (
        <div className="flex justify-center animate-[fadeIn_1s_ease-in]">
          <div className="text-xs md:text-sm space-y-0.5 font-mono text-green-400 text-glow-strong text-center whitespace-pre">
            {cakeAscii.map((line, idx) => (
              <div
                key={idx}
                className="animate-pulse"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      )}

      {showCake && (
        <div className="p-6 border-2 border-green-400 rounded-lg bg-black/50 text-center space-y-4 animate-[fadeIn_1.2s_ease-in]">
          <div className="text-sm md:text-base text-green-400 text-glow-strong">
            From the hearts of three who care:
          </div>

          <div className="space-y-2">
            <p className="text-xs md:text-sm text-green-300 text-glow">— Arihant</p>
            <p className="text-xs md:text-sm text-green-300 text-glow">— Srijita</p>
            <p className="text-xs md:text-sm text-green-300 text-glow">— Paban</p>
          </div>

          <div className="text-lg text-glow-strong">💚</div>

          <p className="text-xs md:text-sm text-green-300 italic">
            "You make the world brighter just by existing."
          </p>
        </div>
      )}

      {showCake && (
        <div className="text-center text-xs text-green-400/60 pt-4">
          The End. But your story continues...
        </div>
      )}
    </div>
  );
}
