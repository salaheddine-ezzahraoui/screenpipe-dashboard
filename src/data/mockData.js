export const stats = {
  totalSessions: 147,
  totalHours: 326,
  avgProductivity: 78,
  weeklyGrowth: 12,
};

export const hourlyData = [
  { day: 'Mon', hours: 7.2, productivity: 82 },
  { day: 'Tue', hours: 8.5, productivity: 76 },
  { day: 'Wed', hours: 6.8, productivity: 89 },
  { day: 'Thu', hours: 9.1, productivity: 71 },
  { day: 'Fri', hours: 7.5, productivity: 84 },
  { day: 'Sat', hours: 3.2, productivity: 91 },
  { day: 'Sun', hours: 2.1, productivity: 88 },
];

export const recordings = [
  {
    id: 'rec-001',
    title: 'Q1 Planning Session',
    date: '2026-04-28T10:00:00Z',
    duration: 45,
    status: 'completed',
    size: '342 MB',
  },
  {
    id: 'rec-002',
    title: 'Design Review - Dashboard',
    date: '2026-04-27T14:30:00Z',
    duration: 62,
    status: 'completed',
    size: '487 MB',
  },
  {
    id: 'rec-003',
    title: 'Sprint Retrospective',
    date: '2026-04-26T09:00:00Z',
    duration: 38,
    status: 'completed',
    size: '298 MB',
  },
  {
    id: 'rec-004',
    title: 'API Integration Discussion',
    date: '2026-04-25T16:00:00Z',
    duration: 55,
    status: 'completed',
    size: '421 MB',
  },
  {
    id: 'rec-005',
    title: 'Frontend Architecture Sync',
    date: '2026-04-24T11:00:00Z',
    duration: 48,
    status: 'completed',
    size: '365 MB',
  },
  {
    id: 'rec-006',
    title: 'User Research Findings',
    date: '2026-04-23T13:00:00Z',
    duration: 72,
    status: 'completed',
    size: '534 MB',
  },
];

export const chatMessages = [
  {
    id: 'msg-1',
    role: 'assistant',
    content: 'Hello! I\'ve analyzed your recent work sessions. You\'ve been most productive on Wednesday mornings (89% focus score). Would you like me to suggest optimal recording times?',
  },
  {
    id: 'msg-2',
    role: 'user',
    content: 'Yes, what times work best for deep work?',
  },
  {
    id: 'msg-3',
    role: 'assistant',
    content: 'Based on your patterns, I recommend:\n\n• Tuesday & Wednesday: 9-11 AM (peak focus)\n• Avoid Thursday afternoons (productivity drops to 71%)\n• Weekend sessions are high quality but shorter\n\nWould you like me to auto-schedule recordings during these windows?',
  },
  {
    id: 'msg-4',
    role: 'user',
    content: 'That makes sense. Can you summarize last week?',
  },
  {
    id: 'msg-5',
    role: 'assistant',
    content: 'Last week summary:\n\n• 41.3 hours recorded across 6 sessions\n• Average productivity: 81%\n• Longest session: 72 min (User Research)\n• Most efficient day: Wednesday (89%)\n\nYou\'re 12% more productive than the previous week. Keep it up!',
  },
];

export const settings = {
  recording: {
    autoStart: true,
    systemAudio: true,
    microphoneAudio: false,
    cursorHighlight: true,
  },
  storage: {
    autoDelete: false,
    deleteAfterDays: 30,
    compressionEnabled: true,
  },
  notifications: {
    sessionComplete: true,
    weeklyReport: true,
    productivityAlerts: false,
  },
};
