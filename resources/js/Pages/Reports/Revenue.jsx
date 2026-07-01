import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

const fmt = (v) => Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function RevenueReport({ revenueData = [], period, startDate, endDate }) {
    return (
        <AuthenticatedLayout>
            <Head title="Revenue Report" />
            <div className="container py-4 min-vh-100 bg-light">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h2 className="fw-bold mb-0"><i className="fas fa-money-bill-wave text-success me-2"></i>Revenue Report</h2>
                        <p className="text-muted small mb-0">Period: {period} ({startDate?.slice(0, 10)} to {endDate?.slice(0, 10)})</p>
                    </div>
                </div>

                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body p-0 table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                <tr>
                                    <th className="px-4 py-3">Period</th>
                                    <th className="px-4 py-3 text-end">Total Revenue</th>
                                </tr>
                            </thead>
                            <tbody>
                                {revenueData.map((d, i) => (
                                    <tr key={i} className="border-bottom border-light">
                                        <td className="px-4 py-3 fw-medium">{d.period}</td>
                                        <td className="px-4 py-3 text-end text-success fw-bold">{fmt(d.total_revenue)} EGP</td>
                                    </tr>
                                ))}
                                {revenueData.length === 0 && (
                                    <tr><td colSpan={2} className="text-center text-muted py-5">No revenue data for this period</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
