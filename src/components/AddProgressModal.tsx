import { useState, useEffect } from 'react';
import { CreateProgressInput } from '../types';

interface AddProgressModalProps {
  isOpen: boolean;
  onClose: () => void;
  animeId: string;
  onSubmit: (data: CreateProgressInput) => void;
  isLoading: boolean;
}

export default function AddProgressModal({
  isOpen,
  onClose,
  onSubmit,
  animeId,
  isLoading,
}: AddProgressModalProps) {
  const [formData, setFormData] = useState<CreateProgressInput>({
    animeId,
    episodeNumber: 1,
    note: '',
  });

  useEffect(() => {
    if (!isOpen) {
      setFormData({
        animeId,
        episodeNumber: 1,
        note: '',
      });
    }
  }, [isOpen, animeId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl p-6 w-full max-w-md shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-6">Add Episode Progress</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Episode Number *
            </label>
            <input
              type="number"
              required
              min="1"
              value={formData.episodeNumber}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  episodeNumber: parseInt(e.target.value) || 1,
                })
              }
              className="w-full px-4 py-2 bg-slate-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Note
            </label>
            <textarea
              value={formData.note}
              onChange={(e) => setFormData({ ...formData, note: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 bg-slate-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500"
              placeholder="Optional note about this episode..."
            />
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
              {isLoading ? 'Adding...' : 'Add Progress'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

