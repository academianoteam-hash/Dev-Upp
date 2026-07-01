import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';

export default function LogsIndex({ activities, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [selectedActivity, setSelectedActivity] = useState(null);
    const [rollbackActivity, setRollbackActivity] = useState(null);

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('activities.index'), { search }, { preserveState: true });
    };

    const handleRollback = (id) => {
        if (!confirm('Are you strictly sure you want to rollback this action? This will undo the changes to the system data.')) return;
        
        router.post(route('activities.rollback', id), {}, {
            onSuccess: () => {
                setRollbackActivity(null);
                // Notification is usually handled by the layout or flash messages
            },
            onError: (errors) => {
                alert(errors.message || 'Rollback failed.');
            }
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="System Logs" />

            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="mb-1">System Activity Logs</h2>
                    <p className="text-muted small">Track all user actions and system events.</p>
                </div>
            </div>

            <div className="card shadow-sm mb-4">
                <div className="card-body">
                    <form onSubmit={handleSearch} className="row g-3">
                        <div className="col-md-6">
                            <div className="input-group">
                                <span className="input-group-text bg-white border-end-0">
                                    <i className="fas fa-search text-muted"></i>
                                </span>
                                <input
                                    type="text"
                                    className="form-control border-start-0"
                                    placeholder="Search logs by action, user, or ID..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-2">
                            <button type="submit" className="btn btn-primary w-100">
                                Filter
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <div className="card shadow-sm border-0">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th className="ps-4">Action</th>
                                    <th>User</th>
                                    <th>Model & ID</th>
                                    <th>IP Address</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {activities.data.map(activity => (
                                    <tr key={activity.id}>
                                        <td className="ps-4">
                                            <div className="fw-semibold text-primary">{activity.action}</div>
                                            <small className="text-muted d-block text-truncate" style={{ maxWidth: '250px' }}>
                                                {activity.description || 'No description available'}
                                            </small>
                                        </td>
                                        <td>
                                            {activity.user ? (
                                                <div className="d-flex align-items-center">
                                                    <div className="bg-soft-primary text-primary rounded-circle p-2 me-2" style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>
                                                        {activity.user.username.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <div className="small fw-bold">{activity.user.profile?.nickname || activity.user.username}</div>
                                                        <div className="text-muted" style={{ fontSize: '0.75rem' }}>{activity.user.role?.role_name}</div>
                                                    </div>
                                                </div>
                                            ) : (
                                                <span className="text-muted small">System / Guest</span>
                                            )}
                                        </td>
                                        <td>
                                            <span className="badge bg-light text-dark border">
                                                {activity.subject_type?.split('\\').pop() || 'N/A'} #{activity.subject_id || '-'}
                                            </span>
                                        </td>
                                        <td>
                                            <code className="small text-muted">{activity.ip || '127.0.0.1'}</code>
                                        </td>
                                        <td className="text-muted small">
                                            {new Date(activity.created_at).toLocaleString()}
                                        </td>
                                        <td className="pe-4 text-end">
                                            <div className="btn-group">
                                                <button 
                                                    onClick={() => setSelectedActivity(activity)}
                                                    className="btn btn-sm btn-outline-info border-0" 
                                                    title="View Details"
                                                >
                                                    <i className="fas fa-eye"></i>
                                                </button>
                                                {(activity.action === 'updated' || activity.action === 'deleted' || activity.action === 'created') && (
                                                    <button 
                                                        onClick={() => setRollbackActivity(activity)}
                                                        className="btn btn-sm btn-outline-warning border-0" 
                                                        title="Rollback Action"
                                                    >
                                                        <i className="fas fa-undo"></i>
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {activities.data.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="text-center py-5 text-muted">
                                            No activity logs found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                {/* Pagination */}
            </div>

            {/* Details Modal */}
            {selectedActivity && (
                <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-lg modal-dialog-centered">
                        <div className="modal-content border-0 shadow-lg">
                            <div className="modal-header bg-light">
                                <h5 className="modal-title">
                                    <i className="fas fa-info-circle me-2 text-info"></i>
                                    Activity Details #{selectedActivity.id}
                                </h5>
                                <button type="button" className="btn-close" onClick={() => setSelectedActivity(null)}></button>
                            </div>
                            <div className="modal-body p-4">
                                <div className="row mb-4">
                                    <div className="col-md-6">
                                        <label className="text-muted small uppercase mb-1 d-block">Action & Subject</label>
                                        <div className="fw-bold">{selectedActivity.action.toUpperCase()} - {selectedActivity.subject_type?.split('\\').pop()} #{selectedActivity.subject_id}</div>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="text-muted small uppercase mb-1 d-block">Performed By</label>
                                        <div className="fw-bold">{selectedActivity.user?.username || 'System'}</div>
                                    </div>
                                </div>

                                {selectedActivity.changes && (
                                    <div className="changes-diff mt-3">
                                        <h6 className="fw-bold mb-3 d-flex align-items-center">
                                            <i className="fas fa-exchange-alt me-2"></i> Data Changes
                                        </h6>
                                        <div className="table-responsive border rounded">
                                            <table className="table table-sm mb-0">
                                                <thead className="table-light">
                                                    <tr>
                                                        <th>Field</th>
                                                        <th className="table-danger text-danger">Before</th>
                                                        <th className="table-success text-success">After</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {Object.keys({ ...selectedActivity.old_data, ...selectedActivity.new_data }).map(key => (
                                                        <tr key={key}>
                                                            <td className="fw-bold">{key}</td>
                                                            <td className="text-danger small">{JSON.stringify(selectedActivity.old_data[key]) || '-'}</td>
                                                            <td className="text-success small">{JSON.stringify(selectedActivity.new_data[key]) || '-'}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                )}
                                
                                <div className="mt-4">
                                    <label className="text-muted small uppercase mb-1 d-block">Request Context</label>
                                    <div className="p-2 bg-light rounded small text-muted">
                                        <div><strong>IP:</strong> {selectedActivity.ip}</div>
                                        <div className="text-truncate"><strong>User Agent:</strong> {selectedActivity.user_agent}</div>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer border-top-0">
                                <button type="button" className="btn btn-secondary px-4 rounded-pill" onClick={() => setSelectedActivity(null)}>Close</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Rollback Confirmation Modal */}
            {rollbackActivity && (
                <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content border-0 shadow-lg">
                            <div className="modal-header bg-warning text-white">
                                <h5 className="modal-title">Confirm Rollback</h5>
                                <button type="button" className="btn-close btn-close-white" onClick={() => setRollbackActivity(null)}></button>
                            </div>
                            <div className="modal-body p-4 text-center">
                                <i className="fas fa-exclamation-triangle fa-3x text-warning mb-3"></i>
                                <h4>Are you sure?</h4>
                                <p className="text-muted">
                                    This will revert the <strong>{rollbackActivity.action}</strong> action on <strong>{rollbackActivity.subject_type?.split('\\').pop()} #{rollbackActivity.subject_id}</strong>.
                                    This action will be recorded as a new rollback event.
                                </p>
                            </div>
                            <div className="modal-footer border-top-0 justify-content-center pb-4">
                                <button type="button" className="btn btn-light px-4 rounded-pill" onClick={() => setRollbackActivity(null)}>Cancel</button>
                                <button 
                                    type="button" 
                                    className="btn btn-warning px-4 rounded-pill shadow-sm"
                                    onClick={() => handleRollback(rollbackActivity.id)}
                                >
                                    Confirm Rollback
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <style dangerouslySetInnerHTML={{
                __html: `
                .bg-soft-primary { background-color: rgba(13, 110, 253, 0.1); }
            `}} />
        </AuthenticatedLayout>
    );
}
