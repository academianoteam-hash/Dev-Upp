import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Swal from 'sweetalert2';

export default function SalaryPay({
    salary,
    paid_amount,
    remaining_amount,
    available_payment,
    max_allowed,
    teachers,
    pendingBonuses,
    pendingDeductions,
    total_pending_bonuses,
    total_pending_deductions,
    outgoingTransfers,
    incomingTransfers,
    outgoing_transfers_total,
    outgoing_paid_transfers_total,
    outgoing_pending_transfers_total,
    incoming_transfers_total,
    incoming_paid_transfers_total,
    incoming_pending_transfers_total,
    max_allowed_with_transfers
}) {
    const { data, setData, post, processing, errors } = useForm({
        payment_amount: '',
        payment_method: 'cash',
        notes: ''
    });

    const { 
        data: transferData, 
        setData: setTransferData, 
        post: postTransfer, 
        processing: processingTransfer, 
        errors: transferErrors,
        reset: resetTransfer
    } = useForm({
        target_teacher_id: '',
        transfer_type: 'amount',
        transfer_amount: '',
        notes: ''
    });

    const submit = (e) => {
        e.preventDefault();
        console.log('Submitting payment form...', data);

        if (Number(data.payment_amount) <= 0) {
            console.warn('Validation failed: amount <= 0');
            Swal.fire('Error', 'Amount must be greater than zero.', 'error');
            return;
        }

        if (Number(data.payment_amount) > Number(max_allowed_with_transfers)) {
            console.warn('Validation failed: amount > max_allowed');
            Swal.fire(
                'Payment Exceeds Allowed Limit!',
                `Maximum allowed payment is ${Number(max_allowed_with_transfers).toLocaleString()} EGP based on collected student payments and pending transfers.`,
                'warning'
            );
            return;
        }

        post(route('salaries.process-payment', salary.uuid ?? salary.salary_id), {
            onSuccess: () => {
                console.log('Payment success!');
                Swal.fire({
                    icon: 'success',
                    title: 'Payment Recorded',
                    text: 'The payment has been successfully recorded.',
                    timer: 2000,
                    showConfirmButton: false
                });
            },
            onError: (errors) => {
                console.error('Payment failed with errors:', errors);
                let errorMsg = 'Please correct the errors and try again.';
                if (errors.error) errorMsg = errors.error;
                else if (Object.keys(errors).length > 0) {
                    errorMsg = Object.values(errors).flat().join('\n');
                }
                Swal.fire('Payment Failed', errorMsg, 'error');
            }
        });
    };

    const submitTransfer = (e) => {
        e.preventDefault();
        
        if (Number(transferData.transfer_amount) <= 0) {
            Swal.fire('Error', 'Amount must be greater than zero.', 'error');
            return;
        }

        if (Number(transferData.transfer_amount) > Number(remaining_amount)) {
            Swal.fire(
                'Amount Exceeds Balance!',
                `The maximum you can transfer is ${Number(remaining_amount).toLocaleString()} EGP (Total Remaining Balance).`,
                'warning'
            );
            return;
        }

        if (!transferData.target_teacher_id) {
            Swal.fire('Error', 'Please select a teacher to transfer to.', 'error');
            return;
        }

        postTransfer(route('salaries.transfer', salary.uuid ?? salary.salary_id), {
            onSuccess: () => {
                resetTransfer();
                document.getElementById('closeTransferModal').click();
                
                Swal.fire({
                    icon: 'success',
                    title: 'Transfer Successful',
                    text: 'The amount has been transferred correctly.',
                    timer: 2000,
                    showConfirmButton: false
                });
            },
            onError: (errors) => {
                let errorMsg = 'Please correct the errors and try again.';
                if (errors.error) errorMsg = errors.error;
                else if (Object.keys(errors).length > 0) {
                    errorMsg = Object.values(errors).flat().join('\n');
                }
                Swal.fire('Transfer Failed', errorMsg, 'error');
            }
        });
    };

    const FinancialSummaryBox = ({ title, amount, type }) => (
        <div className={`p-3 rounded-3 mb-3 border d-flex justify-content-between align-items-center ${type === 'success' ? 'bg-success bg-opacity-10 border-success border-opacity-25' :
            type === 'warning' ? 'bg-warning bg-opacity-10 border-warning border-opacity-25' :
                type === 'danger' ? 'bg-danger bg-opacity-10 border-danger border-opacity-25' :
                    'bg-light border-light'
            }`}>
            <span className={`fw-bold small text-uppercase ${type === 'success' ? 'text-success' :
                type === 'warning' ? 'text-warning-emphasis' :
                    type === 'danger' ? 'text-danger' :
                        'text-dark'
                }`}>{title}</span>
            <span className={`fw-bold fs-5 ${type === 'success' ? 'text-success' :
                type === 'warning' ? 'text-warning-emphasis' :
                    type === 'danger' ? 'text-danger' :
                        'text-dark'
                }`}>{Number(amount).toLocaleString()} EGP</span>
        </div>
    );

    return (
        <AuthenticatedLayout>
            <Head title={`Record Payment - ${salary.teacher_name}`} />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                <div className="row mb-4 align-items-center">
                    <div className="col-md-8">
                        <Link href={route('salaries.index')} className="text-decoration-none text-muted mb-2 d-inline-block">
                            <i className="fas fa-arrow-left me-2"></i> Back to Salaries
                        </Link>
                        <h2 className="fw-bold text-dark mb-0 d-flex align-items-center gap-3">
                            <i className="fas fa-hand-holding-dollar text-success"></i>
                            Record Payment
                        </h2>
                        <p className="text-muted mb-0">For {salary.teacher_name} ({salary.month})</p>
                    </div>
                </div>

                <div className="row g-4 justify-content-center">
                    {/* Left Column: Payment Form */}
                    <div className="col-lg-7">
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
                            <div className="card-header bg-white p-4 border-bottom-0">
                                <h5 className="fw-bold mb-0 text-dark">Payment Details</h5>
                            </div>

                            <div className="card-body p-4 pt-0">
                                <div className="p-4 bg-success bg-opacity-10 rounded-4 border border-success border-opacity-25 mb-4 text-center">
                                    <h6 className="fw-bold text-success text-uppercase small mb-1">Maximum Allowed Payment</h6>
                                    <h2 className="fw-bold text-success mb-0 display-5">{Number(max_allowed_with_transfers).toLocaleString()} <span className="fs-5 text-success opacity-75 fw-normal">EGP</span></h2>
                                    {max_allowed_with_transfers < remaining_amount && (
                                        <p className="small text-danger mt-2 mb-0">
                                            <i className="fas fa-exclamation-triangle me-1"></i>
                                            Cannot pay full remaining balance ({Number(remaining_amount).toLocaleString()} EGP) because student payments have not been fully collected yet.
                                        </p>
                                    )}
                                </div>

                                <form onSubmit={submit}>
                                    <div className="row g-4">
                                        <div className="col-md-12">
                                            <label className="form-label fw-bold text-dark small mb-1">Amount to Pay <span className="text-danger">*</span></label>
                                            <div className="input-group shadow-sm overflow-hidden rounded-3">
                                                    <input
                                                        type="number"
                                                        step="0.01"
                                                        max={max_allowed_with_transfers}
                                                        className={`form-control border-0 py-3 fs-5 fw-bold text-success ${errors.payment_amount ? 'is-invalid' : ''}`}
                                                        value={data.payment_amount}
                                                        onChange={e => setData('payment_amount', e.target.value)}
                                                        placeholder="0.00"
                                                        required
                                                    />
                                                    <span className="input-group-text bg-light border-0 text-muted fw-bold">EGP</span>
                                                </div>
                                                {errors.payment_amount && <div className="text-danger small mt-1 ps-2">{errors.payment_amount}</div>}

                                                <div className="d-flex gap-2 mt-2">
                                                    <button type="button" className="btn btn-sm btn-outline-success rounded-pill px-3" onClick={() => setData('payment_amount', max_allowed_with_transfers)}>
                                                        Max Allowed ({Number(max_allowed_with_transfers).toLocaleString()})
                                                    </button>
                                                    {remaining_amount <= max_allowed_with_transfers && (
                                                        <button type="button" className="btn btn-sm btn-outline-primary rounded-pill px-3" onClick={() => setData('payment_amount', remaining_amount)}>
                                                            Full Balance ({Number(remaining_amount).toLocaleString()})
                                                        </button>
                                                    )}
                                            </div>
                                        </div>

                                        <div className="col-md-12">
                                            <label className="form-label fw-bold text-dark small mb-1">Payment Method <span className="text-danger">*</span></label>
                                            <div className="row g-3">
                                                <div className="col-4">
                                                    <input type="radio" className="btn-check" name="payment_method" id="method_cash" value="cash" checked={data.payment_method === 'cash'} onChange={e => setData('payment_method', e.target.value)} />
                                                    <label className="btn btn-outline-secondary w-100 py-3 rounded-3 shadow-sm d-flex flex-column align-items-center gap-2" htmlFor="method_cash">
                                                        <i className="fas fa-money-bill-wave fs-4"></i>
                                                        <span className="fw-bold small">Cash</span>
                                                    </label>
                                                </div>
                                                <div className="col-4">
                                                    <input type="radio" className="btn-check" name="payment_method" id="method_bank" value="bank_transfer" checked={data.payment_method === 'bank_transfer'} onChange={e => setData('payment_method', e.target.value)} />
                                                    <label className="btn btn-outline-secondary w-100 py-3 rounded-3 shadow-sm d-flex flex-column align-items-center gap-2" htmlFor="method_bank">
                                                        <i className="fas fa-university fs-4"></i>
                                                        <span className="fw-bold small">Bank Transfer</span>
                                                    </label>
                                                </div>
                                                <div className="col-4">
                                                    <input type="radio" className="btn-check" name="payment_method" id="method_wallet" value="vodafone_cash" checked={data.payment_method === 'vodafone_cash'} onChange={e => setData('payment_method', e.target.value)} />
                                                    <label className="btn btn-outline-secondary w-100 py-3 rounded-3 shadow-sm d-flex flex-column align-items-center gap-2" htmlFor="method_wallet">
                                                        <i className="fas fa-wallet fs-4"></i>
                                                        <span className="fw-bold small">E-Wallet</span>
                                                    </label>
                                                </div>
                                            </div>
                                            {errors.payment_method && <div className="text-danger small mt-1 ps-2">{errors.payment_method}</div>}
                                        </div>

                                        <div className="col-md-12">
                                            <div className="form-floating shadow-sm rounded-3 overflow-hidden">
                                                <textarea
                                                    className={`form-control bg-white border-0 ${errors.notes ? 'is-invalid' : ''}`}
                                                    id="notesTextarea"
                                                    style={{ height: '100px' }}
                                                    value={data.notes}
                                                    onChange={e => setData('notes', e.target.value)}
                                                    placeholder="Add any payment notes or references..."
                                                ></textarea>
                                                <label htmlFor="notesTextarea">Payment Notes / Reference No.</label>
                                            </div>
                                            {errors.notes && <div className="text-danger small mt-1 ps-2">{errors.notes}</div>}
                                            {errors.error && (
                                                <div className="alert alert-danger mt-3 d-flex align-items-center gap-2 rounded-3 border-0 shadow-sm py-2 px-3 small">
                                                    <i className="fas fa-exclamation-circle"></i>
                                                    <span className="fw-bold">{errors.error}</span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="col-12 mt-4 pt-3 border-top">
                                            <button
                                                type="submit"
                                                className="btn btn-success w-100 rounded-pill py-3 fw-bold shadow hover-transform d-flex justify-content-center align-items-center text-uppercase"
                                                disabled={processing || max_allowed_with_transfers <= 0}
                                            >
                                                {processing ? (
                                                    <><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Processing...</>
                                                ) : (
                                                    <><i className="fas fa-check-circle me-2"></i> Confirm Payment</>
                                                )}
                                            </button>
                                            {max_allowed_with_transfers <= 0 && (
                                                <div className="text-center text-danger small mt-2 fw-bold">
                                                    Cannot process payment. Available balance is zero or negative.
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Financial Summary */}
                    <div className="col-lg-5">
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                            <div className="card-header bg-white p-4 border-bottom">
                                <h5 className="fw-bold mb-0 text-dark">Financial Summary</h5>
                            </div>
                            <div className="card-body p-4 bg-light">
                                <FinancialSummaryBox title="Total Base Salary" amount={salary.teacher_share} type="default" />

                                <div className="d-flex justify-content-between mb-2 px-2 small text-muted">
                                    <span>Bonuses</span>
                                    <span className="text-success">+{Number(salary.bonuses || 0).toLocaleString()} EGP</span>
                                </div>
                                <div className="d-flex justify-content-between mb-3 px-2 small text-muted">
                                    <span>Deductions</span>
                                    <span className="text-danger">-{Number(salary.deductions || 0).toLocaleString()} EGP</span>
                                </div>

                                <FinancialSummaryBox title="Net Target Salary" amount={salary.net_salary} type="primary" />

                                <div className="d-flex justify-content-between mb-2 px-2 small text-success fw-bold">
                                    <span>Already Paid</span>
                                    <span>{Number(paid_amount).toLocaleString()} EGP</span>
                                </div>

                                <div className="d-flex justify-content-between mb-3 px-2 small text-danger fw-bold">
                                    <span>Remaining Balance</span>
                                    <span>{Number(remaining_amount).toLocaleString()} EGP</span>
                                </div>

                                <hr className="my-4 border-secondary opacity-25" />

                                <h6 className="fw-bold text-dark small mb-3 text-uppercase">Availability Calculation</h6>

                                <div className="d-flex justify-content-between mb-2 px-2 small text-muted">
                                    <span>Collected from Students</span>
                                    <span>{Number(available_payment).toLocaleString()} EGP</span>
                                </div>

                                {(total_pending_bonuses > 0 || total_pending_deductions > 0) && (
                                    <>
                                        <div className="d-flex justify-content-between mb-2 px-2 small text-muted">
                                            <span>Pending Bonuses</span>
                                            <span className="text-success">+{Number(total_pending_bonuses).toLocaleString()} EGP</span>
                                        </div>
                                        <div className="d-flex justify-content-between mb-2 px-2 small text-muted">
                                            <span>Pending Deductions</span>
                                            <span className="text-danger">-{Number(total_pending_deductions).toLocaleString()} EGP</span>
                                        </div>
                                    </>
                                )}

                                {(incoming_transfers_total > 0 || outgoing_transfers_total > 0) && (
                                    <>
                                        <div className="d-flex justify-content-between mb-2 px-2 small text-muted">
                                            <span>Incoming Transfers</span>
                                            <span className="text-success">+{Number(incoming_transfers_total).toLocaleString()} EGP</span>
                                        </div>
                                        <div className="d-flex justify-content-between mb-2 px-2 small text-muted">
                                            <span>Outgoing Transfers</span>
                                            <span className="text-danger">-{Number(outgoing_transfers_total).toLocaleString()} EGP</span>
                                        </div>
                                    </>
                                )}

                                <div className="p-3 bg-white rounded-3 shadow-sm border border-light mt-3">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="fw-bold text-dark small text-uppercase">Liquid Available</span>
                                        <span className={`fw-bold fs-5 ${max_allowed_with_transfers > 0 ? 'text-success' : 'text-danger'}`}>
                                            {Number(max_allowed_with_transfers).toLocaleString()} EGP
                                        </span>
                                    </div>
                                    <div className="progress mt-2" style={{ height: '6px' }}>
                                        <div
                                            className="progress-bar bg-success"
                                            role="progressbar"
                                            style={{ width: `${Math.min(100, Math.max(0, (max_allowed_with_transfers / remaining_amount) * 100))}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="d-grid gap-2 mt-3">
                            <button type="button" className="btn btn-primary rounded-pill border-2 fw-bold text-uppercase small py-2" data-bs-toggle="modal" data-bs-target="#transferModal">
                                <i className="fas fa-random me-2"></i> Transfer to Teacher
                            </button>
                            <Link href={route('salaries.transfers')} className="btn btn-outline-primary rounded-pill border-2 fw-bold text-uppercase small py-2">
                                <i className="fas fa-exchange-alt me-2"></i> Manage Transfers
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Transfer Modal */}
            <div className="modal fade" id="transferModal" tabIndex="-1" aria-labelledby="transferModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content border-0 rounded-4 shadow">
                        <div className="modal-header border-bottom-0 pb-0">
                            <h5 className="modal-title fw-bold text-primary" id="transferModalLabel">
                                <i className="fas fa-exchange-alt me-2"></i> Transfer Balance
                            </h5>
                            <button type="button" className="btn-close" id="closeTransferModal" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body p-4">
                            <div className="alert alert-primary bg-primary bg-opacity-10 border-0 rounded-3 mb-4">
                                <p className="mb-0 small fw-bold text-primary-emphasis">
                                    <i className="fas fa-info-circle me-1"></i> Max Transferable: {Number(remaining_amount).toLocaleString()} EGP
                                </p>
                            </div>
                            
                            <form onSubmit={submitTransfer}>
                                <div className="mb-3">
                                    <label className="form-label fw-bold small text-dark">Target Teacher <span className="text-danger">*</span></label>
                                    <select 
                                        className={`form-select bg-light border-0 py-2 ${transferErrors.target_teacher_id ? 'is-invalid' : ''}`}
                                        value={transferData.target_teacher_id}
                                        onChange={e => setTransferData('target_teacher_id', e.target.value)}
                                        required
                                    >
                                        <option value="">Select a teacher...</option>
                                        {teachers && teachers.map(t => (
                                            <option key={t.teacher_id} value={t.teacher_id}>
                                                {t.teacher_name}
                                            </option>
                                        ))}
                                    </select>
                                    {transferErrors.target_teacher_id && <div className="invalid-feedback">{transferErrors.target_teacher_id}</div>}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold small text-dark">Amount to Transfer <span className="text-danger">*</span></label>
                                    <div className="input-group overflow-hidden rounded-3 shadow-sm">
                                        <input
                                            type="number"
                                            step="0.01"
                                            max={remaining_amount}
                                            className={`form-control border-0 py-2 ${transferErrors.transfer_amount ? 'is-invalid' : ''}`}
                                            value={transferData.transfer_amount}
                                            onChange={e => setTransferData('transfer_amount', e.target.value)}
                                            placeholder="0.00"
                                            required
                                        />
                                        <span className="input-group-text bg-light border-0 fw-bold">EGP</span>
                                    </div>
                                    <div className="text-end mt-1">
                                        <button type="button" className="btn btn-sm btn-link text-decoration-none p-0 fw-bold text-primary" onClick={() => setTransferData('transfer_amount', remaining_amount)}>
                                            Transfer Full Balance ({Number(remaining_amount).toLocaleString()})
                                        </button>
                                    </div>
                                    {transferErrors.transfer_amount && <div className="text-danger small mt-1">{transferErrors.transfer_amount}</div>}
                                </div>

                                <div className="mb-4">
                                    <label className="form-label fw-bold small text-dark">Notes / Reason (Optional)</label>
                                    <textarea
                                        className={`form-control bg-light border-0 ${transferErrors.notes ? 'is-invalid' : ''}`}
                                        rows="2"
                                        value={transferData.notes}
                                        onChange={e => setTransferData('notes', e.target.value)}
                                        placeholder="Reason for transfer..."
                                    ></textarea>
                                    {transferErrors.notes && <div className="text-danger small mt-1">{transferErrors.notes}</div>}
                                </div>
                                
                                {transferErrors.error && (
                                    <div className="alert alert-danger mt-3 d-flex align-items-center gap-2 rounded-3 border-0 shadow-sm py-2 px-3 small">
                                        <i className="fas fa-exclamation-circle"></i>
                                        <span className="fw-bold">{transferErrors.error}</span>
                                    </div>
                                )}

                                <button 
                                    type="submit" 
                                    className="btn btn-primary w-100 rounded-pill py-3 fw-bold text-uppercase shadow-sm hover-transform mt-2"
                                    disabled={processingTransfer || remaining_amount <= 0}
                                >
                                    {processingTransfer ? (
                                        <><span className="spinner-border spinner-border-sm me-2"></span> Processing...</>
                                    ) : (
                                        <><i className="fas fa-paper-plane me-2"></i> Confirm Transfer</>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .btn-outline-secondary:hover {
                    background-color: #f8f9fa;
                    color: #495057;
                    border-color: #ced4da;
                }
                .btn-check:checked + .btn-outline-secondary {
                    background-color: #e8f5e9;
                    color: #198754;
                    border-color: #198754;
                }
                .hover-transform {
                    transition: transform 0.2s ease-in-out;
                }
                .hover-transform:hover:not(:disabled) {
                    transform: translateY(-2px);
                }
            `}} />
        </AuthenticatedLayout>
    );
}
