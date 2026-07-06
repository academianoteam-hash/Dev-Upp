import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function PaymentHistory({ student, payments }) {
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EGP' }).format(amount);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Payment History - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header Section */}
                <div className="card border-0 rounded-4 shadow-sm mb-4 overflow-hidden"
                    style={{ background: 'linear-gradient(135deg, #198754 0%, #157347 100%)' }}>
                    <div className="card-body p-4 p-md-5 text-white position-relative">
                        <div className="position-relative z-index-1">
                            <h1 className="display-6 fw-bold mb-2">Payment History</h1>
                            <p className="lead mb-0 opacity-75">Review all your past transactions and successful payments.</p>
                        </div>
                        <i className="fas fa-history position-absolute end-0 bottom-0 mb-n4 me-n4 opacity-10"
                            style={{ fontSize: '15rem' }}></i>
                    </div>
                </div>

                {/* Payments List */}
                <div className="card border-0 rounded-4 shadow-sm">
                    <div className="card-header bg-white py-3 px-4 border-bottom d-flex align-items-center justify-content-between">
                        <h5 className="mb-0 fw-bold">Transaction Logs</h5>
                    </div>
                    <div className="card-body p-0">
                        {payments.length > 0 ? (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light">
                                        <tr>
                                            <th className="px-4 py-3 border-0 small text-uppercase fw-bold text-muted">Reference</th>
                                            <th className="px-4 py-3 border-0 small text-uppercase fw-bold text-muted text-center">Amount</th>
                                            <th className="px-4 py-3 border-0 small text-uppercase fw-bold text-muted text-center">Method</th>
                                            <th className="px-4 py-3 border-0 small text-uppercase fw-bold text-muted text-end">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {payments.map((payment) => (
                                            <tr key={payment.payment_id}>
                                                <td className="px-4 py-3">
                                                    <div className="d-flex align-items-center">
                                                        <div className="p-2 rounded-3 me-3 bg-success bg-opacity-10 text-success">
                                                            <i className="fas fa-check fs-5"></i>
                                                        </div>
                                                        <div>
                                                            <div className="fw-bold text-dark">Invoice #{payment.invoice?.invoice_number || 'N/A'}</div>
                                                            <div className="text-muted small">{payment.notes || 'General Payment'}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 text-center">
                                                    <div className="fw-bold text-success">{formatCurrency(payment.amount)}</div>
                                                </td>
                                                <td className="px-4 py-3 text-center">
                                                    <span className="badge bg-light text-dark rounded-pill px-3 py-1 border small">
                                                        {payment.payment_method}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-end text-muted small">
                                                    {formatDate(payment.payment_date || payment.created_at)}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="p-5 text-center text-muted">
                                <i className="fas fa-history fa-4x mb-3 opacity-25"></i>
                                <h5 className="fw-bold">No Payments Found</h5>
                                <p className="mb-0">You haven't made any payments yet.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                .z-index-1 { z-index: 1; }
            `}</style>
        </AuthenticatedLayout>
    );
}
