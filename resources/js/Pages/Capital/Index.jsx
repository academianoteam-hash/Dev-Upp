import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function CapitalIndex({ capital_additions, total_capital }) {
    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this capital record?')) {
            router.delete(route('capital.destroy', id));
        }
    };

    const formatCurrency = (val) => Number(val || 0).toLocaleString();

    const formatDate = (d) => {
        if (!d) return 'N/A';
        return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Capital Management" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="row mb-4 align-items-center">
                    <div className="col">
                        <h2 className="fw-bold text-dark mb-0">
                            <i className="fas fa-coins text-warning me-2"></i> Capital Management
                        </h2>
                        <p className="text-muted mb-0 small">Track all capital additions to the academy</p>
                    </div>
                    <div className="col-auto">
                        <Link href={route('capital.create')} className="btn btn-primary rounded-pill shadow-sm px-4 fw-bold">
                            <i className="fas fa-plus me-2"></i> Add Capital
                        </Link>
                    </div>
                </div>

                {/* Total Capital Card */}
                <div className="card border-0 shadow-sm rounded-4 mb-4 overflow-hidden border-start border-5 border-warning">
                    <div className="card-body p-4 d-flex align-items-center gap-4">
                        <div className="bg-warning bg-opacity-10 text-warning rounded-circle d-flex align-items-center justify-content-center"
                            style={{ width: '64px', height: '64px', flexShrink: 0 }}>
                            <i className="fas fa-landmark fa-2x"></i>
                        </div>
                        <div>
                            <p className="text-muted small text-uppercase fw-bold mb-1">Total Capital</p>
                            <h2 className="fw-bold text-warning mb-0">{formatCurrency(total_capital)} EGP</h2>
                        </div>
                    </div>
                </div>

                {/* Records Table */}
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <div className="card-body p-0">
                        {capital_additions.length === 0 ? (
                            <div className="py-5 text-center text-muted">
                                <i className="fas fa-coins fa-3x mb-3 opacity-25"></i>
                                <p className="mb-0 fw-bold">No capital records found.</p>
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                        <tr>
                                            <th className="px-4 py-3">Date</th>
                                            <th className="px-4 py-3">Amount</th>
                                            <th className="px-4 py-3">Description</th>
                                            <th className="px-4 py-3">Added By</th>
                                            <th className="px-4 py-3 text-end">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {capital_additions.map(record => (
                                            <tr key={record.id} className="border-bottom border-light">
                                                <td className="px-4 py-3">
                                                    <span className="badge bg-light text-dark border rounded-pill px-3 py-2">
                                                        <i className="far fa-calendar-alt me-1 text-muted"></i>
                                                        {formatDate(record.addition_date)}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="fw-bold text-success fs-5">
                                                        +{formatCurrency(record.amount)} <span className="fs-6 text-muted">EGP</span>
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-muted">
                                                    {record.description || <em className="opacity-50">No description</em>}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="d-flex align-items-center gap-2">
                                                        <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center fw-bold"
                                                            style={{ width: '32px', height: '32px', flexShrink: 0 }}>
                                                            {record.added_by_name?.charAt(0)?.toUpperCase() || '?'}
                                                        </div>
                                                        <span className="text-dark small fw-medium">{record.added_by_name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 text-end">
                                                    <div className="d-flex justify-content-end gap-2">
                                                        <Link href={route('capital.show', record.id)} className="btn btn-sm btn-light border rounded-circle" title="View" style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                            <i className="fas fa-eye text-primary" style={{ fontSize: '0.75rem' }}></i>
                                                        </Link>
                                                        <Link href={route('capital.edit', record.id)} className="btn btn-sm btn-light border rounded-circle" title="Edit" style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                            <i className="fas fa-edit text-warning" style={{ fontSize: '0.75rem' }}></i>
                                                        </Link>
                                                        <button onClick={() => handleDelete(record.id)} className="btn btn-sm btn-light border rounded-circle" title="Delete" style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                            <i className="fas fa-trash text-danger" style={{ fontSize: '0.75rem' }}></i>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
