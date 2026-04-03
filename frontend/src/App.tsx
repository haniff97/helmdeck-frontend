import { useState } from 'react';
import { useDeployments } from './hooks/useDeployments';
import { DeploymentTable } from './components/DeploymentTable';
import { LogModal } from './components/LogModal';
import type { Deployment } from './api';
import { Gauge, CheckCircle2, XCircle, Loader2, RefreshCw, Server, Activity } from 'lucide-react';

export default function App() {
  const { deployments, loading, error, refresh } = useDeployments();
  const [selected, setSelected] = useState<Deployment | null>(null);

  const stats = {
    total: deployments.length,
    deployed: deployments.filter(d => d.status === 'DEPLOYED').length,
    failed: deployments.filter(d => d.status === 'FAILED').length,
    running: deployments.filter(d => d.status === 'RUNNING').length,
  };

  return (
    <div className="min-h-screen bg-[#050505] text-gray-100 selection:bg-purple-500/30 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />

      <header className="sticky top-0 z-40 bg-black/50 backdrop-blur-xl border-b border-white/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
              <Server className="text-white w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">HelmDeck</h1>
            </div>
          </div>
          <button
            onClick={refresh}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all duration-300 text-gray-300 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 relative z-10">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-5 hover:-translate-y-1 transition-transform duration-300 shadow-xl shadow-black/50 flex flex-col justify-between">
            <div className="flex items-center gap-2 text-gray-400 mb-3">
              <Gauge size={18} />
              <p className="text-sm font-medium">Total Commits</p>
            </div>
            <p className="text-4xl font-bold text-white">{stats.total}</p>
          </div>
          <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-5 hover:-translate-y-1 transition-transform duration-300 shadow-xl shadow-black/50 flex flex-col justify-between group">
            <div className="flex items-center gap-2 text-green-400/80 mb-3">
              <CheckCircle2 size={18} />
              <p className="text-sm font-medium">Successful</p>
            </div>
            <p className="text-4xl font-bold text-green-400 group-hover:text-green-300 transition-colors">{stats.deployed}</p>
          </div>
          <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-5 hover:-translate-y-1 transition-transform duration-300 shadow-xl shadow-black/50 flex flex-col justify-between group">
            <div className="flex items-center gap-2 text-red-400/80 mb-3">
              <XCircle size={18} />
              <p className="text-sm font-medium">Failed Apps</p>
            </div>
            <p className="text-4xl font-bold text-red-400 group-hover:text-red-300 transition-colors">{stats.failed}</p>
          </div>
          <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-5 hover:-translate-y-1 transition-transform duration-300 shadow-xl shadow-black/50 flex flex-col justify-between group relative overflow-hidden">
             {stats.running > 0 && <div className="absolute inset-0 bg-blue-500/10 animate-pulse" />}
            <div className="flex items-center gap-2 text-blue-400/80 mb-3 relative">
              <Loader2 size={18} className={stats.running > 0 ? "animate-spin" : ""} />
              <p className="text-sm font-medium">In Progress</p>
            </div>
            <p className="text-4xl font-bold text-blue-400 group-hover:text-blue-300 transition-colors relative">{stats.running}</p>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 xl:p-8 shadow-2xl shadow-black/50">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg border border-purple-500/20">
              <Activity size={20} />
            </div>
            <h2 className="text-lg font-semibold text-gray-100">
              Deployment History
            </h2>
          </div>
          
          {loading && deployments.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-gray-500 gap-4">
               <Loader2 className="animate-spin" size={32} />
               <p>Loading registry...</p>
            </div>
          )}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-4 rounded-xl text-center">
               {error}
            </div>
          )}
          {(!loading || deployments.length > 0) && !error && (
            <DeploymentTable
              deployments={deployments}
              onSelect={setSelected}
            />
          )}
        </div>
      </main>

      {selected && (
        <LogModal
          deployment={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
