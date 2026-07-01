import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function ShowCapital({ capital }) {
    const formatCurrency = (val) => Number(val || 0).toLocaleString();
    const formatDate = (d) => {
        if (!d) return 'N/A';
        return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    const handleDelete = () => {
        if (confirm('Are you sure you want to delete this capital record?')) {
            router.delete(route('capital.destroy', capital.id));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Capital Record #${capital.id}`} />

            <div className="container py-5 min-vh-100 bg-light">
                <div className="row justify-content-center">
                    <div className="col-lg-7">
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div className="card-header bg-warning p-4 d-flex align-items-center justify-content-between">
                                <div>
                                    <h4 className="fw-bold mb-0 text-dark">
                                        <i className="fas fa-coins me-2"></i> Capital Record
                                    </h4>
                                    <p className="text-dark opacity-75 small mb-0">Record #{capital.id}</p>
                                </div>
                                <Link href={route('capital.index')} className="btn btn-dark btn-sm rounded-pill px-3">
                                    <i className="fas fa-arrow-left me-1"></i> Back
                                </Link>
                            </div>
                            <div className="card-body p-5">
                                <div className="row g-4">
                                    <div className="col-12 text-center">
                                        <p className="text-muted small text-uppercase fw-bold mb-1">Amount</p>
                                        <h1 className="fw-bold text-success display-4">+{formatCurrency(capital.amount)} EGP</h1>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="bg-light rounded-4 p-3 text-center">
                                            <p className="text-muted small text-uppercase fw-bold mb-1"><i className="far fa-calendar-alt me-1"></i> Date Added</p>
                                            <p className="fw-bold text-dark mb-0">{formatDate(capital.addition_date)}</p>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="bg-light rounded-4 p-3 text-center">
                                            <p className="text-muted small text-uppercase fw-bold mb-1"><i className="fas fa-user me-1"></i> Added By</p>
                                            <p className="fw-bold text-dark mb-0">{capital.added_by_name || 'Unknown'}</p>
                                        </div>
                                    </div>
                                    {capital.description && (
                                        <div className="col-12">
                                            <div className="bg-light rounded-4 p-4">
                                                <p className="text-muted small text-uppercase fw-bold mb-2"><i className="fas fa-align-left me-1"></i> Description</p>
                                                <p className="text-dark mb-0">{capital.description}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="card-footer bg-white border-0 p-4 d-flex gap-2 justify-content-end">
                                <Link href={route('capital.edit', capital.id)} className="btn btn-warning rounded-pill px-4 fw-bold">
                                    <i className="fas fa-edit me-2"></i> Edit
                                </Link>
                                <button onClick={handleDelete} className="btn btn-danger rounded-pill px-4 fw-bold">
                                    <i className="fas fa-trash me-2"></i> Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
