import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Chart from 'react-apexcharts';

const fmt = (v) => Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const PERIODS = [
    { key: 'today', label: 'Today' },
    { key: 'yesterday', label: 'Yesterday' },
    { key: 'this_week', label: 'This Week' },
    { key: 'last_week', label: 'Last Week' },
    { key: 'this_month', label: 'This Month' },
    { key: 'last_month', label: 'Last Month' },
    { key: 'this_year', label: 'This Year' },
    { key: 'custom', label: 'Custom' },
];

const REPORT_TYPES = [
    { key: 'summary', label: 'Summary', icon: 'fas fa-chart-pie' },
    { key: 'payments', label: 'Payments', icon: 'fas fa-credit-card' },
    { key: 'invoices', label: 'Invoices', icon: 'fas fa-file-invoice' },
    { key: 'expenses', label: 'Expenses', icon: 'fas fa-receipt' },
    { key: 'salaries', label: 'Salaries', icon: 'fas fa-user-tie' },
    { key: 'daily_details', label: 'Daily Details', icon: 'fas fa-calendar-day' },
];

function StatCard({ icon, label, value, color = 'primary' }) {
    return (
        <div className="col-sm-6 col-xl-3">
            <div className={`card border-0 shadow-sm rounded-4 h-100 border-start border-5 border-${color}`}>
                <div className="card-body p-4 d-flex align-items-center gap-3">
                    <div className={`bg-${color} bg-opacity-10 text-${color} rounded-3 d-flex align-items-center justify-content-center`}
                        style={{ width: 52, height: 52, flexShrink: 0 }}>
                        <i className={`${icon} fa-lg`}></i>
                    </div>
                    <div>
                        <p className="text-muted small fw-bold mb-1 text-uppercase">{label}</p>
                        <h4 className={`fw-bold mb-0 text-${color}`}>{fmt(value)}</h4>
                        <small className="text-muted">EGP</small>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function FinancialReports({ period: initPeriod, date: initDate, start_date: initStart, end_date: initEnd,
    reportType: initType, data: initData, quickStats: initStats }) {

    const [period, setPeriod] = useState(initPeriod || 'today');
    const [reportType, setReportType] = useState(initType || 'summary');
    const [date, setDate] = useState(initDate || new Date().toISOString().slice(0, 10));
    const [startDate, setStartDate] = useState(initStart || '');
    const [endDate, setEndDate] = useState(initEnd || '');
    const [data, setData] = useState(initData);
    const [stats, setStats] = useState(initStats);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        setLoading(true); setError(null);
        try {
            const params = new URLSearchParams({ period, report_type: reportType, date });
            if (period === 'custom') { params.set('start_date', startDate); params.set('end_date', endDate); }
            const res = await fetch(`/reports/financial/data?${params}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || '' },
                body: JSON.stringify({ period, report_type: reportType, date, start_date: startDate, end_date: endDate }),
            });
            const json = await res.json();
            if (json.success) { setData(json.data); setStats(json.quickStats); }
            else setError(json.message);
        } catch (e) { setError(e.message); }
        finally { setLoading(false); }
    };

    const summary = data?.summary || {};
    const dailyData = data?.daily_data || [];
    const payments = data?.payments || [];
    const invoices = data?.invoices || [];
    const expenses = data?.expenses || [];
    const salaries = data?.salaries || [];
    const topCourses = data?.top_courses || [];

    return (
        <AuthenticatedLayout>
            <Head title="Financial Reports" />
            <div className="container-fluid py-4 min-vh-100 bg-light">
                <div className="mb-4">
                    <h2 className="fw-bold mb-0"><i className="fas fa-chart-line text-primary me-2"></i>Financial Reports</h2>
                    <p className="text-muted small mb-0">Comprehensive financial analysis with live filtering</p>
                </div>

                {/* Quick stats */}
                {stats && (
                    <div className="row g-3 mb-4">
                        <div className="col-md-4">
                            <div className="card border-0 shadow-sm rounded-4">
                                <div className="card-body p-3">
                                    <p className="fw-bold small text-uppercase text-muted mb-2">Today</p>
                                    <div className="d-flex justify-content-between">
                                        <span className="small text-muted">Revenue</span><span className="fw-bold text-success">{fmt(stats.today?.revenue)} EGP</span>
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <span className="small text-muted">Expenses</span><span className="fw-bold text-danger">{fmt(stats.today?.expenses)} EGP</span>
                                    </div>
                                    <div className="d-flex justify-content-between mt-1 pt-1 border-top">
                                        <span className="small fw-bold">Net</span>
                                        <span className={`fw-bold ${stats.today?.profit >= 0 ? 'text-success' : 'text-danger'}`}>{fmt(stats.today?.profit)} EGP</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card border-0 shadow-sm rounded-4">
                                <div className="card-body p-3">
                                    <p className="fw-bold small text-uppercase text-muted mb-2">This Week</p>
                                    <div className="d-flex justify-content-between"><span className="small text-muted">Revenue</span><span className="fw-bold text-success">{fmt(stats.this_week?.revenue)} EGP</span></div>
                                    <div className="d-flex justify-content-between"><span className="small text-muted">Expenses</span><span className="fw-bold text-danger">{fmt(stats.this_week?.expenses)} EGP</span></div>
                                    <div className="d-flex justify-content-between mt-1 pt-1 border-top"><span className="small fw-bold">Net</span><span className={`fw-bold ${stats.this_week?.profit >= 0 ? 'text-success' : 'text-danger'}`}>{fmt(stats.this_week?.profit)} EGP</span></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card border-0 shadow-sm rounded-4">
                                <div className="card-body p-3">
                                    <p className="fw-bold small text-uppercase text-muted mb-2">This Month</p>
                                    <div className="d-flex justify-content-between"><span className="small text-muted">Revenue</span><span className="fw-bold text-success">{fmt(stats.this_month?.revenue)} EGP</span></div>
                                    <div className="d-flex justify-content-between"><span className="small text-muted">Expenses</span><span className="fw-bold text-danger">{fmt(stats.this_month?.expenses)} EGP</span></div>
                                    <div className="d-flex justify-content-between mt-1 pt-1 border-top"><span className="small fw-bold">Net</span><span className={`fw-bold ${stats.this_month?.profit >= 0 ? 'text-success' : 'text-danger'}`}>{fmt(stats.this_month?.profit)} EGP</span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Filters */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                    <div className="card-body p-3">
                        <div className="d-flex flex-wrap gap-2 mb-3">
                            {PERIODS.map(p => (
                                <button key={p.key} onClick={() => setPeriod(p.key)}
                                    className={`btn btn-sm rounded-pill px-3 ${period === p.key ? 'btn-primary' : 'btn-light border'}`}>
                                    {p.label}
                                </button>
                            ))}
                        </div>
                        {period === 'custom' && (
                            <div className="d-flex gap-3 mb-3 flex-wrap">
                                <div><label className="form-label small fw-bold text-muted">From</label><input type="date" className="form-control rounded-3" value={startDate} onChange={e => setStartDate(e.target.value)} /></div>
                                <div><label className="form-label small fw-bold text-muted">To</label><input type="date" className="form-control rounded-3" value={endDate} onChange={e => setEndDate(e.target.value)} /></div>
                            </div>
                        )}
                        <div className="d-flex flex-wrap gap-2 mb-3">
                            {REPORT_TYPES.map(t => (
                                <button key={t.key} onClick={() => setReportType(t.key)}
                                    className={`btn btn-sm rounded-pill px-3 ${reportType === t.key ? 'btn-dark' : 'btn-outline-secondary'}`}>
                                    <i className={`${t.icon} me-1`}></i>{t.label}
                                </button>
                            ))}
                        </div>
                        <button className="btn btn-primary rounded-pill px-4 fw-bold" onClick={fetchData} disabled={loading}>
                            <i className={`fas ${loading ? 'fa-spinner fa-spin' : 'fa-sync-alt'} me-2`}></i>
                            {loading ? 'Loading...' : 'Load Report'}
                        </button>
                    </div>
                </div>

                {error && <div className="alert alert-danger border-0 rounded-4 mb-4">{error}</div>}

                {/* Summary stats */}
                {data && reportType === 'summary' && (
                    <>
                        <div className="row g-4 mb-4">
                            <StatCard icon="fas fa-coins" label="Revenue" value={summary.total_revenue} color="success" />
                            <StatCard icon="fas fa-receipt" label="Expenses" value={summary.total_expenses} color="danger" />
                            <StatCard icon="fas fa-user-tie" label="Salaries" value={summary.total_salaries} color="warning" />
                            <StatCard icon={summary.net_profit >= 0 ? 'fas fa-arrow-trend-up' : 'fas fa-arrow-trend-down'}
                                label="Net Profit" value={summary.net_profit} color={summary.net_profit >= 0 ? 'primary' : 'danger'} />
                        </div>

                        {/* Financial Visuals */}
                        <div className="row g-4 mb-4">
                            <div className="col-lg-6">
                                <div className="card border-0 shadow-sm rounded-4 h-100">
                                    <div className="card-header bg-white border-0 p-4 pb-0">
                                        <h5 className="fw-bold mb-0">Revenue & Costs Breakdown</h5>
                                    </div>
                                    <div className="card-body p-4 pt-1">
                                        <Chart
                                            type="donut"
                                            height={350}
                                            series={[
                                                Number(summary.net_profit > 0 ? summary.net_profit : 0),
                                                Number(summary.total_expenses || 0),
                                                Number(summary.total_salaries || 0)
                                            ]}
                                            options={{
                                                labels: ['Net Profit', 'Expenses', 'Salaries'],
                                                colors: ['#0d6efd', '#dc3545', '#ffc107'],
                                                legend: { position: 'bottom' },
                                                dataLabels: { enabled: true, formatter: (val) => val.toFixed(1) + '%' },
                                                tooltip: { y: { formatter: (val) => fmt(val) + ' EGP' } },
                                                plotOptions: { pie: { donut: { size: '65%' } } }
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="card border-0 shadow-sm rounded-4 h-100">
                                    <div className="card-header bg-white border-0 p-4 pb-0">
                                        <h5 className="fw-bold mb-0">Top 5 Courses Revenue</h5>
                                    </div>
                                    <div className="card-body p-4 pt-1">
                                        <Chart
                                            type="bar"
                                            height={350}
                                            series={[{
                                                name: 'Revenue',
                                                data: topCourses.slice(0, 5).map(c => Number(c.revenue))
                                            }]}
                                            options={{
                                                chart: { toolbar: { show: false } },
                                                plotOptions: { bar: { borderRadius: 8, horizontal: true, distributed: true } },
                                                colors: ['#0d6efd', '#198754', '#ffc107', '#0dcaf0', '#6610f2'],
                                                xaxis: { labels: { formatter: (val) => fmt(val) }, categories: topCourses.slice(0, 5).map(c => c.course_name) },
                                                legend: { show: false },
                                                dataLabels: { enabled: true, formatter: (val) => fmt(val) }
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {topCourses.length > 0 && (
                            <div className="card border-0 shadow-sm rounded-4 mb-4">
                                <div className="card-header bg-white border-0 p-4"><h5 className="fw-bold mb-0">Top Courses by Revenue</h5></div>
                                <div className="card-body p-0 table-responsive">
                                    <table className="table table-hover align-middle mb-0">
                                        <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                            <tr><th className="px-4 py-3">Course</th><th className="px-4 py-3 text-end">Revenue</th><th className="px-4 py-3 text-end">Payments</th></tr>
                                        </thead>
                                        <tbody>
                                            {topCourses.map((c, i) => (
                                                <tr key={i} className="border-bottom border-light">
                                                    <td className="px-4 py-3 fw-medium">{c.course_name}</td>
                                                    <td className="px-4 py-3 text-end text-success fw-bold">{fmt(c.revenue)} EGP</td>
                                                    <td className="px-4 py-3 text-end text-muted">{c.payment_count}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </>
                )}

                {/* Daily Details table */}
                {reportType === 'daily_details' && dailyData.length > 0 && (
                    <div className="card border-0 shadow-sm rounded-4 mb-4">
                        <div className="card-header bg-white border-0 p-4"><h5 className="fw-bold mb-0">Daily Breakdown</h5></div>
                        <div className="card-body p-0 table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                    <tr>
                                        <th className="px-4 py-3">Date</th>
                                        <th className="px-4 py-3 text-end text-success">Revenue</th>
                                        <th className="px-4 py-3 text-end text-danger">Expenses</th>
                                        <th className="px-4 py-3 text-end text-warning">Salaries</th>
                                        <th className="px-4 py-3 text-end">Net</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {dailyData.map((d, i) => (
                                        <tr key={i} className="border-bottom border-light">
                                            <td className="px-4 py-3 fw-medium">{d.display_date} <span className="text-muted small">{d.day_name}</span></td>
                                            <td className="px-4 py-3 text-end text-success fw-bold">{fmt(d.total_revenue)}</td>
                                            <td className="px-4 py-3 text-end text-danger">{fmt(d.expenses)}</td>
                                            <td className="px-4 py-3 text-end text-warning">{fmt(d.salaries)}</td>
                                            <td className={`px-4 py-3 text-end fw-bold ${d.net_profit >= 0 ? 'text-success' : 'text-danger'}`}>
                                                {d.net_profit >= 0 ? '+' : ''}{fmt(d.net_profit)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Generic transactions table for payments/invoices/expenses/salaries */}
                {(reportType === 'payments' && payments.length > 0) && (
                    <div className="card border-0 shadow-sm rounded-4 mb-4">
                        <div className="card-header bg-white border-0 p-4"><h5 className="fw-bold mb-0 text-success">Payments</h5></div>
                        <div className="card-body p-0 table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                    <tr><th className="px-4 py-3">Date</th><th className="px-4 py-3">Student</th><th className="px-4 py-3">Group</th><th className="px-4 py-3">Method</th><th className="px-4 py-3 text-end">Amount</th></tr>
                                </thead>
                                <tbody>
                                    {payments.slice(0, 50).map((p, i) => (
                                        <tr key={i} className="border-bottom border-light">
                                            <td className="px-4 py-3 text-muted small">{p.payment_date?.slice(0, 10)}</td>
                                            <td className="px-4 py-3">{p.student_name}</td>
                                            <td className="px-4 py-3 text-muted">{p.group_name}</td>
                                            <td className="px-4 py-3"><span className="badge bg-light text-dark border rounded-pill">{p.payment_method}</span></td>
                                            <td className="px-4 py-3 text-end fw-bold text-success">{fmt(p.amount)} EGP</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
