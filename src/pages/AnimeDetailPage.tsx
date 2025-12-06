import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { animeApi, progressApi } from '../api';
import AddProgressModal from '../components/AddProgressModal';
import StatusTag from '../components/StatusTag';
import { CreateProgressInput } from '../types';

export default function AnimeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isProgressModalOpen, setIsProgressModalOpen] = useState(false);

  const { data: anime, isLoading, error } = useQuery({
    queryKey: ['anime', id],
    queryFn: () => animeApi.getById(id!),
    enabled: !!id,
  });

  const deleteMutation = useMutation({
    mutationFn: () => animeApi.delete(id!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['animes'] });
      navigate('/');
    },
  });

  const createProgressMutation = useMutation({
    mutationFn: progressApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['anime', id] });
      setIsProgressModalOpen(false);
    },
  });

  const deleteProgressMutation = useMutation({
    mutationFn: progressApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['anime', id] });
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (error || !anime) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-400 text-xl">Anime not found</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/')}
        className="text-purple-400 hover:text-purple-300 mb-6 flex items-center gap-2"
      >
        ← Back to Collection
      </button>

      <div className="bg-slate-800/50 rounded-xl p-8 backdrop-blur-sm">
        <div className="flex flex-col md:flex-row gap-8">
          <img
            src={anime.coverUrl}
            alt={anime.title}
            className="w-full md:w-64 h-96 object-cover rounded-lg"
          />
          <div className="flex-1">
            <div className="flex items-start justify-between mb-4">
              <h1 className="text-4xl font-bold text-white">{anime.title}</h1>
              <StatusTag status={anime.status} />
            </div>

            {anime.description && (
              <p className="text-gray-300 mb-6">{anime.description}</p>
            )}

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-2">Genres</h3>
              <div className="flex flex-wrap gap-2">
                {anime.genres.length > 0 ? (
                  anime.genres.map((ag) => (
                    <span
                      key={ag.id}
                      className="bg-purple-600/30 text-purple-200 px-3 py-1 rounded-full text-sm"
                    >
                      {ag.genre.name}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-400">No genres assigned</span>
                )}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setIsProgressModalOpen(true)}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
              >
                + Add Episode Progress
              </button>
              <button
                onClick={() => deleteMutation.mutate()}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                disabled={deleteMutation.isPending}
              >
                Delete Anime
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-2xl font-bold text-white mb-4">Episode Progress</h2>
          {anime.episodeProgress.length > 0 ? (
            <div className="space-y-3">
              {anime.episodeProgress.map((progress) => (
                <div
                  key={progress.id}
                  className="bg-slate-700/50 rounded-lg p-4 flex justify-between items-start"
                >
                  <div>
                    <div className="text-white font-semibold">
                      Episode {progress.episodeNumber}
                    </div>
                    {progress.note && (
                      <div className="text-gray-300 mt-1">{progress.note}</div>
                    )}
                    <div className="text-gray-400 text-sm mt-1">
                      {new Date(progress.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <button
                    onClick={() => deleteProgressMutation.mutate(progress.id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400">No episode progress yet.</p>
          )}
        </div>
      </div>

      <AddProgressModal
        isOpen={isProgressModalOpen}
        onClose={() => setIsProgressModalOpen(false)}
        animeId={anime.id}
        onSubmit={(data: CreateProgressInput) => createProgressMutation.mutate(data)}
        isLoading={createProgressMutation.isPending}
      />
    </div>
  );
}

