import { Genre, CreateGenreInput } from '../types';

const API_BASE = 'http://localhost:3000/api';

export const genreApi = {
  getAll: async (): Promise<Genre[]> => {
    const res = await fetch(`${API_BASE}/genres`);
    if (!res.ok) throw new Error('Failed to fetch genres');
    const data = await res.json();
    return data.data;
  },

  create: async (input: CreateGenreInput): Promise<Genre> => {
    const res = await fetch(`${API_BASE}/genres`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || 'Failed to create genre');
    }
    const data = await res.json();
    return data.data;
  },
};

