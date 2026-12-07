import React from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import { CheckCircle2, Clock, XCircle, AlertCircle } from 'lucide-react';

interface StatusPillProps {
  status: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const StatusPill: React.FC<StatusPillProps> = ({ status, size = 'md', className = '' }) => {
  const { lang, t } = useTranslation();

  let colorClasses = 'bg-ink/10 text-ink border-ink/20';
  let Icon = Clock;
  let label = status;

  switch (status.toLowerCase()) {
    case 'open':
      colorClasses = 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-400';
      Icon = CheckCircle2;
      label = t.openBadge;
      break;

    case 'paused':
      colorClasses = 'bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-950/40 dark:text-amber-400';
      Icon = AlertCircle;
      label = t.pausedBadge;
      break;

    case 'closed':
    case 'closed-not proceeding':
    case 'rejected':
      colorClasses = 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-950/40 dark:text-rose-400';
      Icon = XCircle;
      label = status.toLowerCase() === 'closed' ? t.closedBadge : (lang === 'te' ? 'మూసివేయబడింది' : status);
      break;

    case 'activated':
    case 'approved':
      colorClasses = 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-400';
      Icon = CheckCircle2;
      label = lang === 'te' ? 'యాక్టివేట్ చేయబడింది' : status;
      break;

    case 'new application':
    case 'new':
      colorClasses = 'bg-purple-50 text-brand border-purple-200 dark:bg-purple-950/40 dark:text-brand-dark';
      Icon = Clock;
      label = lang === 'te' ? 'కొత్త దరఖాస్తు' : status;
      break;

    case 'contacted':
      colorClasses = 'bg-sky-50 text-sky-700 border-sky-300 dark:bg-sky-950/40 dark:text-sky-400';
      Icon = Clock;
      label = lang === 'te' ? 'సంప్రదించారు' : status;
      break;

    case 'documents pending':
      colorClasses = 'bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-950/40 dark:text-amber-400';
      Icon = AlertCircle;
      label = lang === 'te' ? 'పత్రాలు పెండింగ్' : status;
      break;

    case 'platform verification':
      colorClasses = 'bg-blue-50 text-blue-700 border-blue-300 dark:bg-blue-950/40 dark:text-blue-400';
      Icon = Clock;
      label = lang === 'te' ? 'ధృవీకరణలో ఉంది' : status;
      break;

    default:
      colorClasses = 'bg-gray-100 text-gray-700 border-gray-300';
      Icon = Clock;
      label = status;
  }

  const sizeClasses =
    size === 'sm'
      ? 'text-[11px] px-2 py-0.5 gap-1'
      : size === 'lg'
      ? 'text-sm px-3.5 py-1.5 gap-2'
      : 'text-xs px-2.5 py-1 gap-1.5';

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full border shadow-2xs ${sizeClasses} ${colorClasses} ${className}`}
    >
      <Icon className={size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-4 h-4' : 'w-3.5 h-3.5'} />
      <span>{label}</span>
    </span>
  );
};
