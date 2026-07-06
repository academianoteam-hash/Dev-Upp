import React, { useState, useEffect } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Swal from 'sweetalert2';
import dayjs from 'dayjs';

export default function SchedulesIndex({ schedules, rooms, allRooms, days, activeTab: initialActiveTab }) {
    const { url } = usePage();
    const [activeTab, setActiveTab] = useState(initialActiveTab || 'schedules');

    // Schedules Filters
    const [search, setSearch] = useState(new URLSearchParams(window.location.search).get('search') || '');
    const [roomId, setRoomId] = useState(new URLSearchParams(window.location.search).get('room_id') || '');
    const [dayOfWeek, setDayOfWeek] = useState(new URLSearchParams(window.location.search).get('day_of_week') || '');
    const [status, setStatus] = useState(new URLSearchParams(window.location.search).get('status') || '');

    // Rooms Filters
    const [roomSearch, setRoomSearch] = useState(new URLSearchParams(window.location.search).get('room_search') || '');
    const [roomStatus, setRoomStatus] = useState(new URLSearchParams(window.location.search).get('room_status') || '');

    useEffect(() => {
        // Automatically sync activeTab state if initial changes (e.g., from search params)
        if (initialActiveTab) {
            setActiveTab(initialActiveTab);
        }
    }, [initialActiveTab]);

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        // We can just keep the query params and just update tab
        const params = new URLSearchParams(window.location.search);
        params.set('tab', tab);
        window.history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
    };

    const handleSchedulesFilter = (e) => {
        e.preventDefault();
        router.get(route('schedules.index'), {
            tab: 'schedules',
            search,
            room_id: roomId,
            day_of_week: dayOfWeek,
            status
        }, { preserveState: true, preserveScroll: true });
    };

    const handleRoomsFilter = (e) => {
        e.preventDefault();
        router.get(route('schedules.index'), {
            tab: 'rooms',
            room_search: roomSearch,
            room_status: roomStatus
        }, { preserveState: true, preserveScroll: true });
    };

    const deleteSchedule = (id) => {
        Swal.fire({
            title: 'Delete Schedule?',
            text: "Are you sure you want to delete this schedule?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('schedules.destroy', id), {
                    preserveScroll: true,
                    onSuccess: () => {
                        Swal.fire('Deleted!', 'Schedule has been deleted.', 'success');
                    }
                });
            }
        });
    };

    const deleteRoom = (id) => {
        Swal.fire({
            title: 'Delete Room?',
            text: "Are you sure you want to delete this room?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('rooms.destroy', id), {
                    preserveScroll: true,
                    onSuccess: () => {
                        Swal.fire('Deleted!', 'Room has been deleted.', 'success');
                    }
                });
            }
        });
    };

    const formatTime = (time) => {
        return dayjs(`2000-01-01 ${time}`).format('hh:mm A');
    };

    const calculateDuration = (start, end) => {
        const diff = dayjs(`2000-01-01 ${end}`).diff(dayjs(`2000-01-01 ${start}`), 'hour', true);
        return diff;
    };

    // In React we can't easily call isActiveNow() model method directly unless we implement logic here
    const isActiveNow = (schedule) => {
        const now = dayjs();
        const startDay = schedule.start_date;
        const endDay = schedule.end_date;
        const dayOfWeek = schedule.day_of_week;
        const startTime = schedule.start_time;
        const endTime = schedule.end_time;

        // Simple approximation based on date logic
        if (now.isBefore(dayjs(startDay)) || now.isAfter(dayjs(endDay).add(1, 'day'))) return false;

        const daysMap = {
            'sunday': 0, 'monday': 1, 'tuesday': 2, 'wednesday': 3,
            'thursday': 4, 'friday': 5, 'saturday': 6
        };
        if (now.day() !== daysMap[dayOfWeek]) return false;

        const currentMs = now.hour() * 60 + now.minute();
        const startParts = startTime.split(':');
        const startMs = parseInt(startParts[0]) * 60 + parseInt(startParts[1]);
        const endParts = endTime.split(':');
        const endMs = parseInt(endParts[0]) * 60 + parseInt(endParts[1]);

        return currentMs >= startMs && currentMs <= endMs;
    };

    return (
        <AuthenticatedLayout>
            <Head title="Schedules Management - Dev up academy" />

            <div className="container-fluid py-4">
                {/* Page Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 text-gray-800 fw-bold">
                        <i className="fas fa-calendar-alt me-2 text-primary"></i>
                        Schedules & Rooms Management
                    </h1>
                    <div className="d-flex flex-wrap gap-2 mt-3 mt-sm-0">
                        <Link href={route('schedules.weekly')} className="btn btn-outline-primary shadow-sm rounded-pill px-3">
                            <i className="fas fa-calendar-week me-1"></i> Weekly View
                        </Link>
                        <Link href={route('schedules.monthly')} className="btn btn-outline-primary shadow-sm rounded-pill px-3">
                            <i className="fas fa-calendar-alt me-1"></i> Monthly View
                        </Link>
                        <Link href={route('schedules.annual')} className="btn btn-outline-primary shadow-sm rounded-pill px-3">
                            <i className="fas fa-calendar me-1"></i> Annual View
                        </Link>
                        <Link href={route('rooms.create')} className="btn btn-success shadow-sm rounded-pill px-3">
                            <i className="fas fa-plus me-1"></i> Add Room
                        </Link>
                        <Link href={route('schedules.create')} className="btn btn-primary shadow-sm rounded-pill px-3">
                            <i className="fas fa-plus me-1"></i> Add Schedule
                        </Link>
                    </div>
                </div>

                <style>{`
                    .nav-tabs .nav-link {
                        color: #6c757d;
                        font-weight: 600;
                        padding: 12px 20px;
                        border: none;
                        border-bottom: 3px solid transparent;
                        transition: all 0.3s ease;
                        background: transparent;
                        margin-right: 5px;
                    }
                    .nav-tabs .nav-link:hover {
                        color: #0d6efd;
                        border-color: transparent;
                        background: rgba(13, 110, 253, 0.05);
                        border-radius: 8px 8px 0 0;
                    }
                    .nav-tabs .nav-link.active {
                        color: #0d6efd;
                        border-color: #0d6efd;
                        background: transparent;
                    }
                    .nav-tabs .nav-link i {
                        transition: 0.3s ease;
                    }
                    .nav-tabs .nav-link.active i {
                        transform: scale(1.1);
                    }
                `}</style>

                {/* Tabs Navigation */}
                <ul className="nav nav-tabs mb-4 border-bottom-0" role="tablist">
                    <li className="nav-item" role="presentation">
                        <button
                            className={`nav-link ${activeTab === 'schedules' ? 'active' : ''}`}
                            onClick={() => handleTabChange('schedules')}
                            type="button" role="tab"
                        >
                            <i className="fas fa-calendar me-2"></i>
                            Schedules <span className="badge bg-primary ms-2 rounded-pill">{activeTab === 'schedules' && schedules.total ? schedules.total : ''}</span>
                        </button>
                    </li>
                    <li className="nav-item" role="presentation">
                        <button
                            className={`nav-link ${activeTab === 'rooms' ? 'active' : ''}`}
                            onClick={() => handleTabChange('rooms')}
                            type="button" role="tab"
                        >
                            <i className="fas fa-door-open me-2"></i>
                            Rooms <span className="badge bg-success ms-2 rounded-pill">{rooms.total ? rooms.total : ''}</span>
                        </button>
                    </li>
                </ul>

                <div className="tab-content">
                    {/* Schedules Tab */}
                    {activeTab === 'schedules' && (
                        <div className="tab-pane fade show active" role="tabpanel">
                            {/* Filters */}
                            <div className="card shadow-sm border-0 mb-4 rounded-4">
                                <div className="card-body p-4">
                                    <form onSubmit={handleSchedulesFilter} className="row g-3">
                                        <div className="col-md-3">
                                            <label className="form-label fw-bold text-muted small">Search</label>
                                            <div className="input-group">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-search text-muted"></i></span>
                                                <input type="text" className="form-control border-start-0"
                                                    value={search} onChange={e => setSearch(e.target.value)}
                                                    placeholder="Search group or room..." />
                                            </div>
                                        </div>
                                        <div className="col-md-3">
                                            <label className="form-label fw-bold text-muted small">Room</label>
                                            <select className="form-select" value={roomId} onChange={e => setRoomId(e.target.value)}>
                                                <option value="">All Rooms</option>
                                                {allRooms.map(room => (
                                                    <option key={room.room_id} value={room.room_id}>
                                                        {room.room_name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="col-md-2">
                                            <label className="form-label fw-bold text-muted small">Day</label>
                                            <select className="form-select" value={dayOfWeek} onChange={e => setDayOfWeek(e.target.value)}>
                                                <option value="">All Days</option>
                                                {Object.entries(days).map(([key, day]) => (
                                                    <option key={key} value={key}>{day}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="col-md-2">
                                            <label className="form-label fw-bold text-muted small">Status</label>
                                            <select className="form-select" value={status} onChange={e => setStatus(e.target.value)}>
                                                <option value="">All Status</option>
                                                <option value="active">Active</option>
                                                <option value="inactive">Inactive</option>
                                            </select>
                                        </div>
                                        <div className="col-md-2 d-flex align-items-end">
                                            <button type="submit" className="btn btn-primary w-100 rounded-pill fw-bold">
                                                <i className="fas fa-filter me-1"></i> Filter
                                            </button>
                                        </div>
                                    </form>
                                    {(search || roomId || dayOfWeek || status) && (
                                        <div className="mt-3 text-end">
                                            <Link href={route('schedules.index', { tab: 'schedules' })} className="text-decoration-none text-danger small fw-bold">
                                                <i className="fas fa-times me-1"></i> Clear Filters
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Schedules Table */}
                            <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
                                {schedules.data && schedules.data.length > 0 ? (
                                    <>
                                        <div className="table-responsive">
                                            <table className="table table-hover align-middle mb-0">
                                                <thead className="bg-light">
                                                    <tr>
                                                        <th className="px-4 py-3 text-uppercase text-secondary small fw-bolder">Group</th>
                                                        <th className="px-4 py-3 text-uppercase text-secondary small fw-bolder">Course</th>
                                                        <th className="px-4 py-3 text-uppercase text-secondary small fw-bolder">Teacher</th>
                                                        <th className="px-4 py-3 text-uppercase text-secondary small fw-bolder">Room</th>
                                                        <th className="px-4 py-3 text-uppercase text-secondary small fw-bolder">Schedule</th>
                                                        <th className="px-4 py-3 text-uppercase text-secondary small fw-bolder">Duration</th>
                                                        <th className="px-4 py-3 text-uppercase text-secondary small fw-bolder">Status</th>
                                                        <th className="px-4 py-3 text-uppercase text-secondary small fw-bolder text-end">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {schedules.data.map(schedule => (
                                                        <tr key={schedule.schedule_id}>
                                                            <td className="px-4 py-3 fw-bold text-dark">
                                                                {schedule.group?.group_name || 'N/A'}
                                                            </td>
                                                            <td className="px-4 py-3">
                                                                {schedule.group?.course?.course_name || 'N/A'}
                                                            </td>
                                                            <td className="px-4 py-3">
                                                                {schedule.group?.teacher?.teacher_name || 'N/A'}
                                                            </td>
                                                            <td className="px-4 py-3">
                                                                <span className="badge bg-info bg-opacity-10 text-info fw-bold border border-info px-2 py-1">
                                                                    <i className="fas fa-door-open me-1"></i> {schedule.room?.room_name || 'N/A'}
                                                                </span>
                                                            </td>
                                                            <td className="px-4 py-3">
                                                                <div className="mb-1">
                                                                    <span className="badge bg-primary px-2">{days[schedule.day_of_week] || schedule.day_of_week}</span>
                                                                    <span className="ms-2 fw-bold text-dark">
                                                                        {formatTime(schedule.start_time)} - {formatTime(schedule.end_time)}
                                                                    </span>
                                                                </div>
                                                                <div className="text-muted small">
                                                                    <i className="far fa-calendar-alt me-1"></i>
                                                                    {dayjs(schedule.start_date).format('YY/MM/DD')} to {dayjs(schedule.end_date).format('YY/MM/DD')}
                                                                </div>
                                                            </td>
                                                            <td className="px-4 py-3">
                                                                <span className="badge bg-light text-dark border">
                                                                    <i className="far fa-clock me-1"></i> {calculateDuration(schedule.start_time, schedule.end_time)}h
                                                                </span>
                                                            </td>
                                                            <td className="px-4 py-3">
                                                                {schedule.is_active ? (
                                                                    isActiveNow(schedule) ? (
                                                                        <span className="badge bg-success bg-opacity-10 text-success border border-success px-2 py-1"><i className="fas fa-circle me-1 small"></i> Active Now</span>
                                                                    ) : (
                                                                        <span className="badge bg-primary bg-opacity-10 text-primary border border-primary px-2 py-1">Active</span>
                                                                    )
                                                                ) : (
                                                                    <span className="badge bg-secondary bg-opacity-10 text-secondary border border-secondary px-2 py-1">Inactive</span>
                                                                )}
                                                            </td>
                                                            <td className="px-4 py-3 text-end">
                                                                <div className="btn-group gap-1">
                                                                    <Link href={route('schedules.edit', schedule.schedule_id)} className="btn btn-sm btn-light border text-primary" title="Edit Schedule">
                                                                        <i className="fas fa-edit"></i>
                                                                    </Link>
                                                                    <button type="button" onClick={() => deleteSchedule(schedule.schedule_id)} className="btn btn-sm btn-light border text-danger" title="Delete Schedule">
                                                                        <i className="fas fa-trash"></i>
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>

                                        {/* Pagination */}
                                        {schedules.links && schedules.links.length > 3 && (
                                            <div className="card-footer bg-white border-top py-3 d-flex justify-content-between align-items-center">
                                                <div className="text-muted small">
                                                    Showing <span className="fw-bold text-dark">{schedules.from || 0}</span> to <span className="fw-bold text-dark">{schedules.to || 0}</span> of <span className="fw-bold text-dark">{schedules.total}</span> schedules
                                                </div>
                                                <nav>
                                                    <ul className="pagination pagination-sm mb-0">
                                                        {schedules.links.map((link, k) => (
                                                            <li key={k} className={`page-item ${link.active ? 'active' : ''} ${link.url === null ? 'disabled' : ''}`}>
                                                                <Link
                                                                    href={link.url || '#'}
                                                                    className="page-link"
                                                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                                                    preserveState preserveScroll
                                                                />
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </nav>
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <div className="text-center py-5">
                                        <div className="display-1 text-muted mb-3 opacity-25">
                                            <i className="fas fa-calendar-times"></i>
                                        </div>
                                        <h4 className="text-secondary fw-bold">No Schedules Found</h4>
                                        <p className="text-muted mb-4">You haven't added any schedules matching your criteria yet.</p>
                                        <Link href={route('schedules.create')} className="btn btn-primary rounded-pill px-4 fw-bold shadow-sm">
                                            <i className="fas fa-plus me-2"></i> Create First Schedule
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Rooms Tab */}
                    {activeTab === 'rooms' && (
                        <div className="tab-pane fade show active" role="tabpanel">
                            {/* Room Filters */}
                            <div className="card shadow-sm border-0 mb-4 rounded-4">
                                <div className="card-body p-4">
                                    <form onSubmit={handleRoomsFilter} className="row g-3">
                                        <div className="col-md-5">
                                            <label className="form-label fw-bold text-muted small">Search Rooms</label>
                                            <div className="input-group">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-search text-muted"></i></span>
                                                <input type="text" className="form-control border-start-0"
                                                    value={roomSearch} onChange={e => setRoomSearch(e.target.value)}
                                                    placeholder="Search by room name or location..." />
                                            </div>
                                        </div>
                                        <div className="col-md-3">
                                            <label className="form-label fw-bold text-muted small">Status</label>
                                            <select className="form-select" value={roomStatus} onChange={e => setRoomStatus(e.target.value)}>
                                                <option value="">All Status</option>
                                                <option value="active">Active</option>
                                                <option value="inactive">Inactive</option>
                                            </select>
                                        </div>
                                        <div className="col-md-4 d-flex align-items-end gap-2">
                                            <button type="submit" className="btn btn-success flex-grow-1 rounded-pill fw-bold">
                                                <i className="fas fa-filter me-1"></i> Filter
                                            </button>
                                            {(roomSearch || roomStatus) && (
                                                <Link href={route('schedules.index', { tab: 'rooms' })} className="btn btn-light border rounded-pill px-3">
                                                    Reset
                                                </Link>
                                            )}
                                        </div>
                                    </form>
                                </div>
                            </div>

                            {/* Rooms Table */}
                            <div className="card shadow-sm border-0 rounded-4 overflow-hidden border-top border-4 border-success">
                                {rooms.data && rooms.data.length > 0 ? (
                                    <>
                                        <div className="table-responsive">
                                            <table className="table table-hover align-middle mb-0">
                                                <thead className="bg-light">
                                                    <tr>
                                                        <th className="px-4 py-3 text-uppercase text-secondary small fw-bolder">Room Name</th>
                                                        <th className="px-4 py-3 text-uppercase text-secondary small fw-bolder">Capacity</th>
                                                        <th className="px-4 py-3 text-uppercase text-secondary small fw-bolder">Location</th>
                                                        <th className="px-4 py-3 text-uppercase text-secondary small fw-bolder">Facilities</th>
                                                        {/*<th className="px-4 py-3 text-uppercase text-secondary small fw-bolder">Active Schedules</th>*/}
                                                        <th className="px-4 py-3 text-uppercase text-secondary small fw-bolder">Status</th>
                                                        <th className="px-4 py-3 text-uppercase text-secondary small fw-bolder text-end">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {rooms.data.map(room => (
                                                        <tr key={room.room_id}>
                                                            <td className="px-4 py-3 fw-bold text-dark">
                                                                <div className="d-flex align-items-center">
                                                                    <div className="bg-success text-white rounded p-2 me-3 shadow-sm" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                                        <i className="fas fa-door-open"></i>
                                                                    </div>
                                                                    {room.room_name}
                                                                </div>
                                                            </td>
                                                            <td className="px-4 py-3">
                                                                <span className="badge bg-light text-dark border px-2 py-1">
                                                                    <i className="fas fa-users text-muted me-1"></i> {room.capacity} students
                                                                </span>
                                                            </td>
                                                            <td className="px-4 py-3 text-muted">
                                                                <i className="fas fa-map-marker-alt me-1"></i> {room.location || 'N/A'}
                                                            </td>
                                                            <td className="px-4 py-3">
                                                                {room.facilities ? (
                                                                    <small className="text-muted text-break" style={{ maxWidth: '200px', display: 'inline-block' }}>
                                                                        {room.facilities.length > 50 ? `${room.facilities.substring(0, 50)}...` : room.facilities}
                                                                    </small>
                                                                ) : (
                                                                    <span className="text-muted small fst-italic">None listed</span>
                                                                )}
                                                            </td>
                                                            <td className="px-4 py-3">
                                                                {room.is_active ? (
                                                                    <span className="badge bg-success bg-opacity-10 text-success border border-success px-2 py-1">Active</span>
                                                                ) : (
                                                                    <span className="badge bg-secondary bg-opacity-10 text-secondary border border-secondary px-2 py-1">Inactive</span>
                                                                )}
                                                            </td>
                                                            <td className="px-4 py-3 text-end">
                                                                <div className="btn-group gap-1">
                                                                    <Link href={route('rooms.edit', room.uuid ?? room.room_id)} className="btn btn-sm btn-light border text-primary" title="Edit Room">
                                                                        <i className="fas fa-edit"></i>
                                                                    </Link>
                                                                    <button type="button" onClick={() => deleteRoom(room.room_id)} className="btn btn-sm btn-light border text-danger" title="Delete Room">
                                                                        <i className="fas fa-trash"></i>
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>

                                        {/* Pagination */}
                                        {rooms.links && rooms.links.length > 3 && (
                                            <div className="card-footer bg-white border-top py-3 d-flex justify-content-between align-items-center">
                                                <div className="text-muted small">
                                                    Showing <span className="fw-bold text-dark">{rooms.from || 0}</span> to <span className="fw-bold text-dark">{rooms.to || 0}</span> of <span className="fw-bold text-dark">{rooms.total}</span> rooms
                                                </div>
                                                <nav>
                                                    <ul className="pagination pagination-sm mb-0">
                                                        {rooms.links.map((link, k) => (
                                                            <li key={k} className={`page-item ${link.active ? 'active' : ''} ${link.url === null ? 'disabled' : ''}`}>
                                                                <Link
                                                                    href={link.url || '#'}
                                                                    className="page-link text-success"
                                                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                                                    preserveState preserveScroll
                                                                />
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </nav>
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <div className="text-center py-5">
                                        <div className="display-1 text-muted mb-3 opacity-25">
                                            <i className="fas fa-door-open"></i>
                                        </div>
                                        <h4 className="text-secondary fw-bold">No Rooms Found</h4>
                                        <p className="text-muted mb-4">There are no physical rooms added to the system yet.</p>
                                        <Link href={route('rooms.create')} className="btn btn-success rounded-pill px-4 fw-bold shadow-sm">
                                            <i className="fas fa-plus me-2"></i> Add First Room
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
