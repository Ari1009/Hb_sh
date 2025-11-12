import { useState } from 'react';
import BootSequence from './components/BootSequence';
import Terminal from './components/Terminal';

function App() {
  const [bootComplete, setBootComplete] = useState(false);

  return (
    <div className="min-h-screen bg-black text-green-400 overflow-hidden">
      {!bootComplete ? (
        <BootSequence onComplete={() => setBootComplete(true)} />
      ) : (
        <Terminal />
      )}
    </div>
  );
}

export default App;
