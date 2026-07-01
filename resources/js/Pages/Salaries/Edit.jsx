import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Swal from 'sweetalert2';

export default function SalaryEdit({ salary, teachers, groups }) {
    const { data, setData, put, processing, errors } = useForm({
        teacher_id: salary.teacher_id || '',
        group_id: salary.group_id || '',
        month: salary.month || '',
        base_salary: salary.base_salary || 0,
        teacher_percentage: salary.teacher_percentage || 0,
        group_revenue: salary.group_revenue || 0,
        teacher_share: salary.teacher_share || 0,
        bonuses: salary.bonuses || 0,
        deductions: salary.deductions || 0,
        net_salary: salary.net_salary || 0,
        status: salary.status || 'pending',
        notes: salary.notes || ''
    });

    const calculateNetSalary = (updates = {}) => {
        const currentData = { ...data, ...updates };
        const teacherShare = parseFloat(currentData.teacher_share || 0);
        const bonuses = parseFloat(currentData.bonuses || 0);
        const deductions = parseFloat(currentData.deductions || 0);

        const net = teacherShare + bonuses - deductions;
        setData({ ...currentData, net_salary: net.toFixed(2) });
    };

    const handleNumberChange = (field, value) => {
        const parsedValue = value === '' ? '' : parseFloat(value);
        if (['teacher_share', 'bonuses', 'deductions'].includes(field)) {
            calculateNetSalary({ [field]: parsedValue });
        } else if (field === 'group_revenue' || field === 'teacher_percentage') {
            const updates = { [field]: parsedValue };

            // Auto-calculate teacher share if revenue or percentage changes
            const rev = field === 'group_revenue' ? parsedValue : parseFloat(data.group_revenue || 0);
            const perc = field === 'teacher_percentage' ? parsedValue : parseFloat(data.teacher_percentage || 0);

            const share = rev * (perc / 100);
            updates.teacher_share = share.toFixed(2);

            calculateNetSalary(updates);
        } else {
            setData(field, parsedValue);
        }
    };

    const submit = (e) => {
        e.preventDefault();

        put(route('salaries.update', salary.uuid ?? salary.salary_id), {
            onSuccess: () => {
                Swal.fire({
                    icon: 'success',
                    title: 'Success',
                    text: 'Salary record updated successfully',
                    timer: 2000,
                    showConfirmButton: false
                });
            }
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Salary Record #${salary.salary_id}`} />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                <div className="row mb-4 align-items-center">
                    <div className="col-md-8">
                        <Link href={route('salaries.index')} className="text-decoration-none text-muted mb-2 d-inline-block">
                            <i className="fas fa-arrow-left me-2"></i> Back to Salaries
                        </Link>
                        <h2 className="fw-bold text-dark mb-0 d-flex align-items-center gap-3">
                            <i className="fas fa-edit text-primary"></i>
                            Edit Salary Record
                        </h2>
                    </div>
                </div>

                <div className="row g-4 justify-content-center">
                    <div className="col-lg-10">
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div className="card-header bg-white p-4 border-bottom-0">
                                <h5 className="fw-bold mb-0 text-dark">Salary Details - {salary.month}</h5>
                            </div>

                            <div className="card-body p-4 pt-0">
                                <form onSubmit={submit}>
                                    <div className="row g-4">
                                        {/* Basic Info */}
                                        <div className="col-md-4">
                                            <label className="form-label fw-bold text-dark small mb-1">Teacher <span className="text-danger">*</span></label>
                                            <select
                                                className={`form-select bg-light border-0 py-2 ${errors.teacher_id ? 'is-invalid' : ''}`}
                                                value={data.teacher_id}
                                                onChange={e => setData('teacher_id', e.target.value)}
                                                required
                                            >
                                                <option value="">Select Teacher...</option>
                                                {teachers.map(t => (
                                                    <option key={t.teacher_id} value={t.teacher_id}>{t.teacher_name}</option>
                                                ))}
                                            </select>
                                            {errors.teacher_id && <div className="text-danger small mt-1 ps-2">{errors.teacher_id}</div>}
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label fw-bold text-dark small mb-1">Group <span className="text-danger">*</span></label>
                                            <select
                                                className={`form-select bg-light border-0 py-2 ${errors.group_id ? 'is-invalid' : ''}`}
                                                value={data.group_id}
                                                onChange={e => setData('group_id', e.target.value)}
                                                required
                                            >
                                                <option value="">Select Group...</option>
                                                {groups.map(g => (
                                                    <option key={g.group_id} value={g.group_id}>{g.group_name} ({g.course_name})</option>
                                                ))}
                                            </select>
                                            {errors.group_id && <div className="text-danger small mt-1 ps-2">{errors.group_id}</div>}
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label fw-bold text-dark small mb-1">Month <span className="text-danger">*</span></label>
                                            <input
                                                type="month"
                                                className={`form-control bg-light border-0 py-2 ${errors.month ? 'is-invalid' : ''}`}
                                                value={data.month}
                                                onChange={e => setData('month', e.target.value)}
                                                required
                                            />
                                            {errors.month && <div className="text-danger small mt-1 ps-2">{errors.month}</div>}
                                        </div>

                                        <div className="col-12 mt-4 pt-4 border-top">
                                            <h6 className="fw-bold text-muted mb-3 text-uppercase small">Calculations</h6>
                                        </div>

                                        <div className="col-md-3">
                                            <label className="form-label fw-bold text-dark small mb-1">Group Revenue (EGP)</label>
                                            <input
                                                type="number"
                                                step="0.01"
                                                className={`form-control bg-white shadow-sm border-0 py-2 ${errors.group_revenue ? 'is-invalid' : ''}`}
                                                value={data.group_revenue}
                                                onChange={e => handleNumberChange('group_revenue', e.target.value)}
                                                required
                                            />
                                            {errors.group_revenue && <div className="text-danger small mt-1 ps-2">{errors.group_revenue}</div>}
                                        </div>

                                        <div className="col-md-3">
                                            <label className="form-label fw-bold text-dark small mb-1">Teacher %</label>
                                            <div className="input-group shadow-sm overflow-hidden rounded-3">
                                                <input
                                                    type="number"
                                                    step="0.1"
                                                    max="100"
                                                    className={`form-control border-0 py-2 ${errors.teacher_percentage ? 'is-invalid' : ''}`}
                                                    value={data.teacher_percentage}
                                                    onChange={e => handleNumberChange('teacher_percentage', e.target.value)}
                                                    required
                                                />
                                                <span className="input-group-text bg-light border-0 text-muted">%</span>
                                            </div>
                                            {errors.teacher_percentage && <div className="text-danger small mt-1 ps-2">{errors.teacher_percentage}</div>}
                                        </div>

                                        <div className="col-md-6">
                                            <div className="bg-primary bg-opacity-10 rounded-3 p-3 border border-primary border-opacity-25 d-flex justify-content-between align-items-center">
                                                <div>
                                                    <h6 className="fw-bold text-primary mb-0 small text-uppercase">Teacher Share</h6>
                                                    <span className="small text-muted">Revenue × Percentage</span>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <input
                                                        type="number"
                                                        step="0.01"
                                                        className={`form-control form-control-sm text-end bg-white border-0 py-2 w-auto min-w-100 ${errors.teacher_share ? 'is-invalid' : ''}`}
                                                        style={{ width: '120px' }}
                                                        value={data.teacher_share}
                                                        onChange={e => handleNumberChange('teacher_share', e.target.value)}
                                                        required
                                                    />
                                                    <span className="fw-bold text-primary ms-2">EGP</span>
                                                </div>
                                            </div>
                                            {errors.teacher_share && <div className="text-danger small mt-1 ps-2">{errors.teacher_share}</div>}
                                        </div>

                                        <div className="col-12 mt-4 pt-4 border-top">
                                            <h6 className="fw-bold text-muted mb-3 text-uppercase small">Adjustments & Final Salary</h6>
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label fw-bold text-success small mb-1">Bonuses <i className="fas fa-plus-circle ms-1"></i></label>
                                            <div className="input-group shadow-sm overflow-hidden rounded-3">
                                                <span className="input-group-text bg-success bg-opacity-10 text-success border-0">+</span>
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    className={`form-control border-0 py-2 ${errors.bonuses ? 'is-invalid' : ''}`}
                                                    value={data.bonuses}
                                                    onChange={e => handleNumberChange('bonuses', e.target.value)}
                                                />
                                            </div>
                                            {errors.bonuses && <div className="text-danger small mt-1 ps-2">{errors.bonuses}</div>}
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label fw-bold text-danger small mb-1">Deductions <i className="fas fa-minus-circle ms-1"></i></label>
                                            <div className="input-group shadow-sm overflow-hidden rounded-3">
                                                <span className="input-group-text bg-danger bg-opacity-10 text-danger border-0">-</span>
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    className={`form-control border-0 py-2 ${errors.deductions ? 'is-invalid' : ''}`}
                                                    value={data.deductions}
                                                    onChange={e => handleNumberChange('deductions', e.target.value)}
                                                />
                                            </div>
                                            {errors.deductions && <div className="text-danger small mt-1 ps-2">{errors.deductions}</div>}
                                        </div>

                                        <div className="col-md-4">
                                            <div className="bg-dark text-white rounded-3 p-3 shadow text-center position-relative h-100 d-flex flex-column justify-content-center">
                                                <h6 className="fw-bold mb-1 small text-uppercase opacity-75">Net Salary</h6>
                                                <h3 className="fw-bold mb-0">
                                                    {Number(data.net_salary).toLocaleString()} <span className="fs-6 opacity-75">EGP</span>
                                                </h3>
                                            </div>
                                        </div>

                                        <div className="col-12 mt-4 pt-4 border-top">
                                            <h6 className="fw-bold text-muted mb-3 text-uppercase small">Status & Notes</h6>
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label fw-bold text-dark small mb-1">Payment Status <span className="text-danger">*</span></label>
                                            <select
                                                className={`form-select bg-white shadow-sm border-0 py-2 ${errors.status ? 'is-invalid' : ''}`}
                                                value={data.status}
                                                onChange={e => setData('status', e.target.value)}
                                                required
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="partial">Partial</option>
                                                <option value="paid">Paid</option>
                                            </select>
                                            {errors.status && <div className="text-danger small mt-1 ps-2">{errors.status}</div>}

                                            {data.status === 'paid' && salary.status !== 'paid' && (
                                                <div className="alert alert-warning mt-2 small py-2 d-flex align-items-center mb-0">
                                                    <i className="fas fa-info-circle me-2"></i>
                                                    Setting status to "Paid" will auto-generate a corresponding payment record if one doesn't exist.
                                                </div>
                                            )}
                                        </div>

                                        <div className="col-md-8">
                                            <div className="form-floating shadow-sm rounded-3 overflow-hidden">
                                                <textarea
                                                    className={`form-control bg-white border-0 ${errors.notes ? 'is-invalid' : ''}`}
                                                    id="notesTextarea"
                                                    style={{ height: '100px' }}
                                                    value={data.notes}
                                                    onChange={e => setData('notes', e.target.value)}
                                                    placeholder="Add any additional notes here..."
                                                ></textarea>
                                                <label htmlFor="notesTextarea">Notes / Remarks</label>
                                            </div>
                                            {errors.notes && <div className="text-danger small mt-1 ps-2">{errors.notes}</div>}
                                        </div>

                                        <div className="col-12 mt-4 pt-3 d-flex justify-content-end gap-3 border-top">
                                            <Link href={route('salaries.index')} className="btn btn-light bg-white border shadow-sm rounded-pill px-4 fw-medium">
                                                Cancel
                                            </Link>
                                            <button
                                                type="submit"
                                                className="btn btn-primary rounded-pill px-5 fw-bold shadow-sm d-flex align-items-center"
                                                disabled={processing}
                                            >
                                                {processing ? (
                                                    <><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Saving...</>
                                                ) : (
                                                    <><i className="fas fa-save me-2"></i> Update Salary Record</>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
