import React, { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import SecureVideoPlayer from '@/Components/SecureVideoPlayer';

export default function SessionMaterials({ materials, videos = [], session }) {
    const { auth } = usePage().props;
    const [playingVideo, setPlayingVideo] = useState(null);

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    };

    const getFileIcon = (fileName) => {
        if (!fileName) return 'fas fa-file';
        const ext = fileName.split('.').pop()?.toLowerCase();
        const icons = {
            pdf: 'fas fa-file-pdf text-danger',
            doc: 'fas fa-file-word text-primary',
            docx: 'fas fa-file-word text-primary',
            ppt: 'fas fa-file-powerpoint text-warning',
            pptx: 'fas fa-file-powerpoint text-warning',
            xls: 'fas fa-file-excel text-success',
            xlsx: 'fas fa-file-excel text-success',
            mp4: 'fas fa-file-video text-info',
            avi: 'fas fa-file-video text-info',
            mkv: 'fas fa-file-video text-info',
            jpg: 'fas fa-file-image text-success',
            jpeg: 'fas fa-file-image text-success',
            png: 'fas fa-file-image text-success',
            zip: 'fas fa-file-archive text-warning',
            rar: 'fas fa-file-archive text-warning',
        };
        return icons[ext] || 'fas fa-file text-secondary';
    };

    const getFileSize = (bytes) => {
        if (!bytes) return 'N/A';
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Session: ${session.topic}`} />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h1 className="h3 mb-1 fw-bold text-dark">
                            <i className="fas fa-book-open text-primary me-2"></i>
                            Session Materials & Videos
                        </h1>
                        <p className="text-muted mb-0">
                            {session.group.group_name} | {session.topic}
                        </p>
                    </div>
                    <Link href={route('student.materials.index')} className="btn btn-outline-secondary rounded-pill shadow-sm fw-bold px-3">
                        <i className="fas fa-arrow-left me-1"></i> All Sessions
                    </Link>
                </div>

                {/* Videos Section */}
                <div className="mb-5">
                    <h5 className="fw-bold mb-3 text-dark d-flex align-items-center">
                        <i className="fas fa-video text-primary me-2"></i> Session Recordings
                    </h5>

                    {videos.length === 0 ? (
                        <div className="card shadow-sm border-0 rounded-4">
                            <div className="card-body py-5 text-center text-muted">
                                <i className="fas fa-film fa-3x mb-3 opacity-25"></i>
                                <p className="mb-0">No video recordings are available for this session yet.</p>
                            </div>
                        </div>
                    ) : (
                        <div className="row g-4">
                            {videos.map(video => (
                                <div key={video.id} className="col-md-6 col-lg-4">
                                    <div className="card h-100 border-0 rounded-4 shadow-sm hover-shadow transition overflow-hidden">
                                        <div className="position-relative bg-dark" style={{ height: '200px' }}>
                                            {/* Beautiful play overlay */}
                                            <div className="position-absolute w-100 h-100 d-flex flex-column align-items-center justify-content-center bg-dark bg-opacity-50 transition"
                                                style={{ cursor: 'pointer' }}
                                                onClick={() => setPlayingVideo(video)}
                                            >
                                                <button className="btn btn-primary rounded-circle p-4 shadow-lg border-2 border-white d-flex align-items-center justify-content-center hover-scale transition">
                                                    <i className="fas fa-play fa-xl ps-1"></i>
                                                </button>
                                            </div>
                                            {/* Details badge */}
                                            <div className="position-absolute bottom-0 start-0 p-3 w-100 bg-gradient-dark pt-4">
                                                <span className="badge bg-primary bg-opacity-75 rounded-pill border border-light">
                                                    <i className="fas fa-play-circle me-1"></i> Watch Now
                                                </span>
                                            </div>
                                        </div>
                                        <div className="card-body p-4">
                                            <h5 className="fw-bold mb-2 text-dark">{video.title}</h5>
                                            <p className="small text-muted mb-0 line-clamp-2">
                                                {video.description || 'No description provided.'}
                                            </p>
                                        </div>
                                        <div className="card-footer bg-white border-0 p-4 pt-0 d-flex justify-content-between align-items-center">
                                            <small className="text-muted"><i className="far fa-clock me-1"></i> Added {formatDate(video.created_at)}</small>
                                            <button
                                                className="btn btn-sm btn-outline-primary rounded-pill px-3 fw-bold"
                                                onClick={() => setPlayingVideo(video)}
                                            >
                                                Play
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Materials List */}
                <div className="mb-4">
                    <h5 className="fw-bold mb-3 text-dark d-flex align-items-center">
                        <i className="fas fa-folder text-primary me-2"></i> Course Files
                    </h5>

                    <div className="card shadow-sm border-0 rounded-4">
                        <div className="card-body p-0">
                            {materials.length === 0 ? (
                                <div className="py-5 text-center text-muted">
                                    <i className="fas fa-file-alt fa-3x mb-3 opacity-25"></i>
                                    <p className="mb-0">No materials uploaded for this session yet.</p>
                                </div>
                            ) : (
                                <div className="list-group list-group-flush rounded-4 overflow-hidden">
                                    {materials.map(material => (
                                        <div key={material.id} className="list-group-item p-4 border-0 border-bottom">
                                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="rounded-3 bg-light p-3 border shadow-sm">
                                                        <i className={`${getFileIcon(material.original_name)} fa-2x`}></i>
                                                    </div>
                                                    <div>
                                                        <h6 className="fw-bold text-dark mb-1">{material.original_name}</h6>
                                                        <div className="small text-muted d-flex gap-3 flex-wrap">
                                                            <span><i className="fas fa-database me-1"></i>{getFileSize(material.size)}</span>
                                                            <span><i className="fas fa-calendar me-1"></i>{formatDate(material.created_at)}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div>
                                                    <a
                                                        href={route('sessions.materials.download', material.uuid)}
                                                        className="btn btn-primary rounded-pill fw-bold px-4 shadow-sm d-flex align-items-center"
                                                    >
                                                        <i className="fas fa-download me-2"></i>Download
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Video Player Modal */}
            {playingVideo && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.9)', zIndex: 1050 }}>
                    <div className="modal-dialog modal-xl modal-dialog-centered">
                        <div className="modal-content bg-transparent border-0 shadow-lg">
                            <div className="modal-header border-0 px-0 pb-3 pt-4 d-flex justify-content-between align-items-center">
                                <h4 className="modal-title fw-bold text-white text-shadow">{playingVideo.title}</h4>
                                <button
                                    type="button"
                                    className="btn btn-light rounded-circle shadow opacity-75 hover-opacity-100 transition"
                                    onClick={() => setPlayingVideo(null)}
                                    style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                >
                                    <i className="fas fa-times"></i>
                                </button>
                            </div>
                            <div className="modal-body p-0 rounded-4 overflow-hidden shadow-lg bg-black">
                                <div className="ratio ratio-16x9">
                                    <SecureVideoPlayer
                                        videoId={playingVideo.id}
                                        videoUrl={`/api/secure-video/${playingVideo.id}`}
                                        user={auth.user}
                                    />
                                </div>
                            </div>
                            {playingVideo.description && (
                                <div className="modal-footer border-0 px-0 pt-3 flex-column align-items-start text-white text-shadow">
                                    <p className="mb-0 fs-6 opacity-75">{playingVideo.description}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <style dangerouslySetInnerHTML={{
                __html: `
                .hover-shadow:hover { box-shadow: 0 1rem 3rem rgba(0,0,0,.175)!important; transform: translateY(-5px); }
                .hover-scale:hover { transform: scale(1.1); box-shadow: 0 0 20px rgba(0,123,255,0.5)!important; }
                .transition { transition: all 0.3s ease; }
                .bg-gradient-dark { background: linear-gradient(to top, rgba(0,0,0,0.8), transparent); }
                .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
                .text-shadow { text-shadow: 0 2px 4px rgba(0,0,0,0.5); }
                .hover-opacity-100:hover { opacity: 1 !important; transform: rotate(90deg); }
            `}} />
        </AuthenticatedLayout>
    );
}
