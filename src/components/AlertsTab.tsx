import React from 'react';
import { Alert } from '../types';
import { 
  AlertTriangle, 
  Calendar, 
  CheckCircle, 
  Info, 
  BellRing,
  X,
  CreditCard,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AlertsTabProps {
  alerts: Alert[];
  onSetTab: (tab: 'Home' | 'Categories' | 'Alerts' | 'Settings') => void;
  onMarkAllAsRead: () => void;
  onDismissAlert: (id: string) => void;
  onActionClick?: (alert: Alert) => void;
}

export default function AlertsTab({ 
  alerts, 
  onSetTab, 
  onMarkAllAsRead, 
  onDismissAlert,
  onActionClick
}: AlertsTabProps) {

  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-brand-error" />;
      case 'reminder':
        return <Calendar className="w-5 h-5 text-amber-400" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-emerald-400" />;
      case 'info':
        return <Info className="w-5 h-5 text-indigo-400" />;
      default:
        return <BellRing className="w-5 h-5 text-brand-on-secondary-container" />;
    }
  };

  const getAlertColors = (type: Alert['type'], isRead: boolean) => {
    const base = isRead ? 'opacity-65' : 'opacity-100';
    switch (type) {
      case 'warning':
        return `${base} bg-brand-error-container/10 border-l-4 border-l-brand-error border-y border-r border-white/5`;
      case 'reminder':
        return `${base} bg-amber-500/[0.04] border-l-4 border-l-amber-500 border-y border-r border-white/5`;
      case 'success':
        return `${base} bg-emerald-500/[0.04] border-l-4 border-l-emerald-500 border-y border-r border-white/5`;
      case 'info':
        return `${base} bg-indigo-500/[0.04] border-l-4 border-l-indigo-500 border-y border-r border-white/5`;
      default:
        return `${base} bg-[#121214] border border-white/10`;
    }
  };

  const getIconBgColor = (type: Alert['type']) => {
    switch (type) {
      case 'warning':
        return 'bg-brand-error-container/20';
      case 'reminder':
        return 'bg-amber-500/10';
      case 'success':
        return 'bg-emerald-500/10';
      case 'info':
        return 'bg-indigo-500/10';
      default:
        return 'bg-white/5';
    }
  };

  return (
    <div className="flex flex-col space-y-md pb-24">
      {/* Title block */}
      <div className="flex justify-between items-baseline pt-1">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-brand-primary">Alerts</h2>
          <p className="text-sm text-white/45 mt-1">
            Stay on top of your financial health.
          </p>
        </div>
        
        {alerts.some(a => !a.read) && (
          <button 
            onClick={onMarkAllAsRead}
            className="text-xs font-semibold text-brand-on-secondary-container underline hover:text-indigo-400 bg-transparent border-none cursor-pointer focus:outline-none"
          >
            Mark all as read
          </button>
        )}
      </div>

      {/* Alerts list */}
      <div className="space-y-4 pt-3">
        <AnimatePresence initial={false}>
          {alerts.map((alert) => (
            <motion.div 
              key={alert.id}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -5 }}
              className={`rounded-[1.75rem] p-5 relative transition-all ${getAlertColors(alert.type, alert.read)}`}
            >
              {/* Dismiss X Action */}
              <button 
                onClick={() => onDismissAlert(alert.id)}
                className="absolute top-4 right-4 text-white/30 hover:text-white p-1 rounded-full hover:bg-white/5 cursor-pointer"
                title="Dismiss Alert"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex gap-4">
                {/* Left Circular Icon Slot */}
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${getIconBgColor(alert.type)}`}>
                  {getAlertIcon(alert.type)}
                </div>

                {/* Right text layout block */}
                <div className="space-y-2 pr-4 flex-1">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-sm font-bold text-white pr-2">
                      {alert.title}
                    </h3>
                    <span className="text-xs text-white/35 font-mono whitespace-nowrap">
                      {alert.time}
                    </span>
                  </div>

                  <p className="text-sm text-white/60 leading-relaxed">
                    {alert.description}
                  </p>

                  {/* Progressive indicator specifically for scheduled alerts (Rent) */}
                  {alert.type === 'reminder' && (
                    <div className="pt-2">
                      <div className="w-full h-1.5 bg-black border border-white/5 rounded-full overflow-hidden">
                        <div className="w-4/5 h-full bg-amber-500 rounded-full" />
                      </div>
                    </div>
                  )}

                  {/* Context action buttons: e.g. "Review Budget" or Custom Action */}
                  {alert.actionLabel && (
                    <div className="pt-2">
                      <button 
                        onClick={() => {
                          if (onActionClick) {
                            onActionClick(alert);
                          } else if (alert.actionTab) {
                            onSetTab(alert.actionTab as any);
                          }
                        }}
                        className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-brand-secondary text-white text-xs font-semibold hover:bg-brand-secondary/85 active:scale-95 transition-all text-center border-0 shadow-sm cursor-pointer"
                      >
                        {alert.actionLabel}
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {alerts.length === 0 && (
          <div className="py-16 text-center text-white/35">
            <BellRing className="w-12 h-12 mx-auto text-white/20 mb-4" />
            <span className="text-base font-semibold block text-white/80">All caught up!</span>
            <span className="text-xs text-white/40 block mt-1">No active alerts at this time. Great job managing your cash!</span>
          </div>
        )}
      </div>
    </div>
  );
}
