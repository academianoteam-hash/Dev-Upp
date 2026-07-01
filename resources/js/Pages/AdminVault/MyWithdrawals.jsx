import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

const fmt = v => Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const statusBadge = (s) => {
    const map = { pending: 'warning', approved: 'info', completed: 'success', rejected: 'danger', canceled: 'secondary' };
    return <span className={`badge bg-${map[s] || 'secondary'} rounded-pill`}>{s}</span>;
};

export default function AdminVaultMyWithdrawals({
    withdrawals, vault, netProfit = 0, pendingProfitShare = 0,
    availableBalance = 0, actualCapital = 0, hasPendingProfit = false,
}) {
    const [amount, setAmount] = useState('');
    const [notes, setNotes] = useState('');
    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState(null);

    const items = withdrawals?.data || [];
    const links = withdrawals?.links || [];

    const requestWithdrawal = async (e) => {
        e.preventDefault();
        setLoading(true); setMsg(null);
        try {
            const res = await axios.post(route('admin.vault.withdraw'), { amount, notes });
            const d = res.data;
            setLoading(false);
            setMsg(d.success ? { type: 'success', text: d.message } : { type: 'danger', text: d.message || JSON.stringify(d.errors) });
            if (d.success) { setAmount(''); setNotes(''); router.reload(); }
        } catch (err) {
            setLoading(false);
            const errorMsg = err.response?.data?.message || 'Error requesting withdrawal';
            setMsg({ type: 'danger', text: errorMsg });
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="My Withdrawals" />
            <div className="container py-4 min-vh-100 theme-card">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h2 className="fw-bold mb-0 theme-text-main"><i className="fas fa-money-bill-wave text-success me-2"></i>My Withdrawals</h2>
                        <p className="text-muted small mb-0">Manage your profit withdrawals</p>
                    </div>
                    <Link href={route('admin.vault.index')} className="btn theme-badge-bg theme-text-main border theme-border rounded-pill px-3">
                        <i className="fas fa-arrow-left me-1"></i> Back to Vaults
                    </Link>
                </div>

                {/* Summary cards */}
                <div className="row g-4 mb-4">
                    {[
                        { label: 'Net Profit', value: netProfit, color: 'success', icon: 'fas fa-chart-line' },
                        { label: 'Your Profit Share', value: pendingProfitShare, color: 'primary', icon: 'fas fa-coins' },
                        { label: 'Available to Withdraw', value: availableBalance, color: hasPendingProfit ? 'warning' : 'secondary', icon: 'fas fa-wallet' },
                        { label: 'Your Capital', value: actualCapital, color: 'info', icon: 'fas fa-piggy-bank' },
                    ].map((c, i) => (
                        <div key={i} className="col-sm-6 col-xl-3">
                            <div className={`card border theme-border shadow-sm rounded-4 theme-card border-start-5 border-${c.color}`}>
                                <div className="card-body p-4 d-flex align-items-center gap-3 theme-card">
                                    <div className={`bg-${c.color} bg-opacity-10 text-${c.color} rounded-3 d-flex align-items-center justify-content-center`}
                                        style={{ width: 52, height: 52, flexShrink: 0 }}>
                                        <i className={`${c.icon} fa-lg`}></i>
                                    </div>
                                    <div>
                                        <p className="text-muted small fw-bold mb-1 text-uppercase">{c.label}</p>
                                        <h5 className="fw-bold mb-0 theme-text-main">{fmt(c.value)} <small className="fs-6 text-muted">EGP</small></h5>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="row g-4">
                    {/* Request form */}
                    {availableBalance > 0 && (
                        <div className="col-lg-4">
                            <div className="card border theme-border shadow-sm rounded-4 theme-card">
                                <div className="card-header theme-card border-0 p-4">
                                    <h5 className="fw-bold mb-0 theme-text-main"><i className="fas fa-paper-plane text-primary me-2"></i>Request Withdrawal</h5>
                                </div>
                                <div className="card-body p-4 theme-card">
                                    {msg && <div className={`alert alert-${msg.type} border-0 rounded-3 mb-3 small`}>{msg.text}</div>}
                                    <form onSubmit={requestWithdrawal}>
                                        <div className="mb-3">
                                            <label className="form-label fw-bold theme-text-main">Amount (EGP)</label>
                                            <input type="number" step="0.01" min="1" max={availableBalance}
                                                className="form-control rounded-3 theme-badge-bg theme-text-main theme-border" value={amount}
                                                onChange={e => setAmount(e.target.value)} required />
                                            <small className="text-muted">Max: {fmt(availableBalance)} EGP</small>
                                        </div>
                                        <div className="mb-4">
                                            <label className="form-label fw-bold theme-text-main">Notes (optional)</label>
                                            <textarea className="form-control rounded-3 theme-badge-bg theme-text-main theme-border" rows={3} value={notes}
                                                onChange={e => setNotes(e.target.value)} />
                                        </div>
                                        <button type="submit" className="btn btn-primary rounded-pill w-100 fw-bold" disabled={loading}>
                                            <i className={`fas ${loading ? 'fa-spinner fa-spin' : 'fa-paper-plane'} me-2`}></i>
                                            {loading ? 'Submitting...' : 'Submit Request'}
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Withdrawals table */}
                    <div className={availableBalance > 0 ? 'col-lg-8' : 'col-12'}>
                        <div className="card border theme-border shadow-sm rounded-4 theme-card">
                            <div className="card-header theme-card border-0 p-4"><h5 className="fw-bold mb-0 theme-text-main">Withdrawal History</h5></div>
                            <div className="card-body p-0 table-responsive theme-card">
                                <table className="table table-hover align-middle mb-0 theme-card">
                                    <thead className="theme-badge-bg text-muted small text-uppercase fw-semibold border-bottom theme-border">
                                        <tr>
                                            <th className="px-4 py-3 theme-text-main">Date</th>
                                            <th className="px-4 py-3 text-end theme-text-main">Amount</th>
                                            <th className="px-4 py-3 theme-text-main">Status</th>
                                            <th className="px-4 py-3 theme-text-main">Notes</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {items.map((w, i) => (
                                            <tr key={i} className="theme-border">
                                                <td className="px-4 py-3 text-muted small">{w.created_at?.slice(0, 10)}</td>
                                                <td className="px-4 py-3 text-end fw-bold theme-text-main">{fmt(w.amount)} EGP</td>
                                                <td className="px-4 py-3">{statusBadge(w.status)}</td>
                                                <td className="px-4 py-3 text-muted small">{w.notes?.slice(0, 50) || '—'}</td>
                                            </tr>
                                        ))}
                                        {items.length === 0 && (
                                            <tr><td colSpan={4} className="text-center text-muted py-5">No withdrawals yet</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            {links.length > 3 && (
                                <div className="card-footer theme-card border-0 p-3 d-flex justify-content-center gap-1">
                                    {links.map((l, i) => (
                                        <button key={i}
                                            className={`btn btn-sm rounded-pill px-3 ${l.active ? 'btn-primary' : 'theme-badge-bg theme-text-main border theme-border'}`}
                                            disabled={!l.url}
                                            onClick={() => l.url && router.visit(l.url)}
                                            dangerouslySetInnerHTML={{ __html: l.label }} />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                :root {
                    --bg-main: #f8fafc;
                    --text-main: #1e293b;
                    --card-bg: #ffffff;
                    --border-color: #e2e8f0;
                    --badge-bg: #f1f5f9;
                }

                [data-bs-theme='dark'] {
                    --bg-main: #0f172a;
                    --text-main: #f1f5f9;
                    --card-bg: #1e293b;
                    --border-color: #334155;
                    --badge-bg: #2d3748;
                }

                .theme-card { background-color: var(--card-bg) !important; color: var(--text-main) !important; }
                .theme-text-main { color: var(--text-main) !important; }
                .theme-border { border-color: var(--border-color) !important; }
                .theme-badge-bg { background-color: var(--badge-bg) !important; }
                
                .border-start-5 { border-inline-start-width: 5px !important; }
            ` }} />
        </AuthenticatedLayout>
    );
}
