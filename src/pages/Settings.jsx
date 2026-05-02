import { useState } from 'react';
import Toggle from '../components/ui/Toggle';
import Card from '../components/ui/Card';
import { settings as initialSettings } from '../data/mockData';

export default function Settings() {
  const [settings, setSettings] = useState(initialSettings);

  const updateSetting = (section, key) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: !prev[section][key],
      },
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Settings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Configure your recording preferences and system behavior.
        </p>
      </div>

      <Card>
        <h2 className="mb-1 text-sm font-semibold text-gray-900">Recording</h2>
        <p className="mb-4 text-xs text-gray-500">Controls how screen recordings are captured</p>
        <div className="divide-y divide-gray-100">
          <Toggle
            label="Auto-start on login"
            description="Automatically begin recording when you sign in"
            checked={settings.recording.autoStart}
            onChange={() => updateSetting('recording', 'autoStart')}
          />
          <Toggle
            label="System audio"
            description="Capture audio playing from your system"
            checked={settings.recording.systemAudio}
            onChange={() => updateSetting('recording', 'systemAudio')}
          />
          <Toggle
            label="Microphone audio"
            description="Record from your default microphone"
            checked={settings.recording.microphoneAudio}
            onChange={() => updateSetting('recording', 'microphoneAudio')}
          />
          <Toggle
            label="Highlight cursor"
            description="Add visual indicator for cursor position"
            checked={settings.recording.cursorHighlight}
            onChange={() => updateSetting('recording', 'cursorHighlight')}
          />
        </div>
      </Card>

      <Card>
        <h2 className="mb-1 text-sm font-semibold text-gray-900">Storage</h2>
        <p className="mb-4 text-xs text-gray-500">Manage how recordings are stored and retained</p>
        <div className="divide-y divide-gray-100">
          <Toggle
            label="Auto-delete old recordings"
            description="Automatically remove recordings after a set period"
            checked={settings.storage.autoDelete}
            onChange={() => updateSetting('storage', 'autoDelete')}
          />
          <Toggle
            label="Compression"
            description="Reduce file size with intelligent compression"
            checked={settings.storage.compressionEnabled}
            onChange={() => updateSetting('storage', 'compressionEnabled')}
          />
        </div>
      </Card>

      <Card>
        <h2 className="mb-1 text-sm font-semibold text-gray-900">Notifications</h2>
        <p className="mb-4 text-xs text-gray-500">Configure when and how you receive alerts</p>
        <div className="divide-y divide-gray-100">
          <Toggle
            label="Session complete"
            description="Notify when a recording session finishes"
            checked={settings.notifications.sessionComplete}
            onChange={() => updateSetting('notifications', 'sessionComplete')}
          />
          <Toggle
            label="Weekly report"
            description="Receive a summary of your weekly activity"
            checked={settings.notifications.weeklyReport}
            onChange={() => updateSetting('notifications', 'weeklyReport')}
          />
          <Toggle
            label="Productivity alerts"
            description="Get notified when focus drops below threshold"
            checked={settings.notifications.productivityAlerts}
            onChange={() => updateSetting('notifications', 'productivityAlerts')}
          />
        </div>
      </Card>
    </div>
  );
}
