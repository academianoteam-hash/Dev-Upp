import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

const fmt = (v) => Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function ProfitReport({ profitData = [], period, startDate, endDate }) {
    return (
        <AuthenticatedLayout>
            <Head title="Profit/Loss Report" />
            <div className="container py-4 min-vh-100 bg-light">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h2 className="fw-bold mb-0"><i className="fas fa-chart-line text-info me-2"></i>Profit/Loss Report</h2>
                        <p className="text-muted small mb-0">Period: {period} ({startDate?.slice(0, 10)} to {endDate?.slice(0, 10)})</p>
                    </div>
                </div>

                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body p-0 table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                <tr>
                                    <th className="px-4 py-3">Period</th>
                                    <th className="px-4 py-3 text-end text-success">Revenue</th>
                                    <th className="px-4 py-3 text-end text-danger">Expenses</th>
                                    <th className="px-4 py-3 text-end">Net Profit</th>
                                </tr>
                            </thead>
                            <tbody>
                                {profitData.map((d, i) => (
                                    <tr key={i} className="border-bottom border-light">
                                        <td className="px-4 py-3 fw-medium">{d.period}</td>
                                        <td className="px-4 py-3 text-end text-success">{fmt(d.revenue)}</td>
                                        <td className="px-4 py-3 text-end text-danger">{fmt(d.expenses)}</td>
                                        <td className={`px-4 py-3 text-end fw-bold ${d.profit >= 0 ? 'text-success' : 'text-danger'}`}>
                                            {d.profit >= 0 ? '+' : ''}{fmt(d.profit)} EGP
                                        </td>
                                    </tr>
                                ))}
                                {profitData.length === 0 && (
                                    <tr><td colSpan={4} className="text-center text-muted py-5">No profit data for this period</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
