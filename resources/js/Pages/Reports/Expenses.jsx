import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

const fmt = (v) => Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function ExpensesReport({ expensesData = [], period, startDate, endDate }) {
    return (
        <AuthenticatedLayout>
            <Head title="Expenses Report" />
            <div className="container py-4 min-vh-100 bg-light">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h2 className="fw-bold mb-0"><i className="fas fa-receipt text-danger me-2"></i>Expenses Report</h2>
                        <p className="text-muted small mb-0">Period: {period} ({startDate?.slice(0, 10)} to {endDate?.slice(0, 10)})</p>
                    </div>
                </div>

                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body p-0 table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                <tr>
                                    <th className="px-4 py-3">Period</th>
                                    <th className="px-4 py-3 text-end">Total Expenses</th>
                                </tr>
                            </thead>
                            <tbody>
                                {expensesData.map((d, i) => (
                                    <tr key={i} className="border-bottom border-light">
                                        <td className="px-4 py-3 fw-medium">{d.period}</td>
                                        <td className="px-4 py-3 text-end text-danger fw-bold">{fmt(d.total_expenses)} EGP</td>
                                    </tr>
                                ))}
                                {expensesData.length === 0 && (
                                    <tr><td colSpan={2} className="text-center text-muted py-5">No expenses data for this period</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
