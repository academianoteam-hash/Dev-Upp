import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function CreateCapital() {
    const today = new Date().toISOString().split('T')[0];
    const { data, setData, post, processing, errors } = useForm({
        amount: '',
        description: '',
        addition_date: today,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('capital.store'));
    };

    return (
        <AuthenticatedLayout>
            <Head title="Add Capital" />

            <div className="container py-5 min-vh-100 bg-light">
                <div className="row justify-content-center">
                    <div className="col-lg-7">
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-header bg-white border-0 p-4 d-flex align-items-center justify-content-between">
                                <div>
                                    <h4 className="fw-bold mb-0"><i className="fas fa-plus-circle text-primary me-2"></i> Add Capital</h4>
                                    <p className="text-muted small mb-0">Record a new capital addition</p>
                                </div>
                                <Link href={route('capital.index')} className="btn btn-light border rounded-pill px-3">
                                    <i className="fas fa-arrow-left me-1"></i> Back
                                </Link>
                            </div>
                            <div className="card-body p-4">
                                <form onSubmit={submit}>
                                    <div className="mb-4">
                                        <label className="form-label fw-bold small text-uppercase text-muted">Amount (EGP) *</label>
                                        <div className="input-group">
                                            <span className="input-group-text text-muted bg-light border-end-0 fw-bold">EGP</span>
                                            <input
                                                type="number"
                                                className={`form-control border-start-0 rounded-end-3 ${errors.amount ? 'is-invalid' : ''}`}
                                                value={data.amount}
                                                onChange={e => setData('amount', e.target.value)}
                                                placeholder="0.00"
                                                step="0.01"
                                                min="0.01"
                                                required
                                            />
                                            {errors.amount && <div className="invalid-feedback">{errors.amount}</div>}
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-bold small text-uppercase text-muted">Date *</label>
                                        <input
                                            type="date"
                                            className={`form-control rounded-3 ${errors.addition_date ? 'is-invalid' : ''}`}
                                            value={data.addition_date}
                                            onChange={e => setData('addition_date', e.target.value)}
                                            required
                                        />
                                        {errors.addition_date && <div className="invalid-feedback">{errors.addition_date}</div>}
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-bold small text-uppercase text-muted">Description</label>
                                        <textarea
                                            className="form-control rounded-3"
                                            value={data.description}
                                            onChange={e => setData('description', e.target.value)}
                                            rows="3"
                                            placeholder="Optional notes about this capital addition..."
                                        />
                                        {errors.description && <div className="invalid-feedback d-block">{errors.description}</div>}
                                    </div>

                                    <button type="submit" className="btn btn-primary w-100 rounded-pill shadow fw-bold py-3" disabled={processing}>
                                        <i className="fas fa-coins me-2"></i>
                                        {processing ? 'Saving...' : 'Add Capital Record'}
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
