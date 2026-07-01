import React, { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import axios from 'axios';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function TeachersIndex() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);

    const fetchTeachers = async (currentPage = 1, searchQuery = search) => {
        setLoading(true);
        try {
            const response = await axios.get(route('teachers.fetch'), {
                params: { page: currentPage, search: searchQuery }
            });
            setData(response.data.teachers);
            setTotalRecords(response.data.total);
            setTotalPages(Math.ceil(response.data.total / response.data.limit));
            setPage(currentPage);
        } catch (error) {
            console.error('Error fetching teachers:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const debounce = setTimeout(() => fetchTeachers(1, search), 300);
        return () => clearTimeout(debounce);
    }, [search]);

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            fetchTeachers(newPage, search);
        }
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this teacher? This action will also remove their user account and profile.')) {
            router.delete(route('teachers.destroy', id), {
                onSuccess: () => fetchTeachers(page, search)
            });
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Teachers Directory" />

            <div className="container-fluid py-4 min-vh-100">
                <div className="row mb-4 align-items-center g-3">
                    <div className="col-md-6">
                        <h2 className="fw-bold text-primary mb-0">👨‍🏫 Teachers Directory</h2>
                        <p className="text-muted mb-0 opacity-75">Manage teaching staff, profiles, and performance</p>
                    </div>
                    <div className="col-md-6 text-md-end">
                        <Link href={route('teachers.create')} className="btn btn-primary px-4 py-2 rounded-pill shadow-sm fw-bold">
                            <i className="fas fa-plus-circle me-2"></i> Add New Teacher
                        </Link>
                    </div>
                </div>

                <div className="card shadow-sm rounded-4 border-0 overflow-hidden theme-card">
                    <div className="card-header theme-card-header p-4 border-bottom d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                        <h5 className="fw-bold mb-0">
                            Teaching Staff <span className="badge bg-primary rounded-pill ms-2">{totalRecords}</span>
                        </h5>

                        <div className="d-flex align-items-center theme-input rounded-pill px-3 py-2 border w-100" style={{ maxWidth: '400px' }}>
                            <i className="fas fa-search text-muted me-2"></i>
                            <input
                                type="text"
                                className="form-control border-0 bg-transparent shadow-none p-0 text-inherit"
                                placeholder="Search by name or email..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            {search && (
                                <button className="btn btn-link text-muted p-0" onClick={() => setSearch('')}>
                                    <i className="fas fa-times"></i>
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="card-body p-0 theme-card-body">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="theme-thead small text-uppercase fw-bold">
                                    <tr>
                                        <th className="px-4 py-3">Instructor</th>
                                        <th className="px-4 py-3">Contact</th>
                                        <th className="px-4 py-3 text-center">Groups</th>
                                        <th className="px-4 py-3">Hire Date</th>
                                        <th className="px-4 py-3 text-end">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loading ? (
                                        <tr>
                                            <td colSpan="5" className="text-center py-5">
                                                <div className="spinner-border text-primary" role="status">
                                                    <span className="visually-hidden">Loading...</span>
                                                </div>
                                                <div className="mt-2 text-muted fw-bold small">Updating records...</div>
                                            </td>
                                        </tr>
                                    ) : data.length > 0 ? (
                                        data.map(teacher => (
                                            <tr key={teacher.teacher_id} className="theme-tr">
                                                <td className="px-4 py-3">
                                                    <div className="d-flex align-items-center">
                                                        <div className="avatar me-3 bg-primary-subtle text-primary rounded-circle d-flex align-items-center justify-content-center fw-bold shadow-sm" style={{ width: '45px', height: '45px', fontSize: '1.2rem', border: '2px solid var(--card-bg)' }}>
                                                            {teacher.teacher_name?.charAt(0) || <i className="fas fa-user-tie"></i>}
                                                        </div>
                                                        <div>
                                                            <div className="fw-bold theme-text-main">{teacher.teacher_name}</div>
                                                            <div className="small text-muted opacity-75">TID-{teacher.teacher_id}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="small fw-medium theme-text-main">{teacher.email || 'No email'}</div>
                                                    <div className="small text-muted opacity-75">Official Email</div>
                                                </td>
                                                <td className="px-4 py-3 text-center">
                                                    <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2 border border-primary border-opacity-25">
                                                        {teacher.group_count} Active Units
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-muted small fw-medium">
                                                    {teacher.hire_date ? new Date(teacher.hire_date).toLocaleDateString() : 'N/A'}
                                                </td>
                                                <td className="px-4 py-3 text-end">
                                                    <div className="d-flex justify-content-end gap-2">
                                                        <Link 
                                                            href={route('teachers.show', teacher.teacher_id)} 
                                                            className="btn btn-sm btn-outline-info rounded-circle d-inline-flex align-items-center justify-content-center shadow-sm" 
                                                            style={{ width: '32px', height: '32px' }} 
                                                            title="View Profile"
                                                        >
                                                            <i className="fas fa-eye small"></i>
                                                        </Link>
                                                        <Link 
                                                            href={route('teachers.edit', teacher.teacher_id)} 
                                                            className="btn btn-sm btn-outline-primary rounded-circle d-inline-flex align-items-center justify-content-center shadow-sm" 
                                                            style={{ width: '32px', height: '32px' }} 
                                                            title="Edit Details"
                                                        >
                                                            <i className="fas fa-pen small"></i>
                                                        </Link>
                                                        <button 
                                                            onClick={() => handleDelete(teacher.teacher_id)}
                                                            className="btn btn-sm btn-outline-danger rounded-circle d-inline-flex align-items-center justify-content-center shadow-sm" 
                                                            style={{ width: '32px', height: '32px' }} 
                                                            title="Delete Teacher"
                                                        >
                                                            <i className="fas fa-trash-alt small"></i>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="text-center py-5 text-muted">
                                                <div className="fs-1 mb-3">🔍</div>
                                                <h5 className="fw-bold theme-text-main">No teachers found</h5>
                                                <p className="small">Try adjusting your search criteria</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="card-footer theme-card-footer p-4 d-flex justify-content-between align-items-center border-top">
                            <span className="text-muted small fw-medium">
                                Showing <span className="fw-bold theme-text-main">{(page - 1) * 10 + 1}</span> to <span className="fw-bold theme-text-main">{Math.min(page * 10, totalRecords)}</span> of <span className="fw-bold theme-text-main">{totalRecords}</span> teachers
                            </span>
                            <nav aria-label="Page navigation">
                                <ul className="pagination pagination-sm mb-0 shadow-sm align-items-center">
                                    <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                                        <button className="page-link rounded-start-pill px-3 theme-page-link" onClick={() => handlePageChange(page - 1)}>
                                            <i className="fas fa-chevron-left small"></i>
                                        </button>
                                    </li>
                                    {[...Array(totalPages)].map((_, index) => {
                                        const pageNum = index + 1;
                                        if (pageNum === 1 || pageNum === totalPages || Math.abs(page - pageNum) <= 1) {
                                            return (
                                                <li key={pageNum} className={`page-item ${page === pageNum ? 'active' : ''}`}>
                                                    <button
                                                        className={`page-link theme-page-link ${page === pageNum ? 'active' : ''}`}
                                                        onClick={() => handlePageChange(pageNum)}
                                                    >
                                                        {pageNum}
                                                    </button>
                                                </li>
                                            );
                                        } else if (Math.abs(page - pageNum) === 2) {
                                            return <li key={pageNum} className="page-item disabled"><span className="page-link border-0 bg-transparent text-muted">...</span></li>;
                                        }
                                        return null;
                                    })}
                                    <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                                        <button className="page-link rounded-end-pill px-3 theme-page-link" onClick={() => handlePageChange(page + 1)}>
                                            <i className="fas fa-chevron-right small"></i>
                                        </button>
                                    </li>
                                </ul>
                            </nav>
                        </div>
                    )}
                </div>
            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
                .theme-card { background-color: var(--card-bg) !important; color: var(--text-main) !important; }
                .theme-card-header { background-color: var(--card-bg) !important; border-bottom: 1px solid var(--border-color) !important; }
                .theme-card-body { background-color: var(--card-bg) !important; }
                .theme-card-footer { background-color: var(--card-bg) !important; border-top: 1px solid var(--border-color) !important; }
                .theme-input { background-color: var(--bg-main) !important; border: 1px solid var(--border-color) !important; }
                .theme-thead { background-color: var(--bg-main) !important; color: var(--text-muted) !important; }
                .theme-tr { border-bottom: 1px solid var(--border-color) !important; }
                .theme-text-main { color: var(--text-main) !important; }
                .text-inherit { color: inherit !important; }
                .theme-page-link { background-color: var(--card-bg) !important; border-color: var(--border-color) !important; color: var(--text-muted) !important; }
                .theme-page-link.active { background-color: var(--app-primary-color) !important; color: white !important; border-color: var(--app-primary-color) !important; }
                
                .btn-primary { background: linear-gradient(135deg, var(--bs-primary) 0%, #6610f2 100%); border: none; transition: transform 0.2s; }
                .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 4px 10px rgba(13, 110, 253, 0.3); }
                .table-hover tbody tr:hover { background-color: rgba(13, 110, 253, 0.05) !important; transition: all 0.2s ease; }
                .avatar { transition: transform 0.2s; }
                tr:hover .avatar { transform: scale(1.1); }
            `}} />
        </AuthenticatedLayout>
    );
}
