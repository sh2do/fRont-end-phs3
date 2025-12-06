import { Anime } from '../types';

interface StatusTagProps {
  status: Anime['status'];
}

export default function StatusTag({ status }: StatusTagProps) {
  const colors = {
    watching: 'bg-blue-600/30 text-blue-200',
    completed: 'bg-green-600/30 text-green-200',
    'on-hold': 'bg-yellow-600/30 text-yellow-200',
    dropped: 'bg-red-600/30 text-red-200',
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-semibold ${colors[status]}`}
    >
      {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
    </span>
  );
}

