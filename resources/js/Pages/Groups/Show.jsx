import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';

export default function Show({ group, studentRatings, auth }) {
    const [activeTab, setActiveTab] = useState('students');
    const [showAddSession, setShowAddSession] = useState(false);

    const { data, setData, post, processing, reset, errors } = useForm({
        session_date: '',
        start_time: '',
        end_time: '',
        topic: '',
        notes: '',
        requires_proximity: true,
    });

    const handleAddSession = (e) => {
        e.preventDefault();
        post(route('groups.sessions.store', { group: group.uuid }), {
            onSuccess: () => {
                setShowAddSession(false);
                reset();
            }
        });
    };

    const handleDeleteSession = (sessionId) => {
        if (confirm('Are you sure you want to delete this session?')) {
            router.delete(route('sessions.destroy', sessionId));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Group: ${group.group_name}`} />

            <div className="d-flex justify-content-between align-items-center mb-5 pb-3 border-bottom theme-border">
                <div>
                    <h1 className="h3 fw-bold mb-1 theme-text-main">{group.group_name}</h1>
                    <p className="text-muted small mb-0">
                        <span className="badge bg-primary me-2">{group.course?.course_name}</span>
                        {group.start_date} - {group.end_date}
                    </p>
                </div>
                <div className="d-flex gap-2">
                    {auth.user.role_id === 1 && (
                        <Link href={route('groups.edit', { group: group.uuid })} className="btn theme-card btn-sm px-4 rounded-pill shadow-sm border theme-border">
                            <i className="fas fa-edit me-2 text-primary"></i> Edit Group
                        </Link>
                    )}
                    <Link href={route('groups.index')} className="btn theme-card btn-sm px-4 rounded-pill shadow-sm border theme-border theme-text-main">
                        <i className="fas fa-arrow-left me-2"></i> Back to List
                    </Link>
                </div>
            </div>

            <div className="row g-4 mb-4">
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm rounded-4 theme-card p-3 text-center h-100">
                        <p className="text-muted small mb-1">Teacher</p>
                        <h6 className="fw-bold mb-0 theme-text-main">{group.teacher?.teacher_name}</h6>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm rounded-4 theme-card p-3 text-center h-100">
                        <p className="text-muted small mb-1">Students</p>
                        <h6 className="fw-bold mb-0 theme-text-main">{group.students?.length || 0} Enrolled</h6>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm rounded-4 theme-card p-3 text-center h-100">
                        <p className="text-muted small mb-1">Price</p>
                        <h6 className="fw-bold mb-0 text-success">{group.price} EGP</h6>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm rounded-4 theme-card p-3 text-center h-100">
                        <p className="text-muted small mb-1">Schedule</p>
                        <h6 className="fw-bold mb-0 text-primary">{group.schedule}</h6>
                    </div>
                </div>
            </div>

            <div className="card border-0 shadow-sm rounded-4 overflow-hidden theme-card mb-4">
                <div className="card-header theme-card-header border-0 p-0">
                    <ul className="nav nav-tabs nav-fill border-bottom-0">
                        <li className="nav-item">
                            <button
                                className={`nav-link py-3 border-0 rounded-0 fw-bold transition ${activeTab === 'students' ? 'active theme-tab-active border-bottom border-primary border-3' : 'theme-text-main opacity-75'}`}
                                onClick={() => setActiveTab('students')}
                            >
                                <i className="fas fa-users me-2"></i> Students
                            </button>
                        </li>
                        <li className="nav-item">
                            <button
                                className={`nav-link py-3 border-0 rounded-0 fw-bold transition ${activeTab === 'sessions' ? 'active theme-tab-active border-bottom border-primary border-3' : 'theme-text-main opacity-75'}`}
                                onClick={() => setActiveTab('sessions')}
                            >
                                <i className="fas fa-calendar-check me-2"></i> Sessions ({group.sessions?.length || 0})
                            </button>
                        </li>
                        {auth.user.role_id === 1 && (
                            <li className="nav-item">
                                <button
                                    className={`nav-link py-3 border-0 rounded-0 fw-bold transition ${activeTab === 'payments' ? 'active theme-tab-active border-bottom border-primary border-3' : 'theme-text-main opacity-75'}`}
                                    onClick={() => setActiveTab('payments')}
                                >
                                    <i className="fas fa-money-bill me-2"></i> Payments Status
                                </button>
                            </li>
                        )}
                    </ul>
                </div>
                <div className="card-body p-4">
                    {activeTab === 'students' && (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle">
                                <thead className="bg-light">
                                    <tr>
                                        <th>Student</th>
                                        <th>Phone</th>
                                        <th>Rating</th>
                                        <th className="text-end">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {group.students.map(student => (
                                        <tr key={student.student_id}>
                                            <td className="fw-bold">
                                                <div className="d-flex align-items-center">
                                                    <div className="bg-light p-2 rounded-circle me-2">
                                                        <i className="fas fa-user text-muted"></i>
                                                    </div>
                                                    {student.student_name}
                                                </div>
                                            </td>
                                            <td>{student.user?.profile?.phone_number || 'N/A'}</td>
                                            <td>
                                                {studentRatings[student.student_id]?.average_rating !== 'N/A' ? (
                                                    <span className="badge bg-success-subtle text-success rounded-pill px-3">
                                                        {studentRatings[student.student_id].average_rating}/5
                                                    </span>
                                                ) : (
                                                    <span className="text-muted small">No ratings</span>
                                                )}
                                            </td>
                                            <td className="text-end">
                                                <Link href={route('student.info.show', { uuid: student.uuid })} className="btn btn-light btn-sm rounded-pill px-3 border">
                                                    Details
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'sessions' && (
                        <div>
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h5 className="fw-bold mb-0 theme-text-main">Group Sessions</h5>
                                {(auth.user.role_id === 1 || auth.user.role_id === 2) && (
                                    <button onClick={() => setShowAddSession(true)} className="btn btn-primary btn-sm rounded-pill px-3 shadow-sm">
                                        <i className="fas fa-plus me-2"></i> Add Session
                                    </button>
                                )}
                            </div>
                            <div className="table-responsive">
                                <table className="table table-hover align-middle theme-text-main">
                                    <thead className="theme-badge-bg">
                                        <tr className="theme-border">
                                            <th className="theme-border">Date</th>
                                            <th className="theme-border">Time</th>
                                            <th className="theme-border">Topic</th>
                                            <th className="text-end theme-border">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {group.sessions.map(session => (
                                            <tr key={session.session_id} className="theme-border">
                                                <td className="fw-bold theme-border">{session.session_date}</td>
                                                <td className="theme-border"><span className="badge theme-badge-bg theme-text-main border theme-border">{session.start_time} - {session.end_time}</span></td>
                                                <td className="theme-border">{session.topic}</td>
                                                <td className="text-end theme-border">
                                                    <div className="btn-group btn-group-sm rounded-pill overflow-hidden border theme-border shadow-sm">
                                                        <Link href={route('sessions.show', session.uuid ?? session.session_id)} className="btn theme-card"><i className="fas fa-eye text-info"></i></Link>
                                                        {auth.user.role_id === 1 && (
                                                            <>
                                                                <Link href={route('sessions.edit', session.uuid ?? session.session_id)} className="btn theme-card border-start theme-border"><i className="fas fa-edit text-warning"></i></Link>
                                                                <button onClick={() => handleDeleteSession(session.session_id)} className="btn theme-card border-start theme-border"><i className="fas fa-trash text-danger"></i></button>
                                                            </>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'payments' && (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle">
                                <thead className="bg-light">
                                    <tr>
                                        <th>Student</th>
                                        <th>Required</th>
                                        <th>Paid</th>
                                        <th>Balance</th>
                                        <th className="text-end">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {group.students.map(student => (
                                        <tr key={student.student_id}>
                                            <td className="fw-bold">{student.student_name}</td>
                                            <td>{group.price} EGP</td>
                                            <td>-</td>
                                            <td className="text-danger fw-bold">{group.price} EGP</td>
                                            <td className="text-end">
                                                <button className="btn btn-success btn-sm rounded-pill px-3 shadow-sm">
                                                    Collect
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {showAddSession && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content border-0 shadow-lg rounded-4 theme-card">
                            <div className="modal-header border-0 bg-primary text-white p-4 rounded-top-4">
                                <h5 className="modal-title fw-bold">Add New Session</h5>
                                <button type="button" className="btn-close btn-close-white" onClick={() => setShowAddSession(false)}></button>
                            </div>
                            <form onSubmit={handleAddSession} className="p-4">
                                <div className="mb-3">
                                    <label className="form-label fw-bold small theme-text-main">Date</label>
                                    <input
                                        type="date"
                                        className="form-control theme-card border theme-border theme-text-main"
                                        value={data.session_date}
                                        onChange={e => setData('session_date', e.target.value)}
                                        min={group.start_date}
                                        max={group.end_date}
                                        required
                                    />
                                </div>
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold small theme-text-main">Start Time</label>
                                        <input
                                            type="time"
                                            className="form-control theme-card border theme-border theme-text-main"
                                            value={data.start_time}
                                            onChange={e => setData('start_time', e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold small theme-text-main">End Time</label>
                                        <input
                                            type="time"
                                            className="form-control theme-card border theme-border theme-text-main"
                                            value={data.end_time}
                                            onChange={e => setData('end_time', e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold small theme-text-main">Topic</label>
                                    <input
                                        type="text"
                                        className="form-control theme-card border theme-border theme-text-main"
                                        value={data.topic}
                                        onChange={e => setData('topic', e.target.value)}
                                        placeholder="Lesson topic"
                                        required
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="form-label fw-bold small theme-text-main">Notes (Optional)</label>
                                    <textarea
                                        className="form-control theme-card border theme-border theme-text-main"
                                        value={data.notes}
                                        onChange={e => setData('notes', e.target.value)}
                                        rows="2"
                                    ></textarea>
                                </div>
                                <div className="mb-4 form-check form-switch">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        role="switch"
                                        id="requiresProximitySwitch"
                                        checked={data.requires_proximity}
                                        onChange={e => setData('requires_proximity', e.target.checked)}
                                    />
                                    <label className="form-check-label fw-bold small theme-text-main" htmlFor="requiresProximitySwitch">
                                        Require Physical Proximity (QR Attendance)
                                    </label>
                                    <small className="d-block text-muted" style={{ fontSize: '0.75rem' }}>
                                        If turned off, students can click "Mark Present" from anywhere (for online classes).
                                    </small>
                                </div>
                                <div className="d-grid">
                                    <button type="submit" className="btn btn-primary rounded-pill py-2 shadow" disabled={processing}>
                                        {processing ? 'Saving...' : 'Create Session'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            <style dangerouslySetInnerHTML={{
                __html: `
                .theme-card { background-color: var(--card-bg) !important; color: var(--text-main) !important; }
                .theme-card-header { background-color: var(--card-bg) !important; }
                .theme-text-main { color: var(--text-main) !important; }
                .theme-border { border-color: var(--border-color) !important; }
                .theme-badge-bg { background-color: var(--bg-main) !important; }
                .theme-tab-active { background-color: var(--bg-main) !important; color: var(--bs-primary) !important; }
                .transition { transition: all 0.3s ease; }
                
                .nav-tabs .nav-link { color: var(--text-main); opacity: 0.6; }
                .nav-tabs .nav-link.active { color: var(--bs-primary); opacity: 1; }
                
                .modal-content { border: 1px solid var(--border-color) !important; }
                .form-control:focus { background-color: var(--card-bg); color: var(--text-main); }
            `}} />
        </AuthenticatedLayout>
    );
}
