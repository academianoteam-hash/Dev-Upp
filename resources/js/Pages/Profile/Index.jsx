import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function SettingsIndex({ user }) {
    const { data, setData, post, processing, errors } = useForm({
        username: user.username || '',
        email: user.email || '',
        nickname: user.profile?.nickname || '',
        phone_number: user.profile?.phone_number || '',
        address: user.profile?.address || '',
        date_of_birth: user.profile?.date_of_birth || '',
        current_password: '',
        password: '',
        password_confirmation: '',
        profile_picture: null,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('profile.update'), {
            forceFormData: true,
            onSuccess: () => {
                setData('password', '');
                setData('current_password', '');
                setData('password_confirmation', '');
            }
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="My Profile" />

            <div className="mb-4">
                <h2 className="fw-bold">My Profile</h2>
                <p className="text-muted">Manage your personal information and security settings.</p>
            </div>

            <div className="row g-4">
                <div className="col-md-4">
                    <div className="card shadow-sm border-0 text-center py-4">
                        <div className="card-body">
                            <div className="position-relative d-inline-block mb-3">
                                <img
                                    src={user.profile?.profile_picture_url || '/assets/user_image.jpg'}
                                    className="rounded-circle border border-4 border-white shadow-sm"
                                    width="120"
                                    height="120"
                                    alt="Profile"
                                    style={{ objectFit: 'cover' }}
                                />
                                <label
                                    htmlFor="profile_picture"
                                    className="position-absolute bottom-0 end-0 bg-primary text-white rounded-circle p-2 shadow-sm cursor-pointer"
                                    style={{ width: '35px', height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                                >
                                    <i className="fas fa-camera small"></i>
                                    <input
                                        type="file"
                                        id="profile_picture"
                                        className="d-none"
                                        onChange={(e) => setData('profile_picture', e.target.files[0])}
                                    />
                                </label>
                            </div>
                            <h5 className="fw-bold mb-1">{user.username}</h5>
                            <p className="text-muted small mb-3">{user.role?.role_name || 'User'}</p>
                            <span className={`badge ${user.is_active ? 'bg-success' : 'bg-secondary'} rounded-pill px-3`}>
                                {user.is_active ? 'Active' : 'Inactive'}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="col-md-8">
                    <div className="card shadow-sm border-0">
                        <div className="card-header bg-white border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0">Profile Information</h5>
                        </div>
                        <div className="card-body p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-uppercase text-muted">Username</label>
                                        <input
                                            type="text"
                                            className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                                            value={data.username}
                                            onChange={(e) => setData('username', e.target.value)}
                                        />
                                        {errors.username && <div className="invalid-feedback">{errors.username}</div>}
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-uppercase text-muted">Email Address</label>
                                        <input
                                            type="email"
                                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                        />
                                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-uppercase text-muted">Nickname</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={data.nickname}
                                            onChange={(e) => setData('nickname', e.target.value)}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-uppercase text-muted">Phone Number</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={data.phone_number}
                                            onChange={(e) => setData('phone_number', e.target.value)}
                                        />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label small fw-bold text-uppercase text-muted">Address</label>
                                        <textarea
                                            className="form-control"
                                            rows="2"
                                            value={data.address}
                                            onChange={(e) => setData('address', e.target.value)}
                                        ></textarea>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-uppercase text-muted">Date of Birth</label>
                                        <input
                                            type="date"
                                            className="form-control"
                                            value={data.date_of_birth}
                                            onChange={(e) => setData('date_of_birth', e.target.value)}
                                        />
                                    </div>
                                </div>

                                <hr className="my-4" />

                                <h5 className="fw-bold mb-3">Security</h5>
                                <div className="row g-3">
                                    <div className="col-md-12">
                                        <label className="form-label small fw-bold text-uppercase text-muted">Current Password</label>
                                        <input
                                            type="password"
                                            className={`form-control ${errors.current_password ? 'is-invalid' : ''}`}
                                            value={data.current_password}
                                            onChange={(e) => setData('current_password', e.target.value)}
                                            placeholder="Required to change password"
                                        />
                                        {errors.current_password && <div className="invalid-feedback">{errors.current_password}</div>}
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-uppercase text-muted">New Password</label>
                                        <input
                                            type="password"
                                            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                        />
                                        {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-uppercase text-muted">Confirm New Password</label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            value={data.password_confirmation}
                                            onChange={(e) => setData('password_confirmation', e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="d-flex justify-content-end mt-4">
                                    <button
                                        type="submit"
                                        className="btn btn-primary px-4 py-2"
                                        disabled={processing}
                                    >
                                        {processing ? (
                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                        ) : (
                                            <i className="fas fa-save me-2"></i>
                                        )}
                                        Save Changes
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
