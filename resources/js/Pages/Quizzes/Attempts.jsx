import React from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function QuizAttempts({ quiz, attempts }) {
    const { auth } = usePage().props;
    const isAdmin = auth.user.role_id === 1;

    const formatDateTime = (dt) => {
        if (!dt) return 'N/A';
        return new Date(dt).toLocaleString('en-GB', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
    };

    const getDuration = (start, end) => {
        if (!start || !end) return null;
        return Math.round((new Date(end) - new Date(start)) / 60000);
    };

    const statusMap = {
        in_progress: { label: 'قيد التنفيذ', color: 'warning' },
        completed: { label: 'مكتمل', color: 'info' },
        graded: { label: 'تم التصحيح', color: 'success' },
    };

    return (
        <AuthenticatedLayout>
            <Head title={`محاولات: ${quiz.title} - Dev up academy`} />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h1 className="h3 mb-1 fw-bold text-dark">
                            <i className="fas fa-tasks text-primary me-2"></i>
                            محاولات الكويز
                        </h1>
                        <p className="text-muted mb-0 fw-medium">{quiz.title}</p>
                    </div>
                    <div className="d-flex gap-2">
                        <Link href={route('quizzes.show', quiz.uuid ?? quiz.quiz_id)} className="btn btn-outline-secondary rounded-pill shadow-sm fw-bold px-3">
                            <i className="fas fa-arrow-left me-1"></i> رجوع للكويز
                        </Link>
                        <Link href={route('quiz.attempts.index', { quiz_id: quiz.quiz_id })} className="btn btn-outline-primary rounded-pill shadow-sm fw-bold px-3">
                            <i className="fas fa-external-link-alt me-1"></i> عرض شامل
                        </Link>
                    </div>
                </div>

                {/* Quiz Info Banner */}
                <div className="card shadow-sm border-0 rounded-4 mb-4" style={{ borderLeft: '4px solid #0d6efd' }}>
                    <div className="card-body p-4 d-flex flex-wrap gap-4 align-items-center">
                        <div>
                            <span className="text-muted small fw-bold text-uppercase d-block mb-1">الجروب</span>
                            <span className="fw-bold">{quiz.session?.group?.group_name ?? 'N/A'}</span>
                        </div>
                        <div>
                            <span className="text-muted small fw-bold text-uppercase d-block mb-1">الحصة</span>
                            <span className="fw-bold">{quiz.session?.topic ?? quiz.session?.date ?? 'N/A'}</span>
                        </div>
                        <div>
                            <span className="text-muted small fw-bold text-uppercase d-block mb-1">إجمالي المحاولات</span>
                            <span className="fw-bold text-primary">{attempts?.total ?? 0}</span>
                        </div>
                    </div>
                </div>

                {!attempts || attempts.data.length === 0 ? (
                    <div className="alert alert-info border-0 shadow-sm rounded-4 d-flex align-items-center">
                        <i className="fas fa-info-circle fs-4 me-3 text-info"></i>
                        <div>لا توجد محاولات لهذا الكويز حتى الآن</div>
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
                                            <th className="px-4 py-3">وقت البدء</th>
                                            <th className="px-4 py-3">المدة</th>
                                            <th className="px-4 py-3">الدرجة</th>
                                            <th className="px-4 py-3">الحالة</th>
                                            <th className="px-4 py-3">الإجراءات</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {attempts.data.map((attempt, i) => {
                                            const status = statusMap[attempt.status] || { label: 'غير معروف', color: 'secondary' };
                                            const duration = getDuration(attempt.start_time, attempt.end_time);

                                            return (
                                                <tr key={attempt.attempt_id}>
                                                    <td className="px-4 py-3 text-muted small fw-medium">{attempt.attempt_id}</td>
                                                    <td className="px-4 py-3">
                                                        <div className="fw-bold text-dark">{attempt.student?.user?.name || 'غير معروف'}</div>
                                                        <small className="text-muted">ID: {attempt.student_id}</small>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <small>{formatDateTime(attempt.start_time)}</small>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        {duration !== null
                                                            ? <span className="badge bg-light text-dark rounded-pill border px-3">{duration} دقيقة</span>
                                                            : <span className="text-muted">-</span>
                                                        }
                                                    </td>
                                                    <td className="px-4 py-3" style={{ minWidth: '130px' }}>
                                                        {attempt.score !== null && attempt.score !== undefined ? (
                                                            <div className="progress rounded-pill" style={{ height: '22px' }}>
                                                                <div
                                                                    className={`progress-bar fw-bold ${attempt.score >= 50 ? 'bg-success' : 'bg-danger'}`}
                                                                    style={{ width: `${attempt.score}%` }}
                                                                >
                                                                    {attempt.score}%
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <span className="badge bg-secondary">لم يتم التصحيح</span>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <span className={`badge bg-${status.color} rounded-pill px-3`}>{status.label}</span>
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
                                                                title="حل الطالب"
                                                            >
                                                                <i className="fas fa-file-alt"></i>
                                                            </Link>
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
                            <div className="card-footer bg-white d-flex justify-content-center py-3">
                                <nav>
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
