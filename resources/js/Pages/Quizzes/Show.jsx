import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function QuizShow({ quiz }) {
    const { auth } = usePage().props;
    const userRole = auth.user.role_id;
    const isTeacher = auth.user.teacher !== null;
    const isOwner = isTeacher && quiz.session?.group?.teacher_id === auth.user.teacher?.teacher_id;
    const canEdit = userRole === 1 || (userRole === 2 && isOwner);

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Quiz Details - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 theme-card">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 theme-text-main fw-bold">
                        <i className="fas fa-file-alt text-primary me-2"></i>
                        Quiz Details
                    </h1>
                    <div className="d-flex gap-2">
                        {canEdit && (
                            <Link href={route('quizzes.create', { session_id: quiz.session_id })} className="btn theme-badge-bg theme-text-main border theme-border shadow-sm rounded-pill fw-bold px-3">
                                <i className="fas fa-plus me-1"></i> Add New Quiz
                            </Link>
                        )}
                        <Link href={route('sessions.show', quiz.session?.uuid ?? quiz.session_id)} className="btn theme-badge-bg theme-text-main border theme-border shadow-sm rounded-pill fw-bold px-3">
                            <i className="fas fa-arrow-left me-1"></i> Back to Session
                        </Link>
                    </div>
                </div>

                {/* Quiz Overview Card */}
                <div className="card shadow-sm border theme-border rounded-4 mb-4 theme-card">
                    <div className="card-body p-4 theme-card rounded-4">
                        <h3 className="fw-bold theme-text-main mb-3">{quiz.title}</h3>
                        <p className="lead mb-2 text-muted">
                            <i className="fas fa-chalkboard text-secondary me-2"></i>
                            Session: <span className="fw-medium theme-text-main">{quiz.session?.topic || 'N/A'}</span>
                            <span className="ms-2">({quiz.session?.group?.group_name || 'N/A'})</span>
                        </p>
                        <div className="d-flex flex-wrap gap-4 mt-3">
                            <div>
                                <strong className="text-muted d-block small text-uppercase">Time Limit</strong>
                                <span className="fs-6 fw-medium theme-text-main"><i className="fas fa-clock text-info me-1"></i>{quiz.time_limit ? `${quiz.time_limit} minutes` : 'No limit'}</span>
                            </div>
                            <div>
                                <strong className="text-muted d-block small text-uppercase">Status</strong>
                                <span className={`badge ${quiz.is_active ? 'bg-success' : 'bg-secondary'} rounded-pill px-3 py-1`}>
                                    {quiz.is_active ? 'Active' : 'Inactive'}
                                </span>
                            </div>
                            <div>
                                <strong className="text-muted d-block small text-uppercase">Created At</strong>
                                <span className="fs-6 fw-medium theme-text-main"><i className="fas fa-calendar-alt text-secondary me-1"></i>{formatDate(quiz.created_at)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Questions List */}
                <div className="card shadow-sm border theme-border rounded-4 theme-card">
                    <div className="card-header theme-card py-3 border-bottom theme-border d-flex justify-content-between align-items-center">
                        <h5 className="mb-0 fw-bold theme-text-main">
                            <i className="fas fa-list-ol text-primary me-2"></i>
                            Questions <span className="badge bg-primary rounded-pill ms-2">{quiz.questions ? quiz.questions.length : 0}</span>
                        </h5>
                        {canEdit && (
                            <Link href={route('quizzes.edit', quiz.uuid ?? quiz.quiz_id)} className="btn btn-sm btn-primary rounded-pill fw-bold px-3 shadow-sm">
                                <i className="fas fa-edit me-1"></i> Edit Quiz & Questions
                            </Link>
                        )}
                    </div>
                    <div className="card-body p-4 theme-badge-bg rounded-bottom-4">
                        {(!quiz.questions || quiz.questions.length === 0) ? (
                            <div className="alert alert-info border-0 shadow-sm d-flex align-items-center theme-badge-bg">
                                <i className="fas fa-info-circle fs-4 me-3 text-info"></i>
                                <div className="theme-text-main">No questions added to this quiz yet.</div>
                            </div>
                        ) : (
                            <div className="table-responsive theme-card rounded-3 shadow-sm border theme-border">
                                <table className="table table-hover mb-0 align-middle theme-card">
                                    <thead className="theme-badge-bg text-muted small text-uppercase border-bottom theme-border">
                                        <tr>
                                            <th className="px-4 py-3 theme-text-main" style={{ width: '40%' }}>Question</th>
                                            <th className="px-4 py-3 theme-text-main" style={{ width: '30%' }}>Options</th>
                                            <th className="px-4 py-3 theme-text-main" style={{ width: '30%' }}>Correct Answer(s)</th>
                                        </tr>
                                    </thead>
                                    <tbody className="border-top-0">
                                        {quiz.questions.map((question, index) => (
                                            <tr key={question.question_id} className="theme-border">
                                                <td className="px-4 py-3 border-bottom theme-border">
                                                    <div className="fw-bold theme-text-main mb-1">
                                                        <span className="text-primary me-1">Q{index + 1}:</span> {question.question_text}
                                                    </div>
                                                    <div className="d-flex align-items-center gap-2 mt-2">
                                                        <span className="badge bg-primary-subtle text-primary border border-primary-subtle fw-medium px-2 py-1">
                                                            {question.question_type === 'multiple_choice' ? 'Multiple Choice' :
                                                                question.question_type === 'single_choice' ? 'Single Choice' :
                                                                    question.question_type === 'true_false' ? 'True/False' : 'Unknown'}
                                                        </span>
                                                        <span className="badge theme-badge-bg theme-text-main border theme-border fw-medium px-2 py-1">
                                                            {question.points} Points
                                                        </span>
                                                    </div>
                                                    {question.image_path && (
                                                        <div className="mt-2">
                                                            <img
                                                                src={`/laravel/public/${question.image_path}`}
                                                                alt="Question context"
                                                                className="img-thumbnail theme-badge-bg theme-border"
                                                                style={{ maxHeight: '80px', objectFit: 'contain' }}
                                                            />
                                                        </div>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 border-bottom theme-border">
                                                    {['multiple_choice', 'single_choice'].includes(question.question_type) ? (
                                                        <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                                                            {question.options && question.options.map((option) => (
                                                                <li key={option.option_id} className="d-flex align-items-center">
                                                                    <span className="badge theme-badge-bg theme-text-main border theme-border me-2 py-2 px-3 fw-normal text-start w-100" style={{ whiteSpace: 'normal', fontWeight: option.is_correct ? '600' : '400' }}>
                                                                        {option.option_text}
                                                                    </span>
                                                                    {option.is_correct && (
                                                                        <i className="fas fa-check-circle text-success fs-5" title="Correct"></i>
                                                                    )}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    ) : question.question_type === 'true_false' ? (
                                                        <div>
                                                            <span className="badge bg-info me-1 py-2 px-3">True</span>
                                                            <span className="badge bg-warning py-2 px-3 text-dark">False</span>
                                                        </div>
                                                    ) : null}
                                                </td>
                                                <td className="px-4 py-3 border-bottom theme-border">
                                                    {['multiple_choice', 'single_choice'].includes(question.question_type) ? (
                                                        <div className="d-flex flex-column gap-1">
                                                            {question.options && question.options.filter(o => o.is_correct).map((correctOption) => (
                                                                <div key={correctOption.option_id} className="fw-medium text-success d-flex align-items-center">
                                                                    <i className="fas fa-check me-2"></i>
                                                                    {correctOption.option_text}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    ) : question.question_type === 'true_false' ? (
                                                        <span className="fw-medium text-primary">
                                                            {question.correct_answer === 'true' ? 'True' : 'False'}
                                                        </span>
                                                    ) : null}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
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
                
                .table-hover tbody tr:hover td { background-color: rgba(0, 0, 0, 0.025); }
                [data-bs-theme='dark'] .table-hover tbody tr:hover td { background-color: rgba(255, 255, 255, 0.05); }
                `
            }} />
        </AuthenticatedLayout>
    );
}
