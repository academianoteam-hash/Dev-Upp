import React, { useState, useEffect } from 'react';
import { Link, useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Index({
    expenses,
    total_expenses,
    monthly_expenses,
    expense_categories,
    payment_methods,
    expenses_by_category,
    expenses_by_payment
}) {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [categoryFilter, setCategoryFilter] = useState('all');

    const { delete: destroy } = useForm();

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this expense?')) {
            destroy(route('expenses.destroy', id), {
                preserveScroll: true,
            });
        }
    };

    const handleApprove = (id) => {
        router.post(route('expenses.approve', id), {}, {
            preserveScroll: true,
        });
    };

    const handleReject = (id) => {
        router.post(route('expenses.reject', id), {}, {
            preserveScroll: true,
        });
    };

    const filteredExpenses = expenses.filter(expense => {
        const description = expense.description || '';
        const category = expense.category || '';
        
        const matchesSearch = description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            category.toLowerCase().includes(searchTerm.toLowerCase());
            
        const matchesStatus = statusFilter === 'all' ||
            (statusFilter === 'approved' && expense.is_approved === 1) ||
            (statusFilter === 'pending' && expense.is_approved === 0);
            
        const matchesCategory = categoryFilter === 'all' || expense.category === categoryFilter;

        return matchesSearch && matchesStatus && matchesCategory;
    });

    return (
        <AuthenticatedLayout>
            <Head title="Expense Management" />

            <div className="container-fluid py-4 text-start" dir="ltr">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2 className="fw-bold text-dark mb-1">Expense Management</h2>
                        <p className="text-muted small mb-0">Track and manage all academy expenses</p>
                    </div>
                    <div className="d-flex gap-2">
                        <a href={route('expenses.export')} className="btn btn-outline-success px-4 py-2 rounded-3 shadow-sm hover-lift">
                            <i className="fas fa-file-excel me-2"></i> Export
                        </a>
                        <Link href={route('expenses.add')} className="btn btn-primary px-4 py-2 rounded-3 shadow-sm hover-lift">
                            <i className="fas fa-plus me-2"></i> Add Expense
                        </Link>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="row g-3 mb-4 text-start">
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden hover-lift">
                            <div className="card-body p-4 position-relative">
                                <div className="d-flex align-items-center mb-3">
                                    <div className="flex-shrink-0 bg-primary bg-opacity-10 p-3 rounded-pill text-primary shadow-sm">
                                        <i className="fas fa-wallet fa-lg"></i>
                                    </div>
                                    <div className="ms-3">
                                        <h6 className="text-uppercase text-muted smaller fw-bold mb-0">Total Expenses</h6>
                                        <h3 className="fw-bold text-dark mb-0">${total_expenses.toLocaleString()}</h3>
                                    </div>
                                </div>
                                <div className="small text-success fw-medium d-flex align-items-center mt-2">
                                    <span className="badge bg-success bg-opacity-10 text-success border-0 rounded-pill px-2 py-1 me-2 smaller">
                                        <i className="fas fa-check-circle me-1"></i> Approved
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden hover-lift">
                            <div className="card-body p-4 position-relative">
                                <div className="d-flex align-items-center mb-3">
                                    <div className="flex-shrink-0 bg-success bg-opacity-10 p-3 rounded-pill text-success shadow-sm">
                                        <i className="fas fa-calendar-alt fa-lg"></i>
                                    </div>
                                    <div className="ms-3">
                                        <h6 className="text-uppercase text-muted smaller fw-bold mb-0">Monthly (This Month)</h6>
                                        <h3 className="fw-bold text-dark mb-0">${monthly_expenses.toLocaleString()}</h3>
                                    </div>
                                </div>
                                <div className="small text-muted d-flex align-items-center mt-2 smaller">
                                    Current billing cycle
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden hover-lift">
                            <div className="card-body p-4 position-relative">
                                <div className="d-flex align-items-center mb-3">
                                    <div className="flex-shrink-0 bg-warning bg-opacity-10 p-3 rounded-pill text-warning shadow-sm">
                                        <i className="fas fa-clock fa-lg"></i>
                                    </div>
                                    <div className="ms-3">
                                        <h6 className="text-uppercase text-muted smaller fw-bold mb-0">Pending Approval</h6>
                                        <h3 className="fw-bold text-dark mb-0">{expenses.filter(e => e.is_approved === 0).length}</h3>
                                    </div>
                                </div>
                                <div className="small text-muted d-flex align-items-center mt-2">
                                    <span className="badge bg-warning bg-opacity-10 text-dark border-0 rounded-pill px-2 py-1 me-2 smaller">
                                        Requires Action
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden hover-lift">
                            <div className="card-body p-4 position-relative">
                                <div className="d-flex align-items-center mb-3">
                                    <div className="flex-shrink-0 bg-info bg-opacity-10 p-3 rounded-pill text-info shadow-sm">
                                        <i className="fas fa-tags fa-lg"></i>
                                    </div>
                                    <div className="ms-3">
                                        <h6 className="text-uppercase text-muted smaller fw-bold mb-0">Categories</h6>
                                        <h3 className="fw-bold text-dark mb-0">{expense_categories.length}</h3>
                                    </div>
                                </div>
                                <div className="small text-muted d-flex align-items-center mt-2 smaller">
                                    Expense labels
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                    <div className="card-body p-3">
                        <div className="row g-3">
                            <div className="col-md-4 text-start">
                                <div className="input-group border rounded-3 overflow-hidden bg-light">
                                    <span className="input-group-text bg-transparent border-0 px-3">
                                        <i className="fas fa-search text-muted"></i>
                                    </span>
                                    <input
                                        type="text"
                                        className="form-control border-0 bg-transparent py-2 shadow-none"
                                        placeholder="Search by description or category..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="col-md-3">
                                <select
                                    className="form-select border rounded-3 py-2 shadow-none bg-light"
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                >
                                    <option value="all">All Statuses</option>
                                    <option value="approved">Approved</option>
                                    <option value="pending">Pending</option>
                                </select>
                            </div>
                            <div className="col-md-3">
                                <select
                                    className="form-select border rounded-3 py-2 shadow-none bg-light"
                                    value={categoryFilter}
                                    onChange={(e) => setCategoryFilter(e.target.value)}
                                >
                                    <option value="all">All Categories</option>
                                    {expense_categories.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-md-2 d-grid">
                                <button className="btn btn-outline-secondary rounded-3 py-2 fw-medium" onClick={() => {
                                    setSearchTerm('');
                                    setStatusFilter('all');
                                    setCategoryFilter('all');
                                }}>
                                    Reset
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Expense Table */}
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0 text-start">
                            <thead className="bg-light text-muted small text-uppercase fw-bold">
                                <tr>
                                    <th className="px-4 py-3">Date</th>
                                    <th className="py-3">Category</th>
                                    <th className="py-3">Description</th>
                                    <th className="py-3">Amount</th>
                                    <th className="py-3">Method</th>
                                    <th className="py-3">Status</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredExpenses.length > 0 ? (
                                    filteredExpenses.map((expense) => (
                                        <tr key={expense.expense_id}>
                                            <td className="px-4 fw-medium text-dark">{expense.expense_date}</td>
                                            <td>
                                                <span className="badge bg-light text-dark border rounded-pill px-3 py-2 fw-medium">
                                                    {expense.category}
                                                </span>
                                            </td>
                                            <td className="text-muted small" style={{ maxWidth: '250px' }}>
                                                {expense.description}
                                            </td>
                                            <td className="fw-bold text-dark">${expense.amount.toLocaleString()}</td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <i className={`fas ${expense.payment_method?.toLowerCase() === 'cash' ? 'fa-money-bill-wave text-success' : 'fa-credit-card text-primary'} me-2`}></i>
                                                    <span className="small">{expense.payment_method || 'N/A'}</span>
                                                </div>
                                            </td>
                                            <td>
                                                {expense.is_approved === 1 ? (
                                                    <span className="badge bg-success-subtle text-success border border-success border-opacity-25 rounded-pill px-3 py-2">
                                                        <i className="fas fa-check-circle me-1"></i> Approved
                                                    </span>
                                                ) : (
                                                    <span className="badge bg-warning-subtle text-warning border border-warning border-opacity-25 rounded-pill px-3 py-2">
                                                        <i className="fas fa-clock me-1"></i> Pending
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-4 text-center">
                                                <div className="d-flex justify-content-center gap-2">
                                                    {expense.is_approved === 0 ? (
                                                        <button 
                                                            onClick={() => handleApprove(expense.expense_id)} 
                                                            className="btn btn-sm btn-success rounded-3 shadow-sm px-2 animate-hover"
                                                            title="Approve"
                                                        >
                                                            <i className="fas fa-check"></i>
                                                        </button>
                                                    ) : (
                                                        <button 
                                                            onClick={() => handleReject(expense.expense_id)} 
                                                            className="btn btn-sm btn-warning rounded-3 shadow-sm px-2 animate-hover"
                                                            title="Reject"
                                                        >
                                                            <i className="fas fa-undo"></i>
                                                        </button>
                                                    )}
                                                    
                                                    <button 
                                                        onClick={() => handleDelete(expense.expense_id)} 
                                                        className="btn btn-sm btn-danger rounded-3 shadow-sm px-2 animate-hover"
                                                        title="Delete"
                                                    >
                                                        <i className="fas fa-trash"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7" className="text-center py-5 text-muted">
                                            <div className="py-4">
                                                <i className="fas fa-search fa-3x mb-3 opacity-25"></i>
                                                <h5>No expenses found</h5>
                                                <p className="small mb-0">Try adjusting your search or filters.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Footer charts/summaries */}
                <div className="row g-4 mt-2 mb-5">
                    <div className="col-md-6">
                        <div className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden">
                            <div className="card-header bg-white border-0 py-3 px-4">
                                <h6 className="fw-bold mb-0">Expenses by Category</h6>
                            </div>
                            <div className="card-body p-4 pt-0">
                                <ul className="list-group list-group-flush">
                                    {Object.entries(expenses_by_category).map(([cat, amount]) => (
                                        <li key={cat} className="list-group-item px-0 border-0 d-flex justify-content-between align-items-center">
                                            <div className="d-flex align-items-center">
                                                <span className="p-2 bg-primary bg-opacity-10 rounded-circle me-3" style={{ width: '8px', height: '8px' }}></span>
                                                <span className="text-muted smaller fw-medium">{cat}</span>
                                            </div>
                                            <span className="fw-bold small">${amount.toLocaleString()}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden">
                            <div className="card-header bg-white border-0 py-3 px-4">
                                <h6 className="fw-bold mb-0">Expenses by Method</h6>
                            </div>
                            <div className="card-body p-4 pt-0">
                                <ul className="list-group list-group-flush">
                                    {Object.entries(expenses_by_payment).map(([method, amount]) => (
                                        <li key={method} className="list-group-item px-0 border-0 d-flex justify-content-between align-items-center">
                                            <div className="d-flex align-items-center">
                                                <i className={`fas ${method.toLowerCase() === 'cash' ? 'fa-money-bill-wave text-success' : 'fa-credit-card text-primary'} me-3 small opacity-50`}></i>
                                                <span className="text-muted smaller fw-medium">{method}</span>
                                            </div>
                                            <span className="fw-bold small">${amount.toLocaleString()}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .hover-lift { transition: all 0.2s ease; }
                .hover-lift:hover { transform: translateY(-4px); box-shadow: 0 1rem 3rem rgba(0,0,0,.175)!important; }
                .animate-hover { transition: all 0.2s ease; }
                .animate-hover:hover { transform: scale(1.1); }
                .smaller { font-size: 0.75rem; }
            ` }} />
        </AuthenticatedLayout>
    );
}
