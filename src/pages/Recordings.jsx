import { useState } from 'react';
import { Video } from 'lucide-react';
import RecordingsTable from '../components/recordings/RecordingsTable';
import { recordings as initialRecordings } from '../data/mockData';

export default function Recordings() {
  const [recordings, setRecordings] = useState(initialRecordings);

  const handleDelete = (id) => {
    setRecordings((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Recordings</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and review your recorded sessions.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Video size={16} />
          <span>{recordings.length} sessions</span>
        </div>
      </div>

      <RecordingsTable recordings={recordings} onDelete={handleDelete} />
    </div>
  );
}
