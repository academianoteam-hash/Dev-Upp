import React, { useState, useEffect } from 'react';
import { Head, Link, usePage, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import axios from 'axios';

export default function Index({ groups, students }) {
    const { auth } = usePage().props;
    const [ratings, setRatings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ total: 0, page: 1, limit: 15 });
    const [filters, setFilters] = useState({
        group_id: '',
        student_id: '',
        type: ''
    });

    const fetchRatings = async (page = 1) => {
        setLoading(true);
        try {
            const response = await axios.get(route('ratings.fetch'), {
                params: { ...filters, page }
            });
            setRatings(response.data.ratings);
            setStats({
                total: response.data.total,
                page: response.data.page,
                limit: response.data.limit
            });
        } catch (error) {
            console.error('Error fetching ratings:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRatings();
    }, [filters]);

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleDelete = (id) => {
        if (confirm('هل أنت متأكد من حذف هذا التقييم؟')) {
            router.delete(route('ratings.destroy', id), {
                onSuccess: () => fetchRatings(stats.page)
            });
        }
    };

    const [editingRating, setEditingRating] = useState(null);
    const [editForm, setEditForm] = useState({
        rating_value: 0,
        comments: '',
        rating_type: ''
    });

    const handleEdit = async (id) => {
        try {
            const response = await axios.get(route('ratings.edit', id));
            if (response.data.success) {
                const rating = response.data.rating;
                setEditingRating(rating);
                setEditForm({
                    rating_value: rating.rating_value,
                    comments: rating.comments || '',
                    rating_type: rating.rating_type
                });
                const modal = new bootstrap.Modal(document.getElementById('editRatingModal'));
                modal.show();
            }
        } catch (error) {
            console.error('Error fetching rating details:', error);
            alert('Error fetching rating details');
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.put(route('ratings.update', editingRating.rating_id), editForm);
            if (response.data.success) {
                const modal = bootstrap.Modal.getInstance(document.getElementById('editRatingModal'));
                modal.hide();
                fetchRatings(stats.page);
            }
        } catch (error) {
            console.error('Error updating rating:', error);
            alert('Update failed');
        }
    };

    const getRatingBadge = (type) => {
        switch (type) {
            case 'session': return <span className="badge bg-info-subtle text-info">Session / حصة</span>;
            case 'assignment': return <span className="badge bg-warning-subtle text-warning">Assignment / واجب</span>;
            case 'monthly': return <span className="badge bg-primary-subtle text-primary">Monthly / شهري</span>;
            default: return <span className="badge bg-secondary-subtle text-secondary">{type}</span>;
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Ratings Management - Dev up academy" />

            <div className="container-fluid py-4">
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold text-dark">
                        <i className="fas fa-star text-warning me-2"></i>
                        Ratings Management / تقييمات الطلاب
                    </h1>
                </div>

                {/* Filters */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                    <div className="card-body p-4">
                        <div className="row g-3">
                            <div className="col-md-4">
                                <label className="form-label small fw-bold">Group / المجموعة</label>
                                <select
                                    name="group_id"
                                    className="form-select rounded-3 shadow-none border-light bg-light"
                                    value={filters.group_id}
                                    onChange={handleFilterChange}
                                >
                                    <option value="">All Groups / كل المجموعات</option>
                                    {groups.map(g => (
                                        <option key={g.group_id} value={g.group_id}>{g.group_display_name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-md-4">
                                <label className="form-label small fw-bold">Student / الطالب</label>
                                <select
                                    name="student_id"
                                    className="form-select rounded-3 shadow-none border-light bg-light"
                                    value={filters.student_id}
                                    onChange={handleFilterChange}
                                >
                                    <option value="">All Students / كل الطلاب</option>
                                    {students.map(s => (
                                        <option key={s.student_id} value={s.student_id}>{s.student_name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-md-4">
                                <label className="form-label small fw-bold">Rating Type / نوع التقييم</label>
                                <select
                                    name="type"
                                    className="form-select rounded-3 shadow-none border-light bg-light"
                                    value={filters.type}
                                    onChange={handleFilterChange}
                                >
                                    <option value="">All Types / كل الأنواع</option>
                                    <option value="session">Session / حصة</option>
                                    <option value="assignment">Assignment / واجب</option>
                                    <option value="monthly">Monthly / شهري</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Results Card */}
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <div className="card-header bg-white py-3 px-4 border-bottom d-flex align-items-center justify-content-between">
                        <h5 className="mb-0 fw-bold">Ratings Log / سجل التقييمات</h5>
                        <div className="badge bg-light text-dark rounded-pill px-3 py-2 border">
                            Total: {stats.total}
                        </div>
                    </div>
                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-light">
                                    <tr className="text-rtl">
                                        <th className="px-4 py-3 border-0">Student / الطالب</th>
                                        <th className="py-3 border-0">Course / الكورس</th>
                                        <th className="py-3 border-0 text-center">Score / التقييم</th>
                                        <th className="py-3 border-0">Type / النوع</th>
                                        <th className="py-3 border-0">Rated By / بواسطة</th>
                                        <th className="py-3 border-0">Date / التاريخ</th>
                                        <th className="px-4 py-3 border-0 text-end">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loading ? (
                                        <tr>
                                            <td colSpan="7" className="text-center py-5">
                                                <div className="spinner-border spinner-border-sm text-primary me-2"></div>
                                                Loading ratings...
                                            </td>
                                        </tr>
                                    ) : ratings.length > 0 ? (
                                        ratings.map((rating) => (
                                            <tr key={rating.rating_id}>
                                                <td className="px-4 py-3">
                                                    <div className="fw-bold text-dark">{rating.student_name}</div>
                                                    <div className="small text-muted">{rating.group_name}</div>
                                                </td>
                                                <td className="py-3">
                                                    <div className="small fw-medium">{rating.full_course_name}</div>
                                                    {rating.session_name && <div className="extra-small text-muted">{rating.session_name}</div>}
                                                </td>
                                                <td className="py-3 text-center">
                                                    <div className="d-flex align-items-center justify-content-center gap-1">
                                                        {[...Array(5)].map((_, i) => (
                                                            <i key={i} className={`fas fa-star small ${i < rating.rating_value ? 'text-warning' : 'text-light border-star'}`}></i>
                                                        ))}
                                                        <span className="ms-2 fw-bold text-dark">{rating.rating_value}/5</span>
                                                    </div>
                                                </td>
                                                <td className="py-3">{getRatingBadge(rating.rating_type)}</td>
                                                <td className="py-3 small">{rating.rated_by}</td>
                                                <td className="py-3 small text-muted">
                                                    {new Date(rating.rated_at).toLocaleDateString()}
                                                </td>
                                                <td className="px-4 py-3 text-end">
                                                    <div className="dropdown">
                                                        <button className="btn btn-sm btn-light rounded-circle shadow-none border" data-bs-toggle="dropdown">
                                                            <i className="fas fa-ellipsis-v"></i>
                                                        </button>
                                                        <ul className="dropdown-menu dropdown-menu-end shadow border-0 py-2">
                                                            <li><button className="dropdown-item py-2" onClick={() => handleEdit(rating.rating_id)}><i className="fas fa-edit me-2 text-primary"></i> Edit / تعديل</button></li>
                                                            <li><button className="dropdown-item text-danger py-2" onClick={() => handleDelete(rating.rating_id)}><i className="fas fa-trash-alt me-2"></i> Delete / حذف</button></li>
                                                        </ul>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="7" className="text-center py-5 text-muted">No ratings found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    {/* Pagination */}
                    {stats.total > stats.limit && (
                        <div className="card-footer bg-white py-3 px-4 border-top">
                            <div className="d-flex align-items-center justify-content-between">
                                <div className="small text-muted">
                                    Showing {(stats.page - 1) * stats.limit + 1} to {Math.min(stats.page * stats.limit, stats.total)} of {stats.total} entries
                                </div>
                                <div className="d-flex gap-2">
                                    <button
                                        className="btn btn-sm btn-outline-secondary rounded-pill px-3"
                                        disabled={stats.page === 1}
                                        onClick={() => fetchRatings(stats.page - 1)}
                                    >Previous</button>
                                    <button
                                        className="btn btn-sm btn-outline-secondary rounded-pill px-3"
                                        disabled={stats.page * stats.limit >= stats.total}
                                        onClick={() => fetchRatings(stats.page + 1)}
                                    >Next</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Edit Modal */}
            <div className="modal fade" id="editRatingModal" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content border-0 shadow rounded-4">
                        <div className="modal-header border-0 py-3 px-4">
                            <h5 className="modal-title fw-bold">Edit Rating / تعديل التقييم</h5>
                            <button type="button" className="btn-close shadow-none" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <form onSubmit={handleUpdate}>
                            <div className="modal-body px-4">
                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Rating Value (0-5) / قيمة التقييم</label>
                                    <input
                                        type="number"
                                        step="0.5"
                                        min="0"
                                        max="5"
                                        className="form-control rounded-3"
                                        value={editForm.rating_value}
                                        onChange={e => setEditForm({ ...editForm, rating_value: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Type / النوع</label>
                                    <select
                                        className="form-select rounded-3"
                                        value={editForm.rating_type}
                                        onChange={e => setEditForm({ ...editForm, rating_type: e.target.value })}
                                        required
                                    >
                                        <option value="session">Session / حصة</option>
                                        <option value="assignment">Assignment / واجب</option>
                                        <option value="monthly">Monthly / شهري</option>
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Comments / ملاحظات</label>
                                    <textarea
                                        className="form-control rounded-3"
                                        rows="3"
                                        value={editForm.comments}
                                        onChange={e => setEditForm({ ...editForm, comments: e.target.value })}
                                    ></textarea>
                                </div>
                            </div>
                            <div className="modal-footer border-0 px-4 pb-4">
                                <button type="button" className="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Cancel / إلغاء</button>
                                <button type="submit" className="btn btn-primary rounded-pill px-4 shadow-sm">Save Changes / حفظ التعديلات</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .extra-small { font-size: 0.7rem; }
                .text-rtl { direction: rtl; }
                .border-star { -webkit-text-stroke: 1px #dee2e6; color: transparent; }
                .table thead th { font-weight: 600; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.5px; }
            ` }} />
        </AuthenticatedLayout>
    );
}

