import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import StudentWiFiCheckIn from '@/Components/StudentWiFiCheckIn';

export default function MySessions({
    student,
    groups,
    upcomingSessions,
    pastSessions,
    totalSessions,
    attendedSessions
}) {
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const attendanceRate = totalSessions > 0 ? Math.round((attendedSessions / totalSessions) * 100) : 0;

    const [activeScannerSession, setActiveScannerSession] = useState(null);
    const [showScanner, setShowScanner] = useState(false);
    const [processingAttendance, setProcessingAttendance] = useState(null);

    const handleOpenCheckIn = (sessionItem) => {
        setActiveScannerSession(sessionItem.session);
        setShowScanner(true);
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

    const SessionCard = ({ item }) => (
        <div className="card border-0 rounded-4 shadow-sm mb-3">
            <div className="d-flex align-items-stretch">
                <div className={`p-4 text-center d-flex flex-column justify-content-center bg-light border-end`} style={{ minWidth: '150px' }}>
                    <div className="fw-bold text-primary fs-5">{new Date(item.datetime).toLocaleDateString('en-US', { day: '2-digit' })}</div>
                    <div className="text-uppercase small fw-bold text-muted">{new Date(item.datetime).toLocaleDateString('en-US', { month: 'short' })}</div>
                    <div className="mt-2 small text-dark fw-medium">{item.session.start_time}</div>
                </div>
                <div className="p-4 flex-grow-1">
                    <div className="d-flex align-items-start justify-content-between mb-2">
                        <div>
                            <h5 className="fw-bold text-dark mb-1">{item.session.topic || 'No Topic'}</h5>
                            <div className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill me-2">
                                <i className="fas fa-users me-1"></i>{item.group_name}
                            </div>
                            <div className="d-inline-block text-muted small me-3">
                                <i className="fas fa-chalkboard-teacher me-1"></i>{item.teacher_name}
                            </div>
                        </div>
                        <div className="text-end">
                            {(!item.attendance || item.attendance.status !== 'present') && !item.is_past ? (
                                <>
                                    {item.session.requires_proximity ? (
                                        <button onClick={() => handleOpenCheckIn(item)} className="btn btn-primary rounded-pill px-3 py-1 btn-sm shadow-sm mb-2">
                                            <i className="fa-solid fa-wifi me-2"></i> Check In
                                        </button>
                                    ) : (
                                        <button onClick={() => handleMarkPresent(item.session)} className="btn btn-success rounded-pill px-3 py-1 btn-sm shadow-sm mb-2" disabled={processingAttendance === item.session.session_id}>
                                            {processingAttendance === item.session.session_id ? (
                                                <><i className="fas fa-spinner fa-spin me-2"></i> Marking...</>
                                            ) : (
                                                <><i className="fa-solid fa-hand-pointer me-2"></i> Mark Present</>
                                            )}
                                        </button>
                                    )}
                                    <br />
                                </>
                            ) : null}

                            {item.attendance ? (
                                <span className={`badge rounded-pill px-3 py-2 ${item.attendance.status === 'present' ? 'bg-success' : 'bg-danger'}`}>
                                    <i className={`fas fa-${item.attendance.status === 'present' ? 'check' : 'times'}-circle me-1`}></i>
                                    {item.attendance.status.toUpperCase()}
                                </span>
                            ) : (
                                item.is_past ? (
                                    <span className="badge bg-secondary rounded-pill px-3 py-2">ABSENT</span>
                                ) : (
                                    <span className="badge bg-info text-white rounded-pill px-3 py-2">UPCOMING</span>
                                )
                            )}
                        </div>
                    </div>

                    <div className="row g-3 mt-2">
                        <div className="col-sm-6 col-md-3">
                            <div className="small text-muted mb-1">Assignment</div>
                            {item.assignment ? (
                                <Link href={route('assignments.submit', item.assignment.uuid ?? item.assignment.assignment_id)} className={`text-decoration-none fw-bold ${item.submission ? 'text-success' : 'text-primary'}`}>
                                    <i className={`fas fa-${item.submission ? 'check-circle' : 'arrow-circle-right'} me-1`}></i>
                                    {item.submission ? 'Submitted' : 'Go to Submit'}
                                </Link>
                            ) : (
                                <span className="text-muted small">None</span>
                            )}
                        </div>
                        <div className="col-sm-6 col-md-3">
                            <div className="small text-muted mb-1">Quiz</div>
                            {item.quiz ? (
                                <Link href={route('student.take_quiz', item.quiz?.uuid ?? item.quiz?.quiz_id)} className={`text-decoration-none fw-bold ${item.quiz_attempt ? 'text-success' : 'text-danger'}`}>
                                    <i className={`fas fa-${item.quiz_attempt ? 'check-circle' : 'play-circle'} me-1`}></i>
                                    {item.quiz_attempt ? 'Completed' : 'Take Quiz'}
                                </Link>
                            ) : (
                                <span className="text-muted small">None</span>
                            )}
                        </div>
                        <div className="col-sm-6 col-md-3">
                            <div className="small text-muted mb-1">Materials</div>
                            <Link href={route('student.materials.session', item.session.uuid ?? item.session.session_id)} className="text-decoration-none fw-bold text-warning">
                                <i className="fas fa-folder-open me-1"></i>{item.materials_count} Files
                            </Link>
                        </div>
                        <div className="col-sm-6 col-md-3">
                            <div className="small text-muted mb-1">Rating</div>
                            {item.rating ? (
                                <div className="fw-bold text-info">
                                    <i className="fas fa-star me-1 text-warning"></i>{item.rating.rating_value}/10
                                </div>
                            ) : (
                                <span className="text-muted small">No rating</span>
                            )}
                        </div>
                    </div>
                </div>
            </div >
        </div >
    );

    return (
        <AuthenticatedLayout>
            <Head title="My Sessions - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold text-dark">
                        <i className="fas fa-chalkboard text-primary me-2"></i>
                        My Sessions
                    </h1>
                    <Link href={route('student.dashboard')} className="btn btn-outline-secondary rounded-pill shadow-sm fw-bold px-3">
                        <i className="fas fa-arrow-left me-1"></i> Dashboard
                    </Link>
                </div>

                {/* Performance Banner */}
                <div className="card border-0 rounded-4 shadow-sm mb-4 bg-white overflow-hidden">
                    <div className="card-body p-4">
                        <div className="row align-items-center">
                            <div className="col-md-3 text-center border-end">
                                <div className="display-4 fw-bold text-primary">{totalSessions}</div>
                                <div className="text-muted fw-bold small text-uppercase">Total Sessions</div>
                            </div>
                            <div className="col-md-3 text-center border-end">
                                <div className="display-4 fw-bold text-success">{attendedSessions}</div>
                                <div className="text-muted fw-bold small text-uppercase">Attended</div>
                            </div>
                            <div className="col-md-3 text-center border-end">
                                <div className="display-4 fw-bold text-info">{attendanceRate}%</div>
                                <div className="text-muted fw-bold small text-uppercase">Attendance Rate</div>
                            </div>
                            <div className="col-md-3">
                                <div className="px-3">
                                    <div className="progress rounded-pill mb-2" style={{ height: '12px' }}>
                                        <div
                                            className="progress-bar bg-info progress-bar-striped progress-bar-animated"
                                            style={{ width: `${attendanceRate}%` }}
                                        ></div>
                                    </div>
                                    <div className="text-muted small">Keep it up! Regular attendance is key to success.</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs for Sessions */}
                <ul className="nav nav-pills nav-fill mb-4 bg-white p-2 rounded-pill shadow-sm" role="tablist">
                    <li className="nav-item">
                        <button className="nav-link active rounded-pill fw-bold" id="upcoming-tab" data-bs-toggle="tab" data-bs-target="#upcoming" type="button" role="tab">
                            Upcoming ({upcomingSessions.length})
                        </button>
                    </li>
                    <li className="nav-item">
                        <button className="nav-link rounded-pill fw-bold" id="past-tab" data-bs-toggle="tab" data-bs-target="#past" type="button" role="tab">
                            Past ({pastSessions.length})
                        </button>
                    </li>
                </ul>

                <div className="tab-content">
                    <div className="tab-pane fade show active" id="upcoming" role="tabpanel">
                        {upcomingSessions.length > 0 ? (
                            upcomingSessions.map((item, i) => <SessionCard key={i} item={item} />)
                        ) : (
                            <div className="py-5 text-center text-muted">
                                <i className="fas fa-calendar-check fa-4x mb-3 opacity-25"></i>
                                <h4>No upcoming sessions</h4>
                                <p>You are all caught up for now!</p>
                            </div>
                        )}
                    </div>
                    <div className="tab-pane fade" id="past" role="tabpanel">
                        {pastSessions.length > 0 ? (
                            pastSessions.map((item, i) => <SessionCard key={i} item={item} />)
                        ) : (
                            <div className="py-5 text-center text-muted">
                                <i className="fas fa-history fa-4x mb-3 opacity-25"></i>
                                <h4>No past sessions found</h4>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                .nav-pills .nav-link { color: #6c757d; padding: 0.8rem; }
                .nav-pills .nav-link.active { background-color: #0d6efd; color: #fff; }
                .border-bottom-light { border-bottom: 1px solid #f8f9fa !important; }
            `}</style>

            {/* WiFi Check-In Layer */}
            {activeScannerSession && showScanner && (
                <StudentWiFiCheckIn
                    session={activeScannerSession}
                    show={showScanner}
                    onClose={() => setShowScanner(false)}
                    onAttendanceRecorded={() => {
                        setShowScanner(false);
                        router.reload({ only: ['upcomingSessions', 'pastSessions', 'attendedSessions'] });
                    }}
                />
            )}
        </AuthenticatedLayout>
    );
}
