type Status = 'PENDING' | 'RUNNING' | 'DEPLOYED' | 'FAILED' | 'ROLLED_BACK';

export function StatusBadge({ status }: { status: Status }) {
  const styles: Record<Status, { bg: string, text: string, border: string, dot: string }> = {
    PENDING: { bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'border-yellow-500/20', dot: 'bg-yellow-400' },
    RUNNING: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20', dot: 'bg-blue-400 animate-pulse' },
    DEPLOYED: { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/20', dot: 'bg-green-400' },
    FAILED: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/20', dot: 'bg-red-400' },
    ROLLED_BACK: { bg: 'bg-gray-500/10', text: 'text-gray-400', border: 'border-white/10', dot: 'bg-gray-400' },
  };

  const style = styles[status];

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border backdrop-blur-sm ${style.bg} ${style.text} ${style.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {status}
    </span>
  );
}
