import { Anime } from '../types';
import StatusTag from './StatusTag';

interface AnimeCardProps {
  anime: Anime;
  onClick: () => void;
}

export default function AnimeCard({ anime, onClick }: AnimeCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-slate-800/50 backdrop-blur-sm rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition-transform shadow-lg"
    >
      <img
        src={anime.coverUrl}
        alt={anime.title}
        className="w-full h-64 object-cover"
      />
      <div className="p-4">
        <h3 className="text-white font-bold text-lg mb-2 line-clamp-2">
          {anime.title}
        </h3>
        <div className="flex items-center justify-between">
          <StatusTag status={anime.status} />
          <span className="text-gray-400 text-sm">
            {anime.episodeProgress.length} episodes
          </span>
        </div>
        {anime.genres.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {anime.genres.slice(0, 2).map((ag) => (
              <span
                key={ag.id}
                className="text-xs bg-purple-600/30 text-purple-200 px-2 py-0.5 rounded"
              >
                {ag.genre.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

