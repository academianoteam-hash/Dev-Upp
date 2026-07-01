import React, { useState, useRef, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router, usePage } from '@inertiajs/react';

export default function UsersIndex({ users, roles, adminTypes = [], spatieRoles = [] }) {
    const { auth } = usePage().props;
    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState('');
    const { delete: destroy } = useForm();

    // Modal State
    const [editingUser, setEditingUser] = useState(null);
    const modalRef = useRef(null);
    const bootstrapModal = useRef(null);

    // Edit Form Data State
    const { data: editData, setData: setEditData, post, processing: editProcessing, errors: editErrors, clearErrors } = useForm({
        _method: 'put',
        username: '',
        email: '',
        pass: '',
        nickname: '',
        phone_number: '',
        date_of_birth: '',
        address: '',
        profile_picture: null,
        is_active: true,
        spatie_roles: [],
    });

    // Initialize Bootstrap Modal Object on Component Mount
    useEffect(() => {
        if (typeof window !== 'undefined' && window.bootstrap && modalRef.current) {
            bootstrapModal.current = new window.bootstrap.Modal(modalRef.current);

            // Cleanup modal backdrop if component unmounts unexpectedly
            modalRef.current.addEventListener('hidden.bs.modal', () => {
                setEditingUser(null);
                clearErrors();
            });
        }
    }, [clearErrors]);

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('users.index'), { search, role_id: roleFilter }, { preserveState: true });
    };

    const handleDelete = (uuid) => {
        if (confirm('Are you sure you want to delete this user?')) {
            destroy(route('users.destroy', uuid), { preserveScroll: true });
        }
    };

    const handleImpersonate = (uuid) => {
        router.post(route('users.impersonate', uuid));
    };

    const toggleStatus = (user) => {
        router.put(route('users.update', user.uuid), {
            ...user,
            is_active: !user.is_active,
            nickname: user.profile?.nickname || user.username,
            spatie_roles: user.roles ? user.roles.map(r => r.name) : []
        }, { preserveScroll: true });
    };

    // --- Modal Editing Functions ---
    const openEditModal = (user) => {
        setEditingUser(user);
        const currentRoles = (user.roles || []).map(r => r.name);

        setEditData({
            _method: 'put',
            username: user.username || '',
            email: user.email || '',
            pass: '', // Leave empty to keep existing password
            nickname: user.profile?.nickname || '',
            phone_number: user.profile?.phone_number || '',
            date_of_birth: user.profile?.date_of_birth || '',
            address: user.profile?.address || '',
            profile_picture: null,
            is_active: user.is_active ?? true,
            spatie_roles: currentRoles,
        });

        if (bootstrapModal.current && modalRef.current) {
            bootstrapModal.current.show();
        }
    };

    const toggleEditRole = (name) => {
        setEditData('spatie_roles', editData.spatie_roles.includes(name)
            ? editData.spatie_roles.filter(r => r !== name)
            : [...editData.spatie_roles, name]
        );
    };

    const submitEdit = (e) => {
        e.preventDefault();

        post(route('users.update', editingUser.uuid), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                if (bootstrapModal.current) {
                    bootstrapModal.current.hide();
                }
            },
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="User Management" />

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="mb-0">User Management</h2>
                <a href={route('users.create')} className="btn btn-primary">
                    <i className="fas fa-plus me-2"></i>Create User
                </a>
            </div>

            <div className="card shadow-sm mb-4">
                <div className="card-body">
                    <form onSubmit={handleSearch} className="row g-3">
                        <div className="col-md-4">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search by name, email, phone..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <div className="col-md-3">
                            <select
                                className="form-select"
                                value={roleFilter}
                                onChange={(e) => setRoleFilter(e.target.value)}
                            >
                                <option value="">All Roles</option>
                                {roles.map((role, index) => (
                                    <option key={role.id || index} value={role.id}>{role.role_name || role.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="col-md-2">
                            <button type="submit" className="btn btn-secondary w-100">
                                <i className="fas fa-search me-2"></i>Filter
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <div className="card shadow-sm mb-4">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th>User</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th>Joined</th>
                                    <th className="text-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.data.map(user => (
                                    <tr key={user.id}>
                                        <td>
                                            <div className="d-flex align-items-center">
                                                <img
                                                    src={user.profile?.profile_picture_url || '/assets/user_image.jpg'}
                                                    alt=""
                                                    className="rounded-circle me-3"
                                                    width="40"
                                                    height="40"
                                                />
                                                <div>
                                                    <div className="fw-bold">{user.profile?.nickname || user.username}</div>
                                                    <small className="text-muted">{user.email}</small>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            {user.roles && user.roles.length > 0 ? (
                                                user.roles.map(r => (
                                                    <span key={r.id} className="badge bg-primary bg-opacity-75 me-1">{r.name}</span>
                                                ))
                                            ) : (
                                                <span className="badge bg-secondary">
                                                    {user.role?.role_name || 'N/A'}
                                                </span>
                                            )}
                                        </td>
                                        <td>
                                            <div className="form-check form-switch">
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    checked={!!user.is_active}
                                                    onChange={() => toggleStatus(user)}
                                                />
                                                <label className="form-check-label">
                                                    {user.is_active ? 'Active' : 'Inactive'}
                                                </label>
                                            </div>
                                        </td>
                                        <td>{new Date(user.created_at).toLocaleDateString()}</td>
                                        <td className="text-end">
                                            <div className="btn-group">
                                                {auth.user?.isAdminFull && (
                                                    <button
                                                        onClick={() => handleImpersonate(user.uuid)}
                                                        className="btn btn-sm btn-outline-warning"
                                                        title="Impersonate"
                                                    >
                                                        <i className="fas fa-user-secret"></i>
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => openEditModal(user)}
                                                    className="btn btn-sm btn-outline-primary"
                                                    title="Edit"
                                                >
                                                    <i className="fas fa-edit"></i>
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(user.uuid)}
                                                    className="btn btn-sm btn-outline-danger"
                                                    title="Delete"
                                                >
                                                    <i className="fas fa-trash"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="card-footer bg-transparent border-top-0 py-3">
                    <nav aria-label="Page navigation">
                        <ul className="pagination justify-content-center mb-0">
                            {users.links.map((link, i) => (
                                <li key={i} className={`page-item ${link.active ? 'active' : ''} ${!link.url ? 'disabled' : ''}`}>
                                    <a
                                        className="page-link"
                                        href={link.url}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </div>

            {/* Edit User Modal */}
            <div className="modal fade" id="editUserModal" ref={modalRef} tabIndex="-1" aria-labelledby="editUserModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-lg modal-dialog-centered">
                    <div className="modal-content border-0 rounded-4 shadow">
                        <div className="modal-header bg-body-secondary border-0 rounded-top-4">
                            <h5 className="modal-title fw-bold" id="editUserModalLabel">
                                <i className="fas fa-user-edit text-warning me-2"></i>
                                Edit User {editingUser ? `— ${editingUser.username}` : ''}
                            </h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body p-4">
                            {editingUser && (
                                <form onSubmit={submitEdit}>
                                    <div className="row g-3">
                                        <div className="col-12 mb-3 text-center">
                                            <div className="position-relative d-inline-block">
                                                <img
                                                    src={editData.profile_picture ? URL.createObjectURL(editData.profile_picture) : (editingUser.profile?.profile_picture_url || '/assets/user_image.jpg')}
                                                    alt="Avatar"
                                                    className="rounded-circle border border-3 shadow-sm"
                                                    style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                                                />
                                                <label htmlFor="modal_profile_picture" className="position-absolute bottom-0 end-0 bg-primary text-white rounded-circle p-2 shadow" style={{ cursor: 'pointer', transform: 'translate(25%, 25%)' }}>
                                                    <i className="fas fa-camera"></i>
                                                </label>
                                                <input
                                                    type="file"
                                                    id="modal_profile_picture"
                                                    className="d-none"
                                                    accept="image/*"
                                                    onChange={e => setEditData('profile_picture', e.target.files[0])}
                                                />
                                            </div>
                                            {editErrors.profile_picture && <div className="text-danger small mt-2">{editErrors.profile_picture}</div>}
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Username <span className="text-danger">*</span></label>
                                            <input type="text" className={`form-control rounded-3 ${editErrors.username ? 'is-invalid' : ''}`}
                                                value={editData.username} onChange={e => setEditData('username', e.target.value)} required />
                                            {editErrors.username && <div className="invalid-feedback">{editErrors.username}</div>}
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Display Name <span className="text-danger">*</span></label>
                                            <input type="text" className="form-control rounded-3" value={editData.nickname}
                                                onChange={e => setEditData('nickname', e.target.value)} required />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Email <span className="text-danger">*</span></label>
                                            <input type="email" className={`form-control rounded-3 ${editErrors.email ? 'is-invalid' : ''}`}
                                                value={editData.email} onChange={e => setEditData('email', e.target.value)} required />
                                            {editErrors.email && <div className="invalid-feedback">{editErrors.email}</div>}
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Password <small className="text-muted">(leave empty to keep)</small></label>
                                            <input type="password" placeholder="********" className="form-control rounded-3" value={editData.pass}
                                                onChange={e => setEditData('pass', e.target.value)} />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Phone</label>
                                            <input type="text" className="form-control rounded-3" value={editData.phone_number}
                                                onChange={e => setEditData('phone_number', e.target.value)} />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Date of Birth</label>
                                            <input type="date" className="form-control rounded-3" value={editData.date_of_birth}
                                                onChange={e => setEditData('date_of_birth', e.target.value)} />
                                        </div>
                                        <div className="col-12">
                                            <label className="form-label fw-bold">Roles <span className="text-danger">*</span></label>
                                            {editErrors.spatie_roles && <div className="text-danger small mb-2">{editErrors.spatie_roles}</div>}
                                            <div className="d-flex flex-wrap gap-2">
                                                {spatieRoles.map(r => (
                                                    <label key={r.id} className={`badge px-3 py-2 rounded-pill border fw-normal ${editData.spatie_roles.includes(r.name) ? 'bg-primary text-white border-primary' : 'bg-body-secondary text-body border-secondary'}`}
                                                        style={{ cursor: 'pointer' }}>
                                                        <input type="checkbox" className="d-none"
                                                            checked={editData.spatie_roles.includes(r.name)}
                                                            onChange={() => toggleEditRole(r.name)} />
                                                        {r.name}
                                                    </label>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-check form-switch">
                                                <input className="form-check-input" type="checkbox" id="modal_is_active"
                                                    checked={!!editData.is_active} onChange={e => setEditData('is_active', e.target.checked)} />
                                                <label className="form-check-label fw-bold" htmlFor="modal_is_active">Active Account</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex justify-content-end mt-4 gap-2">
                                        <button type="button" className="btn btn-light rounded-pill px-4 fw-bold" data-bs-dismiss="modal">Cancel</button>
                                        <button type="submit" className="btn btn-warning rounded-pill px-5 fw-bold" disabled={editProcessing}>
                                            <i className="fas fa-save me-2"></i>{editProcessing ? 'Saving...' : 'Save Changes'}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>

        </AuthenticatedLayout>
    );
}
