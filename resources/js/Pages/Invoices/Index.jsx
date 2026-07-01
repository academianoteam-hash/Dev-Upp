import React, { useState, useEffect } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import axios from 'axios';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Swal from 'sweetalert2';

export default function InvoicesIndex({ invoices: initialInvoices, groups, students: initialStudents, totalAmount, totalPaid, totalBalance }) {
    const [invoices, setInvoices] = useState(initialInvoices.data || []);
    const [pagination, setPagination] = useState({
        current_page: initialInvoices.current_page,
        last_page: initialInvoices.last_page,
        per_page: initialInvoices.per_page,
        total: initialInvoices.total,
    });

    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [selectedInvoices, setSelectedInvoices] = useState([]);
    const [selectAll, setSelectAll] = useState(false);

    // Create Invoice Form State
    const [showCreateModal, setShowCreateModal] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        student_id: '',
        group_id: '',
        description: '',
        amount: '',
        discount_percent: '',
        discount_amount: '',
        due_date: new Date().toISOString().split('T')[0],
    });

    const [modalStudents, setModalStudents] = useState(initialStudents);

    const fetchInvoices = async (page = 1) => {
        setLoading(true);
        try {
            const response = await axios.get(route('invoices.fetch'), {
                params: { page, search, status: statusFilter }
            });
            setInvoices(response.data.invoices);
            setPagination(response.data.pagination);
        } catch (error) {
            console.error('Error fetching invoices', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const bounce = setTimeout(() => {
            fetchInvoices(1);
        }, 500);
        return () => clearTimeout(bounce);
    }, [search, statusFilter]);

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= pagination.last_page) {
            fetchInvoices(newPage);
        }
    };

    const handleGroupChangeModal = async (e) => {
        const groupId = e.target.value;
        setData('group_id', groupId);

        if (groupId) {
            try {
                const response = await axios.get(route('invoices.students.group'), { params: { group_id: groupId } });
                setModalStudents(response.data);
            } catch (error) {
                console.error('Error fetching students for group', error);
            }
        } else {
            setModalStudents(initialStudents);
        }
    };

    const submitCreate = (e) => {
        e.preventDefault();
        post(route('invoices.create'), {
            onSuccess: () => {
                setShowCreateModal(false);
                reset();
                fetchInvoices(1);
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
                        fetchInvoices(pagination.current_page);
                        Swal.fire('Deleted!', 'Invoice has been deleted.', 'success');
                    }
                });
            }
        });
    };

    const handleSelectAll = () => {
        if (selectAll) {
            setSelectedInvoices([]);
        } else {
            setSelectedInvoices(invoices.map(i => i.invoice_id));
        }
        setSelectAll(!selectAll);
    };

    const handleSelectInvoice = (id) => {
        if (selectedInvoices.includes(id)) {
            setSelectedInvoices(selectedInvoices.filter(i => i !== id));
        } else {
            setSelectedInvoices([...selectedInvoices, id]);
        }
    };

    const handleMarkAsPaid = () => {
        if (selectedInvoices.length === 0) return;

        Swal.fire({
            title: 'Mark as Paid?',
            text: `Are you sure you want to mark ${selectedInvoices.length} invoices as paid?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#28a745',
            cancelButtonColor: '#6c757d',
            confirmButtonText: 'Yes, mark as paid!'
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(route('invoices.mark_paid'), { invoice_ids: selectedInvoices }, {
                    onSuccess: () => {
                        fetchInvoices(pagination.current_page);
                        setSelectedInvoices([]);
                        setSelectAll(false);
                        Swal.fire('Success!', 'Invoices marked as paid.', 'success');
                    }
                });
            }
        });
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'paid': return <span className="badge bg-success bg-opacity-10 text-success border border-success px-2 py-1 rounded-pill">Paid</span>;
            case 'partial': return <span className="badge bg-warning bg-opacity-10 text-warning border border-warning px-2 py-1 rounded-pill">Partial</span>;
            case 'pending':
            case 'unpaid': return <span className="badge bg-danger bg-opacity-10 text-danger border border-danger px-2 py-1 rounded-pill">Unpaid</span>;
            default: return <span className="badge bg-secondary">Unknown</span>;
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Invoices Hub" />

            <div className="container-fluid py-4 bg-light min-vh-100">
                <div className="row mb-4 align-items-center">
                    <div className="col-md-6">
                        <h2 className="fw-bold text-dark mb-0">💳 Invoices Hub</h2>
                        <p className="text-muted mb-0">Manage billing, payments, and financial records</p>
                    </div>
                    <div className="col-md-6 text-md-end mt-3 mt-md-0 d-flex justify-content-md-end gap-2">
                        <a
                            href={route('invoices.export')}
                            className="btn btn-outline-success fw-bold rounded-pill px-4 shadow-sm"
                        >
                            <i className="fas fa-file-excel me-2"></i> Export Excel
                        </a>
                        <button
                            className="btn btn-primary fw-bold rounded-pill px-4 shadow-sm"
                            onClick={() => setShowCreateModal(true)}
                        >
                            <i className="fas fa-plus me-2"></i> Create Invoice
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="row g-4 mb-4">
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 h-100 bg-white border-start border-4 border-primary">
                            <div className="card-body p-4 d-flex align-items-center">
                                <div className="p-3 rounded-circle bg-primary bg-opacity-10 text-primary me-3">
                                    <i className="fas fa-file-invoice-dollar fs-4"></i>
                                </div>
                                <div>
                                    <p className="text-muted small fw-bold text-uppercase mb-0">Total Revenue</p>
                                    <h3 className="fw-bold mb-0">{Number(totalAmount).toLocaleString()} <span className="small fs-6">EGP</span></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 h-100 bg-white border-start border-4 border-success">
                            <div className="card-body p-4 d-flex align-items-center">
                                <div className="p-3 rounded-circle bg-success bg-opacity-10 text-success me-3">
                                    <i className="fas fa-money-check-alt fs-4"></i>
                                </div>
                                <div>
                                    <p className="text-muted small fw-bold text-uppercase mb-0">Total Collected</p>
                                    <h3 className="fw-bold mb-0 text-success">{Number(totalPaid).toLocaleString()} <span className="small fs-6">EGP</span></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 h-100 bg-white border-start border-4 border-danger">
                            <div className="card-body p-4 d-flex align-items-center">
                                <div className="p-3 rounded-circle bg-danger bg-opacity-10 text-danger me-3">
                                    <i className="fas fa-balance-scale fs-4"></i>
                                </div>
                                <div>
                                    <p className="text-muted small fw-bold text-uppercase mb-0">Total Unpaid</p>
                                    <h3 className="fw-bold mb-0 text-danger">{Number(totalBalance).toLocaleString()} <span className="small fs-6">EGP</span></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <div className="card-header bg-white p-4 border-bottom d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                        <div className="d-flex align-items-center gap-2">
                            <h5 className="fw-bold mb-0 text-dark">All Invoices</h5>
                            {selectedInvoices.length > 0 && (
                                <button onClick={handleMarkAsPaid} className="btn btn-sm btn-success rounded-pill px-3 fw-bold fade show">
                                    <i className="fas fa-check-circle me-1"></i> Mark {selectedInvoices.length} Paid
                                </button>
                            )}
                        </div>

                        <div className="d-flex flex-column flex-md-row gap-3" style={{ flex: '1', maxWidth: '600px' }}>
                            <div className="input-group">
                                <span className="input-group-text bg-white border-end-0 text-muted"><i className="fas fa-filter"></i></span>
                                <select
                                    className="form-select border-start-0 ps-0 shadow-none cursor-pointer"
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                >
                                    <option value="">All Statuses</option>
                                    <option value="paid">Paid</option>
                                    <option value="partial">Partial</option>
                                    <option value="unpaid">Unpaid</option>
                                </select>
                            </div>

                            <div className="input-group">
                                <span className="input-group-text bg-white border-end-0 text-muted"><i className="fas fa-search"></i></span>
                                <input
                                    type="text"
                                    className="form-control border-start-0 ps-0 shadow-none"
                                    placeholder="Search invoice #, student..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                                {search && (
                                    <button className="btn btn-outline-secondary border-start-0 bg-white" type="button" onClick={() => setSearch('')}>
                                        <i className="fas fa-times"></i>
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-light text-muted small text-uppercase">
                                    <tr>
                                        <th className="px-4 py-3" style={{ width: '50px' }}>
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" checked={selectAll} onChange={handleSelectAll} />
                                            </div>
                                        </th>
                                        <th className="px-4 py-3">Invoice Details</th>
                                        <th className="px-4 py-3">Student</th>
                                        <th className="px-4 py-3">Amount</th>
                                        <th className="px-4 py-3">Status</th>
                                        <th className="px-4 py-3">Due Date</th>
                                        <th className="px-4 py-3 text-end">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loading ? (
                                        <tr>
                                            <td colSpan="7" className="text-center py-5">
                                                <div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div>
                                            </td>
                                        </tr>
                                    ) : invoices.length > 0 ? (
                                        invoices.map(invoice => (
                                            <tr key={invoice.invoice_id} className={`border-bottom border-light ${selectedInvoices.includes(invoice.invoice_id) ? 'bg-primary bg-opacity-10' : ''}`}>
                                                <td className="px-4 py-3">
                                                    <div className="form-check">
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            checked={selectedInvoices.includes(invoice.invoice_id)}
                                                            onChange={() => handleSelectInvoice(invoice.invoice_id)}
                                                        />
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="fw-bold text-dark">{invoice.invoice_number}</div>
                                                    <div className="small text-muted text-truncate" style={{ maxWidth: '150px' }}>{invoice.description}</div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="fw-medium text-dark">{invoice.student?.student_name || 'N/A'}</div>
                                                    <div className="small text-muted">{invoice.group?.group_name || 'Individual'}</div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="fw-bold text-dark">{Number(invoice.final_amount || invoice.amount).toLocaleString()} EGP</div>
                                                    {invoice.discount_amount > 0 && (
                                                        <div className="small text-success"><i className="fas fa-tag me-1"></i> -{Number(invoice.discount_amount).toLocaleString()}</div>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3">
                                                    {getStatusBadge(invoice.status)}
                                                    {invoice.status !== 'paid' && invoice.amount_paid > 0 && (
                                                        <div className="small text-muted mt-1">Paid: {Number(invoice.amount_paid).toLocaleString()}</div>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 text-muted small">
                                                    {new Date(invoice.due_date).toLocaleDateString()}
                                                    {new Date(invoice.due_date) < new Date() && invoice.status !== 'paid' && (
                                                        <i className="fas fa-exclamation-circle text-danger ms-2" title="Overdue"></i>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 text-end">
                                                    <div className="d-flex justify-content-end gap-2">
                                                        {invoice.status !== 'paid' && (
                                                            <Link href={route('student_payments.show', invoice.uuid ?? invoice.invoice_id)} className="btn btn-sm btn-success rounded-pill px-3 shadow-sm fw-bold">
                                                                Pay
                                                            </Link>
                                                        )}
                                                        <Link href={route('student.invoice.view', invoice.uuid ?? invoice.invoice_id)} className="btn btn-sm btn-light border rounded-circle" style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="View Invoice">
                                                            <i className="fas fa-eye text-primary"></i>
                                                        </Link>
                                                        <Link href={route('invoices.edit', invoice.uuid ?? invoice.invoice_id)} className="btn btn-sm btn-light border rounded-circle" style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="Edit">
                                                            <i className="fas fa-edit text-warning"></i>
                                                        </Link>
                                                        <button onClick={() => handleDelete(invoice.invoice_id)} className="btn btn-sm btn-light border rounded-circle" style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="Delete">
                                                            <i className="fas fa-trash text-danger"></i>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="7" className="text-center py-5 text-muted">
                                                <div className="fs-1 mb-3">🧾</div>
                                                <h5 className="fw-bold">No invoices found</h5>
                                                <p className="small">Try adjusting search or filter criteria</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Pagination */}
                    {pagination.last_page > 1 && (
                        <div className="card-footer bg-white border-top p-4 d-flex justify-content-between align-items-center">
                            <span className="text-muted small fw-medium">
                                Showing <span className="fw-bold text-dark">{((pagination.current_page - 1) * pagination.per_page) + 1}</span> to <span className="fw-bold text-dark">{Math.min(pagination.current_page * pagination.per_page, pagination.total)}</span> of <span className="fw-bold text-dark">{pagination.total}</span> entries
                            </span>
                            <nav aria-label="Page navigation">
                                <ul className="pagination pagination-sm mb-0 shadow-sm">
                                    <li className={`page-item ${pagination.current_page === 1 ? 'disabled' : ''}`}>
                                        <button className="page-link border-0 rounded-start-pill px-3 text-dark fw-bold" onClick={() => handlePageChange(pagination.current_page - 1)}>
                                            <i className="fas fa-chevron-left small"></i>
                                        </button>
                                    </li>
                                    {[...Array(pagination.last_page)].map((_, index) => {
                                        const pageNum = index + 1;
                                        if (pageNum === 1 || pageNum === pagination.last_page || Math.abs(pagination.current_page - pageNum) <= 1) {
                                            return (
                                                <li key={pageNum} className={`page-item ${pagination.current_page === pageNum ? 'active' : ''}`}>
                                                    <button
                                                        className={`page-link border-0 ${pagination.current_page === pageNum ? 'bg-primary text-white fw-bold shadow-sm' : 'text-dark fw-medium'}`}
                                                        onClick={() => handlePageChange(pageNum)}
                                                    >
                                                        {pageNum}
                                                    </button>
                                                </li>
                                            );
                                        } else if (Math.abs(pagination.current_page - pageNum) === 2) {
                                            return <li key={pageNum} className="page-item disabled"><span className="page-link border-0 bg-transparent text-muted">...</span></li>;
                                        }
                                        return null;
                                    })}
                                    <li className={`page-item ${pagination.current_page === pagination.last_page ? 'disabled' : ''}`}>
                                        <button className="page-link border-0 rounded-end-pill px-3 text-dark fw-bold" onClick={() => handlePageChange(pagination.current_page + 1)}>
                                            <i className="fas fa-chevron-right small"></i>
                                        </button>
                                    </li>
                                </ul>
                            </nav>
                        </div>
                    )}
                </div>
            </div>

            {/* Create Invoice Modal */}
            {showCreateModal && (
                <>
                    <div className="modal-backdrop fade show" style={{ zIndex: 1040 }}></div>
                    <div className="modal fade show d-block" style={{ zIndex: 1050 }} tabIndex="-1">
                        <div className="modal-dialog modal-dialog-centered modal-lg">
                            <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                                <div className="modal-header bg-light border-bottom-0 p-4">
                                    <h5 className="modal-title fw-bold"><i className="fas fa-file-invoice-dollar text-primary me-2"></i> Create New Invoice</h5>
                                    <button type="button" className="btn-close shadow-none" onClick={() => setShowCreateModal(false)}></button>
                                </div>
                                <div className="modal-body p-4 pt-2">
                                    <form onSubmit={submitCreate} id="createInvoiceForm">
                                        <div className="row g-3">
                                            <div className="col-md-6">
                                                <label className="form-label fw-bold small text-muted">Group (Optional)</label>
                                                <select className="form-select rounded-3" value={data.group_id} onChange={handleGroupChangeModal}>
                                                    <option value="">Select Group...</option>
                                                    {groups.map(g => (
                                                        <option key={g.group_id} value={g.group_id}>{g.group_name}</option>
                                                    ))}
                                                </select>
                                                {errors.group_id && <div className="text-danger small mt-1">{errors.group_id}</div>}
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-bold small text-muted">Student <span className="text-danger">*</span></label>
                                                <select className="form-select rounded-3" value={data.student_id} onChange={e => setData('student_id', e.target.value)} required>
                                                    <option value="">Select Student...</option>
                                                    {modalStudents.map(s => (
                                                        <option key={s.student_id} value={s.student_id}>{s.student_name}</option>
                                                    ))}
                                                </select>
                                                {errors.student_id && <div className="text-danger small mt-1">{errors.student_id}</div>}
                                            </div>

                                            <div className="col-12 mt-4">
                                                <label className="form-label fw-bold small text-muted">Description <span className="text-danger">*</span></label>
                                                <input type="text" className="form-control rounded-3" value={data.description} onChange={e => setData('description', e.target.value)} placeholder="e.g. Monthly Tuition Fee - October" required />
                                                {errors.description && <div className="text-danger small mt-1">{errors.description}</div>}
                                            </div>

                                            <div className="col-md-6 mt-4">
                                                <label className="form-label fw-bold small text-muted">Amount (EGP) <span className="text-danger">*</span></label>
                                                <div className="input-group">
                                                    <span className="input-group-text bg-light">£</span>
                                                    <input type="number" step="0.01" className="form-control" value={data.amount} onChange={e => setData('amount', e.target.value)} required />
                                                </div>
                                                {errors.amount && <div className="text-danger small mt-1">{errors.amount}</div>}
                                            </div>
                                            <div className="col-md-6 mt-4">
                                                <label className="form-label fw-bold small text-muted">Due Date <span className="text-danger">*</span></label>
                                                <input type="date" className="form-control rounded-3" value={data.due_date} onChange={e => setData('due_date', e.target.value)} required />
                                                {errors.due_date && <div className="text-danger small mt-1">{errors.due_date}</div>}
                                            </div>

                                            <div className="col-md-6 mt-4">
                                                <label className="form-label fw-bold small text-muted">Discount (%)</label>
                                                <div className="input-group">
                                                    <input type="number" step="0.1" max="100" className="form-control" value={data.discount_percent} onChange={e => setData('discount_percent', e.target.value)} />
                                                    <span className="input-group-text bg-light">%</span>
                                                </div>
                                                {errors.discount_percent && <div className="text-danger small mt-1">{errors.discount_percent}</div>}
                                            </div>
                                            <div className="col-md-6 mt-4">
                                                <label className="form-label fw-bold small text-muted">Or Fixed Discount (EGP)</label>
                                                <div className="input-group">
                                                    <span className="input-group-text bg-light">£</span>
                                                    <input type="number" step="0.01" className="form-control" value={data.discount_amount} onChange={e => setData('discount_amount', e.target.value)} />
                                                </div>
                                                {errors.discount_amount && <div className="text-danger small mt-1">{errors.discount_amount}</div>}
                                            </div>
                                        </div>
                                    </form>
                                </div>
                                <div className="modal-footer bg-light border-top-0 p-4">
                                    <button type="button" className="btn btn-light rounded-pill px-4 fw-medium border shadow-sm" onClick={() => setShowCreateModal(false)}>Cancel</button>
                                    <button type="submit" form="createInvoiceForm" className="btn btn-primary rounded-pill px-4 fw-bold shadow-sm" disabled={processing}>
                                        {processing ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="fas fa-save me-2"></i>}
                                        Create Invoice
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            <style dangerouslySetInnerHTML={{
                __html: `
                .cursor-pointer { cursor: pointer; }
                .form-check-input:checked { background-color: #0d6efd; border-color: #0d6efd; }
            `}} />
        </AuthenticatedLayout>
    );
}
