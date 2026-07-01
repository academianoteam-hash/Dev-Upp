import React from 'react';
import { useForm, Link, Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Add({ categories, payment_methods }) {
    const { data, setData, post, processing, errors } = useForm({
        category: '',
        payment_method: '',
        amount: '',
        description: '',
        expense_date: new Date().toISOString().split('T')[0],
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('expenses.store'), {
            onSuccess: () => {
                // Success handled by layout flash messages
            }
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Add New Expense" />

            <div className="container-fluid py-4">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        {/* Header */}
                        <div className="d-flex align-items-center mb-4">
                            <Link href={route('expenses.index')} className="btn btn-light rounded-circle shadow-sm me-3 p-2 hover-lift">
                                <i className="fas fa-arrow-left fa-lg text-primary"></i>
                            </Link>
                            <div>
                                <h2 className="fw-bold text-dark mb-1">Add New Expense</h2>
                                <p className="text-muted small mb-0 fw-medium">Record a new academy expenditure with full details</p>
                            </div>
                        </div>

                        {/* Form Card */}
                        <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
                            <div className="card-body p-4 p-md-5">
                                <form onSubmit={handleSubmit}>
                                    <div className="row g-4">
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark smaller text-uppercase letter-spacing-1">Expense Category</label>
                                            <select
                                                className={`form-select bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.category ? 'is-invalid border-danger border-1' : ''}`}
                                                value={data.category}
                                                onChange={e => setData('category', e.target.value)}
                                                required
                                            >
                                                <option value="">-- Select Category --</option>
                                                {categories && Object.entries(categories).map(([key, label]) => (
                                                    <option key={key} value={label}>{label}</option>
                                                ))}
                                            </select>
                                            {errors.category && <div className="invalid-feedback fw-bold">{errors.category}</div>}
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark smaller text-uppercase letter-spacing-1">Payment Method</label>
                                            <select
                                                className={`form-select bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.payment_method ? 'is-invalid border-danger border-1' : ''}`}
                                                value={data.payment_method}
                                                onChange={e => setData('payment_method', e.target.value)}
                                            >
                                                <option value="">-- Select Method --</option>
                                                {payment_methods && Object.entries(payment_methods).map(([key, label]) => (
                                                    <option key={key} value={label}>{label}</option>
                                                ))}
                                            </select>
                                            {errors.payment_method && <div className="invalid-feedback fw-bold">{errors.payment_method}</div>}
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark smaller text-uppercase letter-spacing-1">Amount ($)</label>
                                            <div className="input-group bg-light rounded-3 overflow-hidden border-0">
                                                <span className="input-group-text bg-transparent border-0 px-4">
                                                    <i className="fas fa-dollar-sign text-primary"></i>
                                                </span>
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    className={`form-control bg-transparent border-0 py-3 shadow-none fw-bold ${errors.amount ? 'is-invalid' : ''}`}
                                                    placeholder="0.00"
                                                    value={data.amount}
                                                    onChange={e => setData('amount', e.target.value)}
                                                    required
                                                />
                                            </div>
                                            {errors.amount && <div className="text-danger smaller fw-bold mt-2"><i className="fas fa-exclamation-circle me-1"></i> {errors.amount}</div>}
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark smaller text-uppercase letter-spacing-1">Date of Expenditure</label>
                                            <div className="input-group bg-light rounded-3 overflow-hidden border-0">
                                                <span className="input-group-text bg-transparent border-0 px-4">
                                                    <i className="fas fa-calendar-day text-primary"></i>
                                                </span>
                                                <input
                                                    type="date"
                                                    className={`form-control bg-transparent border-0 py-3 shadow-none ${errors.expense_date ? 'is-invalid' : ''}`}
                                                    value={data.expense_date}
                                                    onChange={e => setData('expense_date', e.target.value)}
                                                    required
                                                />
                                            </div>
                                            {errors.expense_date && <div className="text-danger smaller fw-bold mt-2"><i className="fas fa-exclamation-circle me-1"></i> {errors.expense_date}</div>}
                                        </div>

                                        <div className="col-12">
                                            <label className="form-label fw-bold text-dark smaller text-uppercase letter-spacing-1">Detailed Description</label>
                                            <textarea
                                                className={`form-control bg-light border-0 py-3 px-4 rounded-3 shadow-none ${errors.description ? 'is-invalid border-danger border-1' : ''}`}
                                                rows="4"
                                                placeholder="Provide detailed information about this expense..."
                                                value={data.description}
                                                onChange={e => setData('description', e.target.value)}
                                                required
                                            ></textarea>
                                            {errors.description && <div className="invalid-feedback fw-bold">{errors.description}</div>}
                                        </div>

                                        <div className="col-12 mt-5">
                                            <button
                                                type="submit"
                                                className="btn btn-primary w-100 py-3 rounded-3 shadow-lg hover-lift fw-bold text-uppercase letter-spacing-2"
                                                disabled={processing}
                                            >
                                                {processing ? (
                                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                ) : (
                                                    <i className="fas fa-save me-2"></i>
                                                )}
                                                Save Expense Record
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Enhanced Notice Card */}
                        <div className="mt-4 p-4 bg-white rounded-4 border-0 shadow-sm border-start border-4 border-primary">
                            <div className="d-flex align-items-center">
                                <div className="bg-primary bg-opacity-10 p-3 rounded-circle me-4">
                                    <i className="fas fa-shield-alt text-primary fa-lg"></i>
                                </div>
                                <div>
                                    <h6 className="fw-bold mb-1 text-dark">Audit & Approval Process</h6>
                                    <p className="text-muted smaller mb-0 fw-medium">This expense will be marked as <span className="text-warning fw-bold text-uppercase">Pending</span>. It requires verification by a supervisor before affecting financial reports.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .hover-lift { transition: all 0.2s ease; }
                .hover-lift:hover { transform: translateY(-3px); box-shadow: 0 1rem 3rem rgba(0,0,0,.1) !important; }
                .letter-spacing-1 { letter-spacing: 1px; }
                .letter-spacing-2 { letter-spacing: 2px; }
                .smaller { font-size: 0.75rem; }
            ` }} />
        </AuthenticatedLayout>
    );
}
