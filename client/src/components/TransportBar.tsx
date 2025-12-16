import * as Tone from 'tone';
import { useState } from 'react';

export function TransportBar() {
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlayback = async () => {
    await Tone.start();
    if (Tone.Transport.state === 'started') {
      Tone.Transport.pause();
      setIsPlaying(false);
    } else {
      Tone.Transport.start();
      setIsPlaying(true);
    }
  };

  return (
    <div className="panel transport">
      <button onClick={togglePlayback}>{isPlaying ? 'Pause' : 'Play'}</button>
      <button onClick={() => Tone.Transport.stop()}>Stop</button>
      <button onClick={() => Tone.Transport.loop = !Tone.Transport.loop}>Loop</button>
      <div className="meta">BPM: {Tone.Transport.bpm.value}</div>
    </div>
  );
}
