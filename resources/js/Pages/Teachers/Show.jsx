import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function TeacherShow({ teacher, groups, sessions, assignments, ratings, avg_rating, rating_count }) {
    const [activeTab, setActiveTab] = useState('overview');

    return (
        <AuthenticatedLayout>
            <Head title={`Profile - ${teacher?.teacher_name || 'Loading...'}`} />

            {/* Premium Header */}
            <div className="bg-primary text-white pt-5 pb-4 mb-4 position-relative overflow-hidden shadow-sm" style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)' }}>
                <div className="container-fluid position-relative z-index-1">
                    <div className="row align-items-center">
                        <div className="col-auto">
                            <img
                                src={teacher?.profile_picture_url || '/assets/user_image.jpg'}
                                alt="Profile"
                                className="rounded-circle border border-4 border-white shadow-lg"
                                style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                            />
                        </div>
                        <div className="col">
                            <h1 className="fw-bold mb-1 display-5">{teacher?.teacher_name}</h1>
                            <p className="mb-2 fs-5 opacity-75">
                                <i className="fas fa-envelope me-2"></i> {teacher?.email || 'No email provided'}
                            </p>
                            <div className="d-flex flex-wrap gap-2 mt-3">
                                <span className="badge bg-white bg-opacity-20 text-white rounded-pill px-3 py-2 fw-medium shadow-sm border border-white border-opacity-25">
                                    <i className="fas fa-star text-warning me-1"></i> {avg_rating} / 5.0 ({rating_count} reviews)
                                </span>
                                <span className="badge bg-white bg-opacity-20 text-white rounded-pill px-3 py-2 fw-medium shadow-sm border border-white border-opacity-25">
                                    <i className="fas fa-users me-1 text-info"></i> {groups?.length || 0} Active Groups
                                </span>
                                <span className="badge bg-white bg-opacity-20 text-white rounded-pill px-3 py-2 fw-medium shadow-sm border border-white border-opacity-25">
                                    <i className="fas fa-calendar-check text-success me-1"></i> Joined: {teacher?.hire_date ? new Date(teacher.hire_date).toLocaleDateString() : 'N/A'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Decorative Elements */}
                <div className="position-absolute top-0 end-0 opacity-10 h-100" style={{ right: '-5%', transform: 'rotate(15deg)' }}>
                    <i className="fas fa-chalkboard-teacher" style={{ fontSize: '15rem' }}></i>
                </div>
            </div>

            <div className="container-fluid min-vh-100 pb-5">
                <div className="row g-4">
                    {/* Sidebar Info */}
                    <div className="col-xl-3 col-lg-4">
                        <div className="card border-0 shadow-sm rounded-4 mb-4 theme-card">
                            <div className="card-header theme-card-header p-4 border-bottom-0">
                                <h5 className="fw-bold mb-0 theme-text-main"><i className="fas fa-info-circle text-primary me-2"></i> Contact Info</h5>
                            </div>
                            <div className="card-body p-4 pt-0">
                                <ul className="list-group list-group-flush">
                                    <li className="list-group-item px-0 py-3 bg-transparent theme-border">
                                        <div className="text-muted small fw-bold mb-1 text-uppercase">Phone</div>
                                        <div className="fw-medium theme-text-main"><i className="fas fa-phone fa-fw me-2 text-muted text-opacity-50"></i> {teacher?.phone_number || 'Not provided'}</div>
                                    </li>
                                    <li className="list-group-item px-0 py-3 bg-transparent theme-border">
                                        <div className="text-muted small fw-bold mb-1 text-uppercase">Address</div>
                                        <div className="fw-medium theme-text-main"><i className="fas fa-map-marker-alt fa-fw me-2 text-muted text-opacity-50"></i> {teacher?.address || 'Not provided'}</div>
                                    </li>
                                    <li className="list-group-item px-0 py-3 bg-transparent theme-border-none">
                                        <div className="text-muted small fw-bold mb-1 text-uppercase">Status</div>
                                        <div>
                                            <span className={`badge rounded-pill px-3 py-2 ${teacher?.is_active ? 'bg-success' : 'bg-danger'}`}>
                                                {teacher?.is_active ? 'Active' : 'Inactive'}
                                            </span>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Recent Reviews Summary */}
                        <div className="card border-0 shadow-sm rounded-4 theme-card">
                            <div className="card-header theme-card-header p-4 border-bottom-0 d-flex justify-content-between align-items-center">
                                <h6 className="fw-bold mb-0 theme-text-main">Recent Reviews</h6>
                                <i className="fas fa-chevron-right text-muted small cursor-pointer" onClick={() => setActiveTab('reviews')}></i>
                            </div>
                            <div className="card-body p-0">
                                <div className="list-group list-group-flush">
                                    {ratings?.slice(0, 3).map((rating, idx) => (
                                        <div key={idx} className="list-group-item p-4 theme-border bg-transparent">
                                            <div className="d-flex justify-content-between mb-2">
                                                <div className="fw-bold small theme-text-main">{rating.student_name}</div>
                                                <div className="text-warning small">
                                                    {[...Array(5)].map((_, i) => (
                                                        <i key={i} className={`fa${i < rating.rating_value ? 's' : 'r'} fa-star`}></i>
                                                    ))}
                                                </div>
                                            </div>
                                            <p className="text-muted small mb-0 font-italic">"{rating.comments || 'No comment provided'}"</p>
                                        </div>
                                    ))}
                                    {(!ratings || ratings.length === 0) && (
                                        <div className="p-4 text-center text-muted small">No reviews available yet.</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="col-xl-9 col-lg-8">
                        {/* Navigation Tabs */}
                        <ul className="nav nav-pills nav-fill theme-card p-2 rounded-pill shadow-sm mb-4 gap-2">
                            <li className="nav-item">
                                <button className={`nav-link rounded-pill fw-bold ${activeTab === 'overview' ? 'active shadow-sm' : 'text-muted'}`} onClick={() => setActiveTab('overview')}>
                                    <i className="fas fa-layer-group me-2"></i> Groups ({groups?.length || 0})
                                </button>
                            </li>
                            <li className="nav-item">
                                <button className={`nav-link rounded-pill fw-bold ${activeTab === 'sessions' ? 'active shadow-sm' : 'text-muted'}`} onClick={() => setActiveTab('sessions')}>
                                    <i className="fas fa-video me-2"></i> Sessions ({sessions?.length || 0})
                                </button>
                            </li>
                            <li className="nav-item">
                                <button className={`nav-link rounded-pill fw-bold ${activeTab === 'assignments' ? 'active shadow-sm' : 'text-muted'}`} onClick={() => setActiveTab('assignments')}>
                                    <i className="fas fa-tasks me-2"></i> Assignments ({assignments?.length || 0})
                                </button>
                            </li>
                            <li className="nav-item">
                                <button className={`nav-link rounded-pill fw-bold ${activeTab === 'reviews' ? 'active shadow-sm' : 'text-muted'}`} onClick={() => setActiveTab('reviews')}>
                                    <i className="fas fa-star me-2"></i> Reviews ({rating_count || 0})
                                </button>
                            </li>
                        </ul>

                        {/* Content Panther */}
                        <div className="bg-transparent">

                            {/* Groups Tab */}
                            {activeTab === 'overview' && (
                                <div className="row g-4 fade show active">
                                    <div className="col-12 d-flex justify-content-between align-items-center mb-2">
                                        <h4 className="fw-bold mb-0 theme-text-main">Assigned Groups</h4>
                                        <button className="btn btn-outline-primary btn-sm rounded-pill px-3 fw-bold shadow-sm">
                                            <i className="fas fa-plus me-1"></i> Assign Group
                                        </button>
                                    </div>
                                    {groups?.length > 0 ? groups.map(group => (
                                        <div key={group.group_id} className="col-md-6 mb-4">
                                            <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden theme-card card-hover">
                                                <div className="card-body p-4 position-relative">
                                                    <div className="d-flex justify-content-between mb-3">
                                                        <span className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 px-3 py-2 rounded-pill fw-bold shadow-sm">
                                                            {group.course_name}
                                                        </span>
                                                        <button className="btn btn-sm btn-light border theme-border theme-card rounded-circle"><i className="fas fa-ellipsis-v text-muted"></i></button>
                                                    </div>
                                                    <h5 className="fw-bold theme-text-main mb-1"><Link href={route('groups.show', group.uuid ?? group.group_id)} className="text-decoration-none theme-text-main">{group.group_name}</Link></h5>
                                                    <p className="text-muted small mb-4"><i className="far fa-clock me-1"></i> {group.schedule}</p>

                                                    <div className="row text-center mt-auto align-items-center">
                                                        <div className="col-6 border-end theme-border">
                                                            <div className="fs-3 fw-bold theme-text-main">{group.student_count}</div>
                                                            <div className="text-muted smaller text-uppercase fw-bold">Students</div>
                                                        </div>
                                                        <div className="col-6">
                                                            <div className="fs-3 fw-bold text-info">{group.session_count}</div>
                                                            <div className="text-muted smaller text-uppercase fw-bold">Sessions</div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="card-footer theme-card-footer border-top-0 p-3 text-center">
                                                    <Link href={route('groups.show', group.uuid ?? group.group_id)} className="btn btn-link text-decoration-none shadow-none fw-bold p-0 text-primary">View Group Details <i className="fas fa-arrow-right ms-1"></i></Link>
                                                </div>
                                            </div>
                                        </div>
                                    )) : (
                                        <div className="col-12 text-center py-5">
                                            <div className="text-muted fs-1 mb-3"><i className="fas fa-layer-group opacity-25"></i></div>
                                            <p className="text-muted fw-medium">Teacher is not assigned to any groups yet.</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Sessions Tab */}
                            {activeTab === 'sessions' && (
                                <div className="card border-0 shadow-sm rounded-4 fade show active overflow-hidden theme-card">
                                    <div className="card-header theme-card-header p-4 border-bottom d-flex justify-content-between align-items-center">
                                        <h5 className="fw-bold mb-0 theme-text-main"><i className="fas fa-video text-primary me-2"></i> Session History</h5>
                                        <button className="btn btn-outline-secondary btn-sm rounded-pill"><i className="fas fa-filter me-1"></i> Filter</button>
                                    </div>
                                    <div className="card-body p-0">
                                        <div className="table-responsive">
                                            <table className="table table-hover align-middle mb-0 theme-text-main">
                                                <thead className="theme-card-footer text-muted small text-uppercase">
                                                    <tr>
                                                        <th className="px-4 py-3 theme-border">Date & Time</th>
                                                        <th className="px-4 py-3 theme-border">Topic</th>
                                                        <th className="px-4 py-3 theme-border">Group</th>
                                                        <th className="px-4 py-3 theme-border text-center">Attendance</th>
                                                        <th className="px-4 py-3 theme-border text-end">Details</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {sessions?.map(session => (
                                                        <tr key={session.session_id} className="theme-border">
                                                            <td className="px-4 py-3 theme-border">
                                                                <div className="fw-bold theme-text-main">{new Date(session.session_date).toLocaleDateString()}</div>
                                                                <div className="text-muted small">{session.start_time} - {session.end_time}</div>
                                                            </td>
                                                            <td className="px-4 py-3 fw-medium theme-text-main theme-border">
                                                                {session.topic}
                                                            </td>
                                                            <td className="px-4 py-3 text-muted small theme-border">
                                                                <div className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 px-2 py-1">{session.group_name}</div>
                                                            </td>
                                                            <td className="px-4 py-3 text-center theme-border">
                                                                <div className="d-inline-flex gap-1 align-items-center">
                                                                    <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25 px-2" title="Present">{session.present_count || 0}</span>
                                                                    <span className="badge bg-danger bg-opacity-10 text-danger border border-danger border-opacity-25 px-2" title="Absent">{session.absent_count || 0}</span>
                                                                </div>
                                                            </td>
                                                            <td className="px-4 py-3 text-end theme-border">
                                                                <button className="btn btn-sm btn-light theme-card border theme-border px-3 rounded-pill fw-medium text-primary">View</button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                    {(!sessions || sessions.length === 0) && (
                                                        <tr><td colSpan="5" className="text-center py-5 text-muted">No sessions recorded.</td></tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Assignments Tab */}
                            {activeTab === 'assignments' && (
                                <div className="card border-0 shadow-sm rounded-4 fade show active overflow-hidden theme-card">
                                    <div className="card-header theme-card-header p-4 border-bottom d-flex justify-content-between align-items-center">
                                        <h5 className="fw-bold mb-0 theme-text-main"><i className="fas fa-tasks text-success me-2"></i> Created Assignments</h5>
                                    </div>
                                    <div className="list-group list-group-flush">
                                        {assignments?.map(assignment => (
                                            <div key={assignment.assignment_id} className="list-group-item p-4 theme-border bg-transparent align-items-center d-flex justify-content-between">
                                                <div>
                                                    <h6 className="fw-bold mb-1 theme-text-main">{assignment.title}</h6>
                                                    <div className="text-muted small d-flex gap-3 align-items-center">
                                                        <span><i className="far fa-calendar-alt text-danger me-1"></i> Due: {new Date(assignment.due_date).toLocaleDateString()}</span>
                                                        <span className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25">{assignment.group_name}</span>
                                                    </div>
                                                </div>
                                                <div className="text-end text-sm">
                                                    <div className="fw-bold fs-5 text-success">{assignment.submission_count}</div>
                                                    <div className="text-muted smaller text-uppercase fw-bold">Submissions</div>
                                                </div>
                                            </div>
                                        ))}
                                        {(!assignments || assignments.length === 0) && (
                                            <div className="p-5 text-center text-muted">No assignments created yet.</div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Reviews Tab */}
                            {activeTab === 'reviews' && (
                                <div className="card border-0 shadow-sm rounded-4 fade show active overflow-hidden theme-card">
                                    <div className="card-header theme-card-header p-4 border-bottom mb-0">
                                        <h5 className="fw-bold mb-0 theme-text-main">Student Reviews ({rating_count})</h5>
                                    </div>
                                    <div className="card-body p-0">
                                        <div className="list-group list-group-flush">
                                            {ratings?.map(rating => (
                                                <div key={rating.rating_id} className="list-group-item p-4 theme-border bg-transparent flex-column align-items-start">
                                                    <div className="d-flex w-100 justify-content-between mb-2">
                                                        <h6 className="mb-1 fw-bold theme-text-main">{rating.student_name}</h6>
                                                        <small className="text-muted"><i className="far fa-clock me-1"></i> {new Date(rating.rated_at).toLocaleDateString()}</small>
                                                    </div>
                                                    <div className="text-warning mb-2 fs-6">
                                                        {[...Array(5)].map((_, i) => (
                                                            <i key={i} className={`fa${i < rating.rating_value ? 's' : 'r'} fa-star me-1`}></i>
                                                        ))}
                                                    </div>
                                                    <p className="mb-2 theme-text-main font-italic opacity-75">"{rating.comments}"</p>
                                                    <div className="d-flex text-muted smaller theme-badge-bg d-inline-block px-3 py-2 rounded-3 mt-2">
                                                        <div className="me-3"><strong className="theme-text-main">Session:</strong> {rating.topic} ({new Date(rating.session_date).toLocaleDateString()})</div>
                                                        <div><strong className="theme-text-main">Group:</strong> {rating.group_name}</div>
                                                    </div>
                                                </div>
                                            ))}
                                            {(!ratings || ratings.length === 0) && (
                                                <div className="p-5 text-center text-muted">No reviews recorded yet.</div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .theme-card { background-color: var(--card-bg) !important; color: var(--text-main) !important; }
                .theme-card-header { background-color: var(--card-bg) !important; }
                .theme-card-footer { background-color: var(--bg-main) !important; opacity: 0.9; }
                .theme-text-main { color: var(--text-main) !important; }
                .theme-border { border-color: var(--border-color) !important; }
                .theme-border-none { border: none !important; }
                .theme-badge-bg { background-color: var(--bg-main) !important; }
                
                .smaller { font-size: 0.70rem; }
                .card-hover { transition: transform 0.2s ease, box-shadow 0.2s ease; }
                .card-hover:hover { transform: translateY(-5px); box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important; }
                .nav-pills .nav-link.active { background-color: #f0fdf4 !important; color: #16a34a !important; }
                [data-bs-theme='dark'] .nav-pills .nav-link.active { background-color: #064e3b !important; color: #34d399 !important; }
                .cursor-pointer { cursor: pointer; }
            `}} />
        </AuthenticatedLayout>
    );
}
