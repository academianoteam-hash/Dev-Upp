import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function QuizAttemptsIndex({ groups, quizzes, attempts, students, selectedGroup, selectedQuiz, selectedStudent, filters }) {
    const { auth } = usePage().props;
    const isAdmin = auth.user.role_id === 1;

    const [form, setForm] = useState({
        group_id: filters?.group_id || '',
        quiz_id: filters?.quiz_id || '',
        student_id: filters?.student_id || '',
        status: filters?.status || '',
        start_date: filters?.start_date || '',
        end_date: filters?.end_date || '',
    });

    const handleFilterChange = (key, value) => {
        const updated = { ...form, [key]: value };
        if (key === 'group_id') {
            updated.quiz_id = '';
            updated.student_id = '';
        }
        setForm(updated);
        router.get(route('quiz.attempts.index'), updated, { preserveState: true, replace: true });
    };

    const resetFilters = () => {
        router.get(route('quiz.attempts.index'));
    };

    const deleteAttempt = (attemptId) => {
        if (window.confirm('هل أنت متأكد من حذف هذه المحاولة؟')) {
            router.delete(route('quiz.attempts.destroy', attemptId), { preserveScroll: true });
        }
    };

    const formatDateTime = (dt) => {
        if (!dt) return 'N/A';
        return new Date(dt).toLocaleString('en-GB', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
    };

    const getDurationMinutes = (start, end) => {
        if (!start || !end) return null;
        return Math.round((new Date(end) - new Date(start)) / 60000);
    };

    const statusMap = {
        in_progress: { label: 'قيد التنفيذ', color: 'warning' },
        completed: { label: 'مكتمل', color: 'info' },
        graded: { label: 'تم التصحيح', color: 'success' },
    };

    const hasFilters = form.group_id || form.quiz_id || form.student_id;

    return (
        <AuthenticatedLayout>
            <Head title="محاولات الكويزات - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 text-gray-800 fw-bold">
                        <i className="fas fa-tasks text-primary me-2"></i>
                        محاولات حل الكويزات
                    </h1>
                    <a href={route('reports.quizzes')} className="btn btn-outline-secondary shadow-sm rounded-pill fw-bold px-3">
                        <i className="fas fa-chart-bar me-1"></i> التقارير الإحصائية
                    </a>
                </div>

                {/* Filter Card */}
                <div className="card shadow-sm border-0 rounded-4 mb-4">
                    <div className="card-header bg-white py-3 border-bottom">
                        <h5 className="mb-0 fw-bold text-dark"><i className="fas fa-filter text-primary me-2"></i>تصفية المحاولات</h5>
                    </div>
                    <div className="card-body p-4">
                        <div className="row g-3">
                            <div className="col-md-3">
                                <label className="form-label fw-bold small text-muted">الجروبات</label>
                                <select
                                    className="form-select"
                                    value={form.group_id}
                                    onChange={e => handleFilterChange('group_id', e.target.value)}
                                >
                                    <option value="">جميع الجروبات</option>
                                    {groups && groups.map(g => (
                                        <option key={g.group_id} value={g.group_id}>{g.group_name}</option>
                                    ))}
                                </select>
                            </div>

                            {quizzes && quizzes.length > 0 && (
                                <div className="col-md-3">
                                    <label className="form-label fw-bold small text-muted">الكويزات</label>
                                    <select
                                        className="form-select"
                                        value={form.quiz_id}
                                        onChange={e => handleFilterChange('quiz_id', e.target.value)}
                                    >
                                        <option value="">جميع الكويزات</option>
                                        {quizzes.map(q => (
                                            <option key={q.quiz_id} value={q.quiz_id}>{q.title}</option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div className="col-md-3">
                                <label className="form-label fw-bold small text-muted">الطالب</label>
                                <select
                                    className="form-select"
                                    value={form.student_id}
                                    onChange={e => handleFilterChange('student_id', e.target.value)}
                                >
                                    <option value="">جميع الطلاب</option>
                                    {students && students.map(s => (
                                        <option key={s.student_id} value={s.student_id}>
                                            {s.user?.name || 'غير معروف'} (ID: {s.student_id})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-2">
                                <label className="form-label fw-bold small text-muted">الحالة</label>
                                <select
                                    className="form-select"
                                    value={form.status}
                                    onChange={e => handleFilterChange('status', e.target.value)}
                                >
                                    <option value="">جميع الحالات</option>
                                    <option value="in_progress">قيد التنفيذ</option>
                                    <option value="completed">مكتمل</option>
                                    <option value="graded">تم التصحيح</option>
                                </select>
                            </div>

                            <div className="col-md-2">
                                <label className="form-label fw-bold small text-muted">من تاريخ</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={form.start_date}
                                    onChange={e => handleFilterChange('start_date', e.target.value)}
                                />
                            </div>

                            <div className="col-md-2">
                                <label className="form-label fw-bold small text-muted">إلى تاريخ</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={form.end_date}
                                    onChange={e => handleFilterChange('end_date', e.target.value)}
                                />
                            </div>

                            <div className="col-md-12">
                                <button onClick={resetFilters} className="btn btn-outline-secondary rounded-pill px-4">
                                    <i className="fas fa-redo me-1"></i> إعادة تعيين
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Breadcrumb if filtered */}
                {hasFilters && (
                    <nav aria-label="breadcrumb" className="mb-3">
                        <ol className="breadcrumb bg-white shadow-sm border-0 rounded-4 px-4 py-3">
                            <li className="breadcrumb-item">
                                <a href={route('quiz.attempts.index')} className="text-decoration-none">الرئيسية</a>
                            </li>
                            {selectedGroup && (
                                <li className="breadcrumb-item">
                                    <a href={route('quiz.attempts.index', { group_id: form.group_id })} className="text-decoration-none">
                                        {selectedGroup.group_name}
                                    </a>
                                </li>
                            )}
                            {selectedQuiz && (
                                <li className="breadcrumb-item">
                                    <a href={route('quiz.attempts.index', { group_id: form.group_id, quiz_id: form.quiz_id })} className="text-decoration-none">
                                        {selectedQuiz.title}
                                    </a>
                                </li>
                            )}
                            {selectedStudent && (
                                <li className="breadcrumb-item active">
                                    {selectedStudent.user?.name || 'الطالب'}
                                </li>
                            )}
                        </ol>
                    </nav>
                )}

                {/* Attempts Table */}
                {!attempts || attempts.data.length === 0 ? (
                    <div className="alert alert-info border-0 shadow-sm rounded-4 d-flex align-items-center">
                        <i className="fas fa-info-circle fs-4 me-3 text-info"></i>
                        <div className="fw-medium">لا توجد محاولات كويزات</div>
                    </div>
                ) : (
                    <div className="card shadow-sm border-0 rounded-4">
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-hover mb-0 align-middle">
                                    <thead className="table-light text-muted small text-uppercase">
                                        <tr>
                                            <th className="px-4 py-3">#</th>
                                            <th className="px-4 py-3">الطالب</th>
                                            <th className="px-4 py-3">الكويز</th>
                                            <th className="px-4 py-3">الجروب</th>
                                            <th className="px-4 py-3">الوقت</th>
                                            <th className="px-4 py-3">الدرجة</th>
                                            <th className="px-4 py-3">الحالة</th>
                                            <th className="px-4 py-3">الإجراءات</th>
                                        </tr>
                                    </thead>
                                    <tbody className="border-top-0">
                                        {attempts.data.map(attempt => {
                                            const status = statusMap[attempt.status] || { label: 'غير معروف', color: 'secondary' };
                                            const duration = getDurationMinutes(attempt.start_time, attempt.end_time);

                                            return (
                                                <tr key={attempt.attempt_id}>
                                                    <td className="px-4 py-3 text-muted small fw-medium">{attempt.attempt_id}</td>
                                                    <td className="px-4 py-3">
                                                        <a
                                                            href={route('quiz.attempts.index', { ...form, student_id: attempt.student_id })}
                                                            className="text-decoration-none"
                                                        >
                                                            <div className="fw-bold text-dark">{attempt.student?.user?.name || 'غير معروف'}</div>
                                                            <small className="text-muted">ID: {attempt.student_id}</small>
                                                        </a>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <a
                                                            href={route('quiz.attempts.index', { group_id: form.group_id, quiz_id: attempt.quiz_id })}
                                                            className="text-decoration-none fw-bold text-dark"
                                                        >
                                                            {attempt.quiz?.title}
                                                        </a>
                                                        {attempt.quiz?.description && (
                                                            <div className="text-muted small">{attempt.quiz.description.substring(0, 50)}{attempt.quiz.description.length > 50 ? '...' : ''}</div>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        {attempt.quiz?.session?.group ? (
                                                            <a
                                                                href={route('quiz.attempts.index', { group_id: attempt.quiz.session.group.group_id })}
                                                                className="text-decoration-none fw-medium text-primary"
                                                            >
                                                                {attempt.quiz.session.group.group_name}
                                                            </a>
                                                        ) : (
                                                            <span className="text-muted">غير محدد</span>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <small className="d-block text-muted"><strong>البدء:</strong> {formatDateTime(attempt.start_time)}</small>
                                                        {attempt.end_time && (
                                                            <>
                                                                <small className="d-block text-muted"><strong>الانتهاء:</strong> {formatDateTime(attempt.end_time)}</small>
                                                                {duration !== null && (
                                                                    <small className="d-block"><strong>المدة:</strong> {duration} دقيقة</small>
                                                                )}
                                                            </>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3" style={{ minWidth: '130px' }}>
                                                        {attempt.score !== null && attempt.score !== undefined ? (
                                                            <div>
                                                                <div className="progress rounded-pill" style={{ height: '22px' }}>
                                                                    <div
                                                                        className={`progress-bar fw-bold ${attempt.score >= 50 ? 'bg-success' : 'bg-danger'}`}
                                                                        role="progressbar"
                                                                        style={{ width: `${attempt.score}%` }}
                                                                    >
                                                                        {attempt.score}%
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <span className="badge bg-secondary">لم يتم التصحيح</span>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <span className={`badge bg-${status.color} rounded-pill px-3 py-1`}>
                                                            {status.label}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="d-flex gap-1">
                                                            <Link
                                                                href={route('quiz.attempts.show', attempt.uuid ?? attempt.attempt_id)}
                                                                className="btn btn-sm btn-outline-primary"
                                                                title="عرض التفاصيل"
                                                            >
                                                                <i className="fas fa-eye"></i>
                                                            </Link>
                                                            <Link
                                                                href={route('quiz.attempts.student.attempt', { studentId: attempt.student_id, attemptId: attempt.attempt_id })}
                                                                className="btn btn-sm btn-outline-info"
                                                                title="عرض حل الطالب"
                                                            >
                                                                <i className="fas fa-file-alt"></i>
                                                            </Link>
                                                            {isAdmin && (
                                                                <button
                                                                    className="btn btn-sm btn-outline-danger"
                                                                    onClick={() => deleteAttempt(attempt.attempt_id)}
                                                                    title="حذف"
                                                                >
                                                                    <i className="fas fa-trash"></i>
                                                                </button>
                                                            )}
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Pagination */}
                        {attempts.last_page > 1 && (
                            <div className="card-footer bg-white border-top-0 d-flex justify-content-center py-3">
                                <nav aria-label="Page navigation">
                                    <ul className="pagination mb-0">
                                        {attempts.links.map((link, i) => (
                                            <li key={i} className={`page-item ${!link.url ? 'disabled' : ''} ${link.active ? 'active' : ''}`}>
                                                <button
                                                    className="page-link"
                                                    onClick={() => link.url && router.get(link.url)}
                                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                                ></button>
                                            </li>
                                        ))}
                                    </ul>
                                </nav>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
