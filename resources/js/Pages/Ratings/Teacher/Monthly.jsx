import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Monthly({ group, students, existingRatings, month, year }) {
    const { data, setData, post, processing, errors } = useForm({
        group_id: group.group_id,
        month: month,
        year: year,
        ratings: existingRatings || {}
    });

    const handleRatingChange = (studentId, value) => {
        setData('ratings', {
            ...data.ratings,
            [studentId]: value
        });
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('ratings.save_monthly'), {
            preserveScroll: true,
            onSuccess: () => {
                // Flash message handled by layout
            }
        });
    };

    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const arabicMonths = [
        "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
        "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
    ];

    return (
        <AuthenticatedLayout>
            <Head title={`Monthly Ratings - ${group.group_name}`} />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <div>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb small mb-1">
                                <li className="breadcrumb-item"><Link href={route('dashboard')}>Dashboard</Link></li>
                                <li className="breadcrumb-item active">Monthly Ratings</li>
                            </ol>
                        </nav>
                        <h1 className="h3 mb-0 fw-bold text-dark">
                            <i className="fas fa-calendar-check text-primary me-2"></i>
                            Monthly Ratings / التقييمات الشهرية
                        </h1>
                        <p className="text-muted mb-0">{group.group_name} ({group.course_name})</p>
                    </div>
                    <div className="mt-3 mt-sm-0">
                        <div className="badge bg-white text-primary border border-primary-subtle rounded-pill px-4 py-2 fs-6 shadow-sm">
                            {months[month - 1]} {year} - {arabicMonths[month - 1]} {year}
                        </div>
                    </div>
                </div>

                <div className="row justify-content-center">
                    <div className="col-xl-9 col-lg-10">
                        <form onSubmit={submit}>
                            <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4">
                                <div className="card-header bg-white py-3 px-4 border-bottom d-flex align-items-center justify-content-between">
                                    <h5 className="mb-0 fw-bold">Student Performance / أداء الطلاب</h5>
                                    <span className="small text-muted">{students.length} Students</span>
                                </div>
                                <div className="card-body p-0">
                                    <div className="table-responsive">
                                        <table className="table table-hover align-middle mb-0">
                                            <thead className="bg-light">
                                                <tr className="text-rtl">
                                                    <th className="px-4 py-3 border-0" style={{ width: '40%' }}>Student Name / اسم الطالب</th>
                                                    <th className="py-3 border-0 text-center" style={{ width: '50%' }}>Rating / التقييم</th>
                                                    <th className="px-4 py-3 border-0 text-end" style={{ width: '10%' }}>Value</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {students.map((student) => (
                                                    <tr key={student.student_id}>
                                                        <td className="px-4 py-4">
                                                            <div className="d-flex align-items-center">
                                                                <div className="avatar-sm rounded-circle bg-primary-subtle text-primary d-flex align-items-center justify-content-center fw-bold me-3">
                                                                    {student.student_name[0]}
                                                                </div>
                                                                <div>
                                                                    <div className="fw-bold text-dark">{student.student_name}</div>
                                                                    <div className="extra-small text-muted">ID: {student.student_id}</div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="py-4 text-center">
                                                            <div className="rating-input d-flex align-items-center justify-content-center gap-2">
                                                                {[1, 2, 3, 4, 5].map((star) => (
                                                                    <button
                                                                        key={star}
                                                                        type="button"
                                                                        className={`btn btn-link p-1 text-decoration-none shadow-none star-btn ${star <= (data.ratings[student.student_id] || 0) ? 'text-warning' : 'text-light border-star'}`}
                                                                        onClick={() => handleRatingChange(student.student_id, star)}
                                                                    >
                                                                        <i className="fas fa-star fa-2x"></i>
                                                                    </button>
                                                                ))}
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-sm btn-link text-muted ms-2 p-0 text-decoration-none"
                                                                    onClick={() => handleRatingChange(student.student_id, 0)}
                                                                >
                                                                    <i className="fas fa-undo"></i>
                                                                </button>
                                                            </div>
                                                        </td>
                                                        <td className="px-4 py-4 text-end">
                                                            <span className={`fw-bold fs-5 ${data.ratings[student.student_id] > 0 ? 'text-dark' : 'text-muted opacity-25'}`}>
                                                                {data.ratings[student.student_id] || 0}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="card-footer bg-white py-4 px-4 border-top text-center">
                                    <button
                                        type="submit"
                                        className="btn btn-primary btn-lg rounded-pill px-5 shadow-sm fw-bold"
                                        disabled={processing}
                                    >
                                        {processing ? (
                                            <><span className="spinner-border spinner-border-sm me-2"></span> Saving...</>
                                        ) : (
                                            <><i className="fas fa-save me-2"></i> Save Ratings / حفظ التقييمات</>
                                        )}
                                    </button>
                                    <p className="extra-small text-muted mt-3 mb-0">
                                        Note: Ratings are on a scale of 1-5. Zero means no rating for this student.
                                    </p>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .avatar-sm { width: 40px; height: 40px; }
                .extra-small { font-size: 0.75rem; }
                .text-rtl { direction: rtl; }
                .star-btn { transition: transform 0.2s; }
                .star-btn:hover { transform: scale(1.2); }
                .border-star { -webkit-text-stroke: 1px #dee2e6; color: transparent; }
                .table thead th { font-weight: 600; font-size: 0.85rem; }
            ` }} />
        </AuthenticatedLayout>
    );
}
