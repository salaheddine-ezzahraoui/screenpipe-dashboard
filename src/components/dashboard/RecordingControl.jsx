import { useState, useRef, useCallback, useEffect } from 'react';
import { Play, Square, Pause, Timer, Upload, Video, Monitor } from 'lucide-react';
import { uploadVideo, checkServerStatus } from '../../services/apiService';
import { validateVideoFile } from '../../services/recordingService';
import Button from '../ui/Button';

export default function RecordingControl({ onUpload }) {
  const [recorderState, setRecorderState] = useState('inactive');
  const [elapsed, setElapsed] = useState(0);
  const [importing, setImporting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [serverOnline, setServerOnline] = useState(null);
  
  const recorderRef = useRef(null);
  const timerRef = useRef(null);
  const fileInputRef = useRef(null);
  const streamRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    checkServerStatus().then(setServerOnline);
    const interval = setInterval(() => {
      checkServerStatus().then(setServerOnline);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (recorderState === 'recording') {
      timerRef.current = setInterval(() => {
        setElapsed(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [recorderState]);

  const startRecording = useCallback(async () => {
    setError('');
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { cursor: 'always', displaySurface: 'monitor' },
        audio: false,
      });
      streamRef.current = stream;
      startTimeRef.current = Date.now();
      const recorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
      const chunks = [];
      
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };
      
      recorder.onstop = async () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const duration = Math.floor((Date.now() - startTimeRef.current) / 1000);
        const file = new File([blob], 'recording-' + Date.now() + '.webm', { type: 'video/webm' });
        
        try {
          setImporting(true);
          const result = await uploadVideo(file, duration);
          setSuccess('"' + result.video.title + '" uploaded - ' + duration + 's');
          setTimeout(() => setSuccess(''), 3000);
          if (onUpload) onUpload();
        } catch (err) {
          setError('Failed to upload recording: ' + err.message);
        } finally {
          setImporting(false);
        }
        
        stream.getTracks().forEach(t => t.stop());
        streamRef.current = null;
        startTimeRef.current = null;
      };
      
      recorderRef.current = recorder;
      recorder.start(1000);
      setRecorderState('recording');
    } catch (err) {
      setError('Failed to start recording. Please allow screen capture permission.');
    }
  }, [onUpload]);

  const stopRecording = useCallback(() => {
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
      setRecorderState('inactive');
      setElapsed(0);
    }
  }, []);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) {
      return String(hrs).padStart(2, '0') + ':' + String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
    }
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  };

  const handleFile = useCallback(async (file) => {
    if (!file) return;
    setError('');
    setSuccess('');
    setImporting(true);
    const validation = validateVideoFile(file);
    if (!validation.valid) {
      setError(validation.error);
      setImporting(false);
      return;
    }
    try {
      const result = await uploadVideo(file);
      setSuccess('"' + result.video.title + '" uploaded successfully');
      setTimeout(() => setSuccess(''), 3000);
      if (onUpload) onUpload();
    } catch (err) {
      setError('Failed to upload file. Is server running?');
    } finally {
      setImporting(false);
    }
  }, [onUpload]);

  const handleDrag = (e) => {
    e.preventDefault(); e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault(); e.stopPropagation(); setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) handleFile(e.target.files[0]);
    e.target.value = '';
  };

  const isRecording = recorderState === 'recording';

  return (
    <div className="space-y-4">
      {serverOnline === false && (
        <div className="rounded-lg bg-yellow-50 px-4 py-3 text-sm text-yellow-800">
          Server offline. Start: <code className="rounded bg-yellow-100 px-1">cd server && npm start</code>
        </div>
      )}
      <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col items-center text-center">
          <div className={`mb-6 flex h-20 w-20 items-center justify-center rounded-full transition-soft ${isRecording ? 'bg-red-50 ring-4 ring-red-100' : 'bg-gray-50'}`}>
            {isRecording ? <div className="h-6 w-6 animate-pulse rounded-full bg-red-500" /> : <Monitor size={28} className="text-gray-400" />}
          </div>
          <h2 className="text-lg font-semibold text-gray-900">{isRecording ? 'Recording in Progress' : 'Ready to Record'}</h2>
          <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
            <Timer size={14} />
            <span className="tabular-nums font-mono text-lg">{formatTime(elapsed)}</span>
          </div>
          <div className="mt-6">
            {!isRecording ? (
              <Button variant="primary" size="lg" onClick={startRecording} className="min-w-[160px]" disabled={serverOnline === false}>
                <Monitor size={16} /> Start Recording
              </Button>
            ) : (
              <Button variant="danger" size="lg" onClick={stopRecording} className="min-w-[140px]">
                <Square size={16} /> Stop Recording
              </Button>
            )}
          </div>
          {isRecording && <p className="mt-4 text-xs text-gray-400">Choose screen/window in the browser dialog. Recording uploads to /video/</p>}
        </div>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-900">Import Recording</span>
        </div>
        <input ref={fileInputRef} type="file" accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov,.mkv" onChange={handleChange} className="hidden" />
        <div className={`rounded-lg border-2 border-dashed p-6 text-center transition-soft ${dragActive ? 'border-primary bg-primary/5' : 'border-gray-200 bg-gray-50/50'}`}
          onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}>
          <p className="text-sm text-gray-500">{dragActive ? 'Drop video here' : 'Drag video file here, or'}</p>
          <Button variant="ghost" size="sm" onClick={() => fileInputRef.current?.click()} disabled={importing} className="mt-2">
            {importing ? 'Uploading...' : 'Browse files'}
          </Button>
        </div>
        {error && <div className="mt-3 flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-700"><span>!</span>{error}</div>}
        {success && <div className="mt-3 flex items-center gap-2 rounded-lg bg-green-50 px-4 py-2.5 text-sm text-green-700"><span>✓</span>{success}</div>}
      </div>
    </div>
  );
}
