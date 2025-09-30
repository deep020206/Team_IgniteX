import { useState, useEffect } from 'react';
import GlassCard from '../components/GlassCard';
import { Settings as SettingsIcon, User, Database, Bell, Shield, Palette, Globe, Save, RefreshCw, Download, Upload, CheckCircle, AlertTriangle, Key, Server, Zap, Moon } from 'lucide-react';
import { MOCK_USER } from '../data/mockData';

export default function Settings() {
  const [user, setUser] = useState(MOCK_USER);
  const [activeTab, setActiveTab] = useState('profile');
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: true,
      sms: false,
      updates: true
    },
    privacy: {
      dataSharing: false,
      analytics: true,
      marketing: false,
      profileVisibility: 'private'
    },
    system: {
      language: 'en',
      timezone: 'Asia/Kolkata',
      autoSync: true,
      syncInterval: '15min',
      cacheSize: '500MB',
      darkMode: true
    },
    integration: {
      fhirSync: true,
      abhaIntegration: true,
      backupEnabled: true,
      backupFrequency: 'daily'
    }
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User, color: 'bg-purple-500/10 text-purple-400 hover:bg-purple-500/20' },
    { id: 'notifications', label: 'Notifications', icon: Bell, color: 'bg-blue-500/10 text-blue-400 hover:bg-blue-500/20' },
    { id: 'privacy', label: 'Privacy', icon: Shield, color: 'bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20' },
    { id: 'system', label: 'System', icon: SettingsIcon, color: 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20' },
    { id: 'integration', label: 'Integration', icon: Database, color: 'bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20' }
  ];

  const handleUserUpdate = (field, value) => {
    setUser(prev => ({ ...prev, [field]: value }));
  };

  const handleSettingUpdate = (category, field, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: value
      }
    }));
  };

  const saveSettings = () => {
    console.log('Settings saved:', { user, settings });
  };

  return (
    <div className="pt-20 p-6 min-h-screen">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Settings</h1>
          <p className="text-gray-400">Manage your account and application preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <GlassCard title="Settings" icon={SettingsIcon}>
              <div className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full text-left p-4 rounded-xl transition-all duration-300 flex items-center gap-3 border ${
                        activeTab === tab.id 
                          ? tab.color + ' border-current shadow-lg shadow-current/20' 
                          : 'text-gray-400 hover:bg-white/5 border-transparent'
                      }`}
                    >
                      <Icon size={20} />
                      <span className="font-medium">
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </GlassCard>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {activeTab === 'profile' && (
              <GlassCard title="Profile Settings" icon={User}>
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-gradient-to-r from-purple-600/20 to-yellow-500/20 rounded-full flex items-center justify-center border border-purple-400/30">
                      <User size={32} className="text-yellow-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white">{user.name}</h3>
                      <p className="text-yellow-300/80 font-medium">{user.specialization}</p>
                      <p className="text-sm text-yellow-300/60">{user.organization}</p>
                    </div>
                    <button className="px-6 py-3 bg-gradient-to-r from-purple-600/20 to-yellow-500/20 border border-purple-400/50 rounded-lg text-white hover:from-purple-600/30 hover:to-yellow-500/30 hover:border-purple-400/70 transition-all duration-300 shadow-lg shadow-purple-500/20 font-medium">
                      Change Photo
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-yellow-300/80">Full Name</label>
                      <input
                        type="text"
                        value={user.name}
                        onChange={(e) => handleUserUpdate('name', e.target.value)}
                        className="w-full p-3 bg-gray-900/90 border border-purple-400/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/20 focus:bg-gray-800/90"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-yellow-300/80">Email</label>
                      <input
                        type="email"
                        value={user.email || 'amit.shah@example.com'}
                        onChange={(e) => handleUserUpdate('email', e.target.value)}
                        className="w-full p-3 bg-gray-900/90 border border-purple-400/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/20 focus:bg-gray-800/90"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-200">Specialization</label>
                      <input
                        type="text"
                        value={user.specialization}
                        onChange={(e) => handleUserUpdate('specialization', e.target.value)}
                        className="w-full p-3 !bg-gray-800 !border-gray-600 rounded-lg !text-white placeholder-gray-400 focus:outline-none focus:!border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 focus:!bg-gray-700"
                        style={{backgroundColor: '#1f2937', color: '#ffffff', borderColor: '#4b5563'}}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-200">Phone</label>
                      <input
                        type="text"
                        value={user.phone || '+91 98765 43210'}
                        onChange={(e) => handleUserUpdate('phone', e.target.value)}
                        className="w-full p-3 !bg-gray-800 !border-gray-600 rounded-lg !text-white placeholder-gray-400 focus:outline-none focus:!border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 focus:!bg-gray-700"
                        style={{backgroundColor: '#1f2937', color: '#ffffff', borderColor: '#4b5563'}}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-200">ABHA ID</label>
                      <input
                        type="text"
                        value={user.abhaId}
                        onChange={(e) => handleUserUpdate('abhaId', e.target.value)}
                        className="w-full p-3 !bg-gray-800 !border-gray-600 rounded-lg !text-white placeholder-gray-400 focus:outline-none focus:!border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 focus:!bg-gray-700"
                        style={{backgroundColor: '#1f2937', color: '#ffffff', borderColor: '#4b5563'}}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-200">License Number</label>
                      <input
                        type="text"
                        value={user.license}
                        onChange={(e) => handleUserUpdate('license', e.target.value)}
                        className="w-full p-3 !bg-gray-800 !border-gray-600 rounded-lg !text-white placeholder-gray-400 focus:outline-none focus:!border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 focus:!bg-gray-700"
                        style={{backgroundColor: '#1f2937', color: '#ffffff', borderColor: '#4b5563'}}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-200">Organization</label>
                    <input
                      type="text"
                      value={user.organization}
                      onChange={(e) => handleUserUpdate('organization', e.target.value)}
                      className="w-full p-3 !bg-gray-800 !border-gray-600 rounded-lg !text-white placeholder-gray-400 focus:outline-none focus:!border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 focus:!bg-gray-700"
                      style={{backgroundColor: '#1f2937', color: '#ffffff', borderColor: '#4b5563'}}
                    />
                  </div>
                </div>
              </GlassCard>
            )}

            {activeTab === 'system' && (
              <GlassCard title="System Settings" icon={SettingsIcon}>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-yellow-300/80">Language</label>
                      <select
                        value={settings.system.language}
                        onChange={(e) => handleSettingUpdate('system', 'language', e.target.value)}
                        className="w-full p-3 bg-gray-900/90 border border-purple-400/30 rounded-lg text-white focus:outline-none focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/20 focus:bg-gray-800/90"
                      >
                        <option value="en" className="bg-gray-800 text-white" style={{backgroundColor: '#1f2937', color: '#ffffff'}}>English</option>
                        <option value="hi" className="bg-gray-800 text-white" style={{backgroundColor: '#1f2937', color: '#ffffff'}}>हिन्दी</option>
                        <option value="ta" className="bg-gray-800 text-white" style={{backgroundColor: '#1f2937', color: '#ffffff'}}>தமிழ்</option>
                        <option value="ur" className="bg-gray-800 text-white" style={{backgroundColor: '#1f2937', color: '#ffffff'}}>اردو</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-200">Timezone</label>
                      <select
                        value={settings.system.timezone}
                        onChange={(e) => handleSettingUpdate('system', 'timezone', e.target.value)}
                        className="w-full p-3 !bg-gray-800 !border-gray-600 rounded-lg !text-white focus:outline-none focus:!border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 focus:!bg-gray-700"
                        style={{backgroundColor: '#1f2937', color: '#ffffff', borderColor: '#4b5563'}}
                      >
                        <option value="Asia/Kolkata" className="bg-gray-800 text-white" style={{backgroundColor: '#1f2937', color: '#ffffff'}}>Asia/Kolkata (IST)</option>
                        <option value="UTC" className="bg-gray-800 text-white" style={{backgroundColor: '#1f2937', color: '#ffffff'}}>UTC</option>
                        <option value="America/New_York" className="bg-gray-800 text-white" style={{backgroundColor: '#1f2937', color: '#ffffff'}}>America/New_York (EST)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-200">Sync Interval</label>
                      <select
                        value={settings.system.syncInterval}
                        onChange={(e) => handleSettingUpdate('system', 'syncInterval', e.target.value)}
                        className="w-full p-3 !bg-gray-800 !border-gray-600 rounded-lg !text-white focus:outline-none focus:!border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 focus:!bg-gray-700"
                        style={{backgroundColor: '#1f2937', color: '#ffffff', borderColor: '#4b5563'}}
                      >
                        <option value="1min" className="bg-gray-800 text-white" style={{backgroundColor: '#1f2937', color: '#ffffff'}}>1 minute</option>
                        <option value="5min" className="bg-gray-800 text-white" style={{backgroundColor: '#1f2937', color: '#ffffff'}}>5 minutes</option>
                        <option value="15min" className="bg-gray-800 text-white" style={{backgroundColor: '#1f2937', color: '#ffffff'}}>15 minutes</option>
                        <option value="30min" className="bg-gray-800 text-white" style={{backgroundColor: '#1f2937', color: '#ffffff'}}>30 minutes</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-200">Cache Size</label>
                      <select
                        value={settings.system.cacheSize}
                        onChange={(e) => handleSettingUpdate('system', 'cacheSize', e.target.value)}
                        className="w-full p-3 !bg-gray-800 !border-gray-600 rounded-lg !text-white focus:outline-none focus:!border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 focus:!bg-gray-700"
                        style={{backgroundColor: '#1f2937', color: '#ffffff', borderColor: '#4b5563'}}
                      >
                        <option value="100MB" className="bg-gray-800 text-white" style={{backgroundColor: '#1f2937', color: '#ffffff'}}>100 MB</option>
                        <option value="500MB" className="bg-gray-800 text-white" style={{backgroundColor: '#1f2937', color: '#ffffff'}}>500 MB</option>
                        <option value="1GB" className="bg-gray-800 text-white" style={{backgroundColor: '#1f2937', color: '#ffffff'}}>1 GB</option>
                        <option value="2GB" className="bg-gray-800 text-white" style={{backgroundColor: '#1f2937', color: '#ffffff'}}>2 GB</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium flex items-center gap-2 text-yellow-300/80">
                          <SettingsIcon size={16} className="text-yellow-400" />
                          Dark Mode
                        </div>
                        <div className="text-sm text-yellow-300/60">Use dark theme throughout the application</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.system.darkMode}
                          onChange={(e) => handleSettingUpdate('system', 'darkMode', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-purple-600 peer-checked:to-yellow-500"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium flex items-center gap-2 text-yellow-300/80">
                          <RefreshCw size={16} className="text-yellow-400" />
                          Auto Sync
                        </div>
                        <div className="text-sm text-yellow-300/60">Automatically synchronize data with server</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.system.autoSync}
                          onChange={(e) => handleSettingUpdate('system', 'autoSync', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-purple-600 peer-checked:to-yellow-500"></div>
                      </label>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-purple-400/30">
                    <h4 className="font-medium mb-4 text-yellow-300/80">System Actions</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <button className="p-4 bg-gradient-to-r from-purple-600/20 to-yellow-500/20 border border-purple-400/50 rounded-xl hover:from-purple-600/30 hover:to-yellow-500/30 hover:border-purple-400/70 transition-all duration-300 flex items-center justify-center gap-2 text-white font-medium shadow-lg shadow-purple-500/20">
                        <RefreshCw size={18} className="text-yellow-400" />
                        Clear Cache
                      </button>
                      <button className="p-4 bg-gradient-to-r from-purple-600/20 to-yellow-500/20 border border-purple-400/50 rounded-xl hover:from-purple-600/30 hover:to-yellow-500/30 hover:border-purple-400/70 transition-all duration-300 flex items-center justify-center gap-2 text-white font-medium shadow-lg shadow-purple-500/20">
                        <Download size={18} className="text-yellow-400" />
                        Export Settings
                      </button>
                      <button className="p-4 bg-gradient-to-r from-purple-600/20 to-yellow-500/20 border border-purple-400/50 rounded-xl hover:from-purple-600/30 hover:to-yellow-500/30 hover:border-purple-400/70 transition-all duration-300 flex items-center justify-center gap-2 text-white font-medium shadow-lg shadow-purple-500/20">
                        <Upload size={18} className="text-yellow-400" />
                        Import Settings
                      </button>
                    </div>
                  </div>
                </div>
              </GlassCard>
            )}

            {activeTab === 'notifications' && (
              <GlassCard title="Notification Settings" icon={Bell}>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-4 text-yellow-300/80">Email Notifications</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-yellow-300/80">Email Alerts</div>
                          <div className="text-sm text-yellow-300/60">Receive important system alerts via email</div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settings.notifications.emailAlerts}
                            onChange={(e) => handleSettingUpdate('notifications', 'emailAlerts', e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-purple-600 peer-checked:to-yellow-500"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-yellow-300/80">Diagnostic Updates</div>
                          <div className="text-sm text-yellow-300/60">New diagnosis recommendations and updates</div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settings.notifications.diagnosticUpdates}
                            onChange={(e) => handleSettingUpdate('notifications', 'diagnosticUpdates', e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-purple-600 peer-checked:to-yellow-500"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-yellow-300/80">Weekly Reports</div>
                          <div className="text-sm text-yellow-300/60">Summary reports of your activity</div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settings.notifications.weeklyReports}
                            onChange={(e) => handleSettingUpdate('notifications', 'weeklyReports', e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-purple-600 peer-checked:to-yellow-500"></div>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-4 text-yellow-300/80">Push Notifications</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-yellow-300/80">Browser Notifications</div>
                          <div className="text-sm text-yellow-300/60">Real-time notifications in your browser</div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settings.notifications.pushNotifications}
                            onChange={(e) => handleSettingUpdate('notifications', 'pushNotifications', e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-purple-600 peer-checked:to-yellow-500"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            )}

            {activeTab === 'privacy' && (
              <GlassCard title="Privacy & Security" icon={Shield}>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-4 text-yellow-300/80">Data Privacy</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-yellow-300/80">Anonymous Data Sharing</div>
                          <div className="text-sm text-yellow-300/60">Help improve the platform with anonymous usage data</div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settings.privacy.dataSharing}
                            onChange={(e) => handleSettingUpdate('privacy', 'dataSharing', e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-purple-600 peer-checked:to-yellow-500"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-yellow-300/80">Analytics Tracking</div>
                          <div className="text-sm text-yellow-300/60">Allow analytics to improve user experience</div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settings.privacy.analytics}
                            onChange={(e) => handleSettingUpdate('privacy', 'analytics', e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-purple-600 peer-checked:to-yellow-500"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-gray-200">Crash Reports</div>
                          <div className="text-sm text-gray-400">Automatically send crash reports to help fix bugs</div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settings.privacy.crashReports}
                            onChange={(e) => handleSettingUpdate('privacy', 'crashReports', e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-yellow-300/80">Security Actions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <button className="p-5 bg-gradient-to-r from-purple-600/20 to-yellow-500/20 border border-purple-400/50 rounded-xl hover:from-purple-600/30 hover:to-yellow-500/30 hover:border-purple-400/70 transition-all duration-300 flex items-center gap-4 text-white shadow-lg shadow-purple-500/20">
                        <Key size={22} className="text-yellow-400" />
                        <div className="text-left">
                          <div className="font-semibold text-white">Change Password</div>
                          <div className="text-sm text-yellow-300/60">Update your account password</div>
                        </div>
                      </button>

                      <button className="p-5 bg-gradient-to-r from-purple-600/20 to-yellow-500/20 border border-purple-400/50 rounded-xl hover:from-purple-600/30 hover:to-yellow-500/30 hover:border-purple-400/70 transition-all duration-300 flex items-center gap-4 text-white shadow-lg shadow-purple-500/20">
                        <Download size={22} className="text-yellow-400" />
                        <div className="text-left">
                          <div className="font-semibold text-white">Export Data</div>
                          <div className="text-sm text-yellow-300/60">Download your personal data</div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </GlassCard>
            )}

            {activeTab === 'integration' && (
              <GlassCard title="Integration Settings" icon={Database}>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-4 flex items-center gap-2 text-yellow-300/80">
                      <Server size={20} className="text-yellow-400" />
                      FHIR Server Configuration
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2 text-yellow-300/80">FHIR Endpoint URL</label>
                        <input
                          type="url"
                          value={settings.integration.fhirEndpoint}
                          onChange={(e) => handleSettingUpdate('integration', 'fhirEndpoint', e.target.value)}
                          className="w-full p-3 bg-gray-900/90 border border-purple-400/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/20 focus:bg-gray-800/90"
                          placeholder="https://api.hl7.org/fhir"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2 text-yellow-300/80">API Key</label>
                        <div className="flex gap-2">
                          <input
                            type="password"
                            value={settings.integration.apiKey}
                            onChange={(e) => handleSettingUpdate('integration', 'apiKey', e.target.value)}
                            className="flex-1 p-3 bg-gray-900/90 border border-purple-400/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/20 focus:bg-gray-800/90"
                            placeholder="Enter API key"
                          />
                          <button className="px-4 py-3 bg-gradient-to-r from-purple-600/20 to-yellow-500/20 border border-purple-400/50 rounded-lg text-white hover:from-purple-600/30 hover:to-yellow-500/30 hover:border-purple-400/70 transition-all duration-300 shadow-lg shadow-purple-500/20">
                            Test
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2 text-yellow-300/80">Request Timeout (seconds)</label>
                          <input
                            type="number"
                            value={settings.integration.timeout}
                            onChange={(e) => handleSettingUpdate('integration', 'timeout', parseInt(e.target.value))}
                            className="w-full p-3 bg-gray-900/90 border border-purple-400/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/20 focus:bg-gray-800/90"
                            min="10"
                            max="300"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium mb-2 text-yellow-300/80">Retry Attempts</label>
                          <input
                            type="number"
                            value={settings.integration.retryAttempts}
                            onChange={(e) => handleSettingUpdate('integration', 'retryAttempts', parseInt(e.target.value))}
                            className="w-full p-3 bg-gray-900/90 border border-purple-400/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/20 focus:bg-gray-800/90"
                            min="1"
                            max="10"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
                    <div className="flex items-start gap-3">
                      <Zap size={20} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-cyan-400 mb-1">Integration Status</h4>
                        <p className="text-sm text-cyan-300">FHIR server connection is active and healthy</p>
                        <div className="mt-2 flex items-center gap-4 text-xs text-cyan-400">
                          <span>Last sync: 2 minutes ago</span>
                          <span>Response time: 245ms</span>
                          <span>Status: Online</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-4 text-gray-200">Quick Actions</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <button className="p-5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/50 rounded-xl hover:from-cyan-500/30 hover:to-blue-500/30 hover:border-cyan-400/70 transition-all duration-300 flex items-center gap-4 text-white shadow-lg shadow-cyan-500/20">
                        <RefreshCw size={22} className="text-cyan-400" />
                        <div className="text-left">
                          <div className="font-semibold text-white">Test Connection</div>
                          <div className="text-sm text-gray-300">Verify FHIR server connectivity</div>
                        </div>
                      </button>

                      <button className="p-5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/50 rounded-xl hover:from-cyan-500/30 hover:to-blue-500/30 hover:border-cyan-400/70 transition-all duration-300 flex items-center gap-4 text-white shadow-lg shadow-cyan-500/20">
                        <Download size={22} className="text-cyan-400" />
                        <div className="text-left">
                          <div className="font-semibold text-white">Download Logs</div>
                          <div className="text-sm text-gray-300">Export integration logs</div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </GlassCard>
            )}

            {/* Save Button */}
            <div className="mt-6">
              <button
                onClick={saveSettings}
                className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 border border-cyan-400/70 rounded-xl text-white hover:from-cyan-500/40 hover:to-blue-500/40 hover:border-cyan-400 transition-all duration-300 flex items-center gap-3 justify-center shadow-lg shadow-cyan-500/30 font-semibold text-lg"
              >
                <Save size={22} />
                Save Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}