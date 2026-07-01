import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import axios from 'axios';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function SalariesIndex({
    salaries: initialSalaries,
    total_revenue,
    total_teacher_share,
    total_available_payment,
    total_paid_amount,
    total_remaining,
    total_bonuses,
    total_deductions,
    net_adjustments,
    teachers,
    months
}) {
    const [salaries, setSalaries] = useState(initialSalaries);
    const [loading, setLoading] = useState(false);

    // Filters
    const [filters, setFilters] = useState({
        teacher_id: '',
        month: '',
        status: ''
    });

    const handleFilterChange = (field, value) => {
        const newFilters = { ...filters, [field]: value };
        setFilters(newFilters);

        // Use Inertia to reload the page with new filters
        router.get(route('salaries.index'), newFilters, {
            preserveState: true,
            preserveScroll: true,
            onStart: () => setLoading(true),
            onFinish: () => setLoading(false)
        });
    };

    const StatusBadge = ({ status }) => {
        switch (status) {
            case 'paid': return <span className="badge bg-success bg-opacity-10 text-success border border-success px-2 py-1 rounded-pill">Paid</span>;
            case 'partial': return <span className="badge bg-warning bg-opacity-10 text-warning border border-warning px-2 py-1 rounded-pill">Partial</span>;
            case 'pending':
            case 'unpaid': return <span className="badge bg-danger bg-opacity-10 text-danger border border-danger px-2 py-1 rounded-pill">Pending</span>;
            default: return <span className="badge bg-secondary">Unknown</span>;
        }
    };

    const StatCard = ({ title, value, colorClass, iconClass, suffix = 'EGP' }) => (
        <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className={`card-body p-4 d-flex flex-column justify-content-center border-bottom border-3 border-${colorClass}`}>
                <div className="d-flex align-items-center mb-3">
                    <div className={`bg-${colorClass} bg-opacity-10 text-${colorClass} rounded-circle d-flex align-items-center justify-content-center me-3`} style={{ width: '48px', height: '48px' }}>
                        <i className={`fas ${iconClass} fs-4`}></i>
                    </div>
                    <h6 className="fw-bold text-muted mb-0 text-uppercase small">{title}</h6>
                </div>
                <h3 className={`fw-bold text-${colorClass} mb-0`}>
                    {Number(value).toLocaleString()} <span className="fs-6 text-muted">{suffix}</span>
                </h3>
            </div>
        </div>
    );

    return (
        <AuthenticatedLayout>
            <Head title="Teacher Salaries" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="row mb-4 align-items-center">
                    <div className="col-md-6">
                        <h2 className="fw-bold text-dark mb-0"><i className="fas fa-wallet text-primary me-2"></i> Salary Management</h2>
                        <p className="text-muted mb-0">Overview of all teacher salaries and payments</p>
                    </div>
                </div>

                {/* Statistics Row */}
                <div className="row g-4 mb-4">
                    <div className="col-md-4 col-lg-2col">
                        <StatCard
                            title="Total Generated"
                            value={total_revenue}
                            colorClass="primary"
                            iconClass="fa-chart-line"
                        />
                    </div>
                    <div className="col-md-4 col-lg-2col">
                        <StatCard
                            title="Total Teacher Share"
                            value={total_teacher_share}
                            colorClass="info"
                            iconClass="fa-pie-chart"
                        />
                    </div>
                    <div className="col-md-4 col-lg-2col">
                        <StatCard
                            title="Available Share"
                            value={total_available_payment}
                            colorClass="warning"
                            iconClass="fa-hand-holding-dollar"
                        />
                    </div>
                    <div className="col-md-4 col-lg-2col">
                        <StatCard
                            title="Total Paid"
                            value={total_paid_amount}
                            colorClass="success"
                            iconClass="fa-check-circle"
                        />
                    </div>
                    <div className="col-md-4 col-lg-2col">
                        <StatCard
                            title="Total Remaining"
                            value={total_remaining}
                            colorClass={total_remaining > 0 ? "danger" : "secondary"}
                            iconClass="fa-clock"
                        />
                    </div>
                </div>

                {/* Adjustments row */}
                <div className="row g-4 mb-4">
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 h-100 bg-success bg-opacity-10 border border-success border-opacity-25">
                            <div className="card-body p-3 d-flex align-items-center justify-content-between">
                                <div>
                                    <h6 className="fw-bold text-success mb-1 small text-uppercase">Total Bonuses</h6>
                                    <h4 className="fw-bold text-success mb-0">+{Number(total_bonuses).toLocaleString()} EGP</h4>
                                </div>
                                <i className="fas fa-arrow-up text-success fs-1 opacity-50"></i>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm rounded-4 h-100 bg-danger bg-opacity-10 border border-danger border-opacity-25">
                            <div className="card-body p-3 d-flex align-items-center justify-content-between">
                                <div>
                                    <h6 className="fw-bold text-danger mb-1 small text-uppercase">Total Deductions</h6>
                                    <h4 className="fw-bold text-danger mb-0">-{Number(total_deductions).toLocaleString()} EGP</h4>
                                </div>
                                <i className="fas fa-arrow-down text-danger fs-1 opacity-50"></i>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className={`card border-0 shadow-sm rounded-4 h-100 ${net_adjustments >= 0 ? 'bg-primary bg-opacity-10 border-primary' : 'bg-dark bg-opacity-10 border-dark'} border border-opacity-25`}>
                            <div className="card-body p-3 d-flex align-items-center justify-content-between">
                                <div>
                                    <h6 className={`fw-bold mb-1 small text-uppercase ${net_adjustments >= 0 ? 'text-primary' : 'text-dark'}`}>Net Adjustments</h6>
                                    <h4 className={`fw-bold mb-0 ${net_adjustments >= 0 ? 'text-primary' : 'text-dark'}`}>
                                        {net_adjustments > 0 ? '+' : ''}{Number(net_adjustments).toLocaleString()} EGP
                                    </h4>
                                </div>
                                <i className="fas fa-balance-scale fs-1 opacity-50"></i>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <div className="card-header bg-white p-4 border-bottom d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3">
                        <h5 className="fw-bold mb-0 text-dark">Salary Records</h5>

                        {/* Filters */}
                        <div className="d-flex flex-column flex-md-row gap-3 ms-md-auto">
                            <div className="input-group shadow-sm rounded-3 w-auto" style={{ minWidth: '200px' }}>
                                <span className="input-group-text bg-white border-end-0"><i className="fas fa-user text-muted"></i></span>
                                <select
                                    className="form-select border-start-0 ps-0 pe-4"
                                    value={filters.teacher_id}
                                    onChange={(e) => handleFilterChange('teacher_id', e.target.value)}
                                >
                                    <option value="">All Teachers</option>
                                    {teachers.map(t => (
                                        <option key={t.teacher_id} value={t.teacher_id}>{t.teacher_name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="input-group shadow-sm rounded-3 w-auto" style={{ minWidth: '200px' }}>
                                <span className="input-group-text bg-white border-end-0"><i className="fas fa-calendar text-muted"></i></span>
                                <select
                                    className="form-select border-start-0 ps-0 pe-4"
                                    value={filters.month}
                                    onChange={(e) => handleFilterChange('month', e.target.value)}
                                >
                                    <option value="">All Months</option>
                                    {months.map(m => (
                                        <option key={m} value={m}>{m}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="input-group shadow-sm rounded-3 w-auto" style={{ minWidth: '200px' }}>
                                <span className="input-group-text bg-white border-end-0"><i className="fas fa-filter text-muted"></i></span>
                                <select
                                    className="form-select border-start-0 ps-0 pe-4"
                                    value={filters.status}
                                    onChange={(e) => handleFilterChange('status', e.target.value)}
                                >
                                    <option value="">All Statuses</option>
                                    <option value="paid">Paid</option>
                                    <option value="partial">Partial</option>
                                    <option value="pending">Pending</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="card-body p-0 position-relative">
                        {loading && (
                            <div className="position-absolute top-0 start-0 w-100 h-100 bg-white bg-opacity-75 d-flex justify-content-center align-items-start pt-5" style={{ zIndex: 10 }}>
                                <div className="spinner-border text-primary" role="status"></div>
                            </div>
                        )}

                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                    <tr>
                                        <th className="px-4 py-3">Teacher</th>
                                        <th className="px-4 py-3">Group</th>
                                        <th className="px-4 py-3">Month</th>
                                        <th className="px-4 py-3 border-start bg-light border-end">Availability</th>
                                        <th className="px-4 py-3">Paid</th>
                                        <th className="px-4 py-3">Status</th>
                                        <th className="px-4 py-3 text-end">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {salaries.length > 0 ? (
                                        salaries.map(salary => {
                                            const availPercent = salary.actual_teacher_share > 0
                                                ? Math.min(100, Math.round((salary.available_payment / salary.actual_teacher_share) * 100))
                                                : 0;

                                            // Handle potential null group_name if group has been deleted
                                            const groupName = salary.group_name || <span className="text-secondary fst-italic">Individual/Deleted Group</span>;

                                            return (
                                                <tr key={salary.salary_id} className="border-bottom border-light">
                                                    <td className="px-4 py-3">
                                                        <div className="d-flex align-items-center">
                                                            <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center fw-bold me-3" style={{ width: '40px', height: '40px' }}>
                                                                {salary.teacher_name.charAt(0)}
                                                            </div>
                                                            <div>
                                                                <div className="fw-bold text-dark">{salary.teacher_name}</div>
                                                                <Link href={route('teachers.salary_management', salary.teacher?.uuid ?? salary.teacher_id)} className="small text-primary text-decoration-none">
                                                                    View Profile <i className="fas fa-external-link-alt ms-1" style={{ fontSize: '0.7rem' }}></i>
                                                                </Link>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="fw-medium text-dark">{groupName}</div>
                                                        <div className="small text-muted">{salary.student_count} Students • {Number(salary.actual_percentage)}% Share</div>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="badge bg-light text-dark border px-2 py-1"><i className="far fa-calendar-alt me-1"></i> {salary.month}</div>
                                                    </td>
                                                    <td className="px-4 py-3 border-start bg-light bg-opacity-50 border-end" style={{ width: '220px' }}>
                                                        <div className="d-flex justify-content-between mb-1 small">
                                                            <span className="text-muted">Available: <strong className="text-dark">{Number(salary.available_payment).toLocaleString()}</strong></span>
                                                            <span className="text-muted">Max: <strong className="text-dark">{Number(salary.actual_teacher_share).toLocaleString()}</strong></span>
                                                        </div>
                                                        <div className="progress" style={{ height: '6px' }}>
                                                            <div className={`progress-bar ${availPercent === 100 ? 'bg-success' : 'bg-primary'}`} role="progressbar" style={{ width: `${availPercent}%` }} aria-valuenow={availPercent} aria-valuemin="0" aria-valuemax="100"></div>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="fw-bold text-success">{Number(salary.paid_amount).toLocaleString()} EGP</div>
                                                        {(salary.actual_teacher_share - salary.paid_amount > 0) && (
                                                            <div className="small text-danger mt-1">Due: {Number(salary.actual_teacher_share - salary.paid_amount).toLocaleString()} EGP</div>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <StatusBadge status={salary.payment_status_based_on_available} />
                                                    </td>
                                                    <td className="px-4 py-3 text-end">
                                                        <div className="d-flex justify-content-end gap-2">
                                                            {salary.payment_status_based_on_available !== 'paid' && (
                                                                <Link
                                                                    href={route('salaries.pay', salary.uuid ?? salary.salary_id)}
                                                                    className="btn btn-sm btn-success rounded-pill px-3 shadow-sm fw-bold"
                                                                >
                                                                    Pay
                                                                </Link>
                                                            )}
                                                            <Link href={route('salaries.show', salary.uuid ?? salary.salary_id)} className="btn btn-sm btn-light border rounded-circle" style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="View Details">
                                                                <i className="fas fa-eye text-primary"></i>
                                                            </Link>
                                                            <Link href={route('salaries.edit', salary.uuid ?? salary.salary_id)} className="btn btn-sm btn-light border rounded-circle" style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="Edit Salary Record">
                                                                <i className="fas fa-edit text-warning"></i>
                                                            </Link>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td colSpan="7" className="text-center py-5 text-muted">
                                                <div className="fs-1 mb-3">💸</div>
                                                <h5 className="fw-bold">No salary records found</h5>
                                                <p className="small">Try adjusting search or filter criteria</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .col-lg-2col {
                    flex: 0 0 auto;
                    width: 20%;
                }
                @media (max-width: 991.98px) {
                    .col-lg-2col {
                        width: 33.333%;
                    }
                }
                @media (max-width: 767.98px) {
                    .col-lg-2col {
                        width: 50%;
                    }
                }
            `}} />
        </AuthenticatedLayout>
    );
}
