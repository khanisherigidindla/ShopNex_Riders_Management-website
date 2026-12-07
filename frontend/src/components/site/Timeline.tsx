import React from 'react';
import { Check, Clock, AlertCircle } from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';

const STAGES = [
  { key: 'New Application', en: 'New Application', te: 'కొత్త దరఖాస్తు' },
  { key: 'Contacted', en: 'Contacted by Team', te: 'బృందం సంప్రదించింది' },
  { key: 'Documents Pending', en: 'Documents Verification', te: 'పత్రాల పరిశీలన' },
  { key: 'Platform Verification', en: 'Hub Verification', te: 'హబ్ ధృవీకరణ' },
  { key: 'Activated', en: 'Activated & Ready to Deliver', te: 'యాక్టివేషన్ పూర్తయింది' },
];

interface TimelineProps {
  currentStatus: string;
  history?: any[];
}

export const Timeline: React.FC<TimelineProps> = ({ currentStatus, history = [] }) => {
  const { lang } = useTranslation();

  // Find index of current stage
  const isClosed = currentStatus.toLowerCase().includes('closed');
  let activeIndex = STAGES.findIndex((s) => s.key.toLowerCase() === currentStatus.toLowerCase());
  if (activeIndex === -1) {
    if (currentStatus === 'New') activeIndex = 0;
    else if (isClosed) activeIndex = 1;
    else activeIndex = 0;
  }

  return (
    <div className="w-full py-4">
      {/* Closed warning alert if rejected/closed */}
      {isClosed && (
        <div className="mb-6 p-4 rounded-2xl bg-danger/10 border border-danger/20 text-danger text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <h5 className="font-bold">Application Status: Closed / Not Proceeding</h5>
            <p className="text-xs text-danger/80 mt-0.5">
              This application has been closed. You may apply again for another area or contact ShopNex support.
            </p>
          </div>
        </div>
      )}

      {/* Horizontal Steps on md+ screens */}
      <div className="hidden md:flex items-center justify-between relative">
        <div className="absolute top-5 left-6 right-6 h-1 bg-black/10 -z-10 rounded-full">
          <div
            className="h-full bg-brand transition-all duration-500 rounded-full"
            style={{
              width: `${(activeIndex / (STAGES.length - 1)) * 100}%`,
            }}
          />
        </div>

        {STAGES.map((stage, idx) => {
          const isDone = idx < activeIndex;
          const isCurrent = idx === activeIndex && !isClosed;
          const label = lang === 'te' ? stage.te : stage.en;

          return (
            <div key={stage.key} className="flex flex-col items-center max-w-[130px] text-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                  isDone
                    ? 'bg-brand text-white shadow-soft'
                    : isCurrent
                    ? 'bg-accent text-white ring-4 ring-accent/30 shadow-glow animate-pulse'
                    : 'bg-white text-ink-muted border-2 border-black/10'
                }`}
              >
                {isDone ? <Check className="w-5 h-5 stroke-[3]" /> : idx + 1}
              </div>
              <span
                className={`text-xs mt-2.5 font-medium leading-tight ${
                  isCurrent ? 'text-accent font-bold' : isDone ? 'text-brand font-semibold' : 'text-ink-muted'
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Vertical Steps on Mobile (< 768px) */}
      <div className="md:hidden space-y-4">
        {STAGES.map((stage, idx) => {
          const isDone = idx < activeIndex;
          const isCurrent = idx === activeIndex && !isClosed;
          const label = lang === 'te' ? stage.te : stage.en;

          return (
            <div key={stage.key} className="flex items-start gap-3 relative">
              {idx < STAGES.length - 1 && (
                <div
                  className={`absolute top-8 left-4 w-0.5 h-8 -z-10 ${
                    idx < activeIndex ? 'bg-brand' : 'bg-black/10'
                  }`}
                />
              )}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 transition-all ${
                  isDone
                    ? 'bg-brand text-white'
                    : isCurrent
                    ? 'bg-accent text-white ring-4 ring-accent/20'
                    : 'bg-white text-ink-muted border border-black/15'
                }`}
              >
                {isDone ? <Check className="w-4 h-4" /> : idx + 1}
              </div>
              <div className="pt-1">
                <span
                  className={`text-sm block ${
                    isCurrent ? 'text-accent font-bold' : isDone ? 'text-brand font-semibold' : 'text-ink-muted'
                  }`}
                >
                  {label}
                </span>
                {isCurrent && (
                  <span className="text-[11px] text-ink-muted flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3 text-accent" />
                    <span>Current Active Stage</span>
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Status History Notes Log */}
      {history.length > 0 && (
        <div className="mt-8 pt-6 border-t border-black/10">
          <h6 className="text-xs uppercase tracking-wider font-bold text-ink-muted mb-3">
            Status Updates History
          </h6>
          <div className="space-y-2.5">
            {history.map((hist, i) => (
              <div key={hist.id || i} className="p-3 rounded-xl bg-canvas border border-black/5 text-xs">
                <div className="flex items-center justify-between text-ink-muted mb-1">
                  <span className="font-semibold text-brand">{hist.to_status}</span>
                  <span>{new Date(hist.created_at).toLocaleDateString()}</span>
                </div>
                {hist.note && <p className="text-ink">{hist.note}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
