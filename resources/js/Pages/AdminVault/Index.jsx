import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

const fmt = v => Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function StatCard({ label, value, icon, color = 'primary', sub }) {
    return (
        <div className="col-sm-6 col-xl-3">
            <div className={`card border theme-border shadow-sm rounded-4 h-100 theme-card border-start-5 border-${color}`}>
                <div className="card-body p-4 d-flex align-items-center gap-3">
                    <div className={`bg-${color} bg-opacity-10 text-${color} rounded-3 d-flex align-items-center justify-content-center`}
                        style={{ width: 52, height: 52, flexShrink: 0 }}>
                        <i className={`${icon} fa-lg`}></i>
                    </div>
                    <div>
                        <p className="text-muted small fw-bold mb-1 text-uppercase">{label}</p>
                        <h4 className="fw-bold mb-0 theme-text-main">{fmt(value)} <small className="fs-6 text-muted">EGP</small></h4>
                        {sub && <small className="text-muted">{sub}</small>}
                    </div>
                </div>
            </div>
        </div>
    );
}

const statusBadge = (s) => {
    const map = { pending: 'warning', approved: 'info', completed: 'success', rejected: 'danger', canceled: 'secondary' };
    return <span className={`badge bg-${map[s] || 'secondary'} rounded-pill`}>{s}</span>;
};

export default function AdminVaultIndex({
    vaults = [], recentWithdrawals = [], totalBalance = 0, totalCapital = 0,
    netProfit = 0, netProfitAvailable = 0, netProfitForDistribution = 0,
    totalApprovedWithdrawals = 0, totalPendingWithdrawals = 0,
    profitDistribution = {}, eligibleAdmins = [], userVaultDetails = null,
}) {
    const [tab, setTab] = useState('vaults');
    const [creating, setCreating] = useState(false);
    const [newVault, setNewVault] = useState({ user_id: '', profit_percentage: '' });
    const [msg, setMsg] = useState(null);

    const handleCreateVault = async (e) => {
        e.preventDefault();
        setCreating(true); setMsg(null);
        try {
            const res = await axios.post(route('admin.vault.store'), newVault);
            const d = res.data;
            setCreating(false);
            setMsg(d.success ? { type: 'success', text: d.message } : { type: 'danger', text: d.message });
            if (d.success) router.reload();
        } catch (err) {
            setCreating(false);
            const errorMsg = err.response?.data?.message || 'Error creating vault';
            setMsg({ type: 'danger', text: errorMsg });
        }
    };
    const handleAction = async (id, action) => {
        if (!confirm(`Are you sure you want to ${action} this withdrawal?`)) return;
        try {
            const res = await axios.post(route(`admin.vault.${action}_withdrawal`, { id }));
            const d = res.data;
            if (d.success) {
                setMsg({ type: 'success', text: d.message });
                router.reload();
            } else {
                setMsg({ type: 'danger', text: d.message });
            }
        } catch (err) {
            setMsg({ type: 'danger', text: err.response?.data?.message || `Error during ${action}` });
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Admin Vaults" />
            <div className="container-fluid py-4 min-vh-100 theme-card">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h2 className="fw-bold mb-0 theme-text-main"><i className="fas fa-vault text-primary me-2"></i>Admin Vaults</h2>
                        <p className="text-muted small mb-0">Profit sharing and vault management</p>
                    </div>
                    <Link href={route('admin.vault.my-withdrawals')} className="btn theme-badge-bg theme-text-main border theme-border rounded-pill px-4">
                        <i className="fas fa-money-bill-wave me-2"></i>My Withdrawals
                    </Link>
                </div>

                {/* Summary Stats */}
                <div className="row g-4 mb-4">
                    <StatCard label="Net Profit" value={netProfit} icon="fas fa-chart-line" color="success" />
                    <StatCard label="Profit Available" value={netProfitAvailable} icon="fas fa-coins" color="primary" />
                    <StatCard label="Approved Withdrawals" value={totalApprovedWithdrawals} icon="fas fa-check-circle" color="info" />
                    <StatCard label="Pending Withdrawals" value={totalPendingWithdrawals} icon="fas fa-clock" color="warning" />
                </div>

                {/* My Vault Widget */}
                {userVaultDetails && (
                    <div className="card border theme-border shadow-sm rounded-4 mb-4 theme-card border-start-5 border-info">
                        <div className="card-body p-4 theme-card">
                            <h6 className="fw-bold text-uppercase text-muted small mb-3">My Vault</h6>
                            <div className="row g-3">
                                <div className="col-sm-6 col-md-3 text-center">
                                    <p className="text-muted small mb-1">Profit Share</p>
                                    <h5 className="fw-bold text-success">{fmt(userVaultDetails.profit_share)} EGP</h5>
                                </div>
                                <div className="col-sm-6 col-md-3 text-center">
                                    <p className="text-muted small mb-1">Available to Withdraw</p>
                                    <h5 className="fw-bold text-primary">{fmt(userVaultDetails.available_balance)} EGP</h5>
                                </div>
                                <div className="col-sm-6 col-md-3 text-center">
                                    <p className="text-muted small mb-1">Total Withdrawn</p>
                                    <h5 className="fw-bold text-danger">{fmt(userVaultDetails.total_withdrawn)} EGP</h5>
                                </div>
                                <div className="col-sm-6 col-md-3 text-center">
                                    <p className="text-muted small mb-1">Profit %</p>
                                    <h5 className="fw-bold theme-text-main">{userVaultDetails.profit_percentage}%</h5>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Tabs */}
                <ul className="nav nav-pills mb-3 gap-2">
                    {[['vaults', 'Vaults'], ['withdrawals', 'Recent Withdrawals'], ['add', 'Add Vault']].map(([k, l]) => (
                        <li key={k} className="nav-item">
                            <button className={`btn btn-sm rounded-pill px-4 ${tab === k ? 'btn-primary' : 'theme-badge-bg theme-text-main border theme-border'}`}
                                onClick={() => setTab(k)}>{l}</button>
                        </li>
                    ))}
                </ul>

                {tab === 'vaults' && (
                    <div className="card border theme-border shadow-sm rounded-4 theme-card">
                        <div className="card-body p-0 table-responsive theme-card">
                            <table className="table table-hover align-middle mb-0 theme-card">
                                <thead className="theme-badge-bg text-muted small text-uppercase fw-semibold border-bottom theme-border">
                                    <tr>
                                        <th className="px-4 py-3 theme-text-main">Admin</th>
                                        <th className="px-4 py-3 text-end theme-text-main">Capital</th>
                                        <th className="px-4 py-3 text-end theme-text-main">Profit Share</th>
                                        <th className="px-4 py-3 text-end theme-text-main">Withdrawn</th>
                                        <th className="px-4 py-3 text-end theme-text-main">Available</th>
                                        <th className="px-4 py-3 text-center theme-text-main">%</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {vaults.map((v, i) => (
                                        <tr key={i} className="theme-border">
                                            <td className="px-4 py-3 fw-medium theme-text-main">{v.user?.username || v.user_id}</td>
                                            <td className="px-4 py-3 text-end text-muted">{fmt(v.actual_capital)}</td>
                                            <td className="px-4 py-3 text-end text-success fw-bold">{fmt(v.profit_share)}</td>
                                            <td className="px-4 py-3 text-end text-danger">{fmt(v.total_withdrawn)}</td>
                                            <td className="px-4 py-3 text-end text-primary fw-bold">{fmt(v.available_balance)}</td>
                                            <td className="px-4 py-3 text-center">
                                                <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3">{v.profit_percentage}%</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {tab === 'withdrawals' && (
                    <div className="card border theme-border shadow-sm rounded-4 theme-card">
                        <div className="card-body p-0 table-responsive theme-card">
                            <table className="table table-hover align-middle mb-0 theme-card">
                                <thead className="theme-badge-bg text-muted small text-uppercase fw-semibold border-bottom theme-border">
                                    <tr>
                                        <th className="px-4 py-3 theme-text-main">Admin</th>
                                        <th className="px-4 py-3 text-end theme-text-main">Amount</th>
                                        <th className="px-4 py-3 theme-text-main">Status</th>
                                        <th className="px-4 py-3 theme-text-main">Date</th>
                                        <th className="px-4 py-3 text-center theme-text-main">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentWithdrawals.map((w, i) => (
                                        <tr key={i} className="theme-border">
                                            <td className="px-4 py-3 theme-text-main">{w.user?.username || w.user_id}</td>
                                            <td className="px-4 py-3 text-end fw-bold text-danger">{fmt(w.amount)} EGP</td>
                                            <td className="px-4 py-3">{statusBadge(w.status)}</td>
                                            <td className="px-4 py-3 text-muted small">{w.created_at?.slice(0, 10)}</td>
                                            <td className="px-4 py-3 text-center">
                                                <div className="d-flex justify-content-center gap-1">
                                                    {w.status === 'pending' && (
                                                        <>
                                                            <button onClick={() => handleAction(w.id, 'approve')} className="btn btn-sm btn-success rounded-pill px-3 py-1">Approve</button>
                                                            <button onClick={() => handleAction(w.id, 'reject')} className="btn btn-sm btn-danger rounded-pill px-3 py-1">Reject</button>
                                                        </>
                                                    )}
                                                    {w.status === 'approved' && (
                                                        <button onClick={() => handleAction(w.id, 'complete')} className="btn btn-sm btn-primary rounded-pill px-3 py-1">Complete</button>
                                                    )}
                                                    {(w.status === 'completed' || w.status === 'approved') && (
                                                        <button onClick={() => handleAction(w.id, 'cancel')} className="btn btn-sm btn-outline-secondary rounded-pill px-3 py-1">Cancel</button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {tab === 'add' && (
                    <div className="card border theme-border shadow-sm rounded-4 theme-card">
                        <div className="card-body p-4 theme-card">
                            <h5 className="fw-bold mb-3 theme-text-main">Create New Vault</h5>
                            {msg && <div className={`alert alert-${msg.type} border-0 rounded-3 mb-3`}>{msg.text}</div>}
                            <form onSubmit={handleCreateVault}>
                                <div className="mb-3">
                                    <label className="form-label fw-bold theme-text-main">Admin User</label>
                                    <select className="form-select rounded-3 theme-badge-bg theme-text-main theme-border" value={newVault.user_id}
                                        onChange={e => setNewVault({ ...newVault, user_id: e.target.value })} required>
                                        <option value="" className="theme-card">Select admin...</option>
                                        {eligibleAdmins.map(a => <option key={a.id} value={a.id} className="theme-card">{a.username || a.name}</option>)}
                                    </select>
                                </div>
                                <div className="mb-4">
                                    <label className="form-label fw-bold theme-text-main">Profit Percentage (%)</label>
                                    <input type="number" min="0" max="100" step="0.01" className="form-control rounded-3 theme-badge-bg theme-text-main theme-border"
                                        value={newVault.profit_percentage}
                                        onChange={e => setNewVault({ ...newVault, profit_percentage: e.target.value })} required />
                                </div>
                                <button type="submit" className="btn btn-primary rounded-pill px-5 fw-bold" disabled={creating}>
                                    <i className={`fas ${creating ? 'fa-spinner fa-spin' : 'fa-plus'} me-2`}></i>
                                    {creating ? 'Creating...' : 'Create Vault'}
                                </button>
                            </form>
                        </div>
                    </div>
                )}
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
