import axios from 'axios';
import { GenerationTask, StemTrack } from '../state/audioStore';

interface GeneratePayload {
  prompt: string;
  style: string;
  title: string;
}

export async function generateTrack(payload: GeneratePayload): Promise<GenerationTask> {
  const response = await axios.post('/api/suno/generate', {
    customMode: true,
    model: 'V5',
    ...payload
  });

  const taskId = response.data?.taskId ?? crypto.randomUUID();

  return {
    id: taskId,
    title: payload.title,
    prompt: payload.prompt,
    style: payload.style,
    status: 'PENDING'
  };
}

export async function splitTrack(audioId: string): Promise<StemTrack[]> {
  const response = await axios.post('/api/suno/vocal-removal', {
    audioId,
    type: 'split_stem'
  });

  const stems: StemTrack[] = (response.data?.stems ?? [])
    .filter((stem: any) => stem?.url)
    .map((stem: any) => ({ name: stem.name ?? 'stem', url: stem.url }));

  return stems;
}

export async function fetchCredits(): Promise<number> {
  const response = await axios.get('/api/suno/get_credits');
  return response.data?.credits ?? 0;
}
