import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function QuizResults({ attempt, correctQuestions, answersByQuestion }) {
    const totalQuestions = attempt.quiz?.questions?.length ?? 0;
    const incorrectQuestions = totalQuestions - correctQuestions;
    const isPassing = attempt.score >= 50;

    const formatDate = (dt) => {
        if (!dt) return 'N/A';
        return new Date(dt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Quiz Results - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 fw-bold text-dark">
                        <i className="fas fa-chart-bar text-primary me-2"></i>
                        Quiz Results
                    </h1>
                    <Link href={route('student.my_quizzes')} className="btn btn-outline-secondary rounded-pill shadow-sm fw-bold px-3">
                        <i className="fas fa-arrow-left me-1"></i> Back to My Quizzes
                    </Link>
                </div>

                {/* Summary Card */}
                <div className="card shadow-sm border-0 rounded-4 mb-4" style={{ borderLeft: '4px solid #0d6efd' }}>
                    <div className="card-body p-4">
                        <div className="row align-items-center">
                            <div className="col-md-6">
                                <h4 className="fw-bold text-dark mb-2">{attempt.quiz?.title}</h4>
                                {attempt.quiz?.description && (
                                    <p className="text-muted mb-0">{attempt.quiz.description}</p>
                                )}
                            </div>
                            <div className="col-md-6 text-center">
                                <div
                                    className="rounded-circle d-inline-flex flex-column align-items-center justify-content-center text-white fw-bold shadow mx-auto"
                                    style={{
                                        width: '120px',
                                        height: '120px',
                                        background: isPassing
                                            ? 'linear-gradient(135deg, #28a745, #20c997)'
                                            : 'linear-gradient(135deg, #dc3545, #fd7e14)',
                                        boxShadow: isPassing
                                            ? '0 4px 15px rgba(40,167,69,0.3)'
                                            : '0 4px 15px rgba(220,53,69,0.3)'
                                    }}
                                >
                                    <div style={{ fontSize: '2rem', lineHeight: 1 }}>{Number(attempt.score).toFixed(1)}%</div>
                                    <div style={{ fontSize: '0.9rem', marginTop: '5px', opacity: 0.9 }}>{isPassing ? 'Pass' : 'Fail'}</div>
                                </div>
                            </div>
                        </div>

                        <hr className="my-3" />

                        <div className="row text-center g-3">
                            {[
                                { label: 'Total Questions', value: totalQuestions, color: 'primary' },
                                { label: 'Correct Answers', value: correctQuestions, color: 'success' },
                                { label: 'Incorrect Answers', value: incorrectQuestions, color: 'danger' },
                                { label: 'Completed At', value: formatDate(attempt.start_time), color: 'info', small: true },
                            ].map((stat, i) => (
                                <div key={i} className="col-md-3">
                                    <div className="bg-light rounded-3 p-3">
                                        <div className={`fw-bold ${stat.small ? 'fs-6 text-muted' : 'fs-3'} text-${stat.color}`}>{stat.value}</div>
                                        <div className="text-muted small mt-1">{stat.label}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Detailed Results */}
                <div className="card shadow-sm border-0 rounded-4">
                    <div className="card-header bg-white py-3 border-bottom">
                        <h5 className="mb-0 fw-bold text-dark"><i className="fas fa-list-ul text-primary me-2"></i>Detailed Results</h5>
                    </div>
                    <div className="card-body p-4 bg-light rounded-bottom-4">
                        {attempt.quiz?.questions?.map((question, index) => {
                            // answersByQuestion is keyed by question_id
                            const questionAnswers = answersByQuestion?.[question.question_id] ?? [];
                            const correctOptionsCount = question.options?.filter(o => o.is_correct).length ?? 0;
                            const correctSelectedCount = questionAnswers.filter(a => a.is_correct).length;
                            const hasIncorrect = questionAnswers.some(a => !a.is_correct);
                            const isQuestionCorrect = !hasIncorrect && correctSelectedCount === correctOptionsCount;
                            const selectedOptionIds = questionAnswers.map(a => a.option_id);
                            const pointsEarned = questionAnswers.reduce((sum, a) => sum + (a.points_earned ?? 0), 0);

                            return (
                                <div key={question.question_id} className="card border-0 rounded-4 shadow-sm mb-3">
                                    <div className="card-body p-4 bg-white rounded-4">
                                        <div className="d-flex justify-content-between align-items-start mb-3">
                                            <h6 className="mb-0 fw-bold text-dark">
                                                Question {index + 1}
                                                <span className="badge bg-primary-subtle text-primary border border-primary-subtle ms-2 fw-normal">
                                                    {question.points} point{question.points !== 1 ? 's' : ''}
                                                </span>
                                            </h6>
                                            <span className={`badge fs-6 rounded-pill px-3 py-1 ${isQuestionCorrect ? 'bg-success' : 'bg-danger'}`}>
                                                <i className={`fas ${isQuestionCorrect ? 'fa-check' : 'fa-times'} me-1`}></i>
                                                {isQuestionCorrect ? 'Correct' : 'Incorrect'}
                                            </span>
                                        </div>

                                        {question.image_path && (
                                            <div className="mb-3 text-center">
                                                <img
                                                    src={`/laravel/public/${question.image_path}`}
                                                    alt="Question"
                                                    className="img-fluid rounded-3"
                                                    style={{ maxHeight: '200px' }}
                                                />
                                            </div>
                                        )}

                                        <p className="fw-medium text-dark mb-3">{question.question_text}</p>

                                        <div className="d-flex flex-column gap-2">
                                            {question.options?.map(option => {
                                                const userSelected = selectedOptionIds.includes(option.option_id);
                                                const isCorrectOption = option.is_correct;

                                                let bg = 'bg-white border-light-subtle';
                                                if (isCorrectOption) bg = 'bg-success bg-opacity-10 border-success border-2';
                                                else if (userSelected) bg = 'bg-danger bg-opacity-10 border-danger border-2';

                                                return (
                                                    <div
                                                        key={option.option_id}
                                                        className={`d-flex align-items-center p-3 border rounded-3 ${bg}`}
                                                    >
                                                        <div className="me-3 fs-5">
                                                            {isCorrectOption ? (
                                                                <i className="fas fa-check-circle text-success"></i>
                                                            ) : userSelected ? (
                                                                <i className="fas fa-times-circle text-danger"></i>
                                                            ) : (
                                                                <i className="far fa-circle text-muted"></i>
                                                            )}
                                                        </div>
                                                        <div className="flex-grow-1 fw-medium">{option.option_text}</div>
                                                        {userSelected && (
                                                            <span className="badge bg-info rounded-pill px-2 py-1 ms-2 fw-normal">Your Answer</span>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        {questionAnswers.length > 0 && (
                                            <div className="text-end mt-2">
                                                <small className="text-muted">
                                                    Points earned: <strong>{Number(pointsEarned).toFixed(2)}</strong>
                                                </small>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Retake */}
                <div className="d-grid mt-4">
                    <Link
                        href={route('student.take_quiz', { quiz_id: attempt.quiz?.quiz_id })}
                        className="btn btn-outline-primary rounded-pill fw-bold py-2"
                    >
                        <i className="fas fa-redo me-2"></i> Retake Quiz
                    </Link>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
