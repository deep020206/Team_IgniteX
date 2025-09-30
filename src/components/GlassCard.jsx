export default function GlassCard({ 
  title, 
  icon: Icon, 
  action, 
  hoverable = true, 
  className = "", 
  children 
}) {
  return (
    <div 
      className={`
        glass-card rounded-xl p-6 border-2 border-white/10 bg-white/5 backdrop-blur-lg
        ${hoverable ? 'transition-all duration-300 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10' : ''} 
        ${className}
      `}
    >
      {(title || Icon || action) && (
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            {Icon && (
              <div className="p-2 rounded-lg bg-accent-cyan/10">
                <Icon className="text-accent-cyan" size={20} />
              </div>
            )}
            {title && <h3 className="text-lg font-semibold text-white">{title}</h3>}
          </div>
          {action && action}
        </div>
      )}
      {children}
    </div>
  );
}