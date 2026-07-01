import React, { useState } from 'react';
import { Link, router, Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';


export default function Index({ waitingGroups, courses, stats, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [courseId, setCourseId] = useState(filters.course_id || '');
    const [status, setStatus] = useState(filters.status || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('waiting-groups.index'), { search, course_id: courseId, status }, { preserveState: true });
    };

    const handleDelete = (id, name) => {
        if (confirm(`هل أنت متأكد من حذف مجموعة الانتظار "${name}"؟`)) {
            router.delete(route('waiting-groups.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="مجموعات الانتظار" />

            <div className="container-fluid py-4 bg-light min-vh-100">
                {/* Header Section */}
                <div className="d-flex justify-content-between align-items-center mb-4 text-rtl">
                    <div>
                        <h2 className="fw-bold text-dark mb-1">
                            <i className="fas fa-users-clock text-primary me-2"></i> مجموعات الانتظار
                        </h2>
                        <p className="text-muted small mb-0">إدارة قوائم الانتظار وتوزيع الطلاب على المجموعات الدراسية</p>
                    </div>
                    <Link href={route('waiting-groups.create')} className="btn btn-primary px-4 py-2 rounded-pill shadow-sm d-flex align-items-center gap-2">
                        <i className="fas fa-plus"></i>
                        <span>إنشاء مجموعة جديدة</span>
                    </Link>
                </div>

                {/* Stats Cards */}
                <div className="row g-4 mb-4 text-rtl">
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100 stats-card">
                            <div className="card-body p-4 position-relative">
                                <div className="d-flex align-items-center justify-content-between mb-3">
                                    <div className="icon-box bg-primary bg-opacity-10 text-primary">
                                        <i className="fas fa-layer-group fa-lg"></i>
                                    </div>
                                    <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill">المجموعات</span>
                                </div>
                                <h3 className="fw-bold mb-1">{stats.total_groups}</h3>
                                <p className="text-muted small mb-0">إجمالي مجموعات الانتظار</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100 stats-card">
                            <div className="card-body p-4 position-relative">
                                <div className="d-flex align-items-center justify-content-between mb-3">
                                    <div className="icon-box bg-success bg-opacity-10 text-success">
                                        <i className="fas fa-check-circle fa-lg"></i>
                                    </div>
                                    <span className="badge bg-success bg-opacity-10 text-success rounded-pill">نشط</span>
                                </div>
                                <h3 className="fw-bold mb-1">{stats.active_groups}</h3>
                                <p className="text-muted small mb-0">مجموعات بانتظار اكتمال العدد</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100 stats-card">
                            <div className="card-body p-4 position-relative">
                                <div className="d-flex align-items-center justify-content-between mb-3">
                                    <div className="icon-box bg-warning bg-opacity-10 text-warning">
                                        <i className="fas fa-user-clock fa-lg"></i>
                                    </div>
                                    <span className="badge bg-warning bg-opacity-10 text-warning rounded-pill">بالانتظار</span>
                                </div>
                                <h3 className="fw-bold mb-1">{stats.total_waiting_students}</h3>
                                <p className="text-muted small mb-0">طلاب لم يتم التواصل معهم</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100 stats-card">
                            <div className="card-body p-4 position-relative">
                                <div className="d-flex align-items-center justify-content-between mb-3">
                                    <div className="icon-box bg-info bg-opacity-10 text-info">
                                        <i className="fas fa-user-check fa-lg"></i>
                                    </div>
                                    <span className="badge bg-info bg-opacity-10 text-info rounded-pill">تمت الموافقة</span>
                                </div>
                                <h3 className="fw-bold mb-1">{stats.total_approved_students}</h3>
                                <p className="text-muted small mb-0">طلاب بانتظار بدء الكورس</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters Section */}
                <div className="card border-0 shadow-sm rounded-4 mb-4 text-rtl">
                    <div className="card-body p-3">
                        <form onSubmit={handleSearch} className="row g-3 align-items-center">
                            <div className="col-md-4">
                                <div className="input-group">
                                    <span className="input-group-text bg-transparent border-end-0 text-muted">
                                        <i className="fas fa-search"></i>
                                    </span>
                                    <input
                                        type="text"
                                        className="form-control border-start-0"
                                        placeholder="بحث باسم المجموعة..."
                                        value={search}
                                        onChange={e => setSearch(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="col-md-3">
                                <select className="form-select" value={courseId} onChange={e => setCourseId(e.target.value)}>
                                    <option value="">كل الكورسات</option>
                                    {courses.map(course => (
                                        <option key={course.course_id} value={course.course_id}>{course.course_name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-md-3">
                                <select className="form-select" value={status} onChange={e => setStatus(e.target.value)}>
                                    <option value="">كل الحالات</option>
                                    <option value="active">نشط</option>
                                    <option value="inactive">غير نشط</option>
                                    <option value="full">مكتمل</option>
                                </select>
                            </div>
                            <div className="col-md-2">
                                <button type="submit" className="btn btn-dark w-100 rounded-pill">
                                    تصفية النتائج
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Groups Table */}
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden text-rtl">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light text-muted small text-uppercase">
                                <tr>
                                    <th className="px-4 py-3 border-0">اسم المجموعة</th>
                                    <th className="px-4 py-3 border-0">الكورس</th>
                                    <th className="px-4 py-3 border-0 text-center">الطلاب</th>
                                    <th className="px-4 py-3 border-0">بانتظار الموافقة</th>
                                    <th className="px-4 py-3 border-0">الحالة</th>
                                    <th className="px-4 py-3 border-0 text-center">الإجراءات</th>
                                </tr>
                            </thead>
                            <tbody>
                                {waitingGroups.data.length > 0 ? waitingGroups.data.map(group => (
                                    <tr key={group.id} className="border-bottom border-light">
                                        <td className="px-4 py-4">
                                            <div className="d-flex align-items-center gap-3">
                                                <div className="group-avatar bg-primary bg-opacity-10 text-primary">
                                                    <i className="fas fa-folder"></i>
                                                </div>
                                                <div>
                                                    <h6 className="fw-bold mb-0">{group.group_name}</h6>
                                                    <small className="text-muted">أضيف بواسطة: {group.creator?.name || 'غير معروف'}</small>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <span className="badge bg-light text-dark border rounded-pill px-3 py-2 fw-normal">
                                                {group.course?.course_name}
                                                {group.subcourse && <span className="text-muted ms-1 small">- {group.subcourse.subcourse_name}</span>}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4 text-center">
                                            <div className="progress rounded-pill overflow-hidden" style={{ height: '8px', width: '100px', margin: '0 auto' }}>
                                                <div
                                                    className={`progress-bar rounded-pill ${group.total_students >= group.max_students ? 'bg-danger' : 'bg-primary'}`}
                                                    style={{ width: `${(group.total_students / group.max_students) * 100}%` }}
                                                ></div>
                                            </div>
                                            <small className="text-muted mt-1 d-block fw-bold">
                                                {group.total_students} / {group.max_students}
                                            </small>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="d-flex gap-2">
                                                <span className="badge bg-warning bg-opacity-10 text-dark rounded-pill fw-normal px-3">
                                                    {group.waiting_count} بانتظار
                                                </span>
                                                <span className="badge bg-success bg-opacity-10 text-dark rounded-pill fw-normal px-3">
                                                    {group.approved_count} تم القبول
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <span className={`badge rounded-pill px-3 py-2 fw-bold small ${group.status === 'active' ? 'bg-success text-white' :
                                                group.status === 'full' ? 'bg-danger text-white' : 'bg-secondary text-white'
                                                }`}>
                                                {group.status === 'active' ? 'نشط' :
                                                    group.status === 'full' ? 'مكتمل' : 'غير نشط'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4 text-center">
                                            <div className="d-flex justify-content-center gap-2">
                                                <Link href={route('waiting-groups.show', group.uuid)} className="btn btn-sm btn-light rounded-pill px-3">
                                                    <i className="fas fa-eye text-primary me-1"></i> عرض
                                                </Link>
                                                <Link href={route('waiting-groups.edit', group.uuid)} className="btn btn-sm btn-light rounded-pill px-3">
                                                    <i className="fas fa-edit text-info"></i>
                                                </Link>
                                                <button onClick={() => handleDelete(group.id, group.group_name)} className="btn btn-sm btn-light rounded-pill px-3">
                                                    <i className="fas fa-trash-alt text-danger"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="6" className="text-center py-5 text-muted">
                                            <i className="fas fa-inbox fa-3x mb-3 opacity-25"></i>
                                            <h5 className="fw-bold">لا يوجد مجموعات حالياً</h5>
                                            <p className="small mb-0">جرب تغيير معايير البحث أو أنشئ مجموعة جديدة</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pagination (Optional) */}
                {waitingGroups.links && waitingGroups.links.length > 3 && (
                    <div className="mt-4 d-flex justify-content-center">
                        {/* Custom pagination UI or using a component */}
                        <div className="pagination-container bg-white p-2 rounded-pill shadow-sm">
                            {waitingGroups.links.map((link, i) => (
                                <Link
                                    key={i}
                                    href={link.url}
                                    className={`btn btn-sm border-0 rounded-circle mx-1 ${link.active ? 'btn-primary' : 'btn-white text-muted'}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    onClick={(e) => !link.url && e.preventDefault()}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .text-rtl { direction: rtl; }
                .icon-box {
                    width: 48px;
                    height: 48px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 12px;
                }
                .group-avatar {
                    width: 40px;
                    height: 40px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 10px;
                    font-size: 1.2rem;
                }
                .stats-card {
                    transition: transform 0.2s, box-shadow 0.2s;
                }
                .stats-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 0.5rem 1.5rem rgba(0,0,0,0.1) !important;
                }
                .cursor-pointer { cursor: pointer; }
                .pagination-container .btn {
                    width: 36px;
                    height: 36px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    padding: 0;
                }
            ` }} />
        </AuthenticatedLayout>
    );
}
