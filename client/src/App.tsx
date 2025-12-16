import { useEffect, useMemo, useState } from 'react';
import { useAudioStore } from './state/audioStore';
import { GenerationHistory } from './components/GenerationHistory';
import { Timeline } from './components/Timeline';
import { Mixer } from './components/Mixer';
import { TransportBar } from './components/TransportBar';
import { generateTrack, splitTrack, fetchCredits } from './services/sunoClient';

const initialPrompt = '[Verse]\nNeon lights...';

function App() {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [style, setStyle] = useState('Cyberpunk Synthwave, 140bpm');
  const [title, setTitle] = useState('Night City');
  const [status, setStatus] = useState<string | null>(null);
  const [credits, setCredits] = useState<number | null>(null);
  const { generations, addGeneration, stems, setStems } = useAudioStore();

  useEffect(() => {
    fetchCredits().then(setCredits).catch(() => setCredits(null));
  }, []);

  const canSplit = useMemo(() => (credits ?? 0) > 0, [credits]);

  const handleGenerate = async () => {
    setStatus('Requesting generation...');
    const task = await generateTrack({ prompt, style, title });
    addGeneration(task);
    setStatus('Polling Suno for completion...');
  };

  const handleSplit = async (audioId: string) => {
    if (!canSplit) {
      setStatus('Not enough credits to split.');
      return;
    }

    setStatus('Deconstructing Audio... (This may take 60s)');
    const stemResult = await splitTrack(audioId);
    setStems(stemResult);
    setStatus('Split complete! Load stems in the timeline.');
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h1>Suno-Native DAW</h1>
        <div className="panel">
          <label htmlFor="title">Title</label>
          <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />

          <label htmlFor="style">Style</label>
          <input id="style" value={style} onChange={(e) => setStyle(e.target.value)} />

          <label htmlFor="prompt">Prompt</label>
          <textarea id="prompt" value={prompt} onChange={(e) => setPrompt(e.target.value)} />

          <button onClick={handleGenerate}>Generate</button>
          <div className="status">{status}</div>
          <div className="status">Credits: {credits ?? '...'}</div>
        </div>
        <GenerationHistory onSplit={handleSplit} canSplit={canSplit} />
      </aside>
      <main className="main">
        <TransportBar />
        <Timeline stems={stems} />
        <Mixer stems={stems} />
      </main>
    </div>
  );
}

export default App;
