import React, { useState, useMemo } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Swal from 'sweetalert2';

export default function WaitingGroupsShow({ waitingGroup, availableStudents }) {
    const [showAddStudents, setShowAddStudents] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedStudentIds, setSelectedStudentIds] = useState(new Set());

    const { data: bulkData, setData: setBulkData, post: postBulk, processing: bulkProcessing, errors: bulkErrors, reset: resetBulk } = useForm({
        student_ids: [],
        bulk_placement_exam_grade: '',
        bulk_assigned_level: '',
        bulk_notes: ''
    });

    const waitingStudents = waitingGroup.waiting_students || [];
    const waitingCount = waitingGroup.waiting_count || 0;
    const approvedCount = waitingGroup.approved_count || 0;

    const StatusBadge = ({ status }) => {
        if (status === 'full' || waitingGroup.is_full) {
            return <span className="badge bg-danger bg-opacity-10 text-danger border border-danger px-3 py-2 rounded-pill"><i className="fas fa-exclamation-triangle me-1"></i> مكتمل</span>;
        }
        switch (status) {
            case 'active': return <span className="badge bg-success bg-opacity-10 text-success border border-success px-3 py-2 rounded-pill"><i className="fas fa-check-circle me-1"></i> نشط</span>;
            case 'inactive': return <span className="badge bg-secondary bg-opacity-10 text-secondary border border-secondary px-3 py-2 rounded-pill"><i className="fas fa-pause-circle me-1"></i> غير نشط</span>;
            default: return <span className="badge bg-primary bg-opacity-10 text-primary border border-primary px-3 py-2 rounded-pill">{status === 'active' ? 'نشط' : status}</span>;
        }
    };

    const StudentStatusBadge = ({ status }) => {
        switch (status) {
            case 'waiting': return <span className="badge bg-warning bg-opacity-10 text-warning border border-warning px-2 py-1 rounded-pill"><i className="fas fa-clock me-1"></i> قيد الانتظار</span>;
            case 'contacted': return <span className="badge bg-info bg-opacity-10 text-info border border-info px-2 py-1 rounded-pill"><i className="fas fa-phone me-1"></i> تم التواصل</span>;
            case 'approved': return <span className="badge bg-success bg-opacity-10 text-success border border-success px-2 py-1 rounded-pill"><i className="fas fa-check-circle me-1"></i> تم القبول</span>;
            case 'canceled': return <span className="badge bg-danger bg-opacity-10 text-danger border border-danger px-2 py-1 rounded-pill"><i className="fas fa-times-circle me-1"></i> ملغي</span>;
            default: return <span className="badge bg-secondary">{status}</span>;
        }
    };

    const handleDeleteGroup = () => {
        Swal.fire({
            title: 'هل أنت متأكد؟',
            text: "سيتم حذف المجموعة بشكل نهائي مع جميع الطلاب بداخلها!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'نعم، احذف المجموعة',
            cancelButtonText: 'إلغاء'
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('waiting-groups.destroy', waitingGroup.id));
            }
        });
    };

    const handleRemoveStudent = (studentId) => {
        Swal.fire({
            title: 'إزالة الطالب؟',
            text: "سيتم إزالة الطالب من هذه المجموعة فقط.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'نعم، إزالة',
            cancelButtonText: 'إلغاء'
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('waiting-groups.remove-student', [waitingGroup.id, studentId]), {
                    preserveScroll: true
                });
            }
        });
    };

    const filteredStudents = useMemo(() => {
        if (!searchQuery) return availableStudents;
        const lowerQuery = searchQuery.toLowerCase();
        return availableStudents.filter(student => {
            const name = student.student_name || '';
            const email = student.user?.email || '';
            return name.toLowerCase().includes(lowerQuery) || email.toLowerCase().includes(lowerQuery);
        });
    }, [availableStudents, searchQuery]);

    const handleStudentToggle = (studentId) => {
        const newSelected = new Set(selectedStudentIds);
        if (newSelected.has(studentId)) {
            newSelected.delete(studentId);
        } else {
            if (waitingGroup.total_students + newSelected.size >= waitingGroup.max_students) {
                Swal.fire({ icon: 'warning', title: 'السعة ممتلئة', text: `لا يمكنك إضافة طلاب أكثر من سعة المجموعة.` });
                return;
            }
            newSelected.add(studentId);
        }
        setSelectedStudentIds(newSelected);
        setBulkData('student_ids', Array.from(newSelected));
    };

    const submitBulkAdd = (e) => {
        e.preventDefault();
        postBulk(route('waiting-groups.bulk-add-students', waitingGroup.id), {
            preserveScroll: true,
            onSuccess: () => {
                setShowAddStudents(false);
                setSelectedStudentIds(new Set());
                resetBulk();
                Swal.fire({ icon: 'success', title: 'تمت إضافة الطلاب!', toast: true, position: 'top-end', timer: 3000, showConfirmButton: false });
            }
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title={`${waitingGroup.group_name} - تفاصيل المجموعة`} />

            <div className="container-fluid py-4 min-vh-100 bg-light text-rtl">
                {/* Breadcrumb & Title */}
                <div className="mb-4">
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb mb-2">
                            <li className="breadcrumb-item"><Link href={route('waiting-groups.index')}>مجموعات الانتظار</Link></li>
                            <li className="breadcrumb-item active">{waitingGroup.group_name}</li>
                        </ol>
                    </nav>
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                        <div className="d-flex align-items-center gap-3">
                            <div className="icon-box bg-primary bg-opacity-10 text-primary rounded-4 shadow-sm">
                                <i className="fas fa-users-clock fa-2x"></i>
                            </div>
                            <div>
                                <h2 className="fw-bold text-dark mb-1">{waitingGroup.group_name}</h2>
                                <div className="d-flex align-items-center gap-2">
                                    <StatusBadge status={waitingGroup.status} />
                                    <span className="text-muted small">
                                        <i className="far fa-calendar-alt me-1"></i> أنشئت في: {new Date(waitingGroup.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="d-flex gap-2">
                            <Link href={route('waiting-groups.edit', waitingGroup.id)} className="btn btn-white border shadow-sm rounded-pill px-4">
                                <i className="fas fa-edit me-2 text-warning"></i> تعديل بيانات المجموعة
                            </Link>
                            <button onClick={handleDeleteGroup} className="btn btn-white border shadow-sm rounded-pill px-4">
                                <i className="fas fa-trash me-2 text-danger"></i> حذف المجموعة
                            </button>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="row g-4 mb-4">
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 bg-white">
                            <div className="card-body p-4 text-center">
                                <div className="progress-circle mx-auto mb-3" style={{ '--percent': (waitingGroup.total_students / waitingGroup.max_students) * 100 }}>
                                    <div className="value h3 fw-bold mb-0">{waitingGroup.total_students}</div>
                                </div>
                                <h6 className="text-muted mb-1 small uppercase">إشغال المجموعة</h6>
                                <p className="mb-0 fw-bold">من أصل {waitingGroup.max_students} مقاعد</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 bg-white">
                            <div className="card-body p-4">
                                <div className="d-flex align-items-center gap-3 mb-3">
                                    <div className="icon-box-sm bg-warning bg-opacity-10 text-warning">
                                        <i className="fas fa-user-clock"></i>
                                    </div>
                                    <h6 className="text-muted mb-0 small uppercase">قيد الانتظار</h6>
                                </div>
                                <h2 className="fw-bold mb-0">{waitingCount}</h2>
                                <p className="text-muted small mb-0">طالب ينتظر التواصل</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 bg-white">
                            <div className="card-body p-4">
                                <div className="d-flex align-items-center gap-3 mb-3">
                                    <div className="icon-box-sm bg-success bg-opacity-10 text-success">
                                        <i className="fas fa-user-check"></i>
                                    </div>
                                    <h6 className="text-muted mb-0 small uppercase">تم القبول</h6>
                                </div>
                                <h2 className="fw-bold mb-0">{approvedCount}</h2>
                                <p className="text-muted small mb-0">طالب جاهز لبدء الكورس</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 bg-white">
                            <div className="card-body p-4">
                                <div className="d-flex align-items-center gap-3 mb-3">
                                    <div className="icon-box-sm bg-info bg-opacity-10 text-info">
                                        <i className="fas fa-certificate"></i>
                                    </div>
                                    <h6 className="text-muted mb-0 small uppercase">الكورس المستهدف</h6>
                                </div>
                                <h6 className="fw-bold mb-1">{waitingGroup.course?.course_name || 'غير محدد'}</h6>
                                <p className="text-muted small mb-0">{waitingGroup.subcourse?.subcourse_name || 'كل المستويات'}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Students List */}
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-5 bg-white">
                    <div className="card-header bg-white p-4 border-bottom d-flex justify-content-between align-items-center flex-wrap gap-3">
                        <div>
                            <h5 className="fw-bold mb-0 text-dark">
                                <i className="fas fa-list-ul text-primary me-2"></i> قائمة الطلاب
                            </h5>
                            <p className="text-muted small mb-0 mt-1">توضح هذه القائمة بيانات الطلاب المسجلين وحالاتهم</p>
                        </div>
                        <div className="d-flex gap-2">
                            <button onClick={() => setShowAddStudents(!showAddStudents)} className={`btn rounded-pill px-4 fw-bold shadow-sm ${showAddStudents ? 'btn-light' : 'btn-primary'}`}>
                                <i className={`fas ${showAddStudents ? 'fa-times' : 'fa-plus'} me-2`}></i>
                                {showAddStudents ? 'إلغاء الإضافة' : 'إضافة طلاب للمجموعة'}
                            </button>
                        </div>
                    </div>

                    {showAddStudents && (
                        <div className="bg-light p-4 border-bottom animate__animated animate__fadeIn">
                            <div className="row g-4">
                                <div className="col-lg-7">
                                    <div className="card border shadow-none rounded-4 bg-white h-100">
                                        <div className="card-header bg-transparent p-3 d-flex justify-content-between align-items-center">
                                            <h6 className="fw-bold mb-0">اختر من الطلاب المتاحين</h6>
                                            <div className="input-group input-group-sm w-50">
                                                <input
                                                    type="text"
                                                    className="form-control rounded-pill-start"
                                                    placeholder="بحث بالاسم أو البريد..."
                                                    value={searchQuery}
                                                    onChange={e => setSearchQuery(e.target.value)}
                                                />
                                                <span className="input-group-text bg-light rounded-pill-end border-0"><i className="fas fa-search"></i></span>
                                            </div>
                                        </div>
                                        <div className="card-body p-0 overflow-auto" style={{ maxHeight: '400px' }}>
                                            <table className="table table-hover align-middle mb-0">
                                                <thead className="bg-light sticky-top">
                                                    <tr>
                                                        <th className="px-3 py-2 text-center" style={{ width: '50px' }}>#</th>
                                                        <th className="px-3 py-2">اسم الطالب</th>
                                                        <th className="px-3 py-2">الحجز / التواصل</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {filteredStudents.length > 0 ? filteredStudents.map(student => (
                                                        <tr key={student.student_id} className={`cursor-pointer ${selectedStudentIds.has(student.student_id) ? 'table-primary bg-opacity-10' : ''}`} onClick={() => handleStudentToggle(student.student_id)}>
                                                            <td className="text-center px-3 py-3" onClick={e => e.stopPropagation()}>
                                                                <input type="checkbox" className="form-check-input" checked={selectedStudentIds.has(student.student_id)} onChange={() => handleStudentToggle(student.student_id)} />
                                                            </td>
                                                            <td className="px-3 py-3">
                                                                <div className="fw-bold text-dark">{student.student_name}</div>
                                                                <small className="text-muted">{student.user?.email}</small>
                                                            </td>
                                                            <td className="px-3 py-3 small text-muted">
                                                                <i className="fas fa-phone-alt me-1"></i> {student.user?.profile?.phone_number || 'N/A'}
                                                            </td>
                                                        </tr>
                                                    )) : (
                                                        <tr><td colSpan="3" className="text-center py-4 text-muted">لا يوجد طلاب متاحين للبحث الحالي</td></tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-5">
                                    <div className="card border shadow-none rounded-4 bg-white h-100">
                                        <div className="card-header bg-transparent p-3">
                                            <h6 className="fw-bold mb-0">إعدادات الإضافة الجماعية</h6>
                                        </div>
                                        <div className="card-body p-4">
                                            <form onSubmit={submitBulkAdd}>
                                                <div className="mb-3">
                                                    <label className="form-label fw-bold small mb-1">المستوى المحدد</label>
                                                    <select className="form-select rounded-3" value={bulkData.bulk_assigned_level} onChange={e => setBulkData('bulk_assigned_level', e.target.value)}>
                                                        <option value="">تحديد المستوى...</option>
                                                        <option value="مبتدئ">مبتدئ</option>
                                                        <option value="متوسط">متوسط</option>
                                                        <option value="متقدم">متقدم</option>
                                                    </select>
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label fw-bold small mb-1">درجة التقييم</label>
                                                    <input type="number" className="form-control rounded-3" placeholder="0 - 100" value={bulkData.bulk_placement_exam_grade} onChange={e => setBulkData('bulk_placement_exam_grade', e.target.value)} />
                                                </div>
                                                <div className="mb-4">
                                                    <label className="form-label fw-bold small mb-1">ملاحظات إضافية</label>
                                                    <textarea className="form-control rounded-3" rows="3" placeholder="اكتب أي تعليمات إضافية هنا..." value={bulkData.bulk_notes} onChange={e => setBulkData('bulk_notes', e.target.value)}></textarea>
                                                </div>
                                                <button type="submit" className="btn btn-primary w-100 py-3 rounded-pill fw-bold shadow" disabled={bulkProcessing || selectedStudentIds.size === 0}>
                                                    {bulkProcessing ? (
                                                        <><span className="spinner-border spinner-border-sm me-2"></span> جاري الإضافة...</>
                                                    ) : (
                                                        <>إضافة {selectedStudentIds.size} طلاب المختارين</>
                                                    )}
                                                </button>
                                                {selectedStudentIds.size === 0 && <p className="text-danger small text-center mt-2 fw-bold animate__animated animate__headShake">يرجى اختيار طالب واحد على الأقل</p>}
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-light text-muted small text-uppercase">
                                    <tr>
                                        <th className="px-4 py-3 border-0">الطالب</th>
                                        <th className="px-4 py-3 border-0">درجة التقييم / المستوى</th>
                                        <th className="px-4 py-3 border-0">تاريخ الانضمام</th>
                                        <th className="px-4 py-3 border-0">الحالة</th>
                                        <th className="px-4 py-3 border-0 text-center">الإجراءات</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {waitingStudents.length > 0 ? waitingStudents.map(student => (
                                        <tr key={student.id} className="border-bottom border-light">
                                            <td className="px-4 py-4">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="avatar bg-light text-primary fw-bold rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{ width: '45px', height: '45px' }}>
                                                        {(student.student?.student_name || 'ط').charAt(0)}
                                                    </div>
                                                    <div>
                                                        <h6 className="fw-bold mb-0 text-dark">{student.student?.student_name}</h6>
                                                        <small className="text-muted d-block">{student.student?.user?.email || 'بدون بريد'}</small>
                                                        <small className="text-muted d-block"><i className="fas fa-phone-alt me-1 small"></i> {student.student?.user?.profile?.phone_number || 'بدون هاتف'}</small>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-4">
                                                <div className="d-flex align-items-center gap-2">
                                                    <span className="badge bg-light text-dark border px-3 py-2 rounded-pill fw-normal">
                                                        {student.assigned_level || 'لم يحدد'}
                                                    </span>
                                                    {student.placement_exam_grade !== null && (
                                                        <span className={`fw-bold ${student.placement_exam_grade >= 50 ? 'text-success' : 'text-danger'}`}>
                                                            {student.placement_exam_grade}%
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-4 py-4">
                                                <div className="text-dark fw-medium small">{new Date(student.created_at).toLocaleDateString()}</div>
                                                <div className="text-muted extra-small">{new Date(student.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                            </td>
                                            <td className="px-4 py-4">
                                                <StudentStatusBadge status={student.status} />
                                            </td>
                                            <td className="px-4 py-4 text-center">
                                                <div className="d-flex justify-content-center gap-2">
                                                    <Link href={route('users.show', student.student?.user_id || 0)} className="btn btn-sm btn-light rounded-pill px-3 shadow-none border">
                                                        <i className="fas fa-user-circle text-primary me-1"></i> الملف
                                                    </Link>
                                                    <button onClick={() => handleRemoveStudent(student.student_id)} className="btn btn-sm btn-light rounded-pill px-3 shadow-none border">
                                                        <i className="fas fa-trash-alt text-danger"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="5" className="text-center py-5 text-muted">
                                                <div className="mb-3 opacity-25">
                                                    <i className="fas fa-user-friends fa-4x"></i>
                                                </div>
                                                <h5 className="fw-bold">لا يوجد طلاب في هذه المجموعة بعد</h5>
                                                <p className="small">استخدم زر الإضافة أعلاه لإدراج طلاب جدد في قائمة انتظار هذه المجموعة.</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .text-rtl { direction: rtl; }
                .text-ltr { direction: ltr; }
                .cursor-pointer { cursor: pointer; }
                .extra-small { font-size: 0.75rem; }
                .uppercase { text-transform: uppercase; letter-spacing: 0.5px; }

                .icon-box {
                    width: 64px;
                    height: 64px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .icon-box-sm {
                    width: 32px;
                    height: 32px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 8px;
                }

                .progress-circle {
                    width: 70px;
                    height: 70px;
                    border-radius: 50%;
                    background: radial-gradient(closest-side, white 79%, transparent 80% 100%),
                                conic-gradient(var(--bs-primary) calc(var(--percent) * 1%), var(--bs-light) 0);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .avatar {
                    background-size: cover;
                    background-position: center;
                }

                .uppercase {
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                }

                .animate__fadeIn {
                    animation-duration: 0.4s;
                }

                @media (max-width: 768px) {
                    .breadcrumb { font-size: 0.85rem; }
                    .card-body { padding: 1.25rem !important; }
                }
            ` }} />
        </AuthenticatedLayout>
    );
}
