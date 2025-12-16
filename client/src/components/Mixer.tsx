import { useEffect, useMemo } from 'react';
import * as Tone from 'tone';
import { StemTrack } from '../state/audioStore';

interface Props {
  stems: StemTrack[];
}

export function Mixer({ stems }: Props) {
  const channels = useMemo(() => stems.map(() => new Tone.Channel().toDestination()), [stems.length]);

  useEffect(() => () => channels.forEach((channel) => channel.dispose()), [channels]);

  return (
    <section className="panel mixer">
      <h2>Mixer</h2>
      {!stems.length && <p>Waiting for stems...</p>}
      <div className="faders">
        {stems.map((stem, index) => (
          <div key={stem.name} className="fader">
            <div className="stem-name">{stem.name}</div>
            <input
              type="range"
              min="-60"
              max="6"
              defaultValue={0}
              onChange={(e) => channels[index]?.volume.value = Number(e.target.value)}
            />
            <div className="buttons">
              <button onClick={() => channels[index]?.toggleMute()}>Mute</button>
              <button onClick={() => channels[index]?.solo = !channels[index]?.solo}>Solo</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
