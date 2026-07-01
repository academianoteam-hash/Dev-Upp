import React, { useEffect } from 'react';
import { Head } from '@inertiajs/react';
import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';

dayjs.extend(isBetween);

export default function WeeklyPrint({ days, timeSlots, schedules, rooms, selectedRoom, colors }) {
    useEffect(() => {
        // Trigger print after a short delay to ensure everything is rendered
        const timer = setTimeout(() => {
            window.print();
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    const getFormattedTime = (timeStr) => {
        return dayjs(`2000-01-01 ${timeStr}`).format('hh:mm A');
    };

    const selectedRoomName = selectedRoom ? rooms.find(r => r.room_id == selectedRoom)?.room_name : 'All Rooms';

    return (
        <div className="print-container p-4">
            <Head title={`Weekly Schedule - ${selectedRoomName}`} />

            <style>{`
                @media print {
                    @page {
                        size: landscape;
                        margin: 1cm;
                    }
                    .no-print {
                        display: none !important;
                    }
                }

                body {
                    background: white !important;
                    font-family: 'Inter', system-ui, -apple-system, sans-serif;
                }

                .print-header {
                    border-bottom: 2px solid #333;
                    margin-bottom: 20px;
                    padding-bottom: 10px;
                }

                .calendar-weekly {
                    width: 100%;
                    border-collapse: collapse;
                    table-layout: fixed;
                }

                .calendar-weekly th, .calendar-weekly td {
                    border: 1px solid #ddd;
                    padding: 8px;
                    text-align: center;
                    word-wrap: break-word;
                    font-size: 10px;
                }

                .calendar-weekly th {
                    background-color: #f4f4f4;
                    font-weight: bold;
                }

                .calendar-time-col {
                    width: 80px;
                    background-color: #f9f9f9;
                }

                .schedule-item {
                    border-radius: 4px;
                    padding: 4px;
                    color: white;
                    margin-bottom: 2px;
                    text-align: left;
                    font-size: 9px;
                    line-height: 1.1;
                }

                .schedule-title {
                    font-weight: bold;
                    display: block;
                    margin-bottom: 2px;
                }

                .schedule-details {
                    display: block;
                    opacity: 0.9;
                }
            `}</style>

            <div className="print-header d-flex justify-content-between align-items-center">
                <div>
                    <h2 className="mb-0">Weekly Class Schedule</h2>
                    <p className="text-muted mb-0">Room: {selectedRoomName}</p>
                </div>
                <div className="text-end">
                    <p className="mb-0">Generated: {dayjs().format('YYYY-MM-DD HH:mm')}</p>
                    <button onClick={() => window.print()} className="btn btn-sm btn-primary no-print mt-2">
                        Print Again
                    </button>
                </div>
            </div>

            <table className="calendar-weekly">
                <thead>
                    <tr>
                        <th className="calendar-time-col">Time</th>
                        {Object.entries(days).map(([key, day]) => (
                            <th key={key}>{day}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {timeSlots.map(time => {
                        const currentHour = parseInt(time.split(':')[0], 10);
                        if (currentHour < 8 || currentHour > 22) return null;

                        return (
                            <tr key={time}>
                                <td className="calendar-time-col fw-bold">
                                    {getFormattedTime(time)}
                                </td>
                                {Object.entries(days).map(([key, day]) => {
                                    const currentDaySchedules = schedules.filter(s => s.day_of_week === key) || [];

                                    return (
                                        <td key={`${time}-${key}`}>
                                            {currentDaySchedules.map(schedule => {
                                                const scheduleStart = dayjs(`2000-01-01 ${schedule.start_time}`);
                                                const scheduleEnd = dayjs(`2000-01-01 ${schedule.end_time}`).subtract(1, 'minute');
                                                const currentTime = dayjs(`2000-01-01 ${time}`);

                                                if (currentTime.isBetween(scheduleStart, scheduleEnd, 'minute', '[]') &&
                                                    currentTime.format('HH:mm') === scheduleStart.format('HH:mm')) {
                                                    const eventColor = colors[schedule.group?.course_id] || '#4e73df';

                                                    return (
                                                        <div
                                                            key={schedule.schedule_id}
                                                            className="schedule-item shadow-sm"
                                                            style={{ backgroundColor: eventColor }}
                                                        >
                                                            <span className="schedule-title">{schedule.group?.group_name}</span>
                                                            <span className="schedule-details">
                                                                Room: {schedule.room?.room_name}<br />
                                                                Teacher: {schedule.group?.teacher?.teacher_name}
                                                            </span>
                                                            <span className="schedule-details mt-1 fw-bold">
                                                                {scheduleStart.format('hh:mm A')} - {dayjs(`2000-01-01 ${schedule.end_time}`).format('hh:mm A')}
                                                            </span>
                                                        </div>
                                                    );
                                                }
                                                return null;
                                            })}
                                        </td>
                                    );
                                })}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
