import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function RegisterStudent({ courses = [], bookingData = null }) {
    const [form, setForm] = useState({
        username: bookingData?.name || '',
        email: bookingData?.email || '',
        password: '',
        nickname: bookingData?.name || '',
        phone_number: bookingData?.phone || '',
        date_of_birth: '',
        course_id: '',
        booking_id: bookingData?.booking_id || '',
    });
    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault(); setLoading(true); setMsg(null);
        const fd = new FormData();
        Object.entries(form).forEach(([k, v]) => fd.append(k, v));
        fd.append('_token', document.querySelector('meta[name="csrf-token"]')?.content || '');
        fd.append('spatie_roles', 'student');
        try {
            const res = await fetch('/users', { method: 'POST', body: fd });
            if (res.redirected) { router.visit(res.url); return; }
            const json = await res.json();
            setMsg(json.success !== false ? { type: 'success', text: 'Student registered successfully!' } : { type: 'danger', text: json.message });
        } catch (e) { setMsg({ type: 'danger', text: e.message }); }
        setLoading(false);
    };

    return (
        <AuthenticatedLayout>
            <Head title="Register Student" />
            <div className="container py-4 min-vh-100">
                <div className="row justify-content-center">
                    <div className="col-lg-7">
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-header bg-transparent border-0 p-4">
                                <h4 className="fw-bold mb-0"><i className="fas fa-graduation-cap text-success me-2"></i>Register Student</h4>
                                {bookingData && <p className="text-muted small mb-0">Pre-filled from booking #{bookingData.booking_id}</p>}
                            </div>
                            <div className="card-body p-4">
                                {msg && <div className={`alert alert-${msg.type} border-0 rounded-3 mb-3`}>{msg.text}</div>}
                                <form onSubmit={handleSubmit}>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Username</label>
                                            <input type="text" className="form-control rounded-3" value={form.username}
                                                onChange={e => setForm({ ...form, username: e.target.value })} required />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Display Name</label>
                                            <input type="text" className="form-control rounded-3" value={form.nickname}
                                                onChange={e => setForm({ ...form, nickname: e.target.value })} required />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Email</label>
                                            <input type="email" className="form-control rounded-3" value={form.email}
                                                onChange={e => setForm({ ...form, email: e.target.value })} required />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Password (min 8)</label>
                                            <input type="password" className="form-control rounded-3" value={form.password}
                                                onChange={e => setForm({ ...form, password: e.target.value })} required minLength={8} />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Phone</label>
                                            <input type="text" className="form-control rounded-3" value={form.phone_number}
                                                onChange={e => setForm({ ...form, phone_number: e.target.value })} />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Date of Birth</label>
                                            <input type="date" className="form-control rounded-3" value={form.date_of_birth}
                                                onChange={e => setForm({ ...form, date_of_birth: e.target.value })} />
                                        </div>
                                        <div className="col-12">
                                            <label className="form-label fw-bold">Course (optional)</label>
                                            <select className="form-select rounded-3" value={form.course_id}
                                                onChange={e => setForm({ ...form, course_id: e.target.value })}>
                                                <option value="">Select course...</option>
                                                {courses.map(c => <option key={c.course_id} value={c.course_id}>{c.course_name}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="d-flex justify-content-end mt-4">
                                        <button type="submit" className="btn btn-success rounded-pill px-5 fw-bold" disabled={loading}>
                                            <i className={`fas ${loading ? 'fa-spinner fa-spin' : 'fa-user-graduate'} me-2`}></i>
                                            {loading ? 'Registering...' : 'Register Student'}
                                        </button>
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
