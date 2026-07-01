import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Swal from 'sweetalert2';

export default function InvoiceEdit({ invoice, groups, students }) {
    const { data, setData, put, processing, errors } = useForm({
        student_id: invoice.student_id || '',
        group_id: invoice.group_id || '',
        description: invoice.description || '',
        amount: invoice.amount || '',
        discount_percent: invoice.discount_percent || 0,
        due_date: invoice.due_date ? new Date(invoice.due_date).toISOString().split('T')[0] : '',
        reset_payments: false
    });

    const [finalAmount, setFinalAmount] = useState((invoice.amount * (1 - (invoice.discount_percent / 100))).toFixed(2));

    const handleAmountChange = (field, value) => {
        setData(field, value);

        let newAmount = field === 'amount' ? parseFloat(value || 0) : parseFloat(data.amount || 0);
        let newDiscount = field === 'discount_percent' ? parseFloat(value || 0) : parseFloat(data.discount_percent || 0);

        setFinalAmount((newAmount * (1 - (newDiscount / 100))).toFixed(2));
    };

    const submit = (e) => {
        e.preventDefault();

        // Show warning if reset payments is checked
        if (data.reset_payments) {
            Swal.fire({
                title: 'Reset Payments?',
                text: "You are about to delete all previous payments and reset this invoice to pending status. This cannot be undone!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#d33',
                cancelButtonColor: '#6c757d',
                confirmButtonText: 'Yes, reset and update!'
            }).then((result) => {
                if (result.isConfirmed) {
                    executePut();
                }
            });
        } else {
            executePut();
        }
    };

    const executePut = () => {
        put(route('invoices.update', invoice.uuid ?? invoice.invoice_id), {
            onSuccess: () => {
                Swal.fire({
                    icon: 'success',
                    title: 'Updated!',
                    text: 'Invoice updated successfully',
                    timer: 2000,
                    showConfirmButton: false
                });
            }
        });
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'paid': return <span className="badge bg-success bg-opacity-10 text-success border border-success px-3 py-2 rounded-pill fs-6"><i className="fas fa-check-circle me-1"></i> Paid in Full</span>;
            case 'partial': return <span className="badge bg-warning bg-opacity-10 text-warning border border-warning px-3 py-2 rounded-pill fs-6"><i className="fas fa-adjust me-1"></i> Partially Paid</span>;
            case 'pending':
            case 'unpaid': return <span className="badge bg-danger bg-opacity-10 text-danger border border-danger px-3 py-2 rounded-pill fs-6"><i className="fas fa-times-circle me-1"></i> Unpaid</span>;
            default: return <span className="badge bg-secondary">Unknown</span>;
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Invoice #${invoice.invoice_number}`} />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                <div className="row mb-4 align-items-center">
                    <div className="col-md-8">
                        <Link href={route('invoices.index')} className="text-decoration-none text-muted mb-2 d-inline-block">
                            <i className="fas fa-arrow-left me-2"></i> Back to Invoices
                        </Link>
                        <h2 className="fw-bold text-dark mb-0 d-flex align-items-center gap-3">
                            <i className="fas fa-file-invoice-dollar text-primary"></i>
                            Edit Invoice {invoice.invoice_number}
                            {getStatusBadge(invoice.status)}
                        </h2>
                    </div>
                </div>

                <div className="row g-4 justify-content-center">
                    <div className="col-lg-8">
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div className="card-header bg-white p-4 border-bottom-0">
                                <h5 className="fw-bold mb-0 text-dark">Invoice Details</h5>
                            </div>

                            <div className="card-body p-4 pt-0">
                                <form onSubmit={submit}>
                                    <div className="row g-4">
                                        <div className="col-md-6">
                                            <div className="form-floating shadow-sm rounded-3 overflow-hidden">
                                                <select
                                                    className={`form-select bg-white border-0 ${errors.student_id ? 'is-invalid' : ''}`}
                                                    id="studentSelect"
                                                    value={data.student_id}
                                                    onChange={e => setData('student_id', e.target.value)}
                                                    required
                                                >
                                                    <option value="">Select Student...</option>
                                                    {students.map(s => (
                                                        <option key={s.student_id} value={s.student_id}>{s.student_name}</option>
                                                    ))}
                                                </select>
                                                <label htmlFor="studentSelect">Student <span className="text-danger">*</span></label>
                                            </div>
                                            {errors.student_id && <div className="text-danger small mt-1 ps-2">{errors.student_id}</div>}
                                        </div>

                                        <div className="col-md-6">
                                            <div className="form-floating shadow-sm rounded-3 overflow-hidden">
                                                <select
                                                    className={`form-select bg-white border-0 ${errors.group_id ? 'is-invalid' : ''}`}
                                                    id="groupSelect"
                                                    value={data.group_id || ''}
                                                    onChange={e => setData('group_id', e.target.value)}
                                                >
                                                    <option value="">No Group (Individual)</option>
                                                    {groups.map(g => (
                                                        <option key={g.group_id} value={g.group_id}>{g.group_name}</option>
                                                    ))}
                                                </select>
                                                <label htmlFor="groupSelect">Group (Optional)</label>
                                            </div>
                                            {errors.group_id && <div className="text-danger small mt-1 ps-2">{errors.group_id}</div>}
                                        </div>

                                        <div className="col-12">
                                            <div className="form-floating shadow-sm rounded-3 overflow-hidden">
                                                <input
                                                    type="text"
                                                    className={`form-control bg-white border-0 ${errors.description ? 'is-invalid' : ''}`}
                                                    id="descriptionInput"
                                                    value={data.description}
                                                    onChange={e => setData('description', e.target.value)}
                                                    placeholder="Monthly Tuition Details"
                                                    required
                                                />
                                                <label htmlFor="descriptionInput">Description <span className="text-danger">*</span></label>
                                            </div>
                                            {errors.description && <div className="text-danger small mt-1 ps-2">{errors.description}</div>}
                                        </div>

                                        <div className="col-12 mt-4 pt-4 border-top">
                                            <h6 className="fw-bold text-muted mb-3 text-uppercase small">Financial Information</h6>
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label fw-bold text-dark small mb-1">Base Amount (EGP)</label>
                                            <div className="input-group shadow-sm rounded-3 overflow-hidden">
                                                <span className="input-group-text bg-light border-0 px-3 fw-bold text-muted">£</span>
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    className={`form-control bg-white border-0 ${errors.amount ? 'is-invalid' : ''}`}
                                                    value={data.amount}
                                                    onChange={e => handleAmountChange('amount', e.target.value)}
                                                    required
                                                />
                                            </div>
                                            {errors.amount && <div className="text-danger small mt-1 ps-2">{errors.amount}</div>}
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label fw-bold text-dark small mb-1">Discount</label>
                                            <div className="input-group shadow-sm rounded-3 overflow-hidden">
                                                <input
                                                    type="number"
                                                    step="0.1"
                                                    max="100"
                                                    className={`form-control bg-white border-0 ${errors.discount_percent ? 'is-invalid' : ''}`}
                                                    value={data.discount_percent}
                                                    onChange={e => handleAmountChange('discount_percent', e.target.value)}
                                                />
                                                <span className="input-group-text bg-light border-0 px-3 fw-bold text-muted">%</span>
                                            </div>
                                            {errors.discount_percent && <div className="text-danger small mt-1 ps-2">{errors.discount_percent}</div>}
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label fw-bold text-dark small mb-1">Due Date</label>
                                            <input
                                                type="date"
                                                className={`form-control shadow-sm rounded-3 border-0 bg-white p-3 py-2 ${errors.due_date ? 'is-invalid' : ''}`}
                                                value={data.due_date}
                                                onChange={e => setData('due_date', e.target.value)}
                                                required
                                            />
                                            {errors.due_date && <div className="text-danger small mt-1 ps-2">{errors.due_date}</div>}
                                        </div>

                                        {/* Financial Summary Box */}
                                        <div className="col-12 mt-4">
                                            <div className="bg-primary bg-opacity-10 rounded-4 p-4 border border-primary border-opacity-25">
                                                <div className="row text-center">
                                                    <div className="col-4 border-end border-primary border-opacity-25">
                                                        <div className="text-muted small fw-bold text-uppercase mb-1">Final Total</div>
                                                        <h4 className="fw-bold text-primary mb-0">{Number(finalAmount).toLocaleString()} <span className="fs-6">EGP</span></h4>
                                                    </div>
                                                    <div className="col-4 border-end border-primary border-opacity-25">
                                                        <div className="text-muted small fw-bold text-uppercase mb-1">Amount Paid</div>
                                                        <h4 className="fw-bold text-success mb-0">{Number(invoice.amount_paid).toLocaleString()} <span className="fs-6">EGP</span></h4>
                                                    </div>
                                                    <div className="col-4">
                                                        <div className="text-muted small fw-bold text-uppercase mb-1">Balance Due</div>
                                                        <h4 className={`fw-bold mb-0 ${(finalAmount - invoice.amount_paid) > 0 ? 'text-danger' : 'text-success'}`}>
                                                            {Math.max(0, finalAmount - invoice.amount_paid).toLocaleString()} <span className="fs-6">EGP</span>
                                                        </h4>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Danger Zone (if invoice has payments) */}
                                        {invoice.amount_paid > 0 && parseFloat(data.amount) !== parseFloat(invoice.amount) && (
                                            <div className="col-12 mt-4">
                                                <div className="alert alert-warning border border-warning border-opacity-50 d-flex align-items-center mb-0 rounded-4">
                                                    <i className="fas fa-exclamation-triangle fs-3 me-3 text-warning"></i>
                                                    <div>
                                                        <h6 className="fw-bold text-dark mb-1">Warning: Changing Amount on Paid Invoice</h6>
                                                        <p className="small text-dark mb-2">
                                                            This invoice already has <strong>{Number(invoice.amount_paid).toLocaleString()} EGP</strong> in payments.
                                                            Changing the total amount could cause inconsistencies in the payment records.
                                                        </p>
                                                        <div className="form-check form-switch mt-2">
                                                            <input
                                                                className="form-check-input"
                                                                type="checkbox"
                                                                role="switch"
                                                                id="resetPaymentsSwitch"
                                                                checked={data.reset_payments}
                                                                onChange={(e) => setData('reset_payments', e.target.checked)}
                                                            />
                                                            <label className="form-check-label fw-bold text-danger small ms-2" htmlFor="resetPaymentsSwitch">
                                                                Delete all existing payments and reset invoice to pending
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        <div className="col-12 mt-4 pt-3 d-flex justify-content-end gap-3 border-top">
                                            <Link href={route('invoices.index')} className="btn btn-light bg-white border shadow-sm rounded-pill px-4 fw-medium">
                                                Cancel
                                            </Link>
                                            <button
                                                type="submit"
                                                className="btn btn-primary rounded-pill px-5 fw-bold shadow-sm d-flex align-items-center"
                                                disabled={processing}
                                            >
                                                {processing ? (
                                                    <><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Saving...</>
                                                ) : (
                                                    <><i className="fas fa-save me-2"></i> Save Changes</>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
