import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { animeApi } from '../api/animeApi';
import AnimeCard from '../components/AnimeCard';
import AddAnimeModal from '../components/AddAnimeModal';
import { CreateAnimeInput } from '../types';

export default function AnimeListPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: animes, isLoading, error } = useQuery({
    queryKey: ['animes'],
    queryFn: animeApi.getAll,
  });

  const createMutation = useMutation({
    mutationFn: animeApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['animes'] });
      setIsModalOpen(false);
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-400 text-xl">Error loading anime</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-white">My Anime Collection</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          + Add Anime
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {animes?.map((anime) => (
          <AnimeCard
            key={anime.id}
            anime={anime}
            onClick={() => navigate(`/anime/${anime.id}`)}
          />
        ))}
      </div>

      {animes?.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">No anime in your collection yet.</p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="mt-4 text-purple-400 hover:text-purple-300 underline"
          >
            Add your first anime
          </button>
        </div>
      )}

      <AddAnimeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={(data: CreateAnimeInput) => createMutation.mutate(data)}
        isLoading={createMutation.isPending}
      />
    </div>
  );
}

