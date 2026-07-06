import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function CreateRoom() {
    const { data, setData, post, processing, errors } = useForm({
        room_name: '',
        capacity: '',
        location: '',
        facilities: '',
        is_active: true,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('rooms.store'));
    };

    return (
        <AuthenticatedLayout>
            <Head title="Add New Room - Dev up academy" />

            <div className="container-fluid py-4 min-vh-100 bg-light">
                {/* Header */}
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <div>
                        <Link href={route('schedules.index', { tab: 'rooms' })} className="text-decoration-none text-muted mb-2 d-inline-block">
                            <i className="fas fa-arrow-left me-2"></i> Back to Rooms
                        </Link>
                        <h1 className="h3 mb-0 text-gray-800 fw-bold">
                            <i className="fas fa-plus-circle text-success me-2"></i>
                            Add New Room
                        </h1>
                    </div>
                </div>

                <div className="row justify-content-center">
                    <div className="col-lg-7 col-md-10">
                        <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
                            <div className="card-header bg-success bg-gradient py-3">
                                <h5 className="card-title mb-0 text-white fw-bold">
                                    <i className="fas fa-door-open me-2"></i> Room Information
                                </h5>
                            </div>
                            <div className="card-body p-4 p-md-5">
                                <form onSubmit={handleSubmit}>
                                    <div className="row g-4">
                                        {/* Room Name */}
                                        <div className="col-md-12">
                                            <label htmlFor="room_name" className="form-label fw-bold text-dark">
                                                Room Name <span className="text-danger">*</span>
                                            </label>
                                            <div className="input-group">
                                                <span className="input-group-text bg-light border-end-0">
                                                    <i className="fas fa-tag text-muted"></i>
                                                </span>
                                                <input
                                                    type="text"
                                                    className={`form-control border-start-0 ps-0 ${errors.room_name ? 'is-invalid' : ''}`}
                                                    id="room_name"
                                                    value={data.room_name}
                                                    onChange={e => setData('room_name', e.target.value)}
                                                    placeholder="e.g. Lab 101, Lecture Hall A"
                                                    required
                                                />
                                            </div>
                                            {errors.room_name && <div className="invalid-feedback d-block">{errors.room_name}</div>}
                                        </div>

                                        {/* Capacity & Location */}
                                        <div className="col-md-6">
                                            <label htmlFor="capacity" className="form-label fw-bold text-dark">
                                                Capacity (Students) <span className="text-danger">*</span>
                                            </label>
                                            <div className="input-group">
                                                <span className="input-group-text bg-light border-end-0">
                                                    <i className="fas fa-users text-muted"></i>
                                                </span>
                                                <input
                                                    type="number"
                                                    className={`form-control border-start-0 ps-0 ${errors.capacity ? 'is-invalid' : ''}`}
                                                    id="capacity"
                                                    value={data.capacity}
                                                    onChange={e => setData('capacity', e.target.value)}
                                                    min="1"
                                                    placeholder="20"
                                                    required
                                                />
                                            </div>
                                            {errors.capacity && <div className="invalid-feedback d-block">{errors.capacity}</div>}
                                        </div>

                                        <div className="col-md-6">
                                            <label htmlFor="location" className="form-label fw-bold text-dark">
                                                Location <span className="text-danger">*</span>
                                            </label>
                                            <div className="input-group">
                                                <span className="input-group-text bg-light border-end-0">
                                                    <i className="fas fa-map-marker-alt text-muted"></i>
                                                </span>
                                                <input
                                                    type="text"
                                                    className={`form-control border-start-0 ps-0 ${errors.location ? 'is-invalid' : ''}`}
                                                    id="location"
                                                    value={data.location}
                                                    onChange={e => setData('location', e.target.value)}
                                                    placeholder="First Floor, Section B"
                                                    required
                                                />
                                            </div>
                                            {errors.location && <div className="invalid-feedback d-block">{errors.location}</div>}
                                        </div>

                                        {/* Facilities */}
                                        <div className="col-12">
                                            <label htmlFor="facilities" className="form-label fw-bold text-dark">Facilities</label>
                                            <div className="input-group">
                                                <span className="input-group-text bg-light border-end-0 align-items-start pt-2">
                                                    <i className="fas fa-tools text-muted"></i>
                                                </span>
                                                <textarea
                                                    className={`form-control border-start-0 ps-0 ${errors.facilities ? 'is-invalid' : ''}`}
                                                    id="facilities"
                                                    rows="4"
                                                    value={data.facilities}
                                                    onChange={e => setData('facilities', e.target.value)}
                                                    placeholder="List available equipment (e.g. Projector, AC, High-speed Wifi, Sound System...)"
                                                ></textarea>
                                            </div>
                                            {errors.facilities && <div className="invalid-feedback d-block">{errors.facilities}</div>}
                                        </div>

                                        {/* Status Switch */}
                                        <div className="col-12">
                                            <div className="form-check form-switch p-3 bg-light rounded-3 d-flex align-items-center justify-content-between">
                                                <div>
                                                    <label className="form-check-label fw-bold text-dark cursor-pointer" htmlFor="is_active">
                                                        Active Status
                                                    </label>
                                                    <p className="text-muted small mb-0">Inactive rooms cannot be selected for new schedules.</p>
                                                </div>
                                                <input
                                                    className="form-check-input ms-0"
                                                    type="checkbox"
                                                    id="is_active"
                                                    checked={data.is_active}
                                                    onChange={e => setData('is_active', e.target.checked)}
                                                    style={{ width: '3em', height: '1.5em' }}
                                                />
                                            </div>
                                        </div>

                                        {/* Submit Buttons */}
                                        <div className="col-12 mt-4 pt-3 border-top d-flex gap-2">
                                            <button
                                                type="submit"
                                                className="btn btn-success px-5 py-2 fw-bold text-uppercase shadow-sm rounded-pill"
                                                disabled={processing}
                                            >
                                                {processing ? (
                                                    <>
                                                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                        Creating...
                                                    </>
                                                ) : (
                                                    <><i className="fas fa-save me-2"></i> Create Room</>
                                                )}
                                            </button>
                                            <Link
                                                href={route('schedules.index', { tab: 'rooms' })}
                                                className="btn btn-outline-secondary px-4 py-2 fw-bold text-uppercase rounded-pill"
                                            >
                                                Cancel
                                            </Link>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .form-control:focus, .form-check-input:focus {
                    box-shadow: none;
                    border-color: #198754;
                }
                .input-group-text { padding: 0.75rem; }
                .form-switch .form-check-input { cursor: pointer; }
                .cursor-pointer { cursor: pointer; }
            `}</style>
        </AuthenticatedLayout>
    );
}
