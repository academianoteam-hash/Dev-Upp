import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function TakeQuiz({ quiz }) {
    const questions = quiz.questions ?? [];
    const totalQuestions = questions.length;

    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState(() => {
        // Try to load saved answers from localStorage
        try {
            const saved = localStorage.getItem(`quiz_${quiz.quiz_id}`);
            if (saved) {
                const parsed = JSON.parse(saved);
                return parsed;
            }
        } catch (e) { /* ignore */ }
        return questions.map(() => []);
    });
    const [timeLeft, setTimeLeft] = useState(quiz.time_limit > 0 ? quiz.time_limit * 60 : null);
    const [submitting, setSubmitting] = useState(false);
    const formRef = useRef(null);

    const answeredCount = answers.filter(a => a && a.length > 0).length;

    // Timer countdown
    useEffect(() => {
        if (timeLeft === null) return;
        const interval = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(interval);
                    handleSubmit(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(interval);
    }, [timeLeft !== null]);

    // Persist answers
    useEffect(() => {
        try {
            localStorage.setItem(`quiz_${quiz.quiz_id}`, JSON.stringify(answers));
        } catch (e) { /* ignore */ }
    }, [answers]);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    const handleOptionChange = (questionIndex, optionId, type) => {
        setAnswers(prev => {
            const updated = [...prev];
            if (type === 'single_choice') {
                updated[questionIndex] = [String(optionId)];
            } else {
                const current = updated[questionIndex] ? [...updated[questionIndex]] : [];
                const strId = String(optionId);
                if (current.includes(strId)) {
                    updated[questionIndex] = current.filter(id => id !== strId);
                } else {
                    updated[questionIndex] = [...current, strId];
                }
            }
            return updated;
        });
    };

    const handleSubmit = useCallback((force = false) => {
        const unanswered = answers.filter(a => !a || a.length === 0).length;
        if (!force && unanswered > 0) {
            if (!window.confirm(`You have ${unanswered} unanswered question(s). Are you sure you want to submit?`)) {
                return;
            }
        }
        setSubmitting(true);

        // Build form data
        const formData = {};
        formData['submit_quiz'] = '1';
        questions.forEach((question, i) => {
            const questionAnswers = answers[i] ?? [];
            if (question.question_type === 'single_choice') {
                formData[`question_${question.question_id}`] = questionAnswers[0] ?? '';
            } else {
                formData[`question_${question.question_id}`] = questionAnswers;
            }
        });

        // Clear stored answers
        try { localStorage.removeItem(`quiz_${quiz.quiz_id}`); } catch (e) { /* ignore */ }

        router.post(route('student.take_quiz', { quiz_id: quiz.quiz_id }), formData);
    }, [answers, questions, quiz.quiz_id]);

    const progress = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;
    const circumference = 283;
    const dashOffset = circumference - (circumference * progress / 100);
    const isLowTime = timeLeft !== null && timeLeft <= 300;
    const question = questions[currentIndex];

    if (!question) {
        return (
            <AuthenticatedLayout>
                <div className="text-center py-5">
                    <p className="text-muted">No questions available for this quiz.</p>
                    <Link href={route('student.my_quizzes')} className="btn btn-primary rounded-pill">Back to My Quizzes</Link>
                </div>
            </AuthenticatedLayout>
        );
    }

    return (
        <AuthenticatedLayout>
            <Head title={`Take Quiz: ${quiz.title} - Dev up academy`} />

            <div className="container-fluid py-4 bg-light min-vh-100">
                {/* Header Hero Card */}
                <div className="row mb-4">
                    <div className="col-12">
                        <div className="card border-0 shadow-lg rounded-4 text-white" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <h1 className="h2 mb-2 fw-bold">{quiz.title}</h1>
                                        <div className="d-flex gap-2 flex-wrap">
                                            <span className="badge bg-white text-primary px-3 py-2 rounded-pill shadow-sm fw-medium">
                                                <i className="fas fa-question-circle me-1"></i>{totalQuestions} Questions
                                            </span>
                                            <span className="badge bg-white text-primary px-3 py-2 rounded-pill shadow-sm fw-medium">
                                                <i className="fas fa-star me-1"></i>
                                                {questions.reduce((s, q) => s + (q.points ?? 0), 0)} Points
                                            </span>
                                            <span className="badge bg-white text-primary px-3 py-2 rounded-pill shadow-sm fw-medium">
                                                <i className="fas fa-redo me-1"></i>Max: {quiz.max_attempts}
                                            </span>
                                        </div>
                                    </div>
                                    <Link href={route('student.my_quizzes')} className="btn btn-light btn-lg rounded-pill shadow-sm fw-bold">
                                        <i className="fas fa-arrow-left me-2"></i> Back
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Timer */}
                {timeLeft !== null && (
                    <div className="row mb-4">
                        <div className="col-12">
                            <div className={`card border-0 shadow-sm rounded-4 ${isLowTime ? 'bg-danger bg-opacity-10' : ''}`}>
                                <div className="card-body p-3">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="d-flex align-items-center">
                                            <div className="rounded-circle d-flex align-items-center justify-content-center me-3 bg-warning bg-opacity-10"
                                                style={{ width: '52px', height: '52px' }}>
                                                <i className="fas fa-hourglass-half text-warning fs-4"></i>
                                            </div>
                                            <div>
                                                <span className="text-muted small fw-bold text-uppercase d-block">Time Remaining</span>
                                                <div className={`h3 mb-0 fw-bold ${isLowTime ? 'text-danger' : 'text-warning'}`}>
                                                    {formatTime(timeLeft)}
                                                </div>
                                            </div>
                                        </div>
                                        {isLowTime && (
                                            <span className="badge bg-danger rounded-pill p-3 shadow fs-6">⚠️ Last 5 minutes!</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Progress + Question Pills */}
                <div className="row mb-4">
                    <div className="col-12">
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-body p-4">
                                <div className="row align-items-center">
                                    <div className="col-md-4">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="position-relative" style={{ width: '80px', height: '80px' }}>
                                                <svg width="80" height="80" viewBox="0 0 100 100">
                                                    <circle cx="50" cy="50" r="45" fill="none" stroke="#e9ecef" strokeWidth="10" />
                                                    <circle
                                                        cx="50" cy="50" r="45" fill="none" stroke="#0d6efd" strokeWidth="10"
                                                        strokeDasharray={circumference}
                                                        strokeDashoffset={dashOffset}
                                                        transform="rotate(-90 50 50)"
                                                        style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                                                    />
                                                </svg>
                                                <span className="position-absolute top-50 start-50 translate-middle fw-bold small">
                                                    {Math.round(progress)}%
                                                </span>
                                            </div>
                                            <div>
                                                <h6 className="mb-1 fw-bold">Quiz Progress</h6>
                                                <small className="text-muted">{answeredCount}/{totalQuestions} Questions</small>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-8">
                                        <div className="d-flex gap-2 flex-wrap">
                                            {questions.map((q, i) => (
                                                <button
                                                    key={q.question_id}
                                                    type="button"
                                                    className={`btn btn-sm rounded-pill fw-bold px-3
                                                        ${i === currentIndex ? 'btn-primary shadow-sm' : ''}
                                                        ${answers[i]?.length > 0 && i !== currentIndex ? 'btn-success text-white' : ''}
                                                        ${!answers[i]?.length && i !== currentIndex ? 'btn-outline-primary' : ''}
                                                    `}
                                                    onClick={() => setCurrentIndex(i)}
                                                >
                                                    {i + 1}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Question Card */}
                <div className="row justify-content-center mb-4">
                    <div className="col-lg-8">
                        <div className="card border-0 shadow-lg rounded-4" style={{ animation: 'slideIn 0.4s ease' }}>
                            <div className="card-header bg-white border-0 pt-4 px-4">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div className="d-flex align-items-center gap-3">
                                        <span className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold"
                                            style={{ width: '40px', height: '40px' }}>
                                            {currentIndex + 1}
                                        </span>
                                        <span className="badge bg-light text-dark px-3 py-2 rounded-pill">
                                            <i className={`fas ${question.question_type === 'single_choice' ? 'fa-dot-circle' : 'fa-check-square'} me-1`}></i>
                                            {question.question_type === 'single_choice' ? 'Single Choice' : 'Multiple Choice'}
                                        </span>
                                    </div>
                                    <span className="badge bg-info bg-opacity-10 text-info px-3 py-2 rounded-pill">
                                        <i className="fas fa-gem me-1"></i>{question.points} Points
                                    </span>
                                </div>
                            </div>

                            <div className="card-body p-4">
                                {question.image_path && (
                                    <div className="text-center mb-4">
                                        <img
                                            src={`/storage/${question.image_path}`}
                                            alt="Question"
                                            className="img-fluid rounded-3 shadow-sm"
                                            style={{ maxHeight: '300px' }}
                                        />
                                    </div>
                                )}

                                <h5 className="mb-4 fw-bold text-dark">{question.question_text}</h5>

                                <div className="d-flex flex-column gap-2">
                                    {question.options?.map(option => {
                                        const strId = String(option.option_id);
                                        const isSelected = (answers[currentIndex] ?? []).includes(strId);

                                        return (
                                            <label
                                                key={option.option_id}
                                                className={`d-flex align-items-center p-3 border-2 rounded-3 cursor-pointer fw-medium
                                                    ${isSelected
                                                        ? 'bg-primary bg-opacity-10 border-primary text-primary shadow-sm'
                                                        : 'bg-white border-light-subtle text-dark hover-option'}`}
                                                style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
                                            >
                                                <input
                                                    type={question.question_type === 'single_choice' ? 'radio' : 'checkbox'}
                                                    className="d-none"
                                                    checked={isSelected}
                                                    onChange={() => handleOptionChange(currentIndex, option.option_id, question.question_type)}
                                                />
                                                <i className={`${isSelected ? 'fas fa-check-circle text-primary' : 'far fa-circle text-muted'} me-3 fs-5`}></i>
                                                {option.option_text}
                                            </label>
                                        );
                                    })}
                                </div>

                                {question.question_type === 'multiple_choice' && (
                                    <div className="alert alert-info bg-opacity-10 border-0 mt-4 mb-0 p-3 rounded-3">
                                        <i className="fas fa-info-circle me-2"></i>
                                        <small>You can select multiple options for this question.</small>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Navigation */}
                        <div className="d-flex justify-content-between align-items-center mt-4">
                            <button
                                type="button"
                                className="btn btn-outline-secondary btn-lg px-5 rounded-pill"
                                disabled={currentIndex === 0}
                                onClick={() => setCurrentIndex(i => Math.max(0, i - 1))}
                            >
                                <i className="fas fa-arrow-left me-2"></i> Previous
                            </button>

                            <span className="bg-white shadow-sm px-4 py-2 rounded-pill fw-medium">
                                {currentIndex + 1} / {totalQuestions}
                            </span>

                            {currentIndex < totalQuestions - 1 ? (
                                <button
                                    type="button"
                                    className="btn btn-primary btn-lg px-5 rounded-pill shadow-sm"
                                    onClick={() => setCurrentIndex(i => Math.min(totalQuestions - 1, i + 1))}
                                >
                                    Next <i className="fas fa-arrow-right ms-2"></i>
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    className="btn btn-success btn-lg px-5 rounded-pill shadow-sm"
                                    onClick={() => handleSubmit(false)}
                                    disabled={submitting}
                                >
                                    {submitting ? (
                                        <><span className="spinner-border spinner-border-sm me-2"></span> Submitting...</>
                                    ) : (
                                        <><i className="fas fa-check-circle me-2"></i> Submit Quiz
                                            <span className="badge bg-white text-success ms-2">{answeredCount}/{totalQuestions}</span></>
                                    )}
                                </button>
                            )}
                        </div>

                        {/* Show submit always on last question */}
                        {currentIndex === totalQuestions - 1 && (
                            <div className="mt-3 text-center">
                                <small className="text-muted">{answeredCount} of {totalQuestions} questions answered</small>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes slideIn {
                    from { opacity: 0; transform: translateX(20px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                .hover-option:hover {
                    border-color: #0d6efd !important;
                    background: #f8f9ff !important;
                    color: #0d6efd !important;
                    transform: translateX(4px);
                }
            `}</style>
        </AuthenticatedLayout>
    );
}
