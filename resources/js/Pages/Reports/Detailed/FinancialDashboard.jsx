import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function FinancialDashboard({ initialData }) {
    const [data, setData] = useState(initialData);
    const [activeTab, setActiveTab] = useState('expired');
    const [loading, setLoading] = useState(false);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EGP' }).format(amount);
    };

    const refreshData = () => {
        setLoading(true);
        router.get(route('reports.students.index'), {}, {
            preserveState: true,
            onSuccess: (page) => {
                setData(page.props.initialData);
                setLoading(false);
            }
        });
    };

    const stats = data.stats || {};

    return (
        <AuthenticatedLayout>
            <Head title="Financial Reports Detail - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold text-dark">
                        <i className="fas fa-file-invoice-dollar text-primary me-2"></i>
                        Student Financial Dashboard / تقارير التحصيل المالي
                    </h1>
                    <div className="d-flex gap-2">
                        <button
                            onClick={refreshData}
                            className="btn btn-white rounded-pill shadow-sm border px-3"
                            disabled={loading}
                        >
                            <i className={`fas fa-sync-alt me-1 ${loading ? 'fa-spin' : ''}`}></i> Refresh
                        </button>
                        <Link href={route('reports.index')} className="btn btn-outline-secondary rounded-pill shadow-sm px-3">
                            <i className="fas fa-arrow-left me-1"></i> Back to Reports
                        </Link>
                    </div>
                </div>

                {/* Summary Statistics */}
                <div className="row g-4 mb-4">
                    <div className="col-md-4">
                        <div className="card border-0 rounded-4 shadow-sm bg-danger text-white">
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <h6 className="text-uppercase fw-bold opacity-75 mb-0 small">Expired Unpaid / تحصيل منتهي</h6>
                                    <i className="fas fa-exclamation-triangle fa-lg opacity-50"></i>
                                </div>
                                <h2 className="fw-bold mb-1">{formatCurrency(stats.total_unpaid_amount_expired)}</h2>
                                <div className="small opacity-75">
                                    From {stats.total_expired_with_unpaid} groups ({stats.total_unpaid_students_expired} students)
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 rounded-4 shadow-sm bg-warning text-dark">
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <h6 className="text-uppercase fw-bold opacity-75 mb-0 small">Upcoming Due / استحقاق قريب</h6>
                                    <i className="fas fa-clock fa-lg opacity-50"></i>
                                </div>
                                <h2 className="fw-bold mb-1">{formatCurrency(stats.total_unpaid_amount_about_to_expire)}</h2>
                                <div className="small opacity-75">
                                    Due in next 30 days ({stats.total_about_to_expire} groups)
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 rounded-4 shadow-sm bg-success text-white">
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <h6 className="text-uppercase fw-bold opacity-75 mb-0 small">Potential Upsell / طلاب جاهزون</h6>
                                    <i className="fas fa-user-check fa-lg opacity-50"></i>
                                </div>
                                <h2 className="fw-bold mb-1">{stats.total_paid_students_no_active} Students</h2>
                                <div className="small opacity-75">
                                    Fully paid but no active groups currently
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs Section */}
                <div className="card border-0 rounded-4 shadow-sm overflow-hidden mb-4">
                    <div className="card-header bg-white p-0 border-bottom">
                        <ul className="nav nav-tabs border-0 px-4 pt-2">
                            <li className="nav-item">
                                <button
                                    className={`nav-link border-0 fw-bold px-4 py-3 position-relative ${activeTab === 'expired' ? 'active text-primary border-bottom border-primary border-3' : 'text-muted'}`}
                                    onClick={() => setActiveTab('expired')}
                                >
                                    <i className="fas fa-history me-2"></i> Expired with Due / مجموعات منتهية
                                </button>
                            </li>
                            <li className="nav-item">
                                <button
                                    className={`nav-link border-0 fw-bold px-4 py-3 position-relative ${activeTab === 'upcoming' ? 'active text-primary border-bottom border-primary border-3' : 'text-muted'}`}
                                    onClick={() => setActiveTab('upcoming')}
                                >
                                    <i className="fas fa-hourglass-end me-2"></i> About to Expire / أوشكت على الانتهاء
                                </button>
                            </li>
                            <li className="nav-item">
                                <button
                                    className={`nav-link border-0 fw-bold px-4 py-3 position-relative ${activeTab === 'paid' ? 'active text-primary border-bottom border-primary border-3' : 'text-muted'}`}
                                    onClick={() => setActiveTab('paid')}
                                >
                                    <i className="fas fa-check-circle me-2"></i> Ready Students / طلاب جاهزون
                                </button>
                            </li>
                        </ul>
                    </div>
                    <div className="card-body p-0">
                        <div className="table-responsive">
                            {activeTab === 'expired' && (
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light">
                                        <tr>
                                            <th className="px-4 py-3 border-0">Group / المجموعة</th>
                                            <th className="py-3 border-0">Teacher / المحاضر</th>
                                            <th className="py-3 border-0 text-center">Expired Date</th>
                                            <th className="py-3 border-0 text-center">Students Due</th>
                                            <th className="py-3 border-0 text-end">Total Unpaid</th>
                                            <th className="px-4 py-3 border-0 text-end">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.expired_with_unpaid.length > 0 ? data.expired_with_unpaid.map(group => (
                                            <tr key={group.group_id}>
                                                <td className="px-4 py-3">
                                                    <div className="fw-bold text-dark">{group.group_name}</div>
                                                    <div className="small text-muted">{group.course_name}</div>
                                                </td>
                                                <td className="py-3 small">{group.teacher_name}</td>
                                                <td className="py-3 text-center">
                                                    <div className="small fw-bold text-danger">{group.end_date_formatted}</div>
                                                    <div className="extra-small text-muted">{group.days_since_expiry} days ago</div>
                                                </td>
                                                <td className="py-3 text-center">
                                                    <span className="badge bg-danger-subtle text-danger rounded-pill px-3">
                                                        {group.unpaid_students.length} students
                                                    </span>
                                                </td>
                                                <td className="py-3 text-end fw-bold text-danger">{formatCurrency(group.total_due)}</td>
                                                <td className="px-4 py-3 text-end">
                                                    {/* We could add a modal to show student details here */}
                                                    <button className="btn btn-sm btn-light border rounded-pill px-3">Details</button>
                                                </td>
                                            </tr>
                                        )) : (
                                            <tr><td colSpan="6" className="text-center py-5 text-muted">No expired groups with unpaid invoices found.</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            )}

                            {activeTab === 'upcoming' && (
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light">
                                        <tr>
                                            <th className="px-4 py-3 border-0">Group / المجموعة</th>
                                            <th className="py-3 border-0 text-center">Days Remaining</th>
                                            <th className="py-3 border-0 text-center">End Date</th>
                                            <th className="py-3 border-0 text-center">Urgency</th>
                                            <th className="py-3 border-0 text-end">Projected Due</th>
                                            <th className="px-4 py-3 border-0 text-end">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.about_to_expire.length > 0 ? data.about_to_expire.map(group => (
                                            <tr key={group.group_id}>
                                                <td className="px-4 py-3">
                                                    <div className="fw-bold text-dark">{group.group_name}</div>
                                                    <div className="small text-muted">{group.course_name}</div>
                                                </td>
                                                <td className="py-3 text-center fw-bold">{group.days_remaining} days</td>
                                                <td className="py-3 text-center small">{group.end_date_formatted}</td>
                                                <td className="py-3 text-center">
                                                    <span className={`badge rounded-pill px-3 ${group.urgency_level === 'high' ? 'bg-danger' : group.urgency_level === 'medium' ? 'bg-warning' : 'bg-info'}`}>
                                                        {group.urgency_level.toUpperCase()}
                                                    </span>
                                                </td>
                                                <td className="py-3 text-end fw-bold">{formatCurrency(group.total_due)}</td>
                                                <td className="px-4 py-3 text-end">
                                                    <button className="btn btn-sm btn-light border rounded-pill px-3">View</button>
                                                </td>
                                            </tr>
                                        )) : (
                                            <tr><td colSpan="6" className="text-center py-5 text-muted">No groups expiring soon with unpaid invoices.</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            )}

                            {activeTab === 'paid' && (
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light">
                                        <tr>
                                            <th className="px-4 py-3 border-0">Student / الطالب</th>
                                            <th className="py-3 border-0">Last Group / أخر مجموعة</th>
                                            <th className="py-3 border-0 text-center">Last End Date</th>
                                            <th className="py-3 border-0 text-end">Total Paid Lifetime</th>
                                            <th className="px-4 py-3 border-0 text-end">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.paid_students_no_active_groups.length > 0 ? data.paid_students_no_active_groups.map(student => (
                                            <tr key={student.student_id}>
                                                <td className="px-4 py-3">
                                                    <div className="fw-bold text-dark">{student.student_name}</div>
                                                    <div className="small text-muted">@{student.username}</div>
                                                </td>
                                                <td className="py-3">
                                                    <div className="small fw-bold">{student.last_group_name}</div>
                                                    <div className="extra-small text-muted">{student.last_course_name}</div>
                                                </td>
                                                <td className="py-3 text-center small text-muted">{student.last_group_end}</td>
                                                <td className="py-3 text-end fw-bold text-success">{formatCurrency(student.total_paid)}</td>
                                                <td className="px-4 py-3 text-end">
                                                    <button className="btn btn-sm btn-primary rounded-pill px-3">Renew / Re-enroll</button>
                                                </td>
                                            </tr>
                                        )) : (
                                            <tr><td colSpan="5" className="text-center py-5 text-muted">No fully paid students without active groups found.</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .btn-white { background-color: #fff; }
                .extra-small { font-size: 0.7rem; }
                .nav-tabs .nav-link.active { border-bottom: 3px solid var(--bs-primary) !important; background: transparent; }
                .nav-tabs .nav-link:hover:not(.active) { background: rgba(0,0,0,0.02); }
            ` }} />
        </AuthenticatedLayout>
    );
}
