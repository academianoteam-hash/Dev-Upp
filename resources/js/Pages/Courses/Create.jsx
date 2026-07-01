import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Create({ course = null, teachers = [], subcourses = [] }) {
    const isEditing = !!course;

    // Form data initialization
    const { data, setData, post, put, processing, errors, reset } = useForm({
        course_name: course?.course_name || '',
        description: course?.description || '',
        subcourses: Array.isArray(course?.subcourses) ? course.subcourses : (Array.isArray(subcourses) && subcourses.length > 0 ? subcourses : [{ number: 1, name: '', duration: 10 }])
    });

    const addSubcourse = () => {
        const nextNum = data.subcourses.length + 1;
        setData('subcourses', [...data.subcourses, { number: nextNum, name: '', duration: 10 }]);
    };

    const removeSubcourse = (index) => {
        const newSubcourses = data.subcourses.filter((_, i) => i !== index);
        setData('subcourses', newSubcourses);
    };

    const handleSubcourseChange = (index, field, value) => {
        const newSubcourses = [...data.subcourses];
        newSubcourses[index][field] = value;
        setData('subcourses', newSubcourses);
    };

    const submit = (e) => {
        e.preventDefault();
        if (isEditing) {
            put(route('courses.update', course.uuid ?? course.course_id));
        } else {
            post(route('courses.store'));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title={isEditing ? "Edit Course" : "Add New Course"} />

            <div className="d-flex justify-content-between align-items-center mb-5 pb-3 border-bottom theme-border">
                <div>
                    <h1 className="h3 fw-bold mb-1 theme-text-main">{isEditing ? "Edit Course" : "Create New Course"}</h1>
                    <p className="text-muted small mb-0">
                        {isEditing ? `Update details for ${course.course_name}` : "Define your new curriculum and its modules."}
                    </p>
                </div>
                <Link href={route('courses.index')} className="btn theme-card btn-sm px-4 rounded-pill shadow-sm border theme-border theme-text-main">
                    <i className="fas fa-arrow-left me-2"></i> Back
                </Link>
            </div>

            <form onSubmit={submit} className="row g-4">
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm rounded-4 p-4 theme-card mb-4">
                        <h5 className="fw-bold mb-4 theme-text-main">Basic Information</h5>
                        <div className="mb-4">
                            <label className="form-label fw-bold small text-uppercase opacity-75 theme-text-main">Course Name</label>
                            <input
                                type="text"
                                className={`form-control form-control-lg border-0 theme-badge-bg rounded-3 theme-text-main ${errors.course_name ? 'is-invalid' : ''}`}
                                placeholder="e.g. Advanced Web Development"
                                value={data.course_name}
                                onChange={e => setData('course_name', e.target.value)}
                                required
                            />
                            {errors.course_name && <div className="invalid-feedback">{errors.course_name}</div>}
                        </div>
                        <div className="mb-0">
                            <label className="form-label fw-bold small text-uppercase opacity-75 theme-text-main">Description</label>
                            <textarea
                                className={`form-control border-0 theme-badge-bg rounded-3 theme-text-main ${errors.description ? 'is-invalid' : ''}`}
                                rows="5"
                                placeholder="Describe what students will learn..."
                                value={data.description}
                                onChange={e => setData('description', e.target.value)}
                            ></textarea>
                            {errors.description && <div className="invalid-feedback">{errors.description}</div>}
                        </div>
                    </div>

                    <div className="card border-0 shadow-sm rounded-4 p-4 theme-card">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h5 className="fw-bold mb-0 theme-text-main">Syllabus / Subcourses</h5>
                            <button type="button" onClick={addSubcourse} className="btn btn-outline-primary btn-sm rounded-pill px-3">
                                <i className="fas fa-plus me-1"></i> Add Module
                            </button>
                        </div>
 
                        <div className="subcourses-list">
                            {data.subcourses.map((sub, index) => (
                                <div key={index} className="subcourse-item p-3 rounded-4 theme-badge-bg mb-3 position-relative border theme-border">
                                    <div className="row g-3">
                                        <div className="col-md-2">
                                            <label className="form-label smaller fw-bold opacity-50 theme-text-main"># No.</label>
                                            <input
                                                type="number"
                                                className="form-control border-0 rounded-3 shadow-sm theme-card theme-text-main"
                                                value={sub.number || sub.subcourse_number || ''}
                                                onChange={e => handleSubcourseChange(index, 'number', e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="col-md-7">
                                            <label className="form-label smaller fw-bold opacity-50 theme-text-main">Module Title</label>
                                            <input
                                                type="text"
                                                className="form-control border-0 rounded-3 shadow-sm theme-card theme-text-main"
                                                placeholder="e.g. React Hooks"
                                                value={sub.name || sub.subcourse_name || ''}
                                                onChange={e => handleSubcourseChange(index, 'name', e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="col-md-2">
                                            <label className="form-label smaller fw-bold opacity-50 theme-text-main">Hours</label>
                                            <input
                                                type="number"
                                                className="form-control border-0 rounded-3 shadow-sm theme-card theme-text-main"
                                                value={sub.duration || sub.duration_hours || ''}
                                                onChange={e => handleSubcourseChange(index, 'duration', e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="col-md-1 d-flex align-items-end">
                                            <button
                                                type="button"
                                                onClick={() => removeSubcourse(index)}
                                                className="btn btn-link text-danger p-2 h-100"
                                                disabled={data.subcourses.length === 1}
                                            >
                                                <i className="fas fa-trash-alt"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm rounded-4 p-4 theme-card sticky-top" style={{ top: '100px' }}>
                        <h5 className="fw-bold mb-4 theme-text-main">Actions</h5>
                        <p className="small text-muted mb-4">
                            Review your changes carefully before saving. All subcourses will be updated or created in the database.
                        </p>
                        <button
                            type="submit"
                            className="btn btn-primary w-100 py-3 rounded-pill fw-bold shadow-sm mb-3"
                            disabled={processing}
                        >
                            {processing ? (
                                <><span className="spinner-border spinner-border-sm me-2"></span>Saving...</>
                            ) : (
                                <><i className="fas fa-save me-2"></i> {isEditing ? 'Update Course' : 'Create Course'}</>
                            )}
                        </button>
                        <Link href={route('courses.index')} className="btn theme-badge-bg w-100 py-3 rounded-pill fw-bold border theme-border theme-text-main">
                            Cancel
                        </Link>
                    </div>
                </div>
            </form>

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
                .theme-badge-bg { background-color: var(--bg-main) !important; }

                .smaller { font-size: 0.7rem; text-transform: uppercase; }
                .subcourse-item { transition: transform 0.2s; border: 1px solid transparent; }
                .subcourse-item:hover { transform: scale(1.01); border-color: var(--bs-primary); }
            `}} />
        </AuthenticatedLayout>
    );
}
