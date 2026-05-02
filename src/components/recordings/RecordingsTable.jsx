import { useState } from 'react';
import { Trash2, Play, Clock, HardDrive, Calendar } from 'lucide-react';
import { formatDuration, formatDateTime } from '../../utils/helpers';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

export default function RecordingsTable({ recordings, onDelete }) {
  const [hoveredId, setHoveredId] = useState(null);

  if (recordings.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-12 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
          <Play size={20} className="text-gray-400" />
        </div>
        <h3 className="text-sm font-medium text-gray-900">No recordings yet</h3>
        <p className="mt-1 text-sm text-gray-500">
          Start recording to see your sessions here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Recording
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Duration
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Size
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Status
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {recordings.map((rec) => (
              <tr
                key={rec.id}
                className="transition-soft hover:bg-gray-50/50"
                onMouseEnter={() => setHoveredId(rec.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100">
                      <Play size={14} className="text-gray-500" />
                    </div>
                    <span className="text-sm font-medium text-gray-900">
                      {rec.title}
                    </span>
                  </div>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={12} />
                    {formatDateTime(rec.date)}
                  </div>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <Clock size={12} />
                    {formatDuration(rec.duration)}
                  </div>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <HardDrive size={12} />
                    {rec.size}
                  </div>
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <Badge variant="success">{rec.status}</Badge>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(rec.id)}
                    className={`transition-soft ${
                      hoveredId === rec.id
                        ? 'text-red-600'
                        : 'text-gray-400 hover:text-red-600'
                    }`}
                  >
                    <Trash2 size={14} />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
