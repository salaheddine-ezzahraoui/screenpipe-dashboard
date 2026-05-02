import { BookOpen, Play, Settings, BarChart3, MessageSquare, Database } from 'lucide-react';

const sections = [
  {
    title: 'Getting Started',
    icon: BookOpen,
    articles: [
      { title: 'Quick Start Guide', description: 'Set up Screenpipe in under 5 minutes' },
      { title: 'System Requirements', description: 'Minimum requirements for optimal performance' },
      { title: 'First Recording', description: 'Learn how to start your first session' },
    ],
  },
  {
    title: 'Recording',
    icon: Play,
    articles: [
      { title: 'Recording Controls', description: 'Understanding start, pause, and stop functions' },
      { title: 'Audio Configuration', description: 'Set up system and microphone audio' },
      { title: 'File Formats & Quality', description: 'Choose the right format for your needs' },
    ],
  },
  {
    title: 'Analytics',
    icon: BarChart3,
    articles: [
      { title: 'Productivity Metrics', description: 'Understand how productivity is measured' },
      { title: 'Exporting Data', description: 'Download your analytics data' },
      { title: 'Custom Time Ranges', description: 'Filter analytics by date range' },
    ],
  },
  {
    title: 'AI Assistant',
    icon: MessageSquare,
    articles: [
      { title: 'Using the Chat Interface', description: 'Get insights from your AI assistant' },
      { title: 'Prompt Examples', description: 'Effective prompts for better responses' },
      { title: 'Privacy & Data Usage', description: 'How your data is processed securely' },
    ],
  },
  {
    title: 'Storage & Settings',
    icon: Database,
    articles: [
      { title: 'Storage Management', description: 'Monitor and manage disk usage' },
      { title: 'Auto-Delete Policies', description: 'Configure automatic cleanup rules' },
      { title: 'Notification Preferences', description: 'Customize your alert settings' },
    ],
  },
];

export default function Docs() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Documentation</h1>
        <p className="mt-1 text-sm text-gray-500">
          Learn how to get the most out of Screenpipe.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {sections.map(({ title, icon: Icon, articles }) => (
          <div key={title} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100">
                <Icon size={16} className="text-gray-600" />
              </div>
              <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
            </div>
            <div className="space-y-1">
              {articles.map(({ title: articleTitle, description }) => (
                <button
                  key={articleTitle}
                  className="w-full rounded-lg px-3 py-3 text-left transition-soft hover:bg-gray-50"
                >
                  <p className="text-sm font-medium text-gray-900">{articleTitle}</p>
                  <p className="mt-0.5 text-xs text-gray-500">{description}</p>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
