import React, { useState, useRef } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function QuizEdit({ quiz }) {
    // 1. Edit Quiz Form
    const editForm = useForm({
        title: quiz.title || '',
        description: quiz.description || '',
        time_limit: quiz.time_limit || 30,
        max_attempts: quiz.max_attempts || 1,
        is_active: quiz.is_active ? true : false,
        is_public: quiz.is_public ? true : false,
    });

    const submitQuizUpdate = (e) => {
        e.preventDefault();
        editForm.put(route('quizzes.update', quiz.uuid ?? quiz.quiz_id));
    };

    const copyShareLink = () => {
        const link = `${window.location.origin}/take_quiz?quiz_id=${quiz.quiz_id}`;
        navigator.clipboard.writeText(link).then(() => {
            alert('Link copied to clipboard!');
        });
    };

    // 2. Add Question Form
    const [showModal, setShowModal] = useState(false);

    // We handle options dynamically
    const initialQuestionData = {
        question_text: '',
        question_type: 'multiple_choice',
        points: 1,
        question_image: null,
        options: ['', ''], // Initial 2 empty options
        correct_option: null, // For single choice
        correct_options: [], // For multiple choice
    };

    const addQuestionForm = useForm(initialQuestionData);

    const questionImageInputRef = useRef(null);

    const resetQuestionModal = () => {
        addQuestionForm.reset();
        addQuestionForm.setData(initialQuestionData);
        addQuestionForm.clearErrors();
        if (questionImageInputRef.current) {
            questionImageInputRef.current.value = '';
        }
    };

    const handleOpenModal = () => {
        resetQuestionModal();
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        resetQuestionModal();
    };

    const addOptionRow = () => {
        addQuestionForm.setData('options', [...addQuestionForm.data.options, '']);
    };

    const removeOptionRow = (indexToRemove) => {
        if (addQuestionForm.data.options.length <= 2) {
            alert('You must have at least 2 options.');
            return;
        }

        const newOptions = addQuestionForm.data.options.filter((_, idx) => idx !== indexToRemove);

        // Adjust correct_option / correct_options
        let newCorrectOption = addQuestionForm.data.correct_option;
        if (newCorrectOption == indexToRemove) newCorrectOption = null;
        else if (newCorrectOption > indexToRemove) newCorrectOption -= 1;

        let newCorrectOptions = addQuestionForm.data.correct_options
            .filter(val => val != indexToRemove)
            .map(val => val > indexToRemove ? val - 1 : val);

        addQuestionForm.setData({
            ...addQuestionForm.data,
            options: newOptions,
            correct_option: newCorrectOption,
            correct_options: newCorrectOptions
        });
    };

    const handleOptionTextChange = (index, text) => {
        const newOptions = [...addQuestionForm.data.options];
        newOptions[index] = text;
        addQuestionForm.setData('options', newOptions);
    };

    const handleCorrectChange = (index, isChecked) => {
        if (addQuestionForm.data.question_type === 'single_choice') {
            addQuestionForm.setData('correct_option', index);
        } else {
            let currentCorrects = [...addQuestionForm.data.correct_options];
            if (isChecked) {
                if (!currentCorrects.includes(index)) currentCorrects.push(index);
            } else {
                currentCorrects = currentCorrects.filter(i => i !== index);
            }
            addQuestionForm.setData('correct_options', currentCorrects);
        }
    };

    const isOptionCorrect = (index) => {
        if (addQuestionForm.data.question_type === 'single_choice') {
            return addQuestionForm.data.correct_option == index;
        } else {
            return addQuestionForm.data.correct_options.includes(index);
        }
    };

    const submitAddQuestion = (e) => {
        e.preventDefault();

        // Validation before submit
        const type = addQuestionForm.data.question_type;
        const hasCorrect = type === 'single_choice'
            ? addQuestionForm.data.correct_option !== null
            : addQuestionForm.data.correct_options.length > 0;

        if (!hasCorrect) {
            alert('Please select at least one correct answer.');
            return;
        }

        const emptyOptions = addQuestionForm.data.options.some(opt => opt.trim() === '');
        if (emptyOptions) {
            alert('Please fill in all option texts.');
            return;
        }

        addQuestionForm.post(route('quizzes.questions.store', quiz.uuid ?? quiz.quiz_id), {
            onSuccess: () => {
                handleCloseModal();
            },
            preserveScroll: true
        });
    };

    const deleteQuestion = (questionId) => {
        if (window.confirm('Are you sure you want to delete this question?')) {
            router.delete(route('quizzes.questions.destroy', [quiz.quiz_id, questionId]), {
                preserveScroll: true
            });
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Quiz: ${quiz.title} - Dev up academy`} />

            <div className="container-fluid py-4 min-vh-100 theme-card">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 theme-text-main fw-bold">
                        <i className="fas fa-edit text-primary me-2"></i>
                        Edit Quiz: {quiz.title}
                    </h1>
                    <div className="d-flex gap-2">
                        <Link href={route('quizzes.show', quiz.uuid ?? quiz.quiz_id)} className="btn theme-badge-bg theme-text-main border theme-border shadow-sm rounded-pill fw-bold px-3">
                            <i className="fas fa-eye me-1"></i> View Quiz
                        </Link>
                        <Link href={route('sessions.show', quiz.session?.uuid ?? quiz.session_id)} className="btn theme-badge-bg theme-text-main border theme-border shadow-sm rounded-pill fw-bold px-3">
                            <i className="fas fa-arrow-left me-1"></i> Back to Session
                        </Link>
                    </div>
                </div>

                <div className="row">
                    {/* Left Column: Quiz Info & Share */}
                    <div className="col-lg-4 mb-4">
                        <div className="card shadow-sm border theme-border rounded-4 mb-4 theme-card">
                            <div className="card-header theme-card py-3 border-bottom theme-border text-primary fw-bold">
                                <i className="fas fa-info-circle me-2"></i> Quiz Information
                            </div>
                            <div className="card-body p-4">
                                <form onSubmit={submitQuizUpdate}>
                                    <div className="mb-3">
                                        <label htmlFor="title" className="form-label fw-bold small text-muted">Title <span className="text-danger">*</span></label>
                                        <input
                                            type="text"
                                            className={`form-control theme-badge-bg theme-text-main theme-border ${editForm.errors.title ? 'is-invalid' : ''}`}
                                            id="title"
                                            value={editForm.data.title}
                                            onChange={e => editForm.setData('title', e.target.value)}
                                            required
                                        />
                                        {editForm.errors.title && <div className="invalid-feedback">{editForm.errors.title}</div>}
                                    </div>

                                    <div className="mb-3">
                                        <label htmlFor="description" className="form-label fw-bold small text-muted">Description</label>
                                        <textarea
                                            className={`form-control theme-badge-bg theme-text-main theme-border ${editForm.errors.description ? 'is-invalid' : ''}`}
                                            id="description"
                                            rows="3"
                                            value={editForm.data.description}
                                            onChange={e => editForm.setData('description', e.target.value)}
                                        ></textarea>
                                        {editForm.errors.description && <div className="invalid-feedback">{editForm.errors.description}</div>}
                                    </div>

                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="time_limit" className="form-label fw-bold small text-muted">Time Limit (mins)</label>
                                            <input
                                                type="number"
                                                className={`form-control theme-badge-bg theme-text-main theme-border ${editForm.errors.time_limit ? 'is-invalid' : ''}`}
                                                id="time_limit"
                                                min="0"
                                                value={editForm.data.time_limit}
                                                onChange={e => editForm.setData('time_limit', e.target.value)}
                                            />
                                            {editForm.errors.time_limit && <div className="invalid-feedback">{editForm.errors.time_limit}</div>}
                                        </div>

                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="max_attempts" className="form-label fw-bold small text-muted">Max Attempts</label>
                                            <input
                                                type="number"
                                                className={`form-control theme-badge-bg theme-text-main theme-border ${editForm.errors.max_attempts ? 'is-invalid' : ''}`}
                                                id="max_attempts"
                                                min="1"
                                                value={editForm.data.max_attempts}
                                                onChange={e => editForm.setData('max_attempts', e.target.value)}
                                            />
                                            {editForm.errors.max_attempts && <div className="invalid-feedback">{editForm.errors.max_attempts}</div>}
                                        </div>
                                    </div>

                                    <div className="mb-3 form-check form-switch p-3 theme-badge-bg border theme-border rounded d-flex align-items-center">
                                        <input
                                            type="checkbox"
                                            className="form-check-input mt-0 me-2"
                                            role="switch"
                                            id="is_active"
                                            checked={editForm.data.is_active}
                                            onChange={e => editForm.setData('is_active', e.target.checked)}
                                        />
                                        <label className="form-check-label fw-bold theme-text-main mb-0" htmlFor="is_active">Active Quiz</label>
                                    </div>

                                    <div className="mb-4 form-check form-switch p-3 theme-badge-bg border theme-border rounded d-flex align-items-center">
                                        <input
                                            type="checkbox"
                                            className="form-check-input mt-0 me-2"
                                            role="switch"
                                            id="is_public"
                                            checked={editForm.data.is_public}
                                            onChange={e => editForm.setData('is_public', e.target.checked)}
                                        />
                                        <label className="form-check-label fw-bold theme-text-main mb-0" htmlFor="is_public">Public Quiz</label>
                                    </div>

                                    <div className="d-grid gap-2">
                                        <button type="submit" className="btn btn-primary fw-bold rounded-pill" disabled={editForm.processing}>
                                            {editForm.processing ? 'Saving...' : <><i className="fas fa-save me-1"></i> Update Quiz</>}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Share Quiz Card */}
                        <div className="card shadow-sm border theme-border rounded-4 theme-card">
                            <div className="card-header theme-card py-3 border-bottom theme-border text-info fw-bold">
                                <i className="fas fa-share-alt me-2"></i> Share Quiz
                            </div>
                            <div className="card-body p-4 theme-badge-bg rounded-bottom-4">
                                <div className="mb-3">
                                    <label className="form-label fw-bold small text-muted">Share Link</label>
                                    <div className="input-group">
                                        <input
                                            type="text"
                                            className="form-control theme-badge-bg theme-text-main theme-border"
                                            value={`${window.location.origin}/take_quiz?quiz_id=${quiz.quiz_id}`}
                                            readOnly
                                        />
                                        <button className="btn btn-primary" onClick={copyShareLink}>
                                            <i className="fas fa-copy"></i>
                                        </button>
                                    </div>
                                </div>
                                <p className="small text-muted mb-0">
                                    <i className="fas fa-info-circle me-1"></i> Only students enrolled in this group will be able to access the quiz.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Questions List */}
                    <div className="col-lg-8">
                        <div className="card shadow-sm border theme-border rounded-4 mb-4 theme-card">
                            <div className="card-header theme-card py-3 border-bottom theme-border d-flex justify-content-between align-items-center">
                                <h5 className="mb-0 fw-bold theme-text-main"><i className="fas fa-list-ol text-primary me-2"></i>Questions</h5>
                                <button className="btn btn-sm btn-primary rounded-pill fw-bold shadow-sm" onClick={handleOpenModal}>
                                    <i className="fas fa-plus me-1"></i> Add Question
                                </button>
                            </div>
                            <div className="card-body p-4 theme-badge-bg rounded-bottom-4">
                                {(!quiz.questions || quiz.questions.length === 0) ? (
                                    <div className="alert alert-info border-0 shadow-sm d-flex align-items-center theme-badge-bg">
                                        <i className="fas fa-info-circle fs-4 me-3 text-info"></i>
                                        <div className="theme-text-main">No questions added yet. Click "Add Question" to get started.</div>
                                    </div>
                                ) : (
                                    quiz.questions.map((question, index) => (
                                        <div key={question.question_id} className="card border-0 shadow-sm rounded-4 mb-3 overflow-hidden theme-card" style={{ borderLeft: '4px solid #0d6efd' }}>
                                            <div className="card-body p-4">
                                                <div className="d-flex justify-content-between align-items-start">
                                                    <div style={{ flexGrow: 1 }}>
                                                        <h5 className="fw-bold theme-text-main mb-3">
                                                            <span className="text-primary me-2">{index + 1}.</span>
                                                            {question.question_text}
                                                        </h5>
                                                        <div className="d-flex gap-2 mb-3">
                                                            <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-2 py-1">
                                                                {question.question_type.replace('_', ' ').toUpperCase()}
                                                            </span>
                                                            <span className="badge bg-info-subtle text-info-emphasis border border-info-subtle px-2 py-1">
                                                                Points: {question.points}
                                                            </span>
                                                        </div>

                                                        {question.image_path && (
                                                            <div className="mb-3">
                                                                <img
                                                                    src={`/laravel/public/${question.image_path}`}
                                                                    alt="Question context"
                                                                    className="img-thumbnail rounded theme-badge-bg theme-border"
                                                                    style={{ maxHeight: '150px', objectFit: 'contain' }}
                                                                />
                                                            </div>
                                                        )}

                                                        <div className="mt-4">
                                                            <h6 className="fw-bold text-muted small mb-2 text-uppercase">Options:</h6>
                                                            <div className="list-group">
                                                                {question.options && question.options.map(option => (
                                                                    <div
                                                                        key={option.option_id}
                                                                        className={`list-group-item d-flex align-items-center border-0 mb-1 rounded theme-badge-bg ${option.is_correct ? 'border-start border-success border-4' : ''}`}
                                                                        style={option.is_correct ? { backgroundColor: 'rgba(25, 135, 84, 0.1)' } : {}}
                                                                    >
                                                                        <i className={`fas fa-${option.is_correct ? 'check-circle text-success' : 'times-circle text-secondary'} me-3 fs-5`}></i>
                                                                        <div className="flex-grow-1 fw-medium theme-text-main">
                                                                            {option.option_text}
                                                                        </div>
                                                                        {option.is_correct && (
                                                                            <span className="badge bg-success rounded-pill px-2 py-1 ms-2">Correct</span>
                                                                        )}
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="ms-3">
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-danger shadow-sm"
                                                            onClick={() => deleteQuestion(question.question_id)}
                                                            title="Delete Question"
                                                        >
                                                            <i className="fas fa-trash"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Add Question Modal */}
                {showModal && (
                    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}>
                        <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                            <div className="modal-content border theme-border shadow-lg rounded-4 theme-card">
                                <div className="modal-header bg-primary text-white border-bottom-0 pb-3 pt-4 px-4">
                                    <h5 className="modal-title fw-bold"><i className="fas fa-plus-circle me-2"></i>Add New Question</h5>
                                    <button type="button" className="btn-close btn-close-white" onClick={handleCloseModal} aria-label="Close"></button>
                                </div>

                                <form onSubmit={submitAddQuestion} encType="multipart/form-data">
                                    <div className="modal-body p-4 theme-badge-bg" style={{ maxHeight: '65vh', overflowY: 'auto' }}>
                                        <div className="card border theme-border shadow-sm mb-4 theme-card">
                                            <div className="card-body p-4">
                                                <div className="mb-4">
                                                    <label htmlFor="question_text" className="form-label fw-bold theme-text-main">Question Text <span className="text-danger">*</span></label>
                                                    <textarea
                                                        className={`form-control theme-badge-bg theme-text-main theme-border ${addQuestionForm.errors.question_text ? 'is-invalid' : ''}`}
                                                        id="question_text"
                                                        rows="3"
                                                        value={addQuestionForm.data.question_text}
                                                        onChange={e => addQuestionForm.setData('question_text', e.target.value)}
                                                        required
                                                    ></textarea>
                                                    {addQuestionForm.errors.question_text && <div className="invalid-feedback">{addQuestionForm.errors.question_text}</div>}
                                                </div>

                                                <div className="row g-3 mb-4">
                                                    <div className="col-md-6">
                                                        <label htmlFor="question_type" className="form-label fw-bold theme-text-main">Question Type <span className="text-danger">*</span></label>
                                                        <select
                                                            className="form-select theme-badge-bg theme-text-main theme-border"
                                                            id="question_type"
                                                            value={addQuestionForm.data.question_type}
                                                            onChange={e => {
                                                                addQuestionForm.setData({
                                                                    ...addQuestionForm.data,
                                                                    question_type: e.target.value,
                                                                    correct_option: null,
                                                                    correct_options: []
                                                                });
                                                            }}
                                                            required
                                                        >
                                                            <option value="multiple_choice">Multiple Choice</option>
                                                            <option value="single_choice">Single Choice</option>
                                                        </select>
                                                    </div>

                                                    <div className="col-md-6">
                                                        <label htmlFor="points" className="form-label fw-bold theme-text-main">Points <span className="text-danger">*</span></label>
                                                        <input
                                                            type="number"
                                                            className={`form-control theme-badge-bg theme-text-main theme-border ${addQuestionForm.errors.points ? 'is-invalid' : ''}`}
                                                            id="points"
                                                            min="1"
                                                            value={addQuestionForm.data.points}
                                                            onChange={e => addQuestionForm.setData('points', e.target.value)}
                                                            required
                                                        />
                                                    </div>
                                                </div>

                                                <div className="mb-0">
                                                    <label htmlFor="question_image" className="form-label fw-bold theme-text-main d-block">
                                                        Question Image <span className="text-muted fw-normal">(optional)</span>
                                                    </label>
                                                    <input
                                                        className={`form-control theme-badge-bg theme-text-main theme-border ${addQuestionForm.errors.question_image ? 'is-invalid' : ''}`}
                                                        type="file"
                                                        id="question_image"
                                                        accept="image/*"
                                                        ref={questionImageInputRef}
                                                        onChange={e => addQuestionForm.setData('question_image', e.target.files[0])}
                                                    />
                                                    {addQuestionForm.errors.question_image && <div className="invalid-feedback">{addQuestionForm.errors.question_image}</div>}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="card border theme-border shadow-sm theme-card">
                                            <div className="card-header theme-card pt-4 pb-2 border-bottom-0">
                                                <h5 className="fw-bold mb-1 theme-text-main">Options</h5>
                                                <p className="text-muted small mb-0">Check the correct answers (minimum 2 options required)</p>
                                            </div>
                                            <div className="card-body p-4 pt-3">
                                                {addQuestionForm.data.options.map((optionText, index) => {
                                                    const inputType = addQuestionForm.data.question_type === 'single_choice' ? 'radio' : 'checkbox';

                                                    return (
                                                        <div key={index} className="d-flex align-items-center mb-3 p-3 theme-card border theme-border rounded-3 shadow-sm">
                                                            <div className="form-check me-3 mb-0 pt-1">
                                                                <input
                                                                    className="form-check-input mt-0 fs-5"
                                                                    type={inputType}
                                                                    name={`correct_options_group`}
                                                                    id={`option_${index}`}
                                                                    checked={isOptionCorrect(index)}
                                                                    onChange={e => handleCorrectChange(index, e.target.checked)}
                                                                />
                                                                <label className="visually-hidden" htmlFor={`option_${index}`}>Correct</label>
                                                            </div>
                                                            <div className="flex-grow-1">
                                                                <input
                                                                    type="text"
                                                                    className="form-control theme-badge-bg theme-text-main theme-border"
                                                                    placeholder={`Option ${index + 1}`}
                                                                    value={optionText}
                                                                    onChange={e => handleOptionTextChange(index, e.target.value)}
                                                                    required
                                                                />
                                                            </div>
                                                            <button
                                                                type="button"
                                                                className="btn btn-sm btn-outline-danger ms-3 border-0 py-2"
                                                                onClick={() => removeOptionRow(index)}
                                                                title="Remove Option"
                                                            >
                                                                <i className="fas fa-times fs-5"></i>
                                                            </button>
                                                        </div>
                                                    );
                                                })}

                                                {addQuestionForm.errors.options && <div className="text-danger small mb-3">{addQuestionForm.errors.options}</div>}
                                                {addQuestionForm.errors.correct_option && <div className="text-danger small mb-3">{addQuestionForm.errors.correct_option}</div>}
                                                {addQuestionForm.errors.correct_options && <div className="text-danger small mb-3">{addQuestionForm.errors.correct_options}</div>}

                                                <button
                                                    type="button"
                                                    className="btn btn-outline-primary theme-text-main theme-badge-bg w-100 fw-bold border-dashed mt-2 py-2"
                                                    style={{ borderStyle: 'dashed' }}
                                                    onClick={addOptionRow}
                                                >
                                                    <i className="fas fa-plus me-2"></i> Add Another Option
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="modal-footer theme-card border-top theme-border px-4 py-3 pb-4">
                                        <button type="button" className="btn theme-badge-bg theme-text-main border theme-border fw-bold px-4" onClick={handleCloseModal}>Cancel</button>
                                        <button type="submit" className="btn btn-primary fw-bold px-4" disabled={addQuestionForm.processing}>
                                            {addQuestionForm.processing ? 'Adding...' : 'Add Question'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                )}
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
                
                .form-control:focus, .form-select:focus { background-color: var(--badge-bg); color: var(--text-main); }
                .border-dashed { border-style: dashed !important; }
                `
            }} />
        </AuthenticatedLayout>
    );
}
