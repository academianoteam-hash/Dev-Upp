import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function TeacherDashboard({
    teacher, groups, salaryRecords, totalEarned, availableToEarn,
    salarySummary, assignments, submissions, notifications,
    totalPaidWithAdjustments, totalBonuses, totalDeductions,
    totalTeacherShare, totalRemaining
}) {
    const { auth } = usePage().props;
    const userPermissions = Array.isArray(auth?.user?.permissions) ? auth.user.permissions : [];
    const hasPermission = (permission) => {
        if (auth?.user?.isAdminFull || auth?.user?.role?.toLowerCase() === 'super-admin' || auth?.user?.role?.toLowerCase() === 'admin') {
            return true;
        }
        return userPermissions.includes(permission);
    };

    const accessSections = [
        { key: 'groups', label: 'Groups', icon: 'fa-users', visible: true, href: route('groups.index') },
        { key: 'assignments', label: 'Assignments', icon: 'fa-tasks', visible: (assignments?.length || 0) > 0 || hasPermission('view_assignments'), href: route('assignments.view_submissions') },
        { key: 'salaries', label: 'Salaries', icon: 'fa-money-bill-wave', visible: hasPermission('view_financials') || hasPermission('view_salaries') || Boolean(salarySummary), href: route('salaries.index') },
        { key: 'certificates', label: 'Certificates', icon: 'fa-certificate', visible: hasPermission('view_certificates'), href: route('teacher.certificates.index') },
        { key: 'sessions', label: 'Sessions', icon: 'fa-calendar-alt', visible: hasPermission('manage_schedules') || Boolean(groups?.length), href: route('schedules.index') },
    ].filter(section => section.visible);

    return (
        <AuthenticatedLayout>
            <Head title="Teacher Dashboard" />

            {/* Welcome Banner */}
            <div className="bg-primary text-white py-5 position-relative overflow-hidden mb-4" style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)' }}>
                <div className="container-fluid position-relative z-index-1">
                    <div className="row align-items-center">
                        <div className="col-auto">
                            <img
                                src={teacher?.user?.profile?.profile_picture_url || '/assets/user_image.jpg'}
                                alt="Profile"
                                className="rounded-circle border border-white shadow-lg bg-white"
                                style={{ width: '90px', height: '90px', objectFit: 'cover' }}
                            />
                        </div>
                        <div className="col">
                            <h2 className="fw-bold mb-1">Welcome back, {teacher?.teacher_name}! 👋</h2>
                            <p className="mb-0 opacity-75">Here's your teaching summary and active tasks.</p>
                        </div>
                    </div>
                </div>
                {/* Decorative Shape */}
                <svg className="position-absolute bottom-0 w-100" style={{ height: '30px' }} preserveAspectRatio="none" viewBox="0 0 1440 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 30L1440 30L1440 0C1440 0 1100 30 720 30C340 30 0 0 0 0L0 30Z" fill="#f8f9fa" />
                </svg>
            </div>

            <div className="container-fluid bg-light min-vh-100 pb-5">
                {/* Top Statistics Cards */}
                <div className="row g-4 mb-4">
                    <div className="col-12">
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div className="card-body p-4">
                                <div className="d-flex align-items-center justify-content-between mb-3">
                                    <h5 className="fw-bold mb-0"><i className="fas fa-shield-alt text-primary me-2"></i>My Access</h5>
                                    <span className="badge bg-primary rounded-pill px-3 py-2 fw-semibold">Permissions</span>
                                </div>

                                <div className="d-flex flex-wrap gap-2 mb-3">
                                    {userPermissions.length > 0 ? userPermissions.map((permission, idx) => (
                                        <span key={idx} className="badge bg-light text-dark border rounded-pill px-3 py-2">
                                            <i className="fas fa-check-circle text-success me-1"></i>{permission}
                                        </span>
                                    )) : (
                                        <span className="text-muted small">No extra permissions assigned.</span>
                                    )}
                                </div>

                                <div className="row g-2">
                                    {accessSections.map((section) => (
                                        <div key={section.key} className="col-sm-6 col-lg-3">
                                            <Link href={section.href} className="text-decoration-none">
                                                <div className="border rounded-3 p-3 bg-light-subtle h-100 transition hover-shadow">
                                                    <div className="d-flex align-items-center gap-2 mb-1">
                                                        <i className={`fas ${section.icon} text-primary`}></i>
                                                        <span className="fw-semibold text-dark">{section.label}</span>
                                                    </div>
                                                    <small className="text-muted">Open this module</small>
                                                </div>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-md-6">
                        <div className="card h-100 border-0 shadow-sm rounded-4 bg-white overflow-hidden">
                            <div className="card-body p-4 position-relative">
                                <div className="text-muted small fw-bold text-uppercase mb-2">My Groups</div>
                                <h3 className="fw-bold text-dark mb-0">{groups?.length || 0}</h3>
                                <div className="mt-3 text-muted small"><i className="fas fa-users me-1"></i> Active Classes</div>
                                <div className="position-absolute top-0 end-0 p-4 opacity-25">
                                    <i className="fas fa-chalkboard-teacher fs-1 text-primary"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-md-6">
                        <div className="card h-100 border-0 shadow-sm rounded-4 bg-white overflow-hidden">
                            <div className="card-body p-4 position-relative">
                                <div className="text-muted small fw-bold text-uppercase mb-2">Total Earnings</div>
                                <h3 className="fw-bold text-success mb-0">{totalPaidWithAdjustments?.toLocaleString()} <span className="fs-6">EGP</span></h3>
                                <div className="mt-3 text-muted small"><i className="fas fa-money-bill-wave me-1"></i> Paid to date</div>
                                <div className="position-absolute top-0 end-0 p-4 opacity-25">
                                    <i className="fas fa-wallet fs-1 text-success"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-md-6">
                        <div className="card h-100 border-0 shadow-sm rounded-4 bg-white overflow-hidden">
                            <div className="card-body p-4 position-relative">
                                <div className="text-muted small fw-bold text-uppercase mb-2">Available Balance</div>
                                <h3 className="fw-bold text-primary mb-0">{availableToEarn?.toLocaleString()} <span className="fs-6">EGP</span></h3>
                                <div className="mt-3 fw-bold small text-info"><i className="fas fa-hand-holding-usd me-1"></i> Ready for payout</div>
                                <div className="position-absolute top-0 end-0 p-4 opacity-25">
                                    <i className="fas fa-chart-line fs-1 text-primary"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-md-6">
                        <div className="card h-100 border-0 shadow-sm rounded-4 bg-white overflow-hidden">
                            <div className="card-body p-4 position-relative">
                                <div className="text-muted small fw-bold text-uppercase mb-2">Pending Grading</div>
                                <h3 className="fw-bold text-warning mb-0">
                                    {assignments?.reduce((acc, curr) => acc + (parseInt(curr.pending_grading) || 0), 0) || 0}
                                </h3>
                                <div className="mt-3 text-muted small"><i className="fas fa-tasks me-1"></i> Requires action</div>
                                <div className="position-absolute top-0 end-0 p-4 opacity-25">
                                    <i className="fas fa-clipboard-check fs-1 text-warning"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row g-4">
                    {/* Left Column - Main Content */}
                    <div className="col-xl-8 col-lg-7">
                        {/* Active Groups */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4 overflow-hidden">
                            <div className="card-header bg-white p-4 border-bottom d-flex justify-content-between align-items-center">
                                <h5 className="fw-bold mb-0">
                                    <div className="d-inline-block bg-primary bg-opacity-10 p-2 rounded-3 me-2">
                                        <i className="fas fa-users text-primary"></i>
                                    </div>
                                    My Active Groups
                                </h5>
                                <Link href="#" className="btn btn-sm btn-outline-primary rounded-pill px-3">View All</Link>
                            </div>
                            <div className="card-body p-0">
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle mb-0">
                                        <thead className="bg-light text-muted small text-uppercase">
                                            <tr>
                                                <th className="px-4 py-3 border-0">Group Name</th>
                                                <th className="px-4 py-3 border-0 text-center">Schedule</th>
                                                <th className="px-4 py-3 border-0 text-center">Students</th>
                                                <th className="px-4 py-3 border-0 text-center">Salary Progress</th>
                                                <th className="px-4 py-3 border-0 text-end">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {groups?.length > 0 ? groups.map(group => (
                                                <tr key={group.group_id} className="border-bottom border-light">
                                                    <td className="px-4 py-3">
                                                        <div className="fw-bold text-dark">{group.group_name}</div>
                                                        <div className="small text-muted text-truncate" style={{ maxWidth: '200px' }}>{group.course?.course_name}</div>
                                                    </td>
                                                    <td className="px-4 py-3 text-center text-muted small">
                                                        <span className="badge bg-light text-dark border"><i className="far fa-clock me-1"></i> {group.schedule || 'N/A'}</span>
                                                    </td>
                                                    <td className="px-4 py-3 text-center">
                                                        <div className="fw-bold text-dark">{group.students_count || 0}</div>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="d-flex flex-column align-items-center">
                                                            <div className="small fw-bold mb-1">{Number(group.teacher_percentage).toFixed(0)}% Share</div>
                                                            <div className="progress w-100" style={{ height: '6px' }}>
                                                                <div className={`progress-bar ${group.salary_status === 'paid' ? 'bg-success' : 'bg-primary'}`} role="progressbar" style={{ width: `${group.paid_amount > 0 && group.teacher_share > 0 ? (group.paid_amount / group.teacher_share) * 100 : 0}%` }}></div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 text-end">
                                                        <Link href={route('groups.show', group.uuid ?? group.group_id)} className="btn btn-sm btn-light border rounded-pill px-3 text-primary fw-medium">View Class</Link>
                                                    </td>
                                                </tr>
                                            )) : (
                                                <tr><td colSpan="5" className="text-center py-5 text-muted">You have no active groups.</td></tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        {/* Recent Assignments & Submissions */}
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                            <div className="card-header bg-white p-4 border-bottom d-flex justify-content-between align-items-center">
                                <h5 className="fw-bold mb-0">
                                    <div className="d-inline-block bg-warning bg-opacity-10 p-2 rounded-3 me-2">
                                        <i className="fas fa-tasks text-warning"></i>
                                    </div>
                                    Items to Grade
                                </h5>
                            </div>
                            <div className="list-group list-group-flush">
                                {assignments?.filter(a => a.pending_grading > 0).map(assignment => (
                                    <div key={assignment.assignment_id} className="list-group-item p-4 border-light">
                                        <div className="row align-items-center">
                                            <div className="col-md-7">
                                                <h6 className="fw-bold text-dark mb-1">{assignment.title}</h6>
                                                <div className="text-muted small">
                                                    <span className="bg-light px-2 py-1 rounded border me-2">{assignment.group_name}</span>
                                                    <i className="far fa-calendar-alt me-1 text-danger"></i> Due: {new Date(assignment.due_date).toLocaleDateString()}
                                                </div>
                                            </div>
                                            <div className="col-md-5 mt-3 mt-md-0 d-flex justify-content-md-end align-items-center gap-3">
                                                <div className="text-center">
                                                    <div className="fs-5 fw-bold text-warning">{assignment.pending_grading}</div>
                                                    <div className="smaller text-uppercase fw-bold text-muted">Pending</div>
                                                </div>
                                                <Link href={route('assignments.submissions', assignment.uuid ?? assignment.assignment_id)} className="btn btn-warning btn-sm text-dark px-3 rounded-pill fw-bold shadow-sm">
                                                    Grade Now
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {(!assignments || assignments.filter(a => a.pending_grading > 0).length === 0) && (
                                    <div className="p-5 text-center text-muted">
                                        <div className="fs-2 mb-2 text-success opacity-50"><i className="fas fa-check-circle"></i></div>
                                        <h6 className="fw-bold">All caught up!</h6>
                                        <p className="small mb-0">No assignments pending grading right now.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Sidebar */}
                    <div className="col-xl-4 col-lg-5">

                        {/* Financial Snapshot */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4 position-relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1f2937, #111827)', color: 'white' }}>
                            <div className="card-header bg-transparent border-bottom border-light border-opacity-10 p-4 pb-3">
                                <h5 className="fw-bold mb-0 text-white"><i className="fas fa-chart-pie me-2 text-info"></i> Financial Snapshot</h5>
                            </div>
                            <div className="card-body p-4 position-relative z-index-1">
                                <div className="d-flex justify-content-between mb-3 pb-3 border-bottom border-light border-opacity-10">
                                    <span className="text-white opacity-75">Your Total Share</span>
                                    <span className="fw-bold fs-5 text-white">{totalTeacherShare?.toLocaleString()} <small>EGP</small></span>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-white opacity-75">Base Paid</span>
                                    <span className="fw-bold text-success">{totalEarned?.toLocaleString()} <small>EGP</small></span>
                                </div>
                                {totalBonuses > 0 && (
                                    <div className="d-flex justify-content-between mb-2">
                                        <span className="text-white opacity-75">Bonuses</span>
                                        <span className="fw-bold text-success">+{totalBonuses?.toLocaleString()} <small>EGP</small></span>
                                    </div>
                                )}
                                {totalDeductions > 0 && (
                                    <div className="d-flex justify-content-between mb-3 pb-2 border-bottom border-light border-opacity-10">
                                        <span className="text-white opacity-75">Deductions</span>
                                        <span className="fw-bold text-danger">-{totalDeductions?.toLocaleString()} <small>EGP</small></span>
                                    </div>
                                )}
                                <div className="d-flex justify-content-between mt-3 bg-white bg-opacity-10 p-3 rounded-3">
                                    <span className="fw-bold text-white">Remaining Balance</span>
                                    <span className="fw-bold text-info fs-5">{totalRemaining?.toLocaleString()} <small>EGP</small></span>
                                </div>
                            </div>
                            {/* Decorative Graph */}
                            <svg className="position-absolute bottom-0 w-100 opacity-25" style={{ height: '60px', left: 0 }} preserveAspectRatio="none" viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0,60 L0,30 C320,60 420,-30 720,30 C1020,90 1120,0 1440,30 L1440,60 L0,60 Z" fill="#3b82f6" />
                            </svg>
                        </div>

                        {/* Recent Notifications */}
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div className="card-header bg-white p-4 border-bottom d-flex justify-content-between align-items-center">
                                <h6 className="fw-bold mb-0">Recent Notifications</h6>
                                <span className="badge bg-danger rounded-pill px-2">{notifications?.length || 0}</span>
                            </div>
                            <div className="card-body p-0">
                                <div className="list-group list-group-flush">
                                    {notifications?.length > 0 ? notifications.map(notif => (
                                        <div key={notif.id} className="list-group-item p-3 border-light list-group-item-action cursor-pointer">
                                            <div className="d-flex align-items-start">
                                                <div className="flex-shrink-0 me-3">
                                                    <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                                                        <i className="fas fa-bell"></i>
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="fw-bold text-dark small mb-1">{notif.title || 'New Alert'}</div>
                                                    <p className="text-muted smaller mb-1" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                                        {notif.data || notif.message || 'You have a new system notification.'}
                                                    </p>
                                                    <div className="smaller text-muted">
                                                        <i className="far fa-clock me-1"></i> {new Date(notif.created_at).toLocaleString()}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )) : (
                                        <div className="p-4 text-center text-muted small">No new notifications.</div>
                                    )}
                                </div>
                            </div>
                            <div className="card-footer bg-white border-top-0 p-3 text-center">
                                <Link href="#" className="text-decoration-none fw-bold text-primary small">View All Notifications</Link>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .smaller { font-size: 0.75rem; }
                .cursor-pointer { cursor: pointer; }
            `}} />
        </AuthenticatedLayout>
    );
}
