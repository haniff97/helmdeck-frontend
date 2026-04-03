import type { Deployment } from '../api';
import { StatusBadge } from './StatusBadge';

interface Props {
  deployments: Deployment[];
  onSelect: (d: Deployment) => void;
}

export function DeploymentTable({ deployments, onSelect }: Props) {
  return (
    <div className="overflow-x-auto rounded-xl border border-white/5 bg-white/5 backdrop-blur-md">
      <table className="min-w-full divide-y divide-white/5 text-sm">
        <thead className="bg-white/5">
          <tr>
            <th className="px-5 py-4 text-left font-semibold text-gray-400 uppercase tracking-wider text-xs">App</th>
            <th className="px-5 py-4 text-left font-semibold text-gray-400 uppercase tracking-wider text-xs">Commit</th>
            <th className="px-5 py-4 text-left font-semibold text-gray-400 uppercase tracking-wider text-xs">Author</th>
            <th className="px-5 py-4 text-left font-semibold text-gray-400 uppercase tracking-wider text-xs">Status</th>
            <th className="px-5 py-4 text-left font-semibold text-gray-400 uppercase tracking-wider text-xs">Duration</th>
            <th className="px-5 py-4 text-left font-semibold text-gray-400 uppercase tracking-wider text-xs">Time</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {deployments.length === 0 && (
            <tr>
              <td colSpan={6} className="px-5 py-12 text-center text-gray-500">
                No deployments yet
              </td>
            </tr>
          )}
          {deployments.map(d => (
            <tr
              key={d.id}
              onClick={() => onSelect(d)}
              className="cursor-pointer hover:bg-white/5 transition-colors duration-200"
            >
              <td className="px-5 py-4 font-medium text-gray-200">
                {d.app?.name ?? d.appId.slice(0, 8)}
              </td>
              <td className="px-5 py-4 font-mono text-gray-400">
                <span className="text-gray-300 pointer-events-none" title={d.commitMsg ?? ''}>
                  {d.commitSha.slice(0, 7)}
                </span>
                {d.commitMsg && (
                  <span className="ml-3 text-gray-500 font-sans truncate max-w-xs hidden md:inline-block align-middle">
                    {d.commitMsg}
                  </span>
                )}
              </td>
              <td className="px-5 py-4 text-gray-400">{d.commitAuthor ?? '—'}</td>
              <td className="px-5 py-4"><StatusBadge status={d.status} /></td>
              <td className="px-5 py-4 text-gray-400">
                {d.duration ? `${(d.duration / 1000).toFixed(1)}s` : '—'}
              </td>
              <td className="px-5 py-4 text-gray-500">
                {new Date(d.createdAt).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
