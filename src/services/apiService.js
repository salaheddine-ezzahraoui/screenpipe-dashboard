const API_BASE = 'http://localhost:3001/api';

export async function checkServerStatus() {
  try {
    const res = await fetch(`${API_BASE}/stats`);
    return res.ok;
  } catch {
    return false;
  }
}

export async function getStats() {
  const res = await fetch(`${API_BASE}/stats`);
  if (!res.ok) throw new Error('Failed to fetch stats');
  return res.json();
}

export async function uploadVideo(file, duration = 0) {
  const formData = new FormData();
  formData.append('video', file);
  formData.append('duration', duration);
  
  const res = await fetch(`${API_BASE}/upload`, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) throw new Error('Upload failed');
  return res.json();
}

export async function getVideos() {
  const res = await fetch(`${API_BASE}/videos`);
  if (!res.ok) throw new Error('Failed to fetch videos');
  return res.json();
}

export async function getSessions() {
  const res = await fetch(`${API_BASE}/sessions`);
  if (!res.ok) throw new Error('Failed to fetch sessions');
  return res.json();
}

export async function deleteVideo(filename) {
  const res = await fetch(`${API_BASE}/videos/${filename}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Delete failed');
  return res.json();
}
