import React, { useEffect } from 'react';
import { Head } from '@inertiajs/react';
import dayjs from 'dayjs';

export default function MonthlyPrint({ schedules, rooms, selectedRoom, month, calendar, colors }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            window.print();
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    const selectedRoomName = selectedRoom ? rooms.find(r => r.room_id == selectedRoom)?.room_name : 'All Rooms';
    const monthName = dayjs(month).format('MMMM YYYY');

    return (
        <div className="print-container p-4">
            <Head title={`Monthly Schedule - ${monthName} - ${selectedRoomName}`} />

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

                .calendar-monthly {
                    width: 100%;
                    border-collapse: collapse;
                    table-layout: fixed;
                }

                .calendar-monthly th, .calendar-monthly td {
                    border: 1px solid #ddd;
                    padding: 8px;
                    text-align: right;
                    vertical-align: top;
                    height: 100px;
                }

                .calendar-monthly th {
                    background-color: #f4f4f4;
                    text-align: center;
                    height: auto;
                    font-weight: bold;
                    font-size: 12px;
                }

                .day-number {
                    font-weight: bold;
                    font-size: 14px;
                    color: #555;
                    margin-bottom: 5px;
                    display: block;
                }

                .other-month {
                    background-color: #f9f9f9;
                    color: #ccc;
                }

                .schedule-item {
                    border-radius: 3px;
                    padding: 2px 4px;
                    color: white;
                    margin-bottom: 2px;
                    text-align: left;
                    font-size: 9px;
                    line-height: 1.1;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }

                .schedule-time {
                    font-weight: bold;
                    margin-right: 3px;
                }
            `}</style>

            <div className="print-header d-flex justify-content-between align-items-center">
                <div>
                    <h2 className="mb-0">Monthly Class Schedule - {monthName}</h2>
                    <p className="text-muted mb-0">Room: {selectedRoomName}</p>
                </div>
                <div className="text-end">
                    <p className="mb-0">Generated: {dayjs().format('YYYY-MM-DD HH:mm')}</p>
                    <button onClick={() => window.print()} className="btn btn-sm btn-primary no-print mt-2">
                        Print Again
                    </button>
                </div>
            </div>

            <table className="calendar-monthly">
                <thead>
                    <tr>
                        <th>Sunday</th>
                        <th>Monday</th>
                        <th>Tuesday</th>
                        <th>Wednesday</th>
                        <th>Thursday</th>
                        <th>Friday</th>
                        <th>Saturday</th>
                    </tr>
                </thead>
                <tbody>
                    {calendar.map((week, weekIdx) => (
                        <tr key={weekIdx}>
                            {week.map((day, dayIdx) => (
                                <td key={dayIdx} className={day.isCurrentMonth ? '' : 'other-month'}>
                                    <span className="day-number">{day.day}</span>
                                    {day.schedules && day.schedules.map(schedule => {
                                        const eventColor = colors[schedule.group?.course_id] || '#4e73df';
                                        return (
                                            <div
                                                key={schedule.schedule_id}
                                                className="schedule-item shadow-sm"
                                                style={{ backgroundColor: eventColor }}
                                            >
                                                <span className="schedule-time">
                                                    {dayjs(`2000-01-01 ${schedule.start_time}`).format('HH:mm')}
                                                </span>
                                                {schedule.group?.group_name}
                                            </div>
                                        );
                                    })}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
