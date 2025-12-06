import { Anime, CreateAnimeInput } from '../types';

const API_BASE = 'http://localhost:3000/api';

export const animeApi = {
  getAll: async (): Promise<Anime[]> => {
    const res = await fetch(`${API_BASE}/anime`);
    if (!res.ok) throw new Error('Failed to fetch anime');
    const data = await res.json();
    return data.data;
  },

  getById: async (id: string): Promise<Anime> => {
    const res = await fetch(`${API_BASE}/anime/${id}`);
    if (!res.ok) throw new Error('Failed to fetch anime');
    const data = await res.json();
    return data.data;
  },

  create: async (input: CreateAnimeInput): Promise<Anime> => {
    const res = await fetch(`${API_BASE}/anime`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || 'Failed to create anime');
    }
    const data = await res.json();
    return data.data;
  },

  update: async (id: string, input: Partial<CreateAnimeInput>): Promise<Anime> => {
    const res = await fetch(`${API_BASE}/anime/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || 'Failed to update anime');
    }
    const data = await res.json();
    return data.data;
  },

  delete: async (id: string): Promise<void> => {
    const res = await fetch(`${API_BASE}/anime/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || 'Failed to delete anime');
    }
  },
};

