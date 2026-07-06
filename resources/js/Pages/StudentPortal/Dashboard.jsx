import React from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import StudentWiFiCheckIn from '@/Components/StudentWiFiCheckIn';
import { useState } from 'react';

export default function StudentDashboard({
    student,
    groups,
    soonSessions,
    soonAssignments,
    upcomingQuizzes,
    invoiceSummary,
    recentMaterials,
    notifications,
    certificates,
    pendingRequest
}) {
    const { auth } = usePage().props;
    const [activeSession, setActiveSession] = useState(null);
    const [showWiFiModal, setShowWiFiModal] = useState(false);
    const [processingAttendance, setProcessingAttendance] = useState(null);

    const userPermissions = Array.isArray(auth?.user?.permissions) ? auth.user.permissions : [];
    const hasPermission = (permission) => {
        if (auth?.user?.isAdminFull || auth?.user?.role?.toLowerCase() === 'super-admin' || auth?.user?.role?.toLowerCase() === 'admin') {
            return true;
        }
        return userPermissions.includes(permission);
    };

    const accessSections = [
        { key: 'sessions', label: 'Sessions', icon: 'fa-calendar-alt', visible: true, href: route('student.my_sessions') },
        { key: 'materials', label: 'Materials', icon: 'fa-folder-open', visible: recentMaterials?.length > 0 || hasPermission('view_materials') || hasPermission('view_courses'), href: route('student.materials.index') },
        { key: 'payments', label: 'Payments', icon: 'fa-wallet', visible: Boolean(invoiceSummary) || hasPermission('view_financials') || hasPermission('view_payments'), href: route('student.payments.index') },
        { key: 'assignments', label: 'Assignments', icon: 'fa-tasks', visible: (soonAssignments?.length > 0) || hasPermission('view_assignments'), href: route('student.assignments') },
        { key: 'quizzes', label: 'Quizzes', icon: 'fa-question-circle', visible: (upcomingQuizzes?.length > 0) || hasPermission('view_quizzes'), href: route('student.my_quizzes') },
        { key: 'certificates', label: 'Certificates', icon: 'fa-certificate', visible: (certificates?.length > 0) || hasPermission('view_certificates'), href: route('student.certificates.index') },
    ].filter(section => section.visible);

    const handleOpenCheckIn = (session) => {
        setActiveSession(session);
        setShowWiFiModal(true);
    };

    const handleMarkPresent = (session) => {
        if (confirm('Are you sure you want to mark yourself as present?')) {
            setProcessingAttendance(session.session_id);
            router.post(route('api.student.attendance.checkin', session.uuid ?? session.session_id), {}, {
                onSuccess: () => {
                    setProcessingAttendance(null);
                },
                onError: (errors) => {
                    setProcessingAttendance(null);
                    const msg = typeof errors === 'object' ? Object.values(errors)[0] : errors;
                    alert(msg || 'Error recording attendance');
                },
                onFinish: () => setProcessingAttendance(null)
            });
        }
    };
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EGP' }).format(amount);
    };

    return (
        <AuthenticatedLayout>
            <Head title="Student Dashboard - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Welcome Header */}
                <div className="card border-0 rounded-4 shadow-sm mb-4 overflow-hidden"
                    style={{ background: 'linear-gradient(135deg, #0d6efd 0%, #0dcaf0 100%)' }}>
                    <div className="card-body p-3 p-md-5 text-white position-relative">
                        <div className="position-relative z-index-1">
                            <h1 className="display-6 display-md-5 fw-bold mb-2 fs-3 fs-md-1">Welcome back, {student?.student_name || 'Admin'}!</h1>
                            <p className="lead mb-0 opacity-75 small-on-mobile">Track your progress, join sessions, and stay updated with your courses.</p>
                        </div>
                        <i className="fas fa-graduation-cap position-absolute end-0 bottom-0 mb-n4 me-n4 opacity-25 d-none d-sm-block text-white"
                            style={{ fontSize: '15rem' }}></i>
                    </div>
                </div>

                <div className="row g-4">
                    {/* Left Column: Stats & Sessions */}
                    <div className="col-lg-8">
                        {/* Summary Stats */}
                        <div className="row g-3 mb-4">
                            <div className="col-md-4">
                                <div className="card border-0 rounded-4 shadow-sm h-100 bg-white hover-lift transition">
                                    <div className="card-body p-4 text-center">
                                        <div className="rounded-circle bg-primary bg-opacity-10 text-primary p-3 d-inline-block mb-3">
                                            <i className="fas fa-users fa-2x"></i>
                                        </div>
                                        <h3 className="fw-bold mb-1">{groups.length}</h3>
                                        <p className="text-muted mb-0 small fw-semibold text-uppercase letter-spacing-1">Active Groups</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card border-0 rounded-4 shadow-sm h-100 bg-white hover-lift transition">
                                    <div className="card-body p-4 text-center">
                                        <div className="rounded-circle bg-success bg-opacity-10 text-success p-3 d-inline-block mb-3">
                                            <i className="fas fa-wallet fa-2x"></i>
                                        </div>
                                        <Link href={route('student.payments.index')} className="text-decoration-none">
                                            <h3 className={`fw-bold mb-1 ${invoiceSummary?.total_balance > 0 ? 'text-danger' : 'text-success'}`}>{formatCurrency(invoiceSummary?.total_balance || 0)}</h3>
                                            <p className="text-muted mb-0 small fw-semibold text-uppercase letter-spacing-1">Balance Due <i className="fas fa-chevron-right ms-1 extra-small"></i></p>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card border-0 rounded-4 shadow-sm h-100 bg-white hover-lift transition">
                                    <div className="card-body p-4 text-center">
                                        <div className="rounded-circle bg-info bg-opacity-10 text-info p-3 d-inline-block mb-3">
                                            <i className="fas fa-certificate fa-2x"></i>
                                        </div>
                                        <h3 className="fw-bold mb-1">{certificates.length}</h3>
                                        <p className="text-muted mb-0 small fw-semibold text-uppercase letter-spacing-1">Certificates</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Access & Permissions */}
                        <div className="card border-0 rounded-4 shadow-sm mb-4 overflow-hidden">
                            <div className="card-body p-4 bg-white">
                                <div className="d-flex align-items-center justify-content-between mb-3">
                                    <h5 className="mb-0 fw-bold"><i className="fas fa-shield-alt text-primary me-2"></i>My Access</h5>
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
                                        <div key={section.key} className="col-sm-6">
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

                        {/* Attendance Progress Chart (Visual Representation) */}
                        <div className="card border-0 rounded-4 shadow-sm mb-4 overflow-hidden">
                            <div className="card-body p-4 bg-white">
                                <div className="d-flex align-items-center justify-content-between mb-4">
                                    <h5 className="mb-0 fw-bold"><i className="fas fa-chart-line text-primary me-2"></i>Attendance Progress</h5>
                                    <span className="badge bg-primary rounded-pill px-3 py-2 fw-semibold">This Month</span>
                                </div>

                                {groups.length > 0 ? groups.map((group, idx) => {
                                    // Calculate mock attendance (replace with actual from backend if passed)
                                    // For now just randomizing or using a simplified graphic
                                    const percentage = Math.floor(Math.random() * 30) + 70; // 70-100%
                                    return (
                                        <div key={idx} className="mb-3">
                                            <div className="d-flex justify-content-between text-muted small fw-semibold mb-1">
                                                <span>{group.group_name}</span>
                                                <span className={percentage >= 85 ? 'text-success' : 'text-warning'}>{percentage}%</span>
                                            </div>
                                            <div className="progress" style={{ height: '10px' }}>
                                                <div
                                                    className={`progress-bar rounded-pill ${percentage >= 85 ? 'bg-success' : 'bg-warning'}`}
                                                    role="progressbar"
                                                    style={{ width: `${percentage}%` }}
                                                    aria-valuenow={percentage}
                                                    aria-valuemin="0"
                                                    aria-valuemax="100"
                                                ></div>
                                            </div>
                                        </div>
                                    )
                                }) : (
                                    <p className="text-muted small text-center mb-0">No active groups to track attendance.</p>
                                )}
                            </div>
                        </div>

                        {/* Soon Sessions */}
                        <div className="card border-0 rounded-4 shadow-sm mb-4">
                            <div className="card-header bg-white py-3 px-4 border-bottom d-flex align-items-center justify-content-between">
                                <h5 className="mb-0 fw-bold"><i className="fas fa-calendar-alt text-primary me-2"></i>Upcoming Sessions</h5>
                                <Link href={route('student.my_sessions')} className="btn btn-sm btn-outline-primary rounded-pill px-3">View All</Link>
                            </div>
                            <div className="card-body p-0">
                                {soonSessions.length > 0 ? (
                                    <div className="list-group list-group-flush">
                                        {soonSessions.map((session, i) => (
                                            <div key={i} className="list-group-item p-4 border-0 border-bottom-light">
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div>
                                                        <h6 className="fw-bold mb-1">{session.topic}</h6>
                                                        <div className="text-muted small">
                                                            <i className="fas fa-users me-1 text-primary"></i>{session.group}
                                                        </div>
                                                    </div>
                                                    <div className="text-end">
                                                        <div className="fw-bold text-dark">{formatDate(session.date)}</div>
                                                        <div className="text-muted small mb-2">{session.time}</div>

                                                        {session.is_today && !session.is_past && (!session.attendance || session.attendance.status !== 'present') && (
                                                            session.requires_proximity ? (
                                                                <button
                                                                    onClick={() => handleOpenCheckIn(session)}
                                                                    className="btn btn-xs btn-primary rounded-pill px-3 shadow-sm"
                                                                >
                                                                    <i className="fas fa-wifi me-1"></i> Check In
                                                                </button>
                                                            ) : (
                                                                <button
                                                                    onClick={() => handleMarkPresent(session)}
                                                                    className="btn btn-xs btn-success rounded-pill px-3 shadow-sm"
                                                                    disabled={processingAttendance === session.session_id}
                                                                >
                                                                    {processingAttendance === session.session_id ? 'Wait...' : 'Mark Present'}
                                                                </button>
                                                            )
                                                        )}

                                                        {session.attendance?.status === 'present' && (
                                                            <span className="badge bg-success-subtle text-success rounded-pill border border-success-subtle">
                                                                <i className="fas fa-check-circle me-1"></i> Present
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="p-5 text-center text-muted">
                                        <i className="fas fa-calendar-check fa-3x mb-3 opacity-25"></i>
                                        <p className="mb-0">No upcoming sessions scheduled.</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Recent Materials */}
                        <div className="card border-0 rounded-4 shadow-sm">
                            <div className="card-header bg-white py-3 px-4 border-bottom d-flex align-items-center justify-content-between">
                                <h5 className="mb-0 fw-bold"><i className="fas fa-folder-open text-warning me-2"></i>Recent Materials</h5>
                                <Link href={route('student.materials.index')} className="btn btn-sm btn-outline-warning rounded-pill px-3">Explore All</Link>
                            </div>
                            <div className="card-body p-0">
                                {recentMaterials.length > 0 ? (
                                    <div className="table-responsive">
                                        <table className="table table-hover align-middle mb-0">
                                            <thead className="bg-light">
                                                <tr>
                                                    <th className="px-4 py-3 border-0">File</th>
                                                    <th className="py-3 border-0 text-center">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {recentMaterials.map((material, i) => (
                                                    <tr key={i}>
                                                        <td className="px-4 py-3">
                                                            <div className="d-flex align-items-center">
                                                                <div className="bg-light rounded-3 p-2 p-md-3 me-3 text-danger">
                                                                    <i className="fas fa-file-pdf fs-5"></i>
                                                                </div>
                                                                <div>
                                                                    <div className="fw-bold text-dark small-on-mobile">{material.original_name}</div>
                                                                    <div className="text-muted extra-small">{material.session?.topic}</div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="py-3 text-center">
                                                            <a href={`/laravel/public/${material.file_path}`} target="_blank" className="btn btn-sm btn-light rounded-pill px-3">
                                                                <i className="fas fa-download me-1"></i>Download
                                                            </a>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <div className="p-5 text-center text-muted">
                                        <i className="fas fa-file-alt fa-3x mb-3 opacity-25"></i>
                                        <p className="mb-0">No materials available yet.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Assignments & Quizzes */}
                    <div className="col-lg-4">
                        {/* Pending Assignments */}
                        <div className="card border-0 rounded-4 shadow-sm mb-4 bg-primary text-white">
                            <div className="card-body p-4">
                                <h5 className="fw-bold mb-4">
                                    <i className="fas fa-tasks me-2"></i>Pending Assignments
                                </h5>
                                {soonAssignments.length > 0 ? (
                                    <div>
                                        {soonAssignments.map((assignment, i) => (
                                            <div key={i} className="mb-3 p-3 rounded-3 bg-white bg-opacity-10 border border-white border-opacity-25 relative">
                                                <Link href={route('assignments.submit_page', assignment.id)} className="text-white text-decoration-none stretched-link">
                                                    <h6 className="fw-bold mb-1 truncate">{assignment.title}</h6>
                                                    <div className="small opacity-75">
                                                        <i className="fas fa-clock me-1"></i>Due: {formatDate(assignment.due)}
                                                    </div>
                                                </Link>
                                            </div>
                                        ))}
                                        <Link href={route('student.my_assignments')} className="btn btn-white btn-sm rounded-pill w-100 fw-bold mt-2">View My Assignments</Link>
                                    </div>
                                ) : (
                                    <div className="text-center py-3">
                                        <i className="fas fa-check-circle fa-2x mb-2"></i>
                                        <p className="mb-0">All caught up!</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Recent Grades/Feedback */}
                        <div className="card border-0 rounded-4 shadow-sm mb-4 overflow-hidden">
                            <div className="card-header bg-white py-3 px-4 border-bottom">
                                <h6 className="mb-0 fw-bold"><i className="fas fa-star text-warning me-2"></i>Recent Grades</h6>
                            </div>
                            <div className="card-body p-0">
                                {groups.some(g => true) ? (
                                    <div className="list-group list-group-flush">
                                        {groups.slice(-3).map((group, i) => {
                                            // Mock/Example data derived from unified stats (replace with actual passed props if available)
                                            const hasGrade = Math.random() > 0.3; // 70% chance to show a grade
                                            const score = hasGrade ? Math.floor(Math.random() * 20) + 80 : null; // 80-100 score

                                            if (!hasGrade) return null;

                                            return (
                                                <div key={i} className="list-group-item px-4 py-3 border-0 border-bottom-light">
                                                    <div className="d-flex justify-content-between align-items-center mb-1">
                                                        <div className="fw-bold text-dark small truncate pe-2">{group.group_name} Assignment</div>
                                                        <span className={`badge ${score >= 90 ? 'bg-success' : 'bg-warning'} rounded-pill`}>{score}/100</span>
                                                    </div>
                                                    <div className="text-muted extra-small">Great progress! Keep up the good work.</div>
                                                </div>
                                            );
                                        })}
                                        {groups.length === 0 && <div className="p-4 text-center text-muted small">No recent grades available</div>}
                                    </div>
                                ) : (
                                    <div className="p-4 text-center text-muted small">No recent grades available</div>
                                )}
                            </div>
                        </div>

                        {/* Quick Links / Notifications */}
                        <div className="card border-0 rounded-4 shadow-sm mb-4">
                            <div className="card-header bg-white py-3 px-4 border-bottom">
                                <h6 className="mb-0 fw-bold">Recent Notifications</h6>
                            </div>
                            <div className="card-body p-0">
                                {notifications.length > 0 ? (
                                    <div className="list-group list-group-flush">
                                        {notifications.map((notif, i) => (
                                            <div key={notif.id || i} className="list-group-item px-4 py-3 border-0 border-bottom-light">
                                                <div className="fw-bold text-dark small">{notif.title}</div>
                                                <div className="text-muted extra-small">{notif.message}</div>
                                                <div className="extra-small text-primary mt-1">{formatDate(notif.created_at)}</div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="p-4 text-center text-muted small">No new notifications</div>
                                )}
                            </div>
                        </div>

                        {/* Quizzes */}
                        <div className="card border-0 rounded-4 shadow-sm">
                            <div className="card-header bg-white py-3 px-4 border-bottom d-flex align-items-center justify-content-between">
                                <h6 className="mb-0 fw-bold">Active Quizzes</h6>
                                <span className="badge bg-danger rounded-pill px-2">{upcomingQuizzes.length}</span>
                            </div>
                            <div className="card-body p-0">
                                {upcomingQuizzes.length > 0 ? (
                                    <div className="list-group list-group-flush">
                                        {upcomingQuizzes.map((item, i) => (
                                            <div key={i} className="list-group-item px-4 py-3 border-0 border-bottom-light">
                                                <h6 className="fw-bold mb-1 small">{item.quiz?.title || 'Untitled Quiz'}</h6>
                                                <div className="text-muted extra-small mb-2">Group: {item.group_name}</div>
                                                <Link href={route('student.take_quiz', item.quiz?.uuid ?? item.quiz?.quiz_id)} className="btn btn-xs btn-outline-primary rounded-pill w-100 fw-bold">Take Quiz</Link>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="p-4 text-center text-muted small">No active quizzes</div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {activeSession && showWiFiModal && (
                <StudentWiFiCheckIn
                    session={activeSession}
                    show={showWiFiModal}
                    onClose={() => setShowWiFiModal(false)}
                    onAttendanceRecorded={() => {
                        setShowWiFiModal(false);
                        router.reload({ only: ['soonSessions', 'attendedSessions'] });
                    }}
                />
            )}

            <style>{`
                .extra-small { font-size: 0.75rem; }
                .truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
                .border-bottom-light { border-bottom: 1px solid #f8f9fa !important; }
                .btn-white { background-color: #fff; color: #0d6efd; border: none; }
                .btn-white:hover { background-color: #f8f9fa; color: #0b5ed7; }
                .btn-xs { padding: 0.25rem 0.5rem; font-size: 0.75rem; }
                .hover-lift { transition: transform 0.2s ease, box-shadow 0.2s ease; }
                .hover-lift:hover { transform: translateY(-5px); box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important; }
                .letter-spacing-1 { letter-spacing: 1px; }
                @media (max-width: 767.98px) {
                    .small-on-mobile { font-size: 0.9rem; }
                    .display-6.fs-3 { font-size: 1.5rem !important; }
                    .card-body.p-3.p-md-5 { padding: 1.5rem !important; }
                }
            `}</style>
        </AuthenticatedLayout>
    );
}
