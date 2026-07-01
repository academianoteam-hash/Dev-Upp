import React, { useState, useEffect, useMemo } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Swal from 'sweetalert2';
import axios from 'axios';

export default function WaitingGroupsCreate({ courses, subcourses: initialSubcourses, availableStudents }) {
    const { data, setData, post, processing, errors } = useForm({
        group_name: '',
        course_id: '',
        subcourse_id: '',
        max_students: 20,
        status: 'active',
        description: '',
        student_ids: '' // We will store this as a comma-separated string
    });

    const [subcourses, setSubcourses] = useState(initialSubcourses || []);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedStudentIds, setSelectedStudentIds] = useState(new Set());

    // Filter students based on search query
    const filteredStudents = useMemo(() => {
        if (!searchQuery) return availableStudents;
        const lowerQuery = searchQuery.toLowerCase();
        return availableStudents.filter(student => {
            const name = student.user?.profile?.nickname || student.user?.name || student.student_name || '';
            const email = student.user?.email || '';
            const phone = student.user?.profile?.phone_number || '';
            return name.toLowerCase().includes(lowerQuery) ||
                email.toLowerCase().includes(lowerQuery) ||
                phone.toLowerCase().includes(lowerQuery);
        });
    }, [availableStudents, searchQuery]);

    // Handle course change to fetch subcourses
    const handleCourseChange = async (e) => {
        const courseId = e.target.value;
        setData(prev => ({ ...prev, course_id: courseId, subcourse_id: '' }));

        if (courseId) {
            try {
                // Try fetching subcourses. Adjust endpoint if different.
                const response = await axios.get(`/waiting-groups/get-subcourses/${courseId}`);
                if (Array.isArray(response.data)) {
                    setSubcourses(response.data);
                } else if (response.data.data) {
                    setSubcourses(response.data.data);
                }
            } catch (error) {
                console.error("Error fetching subcourses:", error);
                setSubcourses([]);
            }
        } else {
            setSubcourses([]);
        }
    };

    const handleGenerateName = () => {
        const selectedCourse = courses.find(c => c.course_id == data.course_id);
        const courseName = selectedCourse ? selectedCourse.course_name : 'Unknown';
        const month = new Date().toLocaleString('default', { month: 'long' });
        const year = new Date().getFullYear();
        setData('group_name', `${courseName} Waitlist - ${month} ${year}`);
    };

    const handleStudentToggle = (studentId) => {
        const newSelected = new Set(selectedStudentIds);
        if (newSelected.has(studentId)) {
            newSelected.delete(studentId);
        } else {
            // Check capacity limit
            if (newSelected.size >= data.max_students) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Capacity Reached',
                    text: `You cannot select more than ${data.max_students} students.`
                });
                return;
            }
            newSelected.add(studentId);
        }
        setSelectedStudentIds(newSelected);
        setData('student_ids', Array.from(newSelected).join(','));
    };

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            const newSelected = new Set(selectedStudentIds);
            let added = 0;
            for (const student of filteredStudents) {
                if (!newSelected.has(student.student_id)) {
                    if (newSelected.size >= data.max_students) break;
                    newSelected.add(student.student_id);
                    added++;
                }
            }
            if (added < filteredStudents.length && newSelected.size >= data.max_students) {
                Swal.fire({
                    icon: 'info',
                    title: 'Capacity Reached',
                    text: `Only added students up to the maximum capacity of ${data.max_students}.`
                });
            }
            setSelectedStudentIds(newSelected);
            setData('student_ids', Array.from(newSelected).join(','));
        } else {
            const newSelected = new Set(selectedStudentIds);
            filteredStudents.forEach(s => newSelected.delete(s.student_id));
            setSelectedStudentIds(newSelected);
            setData('student_ids', Array.from(newSelected).join(','));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('waiting-groups.store'), {
            onSuccess: () => {
                // Success is handled via redirect
            }
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Create Waiting Group" />

            <div className="container-fluid py-4 bg-light min-vh-100">
                <div className="row mb-4 align-items-center">
                    <div className="col-md-8">
                        <Link href={route('waiting-groups.index')} className="text-decoration-none text-muted mb-2 d-inline-block">
                            <i className="fas fa-arrow-left me-2"></i> Back to Waiting Groups
                        </Link>
                        <h2 className="fw-bold text-dark mb-0 d-flex align-items-center gap-2">
                            <i className="fas fa-plus-circle text-primary"></i> Create Waiting Group
                        </h2>
                    </div>
                </div>

                <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
                    <div className="card-header bg-white py-3 border-bottom">
                        <h5 className="mb-0 fw-bold">Group Details</h5>
                    </div>

                    <div className="card-body p-4">
                        <form onSubmit={handleSubmit} noValidate>
                            <div className="row g-4 mb-4">
                                {/* Group Name */}
                                <div className="col-md-6">
                                    <label className="form-label fw-bold text-dark small">Group Name <span className="text-danger">*</span></label>
                                    <div className="input-group">
                                        <input
                                            type="text"
                                            className={`form-control ${errors.group_name ? 'is-invalid' : ''}`}
                                            value={data.group_name}
                                            onChange={e => setData('group_name', e.target.value)}
                                            placeholder="e.g. HTML Basics - January 2024"
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={handleGenerateName}
                                            title="Auto-generate name based on course"
                                        >
                                            <i className="fas fa-magic"></i>
                                        </button>
                                    </div>
                                    {errors.group_name && <div className="text-danger small mt-1">{errors.group_name}</div>}
                                </div>

                                {/* Target Course */}
                                <div className="col-md-6">
                                    <label className="form-label fw-bold text-dark small">Target Course <span className="text-danger">*</span></label>
                                    <select
                                        className={`form-select ${errors.course_id ? 'is-invalid' : ''}`}
                                        value={data.course_id}
                                        onChange={handleCourseChange}
                                        required
                                    >
                                        <option value="">Select Course</option>
                                        {courses.map(course => (
                                            <option key={course.course_id} value={course.course_id}>
                                                {course.course_name} {course.course_code ? `(${course.course_code})` : ''}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.course_id && <div className="text-danger small mt-1">{errors.course_id}</div>}
                                </div>

                                {/* Subcourse */}
                                <div className="col-md-6">
                                    <label className="form-label fw-bold text-dark small">Subcourse <span className="text-muted fw-normal">(Optional)</span></label>
                                    <select
                                        className={`form-select ${errors.subcourse_id ? 'is-invalid' : ''}`}
                                        value={data.subcourse_id}
                                        onChange={e => setData('subcourse_id', e.target.value)}
                                        disabled={!data.course_id || subcourses.length === 0}
                                    >
                                        <option value="">Select Subcourse</option>
                                        {subcourses.map(sub => (
                                            <option key={sub.subcourse_id} value={sub.subcourse_id}>
                                                {sub.subcourse_name} {sub.subcourse_number ? `(${sub.subcourse_number})` : ''}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.subcourse_id && <div className="text-danger small mt-1">{errors.subcourse_id}</div>}
                                </div>

                                {/* Max Students */}
                                <div className="col-md-3">
                                    <label className="form-label fw-bold text-dark small">Capacity <span className="text-danger">*</span></label>
                                    <input
                                        type="number"
                                        className={`form-control ${errors.max_students ? 'is-invalid' : ''}`}
                                        value={data.max_students}
                                        onChange={e => {
                                            const val = parseInt(e.target.value);
                                            setData('max_students', isNaN(val) ? '' : val);
                                        }}
                                        min="1" max="100"
                                        required
                                    />
                                    {errors.max_students && <div className="text-danger small mt-1">{errors.max_students}</div>}
                                </div>

                                {/* Status */}
                                <div className="col-md-3">
                                    <label className="form-label fw-bold text-dark small">Status <span className="text-danger">*</span></label>
                                    <select
                                        className={`form-select ${errors.status ? 'is-invalid' : ''}`}
                                        value={data.status}
                                        onChange={e => setData('status', e.target.value)}
                                        required
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                        <option value="full">Full</option>
                                    </select>
                                    {errors.status && <div className="text-danger small mt-1">{errors.status}</div>}
                                </div>

                                {/* Description */}
                                <div className="col-12">
                                    <label className="form-label fw-bold text-dark small">Description <span className="text-muted fw-normal">(Optional)</span></label>
                                    <textarea
                                        className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                                        rows="3"
                                        value={data.description}
                                        onChange={e => setData('description', e.target.value)}
                                        placeholder="Add notes about the group's target level, schedule preferences, etc."
                                    ></textarea>
                                    {errors.description && <div className="text-danger small mt-1">{errors.description}</div>}
                                </div>
                            </div>

                            {/* Student Selection Section */}
                            <div className="card shadow-none border border-light bg-light rounded-4 overflow-hidden mb-4">
                                <div className="card-header bg-white p-3 border-bottom d-flex justify-content-between align-items-center flex-wrap">
                                    <h6 className="fw-bold mb-0 text-dark d-flex align-items-center gap-2">
                                        <i className="fas fa-user-plus text-primary"></i> Select Students
                                        {selectedStudentIds.size > 0 && <span className="badge bg-primary rounded-pill">{selectedStudentIds.size} Selected</span>}
                                    </h6>

                                    <div className="d-flex align-items-center gap-3 mt-2 mt-md-0">
                                        <div className="input-group input-group-sm" style={{ width: '250px' }}>
                                            <span className="input-group-text bg-white border-end-0 text-muted"><i className="fas fa-search"></i></span>
                                            <input
                                                type="text"
                                                className="form-control border-start-0"
                                                placeholder="Search name, email, phone..."
                                                value={searchQuery}
                                                onChange={e => setSearchQuery(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="card-body p-0">
                                    {availableStudents.length === 0 ? (
                                        <div className="text-center p-5">
                                            <i className="fas fa-info-circle text-muted fs-2 mb-3"></i>
                                            <h5>No Available Students</h5>
                                            <p className="text-muted mb-0">All active students are currently enrolled in classes or other waitlists.</p>
                                        </div>
                                    ) : (
                                        <div className="table-responsive" style={{ maxHeight: '400px', overflowY: 'auto' }}>
                                            <table className="table table-hover align-middle mb-0">
                                                <thead className="bg-white sticky-top text-muted small text-uppercase shadow-sm" style={{ zIndex: 1 }}>
                                                    <tr>
                                                        <th className="px-4 py-3" style={{ width: '50px' }}>
                                                            <div className="form-check">
                                                                <input
                                                                    className="form-check-input"
                                                                    type="checkbox"
                                                                    onChange={handleSelectAll}
                                                                    checked={filteredStudents.length > 0 && filteredStudents.every(s => selectedStudentIds.has(s.student_id))}
                                                                />
                                                            </div>
                                                        </th>
                                                        <th className="px-4 py-3">Student Name</th>
                                                        <th className="px-4 py-3">Contact Email</th>
                                                        <th className="px-4 py-3">Phone Number</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {filteredStudents.length > 0 ? filteredStudents.map(student => {
                                                        const isSelected = selectedStudentIds.has(student.student_id);
                                                        const name = student.user?.profile?.nickname || student.user?.name || student.student_name || 'Unknown';

                                                        return (
                                                            <tr
                                                                key={student.student_id}
                                                                className={`border-bottom border-light ${isSelected ? 'bg-primary bg-opacity-10' : ''}`}
                                                                style={{ cursor: 'pointer' }}
                                                                onClick={() => handleStudentToggle(student.student_id)}
                                                            >
                                                                <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                                                                    <div className="form-check m-0">
                                                                        <input
                                                                            className="form-check-input border-primary"
                                                                            type="checkbox"
                                                                            checked={isSelected}
                                                                            onChange={() => handleStudentToggle(student.student_id)}
                                                                        />
                                                                    </div>
                                                                </td>
                                                                <td className="px-4 py-3">
                                                                    <div className="d-flex align-items-center gap-3">
                                                                        <div className="rounded-circle bg-light d-flex align-items-center justify-content-center text-primary fw-bold shadow-sm" style={{ width: '40px', height: '40px' }}>
                                                                            {name.charAt(0).toUpperCase()}
                                                                        </div>
                                                                        <div>
                                                                            <h6 className="fw-bold mb-0 text-dark">{name}</h6>
                                                                            <small className="text-muted">Registered: {new Date(student.created_at).toLocaleDateString()}</small>
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td className="px-4 py-3 text-muted">{student.user?.email || 'N/A'}</td>
                                                                <td className="px-4 py-3 text-muted">{student.user?.profile?.phone_number || 'N/A'}</td>
                                                            </tr>
                                                        );
                                                    }) : (
                                                        <tr>
                                                            <td colSpan="4" className="text-center p-4 text-muted">
                                                                No students found matching your search.
                                                            </td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </div>
                                <div className="card-footer bg-white border-top d-flex justify-content-between align-items-center p-3">
                                    <span className="text-muted small">Available constraints limit selections to {data.max_students}.</span>
                                    {selectedStudentIds.size > 0 && (
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => { setSelectedStudentIds(new Set()); setData('student_ids', ""); }}
                                        >
                                            Clear Selection
                                        </button>
                                    )}
                                </div>
                                {errors.student_ids && <div className="text-danger small px-3 pb-3 pt-1 fw-bold"><i className="fas fa-exclamation-circle me-1"></i> {errors.student_ids}</div>}
                            </div>

                            {/* Submit Button */}
                            <div className="d-flex justify-content-end gap-3 pt-3 border-top">
                                <Link href={route('waiting-groups.index')} className="btn btn-light border px-4 rounded-pill fw-bold">Cancel</Link>
                                <button type="submit" className="btn btn-primary px-5 rounded-pill fw-bold shadow-sm d-flex align-items-center" disabled={processing}>
                                    {processing ? (
                                        <><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Creating...</>
                                    ) : (
                                        <><i className="fas fa-save me-2"></i> Create Waiting Group</>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
