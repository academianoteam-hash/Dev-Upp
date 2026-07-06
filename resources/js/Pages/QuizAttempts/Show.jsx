import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function QuizAttemptsShow({ attempt, totalQuestions, correctAnswers, wrongAnswers, skippedQuestions }) {
    const { auth } = usePage().props;
    const isAdmin = auth.user.role_id === 1;
    const [openIndex, setOpenIndex] = useState(0);

    const formatDateTime = (dt) => {
        if (!dt) return 'N/A';
        return new Date(dt).toLocaleString('en-GB', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    };

    const getDurationMinutes = (start, end) => {
        if (!start || !end) return null;
        return Math.round((new Date(end) - new Date(start)) / 60000);
    };

    const deleteAttempt = () => {
        if (window.confirm('هل أنت متأكد من حذف هذه المحاولة؟')) {
            router.delete(route('quiz.attempts.destroy', attempt.uuid ?? attempt.attempt_id));
        }
    };

    const statusMap = {
        in_progress: { label: 'قيد التنفيذ', color: 'warning' },
        completed: { label: 'مكتمل', color: 'info' },
        graded: { label: 'تم التصحيح', color: 'success' },
    };
    const status = statusMap[attempt.status] || { label: 'غير معروف', color: 'secondary' };
    const duration = getDurationMinutes(attempt.start_time, attempt.end_time);

    return (
        <AuthenticatedLayout>
            <Head title="تفاصيل محاولة الكويز - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 text-gray-800 fw-bold">
                        <i className="fas fa-clipboard-check text-primary me-2"></i>
                        تفاصيل محاولة الكويز
                    </h1>
                    <div className="d-flex gap-2">
                        <Link href={route('quiz.attempts.index')} className="btn btn-outline-secondary rounded-pill shadow-sm fw-bold px-3">
                            <i className="fas fa-arrow-left me-1"></i> رجوع للقائمة
                        </Link>
                        <Link href={route('quiz.attempts.student', attempt.student?.uuid ?? attempt.student_id)} className="btn btn-outline-info rounded-pill shadow-sm fw-bold px-3">
                            <i className="fas fa-user me-1"></i> محاولات الطالب
                        </Link>
                        {isAdmin && (
                            <button onClick={deleteAttempt} className="btn btn-outline-danger rounded-pill shadow-sm fw-bold px-3">
                                <i className="fas fa-trash me-1"></i> حذف المحاولة
                            </button>
                        )}
                    </div>
                </div>

                {/* Attempt Info Card */}
                <div className="card shadow-sm border-0 rounded-4 mb-4">
                    <div className="card-body p-4">
                        <div className="row g-4">
                            <div className="col-md-3 border-end">
                                <h6 className="text-muted text-uppercase small fw-bold mb-1">الطالب</h6>
                                <h5 className="fw-bold text-dark mb-1">{attempt.student?.user?.name || 'غير معروف'}</h5>
                                <small className="text-muted">ID: {attempt.student_id}</small>
                            </div>
                            <div className="col-md-3 border-end">
                                <h6 className="text-muted text-uppercase small fw-bold mb-1">الكويز</h6>
                                <h5 className="fw-bold text-dark mb-1">{attempt.quiz?.title}</h5>
                                {attempt.quiz?.description && (
                                    <p className="text-muted small mb-0">{attempt.quiz.description}</p>
                                )}
                            </div>
                            <div className="col-md-3 border-end">
                                <h6 className="text-muted text-uppercase small fw-bold mb-1">التوقيت</h6>
                                <div className="mb-1"><small><strong>البدء:</strong> {formatDateTime(attempt.start_time)}</small></div>
                                {attempt.end_time && (
                                    <>
                                        <div className="mb-1"><small><strong>الانتهاء:</strong> {formatDateTime(attempt.end_time)}</small></div>
                                        {duration !== null && <div><small><strong>المدة:</strong> {duration} دقيقة</small></div>}
                                    </>
                                )}
                            </div>
                            <div className="col-md-3">
                                <h6 className="text-muted text-uppercase small fw-bold mb-2">النتيجة</h6>
                                {attempt.score !== null && attempt.score !== undefined ? (
                                    <div className="progress rounded-pill mb-2" style={{ height: '28px' }}>
                                        <div
                                            className={`progress-bar fw-bold ${attempt.score >= 50 ? 'bg-success' : 'bg-danger'}`}
                                            role="progressbar"
                                            style={{ width: `${attempt.score}%` }}
                                        >
                                            {attempt.score}%
                                        </div>
                                    </div>
                                ) : (
                                    <span className="badge bg-secondary fs-6 mb-2">لم يتم التصحيح</span>
                                )}
                                <span className={`badge bg-${status.color} rounded-pill px-3 py-1`}>{status.label}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Row */}
                <div className="row g-3 mb-4">
                    {[
                        { label: 'إجمالي الأسئلة', value: totalQuestions, color: 'primary', icon: 'fas fa-question-circle' },
                        { label: 'الإجابات الصحيحة', value: correctAnswers, color: 'success', icon: 'fas fa-check-circle' },
                        { label: 'الإجابات الخطأ', value: wrongAnswers, color: 'danger', icon: 'fas fa-times-circle' },
                        { label: 'غير مصححة', value: skippedQuestions, color: 'warning', icon: 'fas fa-minus-circle' },
                    ].map((stat, i) => (
                        <div key={i} className="col-md-3">
                            <div className={`card border-0 rounded-4 shadow-sm bg-${stat.color} bg-opacity-10`}>
                                <div className="card-body text-center py-4">
                                    <i className={`${stat.icon} text-${stat.color} fs-3 mb-2`}></i>
                                    <h6 className="text-muted fw-bold small text-uppercase mb-1">{stat.label}</h6>
                                    <h2 className={`mb-0 fw-bold text-${stat.color}`}>{stat.value}</h2>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Answers Accordion */}
                <div className="card shadow-sm border-0 rounded-4">
                    <div className="card-header bg-white py-3 border-bottom">
                        <h5 className="mb-0 fw-bold text-dark"><i className="fas fa-list-ul text-primary me-2"></i>تفاصيل الإجابات</h5>
                    </div>
                    <div className="card-body p-4 bg-light rounded-bottom-4">
                        {!attempt.answers || attempt.answers.length === 0 ? (
                            <div className="alert alert-info border-0 shadow-sm d-flex align-items-center">
                                <i className="fas fa-info-circle fs-4 me-3 text-info"></i>
                                <div>لا توجد إجابات مسجلة لهذه المحاولة</div>
                            </div>
                        ) : (
                            <div className="accordion" id="answersAccordion">
                                {attempt.answers.map((answer, index) => {
                                    const isCorrect = answer.is_correct === true;
                                    const isWrong = answer.is_correct === false;
                                    const correctOptions = answer.question?.options?.filter(o => o.is_correct) || [];
                                    const isOpen = openIndex === index;

                                    return (
                                        <div key={answer.answer_id || index} className="accordion-item border-0 shadow-sm rounded-4 mb-3 overflow-hidden">
                                            <h2 className="accordion-header">
                                                <button
                                                    className={`accordion-button fw-medium ${!isOpen ? 'collapsed' : ''} bg-white`}
                                                    type="button"
                                                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                                                >
                                                    <div className="d-flex justify-content-between align-items-center w-100 pe-2">
                                                        <div className="d-flex align-items-center gap-2">
                                                            <span className={`badge bg-${isCorrect ? 'success' : isWrong ? 'danger' : 'secondary'} rounded-pill px-2`}>{index + 1}</span>
                                                            <span className="fw-bold text-dark">سؤال {index + 1}:</span>
                                                            <span className="text-muted">{answer.question?.question_text?.substring(0, 80)}{answer.question?.question_text?.length > 80 ? '...' : ''}</span>
                                                        </div>
                                                        <div>
                                                            {isCorrect ? (
                                                                <span className="badge bg-success rounded-pill px-3"><i className="fas fa-check me-1"></i>صحيح ({answer.points_earned} نقطة)</span>
                                                            ) : isWrong ? (
                                                                <span className="badge bg-danger rounded-pill px-3"><i className="fas fa-times me-1"></i>خطأ</span>
                                                            ) : (
                                                                <span className="badge bg-secondary rounded-pill px-3"><i className="fas fa-question me-1"></i>لم يتم التصحيح</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </button>
                                            </h2>

                                            {isOpen && (
                                                <div className="accordion-body bg-white border-top">
                                                    <div className="row g-4">
                                                        <div className="col-md-6">
                                                            <h6 className="fw-bold text-dark mb-2">السؤال:</h6>
                                                            <div className="card card-body bg-light border-0 mb-3 rounded-3">
                                                                {answer.question?.question_text}
                                                                {answer.question?.image_path && (
                                                                    <div className="mt-2">
                                                                        <img
                                                                            src={`/laravel/public/${answer.question.image_path}`}
                                                                            alt="صورة السؤال"
                                                                            className="img-fluid rounded"
                                                                            style={{ maxHeight: '200px' }}
                                                                        />
                                                                    </div>
                                                                )}
                                                            </div>

                                                            <h6 className="fw-bold text-dark mb-2">إجابة الطالب:</h6>
                                                            <div className={`card card-body border-0 rounded-3 ${isCorrect ? 'bg-success bg-opacity-10' : isWrong ? 'bg-danger bg-opacity-10' : 'bg-secondary bg-opacity-10'}`}>
                                                                {answer.option ? (
                                                                    <strong>{answer.option.option_text}</strong>
                                                                ) : answer.answer_text ? (
                                                                    <p className="mb-0">{answer.answer_text}</p>
                                                                ) : (
                                                                    <span className="text-muted">لم يتم الإجابة</span>
                                                                )}
                                                            </div>
                                                        </div>

                                                        <div className="col-md-6">
                                                            <h6 className="fw-bold text-dark mb-2">الإجابة الصحيحة:</h6>
                                                            {correctOptions.length > 0 ? (
                                                                <div className="card card-body border-0 bg-success bg-opacity-10 mb-3 rounded-3">
                                                                    {correctOptions.map(opt => (
                                                                        <span key={opt.option_id} className="badge bg-success me-1 mb-1 py-2 px-3 fw-normal">{opt.option_text}</span>
                                                                    ))}
                                                                </div>
                                                            ) : (
                                                                <div className="alert alert-warning border-0 rounded-3 mb-3">
                                                                    لا توجد إجابة صحيحة محددة لهذا السؤال
                                                                </div>
                                                            )}

                                                            {['single_choice', 'multiple_choice'].includes(answer.question?.question_type) && (
                                                                <>
                                                                    <h6 className="fw-bold text-dark mb-2">جميع الخيارات:</h6>
                                                                    <div className="d-flex flex-column gap-2">
                                                                        {answer.question?.options?.map(option => {
                                                                            const isStudentChoice = answer.option_id === option.option_id;
                                                                            return (
                                                                                <div
                                                                                    key={option.option_id}
                                                                                    className={`p-2 border rounded-3 d-flex justify-content-between align-items-center
                                                                                        ${option.is_correct ? 'border-success bg-success bg-opacity-10' : 'border-light bg-light'}
                                                                                        ${isStudentChoice ? 'border-primary border-2' : ''}`}
                                                                                >
                                                                                    <span>{option.option_text}</span>
                                                                                    <div className="d-flex gap-1">
                                                                                        {option.is_correct && <span className="badge bg-success px-2"><i className="fas fa-check"></i> صحيح</span>}
                                                                                        {isStudentChoice && <span className="badge bg-primary px-2"><i className="fas fa-user"></i> اختيار الطالب</span>}
                                                                                    </div>
                                                                                </div>
                                                                            );
                                                                        })}
                                                                    </div>
                                                                </>
                                                            )}

                                                            <div className="alert alert-light border rounded-3 mt-3 mb-0">
                                                                <small>
                                                                    <strong>نوع السؤال:</strong> {answer.question?.question_type} &nbsp;|&nbsp;
                                                                    <strong>النقاط:</strong> {answer.question?.points} &nbsp;|&nbsp;
                                                                    <strong>المكتسبة:</strong> {answer.points_earned ?? 0}
                                                                    {correctOptions.length > 1 && <>&nbsp;|&nbsp;<strong>صحيحة:</strong> {correctOptions.length}</>}
                                                                </small>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
