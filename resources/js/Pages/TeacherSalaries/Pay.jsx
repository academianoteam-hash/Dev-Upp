import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

const fmt = (v) => Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function PaySalary({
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
}) {
    const [payAmount, setPayAmount] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('cash');
    const [notes, setNotes] = useState('');
    const [processing, setProcessing] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setProcessing(true);
        router.post(route('teacher-salaries.pay.process', salary.uuid ?? salary.salary_id), {
            amount: payAmount,
            payment_method: paymentMethod,
            notes,
        }, {
            onFinish: () => setProcessing(false),
        });
    };

    const progressPct = max_allowed > 0 ? Math.min(100, (paid_amount / max_allowed) * 100) : 0;

    return (
        <AuthenticatedLayout>
            <Head title={`Pay Salary — ${salary.teacher_name}`} />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="row mb-4 align-items-center">
                    <div className="col">
                        <h2 className="fw-bold text-dark mb-0">
                            <i className="fas fa-money-bill-wave text-success me-2"></i>
                            Pay Salary — {salary.teacher_name}
                        </h2>
                        <p className="text-muted small mb-0">Month: <strong>{salary.month}</strong></p>
                    </div>
                    <div className="col-auto">
                        <Link href={route('teacher-salaries.show', salary.teacher?.uuid ?? salary.teacher_id)} className="btn btn-light border rounded-pill px-4">
                            <i className="fas fa-arrow-left me-2"></i> Back
                        </Link>
                    </div>
                </div>

                <div className="row g-4">
                    {/* Summary */}
                    <div className="col-md-5">
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-header bg-success text-white p-4 border-0 rounded-top-4">
                                <h5 className="fw-bold mb-0"><i className="fas fa-chart-pie me-2"></i>Salary Summary</h5>
                            </div>
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between mb-3 border-bottom pb-3">
                                    <span className="text-muted">Teacher Share</span>
                                    <span className="fw-bold">{fmt(salary.teacher_share)} EGP</span>
                                </div>
                                <div className="d-flex justify-content-between mb-3 border-bottom pb-3">
                                    <span className="text-muted">Available Payment</span>
                                    <span className="fw-bold text-primary">{fmt(available_payment)} EGP</span>
                                </div>
                                <div className="d-flex justify-content-between mb-3 border-bottom pb-3 text-success fw-bold">
                                    <span>Bonuses</span>
                                    <span>+{fmt(total_pending_bonuses)} EGP</span>
                                </div>
                                <div className="d-flex justify-content-between mb-3 border-bottom pb-3 text-danger fw-bold">
                                    <span>Deductions</span>
                                    <span>-{fmt(total_pending_deductions)} EGP</span>
                                </div>
                                <div className="d-flex justify-content-between mb-3 border-bottom pb-3">
                                    <span className="text-muted">Paid So Far</span>
                                    <span className="fw-bold text-success">{fmt(paid_amount)} EGP</span>
                                </div>
                                <div className="d-flex justify-content-between fw-bold fs-5">
                                    <span>Remaining</span>
                                    <span className={remaining_amount > 0 ? 'text-danger' : 'text-success'}>
                                        {fmt(remaining_amount)} EGP
                                    </span>
                                </div>

                                <div className="mt-4">
                                    <div className="d-flex justify-content-between small text-muted mb-1">
                                        <span>Payment Progress</span>
                                        <span>{progressPct.toFixed(1)}%</span>
                                    </div>
                                    <div className="progress rounded-pill" style={{ height: '10px' }}>
                                        <div className={`progress-bar ${progressPct >= 100 ? 'bg-success' : 'bg-primary'}`}
                                            style={{ width: `${progressPct}%` }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Pending Adjustments */}
                        {(pendingBonuses.length > 0 || pendingDeductions.length > 0) && (
                            <div className="card border-0 shadow-sm rounded-4">
                                <div className="card-header bg-white border-0 p-4">
                                    <h6 className="fw-bold mb-0">Pending Adjustments</h6>
                                </div>
                                <div className="card-body p-3">
                                    {pendingBonuses.map((b, i) => (
                                        <div key={i} className="d-flex justify-content-between p-2 mb-1 bg-success bg-opacity-10 rounded-3">
                                            <span className="small">{b.description || 'Bonus'}</span>
                                            <span className="fw-bold text-success small">+{fmt(b.amount)}</span>
                                        </div>
                                    ))}
                                    {pendingDeductions.map((d, i) => (
                                        <div key={i} className="d-flex justify-content-between p-2 mb-1 bg-danger bg-opacity-10 rounded-3">
                                            <span className="small">{d.description || 'Deduction'}</span>
                                            <span className="fw-bold text-danger small">-{fmt(d.amount)}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Payment Form */}
                    <div className="col-md-7">
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-header bg-white border-0 p-4">
                                <h5 className="fw-bold mb-0"><i className="fas fa-cash-register me-2 text-primary"></i>Process Payment</h5>
                            </div>
                            <div className="card-body p-4">
                                <form onSubmit={handleSubmit}>
                                    <div className="mb-4">
                                        <label className="form-label fw-bold small text-uppercase text-muted">Payment Amount (EGP) *</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light fw-bold">EGP</span>
                                            <input type="number" className="form-control form-control-lg"
                                                value={payAmount}
                                                onChange={e => setPayAmount(e.target.value)}
                                                placeholder={`Max: ${fmt(remaining_amount)}`}
                                                step="0.01" min="0.01"
                                                max={remaining_amount}
                                                required />
                                        </div>
                                        <div className="d-flex gap-2 mt-2 flex-wrap">
                                            <button type="button" className="btn btn-sm btn-outline-primary rounded-pill" onClick={() => setPayAmount(remaining_amount)}>
                                                Pay Full ({fmt(remaining_amount)} EGP)
                                            </button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary rounded-pill" onClick={() => setPayAmount(Math.round(remaining_amount / 2 * 100) / 100)}>
                                                Pay Half
                                            </button>
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-bold small text-uppercase text-muted">Payment Method *</label>
                                        <div className="row g-2">
                                            {['cash', 'bank_transfer', 'instapay', 'check'].map(method => (
                                                <div key={method} className="col-6">
                                                    <label className={`p-3 rounded-3 border d-flex align-items-center gap-2 ${paymentMethod === method ? 'bg-primary bg-opacity-10 border-primary' : 'bg-white'}`}
                                                        style={{ cursor: 'pointer' }}>
                                                        <input type="radio" name="payment_method" className="form-check-input"
                                                            value={method} checked={paymentMethod === method}
                                                            onChange={() => setPaymentMethod(method)} />
                                                        <span className="fw-medium small text-capitalize">{method.replace('_', ' ')}</span>
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-bold small text-uppercase text-muted">Notes</label>
                                        <textarea className="form-control rounded-3" rows="2"
                                            value={notes} onChange={e => setNotes(e.target.value)}
                                            placeholder="Optional payment notes..." />
                                    </div>

                                    {remaining_amount <= 0 ? (
                                        <div className="alert alert-success border-0 rounded-3">
                                            <i className="fas fa-check-circle me-2"></i>
                                            This salary has been fully paid!
                                        </div>
                                    ) : (
                                        <button type="submit" className="btn btn-success w-100 rounded-pill py-3 fw-bold shadow" disabled={processing}>
                                            <i className="fas fa-paper-plane me-2"></i>
                                            {processing ? 'Processing...' : 'Process Payment'}
                                        </button>
                                    )}
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
