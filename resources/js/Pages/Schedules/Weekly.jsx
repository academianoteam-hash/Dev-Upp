import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';

dayjs.extend(isBetween);

export default function SchedulesWeekly({ days, timeSlots, schedules, rooms, selectedRoom, colors }) {
    const [roomId, setRoomId] = useState(selectedRoom || '');

    const handleRoomFilter = (e) => {
        const newRoomId = e.target.value;
        setRoomId(newRoomId);

        router.get(route('schedules.weekly'), {
            room_id: newRoomId || undefined
        }, { preserveState: true, preserveScroll: true });
    };

    const handlePrint = () => {
        const printUrl = route('schedules.weekly.print') + (roomId ? `?room_id=${roomId}` : '');
        window.open(printUrl, '_blank', 'width=1200,height=800');
    };

    // Calculate start of current week to display dates
    const currentDate = dayjs();
    const currentWeekStart = currentDate.startOf('week'); // Starts on Sunday by default 

    // Custom logic to align dates with keys (saturday, sunday, ...) assuming Saturday is start or just map correctly
    const daysKeys = Object.keys(days);

    const getFormattedTime = (timeStr) => {
        return dayjs(`2000-01-01 ${timeStr}`).format('hh:mm A');
    };

    // Get current english day of week (e.g., 'monday')
    const currentDayEn = currentDate.format('dddd').toLowerCase();

    return (
        <AuthenticatedLayout>
            <Head title="Weekly Schedule - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Page Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <div>
                        <Link href={route('schedules.index')} className="text-decoration-none text-muted mb-2 d-inline-block">
                            <i className="fas fa-arrow-left me-2"></i> Back to Management
                        </Link>
                        <h1 className="h3 mb-0 text-gray-800 fw-bold">
                            <i className="fas fa-calendar-week text-primary me-2"></i>
                            Weekly Schedule
                        </h1>
                    </div>

                    <div className="d-flex flex-wrap gap-2 mt-3 mt-sm-0">
                        <Link href={route('schedules.index')} className="btn btn-outline-primary bg-white shadow-sm rounded-pill px-3 fw-bold">
                            <i className="fas fa-list me-1"></i> Table View
                        </Link>
                        <Link href={route('schedules.monthly')} className="btn btn-outline-primary bg-white shadow-sm rounded-pill px-3 fw-bold">
                            <i className="fas fa-calendar-alt me-1"></i> Monthly View
                        </Link>
                        <Link href={route('schedules.annual')} className="btn btn-outline-primary bg-white shadow-sm rounded-pill px-3 fw-bold">
                            <i className="fas fa-calendar me-1"></i> Annual View
                        </Link>
                        <button onClick={handlePrint} className="btn btn-success shadow-sm rounded-pill px-3 fw-bold">
                            <i className="fas fa-print me-1"></i> Print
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
                            <div className="col-md-6 col-sm-12">
                                <label htmlFor="roomFilter" className="form-label fw-bold text-muted small">Filter by Room:</label>
                                <select
                                    className="form-select form-select-lg border-light shadow-sm"
                                    id="roomFilter"
                                    value={roomId}
                                    onChange={handleRoomFilter}
                                >
                                    <option value="">All Rooms</option>
                                    {rooms.map(room => (
                                        <option key={room.room_id} value={room.room_id}>
                                            {room.room_name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-md-6 col-sm-12 text-md-end text-sm-start">
                                <h4 className="text-dark fw-bold mb-1">{currentDate.format('MMMM YYYY')}</h4>
                                <span className="badge bg-info bg-opacity-10 text-info border border-info px-3 py-2 rounded-pill">
                                    <i className="far fa-clock me-1"></i> Showing schedules from 12:00 PM to 10:00 PM
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <style>{`
                    .calendar-weekly {
                        background: white;
                        border-radius: 12px;
                        overflow: hidden;
                        border: 1px solid rgba(0,0,0,0.08);
                    }
                    
                    .calendar-header {
                        display: grid;
                        grid-template-columns: 100px repeat(7, minmax(0, 1fr));
                        background: #f8f9fc;
                        position: sticky;
                        top: 0;
                        z-index: 10;
                        border-bottom: 2px solid #e3e6f0;
                    }
                    
                    .calendar-time-column, .calendar-day-header {
                        padding: 16px 8px;
                        text-align: center;
                        font-weight: 700;
                        border-right: 1px solid #e3e6f0;
                        font-size: 0.9rem;
                        color: #5a5c69;
                    }
                    
                    .calendar-day-header.today {
                        background: #4e73df;
                        color: white;
                        position: relative;
                        border-bottom: 3px solid #2e59d9;
                    }
                    
                    .calendar-day-header.today small {
                        color: rgba(255,255,255,0.8) !important;
                    }
                    
                    .calendar-day-header.today::after {
                        content: 'Today';
                        position: absolute;
                        bottom: -15px;
                        left: 50%;
                        transform: translateX(-50%);
                        font-size: 0.65rem;
                        background: #2e59d9;
                        padding: 2px 8px;
                        border-radius: 10px;
                        color: white;
                        font-weight: bold;
                        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                        z-index: 20;
                    }
                    
                    .calendar-body {
                        max-height: 65vh;
                        overflow-y: auto;
                        scrollbar-width: thin;
                    }
                    
                    .calendar-row {
                        display: grid;
                        grid-template-columns: 100px repeat(7, minmax(0, 1fr));
                        border-bottom: 1px solid #e3e6f0;
                    }
                    
                    .calendar-time-slot {
                        padding: 12px 8px;
                        text-align: center;
                        background: #fcfcfc;
                        font-weight: 600;
                        border-right: 1px solid #e3e6f0;
                        font-size: 0.85rem;
                        color: #858796;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        position: sticky;
                        left: 0;
                        z-index: 5;
                    }
                    
                    .calendar-day-slot {
                        padding: 6px;
                        border-right: 1px solid #e3e6f0;
                        background: white;
                        position: relative;
                        min-height: 90px;
                        transition: background-color 0.2s;
                    }
                    
                    .calendar-day-slot:hover {
                        background: #f8f9fc;
                    }
                    
                    .calendar-day-slot.today {
                        background: rgba(78, 115, 223, 0.03);
                    }
                    
                    .schedule-event {
                        border-radius: 8px;
                        padding: 10px;
                        color: white !important;
                        margin-bottom: 4px;
                        cursor: pointer;
                        transition: transform 0.2s, box-shadow 0.2s;
                        border-left: 5px solid rgba(255,255,255,0.6);
                        box-shadow: 0 3px 6px rgba(0,0,0,0.08);
                        height: 100%;
                        min-height: 80px;
                        display: flex;
                        flex-direction: column;
                        justify-content: flex-start;
                        position: relative;
                        overflow: hidden;
                        text-decoration: none;
                    }
                    
                    .schedule-event::after {
                        content: '';
                        position: absolute;
                        top: 0; left: 0; right: 0; bottom: 0;
                        background: linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%);
                        pointer-events: none;
                    }
                    
                    .schedule-event:hover {
                        transform: translateY(-3px);
                        box-shadow: 0 6px 12px rgba(0,0,0,0.15);
                        color: white;
                    }
                    
                    .event-title {
                        display: block;
                        font-size: 0.85rem;
                        margin-bottom: 6px;
                        font-weight: 700;
                        line-height: 1.2;
                        text-shadow: 0 1px 2px rgba(0,0,0,0.2);
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                    }
                    
                    .event-details {
                        opacity: 0.95;
                        font-size: 0.75rem;
                        line-height: 1.4;
                        margin-bottom: auto;
                    }
                    
                    .event-details small {
                        display: flex;
                        align-items: center;
                        gap: 4px;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                    }
                    
                    .event-time {
                        font-size: 0.7rem;
                        font-weight: 600;
                        background: rgba(0,0,0,0.25);
                        padding: 3px 8px;
                        border-radius: 4px;
                        display: inline-table;
                        margin-top: 6px;
                        text-shadow: 0 1px 1px rgba(0,0,0,0.2);
                    }
                    
                    /* Responsive */
                    @media (max-width: 1200px) {
                        .calendar-header, .calendar-row {
                            grid-template-columns: 90px repeat(7, minmax(0, 1fr));
                        }
                    }
                    
                    @media (max-width: 992px) {
                        .calendar-header, .calendar-row {
                            grid-template-columns: 80px repeat(7, minmax(0, 1fr));
                        }
                        .calendar-day-slot { min-height: 80px; }
                        .schedule-event { min-height: 70px; padding: 6px; }
                        .event-details { display: none; }
                    }
                    
                    @media (max-width: 768px) {
                        .container-fluid { padding: 10px !important; }
                        .card-body { padding: 15px !important; }
                        .calendar-header, .calendar-row {
                            grid-template-columns: 70px repeat(7, minmax(0, 1fr));
                        }
                        .calendar-day-header small, .event-time { display: none; }
                        .event-title { font-size: 0.75rem; white-space: normal; }
                    }
                `}</style>

                {/* Weekly Calendar */}
                <div className="card shadow border-0 rounded-4 overflow-visible">
                    <div className="card-body p-0">
                        <div className="calendar-weekly">
                            {/* Header */}
                            <div className="calendar-header">
                                <div className="calendar-time-column">Time</div>
                                {Object.entries(days).map(([key, day], index) => {
                                    const isToday = currentDayEn === key;
                                    // The blade view had logic to find current date. Let's do a simple mapping.
                                    // Normally we would map `key` to its date in the current week.
                                    // Saturday is often considered start of week in Middle East context.
                                    const dayDate = dayjs().day((['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'].indexOf(key)));

                                    return (
                                        <div key={key} className={`calendar-day-header ${isToday ? 'today' : ''} pb-3`}>
                                            <div className="text-uppercase mb-1">{day}</div>
                                            <small className="text-muted fw-normal d-block">{dayDate.format('DD/MM')}</small>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Calendar Body */}
                            <div className="calendar-body">
                                {timeSlots.map(time => {
                                    const currentHour = parseInt(time.split(':')[0], 10);
                                    const isWithinRange = currentHour >= 12 && currentHour <= 22;
                                    const timeFormatted = getFormattedTime(time);

                                    if (!isWithinRange) return null;

                                    return (
                                        <div key={time} className="calendar-row" data-time={timeFormatted}>
                                            <div className="calendar-time-slot">
                                                {timeFormatted}
                                            </div>

                                            {Object.entries(days).map(([key, day]) => {
                                                const currentDaySchedules = schedules.filter(s => s.day_of_week === key) || [];
                                                const isToday = currentDayEn === key;

                                                return (
                                                    <div key={`${time}-${key}`} className={`calendar-day-slot ${isToday ? 'today' : ''}`}>
                                                        {currentDaySchedules.map(schedule => {
                                                            const scheduleStart = dayjs(`2000-01-01 ${schedule.start_time}`);
                                                            const scheduleEnd = dayjs(`2000-01-01 ${schedule.end_time}`).subtract(1, 'minute');
                                                            const currentTime = dayjs(`2000-01-01 ${time}`);

                                                            const isInTimeRange = currentTime.isBetween(scheduleStart, scheduleEnd, 'minute', '[]');
                                                            const isFirstAppearance = currentTime.format('HH:mm') === scheduleStart.format('HH:mm');

                                                            if (isInTimeRange && isFirstAppearance) {
                                                                const eventColor = colors[schedule.group?.course_id] || '#4e73df';
                                                                const titleLabel = `${schedule.group?.group_name || 'Group'} - ${schedule.room?.room_name || 'Room'} | ${scheduleStart.format('hh:mm A')} to ${dayjs(`2000-01-01 ${schedule.end_time}`).format('hh:mm A')}`;

                                                                // Calculate relative height if duration spans multiple blocks (Optional UI enhancement)
                                                                // Here we assume standard block representation
                                                                return (
                                                                    <Link
                                                                        href={route('schedules.edit', schedule.schedule_id)}
                                                                        key={schedule.schedule_id}
                                                                        className="schedule-event"
                                                                        style={{ background: eventColor, borderColor: 'rgba(255,255,255,0.4)' }}
                                                                        title={titleLabel}
                                                                    >
                                                                        <div className="event-content">
                                                                            <strong className="event-title">{schedule.group?.group_name || 'Unnamed Group'}</strong>
                                                                            <div className="event-details">
                                                                                <small><i className="fas fa-door-open fa-fw opacity-75"></i> {schedule.room?.room_name}</small>
                                                                                <small><i className="fas fa-user-tie fa-fw opacity-75"></i> {schedule.group?.teacher?.teacher_name}</small>
                                                                            </div>
                                                                            <div className="event-time">
                                                                                <i className="far fa-clock me-1"></i>
                                                                                {scheduleStart.format('hh:mm A')} - {dayjs(`2000-01-01 ${schedule.end_time}`).format('hh:mm A')}
                                                                            </div>
                                                                        </div>
                                                                    </Link>
                                                                );
                                                            }
                                                            return null;
                                                        })}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Legend */}
                {Object.keys(colors).length > 0 && (
                    <div className="card shadow-sm border-0 mt-4 rounded-4">
                        <div className="card-header bg-white py-3 border-bottom">
                            <h6 className="card-title mb-0 fw-bold text-dark"><i className="fas fa-palette text-primary me-2"></i> Course Color Legend</h6>
                        </div>
                        <div className="card-body p-4">
                            <div className="d-flex flex-wrap gap-4">
                                {Object.entries(colors).map(([courseId, color]) => {
                                    // Find course name from schedules
                                    const scheduleWithCourse = schedules.find(s => s.group?.course_id == courseId);
                                    if (!scheduleWithCourse) return null;

                                    return (
                                        <div key={courseId} className="d-flex align-items-center bg-light px-3 py-2 rounded-pill border">
                                            <span
                                                className="rounded-circle shadow-sm me-2"
                                                style={{
                                                    background: color,
                                                    width: '18px',
                                                    height: '18px',
                                                    border: '2px solid white'
                                                }}
                                            ></span>
                                            <span className="fw-bold text-secondary small">
                                                {scheduleWithCourse.group.course.course_name}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
