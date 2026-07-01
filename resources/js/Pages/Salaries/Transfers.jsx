import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function SalaryTransfers({ transfers = [] }) {
    const fmt = (v) => Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const getStatusBadge = (status) => {
        switch (status) {
            case 'paid':
                return <span className="badge bg-success rounded-pill px-3 shadow-sm"><i className="fas fa-check-circle me-1"></i> Paid</span>;
            case 'partial':
                return <span className="badge bg-warning text-dark rounded-pill px-3 shadow-sm"><i className="fas fa-clock me-1"></i> Partial</span>;
            case 'pending':
                return <span className="badge bg-danger rounded-pill px-3 shadow-sm"><i className="fas fa-exclamation-circle me-1"></i> Pending</span>;
            default:
                return <span className="badge bg-secondary rounded-pill px-3 shadow-sm">{status}</span>;
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Salary Transfers History" />
            
            <div className="container py-4 min-vh-100 bg-light">
                {/* Header Section */}
                <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
                    <div>
                        <h3 className="fw-bold text-dark mb-1">
                            <i className="fas fa-exchange-alt text-primary me-2"></i>
                            Salary Transfers History
                        </h3>
                        <p className="text-muted small mb-0">Track and manage all internal teacher salary transfers.</p>
                    </div>
                    <div>
                        <Link href={route('salaries.index')} className="btn btn-outline-primary rounded-pill px-4 fw-bold shadow-sm">
                            <i className="fas fa-list me-1"></i> All Salaries
                        </Link>
                    </div>
                </div>

                {/* Stats Summary */}
                <div className="row g-4 mb-4">
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 bg-white">
                            <div className="card-body p-4">
                                <p className="text-muted small fw-bold text-uppercase mb-1">Total Transfers</p>
                                <h3 className="fw-bold mb-0">{transfers.length}</h3>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 bg-white">
                            <div className="card-body p-4">
                                <p className="text-muted small fw-bold text-uppercase mb-1">Total Amount</p>
                                <h3 className="fw-bold mb-0 text-primary">
                                    {fmt(transfers.reduce((sum, t) => sum + Number(t.transfer_amount), 0))} <small className="fs-6">EGP</small>
                                </h3>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 bg-success bg-opacity-10">
                            <div className="card-body p-4">
                                <p className="text-success small fw-bold text-uppercase mb-1">Paid Amount</p>
                                <h3 className="fw-bold mb-0 text-success">
                                    {fmt(transfers.reduce((sum, t) => sum + Number(t.paid_amount), 0))} <small className="fs-6 text-muted">EGP</small>
                                </h3>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 bg-danger bg-opacity-10">
                            <div className="card-body p-4">
                                <p className="text-danger small fw-bold text-uppercase mb-1">Pending Amount</p>
                                <h3 className="fw-bold mb-0 text-danger">
                                    {fmt(transfers.reduce((sum, t) => sum + (Number(t.transfer_amount) - Number(t.paid_amount)), 0))} <small className="fs-6 text-muted">EGP</small>
                                </h3>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Table Card */}
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table hover align-middle mb-0">
                                <thead className="bg-dark text-white small text-uppercase">
                                    <tr>
                                        <th className="px-4 py-3">Date</th>
                                        <th className="px-4 py-3">Transfer Info</th>
                                        <th className="px-4 py-3">Source Salary</th>
                                        <th className="px-4 py-3 text-end">Amount Details</th>
                                        <th className="px-4 py-3 text-center">Status</th>
                                        <th className="px-4 py-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {transfers.length > 0 ? (
                                        transfers.map((t) => (
                                            <tr key={t.transfer_id} className="border-bottom-light">
                                                <td className="px-4 py-3">
                                                    <div className="fw-bold text-dark">{new Date(t.created_at).toLocaleDateString()}</div>
                                                    <div className="text-muted small">{new Date(t.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="d-flex align-items-center gap-2">
                                                        <div className="text-danger small fw-bold">{t.source_teacher_name}</div>
                                                        <i className="fas fa-long-arrow-alt-right text-muted"></i>
                                                        <div className="text-success small fw-bold">{t.target_teacher_name}</div>
                                                    </div>
                                                    {t.notes && <div className="text-muted italic small mt-1"><i className="far fa-comment-dots me-1"></i> {t.notes}</div>}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="badge bg-light text-dark border px-2 py-1">
                                                        <i className="far fa-calendar-alt me-1"></i> {t.month}
                                                    </span>
                                                    <div className="text-muted small mt-1">Share: {fmt(t.source_teacher_share)}</div>
                                                </td>
                                                <td className="px-4 py-3 text-end">
                                                    <div className="fw-bold fs-5 text-primary mb-0">{fmt(t.transfer_amount)}</div>
                                                    <div className="text-muted small">Paid: {fmt(t.paid_amount)}</div>
                                                </td>
                                                <td className="px-4 py-3 text-center">
                                                    {getStatusBadge(t.payment_status)}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="dropdown">
                                                        <button className="btn btn-light btn-sm rounded-circle shadow-sm" type="button" data-bs-toggle="dropdown">
                                                            <i className="fas fa-ellipsis-v"></i>
                                                        </button>
                                                        <ul className="dropdown-menu dropdown-menu-end border-0 shadow rounded-3 p-2">
                                                            <li><Link className="dropdown-item rounded-2 py-2" href={route('salaries.show', t.source_salary_id)}><i className="fas fa-eye me-2 text-primary"></i> View Source Salary</Link></li>
                                                            <li><button className="dropdown-item rounded-2 py-2"><i className="fas fa-receipt me-2 text-success"></i> Payment Details</button></li>
                                                            {t.payment_status !== 'paid' && (
                                                                <li><Link className="dropdown-item rounded-2 py-2 text-primary fw-bold" href={route('salaries.pay', t.source_salary_id)}><i className="fas fa-money-bill-wave me-2"></i> Pay Now</Link></li>
                                                            )}
                                                        </ul>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6" className="text-center py-5">
                                                <div className="py-4">
                                                    <i className="fas fa-exchange-alt fa-3x text-muted opacity-25 mb-3"></i>
                                                    <h5 className="text-muted fw-bold">No transfer records found</h5>
                                                    <p className="text-muted small">Once teachers transfer salary shares, they will appear here.</p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .border-bottom-light { border-bottom: 1px solid #f8f9fa; }
                .table.hover tbody tr:hover { background-color: #fcfdfe; transition: 0.2s; }
                .italic { font-style: italic; }
            `}} />
        </AuthenticatedLayout>
    );
}
