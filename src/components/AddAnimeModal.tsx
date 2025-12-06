import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { genreApi } from '../api/genreApi';
import { CreateAnimeInput } from '../types';

interface AddAnimeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateAnimeInput) => void;
  isLoading: boolean;
}

export default function AddAnimeModal({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
}: AddAnimeModalProps) {
  const [formData, setFormData] = useState<CreateAnimeInput>({
    title: '',
    coverUrl: '',
    description: '',
    status: 'watching',
    genreIds: [],
  });

  const { data: genres } = useQuery({
    queryKey: ['genres'],
    queryFn: genreApi.getAll,
  });

  useEffect(() => {
    if (!isOpen) {
      setFormData({
        title: '',
        coverUrl: '',
        description: '',
        status: 'watching',
        genreIds: [],
      });
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const toggleGenre = (genreId: string) => {
    setFormData((prev) => ({
      ...prev,
      genreIds: prev.genreIds?.includes(genreId)
        ? prev.genreIds.filter((id) => id !== genreId)
        : [...(prev.genreIds || []), genreId],
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl p-6 w-full max-w-md shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-6">Add New Anime</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 bg-slate-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Cover URL *
            </label>
            <input
              type="url"
              required
              value={formData.coverUrl}
              onChange={(e) => setFormData({ ...formData, coverUrl: e.target.value })}
              className="w-full px-4 py-2 bg-slate-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 bg-slate-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Status *
            </label>
            <select
              value={formData.status}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  status: e.target.value as CreateAnimeInput['status'],
                })
              }
              className="w-full px-4 py-2 bg-slate-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
            >
              <option value="watching">Watching</option>
              <option value="completed">Completed</option>
              <option value="on-hold">On Hold</option>
              <option value="dropped">Dropped</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Genres
            </label>
            <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
              {genres?.map((genre) => (
                <button
                  key={genre.id}
                  type="button"
                  onClick={() => toggleGenre(genre.id)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    formData.genreIds?.includes(genre.id)
                      ? 'bg-purple-600 text-white'
                      : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                  }`}
                >
                  {genre.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
            >
              {isLoading ? 'Adding...' : 'Add Anime'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

