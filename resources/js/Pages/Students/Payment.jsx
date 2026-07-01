import React, { useState } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function StudentPayment({ invoice, balanceDue, discountAmount, finalAmount, oldInvoices }) {
    const { data, setData, post, processing, errors } = useForm({
        invoice_id: invoice.invoice_id,
        amount: balanceDue,
        discount_amount: discountAmount,
        payment_method: 'Cash',
        notes: '',
        receipt_image: null,
        send_whatsapp: true,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('student.payment.process'));
    };

    return (
        <AuthenticatedLayout>
            <div className="container-fluid py-4 min-vh-100 bg-light">
                <Head title={`Record Payment - ${invoice.student?.student_name}`} />

                <div className="row justify-content-center">
                    <div className="col-xl-8">
                        {/* Header */}
                        <div className="d-flex align-items-center justify-content-between mb-4">
                            <div>
                                <h2 className="fw-bold mb-1 text-dark">💰 Record Payment</h2>
                                <nav aria-label="breadcrumb">
                                    <ol className="breadcrumb mb-0">
                                        <li className="breadcrumb-item"><Link href={route('students.index')}>Students</Link></li>
                                        <li className="breadcrumb-item"><Link href={route('student.info.show', { id: invoice.student_id })}>{invoice.student?.student_name}</Link></li>
                                        <li className="breadcrumb-item active">Add Payment</li>
                                    </ol>
                                </nav>
                            </div>
                            <Link href={route('student.invoice.view', { id: invoice.invoice_id })} className="btn btn-outline-secondary rounded-pill px-4 fw-bold">
                                <i className="fas fa-times me-2"></i> Cancel
                            </Link>
                        </div>

                        <div className="row g-4">
                            {/* Left Column: Form */}
                            <div className="col-lg-7">
                                <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                                    <div className="card-header bg-white py-3 border-bottom-0">
                                        <h5 className="card-title fw-bold mb-0">Payment Details</h5>
                                    </div>
                                    <div className="card-body p-4">
                                        <form onSubmit={handleSubmit}>
                                            <div className="row g-3">
                                                <div className="col-md-12">
                                                    <label className="form-label small fw-bold text-muted">Amount to Pay (EGP)</label>
                                                    <div className="input-group input-group-lg shadow-sm rounded-3 overflow-hidden border">
                                                        <span className="input-group-text bg-white border-0 text-success fw-bold">£</span>
                                                        <input
                                                            type="number"
                                                            step="0.01"
                                                            className={`form-control border-0 ps-1 fw-bold ${errors.amount ? 'is-invalid' : ''}`}
                                                            value={data.amount}
                                                            onChange={e => setData('amount', e.target.value)}
                                                            required
                                                        />
                                                    </div>
                                                    {errors.amount && <div className="text-danger small mt-1">{errors.amount}</div>}
                                                    <div className="form-text small mt-2">Maximum allowed: <span className="fw-bold text-dark">{balanceDue} EGP</span></div>
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label small fw-bold text-muted">Payment Method</label>
                                                    <select className="form-select rounded-3 border-light bg-light py-2" value={data.payment_method} onChange={e => setData('payment_method', e.target.value)} required>
                                                        <option value="Cash">Cash</option>
                                                        <option value="Bank Transfer">Bank Transfer</option>
                                                        <option value="InstaPay">InstaPay</option>
                                                        <option value="Vodafone Cash">Vodafone Cash</option>
                                                        <option value="Other">Other</option>
                                                    </select>
                                                    {errors.payment_method && <div className="invalid-feedback">{errors.payment_method}</div>}
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label small fw-bold text-muted">Discount Amount</label>
                                                    <input type="number" step="0.01" className="form-control rounded-3 border-light bg-light py-2" value={data.discount_amount} onChange={e => setData('discount_amount', e.target.value)} />
                                                </div>

                                                <div className="col-12">
                                                    <label className="form-label small fw-bold text-muted">Notes</label>
                                                    <textarea className="form-control rounded-3 border-light bg-light" rows="3" placeholder="Any additional information..." value={data.notes} onChange={e => setData('notes', e.target.value)}></textarea>
                                                </div>

                                                <div className="col-12 mt-4">
                                                    <div className="p-3 bg-light rounded-4 border border-dashed border-primary">
                                                        <div className="form-check form-switch mb-0">
                                                            <input className="form-check-input" type="checkbox" role="switch" id="whatsappSwitch" checked={data.send_whatsapp} onChange={e => setData('send_whatsapp', e.target.checked)} />
                                                            <label className="form-check-label fw-bold" htmlFor="whatsappSwitch">
                                                                <i className="fab fa-whatsapp text-success me-1"></i> Send confirmation via WhatsApp
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="col-12 mt-5">
                                                    <button type="submit" className="btn btn-primary w-100 py-3 rounded-pill fw-bold shadow-lg" disabled={processing}>
                                                        {processing ? 'Processing...' : 'Confirm Payment 🚀'}
                                                    </button>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Invoice Summary */}
                            <div className="col-lg-5">
                                <div className="card border-0 shadow-sm rounded-4 mb-4" style={{ background: 'linear-gradient(to bottom right, #ffffff, #f8f9fa)' }}>
                                    <div className="card-body p-4">
                                        <div className="d-flex align-items-center mb-4">
                                            <img
                                                src={invoice.student?.user?.profile?.profile_picture || '/assets/user_image.jpg'}
                                                className="rounded-circle me-3 border border-3 border-white shadow-sm"
                                                style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                                                alt="Profile"
                                            />
                                            <div>
                                                <h6 className="fw-bold mb-0">{invoice.student?.student_name}</h6>
                                                <p className="text-muted smaller mb-0">Invoice #{invoice.invoice_number}</p>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <div className="d-flex justify-content-between py-2 border-bottom border-light">
                                                <span className="text-muted">Course / Group</span>
                                                <span className="fw-bold">{invoice.group?.group_name || 'Individual'}</span>
                                            </div>
                                            <div className="d-flex justify-content-between py-2 border-bottom border-light">
                                                <span className="text-muted">Total Amount</span>
                                                <span className="fw-bold">{invoice.amount} EGP</span>
                                            </div>
                                            <div className="d-flex justify-content-between py-2 border-bottom border-light">
                                                <span className="text-muted">Total Discount</span>
                                                <span className="text-danger fw-bold">-{discountAmount} EGP</span>
                                            </div>
                                            <div className="d-flex justify-content-between py-2 border-bottom border-light">
                                                <span className="text-muted">Final Amount</span>
                                                <span className="fw-bold text-dark">{finalAmount} EGP</span>
                                            </div>
                                            <div className="d-flex justify-content-between py-2 border-bottom border-light">
                                                <span className="text-muted">Already Paid</span>
                                                <span className="text-success fw-bold">{invoice.amount_paid} EGP</span>
                                            </div>
                                            <div className="d-flex justify-content-between py-3">
                                                <span className="fw-bold fs-5">Balance Due</span>
                                                <span className="fw-bold fs-5 text-primary">{balanceDue} EGP</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Old Invoices */}
                                {oldInvoices.length > 0 && (
                                    <div className="card border-0 shadow-sm rounded-4">
                                        <div className="card-header bg-white border-0 py-3">
                                            <h6 className="fw-bold mb-0"><i className="fas fa-history me-2 text-warning"></i> Pending Other Invoices</h6>
                                        </div>
                                        <div className="card-body p-0">
                                            <div className="list-group list-group-flush">
                                                {oldInvoices.map(old => (
                                                    <Link key={old.invoice_id} href={route('student.payment.show', { id: old.invoice_id })} className="list-group-item list-group-item-action p-3 border-light border-start-0 border-end-0">
                                                        <div className="d-flex justify-content-between align-items-center">
                                                            <div>
                                                                <div className="fw-bold small">{old.invoice_number}</div>
                                                                <div className="text-muted smaller">Balance: {old.amount - old.amount_paid - (old.discount_amount || 0)} EGP</div>
                                                            </div>
                                                            <i className="fas fa-chevron-right text-muted smaller"></i>
                                                        </div>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <style dangerouslySetInnerHTML={{
                    __html: `
                    .smaller { font-size: 0.8rem; }
                    .space-y-3 > * + * { margin-top: 0.75rem; }
                `}} />
            </div>
        </AuthenticatedLayout>
    );
}
