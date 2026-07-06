import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function MyInvoices({ student, invoices, totalAmount, totalPaid, totalBalance, invoiceSummary }) {

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EGP' }).format(amount);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'paid':
                return <span className="badge bg-success bg-opacity-10 text-success border border-success px-3 py-1 rounded-pill small fw-bold">Paid</span>;
            case 'partial':
                return <span className="badge bg-warning bg-opacity-10 text-warning border border-warning px-3 py-1 rounded-pill small fw-bold">Partial</span>;
            case 'pending':
            case 'unpaid':
                return <span className="badge bg-danger bg-opacity-10 text-danger border border-danger px-3 py-1 rounded-pill small fw-bold">Unpaid</span>;
            default:
                return <span className="badge bg-secondary px-3 py-1 rounded-pill small fw-bold">{status}</span>;
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="My Invoices - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header Section */}
                <div className="card border-0 rounded-4 shadow-sm mb-4 overflow-hidden"
                    style={{ background: 'linear-gradient(135deg, #6610f2 0%, #6f42c1 100%)' }}>
                    <div className="card-body p-4 p-md-5 text-white position-relative">
                        <div className="position-relative z-index-1">
                            <h1 className="display-6 fw-bold mb-2">My Billing Center</h1>
                            <p className="lead mb-0 opacity-75">Keep track of your course fees, payments, and invoices.</p>
                        </div>
                        <i className="fas fa-wallet position-absolute end-0 bottom-0 mb-n4 me-n4 opacity-10"
                            style={{ fontSize: '15rem' }}></i>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="row g-4 mb-4">
                    <div className="col-md-4">
                        <div className="card border-0 rounded-4 shadow-sm h-100 p-3 bg-white border-bottom border-4 border-primary">
                            <div className="card-body">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <div className="rounded-circle bg-primary bg-opacity-10 text-primary p-3">
                                        <i className="fas fa-file-invoice fs-4"></i>
                                    </div>
                                    <span className="badge bg-light text-dark rounded-pill px-3 shadow-none border">Total Billed</span>
                                </div>
                                <h3 className="fw-bold mb-0">{formatCurrency(totalAmount)}</h3>
                                <p className="text-muted small mt-2 mb-0">Total across {invoices.length} invoices</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 rounded-4 shadow-sm h-100 p-3 bg-white border-bottom border-4 border-success">
                            <div className="card-body">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <div className="rounded-circle bg-success bg-opacity-10 text-success p-3">
                                        <i className="fas fa-check-circle fs-4"></i>
                                    </div>
                                    <span className="badge bg-light text-dark rounded-pill px-3 shadow-none border">Total Paid</span>
                                </div>
                                <h3 className="fw-bold mb-0 text-success">{formatCurrency(totalPaid)}</h3>
                                <p className="text-muted small mt-2 mb-0">Payments recorded on ICT system</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 rounded-4 shadow-sm h-100 p-3 bg-white border-bottom border-4 border-danger">
                            <div className="card-body">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <div className="rounded-circle bg-danger bg-opacity-10 text-danger p-3">
                                        <i className="fas fa-exclamation-triangle fs-4"></i>
                                    </div>
                                    <span className="badge bg-light text-dark rounded-pill px-3 shadow-none border">Remaining Balance</span>
                                </div>
                                <h3 className="fw-bold mb-0 text-danger">{formatCurrency(totalBalance)}</h3>
                                <p className="text-muted small mt-2 mb-0">{invoiceSummary.pending_count} pending invoices</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Invoices List */}
                <div className="card border-0 rounded-4 shadow-sm">
                    <div className="card-header bg-white py-3 px-4 border-bottom d-flex align-items-center justify-content-between">
                        <h5 className="mb-0 fw-bold">Detailed Invoices</h5>
                    </div>
                    <div className="card-body p-0">
                        {invoices.length > 0 ? (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light">
                                        <tr>
                                            <th className="px-4 py-3 border-0 small text-uppercase fw-bold text-muted">Invoice Info</th>
                                            <th className="px-4 py-3 border-0 small text-uppercase fw-bold text-muted text-center">Amount</th>
                                            <th className="px-4 py-3 border-0 small text-uppercase fw-bold text-muted text-center">Status</th>
                                            <th className="px-4 py-3 border-0 small text-uppercase fw-bold text-muted text-end">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {invoices.map((invoice) => (
                                            <tr key={invoice.invoice_id}>
                                                <td className="px-4 py-3">
                                                    <div className="d-flex align-items-center">
                                                        <div className={`p-2 rounded-3 me-3 ${invoice.status === 'paid' ? 'bg-success bg-opacity-10 text-success' : 'bg-primary bg-opacity-10 text-primary'}`}>
                                                            <i className="fas fa-file-invoice fs-5"></i>
                                                        </div>
                                                        <div>
                                                            <div className="fw-bold text-dark">{invoice.invoice_number}</div>
                                                            <div className="text-muted small">{invoice.description}</div>
                                                            <div className="extra-small text-muted mt-1"><i className="far fa-calendar-alt me-1"></i>Due: {formatDate(invoice.due_date)}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 text-center">
                                                    <div className="fw-bold text-dark">{formatCurrency(invoice.final_amount)}</div>
                                                    {invoice.amount_paid > 0 && invoice.status !== 'paid' && (
                                                        <div className="extra-small text-muted">Paid: {formatCurrency(invoice.amount_paid)}</div>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 text-center">
                                                    {getStatusBadge(invoice.status)}
                                                </td>
                                                <td className="px-4 py-3 text-end">
                                                    <div className="d-flex justify-content-end gap-2">
                                                        <Link href={route('student.invoice.view', invoice.uuid ?? invoice.invoice_id)} className="btn btn-sm btn-light border rounded-pill px-3 fw-bold">
                                                            View
                                                        </Link>
                                                        {invoice.status !== 'paid' && (
                                                            <Link href={route('student_payments.show', invoice.uuid ?? invoice.invoice_id)} className="btn btn-sm btn-primary rounded-pill px-3 shadow-sm fw-bold">
                                                                Pay Now
                                                            </Link>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="p-5 text-center text-muted">
                                <i className="fas fa-receipt fa-4x mb-3 opacity-25"></i>
                                <h5 className="fw-bold">No Invoices Found</h5>
                                <p className="mb-0">You have no pending or past invoices recorded.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Help Section */}
                <div className="mt-4 p-4 rounded-4 bg-white border border-light shadow-sm">
                    <div className="row align-items-center">
                        <div className="col-md-9">
                            <h6 className="fw-bold mb-1"><i className="fas fa-question-circle text-info me-2"></i>Need help with billing?</h6>
                            <p className="text-muted small mb-0">If you have any questions about your invoices or need to report a payment error, please contact our financial department.</p>
                        </div>
                        <div className="col-md-3 text-md-end mt-3 mt-md-0">
                            <button className="btn btn-dark btn-sm rounded-pill px-4 shadow-sm fw-bold">Contact Support</button>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .extra-small { font-size: 0.75rem; }
                .z-index-1 { z-index: 1; }
            `}</style>
        </AuthenticatedLayout>
    );
}
