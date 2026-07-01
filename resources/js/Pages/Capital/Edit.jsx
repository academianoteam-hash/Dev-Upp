import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function EditCapital({ capital }) {
    const { data, setData, put, processing, errors } = useForm({
        amount: capital.amount,
        description: capital.description || '',
        addition_date: capital.addition_date?.split('T')[0] || capital.addition_date || '',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('capital.update', capital.id));
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Capital #${capital.id}`} />

            <div className="container py-5 min-vh-100 bg-light">
                <div className="row justify-content-center">
                    <div className="col-lg-7">
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-header bg-white border-0 p-4 d-flex align-items-center justify-content-between">
                                <div>
                                    <h4 className="fw-bold mb-0"><i className="fas fa-edit text-warning me-2"></i> Edit Capital Record</h4>
                                    <p className="text-muted small mb-0">Modify capital addition #{capital.id}</p>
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
                                        />
                                    </div>

                                    <button type="submit" className="btn btn-warning w-100 rounded-pill shadow fw-bold py-3" disabled={processing}>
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
