import { useState, useEffect } from 'react';
import { playTick } from '../utils/sfx';
import { scrollToTerminalBottom } from '../utils/scroll';

interface GiftBoxProps {
  onComplete: () => void;
  videoSrc?: string;
}

export default function GiftBox({ onComplete, videoSrc = '/luffy.mp4' }: GiftBoxProps) {
  const [unlockedLines, setUnlockedLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [showGift, setShowGift] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const unlockSequence = [
    '> sudo unlock gift_box',
    '> [sudo] password: ••••••••',
    '',
    '[SECURE] Verifying authorization...',
    '[OK] User clearance: MAXIMUM',
    '',
    '> decompressing surprise.zip...',
    '> ███░░░░░░ 30%',
    '> ██████░░░░ 60%',
    '> ██████████ 100%',
    '',
    '[SUCCESS] Gift deployed! Ready for reveal...'
  ];

  useEffect(() => {
    if (currentLineIndex < unlockSequence.length) {
      const delay = unlockSequence[currentLineIndex].includes('█') ? 400 : 300;
      const timer = setTimeout(() => {
        playTick();
        setUnlockedLines(prev => [...prev, unlockSequence[currentLineIndex]]);
        setCurrentLineIndex(prev => prev + 1);
        scrollToTerminalBottom();
      }, delay);

      return () => clearTimeout(timer);
    } else if (!showGift) {
      const timer = setTimeout(() => {
        setShowGift(true);
        scrollToTerminalBottom();
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [currentLineIndex, showGift]);

  return (
    <div className="space-y-4">
      <div className="text-xs md:text-sm space-y-1">
        {unlockedLines.map((line, idx) => {
          let colorClass = 'text-green-400 text-glow';
          if (line.includes('█')) {
            colorClass = 'text-green-300 text-glow-strong font-mono';
          } else if (line.startsWith('[SUCCESS]') || line.startsWith('[OK]')) {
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
              {idx === unlockedLines.length - 1 && !showGift && (
                <span className="inline-block w-2 h-3 ml-1 bg-green-400 animate-pulse"></span>
              )}
            </div>
          );
        })}
      </div>

      {showGift && (
        <div className="mt-8 space-y-4 animate-[fadeIn_1s_ease-in]">
          <div className="flex justify-center">
            <div className="relative w-32 h-40">
              <div className="absolute inset-0 border-2 border-green-400 rounded-lg flex items-center justify-center bg-black/50">
                <div className="text-5xl text-glow-strong animate-bounce">🎁</div>
              </div>
              <div className="absolute inset-0 border-2 border-green-400 rounded-lg opacity-50 animate-pulse"></div>
            </div>
          </div>

          <div className="p-4 border-2 border-green-400 rounded-lg bg-black/50">
            <p className="text-xs md:text-sm text-center text-green-400 text-glow mb-3">
              HIDDEN MESSAGE UNLOCKED:
            </p>
            <p className="text-xs md:text-sm text-center text-green-300 text-glow-strong">
              You are loved beyond measure.
            </p>
            <p className="text-xs md:text-sm text-center text-green-400 text-glow mt-2">
              From Arihant, Srijita, and Paban 💚
            </p>
          </div>

          <div className="p-4 border border-green-400/30 rounded-lg bg-black/30 space-y-3">
            {!showVideo ? (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setShowVideo(true);
                    scrollToTerminalBottom();
                  }}
                  className="px-4 py-2 border border-green-400/50 hover:border-green-400 rounded text-green-300 hover:text-green-100 bg-black/40 hover:bg-black/60 transition-colors"
                >
                  ▶ Play Gift
                </button>
                <div className="text-xs text-green-400/60 mt-2">{'>'} Video will open inline</div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="text-xs text-green-400 text-glow">{'>'} playing luffy.mp4</div>
                <div className="border border-green-400/30 rounded overflow-hidden">
                  <video
                    src={videoSrc}
                    controls
                    className="w-full h-56 bg-black"
                    playsInline
                  />
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border border-green-400/30 rounded-lg bg-black/30">
            <p className="text-xs text-green-400/60 text-center">
              Real gift: Woh toh hum ha na😎
            </p>
          </div>
        </div>
      )}

      {showGift && (
        <div className="text-xs text-green-400/60 mt-4 text-center">
          {'>'} Press [N] to continue or type another command
        </div>
      )}
    </div>
  );
}
