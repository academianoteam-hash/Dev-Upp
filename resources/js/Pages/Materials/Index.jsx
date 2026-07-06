import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function MaterialsIndex({ materials, sort: currentSort }) {
    const [sort, setSort] = useState(currentSort || 'latest');

    const handleSortChange = (newSort) => {
        setSort(newSort);
        router.get(route('student.materials.index'), { sort: newSort }, { preserveState: true });
    };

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

    const allMaterials = materials?.data ?? materials ?? [];

    return (
        <AuthenticatedLayout>
            <Head title="My Materials - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold text-dark">
                        <i className="fas fa-folder-open text-primary me-2"></i>
                        My Materials
                    </h1>
                    <Link href={route('student.dashboard')} className="btn btn-outline-secondary rounded-pill shadow-sm fw-bold px-3">
                        <i className="fas fa-arrow-left me-1"></i> Dashboard
                    </Link>
                </div>

                {/* Sort & Filter Bar */}
                <div className="card shadow-sm border-0 rounded-4 mb-4">
                    <div className="card-body py-3 px-4">
                        <div className="d-flex align-items-center gap-3 flex-wrap">
                            <span className="text-muted fw-semibold small">Sort by:</span>
                            {[
                                { key: 'latest', label: 'Latest', icon: 'fas fa-clock' },
                                { key: 'oldest', label: 'Oldest', icon: 'fas fa-history' },
                                { key: 'name', label: 'Name', icon: 'fas fa-sort-alpha-down' },
                            ].map(({ key, label, icon }) => (
                                <button
                                    key={key}
                                    className={`btn btn-sm rounded-pill px-3 ${sort === key ? 'btn-primary' : 'btn-outline-secondary'}`}
                                    onClick={() => handleSortChange(key)}
                                >
                                    <i className={`${icon} me-1`}></i>{label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Materials Grid */}
                {allMaterials.length === 0 ? (
                    <div className="d-flex flex-column align-items-center justify-content-center py-5 text-center">
                        <i className="fas fa-folder-open fa-4x text-muted mb-4"></i>
                        <h4 className="text-muted fw-bold">No Materials Available</h4>
                        <p className="text-muted">No materials have been uploaded for your groups yet.</p>
                    </div>
                ) : (
                    <div className="row g-4">
                        {allMaterials.map(material => (
                            <div key={material.id} className="col-md-6 col-xl-4">
                                <div className="card h-100 border-0 rounded-4 shadow-sm material-card"
                                    style={{ transition: 'all 0.3s ease' }}>
                                    <div className="card-body p-4 d-flex flex-column">
                                        <div className="d-flex align-items-start gap-3 mb-3">
                                            <div className="rounded-3 bg-light p-3">
                                                <i className={`${getFileIcon(material.original_name)} fa-2x`}></i>
                                            </div>
                                            <div className="flex-grow-1 overflow-hidden">
                                                <h6 className="fw-bold text-dark mb-1 text-truncate" title={material.original_name}>
                                                    {material.original_name || material.title || 'Untitled'}
                                                </h6>
                                                <div className="text-muted small">
                                                    {material.session?.group?.group_name && (
                                                        <span className="d-block">
                                                            <i className="fas fa-users me-1"></i>
                                                            {material.session.group.group_name}
                                                        </span>
                                                    )}
                                                    {material.session?.topic && (
                                                        <span className="d-block text-truncate" title={material.session.topic}>
                                                            <i className="fas fa-chalkboard me-1"></i>
                                                            {material.session.topic}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="d-flex align-items-center gap-2 mb-3 flex-wrap">
                                            {material.file_size && (
                                                <span className="badge bg-secondary-subtle text-secondary-emphasis small">
                                                    <i className="fas fa-database me-1"></i>{getFileSize(material.file_size)}
                                                </span>
                                            )}
                                            <span className="badge bg-info-subtle text-info-emphasis small">
                                                <i className="fas fa-calendar me-1"></i>{formatDate(material.created_at)}
                                            </span>
                                            {material.uploader?.name && (
                                                <span className="badge bg-light text-dark small border">
                                                    <i className="fas fa-user me-1"></i>{material.uploader.name}
                                                </span>
                                            )}
                                        </div>

                                        {material.description && (
                                            <p className="text-muted small mb-3">
                                                {material.description.substring(0, 100)}
                                                {material.description.length > 100 ? '...' : ''}
                                            </p>
                                        )}

                                        <div className="mt-auto d-grid">
                                            <a
                                                href={route('sessions.materials.download', material.uuid)}
                                                className="btn btn-primary rounded-pill fw-bold shadow-sm"
                                            >
                                                <i className="fas fa-download me-2"></i>Download / View
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {materials?.last_page > 1 && (
                    <div className="d-flex justify-content-center mt-4">
                        <nav>
                            <ul className="pagination">
                                {materials.links.map((link, i) => (
                                    <li key={i} className={`page-item ${!link.url ? 'disabled' : ''} ${link.active ? 'active' : ''}`}>
                                        <button
                                            className="page-link"
                                            onClick={() => link.url && router.get(link.url)}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                )}
            </div>

            <style>{`
                .material-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 8px 30px rgba(0,0,0,0.12) !important;
                }
            `}</style>
        </AuthenticatedLayout>
    );
}
