import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function EditRoom({ room, activeSchedulesCount, totalSchedulesCount }) {
    const { data, setData, put, processing, errors } = useForm({
        room_name: room.room_name || '',
        capacity: room.capacity || '',
        location: room.location || '',
        facilities: room.facilities || '',
        is_active: !!room.is_active,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('rooms.update', room.uuid ?? room.room_id));
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit Room: ${room.room_name} - Dev up academy`} />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <div>
                        <Link href={route('schedules.index', { tab: 'rooms' })} className="text-decoration-none text-muted mb-2 d-inline-block">
                            <i className="fas fa-arrow-left me-2"></i> Back to Rooms
                        </Link>
                        <h1 className="h3 mb-0 text-gray-800 fw-bold">
                            <i className="fas fa-edit text-primary me-2"></i>
                            Edit Room: {room.room_name}
                        </h1>
                    </div>
                </div>

                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="row g-4">
                            {/* Main Form */}
                            <div className="col-md-8">
                                <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
                                    <div className="card-header bg-white py-3 border-bottom">
                                        <h5 className="card-title mb-0 fw-bold text-dark">
                                            <i className="fas fa-door-open me-2 text-primary"></i> Room Information
                                        </h5>
                                    </div>
                                    <div className="card-body p-4">
                                        <form onSubmit={handleSubmit}>
                                            <div className="row g-3">
                                                <div className="col-md-12">
                                                    <label htmlFor="room_name" className="form-label fw-bold small text-muted text-uppercase">Room Name</label>
                                                    <input
                                                        type="text"
                                                        className={`form-control form-control-lg bg-light border-0 ${errors.room_name ? 'is-invalid' : ''}`}
                                                        id="room_name"
                                                        value={data.room_name}
                                                        onChange={e => setData('room_name', e.target.value)}
                                                        required
                                                    />
                                                    {errors.room_name && <div className="invalid-feedback">{errors.room_name}</div>}
                                                </div>

                                                <div className="col-md-6">
                                                    <label htmlFor="capacity" className="form-label fw-bold small text-muted text-uppercase">Capacity</label>
                                                    <div className="input-group">
                                                        <span className="input-group-text bg-light border-0"><i className="fas fa-users"></i></span>
                                                        <input
                                                            type="number"
                                                            className={`form-control form-control-lg bg-light border-0 ${errors.capacity ? 'is-invalid' : ''}`}
                                                            id="capacity"
                                                            value={data.capacity}
                                                            onChange={e => setData('capacity', e.target.value)}
                                                            min="1"
                                                            required
                                                        />
                                                    </div>
                                                    {errors.capacity && <div className="invalid-feedback d-block">{errors.capacity}</div>}
                                                </div>

                                                <div className="col-md-6">
                                                    <label htmlFor="location" className="form-label fw-bold small text-muted text-uppercase">Location</label>
                                                    <div className="input-group">
                                                        <span className="input-group-text bg-light border-0"><i className="fas fa-map-marker-alt"></i></span>
                                                        <input
                                                            type="text"
                                                            className={`form-control form-control-lg bg-light border-0 ${errors.location ? 'is-invalid' : ''}`}
                                                            id="location"
                                                            value={data.location}
                                                            onChange={e => setData('location', e.target.value)}
                                                            required
                                                        />
                                                    </div>
                                                    {errors.location && <div className="invalid-feedback d-block">{errors.location}</div>}
                                                </div>

                                                <div className="col-12">
                                                    <label htmlFor="facilities" className="form-label fw-bold small text-muted text-uppercase">Facilities</label>
                                                    <textarea
                                                        className={`form-control bg-light border-0 ${errors.facilities ? 'is-invalid' : ''}`}
                                                        id="facilities"
                                                        rows="3"
                                                        value={data.facilities}
                                                        onChange={e => setData('facilities', e.target.value)}
                                                        placeholder="Projector, AC, WiFi, etc."
                                                    ></textarea>
                                                    {errors.facilities && <div className="invalid-feedback">{errors.facilities}</div>}
                                                    <div className="form-text small italic text-muted mt-1">Separate facilities with commas</div>
                                                </div>

                                                <div className="col-12">
                                                    <div className="form-check form-switch p-3 bg-light rounded-3">
                                                        <input
                                                            className="form-check-input ms-0 me-3"
                                                            type="checkbox"
                                                            id="is_active"
                                                            checked={data.is_active}
                                                            onChange={e => setData('is_active', e.target.checked)}
                                                            style={{ width: '2.5rem', height: '1.25rem' }}
                                                        />
                                                        <label className="form-check-label fw-bold text-dark cursor-pointer" htmlFor="is_active">
                                                            Active & Available for Schedules
                                                        </label>
                                                    </div>
                                                </div>

                                                <div className="col-12 mt-4 pt-3 border-top d-flex gap-2">
                                                    <button
                                                        type="submit"
                                                        className="btn btn-primary px-5 py-2 fw-bold rounded-pill shadow-sm"
                                                        disabled={processing}
                                                    >
                                                        {processing ? 'Updating...' : 'Save Changes'}
                                                    </button>
                                                    <Link
                                                        href={route('schedules.index', { tab: 'rooms' })}
                                                        className="btn btn-light border px-4 py-2 fw-bold rounded-pill"
                                                    >
                                                        Cancel
                                                    </Link>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>

                            {/* Sidebar Stats */}
                            <div className="col-md-4">
                                <div className="card shadow-sm border-0 rounded-4 mb-4 overflow-hidden">
                                    <div className="card-header bg-dark py-3">
                                        <h6 className="card-title mb-0 text-white fw-bold">Room Statistics</h6>
                                    </div>
                                    <div className="card-body p-4">
                                        <div className="mb-4">
                                            <div className="d-flex align-items-center mb-3">
                                                <div className="bg-primary bg-opacity-10 text-primary rounded-circle p-3 me-3">
                                                    <i className="fas fa-calendar-check fa-lg"></i>
                                                </div>
                                                <div>
                                                    <div className="text-muted small fw-bold text-uppercase">Active Schedules</div>
                                                    <div className="fs-4 fw-bold text-dark">{activeSchedulesCount || 0}</div>
                                                </div>
                                            </div>
                                            <div className="d-flex align-items-center">
                                                <div className="bg-secondary bg-opacity-10 text-secondary rounded-circle p-3 me-3">
                                                    <i className="fas fa-history fa-lg"></i>
                                                </div>
                                                <div>
                                                    <div className="text-muted small fw-bold text-uppercase">Total History</div>
                                                    <div className="fs-4 fw-bold text-dark">{totalSchedulesCount || 0}</div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="alert alert-info border-0 rounded-3 mb-0 small">
                                            <i className="fas fa-info-circle me-2"></i>
                                            Room settings affect all past and future schedules linked to this room.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .form-control:focus {
                    background-color: #fff !important;
                    box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.1);
                    border: 1px solid #0d6efd !important;
                }
                .cursor-pointer { cursor: pointer; }
            `}</style>
        </AuthenticatedLayout>
    );
}
