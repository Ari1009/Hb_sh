import { useState, useEffect } from 'react';
import { memories } from '../data/sheaData';
import { playTick } from '../utils/sfx';
import { scrollToTerminalBottom } from '../utils/scroll';

interface MemoryLogProps {
  onComplete: () => void;
}

export default function MemoryLog({ onComplete }: MemoryLogProps) {
  const [logLines, setLogLines] = useState<string[]>([]);
  const [showImages, setShowImages] = useState(false);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);

const logSequence = [
  '> cat memories.log',
  '',
  '[LOG] System.memory loaded: 7 memories found',
  '[LOG] Memory 1: Creative Soul - timestamp_001',
  '[LOG] Memory 2: Golden Moments - timestamp_002',
  '[LOG] Memory 3: Garden Vibes - timestamp_003',
  '[LOG] Memory 4: Partner in Delusion - timestamp_004',
  '[LOG] Memory 5: Roomie Diaries - timestamp_005',
  '[LOG] Memory 6: Dummy Friend Extraordinaire - timestamp_006',
  '[LOG] Memory 7: Us 💛 - timestamp_007',
  '',
  '[OK] Rendering nostalgia matrix...',
  '[OK] Image decoder activated...',
  '[OK] Emotional subroutines online...',
  '[INFO] Ready to relive core memories...'
];

  useEffect(() => {
    if (currentLineIndex < logSequence.length) {
      const timer = setTimeout(() => {
        playTick();
        setLogLines(prev => [...prev, logSequence[currentLineIndex]]);
        setCurrentLineIndex(prev => prev + 1);
        scrollToTerminalBottom();
      }, 300);

      return () => clearTimeout(timer);
    } else if (!showImages) {
      const timer = setTimeout(() => {
        setShowImages(true);
        scrollToTerminalBottom();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentLineIndex, showImages]);

  return (
    <div className="space-y-4">
      <div className="text-xs md:text-sm space-y-1">
        {logLines.map((line, idx) => (
          <div
            key={idx}
            className={`${
              line.startsWith('[LOG]') || line.startsWith('[OK]')
                ? 'text-green-300 text-glow-strong'
                : line.startsWith('>')
                ? 'text-green-400 text-glow font-bold'
                : 'text-green-400 text-glow'
            } animate-[fadeIn_0.3s_ease-in]`}
          >
            {line}
            {idx === logLines.length - 1 && !showImages && (
              <span className="inline-block w-2 h-3 ml-1 bg-green-400 animate-pulse"></span>
            )}
          </div>
        ))}
      </div>

      {showImages && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 animate-[fadeIn_0.8s_ease-in]">
          {memories.map((mem, idx) => (
            <div
              key={mem.id}
              className="relative group overflow-hidden rounded-lg border-2 border-green-400/30 hover:border-green-400 transition-all duration-300"
              style={{
                animationDelay: `${idx * 200}ms`
              }}
            >
              <img
                src={mem.img}
                alt={mem.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300 blur-sm group-hover:blur-none"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 flex flex-col justify-end p-3">
                <div className="text-xs md:text-sm">
                  <p className="text-green-400 text-glow font-bold">{mem.title}</p>
                  <p className="text-green-300/70 text-xs">{mem.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showImages && (
        <div className="text-xs text-green-400/60 mt-4">
          {'>'} Press [N] to continue or type another command
        </div>
      )}
    </div>
  );
}
