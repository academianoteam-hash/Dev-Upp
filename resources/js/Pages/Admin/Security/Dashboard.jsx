import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { 
    ShieldAlert, ShieldCheck, Trash2, Unlock, AlertTriangle, 
    Activity, Globe, Zap, LogOut, Info, Shield
} from 'lucide-react';

export default function SecurityDashboard({ auth, stats, recentLogs, activeBlocks, config }) {
    const { post, delete: destroy, processing } = useForm();

    const handleUnblock = (id) => {
        if (confirm('Are you sure you want to unblock this entity?')) {
            post(route('security.unblock', id));
        }
    };

    const handleClearLogs = () => {
        if (confirm('Are you sure you want to clear ALL security logs? This action is irreversible.')) {
            destroy(route('security.logs.clear'));
        }
    };

    const handleForceLogout = () => {
        if (confirm('CRITICAL: This will terminate ALL active user sessions across the entire platform. Professional users will be signed out. Proceed?')) {
            post(route('security.force-logout'));
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
                        Security Intelligence Command (SEC-INT)
                    </h2>
                    <div className="flex space-x-2">
                         <button 
                            onClick={handleForceLogout}
                            disabled={processing}
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm flex items-center shadow-lg transition-all"
                        >
                            <Zap className="w-4 h-4 mr-2" /> Global Force Logout
                        </button>
                    </div>
                </div>
            }
        >
            <Head title="Security Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    
                    {/* Enterprise Stats Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg p-6 border-l-4 border-blue-500">
                            <div className="flex items-center">
                                <Activity className="h-8 w-8 text-blue-500 mr-3" />
                                <div>
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Total Logs</p>
                                    <p className="mt-1 text-2xl font-black text-gray-900 dark:text-gray-100">{stats.total_logs}</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg p-6 border-l-4 border-red-500">
                            <div className="flex items-center">
                                <ShieldAlert className="h-8 w-8 text-red-500 mr-3" />
                                <div>
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Active Blocks</p>
                                    <p className="mt-1 text-2xl font-black text-gray-900 dark:text-gray-100">{stats.total_blocks}</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg p-6 border-l-4 border-yellow-500">
                            <div className="flex items-center">
                                <Globe className="h-8 w-8 text-yellow-500 mr-3" />
                                <div>
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Threat Intel IPs</p>
                                    <p className="mt-1 text-2xl font-black text-gray-900 dark:text-gray-100">{stats.high_risk_ips}</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg p-6 border-l-4 border-purple-500">
                            <div className="flex items-center">
                                <Zap className="h-8 w-8 text-purple-500 mr-3" />
                                <div>
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Anomalies</p>
                                    <p className="mt-1 text-2xl font-black text-gray-900 dark:text-gray-100">{stats.anomalies}</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg p-6 border-l-4 border-green-500">
                            <div className="flex items-center">
                                <ShieldCheck className="h-8 w-8 text-green-500 mr-3" />
                                <div>
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Intelligence</p>
                                    <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-gray-100 italic">
                                        {config.threat_intel_enabled ? 'Globally Connected' : 'Local Analysis Only'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Active Blocks Section */}
                        <div className="lg:col-span-1 bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                            <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
                                <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center uppercase tracking-widest">
                                    <ShieldAlert className="w-4 h-4 mr-2 text-red-500" />
                                    Active Perimeter Blocks
                                </h3>
                            </div>
                            <div className="max-h-[500px] overflow-y-auto">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                        {activeBlocks.length === 0 ? (
                                            <tr>
                                                <td className="px-6 py-4 text-center text-sm text-gray-500 italic">Perimeter clear.</td>
                                            </tr>
                                        ) : activeBlocks.map((block) => (
                                            <tr key={block.id}>
                                                <td className="px-4 py-3">
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <p className="text-sm font-mono font-bold text-gray-900 dark:text-gray-100">{block.identifier}</p>
                                                            <p className="text-xs text-gray-500 line-clamp-1">{block.reason}</p>
                                                        </div>
                                                        <button 
                                                            onClick={() => handleUnblock(block.id)}
                                                            className="text-indigo-400 hover:text-indigo-600 transition-colors"
                                                            title="Unblock"
                                                        >
                                                            <Unlock className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Security Logs Section */}
                        <div className="lg:col-span-2 bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                            <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-900/50">
                                <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center uppercase tracking-widest">
                                    <Activity className="w-4 h-4 mr-2 text-indigo-500" />
                                    Real-Time Intelligence Feed
                                </h3>
                                <button 
                                    onClick={handleClearLogs}
                                    className="text-gray-400 hover:text-red-500 transition-colors"
                                    title="Purge Logs"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="overflow-x-auto max-h-[500px]">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead className="bg-gray-50 dark:bg-gray-900 sticky top-0">
                                        <tr>
                                            <th className="px-4 py-2 text-left text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Event / Source</th>
                                            <th className="px-4 py-2 text-left text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Location / Dev</th>
                                            <th className="px-4 py-2 text-left text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Reputation</th>
                                            <th className="px-4 py-2 text-left text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Description</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                        {recentLogs.map((log) => (
                                            <tr key={log.id} className={log.risk_score >= 100 || log.reputation_score >= 80 ? 'bg-red-50 dark:bg-red-900/10' : ''}>
                                                <td className="px-4 py-3 whitespace-nowrap">
                                                    <p className="text-[10px] font-black uppercase text-indigo-500 font-mono tracking-tighter leading-none mb-1">{log.event_type}</p>
                                                    <p className="text-xs font-mono text-gray-700 dark:text-gray-300">{log.ip_address}</p>
                                                    {log.user && <p className="text-[10px] text-gray-400 font-bold italic">{log.user.name}</p>}
                                                </td>
                                                <td className="px-4 py-3 whitespace-nowrap">
                                                    <div className="flex items-center text-[10px] font-bold text-gray-600 dark:text-gray-400">
                                                        <Globe className="w-3 h-3 mr-1 text-gray-400" />
                                                        {log.country || 'Unknown'}, {log.city || 'Unknown'}
                                                    </div>
                                                    <div className="mt-1 flex items-center text-[9px] text-gray-500 font-mono">
                                                        <Shield className="w-3 h-3 mr-1 opacity-50" />
                                                        {log.device_id ? log.device_id.substring(0, 8) : 'No-Fingerprint'}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 whitespace-nowrap">
                                                    <div className="flex flex-col">
                                                        <span className={`text-xs font-black ${log.reputation_score >= 80 ? 'text-red-600' : 'text-gray-400'}`}>
                                                            {log.reputation_score}%
                                                        </span>
                                                        <span className="text-[9px] text-gray-500 uppercase font-black tracking-tighter">Confidence</span>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 text-[11px] text-gray-500 max-w-xs truncate" title={log.description}>
                                                    {log.description}
                                                    {log.anomaly_hint && (
                                                        <p className="mt-1 text-[9px] text-purple-600 font-bold bg-purple-100 px-1 rounded inline-block">
                                                            ANOMALY: {log.anomaly_hint}
                                                        </p>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                ::-webkit-scrollbar { width: 4px; }
                ::-webkit-scrollbar-thumb { background: #cbd5e0; border-radius: 10px; }
                ::-webkit-scrollbar-track { background: transparent; }
            `}} />
        </AuthenticatedLayout>
    );
}
