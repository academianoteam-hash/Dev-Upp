import React, { useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import axios from 'axios';
import Swal from 'sweetalert2';

export default function SalaryManagement({
    teacher,
    salaries,
    total_teacher_share,
    total_paid,
    total_remaining,
    total_bonuses,
    total_deductions,
    total_available_payment,
    net_adjustments,
    adjustments,
    currentMonth,
    months,
    outgoingTransfers,
    incomingTransfers
}) {
    const [activeTab, setActiveTab] = useState('overview');

    // Add Adjustment Form
    const { data: adjData, setData: setAdjData, post: postAdj, processing: adjProcessing, reset, errors: adjErrors } = useForm({
        type: 'bonus',
        amount: '',
        reason: '',
        month: currentMonth !== '0' ? currentMonth : new Date().toISOString().slice(0, 7),
        create_adjustment: true
    });

    const submitAdjustment = (e) => {
        e.preventDefault();
        postAdj(route('teachers.salary_management', teacher.uuid ?? teacher.teacher_id), {
            preserveScroll: true,
            onSuccess: () => {
                reset('amount', 'reason');
                Swal.fire({
                    icon: 'success',
                    title: 'Adjustment Added',
                    text: 'The bonus/deduction has been successfully recorded.',
                    timer: 2000,
                    showConfirmButton: false
                });
            }
        });
    };

    // Transfer Modal State & Logic
    const [showTransferModal, setShowTransferModal] = useState(false);
    const [transferSalaryData, setTransferSalaryData] = useState(null);
    const [allTeachers, setAllTeachers] = useState([]);
    const [transferLoading, setTransferLoading] = useState(false);

    const { data: transferForm, setData: setTransferForm, post: postTransfer, processing: transferProcessing, errors: transferErrors, reset: resetTransfer } = useForm({
        target_teacher_id: '',
        transfer_type: 'amount',
        transfer_amount: '',
        notes: ''
    });

    const openTransferModal = async (salary) => {
        setTransferSalaryData(salary);
        setShowTransferModal(true);
        setTransferLoading(true);

        try {
            const response = await axios.get(route('salaries.transfer-teachers', salary.uuid ?? salary.salary_id));
            if (response.data.success) {
                setAllTeachers(response.data.teachers);
            }
        } catch (error) {
            console.error('Error fetching teachers for transfer:', error);
            Swal.fire('Error', 'Failed to load teachers list.', 'error');
        } finally {
            setTransferLoading(false);
        }
    };

    const submitTransfer = (e) => {
        e.preventDefault();
        if (!transferSalaryData) return;

        postTransfer(route('salaries.transfer', transferSalaryData.uuid ?? transferSalaryData.salary_id), {
            preserveScroll: true,
            onSuccess: () => {
                setShowTransferModal(false);
                resetTransfer();
                Swal.fire({
                    icon: 'success',
                    title: 'Transfer Request Created',
                    text: 'A pending salary transfer has been recorded successfully.',
                    timer: 3000,
                    showConfirmButton: false
                });
            },
            onError: (err) => {
                console.error('Transfer error:', err);
                const message = err.error || 'Failed to process transfer. Please check the amount and beneficiary.';
                Swal.fire('Transfer Failed', message, 'error');
            }
        });
    };

    const handleMonthChange = (e) => {
        router.get(route('teachers.salary_management', teacher.uuid ?? teacher.teacher_id), { month: e.target.value }, { preserveState: true, preserveScroll: true });
    };

    const StatCard = ({ title, value, type, icon }) => {
        let colorClass = 'primary';
        if (type === 'success') colorClass = 'success';
        if (type === 'warning') colorClass = 'warning';
        if (type === 'danger') colorClass = 'danger';
        if (type === 'info') colorClass = 'info';

        return (
            <div className={`card border-0 shadow-sm rounded-4 h-100 bg-${colorClass} bg-opacity-10 border border-${colorClass} border-opacity-25`}>
                <div className="card-body p-4 d-flex align-items-center justify-content-between">
                    <div>
                        <h6 className={`fw-bold text-${colorClass} mb-1 small text-uppercase`}>{title}</h6>
                        <h3 className={`fw-bold text-${colorClass} mb-0`}>
                            {Number(value).toLocaleString()} <span className="fs-6 fw-normal opacity-75">EGP</span>
                        </h3>
                    </div>
                    <div className={`bg-${colorClass} bg-opacity-25 text-${colorClass} rounded-circle d-flex align-items-center justify-content-center`} style={{ width: '56px', height: '56px' }}>
                        <i className={`fas fa-${icon} fs-4`}></i>
                    </div>
                </div>
            </div>
        );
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

    return (
        <AuthenticatedLayout>
            <Head title={`${teacher.teacher_name} - Salary Management`} />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header Profile Section */}
                <div className="row mb-4 align-items-center">
                    <div className="col-md-8">
                        <Link href={route('teachers.index')} className="text-decoration-none text-muted mb-2 d-inline-block">
                            <i className="fas fa-arrow-left me-2"></i> Back to Teachers
                        </Link>
                        <div className="d-flex align-items-center gap-3">
                            <img
                                src={teacher.user?.profile?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(teacher.teacher_name)}&background=0D8ABC&color=fff`}
                                alt={teacher.teacher_name}
                                className="rounded-circle shadow-sm border border-2 border-white"
                                style={{ width: '64px', height: '64px', objectFit: 'cover' }}
                            />
                            <div>
                                <h2 className="fw-bold text-dark mb-0 d-flex align-items-center gap-2">
                                    {teacher.teacher_name}
                                    <span className="badge bg-primary bg-opacity-10 text-primary border border-primary px-2 fs-6 rounded-pill fw-normal">Teacher</span>
                                </h2>
                                <p className="text-muted mb-0">Financial Management & Salary Records ({currentMonth === '0' ? 'All Time' : currentMonth})</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4 text-md-end mt-3 mt-md-0 d-flex justify-content-md-end gap-2">
                        <select
                            className="form-select bg-white shadow-sm border-0 d-inline-block w-auto rounded-pill px-4 fw-bold text-primary"
                            value={currentMonth}
                            onChange={handleMonthChange}
                        >
                            <option value="0">All Months Overview</option>
                            {months.map(m => (
                                <option key={m} value={m}>{m}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Statistics Row */}
                <div className="row g-4 mb-4">
                    <div className="col-md-4 col-lg-2col">
                        <StatCard title="Total Share" value={total_teacher_share} type="primary" icon="chart-pie" />
                    </div>
                    <div className="col-md-4 col-lg-2col">
                        <StatCard title="Total Available" value={total_available_payment} type="info" icon="hand-holding-dollar" />
                    </div>
                    <div className="col-md-4 col-lg-2col">
                        <StatCard title="Total Paid" value={total_paid} type="success" icon="check-circle" />
                    </div>
                    <div className="col-md-4 col-lg-2col">
                        <StatCard title="Total Remaining" value={total_remaining} type={total_remaining > 0 ? "danger" : "secondary"} icon="clock" />
                    </div>
                    <div className="col-md-4 col-lg-2col">
                        <div className={`card border-0 shadow-sm rounded-4 h-100 ${net_adjustments >= 0 ? 'bg-success bg-opacity-10 border-success' : 'bg-danger bg-opacity-10 border-danger'} border border-opacity-25`}>
                            <div className="card-body p-4 d-flex align-items-center justify-content-between">
                                <div>
                                    <h6 className={`fw-bold mb-1 small text-uppercase ${net_adjustments >= 0 ? 'text-success' : 'text-danger'}`}>Net Adjustments</h6>
                                    <h3 className={`fw-bold mb-0 ${net_adjustments >= 0 ? 'text-success' : 'text-danger'}`}>
                                        {net_adjustments > 0 ? '+' : ''}{Number(net_adjustments).toLocaleString()} <span className="fs-6 fw-normal opacity-75">EGP</span>
                                    </h3>
                                </div>
                                <div className={`${net_adjustments >= 0 ? 'bg-success text-success' : 'bg-danger text-danger'} bg-opacity-25 rounded-circle d-flex align-items-center justify-content-center`} style={{ width: '56px', height: '56px' }}>
                                    <i className={`fas ${net_adjustments >= 0 ? 'fa-arrow-up' : 'fa-arrow-down'} fs-4`}></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <ul className="nav nav-pills mb-4 bg-white p-2 rounded-pill shadow-sm d-inline-flex">
                    <li className="nav-item">
                        <button className={`nav-link rounded-pill px-4 fw-bold ${activeTab === 'overview' ? 'active shadow-sm' : 'text-muted'}`} onClick={() => setActiveTab('overview')}>
                            <i className="fas fa-list-alt me-2"></i> Salary Records
                        </button>
                    </li>
                    <li className="nav-item">
                        <button className={`nav-link rounded-pill px-4 fw-bold ${activeTab === 'adjustments' ? 'active shadow-sm' : 'text-muted'}`} onClick={() => setActiveTab('adjustments')}>
                            <i className="fas fa-sliders-h me-2"></i> Bonuses & Deductions
                            {adjustments.length > 0 && <span className="badge bg-danger ms-2 rounded-pill">{adjustments.length}</span>}
                        </button>
                    </li>
                    <li className="nav-item">
                        <button className={`nav-link rounded-pill px-4 fw-bold ${activeTab === 'transfers' ? 'active shadow-sm' : 'text-muted'}`} onClick={() => setActiveTab('transfers')}>
                            <i className="fas fa-exchange-alt me-2"></i> Transfers
                            {(outgoingTransfers.length + incomingTransfers.length) > 0 && <span className="badge bg-warning text-dark ms-2 rounded-pill">{outgoingTransfers.length + incomingTransfers.length}</span>}
                        </button>
                    </li>
                </ul>

                {/* Tab Content: Overview */}
                {activeTab === 'overview' && (
                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                        <div className="card-header bg-white p-4 border-bottom d-flex justify-content-between align-items-center">
                            <h5 className="fw-bold mb-0 text-dark">Salary Records</h5>
                            <Link href={route('salaries.index', { teacher_id: teacher.teacher_id, month: currentMonth !== '0' ? currentMonth : '' })} className="btn btn-sm btn-outline-primary rounded-pill px-3">
                                View in Global Salaries <i className="fas fa-external-link-alt ms-1"></i>
                            </Link>
                        </div>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light text-muted small text-uppercase fw-semibold">
                                        <tr>
                                            <th className="px-4 py-3">Group</th>
                                            <th className="px-4 py-3">Month</th>
                                            <th className="px-4 py-3 text-end">Target Net</th>
                                            <th className="px-4 py-3 text-end border-start">Paid</th>
                                            <th className="px-4 py-3 text-end border-end">Remaining</th>
                                            <th className="px-4 py-3 text-center">Status</th>
                                            <th className="px-4 py-3 text-end">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {salaries.length > 0 ? (
                                            salaries.map(salary => (
                                                <tr key={salary.salary_id} className="border-bottom border-light">
                                                    <td className="px-4 py-3">
                                                        <div className="fw-bold text-dark">{salary.group_name || 'Individual Record'}</div>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="badge bg-light text-dark border px-2 py-1"><i className="far fa-calendar-alt me-1"></i> {salary.month}</div>
                                                    </td>
                                                    <td className="px-4 py-3 text-end fw-bold text-primary">
                                                        {Number(salary.net_salary).toLocaleString()} EGP
                                                    </td>
                                                    <td className="px-4 py-3 text-end text-success fw-medium border-start bg-success bg-opacity-10">
                                                        {Number(salary.paid_amount).toLocaleString()} EGP
                                                    </td>
                                                    <td className="px-4 py-3 text-end text-danger fw-bold border-end bg-danger bg-opacity-10">
                                                        {Number(salary.net_salary - salary.paid_amount).toLocaleString()} EGP
                                                    </td>
                                                    <td className="px-4 py-3 text-center">
                                                        <StatusBadge status={salary.payment_status_based_on_available} />
                                                    </td>
                                                    <td className="px-4 py-3 text-end">
                                                        <div className="d-flex justify-content-end gap-2">
                                                            {salary.payment_status_based_on_available !== 'paid' && (
                                                                <Link href={route('salaries.pay', salary.uuid ?? salary.salary_id)} className="btn btn-sm btn-success rounded-pill px-3 shadow-sm fw-bold">
                                                                    Pay
                                                                </Link>
                                                            )}
                                                            <button 
                                                                onClick={() => openTransferModal(salary)} 
                                                                className="btn btn-sm btn-outline-warning rounded-pill px-3 shadow-sm fw-bold"
                                                                title="Transfer money to another teacher"
                                                            >
                                                                <i className="fas fa-exchange-alt me-1"></i> Transfer
                                                            </button>
                                                            <Link href={route('salaries.show', salary.uuid ?? salary.salary_id)} className="btn btn-sm btn-light border rounded-circle shadow-sm" style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="View">
                                                                <i className="fas fa-eye text-primary"></i>
                                                            </Link>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="7" className="text-center py-5 text-muted">
                                                    <div className="fs-1 mb-2">📄</div>
                                                    <p className="mb-0">No salary records found for this period.</p>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {/* Tab Content: Adjustments */}
                {activeTab === 'adjustments' && (
                    <div className="row g-4">
                        <div className="col-lg-4">
                            <div className="card border-0 shadow-sm rounded-4 overflow-hidden position-sticky" style={{ top: '2rem' }}>
                                <div className="card-header bg-white p-4 border-bottom d-flex justify-content-between align-items-center">
                                    <h5 className="fw-bold mb-0 text-dark">Add New Adjustment</h5>
                                </div>
                                <div className="card-body p-4 bg-light">
                                    <form onSubmit={submitAdjustment}>
                                        <div className="mb-3">
                                            <label className="form-label fw-bold text-dark small mb-1">Type</label>
                                            <div className="d-flex gap-2">
                                                <div className="flex-fill">
                                                    <input type="radio" className="btn-check" name="adjType" id="typeBonus" value="bonus" checked={adjData.type === 'bonus'} onChange={e => setAdjData('type', e.target.value)} />
                                                    <label className="btn btn-outline-success w-100 py-2 rounded-3 fw-bold" htmlFor="typeBonus">
                                                        <i className="fas fa-plus-circle me-1"></i> Bonus
                                                    </label>
                                                </div>
                                                <div className="flex-fill">
                                                    <input type="radio" className="btn-check" name="adjType" id="typeDeduct" value="deduction" checked={adjData.type === 'deduction'} onChange={e => setAdjData('type', e.target.value)} />
                                                    <label className="btn btn-outline-danger w-100 py-2 rounded-3 fw-bold" htmlFor="typeDeduct">
                                                        <i className="fas fa-minus-circle me-1"></i> Deduction
                                                    </label>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-bold text-dark small mb-1">Amount (EGP)</label>
                                            <div className="input-group shadow-sm overflow-hidden rounded-3">
                                                <span className={`input-group-text border-0 ${adjData.type === 'bonus' ? 'bg-success text-white' : 'bg-danger text-white'}`}>
                                                    <i className={`fas ${adjData.type === 'bonus' ? 'fa-plus' : 'fa-minus'}`}></i>
                                                </span>
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    className={`form-control border-0 py-2 ${adjErrors.amount ? 'is-invalid' : ''}`}
                                                    value={adjData.amount}
                                                    onChange={e => setAdjData('amount', e.target.value)}
                                                    required
                                                    placeholder="0.00"
                                                />
                                            </div>
                                            {adjErrors.amount && <div className="text-danger small mt-1 ps-2">{adjErrors.amount}</div>}
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-bold text-dark small mb-1">Month Applied To</label>
                                            <input
                                                type="month"
                                                className={`form-control shadow-sm border-0 py-2 ${adjErrors.month ? 'is-invalid' : ''}`}
                                                value={adjData.month}
                                                onChange={e => setAdjData('month', e.target.value)}
                                                required
                                            />
                                            {adjErrors.month && <div className="text-danger small mt-1 ps-2">{adjErrors.month}</div>}
                                        </div>

                                        <div className="mb-4">
                                            <label className="form-label fw-bold text-dark small mb-1">Reason / Notes</label>
                                            <textarea
                                                className={`form-control shadow-sm border-0 ${adjErrors.reason ? 'is-invalid' : ''}`}
                                                rows="3"
                                                value={adjData.reason}
                                                onChange={e => setAdjData('reason', e.target.value)}
                                                required
                                                placeholder="Explain this adjustment..."
                                            ></textarea>
                                            {adjErrors.reason && <div className="text-danger small mt-1 ps-2">{adjErrors.reason}</div>}
                                        </div>

                                        <button
                                            type="submit"
                                            className={`btn w-100 rounded-pill py-2 fw-bold shadow-sm text-uppercase d-flex justify-content-center align-items-center ${adjData.type === 'bonus' ? 'btn-success' : 'btn-danger'}`}
                                            disabled={adjProcessing}
                                        >
                                            {adjProcessing ? (
                                                <><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Saving...</>
                                            ) : (
                                                <><i className="fas fa-save me-2"></i> Save Record</>
                                            )}
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-8">
                            <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
                                <div className="card-header bg-white p-4 border-bottom">
                                    <h5 className="fw-bold mb-0 text-dark">History of Adjustments</h5>
                                </div>
                                <div className="card-body p-0">
                                    <div className="table-responsive">
                                        <table className="table table-hover align-middle mb-0">
                                            <thead className="bg-light text-muted small text-uppercase">
                                                <tr>
                                                    <th className="px-4 py-3">Date / Month</th>
                                                    <th className="px-4 py-3">Type</th>
                                                    <th className="px-4 py-3">Amount</th>
                                                    <th className="px-4 py-3">Reason</th>
                                                    <th className="px-4 py-3 text-center">Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {adjustments.length > 0 ? (
                                                    adjustments.map(adj => (
                                                        <tr key={adj.adjustment_id} className="border-bottom border-light">
                                                            <td className="px-4 py-3">
                                                                <div className="fw-medium text-dark">{new Date(adj.created_at).toLocaleDateString()}</div>
                                                                <div className="badge bg-light text-dark border px-2 mt-1"><i className="far fa-calendar-alt me-1"></i> {adj.month}</div>
                                                            </td>
                                                            <td className="px-4 py-3">
                                                                <span className={`badge bg-${adj.type === 'bonus' ? 'success' : 'danger'} bg-opacity-10 text-${adj.type === 'bonus' ? 'success' : 'danger'} border border-${adj.type === 'bonus' ? 'success' : 'danger'} px-2 py-1 rounded-pill text-uppercase small`}>
                                                                    <i className={`fas ${adj.type === 'bonus' ? 'fa-plus' : 'fa-minus'} me-1`}></i> {adj.type}
                                                                </span>
                                                            </td>
                                                            <td className="px-4 py-3">
                                                                <div className={`fw-bold text-${adj.type === 'bonus' ? 'success' : 'danger'}`}>
                                                                    {adj.type === 'bonus' ? '+' : '-'}{Number(adj.amount).toLocaleString()} EGP
                                                                </div>
                                                            </td>
                                                            <td className="px-4 py-3 text-muted small">
                                                                {adj.reason}
                                                            </td>
                                                            <td className="px-4 py-3 text-center">
                                                                {adj.status === 'applied' ? (
                                                                    <span className="text-success small fw-bold"><i className="fas fa-check-circle me-1"></i> Applied</span>
                                                                ) : (
                                                                    <span className="text-warning small fw-bold"><i className="fas fa-clock me-1"></i> Pending</span>
                                                                )}
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan="5" className="text-center py-5 text-muted">
                                                            <div className="fs-2 mb-2">⚖️</div>
                                                            <p className="mb-0">No bonuses or deductions found.</p>
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Tab Content: Transfers */}
                {activeTab === 'transfers' && (
                    <div className="row g-4">
                        <div className="col-12">
                            <div className="alert alert-primary bg-primary bg-opacity-10 border-primary border-opacity-25 d-flex align-items-center mb-0">
                                <i className="fas fa-info-circle fs-3 text-primary me-3"></i>
                                <div>
                                    <h6 className="fw-bold text-primary mb-1">Transfer Management</h6>
                                    <p className="small text-primary-emphasis mb-0">This tab lists internal financial transfers involving this teacher. Money can be moved from this teacher's balance to another teacher's balance.</p>
                                </div>
                            </div>
                        </div>

                        {/* Incoming Transfers */}
                        <div className="col-md-6">
                            <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100 border-top border-3 border-success">
                                <div className="card-header bg-white p-4 d-flex justify-content-between align-items-center">
                                    <h5 className="fw-bold mb-0 text-dark"><i className="fas fa-arrow-down text-success me-2"></i> Incoming Transfers</h5>
                                    <span className="badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-2 fw-medium">{incomingTransfers.length} Records</span>
                                </div>
                                <div className="card-body p-0">
                                    {incomingTransfers.length > 0 ? (
                                        <div className="table-responsive">
                                            <table className="table table-hover align-middle mb-0">
                                                <thead className="bg-light text-muted small">
                                                    <tr>
                                                        <th className="px-4 py-2">Date</th>
                                                        <th className="px-4 py-2">From Teacher</th>
                                                        <th className="px-4 py-2 text-end">Amount</th>
                                                        <th className="px-4 py-2 text-center">Status</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {incomingTransfers.map(tf => (
                                                        <tr key={tf.transfer_id} className="border-bottom border-light">
                                                            <td className="px-4 py-3 small text-muted">{new Date(tf.created_at).toLocaleDateString()}</td>
                                                            <td className="px-4 py-3 fw-bold text-dark">{tf.source_teacher_name}</td>
                                                            <td className="px-4 py-3 fw-bold text-success text-end">+{Number(tf.transfer_amount).toLocaleString()}</td>
                                                            <td className="px-4 py-3 text-center">
                                                                <StatusBadge status={tf.payment_status} />
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <div className="p-5 text-center text-muted">
                                            <i className="fas fa-bed fs-2 mb-3 opacity-25"></i>
                                            <p className="small mb-0">No incoming transfers.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Outgoing Transfers */}
                        <div className="col-md-6">
                            <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100 border-top border-3 border-danger">
                                <div className="card-header bg-white p-4 d-flex justify-content-between align-items-center">
                                    <h5 className="fw-bold mb-0 text-dark"><i className="fas fa-arrow-up text-danger me-2"></i> Outgoing Transfers</h5>
                                    <span className="badge bg-danger bg-opacity-10 text-danger rounded-pill px-3 py-2 fw-medium">{outgoingTransfers.length} Records</span>
                                </div>
                                <div className="card-body p-0">
                                    {outgoingTransfers.length > 0 ? (
                                        <div className="table-responsive">
                                            <table className="table table-hover align-middle mb-0">
                                                <thead className="bg-light text-muted small">
                                                    <tr>
                                                        <th className="px-4 py-2">Date</th>
                                                        <th className="px-4 py-2">To Teacher</th>
                                                        <th className="px-4 py-2 text-end">Amount</th>
                                                        <th className="px-4 py-2 text-center">Status</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {outgoingTransfers.map(tf => (
                                                        <tr key={tf.transfer_id} className="border-bottom border-light">
                                                            <td className="px-4 py-3 small text-muted">{new Date(tf.created_at).toLocaleDateString()}</td>
                                                            <td className="px-4 py-3 fw-bold text-dark">{tf.target_teacher_name}</td>
                                                            <td className="px-4 py-3 fw-bold text-danger text-end">-{Number(tf.transfer_amount).toLocaleString()}</td>
                                                            <td className="px-4 py-3 text-center">
                                                                <StatusBadge status={tf.payment_status} />
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <div className="p-5 text-center text-muted">
                                            <i className="fas fa-paper-plane fs-2 mb-3 opacity-25"></i>
                                            <p className="small mb-0">No outgoing transfers.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Transfer Modal */}
            {showTransferModal && (
                <>
                    <div className="modal-backdrop fade show" style={{ zIndex: 1040 }}></div>
                    <div className="modal fade show d-block" style={{ zIndex: 1050 }} tabIndex="-1">
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                                <div className="modal-header bg-warning bg-opacity-10 border-bottom-0 p-4">
                                    <h5 className="modal-title fw-bold text-dark">
                                        <i className="fas fa-exchange-alt text-warning me-2"></i> 
                                        Transfer from {transferSalaryData?.month} Salary
                                    </h5>
                                    <button type="button" className="btn-close shadow-none" onClick={() => setShowTransferModal(false)}></button>
                                </div>
                                <div className="modal-body p-4 pt-2">
                                    <div className="alert alert-info border-0 bg-info bg-opacity-10 text-info-emphasis small mb-4">
                                        <i className="fas fa-info-circle me-2"></i>
                                        Money will be moved from <strong>{teacher.teacher_name}</strong>'s remaining balance for this record to another teacher.
                                    </div>

                                    <form onSubmit={submitTransfer} id="transferForm">
                                        <div className="mb-3">
                                            <label className="form-label fw-bold small text-muted">Beneficiary Teacher <span className="text-danger">*</span></label>
                                            {transferLoading ? (
                                                <div className="text-center py-2"><span className="spinner-border spinner-border-sm text-primary"></span></div>
                                            ) : (
                                                <select 
                                                    className={`form-select rounded-3 ${transferErrors.target_teacher_id ? 'is-invalid' : ''}`}
                                                    value={transferForm.target_teacher_id}
                                                    onChange={e => setTransferForm('target_teacher_id', e.target.value)}
                                                    required
                                                >
                                                    <option value="">Select recipient...</option>
                                                    {allTeachers.map(t => (
                                                        <option key={t.teacher_id} value={t.teacher_id}>{t.teacher_name}</option>
                                                    ))}
                                                </select>
                                            )}
                                            {transferErrors.target_teacher_id && <div className="text-danger small mt-1">{transferErrors.target_teacher_id}</div>}
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-bold small text-muted">Amount to Transfer (EGP) <span className="text-danger">*</span></label>
                                            <div className="input-group">
                                                <span className="input-group-text bg-light fw-bold">£</span>
                                                <input 
                                                    type="number" 
                                                    step="0.01" 
                                                    className={`form-control ${transferErrors.transfer_amount ? 'is-invalid' : ''}`}
                                                    value={transferForm.transfer_amount}
                                                    onChange={e => setTransferForm('transfer_amount', e.target.value)}
                                                    required
                                                    max={transferSalaryData ? (transferSalaryData.net_salary - transferSalaryData.paid_amount) : ''}
                                                />
                                            </div>
                                            {transferSalaryData && (
                                                <div className="form-text text-muted small mt-1">
                                                    Max allowed: <strong>{Number(transferSalaryData.net_salary - transferSalaryData.paid_amount).toLocaleString()} EGP</strong>
                                                </div>
                                            )}
                                            {transferErrors.transfer_amount && <div className="text-danger small mt-1">{transferErrors.transfer_amount}</div>}
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-bold small text-muted">Notes (Optional)</label>
                                            <textarea 
                                                className="form-control rounded-3" 
                                                rows="2"
                                                value={transferForm.notes} 
                                                onChange={e => setTransferForm('notes', e.target.value)}
                                                placeholder="Reason for transfer..."
                                            ></textarea>
                                            {transferErrors.notes && <div className="text-danger small mt-1">{transferErrors.notes}</div>}
                                        </div>
                                    </form>
                                </div>
                                <div className="modal-footer bg-light border-top-0 p-4">
                                    <button type="button" className="btn btn-light rounded-pill px-4 fw-medium border shadow-sm" onClick={() => setShowTransferModal(false)}>Cancel</button>
                                    <button 
                                        type="submit" 
                                        form="transferForm" 
                                        className="btn btn-warning rounded-pill px-4 fw-bold shadow-sm" 
                                        disabled={transferProcessing || transferLoading}
                                    >
                                        {transferProcessing ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="fas fa-paper-plane me-2"></i>}
                                        Confirm Transfer
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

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
