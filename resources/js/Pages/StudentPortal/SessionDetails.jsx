import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import StudentWiFiCheckIn from '@/Components/StudentWiFiCheckIn';
import dayjs from 'dayjs';
import axios from 'axios';
import SecureVideoPlayer from '@/Components/SecureVideoPlayer';

export default function SessionDetails({
    session,
    sessionDateTime,
    sessionEndDateTime,
    isPast,
    isToday,
    isUpcoming,
    attendance,
    rating,
    assignment,
    submission,
    quiz,
    quizAttempt,
    remainingAttempts,
    videos = []
}) {
    const { auth } = usePage().props;
    const [showScanner, setShowScanner] = useState(false);
    const [playingVideo, setPlayingVideo] = useState(null);
    const [processingAttendance, setProcessingAttendance] = useState(false);

    const handleMarkPresent = () => {
        if (confirm('Are you sure you want to mark yourself as present?')) {
            setProcessingAttendance(true);
            router.post(route('api.student.attendance.checkin', session.uuid ?? session.session_id), {}, {
                onSuccess: () => {
                    setProcessingAttendance(false);
                },
                onError: (errors) => {
                    setProcessingAttendance(false);
                    const msg = typeof errors === 'object' ? Object.values(errors)[0] : errors;
                    alert(msg || 'Error recording attendance');
                },
                onFinish: () => setProcessingAttendance(false)
            });
        }
    };

    const handlePlayVideo = async (video) => {
        try {
            const response = await axios.get(route('student.secure_video.url', video.id));
            setPlayingVideo({ ...video, stream_url: response.data.url });
        } catch (error) {
            console.error("Error fetching secure video url", error);
            alert("You do not have permission to view this video or the session has expired.");
        }
    };

    const formattedDate = dayjs(sessionDateTime).format('dddd, MMMM D, YYYY');
    const startTime = dayjs(sessionDateTime).format('hh:mm A');
    const endTime = dayjs(sessionEndDateTime).format('hh:mm A');

    const getFileIcon = (fileName) => {
        const ext = fileName.split('.').pop().toLowerCase();
        switch (ext) {
            case 'pdf': return 'fa-file-pdf text-danger';
            case 'doc':
            case 'docx': return 'fa-file-word text-primary';
            case 'xls':
            case 'xlsx': return 'fa-file-excel text-success';
            case 'ppt':
            case 'pptx': return 'fa-file-powerpoint text-warning';
            case 'jpg':
            case 'jpeg':
            case 'png':
            case 'gif': return 'fa-file-image text-info';
            case 'mp4':
            case 'avi':
            case 'mov': return 'fa-file-video text-secondary';
            case 'zip':
            case 'rar':
            case '7z': return 'fa-file-archive text-muted';
            default: return 'fa-file text-muted';
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Session: ${session.topic || 'Training Session'} - Dev up academy`} />

            <div className="container py-5">
                {/* Navigation & Header */}
                <div className="mb-4 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                    <Link
                        href={route('student.my_sessions')}
                        className="btn btn-white shadow-sm rounded-pill px-3 px-md-4 py-2 text-decoration-none text-dark fw-bold border align-self-start"
                    >
                        <i className="fas fa-arrow-left me-2 text-primary"></i>
                        <span className="small-on-mobile">Back to My Sessions</span>
                    </Link>

                    {isToday && (
                        <div className="align-self-start align-self-md-auto">
                            <span className="badge bg-warning text-dark px-3 py-2 rounded-pill shadow-sm animate__animated animate__pulse animate__infinite">
                                <i className="fas fa-bolt me-1"></i> Happening Today
                            </span>
                        </div>
                    )}
                </div>

                {/* Session Identification Card */}
                <div className="card border-0 shadow-lg rounded-4 overflow-hidden mb-5">
                    <div className="card-header bg-primary bg-gradient p-0" style={{ height: '8px' }}></div>
                    <div className="card-body p-4 p-md-5">
                        <div className="row align-items-center">
                            <div className="col-lg-8">
                                <h1 className="display-5 fw-bold text-dark mb-3">
                                    {session.topic || 'Advanced Training Session'}
                                </h1>
                                <p className="lead text-muted mb-4">
                                    Explore the details, materials, and assignments for this session. Keep track of your progress and stay updated.
                                </p>

                                <div className="row g-4">
                                    <div className="col-sm-6">
                                        <div className="d-flex align-items-center">
                                            <div className="bg-light rounded-3 p-3 me-3 text-primary">
                                                <i className="fas fa-users-class fa-lg"></i>
                                            </div>
                                            <div>
                                                <div className="text-muted small fw-bold text-uppercase">Group</div>
                                                <div className="fw-bold text-dark">{session.group?.group_name}</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="d-flex align-items-center">
                                            <div className="bg-light rounded-3 p-3 me-3 text-purple" style={{ color: '#6f42c1' }}>
                                                <i className="fas fa-university fa-lg"></i>
                                            </div>
                                            <div>
                                                <div className="text-muted small fw-bold text-uppercase">Course</div>
                                                <div className="fw-bold text-dark">{session.group?.course?.course_name}</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="d-flex align-items-center">
                                            <div className="bg-light rounded-3 p-3 me-3 text-info">
                                                <i className="fas fa-user-tie fa-lg"></i>
                                            </div>
                                            <div>
                                                <div className="text-muted small fw-bold text-uppercase">Instructor</div>
                                                <div className="fw-bold text-dark">{session.group?.teacher?.teacher_name}</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="d-flex align-items-center">
                                            <div className="bg-light rounded-3 p-3 me-3 text-success">
                                                <i className="fas fa-clock fa-lg"></i>
                                            </div>
                                            <div>
                                                <div className="text-muted small fw-bold text-uppercase">Schedule</div>
                                                <div className="fw-bold text-dark">{startTime} - {endTime}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 d-none d-lg-block text-center border-start">
                                <div className="p-3">
                                    <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '100px', height: '100px' }}>
                                        <i className="fas fa-calendar-day fa-3x text-primary border-0"></i>
                                    </div>
                                    <h3 className="fw-bold text-dark mb-1">{dayjs(sessionDateTime).format('DD')}</h3>
                                    <p className="text-muted fw-bold text-uppercase mb-0 small">{dayjs(sessionDateTime).format('MMMM YYYY')}</p>
                                </div>
                            </div>
                        </div>

                        {session.notes && (
                            <div className="mt-5 p-4 bg-light rounded-4 border-start border-4 border-primary">
                                <h6 className="fw-bold text-dark mb-2"><i className="fas fa-sticky-note me-2 text-primary"></i> Session Notes:</h6>
                                <p className="mb-0 text-muted italic" style={{ whiteSpace: 'pre-line' }}>{session.notes}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Status Cards Row */}
                <div className="row g-4 mb-5">
                    {/* Attendance */}
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 text-center p-3 p-md-4 transition-hover overflow-hidden position-relative">
                            {(!attendance || attendance.status !== 'present') && !isPast && (
                                <div className="position-absolute top-0 start-0 w-100 h-100 bg-primary bg-opacity-10 d-flex flex-column align-items-center justify-content-center p-3 z-index-1">
                                    <div className="bg-white rounded-circle p-3 mb-3 text-primary shadow-sm">
                                        <i className="fas fa-wifi fa-2x pulse-animation"></i>
                                    </div>
                                    <h6 className="fw-bold text-dark mb-3">Ready for Check-in?</h6>
                                    {session.requires_proximity ? (
                                        <button onClick={() => setShowScanner(true)} className="btn btn-primary rounded-pill w-100 py-2 fw-bold shadow-sm">
                                            Register Attendance
                                        </button>
                                    ) : (
                                        <button onClick={handleMarkPresent} className="btn btn-success rounded-pill w-100 py-2 fw-bold shadow-sm" disabled={processingAttendance}>
                                            {processingAttendance ? 'Marking...' : 'Mark Present'}
                                        </button>
                                    )}
                                </div>
                            )}

                            <div className="bg-primary bg-opacity-10 text-primary rounded-pill d-inline-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '60px', height: '60px' }}>
                                <i className="fas fa-user-check fa-xl"></i>
                            </div>
                            <h6 className="fw-bold text-muted text-uppercase small mb-2">Attendance</h6>

                            {attendance ? (
                                <div className="z-index-2">
                                    <div className={`fs-5 fw-bold ${attendance.status === 'present' ? 'text-success' : 'text-danger'}`}>
                                        <i className={`fas ${attendance.status === 'present' ? 'fa-check-circle' : 'fa-times-circle'} me-1`}></i>
                                        {attendance.status === 'present' ? 'Present' : 'Absent'}
                                    </div>
                                    {attendance.recorded_at && (
                                        <div className="text-muted extra-small mt-1">At {dayjs(attendance.recorded_at).format('hh:mm A')}</div>
                                    )}
                                </div>
                            ) : (
                                <div className="text-warning fw-bold fs-5">
                                    <i className="fas fa-clock-rotate-left me-1"></i> Pending
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Rating */}
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 text-center p-4 transition-hover">
                            <div className="bg-warning bg-opacity-10 text-warning rounded-pill d-inline-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '60px', height: '60px' }}>
                                <i className="fas fa-star fa-xl"></i>
                            </div>
                            <h6 className="fw-bold text-muted text-uppercase small mb-2">Performance</h6>
                            {rating ? (
                                <div>
                                    <div className="fs-5 fw-bold text-dark">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <i key={i} className={`fas fa-star ${i < rating.rating_value ? 'text-warning' : 'text-light'} me-1 small`}></i>
                                        ))}
                                    </div>
                                    <div className="fw-bold mt-1">{rating.rating_value} / 5</div>
                                </div>
                            ) : (
                                <div className="text-muted fw-bold fs-5 italic">Not Rated</div>
                            )}
                        </div>
                    </div>

                    {/* Assignment */}
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 text-center p-4 transition-hover">
                            <div className="bg-info bg-opacity-10 text-info rounded-pill d-inline-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '60px', height: '60px' }}>
                                <i className="fas fa-tasks-alt fa-xl"></i>
                            </div>
                            <h6 className="fw-bold text-muted text-uppercase small mb-2">Assignment</h6>
                            {assignment ? (
                                submission ? (
                                    <div>
                                        <div className="text-success fw-bold fs-5">
                                            <i className="fas fa-check-circle me-1"></i> Submitted
                                        </div>
                                        {submission.score && (
                                            <div className="badge bg-success bg-opacity-10 text-success mt-1">Score: {submission.score}</div>
                                        )}
                                    </div>
                                ) : (
                                    <div>
                                        <div className="text-danger fw-bold fs-5">Missing</div>
                                        <Link
                                            href={route('student.submit_assignment', assignment.uuid ?? assignment.assignment_id)}
                                            className="btn btn-sm btn-outline-primary rounded-pill mt-2 px-3"
                                        >
                                            Submit Now
                                        </Link>
                                    </div>
                                )
                            ) : (
                                <div className="text-muted fw-bold fs-5 italic">None</div>
                            )}
                        </div>
                    </div>

                    {/* Quiz */}
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 text-center p-4 transition-hover">
                            <div className="bg-success bg-opacity-10 text-success rounded-pill d-inline-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '60px', height: '60px' }}>
                                <i className="fas fa-bolt-lightning fa-xl"></i>
                            </div>
                            <h6 className="fw-bold text-muted text-uppercase small mb-2">Quiz</h6>
                            {quiz ? (
                                quizAttempt ? (
                                    <div>
                                        <div className="text-primary fw-bold fs-5">Completed</div>
                                        {quizAttempt.score !== null && (
                                            <div className="badge bg-primary bg-opacity-10 text-primary mt-1">Grade: {quizAttempt.score}%</div>
                                        )}
                                    </div>
                                ) : (
                                    remainingAttempts > 0 && !isUpcoming ? (
                                        <div>
                                            <div className="text-info fw-bold fs-5">{remainingAttempts} Attempts Left</div>
                                            <Link
                                                href={route('student.take_quiz', quiz.uuid ?? quiz.quiz_id)}
                                                className="btn btn-sm btn-primary rounded-pill mt-2 px-3 shadow-sm"
                                            >
                                                Start Quiz
                                            </Link>
                                        </div>
                                    ) : (
                                        <div className="text-muted fw-bold fs-5 italic">Locked</div>
                                    )
                                )
                            ) : (
                                <div className="text-muted fw-bold fs-5 italic">None</div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Materials Section */}
                <div className="row">
                    <div className="col-12">
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div className="card-header bg-white py-3 px-4 d-flex align-items-center justify-content-between border-bottom">
                                <h5 className="card-title mb-0 fw-bold text-dark">
                                    <i className="fas fa-folder-open text-primary me-2"></i> Session Materials
                                </h5>
                                <span className="badge bg-light text-dark border rounded-pill px-3 py-1 fw-bold">
                                    {session.materials?.length || 0} Files
                                </span>
                            </div>
                            <div className="card-body p-0">
                                {session.materials && session.materials.length > 0 ? (
                                    <div className="list-group list-group-flush">
                                        {session.materials.map((material) => (
                                            <div key={material.material_id} className="list-group-item list-group-item-action p-4 border-bottom-0 border-start-0 border-end-0">
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div className="d-flex align-items-center">
                                                        <div className="bg-light rounded-3 p-3 me-4 position-relative">
                                                            <i className={`fas ${getFileIcon(material.file_name)} fa-2x`}></i>
                                                        </div>
                                                        <div>
                                                            <h6 className="fw-bold text-dark mb-1">{material.file_name}</h6>
                                                            <div className="text-muted small d-flex flex-wrap gap-3">
                                                                <span><i className="far fa-calendar-alt me-1"></i> Uploaded: {dayjs(material.created_at).format('MMM D, YYYY')}</span>
                                                                {material.uploader && (
                                                                    <span><i className="far fa-user me-1"></i> By: {material.uploader.name}</span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="d-flex gap-2">
                                                        <a
                                                            href={route('student.sessions.materials', session.uuid ?? session.session_id)}
                                                            className="btn btn-primary rounded-pill px-4 fw-bold shadow-sm"
                                                        >
                                                            <i className="fas fa-download me-2"></i> Download
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="p-5 text-center">
                                        <div className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '120px', height: '120px' }}>
                                            <i className="fas fa-file-excel fa-4x text-muted opacity-25"></i>
                                        </div>
                                        <h4 className="fw-bold text-dark mb-2">No Materials Yet</h4>
                                        <p className="text-muted mx-auto" style={{ maxWidth: '300px' }}>
                                            Your instructor hasn't uploaded any documents or resources for this session yet. Check back later!
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recordings Section */}
                <div className="row mt-5">
                    <div className="col-12">
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div className="card-header bg-white py-3 px-4 d-flex align-items-center justify-content-between border-bottom">
                                <h5 className="card-title mb-0 fw-bold text-dark">
                                    <i className="fas fa-video text-primary me-2"></i> Session Recordings
                                </h5>
                                <span className="badge bg-light text-dark border rounded-pill px-3 py-1 fw-bold">
                                    {videos.length} Videos
                                </span>
                            </div>
                            <div className="card-body p-4">
                                {videos.length > 0 ? (
                                    <div className="row g-4">
                                        {videos.map((video) => (
                                            <div key={video.id} className="col-md-6 col-lg-4">
                                                <div className="card h-100 border rounded-4 overflow-hidden shadow-sm hover-shadow transition theme-card">
                                                    <div className="position-relative bg-dark" style={{ height: '180px' }}>
                                                        {video.thumbnail_url ? (
                                                            <img 
                                                                src={video.provider === 'youtube' ? video.thumbnail_url : `/storage/${video.thumbnail_url}`} 
                                                                className="w-100 h-100 object-fit-cover opacity-75"
                                                                alt={video.title}
                                                            />
                                                        ) : (
                                                            <div className="w-100 h-100 d-flex align-items-center justify-content-center text-white-50">
                                                                <i className="fas fa-video fa-3x"></i>
                                                            </div>
                                                        )}
                                                        <div className="position-absolute top-0 start-0 p-2">
                                                            {video.provider === 'youtube' ? (
                                                                <span className="badge bg-danger rounded-pill"><i className="fab fa-youtube me-1"></i> YouTube</span>
                                                            ) : (
                                                                <span className="badge bg-primary rounded-pill"><i className="fas fa-hdd me-1"></i> Local</span>
                                                            )}
                                                        </div>
                                                        <div className="position-absolute top-50 start-50 translate-middle">
                                                            <button
                                                                className="btn btn-primary rounded-circle p-3 shadow-lg"
                                                                onClick={() => handlePlayVideo(video)}
                                                            >
                                                                <i className="fas fa-play fa-lg"></i>
                                                            </button>
                                                        </div>
                                                        <div className="position-absolute bottom-0 start-0 w-100 p-0" style={{ height: '6px', background: 'rgba(255,255,255,0.2)' }}>
                                                            <div 
                                                                className={`h-100 shadow-sm ${video.watched_percentage >= 100 ? 'bg-success' : 'bg-primary'}`} 
                                                                style={{ width: `${video.watched_percentage}%`, transition: 'width 1s ease-in-out' }}
                                                            ></div>
                                                        </div>
                                                    </div>
                                                    <div className="card-body p-3">
                                                        <h6 className="fw-bold text-dark mb-1">{video.title}</h6>
                                                        <div className="d-flex justify-content-between align-items-center mb-0">
                                                            <span className="small text-muted">{video.watched_percentage}% Completed</span>
                                                            {video.watched_percentage >= 100 && (
                                                                <span className="text-success small fw-bold"><i className="fas fa-check-circle me-1"></i> Finished</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="p-5 text-center">
                                        <div className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '100px', height: '100px' }}>
                                            <i className="fas fa-video-slash fa-3x text-muted opacity-25"></i>
                                        </div>
                                        <h5 className="fw-bold text-dark mb-2">No Recordings Available</h5>
                                        <p className="text-muted mb-0">No video recordings have been added for this session yet.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Video Player Modal */}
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
                                user={auth.user}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* WiFi Check-In Layer */}
            {session && showScanner && (
                <StudentWiFiCheckIn
                    session={session}
                    show={showScanner}
                    onClose={() => setShowScanner(false)}
                    onAttendanceRecorded={() => {
                        // Refresh view to show updated attendance state
                        setShowScanner(false);
                        router.reload({ only: ['attendance'] });
                    }}
                />
            )}

            <style>{`
                .transition-hover {
                    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease;
                    cursor: default;
                }
                .transition-hover:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 1rem 3rem rgba(0,0,0,.15)!important;
                }
                .bg-gradient {
                    background: linear-gradient(90deg, #4e73df, #6f42c1) !important;
                }
                .text-purple { color: #6f42c1; }
                .italic { font-style: italic; }
                .extra-small { font-size: 0.75rem; }
                .pulse-animation {
                    animation: pulse-primary 2s infinite;
                }
                @keyframes pulse-primary {
                    0% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(1.1); opacity: 0.7; }
                    100% { transform: scale(1); opacity: 1; }
                }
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
                .hover-shadow:hover {
                    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
                }
                @media (max-width: 767.98px) {
                    .display-5 { font-size: 1.75rem !important; }
                    .container.py-5 { padding-top: 1.5rem !important; padding-bottom: 1.5rem !important; }
                    .card-body.p-4.p-md-5 { padding: 1.25rem !important; }
                    .small-on-mobile { font-size: 0.85rem; }
                }
            `}</style>
        </AuthenticatedLayout>
    );
}
