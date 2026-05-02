import { useState, useEffect, useCallback } from 'react';
import { BarChart3, Clock, TrendingUp, HardDrive } from 'lucide-react';
import StatCard from '../components/dashboard/StatCard';
import RecordingControl from '../components/dashboard/RecordingControl';
import ChatUI from '../components/dashboard/ChatUI';
import AnalyticsChart from '../components/dashboard/AnalyticsChart';
import { getStats, checkServerStatus } from '../services/apiService';

export default function Dashboard() {
  const [videos, setVideos] = useState([]);
  const [playingVideo, setPlayingVideo] = useState(null);
  const [serverOnline, setServerOnline] = useState(null);
  const [realStats, setRealStats] = useState({ totalSessions: 0, totalHours: 0, avgDuration: 0, totalSize: '0 B' });

  const loadStats = useCallback(async () => {
    try {
      const data = await getStats();
      setRealStats(data);
    } catch (err) { console.error(err); }
  }, []);

  useEffect(() => {
    checkServerStatus().then(setServerOnline);
    const interval = setInterval(() => {
      checkServerStatus().then(setServerOnline);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => { loadStats(); }, [loadStats]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Monitor your recording sessions and productivity metrics.</p>
      </div>
      {serverOnline === false && (
        <div className="rounded-lg bg-yellow-50 px-4 py-3 text-sm text-yellow-800">
          Server offline. Start: <code className="rounded bg-yellow-100 px-1">cd server && npm start</code>
        </div>
      )}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Sessions" value={realStats.totalSessions} icon={BarChart3} trend={realStats.totalSessions > 0 ? 100 : 0} />
        <StatCard label="Total Hours" value={realStats.totalHours} unit="h" icon={Clock} trend={realStats.totalHours > 0 ? 50 : 0} />
        <StatCard label="Avg Duration" value={realStats.avgDuration} unit="min" icon={TrendingUp} trend={realStats.avgDuration > 30 ? 15 : -5} />
        <StatCard label="Storage Used" value={realStats.totalSize} icon={HardDrive} trend={0} />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2"><RecordingControl onUpload={loadStats} /></div>
        <div><ChatUI videos={videos} /></div>
      </div>
      {playingVideo && (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-900 shadow-sm">
          <div className="flex items-center justify-between bg-gray-800 px-4 py-2">
            <span className="text-sm text-gray-300">{playingVideo.title}</span>
            <button onClick={() => setPlayingVideo(null)} className="text-sm text-gray-400 hover:text-white">Close</button>
          </div>
          <video src={playingVideo.url} controls autoPlay className="w-full" onEnded={() => setPlayingVideo(null)} />
        </div>
      )}
      <AnalyticsChart recordings={videos} />
    </div>
  );
}
