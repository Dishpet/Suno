import { create } from 'zustand';

export interface GenerationTask {
  id: string;
  title: string;
  prompt: string;
  style: string;
  status: 'PENDING' | 'SUCCESS' | 'ERROR';
  audioUrl?: string;
}

export interface StemTrack {
  name: string;
  url: string;
}

interface AudioState {
  generations: GenerationTask[];
  stems: StemTrack[];
  addGeneration: (task: GenerationTask) => void;
  setGenerationStatus: (id: string, status: GenerationTask['status'], audioUrl?: string) => void;
  setStems: (tracks: StemTrack[]) => void;
}

export const useAudioStore = create<AudioState>((set) => ({
  generations: [],
  stems: [],
  addGeneration: (task) => set((state) => ({ generations: [task, ...state.generations] })),
  setGenerationStatus: (id, status, audioUrl) =>
    set((state) => ({
      generations: state.generations.map((task) =>
        task.id === id ? { ...task, status, audioUrl } : task
      )
    })),
  setStems: (tracks) => set(() => ({ stems: tracks }))
}));
