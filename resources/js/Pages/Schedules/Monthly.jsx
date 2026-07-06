import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import dayjs from 'dayjs';

export default function SchedulesMonthly({ schedules, rooms, selectedRoom, month, calendar, colors }) {
    const [roomId, setRoomId] = useState(selectedRoom || '');
    const [selectedMonth, setSelectedMonth] = useState(month || dayjs().format('YYYY-MM'));
    const [selectedEvent, setSelectedEvent] = useState(null);

    const handleFilterChange = (newRoomId, newMonth) => {
        router.get(route('schedules.monthly'), {
            room_id: newRoomId || undefined,
            month: newMonth || undefined
        }, { preserveState: true, preserveScroll: true });
    };

    const handlePrint = () => {
        let printUrl = route('schedules.monthly.print');
        const params = new URLSearchParams();
        if (roomId) params.append('room_id', roomId);
        if (selectedMonth) params.append('month', selectedMonth);
        if (params.toString()) printUrl += `?${params.toString()}`;

        window.open(printUrl, '_blank', 'width=1200,height=800,scrollbars=yes');
    };

    const openEventModal = (schedule) => {
        setSelectedEvent(schedule);
        const modal = new window.bootstrap.Modal(document.getElementById('eventDetailModal'));
        modal.show();
    };

    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <AuthenticatedLayout>
            <Head title="Monthly Schedule - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Page Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <div>
                        <Link href={route('schedules.index')} className="text-decoration-none text-muted mb-2 d-inline-block">
                            <i className="fas fa-arrow-left me-2"></i> Back to Management
                        </Link>
                        <h1 className="h3 mb-0 text-gray-800 fw-bold">
                            <i className="fas fa-calendar-alt text-primary me-2"></i>
                            Monthly Schedule
                        </h1>
                    </div>

                    <div className="d-flex flex-wrap gap-2 mt-3 mt-sm-0">
                        <Link href={route('schedules.index')} className="btn btn-outline-primary bg-white shadow-sm rounded-pill px-3 fw-bold">
                            <i className="fas fa-list me-1"></i> Table View
                        </Link>
                        <Link href={route('schedules.weekly')} className="btn btn-outline-primary bg-white shadow-sm rounded-pill px-3 fw-bold">
                            <i className="fas fa-calendar-week me-1"></i> Weekly View
                        </Link>
                        <Link href={route('schedules.annual')} className="btn btn-outline-primary bg-white shadow-sm rounded-pill px-3 fw-bold">
                            <i className="fas fa-calendar me-1"></i> Annual View
                        </Link>
                        <button onClick={handlePrint} className="btn btn-success shadow-sm rounded-pill px-3 fw-bold">
                            <i className="fas fa-print me-1"></i> Print Monthly
                        </button>
                        <Link href={route('schedules.create')} className="btn btn-primary shadow-sm rounded-pill px-3 fw-bold">
                            <i className="fas fa-plus me-1"></i> Add Schedule
                        </Link>
                    </div>
                </div>

                {/* Calendar Controls */}
                <div className="card shadow-sm border-0 mb-4 rounded-4">
                    <div className="card-body p-4">
                        <div className="row g-3 align-items-center">
                            <div className="col-md-4 col-sm-6">
                                <label className="form-label fw-bold text-muted small">Filter by Room:</label>
                                <select
                                    className="form-select border-light shadow-sm"
                                    value={roomId}
                                    onChange={(e) => {
                                        setRoomId(e.target.value);
                                        handleFilterChange(e.target.value, selectedMonth);
                                    }}
                                >
                                    <option value="">All Rooms</option>
                                    {rooms.map(room => (
                                        <option key={room.room_id} value={room.room_id}>
                                            {room.room_name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-4 col-sm-6">
                                <label className="form-label fw-bold text-muted small">Select Month:</label>
                                <input
                                    type="month"
                                    className="form-control border-light shadow-sm"
                                    value={selectedMonth}
                                    onChange={(e) => {
                                        setSelectedMonth(e.target.value);
                                        handleFilterChange(roomId, e.target.value);
                                    }}
                                />
                            </div>

                            <div className="col-md-4 col-sm-12 text-md-end text-sm-start mt-4 mt-md-0">
                                <h4 className="text-dark fw-bold mb-0">
                                    {dayjs(selectedMonth).format('MMMM YYYY')}
                                </h4>
                            </div>
                        </div>
                    </div>
                </div>

                <style>{`
                    .calendar-monthly {
                        background: white;
                        border-radius: 12px;
                        overflow: hidden;
                        border: 1px solid rgba(0,0,0,0.08);
                    }
                    .calendar-days-header {
                        display: grid;
                        grid-template-columns: repeat(7, 1fr);
                        background: #f8f9fc;
                        border-bottom: 2px solid #e3e6f0;
                    }
                    .calendar-day-header {
                        padding: 12px 5px;
                        text-align: center;
                        font-weight: 700;
                        font-size: 0.85rem;
                        color: #5a5c69;
                        border-right: 1px solid #e3e6f0;
                    }
                    .calendar-day-header:last-child {
                        border-right: none;
                    }
                    .calendar-grid {
                        display: grid;
                        grid-template-columns: repeat(7, 1fr);
                        background: #e3e6f0;
                        gap: 1px;
                        border-bottom: 1px solid #e3e6f0;
                    }
                    .calendar-day {
                        background: white;
                        min-height: 140px;
                        padding: 8px 6px;
                        display: flex;
                        flex-direction: column;
                        transition: background-color 0.2s;
                    }
                    .calendar-day:hover {
                        background: #fdfdfd;
                    }
                    .calendar-day.other-month {
                        background: #f8f9fc;
                    }
                    .calendar-day.other-month .day-number {
                        color: #b7b9cc;
                    }
                    .calendar-day.today {
                        background: rgba(78, 115, 223, 0.05);
                    }
                    .calendar-day.weekend {
                        background: rgba(234, 236, 244, 0.4);
                    }
                    .day-header {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        margin-bottom: 8px;
                    }
                    .day-number {
                        font-weight: 700;
                        font-size: 0.95rem;
                        color: #5a5c69;
                        width: 28px;
                        height: 28px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        border-radius: 50%;
                    }
                    .calendar-day.today .day-number {
                        background: #4e73df;
                        color: white;
                    }
                    .day-schedules {
                        flex-grow: 1;
                        overflow-y: auto;
                        max-height: 110px;
                        scrollbar-width: none;
                    }
                    .day-schedules::-webkit-scrollbar {
                        display: none;
                    }
                    .schedule-event {
                        border-radius: 6px;
                        padding: 4px 6px;
                        color: white !important;
                        margin-bottom: 4px;
                        font-size: 0.75rem;
                        cursor: pointer;
                        border-left: 3px solid rgba(255,255,255,0.5);
                        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                        transition: transform 0.15s, box-shadow 0.15s;
                        line-height: 1.2;
                    }
                    .schedule-event:hover {
                        transform: translateY(-1px);
                        box-shadow: 0 3px 6px rgba(0,0,0,0.15);
                    }
                    .event-time {
                        font-weight: 700;
                        font-size: 0.7rem;
                        opacity: 0.95;
                        margin-bottom: 2px;
                    }
                    .event-title {
                        font-weight: 600;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                    }
                    .event-details {
                        font-size: 0.65rem;
                        opacity: 0.85;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                    }
                    
                    /* Responsive Framework */
                    @media (max-width: 992px) {
                        .calendar-day { min-height: 110px; }
                        .day-schedules { max-height: 80px; }
                    }
                    @media (max-width: 768px) {
                        .calendar-day { min-height: 90px; padding: 4px; }
                        .event-title, .event-details { display: none; }
                        .event-time { text-align: center; }
                        .day-number { font-size: 0.8rem; width: 22px; height: 22px; }
                    }
                    @media (max-width: 576px) {
                        .calendar-day { min-height: 70px; }
                        .schedule-event { padding: 3px; font-size: 0.65rem; }
                        .day-schedules { max-height: 50px; }
                    }
                `}</style>

                {/* Monthly Calendar */}
                <div className="card shadow border-0 rounded-4 overflow-hidden">
                    <div className="card-body p-0">
                        <div className="calendar-monthly">
                            <div className="calendar-days-header">
                                {daysOfWeek.map(day => (
                                    <div key={day} className="calendar-day-header">{day}</div>
                                ))}
                            </div>

                            <div className="calendar-grid">
                                {calendar.map((dayData, index) => {
                                    const dateObj = dayjs(dayData.date);
                                    let schedulesArray = [];

                                    // Handle Laravel Collections serialized as objects or arrays
                                    if (Array.isArray(dayData.schedules)) {
                                        schedulesArray = dayData.schedules;
                                    } else if (dayData.schedules && typeof dayData.schedules === 'object') {
                                        schedulesArray = Object.values(dayData.schedules);
                                    }

                                    return (
                                        <div key={index} className={`calendar-day 
                                            ${!dayData.isCurrentMonth ? 'other-month' : ''}
                                            ${dayData.isToday ? 'today' : ''}
                                            ${dayData.isWeekend ? 'weekend' : ''}
                                        `}>
                                            <div className="day-header">
                                                <span className="day-number">{dateObj.date()}</span>
                                            </div>

                                            <div className="day-schedules">
                                                {schedulesArray.length > 0 ? (
                                                    schedulesArray.map((schedule, idx) => {
                                                        const groupName = schedule.group?.group_name || '—';
                                                        const roomName = schedule.room?.room_name || '—';
                                                        const start = schedule.formatted_start || schedule.start_time;
                                                        const end = schedule.formatted_end || schedule.end_time;
                                                        const courseId = schedule.group?.course_id || null;
                                                        const color = colors[courseId] || '#4e73df';

                                                        return (
                                                            <div
                                                                key={`${schedule.schedule_id || idx}-${index}`}
                                                                className="schedule-event"
                                                                style={{ background: color }}
                                                                onClick={() => openEventModal(schedule)}
                                                                title={`${groupName} — ${roomName} (${start} — ${end})`}
                                                            >
                                                                <div className="event-time">{start}</div>
                                                                <div className="event-title">{groupName}</div>
                                                                <div className="event-details">{roomName}</div>
                                                            </div>
                                                        );
                                                    })
                                                ) : null}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Event Detail Modal */}
            <div className="modal fade" id="eventDetailModal" tabIndex="-1" aria-labelledby="eventDetailModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content border-0 shadow">
                        <div className="modal-header border-bottom-0 bg-light">
                            <h5 className="modal-title fw-bold text-dark" id="eventDetailModalLabel">
                                <i className="fas fa-info-circle text-primary me-2"></i> Schedule Details
                            </h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        {selectedEvent && (
                            <div className="modal-body p-4">
                                <div className="mb-3 d-flex px-3 py-2 bg-light rounded text-dark">
                                    <div className="me-3 text-primary"><i className="fas fa-users fs-5"></i></div>
                                    <div>
                                        <small className="text-muted d-block fw-bold">Group</small>
                                        <strong className="fs-5">{selectedEvent.group?.group_name || 'N/A'}</strong>
                                    </div>
                                </div>
                                <div className="mb-3 d-flex px-3 py-2 bg-light rounded text-dark">
                                    <div className="me-3 text-success"><i className="fas fa-door-open fs-5"></i></div>
                                    <div>
                                        <small className="text-muted d-block fw-bold">Room</small>
                                        <strong>{selectedEvent.room?.room_name || 'N/A'}</strong>
                                    </div>
                                </div>
                                <div className="mb-3 d-flex px-3 py-2 bg-light rounded text-dark">
                                    <div className="me-3 text-warning"><i className="far fa-clock fs-5"></i></div>
                                    <div>
                                        <small className="text-muted d-block fw-bold">Time</small>
                                        <strong>{selectedEvent.formatted_start || selectedEvent.start_time} — {selectedEvent.formatted_end || selectedEvent.end_time}</strong>
                                    </div>
                                </div>
                                {selectedEvent.group?.teacher && (
                                    <div className="mb-3 d-flex px-3 py-2 bg-light rounded text-dark">
                                        <div className="me-3 text-info"><i className="fas fa-chalkboard-teacher fs-5"></i></div>
                                        <div>
                                            <small className="text-muted d-block fw-bold">Instructor</small>
                                            <strong>{selectedEvent.group.teacher.teacher_name}</strong>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                        <div className="modal-footer border-top-0 pt-0 bg-light rounded-bottom">
                            <button type="button" className="btn btn-secondary px-4 rounded-pill fw-bold" data-bs-dismiss="modal">Close</button>
                            {selectedEvent && (
                                <Link
                                    href={route('schedules.edit', selectedEvent.schedule_id)}
                                    className="btn btn-primary px-4 rounded-pill fw-bold"
                                    onClick={() => {
                                        const modal = window.bootstrap.Modal.getInstance(document.getElementById('eventDetailModal'));
                                        if (modal) modal.hide();
                                    }}
                                >
                                    <i className="fas fa-edit me-1"></i> Edit Schedule
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>

        </AuthenticatedLayout>
    );
}
