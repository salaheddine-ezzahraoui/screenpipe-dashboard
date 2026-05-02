const ALLOWED_TYPES = ['video/mp4', 'video/webm', 'video/quicktime', 'video/x-matroska'];

export function validateVideoFile(file) {
  if (!ALLOWED_TYPES.includes(file.type) && !file.name.match(/\.(mp4|webm|mov|mkv)$/i)) {
    return { valid: false, error: 'Invalid file type. Please upload MP4, WebM, MOV, or MKV.' };
  }
  if (file.size > 5 * 1024 * 1024 * 1024) {
    return { valid: false, error: 'File too large. Maximum size is 5GB.' };
  }
  return { valid: true };
}

export function formatFileSize(bytes) {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return (bytes / Math.pow(1024, i)).toFixed(1) + ' ' + units[i];
}

export function getVideoMetadataForAI(recording) {
  return {
    title: recording.title,
    filename: recording.filename,
    date: recording.date,
    duration: recording.duration,
    size: recording.size,
  };
}
