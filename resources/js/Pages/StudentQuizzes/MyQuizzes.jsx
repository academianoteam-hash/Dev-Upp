import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function MyQuizzes({ quizzes }) {
    return (
        <AuthenticatedLayout>
            <Head title="My Quizzes - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold text-dark">
                        <i className="fas fa-clipboard-list text-primary me-2"></i>
                        My Quizzes
                    </h1>
                    <Link href={route('student.dashboard')} className="btn btn-outline-secondary rounded-pill shadow-sm fw-bold px-3">
                        <i className="fas fa-arrow-left me-1"></i> Back to Dashboard
                    </Link>
                </div>

                {quizzes && quizzes.length > 0 ? (
                    <div className="row g-4">
                        {quizzes.map(quiz => {
                            const maxReached = quiz.completed_attempts >= quiz.max_attempts;
                            const hasAttempts = quiz.completed_attempts > 0;
                            const latestScore = quiz.latest_attempt?.score;
                            const isPassing = latestScore !== null && latestScore !== undefined && latestScore >= 70;

                            return (
                                <div key={quiz.quiz_id} className="col-lg-6 col-xl-4">
                                    <div className="card h-100 border-0 rounded-4 shadow-sm quiz-card" style={{ transition: 'all 0.3s ease' }}>
                                        <div className="card-body d-flex flex-column p-4">
                                            {/* Quiz Header */}
                                            <div className="mb-3">
                                                <h5 className="card-title mb-2 fw-bold text-dark">{quiz.title}</h5>
                                                {quiz.description && (
                                                    <p className="card-text text-muted small mb-3">
                                                        {quiz.description.substring(0, 100)}{quiz.description.length > 100 ? '...' : ''}
                                                    </p>
                                                )}
                                                <div className="d-flex flex-wrap gap-2">
                                                    <span className="badge bg-info-subtle text-info-emphasis border border-info-subtle px-2 py-1">
                                                        <i className="fas fa-question-circle me-1"></i>
                                                        {quiz.questions_count ?? 0} Questions
                                                    </span>
                                                    {quiz.time_limit > 0 && (
                                                        <span className="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle px-2 py-1">
                                                            <i className="fas fa-clock me-1"></i>
                                                            {quiz.time_limit} min
                                                        </span>
                                                    )}
                                                    <span className="badge bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle px-2 py-1">
                                                        <i className="fas fa-users me-1"></i>
                                                        {quiz.session?.group?.group_name ?? 'N/A'}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Stats */}
                                            <div className="row text-center g-2 mb-3">
                                                <div className="col-6">
                                                    <div className="bg-light rounded-3 p-3">
                                                        <div className="fw-bold text-primary fs-4">{quiz.completed_attempts}</div>
                                                        <div className="text-muted small">Attempts</div>
                                                    </div>
                                                </div>
                                                <div className="col-6">
                                                    <div className="bg-light rounded-3 p-3">
                                                        <div className="fw-bold text-secondary fs-4">{quiz.max_attempts}</div>
                                                        <div className="text-muted small">Max</div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Score circle if completed */}
                                            {quiz.latest_attempt && quiz.latest_attempt.status === 'completed' && latestScore !== null && (
                                                <div className="text-center mb-3">
                                                    <div
                                                        className="rounded-circle d-inline-flex flex-column align-items-center justify-content-center text-white fw-bold shadow"
                                                        style={{
                                                            width: '80px',
                                                            height: '80px',
                                                            background: isPassing
                                                                ? 'linear-gradient(135deg, #28a745, #20c997)'
                                                                : 'linear-gradient(135deg, #dc3545, #fd7e14)'
                                                        }}
                                                    >
                                                        <div style={{ fontSize: '1.1rem' }}>{Number(latestScore).toFixed(1)}%</div>
                                                        <div style={{ fontSize: '0.7rem', opacity: 0.9 }}>Latest</div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Actions */}
                                            <div className="mt-auto d-grid gap-2">
                                                {maxReached ? (
                                                    <>
                                                        {quiz.latest_attempt && (
                                                            <Link
                                                                href={route('student.quiz.results', { attempt_id: quiz.latest_attempt.attempt_id })}
                                                                className="btn btn-outline-primary btn-sm rounded-pill fw-bold"
                                                            >
                                                                <i className="fas fa-eye me-1"></i> View Results
                                                            </Link>
                                                        )}
                                                        <button className="btn btn-secondary btn-sm rounded-pill fw-bold" disabled>
                                                            <i className="fas fa-lock me-1"></i> Max Attempts Reached
                                                        </button>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Link
                                                            href={route('student.take_quiz', { quiz_id: quiz.quiz_id })}
                                                            className="btn btn-primary btn-sm rounded-pill fw-bold shadow-sm"
                                                        >
                                                            <i className={`fas fa-${hasAttempts ? 'redo' : 'play'} me-1`}></i>
                                                            {hasAttempts ? 'Retake Quiz' : 'Take Quiz'}
                                                        </Link>
                                                        {quiz.latest_attempt && (
                                                            <Link
                                                                href={route('student.quiz.results', { attempt_id: quiz.latest_attempt.attempt_id })}
                                                                className="btn btn-outline-secondary btn-sm rounded-pill fw-bold"
                                                            >
                                                                <i className="fas fa-chart-bar me-1"></i> View Latest Result
                                                            </Link>
                                                        )}
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="d-flex flex-column align-items-center justify-content-center py-5 text-center">
                        <i className="fas fa-clipboard-list fa-4x text-muted mb-4"></i>
                        <h4 className="text-muted fw-bold">No Quizzes Available</h4>
                        <p className="text-muted">You don't have any quizzes assigned to your groups yet.</p>
                        <Link href={route('student.dashboard')} className="btn btn-primary rounded-pill px-4 mt-2">
                            <i className="fas fa-home me-2"></i> Go to Dashboard
                        </Link>
                    </div>
                )}
            </div>

            <style>{`
                .quiz-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 8px 30px rgba(0,0,0,0.12) !important;
                }
            `}</style>
        </AuthenticatedLayout>
    );
}
