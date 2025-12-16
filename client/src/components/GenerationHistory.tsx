import { useAudioStore } from '../state/audioStore';

interface Props {
  onSplit: (audioId: string) => void;
  canSplit: boolean;
}

export function GenerationHistory({ onSplit, canSplit }: Props) {
  const { generations } = useAudioStore();

  if (!generations.length) {
    return (
      <div className="panel">
        <h2>Generation History</h2>
        <p>No generations yet.</p>
      </div>
    );
  }

  return (
    <div className="panel">
      <h2>Generation History</h2>
      <ul className="history">
        {generations.map((task) => (
          <li key={task.id}>
            <div>
              <strong>{task.title}</strong>
              <div className="meta">{task.style}</div>
              <div className={`pill pill-${task.status.toLowerCase()}`}>{task.status}</div>
            </div>
            <div className="actions">
              {task.audioUrl ? (
                <audio controls src={`/api/proxy-audio?url=${encodeURIComponent(task.audioUrl)}`} />
              ) : (
                <span>Waiting for audio...</span>
              )}
              <button disabled={!task.audioUrl || !canSplit} onClick={() => task.audioUrl && onSplit(task.id)}>
                Remix / Split
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
