import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Details({ group }) {
    const handleAddSession = () => {
        router.post(route('groups.sessions.store', group.uuid ?? group.group_id), {
            session_date: new Date().toISOString().split('T')[0],
            start_time: '12:00',
            end_time: '14:00',
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Group Details: ${group.group_name}`} />

            <div className="container-fluid py-4">
                <div className="row justify-content-center">
                    <div className="col-lg-12">
                        {/* Header */}
                        <div className="d-flex align-items-center justify-content-between mb-4 text-rtl">
                            <div className="d-flex align-items-center">
                                <Link href={route('groups.index')} className="btn btn-light rounded-circle shadow-sm ms-3 p-2">
                                    <i className="fas fa-arrow-right fa-lg"></i>
                                </Link>
                                <div>
                                    <h2 className="fw-bold text-dark mb-0">{group.group_name}</h2>
                                    <p className="text-muted small mb-0 mt-1">المادة: {group.course?.course_name} | المحاضر: {group.teacher?.teacher_name}</p>
                                </div>
                            </div>
                            <div className="d-flex gap-2">
                                <button onClick={handleAddSession} className="btn btn-primary px-4 py-2 rounded-3 shadow-sm font-ltr">
                                    <i className="fas fa-plus me-2"></i> Add New Session
                                </button>
                                <Link href={route('groups.index')} className="btn btn-outline-secondary px-4 py-2 rounded-3 shadow-sm font-ltr">
                                    <i className="fas fa-list me-2"></i> All Groups
                                </Link>
                            </div>
                        </div>

                        <div className="row g-4 text-rtl">
                            {/* Group Info & Stats */}
                            <div className="col-lg-4">
                                <div className="card border-0 shadow-sm rounded-4 mb-4 overflow-hidden">
                                    <div className="card-header bg-primary text-white py-3 px-4">
                                        <h6 className="fw-bold mb-0">معلومات المجموعة</h6>
                                    </div>
                                    <div className="card-body p-4">
                                        <div className="mb-3 d-flex justify-content-between">
                                            <span className="text-muted small">تاريخ البدء:</span>
                                            <span className="fw-bold small">{group.start_date}</span>
                                        </div>
                                        <div className="mb-3 d-flex justify-content-between">
                                            <span className="text-muted small">تاريخ الانتهاء:</span>
                                            <span className="fw-bold small">{group.end_date}</span>
                                        </div>
                                        <div className="mb-3 d-flex justify-content-between">
                                            <span className="text-muted small">المواعيد:</span>
                                            <span className="fw-bold small">{group.schedule}</span>
                                        </div>
                                        <div className="mb-3 d-flex justify-content-between">
                                            <span className="text-muted small">السعر:</span>
                                            <span className="fw-bold small">{group.price} L.E</span>
                                        </div>
                                        <hr className="opacity-10" />
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="text-center bg-light p-3 rounded-4 flex-grow-1 mx-1">
                                                <div className="fw-bold h4 mb-0">{group.students?.length || 0}</div>
                                                <div className="text-muted smaller">طالب</div>
                                            </div>
                                            <div className="text-center bg-light p-3 rounded-4 flex-grow-1 mx-1">
                                                <div className="fw-bold h4 mb-0">{group.sessions?.length || 0}</div>
                                                <div className="text-muted smaller">محاضرة</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="card border-0 shadow-sm rounded-4 mb-4">
                                    <div className="card-header bg-white border-0 py-3 px-4">
                                        <h6 className="fw-bold mb-0">قائمة الطلاب</h6>
                                    </div>
                                    <div className="card-body p-0">
                                        <div className="list-group list-group-flush">
                                            {group.students?.map((student) => (
                                                <div key={student.student_id} className="list-group-item border-0 py-3 px-4 d-flex align-items-center justify-content-between hover-bg-light transition-all">
                                                    <div className="d-flex align-items-center">
                                                        <div className="bg-info bg-opacity-10 text-info rounded-circle me-3 d-flex align-items-center justify-content-center fw-bold" style={{ width: '32px', height: '32px', fontSize: '0.8rem' }}>
                                                            {student.student_name.charAt(0)}
                                                        </div>
                                                        <span className="fw-bold small text-dark">{student.student_name}</span>
                                                    </div>
                                                    <Link href={route('student.info.show', { uuid: student.uuid })} className="text-muted">
                                                        <i className="fas fa-external-link-alt fa-xs"></i>
                                                    </Link>
                                                </div>
                                            ))}
                                            {(!group.students || group.students.length === 0) && (
                                                <div className="text-center py-4 text-muted small">لا يوجد طلاب في هذه المجموعة</div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Sessions List */}
                            <div className="col-lg-8">
                                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                                    <div className="card-header bg-white border-0 py-3 px-4">
                                        <h6 className="fw-bold mb-0">سجل المحاضرات والمهام</h6>
                                    </div>
                                    <div className="table-responsive">
                                        <table className="table table-hover align-middle mb-0">
                                            <thead className="bg-light text-muted small text-uppercase">
                                                <tr>
                                                    <th className="px-4 py-3">المحاضرة</th>
                                                    <th className="py-3">التاريخ</th>
                                                    <th className="py-3">المهام</th>
                                                    <th className="py-3 text-end px-4">إجراءات</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {group.sessions?.map((session, idx) => (
                                                    <tr key={session.id}>
                                                        <td className="px-4">
                                                            <div className="fw-bold">محاضرة #{session.id}</div>
                                                            <div className="text-muted smaller">{session.start_time} - {session.end_time}</div>
                                                        </td>
                                                        <td>{new Date(session.session_date).toLocaleDateString('ar-EG')}</td>
                                                        <td>
                                                            {session.assignments?.length > 0 ? (
                                                                <span className="badge bg-success-subtle text-success rounded-pill px-3">
                                                                    {session.assignments.length} مهام
                                                                </span>
                                                            ) : (
                                                                <span className="badge bg-light text-muted rounded-pill px-3">بدون مهام</span>
                                                            )}
                                                        </td>
                                                        <td className="px-4 text-end">
                                                            <div className="d-flex justify-content-end gap-2">
                                                                <Link href={route('groups.sessions.edit', { group: group.group_id, session: session.uuid })} className="btn btn-sm btn-outline-primary rounded-circle shadow-sm" title="تعديل">
                                                                    <i className="fas fa-edit"></i>
                                                                </Link>
                                                                <button className="btn btn-sm btn-outline-danger rounded-circle shadow-sm" title="حذف">
                                                                    <i className="fas fa-trash-alt"></i>
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                                {(!group.sessions || group.sessions.length === 0) && (
                                                    <tr>
                                                        <td colSpan="4" className="text-center py-5 text-muted">لا توجد محاضرات مسجلة لهذه المجموعة بعد</td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .text-rtl { direction: rtl; }
                .font-ltr { direction: ltr; }
                .hover-bg-light:hover { background-color: #f8f9fa; }
                .transition-all { transition: all 0.2s ease; }
            ` }} />
        </AuthenticatedLayout>
    );
}
