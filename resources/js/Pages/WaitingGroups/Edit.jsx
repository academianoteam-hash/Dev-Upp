import React, { useState } from 'react';
import { useForm, Link, Head, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Edit({
    groupId,
    groupName: initialGroupName,
    waitingGroup,
    students,
    course,
    courses,
    allStudents
}) {
    const [groupName, setGroupName] = useState(initialGroupName);
    const [isEditingName, setIsEditingName] = useState(false);

    // Form for Adding Student to Group
    const { data: addData, setData: setAddData, post: postAdd, processing: adding, errors: addErrors, reset: resetAdd } = useForm({
        booking_id: '',
        group_name: initialGroupName,
        course_id: course.id,
        subcourse_id: waitingGroup.subcourse_id || '',
    });

    const handleUpdateGroupName = () => {
        router.put(route('waiting-groups.update', groupId), {
            group_name: groupName,
            course_id: course.id
        }, {
            onSuccess: () => setIsEditingName(false)
        });
    };

    const handleAddStudent = (e) => {
        e.preventDefault();
        postAdd(route('bookings.add-waiting-group'), {
            onSuccess: () => resetAdd('booking_id')
        });
    };

    const handleRemoveStudent = (studentId) => {
        if (confirm('Are you sure you want to remove this student from the waiting group?')) {
            router.delete(route('waiting-groups.remove-student', studentId));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Group: ${groupName}`} />

            <div className="container-fluid py-4">
                <div className="row justify-content-center">
                    <div className="col-lg-12">
                        {/* Header */}
                        <div className="d-flex align-items-center justify-content-between mb-4 text-rtl">
                            <div className="d-flex align-items-center">
                                <Link href={route('waiting-groups.index')} className="btn btn-light rounded-circle shadow-sm ms-3 p-2">
                                    <i className="fas fa-arrow-right fa-lg"></i>
                                </Link>
                                <div>
                                    <div className="d-flex align-items-center gap-3">
                                        {isEditingName ? (
                                            <div className="input-group input-group-lg shadow-sm rounded-3 overflow-hidden">
                                                <input
                                                    type="text"
                                                    className="form-control border-0 px-4"
                                                    value={groupName}
                                                    onChange={e => setGroupName(e.target.value)}
                                                />
                                                <button className="btn btn-primary px-4" onClick={handleUpdateGroupName}>حفظ</button>
                                                <button className="btn btn-light px-4 border" onClick={() => { setGroupName(initialGroupName); setIsEditingName(false); }}>إلغاء</button>
                                            </div>
                                        ) : (
                                            <>
                                                <h2 className="fw-bold text-dark mb-0">{groupName}</h2>
                                                <button className="btn btn-sm btn-light rounded-circle text-primary shadow-sm" onClick={() => setIsEditingName(true)}>
                                                    <i className="fas fa-edit"></i>
                                                </button>
                                            </>
                                        )}
                                    </div>
                                    <p className="text-muted small mb-0 mt-1">كورس: {course.course_name} | {students.length} طالب</p>
                                </div>
                            </div>
                            <div className="d-flex gap-2">
                                <Link href={route('waiting-groups.move-to-active', groupId)} className="btn btn-success px-4 py-2 rounded-3 shadow-sm">
                                    <i className="fas fa-check-double me-2"></i> ترحيل لمجموعة فعلية
                                </Link>
                            </div>
                        </div>

                        <div className="row g-4 text-rtl">
                            {/* Students List */}
                            <div className="col-lg-8">
                                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                                    <div className="card-header bg-white border-0 py-3 px-4 d-flex align-items-center justify-content-between">
                                        <h6 className="fw-bold mb-0">قائمة الطلاب في المجموعة</h6>
                                        <div className="badge bg-primary rounded-pill px-3">{students.length} طلاب</div>
                                    </div>
                                    <div className="table-responsive">
                                        <table className="table table-hover align-middle mb-0">
                                            <thead className="bg-light text-muted small text-uppercase">
                                                <tr>
                                                    <th className="px-4 py-3">الطالب</th>
                                                    <th className="py-3">تاريخ الإضافة</th>
                                                    <th className="py-3">الدرجة</th>
                                                    <th className="py-3 text-end">إجراءات</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {students.length > 0 ? (
                                                    students.map((student) => (
                                                        <tr key={student.id}>
                                                            <td className="px-4">
                                                                <div className="d-flex align-items-center">
                                                                    <div className="avatar-initials bg-info bg-opacity-10 text-info rounded-circle me-3 d-flex align-items-center justify-content-center fw-bold" style={{ width: '35px', height: '35px' }}>
                                                                        {student.booking?.name?.charAt(0)}
                                                                    </div>
                                                                    <div>
                                                                        <div className="fw-bold text-dark">{student.booking?.name}</div>
                                                                        <div className="text-muted smaller" style={{ fontSize: '0.7rem' }}>{student.booking?.phone}</div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="text-muted small">{new Date(student.created_at).toLocaleDateString('ar-EG')}</td>
                                                            <td>
                                                                <span className="badge bg-light text-dark rounded-pill px-2">
                                                                    {student.booking?.placement_exam_grade || '--'}%
                                                                </span>
                                                            </td>
                                                            <td className="px-4 text-end">
                                                                <div className="d-flex justify-content-end gap-2">
                                                                    <Link href={route('bookings.transfer-group', { booking_id: student.booking_id, current_group: groupId })} className="btn btn-sm btn-outline-warning rounded-circle shadow-sm" title="نقل لمجموعة أخرى">
                                                                        <i className="fas fa-exchange-alt"></i>
                                                                    </Link>
                                                                    <button onClick={() => handleRemoveStudent(student.id)} className="btn btn-sm btn-outline-danger rounded-circle shadow-sm" title="حذف من المجموعة">
                                                                        <i className="fas fa-user-minus"></i>
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan="4" className="text-center py-5 text-muted">لا يوجد طلاب في هذه المجموعة حالياً</td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>

                            {/* Sidebar Actions */}
                            <div className="col-lg-4">
                                {/* Add Student Card */}
                                <div className="card border-0 shadow-sm rounded-4 mb-4">
                                    <div className="card-header bg-white border-0 py-3 px-4">
                                        <h6 className="fw-bold mb-0 text-primary"><i className="fas fa-plus-circle me-2"></i> إضافة طالب للمجموعة</h6>
                                    </div>
                                    <div className="card-body p-4 pt-0">
                                        <form onSubmit={handleAddStudent}>
                                            <div className="mb-3">
                                                <label className="form-label small fw-bold text-muted">اختار الطالب</label>
                                                <select
                                                    className={`form-select bg-light border-0 py-2 rounded-3 shadow-none ${addErrors.booking_id ? 'is-invalid' : ''}`}
                                                    value={addData.booking_id}
                                                    onChange={e => setAddData('booking_id', e.target.value)}
                                                    required
                                                >
                                                    <option value="">بحث عن طالب...</option>
                                                    {allStudents.map(s => (
                                                        <option key={s.id} value={s.id}>{s.name} ({s.phone})</option>
                                                    ))}
                                                </select>
                                                {addErrors.booking_id && <div className="invalid-feedback">{addErrors.booking_id}</div>}
                                            </div>
                                            <button
                                                type="submit"
                                                className="btn btn-primary w-100 py-2 rounded-3 shadow-sm mt-2"
                                                disabled={adding}
                                            >
                                                {adding ? 'جاري الإضافة...' : 'إضافة الآن'}
                                            </button>
                                        </form>
                                    </div>
                                </div>

                                <div className="p-4 bg-light rounded-4 border border-light">
                                    <h6 className="fw-bold mb-2 small"><i className="fas fa-cog me-2"></i> خيارات المجموعة</h6>
                                    <div className="d-grid gap-2 mt-3">
                                        <button className="btn btn-white btn-sm text-start border shadow-sm rounded-3">
                                            <i className="fas fa-download me-2 text-muted"></i> تحميل كشف الطلاب (PDF)
                                        </button>
                                        <button className="btn btn-white btn-sm text-start border shadow-sm rounded-3 text-danger">
                                            <i className="fas fa-trash-alt me-2"></i> حذف المجموعة نهائياً
                                        </button>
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
                .cursor-pointer { cursor: pointer; }
                .avatar-initials { font-size: 1rem; }
            ` }} />
        </AuthenticatedLayout>
    );
}
