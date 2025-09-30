import { useState, useEffect } from 'react';
import { Database, Users, TrendingUp, Activity, Search, Plus, BarChart3, Copy, Eye, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import StatCard from '../components/StatCard';
import GlassCard from '../components/GlassCard';
import { MOCK_ANALYTICS, MOCK_RECENT_ACTIVITY } from '../data/mockData';

export default function Dashboard() {
  const navigate = useNavigate();
  const [recentActivity, setRecentActivity] = useState([]);
  const [copiedCode, setCopiedCode] = useState(null);

  useEffect(() => {
    // Simulate loading recent activity
    setRecentActivity(MOCK_RECENT_ACTIVITY.slice(0, 8));
  }, []);

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const quickActions = [
    {
      title: 'Search Codes',
      description: 'Find NAMASTE, ICD-11 codes',
      icon: Search,
      borderColor: 'border-purple-500',
      action: () => navigate('/search')
    },
    {
      title: 'Add Diagnosis',
      description: 'Record new patient diagnosis',
      icon: Plus,
      borderColor: 'border-cyan-500',
      action: () => navigate('/diagnosis')
    },
    {
      title: 'View Analytics',
      description: 'Diagnosis trends & insights',
      icon: BarChart3,
      borderColor: 'border-emerald-500',
      action: () => navigate('/analytics')
    }
  ];

  const getActivityIcon = (iconName) => {
    const icons = {
      FileText: <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center"><Database size={16} className="text-blue-400" /></div>,
      ArrowLeftRight: <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center"><TrendingUp size={16} className="text-purple-400" /></div>,
      Package: <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center"><Activity size={16} className="text-green-400" /></div>,
      UserPlus: <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center"><Users size={16} className="text-cyan-400" /></div>,
      Pill: <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center"><Plus size={16} className="text-orange-400" /></div>,
      RefreshCw: <div className="w-8 h-8 bg-indigo-500/20 rounded-lg flex items-center justify-center"><Activity size={16} className="text-indigo-400" /></div>,
      Edit: <div className="w-8 h-8 bg-yellow-500/20 rounded-lg flex items-center justify-center"><Database size={16} className="text-yellow-400" /></div>,
      BarChart3: <div className="w-8 h-8 bg-pink-500/20 rounded-lg flex items-center justify-center"><BarChart3 size={16} className="text-pink-400" /></div>
    };
    return icons[iconName] || icons.FileText;
  };

  return (
    <div className="pt-20 p-6 min-h-screen">
      <div className="container mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-gray-400">Welcome back, Dr. Amit Shah</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total NAMASTE Codes"
            value={MOCK_ANALYTICS.totalCodes}
            change="+12%"
            trend="up"
            icon={Database}
          />
          <StatCard
            title="ICD-11 TM2 Mappings"
            value={MOCK_ANALYTICS.totalMappings}
            change="+8%"
            trend="up"
            icon={TrendingUp}
          />
          <StatCard
            title="Active Patients"
            value={MOCK_ANALYTICS.activePatients}
            change="+15%"
            trend="up"
            icon={Users}
          />
          <StatCard
            title="System Uptime"
            value={MOCK_ANALYTICS.systemUptime}
            change=""
            trend="up"
            icon={Activity}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <GlassCard title="Recent Activity">
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center gap-4 p-4 rounded-lg bg-white/5 border border-white/10 hover:border-accent-cyan/50 transition-all duration-300">
                    {getActivityIcon(activity.icon)}
                    <div className="flex-1">
                      <div className="text-white font-medium mb-1">{activity.action}</div>
                      <div className="text-gray-400 text-sm mb-2">
                        {activity.patient && `Patient: ${activity.patient}`}
                        {activity.code && ` • Code: ${activity.code}`}
                        {activity.from && activity.to && `${activity.from} → ${activity.to}`}
                        {activity.confidence && ` • Confidence: ${activity.confidence}`}
                        {activity.bundleId && `Bundle: ${activity.bundleId}`}
                        {activity.medicine && `Medicine: ${activity.medicine}`}
                        {activity.records && `Records: ${activity.records}`}
                        {activity.report && `Report: ${activity.report}`}
                      </div>
                      {/* Action Buttons */}
                      <div className="flex items-center gap-2">
                        {activity.code && (
                          <button
                            onClick={() => copyToClipboard(activity.code)}
                            className="flex items-center gap-1 px-3 py-1 rounded-md bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs hover:bg-blue-500/30 transition-colors"
                          >
                            <Copy size={12} />
                            {copiedCode === activity.code ? 'Copied!' : 'Copy Code'}
                          </button>
                        )}
                        <button className="flex items-center gap-1 px-3 py-1 rounded-md bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs hover:bg-purple-500/30 transition-colors">
                          <Eye size={12} />
                          View Details
                        </button>
                      </div>
                    </div>
                    <div className="text-gray-500 text-sm">{activity.timestamp}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-center">
                <button 
                  onClick={() => navigate('/analytics')}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-cyan/20 border-2 border-accent-cyan text-accent-cyan hover:bg-accent-cyan/30 transition-colors"
                >
                  <ExternalLink size={16} />
                  View All Activity
                </button>
                <span className="text-gray-400 text-sm">Showing {recentActivity.length} recent activities</span>
              </div>
            </GlassCard>
          </div>

          {/* Quick Actions & System Status */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <GlassCard title="Quick Actions">
              <div className="space-y-3">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={action.action}
                    className={`w-full p-4 rounded-lg bg-white/5 border-2 ${action.borderColor} hover:bg-white/10 transition-all duration-300 text-white`}
                  >
                    <div className="flex items-center gap-3">
                      <action.icon size={20} className="text-white" />
                      <div className="text-left">
                        <div className="text-white font-medium">{action.title}</div>
                        <div className="text-gray-300 text-sm">{action.description}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </GlassCard>

            {/* System Integration Status */}
            <GlassCard title="System Integration Status">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">NAMASTE Database</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span className="text-emerald-400 text-sm">Connected</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">WHO ICD-11 API</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span className="text-emerald-400 text-sm">Connected</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">FHIR Server</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span className="text-emerald-400 text-sm">Connected</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Last Sync</span>
                    <span className="text-gray-400 text-sm">Just now</span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}