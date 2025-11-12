import { useState, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import NamePrompt from './NamePrompt';
import MessageDisplay from './MessageDisplay';
import MemoryLog from './MemoryLog';
import SmileScanner from './SmileScanner';
import GiftBox from './GiftBox';
import SheaBot from './SheaBot';
import EasterEggs from './EasterEggs';
import Finale from './Finale';

type Stage = 'intro' | 'prompt';

const messages = {
arihant: [
  '> DECRYPTING MESSAGE FROM: ARIHANT',
  '> ACCESS GRANTED',
  '',
  'sup sulakshana,',
  '',
  'damn you are becoming quite old already sheeshhh life, welp',
  'hope that ur laughther and energy still stay the same',
  'and good things happen in ur life,',
  '',
  'Since i am not that good with sob messages will try to prove with action',
  'and even year goes by our bond will be strong as ever',
  '',
  'so my kid 🤣 ji loh apni jindagi',
  '',
  'happpy birthdayyyyyyyyyy!!!!!!!!',
  '- Arihant',
  '',
  '> [Press N to continue]'
],

srijita: [
  '> DECRYPTING MESSAGE FROM: SRIJITA',
  '> ACCESS GRANTED',
  '',
  'Happy Birthday!! 🎉',
  '',
  'Wishing you a beautiful day filled with all the love and peace',
  'you bring to everyone around you.',
  '',
  'I still remember all those long conversations we had,',
  'about life, random stuff, and everything in between.',
  'Really glad to share some of the best moments with you,',
  'and thanks for being there during my downs,',
  'for listening when nobody had the patience to, for caring.',
  '',
  'You understand and you care even when you don’t have to,',
  'and I know how much it hurts when someone like you cares too deeply,',
  'but that’s exactly what makes you special.',
  '',
  'I’m a selfish person, and I selfishly hope you always care about me.',
  'Sometimes I still have flashbacks of the good and bad times,',
  'and I know I’ll always remember you.',
  '',
  'Hope this year brings you new adventures',
  'and even more reasons to smile 💛',
  '',
  '- Srijita',
  '',
  '> [Press N to continue]'
],

paban: [
  '> DECRYPTING MESSAGE FROM: PABAN',
  '> ACCESS GRANTED',
  '',
  'Hi gadha ….',
  '',
  'Happy birthday tumak … buri hoi goi asa ..',
  'congratulations on getting older and heavier …',
  'i hope you know that you light up my world with your smile,',
  'your kindness, and a lot more things (iykyk) jkjk.',
  '',
  'and of course, your endless ability to send 100 messages in a row',
  'without a single typo and those 10-30 min long vns.',
  '',
  'You deserve all the love, laughter, and money in the world,',
  'so lots of love from me … baki money to mere pass bhi nhi hein ..',
  '',
  'Thank you for being you … the crazy, caring, beautiful soul',
  'that makes every day brighter (and funnier).',
  '',
  'I hope this year gives you everything you’ve been wishing for',
  'and a few surprises that make you laugh till your cheeks hurt 💫✨😘',
  '',
  '- Paban',
  '',
  '> [Press N to continue]'
]

};

export default function Terminal() {
  const [stage, setStage] = useState<Stage>('intro');
  const [introComplete, setIntroComplete] = useState(false);
  const [messageShown, setMessageShown] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [blocks, setBlocks] = useState<ReactNode[]>([]);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIntroComplete(true);
      setStage('prompt');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [stage, messageShown, history, blocks]);

  const parseCommand = (input: string): void => {
    const trimmed = input.trim().toLowerCase();

    if (!trimmed) return;

    if (trimmed === 'clear') {
      setHistory([]);
      setBlocks([]);
      return;
    }

    setHistory((prev: string[]) => [...prev, input]);

    if (trimmed === 'cat memories.log') {
      setBlocks((prev: ReactNode[]) => [
        ...prev,
        <MemoryLog key={`mem-${prev.length}`} onComplete={() => {}} />
      ]);
    } else if (trimmed === 'run smile_scanner.exe') {
      setBlocks((prev: ReactNode[]) => [
        ...prev,
        <SmileScanner key={`scan-${prev.length}`} onComplete={() => {}} />
      ]);
    } else if (trimmed === 'sudo unlock gift_box') {
      setBlocks((prev: ReactNode[]) => [
        ...prev,
        <GiftBox key={`gift-${prev.length}`} onComplete={() => {}} />
      ]);
    } else if (trimmed === 'launch sheabot --interactive') {
      setBlocks((prev: ReactNode[]) => [
        ...prev,
        <SheaBot key={`bot-${prev.length}`} onComplete={() => {}} />
      ]);
    } else if (
      trimmed === 'whoami' ||
      trimmed === 'uptime' ||
      trimmed === 'help' ||
      trimmed === 'menu' ||
      trimmed === 'fortune' ||
      trimmed === 'sudo hug'
    ) {
      const cmd = trimmed === 'menu' ? 'help' : trimmed;
      setBlocks((prev: ReactNode[]) => [
        ...prev,
        <EasterEggs
          key={`egg-${cmd}-${prev.length}`}
          command={cmd}
          onComplete={() => {}}
          onRunCommand={parseCommand}
        />
      ]);
    } else if (trimmed === 'shutdown -r now' || trimmed === 'finale') {
      setBlocks((prev: ReactNode[]) => [
        ...prev,
        <Finale key={`fin-${prev.length}`} onComplete={() => {}} />
      ]);
    } else {
      setHistory((prev: string[]) => [...prev.slice(0, -1), `${input} [command not found]`]);
    }
  };

  const handleNameSubmit = (name: string) => {
    const nameLower = name.toLowerCase();
    if (nameLower === 'arihant' || nameLower === 'srijita' || nameLower === 'paban') {
      setBlocks((prev: ReactNode[]) => [
        ...prev,
        (
          <MessageDisplay
            key={`msg-${prev.length}`}
            name={nameLower}
            messages={messages}
            onComplete={() => {}}
            onMessageShown={() => {
              if (!messageShown.includes(nameLower)) {
                setMessageShown((prevShown: string[]) => [...prevShown, nameLower]);
              }
            }}
          />
        )
      ]);
    } else {
      setBlocks((prev: ReactNode[]) => [
        ...prev,
        (
          <MessageDisplay
            key={`msg-invalid-${prev.length}`}
            name={'invalid'}
            messages={messages}
            onComplete={() => {}}
            onMessageShown={() => {}}
          />
        )
      ]);
    }
  };

  return (
    <div
      ref={terminalRef}
      id="terminal-root"
      className="min-h-screen bg-black scanline crt-effect p-4 md:p-8 overflow-y-auto"
    >
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Initial intro */}
        <div className="text-xs md:text-sm space-y-1">
          <div className="text-green-400 text-glow">
            {'>'} SHEA PROTOCOL ACTIVATED
          </div>
          <div className="text-green-400 text-glow">
            {'>'} birthday.sh executing...
          </div>
          <div className="text-green-400 text-glow">
            {'>'} Loading surprise modules...
          </div>
        </div>

        {/* History */}
        {history.length > 0 && (
          <div className="text-xs md:text-sm space-y-1">
            {history.map((cmd: string, idx: number) => (
              <div key={idx} className="text-green-400/60">
                {'>'} {cmd}
              </div>
            ))}
          </div>
        )}

        {/* Transcript blocks */}
        {blocks.length > 0 && (
          <div className="space-y-4">
            {blocks.map((block: ReactNode, idx: number) => (
              <div key={idx}>{block}</div>
            ))}
          </div>
        )}

        {/* Prompt */}
        {introComplete && (
          <NamePrompt
            onSubmit={handleNameSubmit}
            messageCount={messageShown.length}
            onCustomCommand={parseCommand}
            compact={history.length > 0 || blocks.length > 0}
            history={history}
          />
        )}
      </div>
    </div>
  );
}
