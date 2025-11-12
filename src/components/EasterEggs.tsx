import { useState, useEffect } from 'react';
import { playTick } from '../utils/sfx';
import { scrollToTerminalBottom } from '../utils/scroll';
import { compliments } from '../data/sheaData';

interface EasterEggsProps {
  command: string;
  onComplete: () => void;
  onRunCommand?: (cmd: string) => void;
}

export default function EasterEggs({ command, onComplete, onRunCommand }: EasterEggsProps) {
  const [output, setOutput] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);

  const easterEggResponses: Record<string, string[]> = {
    help: [
      '> help',
      '',
      'Available commands:',
      '  cat memories.log         - View shared memories with photos',
      '  run smile_scanner.exe    - Get a diagnostic of your awesomeness',
      '  sudo unlock gift_box     - Unlock a hidden message',
      '  launch sheabot --interactive - Chat with an AI trained on your vibes',
      '  whoami                   - Check your user identity',
      '  uptime                   - System statistics',
      '  fortune                  - Get a random compliment',
      '  sudo hug                 - Receive a virtual hug',
      '  clear                    - Clear terminal',
      '',
      '[TIP] Type a command or click one below to run.',
      '[TIP] Use ↑/↓ to navigate history. Type "clear" to reset screen.'
    ],
    fortune: [
      '> fortune',
      '',
      ...compliments.slice(0, 1).map(c => `"${c}"`),
      ''
    ],
    clear: []
  };

  const helpItems = [
    { cmd: 'cat memories.log', label: 'View memories' },
    { cmd: 'run smile_scanner.exe', label: 'Smile scanner' },
    { cmd: 'sudo unlock gift_box', label: 'Unlock gift' },
    { cmd: 'launch sheabot --interactive', label: 'Chat with SheaBot' },
    { cmd: 'whoami', label: 'Who am I' },
    { cmd: 'uptime', label: 'Uptime' },
    { cmd: 'fortune', label: 'Compliment' },
    { cmd: 'sudo hug', label: 'Virtual hug' },
    { cmd: 'clear', label: 'Clear' }
  ];

  const pad = (n: number) => String(n).padStart(2, '0');

  const buildUptimeLines = (): string[] => {
    const dob = new Date(2002, 10, 13, 0, 0, 0); // 13 Nov 2002 (month is 0-indexed)
    const now = new Date();
    const totalMs = now.getTime() - dob.getTime();
    const totalSeconds = Math.floor(totalMs / 1000);
    const totalDays = Math.floor(totalSeconds / 86400);
    const totalHours = Math.floor(totalSeconds / 3600);
    const remAfterDays = totalSeconds - totalDays * 86400;
    const hours = Math.floor(remAfterDays / 3600);
    const remAfterHours = remAfterDays - hours * 3600;
    const minutes = Math.floor(remAfterHours / 60);
    const seconds = remAfterHours - minutes * 60;

    let years = now.getFullYear() - dob.getFullYear();
    let anniversary = new Date(dob);
    anniversary.setFullYear(dob.getFullYear() + years);
    if (anniversary > now) {
      years--;
      anniversary = new Date(dob);
      anniversary.setFullYear(dob.getFullYear() + years);
    }
    const daysSinceAnniv = Math.floor((now.getTime() - anniversary.getTime()) / 86400000);

    return [
      '> uptime',
      `[ALIVE] Up for: ${years} years, ${daysSinceAnniv} days, ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`,
      `[SINCE] ${dob.toDateString()} ${dob.toLocaleTimeString()}`,
      `[TOTAL] ${totalDays.toLocaleString()} days (${totalHours.toLocaleString()} hours)`,
      '[INFO] Awesome uptime confirmed. Only getting better with age.'
    ];
  };

  const buildWhoamiLines = (): string[] => {
    return [
      '> whoami',
      'shea',
      '[ROOT] You are Shea, root user of this heart.',
      '[ART] Sunflower:',
      '        .-._.-._.-.',
      "      .'  \\ | /  '.",
      '     /   \\  \\|/  /   \\',
      '    |     \\  |  /     |',
      '    |      \\ | /      |',
      '    |       \\|/       |',
      '     \\       |       /',
      "      '.      |     .'",
      '        `-._ __|_.-`',
      '             |',
      '             |',
      '            / \\',
      '           /___\\'
    ];
  };

  const buildHugLines = (): string[] => {
    return [
      '> sudo hug',
      '[sudo] password: ••••••••',
      '[GRANTED] Massive group hug initiated! 💚',
      '',
      '          i i i i i',
      '        |:H:a:p:p:y:|',
      '      __|___________|__',
      '     |^^^^^^^^^^^^^^^^^|',
      '     |:B:i:r:t:h:d:a:y:|',
      '     ~~~~~~~~~~~~~~~~~~~',
      ' [BLOW] ~~~ (\\ )  (\\ )  (\\ ) ~~~',
      ' [OK] Candles out! 🎂',
      '',
      ' (づ￣ ³￣)づ  (づ｡◕‿◕｡)づ  (づ˘◡˘)づ  (づ｡◕‿◕｡)づ',
      '   Arihant        Srijita         Paban           Shea',
      '',
      '[HUG] WEE LOVEEEE YOUUUU!!!!!! 💚💚💚'
    ];
  };

  const lines =
    command === 'uptime'
      ? buildUptimeLines()
      : command === 'whoami'
      ? buildWhoamiLines()
      : (command === 'sudo hug' || command === 'hug')
      ? buildHugLines()
      : easterEggResponses[command] || [
          `> ${command}`,
          'command not found',
          '> Try "help" for available commands'
        ];

  useEffect(() => {
    if (command === 'clear') {
      setOutput([]);
      const timer = setTimeout(() => onComplete(), 300);
      return () => clearTimeout(timer);
    }

    if (currentLineIndex < lines.length) {
      const timer = setTimeout(() => {
        playTick();
        setOutput(prev => [...prev, lines[currentLineIndex]]);
        setCurrentLineIndex(prev => prev + 1);
        scrollToTerminalBottom();
      }, 200);

      return () => clearTimeout(timer);
    }
  }, [currentLineIndex, lines, command, onComplete]);

  if (command === 'clear') return null;

  return (
    <div className="text-xs md:text-sm space-y-1">
      {output.map((line, idx) => {
        let colorClass = 'text-green-400 text-glow';

        if (line.startsWith('>')) {
          colorClass = 'text-green-400 text-glow font-bold';
        } else if (line.startsWith('[')) {
          colorClass = 'text-green-300 text-glow-strong';
        } else if (line.includes('│') || line.includes('╱') || line.includes('˚') || line.includes('ˎ')) {
          colorClass = 'text-green-400 font-mono text-glow';
        } else if (line.startsWith(' ')) {
          colorClass = 'text-green-400/70';
        }

        return (
          <div key={idx} className={`${colorClass} whitespace-pre animate-[fadeIn_0.3s_ease-in]`}>
            {line || '\u00a0'}
          </div>
        );
      })}

      {output.length > 0 && currentLineIndex < lines.length && (
        <div className="text-green-400 text-glow">
          <span className="inline-block w-2 h-3 ml-1 bg-green-400 animate-pulse"></span>
        </div>
      )}

      {currentLineIndex === lines.length && output.length > 0 && (
        <div className="text-xs text-green-400/60 mt-4">
          {'>'} Press [N] to continue or type another command
        </div>
      )}

      {command === 'help' && currentLineIndex === lines.length && (
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2">
          {helpItems.map((item) => (
            <button
              key={item.cmd}
              type="button"
              onClick={() => onRunCommand?.(item.cmd)}
              className="text-left px-3 py-2 border border-green-400/30 hover:border-green-400 rounded bg-black/30 hover:bg-black/40 transition-colors text-green-300"
            >
              <span className="font-bold text-green-400 text-glow">{item.cmd}</span>
              <span className="block text-green-300/70">{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
