import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function EditAdjustment({ teacher, adjustment, salaries }) {
    const { data, setData, put, processing, errors } = useForm({
        type: adjustment.type || 'bonus',
        amount: adjustment.amount || '',
        description: adjustment.description || '',
        salary_id: adjustment.salary_id || '',
        payment_status: adjustment.payment_status || 'pending',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('teacher-salaries.adjustment.update', {
            teacher_id: teacher.teacher_id,
            adjustment_id: adjustment.id,
        }));
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Adjustment - ${teacher.teacher_name}`} />

            <div className="container py-5 min-vh-100 bg-light">
                <div className="row justify-content-center">
                    <div className="col-lg-7">
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-header bg-white border-0 p-4 d-flex align-items-center justify-content-between">
                                <div>
                                    <h4 className="fw-bold mb-0">
                                        <i className={`fas fa-${adjustment.type === 'bonus' ? 'plus-circle text-success' : 'minus-circle text-danger'} me-2`}></i>
                                        Edit Adjustment
                                    </h4>
                                    <p className="text-muted small mb-0">For {teacher.teacher_name}</p>
                                </div>
                                <Link href={route('teacher-salaries.show', teacher.uuid ?? teacher.teacher_id)} className="btn btn-light border rounded-pill px-3">
                                    <i className="fas fa-arrow-left me-1"></i> Back
                                </Link>
                            </div>
                            <div className="card-body p-4">
                                <form onSubmit={submit}>
                                    <div className="row g-3 mb-4">
                                        <div className="col-sm-6">
                                            <label className="form-label fw-bold small text-uppercase text-muted">Type *</label>
                                            <div className="d-flex gap-2">
                                                <label className={`flex-1 p-3 rounded-3 border text-center cursor-pointer fw-bold ${data.type === 'bonus' ? 'bg-success bg-opacity-10 border-success text-success' : 'bg-white'}`}
                                                    style={{ cursor: 'pointer', flex: 1 }}>
                                                    <input type="radio" name="type" value="bonus" className="d-none"
                                                        checked={data.type === 'bonus'} onChange={() => setData('type', 'bonus')} />
                                                    <i className="fas fa-plus-circle me-1"></i> Bonus
                                                </label>
                                                <label className={`flex-1 p-3 rounded-3 border text-center cursor-pointer fw-bold ${data.type === 'deduction' ? 'bg-danger bg-opacity-10 border-danger text-danger' : 'bg-white'}`}
                                                    style={{ cursor: 'pointer', flex: 1 }}>
                                                    <input type="radio" name="type" value="deduction" className="d-none"
                                                        checked={data.type === 'deduction'} onChange={() => setData('type', 'deduction')} />
                                                    <i className="fas fa-minus-circle me-1"></i> Deduction
                                                </label>
                                            </div>
                                        </div>
                                        <div className="col-sm-6">
                                            <label className="form-label fw-bold small text-uppercase text-muted">Amount (EGP) *</label>
                                            <div className="input-group">
                                                <span className="input-group-text bg-light fw-bold text-muted">EGP</span>
                                                <input type="number" className={`form-control ${errors.amount ? 'is-invalid' : ''}`}
                                                    value={data.amount} onChange={e => setData('amount', e.target.value)}
                                                    step="0.01" min="0.01" required />
                                                {errors.amount && <div className="invalid-feedback">{errors.amount}</div>}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-bold small text-uppercase text-muted">Description</label>
                                        <textarea className="form-control rounded-3" rows="3"
                                            value={data.description} onChange={e => setData('description', e.target.value)} />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-bold small text-uppercase text-muted">Link to Salary (optional)</label>
                                        <select className="form-select rounded-3" value={data.salary_id}
                                            onChange={e => setData('salary_id', e.target.value)}>
                                            <option value="">— Not linked to a salary —</option>
                                            {salaries.map(s => (
                                                <option key={s.salary_id} value={s.salary_id}>
                                                    {s.month} {s.group_name ? `- ${s.group_name}` : ''}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-bold small text-uppercase text-muted">Status</label>
                                        <select className="form-select rounded-3" value={data.payment_status}
                                            onChange={e => setData('payment_status', e.target.value)}>
                                            <option value="pending">Pending</option>
                                            <option value="paid">Paid</option>
                                        </select>
                                    </div>

                                    <button type="submit" className="btn btn-warning w-100 rounded-pill py-3 fw-bold shadow" disabled={processing}>
                                        <i className="fas fa-save me-2"></i>
                                        {processing ? 'Saving...' : 'Save Changes'}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
