import { useEffect, useRef } from 'react';
import Multitrack, { MultitrackTrack } from 'wavesurfer-multitrack';
import { StemTrack } from '../state/audioStore';

interface Props {
  stems: StemTrack[];
}

export function Timeline({ stems }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const multitrackRef = useRef<Multitrack | null>(null);

  useEffect(() => {
    if (!containerRef.current || !stems.length) return;

    multitrackRef.current?.destroy();

    const tracks: MultitrackTrack[] = stems.map((stem) => ({
      id: stem.name,
      url: `/api/proxy-audio?url=${encodeURIComponent(stem.url)}`,
      draggable: true,
      startPosition: 0
    }));

    multitrackRef.current = Multitrack.create(tracks, {
      container: containerRef.current,
      minPxPerSec: 80,
      fixLength: true
    });
  }, [stems]);

  return (
    <section className="panel timeline">
      <h2>Multitrack Timeline</h2>
      <div ref={containerRef} id="timeline" />
      {!stems.length && <p>Load a track and press "Remix / Split" to populate stems.</p>}
    </section>
  );
}
