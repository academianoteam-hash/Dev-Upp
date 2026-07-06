import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import dayjs from 'dayjs';

export default function SchedulesAnnual({ schedules, rooms, selectedRoom, year, colors }) {
    const [roomId, setRoomId] = useState(selectedRoom || '');
    const [selectedYear, setSelectedYear] = useState(parseInt(year) || dayjs().year());

    const handleRoomFilter = (e) => {
        const newRoomId = e.target.value;
        setRoomId(newRoomId);
        updateCalendar(newRoomId, selectedYear);
    };

    const handleYearFilter = (e) => {
        const newYear = parseInt(e.target.value);
        setSelectedYear(newYear);
        updateCalendar(roomId, newYear);
    };

    const updateCalendar = (currentRoom, currentYear) => {
        router.get(route('schedules.annual'), {
            room_id: currentRoom || undefined,
            year: currentYear || undefined
        }, { preserveState: true, preserveScroll: true });
    };

    const months = [
        { num: 1, name: 'January' }, { num: 2, name: 'February' }, { num: 3, name: 'March' }, { num: 4, name: 'April' },
        { num: 5, name: 'May' }, { num: 6, name: 'June' }, { num: 7, name: 'July' }, { num: 8, name: 'August' },
        { num: 9, name: 'September' }, { num: 10, name: 'October' }, { num: 11, name: 'November' }, { num: 12, name: 'December' }
    ];

    const currentYearNum = dayjs().year();
    const availableYears = [];
    for (let y = currentYearNum - 2; y <= currentYearNum + 2; y++) {
        availableYears.push(y);
    }

    return (
        <AuthenticatedLayout>
            <Head title="Annual Schedule - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Page Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <div>
                        <Link href={route('schedules.index')} className="text-decoration-none text-muted mb-2 d-inline-block">
                            <i className="fas fa-arrow-left me-2"></i> Back to Management
                        </Link>
                        <h1 className="h3 mb-0 text-gray-800 fw-bold">
                            <i className="fas fa-calendar text-primary me-2"></i>
                            Annual Schedule
                        </h1>
                    </div>

                    <div className="d-flex flex-wrap gap-2 mt-3 mt-sm-0">
                        <Link href={route('schedules.index')} className="btn btn-outline-primary bg-white shadow-sm rounded-pill px-3 fw-bold">
                            <i className="fas fa-list me-1"></i> Table View
                        </Link>
                        <Link href={route('schedules.weekly')} className="btn btn-outline-primary bg-white shadow-sm rounded-pill px-3 fw-bold">
                            <i className="fas fa-calendar-week me-1"></i> Weekly View
                        </Link>
                        <Link href={route('schedules.monthly')} className="btn btn-outline-primary bg-white shadow-sm rounded-pill px-3 fw-bold">
                            <i className="fas fa-calendar-alt me-1"></i> Monthly View
                        </Link>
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

                            <div className="col-md-4 col-sm-6">
                                <label className="form-label fw-bold text-muted small">Select Year:</label>
                                <select
                                    className="form-select border-light shadow-sm"
                                    value={selectedYear}
                                    onChange={handleYearFilter}
                                >
                                    {availableYears.map(y => (
                                        <option key={y} value={y}>{y}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-4 col-sm-12 text-md-end text-sm-start mt-4 mt-md-0">
                                <h4 className="text-dark fw-bold mb-0">Year {selectedYear}</h4>
                                <span className="badge bg-primary bg-opacity-10 text-primary border border-primary px-3 py-2 rounded-pill mt-2">
                                    <i className="fas fa-globe me-1"></i> Annual Overview
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <style>{`
                    .calendar-annual {
                        background: transparent;
                    }
                    .year-grid {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                        gap: 24px;
                    }
                    .month-card {
                        border: 1px solid rgba(0,0,0,0.05);
                        border-radius: 16px;
                        overflow: hidden;
                        background: #ffffff;
                        transition: all .25s cubic-bezier(0.4, 0, 0.2, 1);
                        box-shadow: 0 4px 6px rgba(0,0,0,0.02);
                    }
                    .month-card:hover {
                        transform: translateY(-5px);
                        box-shadow: 0 12px 24px rgba(0,0,0,0.08);
                    }
                    .month-header {
                        background: #fdfdfd;
                        color: #4a5568;
                        padding: 16px;
                        text-align: center;
                        font-weight: 800;
                        letter-spacing: 0.5px;
                        border-bottom: 2px solid #f1f5f9;
                    }
                    .month-schedules {
                        padding: 16px;
                        min-height: 250px;
                        max-height: 320px;
                        overflow-y: auto;
                        scrollbar-width: thin;
                    }
                    .month-day {
                        display: flex;
                        align-items: center;
                        padding: 8px 12px;
                        border-radius: 8px;
                        margin-bottom: 6px;
                        background: #fafafa;
                        transition: background-color 0.2s;
                        border: 1px solid transparent;
                    }
                    .month-day:hover {
                        background: #f1f5f9;
                        border-color: #e2e8f0;
                    }
                    .day-number {
                        font-weight: 700;
                        font-size: 14px;
                        width: 32px;
                        height: 32px;
                        min-width: 32px;
                        border-radius: 32px;
                        background: white;
                        color: #4a5568;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        box-shadow: 0 2px 4px rgba(0,0,0,0.04);
                        border: 1px solid #e2e8f0;
                        margin-right: 12px;
                    }
                    .day-schedules {
                        display: flex;
                        gap: 8px;
                        flex-wrap: wrap;
                        flex: 1;
                    }
                    .schedule-dot {
                        width: 12px;
                        height: 12px;
                        border-radius: 50%;
                        cursor: pointer;
                        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                        transition: all .2s cubic-bezier(0.34, 1.56, 0.64, 1);
                        position: relative;
                        border: 1px solid rgba(255,255,255,0.8);
                    }
                    .schedule-dot:hover {
                        transform: scale(1.8);
                        z-index: 10;
                    }
                    .no-schedules {
                        text-align: center;
                        padding: 40px 0;
                        color: #a0aec0;
                    }
                    @media (max-width: 768px) {
                        .year-grid { grid-template-columns: 1fr; }
                        .month-card { border-radius: 12px; }
                        .month-schedules { min-height: 150px; max-height: 250px; }
                    }
                `}</style>

                {/* Annual Calendar */}
                <div className="calendar-annual mt-2">
                    <div className="year-grid">
                        {months.map(month => {
                            // Calculate days in month and schedules
                            const daysInMonth = dayjs(`${selectedYear}-${month.num}-01`).daysInMonth();
                            const monthDays = [];

                            for (let day = 1; day <= daysInMonth; day++) {
                                const date = dayjs(`${selectedYear}-${month.num}-${day}`);
                                const englishDayOfWeek = date.format('dddd').toLowerCase();

                                const daySchedules = schedules.filter(schedule => schedule.day_of_week === englishDayOfWeek);

                                if (daySchedules.length > 0) {
                                    monthDays.push({ day, schedules: daySchedules });
                                }
                            }

                            return (
                                <div key={month.num} className="month-card">
                                    <div className="month-header">
                                        <h6 className="mb-0 text-uppercase fw-bold">{month.name}</h6>
                                    </div>
                                    <div className="month-schedules">
                                        {monthDays.length > 0 ? (
                                            monthDays.map(dayData => (
                                                <div key={dayData.day} className="month-day">
                                                    <div className="day-number">{dayData.day}</div>
                                                    <div className="day-schedules">
                                                        {dayData.schedules.map((schedule, idx) => {
                                                            const color = colors[schedule.group?.course_id] || '#4e73df';
                                                            const startTime = schedule.start_time ? dayjs(`2000-01-01 ${schedule.start_time}`).format('hh:mm A') : '';
                                                            const title = `${schedule.group?.group_name || 'Group'} - ${schedule.room?.room_name || 'Room'} - ${startTime}`;

                                                            return (
                                                                <Link
                                                                    href={route('schedules.edit', schedule.schedule_id)}
                                                                    key={schedule.schedule_id || idx}
                                                                    className="schedule-dot"
                                                                    style={{ background: color }}
                                                                    title={title}
                                                                >
                                                                </Link>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="no-schedules">
                                                <i className="fas fa-calendar-times fs-2 mb-3 opacity-50 d-block"></i>
                                                <p className="mb-0 small fw-bold">No schedules</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Legend */}
                {Object.keys(colors).length > 0 && (
                    <div className="card shadow-sm border-0 mt-5 rounded-4">
                        <div className="card-body p-4">
                            <h6 className="fw-bold mb-3 text-dark"><i className="fas fa-palette text-primary me-2"></i> Course Color Legend</h6>
                            <div className="d-flex flex-wrap gap-3">
                                {Object.entries(colors).map(([courseId, color]) => {
                                    const scheduleWithCourse = schedules.find(s => s.group?.course_id == courseId);
                                    if (!scheduleWithCourse) return null;

                                    return (
                                        <div key={courseId} className="d-flex align-items-center bg-light px-3 py-2 rounded-pill border shadow-sm">
                                            <span
                                                className="rounded-circle me-2"
                                                style={{
                                                    background: color,
                                                    width: '14px',
                                                    height: '14px',
                                                    border: '1px solid rgba(0,0,0,0.1)'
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
