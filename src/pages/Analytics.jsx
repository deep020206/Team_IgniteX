import { useState, useEffect } from 'react';
import GlassCard from '../components/GlassCard';
import StatCard from '../components/StatCard';
import { BarChart3, TrendingUp, Users, Database, Calendar, Filter, Download, RefreshCw, Activity, Clock, Target } from 'lucide-react';
import { MOCK_ANALYTICS } from '../data/mockData';

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('diagnoses');
  const [analytics, setAnalytics] = useState(MOCK_ANALYTICS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setAnalytics(MOCK_ANALYTICS);
      setLoading(false);
    }, 500);
  }, [timeRange]);

  const timeRanges = [
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' }
  ];

  if (loading) {
    return (
      <div className="pt-20 p-6 min-h-screen">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Analytics</h1>
            <p className="text-gray-400">Diagnosis trends and system insights</p>
          </div>
          <div className="text-center py-20">
            <div className="w-12 h-12 border-2 border-primary-blue/30 border-t-primary-blue rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-400">Loading analytics data...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!analytics) return null;

  return (
    <div className="pt-20 p-6 min-h-screen">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">Analytics Dashboard</h1>
            <p className="text-gray-400">Comprehensive insights into diagnosis patterns and system usage</p>
          </div>
          <div className="flex gap-4">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-primary-blue/50"
            >
              {timeRanges.map((range) => (
                <option key={range.value} value={range.value} className="bg-gray-900">
                  {range.label}
                </option>
              ))}
            </select>
            <button className="px-4 py-2 bg-primary-blue/20 border border-primary-blue/30 rounded-lg text-primary-blue hover:bg-primary-blue/30 transition-colors flex items-center gap-2">
              <Download size={16} />
              Export
            </button>
            <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors flex items-center gap-2">
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Diagnoses"
            value={analytics?.totalDiagnoses?.toLocaleString() || '0'}
            change={analytics?.diagnosisGrowth || 0}
            icon={Activity}
            color="bg-blue-500"
          />
          <StatCard
            title="Active Patients"
            value={analytics?.activePatients?.toLocaleString() || '0'}
            change={analytics?.patientsGrowth || 0}
            icon={Users}
            color="bg-green-500"
          />
          <StatCard
            title="Code Translations"
            value={analytics?.totalMappings?.toLocaleString() || '0'}
            change={analytics?.mappingsGrowth || 0}
            icon={Database}
            color="bg-purple-500"
          />
          <StatCard
            title="System Uptime"
            value={analytics?.systemUptime || '0%'}
            change={0}
            icon={Target}
            color="bg-emerald-500"
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Main Charts */}
          <div className="xl:col-span-2 space-y-6">
            {/* Diagnosis Trends */}
            <GlassCard title="Diagnosis Trends" icon={BarChart3}>
              <div className="space-y-4">
                <div className="flex gap-4 mb-6">
                  {['diagnoses', 'patients', 'translations'].map((metric) => (
                    <button
                      key={metric}
                      onClick={() => setSelectedMetric(metric)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        selectedMetric === metric
                          ? 'bg-primary-blue text-white'
                          : 'bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      {metric.charAt(0).toUpperCase() + metric.slice(1)}
                    </button>
                  ))}
                </div>
                {/* Chart Simulation */}
                <div className="h-64 bg-white/5 rounded-lg p-4 flex items-end justify-between">
                  {(analytics?.chartData?.[selectedMetric] || Array(7).fill(0)).map((value, index) => (
                    <div key={index} className="flex flex-col items-center gap-2">
                      <div
                        className="bg-primary-blue rounded-t-lg w-8 transition-all duration-300"
                        style={{ height: `${(value / Math.max(...(analytics?.chartData?.[selectedMetric] || [1]))) * 200}px` }}
                      ></div>
                      <span className="text-xs text-gray-400">
                        {new Date(Date.now() - (6 - index) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { weekday: 'short' })}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>

            {/* System Distribution */}
            <GlassCard title="Medical System Distribution" icon={Database}>
              <div className="space-y-4">
                {analytics?.codeSystemUsage?.map((system) => (
                  <div key={system.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{system.name}</span>
                      <span className="text-gray-400">{system.value}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div
                        className="h-2 rounded-full transition-all duration-500"
                        style={{ width: `${system.value}%`, backgroundColor: system.color }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Side Stats */}
          <div className="space-y-6">
            {/* Top Diagnoses */}
            <GlassCard title="Most Common Diagnoses" icon={TrendingUp}>
              <div className="space-y-4">
                {analytics?.topDiagnoses?.map((diagnosis, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                      <span>{diagnosis.name}</span>
                      <span className="text-xs text-gray-400">({diagnosis.system})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>{diagnosis.count}</span>
                      <span className={`text-xs ${diagnosis.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                        {diagnosis.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Geographic Distribution */}
            <GlassCard title="Geographic Distribution" icon={Target}>
              <div className="space-y-4">
                {analytics?.geographicDistribution?.map((location, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <span>{location.state}</span>
                    <span className="text-gray-400">{location.patients} patients</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Mapping Success Rate */}
            <GlassCard title="Mapping Success Rate" icon={Activity}>
              <div className="space-y-4">
                {analytics?.mappingSuccessRate?.map((rate, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <span className="text-sm text-gray-400 w-12">{rate.month}</span>
                    <div className="flex-1 bg-white/10 rounded-full h-2">
                      <div
                        className="h-2 bg-green-500 rounded-full transition-all duration-500"
                        style={{ width: `${rate.rate}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{rate.rate}%</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}