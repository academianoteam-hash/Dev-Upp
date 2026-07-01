import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Show({
    student,
    groupsWithDetails,
    quizAttemptsCount,
    avgQuizScore,
    quizzesTaken,
    attendancePercentage,
    overallRating
}) {
    return (
        <AuthenticatedLayout>
            <Head title={`Student: ${student.user?.username}`} />

            <div className="d-flex justify-content-between align-items-center mb-5 pt-3 pb-2 border-bottom">
                <h1 className="h3 fw-bold mb-0">
                    <i className="fas fa-user-graduate me-2 text-primary"></i>Student Profile
                </h1>
                <Link href="/students" className="btn btn-outline-primary btn-sm px-4 rounded-pill">
                    <i className="fas fa-arrow-left me-2"></i> Back to List
                </Link>
            </div>

            {/* Profile Header Card */}
            <div className="card border-0 shadow-sm rounded-4 mb-4 overflow-hidden">
                <div className="card-body p-0">
                    <div className="row g-0">
                        <div className="col-md-3 bg-body-tertiary p-5 text-center d-flex flex-column align-items-center justify-content-center border-end">
                            <img
                                src={student.user?.profile?.profile_picture || '/assets/user_image.jpg'}
                                className="rounded-circle shadow-lg mb-3 border border-4 border-white"
                                style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                                alt="Profile"
                            />
                            <span className={`badge rounded-pill mb-2 px-3 py-2 ${student.user?.is_active ? 'bg-success' : 'bg-secondary'}`}>
                                {student.user?.is_active ? 'Active Account' : 'Inactive'}
                            </span>
                            <h4 className="fw-bold mb-1">{student.user?.username}</h4>
                            <p className="text-muted small">Student ID: #{student.student_id}</p>
                        </div>
                        <div className="col-md-9 p-4">
                            <div className="row g-4 mb-5">
                                <div className="col-md-4">
                                    <label className="text-muted small d-block mb-1">Email Address</label>
                                    <div className="fw-bold text-truncate"><i className="fas fa-envelope me-2 text-primary"></i>{student.user?.email}</div>
                                </div>
                                <div className="col-md-3">
                                    <label className="text-muted small d-block mb-1">Phone Number</label>
                                    <div className="fw-bold"><i className="fas fa-phone me-2 text-primary"></i>{student.user?.profile?.phone_number || 'N/A'}</div>
                                </div>
                                <div className="col-md-3">
                                    <label className="text-muted small d-block mb-1">Enrollment Date</label>
                                    <div className="fw-bold"><i className="fas fa-calendar-alt me-2 text-primary"></i>{new Date(student.enrollment_date).toLocaleDateString()}</div>
                                </div>
                            </div>

                            <div className="row g-3">
                                {[
                                    { label: 'Groups', value: groupsWithDetails.length, icon: 'users', color: 'primary' },
                                    { label: 'Quizzes', value: quizzesTaken, icon: 'question-circle', color: 'info' },
                                    { label: 'Avg Score', value: avgQuizScore ? `${Math.round(avgQuizScore)}%` : 'N/A', icon: 'chart-line', color: 'success' },
                                    { label: 'Attendance', value: attendancePercentage ? `${attendancePercentage}%` : 'N/A', icon: 'clipboard-check', color: 'warning' },
                                    { label: 'Rating', value: overallRating?.avg_rating ? Number(overallRating.avg_rating).toFixed(1) : 'N/A', icon: 'star', color: 'danger' },
                                ].map((stat, i) => (
                                    <div key={i} className="col-6 col-md-2">
                                        <div className={`p-3 rounded-4 bg-${stat.color}-subtle text-center`}>
                                            <div className={`text-${stat.color} mb-1`}><i className={`fas fa-${stat.icon}`}></i></div>
                                            <div className="fw-bold h4 mb-0">{stat.value}</div>
                                            <div className="text-muted smaller fw-bold">{stat.label}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Groups Detail */}
            <div className="card border-0 shadow-sm rounded-4 mb-4">
                <div className="card-header bg-transparent border-0 p-4 pb-0">
                    <h5 className="fw-bold mb-0">Enrolled Groups</h5>
                </div>
                <div className="card-body p-4">
                    {groupsWithDetails.length > 0 ? (
                        <div className="accordion accordion-flush" id="studentGroupsAccordion">
                            {groupsWithDetails.map((detail, index) => (
                                <div key={index} className="accordion-item border rounded-4 mb-3 overflow-hidden">
                                    <h2 className="accordion-header">
                                        <button className="accordion-button collapsed py-3 px-4" type="button" data-bs-toggle="collapse" data-bs-target={`#group-${index}`}>
                                            <div className="d-flex justify-content-between align-items-center w-100 me-3">
                                                <div>
                                                    <span className="fw-bold text-primary">{detail.group.group_name}</span>
                                                    <span className="text-muted ms-2 small">| {detail.group.course?.course_name}</span>
                                                </div>
                                                <div>
                                                    {detail.group_attendance?.percentage !== null && (
                                                        <span className={`badge rounded-pill ${detail.group_attendance.percentage >= 75 ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
                                                            Attendance: {detail.group_attendance.percentage}%
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </button>
                                    </h2>
                                    <div id={`group-${index}`} className="accordion-collapse collapse" data-bs-parent="#studentGroupsAccordion">
                                        <div className="accordion-body p-4 pt-0">
                                            <div className="row g-4 mb-4 border-top pt-3">
                                                <div className="col-md-4">
                                                    <div className="small text-muted">Teacher</div>
                                                    <div className="fw-bold">{detail.group.teacher?.teacher_name}</div>
                                                </div>
                                                <div className="col-md-4">
                                                    <div className="small text-muted">Schedule</div>
                                                    <div className="fw-bold">{detail.group.schedule}</div>
                                                </div>
                                                <div className="col-md-4">
                                                    <div className="small text-muted">Avg Monthly Rating</div>
                                                    <div className="fw-bold text-warning">
                                                        {detail.avg_rating?.avg_rating ? (
                                                            <>
                                                                <i className="fas fa-star me-1"></i>
                                                                {Number(detail.avg_rating.avg_rating).toFixed(1)} / 5
                                                            </>
                                                        ) : 'No rating'}
                                                    </div>
                                                </div>
                                            </div>

                                            <h6 className="fw-bold mb-3 mt-4"><i className="fas fa-calendar-alt me-2 text-primary"></i>Session History</h6>
                                            <div className="table-responsive">
                                                <table className="table table-sm align-middle table-borderless border-top pt-2">
                                                    <thead>
                                                        <tr className="text-muted small">
                                                            <th>Date</th>
                                                            <th>Topic</th>
                                                            <th>Attendance</th>
                                                            <th>Rating</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {detail.sessions.map((session, sIdx) => {
                                                            const att = session.attendances?.[0];
                                                            const rat = session.ratings?.[0];
                                                            return (
                                                                <tr key={sIdx} className="border-bottom">
                                                                    <td className="py-2 small">{new Date(session.session_date).toLocaleDateString()}</td>
                                                                    <td className="py-2 small fw-bold">{session.topic || 'N/A'}</td>
                                                                    <td className="py-2">
                                                                        <span className={`badge rounded-pill smaller ${att?.status === 'present' ? 'bg-success' : 'bg-danger'}`}>
                                                                            {att?.status || 'N/A'}
                                                                        </span>
                                                                    </td>
                                                                    <td className="py-2">
                                                                        {rat ? (
                                                                            <span className="text-warning small"><i className="fas fa-star me-1"></i>{rat.rating_value}</span>
                                                                        ) : <span className="text-muted smaller">Pending</span>}
                                                                    </td>
                                                                </tr>
                                                            );
                                                        })}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-5 bg-body-tertiary rounded-4">
                            <i className="fas fa-users-slash fa-3x text-muted mb-3"></i>
                            <p className="text-muted">No group enrollments found.</p>
                        </div>
                    )}
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .smaller { font-size: 0.7rem; }
                .accordion-button:not(.collapsed) { background-color: rgba(13, 110, 253, 0.1); color: #0d6efd; box-shadow: none; }
                .accordion-button:focus { box-shadow: none; }
            `}} />
        </AuthenticatedLayout>
    );
}
