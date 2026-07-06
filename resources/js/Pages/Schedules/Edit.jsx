import React, { useState, useEffect } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function SchedulesEdit({ schedule, groups, rooms, days, defaultStartDate, defaultEndDate }) {
    const { data, setData, put, processing, errors } = useForm({
        group_id: schedule.group_id || '',
        room_id: schedule.room_id || '',
        start_date: schedule.start_date || defaultStartDate.split(' ')[0] || '',
        end_date: schedule.end_date || defaultEndDate.split(' ')[0] || '',
        day_of_week: schedule.day_of_week || '',
        start_time: schedule.start_time ? schedule.start_time.substring(0, 5) : '12:00',
        end_time: schedule.end_time ? schedule.end_time.substring(0, 5) : '14:00',
    });

    const [autoCalculateEnd, setAutoCalculateEnd] = useState(false);
    const [availabilityMessage, setAvailabilityMessage] = useState(null);
    const [isChecking, setIsChecking] = useState(false);

    // Track initial load to prevent immediate availability check error
    const [initialLoad, setInitialLoad] = useState(true);

    const start_times = [
        { value: '12:00', label: '12:00 PM' }, { value: '13:00', label: '01:00 PM' },
        { value: '14:00', label: '02:00 PM' }, { value: '15:00', label: '03:00 PM' },
        { value: '16:00', label: '04:00 PM' }, { value: '17:00', label: '05:00 PM' },
        { value: '18:00', label: '06:00 PM' }, { value: '19:00', label: '07:00 PM' },
        { value: '20:00', label: '08:00 PM' }
    ];

    const end_times = [
        { value: '14:00', label: '02:00 PM' }, { value: '15:00', label: '03:00 PM' },
        { value: '16:00', label: '04:00 PM' }, { value: '17:00', label: '05:00 PM' },
        { value: '18:00', label: '06:00 PM' }, { value: '19:00', label: '07:00 PM' },
        { value: '20:00', label: '08:00 PM' }, { value: '21:00', label: '09:00 PM' },
        { value: '22:00', label: '10:00 PM' }
    ];

    useEffect(() => {
        if (!initialLoad && data.group_id) {
            updateGroupDates(data.group_id);
        }
    }, [data.group_id]);

    useEffect(() => {
        if (!initialLoad && autoCalculateEnd && data.start_time) {
            calculateEndTime(data.start_time);
        }
    }, [data.start_time, autoCalculateEnd]);

    useEffect(() => {
        if (initialLoad) {
            setInitialLoad(false);
            // Optionally check current schedule availability, but usually it's fine since it already exists
        } else {
            checkAvailability();
        }
    }, [data.room_id, data.day_of_week, data.start_time, data.end_time, data.start_date, data.end_date]);

    const updateGroupDates = (groupId) => {
        const selectedGroup = groups.find(g => g.group_id == groupId);
        if (selectedGroup) {
            setData(prev => ({
                ...prev,
                start_date: selectedGroup.start_date.split(' ')[0],
                end_date: selectedGroup.end_date.split(' ')[0]
            }));
        }
    };

    const calculateEndTime = (startStr) => {
        if (!startStr) return;
        const [hours, minutes] = startStr.split(':');
        let startObj = new Date();
        startObj.setHours(parseInt(hours, 10), parseInt(minutes, 10), 0, 0);

        let endObj = new Date(startObj.getTime() + 2 * 60 * 60 * 1000); // add 2 hours

        const endHours = endObj.getHours().toString().padStart(2, '0');
        const endMinutes = endObj.getMinutes().toString().padStart(2, '0');
        const endFormatted = `${endHours}:${endMinutes}`;

        if (end_times.find(t => t.value === endFormatted)) {
            setData('end_time', endFormatted);
        }
    };

    const checkAvailability = () => {
        if (!data.room_id || !data.day_of_week || !data.start_time || !data.end_time || !data.start_date || !data.end_date) {
            setAvailabilityMessage(null);
            return;
        }

        if (data.start_time >= data.end_time) {
            setAvailabilityMessage({
                available: false,
                message: "End time must be after start time",
                isError: true
            });
            return;
        }

        setIsChecking(true);
        setAvailabilityMessage({
            available: false,
            message: "Checking availability...",
            isChecking: true
        });

        const formData = new FormData();
        formData.append('room_id', data.room_id);
        formData.append('day_of_week', data.day_of_week);
        formData.append('start_time', data.start_time);
        formData.append('end_time', data.end_time);
        formData.append('start_date', data.start_date);
        formData.append('end_date', data.end_date);
        formData.append('exclude_schedule_id', schedule.schedule_id);

        const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
        if (token) {
            formData.append('_token', token);
        }

        fetch(route('schedules.check-availability'), {
            method: 'POST',
            body: formData,
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                'X-CSRF-TOKEN': token || ''
            }
        })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(errData => {
                        throw new Error(errData.error || `HTTP error! status: ${response.status}`);
                    }).catch(() => {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    });
                }
                return response.json();
            })
            .then(resData => {
                setAvailabilityMessage({
                    available: resData.available,
                    message: resData.message,
                    debug: resData.debug
                });
            })
            .catch(error => {
                console.error('Error checking availability:', error);
                setAvailabilityMessage({
                    available: false,
                    message: Array.isArray(error.message) ? error.message.join(', ') : error.message || 'Error checking availability.',
                    isError: true
                });
            })
            .finally(() => {
                setIsChecking(false);
            });
    };

    const submit = (e) => {
        e.preventDefault();

        if (availabilityMessage && !availabilityMessage.available && !availabilityMessage.isChecking) {
            alert('Cannot update schedule. Please fix the availability issues before submitting.');
            return;
        }

        if (data.start_time >= data.end_time) {
            alert('End time must be after start time.');
            return;
        }

        if (!data.start_date || !data.end_date) {
            alert('Please select a group to automatically fill the dates.');
            return;
        }

        put(route('schedules.update', schedule.schedule_id));
    };

    const handleDelete = () => {
        if (window.confirm("Are you sure you want to delete this schedule?")) {
            router.delete(route('schedules.destroy', schedule.schedule_id));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Edit Schedule - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 text-gray-800 fw-bold">
                        <i className="fas fa-edit text-primary me-2"></i>
                        Edit Schedule
                    </h1>
                    <div className="d-flex gap-2">
                        {/* Delete Button */}
                        <button
                            type="button"
                            className="btn btn-outline-danger shadow-sm rounded-pill fw-bold px-3"
                            onClick={handleDelete}
                        >
                            <i className="fas fa-trash me-1"></i> Delete
                        </button>
                        <Link href={route('schedules.index')} className="btn btn-outline-secondary shadow-sm rounded-pill fw-bold px-3">
                            <i className="fas fa-arrow-left me-1"></i> Back to Schedules
                        </Link>
                    </div>
                </div>

                <div className="row justify-content-center">
                    <div className="col-md-8">
                        <div className="card shadow border-0 rounded-4">
                            <div className="card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center">
                                <h5 className="card-title mb-0 fw-bold text-dark">Schedule Information</h5>
                                <span className={`badge ${schedule.is_active ? 'bg-success' : 'bg-secondary'} rounded-pill px-3`}>
                                    {schedule.is_active ? 'Active' : 'Inactive'}
                                </span>
                            </div>
                            <div className="card-body p-4">
                                <form onSubmit={submit}>
                                    <div className="row">
                                        <div className="col-md-6 mb-4">
                                            <label htmlFor="group_id" className="form-label fw-bold text-muted small">Group <span className="text-danger">*</span></label>
                                            <select
                                                className={`form-select ${errors.group_id ? 'is-invalid' : ''}`}
                                                id="group_id"
                                                value={data.group_id}
                                                onChange={e => setData('group_id', e.target.value)}
                                                required
                                            >
                                                <option value="">Select Group</option>
                                                {groups.map(group => (
                                                    <option key={group.group_id} value={group.group_id}>
                                                        {group.group_name} - {group.course?.course_name} - {group.teacher?.teacher_name}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.group_id && <div className="invalid-feedback">{errors.group_id}</div>}
                                        </div>

                                        <div className="col-md-6 mb-4">
                                            <label htmlFor="room_id" className="form-label fw-bold text-muted small">Room <span className="text-danger">*</span></label>
                                            <select
                                                className={`form-select ${errors.room_id ? 'is-invalid' : ''}`}
                                                id="room_id"
                                                value={data.room_id}
                                                onChange={e => setData('room_id', e.target.value)}
                                                required
                                            >
                                                <option value="">Select Room</option>
                                                {rooms.map(room => (
                                                    <option key={room.room_id} value={room.room_id}>
                                                        {room.room_name} (Capacity: {room.capacity})
                                                    </option>
                                                ))}
                                            </select>
                                            {availabilityMessage && (
                                                <div className="mt-2 small fw-bold">
                                                    {availabilityMessage.isChecking ? (
                                                        <span className="text-warning"><i className="fas fa-sync fa-spin me-1"></i> Checking availability...</span>
                                                    ) : availabilityMessage.available ? (
                                                        <span className="text-success"><i className="fas fa-check-circle me-1"></i> {availabilityMessage.message}</span>
                                                    ) : (
                                                        <span className="text-danger"><i className="fas fa-times-circle me-1"></i> {availabilityMessage.message}</span>
                                                    )}
                                                </div>
                                            )}
                                            {errors.room_id && <div className="invalid-feedback">{errors.room_id}</div>}
                                        </div>
                                    </div>

                                    <div className="row">
                                        <div className="col-md-6 mb-4">
                                            <label htmlFor="start_date" className="form-label fw-bold text-muted small">Start Date <span className="text-danger">*</span></label>
                                            <input
                                                type="date"
                                                className={`form-control ${errors.start_date ? 'is-invalid' : ''}`}
                                                id="start_date"
                                                value={data.start_date}
                                                onChange={e => setData('start_date', e.target.value)}
                                                required
                                            />
                                            {errors.start_date && <div className="invalid-feedback">{errors.start_date}</div>}
                                        </div>

                                        <div className="col-md-6 mb-4">
                                            <label htmlFor="end_date" className="form-label fw-bold text-muted small">End Date <span className="text-danger">*</span></label>
                                            <input
                                                type="date"
                                                className={`form-control ${errors.end_date ? 'is-invalid' : ''}`}
                                                id="end_date"
                                                value={data.end_date}
                                                onChange={e => setData('end_date', e.target.value)}
                                                required
                                            />
                                            {errors.end_date && <div className="invalid-feedback">{errors.end_date}</div>}
                                        </div>
                                    </div>

                                    <div className="row">
                                        <div className="col-md-4 mb-4">
                                            <label htmlFor="day_of_week" className="form-label fw-bold text-muted small">Day <span className="text-danger">*</span></label>
                                            <select
                                                className={`form-select ${errors.day_of_week ? 'is-invalid' : ''}`}
                                                id="day_of_week"
                                                value={data.day_of_week}
                                                onChange={e => setData('day_of_week', e.target.value)}
                                                required
                                            >
                                                <option value="">Select Day</option>
                                                {Object.entries(days).map(([key, day]) => (
                                                    <option key={key} value={key}>{day}</option>
                                                ))}
                                            </select>
                                            {errors.day_of_week && <div className="invalid-feedback">{errors.day_of_week}</div>}
                                        </div>

                                        <div className="col-md-4 mb-4">
                                            <label htmlFor="start_time" className="form-label fw-bold text-muted small">Start Time <span className="text-danger">*</span></label>
                                            <select
                                                className={`form-select ${errors.start_time ? 'is-invalid' : ''}`}
                                                id="start_time"
                                                value={data.start_time}
                                                onChange={e => setData('start_time', e.target.value)}
                                                required
                                            >
                                                <option value="">Select Start Time</option>
                                                {start_times.map(t => (
                                                    <option key={t.value} value={t.value}>{t.label}</option>
                                                ))}
                                            </select>
                                            {errors.start_time && <div className="invalid-feedback">{errors.start_time}</div>}
                                        </div>

                                        <div className="col-md-4 mb-4">
                                            <label htmlFor="end_time" className="form-label fw-bold text-muted small">End Time <span className="text-danger">*</span></label>
                                            <select
                                                className={`form-select ${errors.end_time ? 'is-invalid' : ''}`}
                                                id="end_time"
                                                value={data.end_time}
                                                onChange={e => setData('end_time', e.target.value)}
                                                required
                                            >
                                                <option value="">Select End Time</option>
                                                {end_times.map(t => (
                                                    <option key={t.value} value={t.value}>{t.label}</option>
                                                ))}
                                            </select>
                                            {errors.end_time && <div className="invalid-feedback">{errors.end_time}</div>}
                                        </div>
                                    </div>

                                    <div className="mb-4 bg-light p-3 rounded d-flex align-items-center">
                                        <div className="form-check form-switch mb-0">
                                            <input
                                                className="form-check-input"
                                                type="checkbox"
                                                role="switch"
                                                id="auto_calculate_end"
                                                checked={autoCalculateEnd}
                                                onChange={e => setAutoCalculateEnd(e.target.checked)}
                                            />
                                            <label className="form-check-label fw-bold ms-2 text-dark" htmlFor="auto_calculate_end">
                                                Auto-calculate end time (2 hours duration)
                                            </label>
                                        </div>
                                    </div>

                                    <div className="d-flex gap-2">
                                        <button
                                            type="submit"
                                            className="btn btn-primary px-4 fw-bold rounded-pill shadow-sm"
                                            disabled={processing || (availabilityMessage && !availabilityMessage.available && !availabilityMessage.isChecking)}
                                        >
                                            <i className="fas fa-save me-1"></i> Save Changes
                                        </button>
                                        <Link href={route('schedules.index')} className="btn btn-secondary px-4 fw-bold rounded-pill shadow-sm">
                                            Cancel
                                        </Link>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
