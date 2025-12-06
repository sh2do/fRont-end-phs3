export interface Anime {
  id: string;
  title: string;
  coverUrl: string;
  description: string | null;
  status: 'watching' | 'completed' | 'on-hold' | 'dropped';
  createdAt: string;
  updatedAt: string;
  genres: AnimeGenre[];
  episodeProgress: EpisodeProgress[];
}

export interface Genre {
  id: string;
  name: string;
  createdAt: string;
}

export interface AnimeGenre {
  id: string;
  animeId: string;
  genreId: string;
  createdAt: string;
  genre: Genre;
}

export interface EpisodeProgress {
  id: string;
  animeId: string;
  episodeNumber: number;
  note: string | null;
  createdAt: string;
  anime?: Anime;
}

export interface CreateAnimeInput {
  title: string;
  coverUrl: string;
  description?: string;
  status: 'watching' | 'completed' | 'on-hold' | 'dropped';
  genreIds?: string[];
}

export interface CreateGenreInput {
  name: string;
}

export interface CreateProgressInput {
  animeId: string;
  episodeNumber: number;
  note?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  createdAt: string;
}

export interface SignupInput {
  name: string;
  email: string;
  password: string;
  avatarUrl?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}
