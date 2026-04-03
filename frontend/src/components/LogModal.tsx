import type { Deployment } from '../api';
import { StatusBadge } from './StatusBadge';
import { X, Terminal } from 'lucide-react';

interface Props {
  deployment: Deployment;
  onClose: () => void;
}

export function LogModal({ deployment, onClose }: Props) {
  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity"
      onClick={onClose}
    >
      <div
        className="bg-[#0a0a0a] border border-white/10 rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl shadow-purple-500/5 ring-1 ring-white/5"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-white/5">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/5 text-gray-400 border border-white/5">
              <Terminal size={16} />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm text-gray-300 tracking-wide">
                  {deployment.commitSha.slice(0, 7)}
                </span>
                <StatusBadge status={deployment.status} />
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-300 hover:bg-white/5 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-5 overflow-y-auto flex-1">
          {deployment.commitMsg && (
            <div className="mb-4 text-sm text-gray-400 flex items-start gap-2 bg-white/5 p-3 rounded-lg border border-white/5">
              <span className="font-medium text-gray-300">Message:</span> {deployment.commitMsg}
            </div>
          )}
          {deployment.logs ? (
            <div className="relative group">
              <pre className="bg-black/50 text-green-400/90 font-mono p-5 rounded-xl text-[13px] leading-relaxed overflow-x-auto whitespace-pre-wrap border border-white/5 shadow-inner">
                {deployment.logs}
              </pre>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-gray-500 gap-3 border border-dashed border-white/10 rounded-xl">
              <Terminal size={24} className="opacity-50" />
              <p className="text-sm">No logs available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
