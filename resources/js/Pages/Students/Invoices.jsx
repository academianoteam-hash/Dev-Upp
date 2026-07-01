import React, { useState } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Swal from 'sweetalert2';

export default function StudentInvoices({ student, invoices: initialInvoices, totalAmount, totalPaid, totalBalance, groups }) {
    const [showCreateModal, setShowCreateModal] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        student_id: student.student_id,
        description: '',
        amount: '',
        due_date: new Date().toISOString().split('T')[0],
        group_id: '',
    });

    const submitCreate = (e) => {
        e.preventDefault();
        post(route('student.invoices.create'), {
            onSuccess: () => {
                setShowCreateModal(false);
                reset();
                Swal.fire({
                    icon: 'success',
                    title: 'Success',
                    text: 'Invoice created successfully!',
                    timer: 2000,
                    showConfirmButton: false
                });
            }
        });
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#6c757d',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('invoices.destroy', id), {
                    onSuccess: () => {
                        Swal.fire('Deleted!', 'Invoice has been deleted.', 'success');
                    }
                });
            }
        });
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'paid': return <span className="badge bg-success bg-opacity-10 text-success border border-success px-2 py-1 rounded-pill small">Paid</span>;
            case 'partial': return <span className="badge bg-warning bg-opacity-10 text-warning border border-warning px-2 py-1 rounded-pill small">Partial</span>;
            case 'pending':
            case 'unpaid': return <span className="badge bg-danger bg-opacity-10 text-danger border border-danger px-2 py-1 rounded-pill small">Unpaid</span>;
            default: return <span className="badge bg-secondary px-2 py-1 rounded-pill small">{status}</span>;
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Invoices - ${student.student_name}`} />

            <div className="container-fluid py-4 bg-light min-vh-100">
                {/* Header Section */}
                <div className="row mb-4 align-items-center">
                    <div className="col-md-6">
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb mb-2">
                                <li className="breadcrumb-item"><Link href={route('students.index')}>Students</Link></li>
                                <li className="breadcrumb-item"><Link href={route('student.info.show', { uuid: student.uuid })}>{student.student_name}</Link></li>
                                <li className="breadcrumb-item active">Invoices</li>
                            </ol>
                        </nav>
                        <h2 className="fw-bold text-dark mb-0">🧾 Billing Details</h2>
                        <p className="text-muted mb-0">{student.student_name}</p>
                    </div>
                    <div className="col-md-6 text-md-end mt-3 mt-md-0">
                        <div className="d-flex justify-content-md-end gap-2">
                            <Link href={route('student.info.show', { uuid: student.uuid })} className="btn btn-outline-secondary rounded-pill px-4 shadow-sm fw-bold">
                                <i className="fas fa-user me-2"></i> Profile
                            </Link>
                            <button
                                className="btn btn-primary fw-bold rounded-pill px-4 shadow-sm"
                                onClick={() => setShowCreateModal(true)}
                            >
                                <i className="fas fa-plus me-2"></i> Add Invoice
                            </button>
                        </div>
                    </div>
                </div>

                {/* Stat Cards */}
                <div className="row g-4 mb-4">
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white border-start border-4 border-primary">
                            <div className="d-flex align-items-center mb-2">
                                <div className="p-3 rounded-circle bg-primary bg-opacity-10 text-primary me-3">
                                    <i className="fas fa-file-invoice-dollar fs-4"></i>
                                </div>
                                <div>
                                    <p className="text-muted small fw-bold text-uppercase mb-0">Total Amount</p>
                                    <h3 className="fw-bold mb-0">{Number(totalAmount).toLocaleString()} <span className="small fs-6">EGP</span></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white border-start border-4 border-success">
                            <div className="d-flex align-items-center mb-2">
                                <div className="p-3 rounded-circle bg-success bg-opacity-10 text-success me-3">
                                    <i className="fas fa-money-check-alt fs-4"></i>
                                </div>
                                <div>
                                    <p className="text-muted small fw-bold text-uppercase mb-0">Total Paid</p>
                                    <h3 className="fw-bold mb-0 text-success">{Number(totalPaid).toLocaleString()} <span className="small fs-6">EGP</span></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white border-start border-4 border-danger">
                            <div className="d-flex align-items-center mb-2">
                                <div className="p-3 rounded-circle bg-danger bg-opacity-10 text-danger me-3">
                                    <i className="fas fa-balance-scale fs-4"></i>
                                </div>
                                <div>
                                    <p className="text-muted small fw-bold text-uppercase mb-0">Balance Due</p>
                                    <h3 className="fw-bold mb-0 text-danger">{Number(totalBalance).toLocaleString()} <span className="small fs-6">EGP</span></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Invoices Table */}
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <div className="card-header bg-white p-4 border-bottom d-flex justify-content-between align-items-center">
                        <h5 className="fw-bold mb-0 text-dark">Invoice History</h5>
                        <div className="badge bg-light text-dark px-3 py-2 rounded-pill fw-bold border">
                            {initialInvoices.length} {initialInvoices.length === 1 ? 'Invoice' : 'Invoices'}
                        </div>
                    </div>
                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-light text-muted small text-uppercase">
                                    <tr>
                                        <th className="px-4 py-3">Invoice # / Date</th>
                                        <th className="px-4 py-3">Description / Group</th>
                                        <th className="px-4 py-3 text-center">Amount</th>
                                        <th className="px-4 py-3 text-center">Status</th>
                                        <th className="px-4 py-3 text-end">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {initialInvoices.length > 0 ? (
                                        initialInvoices.map(invoice => (
                                            <tr key={invoice.invoice_id} className="border-bottom border-light">
                                                <td className="px-4 py-4">
                                                    <div className="fw-bold text-dark">{invoice.invoice_number}</div>
                                                    <div className="small text-muted fw-medium">{new Date(invoice.due_date).toLocaleDateString()}</div>
                                                </td>
                                                <td className="px-4 py-4">
                                                    <div className="fw-medium text-dark">{invoice.description}</div>
                                                    <div className="small text-muted">
                                                        <i className="fas fa-users me-1 small"></i> {invoice.group?.group_name || 'One-time Payment'}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-4 text-center">
                                                    <div className="fw-bold text-dark">{Number(invoice.final_amount).toLocaleString()} EGP</div>
                                                    {invoice.balance_due > 0 && invoice.status !== 'unpaid' && (
                                                        <div className="small text-danger fw-bold">Due: {Number(invoice.balance_due).toLocaleString()}</div>
                                                    )}
                                                </td>
                                                <td className="px-4 py-4 text-center">
                                                    {getStatusBadge(invoice.status)}
                                                </td>
                                                <td className="px-4 py-4 text-end">
                                                    <div className="d-flex justify-content-end gap-2">
                                                        <Link href={route('student.invoice.view', invoice.uuid ?? invoice.invoice_id)} className="btn btn-sm btn-light border rounded-pill px-3 fw-bold" title="View Details">
                                                            <i className="fas fa-eye me-1 text-primary"></i> View
                                                        </Link>
                                                        {invoice.status !== 'paid' && (
                                                            <Link href={route('student_payments.show', invoice.uuid ?? invoice.invoice_id)} className="btn btn-sm btn-success rounded-pill px-3 shadow-sm fw-bold">
                                                                Pay
                                                            </Link>
                                                        )}
                                                        <div className="dropdown">
                                                            <button className="btn btn-sm btn-light border rounded-circle" type="button" data-bs-toggle="dropdown" style={{ width: '32px', height: '32px' }}>
                                                                <i className="fas fa-ellipsis-v small"></i>
                                                            </button>
                                                            <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0 rounded-3">
                                                                <li><Link className="dropdown-item" href={route('invoices.edit', invoice.uuid ?? invoice.invoice_id)}><i className="fas fa-edit me-2 text-warning"></i> Edit</Link></li>
                                                                <li><hr className="dropdown-divider" /></li>
                                                                <li><button className="dropdown-item text-danger" onClick={() => handleDelete(invoice.invoice_id)}><i className="fas fa-trash me-2"></i> Delete</button></li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="text-center py-5 text-muted">
                                                <div className="fs-1 mb-3 opacity-25">🧾</div>
                                                <h5 className="fw-bold">No Invoices Found</h5>
                                                <p className="small">This student hasn't been billed yet.</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {/* Create Invoice Modal */}
            {showCreateModal && (
                <>
                    <div className="modal-backdrop fade show" style={{ zIndex: 1040 }}></div>
                    <div className="modal fade show d-block" style={{ zIndex: 1050 }} tabIndex="-1">
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                                <div className="modal-header bg-light border-bottom-0 p-4">
                                    <h5 className="modal-title fw-bold">Create New Invoice</h5>
                                    <button type="button" className="btn-close shadow-none" onClick={() => setShowCreateModal(false)}></button>
                                </div>
                                <div className="modal-body p-4 pt-2">
                                    <form onSubmit={submitCreate} id="createInvoiceForm">
                                        <div className="row g-3">
                                            <div className="col-12">
                                                <label className="form-label fw-bold small text-muted text-uppercase">Description</label>
                                                <input
                                                    type="text"
                                                    className={`form-control rounded-3 ${errors.description ? 'is-invalid' : ''}`}
                                                    value={data.description}
                                                    onChange={e => setData('description', e.target.value)}
                                                    placeholder="e.g. Course Materials Fee"
                                                />
                                                {errors.description && <div className="invalid-feedback">{errors.description}</div>}
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label fw-bold small text-muted text-uppercase">Group</label>
                                                <select
                                                    className={`form-select rounded-3 ${errors.group_id ? 'is-invalid' : ''}`}
                                                    value={data.group_id}
                                                    onChange={e => setData('group_id', e.target.value)}
                                                >
                                                    <option value="">Select Group (Optional)...</option>
                                                    {groups.map(g => (
                                                        <option key={g.group_id} value={g.group_id}>{g.group_name}</option>
                                                    ))}
                                                </select>
                                                {errors.group_id && <div className="invalid-feedback">{errors.group_id}</div>}
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-bold small text-muted text-uppercase">Amount (EGP)</label>
                                                <div className="input-group">
                                                    <span className="input-group-text bg-light border-end-0">£</span>
                                                    <input
                                                        type="number"
                                                        step="0.01"
                                                        className={`form-control rounded-end-3 border-start-0 ${errors.amount ? 'is-invalid' : ''}`}
                                                        value={data.amount}
                                                        onChange={e => setData('amount', e.target.value)}
                                                    />
                                                </div>
                                                {errors.amount && <div className="text-danger small mt-1">{errors.amount}</div>}
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-bold small text-muted text-uppercase">Due Date</label>
                                                <input
                                                    type="date"
                                                    className={`form-control rounded-3 ${errors.due_date ? 'is-invalid' : ''}`}
                                                    value={data.due_date}
                                                    onChange={e => setData('due_date', e.target.value)}
                                                />
                                                {errors.due_date && <div className="invalid-feedback">{errors.due_date}</div>}
                                            </div>
                                        </div>
                                    </form>
                                </div>
                                <div className="modal-footer bg-light border-top-0 p-4">
                                    <button type="button" className="btn btn-light rounded-pill px-4" onClick={() => setShowCreateModal(false)}>Cancel</button>
                                    <button type="submit" form="createInvoiceForm" className="btn btn-primary rounded-pill px-4 fw-bold shadow-sm" disabled={processing}>
                                        {processing ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="fas fa-save me-2"></i>}
                                        Issue Invoice
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </AuthenticatedLayout>
    );
}
