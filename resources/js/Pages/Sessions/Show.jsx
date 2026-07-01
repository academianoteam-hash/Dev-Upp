import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import axios from 'axios';
import SessionAttendancePanel from '@/Components/SessionAttendancePanel';
import SecureVideoPlayer from '@/Components/SecureVideoPlayer';
import { usePage } from '@inertiajs/react';

export default function Show({
    session,
    students,
    assignments,
    quizzes,
    materials,
    videos,
    attendanceData,
    ratingData,
    submissionData,
    isEditable
}) {
    const { auth } = usePage().props;
    const { data: mainData, setData: setMainData, post: postMain, processing: processingMain } = useForm({
        attendance: Object.fromEntries(students.map(s => [s.student_id, attendanceData[s.student_id]?.status || 'present'])),
        rating: Object.fromEntries(students.map(s => [s.student_id, parseInt(ratingData[s.student_id]?.rating_value || 0)])),
    });

    // Sync form data when attendanceData prop updates (from WiFi polling)
    useEffect(() => {
        setMainData('attendance', Object.fromEntries(students.map(s => [s.student_id, attendanceData[s.student_id]?.status || 'present'])));
    }, [attendanceData]);

    const [activeTab, setActiveTab] = useState('attendance');
    const [playingVideo, setPlayingVideo] = useState(null);
    const [showMaterialModal, setShowMaterialModal] = useState(false);
    const [showVideoModal, setShowVideoModal] = useState(false);
    const [showScannerModal, setShowScannerModal] = useState(false);
    const [showCloneModal, setShowCloneModal] = useState(false);
    const [clonableQuizzes, setClonableQuizzes] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [cloning, setCloning] = useState(false);

    // Material Upload Form
    const materialForm = useForm({
        material: null,
    });

    // Video Upload Form
    const videoForm = useForm({
        title: '',
        description: '',
        video: null,
        provider: 'local',
        youtube_url: '',
    });

    const handleSaveAttendance = (e) => {
        e.preventDefault();
        router.post(route('sessions.update', session.uuid ?? session.session_id), {
            attendance: mainData.attendance,
            rating: mainData.rating
        }, {
            preserveScroll: true,
            onSuccess: () => alert('Changes saved successfully!')
        });
    };

    const handleDeleteSession = () => {
        if (confirm('Are you sure you want to delete this session? This will delete all related data (quizzes, assignments, attendance, etc.).')) {
            router.delete(route('sessions.destroy', session.uuid ?? session.session_id));
        }
    };

    const handleDeleteAssignment = (id) => {
        if (confirm('Are you sure you want to delete this assignment?')) {
            router.delete(route('assignments.destroy', id), {
                preserveScroll: true
            });
        }
    };

    const handleDeleteMaterial = (id) => {
        if (confirm('Are you sure you want to delete this material?')) {
            router.delete(route('sessions.materials.destroy', id), {
                preserveScroll: true
            });
        }
    };

    const handleDeleteVideo = (id) => {
        if (confirm('Are you sure you want to delete this video?')) {
            router.delete(route('videos.destroy', id), {
                preserveScroll: true
            });
        }
    };

    const handleMaterialUpload = (e) => {
        e.preventDefault();
        materialForm.post(route('sessions.materials.store', session.uuid ?? session.session_id), {
            onSuccess: () => {
                setShowMaterialModal(false);
                materialForm.reset();
            },
            forceFormData: true,
        });
    };

    // Close modals on Escape key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setShowMaterialModal(false);
                setShowVideoModal(false);
                setShowScannerModal(false);
                setShowCloneModal(false);
                setPlayingVideo(null);
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    const fetchClonableQuizzes = async (q = '') => {
        try {
            const response = await axios.get(route('quizzes.fetch'), { params: { query: q } });
            setClonableQuizzes(response.data);
        } catch (error) {
            console.error("Error fetching quizzes", error);
        }
    };

    const handleClone = (sourceQuizId) => {
        if (confirm('Are you sure you want to clone this quiz? All questions and options will be copied.')) {
            setCloning(true);
            router.post(route('quizzes.clone'), {
                source_quiz_id: sourceQuizId,
                target_session_id: session.session_id
            }, {
                onFinish: () => {
                    setCloning(false);
                    setShowCloneModal(false);
                }
            });
        }
    };

    const handleOpenCloneModal = () => {
        setShowCloneModal(true);
        fetchClonableQuizzes('');
    };

    const handlePlayVideo = async (video) => {
        try {
            const response = await axios.get(route('student.secure_video.url', video.id));
            setPlayingVideo({ 
                ...video, 
                stream_url: response.data.url, 
                provider: response.data.provider || 'local' 
            });
        } catch (error) {
            console.error("Error fetching secure video url", error);
            alert("You do not have permission to view this video or the session has expired.");
        }
    };

    const handleVideoUpload = (e) => {
        e.preventDefault();
        videoForm.post(route('sessions.videos.store', session.uuid ?? session.session_id), {
            onSuccess: () => {
                setShowVideoModal(false);
                videoForm.reset();
            },
            forceFormData: videoForm.data.provider === 'local',
        });
    };

    const getAttendanceBadgeClass = (status) => {
        switch (status) {
            case 'present': return 'bg-success';
            case 'absent': return 'bg-danger';
            case 'late': return 'bg-warning text-dark';
            case 'excused': return 'bg-info';
            default: return 'bg-secondary';
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Session: ${session.topic}`} />

            <div className="d-flex justify-content-between align-items-center mb-5 pb-3 border-bottom theme-border">
                <div>
                    <h1 className="h3 fw-bold mb-1 theme-text-main">{session.topic}</h1>
                    <p className="text-muted small mb-0">
                        <span className="badge bg-primary me-2">{session.group.group_name}</span>
                        <span className="theme-text-main">
                            {session.session_date ? new Date(session.session_date).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }) : ''} | {session.start_time} - {session.end_time}
                        </span>
                    </p>
                </div>
                <div className="d-flex gap-2">
                    <button onClick={() => setShowScannerModal(true)} className="btn btn-primary btn-sm px-4 rounded-pill shadow-sm">
                        <i className="fa-solid fa-wifi me-2"></i> Open Attendance Window
                    </button>
                    {isEditable && (
                        <Link href={route('sessions.edit', session.uuid ?? session.session_id)} className="btn theme-card btn-sm px-4 rounded-pill shadow-sm border theme-border theme-text-main">
                            <i className="fas fa-edit me-2 text-primary"></i> Edit Details
                        </Link>
                    )}
                    {isEditable && (
                        <button onClick={handleDeleteSession} className="btn theme-card btn-sm px-4 rounded-pill shadow-sm border text-danger theme-border">
                            <i className="fas fa-trash me-2"></i> Delete
                        </button>
                    )}
                    <Link href={route('groups.show', session.group?.uuid ?? session.group_id)} className="btn theme-card btn-sm px-4 rounded-pill shadow-sm border theme-border theme-text-main">
                        <i className="fas fa-arrow-left me-2"></i> Back to Group
                    </Link>
                </div>
            </div>

            <div className="row g-4">
                <div className="col-lg-12">
                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden theme-card mb-4 min-vh-100">
                        <div className="card-header theme-badge-bg border-0 p-0">
                            <ul className="nav nav-tabs nav-fill border-bottom-0">
                                <li className="nav-item">
                                    <button
                                        className={`nav-link py-3 border-0 rounded-0 fw-bold theme-text-main ${activeTab === 'attendance' ? 'active theme-tab-active border-bottom border-primary border-3' : ''}`}
                                        onClick={() => setActiveTab('attendance')}
                                    >
                                        <i className="fas fa-users me-2"></i> Attendance & Ratings
                                    </button>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className={`nav-link py-3 border-0 rounded-0 fw-bold theme-text-main ${activeTab === 'assignments' ? 'active theme-tab-active border-bottom border-primary border-3' : ''}`}
                                        onClick={() => setActiveTab('assignments')}
                                    >
                                        <i className="fas fa-tasks me-2"></i> Assignments ({assignments.length})
                                    </button>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className={`nav-link py-3 border-0 rounded-0 fw-bold theme-text-main ${activeTab === 'quizzes' ? 'active theme-tab-active border-bottom border-primary border-3' : ''}`}
                                        onClick={() => setActiveTab('quizzes')}
                                    >
                                        <i className="fas fa-question-circle me-2"></i> Quizzes ({quizzes.length})
                                    </button>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className={`nav-link py-3 border-0 rounded-0 fw-bold theme-text-main ${activeTab === 'materials' ? 'active theme-tab-active border-bottom border-primary border-3' : ''}`}
                                        onClick={() => setActiveTab('materials')}
                                    >
                                        <i className="fas fa-file-alt me-2"></i> Materials ({materials.length})
                                    </button>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className={`nav-link py-3 border-0 rounded-0 fw-bold theme-text-main ${activeTab === 'videos' ? 'active theme-tab-active border-bottom border-primary border-3' : ''}`}
                                        onClick={() => setActiveTab('videos')}
                                    >
                                        <i className="fas fa-video me-2"></i> Videos ({videos.length})
                                    </button>
                                </li>
                            </ul>
                        </div>
                        <div className="card-body p-4 theme-card">
                            {activeTab === 'attendance' && (
                                <form onSubmit={handleSaveAttendance}>
                                    <div className="alert border-warning border-start border-4 bg-warning-subtle text-dark p-3 rounded-4 mb-4 d-flex align-items-center mb-3">
                                        <i className="fas fa-exclamation-triangle fa-2x me-3 text-warning"></i>
                                        <div>
                                            <h6 className="fw-bold mb-1">Attention Required: Physical Verification</h6>
                                            <p className="mb-0 small">Please physically count the students in the room. Some students might attempt to register attendance remotely or use a friend's device. Verify the actual headcount matches the "Present" count below.</p>
                                        </div>
                                    </div>
                                    <div className="table-responsive">
                                        <table className="table table-hover align-middle theme-text-main">
                                            <thead className="theme-badge-bg">
                                                <tr>
                                                    <th className="theme-text-main">Student Name</th>
                                                    <th className="theme-text-main">Attendance</th>
                                                    <th className="theme-text-main">Rating</th>
                                                    <th className="theme-text-main">Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {students.map((student) => (
                                                    <tr key={student.student_id} className="border-bottom theme-border">
                                                        <td className="fw-bold theme-text-main">{student.student_name}</td>
                                                        <td>
                                                            <select
                                                                className={`form-select form-select-sm border-0 shadow-sm rounded-pill px-3 ${getAttendanceBadgeClass(mainData.attendance[student.student_id] || 'present')} text-white`}
                                                                value={mainData.attendance[student.student_id] || 'present'}
                                                                onChange={e => setMainData('attendance', { ...mainData.attendance, [student.student_id]: e.target.value })}
                                                                disabled={!isEditable && session.role_id !== 1}
                                                            >
                                                                <option value="present">Present</option>
                                                                <option value="absent">Absent</option>
                                                                <option value="late">Late</option>
                                                                <option value="excused">Excused</option>
                                                            </select>
                                                        </td>
                                                        <td>
                                                            <select
                                                                className="form-select form-select-sm border shadow-sm rounded-pill theme-badge-bg theme-text-main theme-border"
                                                                value={mainData.rating[student.student_id] || 0}
                                                                onChange={e => setMainData('rating', { ...mainData.rating, [student.student_id]: e.target.value })}
                                                                disabled={!isEditable && session.role_id !== 1}
                                                            >
                                                                <option value="0" className="theme-card">Not Rated</option>
                                                                <option value="1" className="theme-card">1 - Poor</option>
                                                                <option value="2" className="theme-card">2 - Fair</option>
                                                                <option value="3" className="theme-card">3 - Good</option>
                                                                <option value="4" className="theme-card">4 - Very Good</option>
                                                                <option value="5" className="theme-card">Excellent</option>
                                                            </select>
                                                        </td>
                                                        <td>
                                                            {Object.keys(submissionData[student.student_id] || {}).length === 0 ? (
                                                                <span className="badge bg-secondary-subtle text-secondary border border-secondary-subtle rounded-pill px-3">N/A</span>
                                                            ) : submissionData[student.student_id] && Object.values(submissionData[student.student_id]).some(s => s) ? (
                                                                <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3">Submitted</span>
                                                            ) : (
                                                                <span className="badge bg-danger-subtle text-danger border border-danger-subtle rounded-pill px-3">Pending</span>
                                                            )}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    {isEditable && (
                                        <div className="d-flex justify-content-end mt-4">
                                            <button type="submit" className="btn btn-primary px-5 rounded-pill shadow" disabled={processingMain}>
                                                <i className="fas fa-save me-2"></i> Save Changes
                                            </button>
                                        </div>
                                    )}
                                </form>
                            )}

                            {activeTab === 'assignments' && (
                                <div className="space-y-4">
                                    <div className="d-flex justify-content-between align-items-center mb-4">
                                        <h5 className="fw-bold mb-0 theme-text-main">Assignments</h5>
                                        {isEditable && (
                                            <Link href={route('assignments.create', { session_id: session.uuid ?? session.session_id, group_id: session.group?.uuid ?? session.group_id })} className="btn btn-primary btn-sm rounded-pill px-3">
                                                <i className="fas fa-plus me-2"></i> Add New
                                            </Link>
                                        )}
                                    </div>
                                    {assignments.length > 0 ? assignments.map(assignment => (
                                        <div key={assignment.assignment_id} className="card border p-3 mb-3 rounded-4 shadow-sm theme-card theme-border">
                                            <div className="d-flex justify-content-between">
                                                <div>
                                                    <h6 className="fw-bold mb-1 theme-text-main">{assignment.title}</h6>
                                                    <p className="small text-muted mb-2">{assignment.description}</p>
                                                    <div className="d-flex gap-3 small text-muted">
                                                        <span><i className="fas fa-calendar-alt me-1"></i> Due: {assignment.due_date}</span>
                                                        {assignment.teacher_file && (
                                                            <a href={`/${assignment.teacher_file}`} target="_blank" className="text-primary text-decoration-none">
                                                                 <i className="fas fa-paperclip me-1"></i> Attachment
                                                            </a>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="d-flex gap-2 align-items-start">
                                                    <Link href={route('assignments.show', assignment.uuid ?? assignment.assignment_id)} className="btn theme-badge-bg btn-sm rounded-circle theme-text-main border theme-border" title="View Submissions"><i className="fas fa-eye text-info"></i></Link>
                                                    {isEditable && (
                                                        <>
                                                            <Link href={route('assignments.edit', assignment.uuid ?? assignment.assignment_id)} className="btn theme-badge-bg btn-sm rounded-circle theme-text-main border theme-border"><i className="fas fa-edit text-warning"></i></Link>
                                                            <button onClick={() => handleDeleteAssignment(assignment.assignment_id)} className="btn theme-badge-bg btn-sm rounded-circle border theme-border"><i className="fas fa-trash text-danger"></i></button>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )) : (
                                        <div className="text-center py-5 text-muted">
                                            <i className="fas fa-tasks fa-3x mb-3 opacity-25"></i>
                                            <p>No assignments found for this session.</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {activeTab === 'quizzes' && (
                                <div className="theme-text-main">
                                    <div className="d-flex justify-content-between align-items-center mb-4">
                                        <h5 className="fw-bold mb-0">Quizzes</h5>
                                        {isEditable && (
                                            <div className="d-flex gap-2">
                                                <button onClick={handleOpenCloneModal} className="btn theme-badge-bg btn-sm rounded-pill px-3 theme-text-main border theme-border">
                                                    <i className="fas fa-copy me-2 text-primary"></i> Clone Existing
                                                </button>
                                                <Link href={route('quizzes.create', { session_id: session.uuid ?? session.session_id })} className="btn btn-primary btn-sm rounded-pill px-3">
                                                    <i className="fas fa-plus me-2"></i> Add Quiz
                                                </Link>
                                            </div>
                                        )}
                                    </div>
                                    <div className="table-responsive">
                                        <table className="table theme-text-main">
                                            <thead className="theme-badge-bg">
                                                <tr className="theme-border">
                                                    <th className="theme-text-main">Title</th>
                                                    <th className="theme-text-main">Limit</th>
                                                    <th className="theme-text-main">Status</th>
                                                    <th className="text-end theme-text-main">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {quizzes.map(quiz => (
                                                    <tr key={quiz.quiz_id} className="theme-border">
                                                        <td className="fw-bold theme-text-main">{quiz.title}</td>
                                                        <td className="theme-text-main">{quiz.time_limit ? `${quiz.time_limit} mins` : 'No limit'}</td>
                                                        <td>
                                                            <span className={`badge rounded-pill ${quiz.is_active ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
                                                                {quiz.is_active ? 'Active' : 'Inactive'}
                                                            </span>
                                                        </td>
                                                        <td className="text-end">
                                                            <div className="btn-group btn-group-sm">
                                                                <Link href={route('quizzes.show', quiz.uuid ?? quiz.quiz_id)} className="btn theme-badge-bg border theme-border"><i className="fas fa-eye text-info"></i></Link>
                                                                {isEditable && (
                                                                    <Link href={route('quizzes.edit', quiz.uuid ?? quiz.quiz_id)} className="btn theme-badge-bg border theme-border"><i className="fas fa-edit text-warning"></i></Link>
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

                            {activeTab === 'materials' && (
                                <div className="theme-text-main">
                                    <div className="d-flex justify-content-between align-items-center mb-4">
                                        <h5 className="fw-bold mb-0">Lesson Materials</h5>
                                        {isEditable && (
                                            <button onClick={() => setShowMaterialModal(true)} className="btn btn-primary btn-sm rounded-pill px-3">
                                                <i className="fas fa-upload me-2"></i> Upload
                                            </button>
                                        )}
                                    </div>
                                    <ul className="list-group list-group-flush border rounded-4 overflow-hidden theme-border">
                                        {materials.map(m => (
                                            <li key={m.id} className="list-group-item d-flex justify-content-between align-items-center py-3 theme-card theme-border">
                                                <div className="d-flex align-items-center">
                                                    <div className="theme-badge-bg p-2 rounded theme-text-main me-3 border theme-border">
                                                        <i className="fas fa-file-pdf fa-lg text-primary"></i>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0 fw-bold theme-text-main">{m.original_name}</p>
                                                        <small className="text-muted">{Math.round(m.size / 1024)} KB • {m.created_at}</small>
                                                    </div>
                                                </div>
                                                <div className="btn-group btn-group-sm">
                                                    <a href={route('sessions.materials.download', m.id)} className="btn theme-badge-bg border theme-border theme-text-main"><i className="fas fa-download text-primary"></i></a>
                                                    {isEditable && (
                                                        <button onClick={() => handleDeleteMaterial(m.id)} className="btn theme-badge-bg border theme-border"><i className="fas fa-trash text-danger"></i></button>
                                                    )}
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {activeTab === 'videos' && (
                                <div className="theme-text-main">
                                    <div className="d-flex justify-content-between align-items-center mb-4">
                                        <h5 className="fw-bold mb-0">Recordings</h5>
                                        {isEditable && (
                                            <button onClick={() => setShowVideoModal(true)} className="btn btn-primary btn-sm rounded-pill px-3">
                                                <i className="fas fa-video me-2"></i> Upload Video
                                            </button>
                                        )}
                                    </div>
                                    <div className="row g-4">
                                        {videos.map(v => (
                                            <div key={v.id} className="col-md-4">
                                                <div className="card h-100 border rounded-4 overflow-hidden shadow-sm hover-shadow transition theme-card theme-border">
                                                    <div className="position-relative bg-dark" style={{ height: '180px' }}>
                                                        {v.thumbnail_url ? (
                                                            <img 
                                                                src={v.provider === 'youtube' ? v.thumbnail_url : `/storage/${v.thumbnail_url}`} 
                                                                className="w-100 h-100 object-fit-cover opacity-75"
                                                                alt={v.title}
                                                            />
                                                        ) : (
                                                            <div className="w-100 h-100 d-flex align-items-center justify-content-center text-white-50">
                                                                <i className="fas fa-video fa-3x"></i>
                                                            </div>
                                                        )}
                                                        <div className="position-absolute top-0 start-0 p-2 z-3">
                                                            {v.provider === 'youtube' ? (
                                                                <span className="badge bg-danger rounded-pill"><i className="fab fa-youtube me-1"></i> YouTube</span>
                                                            ) : (
                                                                <span className="badge bg-primary rounded-pill"><i className="fas fa-hdd me-1"></i> Local</span>
                                                            )}
                                                        </div>
                                                        {isEditable && (
                                                            <div className="position-absolute top-0 end-0 p-2 z-3">
                                                                <button onClick={() => handleDeleteVideo(v.id)} className="btn theme-badge-bg btn-sm rounded-circle border theme-border shadow-sm"><i className="fas fa-trash text-danger"></i></button>
                                                            </div>
                                                        )}
                                                        <div className="position-absolute top-50 start-50 translate-middle">
                                                            <button
                                                                className="btn btn-primary rounded-circle p-3 shadow-lg"
                                                                onClick={() => handlePlayVideo(v)}
                                                            >
                                                                <i className="fas fa-play fa-lg"></i>
                                                            </button>
                                                        </div>
                                                        <div className="position-absolute bottom-0 start-0 p-2 w-100" style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.8))' }}>
                                                            <span className={`badge ${v.status === 'ready' ? 'bg-success' : 'bg-warning'} rounded-pill`}>
                                                                {v.status === 'ready' ? 'Ready' : 'Processing'}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="card-body">
                                                        <div className="d-flex justify-content-between align-items-center">
                                                            <h6 className="fw-bold mb-0 theme-text-main">{v.title}</h6>
                                                            {isEditable && (
                                                                <Link href={route('videos.engagement', v.id)} className="btn btn-link btn-sm p-0 text-decoration-none border-0">
                                                                    <i className="fas fa-chart-bar me-1"></i> Engagement
                                                                </Link>
                                                            )}
                                                        </div>
                                                        <p className="small text-muted mb-0 text-truncate">{v.description || 'No description'}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <SessionAttendancePanel
                show={showScannerModal}
                session={session}
                onClose={() => setShowScannerModal(false)}
            />

            {/* Material Upload Modal */}
            {showMaterialModal && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content border theme-border rounded-4 shadow-lg theme-card">
                            <form onSubmit={handleMaterialUpload}>
                                <div className="modal-header border-0 pb-0">
                                    <h5 className="modal-title fw-bold theme-text-main">Upload Lesson Material</h5>
                                    <button type="button" className="btn-close theme-text-main opacity-50" onClick={() => setShowMaterialModal(false)}></button>
                                </div>
                                <div className="modal-body py-4">
                                    <div className="mb-3">
                                        <label className="form-label fw-bold small text-uppercase text-muted">Select File</label>
                                        <input
                                            type="file"
                                            className={`form-control theme-badge-bg theme-text-main theme-border ${materialForm.errors.material ? 'is-invalid' : ''}`}
                                            onChange={e => materialForm.setData('material', e.target.files[0])}
                                            required
                                        />
                                        {materialForm.errors.material && <div className="invalid-feedback">{materialForm.errors.material}</div>}
                                        <small className="text-muted mt-1 d-block">PDF, Word, Excel, Images (max 20MB)</small>
                                    </div>
                                </div>
                                <div className="modal-footer border-0">
                                    <button type="button" className="btn theme-badge-bg theme-text-main border theme-border rounded-pill px-4" onClick={() => setShowMaterialModal(false)}>Cancel</button>
                                    <button type="submit" className="btn btn-primary rounded-pill px-4" disabled={materialForm.processing}>
                                        {materialForm.processing ? 'Uploading...' : 'Upload Now'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Video Upload Modal */}
            {showVideoModal && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content border theme-border rounded-4 shadow-lg theme-card">
                            <form onSubmit={handleVideoUpload}>
                                <div className="modal-header border-0 pb-0">
                                    <h5 className="modal-title fw-bold theme-text-main">Add Session Video</h5>
                                    <button type="button" className="btn-close theme-text-main opacity-50" onClick={() => setShowVideoModal(false)}></button>
                                </div>
                                <div className="modal-body py-4">
                                    <div className="mb-4 d-flex justify-content-center">
                                        <div className="btn-group btn-group-sm rounded-pill overflow-hidden border theme-border shadow-sm">
                                            <button
                                                type="button"
                                                className={`btn px-4 ${videoForm.data.provider === 'local' ? 'btn-primary' : 'theme-badge-bg theme-text-main'}`}
                                                onClick={() => videoForm.setData('provider', 'local')}
                                            >
                                                <i className="fas fa-upload me-2"></i> Local Upload
                                            </button>
                                            <button
                                                type="button"
                                                className={`btn px-4 ${videoForm.data.provider === 'youtube' ? 'btn-primary' : 'theme-badge-bg theme-text-main'}`}
                                                onClick={() => videoForm.setData('provider', 'youtube')}
                                            >
                                                <i className="fab fa-youtube me-2"></i> YouTube Link
                                            </button>
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-bold small text-uppercase text-muted">Title</label>
                                        <input
                                            key={`title-${videoForm.data.provider}`}
                                            type="text"
                                            className={`form-control theme-badge-bg theme-text-main theme-border ${videoForm.errors.title ? 'is-invalid' : ''}`}
                                            value={videoForm.data.title || ''}
                                            onChange={e => videoForm.setData('title', e.target.value)}
                                            required
                                        />
                                        {videoForm.errors.title && <div className="invalid-feedback">{videoForm.errors.title}</div>}
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label fw-bold small text-uppercase text-muted">Description (Optional)</label>
                                        <textarea
                                            key={`desc-${videoForm.data.provider}`}
                                            className="form-control theme-badge-bg theme-text-main theme-border"
                                            value={videoForm.data.description || ''}
                                            onChange={e => videoForm.setData('description', e.target.value)}
                                            rows="2"
                                        ></textarea>
                                    </div>

                                    {videoForm.data.provider === 'local' ? (
                                        <div className="mb-3">
                                            <label className="form-label fw-bold small text-uppercase text-muted">Video File</label>
                                            <input
                                                type="file"
                                                className={`form-control theme-badge-bg theme-text-main theme-border ${videoForm.errors.video ? 'is-invalid' : ''}`}
                                                onChange={e => videoForm.setData('video', e.target.files[0])}
                                                accept="video/*"
                                                required
                                            />
                                            {videoForm.errors.video && <div className="invalid-feedback">{videoForm.errors.video}</div>}
                                            <small className="text-muted mt-1 d-block">MP4, MOV, AVI (max 1GB)</small>
                                        </div>
                                    ) : (
                                        <div className="mb-3">
                                            <label className="form-label fw-bold small text-uppercase text-muted">YouTube Video Link</label>
                                            <input
                                                key="youtube-url-input"
                                                type="url"
                                                className={`form-control theme-badge-bg theme-text-main theme-border ${videoForm.errors.youtube_url ? 'is-invalid' : ''}`}
                                                value={videoForm.data.youtube_url || ''}
                                                onChange={e => videoForm.setData('youtube_url', e.target.value)}
                                                placeholder="https://www.youtube.com/watch?v=..."
                                                required
                                            />
                                            {videoForm.errors.youtube_url && <div className="invalid-feedback">{videoForm.errors.youtube_url}</div>}
                                            <small className="text-muted mt-1 d-block">Paste the full YouTube URL (Watch or Embed)</small>
                                        </div>
                                    )}
                                </div>
                                <div className="modal-footer border-0">
                                    <button type="button" className="btn theme-badge-bg theme-text-main border theme-border rounded-pill px-4" onClick={() => setShowVideoModal(false)}>Cancel</button>
                                    <button type="submit" className="btn btn-primary rounded-pill px-4" disabled={videoForm.processing}>
                                        {videoForm.processing ? 'Saving...' : (videoForm.data.provider === 'local' ? 'Start Upload' : 'Add Recording')}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
    
            {/* Clone Quiz Modal */}
            {showCloneModal && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 1050, backdropFilter: 'blur(4px)' }}>
                    <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                        <div className="modal-content border theme-border rounded-4 shadow-lg theme-card">
                            <div className="modal-header border-0 pb-0 pt-4 px-4">
                                <h5 className="modal-title fw-bold theme-text-main">Clone from Existing Quiz</h5>
                                <button type="button" className="btn-close theme-text-main opacity-50" onClick={() => setShowCloneModal(false)}></button>
                            </div>
                            <div className="modal-body py-4 px-4">
                                <div className="mb-4">
                                    <label className="form-label fw-bold small text-uppercase text-muted">Search Quizzes</label>
                                    <div className="input-group">
                                        <input
                                            type="text"
                                            className="form-control rounded-start-pill theme-badge-bg theme-text-main theme-border"
                                            placeholder="Search by title..."
                                            value={searchQuery}
                                            onChange={e => setSearchQuery(e.target.value)}
                                            onKeyPress={e => e.key === 'Enter' && fetchClonableQuizzes(searchQuery)}
                                        />
                                        <button
                                            className="btn btn-primary rounded-end-pill px-4"
                                            onClick={() => fetchClonableQuizzes(searchQuery)}
                                        >
                                            <i className="fas fa-search"></i>
                                        </button>
                                    </div>
                                    <small className="text-muted mt-2 d-block">Searching through your quizzes and public quizzes.</small>
                                </div>
    
                                <div className="list-group list-group-flush border rounded-4 overflow-hidden theme-border">
                                    {clonableQuizzes.length > 0 ? clonableQuizzes.map(q => (
                                        <div key={q.quiz_id} className="list-group-item d-flex justify-content-between align-items-center py-3 theme-card theme-border">
                                            <div className="flex-grow-1">
                                                <h6 className="fw-bold mb-0 theme-text-main">{q.title}</h6>
                                                <p className="small text-muted mb-0">
                                                    {q.session?.group?.group_name || 'N/A'} - {q.session?.topic || 'N/A'}
                                                    {q.is_public && <span className="ms-2 badge bg-info-subtle text-info border border-info-subtle">Public</span>}
                                                </p>
                                            </div>
                                            <button
                                                className="btn btn-sm btn-outline-primary rounded-pill px-3 fw-bold"
                                                onClick={() => handleClone(q.quiz_id)}
                                                disabled={cloning}
                                            >
                                                <i className="fas fa-clone me-1"></i> {cloning ? 'Cloning...' : 'Clone'}
                                            </button>
                                        </div>
                                    )) : (
                                        <div className="p-5 text-center text-muted">
                                            <i className="fas fa-search fa-3x mb-3 opacity-25"></i>
                                            <p>No quizzes found. Try a different search term.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="modal-footer border-0 pb-4 px-4">
                                <button type="button" className="btn theme-badge-bg theme-text-main border theme-border rounded-pill px-4" onClick={() => setShowCloneModal(false)}>Cancel</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
    
            {playingVideo && (
                <div className="modal-v3-overlay">
                    <div className="modal-v3-content">
                        <div className="d-flex justify-content-end mb-2">
                            <button type="button" className="btn-close btn-close-white" onClick={() => setPlayingVideo(null)}></button>
                        </div>
                        <div className="rounded-4 overflow-hidden bg-black shadow-lg border border-white border-opacity-10">
                            <SecureVideoPlayer
                                videoId={playingVideo.id}
                                videoUrl={playingVideo.stream_url}
                                provider={playingVideo.provider}
                                user={auth.user}
                            />
                        </div>
                    </div>
                </div>
            )}

            <style dangerouslySetInnerHTML={{
                __html: `
                @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&display=swap');
                
                :root {
                    --bg-main: #f8fafc;
                    --text-main: #1e293b;
                    --card-bg: #ffffff;
                    --border-color: #e2e8f0;
                    --badge-bg: #f1f5f9;
                }

                [data-bs-theme='dark'] {
                    --bg-main: #0f172a;
                    --text-main: #f1f5f9;
                    --card-bg: #1e293b;
                    --border-color: #334155;
                    --badge-bg: #2d3748;
                }

                .theme-card { background-color: var(--card-bg) !important; color: var(--text-main) !important; }
                .theme-text-main { color: var(--text-main) !important; }
                .theme-border { border-color: var(--border-color) !important; }
                .theme-badge-bg { background-color: var(--badge-bg) !important; }
                
                .text-rtl { direction: rtl; font-family: 'Tajawal', sans-serif; }
                .hover-lift { transition: transform 0.2s; }
                .hover-lift:hover { transform: translateY(-2px); }
                .transition { transition: all 0.3s ease; }
                .hover-shadow:hover { box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important; }
                .border-dashed { border-style: dashed!important; }

                .modal-v3-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.85);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 2000;
                    backdrop-filter: blur(8px);
                }
                .modal-v3-content {
                    width: 90%;
                    max-width: 1000px;
                }
                `
            }} />
        </AuthenticatedLayout>
    );
}
