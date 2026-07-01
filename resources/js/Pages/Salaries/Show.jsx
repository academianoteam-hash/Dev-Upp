import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function SalaryShow({ salary, payments = [] }) {
    const fmt = (v) => Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const getStatusBadge = (status) => {
        switch (status) {
            case 'paid': return <span className="badge bg-success rounded-pill px-3">Paid</span>;
            case 'partial': return <span className="badge bg-warning text-dark rounded-pill px-3">Partial</span>;
            case 'pending': return <span className="badge bg-danger rounded-pill px-3">Pending</span>;
            default: return <span className="badge bg-secondary rounded-pill px-3">{status}</span>;
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Salary Detail - ${salary.teacher_name}`} />
            <div className="container py-4 min-vh-100 bg-light">
                <div className="d-flex align-items-center mb-4 gap-3">
                    <Link href={route('salaries.index')} className="btn btn-light border rounded-pill px-3">
                        <i className="fas fa-arrow-left me-1"></i> Back
                    </Link>
                    <div>
                        <h4 className="fw-bold mb-0">Salary Detail</h4>
                        <p className="text-muted small mb-0">{salary.teacher_name} — {salary.month}</p>
                    </div>
                </div>

                <div className="row g-4">
                    <div className="col-lg-4">
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-body p-4">
                                <div className="text-center mb-4">
                                    <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                                        style={{ width: 64, height: 64 }}>
                                        <i className="fas fa-user-tie fa-2x"></i>
                                    </div>
                                    <h5 className="fw-bold mb-0">{salary.teacher_name}</h5>
                                    <p className="text-muted small">{salary.teacher_email}</p>
                                    {getStatusBadge(salary.status)}
                                </div>

                                <div className="border-top pt-3">
                                    <div className="d-flex justify-content-between mb-2">
                                        <span className="text-muted small">Month:</span>
                                        <span className="fw-bold">{salary.month}</span>
                                    </div>
                                    <div className="d-flex justify-content-between mb-2">
                                        <span className="text-muted small">Payment Method:</span>
                                        <span className="badge bg-light text-dark border">{salary.payment_method || 'N/A'}</span>
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <span className="text-muted small">Created:</span>
                                        <span className="small">{new Date(salary.created_at).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="card border-0 shadow-sm rounded-4 bg-primary text-white overflow-hidden">
                            <div className="card-body p-4 position-relative">
                                <div className="position-absolute end-0 top-0 p-3 opacity-25">
                                    <i className="fas fa-coins fa-4x"></i>
                                </div>
                                <p className="small text-uppercase fw-bold mb-1 opacity-75">Net Salary</p>
                                <h2 className="fw-bold mb-0">{fmt(salary.net_salary)} EGP</h2>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-8">
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-header bg-white border-0 px-4 pt-4 pb-0">
                                <h5 className="fw-bold mb-0">Financial Summary</h5>
                            </div>
                            <div className="card-body p-4">
                                <div className="row g-4">
                                    <div className="col-md-6 col-xl-4">
                                        <div className="bg-light rounded-4 p-3 h-100">
                                            <p className="text-muted small fw-bold text-uppercase mb-1">Group Revenue</p>
                                            <h5 className="fw-bold mb-0">{fmt(salary.group_revenue)}</h5>
                                        </div>
                                    </div>
                                    <div className="col-md-6 col-xl-4">
                                        <div className="bg-light rounded-4 p-3 h-100">
                                            <p className="text-muted small fw-bold text-uppercase mb-1">Teacher Share ({salary.teacher_percentage}%)</p>
                                            <h5 className="fw-bold mb-0">{fmt(salary.teacher_share)}</h5>
                                        </div>
                                    </div>
                                    <div className="col-md-6 col-xl-4">
                                        <div className="bg-light rounded-4 p-3 h-100">
                                            <p className="text-muted small fw-bold text-uppercase mb-1">Base Salary</p>
                                            <h5 className="fw-bold mb-0">{fmt(salary.base_salary)}</h5>
                                        </div>
                                    </div>
                                    <div className="col-md-6 col-xl-4">
                                        <div className="bg-success bg-opacity-10 rounded-4 p-3 h-100">
                                            <p className="text-success small fw-bold text-uppercase mb-1">Bonuses</p>
                                            <h5 className="fw-bold mb-0 text-success">+{fmt(salary.bonuses)}</h5>
                                        </div>
                                    </div>
                                    <div className="col-md-6 col-xl-4">
                                        <div className="bg-danger bg-opacity-10 rounded-4 p-3 h-100">
                                            <p className="text-danger small fw-bold text-uppercase mb-1">Deductions</p>
                                            <h5 className="fw-bold mb-0 text-danger">-{fmt(salary.deductions)}</h5>
                                        </div>
                                    </div>
                                    <div className="col-md-6 col-xl-4">
                                        <div className="bg-info bg-opacity-10 rounded-4 p-3 h-100">
                                            <p className="text-info small fw-bold text-uppercase mb-1">Paid to date</p>
                                            <h5 className="fw-bold mb-0 text-info">{fmt(payments.reduce((sum, p) => sum + p.amount, 0))}</h5>
                                        </div>
                                    </div>
                                </div>

                                {salary.notes && (
                                    <div className="mt-4 p-3 bg-light rounded-4 border-start border-4 border-primary">
                                        <p className="small fw-bold text-muted text-uppercase mb-1">Notes</p>
                                        <p className="mb-0 italic">{salary.notes}</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div className="card-header bg-white border-0 px-4 pt-4 pb-2 d-flex justify-content-between align-items-center">
                                <h5 className="fw-bold mb-0">Payment History</h5>
                                <button className="btn btn-sm btn-primary rounded-pill px-3">Add Payment</button>
                            </div>
                            <div className="card-body p-0 table-responsive">
                                <table className="table hover align-middle mb-0">
                                    <thead className="bg-light text-muted small text-uppercase">
                                        <tr>
                                            <th className="px-4 py-3">Date</th>
                                            <th className="px-4 py-3 text-end">Amount</th>
                                            <th className="px-4 py-3">Method</th>
                                            <th className="px-4 py-3">Confirmed By</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {payments.map((p, i) => (
                                            <tr key={p.payment_id}>
                                                <td className="px-4 py-3">{new Date(p.payment_date).toLocaleDateString()}</td>
                                                <td className="px-4 py-3 text-end fw-bold text-success">{fmt(p.amount)} EGP</td>
                                                <td className="px-4 py-3"><span className="badge bg-light text-dark border">{p.payment_method}</span></td>
                                                <td className="px-4 py-3 text-muted small">{p.confirmed_by_name}</td>
                                            </tr>
                                        ))}
                                        {payments.length === 0 && (
                                            <tr><td colSpan={4} className="text-center py-5 text-muted">No payment history found</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
