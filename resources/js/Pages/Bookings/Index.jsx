import React, { useState } from 'react';
import { Link, router, useForm, Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Swal from 'sweetalert2';

export default function Index({ bookings, stats, filters }) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || '');
    const [filter, setFilter] = useState(filters?.waiting_filter || 'all');

    const { delete: destroy } = useForm();

    const handleDelete = (id) => {
        Swal.fire({
            title: 'هل أنت متأكد؟',
            text: "هذا سيؤدي لحذف طلب الحجز بشكل نهائي!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'نعم، حذف',
            cancelButtonText: 'إلغاء'
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('bookings.destroy', id), {
                    preserveScroll: true,
                    onSuccess: () => Swal.fire({ icon: 'success', title: 'تم الحذف بنجاح', toast: true, position: 'top-end', timer: 3000, showConfirmButton: false })
                });
            }
        });
    };

    const handleSearch = (e) => {
        const val = e.target.value;
        setSearchTerm(val);
        // Debounce actual search
        router.get(route('bookings.index'), { search: val, waiting_filter: filter }, { preserveState: true, replace: true });
    };

    const handleFilterChange = (newFilter) => {
        setFilter(newFilter);
        router.get(route('bookings.index'), { search: searchTerm, waiting_filter: newFilter }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title="طلبات الحجز" />

            <div className="container-fluid py-4 min-vh-100 bg-light text-rtl">
                {/* Header Section */}
                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                    <div>
                        <h2 className="fw-bold text-dark mb-1">طلبات الحجز</h2>
                        <p className="text-muted small mb-0">إدارة طلبات الالتحاق الجديدة وتوزيع الطلاب على مجموعات الانتظار</p>
                    </div>
                    <div className="d-flex gap-2">
                        <Link href={route('bookings.create')} className="btn btn-primary px-4 py-2 rounded-pill shadow-sm fw-bold">
                            <i className="fas fa-plus me-2"></i> إضافة طلب حجز جديد
                        </Link>
                        <Link href={route('waiting-groups.index')} className="btn btn-white border px-4 py-2 rounded-pill shadow-sm fw-bold">
                            <i className="fas fa-users-cog me-2 text-primary"></i> مجموعات الانتظار
                        </Link>
                    </div>
                </div>

                {/* Stats Summary Cards */}
                <div className="row g-4 mb-4">
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 border-start border-4 border-primary">
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-start">
                                    <div>
                                        <h6 className="text-muted mb-1 small uppercase">إجمالي الطلبات</h6>
                                        <h2 className="fw-bold mb-0">{stats?.total_bookings || 0}</h2>
                                    </div>
                                    <div className="bg-primary bg-opacity-10 text-primary rounded-3 p-2">
                                        <i className="fas fa-clipboard-list fs-4"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 border-start border-4 border-info">
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-start">
                                    <div>
                                        <h6 className="text-muted mb-1 small uppercase">طلبات هذا الشهر</h6>
                                        <h2 className="fw-bold mb-0">{stats?.new_this_month || 0}</h2>
                                    </div>
                                    <div className="bg-info bg-opacity-10 text-info rounded-3 p-2">
                                        <i className="fas fa-calendar-check fs-4"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 border-start border-4 border-success">
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-start">
                                    <div>
                                        <h6 className="text-muted mb-1 small uppercase">في مجموعات انتظار</h6>
                                        <h2 className="fw-bold mb-0">{stats?.in_waiting_groups || 0}</h2>
                                    </div>
                                    <div className="bg-success bg-opacity-10 text-success rounded-3 p-2">
                                        <i className="fas fa-user-tag fs-4"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card border-0 shadow-sm rounded-4 h-100 border-start border-4 border-warning">
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-start">
                                    <div>
                                        <h6 className="text-muted mb-1 small uppercase">لم يتم تخصيصهم</h6>
                                        <h2 className="fw-bold mb-0">{stats?.pending_contact || 0}</h2>
                                    </div>
                                    <div className="bg-warning bg-opacity-10 text-warning rounded-3 p-2">
                                        <i className="fas fa-user-clock fs-4"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters Row */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                    <div className="card-body p-3">
                        <div className="row g-3 align-items-center">
                            <div className="col-md-6">
                                <div className="input-group bg-light rounded-pill border-0 overflow-hidden px-2 py-1">
                                    <span className="input-group-text bg-transparent border-0"><i className="fas fa-search text-muted"></i></span>
                                    <input
                                        type="text"
                                        className="form-control border-0 bg-transparent py-2 shadow-none"
                                        placeholder="بحث بالاسم، البريد، أو رقم الهاتف..."
                                        value={searchTerm}
                                        onChange={handleSearch}
                                    />
                                </div>
                            </div>
                            <div className="col-md-6 d-flex justify-content-md-end gap-2 flex-wrap">
                                <span className="small text-muted align-self-center me-2">فلترة حسب الحالة:</span>
                                <button className={`btn btn-sm rounded-pill px-3 ${filter === 'all' ? 'btn-primary shadow-sm' : 'btn-white border'}`} onClick={() => handleFilterChange('all')}>الكل</button>
                                <button className={`btn btn-sm rounded-pill px-3 ${filter === 'in_groups' ? 'btn-success shadow-sm text-white' : 'btn-white border'}`} onClick={() => handleFilterChange('in_groups')}>مخصص لمجموعات</button>
                                <button className={`btn btn-sm rounded-pill px-3 ${filter === 'not_in_groups' ? 'btn-warning shadow-sm text-white' : 'btn-white border'}`} onClick={() => handleFilterChange('not_in_groups')}>غير مخصص بعد</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Table Card */}
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4 bg-white">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light text-muted small text-uppercase">
                                <tr>
                                    <th className="px-4 py-3 border-0">اسم الطالب</th>
                                    <th className="py-3 border-0">بيانات التواصل</th>
                                    <th className="py-3 border-0">العمر</th>
                                    <th className="py-3 border-0">درجة التقييم</th>
                                    <th className="py-3 border-0">مجموعات الانتظار</th>
                                    <th className="py-3 border-0">تاريخ الطلب</th>
                                    <th className="px-4 py-3 border-0 text-center">الإجراءات</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.data.length > 0 ? (
                                    bookings.data.map((booking) => (
                                        <tr key={booking.id} className="border-bottom border-light">
                                            <td className="px-4 py-4">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="avatar-letter bg-primary bg-opacity-10 text-primary fw-bold rounded-circle d-flex align-items-center justify-content-center shadow-sm">
                                                        {booking.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <div className="fw-bold text-dark">{booking.name}</div>
                                                        <small className="text-muted extra-small">ID: #{booking.id}</small>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4">
                                                <div className="small text-dark mb-1">
                                                    <i className="far fa-envelope me-2 text-muted"></i> {booking.email}
                                                </div>
                                                <div className="small text-dark">
                                                    <i className="fas fa-phone-alt me-2 text-muted"></i> <span className="text-ltr">{booking.phone}</span>
                                                </div>
                                            </td>
                                            <td className="py-4 font-monospace">{booking.age} سنة</td>
                                            <td className="py-4">
                                                {booking.placement_exam_grade !== null ? (
                                                    <div className="d-flex align-items-center gap-2">
                                                        <div className="progress rounded-pill bg-light" style={{ width: '60px', height: '8px' }}>
                                                            <div className={`progress-bar rounded-pill ${booking.placement_exam_grade >= 80 ? 'bg-success' : (booking.placement_exam_grade >= 50 ? 'bg-info' : 'bg-warning')}`} style={{ width: `${booking.placement_exam_grade}%` }}></div>
                                                        </div>
                                                        <span className="fw-bold small">{booking.placement_exam_grade}%</span>
                                                    </div>
                                                ) : (
                                                    <span className="text-muted italic small">لم يتم التقييم</span>
                                                )}
                                            </td>
                                            <td className="py-4">
                                                {booking.waiting_groups && booking.waiting_groups.length > 0 ? (
                                                    <div className="d-flex flex-wrap gap-1">
                                                        {booking.waiting_groups.map((group, idx) => (
                                                            <span key={idx} className="badge bg-light text-primary border border-primary border-opacity-25 rounded-pill px-2 py-1 extra-small">
                                                                {group.group_name}
                                                            </span>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <span className="badge bg-danger bg-opacity-10 text-danger border border-danger border-opacity-10 rounded-pill px-2 py-1 extra-small">
                                                        غير مسجل
                                                    </span>
                                                )}
                                            </td>
                                            <td className="py-4 small">
                                                <div className="fw-medium text-dark">{booking.date}</div>
                                                <div className="text-muted extra-small">{booking.time}</div>
                                            </td>
                                            <td className="px-4 py-4 text-center">
                                                <div className="d-flex justify-content-center gap-2">
                                                    <Link href={route('bookings.edit', booking.uuid)} className="btn btn-sm btn-light rounded-circle shadow-sm border p-0 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }} title="تعديل">
                                                        <i className="fas fa-edit text-info"></i>
                                                    </Link>
                                                    <Link href={route('bookings.waiting-group', booking.uuid)} className="btn btn-sm btn-light rounded-circle shadow-sm border p-0 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }} title="إضافة لمجموعة">
                                                        <i className="fas fa-user-plus text-success"></i>
                                                    </Link>
                                                    <button onClick={() => handleDelete(booking.id)} className="btn btn-sm btn-light rounded-circle shadow-sm border p-0 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }} title="حذف">
                                                        <i className="fas fa-trash-alt text-danger"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7" className="text-center py-5">
                                            <div className="p-4 opacity-50">
                                                <i className="fas fa-search-minus fa-4x mb-3 text-muted"></i>
                                                <h5 className="fw-bold">لا توجد حتائج بحت</h5>
                                                <p className="text-muted small">لم نجد أي طلبات حجز تطابق معايير البحث الحالية.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pagination */}
                {bookings.links && bookings.links.length > 3 && (
                    <div className="d-flex justify-content-center mt-4 mb-5">
                        <nav aria-label="Pagination">
                            <ul className="pagination pagination-rounded shadow-sm">
                                {bookings.links.map((link, idx) => (
                                    <li key={idx} className={`page-item ${link.active ? 'active' : ''} ${!link.url ? 'disabled' : ''}`}>
                                        <Link
                                            href={link.url || '#'}
                                            className="page-link"
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                            preserveScroll
                                            preserveState
                                        />
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                )}
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .text-rtl { direction: rtl; }
                .text-ltr { direction: ltr; }
                .avatar-letter { width: 42px; height: 42px; font-size: 1.1rem; }
                .extra-small { font-size: 0.75rem; }
                .uppercase { text-transform: uppercase; letter-spacing: 0.5px; }

                .pagination-rounded .page-link {
                    border-radius: 50% !important;
                    margin: 0 3px;
                    width: 38px;
                    height: 38px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: none;
                    color: #555;
                }
                .pagination-rounded .page-item.active .page-link {
                    background-color: var(--bs-primary);
                    color: white;
                }
                .pagination-rounded .page-link:hover {
                    background-color: #eee;
                }

                .table-hover tbody tr:hover {
                    background-color: rgba(var(--bs-primary-rgb), 0.02) !important;
                }
            ` }} />
        </AuthenticatedLayout>
    );
}
