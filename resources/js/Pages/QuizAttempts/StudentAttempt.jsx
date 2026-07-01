import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function StudentAttempt({ student, attempt, totalQuestions, correctAnswers, wrongAnswers }) {
    const formatDateTime = (dt) => {
        if (!dt) return 'N/A';
        return new Date(dt).toLocaleString('en-GB', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
    };

    return (
        <AuthenticatedLayout>
            <Head title={`حل الطالب - ${student?.user?.name || ''}`} />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 text-gray-800 fw-bold">
                        <i className="fas fa-user-check text-primary me-2"></i>
                        حل الطالب: {student?.user?.name}
                    </h1>
                    <Link
                        href={route('quiz.attempts.index', { quiz_id: attempt.quiz_id, student_id: student.student_id })}
                        className="btn btn-outline-secondary rounded-pill shadow-sm fw-bold px-3"
                    >
                        <i className="fas fa-arrow-right me-1"></i> العودة
                    </Link>
                </div>

                {/* Summary Card */}
                <div className="card shadow-sm border-0 rounded-4 mb-4">
                    <div className="card-header bg-white py-3 border-bottom">
                        <h5 className="mb-0 fw-bold text-dark"><i className="fas fa-info-circle text-primary me-2"></i>ملخص المحاولة</h5>
                    </div>
                    <div className="card-body p-4">
                        <div className="row g-3 mb-4">
                            <div className="col-md-3">
                                <strong className="text-muted small d-block text-uppercase mb-1">الكويز</strong>
                                <span className="fw-bold text-dark">{attempt.quiz?.title}</span>
                            </div>
                            <div className="col-md-3">
                                <strong className="text-muted small d-block text-uppercase mb-1">الطالب</strong>
                                <span className="fw-bold text-dark">{student?.user?.name}</span>
                            </div>
                            <div className="col-md-3">
                                <strong className="text-muted small d-block text-uppercase mb-1">تاريخ البدء</strong>
                                <span className="fw-bold text-dark">{formatDateTime(attempt.start_time)}</span>
                            </div>
                            <div className="col-md-3">
                                <strong className="text-muted small d-block text-uppercase mb-1">الحالة</strong>
                                <span className={`badge rounded-pill px-3 py-1 ${attempt.status === 'graded' ? 'bg-success' : 'bg-warning'}`}>
                                    {attempt.status === 'graded' ? 'تم التصحيح' : 'قيد المراجعة'}
                                </span>
                            </div>
                        </div>

                        <div className="row g-3">
                            {[
                                { label: 'إجمالي الأسئلة', value: totalQuestions, color: 'light', textColor: 'dark', icon: 'fas fa-list' },
                                { label: 'إجابات صحيحة', value: correctAnswers, color: 'success', textColor: 'white', icon: 'fas fa-check' },
                                { label: 'إجابات خاطئة', value: wrongAnswers, color: 'danger', textColor: 'white', icon: 'fas fa-times' },
                                { label: 'الدرجة النهائية', value: `${attempt.score ?? 0}%`, color: 'primary', textColor: 'white', icon: 'fas fa-star' },
                            ].map((stat, i) => (
                                <div key={i} className="col-md-3">
                                    <div className={`card bg-${stat.color} border-0 shadow-sm rounded-4 text-${stat.textColor}`}>
                                        <div className="card-body text-center py-4">
                                            <i className={`${stat.icon} fs-3 mb-2 opacity-75`}></i>
                                            <h4 className="mb-1 fw-bold">{stat.value}</h4>
                                            <p className="mb-0 small opacity-75">{stat.label}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Student's Answers */}
                <div className="card shadow-sm border-0 rounded-4">
                    <div className="card-header bg-white py-3 border-bottom">
                        <h5 className="mb-0 fw-bold text-dark"><i className="fas fa-pen-alt text-primary me-2"></i>إجابات الطالب</h5>
                    </div>
                    <div className="card-body p-4 bg-light rounded-bottom-4">
                        {!attempt.answers || attempt.answers.length === 0 ? (
                            <div className="alert alert-info border-0 shadow-sm">
                                <i className="fas fa-info-circle me-2"></i> لا توجد إجابات مسجلة
                            </div>
                        ) : (
                            attempt.answers.map((answer, index) => {
                                const isCorrect = answer.is_correct === true;
                                const isWrong = answer.is_correct === false;

                                return (
                                    <div
                                        key={answer.answer_id || index}
                                        className={`card mb-3 border-0 rounded-4 shadow-sm overflow-hidden border-start border-4 ${isCorrect ? 'border-success' : 'border-danger'}`}
                                    >
                                        <div className="card-body bg-white p-4">
                                            <div className="d-flex justify-content-between align-items-start mb-3">
                                                <h6 className="card-title mb-0 fw-bold text-dark">
                                                    <span className="text-primary me-1 fs-6">سؤال {index + 1}:</span>
                                                    {answer.question?.question_text}
                                                </h6>
                                                <span className={`badge rounded-pill px-3 py-1 ms-3 flex-shrink-0 ${isCorrect ? 'bg-success' : isWrong ? 'bg-danger' : 'bg-secondary'}`}>
                                                    {isCorrect ? 'صح' : isWrong ? 'خطأ' : 'لم يُصحح'}
                                                </span>
                                            </div>

                                            {['multiple_choice', 'single_choice'].includes(answer.question?.question_type) && (
                                                <div className="mt-2">
                                                    <strong className="text-muted small text-uppercase d-block mb-2">الخيارات:</strong>
                                                    <div className="row g-2">
                                                        {answer.question?.options?.map(option => {
                                                            const isStudentChoice = answer.option_id === option.option_id;
                                                            const isOptionCorrect = option.is_correct;

                                                            return (
                                                                <div key={option.option_id} className="col-md-6">
                                                                    <div className={`d-flex align-items-center p-2 rounded-3 gap-2
                                                                        ${isOptionCorrect ? 'bg-success bg-opacity-10' : 'bg-light'}
                                                                        ${isStudentChoice && !isOptionCorrect ? 'bg-danger bg-opacity-10' : ''}`}
                                                                    >
                                                                        <input
                                                                            className="form-check-input mt-0 flex-shrink-0"
                                                                            type="radio"
                                                                            disabled
                                                                            checked={isStudentChoice}
                                                                            readOnly
                                                                        />
                                                                        <label className={`form-check-label mb-0 flex-grow-1
                                                                            ${isOptionCorrect ? 'text-success fw-bold' : ''}
                                                                            ${isStudentChoice && !isOptionCorrect ? 'text-danger fw-bold' : ''}`}
                                                                        >
                                                                            {option.option_text}
                                                                            {isOptionCorrect && <span className="badge bg-success ms-2 fw-normal">الإجابة الصحيحة</span>}
                                                                            {isStudentChoice && !isOptionCorrect && <span className="badge bg-danger ms-2 fw-normal">إجابة الطالب</span>}
                                                                        </label>
                                                                    </div>
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            )}

                                            <div className="mt-3 border-top pt-2">
                                                <small className="text-muted">
                                                    <strong>النقاط:</strong> {answer.question?.points} نقطة &nbsp;|&nbsp;
                                                    <strong>المكتسبة:</strong> {answer.points_earned ?? 0} نقطة
                                                </small>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
