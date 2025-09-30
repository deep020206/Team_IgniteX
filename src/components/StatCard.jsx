import { useEffect, useState } from 'react';

export default function StatCard({ title, value, change, trend, icon: Icon, animate = true }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!animate) {
      setCount(value);
      return;
    }

    let start = 0;
    const end = typeof value === 'string' ? parseInt(value.replace(/[^\d]/g, '')) : value;
    const duration = 1000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value, animate]);

  const formatValue = (val) => {
    if (typeof value === 'string' && value.includes('%')) {
      return `${val}%`;
    }
    return val.toLocaleString();
  };

  return (
    <div className="glass-card p-6 rounded-xl transition-all hover:transform hover:scale-105">
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-lg bg-accent-cyan/20">
          <Icon className="text-accent-cyan" size={24} />
        </div>
        {change && (
          <span className={`text-sm font-medium ${trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
            {change}
          </span>
        )}
      </div>
      <div className="text-3xl font-bold mb-1 animate-count-up">
        {formatValue(count)}
      </div>
      <div className="text-gray-400 text-sm">{title}</div>
    </div>
  );
}