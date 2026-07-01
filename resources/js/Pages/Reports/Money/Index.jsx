import React, { useState, useEffect, useCallback } from 'react';
import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

const TABS = [
    { key: 'overall', label: 'Overall', icon: 'fas fa-globe' },
    { key: 'daily', label: 'Daily', icon: 'fas fa-sun' },
    { key: 'weekly', label: 'Weekly', icon: 'fas fa-calendar-week' },
    { key: 'monthly', label: 'Monthly', icon: 'fas fa-calendar-alt' },
    { key: 'annual', label: 'Annual', icon: 'fas fa-chart-line' },
];

function StatCard({ icon, label, value, color = 'primary', prefix = '', suffix = ' EGP' }) {
    const num = Number(value || 0);
    const formatted = num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return (
        <div className="col-sm-6 col-xl-3">
            <div className={`card border-0 shadow-sm rounded-4 h-100 border-start border-5 border-${color}`}>
                <div className="card-body p-4 d-flex align-items-center gap-3">
                    <div className={`bg-${color} bg-opacity-10 text-${color} rounded-3 d-flex align-items-center justify-content-center`}
                        style={{ width: '52px', height: '52px', flexShrink: 0 }}>
                        <i className={`${icon} fa-lg`}></i>
                    </div>
                    <div>
                        <p className="text-muted small fw-bold mb-1 text-uppercase">{label}</p>
                        <h4 className={`fw-bold mb-0 text-${color}`}>{prefix}{formatted}</h4>
                        {suffix && <small className="text-muted">{suffix}</small>}
                    </div>
                </div>
            </div>
        </div>
    );
}

function TransactionRow({ tx }) {
    const amount = Number(tx.amount || 0).toLocaleString('en-US', { minimumFractionDigits: 2 });
    const date = tx.date || tx.created_at || '';
    const name = tx?.invoice?.student?.user?.name || tx?.description || '—';
    const type = tx.payment_method || tx.category || '—';
    return (
        <tr className="border-bottom border-light">
            <td className="px-4 py-3 text-muted small">{date?.slice(0, 10)}</td>
            <td className="px-4 py-3">{name}</td>
            <td className="px-4 py-3">
                <span className="badge bg-light text-dark border rounded-pill px-3">{type}</span>
            </td>
            <td className="px-4 py-3 text-end fw-bold text-success">{amount} EGP</td>
        </tr>
    );
}

export default function MoneyReportsIndex() {
    const [activeTab, setActiveTab] = useState('overall');
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Filter state
    const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
    const [week, setWeek] = useState(() => {
        const now = new Date();
        const start = new Date(now.getFullYear(), 0, 1);
        const weekNo = Math.ceil(((now - start) / 86400000 + start.getDay() + 1) / 7);
        return weekNo;
    });
    const [month, setMonth] = useState(new Date().getMonth() + 1);
    const [year, setYear] = useState(new Date().getFullYear());

    const getApiUrl = useCallback(() => {
        const base = '/reports/money';
        switch (activeTab) {
            case 'daily': return `${base}/daily?date=${date}`;
            case 'weekly': return `${base}/weekly?week=${week}&year=${year}`;
            case 'monthly': return `${base}/monthly?month=${month}&year=${year}`;
            case 'annual': return `${base}/annual?year=${year}`;
            case 'overall': return `${base}/overall`;
            default: return `${base}/overall`;
        }
    }, [activeTab, date, week, month, year]);

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(getApiUrl());
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const json = await res.json();
            setData(json);
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    }, [getApiUrl]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const formatMoney = (val) => Number(val || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    // --- Stats extraction based on tab ---
    const revenue = Number(data?.total_revenue ?? data?.revenue?.total ?? data?.revenue ?? 0);
    const expenses = Number(data?.total_expenses ?? data?.expenses?.total ?? data?.expenses ?? 0);
    const salaries = Number(data?.total_salaries ?? data?.salaries?.total ?? data?.salaries ?? 0);
    const net = Number(data?.profit_loss?.net_profit ?? data?.summary?.net_profit ?? data?.summary?.net_cash_flow ?? (revenue - expenses - salaries));
    const capital = Number(data?.total_capital ?? 0);

    const revenueTransactions = data?.revenue?.transactions || [];
    const expenseTransactions = data?.expenses?.transactions || [];
    const salaryTransactions = data?.salaries?.transactions || [];

    const breakdownData = data?.monthly_breakdown || data?.weekly_breakdown || data?.daily_breakdown || [];

    return (
        <AuthenticatedLayout>
            <Head title="Money Reports" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="mb-4">
                    <h2 className="fw-bold text-dark mb-0">
                        <i className="fas fa-chart-bar text-primary me-2"></i> Money Reports
                    </h2>
                    <p className="text-muted small mb-0">Comprehensive financial analysis</p>
                </div>

                {/* Tab Navigation */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                    <div className="card-body p-2">
                        <div className="d-flex flex-wrap gap-2">
                            {TABS.map(tab => (
                                <button key={tab.key}
                                    className={`btn rounded-pill px-4 fw-bold transition ${activeTab === tab.key ? 'btn-primary shadow' : 'btn-light border'}`}
                                    onClick={() => setActiveTab(tab.key)}
                                >
                                    <i className={`${tab.icon} me-2`}></i>{tab.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                    <div className="card-body p-3">
                        <div className="d-flex flex-wrap align-items-end gap-3">
                            {activeTab === 'daily' && (
                                <div>
                                    <label className="form-label small fw-bold text-muted">Date</label>
                                    <input type="date" className="form-control rounded-3" value={date} onChange={e => setDate(e.target.value)} />
                                </div>
                            )}
                            {activeTab === 'weekly' && (
                                <>
                                    <div>
                                        <label className="form-label small fw-bold text-muted">Week</label>
                                        <input type="number" className="form-control rounded-3" value={week} min={1} max={53} onChange={e => setWeek(e.target.value)} style={{ width: '90px' }} />
                                    </div>
                                    <div>
                                        <label className="form-label small fw-bold text-muted">Year</label>
                                        <input type="number" className="form-control rounded-3" value={year} min={2020} max={2035} onChange={e => setYear(e.target.value)} style={{ width: '110px' }} />
                                    </div>
                                </>
                            )}
                            {activeTab === 'monthly' && (
                                <>
                                    <div>
                                        <label className="form-label small fw-bold text-muted">Month</label>
                                        <select className="form-select rounded-3" value={month} onChange={e => setMonth(e.target.value)}>
                                            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => (
                                                <option key={i + 1} value={i + 1}>{m}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="form-label small fw-bold text-muted">Year</label>
                                        <input type="number" className="form-control rounded-3" value={year} min={2020} max={2035} onChange={e => setYear(e.target.value)} style={{ width: '110px' }} />
                                    </div>
                                </>
                            )}
                            {(activeTab === 'annual' || activeTab === 'weekly') && (
                                <div>
                                    <label className="form-label small fw-bold text-muted">Year</label>
                                    <input type="number" className="form-control rounded-3" value={year} min={2020} max={2035} onChange={e => setYear(e.target.value)} style={{ width: '110px' }} />
                                </div>
                            )}
                            <button className="btn btn-primary rounded-pill px-4 fw-bold" onClick={fetchData} disabled={loading}>
                                <i className={`fas ${loading ? 'fa-spinner fa-spin' : 'fa-search'} me-2`}></i>
                                {loading ? 'Loading...' : 'Generate Report'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Error */}
                {error && (
                    <div className="alert alert-danger border-0 rounded-4 shadow-sm mb-4">
                        <i className="fas fa-exclamation-triangle me-2"></i> {error}
                    </div>
                )}

                {/* Stats */}
                {!loading && data && (
                    <>
                        <div className="row g-4 mb-4">
                            <StatCard icon="fas fa-coins" label="Revenue" value={revenue} color="success" />
                            <StatCard icon="fas fa-receipt" label="Expenses" value={expenses} color="danger" />
                            <StatCard icon="fas fa-user-tie" label="Salaries" value={salaries} color="warning" />
                            <StatCard icon={net >= 0 ? "fas fa-arrow-trend-up" : "fas fa-arrow-trend-down"}
                                label="Net Profit/Loss" value={net} color={net >= 0 ? 'primary' : 'danger'} />
                        </div>

                        {capital > 0 && (
                            <div className="row g-4 mb-4">
                                <StatCard icon="fas fa-landmark" label="Total Capital" value={capital} color="info" />
                            </div>
                        )}

                        {/* Breakdown table */}
                        {breakdownData.length > 0 && (
                            <div className="card border-0 shadow-sm rounded-4 mb-4">
                                <div className="card-header bg-white border-0 p-4">
                                    <h5 className="fw-bold mb-0">Breakdown</h5>
                                </div>
                                <div className="card-body p-0 table-responsive">
                                    <table className="table table-hover align-middle mb-0">
                                        <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                            <tr>
                                                <th className="px-4 py-3">Period</th>
                                                <th className="px-4 py-3 text-end text-success">Revenue</th>
                                                <th className="px-4 py-3 text-end text-danger">Expenses</th>
                                                <th className="px-4 py-3 text-end text-warning">Salaries</th>
                                                <th className="px-4 py-3 text-end">Net</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {breakdownData.map((row, i) => {
                                                const label = row.date || row.day_name || row.month_name || row.week_label || `Row ${i + 1}`;
                                                const rowRevenue = Number(row.revenue || 0);
                                                const rowExpenses = Number(row.expenses || 0);
                                                const rowSalaries = Number(row.salaries || 0);
                                                const rowNet = Number(row.net ?? (rowRevenue - rowExpenses - rowSalaries));
                                                return (
                                                    <tr key={i} className="border-bottom border-light">
                                                        <td className="px-4 py-3 fw-medium">{label}</td>
                                                        <td className="px-4 py-3 text-end text-success fw-bold">{rowRevenue.toLocaleString()}</td>
                                                        <td className="px-4 py-3 text-end text-danger">{rowExpenses.toLocaleString()}</td>
                                                        <td className="px-4 py-3 text-end text-warning">{rowSalaries.toLocaleString()}</td>
                                                        <td className={`px-4 py-3 text-end fw-bold ${rowNet >= 0 ? 'text-success' : 'text-danger'}`}>
                                                            {rowNet >= 0 ? '+' : ''}{rowNet.toLocaleString()}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* Transactions */}
                        {revenueTransactions.length > 0 && (
                            <div className="card border-0 shadow-sm rounded-4 mb-4">
                                <div className="card-header bg-white border-0 p-4">
                                    <h5 className="fw-bold mb-0 text-success"><i className="fas fa-arrow-down me-2"></i>Revenue Transactions</h5>
                                </div>
                                <div className="card-body p-0 table-responsive">
                                    <table className="table table-hover align-middle mb-0">
                                        <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                            <tr>
                                                <th className="px-4 py-3">Date</th>
                                                <th className="px-4 py-3">Student</th>
                                                <th className="px-4 py-3">Method</th>
                                                <th className="px-4 py-3 text-end">Amount</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {revenueTransactions.slice(0, 20).map((tx, i) => <TransactionRow key={i} tx={tx} />)}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {expenseTransactions.length > 0 && (
                            <div className="card border-0 shadow-sm rounded-4 mb-4">
                                <div className="card-header bg-white border-0 p-4">
                                    <h5 className="fw-bold mb-0 text-danger"><i className="fas fa-arrow-up me-2"></i>Expense Transactions</h5>
                                </div>
                                <div className="card-body p-0 table-responsive">
                                    <table className="table table-hover align-middle mb-0">
                                        <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                            <tr>
                                                <th className="px-4 py-3">Date</th>
                                                <th className="px-4 py-3">Description</th>
                                                <th className="px-4 py-3">Category</th>
                                                <th className="px-4 py-3 text-end">Amount</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {expenseTransactions.slice(0, 20).map((tx, i) => <TransactionRow key={i} tx={tx} />)}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </>
                )}

                {loading && (
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }}></div>
                        <p className="text-muted mt-3 fw-bold">Loading financial data...</p>
                    </div>
                )}
            </div>

            <style dangerouslySetInnerHTML={{ __html: `.transition { transition: all 0.2s ease; }` }} />
        </AuthenticatedLayout>
    );
}
