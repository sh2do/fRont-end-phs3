import { EpisodeProgress, CreateProgressInput } from '../types';

const API_BASE = 'http://localhost:3000/api';

export const progressApi = {
  getAll: async (animeId?: string): Promise<EpisodeProgress[]> => {
    const url = animeId
      ? `${API_BASE}/progress?animeId=${animeId}`
      : `${API_BASE}/progress`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch progress');
    const data = await res.json();
    return data.data;
  },

  create: async (input: CreateProgressInput): Promise<EpisodeProgress> => {
    const res = await fetch(`${API_BASE}/progress`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || 'Failed to create progress');
    }
    const data = await res.json();
    return data.data;
  },

  delete: async (id: string): Promise<void> => {
    const res = await fetch(`${API_BASE}/progress/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || 'Failed to delete progress');
    }
  },
};

