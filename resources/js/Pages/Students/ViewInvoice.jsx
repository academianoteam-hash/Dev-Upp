import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function ViewInvoice({ invoice, remainingBalance, payments, discountAmount, amountAfterDiscount, discountPercent, status, statusText }) {

    const getStatusBadgeClass = (status) => {
        switch (status) {
            case 'paid': return 'bg-success';
            case 'partial': return 'bg-warning text-dark';
            case 'unpaid': return 'bg-danger';
            default: return 'bg-secondary';
        }
    };

    return (
        <AuthenticatedLayout>
            <div className="container-fluid py-4 min-vh-100 bg-light">
                <Head title={`Invoice #${invoice.invoice_number} - ${invoice.student?.student_name}`} />

                <div className="row justify-content-center">
                    <div className="col-xl-9">
                        {/* Toolbar */}
                        <div className="d-flex align-items-center justify-content-between mb-4 no-print">
                            <div>
                                <h2 className="fw-bold mb-0 text-dark">📄 Invoice Details</h2>
                                <p className="text-muted mb-0">Manage payments and view history</p>
                            </div>
                            <div className="d-flex gap-2">
                                <button onClick={() => window.print()} className="btn btn-white border rounded-pill px-4 fw-bold shadow-sm">
                                    <i className="fas fa-print me-2 text-muted"></i> Print
                                </button>
                                {remainingBalance > 0 && (
                                    <Link href={route('student.payment.show', { id: invoice.invoice_id })} className="btn btn-primary rounded-pill px-4 fw-bold shadow-sm">
                                        <i className="fas fa-plus me-2"></i> Record Payment
                                    </Link>
                                )}
                            </div>
                        </div>

                        <div className="card border-0 shadow rounded-5 overflow-hidden">
                            <div className="card-body p-0">
                                {/* Invoice Header */}
                                <div className="p-5 text-white" style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)' }}>
                                    <div className="row align-items-center">
                                        <div className="col-md-6">
                                            <h1 className="fw-bold mb-1">INVOICE</h1>
                                            <p className="mb-0 opacity-75">#{invoice.invoice_number}</p>
                                        </div>
                                        <div className="col-md-6 text-md-end mt-4 mt-md-0">
                                            <div className={`badge rounded-pill px-4 py-2 fs-6 mb-2 ${getStatusBadgeClass(status)} shadow-sm`}>
                                                {statusText}
                                            </div>
                                            <div className="small opacity-75">Date: {new Date(invoice.created_at).toLocaleDateString()}</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Client & Company Details */}
                                <div className="p-5 border-bottom">
                                    <div className="row">
                                        <div className="col-md-6">
                                            <label className="text-muted smaller fw-bold mb-3 d-block">CLIENT DETAILS</label>
                                            <div className="d-flex align-items-center">
                                                <img
                                                    src={invoice.student?.user?.profile?.profile_picture || '/assets/user_image.jpg'}
                                                    className="rounded-circle me-3 border border-3 border-white shadow-sm"
                                                    style={{ width: '64px', height: '64px', objectFit: 'cover' }}
                                                    alt="Profile"
                                                />
                                                <div>
                                                    <h5 className="fw-bold mb-1">{invoice.student?.student_name}</h5>
                                                    <p className="text-muted mb-0 smaler">{invoice.student?.user?.email}</p>
                                                    <p className="text-muted mb-0 small">{invoice.student?.user?.profile?.phone_number}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6 text-md-end mt-5 mt-md-0">
                                            <label className="text-muted smaller fw-bold mb-3 d-block">GROUP / COURSE</label>
                                            <h5 className="fw-bold mb-1">{invoice.group?.group_name || 'Individual Session'}</h5>
                                            <p className="text-muted mb-0">{invoice.group?.course?.course_name || 'Dev up academy'}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Items Table */}
                                <div className="p-5 p-md-4">
                                    <div className="table-responsive">
                                        <table className="table table-borderless">
                                            <thead className="border-bottom">
                                                <tr>
                                                    <th className="py-3 text-muted smaller">DESCRIPTION</th>
                                                    <th className="py-3 text-center text-muted smaller">QUANTITY</th>
                                                    <th className="py-3 text-end text-muted smaller">PRICE</th>
                                                    <th className="py-3 text-end text-muted smaller">TOTAL</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr className="border-bottom border-light">
                                                    <td className="py-4">
                                                        <div className="fw-bold">Course Subscription</div>
                                                        <div className="text-muted small">Enrollment into {invoice.group?.group_name || 'Educational Session'}</div>
                                                    </td>
                                                    <td className="py-4 text-center fw-bold">1</td>
                                                    <td className="py-4 text-end fw-bold">{invoice.amount} EGP</td>
                                                    <td className="py-4 text-end fw-bold">{invoice.amount} EGP</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>

                                    {/* Calculation Details */}
                                    <div className="row justify-content-end mt-4">
                                        <div className="col-md-5">
                                            <div className="bg-light rounded-4 p-4">
                                                <div className="d-flex justify-content-between mb-2">
                                                    <span className="text-muted">Subtotal</span>
                                                    <span className="fw-bold">{invoice.amount} EGP</span>
                                                </div>
                                                <div className="d-flex justify-content-between mb-2">
                                                    <span className="text-muted">Discount ({Number(discountPercent || 0).toFixed(1)}%)</span>
                                                    <span className="text-danger fw-bold">-{discountAmount} EGP</span>
                                                </div>
                                                <div className="d-flex justify-content-between mb-3 pb-3 border-bottom border-secondary-subtle">
                                                    <span className="text-muted">Amount After Discount</span>
                                                    <span className="fw-bold">{amountAfterDiscount} EGP</span>
                                                </div>
                                                <div className="d-flex justify-content-between mb-2">
                                                    <span className="text-muted">Paid to Date</span>
                                                    <span className="text-success fw-bold">{invoice.amount_paid} EGP</span>
                                                </div>
                                                <div className="d-flex justify-content-between pt-2">
                                                    <span className="fw-bold fs-5">Balance Due</span>
                                                    <span className="fw-bold fs-5 text-primary">{remainingBalance} EGP</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Payment History */}
                                {payments.length > 0 && (
                                    <div className="p-5 p-md-4 bg-light bg-opacity-50">
                                        <h5 className="fw-bold mb-4"><i className="fas fa-history me-2 text-primary"></i> Payment History</h5>
                                        <div className="table-responsive">
                                            <table className="table table-sm table-borderless bg-white rounded-4 shadow-sm overflow-hidden mb-0">
                                                <thead className="bg-light">
                                                    <tr>
                                                        <th className="p-3 smaller">DATE</th>
                                                        <th className="p-3 smaller">METHOD</th>
                                                        <th className="p-3 smaller">AMOUNT</th>
                                                        <th className="p-3 smaller">NOTES</th>
                                                        <th className="p-3 smaller">RECORDED BY</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {payments.map(payment => (
                                                        <tr key={payment.payment_id} className="border-bottom border-light">
                                                            <td className="p-3">{new Date(payment.payment_date).toLocaleDateString()}</td>
                                                            <td className="p-3"><span className="badge bg-light text-dark border">{payment.payment_method}</span></td>
                                                            <td className="p-3 fw-bold text-success">{payment.amount} EGP</td>
                                                            <td className="p-3 small text-muted text-truncate" style={{ maxWidth: '200px' }}>{payment.notes || '-'}</td>
                                                            <td className="p-3 small fw-medium">{payment.user?.username || 'System'}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                )}

                                {/* Footer Information */}
                                <div className="p-5 text-center text-muted">
                                    <p className="mb-1 small">Thank you for your business! If you have any questions about this invoice, please contact support.</p>
                                    <p className="mb-0 smaller fw-bold">Dev up academy | WWW.ICT-ACADEMMY.COM</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <style dangerouslySetInnerHTML={{
                    __html: `
                .smaller { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1px; }
                @media print {
                    .no-print { display: none !important; }
                    .card { box-shadow: none !important; border: 1px solid #eee !important; }
                    body { background: white !important; }
                    .container-fluid { padding: 0 !important; }
                }
            `}} />
            </div>
        </AuthenticatedLayout>
    );
}
